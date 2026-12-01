# DTU Entrepreneurship Club website

This is a static site with no build step, made to be hosted on GitHub Pages.

| Page | File |
| --- | --- |
| Home | `index.html` |
| Resource hub (filterable) | `resources.html` + `assets/resources.js` |
| Founders Summit | `summit.html` |

Styles live in `assets/style.css`, the mobile menu in `assets/main.js`.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Before launch, replace the placeholders

- **Logo:** the dashed "Logo" box in the header and footer of every page (`.logo-mark`). Swap in `<img src="assets/logo.svg" alt="">`.
- **Partner logos:** the dashed "Partner logo" slots in the scrolling strip on `index.html`. Put logos in `assets/partners/`.
- **Team:** names, roles, LinkedIn links and photos in the "Meet the team" section of `index.html`. Put photos in `assets/team/`.
- **Event photo:** the striped "Event photo" box in the third "Where to start" card on `index.html`.
- **Email:** `hello@example.com` appears on all three pages.
- **Links marked `data-placeholder`:** the membership form, events calendar, Instagram, LinkedIn and ticket link. These currently point to `#`. To list them:
  ```bash
  grep -n data-placeholder *.html
  ```
- **Summit:** the date, venue, attendee count and speakers in `summit.html` (marked TBD).
- **Resources:** add or edit entries in the `RESOURCES` array in `assets/resources.js`.

The header and footer are repeated in each HTML file. If you change one, change it in all three files.

## Deploy

The site runs on Cloudflare as a Worker that serves static files, at https://dtuentrepreneurs.com (and www). `wrangler.jsonc` holds the config; `.assetsignore` keeps the README and config out of the upload.

Pushing to `main` deploys automatically through GitHub Actions (`.github/workflows/deploy.yml`). The workflow needs:

- the repository variable `CLOUDFLARE_ACCOUNT_ID` (already set)
- the repository secret `CLOUDFLARE_API_TOKEN`: a Cloudflare API token made from the "Edit Cloudflare Workers" template

To deploy by hand instead, run:

```bash
npx wrangler deploy
```
