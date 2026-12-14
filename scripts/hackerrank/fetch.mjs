/**
 * Fetches HackerRank data ONCE at build time and saves it to public/hackerrank-data.json.
 * Visitors then load a static file — no rate limits, faster page load.
 *
 *   npm run dev      → runs this first (skips if the file is < 30 min old)
 *   npm run build    → always refreshes (Netlify/Vercel runs this on every deploy)
 *   npm run hackerrank:fetch → force a refresh manually
 *
 * The browser NEVER calls hackerrank.com. This script:
 * - Tries the HackerRank REST endpoints (10s timeout, 1 retry)
 * - Merges with manual data (scripts/hackerrank/shape.mjs)
 * - Validates, writes atomically, exits 0 on any error (never fails the build)
 */

import { existsSync, readFileSync } from 'node:fs';
import { mkdir, stat, writeFile, rename } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';
import { HACKERRANK_USERNAME, shapeHackerRankData, validateShapedData } from './shape.mjs';

const OUT = fileURLToPath(new URL('../../public/hackerrank-data.json', import.meta.url));
const DEV_MAX_AGE = 30 * 60 * 1000; // 30 minutes

const USERNAME = HACKERRANK_USERNAME;
const BASE_URL = 'https://www.hackerrank.com/rest/hackers';

const ENDPOINTS = [
  { key: 'badges', path: `/${USERNAME}/badges` },
  { key: 'scores_elo', path: `/${USERNAME}/scores_elo` },
  { key: 'submission_histories', path: `/${USERNAME}/submission_histories` },
  { key: 'recent_challenges', path: `/${USERNAME}/recent_challenges` },
];

// Load .env.local for local development
loadEnvFile(fileURLToPath(new URL('../../.env.local', import.meta.url)));

const force = process.argv.includes('--force') || process.env.CI || process.env.NETLIFY || process.env.VERCEL;

if (!force && existsSync(OUT)) {
  const { mtimeMs } = await stat(OUT);
  if (Date.now() - mtimeMs < DEV_MAX_AGE) {
    console.log('[hackerrank] Using cached public/hackerrank-data.json (run "npm run hackerrank:fetch" to refresh)');
    process.exit(0);
  }
}

// Load manual data (primary source)
let manual;
try {
  const manualPath = fileURLToPath(new URL('../../src/data/hackerrank.manual.json', import.meta.url));
  manual = JSON.parse(readFileSync(manualPath, 'utf8'));
} catch (err) {
  console.error('[hackerrank] Failed to read manual data:', err.message);
  process.exit(1);
}

// Fetch with timeout and retry
async function fetchWithTimeout(url, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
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

async function fetchWithRetry(url, options = {}, retries = 1) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fetchWithTimeout(url, options);
    } catch (err) {
      if (attempt === retries) throw err;
      console.warn(`[hackerrank] Retry ${attempt + 1}/${retries} for ${url}: ${err.message}`);
      await new Promise(r => setTimeout(r, 500 * (attempt + 1)));
    }
  }
}

// Try to fetch from API
let apiData = null;
try {
  const results = await Promise.allSettled(
    ENDPOINTS.map(({ key, path }) =>
      fetchWithRetry(`${BASE_URL}${path}`, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Accept': 'application/json',
        },
      }).then(data => ({ key, data })).catch(err => ({ key, error: err.message }))
    )
  );

  const api = {};
  for (const result of results) {
    if (result.status === 'fulfilled') {
      const { key, data, error } = result.value;
      if (error) {
        console.warn(`[hackerrank] ${key}: ${error}`);
      } else if (data) {
        api[key] = data;
        console.log(`[hackerrank] ${key}: OK`);
      }
    } else {
      console.warn(`[hackerrank] ${result.reason}`);
    }
  }
  // If all endpoints failed, api will be empty - treat as no API data
  apiData = Object.keys(api).length ? api : null;
} catch (err) {
  console.warn('[hackerrank] API fetch failed:', err.message);
}

// Shape data (merge manual + API)
const data = shapeHackerRankData({ manual, api: apiData });

// Validate
try {
  validateShapedData(data, HACKERRANK_USERNAME);
} catch (err) {
  console.warn('[hackerrank] Validation failed:', err.message);
  // If validation fails and we have an existing snapshot, keep it
  if (existsSync(OUT)) {
    console.warn('[hackerrank] Validation failed — keeping existing snapshot');
    console.log('[hackerrank] Keeping the previous public/hackerrank-data.json');
    process.exit(0);
  }
}

// Write atomically
await mkdir(dirname(OUT), { recursive: true });
const tempFile = OUT + '.tmp';
await writeFile(OUT + '.tmp', JSON.stringify(data, null, 2));
await rename(OUT + '.tmp', OUT);

const source = data.source === 'api' ? 'api' : 'manual';
const badgeCount = data.badges?.length || 0;
const certCount = data.certificates?.length || 0;
const trackCount = Object.keys(data.stats?.tracks || {}).length;

console.log(`[hackerrank] Saved snapshot (source: ${source})`);
console.log(`[hackerrank] badges: ${badgeCount}, certificates: ${certCount}, tracks: ${trackCount}`);
console.log(`[hackerrank] File size: ${(JSON.stringify(data).length / 1024).toFixed(1)} KB`);

// Always exit 0 - never fail the build
process.exit(0);

/** Minimal .env.local reader */
function loadEnvFile(path) {
  if (!existsSync(path)) return;
  for (const line of readFileSync(path, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([\w.-]+)\s*=\s*(.*)\s*$/);
    if (!m || line.trim().startsWith('#')) continue;
    const value = m[2].replace(/^(['"])(.*)\1$/, '$2');
    if (process.env[m[1]] === undefined) process.env[m[1]] = value;
  }
}