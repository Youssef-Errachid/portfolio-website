import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger, prefersReducedMotion, isMobile } from '../animations/gsap';
import {
  ANIMATIONS_ENABLED,
  SCROLL_HINT,
} from '../animations/config';

/**
 * Scroll hint animation hook — one-time subtle upward peek to reveal next section.
 * Similar to Instagram Reels first-time scroll hint.
 *
 * Waits 3 seconds after page load, then checks if user is still at Hero top.
 * If so, animates the main container upward to reveal About section, then returns.
 *
 * @param {Object} options
 * @param {React.RefObject} options.heroRef - Ref to the Hero section element (for bounds calculation and finding main)
 * @returns {void}
 */
export function useScrollHint({ heroRef }) {
  const hasShownRef = useRef(false);
  const tlRef = useRef(null);
  const delayedCallRef = useRef(null);
  const listenersAttachedRef = useRef(false);
  const mainElRef = useRef(null);

  // Find the main container from the hero section
  const findMainContainer = () => {
    if (mainElRef.current) return mainElRef.current;
    const hero = heroRef?.current;
    if (!hero) return null;
    // The .container.hero-grid is a child of the hero section, not an ancestor.
    // Walk down to find it.
    let el = hero.firstElementChild;
    while (el) {
      if (el.classList.contains('container')) {
        mainElRef.current = el;
        return el;
      }
      el = el.nextElementSibling;
    }
    return null;
  };

  // Find the ScrollTrigger for #about and play its animation
  const playAboutReveal = () => {
    const triggers = ScrollTrigger.getAll();
    const aboutTrigger = triggers.find(
      (t) => t.vars.trigger && t.vars.trigger.id === 'about'
    );
    if (aboutTrigger && aboutTrigger.animation) {
      // Play the reveal animation immediately (it will be at progress 0)
      aboutTrigger.animation.play();
    }
  };

  // Calculate the peek distance needed to reveal About heading
  const calculatePeekDistance = () => {
    const hero = heroRef.current;
    const about = document.getElementById('about');
    if (!hero || !about) return 0;

    const aboutHeading = about.querySelector('.section-heading');
    if (!aboutHeading) return 0;

    const headingTop = aboutHeading.getBoundingClientRect().top;
    const viewportHeight = window.innerHeight;

    // Distance from bottom of viewport to top of About heading
    // We need to move up so that headingTop becomes visible (above viewport bottom)
    // Add some extra padding (60px) so it's clearly visible
    const neededDistance = headingTop - viewportHeight + 60;

    // Clamp to sensible maximums
    const maxDistance = isMobile()
      ? SCROLL_HINT.MAX_DISTANCE_MOBILE
      : SCROLL_HINT.MAX_DISTANCE_DESKTOP;

    return Math.min(Math.max(neededDistance, SCROLL_HINT.MIN_PEEK_DISTANCE), maxDistance);
  };

  // Check if About content is already visible (skip hint)
  const isAboutAlreadyVisible = () => {
    const about = document.getElementById('about');
    if (!about) return false;
    const aboutRect = about.getBoundingClientRect();
    // If About's top is already in the viewport (or very close), skip
    return aboutRect.top < window.innerHeight * 0.9;
  };

  // Check if hero is still in view at top of page
  const isHeroAtTop = () => {
    const hero = heroRef.current;
    if (!hero) return false;
    const rect = hero.getBoundingClientRect();
    // Hero top should be at or near viewport top (within 10px)
    return rect.top >= -10 && rect.top <= window.innerHeight;
  };

  // Interrupt handler - called on any user interaction
  const handleInterrupt = () => {
    // Kill delayed call if still waiting
    if (delayedCallRef.current) {
      delayedCallRef.current.kill();
      delayedCallRef.current = null;
    }
    // Kill animation if running
    const tl = tlRef.current;
    if (tl && tl.isActive()) {
      tl.kill();
    }
    // Quick return to y: 0
    const main = mainElRef.current;
    if (main) {
      gsap.to(main, {
        y: 0,
        duration: SCROLL_HINT.INTERRUPT_RETURN_DURATION,
        ease: 'power2.out',
        clearProps: 'transform',
      });
    }
    hasShownRef.current = true;
    // Mark hint as shown for this session
    try {
      sessionStorage.setItem('scroll-hint-shown', 'true');
    } catch {
      // ignore (private browsing, etc.)
    }
    removeListeners();
  };

  const attachListeners = () => {
    if (listenersAttachedRef.current) return;
    window.addEventListener('wheel', handleInterrupt, { passive: true, capture: true });
    window.addEventListener('touchstart', handleInterrupt, { passive: true, capture: true });
    window.addEventListener('pointerdown', handleInterrupt, { passive: true, capture: true });
    window.addEventListener('keydown', handleInterrupt, { passive: true, capture: true });
    window.addEventListener('scroll', handleInterrupt, { passive: true, capture: true });
    listenersAttachedRef.current = true;
  };

  const removeListeners = () => {
    if (!listenersAttachedRef.current) return;
    window.removeEventListener('wheel', handleInterrupt, { capture: true });
    window.removeEventListener('touchstart', handleInterrupt, { capture: true });
    window.removeEventListener('pointerdown', handleInterrupt, { capture: true });
    window.removeEventListener('keydown', handleInterrupt, { capture: true });
    window.removeEventListener('scroll', handleInterrupt, { capture: true });
    listenersAttachedRef.current = false;
  };

  // The actual hint animation logic
  const startHint = () => {
    delayedCallRef.current = null;

    // Early exit if already shown
    if (hasShownRef.current) return;

    const main = findMainContainer();
    const hero = heroRef.current;
    if (!main || !hero) return;

    // Check conditions at the moment the delay ends
    if (window.location.hash || window.scrollY > 10 || isAboutAlreadyVisible() || !isHeroAtTop()) {
      return;
    }

    // Start the reveal animation for About immediately so it's visible during peek
    playAboutReveal();

    // Attach interrupt listeners for the animation duration
    attachListeners();

    // Calculate distance
    const distance = calculatePeekDistance();
    if (distance < SCROLL_HINT.MIN_PEEK_DISTANCE) {
      removeListeners();
      return;
    }

    // Build and play timeline immediately (no delay)
    const tl = gsap.timeline({
      onComplete: () => {
        hasShownRef.current = true;
        // Mark hint as shown for this session
        try {
          sessionStorage.setItem('scroll-hint-shown', 'true');
        } catch {
          // ignore (private browsing, etc.)
        }
        removeListeners();
        if (main) {
          gsap.set(main, { clearProps: 'transform' });
        }
      },
      onInterrupt: () => {
        removeListeners();
      },
    });

    tlRef.current = tl;

    // Upward peek
    tl.to(main, {
      y: -distance,
      duration: SCROLL_HINT.DURATION_UP,
      ease: SCROLL_HINT.EASE_UP,
    })
      // Tiny hold at the top
      .to({}, { duration: SCROLL_HINT.HOLD_DURATION })
      // Smooth return
      .to(main, {
        y: 0,
        duration: SCROLL_HINT.DURATION_DOWN,
        ease: SCROLL_HINT.EASE_DOWN,
      });
  };

  useGSAP(
    () => {
      if (!ANIMATIONS_ENABLED || prefersReducedMotion()) return;

      // Don't run if page loaded with hash (deep link to section)
      if (window.location.hash) return;

      // Don't run if already scrolled past hero
      if (window.scrollY > 10) return;

      // Check if hint was already shown this session
      let hintShownThisSession = false;
      try {
        hintShownThisSession = sessionStorage.getItem('scroll-hint-shown') === 'true';
      } catch {
        hintShownThisSession = false;
      }
      if (hintShownThisSession) return;

      // Schedule the hint to start after 3 seconds, but only after window 'load' fires
      // This ensures section-restore scroll from useSectionRestore has finished
      const scheduleHint = () => {
        delayedCallRef.current = gsap.delayedCall(SCROLL_HINT.DELAY_AFTER_REVEAL, startHint);
        attachListeners();
      };

      if (document.readyState === 'complete') {
        scheduleHint();
      } else {
        window.addEventListener('load', scheduleHint, { once: true });
      }

      // Cleanup on unmount / StrictMode double-mount
      return () => {
        // Kill delayed call if still pending
        if (delayedCallRef.current) {
          delayedCallRef.current.kill();
          delayedCallRef.current = null;
        }
        // Kill animation if running
        if (tlRef.current) {
          tlRef.current.kill();
          tlRef.current = null;
        }
        removeListeners();
        // Remove load listener if still attached
        window.removeEventListener('load', scheduleHint);
        // Only clear transform if we're not in the middle of a user interrupt
        const main = mainElRef.current;
        if (main && !hasShownRef.current) {
          gsap.set(main, { clearProps: 'transform' });
        }
      };
    },
    { scope: heroRef, dependencies: [] }
  );
}

export default useScrollHint;