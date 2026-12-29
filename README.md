# گلفروشی آرامیس — Aramis Flower Shop

A static, bilingual (Persian-first, RTL / English LTR) introduction and ordering website for **گلفروشی آرامیس** in Ardabil, Iran.

The site showcases the shop's identity (گل آرامیس/شعبه والی), photo gallery, location, and messaging channels, plus a product catalog, custom bouquet builder, and prepared-message ordering. It is built as a **pure static site** — no backend, database, cart, payments, or external auth — and works when deployed to a GitHub Pages subdirectory.

> **Real store photos:** the site's photos are the shop's own Instagram reels
> ([@gole.aramis.ard](https://www.instagram.com/gole.aramis.ard/)) —
> high-resolution frames, Instagram-first per the owner. The homepage hero
> background is a decorative CC0 Wikimedia Commons photo (owner's choice). See
> [`public/photos/CREDITS.md`](public/photos/CREDITS.md). A few catalog
> entries without a matching real photo (plants, pastel flower box, wizard
> options) remain placeholder images marked with a visible **Design sample**
> badge. No prices, stock counts, or fabricated product details are shown.
>
> **Ordering channels:** WhatsApp (`09906047480`, امیری), Telegram (`t.me/hosseinamiri81`), and Instagram. The prepared message is never sent automatically — the visitor reviews it and explicitly opens their chosen channel.

---

## Quick start

```bash
npm install
npm run dev
```

Open the URL Vite prints (default `http://localhost:5173`).

```bash
npm run typecheck   # TypeScript check only
npm run build       # typecheck + production build to dist/
npm run preview     # preview dist/ locally
```

Stack: **Vite 6 + React 19 + TypeScript 5.8 + plain CSS**, no router or UI library.

---

## Features

- **Three color systems** selectable via the demo modal: `garden` (default), `blush`, and `noir` (black + woody accents). Selection persists in `localStorage`.
- **FA / EN** with automatic `dir="rtl"` / `dir="ltr"` switching and full bilingual content.
- **Demo mode** modal shown once per browser session; reopen any time from the header palette button.
- **Product catalog** (`#/catalog`, `#/catalog/:category`): 5 categories, filtering, Persian/English search, product detail pages, image galleries + lightbox, related products, social sharing, and customization free text.
- **Custom bouquet builder** (`#/builder`): 4 data-driven steps (flowers with `−/+` quantities, wrapping, decorations + free text, review), progress indicator, back navigation, persistent selections. Adding a flower is a JSON edit — no React code changes.
- **Prepared-message ordering** (`#/order`): explicit click with message preview, exact fixed opening/closing lines, safe URL encoding, WhatsApp direct link + Telegram and Instagram alongside, required customer name + mobile + delivery choice/address, no cart or checkout.
- **Local-only CMS** (development): `npm run cms` runs a `127.0.0.1` service for editing content JSON and replacing images with preview-before-save. Excluded from production builds.

### Routes (hash-based)

Hash routes work on GitHub Pages subdirectories and on direct navigation/refresh without server rewrites, and do not collide with existing `#about`, `#gallery`, `#location`, `#contact` anchors.

| Hash | Page |
| --- | --- |
| `#/` | Home (hero, about, gallery, map, contact) |
| `#/catalog` | All products |
| `#/catalog/:category` | Category-filtered catalog (`:category` is a category slug) |
| `#/product/:slug` | Product detail |
| `#/builder` | Custom bouquet wizard |
| `#/order` | Order message preview & channel submit (WhatsApp / Telegram / Instagram) |
| `#/dev/cms` | Dev-only iframe to the local CMS (not in production bundle) |

---

## Content structure

All editable content lives in two places:

```
src/data/
  categories.json     # catalog categories
  products.json       # catalog products
  wizard.json         # flowers, wrappings, decorations for the builder
  settings.json       # WhatsApp number, store name, Instagram, Telegram & Maps URLs
public/images/
  products/           # product main + additional photos
  categories/         # category cover photos
  wizard/
    flowers/          # individual flower photos (builder only)
    wrappings/        # wrapping photos
    decorations/      # decoration photos
  location/
    aramis-map.png    # verified Google Maps static map image
  CREDITS.md          # photo provenance and license notes
cms/
  server.mjs          # localhost-only HTTP service
  validate.mjs        # schema validation
  ui.html, ui.js, ui.css
```

`src/services/contentRepository.ts` is the single facade through which the UI reads this data, so a future API/database migration does not require UI changes.

### Schemas

All localized text fields are objects with required non-empty `fa` and `en` strings. IDs use lowercase letters, digits, `_` or `-`; slugs use lowercase letters, digits and `-`.

**`categories.json`** — array of:

```json
{
  "id": "ready-bouquets",
  "slug": "ready-bouquets",
  "name": { "fa": "دسته‌های آماده", "en": "Ready-made bouquets" },
  "description": { "fa": "…", "en": "…" },
  "image": "./images/categories/category_ready_bouquets.webp"
}
```

**`products.json`** — array of:

```json
{
  "id": "peony-garden",
  "slug": "peony-garden-bouquet",
  "categoryId": "ready-bouquets",
  "name": { "fa": "…", "en": "…" },
  "shortDescription": { "fa": "…", "en": "…" },
  "description": { "fa": "…", "en": "…" },
  "mainImage": "./images/products/product_peony_bouquet.webp",
  "images": [
    "./images/products/product_peony_bouquet.webp"
  ],
  "tags": ["bouquet", "peony"],
  "customizationInstructions": { "fa": "…", "en": "…" },
  "relatedProductIds": ["blush-box"],
  "sample": true
}
```

- No price, stock, or availability fields exist by design.
- `mainImage` must also appear in `images`; the first image is used on cards and in the lightbox.
- `customizationInstructions` and `relatedProductIds` are optional.
- `sample: true` displays a "Design sample / نمونهٔ طراحی" badge.
- Individual flowers are **not** a storefront category; they live only in `wizard.json`.

**`wizard.json`** — object with `flowers`, `wrappings`, `decorations` arrays. Each entry:

```json
{
  "id": "red_rose",
  "slug": "red-rose",
  "name": { "fa": "رز سرخ", "en": "Red rose" },
  "description": { "fa": "…", "en": "…" },
  "image": "./images/wizard/flowers/wizard_flower_red_rose.webp",
  "sample": true
}
```

**`settings.json`**:

```json
{
  "whatsappNumber": "989906047480",
  "storeName": { "fa": "گلفروشی آرامیس", "en": "Aramis Flower Shop" },
  "instagramUrl": "https://www.instagram.com/gole.aramis.ard",
  "telegramUrl": "https://t.me/hosseinamiri81",
  "mapsUrl": "https://maps.app.goo.gl/SgHmWy28WjLvByEb7"
}
```

`whatsappNumber` is the **single central phone/WhatsApp configuration** (digits only, country code included). It drives `https://wa.me/...`, `tel:+...`, the local display number `09906047480`, and `#/order`. `telegramUrl` is optional: when empty, the Telegram button copies the prepared message and opens Telegram's share dialog; when set to the shop's Telegram link, it opens that link directly.

### Image conventions

- Paths in JSON are **relative to `public/`**, starting with `./images/...`. Vite's `base: './'` makes them work on GitHub Pages at any subpath.
- Supported extensions: `.webp`, `.jpg`, `.jpeg`, `.png` (WebP recommended).
- Use predictable filenames: `product_<slug>.webp`, `product_<slug>_2.webp`, `category_<slug>.webp`, `wizard_flower_<slug>.webp`, `wizard_wrapping_<slug>.webp`, `wizard_decoration_<slug>.webp`.
- Keep photo provenance up to date in `public/photos/CREDITS.md` and
  `public/images/CREDITS.md` when replacing photos.
- Shop-identifying static content (brand text, verified map, gallery, Instagram, contact) stays in `src/content/site.ts` and `public/photos/`.

---

## Manual editing (without the CMS)

1. Copy your image into the matching `public/images/...` directory using a predictable filename.
2. Add or update the JSON entry in `src/data/*.json` with both `fa` and `en` text and a `./images/...` path.
3. Run `npm run build` to validate TypeScript and generate `dist/`.
4. Commit the JSON and image files together.

**To add a new wizard flower:** copy the image into `public/images/wizard/flowers/`, append an object to `wizard.json → flowers`, and build. The wizard discovers options from JSON — no React component change is needed.

**To replace a product photo:** overwrite the file at the same path in `public/images/products/`. The filename in JSON stays unchanged; rebuild to update `dist/`.

---

## Local CMS workflow (development only)

The CMS is a plain Node HTTP service bound to `127.0.0.1:4175` — no external database, cloud auth, production file-writing API, or git automation. It reads/writes only `src/data/*.json` and the approved `public/images/` directories, with path-traversal and symlink-escape checks, schema validation before every save, and image preview before saving.

```bash
# Terminal 1 — start the local CMS service
npm run cms

# Terminal 2 — start Vite dev server (proxies /api and /cms)
npm run dev
```

Then open `http://localhost:5173/#/dev/cms` (dev-only nav link) or `http://127.0.0.1:4175/` directly. Vite HMR immediately reflects saved JSON edits.

- **Add / edit / delete** products, categories, wizard flowers, wrappings, decorations, and settings.
- **Upload or replace** an image: choose a file to preview it before saving; replacing an existing item keeps its filename and writes only the image bytes in the same approved directory. New files get predictable prefixed names.
- **Update contact settings** in the Settings tab: WhatsApp number (digits only, country code included) and optional direct Telegram URL.
- **After saving:** review `git status` / `git diff`, then commit and push manually. The CMS never commits, pushes, or deploys.

To verify the CMS API directly:

```bash
curl http://127.0.0.1:4175/api/health
curl http://127.0.0.1:4175/api/data
```

---

## WhatsApp message format

Ordering is an explicit click only, from `#/order`, after reviewing the exact message. It opens `https://wa.me/<digits>?text=<encoded message>` using `encodeURIComponent`, so Persian text, newlines, and symbols are safe.

The message always begins with:

```text
🌸 Hello! I found your flower shop through your website and would like to place an order.

This order was prepared using your website's order builder.
```

and ends with `Thank you!`. It includes the order type (catalog product or custom arrangement), product name, selected flowers and quantities, wrapping, decorations, free-text customization requests (clearly labeled as modifications to the original product), customer name, required Iranian mobile number (`09XXXXXXXXX`, Persian/Arabic digits normalized to ASCII), delivery method (`مراجعه حضوری` first, `ارسال` second), destination address when `ارسال` is chosen, and optional notes. Required fields are enforced on all send channels. There is no cart, payment, checkout API, or order database.

The message builder lives in `src/services/whatsappOrder.ts`; the central number is read from `src/data/settings.json` via `src/services/contentRepository.ts`.

---

## Git & GitHub Pages deploy

This working tree is not yet a git repository. To publish:

```bash
git init
git add .
git commit -m "Build Aramis Flower Shop static site"
git branch -M main
git remote add origin https://github.com/<owner>/<repo>.git
git push -u origin main
```

`.github/workflows/deploy.yml` builds with `base: './'` and publishes `dist/` to GitHub Pages. `cms/` is never bundled into `dist/`, and no server runs in production.

---

## Documentation

- [`CONTENT.md`](CONTENT.md) — editorial content and photo guidance
- [`DESIGN.md`](DESIGN.md) — color systems and visual direction
- [`docs/EXTENSION-PLAN.md`](docs/EXTENSION-PLAN.md) — catalog, wizard, WhatsApp, and CMS extension plan
- [`public/photos/CREDITS.md`](public/photos/CREDITS.md) — real store photo provenance
- [`public/images/CREDITS.md`](public/images/CREDITS.md) — catalog & wizard image credits
