/**
 * Utility functions for the Developer Network feature.
 */

export { isValidUrl } from '../../utils/url';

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