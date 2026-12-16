# DTU Entrepreneurs Club website

This is a static site with no build step, made to be hosted on GitHub Pages.

| Page | File |
| --- | --- |
| Home | `index.html` |
| Programs | `programs.html` |
| Resource hub (filterable) | `resources.html` + `assets/resources.js` |

`summit.html` only redirects to `programs.html`, so old links keep working.

Styles live in `assets/style.css`, the mobile menu in `assets/main.js`.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Content

The copy focuses on what the club offers, its vision and the programs it runs at a high level. It deliberately leaves out dated events, named people and contact details that are not set up yet. When the club has a public email, social accounts or a signup link, add them to the header, the footer and the "Partner with us" section.

To add resources, edit the `RESOURCES` array in `assets/resources.js`.

The header and footer are repeated in each HTML file. If you change one, change it in every page (`index.html`, `programs.html`, `resources.html`, `404.html`).

## Deploy

The site runs on Cloudflare as a Worker that serves static files, at https://dtuentrepreneurs.com (and www). `wrangler.jsonc` holds the config; `.assetsignore` keeps the README and config out of the upload.

Pushing to `main` deploys automatically through GitHub Actions (`.github/workflows/deploy.yml`). The workflow needs:

- the repository variable `CLOUDFLARE_ACCOUNT_ID` (already set)
- the repository secret `CLOUDFLARE_API_TOKEN`: a Cloudflare API token made from the "Edit Cloudflare Workers" template

To deploy by hand instead, run:

```bash
npx wrangler deploy
```
