import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildFeed, fold, escapeText, feedPath } from '../src/lib/ics.js';

const schedule = JSON.parse(readFileSync(new URL('../src/data/schedule.json', import.meta.url)));
const now = new Date('2026-12-11T12:00:00Z');

test('feed paths read naturally', () => {
  assert.equal(feedPath('castel', 4), '/calendar/castel-thursday.ics');
});

test('Thursday feed for Castel starts with the right nights and bags', () => {
  const ics = buildFeed(schedule, 'castel', 4, { now });
  assert.match(ics, /^BEGIN:VCALENDAR\r\n/);
  assert.match(ics, /DTSTART;TZID=Europe\/London:20261217T180000\r\nDTEND;TZID=Europe\/London:20261217T181500\r\nSUMMARY:Bins tonight: clear bag\\, food caddy\\, black bag/);
  const count = (ics.match(/BEGIN:VEVENT/g) || []).length;
  assert.ok(count >= 53 && count <= 54, `expected a year of weekly events, got ${count}`);
});

test('moved holiday nights appear on their new date, saying so', () => {
  const ics = buildFeed(schedule, 'castel', 4, { now }).replace(/\r\n /g, '');
  assert.ok(!ics.includes('20261224T180000'));
  const boxing = ics.split('BEGIN:VEVENT').find((e) => e.includes('20261226T180000'));
  assert.match(boxing, /SUMMARY:Bins tonight \(moved\)/);
  assert.match(boxing, /Moved from Thursday 24 December/);
});

test('parishes not in the changes get the check-gov.gg note', () => {
  const ics = buildFeed(schedule, 'vale', 4, { now }).replace(/\r\n /g, '');
  const eve = ics.split('BEGIN:VEVENT').find((e) => e.includes('20261224T180000'));
  assert.match(eve, /isn't in the Christmas changes/);
});

test('every line is 75 octets or fewer', () => {
  for (const line of buildFeed(schedule, 'st-sampson', 3, { now }).split('\r\n')) {
    assert.ok(new TextEncoder().encode(line).length <= 75, line);
  }
  assert.equal(fold('x'.repeat(80)).split('\r\n ').join(''), 'x'.repeat(80));
});

test('text is escaped', () => {
  assert.equal(escapeText('a, b; c\\d\ne'), 'a\\, b\\; c\\\\d\\ne');
});
