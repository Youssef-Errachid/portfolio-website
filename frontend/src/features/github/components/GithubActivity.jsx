import { GITHUB_USERNAME, LANG_COLORS, timeAgo, formatGeneratedAt } from '../utils';
import ContributionGraph from './ContributionGraph';
import ActivityFeed from './ActivityFeed';
import { useReveal } from '../../../hooks/useReveal';

/**
 * Live GitHub panel: profile stats, top languages, contribution heatmap,
 * pinned / recently updated repos and recent activity.
 * Receives the result of useGithub() from the parent.
 */
export default function GithubActivity({ github }) {
  const { data, loading, error } = github;
  const ghRef = useReveal({ selector: '[data-reveal]', stagger: 0.06 });

  const repos = data?.pinned?.length ? data.pinned : data?.latest || [];
  const reposTitle = data?.pinned?.length ? 'Pinned repositories' : 'Recently updated';

  return (
    <div className="gh-wrapper" ref={ghRef}>
      {loading && <GithubSkeleton />}

      {error && <p className="gh-error" data-reveal>Couldn&apos;t load GitHub data — {error}</p>}

      {data && (
        <>
          {/* Profile + stats */}
          <div className="gh-profile" data-reveal>
            <img src={data.profile.avatar} alt={data.profile.name} className="gh-avatar" />
            <div className="gh-profile-info">
              <p className="gh-label">
                <span className="gh-live-dot"></span> {formatGeneratedAt(data.generatedAt)}
              </p>
              <h3 className="gh-name">@{data.profile.login}</h3>
              {data.profile.bio && <p className="gh-bio">{data.profile.bio}</p>}
            </div>
            <div className="gh-stats">
              <Stat value={data.profile.publicRepos} label="Repos" />
              <Stat value={data.profile.totalStars} label="Stars" />
              <Stat value={data.profile.followers} label="Followers" />
            </div>
          </div>

          {/* Language breakdown */}
          {data.languages.length > 0 && (
            <div className="gh-langs" data-reveal>
              <div className="gh-lang-bar">
                {data.languages.map((l) => (
                  <span
                    key={l.name}
                    style={{ width: `${l.percent}%`, background: LANG_COLORS[l.name] || 'var(--accent)' }}
                    title={`${l.name} ${l.percent}%`}
                  ></span>
                ))}
              </div>
              <div className="gh-lang-legend">
                {data.languages.map((l) => (
                  <span key={l.name}>
                    <i style={{ background: LANG_COLORS[l.name] || 'var(--accent)' }}></i>
                    {l.name} <em>{l.percent}%</em>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Contribution heatmap */}
          <div data-reveal>
            <ContributionGraph calendar={data.calendar} />
          </div>

          {/* Pinned or recently updated repos */}
          <p className="gh-subtitle" data-reveal>{reposTitle}</p>
          <div className="gh-repos" data-reveal>
            {repos.map((r) => (
              <a key={r.id} href={r.url} target="_blank" rel="noopener noreferrer" className="gh-repo">
                <div className="gh-repo-top">
                  <i className="far fa-folder"></i>
                  <span className="gh-repo-name">{r.name}</span>
                </div>
                <p className="gh-repo-desc">{r.description || 'No description provided.'}</p>
                <div className="gh-repo-meta">
                  {r.language && (
                    <span>
                      <i className="gh-dot" style={{ background: LANG_COLORS[r.language] || 'var(--accent)' }}></i>
                      {r.language}
                    </span>
                  )}
                  <span><i className="far fa-star"></i> {r.stars}</span>
                  <span><i className="fas fa-code-branch"></i> {r.forks}</span>
                  <span className="gh-updated">{timeAgo(r.pushedAt)}</span>
                </div>
              </a>
            ))}
          </div>

          {/* Recent activity */}
          <div data-reveal>
            <ActivityFeed items={data.activity} login={data.profile.login} />
          </div>
        </>
      )}

      <div className="gh-cta" data-reveal>
        <a href={`https://github.com/${GITHUB_USERNAME}`} target="_blank" rel="noopener noreferrer" className="btn" id="github-cta-btn">
          <i className="fab fa-github" style={{ marginRight: '10px' }}></i>View all on GitHub
        </a>
      </div>
    </div>
  );
}

function Stat({ value, label }) {
  return (
    <div className="gh-stat">
      <span className="gh-stat-num">{value}</span>
      <span className="gh-stat-label">{label}</span>
    </div>
  );
}

function GithubSkeleton() {
  return (
    <div className="gh-skeleton" aria-label="Loading GitHub data">
      <div className="gh-sk-row">
        <div className="gh-sk gh-sk-circle"></div>
        <div style={{ flex: 1 }}>
          <div className="gh-sk gh-sk-line" style={{ width: '40%' }}></div>
          <div className="gh-sk gh-sk-line" style={{ width: '70%' }}></div>
        </div>
      </div>
      <div className="gh-repos">
        {[1, 2, 3].map((n) => (
          <div key={n} className="gh-sk gh-sk-card"></div>
        ))}
      </div>
    </div>
  );
}