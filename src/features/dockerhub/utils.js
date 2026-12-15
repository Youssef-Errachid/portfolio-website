/**
 * Utility functions for Docker Hub data formatting.
 */

import { timeAgo } from '../../utils/time';

export { timeAgo };

/**
 * Format a number with locale-specific grouping.
 */
export function formatNumber(num) {
  if (num === null || num === undefined) return '0';
  return num.toLocaleString();
}