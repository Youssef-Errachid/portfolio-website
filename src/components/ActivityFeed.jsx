import { timeAgo } from '../hooks/useGithub';

/** Recent public GitHub activity (pushes, new repos, PRs, stars...). */
export default function ActivityFeed({ items, login }) {
  if (!items?.length) return null;

  // Hide the owner prefix for your own repos: "Youssef-Errachid/FinPay" → "FinPay"
  const shortName = (repo) => (repo.startsWith(`${login}/`) ? repo.split('/')[1] : repo);

  return (
    <div className="gh-feed">
      <p className="gh-subtitle">Recent activity</p>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <span className="gh-feed-icon">
              <i className={item.icon}></i>
            </span>
            <span className="gh-feed-text">
              {item.text}{' '}
              <a href={item.url} target="_blank" rel="noopener noreferrer">
                {shortName(item.repo)}
              </a>
            </span>
            <span className="gh-feed-time">{timeAgo(item.at)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
