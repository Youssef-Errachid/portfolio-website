import { useContext } from 'react';
import { DockerHubContext } from '../DockerHubProvider';
import { timeAgo } from '../utils';
import { useReveal } from '../../../hooks/useReveal';
import { SITE } from '../../../data/site';
import { usePortfolioContent } from '../../admin';

export default function DockerHubSection() {
  const { data, loading, error } = useContext(DockerHubContext);
  const { content } = usePortfolioContent();
  const profileUrl = content.site?.links?.dockerhub || SITE.links.dockerhub;
  const dhRef = useReveal({ selector: '[data-reveal]', stagger: 0.06 });

  return (
    <section id="dockerhub" className="hr-section" ref={dhRef}>
      <h2 className="section-heading section-heading--no-counter" data-reveal>Docker Hub</h2>

      {loading && <DockerHubSkeleton />}

      {error && <p className="hr-error" data-reveal>Couldn&apos;t load Docker Hub data — {error}</p>}

      {data && (
        <>
          {/* Profile header */}
          <div className="hr-profile" data-reveal>
            {data.profile.avatar && (
              <img src={data.profile.avatar} alt={data.profile.displayName} className="hr-avatar" />
            )}
            <div className="hr-profile-info">
              <p className="hr-label">
                <span className="hr-live-dot"></span> {data.generatedAt ? `Updated ${timeAgo(data.generatedAt)}` : ''}
              </p>
              <h3 className="hr-name">{data.profile.displayName}</h3>
              <p className="hr-handle">@{data.profile.username}</p>
              {data.profile.description && <p className="hr-bio">{data.profile.description}</p>}
            </div>
            <div className="hr-stats">
              <Stat value={data.profile.publicRepos} label="Public Repos" />
              <Stat value={data.profile.totalPulls} label="Total Pulls" />
              <Stat value={data.profile.totalStars} label="Total Stars" />
            </div>
          </div>

          {/* Repositories */}
          {data.repositories && data.repositories.length > 0 && (
            <div className="hr-repos-section" data-reveal>
              <p className="hr-subtitle">Public Repositories</p>
              <div className="hr-repos-grid">
                {data.repositories.map((repo) => (
                  <a
                    key={`${repo.namespace || ''}/${repo.name}`}
                    href={repo.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hr-repo"
                  >
                    <div className="hr-repo-top">
                      <i className="fab fa-docker" style={{ color: 'var(--accent)', marginRight: '8px' }} />
                      <span className="hr-repo-name">{repo.name}</span>
                    </div>
                    <p className="hr-repo-desc">{repo.description || 'No description provided.'}</p>
                    <div className="hr-repo-meta">
                      <span><i className="fas fa-download" style={{ marginRight: '4px' }}></i> {repo.pullCount.toLocaleString()} pulls</span>
                      <span><i className="fas fa-star" style={{ marginRight: '4px' }}></i> {repo.starCount}</span>
                      {repo.lastUpdated && <span className="hr-updated">Updated {timeAgo(repo.lastUpdated)}</span>}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* No repositories message */}
          {data.repositories && data.repositories.length === 0 && (
            <p className="hr-empty" data-reveal>No public repositories to display.</p>
          )}
        </>
      )}

      <div className="hr-cta" data-reveal>
        <a href={profileUrl} target="_blank" rel="noopener noreferrer" className="btn">
          <i className="fab fa-docker" style={{ marginRight: '10px' }}></i>View on Docker Hub
        </a>
      </div>
    </section>
  );
}

function Stat({ value, label }) {
  return (
    <div className="hr-stat">
      <span className="hr-stat-num">{typeof value === 'number' ? value.toLocaleString() : value}</span>
      <span className="hr-stat-label">{label}</span>
    </div>
  );
}

function DockerHubSkeleton() {
  return (
    <div className="hr-skeleton" aria-label="Loading Docker Hub data">
      <div className="hr-sk-row">
        <div className="hr-sk gh-sk-circle"></div>
        <div style={{ flex: 1 }}>
          <div className="hr-sk gh-sk-line" style={{ width: '40%' }}></div>
          <div className="hr-sk gh-sk-line" style={{ width: '70%' }}></div>
        </div>
      </div>
      <div className="hr-stats">
        {[1, 2, 3].map((n) => (
          <div key={n} className="hr-sk gh-sk-card"></div>
        ))}
      </div>
      <div className="hr-repos-section">
        <p className="hr-subtitle">Public Repositories</p>
        <div className="hr-repos-grid">
          {[1, 2, 3].map((n) => (
            <div key={n} className="hr-sk gh-sk-card"></div>
          ))}
        </div>
      </div>
    </div>
  );
}