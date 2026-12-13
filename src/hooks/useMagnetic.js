import { useEffect, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, prefersReducedMotion, supportsHover } from '../animations/gsap';
import { ANIMATIONS_ENABLED, MAGNETIC_STRENGTH, EASE, DURATION } from '../animations/config';

/**
 * Magnetic hover effect hook — element follows cursor within bounds.
 * Usage: const ref = useMagnetic({ strength: 0.3, radius: 100 });
 *
 * @param {Object} options
 * @param {number} options.strength - Magnetic pull strength 0-1 (default: from config)
 * @param {number} options.radius - Activation radius in px (default: element width/2)
 * @param {boolean} options.enableOnTouch - Enable on touch devices (default: false)
 * @returns {React.RefObject} ref - Attach to the element to make magnetic
 */
export function useMagnetic(options = {}) {
  const { strength = MAGNETIC_STRENGTH, radius, enableOnTouch = false } = options;
  const elementRef = useRef(null);
  const ctxRef = useRef(null);
  const boundsRef = useRef(null);

  useGSAP(
    () => {
      if (!ANIMATIONS_ENABLED || !elementRef.current) return;

      // Skip if reduced motion or touch device without hover support
      if (prefersReducedMotion() || (!enableOnTouch && !supportsHover())) {
        return;
      }

      const el = elementRef.current;

      ctxRef.current = gsap.context(() => {
        let rafId = null;
        let isInside = false;

        const getBounds = () => {
          const rect = el.getBoundingClientRect();
          boundsRef.current = {
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2,
            width: rect.width,
            height: rect.height,
            radius: radius || Math.max(rect.width, rect.height) / 2,
          };
        };

        const onMouseMove = (e) => {
          if (!boundsRef.current) getBounds();
          const bounds = boundsRef.current;
          if (!bounds) return;

          const dx = e.clientX - bounds.x;
          const dy = e.clientY - bounds.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < bounds.radius) {
            isInside = true;
            const x = dx * strength;
            const y = dy * strength;
            gsap.to(el, {
              x,
              y,
              duration: 0.3,
              ease: 'power3.out',
              overwrite: 'auto',
            });
          } else if (isInside) {
            isInside = false;
            gsap.to(el, {
              x: 0,
              y: 0,
              duration: 0.5,
              ease: 'elastic.out(1, 0.5)',
              overwrite: 'auto',
            });
          }
        };

        const onMouseLeave = () => {
          if (isInside) {
            isInside = false;
            gsap.to(el, {
              x: 0,
              y: 0,
              duration: 0.5,
              ease: 'elastic.out(1, 0.5)',
              overwrite: 'auto',
            });
          }
        };

        const onResize = () => {
          getBounds();
        };

        getBounds();
        window.addEventListener('mousemove', onMouseMove);
        el.addEventListener('mouseleave', onMouseLeave);
        window.addEventListener('resize', onResize);

        return () => {
          window.removeEventListener('mousemove', onMouseMove);
          el.removeEventListener('mouseleave', onMouseLeave);
          window.removeEventListener('resize', onResize);
          if (rafId) cancelAnimationFrame(rafId);
        };
      }, el);
    },
    { scope: elementRef }
  );

  useEffect(() => {
    return () => {
      if (ctxRef.current) {
        ctxRef.current.revert();
        ctxRef.current = null;
      }
    };
  }, []);

  return elementRef;
}

export default useMagnetic;