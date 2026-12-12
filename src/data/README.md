# HackerRank Manual Data

This file (`hackerrank.manual.json`) is the **primary source of truth** for HackerRank data displayed on the portfolio.

## When to Update

Update this file when:
- You earn new badges on HackerRank
- You earn new certificates
- Your stats change (level, country, problems solved)
- You want to override API data

## Fields

| Field | Required | Source | Notes |
|-------|----------|--------|-------|
| `username` | ✅ | Manual | Your HackerRank username |
| `profileUrl` | ✅ | Manual | Full profile URL |
| `profile.name` | ✅ | Manual | Display name |
| `profile.country` | ✅ | Manual | Country shown on profile |
| `profile.level` | ✅ | Manual | Current HackerRank level |
| `profile.avatar` | ❌ | Manual | Optional avatar URL |
| `badges[]` | ✅ | Manual + API | Array of `{name, stars, category}`. API values override for matching badge names. |
| `certificates[]` | ❌ | Manual only | Array of `{title, url}`. **Only manual** - API doesn't provide this. |
| `stats.level` | ✅ | Manual + API | Current level |
| `stats.country` | ✅ | Manual + API | Country |
| `stats.totalProblemsSolved` | ❌ | Manual + API | Total problems solved |
| `stats.totalSubmissions` | ❌ | Manual + API | From submission_histories |
| `stats.tracks.*` | ❌ | Manual + API | Track-specific scores/ranks from scores_elo |

## Updating Badges

Badges from the API will **override** manual entries with matching `name`. To add a new badge:
1. Add to `badges` array in this file, OR
2. Wait for API fetch (runs at build time)

## Updating Certificates

Certificates **only come from this file** (API doesn't provide them). Add entries like:
```json
{ "title": "Certificate Name", "url": "https://www.hackerrank.com/certificates/..." }
```

## Updating Stats

Stats are merged: API values override manual where present. Manual values act as fallbacks.

## Updating the Snapshot

Run locally:
```bash
npm run hackerrank:fetch
```

On Netlify, the snapshot regenerates on every deploy (chained in `prebuild`).