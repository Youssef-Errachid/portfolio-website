import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../animations/gsap';
import { ANIMATIONS_ENABLED, COUNTUP_DURATION, EASE, REVEAL_START } from '../animations/config';

/**
 * CountUp animation hook — animates a number from 0 to target value.
 * Usage: const { ref, count } = useCountUp({ end: 1234, duration: 1.5 });
 *
 * @param {Object} options
 * @param {number} options.end - Target number to count to
 * @param {number} options.start - Starting number (default: 0)
 * @param {number} options.duration - Animation duration in seconds (default: from config)
 * @param {string} options.ease - GSAP easing (default: from config)
 * @param {string} options.start - ScrollTrigger start position (default: from config)
 * @param {boolean} options.once - Run only once (default: true)
 * @param {Function} options.formatter - Custom formatting function (default: toLocaleString)
 * @returns {Object} { ref, count } - Attach ref to element, display count value
 */
export function useCountUp(options = {}) {
  const {
    end = 0,
    start = 0,
    duration = COUNTUP_DURATION,
    ease = EASE,
    start: scrollStart = REVEAL_START,
    once = true,
    formatter = (val) => Math.round(val).toLocaleString(),
  } = options;

  const elementRef = useRef(null);
  const [count, setCount] = useState(start);
  const objRef = useRef({ value: start });
  const ctxRef = useRef(null);

  useGSAP(
    () => {
      if (!ANIMATIONS_ENABLED || !elementRef.current) return;

      const el = elementRef.current;

      // If reduced motion, show final value immediately
      if (prefersReducedMotion()) {
        setCount(formatter(end));
        objRef.current.value = end;
        return;
      }

      ctxRef.current = gsap.context(() => {
        objRef.current.value = start;
        setCount(formatter(start));

        gsap.to(objRef.current, {
          value: end,
          duration,
          ease,
          scrollTrigger: {
            trigger: el,
            start: scrollStart,
            once,
            onEnter: () => {
              // Animation will run
            },
            onLeave: () => {
              // Ensure final value
              setCount(formatter(end));
            },
            onRefresh: () => {
              // Ensure final value after refresh
              setCount(formatter(end));
            },
          },
          onUpdate: () => {
            setCount(formatter(objRef.current.value));
          },
          onComplete: () => {
            setCount(formatter(end));
          },
          immediateRender: true,
        });
      }, el);

      // Schedule refresh for layout changes
      setTimeout(() => ScrollTrigger.refresh(), 100);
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

  return { ref: elementRef, count };
}

export default useCountUp;