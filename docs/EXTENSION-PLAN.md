# Extension Plan — Catalog, Builder, WhatsApp Ordering & Local CMS

## Stage A findings
- Existing app: Vite 6 + React 19 + TS 5.8 + plain CSS, single-page informational site.
- Hash anchors `#about`, `#gallery`, `#location`, `#contact`; no router dependency.
- **No WhatsApp number exists** (`src/content/site.ts` → `whatsapp: null`, `CONTENT.md` → `TBD`).
  No number will be invented; one central setting (`src/data/settings.json`) will hold it,
  editable in the local CMS, and the ordering UI will explain when it is unset.
- Google Maps place provides name, address, coordinates, plus code, map link, and a signed
  static map image (`public/images/location/aramis-map.png`); no place photos/phone/hours.
- Three color systems + demo modal + FA/EN (`fa` default) are preserved unchanged.

## Page structure (hash routes, GitHub Pages safe)
| Route | Page | Notes |
|---|---|---|
| `#/` | Existing informational homepage | Unchanged sections + new nav links |
| `#/catalog` / `#/catalog/:category` | Product catalog | Category filters, search, photo grid |
| `#/product/:slug` | Product detail | Photo gallery + lightbox, customization, related, share |
| `#/builder` | Custom arrangement wizard | 4 steps, data-driven |
| `#/order` | WhatsApp order review | Name, optional delivery/instructions, message preview |
| `#/dev/cms` | Local CMS interface | Dev-only (`import.meta.env.DEV`), never in prod bundle |

Hash routes starting with `#/` do not collide with existing `#about`-style anchors,
and relative `./assets/...` paths keep working on any GitHub Pages subdirectory,
including direct navigation and refresh of nested routes.

## Component architecture
- `src/hooks/useHashRoute.ts` — minimal hash router.
- `src/services/contentRepository.ts` — async/sync data-access facade over JSON;
  UI imports only this facade so a future API/DB migration does not touch UI components.
- `src/services/whatsappOrder.ts` — pure message builder + `wa.me` URL encoder;
  reads the single WhatsApp number from `settings.json`.
- `src/context/OrderContext.tsx` — single-order draft (product OR custom), persisted in
  `sessionStorage`; no cart.
- Reusable `src/components/Lightbox.tsx` extracted from existing `Gallery.tsx`.
- New pages/components: `CatalogPage`, `ProductCard`, `ProductDetailPage`,
  `BuilderPage`, `OrderPage`, `ShareRow`, `CmsPage` (dev-only lazy-loaded).
- New strings appended to `src/i18n/strings.ts` in both FA and EN.

## Data models (`src/data/*.json`, typed in `src/types/catalog.ts`)
- `categories.json`: `{ id, slug, name: {fa,en}, description: {fa,en}, image }`
  — 5 required categories: ready-made bouquets, flower boxes, indoor plants,
  gift arrangements, custom arrangements (no individual-flowers category).
- `products.json`: `{ id, slug, categoryId, name, shortDescription, description,
  mainImage, images[], tags[], customizationInstructions?, relatedProductIds[], sample? }`
  — no prices, no stock. Starter entries are flagged `sample: true` and visually
  labeled as design samples until the owner replaces them via CMS.
- `wizard.json`: `{ flowers: [{id, slug, name, image, sample?}],
  wrappings: [{id, slug, name, description, image, sample?}],
  decorations: [{id, slug, name, description, image, sample?}] }` — fully data-driven.
- `settings.json`: `{ whatsappNumber: "", storeName: {fa,en}, instagramUrl, mapsUrl }`
  — single source for the WhatsApp number (currently empty, not fabricated).

## Asset directory organization
```
public/images/
  products/        product_<slug>.<ext>
  categories/      category_<slug>.<ext>
  wizard/flowers/  wizard_flower_<slug>.<ext>
  wizard/wrappings/ wizard_wrapping_<slug>.<ext>
  wizard/decorations/ wizard_decoration_<slug>.<ext>
  location/        aramis-map.png   (real Google Maps static map image)
```
Most catalog/category imagery and all informational photos are now **real store
photos** from the shop's Google Maps listing + Instagram (see
`public/photos/CREDITS.md`); wizard images are subject-verified Wikimedia
Commons photos. Remaining placeholders (plants, pastel box) are badged
«نمونهٔ طراحی» and replaceable via CMS while preserving filenames. The old
`public/photos/temp/` Unsplash placeholders were archived to
`assets-src/temp-photos/`; informational pages now use `public/photos/store/`
via `src/content/photos.ts`.

## Wizard flow
1. Flowers: photo cards, name, `− / +` quantity controls, selected count, no min/max.
2. Wrapping: photo options + description, single choice.
3. Decorations: multi-select photo options + optional free-text instructions.
4. Review: full summary, Back to any step, "Continue to WhatsApp order".
Selections persist across steps and page reloads in `sessionStorage`.

## WhatsApp message generation
Exact required English intro, then order type, product name (if applicable),
flowers & quantities, wrapping, decorations, customization requests, customer
name, optional delivery info, optional additional instructions, and `Thank you!`.
Original product and requested modifications are shown in separate labeled sections.
`encodeURIComponent` on the full message; explicit click only; preview shown first.
Single-number config in `settings.json`; empty ⇒ button disabled with clear notice.

## Local CMS architecture
- `cms/server.mjs` — dependency-free Node HTTP server bound strictly to `127.0.0.1:4175`.
- Whitelisted directories: `src/data/*.json`, `public/images/{products,categories,wizard/*}`.
- Path validation: resolve + realpath containment check, reject `..`, absolute paths,
  null bytes, symlink escapes; allowed extensions `.json`, `.jpg/.jpeg/.png/.webp`;
  10 MB body limit; no auth/cloud DB; never started by production build.
- `cms/ui.html` + `cms/ui.js` + `cms/ui.css` — vanilla admin UI with tabs for each
  data file, bilingual fields, add/edit/delete, image upload/replace with preview before
  save, predictable filename generation, and validation feedback.
- Vite dev server proxies `/api` to the local CMS when running `npm run dev`.
- No automatic git commits/pushes — owner reviews `git diff`, commits, pushes.

## Potential conflicts & resolutions
1. **Missing WhatsApp number** → central empty setting, CMS-editable, no invented value.
2. **Hash anchors vs hash routes** → routes use `#/` prefix; anchors unchanged.
3. **Sticky mobile bar** → body already reserves bottom space; catalog/builder content uses
   bottom padding so nothing is covered.
4. **Duplicate lightbox logic** → extract `Lightbox.tsx`, reuse in Gallery + Product detail.
5. **Demo modal first-visit pop-up** → unchanged, once per session, dismissible.
6. **Static JSON vs future API** → all UI reads through `contentRepository.ts`.

## Deployment
`base: './'` kept; hash routing guarantees direct nested routes & refresh work on GitHub
Pages; `dist/` excludes CMS server/UI; `.github/workflows/deploy.yml` unchanged.
