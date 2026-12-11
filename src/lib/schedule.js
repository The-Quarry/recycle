// Collection logic shared by the browser widget and the tests.
// Dates are handled as plain calendar days ("YYYY-MM-DD") in UTC so that
// clock changes never shift a day.

const DAY = 86400000;

export function toDay(date) {
  if (typeof date === 'number') return date;
  if (typeof date === 'string') return Date.parse(date + 'T00:00:00Z');
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
}

export function iso(day) {
  return new Date(day).toISOString().slice(0, 10);
}

export function weekday(day) {
  return new Date(day).getUTCDay(); // 0 = Sunday
}

// Weeks run Sunday to Saturday and alternate blue/clear island-wide.
export function weekColour(schedule, day) {
  const weeks = Math.floor((toDay(day) - toDay(schedule.anchorBlueWeekStart)) / (7 * DAY));
  return ((weeks % 2) + 2) % 2 === 0 ? 'blue' : 'clear';
}

export function weekStart(day) {
  const d = toDay(day);
  return d - weekday(d) * DAY;
}

export function parishById(schedule, id) {
  return schedule.parishes.find((p) => p.id === id) || null;
}

// The bags a household puts out on a given set-out night.
export function bagsFor(schedule, parishId, day) {
  const parish = parishById(schedule, parishId);
  if (!parish) return [];
  return schedule.groups[parish.group][weekColour(schedule, day)];
}

// A one-off move of a set-out night, such as over Christmas. An override can be
// limited to some parishes; the bags stay those of the original night.
function override(schedule, parishId, day) {
  return (schedule.overrides || []).find((x) => toDay(x.from) === day && (!x.parishes || x.parishes.includes(parishId))) || null;
}

function at(schedule, parishId, d, bags) {
  const o = override(schedule, parishId, d);
  return o ? { day: toDay(o.to), bags, movedFrom: d } : { day: d, bags };
}

// Set-out nights between two days (inclusive), soonest first.
// St Sampson's recycling bag goes out on its own night, so a parish with
// `recyclingNight` produces two kinds of event.
export function events(schedule, parishId, night, from, to) {
  const parish = parishById(schedule, parishId);
  if (!parish || night == null) return [];
  const list = [];
  for (let d = toDay(from); d <= toDay(to); d += DAY) {
    const wd = weekday(d);
    const full = bagsFor(schedule, parishId, d);
    const recycling = full.filter((b) => b === 'blue' || b === 'clear');
    const rest = full.filter((b) => b !== 'blue' && b !== 'clear');
    if (parish.recyclingNight != null) {
      if (wd === parish.recyclingNight) list.push(at(schedule, parishId, d, recycling));
      if (wd === Number(night)) list.push(at(schedule, parishId, d, rest));
    } else if (wd === Number(night)) {
      list.push(at(schedule, parishId, d, full));
    }
  }
  const merged = [];
  for (const e of list.sort((a, b) => a.day - b.day)) {
    const last = merged[merged.length - 1];
    if (last && last.day === e.day) last.bags = [...new Set([...last.bags, ...e.bags])];
    else merged.push({ ...e });
  }
  return merged.map((e) => ({ ...e, date: iso(e.day), ...(e.movedFrom != null ? { movedFromDate: iso(e.movedFrom) } : {}) }));
}

// The next few set-out nights from `today` (inclusive).
export function upcoming(schedule, parishId, night, today, count = 2) {
  const start = toDay(today);
  // Look back a week too: a night moved later (Thursday to Friday) starts from an earlier date.
  return events(schedule, parishId, night, start - 7 * DAY, start + 21 * DAY)
    .filter((e) => e.day >= start)
    .slice(0, count)
    .map((e) => ({ ...e, isToday: e.day === start }));
}

// Notices in force on a day. With a parish, those for everyone or for that
// parish; without one, those meant for people who haven't chosen a parish.
export function activeNotices(schedule, day, parishId = null) {
  const d = toDay(day);
  return (schedule.notices || []).filter((n) => {
    if (d < toDay(n.from) || d > toDay(n.to)) return false;
    if (parishId == null) return !n.parishes;
    if (n.forUnsetParish) return false;
    return !n.parishes || n.parishes.includes(parishId);
  });
}

export function beyondConfirmed(schedule, day) {
  return toDay(day) > toDay(schedule.confirmedThrough);
}
