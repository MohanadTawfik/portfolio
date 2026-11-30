# Phase 2–3 — Virtual Team Review & Design Decisions

## 1. Cross-functional review — final consensus

| Specialist | Decision they owned |
|------------|---------------------|
| UX/UI Director | Section order fixed to the recruiter scan path: Hero → Trust → About → Expertise → Projects → Experience → Credentials → Contact; nav mirrors it exactly (6 items + Résumé). |
| Product Designer | Bento grids per section with explicit span maps in data files; every card is scannable in ≤3 seconds; guidance copy reads as instruction, never as fake achievement. |
| Visual/Art Director | Premium Dark Spatial identity: near-black surfaces, glass only on chrome/featured surfaces, one lavender accent, oversized Space Grotesk display type. |
| Design System Specialist | All values tokenized in `@theme` (colors, radii, shadows, easing, container); no magic numbers in components. |
| Frontend Architect | React 19 + Vite 8 + Tailwind 4 + Framer Motion 14 + react-i18next; content (`src/data`) fully separated from UI (`src/components`); no other dependencies. |
| Senior Developer | JS(X) over TS to keep the maintenance surface minimal for a content-focused owner; lucide brand icons replaced by two inline SVGs (lucide v1 dropped brand glyphs). |
| Accessibility Specialist | Skip link, semantic landmarks with `aria-labelledby`, focus-visible rings, labeled form with `aria-invalid`/`aria-describedby`, honeypot hidden from AT, reduced-motion collapse, `rtl-flip` for directional glyphs. |
| Performance Engineer | Zero images in the critical path (CSS-only project artwork); `whileInView` + `once:true` reveals; no WebGL/video/marquee; fonts preconnected with `display=swap`; total JS ≈ 157 KB gz. |
| SEO/GEO Specialist | Static meta + Person/WebSite JSON-LD in `index.html`, sitemap + robots, natural-language capability copy (no keyword stuffing), Arabic `hreflang`-ready via `lang` switching. |
| QA Engineer | Verified in headless Chromium at 1440/375: structure, overflow, menu, validation, RTL. One real bug found and fixed (nowrap `truncate` min-content overflow at 375px). |
| Security Reviewer | No secrets in client; honeypot + no inline handlers; `noopener noreferrer` + `_blank` on all external links; mailto fallback instead of a key-bearing form service; CSP/header recipes documented for hosts. |
| Recruiter | First screen answers who/what/stack/next-step in one glance; Résumé CTA persistent in nav; contact channels duplicated (cards + footer + strip). |
| Hiring Manager | Projects told as Problem → Approach → Outcome; technologies honest chips, no fabricated percentages; credentials verifiable when links exist. |
| End User | Language switch persisted, RTL fully mirrored, form works without a backend (mailto draft), nothing animates before it is readable. |

### Where priorities conflicted, and how they were resolved

| Conflict | Parties | Final decision | Why |
|----------|---------|----------------|-----|
| Rich 3D atmosphere vs. performance budget | Visual Director ↔ Performance Engineer | CSS aurora + radial gradients + noise; **no** WebGL, video, or heavy 3D assets | The references' depth comes from light and blur, which gradients reproduce; saving ~1–3 MB of payload protects LCP on mobile |
| Cinematic entrances vs. instant content | Motion ↔ UX/Accessibility | Reveal ≤ 0.7 s, fade+slide only, `once:true`, `MotionConfig reducedMotion="user"` + CSS kill-switch | Content is never withheld from users who dislike or can't run motion |
| React SPA vs. SEO's static-HTML preference | Frontend Architect ↔ SEO | SPA, but ALL meta/JSON-LD static in `index.html`; single-file `build:single` for portability | Keeps the brief's required stack; crawlers still read complete head metadata |
| Full-width Bento everywhere vs. mobile readability | Product Designer ↔ QA | Desktop keeps asymmetric spans; md/mobile collapse to 1–2 columns with re-flowed chip rows | Bento is a desktop luxury, not a mobile constraint |
| Form with no backend vs. conversion | Security ↔ Recruiter | Honeypot + validated form; `FORM_ENDPOINT` hook (Formspree/Netlify) or mailto fallback, with the fallback disclosed in-UI | Honest, secure, and still converts without shipping secrets |
| `SAMPLE` badges vs. polished look | Integrity rule ↔ Visual Director | Keep muted badges on template slots | The brief's no-fabrication rule outranks aesthetics; badges disappear the moment real data lands |

