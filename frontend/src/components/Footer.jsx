import { useEffect, useRef, useState } from 'react';
import { SiBluesky, SiReact, SiTailwindcss } from 'react-icons/si';
import { useReveal } from '../hooks/useReveal';
import { scrollToSection } from '../utils/scroll';
import {
  EditableLink,
  EditableText,
  usePortfolioContent,
} from '../features/admin';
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
 * Giant cropped wordmark sits behind the content at the bottom.
 */

export default function Footer() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const { content } = usePortfolioContent();
  const site = content.site;
  const footer = content.footer;
  const navigation = Array.isArray(content.navigation) ? content.navigation : [];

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

  const connectLabels = footer.connectLabels || {};
  const bottomLabels = footer.bottomLabels || {};
  const connectItems = [
    { key: 'github', href: site.links.github, path: 'site.links.github', icon: 'fab fa-github', external: true },
    { key: 'linkedin', href: site.links.linkedin, path: 'site.links.linkedin', icon: 'fab fa-linkedin-in', external: true },
    { key: 'bluesky', href: site.links.bluesky, path: 'site.links.bluesky', Icon: SiBluesky, external: true },
    { key: 'hackerrank', href: site.links.hackerrank, path: 'site.links.hackerrank', icon: 'fab fa-hackerrank', external: true },
    { key: 'stackoverflow', href: site.links.stackoverflow, path: 'site.links.stackoverflow', icon: 'fab fa-stack-overflow', external: true },
    { key: 'email', href: `mailto:${site.email}`, icon: 'fas fa-envelope', external: false },
    { key: 'resume', href: site.resumeUrl, path: 'site.resumeUrl', icon: 'fas fa-file-alt', external: true },
  ].map((item) => ({
    ...item,
    label: connectLabels[item.key] ?? item.key,
  }));

  const resourceKeys = ['email', 'resume'];
  const footerColumns = [
    {
      key: 'navigate',
      title: footer.headings.navigate,
      links: navigation.map((link, index) => ({
        key: link.href,
        label: link.footerLabel ?? link.label,
        footerLabelPath: `navigation.${index}.footerLabel`,
        href: link.href,
        external: false,
        nav: true,
      })),
    },
    {
      key: 'connect',
      title: footer.headings.connect,
      links: connectItems.filter((item) => !resourceKeys.includes(item.key)),
    },
    {
      key: 'resources',
      title: footer.headings.resources,
      links: connectItems.filter((item) => resourceKeys.includes(item.key)),
    },
  ];

  const bottomLinks = [
    { key: 'resume', label: bottomLabels.resume ?? 'Resume', href: site.resumeUrl, external: true },
    { key: 'github', label: bottomLabels.github ?? 'GitHub', href: site.links.github, external: true },
    { key: 'linkedin', label: bottomLabels.linkedin ?? 'LinkedIn', href: site.links.linkedin, external: true },
  ];

  return (
    <footer className="site-footer" ref={footerRef}>
      <div className="site-footer__inner container">
        <div className="site-footer__grid">
          {/* Brand column */}
          <div className="site-footer__brand" data-reveal>
            <a
              href="#hero"
              className="site-footer__logo"
              aria-label={`${site.name} - Home`}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#hero');
              }}
            >
              <span className="site-footer__logo-bracket">&lt;</span>
              <EditableText
                as="span"
                path="site.name"
                className="site-footer__logo-text"
              />
              <span className="site-footer__logo-slash">/&gt;</span>
            </a>
            <p className="site-footer__tagline">
              {(Array.isArray(footer.taglineLines) ? footer.taglineLines : []).map((line, index) => (
                <EditableText
                  key={index}
                  as="span"
                  path={`footer.taglineLines.${index}`}
                  className="site-footer__tagline-line"
                />
              ))}
            </p>
            <p className="site-footer__status">
              <span className="site-footer__status-dot" aria-hidden="true" />
              <EditableText as="span" path="footer.status" />
            </p>
          </div>

          {/* Link columns */}
          <nav className="site-footer__nav" aria-label="Footer" data-reveal>
            {footerColumns.map((column) => (
              <div key={column.key} className="site-footer__col">
                <EditableText
                  as="h3"
                  path={`footer.headings.${column.key}`}
                  className="site-footer__heading"
                />
                <ul className="site-footer__list">
                  {column.links.map((item) => {
                    if (item.nav) {
                      return (
                        <li key={item.key}>
                          <a
                            href={item.href}
                            className="site-footer__link"
                            onClick={(e) => {
                              e.preventDefault();
                              scrollToSection(item.href);
                            }}
                          >
                            <EditableText
                              as="span"
                              path={item.footerLabelPath}
                            />
                          </a>
                        </li>
                      );
                    }
                    const labelNode = (
                      <EditableText
                        as="span"
                        path={`footer.connectLabels.${item.key}`}
                      />
                    );
                    const iconNode = item.Icon ? (
                      <item.Icon className="site-footer__link-icon" aria-hidden="true" />
                    ) : (
                      item.icon && <i className={item.icon} aria-hidden="true" />
                    );
                    const linkProps = item.external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {};
                    if (item.path) {
                      return (
                        <li key={item.key}>
                          <EditableLink
                            path={item.path}
                            href={item.href}
                            className="site-footer__link"
                            showEditButton={false}
                            {...linkProps}
                          >
                            {iconNode}
                            {labelNode}
                          </EditableLink>
                        </li>
                      );
                    }
                    return (
                      <li key={item.key}>
                        <a href={item.href} className="site-footer__link" {...linkProps}>
                          {iconNode}
                          {labelNode}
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
            <EditableText
              as="h3"
              path="footer.ctaTitle"
              className="site-footer__cta-title"
            />
            <EditableText
              as="p"
              path="footer.ctaText"
              multiline
              className="site-footer__cta-text"
            />
            <a
              href="#contact"
              className="site-footer__cta-link"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#contact');
              }}
            >
              <EditableText
                as="span"
                path="footer.ctaLabel"
                className="site-footer__cta-label"
              />
              <span className="site-footer__cta-icon" aria-hidden="true">
                <i className="fas fa-arrow-right" />
              </span>
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="site-footer__bottom" data-reveal>
          <p className="site-footer__copyright">
            &copy; {currentYear}{' '}
            <EditableText as="span" path="site.name" />.{' '}
            <EditableText as="span" path="footer.copyrightSuffix" />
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
              <EditableText
                as="span"
                path="footer.builtWithLabel"
                className="site-footer__built-label"
              />
              <SiReact className="site-footer__built-icon site-footer__built-icon--react" aria-hidden="true" />
              <SiTailwindcss className="site-footer__built-icon site-footer__built-icon--tailwind" aria-hidden="true" />
            </span>
          </div>

          <div className="site-footer__bottom-right">
            <nav className="site-footer__bottom-links" aria-label="Social links">
              {bottomLinks.map((link) => (
                <a
                  key={link.key}
                  href={link.href}
                  className="site-footer__bottom-link"
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                >
                  <EditableText
                    as="span"
                    path={`footer.bottomLabels.${link.key}`}
                  />
                </a>
              ))}
            </nav>
            <button
              type="button"
              className="site-footer__back-to-top"
              onClick={scrollToTop}
              aria-label="Back to top"
            >
              <EditableText as="span" path="footer.backToTopLabel" />
              <i className="fas fa-arrow-up" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Giant wordmark behind the content */}
      <div className="footer-wordmark" aria-hidden="true" ref={wordmarkRef}>
        {String(footer.wordmark || '').split('').map((letter, index) => (
          <span key={`${letter}-${index}`} className="footer-wordmark__letter">
            {letter}
          </span>
        ))}
      </div>
    </footer>
  );
}
