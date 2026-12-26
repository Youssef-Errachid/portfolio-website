import { useState, useEffect, useRef } from 'react';
import { FaEnvelope, FaPhoneAlt } from 'react-icons/fa';
import { CONTACT_INFO } from '../constants/contact';
import { NAV_LINKS } from '../constants/navigation';
import { SITE } from '../data/site';
import { useGithub } from '../features/github/GithubProvider';
import {
  CircleArrowIcon,
  HamburgerIcon,
  WhatsAppIcon,
  GitHubIcon,
  LinkedInIcon,
  DockerIcon,
  DiscordIcon,
} from './ui/index';
import { gsap, prefersReducedMotion, supportsHover, useGSAP } from '../animations/gsap';
import { scrollToSection } from '../utils/scroll';
import './Header.css';

const FINAL_NAME = 'Youssef Errachid';
const CHARS = '!<>-_\\/[]{}—=+*^?#';
const FALLBACK_AVATAR = 'https://avatars.githubusercontent.com/u/210685089?v=4';

const SOCIAL_LINKS = [
  { href: CONTACT_INFO.linkedin, label: 'LinkedIn', Icon: LinkedInIcon },
  { href: CONTACT_INFO.github, label: 'GitHub', Icon: GitHubIcon },
  { href: CONTACT_INFO.dockerhub, label: 'Docker Hub', Icon: DockerIcon },
  { href: CONTACT_INFO.discord, label: 'Discord', Icon: DiscordIcon },
  { href: CONTACT_INFO.whatsapp, label: 'WhatsApp', Icon: WhatsAppIcon },
];

