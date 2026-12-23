# Design principles

- **One look.** Monochrome sepia, taken from the Sisyphus artwork. Use the colour variables at the top of `assets/style.css` instead of new colours.
- **Three typefaces, three jobs.** Newsreader for headings, Inter for body text, Jost for the wordmark and small labels.
- **Compact sections.** No decorative images that only take up space. Prefer a few short cards to long blocks of text.
- **One main action.** "Apply to join" is the prominent button. Do not add a second button that competes with it.
- **Phones count as much as laptops.** Nothing may scroll sideways at any width from 320px up. The mobile menu must open, close and work from the keyboard.
- **Same header and footer everywhere.** They are repeated in each HTML file, so a change to one is a change to all four pages.
- **Accessible by default.** Keep the skip link, visible focus outlines, labels on icon-only controls, and support for reduced motion.
- **No build step.** Plain HTML, CSS and a little JavaScript. Do not add a framework or dependency for something the site can do without.
