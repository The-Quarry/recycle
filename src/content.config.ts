import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';
import { ICONS } from './lib/icons.js';
import { ART_KEYS } from './lib/makeart.js';

const VERDICT = z.enum(['blue', 'clear', 'glass', 'food', 'black', 'hwrc', 'green', 'elsewhere', 'special']);
const ICON = z.enum(Object.keys(ICONS) as [string, ...string[]]);

// Every item must say where it goes, why, and which official page says so.
// A missing or malformed field fails the build, and so the PR preview.
const items = defineCollection({
  loader: file('src/data/items.json'),
  schema: z.object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    name: z.string().min(2),
    icon: ICON,
    synonyms: z.array(z.string()).default([]),
    verdict: VERDICT,
    reason: z.string().min(10),
    tips: z.array(z.string()).optional(),
    parts: z.array(z.object({ part: z.string(), verdict: VERDICT, icon: ICON.optional() })).optional(),
    label: z.string().optional(),
    related: z.array(z.string()).optional(),
    top: z.boolean().optional(),
    seasonal: z.enum(['christmas']).optional(),
    depends: z.boolean().optional(),
    where: z.object({ label: z.string(), chip: z.string() }).optional(),
    reusable: z.boolean().optional(),
    reuse: z.array(z.string()).optional(),
    source: z.object({ name: z.string(), url: z.url() }),
  }),
});

const TAG = z.enum(['christmas', 'space', 'papier-mache', 'garden', 'games']);

// Make ideas. Short ones need a summary; full guides also need steps,
// and any step a child shouldn't do alone is marked adult.
const guides = defineCollection({
  loader: file('src/data/guides.json'),
  schema: z.object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    title: z.string(),
    items: z.array(z.string()).min(1),
    tags: z.array(TAG).min(1),
    summary: z.string().min(20),
    adult: z.boolean().optional(),
    art: z.enum(ART_KEYS as [string, ...string[]]).optional(),
    intro: z.string().optional(),
    needs: z.array(z.string()).optional(),
    time: z.string().optional(),
    age: z.string().optional(),
    steps: z.array(z.object({ text: z.string().min(10), adult: z.boolean().optional() })).optional(),
    leftovers: z.string().optional(),
  }).refine(
    (g) => !g.steps || (g.art && g.intro && g.needs?.length && g.time && g.age && g.leftovers),
    { message: 'A full guide needs art, intro, needs, time, age and leftovers as well as steps' },
  ),
});

export const collections = { items, guides };
