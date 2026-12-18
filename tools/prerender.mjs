// Writes the menu, photo strip and reviews into index.html as plain HTML.
//
// Why: the page builds these three parts with JavaScript from the MENU, STRIP and REVIEWS
// lists in index.html. Many AI crawlers (ChatGPT, Perplexity, Claude) read the HTML without
// running JavaScript and would see an empty menu. This script runs the page once, copies what
// the page built and stores it between the PRERENDER markers.
//
// Run it after every change to MENU, STRIP or REVIEWS:
//   node tools/prerender.mjs
// It needs Playwright (npm i -D playwright && npx playwright install chromium, or a global
// install with NODE_PATH=$(npm root -g)) and no network.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { createRequire } from 'node:module';

// require() also finds a globally installed Playwright (NODE_PATH), import does not.
const { chromium } = createRequire(import.meta.url)('playwright');

const file = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html');
const parts = { tabs: 'tabs', menuPanels: 'menuPanels', stripTrack: 'stripTrack', revSlider: 'revSlider' };

const browser = await chromium.launch();
const page = await browser.newPage({ reducedMotion: 'reduce' });
// Only the page's own inline script may run: no motion library, no fonts, no photos.
await page.route('**/*', (route) =>
  route.request().url().startsWith('file:') && !route.request().url().endsWith('motion.js')
    ? route.continue()
    : route.abort(),
);
await page.goto(pathToFileURL(file).href, { waitUntil: 'domcontentloaded' });
const built = await page.evaluate((ids) => {
  const out = {};
  for (const id of ids) {
    const el = document.getElementById(id);
    el.querySelectorAll('img').forEach((img) => img.removeAttribute('hidden'));
    out[id] = el.innerHTML;
  }
  return out;
}, Object.values(parts));
await browser.close();

let html = readFileSync(file, 'utf8');
for (const id of Object.values(parts)) {
  const open = `<!--PRERENDER:${id}-->`;
  const close = `<!--/PRERENDER:${id}-->`;
  const start = html.indexOf(open);
  const end = html.indexOf(close);
  if (start === -1 || end === -1) throw new Error(`Markers for ${id} are missing in index.html`);
  if (!built[id]) throw new Error(`The page built nothing for ${id}`);
  html = html.slice(0, start + open.length) + built[id] + html.slice(end);
}
writeFileSync(file, html);
console.log('index.html updated:', Object.entries(built).map(([id, s]) => `${id} ${s.length} bytes`).join(', '));
