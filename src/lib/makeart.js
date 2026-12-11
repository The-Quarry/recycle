// Illustrations of finished makes, drawn in the Quarry style (240 x 240).
// Static strings, safe for set:html and for rendering share images.

const INK = '#111111', YEL = '#f8fd98', GREEN = '#60A07D', RED = '#d7261e', BLUE = '#1d8fd6',
  CARD = '#c9a476', BROWN = '#9a6a3a', SILVER = '#c9cdd3', WHITE = '#ffffff', ORANGE = '#f08a24';

function starPoints(cx, cy, r1, r2, n = 5, rot = -90) {
  const pts = [];
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 ? r2 : r1;
    const a = ((rot + (i * 180) / n) * Math.PI) / 180;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(' ');
}

const bg = `<circle cx="120" cy="120" r="112" fill="${YEL}" stroke="${INK}" stroke-width="3"/>`;

function zigzag(x0, x1, y, h = 5, step = 8) {
  let d = `M${x0} ${y}`;
  for (let x = x0 + step, up = true; x <= x1; x += step, up = !up) d += ` L${x} ${y + (up ? -h : h)}`;
  return d;
}

const ART = {
  reindeer: () => `${bg}
    <g stroke="#6b4423" stroke-width="7" stroke-linecap="round" fill="none">
      <path d="M102 82 L80 40 M89 58 L68 52 M84 48 L92 30"/><path d="M138 82 L160 40 M151 58 L172 52 M156 48 L148 30"/>
    </g>
    <rect x="88" y="78" width="64" height="124" rx="8" fill="${BROWN}" stroke="${INK}" stroke-width="3"/>
    <ellipse cx="120" cy="80" rx="32" ry="8" fill="#7d5530" stroke="${INK}" stroke-width="3"/>
    <circle cx="106" cy="122" r="10" fill="${WHITE}" stroke="${INK}" stroke-width="2"/><circle cx="108" cy="124" r="4.5" fill="${INK}"/>
    <circle cx="134" cy="122" r="10" fill="${WHITE}" stroke="${INK}" stroke-width="2"/><circle cx="136" cy="124" r="4.5" fill="${INK}"/>
    <circle cx="120" cy="148" r="10" fill="${RED}" stroke="${INK}" stroke-width="2"/>
    <path d="M107 164 Q120 174 133 164" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
    <rect x="88" y="182" width="64" height="9" fill="${GREEN}" stroke="${INK}" stroke-width="2"/>`,

  baubles: () => {
    const b = (x, y, c) => `<line x1="${x}" y1="${y - 60}" x2="${x}" y2="${y - 30}" stroke="${INK}" stroke-width="2"/>
      <circle cx="${x}" cy="${y}" r="30" fill="${c}" stroke="${INK}" stroke-width="3"/>
      <path d="${zigzag(x - 30, x + 30, y, 4, 7.5)}" fill="none" stroke="${INK}" stroke-width="2"/>
      <circle cx="${x - 10}" cy="${y - 14}" r="3.5" fill="${WHITE}"/><circle cx="${x + 9}" cy="${y + 15}" r="3.5" fill="${WHITE}"/><circle cx="${x + 12}" cy="${y - 9}" r="3" fill="${WHITE}"/>`;
    return `${bg}<path d="M28 58 Q120 88 212 58" fill="none" stroke="${GREEN}" stroke-width="6" stroke-linecap="round"/>
      ${b(72, 128, RED)}${b(120, 160, GREEN)}${b(168, 126, BLUE)}`;
  },

  chain: () => {
    const cols = [RED, GREEN, BLUE, ORANGE, '#7a4fb0'];
    let out = bg;
    let i = 0;
    for (let x = 44; x <= 196; x += 19, i++) {
      const y = 84 + (1 - ((x - 120) / 80) ** 2) * 70;
      const vert = i % 2 === 1;
      out += `<ellipse cx="${x}" cy="${y.toFixed(1)}" rx="${vert ? 8 : 17}" ry="${vert ? 16 : 10}" fill="none" stroke="${cols[i % cols.length]}" stroke-width="7"/>`;
    }
    return out;
  },

  star: () => `${bg}<line x1="120" y1="14" x2="120" y2="42" stroke="${INK}" stroke-width="2"/>
    <polygon points="${starPoints(120, 128, 88, 38)}" fill="${CARD}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="120" cy="47" r="4" fill="${YEL}" stroke="${INK}" stroke-width="2"/>
    ${[[100, 110, RED], [140, 112, GREEN], [120, 140, WHITE], [96, 152, GREEN], [146, 150, RED], [120, 92, WHITE], [70, 120, WHITE], [170, 120, WHITE]]
      .map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="6" fill="${c}" stroke="${INK}" stroke-width="1.5"/>`).join('')}`,

  tags: () => {
    const tag = (fill) => `<path d="M50 90 L72 66 H196 V154 H72 L50 130 Z" fill="${fill}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="72" cy="110" r="7" fill="${YEL}" stroke="${INK}" stroke-width="2"/>`;
    return `${bg}
      <g transform="rotate(-14 120 120) translate(4 -26)">${tag(CARD)}</g>
      <g transform="rotate(6 120 120) translate(0 22)">${tag('#b9bab2')}
        <polygon points="150,86 132,122 168,122" fill="${GREEN}" stroke="${INK}" stroke-width="2"/><rect x="146" y="122" width="8" height="10" fill="${BROWN}"/>
        <path d="M92 100 H122 M92 116 H120 M92 132 H116" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></g>
      <path d="M70 154 C40 170 44 200 70 204 C92 207 96 186 80 182" fill="none" stroke="${RED}" stroke-width="4" stroke-linecap="round"/>`;
  },

  globe: () => `${bg}
    <rect x="62" y="56" width="116" height="134" rx="34" fill="#d9eff8" stroke="${INK}" stroke-width="3"/>
    <rect x="82" y="178" width="76" height="12" fill="#d9eff8" stroke="${INK}" stroke-width="3"/>
    <rect x="72" y="188" width="96" height="26" rx="5" fill="${RED}" stroke="${INK}" stroke-width="3"/>
    <polygon points="120,92 94,140 146,140" fill="${GREEN}" stroke="${INK}" stroke-width="2.5"/>
    <polygon points="120,116 88,168 152,168" fill="${GREEN}" stroke="${INK}" stroke-width="2.5"/>
    <rect x="113" y="168" width="14" height="10" fill="${BROWN}" stroke="${INK}" stroke-width="2"/>
    ${[[84, 82], [150, 78], [100, 70], [160, 110], [78, 120], [138, 96], [92, 154], [156, 150], [130, 74], [112, 102]]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="${WHITE}" stroke="#9fb3bd" stroke-width="1"/>`).join('')}`,

  lantern: () => `${bg}
    <defs><clipPath id="jarclip"><rect x="68" y="76" width="104" height="132" rx="20"/></clipPath></defs>
    <path d="M86 70 Q120 18 154 70" fill="none" stroke="#666" stroke-width="4"/>
    <rect x="68" y="76" width="104" height="132" rx="20" fill="#fff6c2"/>
    <g clip-path="url(#jarclip)" opacity=".82">
      <polygon points="60,70 130,70 110,130 60,120" fill="${RED}"/><polygon points="130,70 180,70 180,126 112,124" fill="${ORANGE}"/>
      <polygon points="60,118 112,126 100,180 60,190" fill="${GREEN}"/><polygon points="110,122 180,124 180,182 98,180" fill="${BLUE}"/>
      <polygon points="60,186 102,178 180,180 180,220 60,220" fill="#7a4fb0"/>
    </g>
    <circle cx="120" cy="150" r="26" fill="#fffbe0" opacity=".85"/>
    <rect x="108" y="150" width="24" height="12" rx="2" fill="${WHITE}" stroke="${INK}" stroke-width="2"/>
    <path d="M120 128 C128 138 126 146 120 150 C114 146 112 138 120 128 Z" fill="#ffc21a" stroke="${INK}" stroke-width="1.5"/>
    <rect x="68" y="76" width="104" height="132" rx="20" fill="none" stroke="${INK}" stroke-width="3"/>
    <rect x="80" y="62" width="80" height="16" rx="3" fill="#888" stroke="${INK}" stroke-width="3"/>`,

  bells: () => {
    const bell = (x, y, fill, rot) => `<g transform="rotate(${rot} ${x} ${y})">
      <path d="M${x - 18} ${y} L${x + 18} ${y} L${x + 30} ${y + 62} L${x - 30} ${y + 62} Z" fill="${fill}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M${x - 10} ${y + 14} l6 10 M${x + 8} ${y + 24} l-5 12 M${x - 16} ${y + 44} l9 4" stroke="${WHITE}" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>
      <rect x="${x - 32}" y="${y + 60}" width="64" height="7" rx="3" fill="${fill}" stroke="${INK}" stroke-width="2.5"/>
      <circle cx="${x}" cy="${y + 76}" r="7" fill="${YEL}" stroke="${INK}" stroke-width="2.5"/>
      <line x1="${x}" y1="${y + 62}" x2="${x}" y2="${y + 69}" stroke="${INK}" stroke-width="2"/></g>`;
    return `${bg}
      <path d="M120 34 L94 92 M120 34 L148 98" stroke="${RED}" stroke-width="4" stroke-linecap="round"/>
      ${bell(92, 92, SILVER, 8)}${bell(150, 98, RED, -8)}
      <path d="M120 36 C100 18 92 44 120 38 C148 44 140 18 120 36 Z" fill="${RED}" stroke="${INK}" stroke-width="2.5"/>
      <circle cx="120" cy="37" r="5" fill="${RED}" stroke="${INK}" stroke-width="2"/>`;
  },

  snowman: () => {
    const top = (y) => `<circle cx="120" cy="${y}" r="25" fill="${WHITE}" stroke="${INK}" stroke-width="3"/><circle cx="120" cy="${y}" r="18" fill="none" stroke="#d5d5d0" stroke-width="2"/>`;
    return `${bg}
      <rect x="92" y="24" width="56" height="196" rx="8" fill="${CARD}" stroke="${INK}" stroke-width="3"/>
      ${top(66)}${top(120)}${top(174)}
      <circle cx="112" cy="60" r="3" fill="${INK}"/><circle cx="128" cy="60" r="3" fill="${INK}"/>
      <polygon points="120,66 142,71 120,74" fill="${ORANGE}" stroke="${INK}" stroke-width="1.5"/>
      <path d="M110 78 Q120 84 130 78" fill="none" stroke="${INK}" stroke-width="2"/>
      <rect x="94" y="90" width="52" height="10" rx="4" fill="${RED}" stroke="${INK}" stroke-width="2"/>
      <path d="M134 98 l6 22 l9 -3 l-5 -19" fill="${RED}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="120" cy="114" r="3.5" fill="${INK}"/><circle cx="120" cy="128" r="3.5" fill="${INK}"/><circle cx="120" cy="168" r="3.5" fill="${INK}"/><circle cx="120" cy="182" r="3.5" fill="${INK}"/>`;
  },

  foilstars: () => {
    const s = (cx, cy, r, n) => {
      const pts = starPoints(cx, cy, r, r * 0.45);
      const tips = pts.split(' ').filter((_, i) => i % 2 === 0);
      return `<line x1="${cx}" y1="44" x2="${cx}" y2="${cy - r}" stroke="${INK}" stroke-width="2"/>
        <polygon points="${pts}" fill="${SILVER}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
        ${tips.map((t) => `<line x1="${cx}" y1="${cy}" x2="${t.split(',')[0]}" y2="${t.split(',')[1]}" stroke="${WHITE}" stroke-width="2" opacity=".9"/>`).join('')}
        <path d="M${cx - r * 0.3} ${cy - r * 0.1} l${r * 0.15} ${-r * 0.15}" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>`;
    };
    return `${bg}<path d="M40 44 H200" stroke="${BROWN}" stroke-width="8" stroke-linecap="round"/>
      ${s(72, 120, 34)}${s(124, 162, 40)}${s(172, 110, 30)}`;
  },
};

export const ART_KEYS = Object.keys(ART);

export function makeArt(key, size = 240, title = '') {
  const draw = ART[key];
  if (!draw) return '';
  const label = title ? `role="img" aria-label="${title}"` : 'aria-hidden="true"';
  return `<svg class="makeart" viewBox="0 0 240 240" width="${size}" height="${size}" ${label}>${draw()}</svg>`;
}
