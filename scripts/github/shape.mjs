/**
 * Pure GitHub data shaping + validation.
 * Runs in Node (build script) ONLY — no browser dependencies.
 * Used by scripts/github/fetch.mjs to produce public/github-data.json.
 */

import { REPO_KEYS } from '../lib/projects.js';

export const GITHUB_USERNAME = 'Youssef-Errachid';

const DAY = 24 * 60 * 60 * 1000;

/**
 * Validate the final shaped data before writing to disk.
 * Throws if validation fails.
 */
export function validateShapedData(data, username) {
  const requiredKeys = [
    'generatedAt',
    'profile',
    'languages',
    'latest',
    'pinned',
    'repoMap',
    'calendar',
    'activity',
    'lastPush',
    'projectDetails',
  ];

  for (const key of requiredKeys) {
    if (!(key in data)) {
      throw new Error(`Missing required key in shaped data: ${key}`);
    }
  }

  if (!data.profile?.login || data.profile.login !== username) {
    throw new Error(`Profile login mismatch: expected ${username}, got ${data.profile?.login}`);
  }

  // Validate calendar structure
  if (!data.calendar?.weeks || !Array.isArray(data.calendar.weeks)) {
    throw new Error('Invalid calendar structure');
  }

  // Validate projectDetails structure
  if (!data.projectDetails || typeof data.projectDetails !== 'object') {
    throw new Error('projectDetails is missing or invalid');
  }

  return true;
}

/**
 * Main shaping function - pure, no side effects.
 */
export function shapeGithubData({ user, repos, events = [], graph = null, projectDetails = {} }) {
  if (!Array.isArray(repos) || repos.length === 0) {
    throw new Error('GitHub repository response is empty or invalid');
  }
  const own = repos.filter((r) => !r.fork);

  const totalStars = own.reduce((sum, r) => sum + r.stargazers_count, 0);

  // Languages: compute by bytes when GraphQL language data is available
  // Fall back to repo count method when only REST is available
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

  // repoMap: only include repos that appear in PROJECTS, keyed by lowercase "owner/repo"
  // This avoids collisions and shrinks the file
  const projectRepoKeys = new Set(REPO_KEYS);

  const repoMap = {};
  repos.forEach((r) => {
    const key = `${r.owner?.login || GITHUB_USERNAME}/${r.name}`.toLowerCase();
    if (projectRepoKeys.has(key)) {
      repoMap[key] = {
        stars: r.stargazers_count,
        forks: r.forks_count,
        language: r.language,
        pushedAt: r.pushed_at,
        homepage: r.homepage,
      };
    }
  });

  const latest = [...own]
    .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
    .slice(0, 6)
    .map((r) => ({
      id: String(r.id),
      name: r.name,
      description: r.description,
      url: r.html_url,
      homepage: r.homepage,
      language: r.language,
      stars: r.stargazers_count,
      forks: r.forks_count,
      pushedAt: r.pushed_at,
    }));

  const pinned = (graph?.pinnedItems?.nodes || []).filter(Boolean).map((n) => ({
    id: n.url,
    name: n.name,
    description: n.description,
    url: n.url,
    homepage: n.homepageUrl,
    language: n.primaryLanguage?.name ?? null,
    stars: n.stargazerCount,
    forks: n.forkCount,
    pushedAt: n.pushedAt,
  }));

  const calendar = graph?.contributionsCollection
    ? calendarFromGraph(graph.contributionsCollection.contributionCalendar)
    : calendarFromEvents(events);

  // Compute lastPush from repos list (non-fork with latest pushed_at)
  const lastPush = findLastPushFromRepos(own);

  return {
    generatedAt: new Date().toISOString(),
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
    pinned,
    repoMap,
    calendar,
    activity: events.map(describeEvent).filter(Boolean).slice(0, 8),
    lastPush,
    projectDetails,
  };
}

/* ── Contribution calendar ─────────────────────────────────── */

function calendarFromGraph(cal) {
  return {
    source: 'graphql',
    total: cal.totalContributions,
    label: 'in the last year',
    weeks: cal.weeks.map((w) =>
      w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount }))
    ),
  };
}

/** Without a token we can only see ~30 days of public events — build a 5-week grid from them. */
function calendarFromEvents(events) {
  const counts = {};
  events.forEach((e) => {
    const day = e.created_at.slice(0, 10);
    // Don't rely on payload.size (GitHub no longer sends it). Count each push as 1.
    const weight = e.type === 'PushEvent' ? 1 : 1;
    counts[day] = (counts[day] || 0) + weight;
  });

  const now = new Date();
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const start = today - (now.getUTCDay() + 28) * DAY; // Sunday, 4 weeks before this week

  const weeks = [];
  let total = 0;
  for (let w = 0; w < 5; w++) {
    const week = [];
    for (let d = 0; d < 7; d++) {
      const time = start + (w * 7 + d) * DAY;
      if (time > today) break;
      const date = new Date(time).toISOString().slice(0, 10);
      const count = counts[date] || 0;
      total += count;
      week.push({ date, count });
    }
    if (week.length) weeks.push(week);
  }
  return { source: 'events', total, label: 'in the last 30 days', weeks };
}

/* ── Activity feed ─────────────────────────────────────────── */

const cap = (s = '') => s.charAt(0).toUpperCase() + s.slice(1);

export function describeEvent(e) {
  const p = e.payload || {};
  let icon;
  let text;

  switch (e.type) {
    case 'PushEvent': {
      // GitHub no longer sends payload.size — don't show a count
      icon = 'fas fa-code-commit';
      text = 'Pushed to';
      break;
    }
    case 'CreateEvent':
      icon = 'fas fa-plus';
      text = p.ref_type === 'repository' ? 'Created repository' : `Created ${p.ref_type} ${p.ref || ''} in`;
      break;
    case 'PullRequestEvent':
      icon = 'fas fa-code-pull-request';
      text = `${cap(p.action)} a pull request in`;
      break;
    case 'IssuesEvent':
      icon = 'fas fa-circle-dot';
      text = `${cap(p.action)} an issue in`;
      break;
    case 'WatchEvent':
      icon = 'fas fa-star';
      text = 'Starred';
      break;
    case 'ForkEvent':
      icon = 'fas fa-code-branch';
      text = 'Forked';
      break;
    case 'ReleaseEvent':
      icon = 'fas fa-tag';
      text = 'Published a release in';
      break;
    case 'PublicEvent':
      icon = 'fas fa-lock-open';
      text = 'Made public';
      break;
    default:
      return null;
  }

  return {
    id: e.id,
    icon,
    text,
    repo: e.repo.name,
    url: `https://github.com/${e.repo.name}`,
    at: e.created_at,
  };
}

/* ── "Currently working on" ────────────────────────────────── */
/** Compute lastPush from repos list: non-fork repo with latest pushed_at */
function findLastPushFromRepos(ownRepos) {
  const recent = [...ownRepos].sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))[0];
  return recent ? { repo: recent.name, url: recent.html_url, at: recent.pushed_at } : null;
}