export default function Header({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { data: githubData } = useGithub();

  const logoTextRef = useRef(null);
  const logoBracketRef = useRef(null);
  const logoSlashRef = useRef(null);
  const scrambleRef = useRef(null);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);

  const closeMenu = () => setMenuOpen(false);

  const scrambleText = (element, targetText, duration = 1000) => {
    const startTime = Date.now();
    clearInterval(scrambleRef.current);
    scrambleRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      element.innerText = targetText
        .split('')
        .map((letter, index) => {
          if (letter === ' ') return ' ';
          if (index < targetText.length * progress) return letter;
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join('');
      if (progress >= 1) {
        clearInterval(scrambleRef.current);
        element.innerText = targetText;
      }
    }, 30);
  };

  // Logo intro animation
  useGSAP(
    () => {
      if (!logoTextRef.current) return;

      const logoText = logoTextRef.current;
      const logoBracket = logoBracketRef.current;
      const logoSlash = logoSlashRef.current;

      if (prefersReducedMotion()) {
        logoText.textContent = FINAL_NAME;
        return;
      }

      logoText.style.width = 'auto';
      logoText.style.opacity = '1';
      logoText.textContent = ' '.repeat(FINAL_NAME.length);

      const centerOffset = logoText.offsetWidth / 2;
      gsap.set(logoBracket, { x: centerOffset, opacity: 0 });
      gsap.set(logoSlash, { x: -centerOffset, opacity: 0 });

      const tl = gsap.timeline({ delay: 0.2 });
      tl.to([logoBracket, logoSlash], { x: 0, opacity: 1, duration: 1, ease: 'expo.out' });

      const introTimeoutId = setTimeout(() => scrambleText(logoText, FINAL_NAME, 1200), 300);

      return () => {
        clearTimeout(introTimeoutId);
        clearInterval(scrambleRef.current);
        tl.kill();
      };
    },
    { scope: headerRef }
  );

  // Logo hover (mouse only — touch taps must not trigger a stuck hover state)
  const handleLogoEnter = () => {
    if (prefersReducedMotion() || !supportsHover()) return;
    gsap.to(logoBracketRef.current, { color: 'var(--text-light)', scale: 1.1, x: -4, duration: 0.3 });
    gsap.to(logoSlashRef.current, { color: 'var(--text-light)', scale: 1.1, x: 4, duration: 0.3 });
    gsap.to(logoTextRef.current, { color: 'var(--accent)', duration: 0.3 });
    scrambleText(logoTextRef.current, FINAL_NAME, 500);
  };

  const handleLogoLeave = () => {
    if (prefersReducedMotion() || !supportsHover()) return;
    gsap.to(logoBracketRef.current, { color: 'var(--accent)', scale: 1, x: 0, duration: 0.3 });
    gsap.to(logoSlashRef.current, { color: 'var(--accent)', scale: 1, x: 0, duration: 0.3 });
    gsap.to(logoTextRef.current, { color: 'var(--text-light)', duration: 0.3 });
    clearInterval(scrambleRef.current);
    logoTextRef.current.innerText = FINAL_NAME;
  };

  // Header shadow on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keep --header-h in sync with the real rendered header height
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return undefined;

    const syncHeaderHeight = () => {
      const height = header.getBoundingClientRect().height;
      if (height > 0) {
        document.documentElement.style.setProperty('--header-h', `${Math.round(height)}px`);
      }
    };

    syncHeaderHeight();

    let observer;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(syncHeaderHeight);
      observer.observe(header);
    }
    window.addEventListener('resize', syncHeaderHeight);

    return () => {
      if (observer) observer.disconnect();
      window.removeEventListener('resize', syncHeaderHeight);
    };
  }, []);

  // Mobile menu: Escape, outside tap, resize to desktop, body scroll lock
  useEffect(() => {
    if (!menuOpen) return undefined;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onPointerDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const desktopQuery = window.matchMedia('(min-width: 901px)');
    const onDesktop = (e) => {
      if (e.matches) setMenuOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    desktopQuery.addEventListener('change', onDesktop);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
      desktopQuery.removeEventListener('change', onDesktop);
    };
  }, [menuOpen]);

  const avatarUrl = githubData?.profile?.avatar || FALLBACK_AVATAR;
  const githubUrl = githubData?.profile?.url || CONTACT_INFO.github;

  return (
    <header ref={headerRef} className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      {/* Top row: brand | contact + resume (desktop) | menu toggle (mobile) */}
      <div className="header-top">
        <div className="header-top-inner container">
          <div className="header-brand">
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="header-avatar-wrapper"
              aria-label={`View ${githubData?.profile?.name || 'Youssef Errachid'}'s GitHub profile`}
            >
              <div className="header-avatar-ring">
                <img
                  src={avatarUrl}
                  alt=""
                  className="header-avatar"
                  onError={(e) => {
                    if (!e.target.dataset.fallback) {
                      e.target.dataset.fallback = '1';
                      e.target.src = FALLBACK_AVATAR;
                    }
                  }}
                />
                <span className="open-to-work-badge" aria-hidden="true">
                  <span className="open-to-work-text">OPEN TO WORK</span>
                </span>
                <span className="open-to-work-dot" aria-hidden="true" />
                <span className="sr-only">Open to work</span>
              </div>
            </a>

            <a
              href="#hero"
              className="header-logo"
              aria-label="Youssef Errachid - Home"
              onMouseEnter={handleLogoEnter}
              onMouseLeave={handleLogoLeave}
              onClick={(e) => {
                e.preventDefault();
                closeMenu();
                scrollToSection('#hero');
              }}
            >
              <span className="logo-bracket" ref={logoBracketRef}>&lt;</span>
              <div className="logo-content">
                <span className="logo-text" ref={logoTextRef}>Youssef Errachid</span>
                <span className="logo-subtitle">Full-Stack Developer</span>
              </div>
              <span className="logo-slash" ref={logoSlashRef}>/&gt;</span>
            </a>
          </div>

          {/* Desktop only (hidden ≤900px) */}
          <div className="header-contact">
            <a href={`mailto:${CONTACT_INFO.email}`} className="header-contact__item">
              <span className="header-contact__label">Email</span>
              <span className="header-contact__value">{CONTACT_INFO.email}</span>
            </a>

            <span className="header-divider" aria-hidden="true" />

            <a href={`tel:${CONTACT_INFO.phone}`} className="header-contact__item">
              <span className="header-contact__label">Phone</span>
              <span className="header-contact__value">{CONTACT_INFO.phoneDisplay}</span>
            </a>

            <a
              href={SITE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn header-cta"
            >
              <CircleArrowIcon />
              <span>Resume</span>
            </a>
          </div>

          {/* Mobile only (hidden >900px) */}
          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <HamburgerIcon open={menuOpen} />
          </button>
        </div>
      </div>

      {/* Bottom row: nav + socials (desktop). On mobile the nav becomes the menu panel. */}
      <div className="header-bottom">
        <div className="header-bottom-inner container">
          <nav
            id="primary-navigation"
            className={`primary-nav ${menuOpen ? 'primary-nav--open' : ''}`}
            aria-label="Main Navigation"
          >
            <ul className="primary-nav__list">
              {NAV_LINKS.map((link, index) => {
                const isActive = activeSection === link.href;
                return (
                  <li key={link.href} className="primary-nav__item">
                    <a
                      href={link.href}
                      className={`primary-nav__link ${isActive ? 'primary-nav__link--active' : ''}`}
                      aria-current={isActive ? 'true' : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        closeMenu();
                        scrollToSection(link.href);
                      }}
                    >
                      <span className="primary-nav__num" aria-hidden="true">
                        {String(index + 1).padStart(2, '0')}.
                      </span>
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Mobile-only block (display: none on desktop) */}
            <div className="mobile-menu__extra">
              <p className="mobile-menu__title">Get in touch</p>

              <a href={`mailto:${CONTACT_INFO.email}`} className="mobile-menu__contact" onClick={closeMenu}>
                <span className="mobile-menu__icon" aria-hidden="true"><FaEnvelope size={16} /></span>
                <span className="mobile-menu__text">
                  <span className="mobile-menu__label">Email</span>
                  <span className="mobile-menu__value">{CONTACT_INFO.email}</span>
                </span>
              </a>

              <a href={`tel:${CONTACT_INFO.phone}`} className="mobile-menu__contact" onClick={closeMenu}>
                <span className="mobile-menu__icon" aria-hidden="true"><FaPhoneAlt size={15} /></span>
                <span className="mobile-menu__text">
                  <span className="mobile-menu__label">Phone</span>
                  <span className="mobile-menu__value">{CONTACT_INFO.phoneDisplay}</span>
                </span>
              </a>

              <a
                href={SITE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn mobile-menu__resume"
                onClick={closeMenu}
              >
                <CircleArrowIcon />
                Download Resume
              </a>

              <div className="mobile-menu__socials header-socials--menu">
                {SOCIAL_LINKS.map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    className="social-circle"
                    aria-label={label}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMenu}
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </div>
          </nav>

          {/* Desktop socials (hidden ≤900px) */}
          <div className="header-socials">
            {SOCIAL_LINKS.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                className="social-circle"
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}