import { useGithub, timeAgo } from '../hooks/useGithub';
import '../github.css';

/** Small "Last pushed to X · 2 hours ago" line for the Hero section. */
export default function LastPush() {
  const { data } = useGithub();
  if (!data?.lastPush) return null;

  const { repo, url, at } = data.lastPush;

  return (
    <div className="last-push">
      <a className="hero-activity" href={url} target="_blank" rel="noopener noreferrer">
        <span className="gh-live-dot"></span>
        Last pushed to <strong>{repo}</strong>
        <span className="hero-activity-time">· {timeAgo(at)}</span>
      </a>
    </div>
  );
}