## 2. Final visual language (Phase 3–13 encoded)

**Dark Luxury × Glassmorphic Bento × Spatial UI × Soft 3D atmosphere × Minimal typography**
— black/charcoal foundation + white type + single blue accent + glass chrome + restrained motion.

### 2.1 Color system (90 / 7 / 3 rule)

| Token | Value | Role |
|-------|-------|------|
| `--color-base` | `#050505` | page background |
| `--color-base-2` | `#080808` | secondary background (project art) |
| `--color-surface` / `--color-elevated` | `#101010` / `#141414` | surfaces |
| `--color-line` | `rgba(255,255,255,0.10)` | hairline borders |
| `--color-ink` / `ink-2` / `ink-3` / `ink-4` | `#F5F5F5` / `#A1A1A1` / `#6B6B6B` / `#444444` | type hierarchy |
| `--color-accent` / `accent-light` / `accent-soft` | `#3B82F6` / `#60A5FA` / `rgba(59,130,246,0.12)` | the single interaction accent (primary CTAs, active states, focus rings, glows) |
| `--color-success` / `--color-error` | `#34D399` / `#FF5C5C` | functional states only |

Contrast: `ink` on `base` ≈ 17.9:1, `ink-2` ≈ 9.6:1, `ink-3` ≈ 4.6:1 (AA for its sizes); primary CTA pairs near-black text on `accent-light` (≈ 9:1).

### 2.2 Typography

| Level | Spec |
|-------|------|
| Display | Space Grotesk 600/700, tracking `-0.02em`, hero clamp 48→84px, section titles 36→48px |
| Body | Inter 400/500, 15–18px, line-height 1.6–1.75 |
| Labels | 11–12px uppercase, `letter-spacing 0.14–0.16em` |
| Arabic | IBM Plex Sans Arabic 400–700 replaces both stacks under `[dir="rtl"]`; Latin letter-spacing reset to 0 |
| Rule | max two families per language; numbers/dates stay Latin in AR |

### 2.3 Space · Shape · Depth

- Spacing: Tailwind 4px base scale; sections `py-20 md:py-28`, card padding 24–40px, grid gap 24px.
- Radius: sm 12 · md 16 · lg 20 · xl 24 (cards) · 2xl 28 · 3xl 36 · pill 999.
- Shadows: soft `0 10px 40px rgba(0,0,0,.25)` · elevated `0 20px 70px rgba(0,0,0,.35)` · glow `0 0 80px rgba(169,112,255,.10)`.
- Glass: `rgba(255,255,255,0.04–0.05)` + `blur(20–24px)` + 1px hairline + inner top highlight — on nav, badges, cards, form, menu overlay only.
- Atmosphere: fixed backdrop layer — two radial accent gradients, two drifting aurora blobs (110px blur, 36–48s), SVG grain at 5%, bottom vignette.

### 2.4 Motion system

| Effect | Spec |
|--------|------|
| Section reveal | fade + 26px rise, 0.65–0.7s, `cubic-bezier(0.22,1,0.36,1)`, stagger 0.08–0.1s, `once` |
| Card hover | −4px lift + border brighten + cursor-following accent glow (`.card-glow` via `--mx/--my`) |
| Buttons | lift + glow intensification, 0.35s |
| Nav | blur/opacity intensify after 24px scroll; scroll-spy active pill |
| Ambient | aurora drift, 7s float on hero chips, 2.4s status pulse |
| Reduced motion | variants collapse to opacity-only no-ops + global CSS kill-switch |

### 2.5 Layout system

Container `max-w-site` = 1216px, gutters 20/32px. Bento spans:

| Section | Grid (lg) |
|---------|-----------|
| Hero | `1.15fr / 0.85fr` split, photo in glass frame + floating chips |
| Trust strip | full-width hairline band |
| About | 7/5 split, then 7 + (3+2 mini-cards) |
| Expertise | 6-col: 3+3 / 2+2+2 |
| Projects | featured 2-col case card → 2-col Bento → full-width GitHub band |
| Experience | timeline rail + 12-col cards |
| Credentials | full-width education + 3 cert slots (one dashed growth slot) |
| Contact | `1fr / 1.1fr`: channels ↔ form |

## 3. What was deliberately NOT done

- No Royal Blue (explicitly retired per brief).
- No neon/cyberpunk gradients, no crypto-style glass rain.
- No fabricated metrics, testimonials, client logos, GitHub stats, or skill-percentage bars.
- No stock photos — monogram until a real portrait exists.
- No heavy 3D/WebGL/video backgrounds.
- No third-party trackers/analytics scripts.

