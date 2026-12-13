/**
 * Utility functions for the Developer Network feature.
 */

/**
 * Checks if a URL is a valid http(s) URL.
 * @param {string} url - The URL to validate
 * @returns {boolean} True if valid https URL, false otherwise
 */
export function isValidUrl(url) {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/**
 * Gets the first name from a full name.
 * @param {string} name - Full name
 * @returns {string} First name
 */
export function getFirstName(name) {
  if (!name) return '';
  return name.split(' ')[0];
}

/**
 * Development-only warning for missing portfolio URLs.
 * Warns once per developer ID.
 * @param {string} devId - Developer ID
 * @param {string} devName - Developer name
 */
const warnedDevs = new Set();
export function warnMissingPortfolio(devId, devName) {
  if (process.env.NODE_ENV !== 'development') return;
  if (warnedDevs.has(devId)) return;
  warnedDevs.add(devId);
  console.warn(`[Developer Network] "${devName}" (${devId}) has no valid portfolioUrl. The modal will show "Portfolio link coming soon" instead of a button.`);
}