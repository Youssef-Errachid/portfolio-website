import { useRef } from 'react';
import { useGSAP } from '../animations/gsap';
import { gsap, prefersReducedMotion, isMobile, scheduleRefresh } from '../animations/gsap';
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
      if (prefersReducedMotion()) return;

      const container = containerRef.current;
      const children = container.querySelectorAll(selector);

      if (!children.length) return;

      // GSAP.from() with immediateRender handles the initial state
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
        },
        immediateRender: true,
        clearProps: 'opacity,visibility,transform',
      });

      // Schedule refresh after fonts/images load
      scheduleRefresh();
    },
    { scope: containerRef }
  );

  return containerRef;
}

export default useReveal;