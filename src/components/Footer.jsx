import { useEffect, useState } from 'react';
import { SITE } from '../data/site';
import HalftoneDivider from './HalftoneDivider';
import { useReveal } from '../hooks/useReveal';
import './Footer.css';

/**
 * Professional footer — three columns: Brand, Navigate, Connect.
 * Responsive: 3 cols >900px, 2 cols 640–900px, 1 col <640px.
 * All content LEFT-aligned; connect icons in fixed 20px cells.
 */

const FOOTER_NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'My Journey', href: '#experience' },
  { label: 'Technical Arsenal', href: '#skills' },
  { label: 'Work', href: '#projects' },
  { label: 'Profiles', href: '#profiles' },
  { label: 'Contact', href: '#contact' },
];

const CONNECT_ITEMS = [
  { label: 'GitHub', href: SITE.links.github, icon: 'fab fa-github', external: true },
  { label: 'LinkedIn', href: SITE.links.linkedin, icon: 'fab fa-linkedin-in', external: true },
  { label: 'HackerRank', href: SITE.links.hackerrank, icon: 'fab fa-hackerrank', external: true },
  { label: 'Stack Overflow', href: SITE.links.stackoverflow, icon: 'fab fa-stack-overflow', external: true },
  { label: 'Email', href: `mailto:${SITE.email}`, icon: 'fas fa-envelope', external: false },
  { label: 'Resume', href: SITE.resumeUrl, icon: 'fas fa-file-alt', external: true },
];

export default function Footer() {
  const [footerInView, setFooterInView] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const footerRef = useReveal({ selector: '[data-reveal]', stagger: 0.06 });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const handler = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener?.('change', handler);
    return () => mq.removeEventListener?.('change', handler);
  }, []);

  useEffect(() => {
    const footer = document.querySelector('footer.site-footer');
    if (!footer) return;
    const observer = new IntersectionObserver(
      ([entry]) => setFooterInView(entry.isIntersecting),
      { rootMargin: '0px 0px -100px 0px' }
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (href) => {
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      target.focus({ preventScroll: true });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer" role="contentinfo" aria-hidden={!footerInView} ref={footerRef}>
      <HalftoneDivider />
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
              <span className="site-footer__tagline-line">Full-Stack Developer</span>
              <span className="site-footer__tagline-line">Java · Spring Boot · React</span>
            </p>
            <p className="site-footer__location">Based in {SITE.location}</p>
          </div>

          {/* Navigate column */}
          <nav className="site-footer__col" aria-label="Footer navigation" data-reveal>
            <h3 className="site-footer__heading">Navigate</h3>
            <ul className="site-footer__list">
              {FOOTER_NAV_ITEMS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="site-footer__link"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Connect column */}
          <div className="site-footer__col" data-reveal>
            <h3 className="site-footer__heading">Connect</h3>
            <ul className="site-footer__list site-footer__connect-list">
              {CONNECT_ITEMS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="site-footer__connect-link"
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    aria-label={item.label}
                  >
                    <i className={item.icon} aria-hidden="true" />
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="site-footer__bottom" data-reveal>
          <p className="site-footer__copyright">
            &copy; {currentYear} {SITE.name}. All rights reserved.
          </p>
          <div className="site-footer__bottom-right">
            <span className="site-footer__built">Built with React &amp; Vite</span>
            <button
              type="button"
              className="site-footer__back-to-top"
              onClick={scrollToTop}
              aria-label="Back to top"
            >
              <i className="fas fa-arrow-up" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}