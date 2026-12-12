/**
 * Client-side helpers for Stack Overflow UI.
 * Pure functions, no side effects, no fetching.
 */

export const MIN_REPUTATION_TO_SHOW = 50;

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