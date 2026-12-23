// Checks the site in a real browser. Usage: node check.mjs [screenshot folder]
import { createServer } from "node:http";
import { readFile, mkdir } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";

const { chromium } = createRequire(import.meta.url)("playwright");

const ROOT = process.cwd();
const OUT = process.argv[2] || "/tmp/site-check";
const PAGES = ["index.html", "programs.html", "resources.html", "404.html"];
const WIDTHS = [320, 375, 414, 768, 1024, 1440];
const FORM = "https://band-pilot-29d.notion.site/";
const APPLY = `${FORM}438ce7824c7681df8f29f67dd3dfea1f?pvs=105`;
const NEWSLETTER = `${FORM}438ce7824c76819ab4cbf3f009f80096?pvs=105`;
const LINKEDIN = "https://www.linkedin.com/company/dtu-entrepreneurs-club/";
const EMAIL = "mailto:contact@dtuentrepreneurs.com";
const PLACEHOLDER = /lorem ipsum|coming soon|\bTBD\b|\bTBA\b|\bTODO\b|placeholder|example\.com/i;
const TYPES = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".webp": "image/webp", ".jpg": "image/jpeg" };

const failures = [];
const fail = (page, message) => failures.push(`${page}: ${message}`);

const server = createServer(async (req, res) => {
  const name = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  const file = path.join(ROOT, name === "/" ? "index.html" : name);
  try {
    if (!file.startsWith(ROOT + path.sep)) throw new Error("outside the site");
    const body = await readFile(file);
    res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" }).end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((done) => server.listen(0, "127.0.0.1", done));
const base = `http://127.0.0.1:${server.address().port}`;

await mkdir(OUT, { recursive: true });
const browser = await chromium.launch();
const context = await browser.newContext({ reducedMotion: "reduce" });
// Stay offline: fonts and other outside resources are not what we are testing.
await context.route((url) => url.origin !== base, (route) => route.abort());

const facts = {};
for (const name of PAGES) {
  const page = await context.newPage();
  page.on("pageerror", (error) => fail(name, `script error: ${error.message}`));
  page.on("response", (r) => r.status() >= 400 && fail(name, `missing file ${new URL(r.url()).pathname}`));
  await page.goto(`${base}/${name}`);

  facts[name] = await page.evaluate(() => {
    const shell = (selector) => {
      const copy = document.querySelector(selector)?.cloneNode(true);
      if (!copy) return null;
      copy.querySelectorAll("[aria-current]").forEach((el) => el.removeAttribute("aria-current"));
      copy.querySelectorAll("a[href^='/']").forEach((a) => a.setAttribute("href", a.getAttribute("href").slice(1) || "index.html"));
      return copy.outerHTML.replace(/\s+/g, " ");
    };
    return {
      ids: [...document.querySelectorAll("[id]")].map((el) => el.id),
      links: [...document.querySelectorAll("a[href]")].map((a) => ({ href: a.href, text: a.textContent.trim().replace(/\s+/g, " ") })),
      text: document.body.textContent,
      header: shell(".site-header"),
      menu: shell("#mnav"),
      footer: shell(".site-footer"),
    };
  });

  const placeholder = facts[name].text.match(PLACEHOLDER);
  if (placeholder) fail(name, `placeholder text "${placeholder[0]}"`);

  for (const width of WIDTHS) {
    await page.setViewportSize({ width, height: 900 });
    const extra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (extra > 0) fail(name, `scrolls sideways by ${extra}px at ${width}px wide`);
    if (width === 375 || width === 1440) {
      await page.screenshot({ path: path.join(OUT, `${name.replace(".html", "")}-${width}.png`), fullPage: true });
    }
  }

  await page.setViewportSize({ width: 375, height: 800 });
  try {
    await page.click("#menu-open", { timeout: 3000 });
    if (!(await page.isVisible("#mnav"))) fail(name, "mobile menu does not open");
    await page.keyboard.press("Escape");
    if (await page.isVisible("#mnav")) fail(name, "mobile menu does not close with Escape");
  } catch {
    fail(name, "mobile menu button cannot be used");
  }
  await page.close();
}
await browser.close();
server.close();

for (const name of PAGES) {
  const { links, header, menu, footer } = facts[name];
  for (const { href, text } of links) {
    const url = new URL(href);
    if (url.origin === base) {
      const target = url.pathname === "/" ? "index.html" : url.pathname.slice(1);
      if (!facts[target]) fail(name, `link "${text}" goes to unknown page ${url.pathname}`);
      else if (url.hash && !facts[target].ids.includes(url.hash.slice(1))) fail(name, `link "${text}" goes to missing section ${target}${url.hash}`);
    }
    if (/^apply/i.test(text) && href !== APPLY) fail(name, `"${text}" does not open the application form: ${href}`);
    if (/^subscribe/i.test(text) && href !== NEWSLETTER) fail(name, `"${text}" does not open the newsletter form: ${href}`);
    if (href.startsWith(FORM) && href !== APPLY && href !== NEWSLETTER) fail(name, `unknown form link: ${href}`);
    if (url.hostname.endsWith("linkedin.com") && /follow us/i.test(text) && href !== LINKEDIN) fail(name, `wrong LinkedIn link: ${href}`);
    if (url.protocol === "mailto:" && href.split("?")[0] !== EMAIL) fail(name, `unexpected email address: ${href}`);
  }
  for (const [part, html] of Object.entries({ header, menu, footer })) {
    if (!html) fail(name, `${part} is missing`);
    else if (html !== facts["index.html"][part]) fail(name, `${part} differs from index.html`);
  }
}

failures.forEach((line) => console.log(`FAIL ${line}`));
console.log(failures.length ? `${failures.length} problem(s) found.` : `All checks passed on ${PAGES.length} pages.`);
console.log(`Screenshots: ${OUT}`);
process.exitCode = failures.length ? 1 : 0;
