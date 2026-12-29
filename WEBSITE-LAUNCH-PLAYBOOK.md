# Website Launch Playbook

A step-by-step guide to take a small website from idea to live URL — based on a real launch (a personal CV site) and written so you can repeat it for other projects: a personal portfolio, a blog, or a simple introduction website for a local store.

This guide assumes you are a first-timer. Read it in order. Each phase ends with a “done when” checkpoint so you know you can move on.

---

## How to use this guide

- **Pick the path that matches your project** (see Phase 0). The DNS + domain + deployment steps are the same for all of them; only the site content changes.
- **Keep a small notes file** while you work (domain name, registrar login, DNS panel login, GitHub repo URL, the exact records you added). Future-you will thank you.
- **Commands shown** are examples. Replace placeholders like `YOURDOMAIN.ir`, `YOURUSER`, and `YOUR-REPO`.
- **Never paste secrets into chat, screenshots, or git.** Passwords, API tokens, and private keys stay out of the repository.

---

## Phase 0 — Define the site (before touching any tool)

Decide these first; they determine every later choice.

| Question | Examples |
|---|---|
| Who is it for? | A person (CV/portfolio), a local store (intro + contact + map), a blog (posts over time) |
| What pages/sections? | CV: hero, about, experience, contact. Store: name, what you sell, photos, hours, address, phone/WhatsApp, map. Blog: home, post list, post page, about |
| What language(s)? | Single language, or bilingual (e.g. English + Persian/RTL) |
| What content is ready now? | Text, photos, logo, PDF, prices/hours, social links |
| How often will it change? | Rarely (CV/store info) → static site is perfect. Often (blog/news) → use a blog-friendly setup |
| Do you need a backend? | Contact form, bookings, payments, comments → needs a service. A simple intro site usually does **not** |

**Recommended default (works for CV / store intro / simple blog):** a **static website** (plain files: HTML/CSS/JS). It’s fast, free to host, secure, and easy to maintain.

**Done when:** you can describe the site in one sentence, e.g. “A one-page introduction site for my local bakery with photos, menu, hours, and a WhatsApp button.”

---

## Phase 1 — Get a domain

A domain is the address people type (e.g. `gholizadegan.ir`). You rent it yearly from a registrar.

### 1.1 Choose a name
- Short, easy to spell, easy to say out loud.
- Prefer the obvious name: `storename.ir`, `yourname.ir`.
- Avoid hyphens and numbers unless necessary.

### 1.2 Choose an extension (TLD)
- **`.ir`** — Iranian national domain (good local trust; managed via nic.ir). Use this when your audience is in Iran.
- **`.com`** — global default.
- You can buy more than one later; start with one.

### 1.3 Buy it (example: `.ir` via nic.ir)
1. Create an account on the registry/registrar (for `.ir`: `https://nic.ir`).
2. Search the name and confirm it’s available.
3. Complete the purchase/registration. Keep the receipt and the renewal date.
4. In the domain’s settings, find the **nameserver (NS)** settings — you’ll change these in Phase 2.

> **Note:** Buying the domain and “making it point to your site” are different steps. After purchase the domain exists, but it won’t show your site until DNS is configured (Phase 2/7).

**Done when:** the domain is yours (you can see it in your registrar account) and you know where its nameserver settings are.

---

## Phase 2 — Set up DNS

DNS is the phonebook of the internet: it tells browsers which server hosts your domain.

### 2.1 Two places, two jobs (important)
- **Registrar panel (e.g. nic.ir)** — sets *which nameservers* are authoritative for the domain (delegation). For nic.ir this is the “سامانهٔ نام دامنه (DNS) / کارگزاری نام” area.
- **DNS host panel (e.g. Hostino free DNS)** — holds the *actual records* (A, CNAME, TXT). You edit records here.

You point the registrar at the DNS host’s nameservers, then you create records at the DNS host. (Some registrars also host DNS themselves; then both jobs are in one place.)

### 2.2 The nic.ir + Hostino flow (the one we used)
1. Create a free DNS zone for your domain in Hostino (`https://hostino.com` → DNS hosting) and note Hostino’s nameservers, e.g.:
   - `ir.hostinodns.com` (85.133.193.157)
   - `irdns.hostino.cloud` (188.40.234.59)
   - `eudns.hostino.cloud`
   - `eu.hostinodns.com`
