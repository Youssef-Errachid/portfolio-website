import { useEffect, useRef, useState } from 'react';
import { Geometry, Mesh, Program, Renderer, Transform } from 'ogl';
import PixelTrail, { COLORS } from './PixelTrail';

/**
 * WebGL particle field that reacts to mouse movement.
 *
 * Physics runs in typed Float32Arrays (no React state per frame):
 * particles spring back to their resting spot, get pushed away inside a
 * repulsion radius, and a small ring buffer of trail particles fades out
 * over ~0.6s when the mouse moves quickly. The GPU only draws the particles
 * as soft additive GL points using a fragment shader.
 *
 * Falls back to the original PixelTrail canvas if WebGL is unavailable or
 * the context is lost.
 */

// ── Tunable constants ───────────────────────────────────────────────

// Particle counts
const PARTICLE_COUNT = 3200; // desktop (≥ 1280px)
const PARTICLE_COUNT_TABLET = 2400; // 768px–1279px
const PARTICLE_COUNT_SMALL = 1600; // < 768px
const MIN_PARTICLE_COUNT = 900; // adaptive quality floor
const TABLET_BREAKPOINT = 1280;
const SMALL_BREAKPOINT = 768;
const MAX_DPR = 2; // devicePixelRatio cap

// Mouse repulsion
const REPULSION_RADIUS = 120; // CSS px
const REPULSION_STRENGTH = 3200; // px/s² at cursor centre
const SPRING_STIFFNESS = 26; // 1/s² (pull back to resting spot)
const SPRING_DAMPING = 6.5; // 1/s

// Idle float
const IDLE_AMPLITUDE = 4.5; // CSS px
const IDLE_SPEED = 0.45; // rad/s
const IDLE_SPEED_Y = 0.37; // rad/s (second axis)

// Point appearance
const BASE_POINT_SIZE = 4.2; // CSS px
const BASE_OPACITY = 0.4; // per-particle peak alpha
const TRAIL_POINT_SIZE = 6.5; // CSS px
const TRAIL_OPACITY = 0.75; // per-particle peak alpha

// Fast-move particle trail
const TRAIL_CAPACITY = 400; // ring-buffer slots
const TRAIL_LIFETIME = 0.6; // seconds
const TRAIL_MIN_SPEED = 550; // CSS px/s before a trail spawns
const TRAIL_SPAWN_SPACING = 14; // CSS px between spawn points
const TRAIL_SPAWN_PER_POINT = 2; // particles per spawn point
const TRAIL_JITTER = 7; // CSS px perpendicular jitter
const TRAIL_MAX_SPAWNS_PER_EVENT = 24;

// Colour mix (must sum to 1)
const COLOR_WEIGHTS = {
  mint: 0.77,
  teal: 0.18,
  slate: 0.05,
};

const PALETTE = {
  mint: COLORS.mint,
  teal: COLORS.teal,
  slate: COLORS.slate,
};

// Adaptive quality / loop
const LOW_FPS_THRESHOLD = 45; // reduce count below this FPS
const FPS_SAMPLE_SECONDS = 1.25; // FPS averaging window
const QUALITY_STEP = 0.2; // 20% fewer particles per reduction
const MIN_QUALITY = 0.35;
const MAX_DELTA = 1 / 20; // clamp physics step after a stall

const CANVAS_STYLE = {
  position: 'fixed',
  inset: 0,
  width: '100vw',
  height: '100vh',
  zIndex: -1, // above page background, below all content
  pointerEvents: 'none',
  display: 'block',
};

const VERTEX_SHADER = `
  precision highp float;

  attribute vec2 aPosition; // CSS pixels, origin top-left
  attribute vec4 aColor;    // rgb + alpha
  attribute float aSize;    // CSS pixels

  uniform vec2 uResolution; // CSS pixels
  uniform float uDpr;

  varying vec4 vColor;

  void main() {
    vec2 clip = (aPosition / uResolution) * 2.0 - 1.0;
    gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
    gl_PointSize = max(1.0, aSize * uDpr);
    vColor = aColor;
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;

  varying vec4 vColor;

  void main() {
    vec2 offset = gl_PointCoord - 0.5;
    float dist = length(offset);
    if (dist > 0.5) discard;

    // Soft round glow with a brighter core.
    float glow = smoothstep(0.5, 0.0, dist);
    glow *= glow;

    float alpha = glow * vColor.a;
    // Premultiplied output for additive blending (ONE, ONE).
    gl_FragColor = vec4(vColor.rgb * alpha, alpha);
  }
`;

