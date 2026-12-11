import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { weekColour, bagsFor, upcoming, activeNotices } from '../src/lib/schedule.js';

const schedule = JSON.parse(readFileSync(new URL('../src/data/schedule.json', import.meta.url)));

// Blue-week days of each month in 2026, as printed in Guernsey Waste's 2026
// calendar (and in the gov.gg header script that drives its bag icon).
const BLUE_2026 = [
  [4, 5, 6, 7, 8, 9, 10, 18, 19, 20, 21, 22, 23, 24],
  [1, 2, 3, 4, 5, 6, 7, 15, 16, 17, 18, 19, 20, 21],
  [1, 2, 3, 4, 5, 6, 7, 15, 16, 17, 18, 19, 20, 21, 29, 30, 31],
  [1, 2, 3, 4, 12, 13, 14, 15, 16, 17, 18, 26, 27, 28, 29, 30],
  [1, 2, 10, 11, 12, 13, 14, 15, 16, 24, 25, 26, 27, 28, 29, 30],
  [7, 8, 9, 10, 11, 12, 13, 21, 22, 23, 24, 25, 26, 27],
  [5, 6, 7, 8, 9, 10, 11, 19, 20, 21, 22, 23, 24, 25],
  [2, 3, 4, 5, 6, 7, 8, 16, 17, 18, 19, 20, 21, 22, 30, 31],
  [1, 2, 3, 4, 5, 13, 14, 15, 16, 17, 18, 19, 27, 28, 29, 30],
  [1, 2, 3, 11, 12, 13, 14, 15, 16, 17, 25, 26, 27, 28, 29, 30, 31],
  [8, 9, 10, 11, 12, 13, 14, 22, 23, 24, 25, 26, 27, 28],
  [6, 7, 8, 9, 10, 11, 12, 20, 21, 22, 23, 24, 25, 26],
];

test('every day of 2026 matches the printed calendar', () => {
  for (let m = 0; m < 12; m++) {
    const days = new Date(Date.UTC(2026, m + 1, 0)).getUTCDate();
    for (let d = 1; d <= days; d++) {
      const date = `2026-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const expected = BLUE_2026[m].includes(d) ? 'blue' : 'clear';
      assert.equal(weekColour(schedule, date), expected, date);
    }
  }
});

test('area groups pair the bags as the calendar key shows', () => {
  // 10 Dec 2026 is in a blue week, 17 Dec in a clear week.
  assert.deepEqual(bagsFor(schedule, 'st-peter-port', '2026-12-10'), ['blue', 'food', 'black']);
  assert.deepEqual(bagsFor(schedule, 'st-peter-port', '2026-12-17'), ['clear', 'food', 'glass']);
  assert.deepEqual(bagsFor(schedule, 'castel', '2026-12-10'), ['blue', 'food', 'glass']);
  assert.deepEqual(bagsFor(schedule, 'castel', '2026-12-17'), ['clear', 'food', 'black']);
});

test('tonight and next set-out night for a Thursday household', () => {
  const ev = upcoming(schedule, 'vale', 4, '2026-12-10');
  assert.equal(ev[0].date, '2026-12-10');
  assert.equal(ev[0].isToday, true);
  assert.deepEqual(ev[0].bags, ['blue', 'food', 'glass']);
  assert.equal(ev[1].date, '2026-12-17');
  assert.deepEqual(ev[1].bags, ['clear', 'food', 'black']);
});

test('St Sampson recycling bag goes out on Sunday, the rest on the usual night', () => {
  const ev = upcoming(schedule, 'st-sampson', 3, '2026-12-11');
  assert.equal(ev[0].date, '2026-12-13'); // Sunday, clear week
  assert.deepEqual(ev[0].bags, ['clear']);
  assert.equal(ev[1].date, '2026-12-16'); // Wednesday
  assert.deepEqual(ev[1].bags, ['food', 'glass']);
});

test('notices: chosen parish, unlisted parishes, and no parish', () => {
  assert.equal(activeNotices(schedule, '2026-12-11', 'castel').length, 0);
  assert.equal(activeNotices(schedule, '2026-12-24', 'castel').length, 0);
  assert.equal(activeNotices(schedule, '2026-12-24', 'vale').length, 0);
  assert.equal(activeNotices(schedule, '2026-12-24').length, 1);
  assert.equal(activeNotices(schedule, '2027-01-04').length, 0);
});

const nights = (parish, night, from, n = 3) => upcoming(schedule, parish, night, from, n).map((e) => [e.date, e.bags.join('+'), e.movedFromDate || '']);

test('Christmas: Castel Thursday nights move to Saturday 26 and Friday 1', () => {
  assert.deepEqual(nights('castel', 4, '2026-12-21'), [
    ['2026-12-26', 'blue+food+glass', '2026-12-24'],
    ['2027-01-01', 'clear+food+black', '2026-12-31'],
    ['2027-01-07', 'blue+food+glass', ''],
  ]);
});

test('Christmas: on Friday 1 January the moved night is tonight', () => {
  const [e] = upcoming(schedule, 'castel', 4, '2027-01-01', 1);
  assert.equal(e.date, '2027-01-01');
  assert.equal(e.isToday, true);
});

test('Christmas: Torteval moves a day earlier, and the 24th then shows the next night', () => {
  assert.deepEqual(nights('torteval', 4, '2026-12-21', 2), [['2026-12-23', 'blue+food+glass', '2026-12-24'], ['2026-12-30', 'clear+food+black', '2026-12-31']]);
  assert.equal(upcoming(schedule, 'torteval', 4, '2026-12-24', 1)[0].date, '2026-12-30');
});

test('Christmas: St Pierre du Bois and other nights are unaffected', () => {
  assert.equal(upcoming(schedule, 'st-pierre-du-bois', 4, '2026-12-21', 1)[0].date, '2026-12-24');
  assert.equal(upcoming(schedule, 'castel', 0, '2026-12-27', 1)[0].date, '2026-12-27');
  assert.equal(upcoming(schedule, 'castel', 1, '2026-12-28', 1)[0].date, '2026-12-28');
});

test('Christmas: St Sampson Thursday rest moves, Sunday recycling does not', () => {
  assert.deepEqual(nights('st-sampson', 4, '2026-12-21', 3), [
    ['2026-12-26', 'food+black', '2026-12-24'],
    ['2026-12-27', 'clear', ''],
    ['2027-01-01', 'food+glass', '2026-12-31'],
  ]);
});
