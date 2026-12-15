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

> TODO(verify): add real certificate URLs. Placeholder URLs containing `...` are treated as invalid and render as plain text instead of links.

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

---

## `stackoverflow.manual.json`

Manual fallback for Stack Overflow profile data. Used when the build-time snapshot (`public/stackoverflow-data.json`) fails to load.

### Structure

```json
{
  "id": "27313124",
  "profileUrl": "https://stackoverflow.com/users/27313124",
  "name": "Youssef Errachid"
}
```

### Fields

| Field | Required | Notes |
|-------|----------|-------|
| `id` | ✅ | Stack Overflow user ID as **string** (must match `STACKOVERFLOW_USER_ID` in `src/features/stackoverflow/utils.js`) |
| `profileUrl` | ✅ | Full profile URL |
| `name` | ✅ | Display name |

### Notes

- The `id` **must be a string** (not a number) to match the validation in `scripts/stackoverflow/shape.mjs` (`String(data.profile.id) !== STACKOVERFLOW_USER_ID`).
- This file is only used as a browser fallback when the build-time API fetch fails. The primary data source is `public/stackoverflow-data.json` generated by `scripts/stackoverflow/fetch.mjs`.
- If the API fetch succeeds, this manual file is not used at all.

---

## `network.manual.json`

**Source of truth** for the "Developer Network" section. All data is manual — no API, no scraping, no auth.

### Structure

```json
{
  "intro": "Developers from my circle, with links to their work.",
  "developers": [
    {
      "id": "unique-slug",
      "name": "Full Name",
      "role": "Full-Stack Web Developer",
      "bio": "Short bio describing their focus and expertise.",
      "currentlyBuilding": ["Project 1", "Project 2"],
      "skills": ["JavaScript", "React", "Node.js", "..."],
      "school": "École Numérique Ahmed Al Hansali",
      "sharedSchool": true,
      "portfolioUrl": "https://their-portfolio.example.com",
      "github": "https://github.com/theirusername",
      "linkedin": "https://linkedin.com/in/theirusername"
    }
  ]
}
```

### How to Add Another Developer

1. **Ask the person first** — confirm they are comfortable being featured with a link to their public portfolio/GitHub/LinkedIn.

2. **Copy an existing object** in the `developers` array and paste it as a new entry.

3. **Fill in the fields:**
   - `id`: Unique lowercase slug (e.g., `firstname-lastname`)
   - `name`: Their full name
   - `role`: Current title/role
   - `bio`: 1–2 sentence description
   - `currentlyBuilding`: Array of project names (shown as a bullet list)
   - `skills`: Array of technology names (rendered as chips, same style as Technical Arsenal)
   - `school`: Shared school name (only if `sharedSchool: true`)
   - `sharedSchool`: `true` to show the "Same school" badge, `false` to hide it
   - `portfolioUrl`: **Required for the main button** — if empty or missing, the "Visit portfolio" button is hidden entirely (no dead links)
   - `github`: Optional — if provided, shows a GitHub icon button
   - `linkedin`: Optional — if provided, shows a LinkedIn icon button

4. **Rebuild**
   Run `npm run build` — the JSON is imported at build time, no separate fetch step needed.

### Fields

| Field | Required | Notes |
|-------|----------|-------|
| `intro` | ✅ | Section intro text |
| `developers[].id` | ✅ | Unique slug for React key |
| `developers[].name` | ✅ | Display name |
| `developers[].role` | ✅ | Role/title |
| `developers[].bio` | ✅ | Short bio |
| `developers[].currentlyBuilding` | ❌ | Array of project names — hidden if empty |
| `developers[].skills` | ✅ | Array of tech names — rendered as chips |
| `developers[].school` | ❌ | Only used when `sharedSchool: true` |
| `developers[].sharedSchool` | ✅ | `true` shows "Same school" badge |
| `developers[].portfolioUrl` | ❌ | **If empty, main button is hidden** |
| `developers[].github` | ❌ | Shows GitHub icon button when present |
| `developers[].linkedin` | ❌ | Shows LinkedIn icon button when present |

