/**
 * Fetches Docker Hub data ONCE at build time and saves it to public/dockerhub-data.json.
 * Visitors then load a static file — no rate limits, faster page load.
 *
 *   npm run dev      → runs this first (skips if the file is < 30 min old)
 *   npm run build    → always refreshes (Netlify/Vercel runs this on every deploy)
 *   npm run dockerhub:fetch → force a refresh manually
 *
 * The browser NEVER calls hub.docker.com. This script:
 * - Tries the Docker Hub REST API (10s timeout, 1 retry)
 * - Validates, writes atomically, exits 0 on any error (never fails the build)
 */

import { existsSync, readFileSync } from 'node:fs';
import { mkdir, stat, writeFile, rename } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';

const DOCKERHUB_USERNAME = 'errachid';
const OUT = fileURLToPath(new URL('../../public/dockerhub-data.json', import.meta.url));
const DEV_MAX_AGE = 30 * 60 * 1000; // 30 minutes

const BASE_URL = 'https://hub.docker.com/v2';

// Load .env.local for local development (same as GitHub fetcher - no override, strips quotes)
function loadEnvFile(path) {
  if (!existsSync(path)) return;
  for (const line of readFileSync(path, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([\w.-]+)\s*=\s*(.*)\s*$/);
    if (!m || line.trim().startsWith('#')) continue;
    const value = m[2].replace(/^(['"])(.*)\1$/, '$2');
    if (process.env[m[1]] === undefined) process.env[m[1]] = value;
  }
}

loadEnvFile(fileURLToPath(new URL('../../.env.local', import.meta.url)));

const force = process.argv.includes('--force') || process.env.CI || process.env.NETLIFY || process.env.VERCEL;

if (!force && existsSync(OUT)) {
  const { mtimeMs } = await stat(OUT);
  if (Date.now() - mtimeMs < DEV_MAX_AGE) {
    console.log('[dockerhub] Using cached public/dockerhub-data.json (run "npm run dockerhub:fetch" to refresh)');
    process.exit(0);
  }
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
      console.warn(`[dockerhub] Retry ${attempt + 1}/${retries} for ${url}: ${err.message}`);
      await new Promise(r => setTimeout(r, 500 * (attempt + 1)));
    }
  }
}

// Fetch user profile
async function fetchUserProfile() {
  try {
    const data = await fetchWithRetry(`${BASE_URL}/users/${DOCKERHUB_USERNAME}/`, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'application/json',
      },
    });
    return data;
  } catch (err) {
    console.warn('[dockerhub] Failed to fetch user profile:', err.message);
    return null;
  }
}

// Fetch repositories with pagination
async function fetchRepositories() {
  const repos = [];
  let nextUrl = `${BASE_URL}/namespaces/${DOCKERHUB_USERNAME}/repositories/?page_size=100`;

  while (nextUrl) {
    try {
      const data = await fetchWithRetry(nextUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Accept': 'application/json',
        },
      });

      if (data.results) {
        repos.push(...data.results);
      }
      nextUrl = data.next || null;
    } catch (err) {
      console.warn('[dockerhub] Failed to fetch repositories:', err.message);
      break;
    }
  }

  return repos;
}

// Shape the data for the frontend
function shapeData(profile, repos) {
  const publicRepos = repos.filter(r => !r.is_private).length;
  const totalPulls = repos.reduce((sum, r) => sum + (r.pull_count || 0), 0);
  const totalStars = repos.reduce((sum, r) => sum + (r.star_count || 0), 0);

  // Sort repositories by pull count descending
  const sortedRepos = [...repos]
    .filter(r => !r.is_private)
    .sort((a, b) => (b.pull_count || 0) - (a.pull_count || 0));

  const generatedAt = new Date().toISOString();

  return {
    generatedAt,
    profile: {
      username: DOCKERHUB_USERNAME,
      displayName: 'YOUSSEF ERRACHID', // As specified
      avatar: profile?.avatar_url || '',
      url: `https://hub.docker.com/u/${DOCKERHUB_USERNAME}`,
      publicRepos,
      totalPulls,
      totalStars,
      description: profile?.description || '',
    },
    repositories: sortedRepos.map(r => ({
      id: r.id,
      name: r.name,
      namespace: r.namespace,
      description: r.description || '',
      isPrivate: r.is_private,
      isAutomated: r.is_automated,
      canEdit: r.can_edit,
      starCount: r.star_count || 0,
      pullCount: r.pull_count || 0,
      lastUpdated: r.last_updated,
      repoUrl: `https://hub.docker.com/r/${DOCKERHUB_USERNAME}/${r.name}`,
    })),
  };
}

// Validate shaped data
function validateData(data) {
  if (!data || !data.profile || !Array.isArray(data.repositories)) {
    throw new Error('Invalid data structure');
  }
  return true;
}

// Main execution
async function main() {
  try {
    console.log('[dockerhub] Fetching Docker Hub data...');

    const [profile, repos] = await Promise.all([
      fetchUserProfile(),
      fetchRepositories(),
    ]);

    // If both profile and repositories failed, keep the existing snapshot
    if (!profile && repos.length === 0) {
      console.warn('[dockerhub] Both profile and repositories failed — keeping existing snapshot');
      if (existsSync(OUT)) {
        console.log('[dockerhub] Keeping the previous public/dockerhub-data.json');
      }
      process.exit(0);
    }

    const shaped = shapeData(profile, repos);
    validateData(shaped);

    // Ensure output directory exists
    await mkdir(dirname(OUT), { recursive: true });

    // Write atomically
    const tempPath = `${OUT}.tmp`;
    await writeFile(tempPath, JSON.stringify(shaped, null, 2));
    await rename(tempPath, OUT);

    console.log('[dockerhub] Saved', shaped.repositories.length, 'repositories');
    console.log('[dockerhub] Public repos:', shaped.profile.publicRepos);
    console.log('[dockerhub] Total pulls:', shaped.profile.totalPulls.toLocaleString());
  } catch (err) {
    console.error('[dockerhub] Error:', err.message);
    // Never fail the build - exit 0
    process.exit(0);
  }
}

main();