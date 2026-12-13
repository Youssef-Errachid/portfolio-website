import { useEffect, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger, scheduleRefresh } from '../animations/gsap';
import { ANIMATIONS_ENABLED, SCROLL_PROGRESS_HEIGHT } from '../animations/config';

/**
 * Scroll progress bar component — fixed at top of viewport.
 * Shows reading progress as a thin line.
 */
export default function ScrollProgress() {
  const barRef = useRef(null);

  useGSAP(
    () => {
      if (!ANIMATIONS_ENABLED || !barRef.current) return;

      const bar = barRef.current;

      // Set initial scale to 0
      gsap.set(bar, { scaleX: 0, transformOrigin: 'left center' });

      const st = ScrollTrigger.create({
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          gsap.to(bar, {
            scaleX: self.progress,
            duration: 0.1,
            ease: 'none',
            overwrite: 'auto',
          });
        },
        onRefresh: () => {
          // Progress bar should always be accurate after refresh
        },
      });

      // Refresh on hash change (in-page anchor navigation)
      const handleHashChange = () => {
        scheduleRefresh(100);
      };
      window.addEventListener('hashchange', handleHashChange);

      return () => {
        st.kill();
        window.removeEventListener('hashchange', handleHashChange);
      };
    },
    { scope: barRef }
  );

  return (
    <div
      ref={barRef}
      className="scroll-progress"
      role="progressbar"
      aria-valuenow={0}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Page scroll progress"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: SCROLL_PROGRESS_HEIGHT,
        background: 'var(--accent)',
        transformOrigin: 'left center',
        zIndex: 9999,
        pointerEvents: 'none',
      }}
    />
  );
}