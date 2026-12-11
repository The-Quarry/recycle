# Which bag? Guernsey recycling checker

The Quarry's tool for checking which kerbside bag an item goes in, and what to put out on your bin night. Live at recycle.thequarry.media (once DNS is set up).

Built with [Astro](https://astro.build) as a static site. Every item has its own page (`/crisp-packets/`), and only the search box and the "tonight" widget load JavaScript.

## Data

All content lives in `src/data/`:

- `items.json`: one entry per item: `verdict` (blue, clear, glass, food, black, hwrc, green, special), `reason`, optional `parts`, `tips`, `label` warning and `related` items, and a `source` link to the official guidance it comes from. The schema in `src/content.config.ts` checks every entry, so a missing source or a misspelt verdict fails the build.
- `schedule.json`: the blue/clear fortnight (anchored on the first blue week, 4 January 2026), what goes out with each bag in the two area groups, St Sampson's Sunday recycling night, one-off `overrides` (move a set-out night: `{ "from": "YYYY-MM-DD", "to": "YYYY-MM-DD" }`), and dated `notices` such as the Christmas warning. `confirmedThrough` marks the end of the published calendar; after it the widget asks people to check gov.gg.
- `context.json`: the "Why this matters" figures. Set `storyUrl` when the story is published.

## Commands

```
npm install
npm run dev      # local preview at localhost:4321
npm run build    # static site in dist/
npm test         # checks the schedule logic against every day of the 2026 calendar
```

## Cloudflare Pages

Framework preset Astro, build command `npm run build`, output directory `dist`. Astro needs Node 22.23.4 or later: `.nvmrc` pins it, or set `NODE_VERSION` in the Pages settings.

## Embedding

The pages drop the masthead and footer automatically inside an iframe, or with `?embed` in the URL.
