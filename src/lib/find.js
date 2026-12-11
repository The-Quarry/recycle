// Item search. Works word by word: every word the reader types has to match a
// word in the item's name or synonyms, allowing for plurals, the start of a
// word while typing, and small typos in longer words. A word that resembles
// nothing ("tigers") returns nothing, rather than the nearest letters.

const STOP = new Set(['a', 'an', 'and', 'the', 'of', 'my', 'in', 'for', 'with', 'to', 'can', 'i', 'it', 'is', 'do', 'does',
  'where', 'which', 'what', 'go', 'goes', 'put', 'recycle', 'recycling', 'recyclable', 'bin', 'old', 'empty', 'used']);

const words = (s) => s.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').split(/[^a-z0-9]+/).filter(Boolean);

export function stem(w) {
  if (w.length > 4 && w.endsWith('ies')) return w.slice(0, -3) + 'y';
  if (w.length > 4 && /(ches|shes|xes|sses)$/.test(w)) return w.slice(0, -2);
  if (w.length > 3 && w.endsWith('s') && !w.endsWith('ss')) return w.slice(0, -1);
  return w;
}

// Optimal string alignment distance (Levenshtein plus swapped neighbours).
export function distance(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}

const allowed = (n) => (n <= 4 ? 0 : n <= 7 ? 1 : 2);

// How well one typed word matches one item word: lower is better, null is no match.
function wordScore(q, t, isLast) {
  if (q === t) return 0;
  const qs = stem(q), ts = stem(t);
  if (qs === ts) return 0.05;
  if (isLast && t.startsWith(q)) return q.length >= 3 ? 0.1 : 0.3; // still typing
  if (q.length < 4) return null;
  const d = distance(qs, ts);
  return d <= allowed(qs.length) ? 0.2 + 0.1 * d : null;
}

export function makeFinder(entries) {
  const index = entries.map((item) => {
    const nameStems = new Set(words(item.name).map(stem));
    const tokens = new Set();
    const phrases = new Set();
    for (const phrase of [item.name, ...(item.synonyms || [])]) {
      const ws = words(phrase);
      ws.forEach((w) => tokens.add(w));
      for (let i = 0; i < ws.length - 1; i++) tokens.add(ws[i] + ws[i + 1]); // "coat hanger" also as "coathanger"
      if (ws.length > 1) tokens.add(ws.join(''));
      phrases.add(ws.map(stem).join(' '));
    }
    return { item, tokens: [...tokens], nameStems, phrases };
  });

  function run(use) {
    const results = [];
    for (const { item, tokens, nameStems, phrases } of index) {
      let total = 0;
      let ok = true;
      use.forEach((q, i) => {
        if (!ok) return;
        let best = null;
        let bestTok = '';
        for (const t of tokens) {
          const s = wordScore(q, t, i === use.length - 1);
          if (s != null && (best == null || s < best)) { best = s; bestTok = t; }
          if (best === 0) break;
        }
        if (best == null) ok = false;
        else total += best - (nameStems.has(stem(bestTok)) ? 0.05 : 0); // prefer matches in the item's own name
      });
      if (!ok) continue;
      let score = total / use.length;
      if (phrases.has(use.map(stem).join(' '))) score -= 0.2; // typed an exact name or synonym
      results.push({ item, score });
    }
    return results.sort((a, b) => a.score - b.score || a.item.name.length - b.item.name.length);
  }

  return function find(query, limit = 8) {
    const typed = words(query);
    const qs = typed.filter((w) => !STOP.has(w));
    const use = qs.length ? qs : typed;
    if (!use.length || use.join('').length < 2) return [];
    let results = run(use);
    if (!results.length && use.length > 1) results = run([use.join('')]); // "hair spray" as "hairspray"
    return results.slice(0, limit).map((r) => r.item);
  };
}
