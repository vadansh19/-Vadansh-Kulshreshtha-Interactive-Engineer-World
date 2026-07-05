# 🚀 Deployment Guide

This project is a **static single-page app**. It builds to a plain `dist/` folder and needs **no server or backend**. Because assets use relative paths (`base: './'` in `vite.config.ts`), it runs from a domain root *or* any sub-path.

Prerequisites: **Node 18+** (built and tested on Node 20).

```bash
npm install
npm run build     # → dist/
npm run preview   # sanity-check the production build at http://localhost:4173
```

---

## Option A — Vercel (recommended, easiest)

1. Push this repo to GitHub/GitLab/Bitbucket.
2. Go to [vercel.com/new](https://vercel.com/new) and **Import** the repo.
3. Vercel auto-detects Vite. The included `vercel.json` already sets:
   - Build command: `npm run build`
   - Output directory: `dist`
   - SPA rewrite + long-term asset caching
4. Click **Deploy**. Done — you get a `*.vercel.app` URL (add a custom domain in project settings).

CLI alternative:

```bash
npm i -g vercel
vercel          # preview deploy
vercel --prod   # production deploy
```

---

## Option B — Netlify

1. Push the repo to a Git provider.
2. In Netlify → **Add new site → Import an existing project**, pick the repo.
3. The included `netlify.toml` sets build command `npm run build`, publish dir `dist`, the SPA redirect and asset caching. Just confirm and **Deploy**.

CLI alternative:

```bash
npm i -g netlify-cli
netlify deploy            # draft
netlify deploy --prod     # production (publishes ./dist)
```

Drag-and-drop alternative: run `npm run build` and drop the `dist/` folder onto [app.netlify.com/drop](https://app.netlify.com/drop).

---

## Option C — GitHub Pages (automated via Actions)

A workflow is included at `.github/workflows/deploy.yml`. It builds with the correct base path for **project pages** (`https://<user>.github.io/<repo>/`) and deploys on every push to `main`.

**One-time setup:**

1. Create a GitHub repo and push this project to the `main` branch.
2. In the repo: **Settings → Pages → Build and deployment → Source → GitHub Actions**.
3. Push to `main` (or run the workflow manually via **Actions → Deploy to GitHub Pages → Run workflow**).
4. The site publishes to `https://<user>.github.io/<repo>/`.

The workflow computes `VITE_BASE="/<repo>/"` automatically, so links and assets resolve correctly under the sub-path. If you deploy to a **user/organization page** (`<user>.github.io`) or a custom domain at the root, you can leave the base as `./` — it works either way.

> Manual GitHub Pages (no Actions): `npm run build`, then commit the `dist/` folder to a `gh-pages` branch (e.g. with the `gh-pages` npm package). The Actions route above is simpler and recommended.

---

## Custom base path (advanced)

`vite.config.ts` reads `VITE_BASE`:

```bash
# Build for a site served from https://example.com/portfolio/
VITE_BASE="/portfolio/" npm run build
```

Leave it unset to use `./` (relative), which is correct for Vercel, Netlify, GitHub user-pages and most sub-paths.

---

## Post-deploy checklist

- [ ] Update social links in `src/data/portfolio.ts` (the `// TODO(verify)` entries).
- [ ] Replace `public/resume/Vadansh_Resume.pdf` with your latest résumé.
- [ ] Update the canonical URL + Open Graph URLs in `index.html` and `public/sitemap.xml` / `public/robots.txt` to your real domain.
- [ ] (Optional) Add a real PNG/ICO favicon and a rasterized OG image if you want maximum compatibility (an SVG favicon + SVG OG card are provided and work in modern browsers).
