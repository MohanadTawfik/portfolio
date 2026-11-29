# Maintenance Guide — where every fact lives

Everything personal lives in **`src/data/*.js`** and **`src/i18n/{en,ar}.js`**. No
component hardcodes content. All facts on the site are already real — sourced from
the live portfolio (mohanadtawfik.vercel.app) — so this guide is about *changing*
things safely, not replacing placeholders.

> ✅ Done: identity, contacts, stats, projects, experience, skills, certifications,
> photo, GitHub repositories, SEO/JSON-LD, sitemap — all real.
> ⚠️ **One remaining item**: drop the real CV at `public/cv.pdf`. The hero
> "Download CV" button already points to `./cv.pdf` (the original live site has no
> CV download, so this file is the only missing content).

## 1. `src/data/profile.js` — identity & contact

| Field | Value | Used by |
|-------|-------|---------|
| `name` | "Mohanad Tawfik Sultan Abdulaziz" | footer, About signature, copyright |
| `brand` | "Mohanad Abdulaziz" | navbar display name |
| `initials` | "MA" | monogram fallback |
| `location` | "Yemen · Remote Worldwide" | About location card |
| `email` | mohanad.t.abdulaziz@gmail.com | contact card, mailto links, footer |
| `whatsapp` | "967775132702" | builds `https://wa.me/<number>` |
| `whatsappPrefill` / `whatsappPrefillAr` | professional openers from the live site | pre-filled WhatsApp message per language |
| `githubUser` | "MohanadTawfik" | **root** — profile URL, GitHub API, ghchart, `@handle` display, `githubRepoUrl()` |
| `github` | https://github.com/MohanadTawfik | derived from `githubUser` |
| `linkedinHandle` | "mohanadtawfik" | **root** — URL + handle display in Contact |
| `linkedin` | https://www.linkedin.com/in/mohanadtawfik | derived from `linkedinHandle` |
| `siteUrl` | https://mohanadtawfik.vercel.app | keep in sync with `index.html` canonical + sitemap |
| `cvFile` | `./cv.pdf` | hero Download CV button (needs `public/cv.pdf`) |
| `photo` | real portrait import (`src/assets/profile.webp`) | hero frame |
| `timezone` | "Asia/Aden" | live local-time line in Contact |

`githubRepoUrl(slug)` builds `https://github.com/<githubUser>/<slug>` — all
project and repository links derive from it (Phase 2), so renaming the
account is a one-line change.

**If any of these change**, update the same facts in `index.html` (title,
description, canonical, OG/Twitter, JSON-LD) and `public/sitemap.xml` /
`public/robots.txt`.

## 2. `src/data/projects.js` — 8 real projects

```js
{
  id: "mohaseb",         // stable key → copy lives in i18n projects.items.<id>
  featured: true,        // exactly ONE featured case-study card (currently "expenses")
  visual: "dashboard",   // decorative art: "dashboard" | "mobile" | "terminal"
  category: "erp",       // filter group → must exist in projectCategories (exported below)
  status: "open_source", // "open_source" | "private_client" | "private_academic"
  badge: "30% Faster",   // metric chip (kept in English in both locales, like the live site)
  confidential: true,    // renders the muted "Confidential source" note instead of links
  tech: ["C#", ...],     // ONLY technologies the project actually used
  links: { demo: "https://…", repo: "https://…" }, // real URLs only; key absent → button hidden
}
```

Copy (title, period, summary, highlights[]) per project lives in **both** i18n
files under `projects.items.<id>`. `projectCategories` (exported from the
same file) is the canonical category list — filter pills and counts derive
from it; the UI only prepends "all". Open-source `links.repo` values derive
from `githubRepoUrl()` in `profile.js`. Confidential projects carry **no**
`links` key at all. Full field reference: `docs/DATA-MODEL.md`.

## 3. `src/data/experience.js` — 5 real roles

```js
{ id: "mohaseb" }                       // plain entry
{ id: "consultant", current: true, tech: ["PHP", ...] }   // highlighted + tech chips
{ id: "hackathon", badgeKey: "secondPlace" }              // milestone badge → experience.badges
```
Copy per entry in i18n → `experience.items.<id>`: `period, company, role, bullets[]`.
Order: newest first. `bullets` carry the measurable outcomes (40%, 100%, 30%…).

## 4. `src/data/skills.js` — 5 real categories

frontend / backend / ai / databases / devops with the exact stacks from the live
site. Grid spans: 3+3 then 2+2+2 (columns of 6). Icons are Lucide names in the
`ICONS` map inside `src/components/expertise/Expertise.jsx`. Tech names are proper
nouns — they stay untranslated in Arabic.

