/**
 * Centralized GSAP animation configuration.
 * All timing, easing, and feature flags live here for easy tuning.
 */

// Master toggle — set to false to disable all GSAP animations instantly
export const ANIMATIONS_ENABLED = true;

// Global defaults
export const EASE = 'power3.out';
export const DURATION = 0.8;
export const STAGGER = 0.08;

// ScrollTrigger reveal start point
// "top 85%" means: trigger when the element's top hits 85% of viewport height
export const REVEAL_START = 'top 85%';

// Reduced motion: lighter stagger and distance values
export const REDUCED_STAGGER = 0;
export const REDUCED_DISTANCE = 0;

// Mobile breakpoints
export const MOBILE_BREAKPOINT = 768;
export const TABLET_BREAKPOINT = 1024;

// Distances for reveals (desktop vs mobile)
export const REVEAL_DISTANCE_DESKTOP = 32;
export const REVEAL_DISTANCE_MOBILE = 12;

// CountUp animation duration
export const COUNTUP_DURATION = 1.2;

// Magnetic hover strength
export const MAGNETIC_STRENGTH = 0.3;

// Scroll progress bar height
export const SCROLL_PROGRESS_HEIGHT = 3;

// Debounce delay for ScrollTrigger.refresh()
export const REFRESH_DEBOUNCE = 150;

// Scroll hint (Instagram Reels-style first-visit peek)
export const SCROLL_HINT = {
  // Distance will be calculated at runtime; these are max clamps
  MAX_DISTANCE_DESKTOP: 180,
  MAX_DISTANCE_MOBILE: 120,
  // Minimum peek distance to even bother (if About already visible, skip)
  MIN_PEEK_DISTANCE: 20,
  // Timing (seconds)
  DELAY_AFTER_REVEAL: 3.0,   // wait 3s after page load before starting
  DURATION_UP: 0.45,         // upward movement
  HOLD_DURATION: 0.15,       // pause at top
  DURATION_DOWN: 0.6,        // return down
  INTERRUPT_RETURN_DURATION: 0.2, // quick return when user interrupts
  // Easing
  EASE_UP: 'power2.out',
  EASE_DOWN: 'power2.inOut',
};