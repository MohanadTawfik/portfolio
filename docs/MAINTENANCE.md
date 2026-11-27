# Maintenance Guide — where every fact lives

Everything personal lives in **`src/data/*.js`** and **`src/i18n/{en,ar}.js`**. No
component hardcodes content. All facts on the site are already real — sourced from
the live portfolio (mohanadtawfik.lovable.app) — so this guide is about *changing*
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
| `email` | mohanad.t.abdulaziz@gmail.com | contact card, mailto form fallback, footer |
| `whatsapp` | "967775132702" | builds `https://wa.me/<number>` |
| `phoneDisplay` | "(+967) 775-132-702" | contact methods list (via i18n values) |
| `whatsappPrefill` | English opener from the live site | pre-filled WhatsApp message |
| `github` / `linkedin` | real public URLs | nav, contact, GitHub section |
| `siteUrl` | https://mohanadtawfik.lovable.app | keep in sync with `index.html` canonical + sitemap |
| `cvFile` | `./cv.pdf` | hero Download CV button (needs `public/cv.pdf`) |
| `photo` | real portrait import (`src/assets/profile.webp`) | hero frame |
| `timezone` | "Asia/Aden" | live local-time line in Contact |

**If any of these change**, update the same facts in `index.html` (title,
description, canonical, OG/Twitter, JSON-LD) and `public/sitemap.xml` /
`public/robots.txt`.

## 2. `src/data/projects.js` — 8 real projects

```js
{
  id: "mohaseb",         // stable key → copy lives in i18n projects.items.<id>
  featured: true,        // exactly ONE featured case-study card (currently "expenses")
  visual: "dashboard",   // decorative art: "dashboard" | "mobile" | "terminal"
  category: "erp",       // filter group → projects.filters.<category>
  status: "open_source", // "open_source" | "private_client" | "private_academic"
  badge: "30% Faster",   // metric chip (kept in English in both locales, like the live site)
  confidential: true,    // renders the muted "Confidential source" note instead of links
  tech: ["C#", ...],     // ONLY technologies the project actually used
  links: { demo: "https://…", repo: "https://…" }, // "" hides the button — no dead CTAs
}
```

Copy (title, period, summary, highlights[]) per project lives in **both** i18n
files under `projects.items.<id>`. Filter counts are computed from the data —
adding a project updates the pill numbers automatically.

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
`ICONS` map inside `src/components/skills/Expertise.jsx`. Tech names are proper
nouns — they stay untranslated in Arabic.

## 5. `src/data/certifications.js` — degree, award, 5 certifications

`education[]` (the B.Sc. card, full-width) and `certifications[]` (award + ERP
trainings + accounting + ICDL). `id → i18n credentials.items.<id>`
(`name, org, date`, optional `detail` on the degree). `verify: "https://…"` adds a
public verification button; leave `""` to hide it.

## 6. `src/data/repos.js` + `src/i18n/*.js → github.*` — GitHub section

Six public repositories with real update dates. Descriptions and localized dates
live in i18n `github.items.<id>`. The "Public repos / Followers" numbers come from
the public GitHub REST API at runtime; when it rate-limits (403), the section
keeps the repo cards and shows the `github.fallbackNotice` line — this is the
designed graceful degradation, not a bug. The contribution graph image is
`ghchart.rshah.org/8b5cf6/MohanadTawfik` (accent-colored).

## 7. `src/i18n/en.js` + `src/i18n/ar.js` — all copy

- Keys are mirrored 1:1; missing AR keys fall back to English — after editing one
  file, grep the same key in the other.
- `hero.name` overrides the display name per language (Arabic mode shows
  "مهند توفيق سلطان عبدالعزيز"); `profile.name` stays the legal name.
- Navbar labels: `nav.*` — if you add/remove sections, update `NAV_ITEMS` in
  `Navbar.jsx` + `NAV_LINKS` in `Footer.jsx` too.
- Adding a third language: create `src/i18n/fr.js`, register it in
  `src/i18n/index.js` (`resources` + `LANGS` + `applyDirection`), add a button —
  the switch renders from `LANGS`.

## 8. Assets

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

## 9. Contact form backend (remove the mailto fallback)

`src/components/contact/Contact.jsx`:
1. **Formspree**: create a form → set `const FORM_ENDPOINT = "https://formspree.io/f/<id>"`. Done — the POST is already implemented (JSON, honeypot included).
2. **Netlify Forms**: add `data-netlify="true" name="contact"` attributes to the `<form>`, set `FORM_ENDPOINT = "/"` and change the fetch body to `new URLSearchParams(...)` with `application/x-www-form-urlencoded` headers.
3. Then delete or keep the in-UI note (`contact.form.mailtoNote` in both i18n files).

## 10. Common edits cheat-sheet

| I want to… | Edit |
|-----------|------|
| Change accent color | `@theme` in `src/styles/global.css` (`--color-accent*`) — also the OG script + ghchart URL |
| Change fonts | `@theme` font tokens + `<link>` in `index.html` |
| Change section spacing | `Section` default `pad` / per-section `pad` props |
| Add a nav item | `NAV_ITEMS` in `Navbar.jsx` (+ section in `App.jsx` + `nav.*` in i18n + footer list) |
| Change card radius/shadows | `@theme` radius/shadow tokens |
| Edit the hero floating chips | `hero.float1/float2` in i18n |
| Update copyright line | automatic (`© {year}` from `profile.name`) |
| Update stats | `hero.stats` in i18n (values are the site owner's published metrics) |

## 11. Release checklist

- [ ] `public/cv.pdf` present (the last content TODO)
- [ ] `npm run build` green → deploy `dist/` (docs/DEPLOYMENT.md)
- [ ] `npm run build:single` → refresh `portfolio-preview.html` if you share it
- [ ] `python3 scripts/gen_og_image.py` after any name/role change
- [ ] Lighthouse pass on the deployed URL
