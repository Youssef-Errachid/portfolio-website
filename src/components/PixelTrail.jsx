import { useEffect, useRef, useState } from 'react';

/**
 * Subtle pixel-art mouse trail rendered on a single fixed canvas.
 * Pixels snap to an 8px grid, fade out, and the animation loop sleeps
 * whenever there are no active pixels so idle CPU usage stays at zero.
 *
 * Tunables live right below so the effect is easy to adjust.
 */

// ── Tunable constants ─────────────────────────────────────────────────
export const GRID_SIZE = 8; // grid cell size in CSS px
export const PIXEL_SIZE = 6; // drawn square size in CSS px (centred in the grid cell)
const MIN_LIFETIME = 500; // ms
const MAX_LIFETIME = 700; // ms
const MAX_PIXELS = 300; // hard cap on active pixels
const MAX_OPACITY = 0.65; // peak alpha of a pixel
const PATH_STEP = GRID_SIZE; // px spacing when interpolating fast mouse moves
const JITTER_CHANCE = 0.22; // chance a pixel spawns one cell off the path
const JITTER_RADIUS = 1; // grid cells of random offset
const END_SHRINK = 0.35; // fraction of size lost by the end of life (0 = no shrink)
const GLOW_BLUR = 6; // soft canvas shadow glow in px (0 = disabled)

// Shared with PixelReveal so both pixel effects use the same palette.
// oxlint-disable-next-line react/only-export-components
export const COLORS = {
  mint: '#64FFDA',
  teal: '#2BB5A0',
  slate: '#CCD6F6',
  navy: '#112240',
};

// Probability of each accent colour; the remainder is mint (#64FFDA).
const COLOR_WEIGHTS = {
  slate: 0.04,
  teal: 0.18,
};

const CANVAS_STYLE = {
  position: 'fixed',
  inset: 0,
  width: '100vw',
  height: '100vh',
  zIndex: -1, // above the page background, below content (same layer as bokeh orbs)
  pointerEvents: 'none',
};

function pickColor() {
  const r = Math.random();
  if (r < COLOR_WEIGHTS.slate) return COLORS.slate;
  if (r < COLOR_WEIGHTS.slate + COLOR_WEIGHTS.teal) return COLORS.teal;
  return COLORS.mint;
}

function randomLifetime() {
  return MIN_LIFETIME + Math.random() * (MAX_LIFETIME - MIN_LIFETIME);
}

function isEffectEnabled() {
  if (typeof window === 'undefined') return false;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const noHover = window.matchMedia('(hover: none)').matches;
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
  return !reduceMotion && !noHover && !coarsePointer;
}

export default function PixelTrail() {
  const canvasRef = useRef(null);
  const [enabled, setEnabled] = useState(isEffectEnabled);

  // React to changes in reduced-motion / touch-device media queries.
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

  // Canvas + animation loop. Everything stays in local refs/closures so
  // mouse movement never triggers a React re-render.
  useEffect(() => {
    if (!enabled) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let pixels = [];
    let pixelMap = new Map();
    let rafId = null;
    let lastMouse = null;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lastMouse = null;
    };

    resize();

    const spawnPixel = (x, y, now) => {
      let cellX = Math.floor(x / GRID_SIZE);
      let cellY = Math.floor(y / GRID_SIZE);

      if (Math.random() < JITTER_CHANCE) {
        cellX += Math.floor(Math.random() * (JITTER_RADIUS * 2 + 1)) - JITTER_RADIUS;
        cellY += Math.floor(Math.random() * (JITTER_RADIUS * 2 + 1)) - JITTER_RADIUS;
      }

      const key = `${cellX},${cellY}`;
      const existing = pixelMap.get(key);
      if (existing) {
        // Same grid cell — just refresh its life instead of duplicating it.
        existing.start = now;
        existing.lifetime = randomLifetime();
        return;
      }

      if (pixels.length >= MAX_PIXELS) {
        const oldest = pixels.shift();
        if (oldest) pixelMap.delete(oldest.key);
      }

      const pixel = {
        key,
        x: cellX * GRID_SIZE + (GRID_SIZE - PIXEL_SIZE) / 2,
        y: cellY * GRID_SIZE + (GRID_SIZE - PIXEL_SIZE) / 2,
        color: pickColor(),
        start: now,
        lifetime: randomLifetime(),
      };
      pixelMap.set(key, pixel);
      pixels.push(pixel);
    };

    const drawFrame = (now) => {
      rafId = null;
      if (document.hidden) return;

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = pixels.length - 1; i >= 0; i -= 1) {
        const pixel = pixels[i];
        const progress = (now - pixel.start) / pixel.lifetime;

        if (progress >= 1) {
          pixelMap.delete(pixel.key);
          pixels.splice(i, 1);
          continue;
        }

        // Ease-out fade: quick initial fade, gentle tail.
        const fade = Math.pow(1 - progress, 2);
        const size = PIXEL_SIZE * (1 - END_SHRINK * progress);
        const inset = (PIXEL_SIZE - size) / 2;

        ctx.globalAlpha = fade * MAX_OPACITY;
        ctx.fillStyle = pixel.color;
        if (GLOW_BLUR > 0) {
          ctx.shadowBlur = GLOW_BLUR;
          ctx.shadowColor = pixel.color;
        }
        ctx.fillRect(pixel.x + inset, pixel.y + inset, size, size);
      }

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;

      if (pixels.length > 0) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const startLoop = () => {
      if (rafId === null && !document.hidden && pixels.length > 0) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const onMouseMove = (event) => {
      if (document.hidden) return;

      const now = performance.now();
      const x = event.clientX;
      const y = event.clientY;

      if (!lastMouse) {
        lastMouse = { x, y };
        spawnPixel(x, y, now);
        startLoop();
        return;
      }

      const dx = x - lastMouse.x;
      const dy = y - lastMouse.y;
      const distance = Math.hypot(dx, dy);
      if (distance < 1) return;

      // Interpolate along the path so fast moves leave an unbroken trail.
      const steps = Math.max(1, Math.ceil(distance / PATH_STEP));
      for (let i = 1; i <= steps; i += 1) {
        const t = i / steps;
        spawnPixel(lastMouse.x + dx * t, lastMouse.y + dy * t, now);
      }

      lastMouse = { x, y };
      startLoop();
    };

    const onResize = () => {
      resize();
      startLoop();
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        lastMouse = null;
      } else {
        startLoop();
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      pixels = [];
      pixelMap = new Map();
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    };
  }, [enabled]);

  if (!enabled) return null;

  return <canvas ref={canvasRef} className="pixel-trail" style={CANVAS_STYLE} aria-hidden="true" />;
}
