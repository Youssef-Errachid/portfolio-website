/**
 * Shared utilities for build-time fetch scripts (Node.js only).
 * Provides common fetch helpers and env loading.
 */

import { existsSync, readFileSync } from 'node:fs';

/**
 * Load .env.local for local development.
 * Does NOT override existing environment variables.
 * Strips quotes from values.
 */
export function loadEnvFile(path) {
  if (!existsSync(path)) return;
  for (const line of readFileSync(path, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([\w.-]+)\s*=\s*(.*)\s*$/);
    if (!m || line.trim().startsWith('#')) continue;
    const value = m[2].replace(/^(['"])(.*)\1$/, '$2');
    if (process.env[m[1]] === undefined) process.env[m[1]] = value;
  }
}

/**
 * Fetch with timeout (default 10s) using AbortController.
 */
export async function fetchWithTimeout(url, options = {}, timeoutMs = 10000) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    clearTimeout(timeout);
    if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
    return res.json();
  } catch (err) {
    clearTimeout(timeout);
    throw err;
  }
}

/**
 * Fetch with retry logic (default 1 retry = 2 attempts total).
 */
export async function fetchWithRetry(url, options = {}, retries = 1, timeoutMs = 10000) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fetchWithTimeout(url, options, timeoutMs);
    } catch (err) {
      if (attempt === retries) throw err;
      console.warn(`Retry ${attempt + 1}/${retries} for ${url}: ${err.message}`);
      await new Promise(r => setTimeout(r, 500 * (attempt + 1)));
    }
  }
}