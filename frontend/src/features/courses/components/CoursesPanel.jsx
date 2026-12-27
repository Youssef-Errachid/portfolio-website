import SectionErrorBoundary from '../../../components/SectionErrorBoundary';
import { useReveal } from '../../../hooks/useReveal';
import { isValidUrl } from '../../../utils/url';
import {
  EditableLink,
  EditableText,
  usePortfolioContent,
} from '../../admin';

/**
 * Courses Panel — renders only the panel content for the Profiles tab switcher.
 * No section wrapper, no section heading. Styled to match other tab panels.
 */
export default function CoursesPanel() {
  const { content } = usePortfolioContent();
  const coursesData = content.courses || {};
  const {
    platformUrl,
    updatedAt,
    completedGroups = [],
    learning = [],
    certificates = [],
  } = coursesData;

  const coursesRef = useReveal({ selector: '[data-reveal]', stagger: 0.06 });

  // Total completed courses across all groups
  const totalCourses = Array.isArray(completedGroups)
    ? completedGroups.reduce((sum, group) => sum + (Array.isArray(group.courses) ? group.courses.length : 0), 0)
    : 0;

  // Format date: "Dec 12, 2026"
  const formatDate = (iso) => {
    try {
      return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    } catch {
      return iso;
    }
  };

  return (
    <SectionErrorBoundary>
      <div className="courses-panel" style={{ padding: '0' }} ref={coursesRef}>
        {/* Header line */}
        {totalCourses > 0 && (
          <p className="courses-panel-header" style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--fs-sm)',
            color: 'var(--accent)',
            marginBottom: '20px',
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
          }} data-reveal>
            {totalCourses} course{totalCourses !== 1 ? 's' : ''} completed on{' '}
            <strong><EditableText as="span" path="courses.platform" /></strong>
          </p>
        )}

        {/* Completed Groups */}
        {Array.isArray(completedGroups) && completedGroups.length > 0 && (
          <div className="courses-groups" data-reveal>
            {completedGroups.map((group, groupIndex) => {
              const courses = Array.isArray(group?.courses) ? group.courses : [];
              if (courses.length === 0) return null;
              return (
                <article key={groupIndex} className="course-group" style={{ marginBottom: '24px' }}>
                  <EditableText
                    as="h4"
                    path={`courses.completedGroups.${groupIndex}.topic`}
                    className="course-group-topic"
                    style={{
                      fontSize: 'var(--fs-base)',
                      fontWeight: 600,
                      color: 'var(--text-light)',
                      marginBottom: '10px',
                      fontFamily: 'var(--font-main)',
                    }}
                  />
                  <ul className="course-list" style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: 0,
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '8px',
                  }}>
                    {courses.map((_, courseIndex) => (
                      <EditableText
                        key={courseIndex}
                        as="li"
                        path={`courses.completedGroups.${groupIndex}.courses.${courseIndex}`}
                        className="course-chip"
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: 'var(--fs-xs)',
                          color: 'var(--text-light)',
                          background: 'var(--bg-primary)',
                          border: '1px solid rgba(255, 255, 255, 0.05)',
                          padding: '6px 12px',
                          borderRadius: '6px',
                          transition: 'var(--transition)',
                        }}
                      />
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        )}

        {/* Currently Learning */}
        {Array.isArray(learning) && learning.length > 0 && (
          <div className="courses-learning" style={{ marginTop: '28px', paddingTop: '20px', borderTop: '1px solid var(--bg-tertiary)' }} data-reveal>
            <h4 className="course-subtitle" style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--fs-xs)',
              color: 'var(--accent)',
              marginBottom: '10px',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
            }}>
              Currently learning
            </h4>
            <div className="learning-chips" style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '8px',
            }}>
              {learning.map((_, idx) => (
                <EditableText
                  key={idx}
                  as="span"
                  path={`courses.learning.${idx}`}
                  className="learning-chip"
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'var(--fs-xs)',
                    color: 'var(--accent)',
                    background: 'var(--accent-tint)',
                    border: '1px solid rgba(100, 255, 218, 0.2)',
                    padding: '5px 10px',
                    borderRadius: '999px',
                    transition: 'var(--transition)',
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Certificates */}
        {Array.isArray(certificates) && certificates.length > 0 && (
          <div className="courses-certificates" style={{ marginTop: '28px', paddingTop: '20px', borderTop: '1px solid var(--bg-tertiary)' }} data-reveal>
            <h4 className="course-subtitle" style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'var(--fs-xs)',
              color: 'var(--accent)',
              marginBottom: '10px',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
            }}>
              Certificates
            </h4>
            <ul className="cert-list" style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {certificates.map((cert, idx) => (
                <li key={idx} className="cert-item" style={{
                  background: 'rgba(10, 25, 47, 0.6)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  borderRadius: '12px',
                  transition: 'var(--transition)',
                }}>
                  {isValidUrl(cert.url) ? (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cert-link"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '14px 18px',
                        color: 'var(--text-light)',
                        textDecoration: 'none',
                      }}
                    >
                      <i className="fas fa-certificate" style={{ color: 'var(--accent)', fontSize: '16px' }} aria-hidden="true" />
                      <EditableText as="span" path={`courses.certificates.${idx}.title`} />
                      <i className="fas fa-external-link-alt" style={{ marginLeft: 'auto', color: 'var(--text-dark)', fontSize: '12px' }} aria-hidden="true" />
                    </a>
                  ) : (
                    <span
                      className="cert-link"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '14px 18px',
                        color: 'var(--text-light)',
                        textDecoration: 'none',
                      }}
                    >
                      <i className="fas fa-certificate" style={{ color: 'var(--accent)', fontSize: '16px' }} aria-hidden="true" />
                      <EditableText as="span" path={`courses.certificates.${idx}.title`} />
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Platform link */}
        {platformUrl && (
          <div className="courses-platform-link" style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid var(--bg-tertiary)', textAlign: 'center' }} data-reveal>
            <EditableLink
              path="courses.platformUrl"
              href={platformUrl}
              showEditButton={false}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '0.875rem 1.5rem', fontSize: 'var(--fs-sm)' }}
            >
              <i className="fas fa-external-link-alt" aria-hidden="true" />
              <span>View platform</span>
            </EditableLink>
          </div>
        )}

        {/* Footer — Updated date */}
        {updatedAt && (
          <p className="courses-updated" style={{
            marginTop: '20px',
            fontFamily: 'var(--font-mono)',
            fontSize: 'var(--fs-xs)',
            color: 'var(--text-dark)',
            textAlign: 'center',
          }} data-reveal>
            Updated {formatDate(updatedAt)}
          </p>
        )}
      </div>
    </SectionErrorBoundary>
  );
}