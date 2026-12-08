/**
 * Fetches GitHub data ONCE at build time and saves it to public/github-data.json.
 * Visitors then load a static file — no rate limits, faster page load, and the
 * token (if any) never reaches the browser.
 *
 *   npm run dev      → runs this first (skips if the file is < 30 min old)
 *   npm run build    → always refreshes (Netlify runs this on every deploy)
 *   npm run github:fetch → force a refresh manually
 *
 * Optional: set GITHUB_TOKEN (in .env.local locally, in Netlify env vars in production)
 * to unlock the real 1-year contribution calendar + pinned repos via GraphQL.
 *
 * This script never fails the build: on error it keeps the previous file,
 * and the site falls back to calling the API from the browser.
 */
import { existsSync, readFileSync } from 'node:fs';
import { mkdir, stat, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';
import { GITHUB_USERNAME, shapeGithubData } from '../src/lib/github-shape.js';

const OUT = fileURLToPath(new URL('../public/github-data.json', import.meta.url));
const DEV_MAX_AGE = 30 * 60 * 1000;

loadEnvFile(fileURLToPath(new URL('../.env.local', import.meta.url)));

const token = process.env.GITHUB_TOKEN;
const force = process.argv.includes('--force') || process.env.CI || process.env.NETLIFY;

if (!force && existsSync(OUT)) {
  const { mtimeMs } = await stat(OUT);
  if (Date.now() - mtimeMs < DEV_MAX_AGE) {
    console.log('[github] Using cached public/github-data.json (run "npm run github:fetch" to refresh)');
    process.exit(0);
  }
}

const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': `${GITHUB_USERNAME}-portfolio`,
  'X-GitHub-Api-Version': '2022-11-28',
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
};

async function rest(path) {
  const res = await fetch(`https://api.github.com${path}`, { headers });
  if (!res.ok) throw new Error(`GET ${path} → ${res.status}`);
  return res.json();
}

const QUERY = `
query ($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount } }
      }
    }
    pinnedItems(first: 6, types: REPOSITORY) {
      nodes {
        ... on Repository {
          name description url homepageUrl stargazerCount forkCount pushedAt
          primaryLanguage { name }
        }
      }
    }
  }
}`;

async function graphql() {
  if (!token) return null;
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { ...headers, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query: QUERY, variables: { login: GITHUB_USERNAME } }),
  });
  const json = await res.json();
  if (!res.ok || json.errors) {
    throw new Error(json.errors?.[0]?.message || `GraphQL → ${res.status}`);
  }
  return json.data.user;
}

try {
  const [user, repos, events, graph] = await Promise.all([
    rest(`/users/${GITHUB_USERNAME}`),
    rest(`/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`),
    rest(`/users/${GITHUB_USERNAME}/events/public?per_page=100`).catch((err) => {
      console.warn(`[github] Activity skipped: ${err.message}`);
      return [];
    }),
    graphql().catch((err) => {
      console.warn(`[github] GraphQL skipped: ${err.message}`);
      return null;
    }),
  ]);

  const data = shapeGithubData({ user, repos, events, graph });
  await mkdir(dirname(OUT), { recursive: true });
  await writeFile(OUT, JSON.stringify(data));

  console.log(
    `[github] Saved ${repos.length} repos, ${data.activity.length} activity items, ` +
      `${data.calendar.total} contributions (${data.calendar.source}${token ? '' : ' — add GITHUB_TOKEN for the full year'})`
  );
} catch (err) {
  console.warn(`[github] Could not fetch GitHub data: ${err.message}`);
  console.warn(
    existsSync(OUT)
      ? '[github] Keeping the previous public/github-data.json'
      : '[github] No snapshot — the site will call the GitHub API from the browser instead'
  );
}

/** Minimal .env.local reader (so you don't need the dotenv package). */
function loadEnvFile(path) {
  if (!existsSync(path)) return;
  for (const line of readFileSync(path, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([\w.-]+)\s*=\s*(.*)\s*$/);
    if (!m || line.trim().startsWith('#')) continue;
    const value = m[2].replace(/^(['"])(.*)\1$/, '$2');
    if (process.env[m[1]] === undefined) process.env[m[1]] = value;
  }
}
