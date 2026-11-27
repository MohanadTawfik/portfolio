# Deployment Guide

The build output (`dist/`) is a fully static site — any static host works. Three recipes below.

## 0. Before you deploy (5-minute checklist)

1. All content is already real (sourced from the live portfolio) — see
   [MAINTENANCE.md](MAINTENANCE.md) for where everything lives.
2. Put your CV at `public/cv.pdf` — the hero "Download CV" button links there
   (the only remaining content TODO).
3. The real domain **`mohanadtawfik.lovable.app`** is already set in `index.html`
   (canonical, OG/Twitter, JSON-LD), `public/robots.txt`, `public/sitemap.xml` and
   `src/data/profile.js → siteUrl`. If you move to a custom domain later, update
   those same four places.
4. `npm run build` and test `dist/` locally: `npm run preview`.

## 1. Vercel (recommended — zero config)

**Via dashboard**
1. Push this folder to a GitHub/GitLab repo.
2. vercel.com → *Add New Project* → import the repo.
3. Vercel auto-detects **Vite**. Confirm: Framework `Vite`, Build `npm run build`, Output `dist`.
4. Deploy. Add your custom domain under *Settings → Domains*.

**Via CLI**: `npm i -g vercel && vercel --prod`

## 2. Netlify

**Via dashboard**
1. Push the repo, then *Add new site → Import an existing project*.
2. Build command `npm run build`, publish directory `dist`.
3. Deploy. Add domain under *Domain management*.

**Via CLI**: `npm i -g netlify-cli && netlify deploy --build --prod`

**Bonus — serverless form:** Netlify Forms needs no endpoint. Add `data-netlify="true"` and `name="contact"` to the `<form>` in `src/components/contact/Contact.jsx` and leave `FORM_ENDPOINT = ""` replaced by a `fetch("/", …)` urlencoded POST (see MAINTENANCE.md §Contact form). Spam filtering is built in; keep the honeypot.

## 3. GitHub Pages (project site, e.g. `user.github.io/portfolio`)

1. In `vite.config.js` the base is already `./` (relative), so no base change is needed.
2. Build and publish with GitHub Actions — create `.github/workflows/deploy.yml`:

```yaml
name: Deploy
on:
  push:
    branches: [main]
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: npm }
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with: { path: dist }
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

3. Repo *Settings → Pages → Build and deployment → Source: **GitHub Actions***.
4. For a **user site** (`user.github.io` root repo), everything works the same.

> SPA routing note: this is a single-page site with hash anchors (`/#about`), so no 404-rewrite rule is required on any host.

## 4. Post-deploy security & SEO hardening

**Security headers** — static hosts can't set headers from the app, so:

- **Netlify** — create `public/_headers` (copied into `dist/`):
  ```
  /*
    X-Content-Type-Options: nosniff
    X-Frame-Options: DENY
    Referrer-Policy: strict-origin-when-cross-origin
    Permissions-Policy: camera=(), microphone=(), geolocation=()
  ```
- **Vercel** — create `vercel.json`:
  ```json
  {
    "headers": [{
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" }
      ]
    }]
  }
  ```
- A `Content-Security-Policy` header is possible but must whitelist `fonts.googleapis.com` / `fonts.gstatic.com` (styles + fonts). Example:
  `default-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; script-src 'self'; connect-src 'self'`

**SEO follow-ups after the domain is live**
- Submit the sitemap in Google Search Console & Bing Webmaster Tools.
- Verify the rendered page with Google's *URL Inspection* (SPA: confirm meta present).
- Optional but recommended for crawlers without JS: add a prerender step (e.g. `vite-react-ssg` or a Netlify prerender plugin) later — metadata is already complete in `index.html`.

## 5. Self-contained portable preview

`npm run build:single` produces `dist/index.html` (~560 KB) with CSS+JS inlined — opens from a double-click (`file://`) and can be emailed or dropped on any host as one file. Use it for reviews; use the normal `dist/` for production.
