import { useTypewriter } from "../hooks/useTypewriter";
import { LastPush } from "../features/github/components";
import { useReveal } from "../hooks/useReveal";
import { useScrollHint } from "../hooks/useScrollHint";
import { useGithub } from "../features/github/GithubProvider";
import { useRef, useEffect, useState } from "react";

/**
 * Hero section with typewriter effect, profile image, and CTA buttons.
 */
export default function Hero() {
  const typewriterText = useTypewriter();
  const heroContentRef = useReveal({ selector: '[data-reveal]', stagger: 0.1 });
  const heroImageRef = useReveal({ selector: '[data-reveal]', stagger: 0 });
  const heroSectionRef = useRef(null);
  const [prefersReducedMotionState, setPrefersReducedMotionState] = useState(false);
  const { data: githubData } = useGithub();

  // Scroll hint animates the main container; needs Hero section ref for bounds
  useScrollHint({ heroRef: heroSectionRef });

  // Track reduced motion preference
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotionState(mq.matches);
    const handler = (e) => setPrefersReducedMotionState(e.matches);
    mq.addEventListener?.('change', handler);
    return () => mq.removeEventListener?.('change', handler);
  }, []);

  const scrollToSection = (href) => {
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotionState ? 'auto' : 'smooth' });
      target.focus({ preventScroll: true });
    }
  };

  return (
    <section id="hero" ref={heroSectionRef}>
      <div className="container hero-grid">
        <div className="hero-content" ref={heroContentRef}>
          <p className="hero-eyebrow" data-reveal>Hi, my name is</p>
          <h1 className="hero-title" data-reveal>Youssef Errachid.</h1>
          <h2 className="hero-subtitle" aria-live="polite" data-reveal>
            <span id="typewriter">{typewriterText}</span>
            <span className="typewriter-caret" aria-hidden="true">|</span>
          </h2>
          <p className="hero-desc" data-reveal>
            I&apos;m a self-driven Full-Stack Developer specializing in building
            (and occasionally designing) exceptional digital experiences.
            Currently a Software Developer Intern at SNRT in Rabat, building an
            AI-powered (RAG) search system over documents and audio.
          </p>
          <div className="hero-cta" data-reveal>
            <a
              href="#projects"
              className="btn"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#projects');
              }}
            >
              Check out my work!
            </a>
            <a
              href="#contact"
              className="btn btn-fill"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#contact');
              }}
            >
              Get in Touch
              <i
                className="fas fa-arrow-right"
                aria-hidden="true"
              ></i>
            </a>
          </div>
          <div data-reveal>
            <LastPush data={githubData} />
          </div>
        </div>

        <div className="hero-image-wrapper" ref={heroImageRef}>
          <div className="hero-image-simple" data-reveal>
            <img
              src="/images/profile.png"
              alt="Youssef Errachid"
              className="hero-img-clean"
              onError={(e) => {
                if (e.target.dataset.fallback) return;
                e.target.dataset.fallback = "1";
                e.target.src =
                  "https://images.unsplash.com/photo-1549692520-acc6669e2f0c?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80";
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}