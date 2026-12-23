# DTU Entrepreneurs Club website

This is a static site with no build step, made to be hosted on GitHub Pages.

| Page | File |
| --- | --- |
| Home | `index.html` |
| Programs | `programs.html` |
| Resource hub (filterable) | `resources.html` + `assets/resources.js` |

Styles live in `assets/style.css`, the mobile menu in `assets/main.js`.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Content

The copy focuses on what the club offers, its vision and the programs it runs at a high level. It deliberately leaves out dated events and named people. The public email is `contact@dtuentrepreneurs.com`; it appears in the footer of every page and in the "Partner with us" section.

To add resources, edit the `RESOURCES` array in `assets/resources.js`.

The header and footer are repeated in each HTML file. If you change one, change it in every page (`index.html`, `programs.html`, `resources.html`, `404.html`).

## Principles and checks

[`docs/PRODUCT.md`](docs/PRODUCT.md), [`docs/DESIGN.md`](docs/DESIGN.md) and [`docs/SECURITY.md`](docs/SECURITY.md) describe how the site should read, look and handle data. `node .claude/skills/verify/check.mjs` checks every page in a browser (it needs Playwright).

## Deploy

The site runs on Cloudflare as a Worker that serves static files, at https://dtuentrepreneurs.com (and www). `wrangler.jsonc` holds the config; `.assetsignore` keeps the README, docs and config out of the upload.

Pushing to `main` deploys automatically through GitHub Actions (`.github/workflows/deploy.yml`). The workflow needs:

- the repository variable `CLOUDFLARE_ACCOUNT_ID` (already set)
- the repository secret `CLOUDFLARE_API_TOKEN`: a Cloudflare API token made from the "Edit Cloudflare Workers" template

To deploy by hand instead, run:

```bash
npx wrangler deploy
```
