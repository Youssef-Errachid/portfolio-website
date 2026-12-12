/**
 * Shared HackerRank utilities for browser components.
 * Pure functions — no fetching, no side effects.
 */

export const HACKERRANK_USERNAME = 'yousseferrachid1';

/** Format "Updated {timeAgo(generatedAt)}" */
export function formatGeneratedAt(generatedAt) {
  if (!generatedAt) return '';
  return `Updated ${timeAgo(generatedAt)}`;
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

/** Get star icons for badge display */
export function getStarIcons(stars, maxStars = 5) {
  const full = Math.min(stars, maxStars);
  const empty = maxStars - full;
  return { full, empty };
}

/** Minimal shape for manual data (browser-compatible, no API merging) */
export function shapeHackerRankData({ manual, api = null }) {
  const profile = {
    username: manual.username,
    name: manual.profile?.name || '',
    country: manual.profile?.country || '',
    level: manual.profile?.level || 1,
    avatar: manual.profile?.avatar || '',
    url: manual.profileUrl || `https://www.hackerrank.com/profile/${manual.username}`,
  };

  // Badges: use manual only (no API in browser)
  const badges = (manual.badges || []).map(b => ({
    name: b.name,
    stars: b.stars || 0,
    category: b.category || 'General',
  }));

  // Certificates: ONLY from manual file
  const certificates = manual.certificates || [];

  // Stats: use manual only
  const manualStats = manual.stats || {};
  const trackStats = { ...manualStats.tracks };

  const stats = {
    level: manualStats.level || 1,
    country: manualStats.country || '',
    totalProblemsSolved: manualStats.totalProblemsSolved || 0,
    totalSubmissions: manualStats.totalSubmissions || 0,
    tracks: trackStats,
  };

  return {
    generatedAt: new Date().toISOString(),
    source: 'manual',
    profile,
    badges,
    certificates,
    stats,
  };
}