2. In nic.ir → دامنه‌ها → دامنه‌های من → your domain → **سامانهٔ نام دامنه (DNS)** → **ویرایش ردیف‌های کارگزاری نام و میزبانی دامنه**: enter the 4 nameservers (put the IP in the “آی‌پی کارگزار” field only if nic.ir asks; for the Iranian ones above we did). Save.
3. Wait for nic.ir to confirm (you’ll get an email like “تغییرات کارگزارهای نام دامنه ... اعمال شد”). You can also verify with:
   ```bash
   whois -h whois.nic.ir YOURDOMAIN.ir | grep nserver
   ```

### 2.3 The records you will need (GitHub Pages example)

Create these in the **DNS host panel** (Hostino) for the zone:

| Type | Name / Host | Value | TTL | Purpose |
|---|---|---|---|---|
| A | `@` | `185.199.108.153` | 3600 | apex domain → GitHub Pages |
| A | `@` | `185.199.109.153` | 3600 | apex domain → GitHub Pages |
| A | `@` | `185.199.110.153` | 3600 | apex domain → GitHub Pages |
| A | `@` | `185.199.111.153` | 3600 | apex domain → GitHub Pages |
| CNAME | `www` | `YOURUSER.github.io.` | 3600 | www → GitHub Pages |
| TXT | `_github-pages-challenge-YOURUSER` | *(code GitHub shows you)* | 3600 | proves domain ownership to GitHub (Phase 7) |

Notes:
- `@` means the apex/root (`YOURDOMAIN.ir` itself).
- Some panels auto-append the domain; if so, enter just `www` and just `_github-pages-challenge-YOURUSER` (not the full name).
- The TXT value is shown by GitHub when you verify the domain — copy it exactly, no extra quotes/spaces.
- DNS changes can take minutes to hours to propagate (usually fast once saved on the authoritative server).

### 2.4 How to check DNS yourself
```bash
# authoritative (asks Hostino directly — fastest truth)
dig +short A YOURDOMAIN.ir @85.133.193.157
dig +short CNAME www.YOURDOMAIN.ir @85.133.193.157
dig +short TXT _github-pages-challenge-YOURUSER.YOURDOMAIN.ir @85.133.193.157

# public propagation
dig +short A YOURDOMAIN.ir @1.1.1.1
dig +short A YOURDOMAIN.ir @8.8.8.8
```
All four A records should appear. The TXT should show the exact challenge value.

**Done when:** `dig` against the authoritative server returns the A/CNAME (and TXT, when needed) records you added.

---

## Phase 3 — Set up the development environment

You need a place to build and preview the site on your own machine.

### 3.1 Install the basics
- **Git** — version control and deployment. Check: `git --version`
- **Node.js + npm** (LTS) — if you use a JS toolchain (Vite/React/Astro/etc.). Check: `node -v && npm -v`
- **A code editor** — VS Code, or any editor you like.
- **A GitHub account** — for hosting the code and (optionally) GitHub Pages.

### 3.2 Create the project
Pick one starter that fits the project:

```bash
# Simple React + Vite + TypeScript (good for a CV/portfolio/landing page)
npm create vite@latest my-site -- --template react-ts
cd my-site
npm install
npm run dev
```

Other good options:
- **Plain HTML/CSS** (no build tool) — perfect for a tiny store intro page; just an `index.html`.
- **Astro** — great for content sites/blogs (`npm create astro@latest`).
- **Hugo** — great for blogs, very fast, no Node runtime needed.

### 3.3 Project habits that pay off
- Put the site in its **own folder/repo**.
- Keep a `README.md` with: how to run, how to build, how to deploy.
- Make small commits with clear messages.
- Keep secrets out of git (`.env` files in `.gitignore`, never commit tokens).

**Done when:** `npm run dev` (or opening `index.html`) shows your site locally in the browser.

---

## Phase 4 — Build the site

Work in small slices. For a one-page intro site, a solid order is:

