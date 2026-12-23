---
name: verify
description: Check the website end to end in a real browser after changing any page, style, script or link, and before opening or updating a pull request.
---

# Verify the website

1. From the repository root, run:

   ```bash
   node .claude/skills/verify/check.mjs /tmp/site-check
   ```

   It needs Playwright with Chromium. If `playwright` cannot be found, install it outside the repository and point `NODE_PATH` at it. Do not add it to the site.

   The script serves the site locally and checks every page for broken internal links and anchors, wrong application, newsletter, LinkedIn or email links, placeholder text, headers and footers that differ between pages, script errors, sideways scrolling from 320 to 1440px, and a mobile menu that opens and closes. It does not test whether outside websites are up. It blocks outside requests, so headings appear in a fallback font; for a change to type or line breaks, also look at the page with fonts loaded.

2. Fix every `FAIL` and run it again.

3. Open the screenshots in `/tmp/site-check` for each page you changed, phone and desktop. The script cannot judge looks: check spacing, line breaks, overlaps and that the copy follows `docs/PRODUCT.md`.

4. If you changed the resource list, also try the filters on `resources.html`.

5. In the pull request, say what you checked and include a phone and a desktop screenshot of any visual change.
