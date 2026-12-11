import { useTypewriter } from "../hooks/useTypewriter";
import { LastPush } from "../features/github/components";

/**
 * Hero section with typewriter effect, profile image, and CTA buttons.
 */
export default function Hero() {
  const typewriterText = useTypewriter();

  return (
    <section id="hero">
      <div className="container hero-grid">
        <div className="hero-content reveal">
          <p className="hero-eyebrow">Hi, my name is</p>
          <h1 className="hero-title">Youssef Errachid.</h1>
          <h2 className="hero-subtitle" aria-live="polite">
            <span id="typewriter">{typewriterText}</span>
            <span className="typewriter-caret" aria-hidden="true">|</span>
          </h2>
          <p className="hero-desc">
            I&apos;m a self-driven Full-Stack Developer specializing in building
            (and occasionally designing) exceptional digital experiences.
            Currently, I&apos;m focused on building accessible, human-centered
            products and expanding my technological horizons.
          </p>
          <div className="hero-cta">
            <a href="#projects" className="btn">
              Check out my work!
            </a>
            <a href="#contact" className="btn btn-fill">
              Get in Touch
              <i
                className="fas fa-arrow-right"
                aria-hidden="true"
              ></i>
            </a>
          </div>
          <LastPush />
        </div>

        <div className="hero-image-wrapper reveal">
          <div className="hero-image-simple">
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