// How each verdict is named and drawn. Keys match the `verdict` field in items.json
// and the bag names in schedule.json.
export const VERDICTS = {
  blue: { label: 'Blue bag', chip: 'Blue bag', short: 'Blue', where: 'kerbside' },
  clear: { label: 'Clear bag', chip: 'Clear bag', short: 'Clear', where: 'kerbside' },
  glass: { label: 'Glass bag', chip: 'Glass bag', short: 'Glass', where: 'kerbside' },
  food: { label: 'Food caddy', chip: 'Food caddy', short: 'Food', where: 'kerbside' },
  black: { label: 'Black bag', chip: 'Black bag', short: 'General waste', where: 'kerbside' },
  hwrc: { label: 'Take to Longue Hougue', chip: 'Longue Hougue', short: 'Longue Hougue', where: 'dropoff' },
  green: { label: 'Take to Mont Cuet green waste site', chip: 'Mont Cuet', short: 'Mont Cuet', where: 'dropoff' },
  elsewhere: { label: 'Take to a drop-off point', chip: 'Drop-off', short: 'Drop-off', where: 'dropoff' },
  special: { label: 'Never in a kerbside bag', chip: 'Not kerbside', short: 'Special', where: 'dropoff' },
  depends: { label: 'It depends', chip: 'It depends', short: 'Depends', where: 'kerbside' },
  split: { label: 'Split it up', chip: 'Split it up', short: 'Split', where: 'kerbside' },
};

export const BAG_ORDER = ['blue', 'clear', 'glass', 'food', 'black'];

// What an item's answer box and chip say. Items with parts show "Split it up" or
// "It depends"; an item can override the wording with `where` when its answer is
// more specific than the verdict's general label (batteries: shops and schools too).
export function display(item) {
  const kind = item.parts ? (item.depends ? 'depends' : 'split') : item.verdict;
  const base = VERDICTS[kind];
  return {
    kind,
    label: item.where?.label ?? base.label,
    chip: item.where?.chip ?? base.chip,
  };
}