## 5. `src/data/certifications.js` — degree, award, 5 certifications

`education[]` (the B.Sc. card, full-width) and `certifications[]` (award + ERP
trainings + accounting + ICDL). `id → i18n credentials.items.<id>`
(`name, org, date`, optional `detail`). `kind` (`"degree" | "award" |
"certification"`) is conservative metadata — nothing on screen renders it, but
**About.jsx finds the award through it**, so keep it accurate. `verify:
"https://…"` adds a public verification button; leave `""` to hide it.
The **About section renders its Education and National Recognition cards from
this same data** — one source, two views.

## 6. `src/data/repos.js` + `src/i18n/*.js → github.*` — GitHub section

Six public repositories with real update dates; `href` derives from
`githubRepoUrl(name)`. Descriptions and localized dates live in i18n
`github.items.<id>`. The "Public repos / Followers" numbers come from the public
GitHub REST API at runtime; when it rate-limits (403), the section keeps the
repo cards and shows the `github.fallbackNotice` line — this is the designed
graceful degradation, not a bug. The contribution graph URL also derives from
`profile.githubUser` (accent-colored ghchart).

## 7. `src/data/sections.js` — navigation registry

`navSections` (id + i18n key) is the single source for Navbar, Footer and the
command palette. To add/remove a section: add it here, add the section
component in `App.jsx`, add the `nav.<id>` key in **both** i18n files — the
three consumers pick it up automatically.

## 8. `src/i18n/en.js` + `src/i18n/ar.js` — all copy

- Keys are mirrored 1:1 — run `node scripts/check_data.mjs` after every edit;
  it verifies EN/AR parity, data-id ⇄ copy matching, canonical enums and the
  link policy (no confidential links, no dead copy).
- Channel **values** (email, phone, handles) render from `src/data/profile.js`
  — they are intentionally absent from the dictionaries. Only labels are
  translated.
- `hero.name` overrides the display name per language (Arabic mode shows
  "مهند توفيق سلطان عبدالعزيز"); `profile.name` stays the legal name.
- Adding a third language: create `src/i18n/fr.js`, register it in
  `src/i18n/index.js` (`resources` + `LANGS` + `applyDirection`), add a button —
  the switch renders from `LANGS`.

## 9. Assets

- **Profile photo**: `src/assets/profile.webp` (720×900, 38 KB, from the live
  site). To replace it, swap the file and keep `profile.js` import unchanged.
- **Project screenshots**: `ProjectVisual` is decorative CSS art (aria-hidden).
  To use real screenshots, import them in `Projects.jsx` and render inside the
  visual column — keep `width`/`height`, `loading="lazy"`, meaningful `alt`,
  export WebP/AVIF.
- **OG card**: regenerate `public/og.png` (1200×630) with
  `python3 scripts/gen_og_image.py` — it already carries the real name/role/URL.
- **Favicon**: `public/favicon.svg` is a neutral spark mark; swap the center path
  for the "MA" monogram if you want it personalized.

## 10. Contact form backend (remove the mailto fallback)

`src/components/contact/Contact.jsx`: the form UI copy was removed in Phase 2
(no form was rendered); when you re-add one, wire it to Formspree or Netlify
Forms for in-page delivery.

## 11. Common edits cheat-sheet

| I want to… | Edit |
|-----------|------|
| Change accent color | `@theme` in `src/styles/global.css` (`--color-accent*`) — also the OG script + ghchart URL |
| Change fonts | `@theme` font tokens + `<link>` in `index.html` |
| Change section spacing | `Section` default `pad` / per-section `pad` props |
| Add a nav item | `navSections` in `src/data/sections.js` (+ section in `App.jsx` + `nav.*` key in both i18n files) |
| Change card radius/shadows | `@theme` radius/shadow tokens |
| Edit the hero floating chips | `hero.float1/float2` in i18n |
| Update copyright line | automatic (`© {year}` from `profile.name`) |
| Update stats | `hero.stats` in i18n (values are the site owner's published metrics) |
| Rename the GitHub account | `githubUser` in `src/data/profile.js` — every URL follows |

## 12. Release checklist

- [ ] `node scripts/check_data.mjs` green (parity + integrity)
- [ ] `public/cv.pdf` present (the last content TODO)
- [ ] `npm run build` green → deploy `dist/` (docs/DEPLOYMENT.md)
- [ ] `npm run build:single` → refresh `portfolio-preview.html` if you share it
- [ ] `python3 scripts/gen_og_image.py` after any name/role change
- [ ] Lighthouse pass on the deployed URL
