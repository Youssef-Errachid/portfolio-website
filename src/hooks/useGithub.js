import { useEffect, useState, useCallback } from 'react';
import { GITHUB_USERNAME, shapeGithubData } from '../lib/github-shape';

export { GITHUB_USERNAME };

const API = 'https://api.github.com';

async function getJson(url, accept = 'application/vnd.github+json') {
  const res = await fetch(url, { headers: { Accept: accept } });
  if (!res.ok) {
    if (res.status === 403 && res.headers.get('x-ratelimit-remaining') === '0') {
      throw new Error('GitHub rate limit reached. Please try again later.');
    }
    throw new Error(`GitHub API error (${res.status})`);
  }
  return res.json();
}

/** Fallback when the build-time snapshot is missing: call the API from the browser. */
async function loadLive() {
  const cacheBust = `?_=${Date.now()}`;
  const [user, repos, events] = await Promise.all([
    getJson(`${API}/users/${GITHUB_USERNAME}${cacheBust}`),
    getJson(`${API}/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated${cacheBust}`),
    getJson(`${API}/users/${GITHUB_USERNAME}/events/public?per_page=100${cacheBust}`).catch(() => []),
  ]);
  const data = shapeGithubData({ user, repos, events });
  // Add fetch timestamp to verify refresh works
  return { ...data, fetchedAt: new Date().toISOString() };
}

// One request shared by every component that uses the hook (Hero + Projects)
let dataPromise = null;

function loadGithubData() {
  if (!dataPromise) {
    dataPromise = fetch('/github-data.json', { headers: { Accept: 'application/json' } })
      .then((res) => {
        if (!res.ok) throw new Error('No snapshot');
        return res.json(); // throws if the server answered with index.html
      })
      .catch(() => loadLive())
      .catch((err) => {
        dataPromise = null; // allow a retry on next mount
        throw err;
      });
  }
  return dataPromise;
}

/**
 * GitHub data for the portfolio. Returns { data, loading, error, refresh }.
 * Reads /github-data.json (generated at build time), falls back to the live API.
 * Call refresh() to force a fresh fetch from the live GitHub API.
 */
export function useGithub() {
  const [state, setState] = useState({ data: null, loading: true, error: null });

  const loadData = useCallback(async () => {
    dataPromise = null; // force fresh fetch
    try {
      // For refresh, always use live API to get fresh data
      const data = await loadLive();
      setState(prev => ({ ...prev, data, loading: false, error: null }));
    } catch (err) {
      // On error, keep existing data, just update error state
      setState(prev => ({ ...prev, loading: false, error: err.message }));
    }
  }, []);

  useEffect(() => {
    let alive = true;
    loadGithubData()
      .then((data) => alive && setState({ data: { ...data, fetchedAt: data.fetchedAt || new Date().toISOString() }, loading: false, error: null }))
      .catch((err) => alive && setState(prev => ({ ...prev, loading: false, error: err.message })));
    return () => {
      alive = false;
    };
  }, []);

  // Optional: auto-refresh every 10 minutes
  useEffect(() => {
    const interval = setInterval(() => {
      loadData();
    }, 10 * 60 * 1000);
    return () => clearInterval(interval);
  }, [loadData]);

  return { ...state, refresh: loadData };
}

/* ── Per-project details (loaded on click, cached in memory) ── */

const detailsCache = new Map();

export function fetchRepoDetails(owner, repo) {
  const key = `${owner}/${repo}`.toLowerCase();
  if (!detailsCache.has(key)) {
    const base = `${API}/repos/${owner}/${repo}`;
    const promise = Promise.all([
      getJson(`${base}/languages`).catch(() => ({})), // missing/renamed repo → just skip
      getJson(`${base}/commits?per_page=1`).catch(() => []), // empty repos answer 409
      fetch(`${base}/readme`, { headers: { Accept: 'application/vnd.github.html+json' } })
        .then((res) => (res.ok ? res.text() : null))
        .catch(() => null),
    ])
      .then(([langs, commits, readmeHtml]) => {
        const totalBytes = Object.values(langs).reduce((a, b) => a + b, 0);
        const languages = Object.entries(langs)
          .map(([name, bytes]) => ({ name, percent: totalBytes ? (bytes / totalBytes) * 100 : 0 }))
          .sort((a, b) => b.percent - a.percent);

        const c = commits[0];
        const lastCommit = c
          ? {
              message: c.commit.message.split('\n')[0],
              date: c.commit.author?.date || c.commit.committer?.date,
              sha: c.sha.slice(0, 7),
              url: c.html_url,
            }
          : null;

        return {
          languages,
          lastCommit,
          readme: readmeHtml ? cleanReadme(readmeHtml, owner, repo) : null,
        };
      })
      .catch((err) => {
        detailsCache.delete(key);
        throw err;
      });
    detailsCache.set(key, promise);
  }
  return detailsCache.get(key);
}

/** Fix relative image/link paths in the README and strip anything executable. */
function cleanReadme(html, owner, repo) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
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
      img.setAttribute('src', `https://raw.githubusercontent.com/${owner}/${repo}/HEAD/${clean(src)}`);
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
  return doc.body.innerHTML;
}

/* ── Helpers ───────────────────────────────────────────────── */

/** { owner, repo } from any GitHub URL (handles .git, /tree/master, /blob/...) */
export function repoFromUrl(url) {
  try {
    const [, owner = '', repo = ''] = new URL(url).pathname.split('/');
    return { owner, repo: repo.replace(/\.git$/, '') };
  } catch {
    return { owner: '', repo: '' };
  }
}

export function repoNameFromUrl(url) {
  return repoFromUrl(url).repo.toLowerCase();
}

export function timeAgo(dateString) {
  const diff = (new Date(dateString) - Date.now()) / 1000;
  const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
  const units = [
    ['year', 31536000],
    ['month', 2592000],
    ['week', 604800],
    ['day', 86400],
    ['hour', 3600],
    ['minute', 60],
  ];
  for (const [unit, secs] of units) {
    if (Math.abs(diff) >= secs) return rtf.format(Math.round(diff / secs), unit);
  }
  return 'just now';
}

export const LANG_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Java: '#b07219',
  'C++': '#f34b7d',
  C: '#555555',
  'C#': '#178600',
  Python: '#3572A5',
  HTML: '#e34c26',
  CSS: '#563d7c',
  PHP: '#4F5D95',
  Dockerfile: '#384d54',
  Shell: '#89e051',
};

