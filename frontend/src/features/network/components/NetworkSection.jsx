import { useCallback, useState } from 'react';
import SectionErrorBoundary from '../../../components/SectionErrorBoundary';
import { useReveal } from '../../../hooks/useReveal';
import { isValidUrl } from '../utils';
import DeveloperModal from './DeveloperModal';
import { EditableText, usePortfolioContent } from '../../admin';
import './NetworkSection.css';

/**
 * Developer Network section — showcases developers from my circle.
 * Each card displays: avatar with initials, name, role, bio, currently building list,
 * skills as chips (max 8 + "+N" overflow), school info (badge if shared, plain line otherwise),
 * and action buttons (portfolio, GitHub, LinkedIn — hidden when URLs empty).
 * "View details" button opens a modal with full profile.
 * All data comes from network.manual.json — no external fetches, no images.
 */
export default function NetworkSection() {
  const { content, isEditing } = usePortfolioContent();
  const networkData = content.network || {};
  const { intro, developers = [] } = networkData;
  const networkRef = useReveal({ selector: '[data-reveal]', stagger: 0.08 });
  const [openModal, setOpenModal] = useState(null);

  const getInitials = (name) => {
    if (!name) return '?';
    return name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const renderSkills = (skills) => {
    if (!Array.isArray(skills) || skills.length === 0) return null;
    const MAX_VISIBLE = 8;
    const visible = skills.slice(0, MAX_VISIBLE);
    const hidden = skills.slice(MAX_VISIBLE);
    return (
      <div className="network-card__skills">
        {visible.map((skill) => (
          <span key={skill} className="skill-tag">{skill}</span>
        ))}
        {hidden.length > 0 && (
          <span
            className="skill-tag skill-tag--overflow"
            title={hidden.join(', ')}
            aria-label={`${hidden.length} more skills: ${hidden.join(', ')}`}
          >
            +{hidden.length}
          </span>
        )}
      </div>
    );
  };

  const renderSchool = (dev) => {
    if (!dev.school) return null;
    if (dev.sharedSchool) {
      return (
        <div className="network-card__badge">
          <i className="fas fa-graduation-cap" aria-hidden="true" />
          <span>Same school: {dev.school}</span>
        </div>
      );
    }
    return (
      <div className="network-card__school">
        <i className="fas fa-graduation-cap" aria-hidden="true" />
        <span>{dev.school}</span>
      </div>
    );
  };

  const handleOpenDetails = (dev) => {
    if (dev.details) {
      setOpenModal(dev);
    }
  };

  // Stable identity so the modal's focus/scroll-lock effect doesn't re-run
  // every time App re-renders (e.g. on activeSection changes while scrolling).
  const handleCloseModal = useCallback(() => {
    setOpenModal(null);
  }, []);

  return (
    <SectionErrorBoundary fallback={<section id="network" className="error-fallback" tabIndex={-1} style={{ padding: '40px 20px', textAlign: 'center' }}><p style={{ color: 'var(--text-dark)', fontFamily: 'var(--font-mono)', fontSize: 'var(--fs-sm)' }}>Unable to load Developer Network section.</p></section>}>
      <section id="network" tabIndex={-1} ref={networkRef}>
        <EditableText
          as="h2"
          path="network.heading"
          className="section-heading"
          data-reveal
        />

        {(intro || isEditing) && (
          <EditableText
            as="p"
            path="network.intro"
            multiline
            className="network-intro"
            data-reveal
            style={{
              fontSize: 'var(--fs-base)',
              color: 'var(--text-dark)',
              marginBottom: '40px',
              maxWidth: '700px',
              lineHeight: 1.7
            }}
          />
        )}

        <div className="network-grid" data-reveal>
          {Array.isArray(developers) && developers.length > 0 && developers.map((dev, devIndex) => (
            <article key={dev.id} className="network-card">
              <div className="network-card__header">
                <div className="network-avatar" aria-hidden="true">
                  <span>{getInitials(dev.name)}</span>
                </div>
                <div className="network-card__identity">
                  <EditableText
                    as="h3"
                    path={`network.developers.${devIndex}.name`}
                    className="network-card__name"
                  />
                  {(dev.role || isEditing) && (
                    <EditableText
                      as="p"
                      path={`network.developers.${devIndex}.role`}
                      className="network-card__role"
                    />
                  )}
                </div>
              </div>

              {(dev.bio || isEditing) && (
                <EditableText
                  as="p"
                  path={`network.developers.${devIndex}.bio`}
                  multiline
                  className="network-card__bio"
                />
              )}

              {Array.isArray(dev.currentlyBuilding) && dev.currentlyBuilding.length > 0 && (
                <ul className="network-card__building">
                  {dev.currentlyBuilding.map((item, idx) => (
                    <li key={idx}>
                      <span className="network-card__bullet" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {renderSkills(dev.skills)}

              {renderSchool(dev)}

              <div className="network-card__actions">
                {dev.portfolioUrl && dev.portfolioUrl.trim() && isValidUrl(dev.portfolioUrl) && (
                  <a
                    href={dev.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-fill"
                    aria-label={`Visit ${dev.name}'s portfolio`}
                  >
                    <i className="fas fa-external-link-alt" aria-hidden="true" style={{ marginRight: '8px' }} />
                    Visit portfolio
                  </a>
                )}

                {dev.details && (
                  <button
                    type="button"
                    className="btn"
                    onClick={() => handleOpenDetails(dev)}
                    aria-label={`View ${dev.name}'s detailed profile`}
                  >
                    <i className="fas fa-info-circle" aria-hidden="true" style={{ marginRight: '8px' }} />
                    View details
                  </button>
                )}

                <div className="network-card__social">
                  {dev.github && dev.github.trim() && isValidUrl(dev.github) && (
                    <a
                      href={dev.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="network-social-btn"
                      aria-label={`${dev.name} on GitHub`}
                    >
                      <i className="fab fa-github" aria-hidden="true" />
                    </a>
                  )}

                  {dev.linkedin && dev.linkedin.trim() && isValidUrl(dev.linkedin) && (
                    <a
                      href={dev.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="network-social-btn"
                      aria-label={`${dev.name} on LinkedIn`}
                    >
                      <i className="fab fa-linkedin-in" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {openModal && (
        <DeveloperModal developer={openModal} onClose={handleCloseModal} />
      )}
    </SectionErrorBoundary>
  );
}