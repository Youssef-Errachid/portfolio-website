import { useEffect, useRef, useCallback } from 'react';
import { ScrollTrigger } from '../animations/gsap';

const STORAGE_KEY = 'last-section';

/**
 * Hook to handle section-based scroll restoration.
 * Replaces browser's pixel-based restoration with section-based restoration.
 * Call once at the app root (App.jsx).
 */
export function useSectionRestore({ activeSection }) {
  const secondScrollTimeoutRef = useRef(null);
  const isScrollingRef = useRef(false);

  useEffect(() => {
    // Disable browser's automatic scroll restoration
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
  }, []);

  // Save current section to sessionStorage
  const saveSection = useCallback(() => {
    try {
      // Determine which section to save based on scroll position and activeSection
      let section;
      if (window.scrollY < 50) {
        section = 'hero';
      } else {
        // activeSection is like '#about', '#skills', etc.
        section = activeSection ? activeSection.replace('#', '') : 'hero';
      }
      sessionStorage.setItem(STORAGE_KEY, section);
    } catch {
      // ignore (private browsing, etc.)
    }
  }, [activeSection]);

  // Save on section change (activeSection updates)
  useEffect(() => {
    saveSection();
  }, [activeSection, saveSection]);

  // Save on page hide / unload
  useEffect(() => {
    const handlePageHide = () => saveSection();
    window.addEventListener('pagehide', handlePageHide);
    window.addEventListener('beforeunload', handlePageHide);
    return () => {
      window.removeEventListener('pagehide', handlePageHide);
      window.removeEventListener('beforeunload', handlePageHide);
    };
  }, [saveSection]);

  // Handle instant scroll to section on load
  useEffect(() => {
    // If there's a hash, let browser handle it
    if (window.location.hash) {
      return;
    }

    let lastSection;
    try {
      lastSection = sessionStorage.getItem(STORAGE_KEY);
    } catch {
      lastSection = null;
    }

    // Default to hero if nothing saved
    const targetSection = lastSection || 'hero';

    const scrollToTarget = (behavior = 'instant') => {
      if (targetSection === 'hero') {
        window.scrollTo({ top: 0, behavior });
        return;
      }

      const targetEl = document.getElementById(targetSection);
      if (!targetEl) return;

      // Calculate header height
      const header = document.querySelector('header.site-header');
      const headerHeight = header ? header.getBoundingClientRect().height : 136;

      const targetTop = targetEl.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({ top: targetTop, behavior });
    };

    let loadHandler = null;

    // Wait for layout to settle: window load + fonts ready + 2 rAF
    const waitForLayout = () => {
      return new Promise((resolve) => {
        const onReady = () => {
          requestAnimationFrame(() => {
            requestAnimationFrame(resolve);
          });
        };

        if (document.readyState === 'complete') {
          document.fonts.ready.then(onReady);
        } else {
          loadHandler = () => {
            document.fonts.ready.then(onReady);
          };
          window.addEventListener('load', loadHandler);
        }
      });
    };

    // Cancel second scroll if user interacts after the first programmatic scroll
    const handleUserInteraction = () => {
      isScrollingRef.current = true;
      if (secondScrollTimeoutRef.current) {
        clearTimeout(secondScrollTimeoutRef.current);
        secondScrollTimeoutRef.current = null;
      }
    };

    waitForLayout().then(() => {
      scrollToTarget('instant');
      // Refresh ScrollTrigger after initial scroll
      ScrollTrigger.refresh();

      window.addEventListener('wheel', handleUserInteraction, { passive: true });
      window.addEventListener('touchstart', handleUserInteraction, { passive: true });
      window.addEventListener('keydown', handleUserInteraction, { passive: true });
      window.addEventListener('pointerdown', handleUserInteraction, { passive: true });

      // Second scroll 500ms later in case async data changed heights
      secondScrollTimeoutRef.current = setTimeout(() => {
        if (!isScrollingRef.current) {
          scrollToTarget('instant');
          ScrollTrigger.refresh();
        }
      }, 500);
    });

    return () => {
      if (secondScrollTimeoutRef.current) {
        clearTimeout(secondScrollTimeoutRef.current);
      }
      if (loadHandler) {
        window.removeEventListener('load', loadHandler);
      }
      window.removeEventListener('wheel', handleUserInteraction);
      window.removeEventListener('touchstart', handleUserInteraction);
      window.removeEventListener('keydown', handleUserInteraction);
      window.removeEventListener('pointerdown', handleUserInteraction);
    };
  }, []); // Run once on mount
}

export default useSectionRestore;