function hexToRgb(hex) {
  const value = parseInt(hex.slice(1), 16);
  return [((value >> 16) & 0xff) / 255, ((value >> 8) & 0xff) / 255, (value & 0xff) / 255];
}

const PALETTE_RGB = {
  mint: hexToRgb(PALETTE.mint),
  teal: hexToRgb(PALETTE.teal),
  slate: hexToRgb(PALETTE.slate),
};

function pickParticleRgb() {
  const roll = Math.random();
  if (roll < COLOR_WEIGHTS.slate) return PALETTE_RGB.slate;
  if (roll < COLOR_WEIGHTS.slate + COLOR_WEIGHTS.teal) return PALETTE_RGB.teal;
  return PALETTE_RGB.mint;
}

function isEffectEnabled() {
  if (typeof window === 'undefined') return false;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const noHover = window.matchMedia('(hover: none)').matches;
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
  return !reduceMotion && !noHover && !coarsePointer;
}

function supportsWebGL() {
  try {
    const testCanvas = document.createElement('canvas');
    const gl =
      testCanvas.getContext('webgl2') ||
      testCanvas.getContext('webgl') ||
      testCanvas.getContext('experimental-webgl');
    if (!gl) return false;
    const loseContext = gl.getExtension('WEBGL_lose_context');
    if (loseContext) loseContext.loseContext();
    return true;
  } catch {
    return false;
  }
}

function getScreenParticleCount(width) {
  if (width < SMALL_BREAKPOINT) return PARTICLE_COUNT_SMALL;
  if (width < TABLET_BREAKPOINT) return PARTICLE_COUNT_TABLET;
  return PARTICLE_COUNT;
}

