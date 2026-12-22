// One entry per day of a year. n is the number of commits, or null for days that have not happened yet.
export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const two = (n) => String(n).padStart(2, '0');
// Today where the visitor is. ?today=2027-01-01 in the address pretends it is another day, for tests.
export function today() { const fake = new URLSearchParams(globalThis.location?.search).get('today'); if (/^\d{4}-\d\d-\d\d$/.test(fake)) return fake; const d = new Date(); return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`; }
export function daysOf(year, count) {
  const days = [], end = today();
  for (let d = new Date(Date.UTC(year, 0, 1)); d.getUTCFullYear() === year; d.setUTCDate(d.getUTCDate() + 1)) { const iso = d.toISOString().slice(0, 10), day = { iso, wd: d.getUTCDay(), m: d.getUTCMonth(), d: d.getUTCDate() }; days.push({ ...day, n: iso > end ? null : count(day) }); }
  return days;
}
// Turns real counts, { '2026-01-24': 41 }, into the list of days.
export const yearFrom = (counts, year) => daysOf(year, (d) => counts[d.iso] || 0);
// A made-up full year with record days and long streaks, shown before anyone types a username.
const RECORD = { '02-10': [12, 18, 22, 15], '03-16': [34, 52, 61, 40, 38], '04-08': [58], '05-19': [112], '06-24': [34], '07-07': [14, 11, 13], '08-12': [31], '09-23': [215], '10-05': [22, 26, 31, 24, 19], '11-10': [74], '11-24': [130], '12-14': [20, 28, 19] };
export function sampleYear(year) {
  let s = 20260; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647), mood = [0.8, 0.6, 1.1, 1.3, 0.5, 0.9, 1.2, 0.35, 0.9, 1.5, 1.1, 1.4];
  const days = daysOf(year, () => 0).map((d) => { const busy = d.wd === 0 || d.wd === 6 ? 0.45 : 1; return { ...d, n: rnd() < 0.2 / busy / Math.max(mood[d.m], 0.6) ? 0 : Math.min(24, Math.round(-Math.log(1 - rnd() * 0.97) * 4.6 * mood[d.m] * busy)) }; });
  for (const [k, list] of Object.entries(RECORD)) { const at = days.findIndex((d) => d.iso.slice(5) === k); list.forEach((n, i) => (days[at + i].n = n)); }
  return days;
}
// Models, a park and a tower in turn for the quieter days. min is the fewest commits that earn the model, n is the example shown in the guide.
// 'meadow' is for 2 or more days without commits next to each other in a week: they share one bigger park, wide days long in the guide.
export const MODELS = [
  { park: true, id: 'tree', name: 'Cherry tree', min: 0, n: 0 }, { park: true, id: 'meadow', name: 'City park', n: 0, wide: 3 }, { id: 'house', name: 'House', min: 1, n: 1 }, { park: true, id: 'garden', name: 'Flower garden', min: 2, n: 2 }, { id: 'shop', name: 'Shop block', min: 3, n: 5 }, { park: true, id: 'pond', name: 'Pond garden', min: 6, n: 7 },
  { id: 'office', name: 'Office tower', min: 9, n: 18 }, { id: 'round', name: 'Round tower', min: 25, n: 32 }, { id: 'twin', name: 'Twin towers', min: 50, n: 64 }, { id: 'cocoon', name: 'Cocoon', min: 100, n: 130 }, { id: 'sky', name: 'Sky city', min: 200, n: 260 },
];
export const modelFor = (n) => MODELS.findLast((m) => n >= m.min);