### Design Notes

- **No photos** — avatar shows initials only (auto-generated from name).
- **No external images** — keeps the section fast and privacy-friendly.
- **Responsive** — works 375px–1920px, no horizontal scroll.
- **Accessible** — proper headings, contrast, keyboard navigation, `aria-label`s on icon buttons.
- **Defensive** — `Array.isArray` guards, keys on all mapped items, empty blocks/buttons hidden.
- **Empty URLs are never rendered** — no dead `#` links or placeholder buttons.

---

### `details` object (optional, per developer)

When present, a **"View details"** button appears on the card, opening a modal with rich profile information. Every field inside `details` is **optional** — sections with no data are simply hidden.

#### Structure

```json
"details": {
  "about": "string — 1–3 sentences, shown at the top of the modal",
  "availability": "string — shown with a green dot in the header (e.g., \"Available for freelance work.\")",
  "focusAreas": [
    { "title": "Area name", "text": "Description shown in a 2-column grid card" }
  ],
  "skillGroups": [
    { "group": "Group name", "items": ["Skill 1", "Skill 2"] }
  ],
  "projects": [
    { "name": "Project name", "status": "Completed | In development", "description": "Short description", "stack": ["Tech 1", "Tech 2"] }
  ],
  "journey": [
    { "period": "2023 to 2025", "title": "Role", "place": "Institution", "note": "Details" }
  ]
}
```

#### Field Details

| Field | Required | Notes |
|-------|----------|-------|
| `about` | ❌ | Paragraph text, shown in modal header area |
| `availability` | ❌ | Rendered with a pulsing dot icon in modal header |
| `focusAreas[]` | ❌ | Array of `{title, text}` — shown as a responsive 2-col grid of cards |
| `skillGroups[]` | ❌ | Array of `{group, items[]}` — each group heading + chips (reuses `.skill-tag` style) |
| `projects[]` | ❌ | Array of `{name, status?, description, stack?}` — status badge: Completed (teal), In development (amber) |
| `journey[]` | ❌ | Array of `{period?, title, place?, note?}` — vertical timeline, empty fields hidden |

#### URL Validation (important!)

- `portfolioUrl`, `github`, `linkedin` **must be full `https://` (or `http://`) URLs** when provided.
- The helper `isValidUrl()` in `src/utils/url.js` validates them (re-exported from `src/features/network/utils.js`).
- **Invalid or empty URLs are never rendered** — buttons/links are hidden entirely.
- In the modal footer:
  - If `portfolioUrl` is valid → teal "Visit {firstName}'s portfolio" button (opens new tab)
  - If `portfolioUrl` is empty/invalid → muted text "Portfolio link coming soon" (no dead button)
  - GitHub/LinkedIn icon buttons only appear when their URLs are valid

#### How to Add a Developer (updated)

1. **Ask the person first** — confirm they are comfortable being featured. **Send them the full `details` text for review before publishing.**
2. Copy an existing object in the `developers` array and paste as a new entry.
3. Fill base fields (see table above).
4. **Optionally add a `details` object** with any subset of the fields above. All are optional.
5. Ensure all URLs are valid `https://` links.
6. Run `npm run build` — JSON is imported at build time.

#### Dev Warning

In development mode, if a developer has no valid `portfolioUrl`, a one-time console warning is logged:  
`[Developer Network] "Name" (id) has no valid portfolioUrl. The modal will show "Portfolio link coming soon" instead of a button.`

#### Design Notes

- **No photos** — avatar shows initials only (auto-generated from name).
- **No external images** — keeps the section fast and privacy-friendly.
- **Responsive** — works 375px–1920px, no horizontal scroll.
- **Accessible** — proper headings, contrast, keyboard navigation, `aria-label`s on icon buttons, focus trap in modal, focus returns to trigger on close.
- **Defensive** — `Array.isArray` guards, keys on all mapped items, empty blocks/buttons hidden.
- **Empty URLs are never rendered** — no dead `#` links or placeholder buttons.
- **Animations** — GSAP fade+scale (0.25s) for modal, respects `prefers-reduced-motion`.