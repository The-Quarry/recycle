// Renders share images (public/og/) and Instagram carousel slides (social/) for
// the full make guides. Run after changing a guide or its illustration:
//
//   CHROME_PATH=/path/to/chrome node scripts/cards.mjs
//
// Share images are committed. Slides go to social/ (not committed) for posting.
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { chromium } from 'playwright-core';
import { makeArt } from '../src/lib/makeart.js';
import { bag } from '../src/lib/icons.js';

const root = new URL('../', import.meta.url).pathname;
const guides = JSON.parse(readFileSync(root + 'src/data/guides.json', 'utf8')).filter((g) => g.steps);
const logo = 'data:image/png;base64,' + readFileSync(root + 'public/thequarry-logo.png').toString('base64');
const SITE = 'recycle.thequarry.media';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&family=Space+Grotesk:wght@500;700&display=swap');
  :root { --v-blue:#1d8fd6; --v-glass:#0f8a80; --v-food:#c8a476; --v-hwrc:#60A07D; --v-green:#2f6b3f; --v-special:#d7261e; --v-elsewhere:#6a4c9c; }
  * { box-sizing: border-box; margin: 0; }
  body { font-family: Poppins, sans-serif; color: #111; }
  .frame { position: relative; overflow: hidden; background: #fff; }
  h1, h2, .big { font-family: 'Space Grotesk', sans-serif; letter-spacing: -.01em; }
  .logo { width: 72px; height: 72px; border: 2px solid #111; }
  .kick { font-weight: 600; font-size: 26px; }
  .url { font-weight: 600; }
`;

function shell(w, h, body) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body><div class="frame" style="width:${w}px;height:${h}px">${body}</div></body></html>`;
}

// 1200 x 630 link preview
function og(title, sub, art) {
  return shell(1200, 630, `
    <div style="position:absolute;inset:0;background:#f8fd98"></div>
    <div style="position:absolute;left:64px;top:60px;display:flex;gap:18px;align-items:center"><img class="logo" src="${logo}"><span class="kick">The Quarry</span></div>
    <h1 style="position:absolute;left:64px;top:190px;width:620px;font-size:68px;line-height:1.05">${esc(title)}</h1>
    <p style="position:absolute;left:64px;top:430px;width:600px;font-size:28px;font-weight:500">${esc(sub)}</p>
    <p class="url" style="position:absolute;left:64px;bottom:50px;font-size:24px">${SITE}</p>
    <div style="position:absolute;right:60px;top:75px">${art}</div>`);
}

// 1080 x 1350 carousel slide
function slide(n, total, inner) {
  return shell(1080, 1350, `
    <div style="position:absolute;inset:0;background:#fff"></div>
    <div style="position:absolute;left:0;right:0;top:0;height:120px;background:#f8fd98;border-bottom:3px solid #111;display:flex;align-items:center;gap:18px;padding:0 56px">
      <img class="logo" src="${logo}"><span class="kick">Christmas makes from your recycling</span></div>
    <div style="position:absolute;left:56px;right:56px;top:170px;bottom:120px">${inner}</div>
    <div style="position:absolute;left:56px;right:56px;bottom:44px;display:flex;justify-content:space-between;font-size:26px">
      <span class="url">${SITE}</span><span>${n} / ${total}</span></div>`);
}

function slides(g) {
  const out = [];
  out.push(`<h1 style="font-size:84px;line-height:1.02;margin-bottom:24px">${esc(g.title)}</h1>
    <div style="display:grid;justify-items:center;margin:10px 0 24px">${makeArt(g.art, 560)}</div>
    <p style="font-size:38px;line-height:1.35">${esc(g.intro)}</p>`);
  out.push(`<h2 style="font-size:64px;margin-bottom:26px">You'll need</h2>
    <ul style="font-size:42px;line-height:1.32;padding-left:44px;display:grid;gap:16px">${g.needs.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
    <div style="display:flex;gap:16px;margin-top:40px;flex-wrap:wrap;font-size:30px;font-weight:600">
      <span style="border:3px solid #111;border-radius:999px;padding:8px 22px">${esc(g.time)}</span>
      <span style="border:3px solid #111;border-radius:999px;padding:8px 22px">Age ${esc(g.age)}</span></div>`);
  const half = Math.ceil(g.steps.length / 2);
  [g.steps.slice(0, half), g.steps.slice(half)].forEach((part, k) => {
    out.push(`<h2 style="font-size:64px;margin-bottom:30px">What to do</h2>
      <ol style="list-style:none;padding:0;display:grid;gap:44px">${part.map((s, i) => `
        <li style="display:grid;grid-template-columns:86px 1fr;gap:24px;align-items:start;font-size:46px;line-height:1.3">
          <span style="display:grid;place-items:center;width:78px;height:78px;border-radius:50%;background:#111;color:#f8fd98;font:700 40px 'Space Grotesk'">${k * half + i + 1}</span>
          <span>${s.adult ? '<b style="background:#f8fd98;border:2px solid #111;border-radius:999px;padding:0 14px;font-size:28px;margin-right:10px">Grown-up</b>' : ''}${esc(s.text)}</span></li>`).join('')}</ol>`);
  });
  out.push(`<h2 style="font-size:72px;line-height:1.05;margin-bottom:30px">Made one?<br>Show us</h2>
    <p style="font-size:40px;line-height:1.35;margin-bottom:26px">Post a photo and tag The Quarry, or email <b>editor@thequarry.media</b>.</p>
    <p style="font-size:34px;line-height:1.35;margin-bottom:26px">Photos of the makes, please, not children's faces or names.</p>
    <p style="font-size:34px;line-height:1.35;margin-bottom:40px">${esc(g.leftovers)}</p>
    <p style="font-size:38px;font-weight:600">Full guide: ${SITE}/make/${g.id}</p>`);
  return out.map((inner, i, all) => slide(i + 1, all.length, inner));
}

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, args: ['--no-sandbox'] });
const page = await browser.newPage({ deviceScaleFactor: 1 });
async function shoot(html, w, h, file) {
  await page.setViewportSize({ width: w, height: h });
  await page.setContent(html, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: file, clip: { x: 0, y: 0, width: w, height: h } });
}

