/**
 * Shared scroll helper for in-page section navigation.
 */

import { prefersReducedMotion } from '../animations/gsap';

export function scrollToSection(href) {
  const id = href.replace('#', '');
  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    target.focus({ preventScroll: true });
  }
}
