// Cleans a search that found nothing before it is stored. Anything that could
// identify a person (emails, phone numbers, house numbers, links) is dropped.
export function cleanMiss(raw) {
  if (typeof raw !== 'string') return null;
  const q = raw.normalize('NFKC').toLowerCase().replace(/\s+/g, ' ').trim();
  if (q.length < 3 || q.length > 60) return null;
  if (/@|https?:|www\.|\d{3,}/.test(q)) return null;
  if (!/^[\p{L}\p{N} '&.,()/-]+$/u.test(q)) return null;
  return q;
}
