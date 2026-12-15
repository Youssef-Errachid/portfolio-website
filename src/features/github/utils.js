/**
 * Shared GitHub utilities for browser components.
 * Pure functions — no fetching, no side effects.
 */

import { timeAgo, formatGeneratedAt } from '../../utils/time';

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

export { timeAgo, formatGeneratedAt };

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

/** Get project details from snapshot */
export function getRepoDetails(projectDetails, owner, repo) {
  if (!projectDetails) return null;
  const key = `${owner}/${repo}`.toLowerCase();
  return projectDetails[key] || null;
}