import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { makeFinder, stem, distance } from '../src/lib/find.js';

const entries = JSON.parse(readFileSync(new URL('../src/data/items.json', import.meta.url)))
  .map(({ id, name, synonyms, verdict }) => ({ id, name, synonyms, verdict }));
const find = makeFinder(entries);
const top = (q) => find(q, 1)[0]?.id ?? null;

test('words that resemble no item find nothing', () => {
  for (const q of ['tiger', 'tigers', 'zebra', 'giraffe', 'coffee pods']) assert.deepEqual(find(q), [], q);
});

test('everyday searches land on the right item', () => {
  const cases = {
    'crisp packet': 'crisp-packets', tetrapak: 'milk-cartons', 'yogurt lid': 'peel-off-lids', nappys: 'nappies',
    yog: 'yoghurt-pots', 'wine glass': 'drinking-glasses', 'hair spray': 'aerosols', 'plastik bottle': 'plastic-bottles',
    cardbord: 'cardboard-boxes', 'christmas paper': 'wrapping-paper', coathanger: 'coat-hangers', deodrant: 'aerosols',
    'can i recycle crisp packets': 'crisp-packets', 'where do batteries go': 'batteries', 'tin foil': 'foil',
  };
  for (const [q, id] of Object.entries(cases)) assert.equal(top(q), id, q);
});

test('plurals and swapped letters', () => {
  assert.equal(stem('batteries'), 'battery');
  assert.equal(stem('boxes'), 'box');
  assert.equal(distance('yogurt', 'yoghurt'), 1);
  assert.equal(distance('teh', 'the'), 1);
});
