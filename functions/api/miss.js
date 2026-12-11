// POST /api/miss: counts a search that found nothing, one row per word per day.
// No IP address, cookie or device detail is stored. Needs a D1 binding named DB
// (see db/schema.sql); without one it accepts the request and stores nothing.
import { cleanMiss } from '../../src/lib/miss.js';

export async function onRequestPost({ request, env }) {
  const origin = request.headers.get('Origin');
  if (origin && new URL(origin).host !== new URL(request.url).host) {
    return new Response(null, { status: 403 });
  }
  const q = cleanMiss((await request.text()).slice(0, 200));
  if (q && env.DB) {
    await env.DB.prepare(
      'INSERT INTO misses (q, day, n) VALUES (?1, date(\'now\'), 1) ON CONFLICT (q, day) DO UPDATE SET n = n + 1',
    ).bind(q).run();
  }
  return new Response(null, { status: 204 });
}
