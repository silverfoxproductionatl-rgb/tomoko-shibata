# Tomoko Shibata website (design proposal sample)

Bilingual (JA / EN) site for soprano Tomoko Shibata, built by Silver Fox Production ATL, Inc.
Content is reorganized from http://www.tomokoshibata.com. This is a proposal sample, set to `noindex`.

## Structure

| Path | Purpose |
| --- | --- |
| `data.mjs` | All content (JA and EN) and the image list |
| `build.mjs` | Generates static HTML into `dist/` (`/` Japanese, `/en/` English) |
| `assets/style.css`, `assets/app.js` | Design, fixed nav, shared card viewer (tap to enlarge, swipe, drag, arrow keys, Esc) |
| `scripts/fetch-assets.mjs` | Mirrors images from the existing site into `dist/assets/img` at deploy time |
| `.github/workflows/pages.yml` | Build and deploy to GitHub Pages on every push to `main` |

## Update content

1. Edit `data.mjs` (text, dates, new concerts, new albums). New cards automatically get the same open, swipe and close behavior.
2. Commit to `main`. The workflow rebuilds and redeploys. CSS and JS URLs carry a content hash, so browsers load the latest version.

## Build locally

```
node build.mjs
node scripts/fetch-assets.mjs   # needs network access to the old site
```

## Launch checklist

- Run the build with `NOINDEX=0` (set it in the workflow) to remove the `noindex` tag.
- Update `SITE.repoBase` in `data.mjs` to the final domain, then update canonical, hreflang and sitemap automatically.
- Add redirects from old `.asp` URLs on the production domain.
