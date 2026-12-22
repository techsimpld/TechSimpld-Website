# Deep SEO Audit Report — techsimpld.com (Post-Quick-Wins)

**Audit Date:** 2026-12-09  
**URL:** https://techsimpld.com/  
**Overall SEO Health Score:** **84 / 100** *(up from 72 / 100 after WebP swaps, `/llms.txt`, title/description tightening, `defer`, and image dimensions)*

## What Improved
- **On-Page Metadata:** `0` title length issues (45/45 in 30–60 chars) and `0` description length issues (45/45 in 120–160 chars).
- **Image Delivery:** `173` `<img>` tags swapped to `.webp`; `36` missing `width`/`height` attributes added.
- **Script Loading:** `js/scripts.js` deferred on all `45` pages.
- **AI Discovery:** `/llms.txt` created at repo root.
- **Technical Hygiene Confirmed:** `404.html` has `noindex`, `0` canonical mismatches, `0` empty headings, `0` generic anchor texts (`click here`/`read more`), and `0` missing required `Article` JSON-LD fields.

## Deeper Findings Uncovered

### 1. Internal Link Graph — 1 Orphan Page (High)
- `posts/stop-using-chrome-manifest-v3-firefox.html` has **0 inbound internal links** from anywhere on the site (including `posts.html` and `index.html`).

### 2. Schema & Assets — 30 `Article` JSON-LD `image` URLs Still `.png`/`.jpg` (Medium)
- All `30` `posts/*.html` `Article` schemas still list `.png`/`.jpg` in `"image"` even though HTML `<img>` tags now use `.webp`.

### 3. Repo & Asset Bloat — `116.4 MB` of Unreferenced Images (Medium)
- `images/` totals `129.79 MB`, of which `147` unreferenced files (`116.4 MB`, mostly old multi-MB `.png`/`.jpg` originals) are not referenced by any HTML page. *(Note: `og:image`/`twitter:image` and `Article` JSON-LD still reference some `.png`/`.jpg` URLs.)*

### 4. Heading Hierarchy — 9 Level Skips (Low)
- `posts.html`: `h1 -> h3` on post card titles.
- Footer `Navigation` uses `<h4>` under `<h2>` on `404.html`, `about.html`, `privacy-policy.html`, `studio.html`, and `terms-of-service.html`.
- `3` Obsidian posts (`obsidian-plugins-i-use-2026.html`, `obsidian-second-brain-setup.html`, `obsidian-starter-vault-tutorial.html`) skip `h2 -> h4` on `"Ready to deploy this system?"`.

### 5. LCP & Loading Hints (Low)
- `about.html` (`images/proxmox01-host-specs.webp`) and `resources.html` (`images/studio-analytics-ctr.webp`) set `loading="lazy"` on the first primary content image.

### 6. Accessibility & Link Security (Low)
- `6` tool form controls lack `<label for>` or `aria-label`: `dockerPgid` (`tools/docker-compose-generator.html`), `mdFirstRowHeader`, `mdPadColumns`, `mdInputArea`, `mdOutputArea` (`tools/obsidian-markdown-formatter.html`), and `customWorkloadName` (`tools/proxmox-resource-sizer.html`).
- `2` external `target="_blank"` links lack `rel="noopener"`: `https://obsidian.md/download` (`posts/obsidian-starter-vault-tutorial.html`) and `https://firebog.net` (`posts/pihole-smart-blocking-custom-lists.html`).
