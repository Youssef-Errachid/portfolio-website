/**
 * Fetches GitHub data ONCE at build time and saves it to public/github-data.json.
 * Visitors then load a static file — no rate limits, faster page load, and the
 * token (if any) never reaches the browser.
 *
 *   npm run dev      → runs this first (skips if the file is < 30 min old)
 *   npm run build    → always refreshes (Netlify/Vercel runs this on every deploy)
 *   npm run github:fetch → force a refresh manually
 *
 * Optional: set GITHUB_TOKEN (in .env.local locally, in host build env vars in production)
 * to unlock the real 1-year contribution calendar + pinned repos via GraphQL
 * AND to fetch project details (languages, last commit, README) for each project.
 *
 * This script validates data before writing, writes atomically, and exits non-zero
 * on fetch or validation failure only when REQUIRE_GITHUB_TOKEN=1.
 */

import { existsSync, readFileSync } from 'node:fs';
import { mkdir, stat, writeFile, rename } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';
import { GITHUB_USERNAME, shapeGithubData, validateShapedData } from './shape.mjs';
import { JSDOM } from 'jsdom';
import DOMPurify from 'dompurify';

const OUT = fileURLToPath(new URL('../../public/github-data.json', import.meta.url));
const DEV_MAX_AGE = 30 * 60 * 1000; // 30 minutes

// Project keys that the UI actually uses — only these get projectDetails
const PROJECT_KEYS = new Set([
  'youssef-errachid/intelligent-document-audio-search--system',
  'youssef-errachid/e-social-systems',
  'youssef-errachid/finpay',
  'youssef-errachid/xtrade-app',
  'youssef-errachid/e-bank-bank-management-system',
  'youssef-errachid/system-de-gestion-de-cours-en-line',
  'youssef-errachid/library-management-system',
  'youssef-errachid/todo-list-manager',
  'youssef-errachid/calculator-project',
  'youssef-errachid/rock-paper-scissrock-paper-scissors-gameors-game',
  'youssef-errachid/math-quiz-game',
]);

// Load .env.local for local development
loadEnvFile(fileURLToPath(new URL('../../.env.local', import.meta.url)));

const token = process.env.GITHUB_TOKEN;
const force = process.argv.includes('--force') || process.env.CI || process.env.NETLIFY || process.env.VERCEL;
const requireToken = process.env.REQUIRE_GITHUB_TOKEN === '1';

