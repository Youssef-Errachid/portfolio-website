/**
 * Shared HackerRank utilities for browser components.
 * Pure functions — no fetching, no side effects.
 */

import { timeAgo, formatGeneratedAt } from '../../utils/time';

export const HACKERRANK_USERNAME = 'yousseferrachid1';

export { timeAgo, formatGeneratedAt };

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