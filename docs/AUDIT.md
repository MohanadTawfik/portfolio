# Phase 1 — Source & Portfolio Audit

## 1. Source inventory (what was actually available)

| # | Source | Type | Status | How it was used |
|---|--------|------|--------|-----------------|
| 1 | Google Drive CV (`1toLeWWGrvVKEkC9-GuROd0qXRBkL-ZeJr`) | PDF (intended) | ❌ **Dead link** — Google returns `404 Not Found` on every download endpoint (file removed or sharing revoked) | Not usable. **No factual content could be extracted.** |
| 2 | `significant-nature-656376.framer.app` | Published Framer page | ⚠️ Live, but it is the **"Stellar" Framer template marketing page** (course/UI-kit landing). Contains **zero personal content**: no name, projects, experience, contact | Audited below as the "current site" reference + used as visual direction |
| 3 | `upload/` — 4 JPG attachments | Reference screenshots | ✅ Opened and analyzed: Onion AI / CORA Engine spatial landing, glassmorphic menu concept, dark glass pricing page with pill navbar, SEotalos dark SaaS landing | Visual direction confirmation (Phase 3) |

**Consequence:** per the brief's hard rule *"Do NOT fabricate any information"*, no name, employer, project, metric, certification or contact could be asserted. The rebuild therefore ships with a complete, working **content system** whose personal facts are **clearly-marked sample slots** (muted `SAMPLE` badge on cards), with a one-file-per-topic replacement map in [MAINTENANCE.md](MAINTENANCE.md).

## 2. Audit table — current site (Framer reference page)

| Category | Finding | Severity | Action taken in rebuild |
|----------|---------|----------|------------------------|
| Identity | Zero owner identity: title says "Master No-Code Web Design with Framer"; no name, role or photo | 🔴 Critical | Hero leads with name + role + value proposition; identity centralized in `src/data/profile.js` |
| Conversion | CTAs are template CTAs ("Start Free Trial", "Log in") — wrong goal for hiring | 🔴 Critical | CTA ladder per brief: View Selected Work → Download CV → Let's Work Together + WhatsApp/email contact block |
| Proof | No projects, no experience, no credentials — nothing a recruiter can evaluate | 🔴 Critical | Featured case-study card (Problem → Approach → Outcome) + Bento project cards + timeline + credentials Bento, all data-driven |
| SEO | `<h1>` count: **0**, `<h2>`: **0** (all text in `<div>`s); no JSON-LD; generic title/description | 🔴 Critical | Semantic landmarks, single `h1`, one `h2` per section, `aria-labelledby` wiring, Person + WebSite JSON-LD, OG/Twitter cards, robots.txt + sitemap.xml |
| Performance | 1.2 MB HTML shell, Framer runtime + search-index scripts shipped to client | 🟠 High | Static SPA: 157 KB gz JS / 9 KB gz CSS, zero images in the critical path (CSS-only artwork), system-driven font loading with `display=swap` |
| Accessibility | Headings absent → no navigation structure for screen readers; unknown focus behavior | 🟠 High | WCAG 2.1 AA pass (see DESIGN-DECISIONS §7): skip link, focus-visible rings, labels, aria-invalid/describedby, reduced-motion support |
| Content structure | Marketing sections repeat 3×; no hiring narrative | 🟠 High | Editorial order: Hero → Trust strip → About → Expertise → Projects → Experience → Credentials → Contact |
| Maintainability | No-code Framer page — content locked in a visual tool, not versionable | 🟡 Medium | Content separated from UI (`src/data/`, `src/i18n/`); everything editable in code, deployable to any static host |
| Language | English-only marketing page | 🟡 Medium | Full EN/AR with true RTL (`dir` swap, logical properties, Arabic font stack, RTL glyph flipping) |

## 3. Strengths to preserve (from the reference page + the 4 attached design shots)

