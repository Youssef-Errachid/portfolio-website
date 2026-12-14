/**
 * Client-side helpers for Stack Overflow UI.
 * Pure functions, no side effects, no fetching.
 */

export const MIN_REPUTATION_TO_SHOW = 50;
export const STACKOVERFLOW_USER_ID = '27313124';

/**
 * Relative time formatting (e.g., "2 months ago").
 */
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

/**
 * Format a number with locale (e.g., 1234 → "1,234").
 */
export function formatNumber(n) {
  return Number.isFinite(n) ? n.toLocaleString() : '0';
}

/**
 * Check if we should show reputation tile.
 */
export function shouldShowReputation(reputation) {
  return reputation >= MIN_REPUTATION_TO_SHOW;
}

/**
 * Browser-safe shaper for Stack Overflow manual fallback.
 * Returns the same structure as defaultData in scripts/stackoverflow/shape.mjs.
 * Does NOT depend on any Node.js APIs.
 */
export function shapeStackOverflowData({ manual = null, api = null }) {
  // If API data is provided and valid, use it (but this is mainly for manual fallback)
  if (api?.profile?.items?.length) {
    // Note: The full API shaping logic is in scripts/stackoverflow/shape.mjs at build time.
    // This browser fallback only handles the manual case.
    console.warn('[stackoverflow] Browser fallback received API data but only manual shaping is implemented');
  }

  // Manual profile from src/data/stackoverflow.manual.json
  const manualProfile = manual || {
    id: STACKOVERFLOW_USER_ID,
    profileUrl: `https://stackoverflow.com/users/${STACKOVERFLOW_USER_ID}`,
    name: 'Youssef Errachid',
  };

  // Return the same structure as defaultData in shape.mjs
  return {
    generatedAt: new Date().toISOString(),
    source: 'manual',
    profile: {
      id: manualProfile.id,
      name: manualProfile.name,
      link: manualProfile.profileUrl,
      avatar: '',
      memberSince: '',
    },
    reputation: 0,
    badges: { gold: 0, silver: 0, bronze: 0 },
    answers: 0,
    questions: 0,
    topTags: [],
    topPosts: [],
  };
}