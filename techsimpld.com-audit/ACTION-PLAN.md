# SEO Action Plan — techsimpld.com

## Quick Wins (Days 1–7)

| Priority | Action | Surface | Effort | Unblocks / Depends On | Verify / Falsify Check | Leading Indicator |
|---|---|---|---|---|---|---|
| **Critical** | Switch 177 `<img>` tags (and `Article` schema images) from `.png`/`.jpg` to existing `.webp` files | Codebase/CMS | Low | Improves LCP & bandwidth site-wide | 0 HTML `<img>` tags pointing to `.png`/`.jpg` when `.webp` exists | PageSpeed LCP drops below 2.5s |
| **High** | Add the 5 missing `posts/*.html` URLs to `sitemap.xml` | Codebase/CMS | Low | Faster discovery & indexing of AdGuard/Pi-hole/Firefox posts | `sitemap.xml` `<loc>` count equals 44 indexable pages | GSC Sitemaps shows 44 discovered URLs |
| **High** | Create `/llms.txt` at repo root | Codebase/CMS | Low | AI agent & answer-engine discoverability | `https://techsimpld.com/llms.txt` returns HTTP 200 | AI referral traffic / crawler hits |
| **Medium** | Add `defer` to `js/scripts.js` and `width`/`height` to 38 `<img>` tags | Codebase/CMS | Low | Eliminates render-blocking JS & CLS shifts | 0 non-deferred `scripts.js`; 0 content `<img>` missing `width`/`height` | CLS < 0.1 in PageSpeed |

## Strategic Investments (Weeks 2–8)

| Priority | Action | Surface | Effort | Unblocks / Depends On | Verify / Falsify Check | Leading Indicator |
|---|---|---|---|---|---|---|
| **High** | Tighten 30 `<title>` tags to 50–60 chars & 22 meta descriptions to 140–155 chars | Codebase/CMS | Medium | Higher SERP CTR without truncation | All indexable titles 30–60 chars; descriptions 120–160 chars | Improved organic CTR in GSC |
| **Medium** | Enable Cloudflare proxy for security headers (`HSTS`, `X-Content-Type-Options`, `X-Frame-Options`) | Hosting/DNS | Medium | Hardens site security & trust signals | `HEAD https://techsimpld.com/` returns security headers | SecurityHeaders.com grade A |
| **Low** | Add `BreadcrumbList` JSON-LD to all 30 `posts/*.html` | Codebase/CMS | Low | Consistent structured data across posts & tools | Schema validator shows `BreadcrumbList` on 30/30 posts | Breadcrumb appearance in SERPs |
| **Low** | Expand `3-obsidian-settings-you-must-change.html` (1,452w) & `alexandrie-hub-self-hosted-notes.html` (1,436w) past 1,500 words | Codebase/CMS | Low | Meets full 1,500-word tutorial gate | Word count >= 1,500 on both posts | Higher avg. time on page |

## 30-Day Recheck Protocol
- **Target Date:** 2027-01-08
- **Checks:** Re-run PageSpeed Insights on `index.html`, `posts.html`, and top 3 posts after `.webp` swap; verify all 44 URLs indexed in GSC; verify `/llms.txt` HTTP 200.