1. **Content first** — write the real text (name, offer, address, phone, hours). Placeholder text hides design problems.
2. **Structure** — sections and navigation.
3. **Style** — mobile-first layout, readable type, real photos.
4. **Contact** — click-to-call (`tel:`), WhatsApp link, map link, email.
5. **Polish** — page title, meta description, favicon, social preview image (`og:image`), accessibility (contrast, alt text).
6. **Test** — on your phone and a narrow window; check links and buttons.

Tips for a **local store** site:
- Put the essentials above the fold: what you are, where you are, when you’re open, how to contact you.
- A WhatsApp/call button and a Google Maps link matter more than fancy animation.
- Use real photos (small, compressed). Add the address in text (not only inside an image).

Tips for a **blog**:
- Use a static site generator (Astro/Hugo) so posts are just Markdown files.
- Decide URL structure early (`/blog/my-post/`).

**Done when:** `npm run build` succeeds and the built output looks right when previewed (`npm run preview`).

---

## Phase 5 — Put the code on GitHub

1. Create a new repository on GitHub (public is required for free GitHub Pages on personal accounts).
   - For a personal user site at `https://YOURUSER.github.io/`, name the repo exactly `YOURUSER.github.io`.
   - For a project/domain site, any repo name is fine.
2. Push your code:

```bash
git init
git add -A
git commit -m "feat: initial site"
git branch -M main
git remote add origin git@github.com:YOURUSER/YOUR-REPO.git
git push -u origin main
```

**Done when:** your code is on GitHub on the `main` branch.

---

## Phase 6 — Deploy (GitHub Pages)

### 6.1 Add a GitHub Actions workflow
Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/configure-pages@v5
        with:
          enablement: true
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

Adjust `path: dist` if your build output folder differs (e.g. `build`, `out`, `public`).

### 6.2 Enable Pages
- Repo → **Settings → Pages → Build and deployment → Source: GitHub Actions**.
- The workflow above (`configure-pages` with `enablement: true`) can also enable it on first run.

### 6.3 Confirm it’s live
- Watch the Action run to green.
- Visit `https://YOURUSER.github.io/` (or the project Pages URL).

**Done when:** the site loads on the `github.io` URL and a fresh push triggers a fresh deploy.

---

## Phase 7 — Connect the domain

### 7.1 Verify domain ownership in GitHub (recommended)
GitHub may ask you to verify you own the domain (account/org Settings → Pages → “Add a domain”, or the prompt shown in repo Pages settings). It will give you:
- a **hostname** like `_github-pages-challenge-YOURUSER`
- a **TXT value** (a hex code)

Add that TXT record in your DNS host (Phase 2.3), confirm it resolves, then click **Verify**:

```bash
dig +short TXT _github-pages-challenge-YOURUSER.YOURDOMAIN.ir @85.133.193.157
```

### 7.2 Attach the custom domain to the repo
- Repo → **Settings → Pages → Custom domain** → enter `YOURDOMAIN.ir` → Save.
- GitHub will run a DNS check. If DNS is correct, it will provision a TLS certificate (can take a few minutes, sometimes up to an hour).
- When the certificate is ready, check **Enforce HTTPS**.

If HTTPS enforcement fails with “certificate not ready yet”, wait and retry. If it seems stuck, remove the custom domain, save, re-add it, and retry (this can re-trigger provisioning).

### 7.3 Update the site’s canonical URLs
If you hard-coded the `github.io` URL, update it to the real domain:
```html
<link rel="canonical" href="https://YOURDOMAIN.ir/" />
<meta property="og:image" content="https://YOURDOMAIN.ir/og-image.jpg" />
```
Commit and push.

**Done when:** `https://YOURDOMAIN.ir` loads with a valid HTTPS lock.

---

## Phase 8 — Verify & go live

Run through this checklist (real commands):

```bash
# DNS
dig +short A YOURDOMAIN.ir @1.1.1.1
dig +short CNAME www.YOURDOMAIN.ir @1.1.1.1

# HTTP behavior
curl -I https://YOURDOMAIN.ir
curl -I https://www.YOURDOMAIN.ir
curl -I https://YOURUSER.github.io/   # see the "no redirect" note below
```

