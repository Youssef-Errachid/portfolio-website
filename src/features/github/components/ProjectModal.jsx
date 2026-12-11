import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useGithub } from '../GithubProvider';
import { repoFromUrl, timeAgo, LANG_COLORS, getRepoDetails } from '../utils';

/**
 * Project details popup: real language breakdown, latest commit and README,
 * all read from the snapshot (no network calls).
 */
export default function ProjectModal({ project, live, demo, onClose }) {
  const demoUrl = demo || live?.homepage;
  const { owner, repo } = repoFromUrl(project.github);
  const { data: githubData } = useGithub();
  const projectDetails = getRepoDetails(githubData?.projectDetails, owner, repo);

  const [state, setState] = useState({ loading: false, data: projectDetails, error: null });
  const closeRef = useRef(null);

  useEffect(() => {
    if (projectDetails) {
      setState({ loading: false, data: projectDetails, error: null });
    } else {
      setState({ loading: false, data: null, error: 'Details not available in snapshot' });
    }
  }, [projectDetails]);

  // Close on Escape, lock page scroll, focus the close button
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  const { data, loading, error } = state;

  const modalContent = (
    <div className="pm-backdrop" onClick={onClose}>
      <div
        className="pm-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pm-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button ref={closeRef} className="pm-close" onClick={onClose} aria-label="Close details">
          <i className="fas fa-times"></i>
        </button>

        <div className="pm-img">
          <img src={project.img} alt={project.alt} />
        </div>

        <div className="pm-body">
          <h3 id="pm-title" className="pm-title">{project.title}</h3>

          {live && (
            <div className="project-gh-meta">
              <span><i className="far fa-star"></i> {live.stars}</span>
              <span><i className="fas fa-code-branch"></i> {live.forks}</span>
              <span>Updated {timeAgo(live.pushedAt)}</span>
            </div>
          )}

          <p className="pm-desc">{project.overview || project.desc}</p>

          <div className="project-tech">
            {project.tech.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>

          {/* Your own write-up (optional fields in PROJECTS) */}
          {project.features?.length > 0 && (
            <div className="pm-section">
              <p className="gh-subtitle">Key features</p>
              <ul className="pm-features">
                {project.features.map((f) => (
                  <li key={f}>
                    <i className="fas fa-caret-right"></i>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.challenges && (
            <div className="pm-section">
              <p className="gh-subtitle">Challenges &amp; what I learned</p>
              <p className="pm-text">{project.challenges}</p>
            </div>
          )}

          {project.screenshots?.length > 0 && (
            <div className="pm-section">
              <p className="gh-subtitle">Screenshots</p>
              <div className="pm-shots">
                {project.screenshots.map((src) => (
                  <a key={src} href={src} target="_blank" rel="noopener noreferrer">
                    <img src={src} alt={`${project.title} screenshot`} loading="lazy" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {loading && (
            <div className="pm-loading">
              <div className="gh-sk gh-sk-line" style={{ width: '100%' }}></div>
              <div className="gh-sk gh-sk-line" style={{ width: '60%' }}></div>
              <div className="gh-sk gh-sk-card"></div>
            </div>
          )}

          {error && <p className="gh-error">Couldn&apos;t load details — {error}</p>}

          {data && (
            <>
              {data.languages.length > 0 && (
                <div className="pm-section">
                  <p className="gh-subtitle">Languages</p>
                  <div className="gh-lang-bar">
                    {data.languages.map((l) => (
                      <span
                        key={l.name}
                        style={{ width: `${l.percent}%`, background: LANG_COLORS[l.name] || 'var(--accent)' }}
                        title={`${l.name} ${l.percent.toFixed(1)}%`}
                      ></span>
                    ))}
                  </div>
                  <div className="gh-lang-legend">
                    {data.languages.map((l) => (
                      <span key={l.name}>
                        <i style={{ background: LANG_COLORS[l.name] || 'var(--accent)' }}></i>
                        {l.name} <em>{l.percent.toFixed(1)}%</em>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {data.lastCommit && (
                <div className="pm-section">
                  <p className="gh-subtitle">Latest commit</p>
                  <a className="pm-commit" href={data.lastCommit.url} target="_blank" rel="noopener noreferrer">
                    <i className="fas fa-code-commit"></i>
                    <span className="pm-commit-msg">{data.lastCommit.message}</span>
                    <code>{data.lastCommit.sha}</code>
                    <span className="pm-commit-time">{timeAgo(data.lastCommit.date)}</span>
                  </a>
                </div>
              )}

              {data.readmeHtml && (
                <div className="pm-section">
                  <p className="gh-subtitle">README</p>
                  {/* HTML already sanitized at build time */}
                  <div className="pm-readme" dangerouslySetInnerHTML={{ __html: data.readmeHtml }} />
                </div>
              )}
            </>
          )}

          <div className="pm-actions">
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-fill">
              <i className="fab fa-github" style={{ marginRight: '8px' }}></i>View code
            </a>
            {demoUrl && (
              <a href={demoUrl} target="_blank" rel="noopener noreferrer" className="btn">
                <i className="fas fa-external-link-alt" style={{ marginRight: '8px' }}></i>Live demo
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};