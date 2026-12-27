import { useContext } from 'react';
import { HackerRankContext } from '../HackerRankProvider';
import { timeAgo, getStarIcons } from '../utils';
import { useReveal } from '../../../hooks/useReveal';
import { SITE } from '../../../data/site';
import { isValidUrl } from '../../../utils/url';
import { usePortfolioContent } from '../../admin';

export default function HackerRankSection() {
  const { data, loading, error } = useContext(HackerRankContext);
  const { content } = usePortfolioContent();
  const profileUrl = content.site?.links?.hackerrank || SITE.links.hackerrank;
  const hrRef = useReveal({ selector: '[data-reveal]', stagger: 0.06 });

  return (
    <section id="hackerrank" className="hr-section" ref={hrRef}>
      <h2 className="section-heading section-heading--no-counter" data-reveal>HackerRank</h2>

      {loading && <HackerRankSkeleton />}

      {error && <p className="hr-error" data-reveal>Couldn&apos;t load HackerRank data — {error}</p>}

      {data && (
        <>
          {/* Profile header */}
          <div className="hr-profile" data-reveal>
            {data.profile.avatar && (
              <img src={data.profile.avatar} alt={data.profile.name} className="hr-avatar" />
            )}
            <div className="hr-profile-info">
              <p className="hr-label">
                <span className="hr-live-dot"></span> {data.generatedAt ? `Updated ${timeAgo(data.generatedAt)}` : ''}
              </p>
              <h3 className="hr-name">@{data.profile.username}</h3>
              {data.profile.country && <p className="hr-country">{data.profile.country}</p>}
              {data.profile.level > 0 && <p className="hr-level">Level {data.profile.level}</p>}
            </div>
          </div>

          {/* Badges */}
          {data.badges?.length > 0 && (
            <div className="hr-badges" data-reveal>
              <p className="hr-subtitle">Badges</p>
              <div className="hr-badge-grid">
                {data.badges.map((badge) => (
                  <div key={badge.name} className="hr-badge">
                    <div className="hr-badge-info">
                      <span className="hr-badge-name">{badge.name}</span>
                      {badge.category && <span className="hr-badge-category">{badge.category}</span>}
                    </div>
                    <div className="hr-badge-stars">
                      {(() => {
                        const { full, empty } = getStarIcons(badge.stars, 5);
                        return [
                          ...Array(full).fill(0).map((_, i) => (
                            <i key={`f${i}`} className="fas fa-star filled"></i>
                          )),
                          ...Array(empty).fill(0).map((_, i) => (
                            <i key={`e${i}`} className="fas fa-star"></i>
                          )),
                        ];
                      })()}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certificates */}
          {data.certificates?.length > 0 && (
            <div className="hr-certificates" data-reveal>
              <p className="hr-subtitle">Certificates</p>
              <ul className="hr-cert-list">
                {data.certificates.map((cert) => (
                  <li key={cert.title} className="hr-cert-item">
                    {isValidUrl(cert.url) ? (
                      <a href={cert.url} target="_blank" rel="noopener noreferrer" className="hr-cert-link">
                        <i className="fas fa-certificate"></i>
                        <span>{cert.title}</span>
                        <i className="fas fa-external-link-alt"></i>
                      </a>
                    ) : (
                      <span className="hr-cert-link">
                        <i className="fas fa-certificate"></i>
                        <span>{cert.title}</span>
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Stats */}
          {data.stats && (
            <div className="hr-stats-section" data-reveal>
              <p className="hr-subtitle">Statistics</p>
              <div className="hr-stats-grid">
                {data.stats.level > 0 && (
                  <Stat value={data.stats.level} label="Level" />
                )}
                {data.stats.country && (
                  <Stat value={data.stats.country} label="Country" isText={true} />
                )}
                {data.stats.totalProblemsSolved > 0 && (
                  <Stat value={data.stats.totalProblemsSolved} label="Problems Solved" />
                )}
                {data.stats.totalSubmissions > 0 && (
                  <Stat value={data.stats.totalSubmissions} label="Total Submissions" />
                )}
              </div>
            </div>
          )}

          {/* Track scores */}
          {data.stats?.tracks && Object.keys(data.stats.tracks).length > 0 && (
            <div className="hr-tracks" data-reveal>
              <p className="hr-subtitle">Track Scores</p>
              <div className="hr-tracks-grid">
                {Object.entries(data.stats.tracks).map(([slug, track]) => {
                  const normalizedSlug = slug.replace(/_/g, '-');
                  return (
                    <a key={slug} href={`https://www.hackerrank.com/domains/${normalizedSlug}`} target="_blank" rel="noopener noreferrer" className="hr-track">
                      <span className="hr-track-name">{track.name || normalizedSlug}</span>
                      <div className="hr-track-meta">
                        {track.score !== undefined && <span><i className="fas fa-medal"></i> {track.score}</span>}
                        {track.rank > 0 && <span><i className="fas fa-ranking-star"></i> #{track.rank.toLocaleString()}</span>}
                        {track.level > 0 && <span><i className="fas fa-layer-group"></i> Level {track.level}</span>}
                        {track.solved > 0 && <span><i className="fas fa-check-circle"></i> {track.solved} solved</span>}
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          )}
        </>
      )}

      <div className="hr-cta" data-reveal>
        <a href={profileUrl} target="_blank" rel="noopener noreferrer" className="btn">
          <i className="fab fa-hackerrank" style={{ marginRight: '10px' }}></i>View on HackerRank
        </a>
      </div>
    </section>
  );
}

function Stat({ value, label, isText = false }) {
  return (
    <div className="hr-stat">
      <span className="hr-stat-num">
        {isText ? value : typeof value === 'number' ? Number(value).toLocaleString() : value}
      </span>
      <span className="hr-stat-label">{label}</span>
    </div>
  );
}

function HackerRankSkeleton() {
  return (
    <div className="hr-skeleton" aria-label="Loading HackerRank data">
      <div className="hr-sk-row">
        <div className="hr-sk gh-sk-circle"></div>
        <div style={{ flex: 1 }}>
          <div className="hr-sk gh-sk-line" style={{ width: '40%' }}></div>
          <div className="hr-sk gh-sk-line" style={{ width: '70%' }}></div>
        </div>
      </div>
      <div className="hr-badges">
        <p className="hr-subtitle">Badges</p>
        <div className="hr-badge-grid">
          {[1, 2, 3].map((n) => (
            <div key={n} className="hr-sk gh-sk-card"></div>
          ))}
        </div>
      </div>
    </div>
  );
}

