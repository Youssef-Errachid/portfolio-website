import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../animations/gsap';

/**
 * Background visual layer: mouse-following glow + bokeh parallax.
 * Each bokeh orb has a unique depth factor so it drifts at a different
 * speed relative to the cursor, creating a layered 3-D feel.
 */

// depth: how strongly each orb reacts to the mouse (higher = more movement)
// Reduced from 14 to 6 orbs, larger, slower, lower opacity
const BOKEH_CONFIG = [
  { cls: 'bokeh-1',  depth: 0.012 },
  { cls: 'bokeh-2',  depth: 0.018 },
  { cls: 'bokeh-3',  depth: 0.022 },
  { cls: 'bokeh-4',  depth: 0.010 },
  { cls: 'bokeh-5',  depth: 0.016 },
  { cls: 'bokeh-6',  depth: 0.008 },
];

export default function Background() {
  const mouseRef = useRef({ x: 0, y: 0 });
  const curRef   = useRef({ x: 0, y: 0 });
  const rafRef   = useRef(null);

  useEffect(() => {
    /* ── Mouse-glow (existing cursor tracker) ─────────────────── */
    const mouseGlow  = document.querySelector('.mouse-glow');
    const mouseRings = document.querySelectorAll('.mouse-ring');

    const setPointerGlow = (x, y) => {
      if (!mouseGlow) return;
      mouseGlow.style.left = `${x}px`;
      mouseGlow.style.top  = `${y}px`;
      mouseRings.forEach((ring, i) => {
        ring.style.left = `${x + (i + 1) * 24}px`;
        ring.style.top  = `${y - (i + 1) * 20}px`;
      });
    };

    setPointerGlow(window.innerWidth / 2, window.innerHeight / 2);

    /* ── Bokeh parallax setup ─────────────────────────────────── */
    const bokehEls = BOKEH_CONFIG.map(({ cls, depth }) => ({
      el: document.querySelector(`.${cls}`),
      depth,
    }));

    mouseRef.current = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    curRef.current   = { ...mouseRef.current };

    const lerp = (a, b, t) => a + (b - a) * t;
    const reduceMotion = prefersReducedMotion();

    const tick = () => {
      curRef.current.x = lerp(curRef.current.x, mouseRef.current.x, 0.06);
      curRef.current.y = lerp(curRef.current.y, mouseRef.current.y, 0.06);

      const cx = curRef.current.x - window.innerWidth  / 2;
      const cy = curRef.current.y - window.innerHeight / 2;

      bokehEls.forEach(({ el, depth }) => {
        if (!el) return;
        const dx = cx * depth * 1.2;
        const dy = cy * depth * 1.2;
        el.style.transform = `translate(${dx}px, ${dy}px)`;
      });

      if (
        Math.abs(curRef.current.x - mouseRef.current.x) < 0.5 &&
        Math.abs(curRef.current.y - mouseRef.current.y) < 0.5
      ) {
        rafRef.current = null;
        return;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (reduceMotion || rafRef.current !== null) return;
      rafRef.current = requestAnimationFrame(tick);
    };

    startLoop();

    /* ── Event listeners ─────────────────────────────────────── */
    const onMouseMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      setPointerGlow(e.clientX, e.clientY);
      startLoop();
    };
    const onTouchMove = (e) => {
      const t = e.touches[0];
      if (!t) return;
      mouseRef.current = { x: t.clientX, y: t.clientY };
      setPointerGlow(t.clientX, t.clientY);
      startLoop();
    };
    const onResize = () => {
      mouseRef.current = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
      setPointerGlow(mouseRef.current.x, mouseRef.current.y);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('resize',    onResize);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('resize',    onResize);
    };
  }, []);

  return (
    <>
      {/* Mouse glow tracker */}
      <div className="background-layer" aria-hidden="true">
        <div className="mouse-glow"></div>
        <div className="mouse-ring ring-one"></div>
        <div className="mouse-ring ring-two"></div>
      </div>

      {/* Bokeh parallax layer - 6 orbs only */}
      <div className="bokeh-layer" aria-hidden="true">
        <div className="bokeh bokeh-1"></div>
        <div className="bokeh bokeh-2"></div>
        <div className="bokeh bokeh-3"></div>
        <div className="bokeh bokeh-4"></div>
        <div className="bokeh bokeh-5"></div>
        <div className="bokeh bokeh-6"></div>
      </div>
    </>
  );
}

