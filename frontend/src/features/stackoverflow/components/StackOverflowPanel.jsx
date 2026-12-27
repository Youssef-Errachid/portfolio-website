import { useContext } from 'react';
import { StackOverflowContext } from '../StackOverflowProvider';
import { timeAgo, formatNumber, shouldShowReputation } from '../utils';
import { useReveal } from '../../../hooks/useReveal';
import { SITE } from '../../../data/site';
import { usePortfolioContent } from '../../admin';

export default function StackOverflowPanel() {
  const { data, loading, error } = useContext(StackOverflowContext);
  const { content } = usePortfolioContent();
  const profileUrl = content.site?.links?.stackoverflow || SITE.links.stackoverflow;
  const soRef = useReveal({ selector: '[data-reveal]', stagger: 0.06 });

  return (
    <section id="stackoverflow" className="hr-section" ref={soRef}>
      <h2 className="section-heading section-heading--no-counter" data-reveal>Stack Overflow</h2>

      {loading && <StackOverflowSkeleton />}

      {error && <p className="hr-error" data-reveal>Couldn&apos;t load Stack Overflow data — {error}</p>}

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
              <h3 className="hr-name">{data.profile.name}</h3>
              {data.profile.memberSince && (
                <p className="hr-country">Member since {new Date(data.profile.memberSince).getFullYear()}</p>
              )}
            </div>
          </div>

          {/* Reputation (only if >= MIN_REPUTATION_TO_SHOW) */}
          {shouldShowReputation(data.reputation) && (
            <div className="hr-reputation" data-reveal>
              <p className="hr-subtitle">Reputation</p>
              <div className="hr-stat-card">
                <span className="hr-stat-num">{formatNumber(data.reputation)}</span>
                <span className="hr-stat-label">Reputation</span>
              </div>
            </div>
          )}

          {/* Badges (only non-zero) */}
          {((data.badges?.gold || 0) + (data.badges?.silver || 0) + (data.badges?.bronze || 0)) > 0 && (
            <div className="hr-badges" data-reveal>
              <p className="hr-subtitle">Badges</p>
              <div className="hr-badge-row">
                {data.badges.gold > 0 && (
                  <BadgeChip color="gold" count={data.badges.gold} label="Gold" />
                )}
                {data.badges.silver > 0 && (
                  <BadgeChip color="silver" count={data.badges.silver} label="Silver" />
                )}
                {data.badges.bronze > 0 && (
                  <BadgeChip color="bronze" count={data.badges.bronze} label="Bronze" />
                )}
              </div>
            </div>
          )}

          {/* Answers count */}
          {data.answers > 0 && (
            <div className="hr-answers" data-reveal>
              <p className="hr-subtitle">Answers</p>
              <div className="hr-stat-card">
                <span className="hr-stat-num">{formatNumber(data.answers)}</span>
                <span className="hr-stat-label">Answers</span>
              </div>
            </div>
          )}

          {/* Top Tags */}
          {data.topTags?.length > 0 && (
            <div className="hr-tags" data-reveal>
              <p className="hr-subtitle">Top Tags</p>
              <div className="hr-tags-list">
                {data.topTags.map((tag) => (
                  <span key={tag.name} className="hr-tag-chip">
                    {tag.name} <em>{formatNumber(tag.count)}</em>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Top Posts */}
          {data.topPosts?.length > 0 && (
            <div className="hr-posts" data-reveal>
              <p className="hr-subtitle">Top Posts</p>
              <ul className="hr-post-list">
                {data.topPosts.map((post, idx) => (
                  <li key={`${post.link}-${idx}`} className="hr-post-item">
                    <a href={post.link} target="_blank" rel="noopener noreferrer" className="hr-post-link">
                      <span className="hr-post-title">{post.title}</span>
                      <span className="hr-post-meta">
                        <span className="hr-post-score">{formatNumber(post.score)}</span>
                        <span className={`hr-post-type ${post.isAnswer ? 'answer' : 'question'}`}>
                          {post.isAnswer ? 'Answer' : 'Question'}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Fallback: just show profile link if nothing else meaningful */}
          {!shouldShowReputation(data.reputation) &&
           ((data.badges?.gold || 0) + (data.badges?.silver || 0) + (data.badges?.bronze || 0)) === 0 &&
           data.answers === 0 &&
           data.topTags?.length === 0 &&
           data.topPosts?.length === 0 && (
            <p className="hr-empty" data-reveal>No public activity to display yet.</p>
          )}

        </>
      )}

      <div className="hr-cta" data-reveal>
        <a href={profileUrl} target="_blank" rel="noopener noreferrer" className="btn">
          <i className="fab fa-stack-overflow" style={{ marginRight: '10px' }}></i>View on Stack Overflow
        </a>
      </div>
    </section>
  );
}

function BadgeChip({ color, count, label }) {
  const colors = {
    gold: { bg: 'rgba(255, 215, 0, 0.15)', border: 'rgba(255, 215, 0, 0.4)', text: '#ffd700' },
    silver: { bg: 'rgba(192, 192, 192, 0.15)', border: 'rgba(192, 192, 192, 0.4)', text: '#c0c0c0' },
    bronze: { bg: 'rgba(205, 127, 50, 0.15)', border: 'rgba(205, 127, 50, 0.4)', text: '#cd7f32' },
  };
  const c = colors[color];
  return (
    <div
      className="hr-badge-chip"
      style={{
        background: c.bg,
        borderColor: c.border,
      }}
    >
      <span className="hr-badge-count" style={{ color: c.text }}>{count}</span>
      <span className="hr-badge-label">{label}</span>
    </div>
  );
}

function StackOverflowSkeleton() {
  return (
    <div className="hr-skeleton" aria-label="Loading Stack Overflow data">
      <div className="hr-sk-row">
        <div className="hr-sk gh-sk-circle"></div>
        <div style={{ flex: 1 }}>
          <div className="hr-sk gh-sk-line" style={{ width: '40%' }}></div>
          <div className="hr-sk gh-sk-line" style={{ width: '70%' }}></div>
        </div>
      </div>
      <div className="hr-badges">
        <p className="hr-subtitle">Badges</p>
        <div className="hr-badge-row">
          {[1, 2, 3].map((n) => (
            <div key={n} className="hr-sk gh-sk-card"></div>
          ))}
        </div>
      </div>
    </div>
  );
}