---

## Addendum — real-content migration (second pass)

The first pass shipped a correct design system with clearly-marked sample slots.
The second pass migrated the site to **100% real content** scraped from the live
portfolio (mohanadtawfik.vercel.app) without changing the design language:

- **Data layer**: profile, 8 projects (real links/statuses/metric badges), 5 roles,
  5 skill categories with the exact stacks, degree + award + 5 certifications,
  6 public GitHub repositories with localized descriptions and update dates.
- **Bilingual fidelity**: the complete EN/AR copy of the original site was mapped
  into the i18n dictionaries verbatim (including Arabic repo descriptions); the
  Arabic hero renders the name in Arabic script (مهند توفيق سلطان عبدالعزيز).
- **New sections driven by real content**: hero proof-stat band (6+ / 15+ / 100% /
  40% — the owner's published metrics), About education + national-award cards,
  a dedicated GitHub section (contribution graph, live public stats with graceful
  403 fallback, six repo cards), project category filters with live counts.
- **Real portrait**: the original site's WebP portrait (720×900, 38 KB) replaces
  the monogram; hero frame treatment unchanged.
- **Removed**: all `sample` flags and badges, the dashed "add credential" slot,
  the placeholder navbar CV button (replaced by the original site's "Hire Me" CTA;
  Download CV lives in the hero and goes live once `public/cv.pdf` exists).
- **Still honest**: confidential projects render a "Confidential source" note;
  private repositories are never linked; GitHub numbers show "—" + fallback notice
  when the public API rate-limits.

---

## Addendum — final visual refinement pass

A dedicated audit against the Framer benchmark produced these refinements
(design language unchanged; no content or functionality touched):

- **Accent recalibrated to `#3B82F6`** (blue-500) with `#60A5FA` as the light
  variant — the previous accent read too colorful. Blue is now budgeted:
  primary CTAs, active/selected states, small indicators (icon bubbles, timeline
  head, pulse dots, metric chips, focus rings). ~85% dark neutral / 10% white /
  5% accent light.
- **Section eyebrows went neutral** — colored pills on every section header
  over-colored the page; they are now dark hairline pills like the reference's
  section badges.
- **Three-surface hierarchy**: `GlassCard` gained `variant="flat"` (solid
  `#101010` + hairline + inset top-light sheen). Glass stays on the navbar,
  About intro, featured project card, WhatsApp CTA and the contact form;
  everything else (supporting projects, GitHub band/repos, skills, experience
  timeline, credentials, contact channels) is now flat — depth without wash.
- **Projects bento**: the last supporting card completes the final row as a
  wide card (art left / content right) instead of leaving an orphan tile; the
  featured card's artwork fills its column (`ProjectVisual fill` mode).
- **Atmosphere refined**: three large low-opacity blue radial fields
  (7.5% / 5% / 4.5%) replace the two dim ones — light leaking into the
  environment rather than neon.
- **Typography/color details**: hero stat values are white (not blue);
  status/period badges remain neutral with blue reserved for selected states;
  `--color-ink-*` re-anchored to the brief's neutrals (#F5F5F5 / #A3A3A3 /
  #737373); borders unified at `rgba(255,255,255,0.08)`.
- **Responsive bug found & fixed**: the new nested flex wrappers inside project
  cards raised the grid's intrinsic min-content, blowing the bento track out by
  up to 131px below 414px — fixed with `min-w-0` on the grid items; verified
  0px overflow at 320 / 375 / 414 / 768 / 1024 / 1280 / 1440.
- Contribution graph URL updated to the accent color (`ghchart.rshah.org/8b5cf6`),
  OG card regenerated in the new palette.

---

## Addendum — advanced visual / motion / interaction upgrade

Brief-driven upgrade pass (20 requirements). Content, data and i18n untouched.

**New motion primitives** (`src/lib/motion.js`): `usePointerFine()` gates every
pointer-driven effect on `pointer: fine` + no reduced-motion; `useTilt(max)`
spring-smoothed ±3.5° max tilt returning per-layer parallax values;
`useMagnetic(3px)` CTA pull; `useBlurReveal()` cinematic hero entrance.

**Spatial hero**: portrait card tilts with the pointer (±3.5°), photo layer
translateZ 18px, floating labels counter-parallax at Z 40, dashed depth ring +
glass orb drift counter to pointer, breathing blue halo pooled behind.
`hero-backdrop` ambient light is animation-only (transform/opacity).

**Projects**: filter row → segmented control (`.seg`) with a `layoutId`
sliding indicator, accent count, keyboard/focus support; featured visual
tilts ±2°; artwork enters through a clip-path reveal mask; existing
AnimatePresence reflow kept.

**System-wide**: 2px scroll-progress bar (top, RTL-aware origin); desktop
pointer halo (one fixed element, rAF transform updates, ≤1024px off);
Experience rail fills with glowing blue as you scroll (useScroll + spring);
Skills cards gained editorial index numerals 01–05; GitHub repo dots use real
github.com language colors; navbar active state is a sliding pill
(`layoutId="nav-pill"`); all buttons drift their icons on hover
(RTL-aware); language switch active state accent-tinted; magnetic behavior on
primary CTAs (hero View Work, navbar Hire Me).

**Tokens**: `--duration-fast/base/slow`, `--glow-whisper/soft/strong` ladder;
`overflow-x: clip` on html so decorative depth layers never create page
overflow (0px measured at 320/375/414/768/1024/1280/1440).

**Reduced motion**: verified — halo `display:none`, scroll progress removed,
tilt transforms none, variants collapse to static; CSS block also kills
`.hero-halo`/`.aurora`/`.pulse-dot` animations.
---

## Addendum 5 — Phase 1: design foundation (Vercel version)

**Scope rule.** Phase 1 builds the foundation only: tokens, typography,
glass/bento class foundations, RTL polish, interaction states. Content,
data, sections, components and architecture are untouched; zero new
dependencies. **Colors are NOT part of this phase** — the approved dark +
blue identity is preserved exactly; existing values were only organized
into tokens.

**Domain migration.** Source of truth is the Vercel deployment
(`https://mohanadtawfik.vercel.app/`). Adopted the owner's updated
`index.html`, `robots.txt`, `sitemap.xml` verbatim, and swapped every
remaining `lovable.app` URL in `profile.js`, i18n headers, README and
docs. No content was changed.

**Color tokens (preserved identity).** `@theme` in
`src/styles/global.css` remains the single identity source: base
`#050505`/`#080808`, surface `#101010`, elevated `#141414`, ink scale
`#f5f5f5→#5e5e5e`, accent `#3B82F6` (new `--color-primary` is an alias of
the same value), accent-light `#60A5FA`, hairlines white-alpha. New
organizational tokens: success `#34d399` / warning `#FBBF24` / danger
`#FF5C5C` (+ legacy `--color-error` alias), `--color-ring #60A5FA` (the
focus color the UI already used), and light-mode placeholders
(`--color-background-light #FFFFFF`, `--color-surface-light #F0F7FF`)
that are unused while the UI is dark — no visual change. Shadows, glows,
selection, scrollbar and every section's atmosphere keep their original
values.

**Typography.** Body → DM Sans (Inter kept as fallback), display stays
Space Grotesk, new `--font-mono` → IBM Plex Mono applied to technical
elements (`.cmd-kbd`, `.sys-node`), Arabic stack unchanged (IBM Plex Sans
Arabic first under `[dir="rtl"]`, DM Sans added to fallbacks). Fonts are
loaded in `index.html` and applied exclusively through the CSS token
system — verified via computed styles.

**Glass foundation (reserved).** New `.glass-panel`, `.glass-card`,
`.glass-pill` — near-black translucent surfaces with white hairlines,
matching the existing navbar/chip language. Not yet applied to sections
(Phase 2+ decides where); existing `.glass`, `.card*` classes unchanged.

**Interaction states.** Focus ring standardized on `--color-ring`; added
`.btn:disabled / [aria-disabled]` state (opacity + cursor + no transform,
never color alone).

**RTL/LTR.** Content-facing CSS was already logical (`start/end`,
`inset-inline-start`, `ms/me`); the remaining physical decorations on the
portrait frame (`depth-ring`, `depth-orb`) were converted to
`-end-*`/`-start-*`. Decorative full-bleed atmosphere layers (auroras,
beams, hero system nodes) stay physical by design — symmetric,
`aria-hidden`, unaffected by direction.

**Not changed (deliberately).** Palette, content, data, sections,
components, architecture, dependencies, i18n mechanism, Framer Motion
setup (`MotionConfig reducedMotion="user"` intact), SEO copy beyond the
domain swap.

**Verified.** Build clean; no console errors; computed styles confirm
`#050505` base / `#3B82F6` accent / original glass values with DM Sans
body, Space Grotesk headings, IBM Plex Mono kbd; 0px horizontal overflow
at 320/375/768/1024/1440; Arabic RTL switches fonts correctly and
overflows nowhere.
---

## Addendum 6 — Phase 2: data architecture + content integrity

**Scope rule.** Phase 2 touches data and content architecture only: no
visual redesign, no palette/typography/spacing changes, no new
dependencies, no architecture replacement. Every visual detail of Phase 1
is preserved; the refactor was verified byte-for-byte against the
pre-refactor render (EN + AR) — the only legitimate diffs were the live
clock digits.

**What the audit found.** The data layer was already id-driven, but facts
were duplicated across sources: email/phone/handles lived in both
`profile.js` and the i18n `contact.methods.*` values; the degree and the
national award existed twice (About keys vs `credentials.items.*`); repo
URLs were hardcoded twice (projects.js and repos.js); the section list was
defined three times (Navbar, Footer, CommandPalette); Contact parsed its
own URLs with fabricated fallback handles ("your-username") if parsing
failed; and the dictionaries carried dead keys (`hero.location`,
`contact.form.*` for a form that no longer renders, `a11y.*`,
`about.degree/university/…`).

**New architecture.** `profile.js` now treats handles as root facts —
`githubUser`, `linkedinHandle` — with `github`/`linkedin` derived and a
`githubRepoUrl(slug)` helper every repo link flows through. New
`sections.js` exports `navSections`, the single navigation registry
consumed by Navbar, Footer and the command palette. `projects.js` exports
`projectCategories` (canonical enums; UI prepends "all") and drops the
empty-string link convention: confidential projects simply have no
`links` key — absence, not `""`. `certifications.js` adds a conservative
`kind` (`degree | award | certification`) — nothing was upgraded or
reclassified; it exists so About.jsx can find the award without hardcoding
an id. Every data file carries JSDoc typedefs documenting the contract
(`docs/DATA-MODEL.md` is the full reference).

**Fabrication protection.** No metric, project, credential, employer,
date or link was invented, altered or "rounded up". The Contact fallback
handles ("/in/your-username") were removed as potential fabrication.
Missing links stay missing; `verify: ""` stays empty; `cvFile` still
awaits `public/cv.pdf`. Project badges remain the owner's published
metrics, unchanged.

**i18n.** Dead keys removed in both languages (213 keys, mirrored 1:1).
Channel values (email, phone, handles, URLs) now render exclusively from
`profile.js` — only labels are translated. The award's "4 competitive
rounds" detail moved from the deleted `about.awardMeta` into
`credentials.items.award1.detail` (single source, rendered by both About
and the parity-checked render). Raw enums never appear on screen; they map
to `projects.filters.*` / `projects.status.*` labels in both languages.

**Validation.** New `scripts/check_data.mjs` (zero-dependency, CI-ready)
enforces the invariants: EN/AR key parity, data-id ⇄ i18n copy matching
both directions (no dead copy), canonical category/status enums with
localized labels, confidential-projects-carry-no-links, repo URLs derived
from the profile root, navSections resolving to real DOM ids, and no
hardcoded identity values in components. All checks green; `npm run build`
clean; rendered-output diff vs baseline: only the live clock (EN and AR);
links identical (21 unique per language); filters, case-study dialog,
command palette, RTL and 320–1440px overflow all verified live.
---

## Addendum 7 — Phase 3: section UI/UX enhancement

**Scope rule.** Section-level UX refinement only, in the brief's order
(Navbar → Hero → TrustStrip → About → Expertise → Projects → GitHub →
Experience → Credentials → Contact → Footer). No palette change, no new
dependencies, no architecture refactor, no new factual content — every
metric, project, credential and link is exactly what Phases 1–2 verified.
The one data addition is `coreStack` in skills.js, whose members are
verbatim entries of the existing skill categories, so the Hero never
advertises a technology the Skills section does not list.

**Per-section changes.** *Navbar:* mobile menu gained a focus trap (Tab
cycles inside the overlay, matching the dialog/palette contract), closes
on hashchange (browser back/forward), and mobile links show the active
section. *Hero:* a quiet "Core stack" chip band (8 technologies, mono
type) answers "what technologies" in the first viewport; CTA order kept
(projects → CV → hire). *TrustStrip:* check glyphs replace bare dots for
scannability. *About:* education/award cards now use the mono period
treatment and a consistent scan order (title → org → detail → date).
*Expertise:* per-category item counts; the capability-flow strip is now
localized (it previously hardcoded English words under Arabic).
*Projects:* project period moved out of the badge row to sit under the
title in mono (it was a 4th metadata badge); an `aria-live` region
announces "Showing N projects" on filter change in both languages.
*GitHub:* repo names use the mono technical face, hover reveals the
accent, "Live" gets a status dot; removed the redundant aria-label that
duplicated the card text for screen readers. *Experience:* period badge
in mono, bullets separated by a hairline rule. *Credentials:* the
national hackathon award is now labelled "Achievement" (Trophy icon,
accent border) instead of sitting under "Certifications" — the data
`kind` field finally drives presentation, so a training never reads as a
degree; dates render in mono and org/date no longer share one run-on
line. *Contact:* channel values in mono (email/handles read as technical
identifiers); localized icon-button labels. *Footer:* localized
email/WhatsApp labels.

**Verification.** `node scripts/check_data.mjs` green (EN/AR parity 213+
keys, enum/link/nav/identity invariants). `npm run build` clean. Live QA
on the preview build: console error-free; all 21 verified links preserved
in EN and AR (the Arabic capture shows the same WhatsApp CTA with its
Arabic prefill URL, as designed); filters announce results via the live
region in both languages; mobile menu focus trap verified with 12
consecutive Tab presses; expertise flows render Arabic in RTL; zero
horizontal overflow at 320/375/768/1024/1440px in both directions;
screenshots of hero, projects, credentials and experience verified
non-blank. Reduced-motion behavior is unchanged: all new treatments are
static styling or transitions already covered by the global
prefers-reduced-motion block.
---

## Addendum 8 — Phase 4: production SEO, performance, sharing & final QA

**Scope rule.** Production hardening only. No redesign, no palette change,
no framework/architecture change, no new dependencies, no content changes.
The `github-portfolio` clone (MohanadTawfik/Partofolio) was inspected and
confirmed to be the old reference-only template — the local portfolio remains
the single source of truth.

**A. SEO.** index.html audit: canonical (production URL), title, meta
description, author, robots, theme-color, geo, full OG set, Twitter card,
JSON-LD (Person + WebSite), favicon, robots.txt and sitemap.xml all present
and pointing at https://mohanadtawfik.vercel.app/. Repo-wide scan found zero
`lovable.app` / `localhost` / dev URLs in production code (docs mention only
the Phase 1 removal). Added: `og:image:alt`, `og:locale` (en_US) +
`og:locale:alternate` (ar_AR), `twitter:image:alt`. JSON-LD verified
consistent with the visible content (name, job title, email, phone, GitHub,
LinkedIn, WhatsApp, Taiz University, knowsAbout) — nothing fabricated, no
changes needed.

**B. Social sharing.** og:image = 1200×630 PNG at the canonical URL,
matching the declared width/height/type; twitter:card summary_large_image
with title/description/image/alt. WhatsApp/LinkedIn/Facebook read the OG
tags directly; X reads the twitter set. No duplicated or conflicting
metadata.

**C. Performance.** Bundle: 551 KB → 507 KB initial chunk (−44 KB) by
code-splitting the eight below-fold sections behind `<Suspense
fallback={null}>`; ~43 KB of section chunks stream in immediately after
first paint. CommandPalette stays in the initial bundle because it owns the
global ⌘K listener (lazy-mounting it would break the shortcut). Fonts: the
Google Fonts request dropped 4 unused files — Inter (3 weights; fallback
only, never rendered while DM Sans loads) and DM Sans 700 (every `font-bold`
pairs with the display family). Hero portrait gained `fetchpriority="high"`
+ `decoding="async"` (LCP image, above the fold, not lazy). Images audited:
og.png 1200×630 @ 101 KB, profile.webp 720×900 @ 38 KB, favicon.svg 627 B —
all appropriate; contribution graph already lazy with explicit dimensions.

**D. Fixes found by the audit.** favicon.svg used `#A970FF` (purple) for its
glow — recolored to the accent blue `#3B82F6`; this was the only
off-identity color in the repo. i18n: the persisted-language check used
`stored in LANGS` — for an array `in` tests indices, not codes, so a saved
"ar" preference was silently ignored on every reload; now matched against
`LANGS.some(l => l.code === stored)` and verified across reloads (ar/rtl and
en/ltr both persist).

**E. GitHub resilience.** Live stats fetch now writes a 30-minute
sessionStorage cache (`gh-stats-v1`) so repeat visits do not burn API quota,
and aborts after 8 s so a hanging request cannot leave the loading state.
Verified live: real API data rendered and cached; on failure the UI keeps
the honest "—" + fallback notice — no numbers are ever invented.

**F. Links & accessibility.** All 21 verified links (anchors, GitHub repos,
demo, LinkedIn, mailto, WhatsApp, CV) preserved in EN and AR; every external
link carries `target="_blank"` + `rel="noopener noreferrer"`; production
URLs only. Live a11y checks: one logical H1, H1→H2→H3 order, skip link →
#main, ⌘K palette opens/Escape closes, project dialog labelled via
aria-labelledby, focus trapped across 8 Tab presses, Escape returns focus.
`prefers-reduced-motion` block present in the built CSS and MotionConfig
reducedMotion="user" unchanged.

**G. Responsive & build.** Zero horizontal overflow at 320 / 375 / 390 /
430 / 768 / 1024 / 1280 / 1440 px in both LTR and RTL. `npm run build` and
`npm run build:single` clean; check_data.mjs all green; console error-free;
dist ships index.html + favicon.svg + og.png + robots.txt + sitemap.xml +
hashed assets with relative base for Vercel. Remaining known TODO (unchanged
from earlier phases): drop the owner's `cv.pdf` into `public/` — the CV
buttons point at `./cv.pdf` and stay inert until the file exists.
---

## Addendum 9 — Phase 5: final recruiter review & conversion optimization

**Method.** Full recruiter-perspective audit via live DOM inspection
(first-viewport content + typography scale, all sections, links, filters,
dialogs) before any edit. Three genuine weaknesses found; everything else
was already strong and was left untouched. No redesign, no palette,
architecture, framework or content changes.

**Fix 1 — About duplicate paragraph (§16 repetition audit).** `about.intro2`
and `about.philosophy` opened with the same sentence and shared the same
"bridging business logic..." tail. `intro2` removed from EN, AR and the
render; the fuller `philosophy` text (under "What sets my engineering
apart") remains — no information lost.

**Fix 2 — Credentials in navigation (§15).** Phase 5 explicitly requires
Credentials reachable from nav. It was intentionally excluded in an earlier
phase ("reached by scrolling"). Added via the canonical `navSections`
registry, so Navbar, Footer, command palette and scrollspy all stay in sync
from one source. Home remains reachable via the (aria-labelled) logo link.
Measured constraint: at 1024px the nav ended at x=715 and the right control
cluster at x=995, so the eighth link would collide — the desktop-nav
breakpoint moved lg→xl (1024px now gets the hamburger; mobile menu,
palette and footer already included Credentials via the same registry).

**Fix 3 — CV download was a broken asset (§13, recruiter Q7).** The
`Download CV` CTA (Hero + command palette) pointed at `./cv.pdf`, but the
file was never shipped: the SPA fallback served `index.html` as
`cv.pdf` (recruiters would save an HTML file). The owner's original CV was
never retrievable (the fetched `cv.bin` sources were 404 pages), so a
1-page ATS-friendly CV was generated strictly from the portfolio's verified
data layer (identity, summary, 5 experience entries, education, 3 selected
projects with real repo/demo links, skills in the existing categories,
certifications + the national award with kind-correct labels). Accent =
the portfolio's canonical blue #3B82F6. pdf_qa: PASS (fonts embedded, no
overflow, symmetric margins, 95% page fill, single page, clean text
extraction for ATS parsers). The CTA now downloads a real PDF in
production.

**Verified already strong (no changes).** Hero passes the 10-second test
(availability badge → name 84px → role → value proposition → 3 CTAs →
verified stat pairs → core stack) on desktop and 390px mobile. Projects:
exactly one featured card, filters keyboard-accessible with aria-pressed
and counts, case-study dialog delivers What/Why/How/Evidence/Action with
real metrics (90%+ NER, 15,000+ samples), confidential work honestly
labelled with no invented links. Experience: 5 roles, 18 concise bullets,
zero long paragraphs. GitHub complements Projects (live public stats 18
repos / 2 followers + graph + 6 repos) rather than duplicating it. Contact:
WhatsApp/email/LinkedIn/GitHub all primary-path. Light-mode tokens remain
organizational-only (site is dark by design, unchanged from earlier
phases).

**Validation.** `npm run build` clean; check_data.mjs ALL CHECKS PASSED;
22 links vs Phase 4's verified 21 (all preserved + new #credentials);
0px horizontal overflow at 320/375/390/430/768/1024/1280/1440 in both LTR
and RTL; EN/AR switching + persistence verified; Credentials anchor scrolls
correctly; console error-free; prefers-reduced-motion block present;
GitHub API live data rendering with cache.

**Remaining known limitation.** The generated CV is a faithful single-page
summary of the portfolio's verified data, not the owner's designed CV
document. If Mohanad has a preferred PDF, dropping it into `public/cv.pdf`
replaces it with zero code changes (same path, same name).
---

## Addendum 10 — Phase 6: dynamic GitHub integration

**Scope.** The GitHub section was rebuilt from a half-static block (live
stats for two numbers + hardcoded 6-repo list) into a live GitHub-powered
dashboard. Nothing outside the GitHub section changed: same identity,
tokens, motion system, i18n architecture, RTL system.

**Architecture (brief §19).**
- `src/services/github.js` — the only module that calls the API:
  unauthenticated public REST (`/users/{user}`, `/users/{user}/repos`),
  8s timeout, session cache (`gh-integration-v1`) with a 30-min TTL and
  true stale-while-revalidate; public originals only (`private` and `fork`
  filtered out before leaving the service); helpers for totals, language
  facets, demo-URL resolution and Intl date/number formatting.
- `src/data/deployments.js` — centralized verified deployment map
  (portfolio → mohanadtawfik.vercel.app, Mohanad-portfolio →
  mohanadtawfik.lovable.app, diseases-of-plants → diseases-of-plants.vercel.app;
  all three verified HTTP 200). A repository's own GitHub `homepage` field
  is also trusted (owner-set) — the live section surfaced three additional
  real deployments this way (Albaha, Vision-2030, Alrowad; all verified 200).
- Components: `Github.jsx` (orchestrator), `GitHubStats`,
  `GitHubContributionGraph` (rshah public graph, approved blue/dark
  treatment, skeleton until load), `GitHubLanguageFilter` (derived from the
  live set — no empty filters), `GitHubRepositoryGrid` (3/2/1 columns,
  native-select sort: recently updated / stars / forks / alphabetical,
  summary line doubles as the aria-live region), `GitHubRepositoryCard`
  (name, Public badge, description or explicit "No description",
  language dot, stars, forks, locale-aware relative updated time, View
  Repository + Live Demo actions with external-link hints),
  `GitHubSkeleton`, `GitHubErrorState`.
- The static `src/data/repos.js` and `github.items` copy were removed —
  new repositories and metadata changes appear automatically after cache
  revalidation (≤30 min), no portfolio edits needed (brief §9).
- `scripts/check_data.mjs` updated: deployments-map validation (https-only,
  account-derived) and a new suite 7 asserting the service layer is
  unauthenticated and API access stays out of UI components.

**i18n.** `github` namespace rewritten in EN and AR (232 mirrored keys):
stats (repos/followers/following/stars/forks), filter, sort, repo, grid
summary with interpolation, loading, data-source caption, error copy.
Repository names and descriptions come from GitHub verbatim; the section
chrome is fully localized; dates and counts use Intl with the active locale.

**Verified (QA).**
- Live path: 18/18 real public repositories rendered (the account has no
  public forks), chips HTML×5/PHP×3/Dart×2/JS×2/C#1/C++1/CSS1/TS1,
  6 verified Live Demo links, stars-sort and language filters correct,
  summary "Showing X of Y public repositories (forks excluded)".
- Failure matrix (network route abort + expired fixture): no cache →
  professional error state with Visit GitHub Profile; expired cache →
  stale snapshot + "last good snapshot" notice (a notice bug — inverted
  fromCache condition — was found and fixed in QA); fresh cache → instant
  render, zero API calls.
- Deterministic skeleton verification is impractical on a fast connection
  (loading resolves < 400 ms); the component is build-verified and the
  loading → error/loading → ready branches were both observed.
- EN/AR both directions, 0 px horizontal overflow at
  320/375/390/430/768/1024/1280/1440, keyboard-operable chips and select,
  aria-pressed states, console clean, no purple anywhere (grep-audited),
  no tokens in client code (suite 7), all other sections intact.
- In-sandbox live tests repeatedly hit GitHub's unauthenticated IP rate
  limit — which is precisely the failure mode the section is built to
  degrade from; production visitors on their own IPs get the full 60 req/h.
