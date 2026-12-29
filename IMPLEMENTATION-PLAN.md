# Implementation Plan — Flower Shop Website

Handoff for implementation sessions. Read `PROJECT-BRIEF.md`, `CONTENT.md`,
`DESIGN.md`, and `WEBSITE-LAUNCH-PLAYBOOK.md` first.

## Chosen stack: `Vite + React + TypeScript + plain CSS`

Reason: component-based bilingual UI with persisted theme/language state and an
interactive demo modal, while still building to static files for GitHub Pages.
No backend, no runtime API, no heavy animation libraries.

*Updated owner requirements for this build:*
- Three switchable color systems, the third being black + woody (`Noir & Wood`).
- A demo-mode modal to change color system, language, and demo mode live.
- Default language Persian (RTL), with full English (LTR) support.
- Confirmed Maps link and Instagram profile used as sources of store facts.

## Project structure

- `index.html` — title, meta, fonts, pre-hydration theme/language script
- `src/content/site.ts` — **single source of truth** for store facts, links, offerings
- `src/content/photos.ts` — **single central list** of all image paths
- `src/config/themes.ts` — the 3 color system definitions
- `src/i18n/strings.ts` — FA/EN UI strings
- `src/hooks/usePreferences.ts` — persisted theme/language/demo-mode + `<html>` attributes
- `src/components/` — Header, Hero, About, Gallery (with lightbox), Location,
  Contact, Footer, DemoModal, icons
- `src/styles/themes.css` — CSS variables for the 3 color systems
- `src/styles/global.css` — mobile-first, RTL-aware layout
- `public/photos/temp/` + `public/photos/CREDITS.md` — temporary CC0 photos + credits
- `public/og-image.jpg`, `public/favicon.svg`, `public/.nojekyll`
- `.github/workflows/deploy.yml` — GitHub Pages deployment

## Task list (completed)

1. [x] Confirm stack (Vite + React + TS + plain CSS)
2. [x] Scaffold project, `.gitignore`, `.nojekyll`
3. [x] Create central config files (`site.ts`, `photos.ts`, `CREDITS.md`)
4. [x] Build all page sections (Hero, About/offerings, Gallery + lightbox,
   Contact & socials, Location & hours, Footer, mobile action bar)
5. [x] Implement 3 color systems + demo-mode modal + FA/EN switching
6. [x] Design & assets (CC0 photos, favicon, og:image)
7. [x] Verify locally (`npm run build`, TypeScript, browser checks at 320px/desktop,
   RTL/LTR, theme switching, modal, links, alt text)
8. [x] Add GitHub Actions workflow + README commands

## Deployment (owner step)

The site was built in a local directory without a GitHub remote. To deploy:

1. `git init`, `git add -A`, `git commit -m "feat: Aramis Flower Shop site"`
2. Create a public repo on GitHub and push `main`.
3. Repo → Settings → Pages → Source: **GitHub Actions** (or let
   `configure-pages` enable it on the first workflow run).
4. Confirm the Action is green and the `github.io` preview loads.

Domain/DNS/HTTPS are **not** part of this step — follow
`WEBSITE-LAUNCH-PLAYBOOK.md` Phases 1–2 and 7–8 when the owner has a domain.

## Done-when (owner handoff)

- [x] Site builds locally with `npm run build`.
- [x] Three color systems including black + woody; demo-mode modal switches them live.
- [x] Persian default with full English translation and correct `lang`/`dir`.
- [x] All store facts come from one config file; unconfirmed channels hidden.
- [x] Temporary CC0 photos with credits, easy one-file replacement.
- [ ] Repository pushed and `github.io` preview live (requires owner's GitHub repo).
- [ ] Owner confirms remaining `TBD` items in `CONTENT.md` and provides real photos.
