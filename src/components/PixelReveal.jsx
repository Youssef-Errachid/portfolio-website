import { Children, isValidElement, useEffect, useLayoutEffect, useRef } from 'react';
import { COLORS, GRID_SIZE, PIXEL_SIZE } from './PixelTrail';

// ── Tunable constants ─────────────────────────────────────────────────
// Cell size in CSS px. Desktop keeps PixelTrail's 8px + 6px rhythm (14px);
// mobile uses a tighter 10px grid for the smaller circular frame.
const CELL_SIZE_DESKTOP = GRID_SIZE + PIXEL_SIZE; // 14px
const CELL_SIZE_MOBILE = 10; // px
const MOBILE_BREAKPOINT = 768; // viewport px
const SMALL_FRAME_THRESHOLD = 260; // px — small frames always use mobile cells

// Timeline (ms). Fill → hold → dissolve → glow ≈ 1.45s total.
const PIXEL_PHASE_MS = 1150;
const FILL_STAGGER_MS = 420; // max random spawn delay per cell
const FILL_FADE_MS = 180; // per-cell pop-in
const HOLD_MS = 80; // fully covered beat
const DISSOLVE_START_MS = FILL_STAGGER_MS + FILL_FADE_MS + HOLD_MS; // 680
const DISSOLVE_STAGGER_MS = 230; // max random clear delay per cell
const DISSOLVE_FADE_MS = PIXEL_PHASE_MS - DISSOLVE_START_MS - DISSOLVE_STAGGER_MS; // 240
const GLOW_DURATION_MS = 300;
const REDUCED_FADE_MS = 300;

// Glow pulse on the frame (rgba(100, 255, 218, 0.35) at the peak)
const GLOW_PEAK_ALPHA = 0.35;
const GLOW_BLUR_PX = 28;
const GLOW_COLOR_RGB = '100, 255, 218'; // #64FFDA

// Palette reuses PixelTrail colours; distribution is mostly mint,
// some teal, and a few navy cells.
const PIXEL_COLORS = {
  mint: COLORS.mint,
  teal: COLORS.teal,
  navy: COLORS.navy,
};
const PIXEL_WEIGHTS = {
  navy: 0.07,
  teal: 0.22, // the remaining ~71% is mint
};

// Subtle shrink at the edges of a pixel's life, echoing PixelTrail's END_SHRINK.
const END_SHRINK = 0.3;

function easeOutQuad(t) {
  const inv = 1 - t;
  return 1 - inv * inv;
}

function pickPixelColor(value) {
  if (value < PIXEL_WEIGHTS.navy) return PIXEL_COLORS.navy;
  if (value < PIXEL_WEIGHTS.navy + PIXEL_WEIGHTS.teal) return PIXEL_COLORS.teal;
  return PIXEL_COLORS.mint;
}

// Deterministic hash so a resize mid-animation rebuilds the same cells
// (same colours + schedule) instead of restarting the effect.
function cellRandom(col, row, seed, salt) {
  let h = Math.imul(col + 1, 0x27d4eb2d) ^ Math.imul(row + 1, 0x165667b1) ^ (seed + salt);
  h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d);
  h = Math.imul(h ^ (h >>> 12), 0x297a2d39);
  h ^= h >>> 15;
  return (h >>> 0) / 4294967296;
}

function buildCells(cols, rows, cellSize, seed) {
  const cells = [];
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      cells.push({
        x: col * cellSize,
        y: row * cellSize,
        appearAt: cellRandom(col, row, seed, 0x1b873593) * FILL_STAGGER_MS,
        disappearAt:
          DISSOLVE_START_MS +
          cellRandom(col, row, seed, 0x85ebca6b) * DISSOLVE_STAGGER_MS,
        color: pickPixelColor(cellRandom(col, row, seed, 0xc2b2ae35)),
      });
    }
  }
  return cells;
}

/**
 * Wraps an <img> and plays a short pixel-curtain entrance when it mounts,
 * when its src changes, or when `replayKey` changes.
 *
 * The canvas is drawn in device pixels (crisp, seam-free squares) over the
 * hidden photo. When the dissolve starts the photo becomes visible underneath
 * and cells are cleared one by one. At the end the canvas is zero-sized and
 * hidden so it costs nothing afterwards.
 */
