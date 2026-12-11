import { getCollection } from 'astro:content';
import { display } from '../lib/verdicts.js';

export async function GET() {
  const items = await getCollection('items');
  const index = items.map(({ data }) => ({
    id: data.id,
    name: data.name,
    icon: data.icon,
    synonyms: data.synonyms,
    verdict: display(data).kind,
    chip: display(data).chip,
  }));
  return new Response(JSON.stringify(index), { headers: { 'Content-Type': 'application/json' } });
}
