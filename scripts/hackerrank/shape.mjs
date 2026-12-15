/**
 * Pure HackerRank data shaping + validation.
 * Runs in Node (build script) ONLY — no browser dependencies.
 * Used by scripts/hackerrank/fetch.mjs to produce public/hackerrank-data.json.
 */

export const HACKERRANK_USERNAME = 'yousseferrachid1';

const DAY = 24 * 60 * 60 * 1000;

/**
 * Validate the final shaped data before writing to disk.
 * Throws if validation fails.
 */
export function validateShapedData(data, username) {
  const requiredKeys = [
    'generatedAt',
    'source',
    'profile',
    'badges',
    'certificates',
    'stats',
  ];

  for (const key of requiredKeys) {
    if (!(key in data)) {
      throw new Error(`Missing required key in shaped data: ${key}`);
    }
  }

  if (!data.profile?.username || data.profile.username !== username) {
    throw new Error(`Profile username mismatch: expected ${username}, got ${data.profile?.username}`);
  }

  if (!Array.isArray(data.badges)) {
    throw new Error('badges array is missing or invalid');
  }

  if (!Array.isArray(data.certificates)) {
    throw new Error('certificates array is missing or invalid');
  }

  if (typeof data.stats !== 'object' || data.stats === null) {
    throw new Error('stats object is missing or invalid');
  }

  if (data.source !== 'api' && data.source !== 'manual') {
    throw new Error('source must be "api" or "manual"');
  }

  return true;
}

/**
 * Main shaping function - pure, no side effects.
 * Merges API data with manual file. API wins for badges and stats.
 * Certificates ALWAYS come from manual file.
 */
export function shapeHackerRankData({ manual, api = null }) {
  const profile = {
    username: manual.username,
    name: manual.profile?.name || '',
    country: manual.profile?.country || '',
    level: manual.profile?.level || 1,
    avatar: manual.profile?.avatar || '',
    url: manual.profileUrl || `https://www.hackerrank.com/profile/${manual.username}`,
  };

  // Badges: merge manual + API (API wins by name)
  const manualBadges = manual.badges || [];
  const apiBadges = api?.badges?.models || [];
  const badgeMap = new Map();

  for (const badge of manualBadges) {
    badgeMap.set(badge.name.toLowerCase(), { ...badge, source: 'manual' });
  }
  for (const badge of apiBadges) {
    const name = badge.badge_name || badge.category_name;
    if (name) {
      badgeMap.set(name.toLowerCase(), {
        name,
        stars: badge.stars || badge.total_stars || 0,
        category: badge.category_name || 'General',
        source: 'api',
      });
    }
  }

  // Badges for UI: flatten for display
  const badges = Array.from(badgeMap.values()).map(b => ({
    name: b.name,
    stars: b.stars || 0,
    category: b.category || 'General',
  }));

  // Certificates: ONLY from manual file (API doesn't provide this)
  const certificates = manual.certificates || [];

  // Stats: merge manual + API (API wins where present)
  const manualStats = manual.stats || {};
  const apiScores = api?.scores_elo || [];

  const formatTrackName = (slug) =>
    slug
      .split('-')
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ');

  const trackStats = {};
  const mergeTrack = (rawSlug, incoming = {}) => {
    if (!rawSlug) return;
    const slug = String(rawSlug).replace(/_/g, '-');
    const merged = { ...trackStats[slug] };
    for (const [key, value] of Object.entries(incoming)) {
      if (value !== undefined && value !== null) merged[key] = value;
    }
    trackStats[slug] = { ...merged, name: formatTrackName(slug) };
  };

  for (const [slug, track] of Object.entries(manualStats.tracks || {})) {
    mergeTrack(slug, track);
  }
  for (const track of apiScores) {
    mergeTrack(track.slug, {
      score: track.practice?.score,
      rank: track.practice?.rank,
      level: track.contest?.level,
    });
  }

  // Keep only meaningful tracks: positive score or solved problems
  const filteredTrackStats = Object.fromEntries(
    Object.entries(trackStats).filter(
      ([, track]) => track.score > 0 || track.solved > 0
    )
  );

  // Total submissions from submission_histories
  let totalSubmissions = manualStats.totalSubmissions || 0;
  if (api?.submission_histories) {
    const sum = Object.values(api.submission_histories).reduce((sum, count) => sum + (count || 0), 0);
    if (sum > 0) totalSubmissions = sum;
  }

  const stats = {
    level: manualStats.level || 1,
    country: manualStats.country || '',
    totalProblemsSolved: manualStats.totalProblemsSolved || 0,
    totalSubmissions,
    tracks: filteredTrackStats,
  };

  return {
    generatedAt: new Date().toISOString(),
    source: api ? 'api' : 'manual',
    profile,
    badges,
    certificates,
    stats,
  };
}