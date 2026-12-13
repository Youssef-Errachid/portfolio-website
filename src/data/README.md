# Manual Data Files

This directory contains **manually maintained JSON files** for data that has no public API or requires curation. Never commit credentials or tokens.

---

## `hackerrank.manual.json`

Primary source of truth for HackerRank data displayed on the portfolio.

### When to Update

Update this file when:
- You earn new badges on HackerRank
- You earn new certificates
- Your stats change (level, country, problems solved)
- You want to override API data

### Fields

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

### Updating Badges

Badges from the API will **override** manual entries with matching `name`. To add a new badge:
1. Add to `badges` array in this file, OR
2. Wait for API fetch (runs at build time)

### Updating Certificates

Certificates **only come from this file** (API doesn't provide them). Add entries like:
```json
{ "title": "Certificate Name", "url": "https://www.hackerrank.com/certificates/..." }
```

### Updating Stats

Stats are merged: API values override manual where present. Manual values act as fallbacks.

### Updating the Snapshot

Run locally:
```bash
npm run hackerrank:fetch
```

On Netlify, the snapshot regenerates on every deploy (chained in `prebuild`).

---

## `courses.manual.json`

**Source of truth** for the "Courses & Training" section. All data is manual — no API, no scraping, no auth.

### Structure

```json
{
  "platform": "ProgrammingAdvices",
  "platformUrl": "https://programmingadvices.com",
  "updatedAt": "2026-12-12",
  "completedGroups": [
    { "topic": "Topic Name", "courses": ["Course 1", "Course 2"] }
  ],
  "learning": ["Current Course 1", "Current Course 2"],
  "certificates": [{ "title": "Cert Name", "url": "https://..." }]
}
```

### How to Update

1. **Move a course from `learning` to `completedGroups`**  
   When you finish a course, remove it from the `learning` array and add it to the appropriate topic group in `completedGroups` (create a new group if needed).

2. **Add new topics/groups**  
   Append a new object to `completedGroups` with `topic` and `courses` array.

3. **Add certificates**  
   When you earn a verifiable certificate, add it to `certificates` array as `{ "title": "...", "url": "..." }`. The URL must be a public verification link.

4. **Update `updatedAt`**  
   Change `updatedAt` to today's date in ISO format (`YYYY-MM-DD`). This displays as "Updated Mon D, YYYY" in the footer.

5. **Rebuild**  
   Run `npm run build` — the JSON is imported at build time, no separate fetch step needed.

### Fields

| Field | Required | Notes |
|-------|----------|-------|
| `platform` | ✅ | Display name of the learning platform |
| `platformUrl` | ✅ | Public homepage (not dashboard/login) |
| `updatedAt` | ✅ | ISO date string, shown in footer |
| `completedGroups[]` | ✅ | Array of `{ topic, courses[] }` |
| `learning[]` | ❌ | Current courses — hidden if empty |
| `certificates[]` | ❌ | Verifiable certs — hidden if empty |

### Design Notes

- **No images/logos** — text-only chips for courses.
- **Responsive** — works 375px–1920px, no horizontal scroll.
- **Accessible** — proper headings, contrast, keyboard navigation.
- **Defensive** — `Array.isArray` guards, keys on all mapped items, empty blocks hidden.