export default function WebglParticleSystem() {
  const canvasRef = useRef(null);
  const [enabled, setEnabled] = useState(isEffectEnabled);
  const [mode, setMode] = useState('loading'); // loading | webgl | fallback

  // Follow reduced-motion / touch media query changes.
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const queries = [
      window.matchMedia('(prefers-reduced-motion: reduce)'),
      window.matchMedia('(hover: none)'),
      window.matchMedia('(pointer: coarse)'),
    ];
    const update = () => setEnabled(isEffectEnabled());

    queries.forEach((query) => query.addEventListener?.('change', update));
    return () => {
      queries.forEach((query) => query.removeEventListener?.('change', update));
    };
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    setMode('loading');

    if (!supportsWebGL()) {
      setMode('fallback');
      return undefined;
    }

    let disposed = false;
    let glState = null;
    let rafId = null;
    let running = false;
    let lastFrameTime = 0;
    let elapsedTime = 0;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);

    // Adaptive quality: reduced on small screens and lowered if FPS drops.
    let quality = 1;
    let activeBaseCount = Math.min(
      PARTICLE_COUNT,
      Math.max(MIN_PARTICLE_COUNT, Math.round(getScreenParticleCount(width) * quality))
    );
    let fpsElapsed = 0;
    let fpsFrames = 0;

    // Pointer state (CSS pixels)
    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
      lastX: 0,
      lastY: 0,
      lastTime: 0,
    };

    // ── Base particle data (typed arrays, max capacity) ─────────────
    const maxBaseCount = PARTICLE_COUNT;
    const restNx = new Float32Array(maxBaseCount);
    const restNy = new Float32Array(maxBaseCount);
    const offsetX = new Float32Array(maxBaseCount);
    const offsetY = new Float32Array(maxBaseCount);
    const velocityX = new Float32Array(maxBaseCount);
    const velocityY = new Float32Array(maxBaseCount);
    const phase = new Float32Array(maxBaseCount);

    const basePositions = new Float32Array(maxBaseCount * 2);
    const baseColors = new Float32Array(maxBaseCount * 4);
    const baseSizes = new Float32Array(maxBaseCount);

    for (let i = 0; i < maxBaseCount; i += 1) {
      restNx[i] = Math.random();
      restNy[i] = Math.random();
      phase[i] = Math.random() * Math.PI * 2;

      const [r, g, b] = pickParticleRgb();
      baseColors[i * 4] = r;
      baseColors[i * 4 + 1] = g;
      baseColors[i * 4 + 2] = b;
      baseColors[i * 4 + 3] = BASE_OPACITY * (0.5 + Math.random() * 0.5);
      baseSizes[i] = BASE_POINT_SIZE * (0.55 + Math.random() * 0.75);
    }

    // ── Trail ring buffer (typed arrays) ────────────────────────────
    const trailX = new Float32Array(TRAIL_CAPACITY);
    const trailY = new Float32Array(TRAIL_CAPACITY);
    const trailVx = new Float32Array(TRAIL_CAPACITY);
    const trailVy = new Float32Array(TRAIL_CAPACITY);
    const trailAge = new Float32Array(TRAIL_CAPACITY).fill(TRAIL_LIFETIME);
    const trailLife = new Float32Array(TRAIL_CAPACITY).fill(TRAIL_LIFETIME);
    const trailBaseAlpha = new Float32Array(TRAIL_CAPACITY);
    const trailBaseSize = new Float32Array(TRAIL_CAPACITY);
    let trailCursor = 0;

    const trailPositions = new Float32Array(TRAIL_CAPACITY * 2);
    const trailColors = new Float32Array(TRAIL_CAPACITY * 4);
    const trailSizes = new Float32Array(TRAIL_CAPACITY);

    // ── GL lifecycle ────────────────────────────────────────────────
    const destroyGL = () => {
      if (!glState) return;
      const { gl, program, baseGeometry, trailGeometry } = glState;
      glState = null;
      try {
        baseGeometry.remove();
        trailGeometry.remove();
        program.remove();
        if (program.vertexShader) gl.deleteShader(program.vertexShader);
        if (program.fragmentShader) gl.deleteShader(program.fragmentShader);
      } catch {
        // Context may already be lost; nothing else to clean up.
      }
    };

    const buildGL = () => {
      try {
        const renderer = new Renderer({
          canvas,
          alpha: true,
          depth: false,
          stencil: false,
          antialias: false,
          premultipliedAlpha: true,
          autoClear: true,
          powerPreference: 'low-power',
        });
        const gl = renderer.gl;
        if (!gl) return false;

        renderer.dpr = dpr;
        renderer.setSize(width, height);
        gl.clearColor(0, 0, 0, 0);

        const program = new Program(gl, {
          vertex: VERTEX_SHADER,
          fragment: FRAGMENT_SHADER,
          uniforms: {
            uResolution: { value: [width, height] },
            uDpr: { value: dpr },
          },
          transparent: true,
          depthTest: false,
          depthWrite: false,
        });
        // Additive blending; shader outputs premultiplied colour.
        program.setBlendFunc(gl.ONE, gl.ONE);

        const baseGeometry = new Geometry(gl, {
          aPosition: { data: basePositions, size: 2, usage: gl.DYNAMIC_DRAW },
          aColor: { data: baseColors, size: 4 },
          aSize: { data: baseSizes, size: 1 },
        });
        baseGeometry.setDrawRange(0, activeBaseCount);

        const trailGeometry = new Geometry(gl, {
          aPosition: { data: trailPositions, size: 2, usage: gl.DYNAMIC_DRAW },
          aColor: { data: trailColors, size: 4, usage: gl.DYNAMIC_DRAW },
          aSize: { data: trailSizes, size: 1, usage: gl.DYNAMIC_DRAW },
        });

        const scene = new Transform();
        const baseMesh = new Mesh(gl, {
          geometry: baseGeometry,
          program,
          mode: gl.POINTS,
          frustumCulled: false,
        });
        const trailMesh = new Mesh(gl, {
          geometry: trailGeometry,
          program,
          mode: gl.POINTS,
          frustumCulled: false,
        });
        baseMesh.setParent(scene);
        trailMesh.setParent(scene);

        glState = {
          renderer,
          gl,
          program,
          baseGeometry,
          trailGeometry,
          scene,
        };
        return true;
      } catch {
        return false;
      }
    };

    // ── Trail spawning ──────────────────────────────────────────────
    const spawnTrailParticle = (x, y, dirX, dirY) => {
      const i = trailCursor;
      trailCursor = (trailCursor + 1) % TRAIL_CAPACITY;

      const jitter = (Math.random() * 2 - 1) * TRAIL_JITTER;
      const perpX = -dirY;
      const perpY = dirX;
      const drift = (Math.random() * 2 - 1) * 26;

      trailX[i] = x + perpX * jitter;
      trailY[i] = y + perpY * jitter;
      trailVx[i] = perpX * drift;
      trailVy[i] = perpY * drift;
      trailAge[i] = 0;
      trailLife[i] = TRAIL_LIFETIME;
      trailBaseAlpha[i] = TRAIL_OPACITY * (0.55 + Math.random() * 0.45);
      trailBaseSize[i] = TRAIL_POINT_SIZE * (0.55 + Math.random() * 0.75);

      const [r, g, b] = pickParticleRgb();
      const colorOffset = i * 4;
      trailColors[colorOffset] = r;
      trailColors[colorOffset + 1] = g;
      trailColors[colorOffset + 2] = b;
      trailColors[colorOffset + 3] = trailBaseAlpha[i];
      trailPositions[i * 2] = trailX[i];
      trailPositions[i * 2 + 1] = trailY[i];
      trailSizes[i] = trailBaseSize[i];
    };

    const spawnTrailAlongPath = (fromX, fromY, toX, toY) => {
      const dx = toX - fromX;
      const dy = toY - fromY;
      const distance = Math.hypot(dx, dy);
      if (distance < 0.5) return;

      const dirX = dx / distance;
      const dirY = dy / distance;
      const steps = Math.min(
        TRAIL_MAX_SPAWNS_PER_EVENT,
        Math.max(1, Math.ceil(distance / TRAIL_SPAWN_SPACING))
      );

      for (let s = 1; s <= steps; s += 1) {
        const t = s / steps;
        const x = fromX + dx * t;
        const y = fromY + dy * t;
        for (let k = 0; k < TRAIL_SPAWN_PER_POINT; k += 1) {
          spawnTrailParticle(x, y, dirX, dirY);
        }
      }
    };

    // ── Simulation / rendering ──────────────────────────────────────
    const resetTrail = () => {
      trailAge.fill(TRAIL_LIFETIME);
      trailColors.fill(0);
      trailPositions.fill(0);
      trailCursor = 0;
    };

    const applyCount = () => {
      if (!glState) return;
      activeBaseCount = Math.min(
        PARTICLE_COUNT,
        Math.max(MIN_PARTICLE_COUNT, Math.round(getScreenParticleCount(width) * quality))
      );
      glState.baseGeometry.setDrawRange(0, activeBaseCount);
    };

    const updateViewport = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      if (!glState) return;

      const { renderer, program, gl } = glState;
      renderer.dpr = dpr;
      renderer.setSize(width, height);
      gl.viewport(0, 0, Math.round(width * dpr), Math.round(height * dpr));
      program.uniforms.uResolution.value[0] = width;
      program.uniforms.uResolution.value[1] = height;
      program.uniforms.uDpr.value = dpr;
      applyCount();
    };

    const renderFrame = (now) => {
      rafId = null;
      if (!running || disposed || document.hidden || !glState) return;

      const rawDt = lastFrameTime ? (now - lastFrameTime) / 1000 : 1 / 60;
      lastFrameTime = now;
      const dt = Math.min(Math.max(rawDt, 0), MAX_DELTA);
      elapsedTime += dt;

      // FPS sampling (only for adaptive reduction, never per-frame React state).
      fpsElapsed += Math.min(rawDt, 0.25);
      fpsFrames += 1;
      if (fpsElapsed >= FPS_SAMPLE_SECONDS) {
        const fps = fpsFrames / fpsElapsed;
        fpsElapsed = 0;
        fpsFrames = 0;
        if (fps < LOW_FPS_THRESHOLD && quality > MIN_QUALITY) {
          quality = Math.max(MIN_QUALITY, quality - QUALITY_STEP);
          applyCount();
        }
      }

      const { renderer, scene } = glState;
      const pointerActive = pointer.active;
      const pointerX = pointer.x;
      const pointerY = pointer.y;
      const radiusSq = REPULSION_RADIUS * REPULSION_RADIUS;
      const damping = Math.exp(-SPRING_DAMPING * dt);

      // Base particles: spring back to rest, idle float, mouse repulsion.
      for (let i = 0; i < activeBaseCount; i += 1) {
        const restX = restNx[i] * width;
        const restY = restNy[i] * height;
        const p = phase[i];

        const idleX = Math.sin(elapsedTime * IDLE_SPEED + p) * IDLE_AMPLITUDE;
        const idleY = Math.cos(elapsedTime * IDLE_SPEED_Y + p * 1.618) * IDLE_AMPLITUDE;

        let ox = offsetX[i];
        let oy = offsetY[i];
        let x = restX + ox + idleX;
        let y = restY + oy + idleY;

        let ax = -SPRING_STIFFNESS * ox;
        let ay = -SPRING_STIFFNESS * oy;

        if (pointerActive) {
          const dx = x - pointerX;
          const dy = y - pointerY;
          const distSq = dx * dx + dy * dy;
          if (distSq < radiusSq && distSq > 0.0001) {
            const dist = Math.sqrt(distSq);
            const falloff = 1 - dist / REPULSION_RADIUS;
            const push = (REPULSION_STRENGTH * falloff * falloff) / dist;
            ax += dx * push;
            ay += dy * push;
          }
        }

        let vx = (velocityX[i] + ax * dt) * damping;
        let vy = (velocityY[i] + ay * dt) * damping;
        ox += vx * dt;
        oy += vy * dt;

        offsetX[i] = ox;
        offsetY[i] = oy;
        velocityX[i] = vx;
        velocityY[i] = vy;

        x = restX + ox + idleX;
        y = restY + oy + idleY;
        basePositions[i * 2] = x;
        basePositions[i * 2 + 1] = y;
      }

      glState.baseGeometry.attributes.aPosition.needsUpdate = true;

      // Trail particles: drift, fade out over TRAIL_LIFETIME.
      const trailDamping = Math.exp(-3.5 * dt);
      for (let j = 0; j < TRAIL_CAPACITY; j += 1) {
        const life = trailLife[j];
        let age = trailAge[j];

        if (age >= life) {
          trailColors[j * 4 + 3] = 0;
          continue;
        }

        age += dt;
        trailAge[j] = age;

        if (age >= life) {
          trailColors[j * 4 + 3] = 0;
          continue;
        }

        trailVx[j] *= trailDamping;
        trailVy[j] *= trailDamping;
        trailX[j] += trailVx[j] * dt;
        trailY[j] += trailVy[j] * dt;

        const remaining = 1 - age / life;
        const alpha = trailBaseAlpha[j] * remaining * remaining;

        trailPositions[j * 2] = trailX[j];
        trailPositions[j * 2 + 1] = trailY[j];
        trailColors[j * 4 + 3] = alpha;
        trailSizes[j] = trailBaseSize[j] * (0.55 + 0.45 * remaining);
      }

      glState.trailGeometry.attributes.aPosition.needsUpdate = true;
      glState.trailGeometry.attributes.aColor.needsUpdate = true;
      glState.trailGeometry.attributes.aSize.needsUpdate = true;

      renderer.render({ scene, frustumCull: false, sort: false });
      rafId = requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (running || disposed || document.hidden || !glState) return;
      running = true;
      lastFrameTime = 0;
      fpsElapsed = 0;
      fpsFrames = 0;
      rafId = requestAnimationFrame(renderFrame);
    };

    const stopLoop = () => {
      running = false;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    // ── Event handlers ──────────────────────────────────────────────
    const onMouseMove = (event) => {
      if (document.hidden) return;

      const x = event.clientX;
      const y = event.clientY;
      const now = performance.now();

      pointer.x = x;
      pointer.y = y;
      pointer.active = true;

      if (pointer.lastTime > 0) {
        const dx = x - pointer.lastX;
        const dy = y - pointer.lastY;
        const distance = Math.hypot(dx, dy);
        const elapsed = Math.max(now - pointer.lastTime, 4);
        const speed = (distance / elapsed) * 1000;

        if (distance > 0 && speed >= TRAIL_MIN_SPEED) {
          spawnTrailAlongPath(pointer.lastX, pointer.lastY, x, y);
        }
      }

      pointer.lastX = x;
      pointer.lastY = y;
      pointer.lastTime = now;
    };

    const onMouseOut = (event) => {
      if (event.relatedTarget) return;
      pointer.active = false;
      pointer.lastTime = 0;
    };

    const onResize = () => {
      updateViewport();
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
        pointer.active = false;
        pointer.lastTime = 0;
      } else {
        startLoop();
      }
    };

    const onContextLost = (event) => {
      event.preventDefault();
      stopLoop();
      destroyGL();
      if (!disposed) setMode('fallback');
    };

    const onContextRestored = () => {
      if (disposed) return;
      resetTrail();
      if (buildGL()) {
        updateViewport();
        setMode('webgl');
        startLoop();
      } else {
        setMode('fallback');
      }
    };

    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseout', onMouseOut);
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibilityChange);

    if (buildGL()) {
      updateViewport();
      setMode('webgl');
      startLoop();
    } else {
      setMode('fallback');
    }

    return () => {
      disposed = true;
      stopLoop();
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseout', onMouseOut);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      destroyGL();
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        className="webgl-particle-system"
        style={{
          ...CANVAS_STYLE,
          visibility: mode === 'webgl' ? 'visible' : 'hidden',
        }}
        aria-hidden="true"
      />
      {mode === 'fallback' && <PixelTrail />}
    </>
  );
}
