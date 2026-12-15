// Builds an iCalendar feed of set-out nights for one parish and night.
import { events, activeNotices, beyondConfirmed, toDay, parishById } from './schedule.js';
import { VERDICTS } from './verdicts.js';

const NIGHTS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const TIMEZONE = [
  'BEGIN:VTIMEZONE', 'TZID:Europe/London',
  'BEGIN:DAYLIGHT', 'TZOFFSETFROM:+0000', 'TZOFFSETTO:+0100', 'TZNAME:BST',
  'DTSTART:19700329T010000', 'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU', 'END:DAYLIGHT',
  'BEGIN:STANDARD', 'TZOFFSETFROM:+0100', 'TZOFFSETTO:+0000', 'TZNAME:GMT',
  'DTSTART:19701025T020000', 'RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU', 'END:STANDARD',
  'END:VTIMEZONE',
];

export function escapeText(s) {
  return String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
}

// Lines longer than 75 octets are folded with CRLF + space (RFC 5545 3.1).
export function fold(line) {
  const bytes = new TextEncoder().encode(line);
  if (bytes.length <= 75) return line;
  const out = [];
  let cur = '';
  let len = 0;
  for (const ch of line) {
    const n = new TextEncoder().encode(ch).length;
    if (len + n > (out.length ? 74 : 75)) { out.push(cur); cur = ''; len = 0; }
    cur += ch;
    len += n;
  }
  out.push(cur);
  return out.join('\r\n ');
}

const compact = (isoDate) => isoDate.replace(/-/g, '');

// When the reminder fires on each set-out night. 4pm, so it arrives in daylight
// in winter, before most people have put their bags out.
export const REMINDER = { start: '160000', end: '161500', label: '4pm' };

export function feedPath(parishId, night) {
  return `/calendar/${parishId}-${NIGHTS[night].toLowerCase()}.ics`;
}

export function buildFeed(schedule, parishId, night, { now = new Date(), site = 'https://recycle.thequarry.media', days = 365 } = {}) {
  const parish = parishById(schedule, parishId);
  const today = toDay(now);
  const from = today - 7 * 86400000;
  const to = today + days * 86400000;
  const stamp = now.toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
  const name = `Bin night: ${parish.name}, ${NIGHTS[night]}`;

  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//The Quarry//Which bag//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    `X-WR-CALNAME:${escapeText(name)}`, 'X-WR-TIMEZONE:Europe/London',
    'REFRESH-INTERVAL;VALUE=DURATION:P1D', 'X-PUBLISHED-TTL:P1D',
    ...TIMEZONE,
  ];

  for (const e of events(schedule, parishId, night, from, to)) {
    const bags = e.bags.map((b) => VERDICTS[b].label);
    const notes = [`Put out tonight: ${bags.join(', ')}.`];
    if (e.movedFromDate) {
      const was = new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(e.movedFromDate + 'T00:00:00Z'));
      notes.push(`Moved from ${was} for the holidays.`);
    }
    for (const n of activeNotices(schedule, e.day, parishId)) notes.push(n.text);
    if (beyondConfirmed(schedule, e.day)) notes.push('Based on the current pattern; the new year calendar is not yet confirmed. Check gov.gg/mybinnight.');
    notes.push(`Not sure what goes where? ${site}/`);
    const d = compact(e.date);
    lines.push(
      'BEGIN:VEVENT',
      `UID:${e.date}-${parishId}-${night}@recycle.thequarry.media`,
      `DTSTAMP:${stamp}`,
      `DTSTART;TZID=Europe/London:${d}T${REMINDER.start}`,
      `DTEND;TZID=Europe/London:${d}T${REMINDER.end}`,
      `SUMMARY:${escapeText((e.movedFromDate ? 'Bins tonight (moved): ' : 'Bins tonight: ') + bags.join(', ').toLowerCase())}`,
      `DESCRIPTION:${escapeText(notes.join('\n\n'))}`,
      `URL:${site}/`,
      'TRANSP:TRANSPARENT',
      'BEGIN:VALARM', 'ACTION:DISPLAY', 'TRIGGER:PT0M', `DESCRIPTION:${escapeText('Put out: ' + bags.join(', '))}`, 'END:VALARM',
      'END:VEVENT',
    );
  }
  lines.push('END:VCALENDAR');
  return lines.map(fold).join('\r\n') + '\r\n';
}