if (!force && !requireToken && existsSync(OUT)) {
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

const readmeHeaders = {
  ...headers,
  Accept: 'application/vnd.github.html+json', // Returns HTML rendered by GitHub
};

async function rest(path, customHeaders = headers) {
  const res = await fetch(`https://api.github.com${path}`, { headers: customHeaders });
  if (!res.ok) throw new Error(`GET ${path} → ${res.status}`);
  return res.json();
}

// GraphQL query for: profile, stats, repos (paginated), pinned, calendar, project details (languages, last commit)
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
    repositories(first: 100, privacy: PUBLIC, ownerAffiliations: OWNER, orderBy: {field: PUSHED_AT, direction: DESC}) {
      pageInfo { hasNextPage endCursor }
      nodes {
        name description url homepageUrl stargazerCount forkCount pushedAt
        isFork
        primaryLanguage { name }
        languages(first: 10, orderBy: {field: SIZE, direction: DESC}) {
          edges { size node { name color } }
        }
        defaultBranchRef {
          target {
            ... on Commit {
              history(first: 1) {
                nodes {
                  message
                  committedDate
                  oid
                  url
                }
              }
            }
          }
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

// Clean README using the same logic as shape.mjs
const window = new JSDOM('').window;
const purify = DOMPurify(window);

function cleanReadme(html, owner, repo) {
  const baseUrl = `https://raw.githubusercontent.com/${owner}/${repo}/HEAD/`;
  const doc = new JSDOM(html).window.document;
  const isAbsolute = (url) => /^(https?:|data:|mailto:|#)/i.test(url);
  const clean = (path) => path.replace(/^\.?\//, '');

  doc.querySelectorAll('script, iframe, style, object, embed, form').forEach((el) => el.remove());
  doc.querySelectorAll('*').forEach((el) => {
    [...el.attributes].forEach((attr) => {
      if (attr.name.startsWith('on')) el.removeAttribute(attr.name);
    });
  });
  doc.querySelectorAll('img[src]').forEach((img) => {
    const src = img.getAttribute('src');
    if (!isAbsolute(src)) {
      img.setAttribute('src', baseUrl + clean(src));
    }
    img.setAttribute('loading', 'lazy');
  });
  doc.querySelectorAll('a[href]').forEach((a) => {
    const href = a.getAttribute('href');
    if (href.startsWith('#')) return;
    if (/^javascript:/i.test(href)) {
      a.removeAttribute('href');
      return;
    }
    if (!isAbsolute(href)) {
      a.setAttribute('href', `https://github.com/${owner}/${repo}/blob/HEAD/${clean(href)}`);
    }
    a.setAttribute('target', '_blank');
    a.setAttribute('rel', 'noopener noreferrer');
  });

  const cleanHtml = purify.sanitize(doc.body.innerHTML);
  return cleanHtml;
}

// Fetch README as HTML from REST API and sanitize with cleanReadme
async function fetchReadmeHtml(owner, repo) {
  if (!token) {
    console.warn('[github] No GITHUB_TOKEN — skipping README fetch (rate limit)');
    return null;
  }
  try {
    const res = await fetch(`https://api.github.com/repos/${owner}/${repo}/readme`, { headers: readmeHeaders });
    if (!res.ok) {
      if (res.status === 404) return null;
      throw new Error(`GET /repos/${owner}/${repo}/readme → ${res.status}`);
    }
    const text = await res.text();
    let html;
    try {
      const data = JSON.parse(text);
      html = data.html;
    } catch {
      // If not JSON, assume it's already HTML
      html = text;
    }
    return html ? cleanReadme(html, owner, repo) : null;
  } catch (err) {
    if (err.message.includes('404')) {
      return null; // No README
    }
    console.warn(`[github] README fetch failed for ${owner}/${repo}: ${err.message}`);
    return null;
  }
}

try {
  if (requireToken && !token) {
    throw new Error('REQUIRE_GITHUB_TOKEN=1 but no GITHUB_TOKEN provided');
  }
  if ((process.env.CI || process.env.NETLIFY || process.env.VERCEL) && !token) {
    console.warn('[github] WARNING: No GITHUB_TOKEN set in CI/production — calendar will be 30-day only, no pinned repos, no project details (languages, last commit, README).');
  }

  const [user, repos, events, graph] = await Promise.all([
    rest(`/users/${GITHUB_USERNAME}`),
    rest(`/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`),
    rest(`/users/${GITHUB_USERNAME}/events/public?per_page=100`).catch((err) => {
      console.warn(`[github] Activity skipped: ${err.message}`);
      return [];
    }),
    graphql().catch((err) => {
      if (requireToken) throw err;
      console.warn(`[github] GraphQL skipped: ${err.message}`);
      return null;
    }),
  ]);

  // Process project details from GraphQL if available — only for portfolio projects
  const projectDetails = {};
  if (graph?.repositories?.nodes) {
    for (const repo of graph.repositories.nodes) {
      const key = `${GITHUB_USERNAME}/${repo.name}`.toLowerCase();
      if (!repo.isFork && PROJECT_KEYS.has(key)) {
        // Languages: compute by bytes from GraphQL (edge.node has name and color)
        const totalBytes = repo.languages?.edges?.reduce((sum, e) => sum + e.size, 0) || 0;
        const languages = repo.languages?.edges?.map((e) => ({
          name: e.node?.name,
          color: e.node?.color,
          percent: totalBytes ? Math.round((e.size / totalBytes) * 10000) / 100 : 0,
        })) || [];

        // Last commit
        const lastCommitNode = repo.defaultBranchRef?.target?.history?.nodes?.[0];
        const lastCommit = lastCommitNode ? {
          message: lastCommitNode.message.split('\n')[0],
          date: lastCommitNode.committedDate,
          sha: lastCommitNode.oid.slice(0, 7),
          url: lastCommitNode.url,
        } : null;

        // README: fetch rendered HTML from REST API
        const readmeHtml = await fetchReadmeHtml(GITHUB_USERNAME, repo.name);

        projectDetails[key] = { languages, lastCommit, readmeHtml };
      }
    }
  }

  const data = shapeGithubData({ user, repos, events, graph, projectDetails });

  // Validate before writing
  validateShapedData(data, GITHUB_USERNAME);

  // Write atomically: write to temp file, then rename
  await mkdir(dirname(OUT), { recursive: true });
  const tempFile = OUT + '.tmp';
  await writeFile(tempFile, JSON.stringify(data));
  await rename(tempFile, OUT);

  // Check projectDetails coverage for PROJECTS
  const projectKeys = [...PROJECT_KEYS];
  const projectDetailsKeys = Object.keys(data.projectDetails);
  const missingProjects = projectKeys.filter(k => !projectDetailsKeys.includes(k));

  console.log(
    `[github] Saved ${repos.length} repos, ${data.activity.length} activity items, ` +
      `${data.calendar.total} contributions (${data.calendar.source}${token ? '' : ' — add GITHUB_TOKEN for full year + pinned + project details'})`
  );
  console.log(`[github] calendar.source: ${data.calendar.source}`);
  console.log(`[github] pinned repos: ${data.pinned.length}`);
  console.log(`[github] projectDetails entries: ${projectDetailsKeys.length}`);
  console.log(`[github] projectDetails coverage: ${projectDetailsKeys.length}/${projectKeys.length}`);
  if (missingProjects.length > 0) {
    console.log(`[github] WARNING: Missing projectDetails for: ${missingProjects.join(', ')}`);
  }
  console.log(`[github] File size: ${(JSON.stringify(data).length / 1024).toFixed(1)} KB`);
} catch (err) {
  console.warn(`[github] Could not fetch GitHub data: ${err.message}`);
  if (requireToken) {
    console.error('[github] REQUIRE_GITHUB_TOKEN=1: GitHub snapshot refresh failed. Exiting.');
    process.exit(1);
  }
  console.warn(
    existsSync(OUT)
      ? '[github] Keeping the previous public/github-data.json'
      : '[github] No snapshot — the site will show an error state'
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