| Strength | Where it shows in the rebuild |
|----------|-------------------------------|
| Dark monochrome foundation, near-black backgrounds | `#050505` base with layered radial atmosphere (Phase 4 tokens) |
| Glass surfaces on floating chrome (pill navbar, cards) | `.nav-shell`, `.card`, `.badge` — glass reserved for hierarchy, not everywhere |
| Oversized display typography | Space Grotesk at 48–84px hero scale (Phase 8) |
| Bento card rhythm | About / Expertise / Projects / Credentials grids (Phase 6) |
| Subtle single accent against neutral surfaces | Blue accent (`#3B82F6`) with restrained 5% usage for interaction and emphasis (Phase 4) |
| Spatial depth via soft glows, not neon | CSS aurora blobs + radial gradients, no WebGL/video (Phase 7) |
| Logo/trust strip pattern after hero | Capability trust strip + live profile links (Phase 16) |

## 4. Content gaps that MUST be filled (placeholders shipped)

| Data | Placeholder shipped | Where to replace |
|------|--------------------|------------------|
| Name / initials / location | `Your Name` / `YN` / `City, Country` | `src/data/profile.js` |
| Email / WhatsApp / GitHub / LinkedIn / domain | `your.email@example.com`, `000000000000`, `your-username`, `your-portfolio.example.com` | `src/data/profile.js` + `index.html` + `public/sitemap.xml` |
| CV file | button points to `public/cv.pdf` (add the real file) | drop `cv.pdf` into `public/` |
| Profile photo | monogram tile (no stock photo, per brief) | `src/assets/profile.jpg` + `src/data/profile.js` |
| Projects ×3 | `Project One/Two/Three` slots with guidance copy + `SAMPLE` badges | `src/data/projects.js` + i18n `projects.items.*` |
| Experience ×2 | `Company Name` slots + guidance bullets | `src/data/experience.js` + i18n `experience.items.*` |
| Education / certifications | generic slots + dashed "add credential" card | `src/data/certifications.js` + i18n `credentials.items.*` |
| Skills stack | brief's sanctioned example categories | trim to CV-supported items in `src/data/skills.js` |

> Copy that is **not** a placeholder: hero value proposition, focus areas, trust-strip items, section narratives — these are the capability statements sanctioned by the brief itself and make no factual claims about employers, clients or metrics.

## 5. QA summary of the rebuilt site (executed, not assumed)

| Check | Result |
|-------|--------|
| Production build (Vite 8 + React 19 + Tailwind 4) | ✅ passes; 157.3 KB gz JS, 9.2 KB gz CSS |
| Headings structure | ✅ 1 × h1, one h2 per section, no skips |
| Horizontal overflow @1440 / @375 | ✅ none (fixed a `truncate`-nowrap min-content bug found at 375px) |
| Mobile menu open/Escape-close + `aria-expanded` | ✅ verified in headless browser |
| Form validation (`aria-invalid`, `aria-describedby`) | ✅ 3 errors surfaced correctly on empty submit |
| Arabic RTL | ✅ `dir=rtl`, mirrored nav/hero/timeline, Arabic font stack, no overflow |
| Single-file preview opens from `file://` | ✅ verified |

---

## 6. Content migration audit (second pass)

| Item | Source | Status |
|------|--------|--------|
| Identity, contacts, WhatsApp prefill | live site meta + links | ✅ migrated |
| EN/AR copy (hero, about, skills, experience, projects, github, contact) | prerendered HTML + i18n tables in the site bundle | ✅ migrated verbatim |
| 8 projects (links, statuses, badges, tech) | live Projects section | ✅ migrated |
| 5 experience roles | live Experience timeline | ✅ migrated |
| Skills (5 groups) | live Skills section | ✅ migrated |
| Degree, award, 5 certifications | live About/Credentials | ✅ migrated |
| 6 public repos + update dates + AR descriptions | live GitHub section + bundle i18n | ✅ migrated |
| Profile portrait | live site asset (WebP 720×900) | ✅ downloaded into `src/assets/` |
| Contribution graph | `ghchart.rshah.org/8b5cf6/MohanadTawfik` | ✅ same source as live site |
| CV download | not present on the live site | ⚠️ `public/cv.pdf` left to the owner |
| Live GitHub stats | public GitHub REST API | ✅ integrated with 403 fallback (verified in sandbox) |
