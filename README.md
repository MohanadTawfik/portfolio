# Premium Dark Portfolio — Mohanad Tawfik Sultan Abdulaziz

A recruiter-first personal portfolio for a Full-Stack Developer / Software Engineer,
built in the **Premium Dark Spatial UI** language: Dark Luxury × Glassmorphic Bento ×
Spatial atmosphere × single lavender accent × restrained motion. Bilingual
(**English / Arabic with true RTL**), WCAG 2.1 AA-minded, Lighthouse-friendly.

> ✅ **Real content**: every fact on the site (identity, stats, projects, experience,
> skills, certifications, links, profile photo, GitHub repositories) is sourced from
> the live portfolio (mohanadtawfik.lovable.app) and lives in `src/data/` + `src/i18n/`.
> **One remaining item**: drop the real CV at `public/cv.pdf` — the hero "Download CV"
> button already points there. See [docs/MAINTENANCE.md](docs/MAINTENANCE.md).

## Quick start

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # production build → dist/
npm run preview      # serve dist/ locally
npm run build:single # one self-contained dist/index.html (opens from file://)
```

Requires Node ≥ 20.

## Stack (deliberately minimal)

| Concern | Choice |
|---------|--------|
| Framework | React 19 + Vite 8 |
| Styling | Tailwind CSS 4 (tokens in CSS `@theme`) |
| Animation | Framer Motion 14 (`MotionConfig reducedMotion="user"`) |
| Icons | lucide-react + 2 inline brand SVGs |
| i18n | react-i18next (EN/AR, `dir` + font-stack switching, persisted) |
| Deployment | any static host — see [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) |

## Structure

```
src/
├── components/
│   ├── layout/      # Backdrop (atmosphere), Section/Container
│   ├── navigation/  # floating glass Navbar, scroll-spy, mobile menu, LanguageSwitch
│   ├── hero/        # Hero (stats band, real portrait) + TrustStrip
│   ├── about/       # Bento: intro · differentiator · focus · education · award · languages · location
│   ├── skills/      # Expertise categories (Bento spans from data)
│   ├── projects/    # filters, featured case-study card, Bento cards, CSS artwork
│   ├── github/      # contribution graph, live public stats, 6 public repositories
│   ├── experience/  # editorial timeline (5 real roles)
│   ├── certifications/ # credentials Bento (degree, award, 5 certifications)
│   ├── contact/     # WhatsApp CTA + channels + validated form (honeypot, endpoint hook)
│   ├── footer/
│   └── ui/          # GlassCard, Button, chips, SectionHeader, BrandIcons
├── data/            # profile · skills · experience · projects · certifications · repos
├── assets/          # profile.webp (real portrait from the live site)
├── i18n/            # en.js · ar.js · index.js (dir/lang/font switching)
├── lib/motion.js    # reduced-motion-aware variants
└── styles/global.css # design tokens (@theme) + glass/card/nav primitives
public/              # favicon.svg · og.png · robots.txt · sitemap.xml · (cv.pdf ← add)
docs/                # AUDIT · DESIGN-DECISIONS · DEPLOYMENT · MAINTENANCE
```

## Design system

All tokens live in `src/styles/global.css` under `@theme` and are documented in
[docs/DESIGN-DECISIONS.md](docs/DESIGN-DECISIONS.md): colors (90% dark / 7% white /
3% accent), Space Grotesk + Inter (+ IBM Plex Sans Arabic for RTL), 12–36px radius
family, soft/elevated/glow shadows, glass surfaces (`rgba(255,255,255,0.045)` +
`blur(20px)` + hairline), 4px spacing scale, and a motion system that collapses
under `prefers-reduced-motion`.

## Accessibility & performance

- Semantic landmarks, one `h1`, `aria-labelledby` sections, skip link, focus-visible rings
- Labeled form with `aria-invalid` / `aria-describedby`, honeypot, no inline handlers
- Keyboard-operable menu (Escape closes, focus returns), `aria-expanded` states
- Single optimized image (real portrait, 38 KB WebP, fixed width/height), CSS-only
  project artwork, 161 KB gz JS, fonts `display=swap`, contribution graph lazy-loaded
- External links `noopener noreferrer`; no secrets, trackers, or private-repo references

## Docs

1. [docs/AUDIT.md](docs/AUDIT.md) — source analysis & audit of the original reference
2. [docs/DESIGN-DECISIONS.md](docs/DESIGN-DECISIONS.md) — team review, conflicts, token tables
3. [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) — Vercel / Netlify / GitHub Pages + security headers
4. [docs/MAINTENANCE.md](docs/MAINTENANCE.md) — the exact file for every content change
