const API_BASE = (import.meta.env?.VITE_API_BASE_URL || '').replace(/\/+$/, '');

export function getApiBase() {
  return API_BASE;
}

/**
 * Uploaded media is stored as site-relative "/uploads/..." paths so it works
 * behind the Vite proxy. When the frontend is served from a different origin
 * (VITE_API_BASE_URL configured), prefix only those uploaded paths.
 */
export function resolveMediaUrl(url) {
  if (!url || typeof url !== 'string') return '';
  const trimmed = url.trim();
  if (trimmed.startsWith('/uploads/') && API_BASE) {
    return `${API_BASE}${trimmed}`;
  }
  return trimmed;
}
