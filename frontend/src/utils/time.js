/**
 * Shared time formatting utilities for browser components.
 * Uses Intl.RelativeTimeFormat for localized, human-readable relative time.
 */

/**
 * Format a date as relative time (e.g., "2 days ago", "in 3 hours").
 * Uses Intl.RelativeTimeFormat for proper localization.
 */
export function timeAgo(dateString) {
  if (!dateString) return '';
  try {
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
  } catch {
    return '';
  }
}

/**
 * Format "Updated {timeAgo(generatedAt)}"
 */
export function formatGeneratedAt(generatedAt) {
  if (!generatedAt) return '';
  return `Updated ${timeAgo(generatedAt)}`;
}