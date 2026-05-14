# Chandhini Software Solutions LLC — Website

> Full-Stack. Full-Scale. Future-Ready.

Static single-page website for **Chandhini Software Solutions LLC**, built with plain HTML, CSS, and vanilla JavaScript. No frameworks, no build step required. Deployable directly to GitHub Pages or Cloudflare Pages.

---

## Project Structure

```
/
├── index.html                  ← Single-page site (all sections)
├── robots.txt                  ← Search engine crawler rules
├── sitemap.xml                 ← XML sitemap (update URL after deploy)
├── README.md                   ← This file
└── assets/
    ├── css/
    │   └── styles.css          ← Full design system + layout
    ├── js/
    │   └── main.js             ← Interactions, animations, theme toggle
    ├── img/
    │   └── og-image.svg        ← Social preview image (export to PNG — see below)
    └── favicon/
        ├── favicon.svg         ← SVG favicon (modern browsers)
        ├── favicon-32x32.png   ← TODO: generate from favicon.svg
        ├── apple-touch-icon.png← TODO: generate from favicon.svg
        └── site.webmanifest    ← PWA manifest
```

---

## Local Development

No build tools required. Open directly in a browser or use a simple dev server:

### Option A — VS Code Live Server
1. Install the **Live Server** extension in VS Code
2. Right-click `index.html` → **Open with Live Server**

### Option B — Python (any OS)
```bash
# Python 3
python3 -m http.server 3000
# Then open http://localhost:3000
```

### Option C — Node.js
```bash
npx serve .
# Then open the URL it prints
```

---

## Favicon Generation

The SVG favicon works in all modern browsers. To generate PNG fallbacks for older browsers and iOS:

### Using Inkscape (free, local):
```bash
# 32×32 favicon
inkscape assets/favicon/favicon.svg --export-png=assets/favicon/favicon-32x32.png --export-width=32 --export-height=32

# 180×180 Apple Touch Icon
inkscape assets/favicon/favicon.svg --export-png=assets/favicon/apple-touch-icon.png --export-width=180 --export-height=180
```

### Using ImageMagick:
```bash
convert -background none assets/favicon/favicon.svg -resize 32x32   assets/favicon/favicon-32x32.png
convert -background none assets/favicon/favicon.svg -resize 180x180 assets/favicon/apple-touch-icon.png
```

### Online tools:
- [realfavicongenerator.net](https://realfavicongenerator.net) — upload `favicon.svg`, download the full package

---

## OG Image (Social Preview)

The file `assets/img/og-image.svg` is a 1200×630 placeholder. **You must export it as a PNG** for social cards to work (Twitter, LinkedIn, Slack previews do not render SVG for og:image).

### Export to PNG:
```bash
# Using svgexport (npm)
npx svgexport assets/img/og-image.svg assets/img/og-image.png 1200:630

# Using Inkscape
inkscape assets/img/og-image.svg --export-png=assets/img/og-image.png --export-width=1200 --export-height=630
```

Then update `index.html` — the og:image tags already point to `/assets/img/og-image.png`.

---

## Deployment

### GitHub Pages

1. Push the repository to GitHub
2. Go to **Settings → Pages**
3. Set **Source** to `Deploy from a branch` → `main` → `/ (root)`
4. GitHub will provide a URL like `https://yourusername.github.io/repo-name/`

**For a custom domain (chandhini.com):**
```bash
# Create a CNAME file at the root
echo "chandhini.com" > CNAME
```
Then add DNS records with your registrar:
- `A` record → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- `CNAME www` → `yourusername.github.io`

---

### Cloudflare Pages

1. Push to GitHub
2. In Cloudflare Dashboard → **Pages → Create a project**
3. Connect your GitHub repo
4. Build settings:
   - **Framework preset:** None
   - **Build command:** *(leave empty)*
   - **Build output directory:** `/` (root)
5. Click **Save and Deploy**

**Custom domain:** Cloudflare handles SSL automatically. Add it under **Custom Domains** in the Pages project settings.

---

## Customization Checklist

After deploying, replace these placeholders:

- [ ] **Domain**: Replace `https://chandhini.com` in `index.html` (canonical, og:url, og:image), `robots.txt`, and `sitemap.xml`
- [ ] **Email**: Already set to `admin@chandhini.com` — update if it changes
- [ ] **Location**: "Overland Park, KS" appears in the hero badge, contact section, footer, and JSON-LD
- [ ] **Sitemap date**: Update `<lastmod>` in `sitemap.xml` whenever content changes
- [ ] **OG image**: Export `og-image.svg` → `og-image.png` (see above)
- [ ] **Favicon PNGs**: Generate `favicon-32x32.png` and `apple-touch-icon.png` (see above)
- [ ] **Portfolio cards**: Replace the 4 placeholder case studies with real projects when available
- [ ] **Availability badge**: Update the hero badge text ("Available for new engagements") as needed

---

## Optional Enhancements

1. **Testimonials section** — Add a carousel of 3–5 client quotes (use blockquote + cite for accessibility)
2. **Blog / Insights** — A `/blog/` folder with static HTML articles for SEO content marketing
3. **Analytics** — Add [Plausible](https://plausible.io) or [Fathom](https://usefathom.com) (both privacy-first, no cookies)
4. **Calendly integration** — Replace the mailto CTA with an inline Calendly embed or popup
5. **Micro-illustrations** — Add custom SVG spot illustrations to each service card for more visual personality

---

## Design System Quick Reference

| Token | Value |
|---|---|
| Accent | `#4F46E5` (Indigo-600) |
| Accent dark | `#4338CA` |
| Accent light | `#818CF8` |
| Dark bg | `#0A0F1E` |
| Font | Inter (Google Fonts) |
| Border radius (cards) | `1.25rem` |
| Border radius (buttons) | `0.75rem` |

All design tokens are CSS custom properties in `assets/css/styles.css` under `:root`. Dark mode overrides are in the `[data-theme="dark"]` block.

---

## Privacy Note

This website:
- Uses **no tracking cookies**
- Collects **no personal data** (contact is via mailto, not a form backend)
- Makes one external request: **Google Fonts** (`fonts.googleapis.com`)

To make the site fully self-hosted (zero external requests), download the Inter font and host it under `assets/fonts/`, then replace the Google Fonts `<link>` tags with a local `@font-face` declaration.

---

*Built with plain HTML · CSS · Vanilla JS — no frameworks required.*

<!-- 2026-02-24 update -->

<!-- 2026-03-02 update -->

<!-- 2026-03-04 update -->

<!-- 2026-03-05 update -->

<!-- 2026-03-11 update -->

<!-- 2026-03-16 update -->

<!-- 2026-03-23 update -->

<!-- 2026-03-24 update -->

<!-- 2026-03-25 update -->

<!-- 2026-03-27 update -->

<!-- 2026-04-01 update -->

<!-- 2026-04-01 update -->

<!-- 2026-04-03 update -->

<!-- 2026-04-06 update -->

<!-- 2026-04-08 update -->

<!-- 2026-04-09 update -->

<!-- 2026-04-13 update -->

<!-- 2026-04-14 update -->

<!-- 2026-04-15 update -->

<!-- 2026-04-17 update -->

<!-- 2026-04-17 update -->

<!-- 2026-04-24 update -->

<!-- 2026-04-27 update -->

<!-- 2026-04-28 update -->

<!-- 2026-05-01 update -->

<!-- 2026-05-01 update -->

<!-- 2026-05-01 update -->

<!-- 2026-05-06 update -->

<!-- 2026-05-07 update -->

<!-- 2026-05-14 update -->