mkdirSync(root + 'public/og/make', { recursive: true });
for (const g of guides) {
  await shoot(og(g.title, 'A Christmas make from your recycling, with step-by-step guide', makeArt(g.art, 460)), 1200, 630, `${root}public/og/make/${g.id}.png`);
  const dir = `${root}social/${g.id}`;
  mkdirSync(dir, { recursive: true });
  const ss = slides(g);
  for (let i = 0; i < ss.length; i++) await shoot(ss[i], 1080, 1350, `${dir}/${String(i + 1).padStart(2, '0')}.png`);
}
const trio = `<div style="display:grid;grid-template-columns:repeat(2,230px);gap:10px">${['reindeer', 'baubles', 'globe', 'snowman'].map((k) => makeArt(k, 230)).join('')}</div>`;
await shoot(og('Things to make from your recycling', 'Reindeer, baubles, snow globes and more, with step-by-step guides', trio), 1200, 630, `${root}public/og/make.png`);
const bags = `<div style="display:flex;gap:18px;align-items:flex-end;margin-top:120px">${['blue', 'clear', 'glass', 'food', 'black'].map((b) => bag(b, 84)).join('')}</div>`;
await shoot(og('Which bag?', 'Check where anything goes, and what to put out on your bin night', bags), 1200, 630, `${root}public/og/default.png`);
await browser.close();
writeFileSync(root + 'social/README.txt', 'Generated by scripts/cards.mjs. One folder per guide, slides in posting order.\n');
console.log('done', guides.length, 'guides');
