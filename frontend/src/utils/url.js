/**
 * Checks if a URL is a valid http(s) URL.
 * URLs containing '...' are placeholders and treated as invalid.
 * @param {string} url - The URL to validate
 * @returns {boolean} True if valid https URL, false otherwise
 */
export function isValidUrl(url) {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed || trimmed.includes('...')) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}