export default function PixelReveal({
  children,
  replayKey,
  className = '',
  style,
  ...rest
}) {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const originalImgStyleRef = useRef(null);

  // Replay when the wrapped image's source changes.
  let imageSrc = '';
  Children.forEach(children, (child) => {
    if (!imageSrc && isValidElement(child) && child.type === 'img') {
      imageSrc = child.props.src ?? child.props.srcSet ?? '';
    }
  });

  // Hide the photo before paint so it never flashes before the pixels are ready.
  useLayoutEffect(() => {
    const root = rootRef.current;
    const img = root?.querySelector('img');
    if (!img) return undefined;

    if (originalImgStyleRef.current === null) {
      originalImgStyleRef.current = {
        opacity: img.style.opacity,
        transition: img.style.transition,
      };
    }

    img.style.transition = 'none';
    img.style.opacity = '0';

    return () => {
      const original = originalImgStyleRef.current;
      if (!original) return;
      if (original.opacity) img.style.opacity = original.opacity;
      else img.style.removeProperty('opacity');
      if (original.transition) img.style.transition = original.transition;
      else img.style.removeProperty('transition');
    };
  }, [imageSrc, replayKey]);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return undefined;
    const img = root.querySelector('img');
    if (!img) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let cancelled = false;
    let rafId = 0;
    let timeoutId = 0;
    let detachLoadListeners = null;
    let stopResizeObservers = null;

    const originalBoxShadow = root.style.boxShadow;
    const originalTransition = root.style.transition;

    const restoreImg = () => {
      const original = originalImgStyleRef.current;
      if (!original) return;
      if (original.opacity) img.style.opacity = original.opacity;
      else img.style.removeProperty('opacity');
      if (original.transition) img.style.transition = original.transition;
      else img.style.removeProperty('transition');
    };

    const restoreRoot = () => {
      if (originalBoxShadow) root.style.boxShadow = originalBoxShadow;
      else root.style.removeProperty('box-shadow');
      if (originalTransition) root.style.transition = originalTransition;
      else root.style.removeProperty('transition');
    };

    const hideCanvas = () => {
      canvas.style.display = 'none';
      if (canvas.width !== 0) canvas.width = 0;
      if (canvas.height !== 0) canvas.height = 0;
    };

    hideCanvas();

    const waitForImage = () =>
      new Promise((resolve) => {
        let settled = false;

        const finish = (ok) => {
          if (settled) return;
          settled = true;
          detachLoadListeners = null;
          resolve(ok);
        };

        const detach = () => {
          img.removeEventListener('load', onLoad);
          img.removeEventListener('error', onError);
          detachLoadListeners = null;
        };

        const afterLoaded = () => {
          if (typeof img.decode === 'function') {
            img.decode().then(
              () => finish(true),
              () => finish(typeof img.naturalWidth === 'number' ? img.naturalWidth > 0 : true),
            );
          } else {
            finish(true);
          }
        };

        function onLoad() {
          detach();
          afterLoaded();
        }

        function onError() {
          detach();
          finish(false);
        }

        if (img.complete) {
          if (typeof img.decode === 'function' && img.naturalWidth === 0) {
            img.decode().then(
              () => finish(true),
              () => finish(false),
            );
          } else {
            afterLoaded();
          }
          return;
        }

        detachLoadListeners = detach;
        img.addEventListener('load', onLoad);
        img.addEventListener('error', onError);
      });

    const startPixelAnimation = () => {
      canvas.style.display = 'block';

      const seed = (Math.random() * 0xffffffff) >>> 0;
      let cssWidth = 1;
      let cssHeight = 1;
      let cellSize = 1;
      let builtCellSize = 0;
      let cols = 0;
      let rows = 0;
      let cells = [];
      let startTime = null;
      let imageShown = false;
      let pixelsDone = false;
      let glowPrepared = false;
      let glowBaseline = '';

      const measure = () => {
        const rect = root.getBoundingClientRect();
        const width = rect.width || root.clientWidth || 300;
        const height = rect.height || root.clientHeight || 300;
        return { width: Math.max(1, width), height: Math.max(1, height) };
      };

      const syncCanvas = () => {
        const size = measure();
        cssWidth = size.width;
        cssHeight = size.height;

        const dpr = window.devicePixelRatio || 1;
        const backingWidth = Math.max(1, Math.round(cssWidth * dpr));
        const backingHeight = Math.max(1, Math.round(cssHeight * dpr));

        if (canvas.width !== backingWidth) canvas.width = backingWidth;
        if (canvas.height !== backingHeight) canvas.height = backingHeight;

        const isMobile =
          window.innerWidth <= MOBILE_BREAKPOINT ||
          Math.min(cssWidth, cssHeight) < SMALL_FRAME_THRESHOLD;
        const cellCss = isMobile ? CELL_SIZE_MOBILE : CELL_SIZE_DESKTOP;
        cellSize = Math.max(1, Math.round(cellCss * dpr));

        const nextCols = Math.ceil(backingWidth / cellSize);
        const nextRows = Math.ceil(backingHeight / cellSize);

        if (nextCols !== cols || nextRows !== rows || cellSize !== builtCellSize) {
          cols = nextCols;
          rows = nextRows;
          builtCellSize = cellSize;
          cells = buildCells(cols, rows, cellSize, seed);
        }

        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalAlpha = 1;
      };

      const onResize = () => {
        if (cancelled || pixelsDone) return;
        syncCanvas();
      };

      const resizeObserver =
        typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onResize) : null;
      if (resizeObserver) resizeObserver.observe(root);
      window.addEventListener('resize', onResize);
      stopResizeObservers = () => {
        if (resizeObserver) resizeObserver.disconnect();
        window.removeEventListener('resize', onResize);
      };

      syncCanvas();

      const drawCells = (elapsed) => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < cells.length; i += 1) {
          const cell = cells[i];
          if (elapsed < cell.appearAt) continue;

          let alpha;
          let scale;
          if (elapsed < cell.disappearAt) {
            const t = Math.min(1, (elapsed - cell.appearAt) / FILL_FADE_MS);
            alpha = easeOutQuad(t);
            scale = 1 - END_SHRINK * (1 - t);
          } else {
            const t = Math.min(1, (elapsed - cell.disappearAt) / DISSOLVE_FADE_MS);
            alpha = (1 - t) * (1 - t);
            scale = 1 - END_SHRINK * t;
          }

          if (alpha <= 0.002) continue;

          const size = Math.max(1, Math.round(cellSize * scale));
          const inset = Math.floor((cellSize - size) / 2);

          ctx.globalAlpha = alpha;
          ctx.fillStyle = cell.color;
          ctx.fillRect(cell.x + inset, cell.y + inset, size, size);
        }

        ctx.globalAlpha = 1;
      };

      const applyGlow = (elapsed) => {
        const p = Math.min(1, (elapsed - PIXEL_PHASE_MS) / GLOW_DURATION_MS);

        if (!glowPrepared) {
          glowPrepared = true;
          const computed = window.getComputedStyle(root).boxShadow;
          glowBaseline = computed && computed !== 'none' ? computed : '';
          root.style.transition = 'none';
        }

        const alpha = GLOW_PEAK_ALPHA * Math.sin(Math.PI * p);
        const glow = `0 0 ${GLOW_BLUR_PX}px rgba(${GLOW_COLOR_RGB}, ${alpha})`;
        root.style.boxShadow = glowBaseline ? `${glowBaseline}, ${glow}` : glow;
        return p >= 1;
      };

      const finish = () => {
        rafId = 0;
        if (stopResizeObservers) {
          stopResizeObservers();
          stopResizeObservers = null;
        }
        restoreRoot();
        restoreImg();
      };

      const tick = (now) => {
        rafId = 0;
        if (cancelled) return;
        if (startTime === null) startTime = now;
        const elapsed = now - startTime;

        if (elapsed < PIXEL_PHASE_MS) {
          if (!imageShown && elapsed >= DISSOLVE_START_MS) {
            imageShown = true;
            img.style.opacity = '1';
          }
          drawCells(elapsed);
          rafId = requestAnimationFrame(tick);
          return;
        }

        if (!imageShown) {
          imageShown = true;
          img.style.opacity = '1';
        }
        if (!pixelsDone) {
          pixelsDone = true;
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          hideCanvas();
        }

        if (applyGlow(elapsed)) {
          finish();
          return;
        }
        rafId = requestAnimationFrame(tick);
      };

      rafId = requestAnimationFrame(tick);
    };

    const run = async () => {
      const loaded = await waitForImage();
      if (cancelled) return;
      if (!loaded) {
        // Never leave the photo stuck hidden if the image fails.
        restoreImg();
        return;
      }

      const reduceMotion =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (reduceMotion) {
        img.style.transition = 'none';
        img.style.opacity = '0';
        // Flush the hidden state so the opacity transition definitely runs.
        void img.offsetWidth;
        img.style.transition = `opacity ${REDUCED_FADE_MS}ms ease-out`;
        img.style.opacity = '1';
        timeoutId = window.setTimeout(() => {
          timeoutId = 0;
          if (cancelled) return;
          restoreImg();
        }, REDUCED_FADE_MS + 20);
        return;
      }

      startPixelAnimation();
    };

    run();

    return () => {
      cancelled = true;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = 0;
      }
      if (detachLoadListeners) {
        detachLoadListeners();
        detachLoadListeners = null;
      }
      if (stopResizeObservers) {
        stopResizeObservers();
        stopResizeObservers = null;
      }
      hideCanvas();
      restoreRoot();
    };
  }, [imageSrc, replayKey]);

  return (
    <div
      ref={rootRef}
      className={className ? `pixel-reveal ${className}` : 'pixel-reveal'}
      style={{ position: 'relative', overflow: 'hidden', ...style }}
      {...rest}
    >
      {children}
      <canvas
        ref={canvasRef}
        className="pixel-reveal__canvas"
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          display: 'none',
        }}
      />
    </div>
  );
}
