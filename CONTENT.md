# Content Reference — Flower Shop Website

All store-specific facts live here and are wired into the site through
`src/content/site.ts` (single source of truth). **Everything in `TBD` is a
placeholder** — do not invent real details or publish guesses. When the owner
provides the real info, update this file first, then `src/content/site.ts`.

## 1. Store identity

| Field | Value |
|---|---|
| Store name (Persian) | `گلفروشی آرامیس` *(confirmed via Google Maps place)* |
| Store name (English / Latin) | `Aramis Flower Shop` *(English rendering of the Persian name)* |
| Branch | `گل آرامیس/شعبه والی` / `Aramis Flowers / Vali Branch` *(owner-provided)* |
| Slogan | `💐از دل گل‌ها، عشق هدیه بده` / `💐 Give love from the heart of flowers` *(owner-provided)* |
| Short tagline / one-liner | `از دل گل‌ها، عشق هدیه بده` / `Give love from the heart of flowers` |
| Short description (2–3 sentences) | In `src/content/site.ts` — based on owner-provided branch details |
| Logo (file, if available) | `TBD` (site currently uses a custom floral SVG mark) |
| Brand colors (if specified) | `TBD` — site ships with 3 switchable color systems (see `DESIGN.md`) |

## 2. Offerings

- [x] Bouquets / دسته گل
- [x] Flower boxes / باکس گل
- [x] Wedding & event arrangements / گل‌آرایی مراسم
- [x] Preserved roses & bonsai / رز جاویدان و بونسای *(owner-provided)*
- [x] Fast delivery in Ardabil / ارسال فوری در اردبیل *(owner-provided)*
- [ ] Pickup in store / تحویل حضوری — `TBD`

## 3. Contact ways

| Channel | Value | Link format |
|---|---|---|
| Phone / WhatsApp | `09906047480` (امیری) | `tel:+989906047480`, `https://wa.me/989906047480` |
| Instagram DM | `https://www.instagram.com/gole.aramis.ard` (`@gole.aramis.ard`) | confirmed |
| Telegram | direct URL `https://t.me/hosseinamiri81` (`hosseinamiri81`, owner-provided Dec 2026) | `#/order` button opens the shop's chat directly and copies the prepared message |

> The single number lives in `src/data/settings.json` (`whatsappNumber`) and is derived into the local display format, `tel:` link, and `wa.me` link. Store slogans and contact person live in `src/content/site.ts`.

## 4. Social media

| Platform | URL / handle | Notes |
|---|---|---|
| Instagram | `https://www.instagram.com/gole.aramis.ard` (`@gole.aramis.ard`) | Confirmed by owner |
| WhatsApp | `https://wa.me/989906047480` | Owner-provided number |
| Telegram | `https://t.me/hosseinamiri81` | Owner-provided; `telegramUrl` in `settings.json` |
| Rubika | `TBD` | hidden until confirmed |
| Eitaa | `TBD` | hidden until confirmed |
| Bale | `TBD` | hidden until confirmed |

> **Note on Iranian social links:** Rubika/Eitaa/Bale links sometimes don’t open cleanly from desktop browsers or outside Iran. Show the handle in text alongside the button so users can copy it (already implemented for Instagram).

## 5. Location

| Field | Value |
|---|---|
| Branch | `گل آرامیس/شعبه والی` |
| Street address (Persian) | `📍 اردبیل | خیابان والی` *(owner-provided)* |
| City | اردبیل |
| Nearby landmark | `TBD` |
| Google Maps share link | `https://maps.app.goo.gl/SgHmWy28WjLvByEb7` *(confirmed by owner)* |
| Google Maps place ID | `ChIJH2BV87OXGEAR2IrF0WYBIM8` |
| Neshan / Balad link (optional) | `TBD` |
| Vali Street coordinates | `TBD` — the embedded map currently searches by address text (`گلفروشی آرامیس، اردبیل، خیابان والی`) and the share link still points to the earlier confirmed Aramis place; update both once the owner sends a Vali-branch pin |
| Parking / access note | `TBD` |

## 6. Opening hours

Owner-provided (Dec 2026): **09:00 to 22:00**. The site shows
«همه‌روزه از ۹ صبح تا ۱۰ شب» / “Open daily, 9 AM – 10 PM”
(`src/content/site.ts` → `site.hours`).

| Day | Hours |
|---|---|
| Every day | 09:00 – 22:00 (owner-provided; holiday exceptions unknown — confirm if any) |

> Google Maps does not list hours for this place, so the value above comes
> directly from the owner rather than a listing.

## 7. Photos

