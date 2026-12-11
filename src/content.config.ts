import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

const VERDICT = z.enum(['blue', 'clear', 'glass', 'food', 'black', 'hwrc', 'green', 'special']);

// Every item must say where it goes, why, and which official page says so.
// A missing or malformed field fails the build, and so the PR preview.
const items = defineCollection({
  loader: file('src/data/items.json'),
  schema: z.object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    name: z.string().min(2),
    synonyms: z.array(z.string()).default([]),
    verdict: VERDICT,
    reason: z.string().min(10),
    tips: z.array(z.string()).optional(),
    parts: z.array(z.object({ part: z.string(), verdict: VERDICT })).optional(),
    label: z.string().optional(),
    related: z.array(z.string()).optional(),
    top: z.boolean().optional(),
    seasonal: z.enum(['christmas']).optional(),
    source: z.object({ name: z.string(), url: z.url() }),
  }),
});

export const collections = { items };
