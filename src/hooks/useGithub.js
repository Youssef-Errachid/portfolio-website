import { useEffect, useState } from 'react';

export const GITHUB_USERNAME = 'Youssef-Errachid';

const API = 'https://api.github.com';
const CACHE_KEY = `gh-cache:${GITHUB_USERNAME}`;
const CACHE_TTL = 10 * 60 * 1000; // 10 minutes — keeps you well under the 60 req/hour anonymous limit

function readCache() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const { time, data } = JSON.parse(raw);
    if (Date.now() - time > CACHE_TTL) return null;
    return data;
  } catch {
    return null;
  }
}

function writeCache(data) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ time: Date.now(), data }));
  } catch {
    /* storage full or blocked — ignore */
  }
}

async function getJson(url, signal) {
  const res = await fetch(url, {
    signal,
    headers: { Accept: 'application/vnd.github+json' },
  });
  if (!res.ok) {
    if (res.status === 403 && res.headers.get('x-ratelimit-remaining') === '0') {
      throw new Error('GitHub rate limit reached. Please try again later.');
    }
    throw new Error(`GitHub API error (${res.status})`);
  }
  return res.json();
}

/** Turns the raw API responses into exactly what the UI needs. */
function shape(user, repos) {
  const own = repos.filter((r) => !r.fork);

  const totalStars = own.reduce((sum, r) => sum + r.stargazers_count, 0);

  const langCount = {};
  own.forEach((r) => {
    if (r.language) langCount[r.language] = (langCount[r.language] || 0) + 1;
  });
  const languages = Object.entries(langCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, count]) => ({
      name,
      count,
      percent: Math.round((count / own.length) * 100),
    }));

  // Lookup by lowercase repo name, used to enrich the project cards
  const repoMap = {};
  repos.forEach((r) => {
    repoMap[r.name.toLowerCase()] = {
      stars: r.stargazers_count,
      forks: r.forks_count,
      language: r.language,
      pushedAt: r.pushed_at,
      homepage: r.homepage,
    };
  });

  const latest = [...own]
    .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
    .slice(0, 6)
    .map((r) => ({
      id: r.id,
      name: r.name,
      description: r.description,
      url: r.html_url,
      homepage: r.homepage,
      language: r.language,
      stars: r.stargazers_count,
      forks: r.forks_count,
      pushedAt: r.pushed_at,
    }));

  return {
    profile: {
      login: user.login,
      name: user.name || user.login,
      avatar: user.avatar_url,
      bio: user.bio,
      url: user.html_url,
      publicRepos: user.public_repos,
      followers: user.followers,
      following: user.following,
      totalStars,
    },
    languages,
    latest,
    repoMap,
  };
}

/**
 * Fetches public profile + repositories from the GitHub REST API.
 * Returns { data, loading, error }.
 */
export function useGithub() {
  const [state, setState] = useState(() => {
    const cached = readCache();
    return { data: cached, loading: !cached, error: null };
  });

  useEffect(() => {
    if (readCache()) return;

    const controller = new AbortController();
    const { signal } = controller;

    Promise.all([
      getJson(`${API}/users/${GITHUB_USERNAME}`, signal),
      getJson(`${API}/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`, signal),
    ])
      .then(([user, repos]) => {
        const data = shape(user, repos);
        writeCache(data);
        setState({ data, loading: false, error: null });
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setState({ data: null, loading: false, error: err.message });
      });

    return () => controller.abort();
  }, []);

  return state;
}

/** "owner/repo" from any GitHub URL (handles .git, /tree/master, /blob/... ) */
export function repoNameFromUrl(url) {
  try {
    const name = new URL(url).pathname.split('/')[2] || '';
    return name.replace(/\.git$/, '').toLowerCase();
  } catch {
    return '';
  }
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
};
