import { useEffect, useRef, useState } from 'react';
import { SITE } from '../data/site';
import { NAV_LINKS } from '../constants/navigation';
import { useReveal } from '../hooks/useReveal';
import { scrollToSection } from '../utils/scroll';
import {
  gsap,
  useGSAP,
  prefersReducedMotion as isReducedMotion,
  scheduleRefresh,
} from '../animations/gsap';
import { ANIMATIONS_ENABLED, DURATION, EASE } from '../animations/config';
import './Footer.css';

/**
 * Modern "giant wordmark" footer.
 * Top row: brand, link columns (Navigate / Connect / Resources), contact CTA.
 * Bottom bar: copyright + built-with, small links + back-to-top.
 * Giant cropped ERRACHID wordmark sits behind the content at the bottom.
 */

const CONNECT_ITEMS = [
  { label: 'GitHub', href: SITE.links.github, icon: 'fab fa-github', external: true },
  { label: 'LinkedIn', href: SITE.links.linkedin, icon: 'fab fa-linkedin-in', external: true },
  { label: 'HackerRank', href: SITE.links.hackerrank, icon: 'fab fa-hackerrank', external: true },
  { label: 'Stack Overflow', href: SITE.links.stackoverflow, icon: 'fab fa-stack-overflow', external: true },
  { label: 'Email', href: `mailto:${SITE.email}`, icon: 'fas fa-envelope', external: false },
  { label: 'Resume', href: SITE.resumeUrl, icon: 'fas fa-file-alt', external: true },
];

const SOCIAL_ITEMS = CONNECT_ITEMS.filter((item) =>
  ['GitHub', 'LinkedIn', 'HackerRank', 'Stack Overflow'].includes(item.label)
);
const RESOURCE_ITEMS = CONNECT_ITEMS.filter((item) =>
  ['Email', 'Resume'].includes(item.label)
);

const BOTTOM_LINKS = [
  { label: 'Resume', href: SITE.resumeUrl, external: true },
  { label: 'GitHub', href: SITE.links.github, external: true },
  { label: 'LinkedIn', href: SITE.links.linkedin, external: true },
];

export default function Footer() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const footerRef = useReveal({ selector: '[data-reveal]', stagger: 0.06 });
  const wordmarkRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const handler = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener?.('change', handler);
    return () => mq.removeEventListener?.('change', handler);
  }, []);

  // Giant wordmark rises slightly as it enters the viewport.
  useGSAP(
    () => {
      if (!ANIMATIONS_ENABLED || !wordmarkRef.current || isReducedMotion()) return;

      gsap.fromTo(
        wordmarkRef.current,
        { autoAlpha: 0, xPercent: -50, yPercent: 28, y: 40 },
        {
          autoAlpha: 1,
          xPercent: -50,
          yPercent: 28,
          y: 0,
          duration: DURATION,
          ease: EASE,
          immediateRender: true,
          clearProps: 'opacity,visibility,transform',
          scrollTrigger: {
            trigger: wordmarkRef.current,
            start: 'top bottom',
            once: true,
          },
        }
      );

      scheduleRefresh();
    },
    { scope: footerRef, dependencies: [] }
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer" ref={footerRef}>
      <div className="site-footer__inner container">
        <div className="site-footer__grid">
          {/* Brand column */}
          <div className="site-footer__brand" data-reveal>
            <a
              href="#hero"
              className="site-footer__logo"
              aria-label={`${SITE.name} - Home`}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#hero');
              }}
            >
              <span className="site-footer__logo-bracket">&lt;</span>
              <span className="site-footer__logo-text">{SITE.name}</span>
              <span className="site-footer__logo-slash">/&gt;</span>
            </a>
            <p className="site-footer__tagline">
              <span className="site-footer__tagline-line">
                Full-Stack Developer — Java · Spring Boot · React · AI (RAG).
              </span>
              <span className="site-footer__tagline-line">
                Based in {SITE.location}.
              </span>
            </p>
            <p className="site-footer__status">
              <span className="site-footer__status-dot" aria-hidden="true" />
              Open to work
            </p>
          </div>

          {/* Link columns */}
          <nav className="site-footer__nav" aria-label="Footer" data-reveal>
            <div className="site-footer__col">
              <h3 className="site-footer__heading">Navigate</h3>
              <ul className="site-footer__list">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="site-footer__link"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(link.href);
                      }}
                    >
                      {link.footerLabel ?? link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="site-footer__col">
              <h3 className="site-footer__heading">Connect</h3>
              <ul className="site-footer__list">
                {SOCIAL_ITEMS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="site-footer__link"
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                    >
                      <i className={item.icon} aria-hidden="true" />
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="site-footer__col">
              <h3 className="site-footer__heading">Resources</h3>
              <ul className="site-footer__list">
                {RESOURCE_ITEMS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="site-footer__link"
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                    >
                      <i className={item.icon} aria-hidden="true" />
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          {/* Contact CTA */}
          <div className="site-footer__cta" data-reveal>
            <h3 className="site-footer__cta-title">Let&apos;s work together</h3>
            <p className="site-footer__cta-text">
              Have a project, a role, or an idea? Let&apos;s build something reliable.
            </p>
            <a
              href="#contact"
              className="site-footer__cta-link"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#contact');
              }}
            >
              <span className="site-footer__cta-label">Get in touch</span>
              <span className="site-footer__cta-icon" aria-hidden="true">
                <i className="fas fa-arrow-right" />
              </span>
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="site-footer__bottom" data-reveal>
          <div className="site-footer__bottom-left">
            <p className="site-footer__copyright">
              &copy; {currentYear} {SITE.name}. All rights reserved.
            </p>
            <span className="site-footer__built">Built with React &amp; Vite</span>
          </div>

          <div className="site-footer__bottom-right">
            {BOTTOM_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="site-footer__bottom-link"
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              className="site-footer__back-to-top"
              onClick={scrollToTop}
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <i className="fas fa-arrow-up" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Giant cropped wordmark behind the content */}
      <div className="footer-wordmark" aria-hidden="true" ref={wordmarkRef}>
        ERRACHID
      </div>
    </footer>
  );
}
