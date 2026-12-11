import schedule from '../../data/schedule.json';
import { buildFeed, feedPath } from '../../lib/ics.js';

// One feed per parish and set-out night: /calendar/castel-thursday.ics
export function getStaticPaths() {
  return schedule.parishes.flatMap((p) =>
    [0, 1, 2, 3, 4, 5, 6].map((night) => ({
      params: { feed: feedPath(p.id, night).replace('/calendar/', '').replace('.ics', '') },
      props: { parish: p.id, night },
    })),
  );
}

export function GET({ props }: { props: { parish: string; night: number } }) {
  return new Response(buildFeed(schedule, props.parish, props.night), {
    headers: { 'Content-Type': 'text/calendar; charset=utf-8' },
  });
}
