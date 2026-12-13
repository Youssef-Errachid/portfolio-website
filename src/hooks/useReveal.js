import { useEffect, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger, prefersReducedMotion, isMobile, scheduleRefresh } from '../animations/gsap';
import {
  ANIMATIONS_ENABLED,
  EASE,
  DURATION,
  STAGGER,
  REVEAL_START,
  REVEAL_DISTANCE_DESKTOP,
  REVEAL_DISTANCE_MOBILE,
  REDUCED_STAGGER,
  REDUCED_DISTANCE,
} from '../animations/config';

/**
 * Reveal animation hook — fade + rise for a container's children.
 * Usage: const ref = useReveal({ selector: '.child', stagger: 0.1, distance: 24 });
 *
 * @param {Object} options
 * @param {string} options.selector - CSS selector for children to animate (default: '[data-reveal]')
 * @param {number} options.stagger - Stagger delay between children (default: from config)
 * @param {number} options.distance - Y distance in px (default: responsive from config)
 * @param {string} options.start - ScrollTrigger start position (default: from config)
 * @param {boolean} options.once - Whether animation runs only once (default: true)
 * @param {Function} options.onComplete - Callback when all animations complete
 * @returns {React.RefObject} ref - Attach to the container element
 */
export function useReveal(options = {}) {
  const {
    selector = '[data-reveal]',
    stagger = STAGGER,
    distance,
    start = REVEAL_START,
    once = true,
    onComplete,
  } = options;

  const containerRef = useRef(null);
  const ctxRef = useRef(null);

  // Resolve distance based on viewport and reduced motion
  const getDistance = () => {
    if (prefersReducedMotion()) return REDUCED_DISTANCE;
    if (distance !== undefined) return distance;
    return isMobile() ? REVEAL_DISTANCE_MOBILE : REVEAL_DISTANCE_DESKTOP;
  };

  const getStagger = () => (prefersReducedMotion() ? REDUCED_STAGGER : stagger);

  useGSAP(
    () => {
      if (!ANIMATIONS_ENABLED || !containerRef.current) return;

      const container = containerRef.current;
      const children = container.querySelectorAll(selector);

      if (!children.length) return;

      // Ensure elements start visible (for no-JS / slow-JS)
      // GSAP.from() with immediateRender handles the initial state
      ctxRef.current = gsap.context(() => {
        gsap.from(children, {
          autoAlpha: 0,
          y: getDistance(),
          ease: EASE,
          duration: DURATION,
          stagger: getStagger(),
          scrollTrigger: {
            trigger: container,
            start,
            once,
            onEnter: () => {
              // Force final state immediately if reduced motion
              if (prefersReducedMotion()) {
                gsap.set(children, { autoAlpha: 1, y: 0, clearProps: 'all' });
              }
            },
            onLeave: () => {
              // Ensure final state after scroll past
              gsap.set(children, { autoAlpha: 1, y: 0, clearProps: 'all' });
            },
            onRefresh: () => {
              // Ensure final state after refresh (e.g., anchor jump)
              gsap.set(children, { autoAlpha: 1, y: 0, clearProps: 'all' });
            },
          },
          immediateRender: true,
          clearProps: 'all',
        });
      }, container);

      // Schedule refresh after fonts/images load
      scheduleRefresh();
    },
    { scope: containerRef }
  );

  // Cleanup handled by useGSAP automatically via context revert
  // But we also ensure ScrollTrigger refresh on unmount to keep things clean
  useEffect(() => {
    return () => {
      if (ctxRef.current) {
        ctxRef.current.revert();
        ctxRef.current = null;
      }
    };
  }, []);

  return containerRef;
}

export default useReveal;