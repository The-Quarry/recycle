import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cleanMiss } from '../src/lib/miss.js';
import { onRequestPost } from '../functions/api/miss.js';

test('ordinary searches are kept, tidied', () => {
  assert.equal(cleanMiss('  Coffee   PODS '), 'coffee pods');
  assert.equal(cleanMiss('Pringles tube'), 'pringles tube');
});

test('anything that could identify someone is dropped', () => {
  for (const q of ['me@example.com', '07781 123456', 'flat 123 rue', 'https://x.com', 'ab', 'x'.repeat(61), '<script>']) {
    assert.equal(cleanMiss(q), null, q);
  }
});

function fakeDb() {
  const calls = [];
  return { calls, prepare: (sql) => ({ bind: (...args) => ({ run: async () => calls.push({ sql, args }) }) }) };
}
const req = (body, origin = 'https://recycle.thequarry.media') =>
  new Request('https://recycle.thequarry.media/api/miss', { method: 'POST', body, headers: origin ? { Origin: origin } : {} });

test('the function stores a clean miss once', async () => {
  const DB = fakeDb();
  const res = await onRequestPost({ request: req('Coffee pods'), env: { DB } });
  assert.equal(res.status, 204);
  assert.deepEqual(DB.calls[0].args, ['coffee pods']);
});

test('the function ignores other sites and personal data', async () => {
  const DB = fakeDb();
  assert.equal((await onRequestPost({ request: req('coffee pods', 'https://evil.example'), env: { DB } })).status, 403);
  await onRequestPost({ request: req('me@example.com'), env: { DB } });
  assert.equal(DB.calls.length, 0);
});

test('without a database it still answers', async () => {
  assert.equal((await onRequestPost({ request: req('coffee pods'), env: {} })).status, 204);
});
