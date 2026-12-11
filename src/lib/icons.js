// Hand-drawn SVGs shared by the Astro pages (set:html) and the browser widgets
// (innerHTML). Every string here is static, so it is safe to inject.

// ---- Bags: 48 x 56 drawings of what sits on the doorstep ----

const SACK = 'M14 22 C7 29 6 46 13 52 Q24 55 35 52 C42 46 41 29 34 22 Z';
const NECK = 'M19 22 L29 22 L27 15 L21 15 Z';
const EARS = 'M21 15 C16 13 14 8 17 7 C20 6 22 10 23 13 Z M27 15 C32 13 34 8 31 7 C28 6 26 10 25 13 Z';

function sack(fill, stroke, extra = '') {
  return `<path d="${SACK}" style="fill:${fill}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>` +
    `<path d="${NECK}" style="fill:${fill}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>` +
    `<path d="${EARS}" style="fill:${fill}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>` + extra;
}

function badge(fill, inner, innerStroke = '#fff') {
  return `<circle cx="24" cy="30" r="20" style="fill:${fill}" stroke="#111" stroke-width="2"/>` +
    `<g transform="translate(12 18)" fill="none" stroke="${innerStroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inner}</g>`;
}

const BAG_ART = {
  blue: sack('var(--v-blue)', '#111', '<path d="M13 32 C12 38 13 44 16 48" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".55"/>'),
  clear: sack('#fff', '#111',
    '<path d="M15 33h18 M14 39h20 M16 45h16" stroke="#111" stroke-width="1.3" stroke-dasharray="3 3" opacity=".55"/>'),
  black: sack('#111', '#111', '<path d="M13 32 C12 38 13 44 16 48" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".35"/>'),
  glass:
    '<path d="M16 20 V12 a8 8 0 0 1 16 0 V20" fill="none" stroke="#111" stroke-width="2.4" stroke-linecap="round"/>' +
    '<rect x="8" y="18" width="32" height="35" rx="3" style="fill:var(--v-glass)" stroke="#111" stroke-width="2"/>' +
    '<path d="M22 25h4v5c2 1 3 3 3 5v13h-10V35c0-2 1-4 3-5z" fill="#fff"/>',
  food:
    '<path d="M14 13 Q24 1 34 13" fill="none" stroke="#111" stroke-width="2.4" stroke-linecap="round"/>' +
    '<rect x="8" y="13" width="32" height="7" rx="2" style="fill:var(--v-food)" stroke="#111" stroke-width="2"/>' +
    '<path d="M10 20 L38 20 L35 53 L13 53 Z" style="fill:var(--v-food)" stroke="#111" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M19 36c-2-3 1-7 5-5 4-2 7 2 5 5-1 3-3 6-5 6s-4-3-5-6z M24 31c0-2 1-3 3-4" fill="none" stroke="#111" stroke-width="1.6" stroke-linecap="round"/>',
  hwrc: badge('var(--v-hwrc)', '<path d="M2 21V10l10-7 10 7v11 M7 21v-8h10v8 M7 16h10"/>', '#111'),
  green: badge('var(--v-green)', '<path d="M4 20c0-9 5-14 16-16-1 10-6 16-16 16z M4 20l8-8"/>'),
  special: badge('var(--v-special)', '<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M21 10v4 M5 4l14 16"/>'),
  elsewhere: badge('var(--v-elsewhere)', '<path d="M12 22s-7-7-7-12a7 7 0 0 1 14 0c0 5-7 12-7 12z"/><circle cx="12" cy="10" r="2.5"/>'),
  split: badge('#f8fd98', '<path d="M12 2v7 M12 9 L4 18 M12 9 L20 18 M4 18l0-5 M4 18h5 M20 18l0-5 M20 18h-5"/>', '#111'),
};

export function bag(kind, size = 48, title = '') {
  const art = BAG_ART[kind] || BAG_ART.black;
  const h = Math.round((size * 56) / 48);
  const label = title ? `role="img" aria-label="${title}"` : 'aria-hidden="true"';
  return `<svg class="bagart" viewBox="0 0 48 56" width="${size}" height="${h}" ${label}>${art}</svg>`;
}

// ---- Item icons: 24 x 24 line drawings ----