Manual checks:
- [ ] Home page loads on desktop and mobile.
- [ ] `www` works (redirects to apex, or serves — your choice).
- [ ] HTTPS is valid (lock icon, no mixed-content warnings).
- [ ] Phone/WhatsApp/email/map links work.
- [ ] Images load; PDFs/downloads work (if any).
- [ ] Page title and social preview look right.
- [ ] Language/direction correct (for RTL sites, `dir="rtl"` / correct font).

**Done when:** you would be comfortable sending the link to a stranger.

---

## Phase 9 — Ongoing updates

- **Change content:** edit → `git commit` → `git push` → Action deploys automatically.
- **Renew the domain** before it expires (set a calendar reminder).
- **Keep DNS records** as-is unless you change hosting.
- **Back up** anything irreplaceable (source, original photos, PDFs) somewhere other than only your laptop.

---

## Gotchas & lessons learned (from the real launch)

1. **DNS has two layers.** nic.ir (registrar) delegates nameservers; Hostino (DNS host) holds the A/CNAME/TXT records. Setting nameservers in nic.ir is not the same as adding records.
2. **A `CNAME` at apex is not allowed.** The root domain (`@`) needs `A` records; `www` can be a `CNAME`.
3. **GitHub Pages redirect behavior.** When a custom domain is set on a Pages repo, the `*.github.io` URL **301-redirects** to that custom domain and there is no setting to turn it off.
   - If you want **both** `YOURDOMAIN.ir` and `YOURUSER.github.io` to serve the same content with **no redirect**, use **two repos** with the same source/workflow: keep the `github.io` repo with **no custom domain**, and put the custom domain on the second repo. Push every change to both remotes.
4. **HTTPS cert takes time.** After DNS is correct and the domain is attached, GitHub may need a few minutes (up to ~an hour) to issue the certificate. “Remove and re-add the custom domain” can re-trigger issuance. “Not issued yet” becomes “issued” — be patient, then enable Enforce HTTPS.
5. **Browser-cached 301s.** A 301 redirect is cached by your browser. If you removed a redirect but still see it, test in a private/incognito window or hard-refresh (Ctrl+Shift+R). The server may already be fixed.
6. **Verify the apex `A` records completely.** GitHub Pages expects all four A records. Missing one can work by luck but is not correct.
7. **`www` should point to `YOURUSER.github.io` (CNAME)**, not to the apex. GitHub handles the apex/www routing.
8. **Local DNS can lag behind public DNS.** Your machine may cache old/empty answers (systemd-resolved). Check against `@1.1.1.1` / `@8.8.8.8` and against the authoritative nameserver to see the real state.
9. **Keep the repo clean.** No secrets, no `.env` with real keys, no private documents. Review before the first push.
10. **A custom domain on the *wrong* repo breaks the no-redirect setup.** If you use the two-repo pattern, only the domain repo should claim the custom domain; the `github.io` repo must stay domain-less.

---

## Quick reference

### The minimum DNS records (GitHub Pages, apex + www)
```
A     @    185.199.108.153
A     @    185.199.109.153
A     @    185.199.110.153
A     @    185.199.111.153
CNAME www  YOURUSER.github.io.
```

### The minimum deploy loop
```bash
# edit...
npm run build        # confirm it builds
git add -A
git commit -m "describe the change"
git push origin main # (and push to the mirror remote too, if you use two repos)
```

### Useful checks
```bash
whois -h whois.nic.ir YOURDOMAIN.ir | grep nserver
dig +short A YOURDOMAIN.ir @85.133.193.157
dig +short A YOURDOMAIN.ir @1.1.1.1
curl -I https://YOURDOMAIN.ir
curl -I https://YOURUSER.github.io
```

---

## A simple plan you can hand to someone

1. Write one sentence: what the site is and who it’s for.
2. Gather content (text, photos, logo, contact details).
3. Buy the domain.
4. Point the domain’s nameservers to a DNS host and add the A/CNAME(/TXT) records.
5. Build the static site locally and confirm `build` works.
6. Push to GitHub and deploy with GitHub Pages.
7. Attach the domain, enable HTTPS, verify on phone and desktop.
8. Share the link.

That’s the whole path. When in doubt, make the next small step and verify it before moving on.
