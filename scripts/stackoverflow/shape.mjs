/**
 * Pure Stack Overflow data shaping + validation.
 * Runs in Node (build script) ONLY — no browser dependencies.
 * Used by scripts/stackoverflow/fetch.mjs to produce public/stackoverflow-data.json.
 */

export const STACKOVERFLOW_USER_ID = '27313124';
export const STACKOVERFLOW_API_BASE = 'https://api.stackexchange.com/2.3';
export const MIN_REPUTATION_TO_SHOW = 50;

/**
 * Validate the final shaped data before writing to disk.
 * Throws if validation fails.
 */
export function validateShapedData(data) {
  const requiredKeys = [
    'generatedAt',
    'source',
    'profile',
    'reputation',
    'badges',
    'answers',
    'questions',
    'topTags',
    'topPosts',
  ];

  for (const key of requiredKeys) {
    if (!(key in data)) {
      throw new Error(`Missing required key in shaped data: ${key}`);
    }
  }

  if (!data.profile?.id || String(data.profile.id) !== STACKOVERFLOW_USER_ID) {
    throw new Error(`Profile ID mismatch: expected ${STACKOVERFLOW_USER_ID}, got ${data.profile?.id}`);
  }

  if (!Number.isFinite(data.reputation) || data.reputation < 0) {
    throw new Error('reputation must be a non-negative number');
  }

  if (typeof data.badges !== 'object' || data.badges === null) {
    throw new Error('badges object is missing or invalid');
  }
  if (!Number.isFinite(data.badges.gold) || !Number.isFinite(data.badges.silver) || !Number.isFinite(data.badges.bronze)) {
    throw new Error('badges.gold/silver/bronze must be numbers');
  }

  if (!Number.isFinite(data.answers) || data.answers < 0) {
    throw new Error('answers must be a non-negative number');
  }
  if (!Number.isFinite(data.questions) || data.questions < 0) {
    throw new Error('questions must be a non-negative number');
  }

  if (!Array.isArray(data.topTags)) {
    throw new Error('topTags must be an array');
  }
  for (const tag of data.topTags) {
    if (!tag.name || !Number.isFinite(tag.count)) {
      throw new Error('topTags items must have name (string) and count (number)');
    }
  }

  if (!Array.isArray(data.topPosts)) {
    throw new Error('topPosts must be an array');
  }
  for (const post of data.topPosts) {
    if (!post.title || !post.link || !Number.isFinite(post.score) || typeof post.isAnswer !== 'boolean') {
      throw new Error('topPosts items must have title, link, score (number), isAnswer (boolean)');
    }
  }

  if (data.source !== 'api' && data.source !== 'manual') {
    throw new Error('source must be "api" or "manual"');
  }

  return true;
}

/**
 * Decode HTML entities (e.g., &amp; → &, &#39; → ', &lt; → <, &gt; → >)
 */
function decodeHtmlEntities(str) {
  if (typeof str !== 'string') return str;
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&nbsp;/g, ' ')
    .replace(/&copy;/g, '©')
    .replace(/&reg;/g, '®')
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–');
}

/**
 * Main shaping function - pure, no side effects.
 * Merges API data with manual fallback. API wins where present.
 */
export function shapeStackOverflowData({ api = null, manual = null }) {
  // Manual fallback data (from src/data/stackoverflow.manual.json)
  const manualProfile = manual || {
    id: STACKOVERFLOW_USER_ID,
    profileUrl: `https://stackoverflow.com/users/${STACKOVERFLOW_USER_ID}`,
    name: 'Youssef Errachid',
  };

  // Default shaped structure (manual fallback)
  const defaultData = {
    generatedAt: new Date().toISOString(),
    source: 'manual',
    profile: {
      id: manualProfile.id,
      name: manualProfile.name,
      link: manualProfile.profileUrl,
      avatar: '',
      memberSince: '',
    },
    reputation: 0,
    badges: { gold: 0, silver: 0, bronze: 0 },
    answers: 0,
    questions: 0,
    topTags: [],
    topPosts: [],
  };

  // If no API data, return manual fallback
  if (!api || !api.profile?.items?.length) {
    return defaultData;
  }

  const profile = api.profile.items[0];
  const reputation = Number(profile.reputation) || 0;
  const badgeCounts = profile.badge_counts || { gold: 0, silver: 0, bronze: 0 };
  // Use profile counts, but fall back to actual fetched items if profile shows 0
  const answersCount = Number(profile.answer_count) || (Array.isArray(api.topAnswers?.items) ? api.topAnswers.items.length : 0);
  const questionsCount = Number(profile.question_count) || 0; // We don't fetch questions
  const creationDate = profile.creation_date ? new Date(profile.creation_date * 1000).toISOString() : '';

  // Top tags
  const topTags = Array.isArray(api.topTags?.items)
    ? api.topTags.items
        .map(t => ({
          name: decodeHtmlEntities(t.tag_name || ''),
          count: Number(t.answer_score || t.question_score || 0),
        }))
        .filter(t => t.name && t.count > 0)
        .slice(0, 10)
    : [];

  // Top posts (answers + questions)
  const topPosts = [];

  // Process top answers
  if (Array.isArray(api.topAnswers?.items)) {
    for (const ans of api.topAnswers.items.slice(0, 5)) {
      const qid = ans.question_id;
      const title = api.questionTitles?.[qid] || `Answer on Stack Overflow`;
      topPosts.push({
        title: decodeHtmlEntities(title),
        score: Number(ans.score) || 0,
        link: `https://stackoverflow.com/a/${ans.answer_id}`,
        isAnswer: true,
      });
    }
  }

  // Process top questions (if we had that endpoint - we don't, but keep structure)
  if (Array.isArray(api.topQuestions?.items)) {
    for (const q of api.topQuestions.items.slice(0, 5)) {
      topPosts.push({
        title: decodeHtmlEntities(q.title || ''),
        score: Number(q.score) || 0,
        link: q.link || `https://stackoverflow.com/q/${q.question_id}`,
        isAnswer: false,
      });
    }
  }

  // Sort by score descending
  topPosts.sort((a, b) => b.score - a.score);

  return {
    generatedAt: new Date().toISOString(),
    source: 'api',
    profile: {
      id: String(profile.user_id),
      name: decodeHtmlEntities(profile.display_name || manualProfile.name),
      link: profile.link || manualProfile.profileUrl,
      avatar: profile.profile_image || '',
      memberSince: creationDate,
    },
    reputation,
    badges: {
      gold: Number(badgeCounts.gold) || 0,
      silver: Number(badgeCounts.silver) || 0,
      bronze: Number(badgeCounts.bronze) || 0,
    },
    answers: answersCount,
    questions: questionsCount,
    topTags,
    topPosts: topPosts.slice(0, 5),
  };
}

/* ── Helpers ───────────────────────────────────────────────── */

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