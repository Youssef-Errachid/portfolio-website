/**
 * Shared GitHub data shaping.
 * Used by BOTH the build script (scripts/fetch-github.mjs, runs in Node)
 * and the browser fallback (src/hooks/useGithub.js), so keep it dependency-free.
 */

export const GITHUB_USERNAME = 'Youssef-Errachid';

const DAY = 24 * 60 * 60 * 1000;

export function shapeGithubData({ user, repos, events = [], graph = null }) {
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
    lastPush: findLastPush(events, own),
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
    const weight = e.type === 'PushEvent' ? e.payload?.size || e.payload?.distinct_size || 1 : 1;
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
      const n = p.size || p.distinct_size;
      icon = 'fas fa-code-commit';
      text = n ? `Pushed ${n} commit${n > 1 ? 's' : ''} to` : 'Pushed to';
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

function findLastPush(events, ownRepos) {
  const push = events.find((e) => e.type === 'PushEvent');
  if (push) {
    return {
      repo: push.repo.name.split('/')[1],
      url: `https://github.com/${push.repo.name}`,
      at: push.created_at,
    };
  }
  const recent = [...ownRepos].sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))[0];
  return recent ? { repo: recent.name, url: recent.html_url, at: recent.pushed_at } : null;
}