**Current state (Dec 2026):** the site uses **real store photos sourced
Instagram-first** — every photo is a high-resolution frame extracted from one
of the shop's own Instagram reels
([@gole.aramis.ard](https://www.instagram.com/gole.aramis.ard/)), per the
owner's direction (Instagram preferred over Google Maps). Files were
downloaded locally (CDN links expire) and converted to WebP:

- Hero: a decorative **dark-floral background from Wikimedia Commons (CC0)** —
  the owner asked for an internet “dark moody florals” photo instead of a shop
  photo (their pick: *Flowers with dark foliage*, credited in
  `public/photos/CREDITS.md`). About and the 17-photo gallery:
  `public/photos/store/`, paths in `src/content/photos.ts`.
- About photo: a frame from the Dec 22 hamper/bouquet reel — the owner asked
  for the `gallery-04` image here, so the about slot shows the **full
  native-resolution reel frame** (`about-hamper.webp`, 1080×1920, uncropped)
  and the about frame has no forced aspect ratio. `gallery-04` keeps the 3:4
  crop of the same frame.
- All 6 real products and 4 real categories: sharp 900×1600 frames from the
  same reels, overwritten in place under `public/images/products/` and
  `public/images/categories/` (JSON paths unchanged).
- The social preview `public/og-image.jpg` is a 1200×630 crop of the hero
  background photo.
- The old Unsplash placeholders are archived (out of the build) in
  `assets-src/temp-photos/`; the retired Google Maps photos are no longer
  referenced anywhere.

**Still placeholder (clearly badged «نمونهٔ طراحی» on the site):** the pastel
flower box and both plant products, the indoor-plants category, and the
greeting-card & matte-white wizard swatches. No matching real photo exists in
the shop's public posts yet. The other 14 wizard images use subject-verified
Wikimedia Commons photos (filename states the subject); their credits live in
`public/images/CREDITS.md`.

Owner-supplied photos can replace any remaining placeholder by overwriting the
file at the same path (JSON stays unchanged) or via the local CMS image
replacement (also preserves filenames).

Still nice to have from the owner (not mandatory):

- [ ] A real flower-box photo (to replace the reused image on `category_flower_boxes`)
- [ ] Real plant photos (or remove the indoor-plants category)
- [ ] Team / florist at work (optional)
- [ ] Delivery packaging (optional)

## 8. Legal / metadata

| Field | Value |
|---|---|
| Business license / registration note (if shown) | `TBD` |
| Copyright line | `© 2026 گلفروشی آرامیس — all rights reserved` |
| Domain name (when bought) | `TBD` |
| SEO title | `گلفروشی آرامیس \| اردبیل` |
| SEO description | Set in `index.html` and updated per language in `src/hooks/usePreferences.ts` |
| Social preview image (`og:image`) | `public/og-image.jpg` (1200×630 crop of the hero reel frame) |

## 9. Owner confirmation status

- [x] Store identity + Vali branch confirmed (owner-provided)
- [x] Instagram link confirmed (owner-provided)
- [x] Address (`📍 اردبیل | خیابان والی`) and map link confirmed (owner-provided)
- [x] Phone / WhatsApp number `09906047480` (امیری) provided (tested by calling: pending)
- [x] Telegram direct URL `https://t.me/hosseinamiri81` confirmed (owner-provided)
- [x] Opening hours confirmed: daily 09:00–22:00 (owner-provided)
- [x] Map coordinates confirmed correct (owner, Dec 2026)
- [ ] Catalog / wizard sample content approved
- [x] Real photos sourced from the shop's Google Maps listing + Instagram
      (placement mapping reviewed and approved on a visual contact sheet) —
      permission for any reviewer-submitted Maps photo should still be
      confirmed by the owner
- [ ] Real owner photos for the remaining placeholders (plants, pastel box, wizard)

## 10. Catalog & wizard content

Categories, products, and wizard entries in `src/data/*.json` are written in
Persian-first bilingual form. **6 of 9 products and all 5 category pages now
show real shop photos** (from Instagram/Maps) with honest copy describing them
as the shop's work — no invented composition, prices, or availability. The
remaining products (pastel flower box, two plant entries) and the wizard
offerings are still **design samples** flagged `sample: true` and badged
«نمونهٔ طراحی» until the owner confirms the real product lines.

| File | Contents |
|---|---|
| `src/data/categories.json` | 5 categories: ready-made bouquets, flower boxes, indoor plants, gift arrangements, custom arrangements |
| `src/data/products.json` | 9 products (6 with real photos, 3 still badged samples) |
| `src/data/wizard.json` | 8 flowers, 4 wrappings, 4 decorations for the builder |
| `src/data/settings.json` | WhatsApp number (`989906047480`), store name, Instagram, optional Telegram & Maps URLs |

Editing rules:

- Persian (`fa`) is the default language; English (`en`) must always accompany it.
- Product photos come from the shop's public Instagram/Maps listings; sources are
  recorded in `public/photos/CREDITS.md`. Only images still badged «نمونهٔ طراحی»
  await owner-provided replacements.
- The verified Google Maps location uses `public/images/location/aramis-map.png`
  (generated from the confirmed place ID) — do not replace it with a made-up map.
- The WhatsApp ordering number (`989906047480`, provided by the owner; call test
  still pending) lives in `src/data/settings.json`. If it changes, update it in
  the CMS Settings tab or directly in that file (digits only, with country code).

