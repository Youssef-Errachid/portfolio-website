import { useTypewriter, PHRASES } from "../hooks/useTypewriter";
import { LastPush } from "../features/github/components";
import { useReveal } from "../hooks/useReveal";
import { useScrollHint } from "../hooks/useScrollHint";
import { useGithub } from "../features/github/GithubProvider";
import { CONTACT_INFO } from "../constants/contact";
import { useRef, useState } from "react";
import { scrollToSection } from "../utils/scroll";

const TECH_CHIPS = ['Java', 'Spring Boot', 'React', 'Node.js', 'Python'];

/**
 * Hero section with typewriter effect, profile image, and CTA buttons.
 */
export default function Hero() {
  const typewriterText = useTypewriter();
  const heroContentRef = useReveal({ selector: '[data-reveal]', stagger: 0.1 });
  const heroImageRef = useReveal({ selector: '[data-reveal]', stagger: 0 });
  const heroSectionRef = useRef(null);
  const [imgFailed, setImgFailed] = useState(false);
  const { data: githubData } = useGithub();

  // Scroll hint animates the main container; needs Hero section ref for bounds
  useScrollHint({ heroRef: heroSectionRef });

  return (
    <section id="hero" tabIndex={-1} ref={heroSectionRef}>
      <div className="container hero-grid">
        <div className="hero-content" ref={heroContentRef}>
          <p className="hero-eyebrow" data-reveal>Hi, my name is</p>
          <h1 className="hero-title" data-reveal>Youssef Errachid.</h1>
          <h2 className="hero-subtitle" data-reveal>
            <span className="sr-only">{PHRASES.join(' ')}</span>
            <span id="typewriter" aria-hidden="true">{typewriterText}</span>
            <span className="typewriter-caret" aria-hidden="true">|</span>
          </h2>
          <p className="hero-desc" data-reveal>
            <span className="hero-desc--full">
              I&apos;m a self-driven Full-Stack Developer specializing in building
              (and occasionally designing) exceptional digital experiences.
              Currently a Software Developer Intern at SNRT in Rabat, building an
              AI-powered (RAG) search system over documents and audio.
            </span>
            <span className="hero-desc--short">
              Full-Stack Developer, currently an intern at{' '}
              <span className="hero-highlight">SNRT</span> in Rabat building an
              AI-powered (<span className="hero-highlight">RAG</span>) search
              system over documents and audio.
            </span>
          </p>

          <div className="hero-tech" data-reveal aria-label="Core technologies">
            {TECH_CHIPS.map((tech) => (
              <span key={tech} className="skill-tag">{tech}</span>
            ))}
          </div>

          <div className="hero-cta" data-reveal>
            <a
              href="#projects"
              className="btn hero-cta__work"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#projects');
              }}
            >
              <span className="hero-cta__label-desktop">Check out my work!</span>
              <span className="hero-cta__label-mobile">View work</span>
            </a>
            <a
              href="#contact"
              className="btn btn-fill hero-cta__contact"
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
            <a
              href="/files/Youssef-Errachid-CV.pdf"
              className="btn hero-cta__cv"
              download
            >
              <i className="fas fa-download" aria-hidden="true"></i>
              Download CV
            </a>
          </div>

          <div className="hero-socials" data-reveal aria-label="Social links">
            <a
              href={CONTACT_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-btn"
              aria-label="GitHub profile"
            >
              <i className="fab fa-github" aria-hidden="true"></i>
            </a>
            <a
              href={CONTACT_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-btn"
              aria-label="LinkedIn profile"
            >
              <i className="fab fa-linkedin-in" aria-hidden="true"></i>
            </a>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="hero-social-btn"
              aria-label={`Send email to ${CONTACT_INFO.email}`}
            >
              <i className="fas fa-envelope" aria-hidden="true"></i>
            </a>
          </div>

          <div className="hero-last-push" data-reveal>
            <LastPush data={githubData} />
          </div>

          <button
            type="button"
            className="hero-scroll-hint"
            data-reveal
            onClick={() => scrollToSection('#about')}
            aria-label="Scroll to About section"
          >
            <i className="fas fa-chevron-down" aria-hidden="true"></i>
          </button>
        </div>

        {!imgFailed && (
          <div className="hero-image-wrapper" ref={heroImageRef}>
            <div className="hero-image-simple" data-reveal>
              <img
                src="/images/profile.png"
                alt="Youssef Errachid"
                className="hero-img-clean"
                onError={() => setImgFailed(true)}
              />
            </div>
            <div className="hero-status" data-reveal>
              <span className="hero-status__dot" aria-hidden="true" />
              <span>Open to work</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
