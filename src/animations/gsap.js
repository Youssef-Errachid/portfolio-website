/**
 * Centralized GSAP registration and exports.
 * Import from here everywhere: import { gsap, ScrollTrigger, SplitText, useGSAP } from '../animations/gsap';
 */

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

// Register plugins once
gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

// Global defaults — overridden by config values where needed
gsap.defaults({
  ease: 'power3.out',
  duration: 0.8,
});

// Helper: safely kill all ScrollTriggers in a scope
export function killScrollTriggers(scope) {
  if (!scope) return;
  const triggers = ScrollTrigger.getAll();
  triggers.forEach((trigger) => {
    if (trigger.vars && trigger.vars.trigger && scope.contains(trigger.vars.trigger)) {
      trigger.kill();
    }
  });
}

// Helper: refresh ScrollTrigger with debounce
let refreshTimeout = null;
export function scheduleRefresh(delay = 150) {
  if (refreshTimeout) clearTimeout(refreshTimeout);
  refreshTimeout = setTimeout(() => {
    ScrollTrigger.refresh();
    refreshTimeout = null;
  }, delay);
}

// Helper: check if user prefers reduced motion
export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Helper: check if device supports hover (non-touch)
export const supportsHover = () =>
  window.matchMedia('(hover: hover) and (pointer: fine)').matches;

// Helper: check if mobile viewport
export const isMobile = () => window.innerWidth < 768;

export { gsap, ScrollTrigger, SplitText, useGSAP };