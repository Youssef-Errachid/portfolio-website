import { useEffect, useRef, useState } from 'react';
import { SiBluesky, SiReact, SiTailwindcss } from 'react-icons/si';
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
import { ANIMATIONS_ENABLED, DURATION, EASE, STAGGER } from '../animations/config';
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
  { label: 'Bluesky', href: SITE.links.bluesky, Icon: SiBluesky, external: true },
  { label: 'HackerRank', href: SITE.links.hackerrank, icon: 'fab fa-hackerrank', external: true },
  { label: 'Stack Overflow', href: SITE.links.stackoverflow, icon: 'fab fa-stack-overflow', external: true },
  { label: 'Email', href: `mailto:${SITE.email}`, icon: 'fas fa-envelope', external: false },
  { label: 'Resume', href: SITE.resumeUrl, icon: 'fas fa-file-alt', external: true },
];

const SOCIAL_ITEMS = CONNECT_ITEMS.filter((item) =>
  ['GitHub', 'LinkedIn', 'Bluesky', 'HackerRank', 'Stack Overflow'].includes(item.label)
);
const RESOURCE_ITEMS = CONNECT_ITEMS.filter((item) =>
  ['Email', 'Resume'].includes(item.label)
);

const BOTTOM_LINKS = [
  { label: 'Resume', href: SITE.resumeUrl, external: true },
  { label: 'GitHub', href: SITE.links.github, external: true },
  { label: 'LinkedIn', href: SITE.links.linkedin, external: true },
];

const FOOTER_COLUMNS = [
  {
    title: 'Navigate',
    links: NAV_LINKS.map((link) => ({
      label: link.footerLabel ?? link.label,
      href: link.href,
      external: false,
      nav: true,
    })),
  },
  { title: 'Connect', links: SOCIAL_ITEMS },
  { title: 'Resources', links: RESOURCE_ITEMS },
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

  // Giant ERRACHID wordmark: letters rise in one by one as the footer enters view.
  useGSAP(
    () => {
      const wordmark = wordmarkRef.current;
      if (!ANIMATIONS_ENABLED || !wordmark || isReducedMotion()) return;

      const letters = wordmark.querySelectorAll('.footer-wordmark__letter');
      if (!letters.length) return;

      gsap.fromTo(
        letters,
        { yPercent: 115, opacity: 0, rotate: 4 },
        {
          yPercent: 0,
          opacity: 1,
          rotate: 0,
          duration: DURATION,
          ease: EASE,
          stagger: STAGGER,
          clearProps: 'opacity,transform',
          scrollTrigger: {
            trigger: wordmark,
            start: 'top 95%',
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
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title} className="site-footer__col">
                <h3 className="site-footer__heading">{column.title}</h3>
                <ul className="site-footer__list">
                  {column.links.map((item) => {
                    const linkProps = item.external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : item.nav
                        ? {
                            onClick: (e) => {
                              e.preventDefault();
                              scrollToSection(item.href);
                            },
                          }
                        : {};
                    return (
                      <li key={item.label}>
                        <a href={item.href} className="site-footer__link" {...linkProps}>
                          {item.Icon ? (
                            <item.Icon className="site-footer__link-icon" aria-hidden="true" />
                          ) : (
                            item.icon && <i className={item.icon} aria-hidden="true" />
                          )}
                          <span>{item.label}</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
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
          <p className="site-footer__copyright">
            &copy; {currentYear} {SITE.name}. All rights reserved.
          </p>

          <div className="site-footer__meta">
            <img
              src="/logo.png"
              alt=""
              className="site-footer__built-logo"
              width="96"
              height="45"
              loading="lazy"
              decoding="async"
            />
            <span
              className="site-footer__built"
              role="img"
              aria-label="Built with React and Tailwind CSS"
            >
              <span className="site-footer__built-label" aria-hidden="true">Built with</span>
              <SiReact className="site-footer__built-icon site-footer__built-icon--react" aria-hidden="true" />
              <SiTailwindcss className="site-footer__built-icon site-footer__built-icon--tailwind" aria-hidden="true" />
            </span>
          </div>

          <div className="site-footer__bottom-right">
            <nav className="site-footer__bottom-links" aria-label="Social links">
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
            </nav>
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

      {/* Giant wordmark behind the content */}
      <div className="footer-wordmark" aria-hidden="true" ref={wordmarkRef}>
        {'ERRACHID'.split('').map((letter, index) => (
          <span key={`${letter}-${index}`} className="footer-wordmark__letter">
            {letter}
          </span>
        ))}
      </div>
    </footer>
  );
}
