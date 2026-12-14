/**
 * Shared GitHub utilities for browser components.
 * Pure functions — no fetching, no side effects.
 */

export const GITHUB_USERNAME = 'Youssef-Errachid';

/** { owner, repo } from any GitHub URL (handles .git, /tree/master, /blob/...) */
export function repoFromUrl(url) {
  try {
    const [, owner = '', repo = ''] = new URL(url).pathname.split('/');
    return { owner, repo: repo.replace(/\.git$/, '') };
  } catch {
    return { owner: '', repo: '' };
  }
}

export function repoNameFromUrl(url) {
  return repoFromUrl(url).repo.toLowerCase();
}

/** Full "owner/repo" key (lowercase) matching repoMap from shape.mjs */
export function repoKeyFromUrl(url) {
  const { owner, repo } = repoFromUrl(url);
  return `${owner}/${repo}`.toLowerCase();
}

export function timeAgo(dateString) {
  const diff = (new Date(dateString) - Date.now()) / 1000;
  const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
  const units = [
    ['year', 31536000],
    ['month', 2592000],
    ['week', 604800],
    ['day', 86400],
    ['hour', 3600],
    ['minute', 60],
  ];
  for (const [unit, secs] of units) {
    if (Math.abs(diff) >= secs) return rtf.format(Math.round(diff / secs), unit);
  }
  return 'just now';
}

export const LANG_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Java: '#b07219',
  'C++': '#f34b7d',
  C: '#555555',
  'C#': '#178600',
  Python: '#3572A5',
  HTML: '#e34c26',
  CSS: '#563d7c',
  PHP: '#4F5D95',
  Dockerfile: '#384d54',
  Shell: '#89e051',
};

/** Format "Updated {timeAgo(generatedAt)}" */
export function formatGeneratedAt(generatedAt) {
  if (!generatedAt) return '';
  return `Updated ${timeAgo(generatedAt)}`;
}

/** Get project details from snapshot */
export function getRepoDetails(projectDetails, owner, repo) {
  if (!projectDetails) return null;
  const key = `${owner}/${repo}`.toLowerCase();
  return projectDetails[key] || null;
}