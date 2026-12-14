/**
 * Fetches Stack Overflow data ONCE at build time and saves it to public/stackoverflow-data.json.
 * Visitors then load a static file — no rate limits, faster page load.
 *
 *   npm run dev           → runs this first (skips if the file is < 30 min old)
 *   npm run build         → always refreshes (Netlify/Vercel runs this on every deploy)
 *   npm run stackoverflow:fetch → force a refresh manually
 *
 * Optional: set STACKEXCHANGE_KEY (in .env.local locally, in host build env vars in production)
 * to raise anonymous quota from 300 to 10,000 requests/day.
 *
 * This script validates data before writing, writes atomically, and NEVER fails the build.
 * A Stack Overflow problem must NEVER fail the build.
 */

import { existsSync, readFileSync } from 'node:fs';
import { mkdir, stat, writeFile, rename } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';
import {
  STACKOVERFLOW_USER_ID,
  STACKOVERFLOW_API_BASE,
  shapeStackOverflowData,
  validateShapedData,
} from './shape.mjs';

const OUT = fileURLToPath(new URL('../../public/stackoverflow-data.json', import.meta.url));
const DEV_MAX_AGE = 30 * 60 * 1000; // 30 minutes

// Load .env.local for local development
loadEnvFile(fileURLToPath(new URL('../../.env.local', import.meta.url)));

const apiKey = process.env.STACKEXCHANGE_KEY || '';
const KEY_PARAM = apiKey ? `&key=${apiKey}` : '';
const force = process.argv.includes('--force') || process.env.CI || process.env.NETLIFY || process.env.VERCEL;

if (!force && existsSync(OUT)) {
  const { mtimeMs } = await stat(OUT);
  if (Date.now() - mtimeMs < DEV_MAX_AGE) {
    console.log('[stackoverflow] Using cached public/stackoverflow-data.json (run "npm run stackoverflow:fetch" to refresh)');
    process.exit(0);
  }
}

// Load manual fallback data
let manual;
try {
  const manualPath = fileURLToPath(new URL('../../src/data/stackoverflow.manual.json', import.meta.url));
  manual = JSON.parse(readFileSync(manualPath, 'utf8'));
} catch (err) {
  console.warn('[stackoverflow] No manual fallback file, using minimal defaults');
  manual = { id: STACKOVERFLOW_USER_ID, profileUrl: `https://stackoverflow.com/users/${STACKOVERFLOW_USER_ID}`, name: 'Youssef Errachid' };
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

// Module-level timestamp to respect API backoff across all requests
let nextAllowedAt = 0;

async function waitForBackoff() {
  const now = Date.now();
  if (nextAllowedAt > now) {
    const waitMs = nextAllowedAt - now;
    console.warn(`[stackoverflow] Respecting API backoff, waiting ${waitMs}ms`);
    await new Promise(r => setTimeout(r, waitMs));
  }
}

// Fetch with bounded retries (max 2 extra attempts = 3 total) and honor backoff in successful responses
async function fetchWithBackoff(url, options = {}) {
  const maxAttempts = 3;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    await waitForBackoff();
    try {
      const data = await fetchWithTimeout(url, options);
      // Stack Exchange returns backoff in the JSON body of successful responses
      if (data && typeof data.backoff === 'number' && data.backoff > 0) {
        nextAllowedAt = Date.now() + data.backoff * 1000;
        console.warn(`[stackoverflow] API returned backoff=${data.backoff}s, will wait before next request`);
      }
      return data;
    } catch (err) {
      if (attempt === maxAttempts) throw err;
      const isTimeout = err.name === 'AbortError';
      console.warn(`[stackoverflow] Attempt ${attempt}/${maxAttempts} failed for ${url}: ${err.message}${isTimeout ? ' (timeout)' : ''}`);
      await new Promise(r => setTimeout(r, 500 * attempt));
    }
  }
}

