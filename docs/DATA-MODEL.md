# Data Model — Phase 2 content architecture

Single source of truth for where every fact lives. UI components consume
these structures; they never re-state content. Nothing here is invented —
every value was already present in the portfolio before this phase
(see `docs/MAINTENANCE.md` for the origin of each fact).

## Principles

1. **One fact, one source.** If a value appears on screen twice, both
   renderings read the same field. Account names/URLs never live in
   components or i18n copies.
2. **Data files hold structure + metadata; i18n holds translated copy.**
   A data file selects *which* item renders (`id`) and its non-translatable
   metadata (category, status, tech, links). The dictionaries hold the
   human-readable text per language.
3. **Handles are the root facts; URLs derive.** Rename an account once in
   `profile.js` and every URL/handle on the site follows.
4. **Absence is honest.** Missing links stay missing (`links` key absent or
   undefined); confidential work renders the confidentiality note — never a
   fabricated URL. No invented metrics, ever.
5. **Internal enums never render raw.** Category/status values map to
   localized labels through i18n (`projects.filters.<k>`,
   `projects.status.<s>`).

## `src/data/profile.js` — identity & contact (root facts)

| Field | Value | Derived from / used by |
|-------|-------|------------------------|
| `name` | "Mohanad Tawfik Sultan Abdulaziz" | footer, About signature, copyright |
| `brand` | "Mohanad Abdulaziz" | navbar display name |
| `initials` | "MA" | monograms (navbar, footer, hero fallback) |
| `location` | "Yemen · Remote Worldwide" | About location card |
| `email` | mohanad.t.abdulaziz@gmail.com | Contact card, mailto links, footer |
| `whatsapp` | "967775132702" (digits only) | `wa.me/<number>` links |
| `whatsappPrefill` / `whatsappPrefillAr` | professional openers | WhatsApp CTA per language |
| `githubUser` | "MohanadTawfik" | **root**: profile URL, API calls, ghchart, `@handle` display |
| `github` | `https://github.com/MohanadTawfik` | derived from `githubUser` |
| `linkedinHandle` | "mohanadtawfik" | **root**: URL + handle display |
| `linkedin` | `https://www.linkedin.com/in/mohanadtawfik` | derived from `linkedinHandle` |
| `siteUrl` | https://mohanadtawfik.vercel.app | sync reference for index.html + sitemap |
| `cvFile` | `./cv.pdf` | hero CV button (file still to be dropped in `public/`) |
| `photo` | `src/assets/profile.webp` import | hero portrait |
| `timezone` | "Asia/Aden" | Contact live local time |

Helper: `githubRepoUrl(slug)` → `https://github.com/<githubUser>/<slug>` —
the only place the account name is joined into repo URLs.

## `src/data/projects.js` — ProjectItem[]

```js
{
  id: "mohaseb",          // stable key → i18n projects.items.<id>
  featured: true,         // exactly ONE large case-study card
  visual: "dashboard",    // CSS artwork: "dashboard" | "mobile" | "terminal"
  category: "erp",        // ProjectCategory — must exist in projectCategories
  status: "open_source",  // ProjectStatus enum (see below)
  badge: "30% Faster",    // owner-published metric chip (optional)
  confidential: true,     // renders "Confidential source" note (optional)
  tech: ["C#", "..."],    // proper nouns, untranslated
  links: { demo?, repo? } // real URLs only; key absent → button hidden
}
```

- `projectCategories = ["ai", "erp", "fullstack", "mobile"]` — the canonical
  category registry. Filter pills and counts derive from it; the UI only
  prepends "all". One internal value per category (no "AI" vs "AI / NLP"
  drift); display labels come from `projects.filters.<category>` in i18n.
- `ProjectStatus`: `open_source` | `private_client` | `private_academic` →
  localized via `projects.status.<status>`. Raw values never render.
- Open-source `links.repo` values are **derived** via `githubRepoUrl()`.
- Confidential projects (`expenses`, `oas`, `albaha`) have **no** `links`
  key at all — absence, not empty strings.

## `src/data/experience.js` — ExperienceItem[]

```js
{ id, current?, badgeKey?, tech? }
```
Translated copy (`role`, `company`, `period`, `bullets[]`) lives in i18n
`experience.items.<id>`. Order: newest first. Dates are the owner's
published facts — never edited here.

## `src/data/skills.js` — SkillCategory[]

```js
{ id, icon, span, items: ["React.js", ...] }
```
Exactly the live site's stacks; no proficiency percentages exist or will be
added. `icon` is a Lucide name resolved in `Expertise.jsx`; `span` is the
grid span class. Copy: `expertise.cats.<id>` in i18n.

## `src/data/certifications.js` — CredentialItem[]

```js
{ id, kind, verify }
```
- `kind`: `"degree" | "award" | "certification"` — conservative
  classification from what the live site itself claims; nothing was
  upgraded. It is metadata for future grouping; nothing renders it today.
- `verify`: public credential URL; `""` → verification button hidden.
- Translated copy in i18n `credentials.items.<id>` (`name`, `org`, `date`,
  optional `detail`).
- **Shared consumer:** the About section renders its Education and National
  Recognition cards from this same data (`education[0]`, the `kind:"award"`
  entry) — the facts no longer exist twice.

## `src/data/repos.js` — RepoItem[] (GitHub section)

```js
{ id, name, language, href, live }
```
`href` derived via `githubRepoUrl(name)`. Copy (`desc`, localized `updated`)
in i18n `github.items.<id>`. Live stats (repos/followers) come from the
public GitHub REST API at runtime; fallback notice on rate-limit.

## `src/data/sections.js` — navigation registry

```js
navSections = [{ id, key }]  // key → i18n nav.<key>
```
The single source for section order, consumed by Navbar, Footer and the
command palette. No component keeps its own id list.

## i18n dictionaries (`src/i18n/{en,ar}.js`)

- Keys are mirrored 1:1 (213 keys each; parity is enforced by
  `scripts/check_i18n_parity.mjs`).
- Channel **values** (email, phone, handles, URLs) are intentionally NOT in
  the dictionaries — they render from `profile.js`. Only labels are
  translated.
- `hero.name` overrides the display name in Arabic; `profile.name` stays
  the legal name.
- Numbers, tech names and dates stay as the owner published them.

## Invariants worth protecting (review checklist)

- [ ] EN/AR key parity after every dictionary edit
- [ ] Every `projects[].category` ∈ `projectCategories`
- [ ] Every `projects[].status` renders via `projects.status.<s>` — no raw
      enum on screen
- [ ] Confidential projects have no `links` key
- [ ] No component hardcodes `MohanadTawfik`, emails or phone numbers
- [ ] Section ids in `sections.js` match real DOM ids (`#<id>` anchors)
