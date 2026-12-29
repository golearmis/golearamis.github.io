# Design Direction — Flower Shop Website

## Mood
Warm, fresh, elegant, and local — like walking into a good flower shop. Avoid cold tech/corporate aesthetics and avoid loud "advertising product" copy (lesson from the CV site: let the real details speak; no hype numbers or slogans).

## Visual direction (implemented)
- **Layout:** mobile-first, single-page with clear sections; generous whitespace; large photo areas.
- **Three color systems** (`src/styles/themes.css`, selectable in the demo-mode modal):
  1. **باغ تازه / Fresh Garden (default):** cream `#faf8f4`, sage `#eef2e9`,
     botanical green `#3f6b4f`, soft rose `#c46b7a`, deep charcoal-green ink `#1f2a24`.
  2. **گل سرخ / Rose Blush:** ivory `#fdf7f4`, blush `#f7e5e4`,
     berry rose `#a64b62`, warm brass `#b48a5a`, plum ink `#2d1f26`.
  3. **مشکی و چوبی / Noir & Wood:** deep black `#12100e`, charcoal `#211b17`,
     walnut wood `#2c211a` / `#a9744f`, brass `#d1a97a`, ivory ink `#f3ece2`,
     plus a subtle walnut-grain texture on wood-accented surfaces.
- **Demo mode modal:** opens once per session on first visit and anytime from the
  header palette button. Lets the viewer switch color system, language, and
  demo-mode badge live, with a small preview card and a reset-to-defaults action.
  Choices persist in `localStorage`.
- **Typography:** Vazirmatn for Persian and body text; Cormorant Garamond for
  English display headings; comfortable line height for Persian.
- **Direction:** RTL by default for Persian (`lang="fa" dir="rtl"`), switches to
  LTR for English (`lang="en" dir="ltr"`), persisted in `localStorage`.

## Photo sourcing (design phase — TEMPORARY)
- Current temporary photos are **CC0 (public domain)** Unsplash floral photographs
  mirrored on Wikimedia Commons, resized to WebP and stored in `public/photos/temp/`.
- Every source URL, photographer, and license is recorded in `public/photos/CREDITS.md`.
- **Before launch, replace with the owner’s real store photos** using the checklist below.
- All image paths live in `src/content/photos.ts` so replacement is a one-file change.

### Photo slots
| Slot | Aspect / purpose | Current | Final |
|---|---|---|---|
| Hero | wide 16:9 / 3:2, hero bouquet or shop | CC0 Unsplash via Commons (`hero-florist-table.webp`) | `TBD` real photo |
| Gallery 1–8 | 4:3 / 1:1 / 3:4 grid of arrangements | CC0 Unsplash via Commons | `TBD` real photos |
| About / shop | 4:3 | CC0 Unsplash via Commons (`about-wood-table.webp`) | `TBD` real photo |
| og:image | 1200×630 social preview | generated from temporary hero photo | `TBD` final |

## “Replace with real photos” checklist (do later, on owner’s word)
- [ ] Owner provides real photo files and approves which ones to use.
- [ ] Move real photos into `public/photos/` with descriptive names (`hero.jpg`, `bouquet-1.jpg`, `storefront.jpg`).
- [ ] Update image references in code (keep one central list/map of images so this is a single edit).
- [ ] Remove `temp/` folder and temporary image credits.
- [ ] Resize/compress final photos and generate a 1200×630 `og:image`.
- [ ] Rebuild, verify all images load, and redeploy.

> **Implementation requirement:** keep photo paths in one central config/content file (e.g. `src/content/images.ts` or a single `photos` object) so swapping temp → real photos touches one file, not many components.

## Contact & social UI
- Put the **most useful action first** (usually Call or WhatsApp), in a sticky or prominent button on mobile.
- Every icon link must be a real `<a href>` with `target="_blank" rel="noopener noreferrer"` for external URLs; `tel:` / `wa.me` work directly.
- Use recognizable icons or labels for Instagram, Telegram, Rubika, Eitaa, Bale — **do not invent a link if it’s `TBD`**. Hide/disable unconfirmed channels until verified.
- Keep URLs from `CONTENT.md` as the single source of truth (central config), not hardcoded in many components.

## Location & hours
- Show the written address + nearby landmark in Persian (essential for local navigation).
- Provide a one-tap “Open in Maps” button (Google Maps / Neshan / Balad link from `CONTENT.md`), and optionally a map embed if the link/embed is available.
- Show opening hours clearly; mark Sunday/Friday differences accurately.

## Accessibility & basics
- Proper `lang="fa"` and `dir="rtl"` on `<html>`.
- Alt text on every meaningful image.
- Good contrast on buttons/text; tap targets ≥ 44px on mobile.
- Test at 320px wide, tablet, and desktop.
- `<title>`, meta description, favicon, and `og:image` set.

## What to avoid
- Fake claims, made-up numbers, or marketing slogans not confirmed by the owner.
- Guessing phone numbers, addresses, hours, or social handles.
- Publishing copyrighted Pinterest images as final site assets.
- Hardcoding contact info/social links in dozens of places.
