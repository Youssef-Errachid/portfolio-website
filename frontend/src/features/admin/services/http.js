import { getApiBase } from '../../../utils/media';

export const TOKEN_STORAGE_KEY = 'portfolio_admin_token';

export class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

export function getStoredToken() {
  try {
    return window.localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function storeToken(token) {
  try {
    if (token) window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
    else window.localStorage.removeItem(TOKEN_STORAGE_KEY);
  } catch {
    // Storage can be unavailable in private browsing; the in-memory token
    // still works for the current tab.
  }
}

/**
 * Small fetch wrapper for the CMS API. Never treats a non-2xx response as
 * success and turns network errors into a clear ApiError with status 0.
 */
export async function apiFetch(path, options = {}) {
  const {
    method = 'GET',
    body,
    token,
    headers = {},
    signal,
  } = options;

  const finalHeaders = { Accept: 'application/json', ...headers };
  const request = { method, headers: finalHeaders, signal };

  if (body !== undefined && body !== null) {
    if (body instanceof FormData) {
      request.body = body;
    } else {
      finalHeaders['Content-Type'] = 'application/json';
      request.body = JSON.stringify(body);
    }
  }
  if (token) {
    finalHeaders.Authorization = `Bearer ${token}`;
  }

  let response;
  try {
    response = await fetch(`${getApiBase()}${path}`, request);
  } catch (err) {
    if (err?.name === 'AbortError') throw err;
    throw new ApiError('Unable to reach the server. Check your connection and try again.', 0, null);
  }

  let data = null;
  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    try {
      data = await response.json();
    } catch {
      data = null;
    }
  } else {
    try {
      const text = await response.text();
      data = text && !contentType.includes('text/html') ? { error: text } : null;
    } catch {
      data = null;
    }
  }

  if (!response.ok) {
    if (response.status === 401 && token) {
      window.dispatchEvent(new CustomEvent('portfolio:admin-unauthorized'));
    }
    const message = data?.error || data?.message || `Request failed (${response.status})`;
    throw new ApiError(message, response.status, data);
  }

  return data;
}
