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

- **Team:** names, roles, LinkedIn links and photos in the "Meet the team" section of `index.html`. Put photos in `assets/team/`.
- **Email:** `hello@example.com` appears on all three pages.
- **Links marked `data-placeholder`:** the membership form, events calendar, Instagram, LinkedIn and ticket link. These currently point to `#`. To list them:
  ```bash
  grep -n data-placeholder *.html
  ```
- **Summit:** the date, venue and speakers in `summit.html`.
- **Resources:** add or edit entries in the `RESOURCES` array in `assets/resources.js`.

The header and footer are repeated in each HTML file. If you change one, change it in all three files.

## Deploy to GitHub Pages

1. Push this folder to a GitHub repository.
2. In the repository, open Settings → Pages and set the source to "Deploy from a branch". Pick `main` and `/ (root)`.
3. The site goes live at `https://<user>.github.io/<repo>/`.