// Build API URLs
const base = `${STACKOVERFLOW_API_BASE}/users/${STACKOVERFLOW_USER_ID}?site=stackoverflow${KEY_PARAM}`;
const profileUrl = `${base}&filter=!9Z(-wzftf`;
const tagsUrl = `${STACKOVERFLOW_API_BASE}/users/${STACKOVERFLOW_USER_ID}/top-tags?site=stackoverflow${KEY_PARAM}&pagesize=10`;
const answersUrl = `${STACKOVERFLOW_API_BASE}/users/${STACKOVERFLOW_USER_ID}/answers?site=stackoverflow${KEY_PARAM}&order=desc&sort=votes&pagesize=5&filter=!9Z(-wzu0T`;

// Try to fetch from API
let apiData = null;
try {
  console.log('[stackoverflow] Fetching profile...');
  const [profileRes, tagsRes, answersRes] = await Promise.allSettled([
    fetchWithBackoff(profileUrl),
    fetchWithBackoff(tagsUrl),
    fetchWithBackoff(answersUrl),
  ]);

  const api = {};
  if (profileRes.status === 'fulfilled') {
    api.profile = profileRes.value;
    console.log(`[stackoverflow] profile: OK (quota_remaining: ${profileRes.value.quota_remaining})`);
  } else {
    console.warn(`[stackoverflow] profile failed: ${profileRes.reason?.message}`);
  }

  if (tagsRes.status === 'fulfilled') {
    api.topTags = tagsRes.value;
    console.log(`[stackoverflow] top-tags: OK (quota_remaining: ${tagsRes.value.quota_remaining})`);
  } else {
    console.warn(`[stackoverflow] top-tags failed: ${tagsRes.reason?.message}`);
  }

  if (answersRes.status === 'fulfilled') {
    api.topAnswers = answersRes.value;
    console.log(`[stackoverflow] answers: OK (quota_remaining: ${answersRes.value.quota_remaining})`);

    // Fetch question titles for top answers
    const questionIds = Array.from(new Set(
      (answersRes.value.items || [])
        .map(a => a.question_id)
        .filter(Boolean)
    ));

    if (questionIds.length > 0) {
      const idsParam = questionIds.join(';');
      const questionsUrl = `${STACKOVERFLOW_API_BASE}/questions/${idsParam}?site=stackoverflow${KEY_PARAM}&filter=!9Z(-wzftf`;
      console.log('[stackoverflow] Fetching question titles...');
      try {
        const qData = await fetchWithBackoff(questionsUrl);
        api.questionTitles = {};
        for (const q of qData.items || []) {
          api.questionTitles[q.question_id] = q.title;
        }
        console.log(`[stackoverflow] questions: OK (quota_remaining: ${qData.quota_remaining})`);
      } catch (err) {
        console.warn(`[stackoverflow] questions failed: ${err.message}`);
      }
    }
  } else {
    console.warn(`[stackoverflow] answers failed: ${answersRes.reason?.message}`);
  }

  apiData = api;
} catch (err) {
  console.warn('[stackoverflow] API fetch failed:', err.message);
}

// Shape data (merge manual + API)
const data = shapeStackOverflowData({ api: apiData, manual });

// Validate
try {
  validateShapedData(data);
} catch (err) {
  console.warn('[stackoverflow] Validation failed:', err.message);
  // Don't exit - write manual-only data
}

// If only manual data and we have an existing snapshot, keep the existing one
if (data.source === 'manual' && existsSync(OUT)) {
  console.warn('[stackoverflow] API unavailable and manual-only data — keeping existing snapshot');
  console.log('[stackoverflow] Keeping the previous public/stackoverflow-data.json');
  process.exit(0);
}

// Write atomically
await mkdir(dirname(OUT), { recursive: true });
const tempFile = OUT + '.tmp';
await writeFile(tempFile, JSON.stringify(data, null, 2));
await rename(tempFile, OUT);

const source = data.source === 'api' ? 'api' : 'manual';
const rep = data.reputation;
const badges = data.badges;
const answers = data.answers;
const tagsCount = data.topTags.length;
const postsCount = data.topPosts.length;

console.log(`[stackoverflow] Saved snapshot (source: ${source})`);
console.log(`[stackoverflow] reputation: ${rep}, badges: ${badges.gold}/${badges.silver}/${badges.bronze}, answers: ${answers}, topTags: ${tagsCount}, topPosts: ${postsCount}`);
console.log(`[stackoverflow] File size: ${(JSON.stringify(data).length / 1024).toFixed(1)} KB`);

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