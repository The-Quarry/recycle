import { getCollection } from 'astro:content';

export async function GET() {
  const items = await getCollection('items');
  const index = items.map(({ data }) => ({
    id: data.id,
    name: data.name,
    icon: data.icon,
    synonyms: data.synonyms,
    verdict: data.parts ? (data.depends ? 'depends' : 'split') : data.verdict,
  }));
  return new Response(JSON.stringify(index), { headers: { 'Content-Type': 'application/json' } });
}