const P = (d) => `<path d="${d}"/>`;
export const ICONS = {
  bottle: P('M10 2h4v3l2 3v13a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V8l2-3z M8 12h8'),
  glassbottle: P('M10 2h4v5c2 1 3 3 3 5v10H7V12c0-2 1-4 3-5z'),
  can: '<ellipse cx="12" cy="5" rx="5" ry="2"/>' + P('M7 5v14c0 1.1 2.2 2 5 2s5-.9 5-2V5'),
  tube: '<ellipse cx="12" cy="5" rx="3.5" ry="1.6"/>' + P('M8.5 5v14c0 .9 1.6 1.6 3.5 1.6s3.5-.7 3.5-1.6V5'),
  spray: P('M8 9h8v12H8z M9.5 9V6h4v3 M13.5 6h3 M19 4v.5 M19 7v.5 M21 5.5v.5'),
  carton: P('M7 9l2.5-6h5L17 9v12H7z M7 9h10 M12 3v6'),
  pot: P('M4 5h16 M5 8h14l-2 12H7z'),
  tray: P('M2 10h20 M3 10l2 8h14l2-8'),
  foil: P('M4 9l4-4 5 2 6-2 1 6-2 6-6 3-5-2-3-5z M8 10l4 2 4-2'),
  lid: P('M5 10l2 10h10l2-10 M4 10h7 M11 10c3-1 6-4 8-7'),
  film: P('M6 7l2 14h8l2-14 M6 7l2-3 2 3 2-3 2 3 2-3 2 3'),
  pouch: P('M7 3h10v18H7z M7 6h10 M10 12h4'),
  bag: P('M5 8h14l-1 13H6z M9 8V6a3 3 0 0 1 6 0v2'),
  paper: P('M5 3h10l4 4v14H5z M8 10h8 M8 14h8 M8 18h5'),
  envelope: '<rect x="3" y="6" width="18" height="13" rx="1"/>' + P('M3 7l9 6 9-6'),
  box: P('M3 8l9-4 9 4v9l-9 4-9-4z M3 8l9 4 9-4 M12 12v9'),
  gift: '<rect x="3" y="10" width="18" height="11"/>' + P('M2 10h20 M12 10v11 M12 10c-2-4-6-5-6-2s6 2 6 2 6 1 6-2-4-2-6 2'),
  pizza: P('M3 5c6-2.5 12-2.5 18 0L12 21z M9 9h.01 M14 10h.01 M11 14h.01'),
  jar: P('M8 3h8v3H8z M7 6h10v14a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z'),
  wineglass: P('M7 3h10c0 5-2 8-5 8s-5-3-5-8z M12 11v8 M8 21h8'),
  window: '<rect x="4" y="3" width="16" height="18" rx="1"/>' + P('M12 3v18 M4 12h16'),
  mug: P('M5 6h11v11a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z M16 9h2a2 2 0 0 1 0 4h-2'),
  apple: P('M12 7c-2-2-7-1-7 5 0 5 3 9 5 9 1 0 1.5-.5 2-.5s1 .5 2 .5c2 0 5-4 5-9 0-6-5-7-7-5z M12 7c0-2 1-4 3-4'),
  egg: P('M12 3c-4 0-7 6-7 11a7 7 0 0 0 14 0c0-5-3-11-7-11z'),
  bin: P('M4 6h16 M9 6V4h6v2 M6 6l1 15h10l1-15'),
  battery: '<rect x="3" y="7" width="16" height="10" rx="2"/>' + P('M21 10v4 M7 12h4 M9 10v4'),
  vape: '<rect x="9" y="5" width="6" height="16" rx="2"/>' + P('M10.5 5V2h3v3 M12 14v3'),
  plug: P('M9 2v5 M15 2v5 M6 7h12v4a6 6 0 0 1-12 0z M12 17v5'),
  phone: '<rect x="7" y="2" width="10" height="20" rx="2"/>' + P('M11 18h2'),
  tv: '<rect x="2" y="5" width="20" height="13" rx="1"/>' + P('M8 21h8'),
  bulb: P('M9 18h6 M10 21h4 M12 3a6 6 0 0 0-3 11v4h6v-4a6 6 0 0 0-3-11z'),
  disc: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/>',
  shirt: P('M8 3l-5 3 2 4 3-1v12h8V9l3 1 2-4-5-3c0 2-2 3-4 3S8 5 8 3z'),
  toy: '<rect x="3" y="12" width="8" height="8"/><rect x="13" y="12" width="8" height="8"/><rect x="8" y="4" width="8" height="8"/>',
  hanger: P('M12 7a2 2 0 1 0-2-2 M12 7v2L3 16h18l-9-7'),
  bowl: P('M3 9h18l-2 10H5z M2 9h20'),
  plant: P('M6 12h12l-2 9H8z M12 12V7 M12 7c-3 0-5-2-5-4 3 0 5 2 5 4z M12 9c2 0 4-2 4-4-2 0-4 2-4 4z'),
  pan: '<circle cx="9" cy="13" r="6"/>' + P('M15 13h7'),
  drop: P('M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z'),
  sofa: P('M4 11V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3 M2 11h20v6H2z M4 17v3 M20 17v3'),
  bike: '<circle cx="6" cy="16" r="4"/><circle cx="18" cy="16" r="4"/>' + P('M6 16l4-8h6l2 8 M10 8l3 8'),
  gas: P('M8 8a4 4 0 0 1 8 0v13H8z M10 3h4v2'),
  leaf: P('M5 19c0-9 5-14 15-15-1 10-6 15-15 15z M5 19l8-8'),
  cable: P('M4 20c4 0 4-6 8-6s4-6 8-6 M18 3v5 M21 4l-3 4'),
  book: P('M4 4h7a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4z M20 4h-7a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h7z'),
  specs: '<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/>' + P('M10 14c1-1 3-1 4 0 M3 14V9l2-3 M21 14V9l-2-3'),
  coin: '<circle cx="12" cy="12" r="9"/>' + P('M14.5 9a2.5 2.5 0 0 0-5 0c0 3 5 2 5 5a2.5 2.5 0 0 1-5 0 M12 5v2 M12 17v2'),
  tyre: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>' + P('M12 3v3 M12 18v3 M3 12h3 M18 12h3'),
  flame: P('M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-3 0-5 1-8z'),
  alarm: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="1.5"/>' + P('M8 9h.01 M16 9h.01 M8 15h.01 M16 15h.01'),
  rug: P('M3 7h18v10H3z M3 7l-1-1 M3 17l-1 1 M21 7l1-1 M21 17l1 1 M7 10h10 M7 14h10'),
  plank: P('M3 8l14-4 4 3-14 4z M3 8v4l4 3v-4 M7 15l14-4V7'),
  case: '<rect x="3" y="7" width="18" height="13" rx="2"/>' + P('M9 7V4h6v3 M3 12h18'),
  warning: P('M12 3l10 18H2z M12 10v5 M12 18h.01'),
};

export function icon(name, size = 22) {
  const inner = ICONS[name] || ICONS.bin;
  return `<svg class="ico" viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
}
