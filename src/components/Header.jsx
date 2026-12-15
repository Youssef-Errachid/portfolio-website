import { useState, useEffect, useRef } from 'react';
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
import { gsap, prefersReducedMotion, useGSAP } from '../animations/gsap';
import { scrollToSection } from '../utils/scroll';
import './Header.css';

const FINAL_NAME = 'Youssef Errachid';
const CHARS = '!<>-_\\/[]{}—=+*^?#';

export default function Header({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { data: githubData } = useGithub();

  const logoTextRef = useRef(null);
  const logoBracketRef = useRef(null);
  const logoSlashRef = useRef(null);
  const scrambleRef = useRef(null);
  const headerRef = useRef(null);

  const scrambleText = (element, targetText, duration = 1000) => {
    let startTime = Date.now();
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

  // GSAP logo intro animation using useGSAP for proper cleanup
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
      logoText.textContent = '\u00A0'.repeat(FINAL_NAME.length);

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

  // Logo hover: scramble + GSAP bracket wiggle
  const handleLogoEnter = () => {
    if (prefersReducedMotion()) return;
    gsap.to(logoBracketRef.current, { color: 'var(--text-light)', scale: 1.1, x: -4, duration: 0.3 });
    gsap.to(logoSlashRef.current, { color: 'var(--text-light)', scale: 1.1, x: 4, duration: 0.3 });
    gsap.to(logoTextRef.current, { color: 'var(--accent)', duration: 0.3 });
    scrambleText(logoTextRef.current, FINAL_NAME, 500);
  };

  const handleLogoLeave = () => {
    if (prefersReducedMotion()) return;
    gsap.to(logoBracketRef.current, { color: 'var(--accent)', scale: 1, x: 0, duration: 0.3 });
    gsap.to(logoSlashRef.current, { color: 'var(--accent)', scale: 1, x: 0, duration: 0.3 });
    gsap.to(logoTextRef.current, { color: 'var(--text-light)', duration: 0.3 });
    clearInterval(scrambleRef.current);
    logoTextRef.current.innerText = FINAL_NAME;
  };

  // Scroll effect for header
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  // Fallback avatar in case GitHub data fails to load
  const fallbackAvatar = 'https://avatars.githubusercontent.com/u/210685089?v=4';
  const avatarUrl = githubData?.profile?.avatar || fallbackAvatar;
  const githubUrl = githubData?.profile?.url || 'https://github.com/Youssef-Errachid';

  return (
    <header ref={headerRef} className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      {/* Top Row: Avatar + Logo + Hamburger */}
      <div className="header-top">
        <div className="header-top-inner container">
          {/* Brand: Avatar + Logo */}
          <div className="header-brand">
            {avatarUrl && (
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
                        e.target.src = 'https://avatars.githubusercontent.com/u/210685089?v=4';
                      }
                    }}
                  />
                  <span className="open-to-work-badge">
                    <span className="open-to-work-text">OPEN TO WORK</span>
                  </span>
                </div>
              </a>
            )}

            <a
              href="#hero"
              className="header-logo"
              aria-label="Youssef Errachid - Home"
              onMouseEnter={handleLogoEnter}
              onMouseLeave={handleLogoLeave}
            >
              <span className="logo-bracket" ref={logoBracketRef}>&lt;</span>
              <div className="logo-content">
                <span className="logo-text" ref={logoTextRef}>Youssef Errachid</span>
                <span className="logo-subtitle">Full-Stack Developer</span>
              </div>
              <span className="logo-slash" ref={logoSlashRef}>/&gt;</span>
            </a>
          </div>

          {/* Contact Info + Resume */}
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
              href="/files/Youssef-Errachid-CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary header-cta"
            >
              <CircleArrowIcon />
              <span>Resume</span>
            </a>
          </div>
        </div>

          {/* Mobile Menu Toggle - stays hidden on desktop */}
          <button
            type="button"
            className="menu-toggle"
            aria-label="Menu"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <HamburgerIcon />
          </button>
        </div>

      {/* Bottom Row: Navigation + Social Icons */}
      <div className="header-bottom">
        <div className="header-bottom-inner container">
          <nav
            id="primary-navigation"
            className={`primary-nav ${menuOpen ? 'primary-nav--open' : ''}`}
            aria-label="Main Navigation"
          >
            <ul className="primary-nav__list">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <li key={link.href} className="primary-nav__item">
                    <a
                      href={link.href}
                      className={`primary-nav__link ${isActive ? 'primary-nav__link--active' : ''}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(link.href);
                        handleLinkClick();
                      }}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="primary-nav__extra">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="primary-nav__extra-item"
              >
                <span className="primary-nav__extra-label">Email</span>
                <span className="primary-nav__extra-value">{CONTACT_INFO.email}</span>
              </a>
              <span className="primary-nav__extra-divider" aria-hidden="true" />
              <a
                href={`tel:${CONTACT_INFO.phone}`}
                className="primary-nav__extra-item"
              >
                <span className="primary-nav__extra-label">Phone</span>
                <span className="primary-nav__extra-value">{CONTACT_INFO.phoneDisplay}</span>
              </a>
              <a
                href={SITE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="primary-nav__extra-item btn btn--primary"
              >
                <CircleArrowIcon /> Resume
              </a>
              <div className="primary-nav__extra-socials">
                <a
                  href={CONTACT_INFO.linkedin}
                  className="social-circle"
                  aria-label="LinkedIn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <LinkedInIcon />
                </a>
                <a
                  href={CONTACT_INFO.github}
                  className="social-circle"
                  aria-label="GitHub"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GitHubIcon />
                </a>
                <a
                  href={CONTACT_INFO.dockerhub}
                  className="social-circle"
                  aria-label="Docker Hub"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <DockerIcon />
                </a>
                <a
                  href={CONTACT_INFO.discord}
                  className="social-circle"
                  aria-label="Discord"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <DiscordIcon />
                </a>
                <a
                  href={CONTACT_INFO.whatsapp}
                  className="social-circle"
                  aria-label="WhatsApp"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon />
                </a>
              </div>
            </div>
          </nav>

          <div className="header-socials">
            <a
              href={CONTACT_INFO.linkedin}
              className="social-circle"
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkedInIcon />
            </a>
            <a
              href={CONTACT_INFO.github}
              className="social-circle"
              aria-label="GitHub"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHubIcon />
            </a>
            <a
              href={CONTACT_INFO.dockerhub}
              className="social-circle"
              aria-label="Docker Hub"
              target="_blank"
              rel="noopener noreferrer"
            >
              <DockerIcon />
            </a>
            <a
              href={CONTACT_INFO.discord}
              className="social-circle"
              aria-label="Discord"
              target="_blank"
              rel="noopener noreferrer"
            >
              <DiscordIcon />
            </a>
            <a
              href={CONTACT_INFO.whatsapp}
              className="social-circle"
              aria-label="WhatsApp"
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}