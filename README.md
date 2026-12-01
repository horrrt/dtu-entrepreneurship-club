# DTU Entrepreneurs Club website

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

## Unfinished content is hidden

Anything that still needs real data has a `data-placeholder="..."` attribute saying what it needs, and the stylesheet hides it. Nothing marked this way shows on the live site. To list everything that's waiting:

```bash
grep -n data-placeholder *.html
```

To show a part, fill in the real content, then delete its `data-placeholder` attribute. What's hidden right now:

- **Home:** the partner logo strip, the "Meet the team" section, the founder intake and events cards, and the "Join the club", events, Instagram and LinkedIn buttons.
- **Every page:** the "Join the club" header button, the footer social icons and Connect column, and every `hello@example.com` link.
- **Summit:** the Summit site buttons, the attendee and keynote counts, the speakers section and the closing call to action.
- **Resources:** the "Contribute a resource" and "Submit your info" buttons.

Once "Join the club" and the events link on the home page are real, delete the stand-in "Browse the resource hub" and "About the Startup Summit" buttons next to them.

To add resources, edit the `RESOURCES` array in `assets/resources.js`.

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
