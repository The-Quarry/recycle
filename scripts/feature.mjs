// Renders the Ghost feature image and Facebook share image for the checker, in
// the style of the roadworks map graphics (grey picture area, green label,
// black band with the logo and a yellow headline).
//
//   CHROME_PATH=/path/to/chrome node scripts/feature.mjs
//
// Writes social/feature-2400x1260.png and social/facebook-1200x630.png.
import { readFileSync, mkdirSync } from 'node:fs';
import { chromium } from 'playwright-core';
import { bag, icon } from '../src/lib/icons.js';

const root = new URL('../', import.meta.url).pathname;
const logo = 'data:image/png;base64,' + readFileSync(root + 'public/thequarry-logo.png').toString('base64');
const items = JSON.parse(readFileSync(root + 'src/data/items.json', 'utf8'));

const W = 2400, H = 1260;
const BAND = 300;
const bagsRow = ['blue', 'clear', 'glass', 'food', 'black'].map((b) => `<div class="b">${bag(b, 250)}</div>`).join('');
const scatter = [
  ['bottle', 300, 170, -12], ['can', 470, 640, 10], ['film', 250, 520, 8], ['pot', 2040, 190, 12], ['battery', 2120, 560, -8],
  ['box', 1880, 690, 6], ['carton', 620, 180, 4], ['glassbottle', 1760, 150, -6], ['apple', 1020, 140, 0], ['paper', 1400, 120, -4],
];
const icons = scatter.map(([n, x, y, r]) =>
  `<div class="ic" style="left:${x}px;top:${y}px;transform:rotate(${r}deg)">${icon(n, 96)}</div>`).join('');

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&family=Space+Grotesk:wght@500;700&display=swap');
  :root { --v-blue:#1d8fd6; --v-glass:#0f8a80; --v-food:#c8a476; --v-hwrc:#60A07D; --v-green:#2f6b3f; --v-special:#d7261e; --v-elsewhere:#6a4c9c; }
  * { box-sizing: border-box; margin: 0; }
  body { width: ${W}px; height: ${H}px; position: relative; overflow: hidden; background: #d4d9dc; font-family: Poppins, sans-serif; }
  .label { position: absolute; left: 268px; top: 62px; background: #60A07D; border: 4px solid #111; border-radius: 14px;
    padding: 14px 30px; font: 700 50px/1 'Space Grotesk', sans-serif; letter-spacing: .06em; color: #111; }
  .ic { position: absolute; color: #8a949b; opacity: .9; }
  .bags { position: absolute; left: 0; right: 0; top: 340px; display: flex; justify-content: center; align-items: flex-end; gap: 80px; }
  .b { filter: drop-shadow(0 10px 0 rgba(0,0,0,.08)); }
  .shelf { position: absolute; left: 380px; right: 380px; top: 630px; height: 16px; border-radius: 8px; background: #b9c0c5; }
  .stripe { position: absolute; left: 0; right: 0; top: ${H - BAND - 14}px; height: 14px; background: #f8fd98; }
  .band { position: absolute; left: 0; right: 0; bottom: 0; height: ${BAND}px; background: #171717; display: flex; align-items: center; gap: 56px; padding-left: 268px; }
  .logo { width: 180px; height: 180px; border: 8px solid #f8fd98; background: #fff; }
  .logo img { width: 100%; height: 100%; display: block; }
  h1 { font: 700 118px/1.02 'Space Grotesk', sans-serif; color: #f8fd98; letter-spacing: -.01em; }
  p { font: 500 50px/1.25 Poppins, sans-serif; color: #fff; margin-top: 14px; }
</style></head><body>
  ${icons}
  <div class="label">CHECKER</div>
  <div class="shelf"></div>
  <div class="bags">${bagsRow}</div>
  <div class="stripe"></div>
  <div class="band">
    <div class="logo"><img src="${logo}"></div>
    <div><h1>Which bag does it go in?</h1><p>${items.length} items checked, plus what to put out on your bin night</p></div>
  </div>
</body></html>`;

mkdirSync(root + 'social', { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: W, height: H } });
await page.setContent(html, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: root + 'social/feature-2400x1260.png' });
const small = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 0.5 });
await small.setContent(html, { waitUntil: 'networkidle' });
await small.evaluate(() => document.fonts.ready);
await small.screenshot({ path: root + 'social/facebook-1200x630.png' });
await browser.close();
console.log('done');
