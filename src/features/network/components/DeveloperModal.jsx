import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useGSAP } from '../../../animations/gsap';
import { gsap, prefersReducedMotion } from '../../../animations/gsap';
import { isValidUrl, getFirstName, warnMissingPortfolio } from '../utils';
import SectionErrorBoundary from '../../../components/SectionErrorBoundary';
import './DeveloperModal.css';

/**
 * Developer details modal — follows ProjectModal pattern.
 * Opens from "View details" button on the network card.
 * Accessible: role="dialog", aria-modal="true", focus trap, Escape/overlay/close button to close.
 * Animates with GSAP fade+scale (respects prefers-reduced-motion).
 */
export default function DeveloperModal({ developer, onClose }) {
  const dialogRef = useRef(null);
  const backdropRef = useRef(null);
  const closeBtnRef = useRef(null);
  const previousActiveElement = useRef(null);
  const [mounted, setMounted] = useState(false);

  // Validate URLs once
  const validPortfolioUrl = isValidUrl(developer?.portfolioUrl);
  const validGithubUrl = isValidUrl(developer?.github);
  const validLinkedInUrl = isValidUrl(developer?.linkedin);

  // Dev warning for missing portfolio
  useEffect(() => {
    if (developer?.id && developer?.name && !validPortfolioUrl) {
      warnMissingPortfolio(developer.id, developer.name);
    }
  }, [developer?.id, developer?.name, validPortfolioUrl]);

  // GSAP animation for modal open/close
  useGSAP(
    () => {
      if (!dialogRef.current || !backdropRef.current || !mounted) return;
      const dialog = dialogRef.current;
      const backdrop = backdropRef.current;

      if (prefersReducedMotion()) {
        gsap.set(backdrop, { opacity: 1 });
        gsap.set(dialog, { scale: 1, opacity: 1 });
        return;
      }

      const tl = gsap.timeline();
      tl.from(backdrop, { opacity: 0, duration: 0.2, ease: 'power2.out' })
        .from(dialog, { scale: 0.95, opacity: 0, duration: 0.25, ease: 'power2.out' }, '-=0.15');

      return () => {
        tl.kill();
      };
    },
    { scope: dialogRef, dependencies: [mounted] }
  );

  // Focus management, scroll lock, Escape key
  useEffect(() => {
    if (!mounted) return;

    previousActiveElement.current = document.activeElement;

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
      // Focus trap: Tab/Shift+Tab within modal
      if (e.key === 'Tab') {
        const focusable = dialogRef.current?.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus close button initially
    setTimeout(() => closeBtnRef.current?.focus(), 50);

    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      // Return focus to the trigger button
      previousActiveElement.current?.focus?.();
    };
  }, [mounted, onClose]);

  // Render after mount to allow animation
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !developer) return null;

  const details = developer.details || {};
  const firstName = getFirstName(developer.name);

  const modalContent = (
    <div className="dm-backdrop" onClick={onClose} role="presentation" ref={backdropRef}>
      <div
        ref={dialogRef}
        className="dm-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dm-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeBtnRef}
          className="dm-close"
          onClick={onClose}
          aria-label="Close details"
        >
          <i className="fas fa-times" aria-hidden="true" />
        </button>

        <div className="dm-content">
          {/* Header */}
          <div className="dm-header">
            <div className="dm-avatar" aria-hidden="true">
              <span>{developer.name.split(' ').map(p => p[0]).join('').toUpperCase().slice(0, 2)}</span>
            </div>
            <div className="dm-identity">
              <h2 id="dm-title" className="dm-name">{developer.name}</h2>
              {developer.role && <p className="dm-role">{developer.role}</p>}
              <div className="dm-meta">
                {details.availability && (
                  <span className="dm-availability">
                    <i className="fas fa-circle" aria-hidden="true" />
                    {details.availability}
                  </span>
                )}
                {developer.sharedSchool && developer.school && (
                  <span className="dm-badge">
                    <i className="fas fa-graduation-cap" aria-hidden="true" />
                    Same school: {developer.school}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Body — scrollable */}
          <div className="dm-body">
            {/* About */}
            {details.about && (
              <section className="dm-section" aria-labelledby="dm-about-title">
                <h3 id="dm-about-title" className="dm-section-title">About</h3>
                <p className="dm-text">{details.about}</p>
              </section>
            )}

            {/* What he builds — focusAreas */}
            {Array.isArray(details.focusAreas) && details.focusAreas.length > 0 && (
              <section className="dm-section" aria-labelledby="dm-focus-title">
                <h3 id="dm-focus-title" className="dm-section-title">What he builds</h3>
                <div className="dm-focus-grid">
                  {details.focusAreas.map((area, idx) => (
                    <article key={idx} className="dm-focus-card">
                      <h4 className="dm-focus-title">{area.title}</h4>
                      <p className="dm-focus-text">{area.text}</p>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* Skills — skillGroups */}
            {Array.isArray(details.skillGroups) && details.skillGroups.length > 0 && (
              <section className="dm-section" aria-labelledby="dm-skills-title">
                <h3 id="dm-skills-title" className="dm-section-title">Skills</h3>
                <div className="dm-skills-groups">
                  {details.skillGroups.map((sg, idx) => (
                    <div key={idx} className="dm-skill-group">
                      <h4 className="dm-skill-group-title">{sg.group}</h4>
                      <div className="dm-skill-chips">
                        {Array.isArray(sg.items) && sg.items.map((skill) => (
                          <span key={skill} className="skill-tag">{skill}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Projects */}
            {Array.isArray(details.projects) && details.projects.length > 0 && (
              <section className="dm-section" aria-labelledby="dm-projects-title">
                <h3 id="dm-projects-title" className="dm-section-title">Projects</h3>
                <div className="dm-projects-grid">
                  {details.projects.map((proj, idx) => (
                    <article key={idx} className="dm-project-card">
                      <div className="dm-project-header">
                        <h4 className="dm-project-name">{proj.name}</h4>
                        {proj.status && (
                          <span className={`dm-status dm-status--${proj.status.toLowerCase().replace(/\s+/g, '-')}`}>
                            {proj.status}
                          </span>
                        )}
                      </div>
                      <p className="dm-project-desc">{proj.description}</p>
                      {Array.isArray(proj.stack) && proj.stack.length > 0 && (
                        <div className="dm-project-stack">
                          {proj.stack.map((tech) => (
                            <span key={tech} className="skill-tag">{tech}</span>
                          ))}
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* Journey — vertical timeline */}
            {Array.isArray(details.journey) && details.journey.length > 0 && (
              <section className="dm-section" aria-labelledby="dm-journey-title">
                <h3 id="dm-journey-title" className="dm-section-title">Journey</h3>
                <div className="dm-journey">
                  {details.journey.map((item, idx) => (
                    <div key={idx} className="dm-journey-item">
                      {item.period && (
                        <div className="dm-journey-period">{item.period}</div>
                      )}
                      <div className="dm-journey-content">
                        {item.title && <h4 className="dm-journey-title">{item.title}</h4>}
                        {item.place && <p className="dm-journey-place">{item.place}</p>}
                        {item.note && <p className="dm-journey-note">{item.note}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Currently building */}
            {Array.isArray(developer.currentlyBuilding) && developer.currentlyBuilding.length > 0 && (
              <section className="dm-section" aria-labelledby="dm-building-title">
                <h3 id="dm-building-title" className="dm-section-title">Currently building</h3>
                <ul className="dm-building-list">
                  {developer.currentlyBuilding.map((item, idx) => (
                    <li key={idx}>
                      <span className="dm-bullet" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {/* Footer — sticky actions */}
          <div className="dm-footer">
            {validPortfolioUrl ? (
              <a
                href={developer.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-fill"
                aria-label={`Visit ${firstName}'s portfolio`}
              >
                <i className="fas fa-external-link-alt" aria-hidden="true" style={{ marginRight: '8px' }} />
                Visit {firstName}'s portfolio
              </a>
            ) : (
              <span className="dm-coming-soon">Portfolio link coming soon</span>
            )}

            <div className="dm-footer-social">
              {validGithubUrl && (
                <a
                  href={developer.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dm-social-btn"
                  aria-label={`${developer.name} on GitHub`}
                >
                  <i className="fab fa-github" aria-hidden="true" />
                </a>
              )}
              {validLinkedInUrl && (
                <a
                  href={developer.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dm-social-btn"
                  aria-label={`${developer.name} on LinkedIn`}
                >
                  <i className="fab fa-linkedin-in" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(
    <SectionErrorBoundary
      fallback={
        <div className="dm-backdrop" onClick={onClose}>
          <div className="dm-dialog" role="dialog" aria-modal="true">
            <p style={{ padding: '40px', textAlign: 'center', color: 'var(--text-dark)' }}>
              Unable to load developer details.
            </p>
          </div>
        </div>
      }
    >
      {modalContent}
    </SectionErrorBoundary>,
    document.body
  );
}