import { useEffect, useRef } from 'react';

/**
 * Background visual layer: mouse-following glow + bokeh parallax.
 * Each bokeh orb has a unique depth factor so it drifts at a different
 * speed relative to the cursor, creating a layered 3-D feel.
 */

// depth: how strongly each orb reacts to the mouse (higher = more movement)
const BOKEH_CONFIG = [
  { cls: 'bokeh-1',  depth: 0.018 },
  { cls: 'bokeh-2',  depth: 0.025 },
  { cls: 'bokeh-3',  depth: 0.032 },
  { cls: 'bokeh-4',  depth: 0.014 },
  { cls: 'bokeh-5',  depth: 0.022 },
  { cls: 'bokeh-6',  depth: 0.045 },
  { cls: 'bokeh-7',  depth: 0.055 },
  { cls: 'bokeh-8',  depth: 0.06  },
  { cls: 'bokeh-9',  depth: 0.05  },
  { cls: 'bokeh-10', depth: 0.065 },
  { cls: 'bokeh-11', depth: 0.016 },
  { cls: 'bokeh-12', depth: 0.02  },
  { cls: 'bokeh-13', depth: 0.008 },
  { cls: 'bokeh-14', depth: 0.012 },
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

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    /* ── Event listeners ─────────────────────────────────────── */
    const onMouseMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      setPointerGlow(e.clientX, e.clientY);
    };
    const onTouchMove = (e) => {
      const t = e.touches[0];
      if (!t) return;
      mouseRef.current = { x: t.clientX, y: t.clientY };
      setPointerGlow(t.clientX, t.clientY);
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

      <div className="particles"></div>
      <div className="gradient-blob"></div>
      <div className="gradient-blob two"></div>

      {/* Bokeh parallax layer */}
      <div className="bokeh-layer" aria-hidden="true">
        <div className="bokeh bokeh-1"></div>
        <div className="bokeh bokeh-2"></div>
        <div className="bokeh bokeh-3"></div>
        <div className="bokeh bokeh-4"></div>
        <div className="bokeh bokeh-5"></div>
        <div className="bokeh bokeh-6"></div>
        <div className="bokeh bokeh-7"></div>
        <div className="bokeh bokeh-8"></div>
        <div className="bokeh bokeh-9"></div>
        <div className="bokeh bokeh-10"></div>
        <div className="bokeh bokeh-11"></div>
        <div className="bokeh bokeh-12"></div>
        <div className="bokeh bokeh-13"></div>
        <div className="bokeh bokeh-14"></div>
      </div>
    </>
  );
}

