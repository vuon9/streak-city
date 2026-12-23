// San Francisco: the Golden Gate Bridge, the Transamerica Pyramid, Salesforce Tower, Coit Tower, the Ferry Building, the Painted Ladies, Lombard Street, the Palace of Fine Arts, Alcatraz, Twin Peaks and Sutro Tower.
// Seen from the north west over the bay: Marin in front, the bridge on the right, downtown on the left, Twin Peaks behind.
import * as parts from '../parts.js';
const { hip, lit, pine, rock, row, strips, hedge } = parts, { sin, cos, min, max, round, abs, hypot, PI } = Math, TAU = PI * 2, PM = [-1, 1], each = (n, draw) => { for (let j = 0; j < n; j++) draw(j); }, ROOM = '#a9c6d8', PANE = '#56707f', WARM = '#cbb88f', WHITE = '#f6f4ec';
// the shared parts without their day; the number says how many values come before it
const [lathe, tree, palm, gable, sash, slabs, path, stall, stools, parasol, podium] = Object.entries({ lathe: 5, tree: 7, palm: 4, gable: 8, sash: 9, slabs: 8, path: 5, stall: 4, stools: 3, parasol: 4, podium: 6 }).map(([f, n]) => (k, ...a) => parts[f](k, ...a.slice(0, n), undefined, ...a.slice(n)));
// wall, trim and accent of a painted wooden house
const RED = '#c9452c', LEAF = '#6f9f6a', PAINT = [['#8fb0cf', WHITE, '#3f6288'], ['#f0e4c0', WHITE, '#6f8f9a'], ['#a9c2a2', '#fbf7ea', '#5b7f68'], ['#c3cfd8', WHITE, '#56708a'], ['#e6c3bb', '#fffaf4', '#9a5f68'], ['#7fa9a8', '#f7f4e8', '#2f5f68'], ['#ddd6ea', WHITE, '#776aa6'], ['#f3ecdc', WHITE, '#b98a4a']];
const STUCCO = ['#f3e9d6', '#cfe0e4', '#f0d2c0', '#dfe6cf', '#f6f3ea', '#c9d3e6', '#f1dfae'];
const bump = (x, z = 0) => Math.exp(-x * x - z * z), any = (k) => Math.floor(k.rnd() * 8), board = (k, x, y, z, S) => { const q = S / 8; k.sign([x - q, y, z], [x + q, y, z], [x + q, y + S, z], [x - q, y + S, z], any(k)); };   // a number up to 7; a shop sign
// bodies around a floor plan, its points go front left, front right, back right, back left
const mid = (P) => [0, 1].map((n) => P.reduce((a, p) => a + p[n], 0) / P.length), sides = (P, draw) => P.forEach((p, j) => draw(p, P[(j + 1) % P.length], j)), face = (f, p, q, y0, y1, ...e) => f([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], ...e);
function lid(k, P, y, col) { const [a, b] = mid(P), c = [a, y, b]; sides(P, (p, q) => k.solid([p[0], y, p[1]], [q[0], y, q[1]], c, c, col)); }
function poly(k, P, y0, y1, col, top = col) { sides(P, (p, q) => face(k.solid, p, q, y0, y1, col)); if (top) lid(k, P, y1, top); }
// the same with the small windows of the city
function prism(k, P, y0, y1, col, top = '#c9d2d6') { const v = max(2, round((y1 - y0) / 0.42) * 2); sides(P, (p, q) => { const n = max(1, round(hypot(q[0] - p[0], q[1] - p[1]) / 0.17)), u = any(k) * 2; face(k.wall, p, q, y0, y1, col, [u / 16, 0, (u + n) / 16, v / 16]); }); if (top) lid(k, P, y1, top); }
const rect = (x, z, a, b) => [[x - a, z + b], [x + a, z + b], [x + a, z - b], [x - a, z - b]], grow = (P, g) => { const c = mid(P); return P.map((p) => p.map((v, n) => c[n] + (v - c[n]) * g)); };
const oval = (x, z, a, b, n, e = 1) => Array.from({ length: n }, (_, j) => { const t = PI / 2 + PI / n - (j / n) * TAU, q = (v) => Math.sign(v) * abs(v) ** e; return [x + q(cos(t)) * a, z + q(sin(t)) * b]; });   // e below 1: a square with round corners
// windows in the wall from p to q, n across and m floors
function panes(k, p, q, y, h, n, m, { col = PANE, a = 0.18, lo = 0.24, hi = 0.8, light = 0.3, frame, room = ROOM } = {}) {
  const dx = q[0] - p[0], dz = q[1] - p[1], L = hypot(dx, dz), s = h / m, at = (u, Y, o) => [p[0] + dx * u - (dz / L) * o, Y, p[1] + dz * u + (dx / L) * o], face = (f, u, v, Y, T, o, c) => f(at(u, Y, o), at(v, Y, o), at(v, T, o), at(u, T, o), c);
  for (let f = 0; f < m; f++) each(n, (c) => { const u = (c + a) / n, v = (c + 1 - a) / n, Y = y + (f + lo) * s, T = y + (f + hi) * s, on = k.rnd() < light; if (frame) { const e = 0.018 / L; face(k.solid, u - e, v + e, Y - 0.022, T + 0.022, 0.006, frame); } face(on ? k.glow : k.solid, u, v, Y, T, 0.012, on ? room : col); });
}
function arch(k, x, y, z, w, h, col, glows) { const f = glows ? k.glow : k.solid, r = w / 2, t = y + h - r, at = (n) => [x + cos((n / 6) * PI) * r, t + sin((n / 6) * PI) * r, z]; f([x - r, y, z], [x + r, y, z], [x + r, t, z], [x - r, t, z], col); each(6, (n) => f(at(n), at(n + 1), [x, t, z], [x, t, z], col)); }   // an arched opening on a front
// a bay window with three sides, m floors high
function bay(k, x, y, z, w, h, out, m, col, trim, side = 0, light = 0.3) {
  const P = [[-w / 2, 0], [-w * 0.27, out], [w * 0.27, out], [w / 2, 0]].map(([a, b]) => (side ? [x + side * b, z - side * a] : [x + a, z + b])), s = h / m;
  poly(k, P, y, y + h, col); each(3, (j) => panes(k, P[j], P[j + 1], y, h, 1, m, { a: j === 1 ? 0.12 : 0.2, lo: 0.26, hi: 0.84, light }));
  for (let f = 0; f <= m; f++) poly(k, grow(P, f === m ? 1.16 : 1.07), y + f * s - (f === m ? s * 0.09 : 0), y + f * s + s * 0.05, trim);
}
// what every wooden house has: steps to a porch, a bay window, windows at the back. g: height of the basement, e: of the cornice
function wooden(k, x, y, z, w, h, d, [wall, trim, dark], m, g, e) {
  const F = z + d / 2, X = x + m * w * 0.17, D = x - m * w * 0.3, o = w * 0.2, t = y + g + (e - g) / 2; k.box(x, y, z, w * 0.98, e, d, wall); k.box(X, y, F + o * 0.4, w * 0.5, g, o * 0.8, trim); k.box(X, y, F + o * 0.83, w * 0.36, g * 0.8, 0.01, dark); bay(k, X, y + g, F, w * 0.58, e - g, o, 2, wall, trim);
  each(4, (s) => k.box(D, y, F + o * (1.7 - s * 0.4), w * 0.27, (g * (s + 1)) / 4, o * 0.42, '#d9d6cb')); k.box(D, y + g, F + 0.005, w * 0.2, h * 0.21, 0.015, dark); for (const q of [-0.13, 0.13]) k.box(D + q * w, y + g, F + o * 0.45, w * 0.03, h * 0.23, w * 0.03, trim); k.box(D, y + g + h * 0.23, F + o * 0.25, w * 0.34, h * 0.035, o * 0.66, trim);
  panes(k, [D - w * 0.13, F], [D + w * 0.13, F], t, (e - g) / 2, 1, 1, { frame: trim }); panes(k, [x + w / 2, z - d / 2], [x - w / 2, z - d / 2], y + g, e - g, 2, 2, { a: 0.25 });
}
// Queen Anne: a high front gable over the bay window
function victorian(k, x, y, z, w, h, d, C, m = 1) {
  const [wall, trim, dark] = C, e = h * 0.7, F = z + d / 2, o = w * 0.2, r = h - e, T = F + o * 0.93; wooden(k, x, y, z, w, h, d, C, m, h * 0.17, e);
  k.box(x, y + e - h * 0.035, z + o * 0.42, w * 1.02, h * 0.045, d + o * 1.05, trim); each(6, (q) => k.box(x + (q / 5 - 0.5) * w * 0.9, y + e - h * 0.06, F + o * 0.86, w * 0.045, h * 0.03, o * 0.14, trim)); gable(k, x, y + e, z + o * 0.42, w * 1.02, (d + o * 0.96) / 0.92, r, '#6d757c', wall, true);
  for (const s of PM) k.beam([x + s * w * 0.51, y + e, T], [x, y + h, T], w * 0.05, trim); for (const [t, v] of [[0.16, 0.8], [0.62, 0.34]]) k.box(x, y + e + r * t, T, w * v, r * 0.06, w * 0.02, dark); k.box(x, y + e + r * 0.26, T, w * 0.2, r * 0.32, w * 0.05, trim); k.box(x, y + e + r * 0.3, T + w * 0.004, w * 0.12, r * 0.24, w * 0.055, PANE);
}
// Italianate: a flat front that ends in a deep cornice on brackets
function italianate(k, x, y, z, w, h, d, C, m = 1) {
  const [wall, trim, dark] = C, F = z + d / 2, o = w * 0.19, e = h * 0.88; wooden(k, x, y, z, w, h, d, C, m, h * 0.14, e); k.box(x, y + e, z, w * 0.98, h * 0.06, d, wall);
  k.box(x, y + e, F + o * 0.45, w, h * 0.06, o * 1.1, trim); k.box(x, y + h * 0.94, F + o * 0.4, w * 1.03, h * 0.035, o * 1.6, trim); k.box(x, y + h * 0.975, F + o * 0.2, w * 0.96, h * 0.025, o, dark); each(5, (q) => k.box(x + (q / 4 - 0.5) * w * 0.88, y + e + h * 0.01, F + o * 1.08, w * 0.05, h * 0.05, o * 0.2, dark));
}
// Marina and Sunset: stucco over a garage, a wide window and a little roof of tiles in front
function marina(k, x, y, z, w, h, d, col, m = 1) {
  const g = h * 0.36, F = z + d / 2, X = x + m * w * 0.12, t = '#b9694a'; k.box(x, y, z, w * 0.98, h * 0.88, d, col); k.box(X, y, F + 0.004, w * 0.5, g * 0.74, 0.012, '#8fa0a8'); k.box(X, y + g * 0.36, F + 0.008, w * 0.5, h * 0.012, 0.012, WHITE);
  arch(k, x - m * w * 0.33, y, F + 0.012, w * 0.17, g * 0.86, '#4a3c38'); k.box(X, y + g, F + w * 0.05, w * 0.66, h * 0.42, w * 0.1, col); k.box(X, y + g, F + w * 0.055, w * 0.7, h * 0.025, w * 0.13, WHITE); panes(k, [X - w * 0.3, F + w * 0.1], [X + w * 0.3, F + w * 0.1], y + g, h * 0.42, 3, 1, { a: 0.1, frame: WHITE, light: 0.4 });
  arch(k, x - m * w * 0.36, y + g + h * 0.08, F + 0.012, w * 0.13, h * 0.26, PANE); k.solid([x - w / 2, y + h * 0.84, F + w * 0.16], [x + w / 2, y + h * 0.84, F + w * 0.16], [x + w / 2, y + h, F - w * 0.12], [x - w / 2, y + h, F - w * 0.12], t); k.box(x, y + h * 0.82, F + w * 0.07, w, h * 0.025, w * 0.16, WHITE); k.box(x, y + h * 0.86, F - w * 0.13, w * 0.98, h * 0.14, 0.02, col); each(5, (q) => { const u = x + (q - 2) * w / 6; k.beam([u, y + h * 0.845, F + w * 0.16], [u, y + h * 1.005, F - w * 0.12], w * 0.025, '#a65a3e'); });
  panes(k, [x + w / 2, z - d / 2], [x - w / 2, z - d / 2], y + g * 0.4, h * 0.6, 2, 1); k.box(x, y + h * 0.88, z - d * 0.2, w * 0.22, h * 0.08, w * 0.22, '#c9d2d6');
}
function eave(k, x, y, z, w, d, h, col) {  // a tiled roof whose corners turn up
  const a = w / 2, b = d / 2, u = h * 0.45, B = [[-a, u, b], [0, 0, b], [a, u, b], [a, 0, 0], [a, u, -b], [0, 0, -b], [-a, u, -b], [-a, 0, 0]].map(([p, q, r]) => [x + p, y + q, z + r]), T = [[-1, 1], [0, 1], [1, 1], [1, 0], [1, -1], [0, -1], [-1, -1], [-1, 0]].map(([p, q]) => [x + p * a * 0.62, y + h, z + q * b * 0.62]);
  B.forEach((p, j) => { const q = (j + 1) % 8; k.solid(p, B[q], T[q], T[j], col); k.beam(p, B[q], 0.022, '#e6c25a'); }); k.solid(T[0], T[2], T[4], T[6], col);
}
const cypress = (k, x, y, z, s = 1) => { k.beam([x, y, z], [x + 0.09 * s, y + 0.62 * s, z], 0.07 * s, '#7a6656'); lathe(k, x + 0.12 * s, y + 0.5 * s, z, [[0.12 * s, 0], [0.42 * s, 0.1 * s], [0.34 * s, 0.24 * s], [0, 0.3 * s]], '#4d7d5c', 7); lathe(k, x - 0.02 * s, y + 0.74 * s, z + 0.05 * s, [[0.1 * s, 0], [0.27 * s, 0.07 * s], [0, 0.22 * s]], '#5b8c69', 6); };   // Monterey cypress, combed flat by the wind
const redwood = (k, x, y, z, h) => { k.box(x, y, z, 0.07 * h ** 0.5, h * 0.4, 0.07 * h ** 0.5, '#8a5440'); for (const [t, r, l] of [[0.2, 0.17, 0.42], [0.45, 0.13, 0.34], [0.68, 0.09, 0.32]]) lathe(k, x, y + h * t, z, [[r * h * 0.4, 0], [r * h, h * 0.03], [0, h * l]], t > 0.4 ? '#528264' : '#437053', 7); };
const gum = (k, x, y, z, h) => { k.beam([x, y, z], [x + h * 0.05, y + h * 0.7, z], 0.05, '#cfc3b0'); for (const [a, t, r] of [[0.1, 0.58, 0.2], [-0.12, 0.46, 0.15], [0.02, 0.76, 0.16]]) lathe(k, x + a * h, y + h * t, z + a * h * 0.4, [[r * h * 0.4, 0], [r * h * 0.9, h * 0.06], [r * h * 0.6, h * 0.17], [0, h * 0.24]], a > 0.05 ? '#8fae92' : '#7a9e82', 6); };   // blue gum
const planter = (k, x, y, z, w, d) => { k.box(x, y, z, w, 0.09, d, '#c9b79c'); for (let q = 0, n = max(2, round(w / 0.12)); q < n; q++) k.box(x + ((q + 0.5) / n - 0.5) * w, y + 0.09, z, 0.07, 0.05 + (q % 3) * 0.03, d * 0.7, [LEAF, '#8fb39a', '#5b8a5c'][q % 3]); };
// the drawing kit around another point, turned by the angle a; day is what every shape belongs to
function turned(kit, X, Z, a = 0, Y = 0, day = kit.day) {
  const c = cos(a), s = sin(a), up = kit.at ?? ((p) => p), k = kit.raw ?? kit, at = ([x, y, z]) => up([X + x * c + z * s, Y + y, Z - x * s + z * c]), T = { ...k, raw: k, day, at };
  for (const f of ['solid', 'glow', 'wall', 'sign', 'pool']) T[f] = (a, b, c, d, col, uv) => k[f](at(a), at(b), at(c), at(d), col, day, uv);
  for (const f of ['lawn', 'pond', 'bench', 'flowers', 'mast']) T[f] = (x, y, z, ...e) => k[f](...at([x, y, z]), ...e, day); for (const f of ['greenTree', 'quietTree', 'beacon']) T[f] = (x, y, z, ...e) => k[f](...at([x, y, z]), ...e);
  T.beam = (a, b, t, col) => k.beam(at(a), at(b), t, col, day); T.box = (x, y, z, w, h, d, col) => { const P = rect(x, z, w / 2, d / 2), t = y + h; poly(T, P, y, t, col, 0); T.solid(...P.map(([u, v]) => [u, t, v]), col); }; T.block = (x, y, z, w, h, d, col) => prism(T, rect(x, z, w / 2, d / 2), y, y + h, col); return T;
}
const puffs = (k, n, w = 128) => k.canvas(w, 64, (g) => { each(n, (j) => { const x = 28 + ((j * 37) % (w - 56)), y = 24 + ((j * 23) % 17), r = 12 + ((j * 7) % 11), q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, 'rgba(255,255,255,0.32)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, w, 64); }); });  // a bank of fog
const own = (draw) => (k, x, y, z, W, h, i) => { const t = turned(k, x, z, 0, y, i); draw(t, W, h, t.box); };   // a model around 0, 0, 0

export default {
  id: 'san-francisco', city: 'San Francisco', country: 'United States',
  signFont: '"Righteous",sans-serif', fontUrl: 'https://fonts.googleapis.com/css2?family=Righteous&display=swap', fontSample: 'JanFebMarAprMayJunJulAugSepOctNovDec St COMMIT COFFEE MERGE BOOKS PUSH BREAD CRAB CINEMA',
  streetName: (name) => `${name} St`,
  quiet: 'California lilac', quietLine: 'Quiet days grow a California lilac in blue bloom.',
  modelNames: { tree: 'California lilac', meadow: 'Hillside park', garden: 'Tiled steps', pond: 'Tea garden', house: 'Victorian row houses', shop: 'Corner store flats', office: 'Downtown bay offices', round: 'Twisting bay tower', twin: 'Curved glass twins', cocoon: 'Folded glass tower', sky: 'Terracotta skyscraper' },
  // rain, plum blossom, green hills, poppies, lilac, fog, the bay, more fog, a warm September, International Orange, late roses, clear nights
  monthColors: ['#4a7fb8', '#e7a3bf', '#5fa35a', '#f2932c', '#7a78d0', '#a5b6c2', '#1f8f95', '#86b4d8', '#f0ba3a', '#c94a2e', '#b06488', '#27496f'], darkText: [1, 5, 7, 8],
  look: {
    day: { top: '#4b98d6', low: '#e8f0f4', water: '#2c7c9c', land: '#c3cbc6', road: '#6b747c', plot: '#cdd6da', park: '#79ad62', sun: '#fffaf0', sunI: 2.55, hemi: 1.5, win: 0, neon: 0.88, hemiSky: '#fff', hemiGround: '#a9b8c2', glow: '#000000', quiet: '#8fa2de', trees: '#5d9160', gold: '#a9b071', cliff: '#a89c88', hill: '#7d9f86', shade: '#5f8a80', fog: '#fff', mast: '#cf5a44', sand: '#e4d9b8' },
    night: { top: '#0d1a42', low: '#7f9bd8', water: '#173a62', land: '#5f6b86', road: '#303a58', plot: '#727d9a', park: '#35675c', sun: '#a9bcff', sunI: 1.25, hemi: 1.3, win: 1.3, neon: 1.45, hemiSky: '#8fa6ee', hemiGround: '#465070', glow: '#141a34', quiet: '#6f7fe0', trees: '#33655a', gold: '#5a6b66', cliff: '#666b80', hill: '#2f4a70', shade: '#263d62', fog: '#b9c6ee', mast: '#a8525a', sand: '#7f8398' },
  },
  paint: STUCCO, roofs: ['#8a949b', '#a7b0b4', '#6f7a82'], offices: ['#e2ddd0', '#c9d2d4', '#cfc0a8'],
  signs: [['COMMIT', RED, '#fff'], ['COFFEE', '#23566b', '#f7f1df'], ['MERGE', '#1f8f95', '#fff'], ['BOOKS', '#f0ba3a', '#26364a'], ['PUSH', '#2f5fae', '#fff'], ['BREAD', '#f7f1df', '#8a4a34'], ['CRAB', WHITE, RED], ['CINEMA', '#5a4a9a', '#fff']],
  line: { body: '#e6e9ea', stripe: '#c2303a' },
  density: 6900,  // people per km2
  street: { blocks: { car: 2.6, bus: 0.4, taxi: 0.35, bicycle: 1.1, van: 0.3 }, ring: { car: 9, bus: 3, taxi: 1 }, people: { person: 12 }, paint: { bus: ['#e6e9ea', '#c2303a'], taxi: ['#f4c430', '#e8f0e8', '#d23a34'], car: ['#f4f4f0', '#2d3440', '#b9c0c6', '#5a7f9a', '#2f66a8', '#8fa3a8', '#7a2f38'] } },
  roads: [{ w: 1.5, path: [[60.2, -17.8, 2.2], [62.7, -22.1]] }, { w: 1, circle: [27.6, 35, 1.3, 1.1, 2.3] }, { w: 1.4, path: [[30.6, 33.4, 2.2], [28.7, 34.5, 2.3]] }, { w: 1.4, path: [[60, -17.6, 2.2], [55, -17.4], [45, -18], [34, -17.2], [26, -16.6], [19, -14]] }, { w: 1.1, path: [[28, 3.6], [25.7, 3.5], [24.6, 2], [24.5, -2.5], [23.8, -4.7], [21, -5.2]] }, { w: 1, circle: [39.6, 3.6, 1.3, 1.2] }],
  models: {
    // two narrow Victorians side by side
    house: own((k, W, h) => { const a = any(k); for (const s of PM) victorian(k, s * 0.265, 0, -0.12, 0.52, h * (s > 0 ? 1 : 0.95), 0.72, PAINT[(a + s * 2 + 8) % 8], s); }),
    // Edwardian flats over a store, with a round corner turret
    shop: own((k, W, h, box) => {
      const [wall, trim, dark] = k.pick(PAINT), g = min(0.42, h * 0.24), m = max(2, round((h - g) / 0.52)), e = h - g - 0.12, f = 0.36, X = -0.06; box(X, 0, -0.06, 0.86, g, 0.84, dark); lit(k, X - 0.05, 0.08, -0.05, 0.66, g * 0.6, 0.85, '#ffe6b4'); lit(k, X, 0.08, -0.12, 0.875, g * 0.6, 0.5, '#ffe6b4'); box(X, g - 0.04, -0.04, 0.92, 0.05, 0.92, trim);
      k.solid([X - 0.42, g - 0.1, 0.52], [X + 0.2, g - 0.1, 0.52], [X + 0.2, g, f], [X - 0.42, g, f], k.pick(['#2f7f86', RED, '#3f6fae']));
      box(X, g, -0.06, 0.86, e, 0.84, wall); bay(k, X - 0.22, g, f, 0.32, e, 0.1, m, wall, trim); bay(k, X + 0.43, g, -0.2, 0.34, e, 0.1, m, wall, trim, 1); panes(k, [X + 0.42, -0.48], [X - 0.42, -0.48], g, e, 3, m, { frame: trim });
      box(X, g + e, -0.04, 1.0, 0.07, 1.0, trim); each(8, (q) => box(X - 0.45 + q * 0.128, g + e - 0.05, 0.42, 0.04, 0.05, 0.06, trim));
      const C = [X + 0.36, 0.28], P = oval(...C, 0.17, 0.17, 10); poly(k, P, g * 0.9, h - 0.16, wall); for (let q = 0; q < m; q++) each(5, (n) => { const Y = g + (q * e) / m; panes(k, P[(n + 9) % 10], P[(n + 10) % 10], Y, e / m, 1, 1, { a: 0.12 }); if (!n) poly(k, grow(P, 1.09), Y, Y + 0.04, trim); }); lathe(k, C[0], h - 0.17, C[1], [[0.21, 0], [0.12, 0.13], [0, 0.32]], '#6d757c', 10);
      board(k, X + 0.12, g + e * 0.22, f + 0.03, min(0.95, e * 0.62));
    }),
    // an office block of the 1920s: arches, bays of glazed tile, a loggia and a deep cornice
    office: own((k, W, h, box) => {
      const c = k.pick(['#e2ddd0', '#c9d2d4', '#d3c4aa', '#dfe4e0']), t = k.pick(['#f8f5ec', '#eef2f2']), g = min(0.85, h * 0.17), l = min(0.6, h * 0.11), e = h - g - l - 0.12, m = max(3, round(e / 0.4)), w = 0.92; box(0, 0, 0, 1.02, g, 1.02, t); for (const s of [-0.32, 0, 0.32]) { arch(k, s, 0.04, 0.518, 0.24, g * 0.84, WARM, true); lit(k, 0, 0.04, s, 1.035, g * 0.7, 0.22, '#e6d8b4'); } box(0, g, 0, 1.08, 0.07, 1.08, t);
      const Y = g + 0.07; box(0, Y, 0, w, e, w, c); for (const s of [-0.24, 0.24]) { bay(k, s, Y, w / 2, 0.3, e, 0.075, m, c, t); bay(k, w / 2, Y, s, 0.3, e, 0.075, m, c, t, 1); } for (const s of PM) for (const r of [-0.46, 0, 0.46]) { box(r, Y, s * 0.465, 0.05, e, 0.03, t); box(s * 0.465, Y, r, 0.03, e, 0.05, t); } sash(k, -0.02, Y, -0.02, w - 0.02, e, w - 0.02, 4, m, PANE);
      const T = Y + e; box(0, T, 0, 1.1, 0.06, 1.1, t); box(0, T + 0.06, 0, 0.9, l - 0.06, 0.9, '#7c93a0'); for (let q = 0; q < 5; q++) for (const s of PM) { box(-0.44 + q * 0.22, T + 0.06, s * 0.44, 0.07, l - 0.08, 0.07, t); box(s * 0.44, T + 0.06, -0.44 + q * 0.22, 0.07, l - 0.08, 0.07, t); } box(0, h - 0.07, 0, 1.16, 0.07, 1.16, k.pick(['#6f9f94', t])); box(-0.1, h, -0.1, 0.4, 0.16, 0.36, '#aeb7bb');
    }),
    // 25+: white bays that turn a little on every floor
    round: own((k, W, h) => {
      const g = min(0.5, h * 0.12), H = h - g - 0.12, F = max(5, round(H / 0.36)), s = H / F, a = W / 2 - 0.09, b = 0.42, nx = max(2, round((a * 2) / 0.44)); podium(k, 0, 0, 0, W, g, '#dfe4e4');
      const edge = (p, q, n, t, Y) => { const dx = q[0] - p[0], dz = q[1] - p[1], L = hypot(dx, dz), at = (u, o) => [p[0] + dx * u - (dz / L) * o, p[1] + dz * u + (dx / L) * o]; each(n, (c) => { const A = at(c / n, 0), B = at((c + t) / n, 0.11), C = at((c + 1) / n, 0), hi = Y + s, lo = Y + s * 0.2, on = k.rnd() < 0.3, side = (P, Q, y0, y1, win) => face(win && on ? k.glow : k.solid, P, Q, y0, y1, win ? (on ? ROOM : '#6d8c9f') : WHITE); side(A, B, lo, hi, t > 0.5); side(B, C, lo, hi, t <= 0.5); side(A, B, Y, lo); side(B, C, Y, lo); for (const [y, U, V] of [[lo, B, C], [Y, C, B]]) k.solid([A[0], y, A[1]], [U[0], y, U[1]], [V[0], y, V[1]], [V[0], y, V[1]], '#e0e4e3'); }); };
      const P = rect(0, 0, a, b); k.box(0, g, 0, a * 2, H, b * 2, WHITE); each(F, (f) => sides(P, (p, q, j) => edge(p, q, j % 2 ? 2 : nx, 0.5 + 0.36 * sin(f * 0.42 + j * 1.6), g + f * s)));
      k.box(0, h - 0.12, 0, a * 2 + 0.06, 0.12, b * 2 + 0.06, WHITE); k.box(0, h, -0.05, a, 0.14, 0.4, '#a9b6bc'); k.beacon(0, h + 0.24, 0);
    }),
    // 50+: two oval home towers with white balconies
    twin: own((k, W, h) => {
      const w = min(0.48 * W, 1.35), o = W / 2 - w / 2, g = 0.34; podium(k, 0, 0, 0, W, g, '#d9e0e0'); for (const s of PM) { const X = s * o, H = h * (s > 0 ? 1 : 0.86), F = max(5, round((H - g - 0.4) / 0.42)), e = (H - g - 0.4) / F, a = w / 2 - 0.03, E = (q) => oval(X, s * 0.03, a * q, 0.46 * q, 14, 0.8); prism(k, E(0.93), g, H - 0.12, s > 0 ? '#8fbcd2' : '#a5cad6'); for (let f = 1; f <= F; f++) { const Y = g + f * e, P = E(1.02); poly(k, P, Y - 0.05, Y, WHITE); if (f < F) for (let n = 0; n < 14; n++) if ((n + s * 2 + 14) % 7 < 3) face(k.solid, P[n], P[(n + 1) % 14], Y, Y + 0.12, '#cfe3ea'); } for (const [q, Y, c] of [[0.8, 0.12, '#dfeaee'], [0.55, 0.02, WHITE]]) poly(k, E(q), H - 0.3, H - Y, c); sides(E(0.82), (p, q) => face(k.glow, p, q, H - 0.24, H - 0.17, '#a9e4f4')); k.beacon(X, H + 0.1, 0); }
      row(0, W, 0.5, (X) => { tree(k, X, g, 0.45, 0.09, 0.34, 'round', LEAF); });
    }),
    // 100+: glass folded like paper, with white steel along the folds
    cocoon: own((k, W, h) => {
      const a = W / 2 - 0.02, b = 0.53, g = min(0.8, h * 0.1), L = [[g, 0.94, 0], [h * 0.36, 0.86, 1], [h * 0.64, 0.74, 0], [h * 0.93, 0.56, 1]], ring = ([Y, q, t]) => [[-0.55, 1], [0.55, 1], [1, 0.5], [1, -0.5], [0.55, -1], [-0.55, -1], [-1, -0.5], [-1, 0.5]].map(([u, v], n) => { const f = (n % 2) === t ? 1 : 0.86; return [u * a * q * f, Y, v * b * q * f]; }), R = L.map(ring); podium(k, 0, 0, 0, W, g * 0.8, '#d5dee2'); for (const s of [-1, 0, 1]) k.box(s * a * 0.6, g * 0.8, 0, 0.06, g * 0.3, 0.8, WHITE);
      const uv = (n, f) => { const u = (n % 4) * 4, H = L[f + 1][0] - L[f][0], v = max(2, round(H / 0.42) * 2); return [u / 16, 0, (u + max(2, round(W * 2))) / 16, v / 16]; };
      for (let f = 0; f < 3; f++) each(8, (n) => { const m = (n + 1) % 8, A = R[f][n], B = R[f][m], C = R[f + 1][m], D = R[f + 1][n]; k.wall(A, B, C, D, ['#86b4cc', '#6d9fbd', '#a4cad8', '#5f8fae'][(n + f * 2) % 4], uv(n, f)); k.beam(A, D, 0.045, WHITE); if (n % 2 === 0) k.beam((f + n / 2) % 2 ? A : B, (f + n / 2) % 2 ? C : D, 0.05, WHITE); if (f) k.beam(A, B, 0.04, WHITE); });
      const T = R[3], c = [0, h, 0]; T.forEach((p, n) => { const q = T[(n + 1) % 8], u = (v) => v.map((e, j) => e + (c[j] - e) * 0.42); k.solid(p, q, u(q), u(p), n % 2 ? '#c5dfe8' : '#dfeef2'); k.beam(p, q, 0.05, WHITE); k.glow(u(p), u(q), c, c, '#bfeaf6'); }); k.mast(0, h - 0.05, 0, h * 0.06);
    }),
    // 200+: a stepped skyscraper of the 1920s in pale terracotta, its ribs end in small spires
    sky: own((k, W, h, box) => {
      const tier = (y0, y1, w, d, c, n) => { const D = max(2, round((n * d) / w)), rib = (q, x, z) => { box(x, y0, z, 0.06, y1 - y0 + 0.1, 0.06, WHITE); if (q % 2 === 0) box(x, y1 + 0.1, z, 0.03, 0.16, 0.03, WHITE); }; k.block(0, y0, 0, w, y1 - y0, d, c); for (const s of PM) { each(n + 1, (q) => rib(q, (q / n - 0.5) * w, (s * d) / 2)); each(D + 1, (q) => rib(q, (s * w) / 2, (q / D - 0.5) * d)); } box(0, y1 - 0.06, 0, w + 0.03, 0.06, d + 0.03, '#e6e8e2'); lit(k, 0, y1, 0, w * 0.94, 0.05, d * 0.94, '#bfe0f2'); };
      const c = '#dbdfdc', g = min(0.9, h * 0.1); box(0, 0, 0, W, g, 1.08, '#c5ccca'); for (let q = 0, m = max(3, round(W / 0.34)); q < m; q++) arch(k, ((q + 0.5) / m - 0.5) * W, 0.04, 0.548, 0.2, g * 0.8, WARM, true);
      for (const [a, b, w, d] of [[g / h, 0.46, 0.96, 0.98], [0.46, 0.66, 0.8, 0.84], [0.66, 0.81, 0.62, 0.66], [0.81, 0.9, 0.44, 0.46]]) { const u = min(W * w, d * 2.4); tier(a * h, b * h, u, d, c, max(3, round(u / 0.2))); }
      poly(k, oval(0, 0, 0.19, 0.19, 8), h * 0.9, h * 0.945, WHITE); lathe(k, 0, h * 0.945, 0, [[0.21, 0], [0.12, h * 0.02], [0.03, h * 0.04], [0, h * 0.055]], '#6fa79c', 8); lit(k, 0, h * 0.905, 0, 0.3, h * 0.03, 0.3, '#d9f0ff'); k.beacon(0, h + 0.1, 0);
    }),
    // a stairway park: risers with a tile picture of waves, agaves, lilac
    garden: own((k, W, h, box) => {
      k.lawn(0, 0, 0, 1.08, 1.08); const T = ['#2f7fae', '#4fa3c0', '#8fcfd0', '#e9d48a', '#f0b04a', '#7f8fd8', '#4f70b8']; each(7, (s) => { const Z = 0.42 - s * 0.13, H = 0.07 * (s + 1); box(0, 0, Z, 0.42, H, 0.135, '#d6d3c8'); each(6, (q) => box(-0.175 + q * 0.07, H - 0.066, Z + 0.069, 0.062, 0.058, 0.006, T[(s + round(1.4 * sin(q * 1.1 + s)) + 7) % 7])); for (const e of PM) box(e * 0.38, 0, Z, 0.3, H * 0.86, 0.135, ['#7fae74', '#8fb884'][s % 2]); });
      for (const [a, b, t] of [[-0.36, 0.3, 0.09], [0.4, 0.05, 0.2]]) each(7, (q) => { const u = q * 0.9; k.beam([a, t, b], [a + cos(u) * 0.09, t + 0.12, b + sin(u) * 0.09], 0.028, q % 2 ? '#8fb8a4' : '#6fa08e'); }); box(0, 0, -0.47, 1.06, 0.44, 0.12, '#cfd3cc'); k.quietTree(0.34, 0.38, -0.36, 0.85); k.bench(0, 0.44, -0.45); k.flowers(0.38, 0.08, 0.46, 0.26, 0.1);
    }),
    // the tea garden: a steep round bridge, pines, a stone lantern, a roofed gate
    pond: own((k, W, h) => {
      k.lawn(0, 0, 0, 1.1, 1.1); k.pond(-0.04, 0, 0.1, 0.42, 0.26); const at = (t) => [-0.04 + cos(t) * 0.23, 0.05 + sin(t) * 0.3]; each(9, (n) => { const [a, b] = at(PI * (n / 9)), [c, d] = at(PI * ((n + 1) / 9)); for (const s of [0, 0.03]) k.solid([a, b + s, 0.22], [a, b + s, 0.02], [c, d + s, 0.02], [c, d + s, 0.22], '#a86a4c'); for (const q of [0.02, 0.22]) k.beam([a, b + 0.1, q], [c, d + 0.1, q], 0.02, '#8a5038'); if (n % 2) for (const q of [0.02, 0.22]) k.box(a, b, q, 0.016, 0.1, 0.016, '#8a5038'); });
      const X = 0.3, Z = -0.34; for (const s of [-0.12, 0.12]) k.box(X + s, 0, Z, 0.045, 0.42, 0.045, '#a8503c'); eave(k, X, 0.4, Z, 0.5, 0.26, 0.14, '#5f7078'); k.box(X, 0.33, Z, 0.32, 0.03, 0.03, '#a8503c'); pine(k, -0.36, 0, -0.32, 0.85); pine(k, 0.42, 0, 0.4, 0.5); lathe(k, -0.42, 0, 0.42, [[0.05, 0], [0.025, 0.02], [0.025, 0.12], [0.06, 0.14], [0.05, 0.2], [0.085, 0.21], [0, 0.29]], '#b3b9b6', 6); tree(k, -0.02, 0, -0.38, 0.17, 0.55, 'round', '#c86a58'); rock(k, 0.16, 0, 0.42, 0.06);
    }),
    // a sloping lawn: a curved path, palms, picnic blankets
    meadow: own((k, W, h) => {
      const N = max(8, round(W * 6)), hill = (u, v) => 0.02 + 0.34 * sin(PI * min(1, max(0, u))) ** 0.7 * (0.5 - v), at = (u, v) => [(u - 0.5) * (W + 0.04), hill(u, v), v * 1.08]; for (let n = 0; n < N; n++) for (const [a, b] of [[-0.5, 0], [0, 0.5]]) k.solid(at(n / N, b), at((n + 1) / N, b), at((n + 1) / N, a), at(n / N, a), a ? '#86b76a' : '#7cae62'); each(N, (n) => { const go = (u) => 0.1 + 0.2 * sin(u * W * 2.4), a = n / N, b = (n + 1) / N, p = (u, q) => { const v = at(u, go(u) + q); v[1] += 0.035; return v; }; k.solid(p(a, 0.05), p(b, 0.05), p(b, -0.05), p(a, -0.05), '#dfe3e0'); }); k.box(0, 0, -0.52, W, 0.2, 0.03, '#86b76a');
      row(0, W, 1.2, (X, w, q) => { const Y = hill(X / W + 0.5, -0.4); palm(k, X + 0.34, Y - 0.05, -0.4, 1.1 + (q % 2) * 0.25, 0.05); k.quietTree(X - 0.32, Y - 0.05, -0.36, 0.85); for (const [a, b, c] of [[-0.2, 0.42, '#c9574a'], [0.3, 0.38, '#5f8fc8'], [0.05, -0.2, '#f0d48a']]) k.box(X + a, hill((X + a) / W + 0.5, b), b * 1.05, 0.16, 0.025, 0.12, c); k.bench(X - 0.1, Y - 0.02, -0.4); });
    }),
  },
  // other versions, they take turns from day to day
  more: {
    house: [
      own((k, W, h) => { const a = any(k); for (const s of PM) marina(k, s * 0.265, 0, -0.08, 0.52, h * (s > 0 ? 0.96 : 0.9), 0.8, STUCCO[(a + s + 7) % 7], s); k.box(0, 0, 0.47, 1.06, 0.012, 0.18, '#cfd4d2'); for (const s of PM) k.box(s * 0.44, 0, 0.42, 0.1, 0.13, 0.1, LEAF); }),   // stucco houses of the 1930s
      own((k, W, h) => { const a = any(k); for (const s of PM) italianate(k, s * 0.265, 0, -0.12, 0.52, h * (s > 0 ? 0.92 : 1), 0.72, PAINT[(a + s * 3 + 8) % 8], -s); }),   // Italianates of the 1870s
    ],
    shop: [
      own((k, W, h, box) => {  // a cinema of the 1930s: a tall sign, a lit canopy, zigzag plaster
        const [a, b, c] = k.pick([['#dfe9e6', '#1f8f95', '#f0ba3a'], ['#f1e6d2', '#3f5f9a', '#c9574a'], ['#d3dcea', '#5a4a9a', '#e6a24a']]), e = h * 0.7, f = 0.32; box(0, 0, -0.1, 1.04, e, 0.84, a); box(0, e, -0.3, 0.9, 0.12, 0.44, '#aeb8ba'); for (let q = -4; q <= 4; q++) box(q * 0.11, 0.5, f, 0.06, e - 0.5 + 0.16 - abs(q) * 0.035, 0.05, q % 2 ? b : a);
        lit(k, 0, 0.05, -0.09, 0.84, 0.27, 0.85, '#ffe2ac'); for (const q of [-0.3, 0, 0.3]) box(q, 0, f + 0.02, 0.04, 0.34, 0.04, b); box(0, 0.34, 0.38, 0.92, 0.05, 0.24, b); lit(k, 0, 0.39, 0.38, 0.9, 0.12, 0.22, '#fff4d2'); box(0, 0.51, 0.38, 0.94, 0.03, 0.25, b);
        const S = h - 0.62, q = S / 4, Y = 0.56; box(0, Y, f + 0.09, 0.05 + q, S, 0.09, b); board(k, 0, Y, f + 0.14, S); lathe(k, 0, Y + S, f + 0.09, [[0.08, 0], [0.05, 0.06], [0, 0.12]], c, 6); panes(k, [0.52, 0.3], [0.52, -0.5], 0.4, e - 0.45, 3, 1);
      }),
      own((k, W, h, box) => {  // Chinatown: brick, open galleries, a green tiled roof with turned up corners
        const g = 0.4, r = 0.34, e = h - g - r, m = max(2, round(e / 0.45)), s = e / m, c = k.pick(['#b98a74', '#e6d8bc', '#9fb0a8']), p = k.pick(['#2f7f63', '#b8443a']); box(0, 0, -0.06, 0.98, h - r, 0.82, c); lit(k, 0, 0.05, -0.04, 0.84, 0.26, 0.84, '#ffe2ac'); box(0, g - 0.06, 0.36, 1.0, 0.07, 0.12, p); panes(k, [0.49, 0.35], [0.49, -0.47], g, e, 3, m, { frame: WHITE }); panes(k, [0.49, -0.47], [-0.49, -0.47], g, e, 3, m);
        each(m, (f) => { const Y = g + f * s; panes(k, [-0.45, 0.35], [0.45, 0.35], Y, s, 4, 1, { lo: 0.1, a: 0.12, light: 0.45 }); box(0, Y - 0.02, 0.43, 0.98, 0.035, 0.18, '#dfe0d6'); box(0, Y + 0.12, 0.515, 0.98, 0.022, 0.018, p); for (let q = 0; q <= 10; q++) box((q / 10 - 0.5) * 0.96, Y, 0.515, 0.012, 0.12, 0.012, p); if (f) eave(k, 0, Y - 0.06, 0.43, 1.08, 0.28, 0.07, '#4f8f78'); }); for (const q of [-0.48, -0.16, 0.16, 0.48]) box(q, g, 0.5, 0.035, e, 0.035, p);
        eave(k, 0, h - r, 0, 1.14, 1.1, r * 0.6, '#3f8a70'); box(0, h - r * 0.42, -0.06, 0.5, r * 0.2, 0.44, c); eave(k, 0, h - r * 0.26, -0.06, 0.66, 0.6, r * 0.26, '#3f8a70'); for (const q of [-0.32, 0.32]) lathe(k, q, g - 0.2, 0.48, [[0.02, 0], [0.045, 0.03], [0.045, 0.07], [0.02, 0.1]], '#d9483a', 6); board(k, 0.36, g + 0.08, 0.54, min(0.8, e * 0.8));
      }),
    ],
    office: [
      own((k, W, h, box) => {  // South of Market: a brick warehouse with new glass floors on its roof
        const b = h * 0.52, n = max(2, round(b / 0.62)), s = b / n, c = k.pick(['#a8685a', '#b87f68', '#8f6a62']), w = 0.98; box(0, 0, 0, w, b, w, c); for (let f = 0; f < n; f++) for (const q of [-0.32, 0, 0.32]) { const Y = f * s + s * 0.16, H = s * 0.7; arch(k, q, Y - 0.02, w / 2 + 0.006, 0.27, H + 0.04, '#e6d9c4'); const on = k.rnd() < 0.4; arch(k, q, Y, w / 2 + 0.014, 0.22, H, on ? WARM : '#5f7f8e', on); box(q, Y, w / 2 + 0.018, 0.012, H * 0.95, 0.01, '#33434c'); box(q, Y + H * 0.5, w / 2 + 0.018, 0.22, 0.012, 0.01, '#33434c'); } panes(k, [w / 2, w / 2], [w / 2, -w / 2], 0, b, 3, n, { frame: '#e6d9c4', lo: 0.16, hi: 0.84 }); panes(k, [w / 2, -w / 2], [-w / 2, -w / 2], 0, b, 3, n);
        box(0, b * 0.95, 0, w + 0.06, 0.05, w + 0.06, '#c98f78'); box(0, b, 0, w + 0.04, 0.1, w + 0.04, c); const X = -0.1, Z = -0.1, u = 0.72, t = h - b - 0.1, m = max(3, round(t / 0.42)); strips(k, X, b + 0.1, Z, u, t - 0.06, u, m, '#7fa9bc'); box(X, b + 0.1, Z, u - 0.02, t - 0.06, u - 0.02, '#dfe8ea'); slabs(k, X, b + 0.1, Z, u, t - 0.06, u, m, '#4a5a64', 0.04, 0.05); for (const q of PM) for (const r of PM) box(X + q * u / 2, b + 0.1, Z + r * u / 2, 0.045, t - 0.04, 0.045, '#4a5a64'); box(X, h - 0.06, Z, u + 0.1, 0.06, u + 0.1, '#eef2f2');
        for (const q of [-0.36, 0, 0.34]) tree(k, q, b + 0.1, 0.39, 0.09, 0.34, 'round', LEAF);
      }),
      own((k, W, h, box) => {  // a bank block of the 1960s: polished stone folded into sharp bays
        const g = min(0.6, h * 0.14), [c, t] = k.pick([['#8f6f6c', '#a98a84'], ['#dfe3e0', '#f4f5f1'], ['#7f8f9a', '#a3b2ba']]), P = [], N = 4, a = 0.44; for (let s = 0; s < 4; s++) for (let q = 0; q < N; q++) for (const [u, o] of [[0, 0], [0.5, 0.1]]) { const v = -a + ((q + u) / N) * 2 * a, r = [cos(s * PI / 2), sin(s * PI / 2)], m = [v, a + o]; P.push([m[0] * r[0] + m[1] * r[1], -m[0] * r[1] + m[1] * r[0]]); } const m = max(4, round((h - g - 0.24) / 0.38)), H = h - g - 0.24;
        box(0, 0, 0, 0.74, g, 0.74, '#4f6674'); lit(k, 0, 0.05, 0, 0.76, g * 0.6, 0.76, '#dcecf6'); for (const q of [-0.42, 0, 0.42]) for (const r of [-0.42, 0.42]) { box(q, 0, r, 0.07, g, 0.07, t); if (!q) box(r, 0, 0, 0.07, g, 0.07, t); } poly(k, P, g, h, c, '#aeb7bb'); sides(P, (p, q) => panes(k, p, q, g + 0.08, H, 1, m, { a: 0.14, lo: 0.22, hi: 0.86, col: '#4f6f84', light: 0.25 })); for (let q = 1; q < P.length; q += 2) box(P[q][0], g, P[q][1], 0.03, h - g + 0.03, 0.03, t); box(0, h, 0, 0.5, 0.14, 0.44, '#c3cbce');
      }),
    ],
    round: [
      own((k, W, h, box) => row(0, W, 1.8, (X, w, q) => {   // 25+: an apartment tower of Nob Hill: columns of bays, a garden, a copper roof
        const H = h * (q % 2 ? 0.86 : 1), a = min(w - 0.1, 1.5), g = min(0.55, H * 0.12), t = H * 0.76, r = H * 0.9, m = max(4, round((t - g) / 0.4)), c = q % 2 ? '#dfe3df' : '#e9e1cf', b = max(2, round(a / 0.42)); box(X, 0, 0, w, g, 1.04, '#cfd3cd'); each(b, (n) => arch(k, X + ((n + 0.5) / b - 0.5) * a, 0.03, 0.528, 0.2, g * 0.82, WARM, true)); box(X, g, 0, a, t - g, 0.86, c); each(b, (n) => bay(k, X + ((n + 0.5) / b - 0.5) * a, g, 0.43, 0.3, t - g, 0.09, m, c, WHITE)); for (const s of PM) bay(k, X + s * a / 2, g, 0, 0.36, t - g, 0.07, m, c, WHITE, s); panes(k, [X + a / 2, -0.43], [X - a / 2, -0.43], g, t - g, b * 2, m, { frame: WHITE });
        box(X, t, 0, a + 0.14, 0.07, 1.0, WHITE); planter(k, X, t + 0.07, 0.4, a * 0.9, 0.09); box(X, t + 0.07, -0.04, a * 0.74, r - t - 0.07, 0.62, c); sash(k, X, t + 0.07, -0.04, a * 0.74, r - t - 0.07, 0.62, 4, 2, PANE, WHITE); box(X, r, -0.04, a * 0.8, 0.05, 0.7, WHITE); hip(k, X, r + 0.05, -0.04, a * 0.76, 0.66, H - r - 0.05, '#6fa79c'); lit(k, X, r - 0.04, -0.04, a * 0.77, 0.04, 0.67, '#ffe2ac'); k.beacon(X, H + 0.1, 0);
      })),
    ],
    twin: [
      own((k, W, h, box) => {  // 50+: two dark towers held by crosses of white steel against earthquakes
        const w = min(0.46 * W, 1.2), o = W / 2 - w / 2, g = min(0.6, h * 0.1), d = 0.92; box(0, 0, 0, W, 0.06, 1.08, '#d3dadc'); for (const s of PM) { const X = s * o, H = h * (s < 0 ? 1 : 0.84), n = max(2, round((H - g) / 1.7)), e = (H - g) / n, a = w / 2; lit(k, X, 0.06, 0, w * 0.7, g - 0.08, d * 0.7, '#dcecf6'); prism(k, rect(X, 0, a - 0.04, d / 2 - 0.04), g, H - 0.04, s < 0 ? '#6f8c9f' : '#7f98a4'); for (const u of PM) for (const v of PM) box(X + u * a, 0, v * d / 2, 0.06, H, 0.06, WHITE);
          for (let f = 0; f <= n; f++) box(X, g + f * e - 0.06, 0, w + 0.05, 0.06, d + 0.05, WHITE); each(n, (f) => { const A = g + f * e, B = A + e - 0.03; for (const v of PM) for (const u of PM) { k.beam([X - u * a, A, v * d / 2], [X + u * a, B, v * d / 2], 0.05, WHITE); k.beam([X + v * a, A, -u * d / 2], [X + v * a, B, u * d / 2], 0.05, WHITE); } }); box(X, H, 0, w * 0.5, 0.16, 0.4, '#aeb7bb'); lit(k, X, H - 0.03, 0, w * 0.9, 0.05, d * 0.9, '#9fdcf0'); k.beacon(X, H + 0.26, 0); }
        for (const q of W > 1.5 ? [-0.24, 0.24] : [0]) redwood(k, q, 0.06, 0.4, 0.8);
      }),
    ],
    cocoon: [
      own((k, W, h, box) => {  // 100+: a glass tower with a garden on every step
        const g = min(0.7, h * 0.08), n = 5, s = (h - g - 0.3) / n; podium(k, 0, 0, 0, W, g, '#d3dcdf'); each(n, (f) => { const t = f / (n - 1), w = W * (0.94 - t * 0.34), d = 0.98 - t * 0.3, e = f % 2 ? 1 : -1, X = e * W * 0.021 * f, Z = -0.03 * f, Y = g + f * s, m = max(2, round(s / 0.34)); k.block(X, Y, Z, w, s, d, ['#8fb9c9', '#a6c9d2'][f % 2]); for (let q = 1; q <= m; q++) box(X, Y + (q * s) / m - 0.035, Z, w + 0.07, 0.035, d + 0.07, WHITE); for (const q of PM) box(X + q * w / 2, Y, Z + d / 2, 0.05, s, 0.05, WHITE); if (f) { planter(k, X, Y, Z + d / 2 + 0.05, w, 0.08); for (const q of PM) tree(k, X - e * (w * 0.5 + 0.04), Y, Z + q * d * 0.2, 0.09, 0.36, 'round', LEAF); } }); box(0, h - 0.3, -0.12, W * 0.4, 0.3, 0.44, WHITE); lit(k, 0, h - 0.2, -0.12, W * 0.41, 0.08, 0.45, '#a9e4f4'); k.beacon(0, h + 0.1, -0.12);
      }),
    ],
    garden: [
      own((k, W, h, box) => {  // a playground: a slide, swings, cypress shade
        k.lawn(0, 0, 0, 1.08, 1.08); lathe(k, -0.04, 0, 0.06, [[0.44, 0], [0.44, 0.022], [0, 0.022]], '#7fb6d0', 14); box(-0.2, 0.02, 0.02, 0.17, 0.3, 0.17, '#f0ba3a'); hip(k, -0.2, 0.46, 0.02, 0.24, 0.24, 0.12, '#2f7f95'); box(-0.2, 0.3, 0.02, 0.1, 0.17, 0.1, WHITE); k.solid([-0.12, 0.32, 0.08], [0.14, 0.04, 0.08], [0.14, 0.04, -0.04], [-0.12, 0.32, -0.04], RED); for (const q of [-0.36, 0]) box(q, 0, -0.28, 0.025, 0.36, 0.025, '#7f8f98'); box(-0.18, 0.35, -0.28, 0.38, 0.02, 0.02, '#7f8f98'); for (const q of [-0.27, -0.1]) { box(q, 0.12, -0.28, 0.01, 0.23, 0.01, '#7f8f98'); box(q, 0.11, -0.28, 0.08, 0.012, 0.04, '#2f7f95'); } cypress(k, 0.32, 0, -0.34, 0.9); k.greenTree(-0.44, 0, -0.42, 0.7); k.bench(0.38, 0, 0.02); hedge(k, 0, 0, 0.51, 1.04, 0.06);
      }),
    ],
    pond: [
      own((k, W, h) => {  // a lake in Golden Gate Park: a stone bridge to an islet, rowing boats
        k.lawn(0, 0, 0, 1.1, 1.1); k.pond(0, 0, 0.06, 0.47, 0.36); lathe(k, 0.12, 0.03, -0.04, [[0.2, 0], [0.16, 0.08], [0.08, 0.2], [0, 0.22]], '#7aa866', 8); redwood(k, 0.16, 0.2, -0.08, 0.7); each(6, (q) => { const a = q / 6, b = a + 1 / 6, p = (t, z, e) => [-0.46 + t * 0.44, 0.05 + 0.1 * sin(t * PI) + e, z]; k.solid(p(a, -0.06, 0), p(b, -0.06, 0), p(b, -0.18, 0), p(a, -0.18, 0), '#cfcabb'); for (const s of [-0.06, -0.18]) k.solid(p(a, s, -0.05 * abs(1 - 2 * a)), p(b, s, -0.05 * abs(1 - 2 * b)), p(b, s, 0.05), p(a, s, 0.05), '#b9b4a4'); }); for (const [a, b, c] of [[-0.26, 0.2, '#3f6fae'], [0.02, 0.32, '#f0ba3a']]) k.box(a, 0.05, b, 0.15, 0.03, 0.06, c); cypress(k, -0.36, 0, -0.4, 0.95); gum(k, 0.4, 0, -0.42, 1.2); k.bench(-0.4, 0, 0.48);
      }),
    ],
    tree: [
      own((k, W, h) => { k.lawn(0, 0, 0, 1, 1); cypress(k, -0.06, 0, 0, 1.25 + k.rnd() * 0.3); }),
      own((k, W, h) => { k.lawn(0, 0, 0, 1, 1); for (const [a, b, H] of [[-0.14, -0.1, 1.5], [0.18, -0.04, 1.2], [0, 0.2, 0.95]]) redwood(k, a, 0, b, H * (0.9 + k.rnd() * 0.2)); }),
    ],
    meadow: [
      own((k, W, h) => {  // a grove in Golden Gate Park: blue gums, redwoods, cypress, ferns
        k.lawn(0, 0, 0, W + 0.06, 1.1); path(k, 0, 0, 0.3, W + 0.06, 0.1, '#dcd6c4'); row(0, W, 0.62, (X, w, q) => { const s = 1 + k.rnd() * 0.3; [gum, redwood][q % 2](k, X, 0, -0.3, 1.35 * s); if (q % 3 === 0) cypress(k, X + 0.2, 0, 0.02, 0.8 * s); else if (q % 3 === 1) k.quietTree(X + 0.24, 0, 0.02, 0.6 * s); for (const u of [-0.12, 0.1]) lathe(k, X + u, 0, -0.08, [[0.03, 0], [0.09, 0.07], [0, 0.04]], '#6fa35c', 6); });
      }),
    ],
    corner: [
      (k, x, y, z) => { k.lawn(x, y, z, 1.2, 1.2); path(k, x, y, z + 0.1, 0.96, 0.6, '#d3dad8'); k.box(x - 0.18, y, z + 0.02, 0.44, 0.36, 0.3, '#2f6f72'); lit(k, x - 0.18, y + 0.17, z + 0.06, 0.36, 0.13, 0.23, '#ffe8bf'); k.box(x - 0.18, y + 0.15, z + 0.19, 0.46, 0.02, 0.09, '#dcc9a4'); hip(k, x - 0.18, y + 0.36, z + 0.03, 0.56, 0.42, 0.12, '#dfe6e4'); stools(k, x + 0.28, y, z + 0.2, RED); parasol(k, x + 0.28, y, z + 0.2, '#3f7fae', 0.2); cypress(k, x + 0.3, y, z - 0.4, 0.9); k.quietTree(x - 0.4, y, z - 0.38, 0.9); },   // a coffee kiosk
      null,
      (k, x, y, z) => { k.lawn(x, y, z, 1.2, 1.2); stall(k, x - 0.1, y, z + 0.16, '#2f7f63', 0.6, ['#7f93e2', '#f0ba3a', '#e58fb0', WHITE]); each(4, (q) => k.box(x - 0.34 + q * 0.16, y, z + 0.36, 0.09, 0.13, 0.09, ['#e58fb0', WHITE, '#7f93e2', '#f0ba3a'][q])); redwood(k, x + 0.34, y, z - 0.3, 1.4); redwood(k, x + 0.12, y, z - 0.42, 1.1); k.bench(x - 0.36, y, z - 0.2); },   // a flower stand
    ],
  },
  kerb: {  // lamps with two globes, ginkgos and evergreens, wires of the electric buses, planted parklets
    light: '#ffe9c2', skip: [], birds: WHITE,
    lamp(k, x, y, z) { k.box(x, y, z, 0.08, 0.14, 0.08, '#2f6f72'); k.box(x, y + 0.14, z, 0.035, 0.74, 0.035, '#e6dcc0'); k.box(x, y + 0.8, z, 0.24, 0.025, 0.025, '#e6dcc0'); for (const s of PM) { lit(k, x + s * 0.11, y + 0.83, z, 0.075, 0.11, 0.075, '#fff0cf'); k.box(x + s * 0.11, y + 0.94, z, 0.05, 0.03, 0.05, '#2f6f72'); } },
    tree(k, x, y, z, s = 1) { const r = k.rnd(); k.box(x, y, z, 0.18, 0.02, 0.18, '#7a6a58'); if (r < 0.12) k.quietTree(x, y, z, 0.8 * s); else if (r < 0.35) tree(k, x, y, z, 0.16 * s, (1 + k.rnd() * 0.2) * s, 'tall', '#a9bd52', 0.42); else tree(k, x, y, z, 0.2 * s, (0.86 + k.rnd() * 0.2) * s, 'round', k.pick(['#5f9160', '#7aa866', '#4f8062']), 0.42); },
    side(k, x, y, a, b, m) { const D = m % 2 ? 1 : -1; if (m % 3 === 2) { const z = a + (b - a) * 0.36; k.box(x, y, z, 0.2, 0.03, 0.9, '#a98a66'); for (const q of [-0.4, 0.4]) planter(k, x, y + 0.03, z + q, 0.18, 0.1); stools(k, x, y + 0.03, z, RED); } for (const t of [0.02, 0.98]) { const z = a + (b - a) * t; k.box(x, y, z, 0.04, 1.35, 0.04, '#7f8c90'); k.beam([x, y + 1.3, z], [x + D * 0.34, y + 1.24, z], 0.02, '#7f8c90'); } for (const q of [0.24, 0.34]) k.beam([x + D * q, y + 1.24, a], [x + D * q, y + 1.24, b], 0.012, '#4a555c'); },
    quay: [(k, x, y, z) => { k.bench(x - 0.25, y, z); k.bench(x + 0.25, y, z); }, (k, x, y, z) => { stall(k, x, y, z, RED, 0.5, ['#e07a4a', WHITE, '#f0ba3a']); }, (k, x, y, z) => { each(5, (q) => k.box(x - 0.44 + q * 0.22, y, z + 0.32, 0.05, 0.13, 0.05, '#4a555c')); k.quietTree(x, y, z - 0.05, 1.1); }],
  },
  terrain: [['hill', -9, -6, 12, 8.5], ['hill', 10, -4, 11, 6.5], ['hill', 1, 8, 9, 3]],
  block: { size: [-47, 64, -22, 40], land: [] },
  tells: {     // what each model and its other versions are, for the person who walks past
    tree: ['California lilac'],
    meadow: ['A sloping lawn|A curved path, palms, picnic blankets', 'A grove in Golden Gate Park|Blue gums, redwoods, cypress, ferns'],
    house: ['Victorian row houses|Two narrow Victorians side by side', 'Stucco houses of the 1930s', 'Italianates of the 1870s'],
    garden: ['A stairway park|Risers with a tile picture of waves, agaves, lilac', 'A playground|A slide, swings, cypress shade'],
    shop: ['Corner store flats|Edwardian flats over a store, with a round corner turret', 'A cinema of the 1930s|A tall sign, a lit canopy, zigzag plaster', 'Chinatown|Brick, open galleries, a green tiled roof with turned up corners'],
    pond: ['The tea garden|A steep round bridge, pines, a stone lantern, a roofed gate', 'A lake in Golden Gate Park|A stone bridge to an islet, rowing boats'],
    office: ['Downtown bay offices|An office block of the 1920s: arches, bays of glazed tile, a loggia and a deep cornice', 'South of Market|A brick warehouse with new glass floors on its roof', 'A bank block of the 1960s|Polished stone folded into sharp bays'],
    round: ['Twisting bay tower|White bays that turn a little on every floor', 'An apartment tower of Nob Hill|Columns of bays, a garden, a copper roof'],
    twin: ['Curved glass twins|Two oval home towers with white balconies', 'Two dark towers held by crosses of white steel against earthquakes'],
    cocoon: ['Folded glass tower|Glass folded like paper, with white steel along the folds', 'A glass tower with a garden on every step'],
    sky: ['Terracotta skyscraper|A stepped skyscraper of the 1920s in pale terracotta, its ribs end in small spires'],
  },
  secrets: [   // stories about the city, for the person who walks there
    { kind: 'gem', sign: 'Golden Gate', title: 'Almost black and yellow', text: 'The navy wanted the bridge in black and yellow stripes. The architect Irving Morrow chose orange. A net under the workers saved 19 men, who called themselves the Halfway to Hell Club.', link: 'https://en.wikipedia.org/wiki/Golden_Gate_Bridge' },
    { kind: 'gem', sign: 'Cable cars', title: 'Saved by the women of the city', text: 'In 1947 the cable cars were to be closed. Friedel Klussmann and other women fought for them and won. They have climbed the hills since 1873, and no others in the world are still run by hand.', link: 'https://en.wikipedia.org/wiki/San_Francisco_cable_car_system' },
    { kind: 'plaque', sign: '1906', title: 'Four days of fire', text: 'On 18 April 1906 the earth shook, and then the city burned for four days and nights. More than 80 percent of San Francisco was gone. It was built again.', link: 'https://en.wikipedia.org/wiki/1906_San_Francisco_earthquake' },
    { kind: 'plaque', sign: 'Alcatraz', title: 'Spoons, paper heads and a raft', text: 'In 1962 three men dug out of the prison with spoons, left heads of paper in their beds, and went to sea on a raft made of raincoats. Nobody knows for sure what became of them.', link: 'https://en.wikipedia.org/wiki/Alcatraz_Island' },
    { kind: 'lantern', sign: 'Emperor Norton', title: 'The emperor of the United States', text: 'In 1859 Joshua Norton declared himself emperor, and the city played along. Some restaurants even took his own money. He asked for a bridge to Oakland long before there was one.', link: 'https://en.wikipedia.org/wiki/Emperor_Norton' },
    { kind: 'gem', sign: 'Rainbow flag', title: 'Sewn by thirty friends', text: 'Gilbert Baker designed the rainbow flag. Thirty volunteers dyed and sewed the first two by hand for the parade on 25 June 1978. They had eight colours.', link: 'https://en.wikipedia.org/wiki/Rainbow_flag_(LGBT)' },
    { kind: 'shop', sign: 'Mission burrito', title: 'Dinner in foil', text: 'In the 1960s the Mission District made the burrito big. The foil around it is there for a reason: it keeps everything from falling apart.', link: 'https://en.wikipedia.org/wiki/Mission_burrito' },
    { kind: 'shop', sign: 'Sourdough', title: 'Alive since the gold rush', text: 'Isidore Boudin baked bread with the sour dough of the gold miners in 1849. His bakery still uses the same starter.', link: 'https://en.wikipedia.org/wiki/Boudin_Bakery' },
    { kind: 'plaque', sign: 'Blue jeans', title: 'Trousers with rivets', text: 'A tailor, Jacob Davis, made work trousers stronger with small rivets of metal. With Levi Strauss from San Francisco he got the patent in 1873. The world still wears them.', link: 'https://en.wikipedia.org/wiki/Levi_Strauss' },
    { kind: 'shop', sign: 'Fortune cookie', title: 'Not from China', text: 'The fortune cookie probably comes from Japan. It is said that Makoto Hagiwara first served the modern one here, in the Japanese Tea Garden of Golden Gate Park.', link: 'https://en.wikipedia.org/wiki/Fortune_cookie' },
    { kind: 'gem', sign: 'Chinatown', title: 'The oldest in North America', text: 'People from China have lived here since the early 1850s, and no Chinatown in North America is older. The Dragon Gate at its entrance is from 1970.', link: 'https://en.wikipedia.org/wiki/Chinatown,_San_Francisco' },
    { kind: 'gem', sign: 'Pier 39', title: 'They came to stay', text: 'In September 1989 the first sea lions lay down on the boat docks. In 2009 there were about 1,700.', link: 'https://en.wikipedia.org/wiki/Pier_39' },
  ],
  places: [{ name: 'Golden Gate Bridge', is: 'Bridge from 1937, for 27 years no bridge had a longer span', at: [55.25, 11.6, -9] }, { name: 'Transamerica Pyramid', is: '260 metres from 1972, so thin at the top that light reaches the street', at: [-27.8, 21.4, -1.6] }, { name: 'Coit Tower', is: 'Tower from 1933, a gift of Lillie Coit to make the city more beautiful', at: [-28, 10.9, 10] }, { name: 'Ferry Building', is: 'The harbour house from 1898, with a clock tower of 75 metres', at: [-38.4, 9.6, 18.6], find: 'Ferry Building, San Francisco' }, { name: 'Palace of Fine Arts', is: 'Built for a world fair in 1915, and built once more from 1964', at: [42, 7.4, -4.6], find: 'Palace of Fine Arts, San Francisco' }, { name: 'Lombard Street', is: 'Eight sharp turns, because the hill was too steep for cars', at: [27.5, 4.2, 6], find: 'Lombard Street, San Francisco' }, { name: 'Alcatraz Island', is: 'The prison island, three men dug their way out with spoons in 1962', at: [-11.4, 2.7, 31.3] }],
  landmarks(raw) {
    const kit = turned(raw, 0, 0), { THREE, add, slab, std, scene, box, block, beam, glow, solid, rnd, parkMat, onMode, inside } = kit, sand = std({}), gold = std({}), cliff = std({ flatShading: true }); onMode((mode, c) => { sand.color.set(c.sand); gold.color.set(c.gold); cliff.color.set(c.cliff); });
    const clamp = (v, a = 0, b = 1) => min(b, max(a, v)), ease = (v) => { const t = clamp(v); return t * t * (3 - 2 * t); };
    const relief = (x0, x1, z0, z1, H, mat, n = 1.6) => { const g = new THREE.PlaneGeometry(x1 - x0, z1 - z0, round((x1 - x0) * n), round((z1 - z0) * n)).rotateX(-PI / 2), p = g.attributes.position; each(p.count, (j) => p.setY(j, H(p.getX(j) + (x0 + x1) / 2, p.getZ(j) + (z0 + z1) / 2))); g.computeVertexNormals(); const o = add(g, mat, (x0 + x1) / 2, 0, (z0 + z1) / 2); o.castShadow = true; return o; };
    // the coast from downtown to the Presidio, with the beach of Crissy Field
    const coast = (o) => { const s = new THREE.Shape(), P = [[70, -13], [58, -12.4], [53.4, -10], [50.4, -5.6], [47.6, 1], [44, 6.8], [40, 10.6], [35, 13.6], [28, 15]]; s.moveTo(-31, 14); s.lineTo(-31, 40); s.lineTo(70, 40); s.lineTo(70, 13 - o); s.splineThru(P.slice(1).map(([x, z]) => new THREE.Vector2(x + o * 0.6, -z - o * 0.7))); return new THREE.ExtrudeGeometry(s, { depth: 1.17, bevelEnabled: false, curveSegments: 40 }).rotateX(-PI / 2); };
    add(coast(0), parkMat, 0, -1.2, 0); add(coast(1.1), sand, 0, -1.75, 0);

    // the Golden Gate Bridge: two stepped towers with four portals each, the deck on its truss, cables and hangers
    {
      const T = turned(kit, 61, -19, Math.atan2(-0.866, -0.5)), L = 62, X1 = 11.5, X2 = 50.5, D = 2.3, top = 11, side = 0.82, C = '#cf4a2e', C2 = '#b94029', G = '#c9c8bf';
      T.box(L / 2, D - 0.12, 0, L, 0.12, 1.86, '#6f757a'); for (const s of PM) { T.box(L / 2, D, s * 0.8, L, 0.07, 0.24, '#b9b6ac'); for (const [y, t] of [[D - 0.1, 0.09], [D - 0.52, 0.08], [D + 0.2, 0.035]]) T.box(L / 2, y, s * 0.94, L, t, 0.07, C); each(100, (j) => { const y = (n) => [n * 0.62, D - (n % 2 ? 0.06 : 0.5), s * 0.94]; T.beam(y(j), y(j + 1), 0.05, C2); }); } T.box(L / 2, D + 0.004, 0, L, 0.006, 0.05, '#f0d46a');
      for (const X of [X1, X2]) {
        T.box(X, -1.4, 0, 2.3, 0.75, 3.4, G); T.box(X, -0.65, 0, 1.7, 0.3, 2.7, G);
        const H = top - D, cut = [-0.4, D, D + H * 0.36, D + H * 0.6, D + H * 0.81, top], W = [0.86, 0.76, 0.66, 0.57, 0.5], K = [0.56, 0.5, 0.45, 0.4, 0.36];
        for (const s of PM) each(5, (q) => { const h = cut[q + 1] - cut[q]; lit(T, X, cut[q], s * side, W[q], h, K[q], C); for (const u of PM) T.box(X + u * W[q] * 0.32, cut[q], s * side, W[q] * 0.2, h - 0.06, K[q] + 0.08, C2); T.box(X, cut[q + 1] - 0.07, s * side, W[q] + 0.05, 0.07, K[q] + 0.1, C); });
        for (let q = 2; q < 6; q++) { const h = 0.62 - q * 0.05, w = W[q - 1] * 0.8; T.box(X, cut[q] - h, 0, w, h, side * 2 - 0.3, C); for (const u of PM) { for (let j = -2; j <= 2; j++) T.box(X + u * w * 0.5, cut[q] - h + 0.05, j * 0.22, 0.03, h - 0.1, 0.08, C2); for (const s of PM) { const p = (y, z) => [X + u * w * 0.5, cut[q] - h - y, s * z]; T.solid(p(0, 0.62), p(0, 0.36), p(0.24, 0.62), p(0.24, 0.62), C); } } }
        for (const a of [-0.4, 0.7]) for (const s of PM) for (const u of [-0.25, 0.25]) T.beam([X + u, a, s * 0.62], [X + u, a + 1.1, -s * 0.62], 0.13, C); 
        for (const s of PM) T.beacon(X, top + 0.2, s * side);
      }
      const low = D + 0.42, mid = (X1 + X2) / 2, y = (x) => { if (x < X1) return D + 0.2 + (top - D - 0.1) * (x / X1) - 1.12 * sin((PI * x) / X1); if (x > X2) return y(L - x); return low + (top + 0.1 - low) * ((x - mid) / (X2 - mid)) ** 2; };
      const N = 64; for (const s of PM) { each(N, (j) => { const p = (n) => [(n / N) * L, y((n / N) * L), s * side]; T.beam(p(j), p(j + 1), 0.15, C); }); for (let x = 1.6; x < L - 1; x += 0.78) if (abs(x - X1) > 0.6 && abs(x - X2) > 0.6 && y(x) > D + 0.3) T.box(x, D, s * side, 0.032, y(x) - D, 0.032, '#d8684e'); for (let x = 2; x < L; x += 3.1) { T.box(x, D, s * 0.94, 0.04, 0.72, 0.04, C); lit(T, x, D + 0.7, s * 0.84, 0.08, 0.06, 0.2, '#ffd08a'); } }
  // concrete pylons, the arch over the brick fort
      for (const x of [0.9, 7.3, L - 1.1]) for (const s of PM) T.box(x, -1, s * 0.95, 0.9, D + 1.75, 0.6, '#d6d3c8'); for (let j = 0; j < 10; j++) for (const s of PM) { const at = (t) => [1.35 + 5.5 * t, 0.1 + 1.55 * sin(PI * t), s * 0.8]; T.beam(at(j / 10), at((j + 1) / 10), 0.14, C); const [x, y] = at(j / 10); T.box(x, y, s * 0.8, 0.05, D - 0.5 - y, 0.05, C); }
      T.box(4.1, -0.02, 0, 3.1, 0.62, 1.9, '#a8685a');
      const paint = ['#f4f4f0', '#3f6f9a', '#c2303a', '#b9c0c6']; each(4, (n) => { const s = n % 2 ? 1 : -1, z = s * 0.34, way = (t) => { const p = T.at([L / 2 + s * (L - 3) * (t - 0.5), 0, z]); return [p[0], p[2]]; }; kit.sail(way, 2.1, () => { box(0, D + 0.04, 0, 0.6, 0.13, 0.27, paint[n]); box(-0.04, D + 0.17, 0, 0.32, 0.1, 0.24, '#5d7788'); }, D); });
    }
    // the headlands of Marin at the far end: bare golden hills over dark rock
    { const H = (x, z) => { const u = (x - 28) / 9.4, v = (z - 35) / 4.6, r = hypot(u, v) + 0.06 * sin(x * 1.7) + 0.05 * sin(z * 2.3 + x); return -1.9 + 3.1 * ease((1 - r) / 0.3) + 2.6 * bump((x - 24) / 3, (z - 35.6) / 2) + 1.7 * bump((x - 34) / 2, (z - 35.4) / 1.7); }; relief(18, 38, 30, 39.8, H, gold, 2); relief(18.02, 37.98, 30.02, 39.78, (x, z) => (H(x, z) > 0.75 ? -3 : H(x, z) + 0.05 + 0.12 * sin(x * 5) * sin(z * 4)), cliff, 2); each(22, (j) => { const x = 20 + rnd() * 15, z = 33 + rnd() * 5, y = H(x, z); if (y > 1.2) lathe(kit, x, y - 0.06, z, [[0.2, 0], [0.32, 0.12], [0, 0.34]], '#6f8f62', 6); }); }

    // Salesforce Tower: round corners that lean in towards the top, white sunshades, an open crown that glows
    {
      const X = -27.8, Z = -12, H = 25, N = 20, F = 34, R = (t) => 2.05 * (1 - 0.42 * t ** 2.4), ring = (t, g = 1) => oval(X, Z, R(t) * g, R(t) * g, N, 0.55), at = (P, j, t) => [P[j % N][0], 0.1 + H * t, P[j % N][1]]; add(slab(8.4, 7.4, 2.4, 0.05), parkMat, X, 0, Z); box(X, 0.05, Z, 5.2, 0.12, 5.2, '#d9dedd');
      each(F, (f) => { const a = f / F, b = (f + 1) / F, P = ring(a), Q = ring(b), S = ring(a, 1.035), crown = a > 0.86; each(N, (j) => { const on = crown || rnd() < 0.24, m = at(P, j, a), n = at(P, j + 1, a), p = at(Q, j + 1, b), q = at(Q, j, b); (on ? glow : solid)(m, n, p, q, crown ? ['#b9d8e8', '#c9e2ee', '#a9cde2'][(j + f) % 3] : on ? '#9fc3d6' : f % 2 ? '#86aec4' : '#7ba5bd'); const g = a + 0.09 / H, u = at(S, j, g), v = at(S, j + 1, g); solid(at(S, j, a), at(S, j + 1, a), v, u, WHITE); solid(u, v, n, m, WHITE); if (j % 2 === 0) beam(at(S, j, a), at(ring(b, 1.035), j, b), 0.05, '#eef4f5'); }); });
      lid(kit, ring(1), 0.1 + H, '#c9dbe4'); kit.beacon(X, H + 0.4, Z);
    }
    // the Transamerica Pyramid: white quartz, slanted trusses at the foot, two wings, a tall spire
    {
      const X = -27.8, Z = -1.6, H = 21, w0 = 2.25, y0 = 1.05, F = 34, half = (y) => w0 * (1 - y / H) + 0.02, S = '#f1efe8', face = [[0, 1], [1, 0], [0, -1], [-1, 0]], pt = (n, u, y, o = 0) => { const [a, b] = face[n], r = half(y) + o; return [X + a * r + b * u, y, Z + b * r - a * u]; }; add(slab(8.4, 11, 2.4, 0.05), parkMat, X, 0, Z + 1.2); box(X, 0.05, Z, 5, 0.1, 5, '#cfd5d5'); lit(kit, X, 0.15, Z, 3.2, y0 - 0.2, 3.2, '#cfe0e8');
      const E = 17.1; each(4, (n) => { const a = half(y0), e = half(E); solid(pt(n, -a, y0), pt(n, a, y0), pt(n, e, E), pt(n, -e, E), S); solid(pt(n, -e, E), pt(n, e, E), [X, H, Z], [X, H, Z], '#dfe5e8');
        each(F, (f) => { const y = y0 + 0.16 + (f * (E - y0 - 0.2)) / F, h = 0.23, r = half(y) * 0.93, m = max(2, round(r / 0.17)); each(m, (q) => { const u = -r + ((q + 0.16) * 2 * r) / m, v = -r + ((q + 0.84) * 2 * r) / m, on = rnd() < 0.3; (on ? glow : solid)(pt(n, u, y, 0.012), pt(n, v, y, 0.012), pt(n, v * 0.99, y + h, 0.012), pt(n, u * 0.99, y + h, 0.012), on ? ROOM : '#5f7888'); }); });
        each(5, (q) => { const u = (t) => (t / 2.5 - 1) * (a + 0.12), m = pt(n, u(q + 0.5) * 0.95, y0 + 0.05); for (const t of [q, q + 1]) beam(pt(n, u(t), 0.1), m, 0.16, S); }); });
      const yw = 10.2, yt = 16.6, r = half(yw); box(X, yw, Z, r * 2 + 0.02, yt - yw, 0.62, S); for (const s of PM) { { const p = [X + s * half(yw - 0.7) * 0.97, yw - 0.7, Z]; solid([X + s * r, yw, Z + 0.31], [X + s * r, yw, Z - 0.31], p, p, S); } for (let y = yw + 0.3; y < yt - 0.3; y += 0.46) box(X + s * (r - 0.12), y, Z, 0.1, 0.2, 0.635, '#c3cbce'); } lit(kit, X, H - 0.75, Z, 0.09, 0.8, 0.09, '#f4fbff'); kit.beacon(X, H + 0.25, Z);
      for (const [x, z, h] of [[-30.6, 2.4, 3.2], [-29.2, 3.5, 3.8], [-27.6, 2.6, 3.4], [-26, 3.4, 3], [-24.9, 2.2, 2.6], [-31, -4.4, 2.8]]) redwood(kit, x, 0.05, z, h);
    }
    // Telegraph Hill with Coit Tower: a white fluted column with arches around the top
    {
      const X = -28, Z = 10, h = 3.3, H = (x, z) => 0.03 + h * ease((1 - hypot((x - X) / 4.4, (z - Z) / 4.9)) / 0.75); relief(X - 4.4, X + 4.4, Z - 4.9, Z + 4.9, H, parkMat, 2); const y = h, W = '#f1eee2'; box(X, y - 0.3, Z, 2.4, 0.4, 2.2, '#d9d6ca'); box(X, y + 0.1, Z, 1.7, 0.75, 1.6, W); box(X, y + 0.85, Z, 1.85, 0.08, 1.75, WHITE); panes(kit, [X - 0.7, Z + 0.8], [X + 0.7, Z + 0.8], y + 0.1, 0.75, 3, 1);
      const t = y + 0.93, L = 5.1; lathe(kit, X, t, Z, [[0.56, 0], [0.52, L]], W, 18); each(18, (j) => { const a = (j / 18) * TAU; beam([X + cos(a) * 0.57, t, Z + sin(a) * 0.57], [X + cos(a) * 0.53, t + L - 0.1, Z + sin(a) * 0.53], 0.075, WHITE); });
      lathe(kit, X, t + L, Z, [[0.6, 0], [0.6, 0.1], [0.5, 0.1], [0.5, 0.75], [0.6, 0.78], [0.6, 0.98], [0.48, 1], [0.48, 1.28], [0.4, 1.28], [0.4, 1.1], [0, 1.1]], W, 18); each(10, (j) => { const a = (j / 10) * TAU, b = 0.17, p = (q, u) => [X + cos(a + q) * 0.545, t + L + u, Z + sin(a + q) * 0.545]; glow(p(b, 0.14), p(-b, 0.14), p(-b, 0.6), p(b, 0.6), '#c9a86a'); glow(p(b, 0.6), p(-b, 0.6), p(0, 0.75), p(0, 0.75), '#c9a86a'); beam(p(PI / 10, 0.1), p(PI / 10, 0.8), 0.1, W); }); kit.beacon(X, t + L + 1.5, Z);
      each(30, (j) => { const a = rnd() * TAU, r = 0.42 + rnd() * 0.45, x = X + cos(a) * 4.4 * r, z = Z + sin(a) * 4.9 * r; if (j % 3) kit.greenTree(x, H(x, z) - 0.05, z, 0.8 + rnd() * 0.5); else cypress(kit, x, H(x, z) - 0.05, z, 1.3); });
    }
    // the Ferry Building on its pier: a long arcade and a clock tower with open belfries
    {
      const T = turned(kit, -38.4, 18.6, 0.46), S = '#d8d6cb', L = '#efece0', K = '#8d979b'; T.box(0, -0.35, 0.2, 15, 0.3, 5.4, '#c9c7bd'); for (let x = -7; x <= 7; x += 1.75) for (const z of [-2.2, 0.2, 2.6]) T.box(x, -1.6, z, 0.3, 1.3, 0.3, '#8a8378');
      T.box(0, -0.05, -0.2, 13.4, 1.75, 2.5, S); T.box(0, 0.98, -0.2, 13.5, 0.08, 2.6, L); T.box(0, 1.66, -0.2, 13.7, 0.12, 2.8, L); for (const s of PM) T.solid([-6.8 * s, 1.78, s * 1.3 - 0.2], [6.8 * s, 1.78, s * 1.3 - 0.2], [6.6 * s, 2.25, -0.2], [-6.6 * s, 2.25, -0.2], K); lit(T, 0, 2.14, -0.2, 11.5, 0.2, 0.7, '#d3e6ea'); for (const s of PM) for (const z of [1.07, -1.47]) each(9, (j) => { const x = s * (1.75 + j * 0.56); if (z > 0) { arch(T, x, -0.03, z, 0.4, 0.92, WARM, true); T.box(x, 1.12, z, 0.3, 0.38, 0.03, PANE); } else T.box(x, 0.1, z, 0.34, 1.3, 0.03, PANE); });
      T.box(0, -0.05, 0.1, 3, 2.15, 2.5, S); T.box(0, 2.1, 0.1, 3.2, 0.14, 2.7, L); for (const q of [-0.9, 0, 0.9]) arch(T, q, 0, 1.37, 0.66, 1.75, WARM, true); each(4, (q) => T.box(q * 0.92 - 1.38, 0, 1.38, 0.14, 2.05, 0.12, L));
      const tw = (y, w, h, open) => { const v = open ? w * 0.7 : w; T.box(0, y, 0, v, h, v, open ? '#7d8a92' : S); if (open) for (let q = 0; q < 4; q++) for (const s of PM) { const o = (q / 3 - 0.5) * w * 0.88; for (const [x, z] of [[o, s * w * 0.44], [s * w * 0.44, o]]) T.box(x, y, z, w * 0.12, h, w * 0.12, L); } T.box(0, y + h, 0, w + 0.16, 0.12, w + 0.16, L); };
      tw(2.2, 1.35, 2.5); for (const s of PM) for (const q of [-0.3, 0, 0.3]) for (const [x, z] of [[q, s * 0.66], [s * 0.66, q]]) T.box(x, 2.5, z, 0.09, 1.9, 0.09, '#a9aca6'); tw(4.82, 1.35, 1.1); each(4, (n) => { const c = turned(T, 0, 0, (n * PI) / 2), at = (j, r, z = 0.7) => [cos((j / 16) * TAU) * r, 5.38 + sin((j / 16) * TAU) * r, z]; each(16, (j) => { c.solid(at(j, 0.5, 0.69), at(j + 1, 0.5, 0.69), at(0, 0, 0.69), at(0, 0, 0.69), '#5f6a70'); c.glow(at(j, 0.43), at(j + 1, 0.43), at(0, 0), at(0, 0), '#fbf6e2'); }); c.box(0, 5.38, 0.71, 0.05, 0.3, 0.02, '#33434c'); c.beam([0, 5.38, 0.72], [0.22, 5.28, 0.72], 0.05, '#33434c'); });
      tw(6.04, 1.15, 0.85, 1); tw(7.01, 0.86, 0.68, 1); tw(7.81, 0.58, 0.5, 1); lathe(T, 0, 8.43, 0, [[0.34, 0], [0.26, 0.2], [0.08, 0.34], [0, 0.36]], K, 10); T.box(0, 8.73, 0, 0.04, 0.8, 0.04, '#dfe3e2');
    }

    // Russian Hill: Lombard Street winds down between hydrangeas, a cable car climbs the street beside it
    {
      const up = (x) => 3.4 * clamp((38.6 - x) / 10.4), S = (x) => 3.4 * ease((x - 23.9) / 1.3) * (up(x) / 3.4), H = (x, z) => 0.02 + S(x) * clamp((z + 5.2) / 3.2) * clamp((13.4 - z) / 8), street = '#7a838a'; relief(23.9, 38.8, -5.2, 13.6, H, parkMat, 2);
      for (let x = 26.2; x < 38.7; x += 0.5) { const a = up(x) + 0.06, b = up(x + 0.5) + 0.06; for (const [p, q, c, y] of [[4.35, 3.0, street, 0], [4.7, 4.35, '#d3d7d4', 0.05], [3, 2.6, '#d3d7d4', 0.05], [3.52, 3.47, '#3f474c', 0.012], [3.85, 3.8, '#3f474c', 0.012]]) solid([x, a + y, p], [x + 0.5, b + y, p], [x + 0.5, b + y, q], [x, a + y, q], c); solid([x, a - 0.5, 4.7], [x + 0.5, b - 0.5, 4.7], [x + 0.5, b + 0.05, 4.7], [x, a + 0.05, 4.7], '#c3c6bf'); }
      each(9, (j) => { const x = 27.2 + j * 1.24, y = up(x + 0.6) - 0.12, h = 2.05 + (j % 3) * 0.16, a = [kit, x, y, 1.7, 1.16, h, 1.5]; box(x, y - 0.6, 1.7, 1.14, 0.7, 1.5, '#c9c5b8'); if (j % 3 === 1) marina(...a, STUCCO[j % 7]); else (j % 3 ? italianate : victorian)(...a, PAINT[(j * 3) % 8], j % 2 ? 1 : -1); }); for (let x = 30.6; x < 38; x += 1.3) tree(kit, x, up(x), 4.95, 0.3, 1.1, 'round', LEAF);
      const at = (t) => { const z = 5.6 + 7.4 * t, x = 27.5 + 1.25 * sin(t * PI * 8); return [x, 0, z]; }, N = 96; each(N, (j) => { const a = at(j / N), b = at((j + 1) / N), u = b[0] - a[0], v = b[2] - a[2], l = 0.24 / hypot(u, v), q = (p, s) => { const x = p[0] - v * l * s, z = p[2] + u * l * s; return [x, H(x, z) + 0.08, z]; }; solid(q(a, 1), q(b, 1), q(b, -1), q(a, -1), j % 2 ? '#b5674f' : '#bf725a'); });
      for (let j = 0; j < 9; j++) for (let q = 0; q < 7; q++) { const t = (j + 0.03) / 8, z = 5.6 + 7.4 * t, s = j % 2 ? 1 : -1, x = 27.5 + s * (q * 0.24 - 0.75), y = H(x, z); if (z > 13.2) continue; box(x, y, z, 0.24, 0.2, 0.26, '#5f945a'); box(x + 0.02, y + 0.18, z, 0.17, 0.08, 0.17, ['#7f93e2', '#e58fb0', '#f2f0ea', '#9f86d8'][(j + q) % 4]); }
      for (const [x, s] of [[25.4, 1], [30.1, 4]]) each(5, (j) => { const z = 6.4 + j * 1.55; marina(kit, x, H(x, z + 0.6) - 0.1, z, 1.15, 2, 1.3, STUCCO[(j * 2 + s) % 7]); });
      for (const [x, z, s] of [[33, 6.4, 1.1], [32.4, 9, 1.2], [36.4, 6.6, 1]]) { cypress(kit, x, H(x, z), z, s * 1.3); kit.greenTree(x + 1, H(x + 1, z + 1), z + 1, s); }
      let car; const X = (t) => 27 + 11 * abs(1 - 2 * t), way = (t) => { const u = t - 0.01, x = X(u); for (const m of car?.children ?? []) { m.position.y = (up(x) + 0.1) / clamp(4.4 * min(u, 1 - u), 0.01); m.rotation.z = Math.atan(up(x - 0.5) - up(x + 0.5)) * (u < 0.5 ? 1 : -1); } return [X(t), 3.66]; };
      car = kit.sail(way, 1.05, () => { box(0, 0, 0, 1.3, 0.1, 0.4, '#3a3f44'); box(0, 0.1, 0, 1.62, 0.07, 0.62, '#7a5a40'); box(-0.32, 0.17, 0, 0.86, 0.25, 0.54, '#8f2f36'); lit(kit, -0.32, 0.42, 0, 0.82, 0.22, 0.5, '#ffe6b4'); each(5, (q) => box(-0.73 + q * 0.205, 0.42, 0, 0.04, 0.24, 0.56, WHITE)); box(0.45, 0.17, 0, 0.6, 0.16, 0.16, '#a9784e'); for (const s of PM) box(0.74, 0.17, s * 0.26, 0.03, 0.5, 0.03, '#e6c25a'); box(0.77, 0.17, 0, 0.05, 0.22, 0.5, '#2f4f8a'); box(0, 0.66, 0, 1.68, 0.06, 0.62, WHITE); box(0, 0.72, 0, 1.3, 0.1, 0.32, WHITE); }, 0);
    }
    // the Painted Ladies: seven Queen Annes in a row that climbs the hill of Alamo Square
    {
      const T = turned(kit, 29.4, -10.6, 0.62), H = (x, z) => 0.02 + 0.75 * ease((1 - hypot((x - 29.6) / 5.6, (z + 10.2) / 5.8)) / 0.55); relief(24, 35.2, -16, -4.4, H, parkMat); const order = [0, 1, 2, 7, 3, 4, 5]; order.forEach((c, j) => { const x = (j - 3) * 1.24, y = 0.62 + j * 0.09; T.box(x, 0, -0.05, 1.24, y, 3, '#cfcbbd'); victorian(T, x, y, -0.5, 1.2, 3.3, 2, PAINT[c], -1); T.box(x - 0.2, y, 1.2, 0.7, 0.12, 0.3, LEAF); });
      for (const [x, z, s] of [[-4.6, 2.6, 1.1], [-3, 4.2, 0.9], [3.6, 3.2, 1.2], [5, 1.6, 1]]) { const p = T.at([x, 0, z]); kit.greenTree(p[0], H(p[0], p[2]), p[2], s); }
    }
    // the Palace of Fine Arts: an open rotunda with eight arches, a curved colonnade behind, the lagoon in front
    {
      const T = turned(kit, 42, -4.6, 0.5), S = '#e3c6a0', L = '#f0dcbc', C = '#d2a27c', put = (a, r) => turned(T, sin(a) * r, cos(a) * r, a); T.pond(0.6, -0.03, 4.9, 3.1, 1.7); lathe(T, 0, 0, 0, [[3.5, 0], [3.5, 0.18], [3.2, 0.18], [3.2, 0.34], [0, 0.34]], '#d9ceb8', 24);
      const column = (k, x, y, z, h, r) => lathe(k, x, y, z, [[r * 1.4, 0], [r * 1.4, 0.08], [r, 0.1], [r * 0.86, h - 0.16], [r * 1.5, h]], C, 7);
      each(8, (n) => { const a = ((n + 0.5) / 8) * TAU, p = put(a, 2.45); lit(p, 0, 0.34, 0, 0.86, 3.5, 0.62, S); for (const q of [-0.32, 0.32]) column(p, q, 0.34, 0.5, 3.2, 0.13); p.box(0, 3.54, 0.3, 1.1, 0.36, 0.86, L);
        const b = put((n / 8) * TAU, 2.36), w = 0.62; each(8, (j) => { const at = (t) => [-cos(t * PI) * w, 2.55 + sin(t * PI) * w], [u, v] = at(j / 8), [s, t] = at((j + 1) / 8); for (const z of [0.2, -0.2]) b.solid([u, v, z], [s, t, z], [s, 3.9, z], [u, 3.9, z], S); b.solid([u, v, 0.2], [s, t, 0.2], [s, t, -0.2], [u, v, -0.2], L); }); });
      lathe(T, 0, 3.86, 0, [[2.95, 0], [3.02, 0.2], [2.62, 0.2], [2.55, 1.15], [2.78, 1.2], [2.78, 1.36], [2.4, 1.4], [2.4, 1.62]], L, 8); each(8, (n) => { const p = put(((n + 0.5) / 8) * TAU, 2.42); p.box(0, 4.16, 0, 1.3, 0.7, 0.04, '#d6b088'); for (const q of [-0.8, 0.8]) p.box(q, 4.06, 0, 0.16, 0.95, 0.12, L); }); lathe(T, 0, 5.48, 0, [[2.38, 0], [2.3, 0.42], [2.02, 0.86], [1.5, 1.24], [0.8, 1.48], [0, 1.56]], '#bd8058', 24);
      const N = 17, da = (PI * 0.84) / N; for (let j = 0; j <= N; j++) { const a = PI * 0.58 + da * j, p = put(a, 6); for (const z of [-0.42, 0.42]) column(p, 0, 0.05, z, 2.35, 0.13); if (j % 4 === 0 || j === N) { p.box(0, 0.02, 0, 0.72, 2.9, 1.3, S); p.box(0, 2.9, 0, 0.9, 0.5, 1.45, L); for (const q of [-0.34, 0.34]) for (const z of [-0.62, 0.62]) column(p, q, 0.05, z, 2.5, 0.12); } if (j < N) { const b = put(a + da / 2, 6); b.box(0, 2.4, 0, 1.02, 0.3, 1.15, S); b.box(0, 2.7, 0, 1.06, 0.08, 1.3, L); } }
      for (const [x, z, s] of [[-3.6, 3.6, 1.8], [-4.3, 2.2, 1.5], [4.4, 3.2, 1.9], [4.9, 1.6, 1.5], [-2.7, 6.7, 1.2]]) cypress(T, x, 0, z, s);
    }
    // Alcatraz: the rock, the long cell house, the lighthouse and the water tower
    {
      const X = -11, Z = 31.6, H = (x, z) => { const u = (x - X) / 7.4, v = (z - Z) / 3.3, r = (u ** 4 + v ** 4) ** 0.25 + 0.05 * sin(x * 2.1) + 0.05 * sin(z * 2.9 + x); return -2 + 2.35 * ease((1 - r) / 0.22) + 0.75 * ease((0.78 - r) / 0.2); }; relief(X - 8, X + 8, Z - 4, Z + 4, H, cliff, 2.2); add(new THREE.SphereGeometry(1, 20, 6, 0, TAU, 0, PI / 2), parkMat, X, 1.02, Z).scale.set(5.3, 0.2, 2.1); const y = 1.1, W = '#e6ddc8';
      box(X - 0.4, y - 0.2, Z - 0.3, 6, 1.35, 1.5, W); box(X - 0.4, y + 1.15, Z - 0.3, 6.1, 0.07, 1.6, '#cfc6b2'); box(X - 0.4, y + 1.2, Z - 0.3, 5, 0.18, 0.5, '#b9c3c4'); panes(kit, [X - 3.3, Z + 0.45], [X + 2.5, Z + 0.45], y, 1.1, 14, 2, { lo: 0.2, hi: 0.85, a: 0.3, light: 0.4 }); box(X + 2.95, y - 0.2, Z + 0.1, 0.9, 0.9, 1.5, W); lathe(kit, X + 3.3, y - 0.1, Z + 0.9, [[0.26, 0], [0.17, 1.95], [0.28, 2], [0.28, 2.08]], WHITE, 8); lit(kit, X + 3.3, y + 1.98, Z + 0.9, 0.22, 0.26, 0.22, '#fff3c4'); lathe(kit, X + 3.3, y + 2.24, Z + 0.9, [[0.2, 0], [0, 0.18]], '#5f6a70', 8);
      for (const a of PM) for (const b of PM) beam([X - 5.1 + a * 0.4, 0.7, Z - 0.6 + b * 0.4], [X - 5.1 + a * 0.28, 2.6, Z - 0.6 + b * 0.28], 0.07, '#a9a59a'); lathe(kit, X - 5.1, 2.6, Z - 0.6, [[0.52, 0], [0.52, 0.6], [0, 0.85]], '#e4e0d4', 10); for (const [a, b, s] of [[-3.8, 1.3, 1], [-2.4, 1.5, 0.8], [1.6, 1.5, 0.9], [4.4, -1.2, 1.1]]) kit.greenTree(X + a, 0.95, Z + b, s);
    }
    // the wharf: wooden sheds, sea lions on their floats, a small harbour
    {
      box(9, -0.3, 20.6, 5, 0.25, 5, '#b39a7c'); for (let x = 7; x < 11.5; x += 1) for (const z of [19.4, 21, 22.8]) box(x, -1.7, z, 0.16, 1.4, 0.16, '#7d6a55'); [[7.6, 20.2, '#8fa9b8'], [10.4, 20.2, '#c3b49a'], [7.6, 22, '#a9b8a4']].forEach(([x, z, c], j) => { box(x, -0.05, z, 1.5, 0.75, 1.3, c); gable(kit, x, 0.7, z, 1.75, 1.6, 0.5, '#6d757c', c, j % 2 === 1); lit(kit, x, 0.1, z, 1.1, 0.4, 1.33, '#ffe2ac'); });
      for (let r = 0; r < 2; r++) each(4, (c) => { const x = 1 + c * 1.35, z = 20 + r * 1.35; box(x, -1.25, z, 1.05, 0.2, 0.95, '#c3aa88'); each(3, (q) => { const u = x - 0.32 + q * 0.32, s = (q + c) % 2 ? 1 : -1, d = q % 2 ? '#7a6250' : '#5f4d42'; beam([u, -0.98, z - s * 0.32], [u, -0.95, z + s * 0.14], 0.17, d); beam([u, -0.96, z + s * 0.12], [u + 0.03, -0.72, z + s * 0.25], 0.11, d); }); });
      each(5, (j) => { const x = 13.8 + j * 1.3, z = 21 + (j % 2) * 0.7; box(x + 0.6, -1.25, 21, 0.14, 0.15, 3, '#c3aa88'); box(x, -1.2, z, 0.5, 0.22, 1.5, WHITE); box(x, -0.98, z - 0.1, 0.3, 0.14, 0.6, '#3f6fae'); box(x, -1, z + 0.1, 0.04, 2.3, 0.04, WHITE); });
    }
    const yacht = (c) => () => { box(0, -1.2, 0, 1.5, 0.2, 0.42, WHITE); box(-0.1, -1, 0, 0.6, 0.12, 0.28, c); box(0.1, -1, 0, 0.04, 2.3, 0.04, '#dfe5e6'); solid([0.06, -0.8, 0], [-0.72, -0.8, 0.04], [0.06, 1.25, 0], [0.06, 1.25, 0], '#fbfcfb'); solid([0.16, -0.95, 0], [0.8, -0.98, 0.04], [0.14, 1, 0], [0.14, 1, 0], '#e9f0f2'); };
    for (const [a, b, c] of [[[-31, 28], [-21, 36], '#3f6fae'], [[0, 35], [15, 28], RED], [[55, 4], [48, 34], '#2f7f95'], [[60, -3], [58, 30], '#3f6fae'], [[-42, 8], [-37, -14], '#2f7f95']]) kit.sail([a, b], 0.8, yacht(c));
    kit.sail([[-32, 25], [24, 25.6]], 1.5, () => { box(0, -1.25, 0, 3.4, 0.4, 1, '#2f4f8a'); box(-0.15, -0.85, 0, 2.6, 0.52, 0.86, WHITE); lit(kit, -0.15, -0.62, 0, 2.4, 0.18, 0.88, '#cfe6f0'); box(0.1, -0.33, 0, 1.6, 0.3, 0.7, WHITE); lit(kit, 0.15, -0.24, 0, 1.5, 0.14, 0.72, '#cfe6f0'); box(-0.8, -0.05, 0, 0.3, 0.3, 0.4, RED); });

    // woods of the Presidio, and small houses behind the city
    { const free = (x, z) => inside(x, z, 1.3) && hypot(x - 42, z + 4.6) > 8 && abs((x - 61) * 0.866 + (z + 19) * 0.5) > 2.6 && z < -12.6 + max(0, 53 - x) * 0.35; for (let j = 0, n = 0; j < 400 && n < 64; j++) { const x = 36 + rnd() * 27, z = -21 + rnd() * 13; if (!free(x, z) || (z > -16 && x < 44)) continue; n++; if (n % 4 === 0) gum(kit, x, -0.03, z, 2.4 + rnd()); else if (n % 4 === 1) cypress(kit, x, -0.03, z, 1.7 + rnd() * 0.6); else kit.greenTree(x, -0.03, z, 1.2 + rnd() * 0.8); }
      for (let x = -29.5, j = 0; x < 33; x += 1.35, j++) { if (j % 6 === 5) { kit.greenTree(x, -0.03, -19.9, 1.3); cypress(kit, x + 0.2, -0.03, -20.9, 1.3); continue; } (j % 3 ? victorian : italianate)(turned(kit, x, -19.9, PI), 0, -0.03, 0, 1.2, 1.7 + (j % 4) * 0.18, 1.3, PAINT[(j * 5) % 8], j % 2 ? 1 : -1); } }
    // low fog that slides under the bridge
    { const mist = new THREE.MeshBasicMaterial({ map: puffs(kit, 26), transparent: true, depthWrite: false, side: THREE.DoubleSide }); onMode((mode, c) => { mist.color.set(c.fog); mist.opacity = mode === 'night' ? 0.4 : 0.6; });
      for (const [x, y, z, w, h] of [[54, 0.6, 2, 12, 8], [50, 1, 13, 15, 9], [43, 0.5, 23, 12, 7]]) { const o = add(new THREE.PlaneGeometry(w, h).rotateX(-0.95).rotateY(0.55), mist, x, y, z); o.receiveShadow = false; kit.bob(o, 0.9); } }
  },
  trees(kit) {
    const { rnd, greenTree } = kit;
    for (const [x, z] of [[-31.4, -9], [-31.2, -14.6], [-24.6, -15.4], [-24.4, 5.2], [-31.6, 15.2], [-24.6, 15.4], [25, 15.6], [31, 15.6]]) greenTree(x, 0.03, z, 0.9 + rnd() * 0.6);
    each(16, (j) => { const t = j / 15; kit.quietTree(34 + 11 * t + rnd(), -0.03, 11.6 - 9.5 * t ** 1.3 + rnd() * 0.6, 0.8 + rnd() * 0.4); });
  },
  backdrop({ THREE, far, onMode, canvas, rnd }) {  // Twin Peaks and Sutro Tower over rows of houses, with fog
    const bell = (x, l) => l.reduce((s, [c, h, w]) => s + h * bump((x - c) / w), 0), noise = (x, z) => sin(x * 0.12 + z * 0.2) + 0.5 * sin(x * 0.31 - z * 0.27), C = (h) => new THREE.Color(h);
    const flat = (o) => new THREE.MeshBasicMaterial({ fog: false, ...o }), near = (x) => bell(x, [[-34, 24, 30], [-6, 25, 14], [22, 25, 14], [8, 14, 50], [70, 34, 28], [124, 22, 40], [-110, 12, 44], [200, 14, 50]]), back = (x) => bell(x, [[-140, 24, 60], [-50, 34, 60], [150, 44, 60], [250, 26, 60]]);
    for (const [f, z, key, deep, d] of [[back, -580, 'shade', 0.62, 18], [near, -520, 'hill', 0.16, 24]]) { const g = new THREE.PlaneGeometry(720, 90, 220, 20).rotateX(-PI / 2), p = g.attributes.position; each(p.count, (j) => { const x = p.getX(j), q = p.getZ(j); p.setY(j, (f(x) + noise(x, q) * 0.8) * bump(q / d) - 2); }); g.computeVertexNormals(); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(p.count * 3), 3)); const o = new THREE.Mesh(g, flat({ vertexColors: true })); o.position.set(0, -4, z); far.add(o); onMode((mode, c, low) => { const k = g.attributes.color, n = g.attributes.normal; each(k.count, (j) => { const q = C(c[key]).lerp(C(c.gold), key === 'hill' ? min(1, max(0, (p.getY(j) - 22) / 20)) * 0.5 : 0).multiplyScalar(0.95 + n.getX(j) * 0.28).lerp(low, min(1, deep + 0.8 * max(0, 1 - p.getY(j) / 30) ** 1.5)); k.setXYZ(j, q.r, q.g, q.b); }); k.needsUpdate = true; }); }
    const n = 420, homes = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), flat(), n), M = new THREE.Matrix4(), at = []; each(n, (j) => { const x = -150 + rnd() * 380, q = 12 + rnd() * 15, y = near(x) * bump(q / 24) - 6; at.push(y); homes.setMatrixAt(j, M.makeScale(1.7 + rnd() * 0.8, 1.5 + rnd() * 0.9, 1).setPosition(x, y + 0.4, -520 + q + 1.5)); }); homes.frustumCulled = false; far.add(homes); onMode((mode, c, low) => { at.forEach((y, j) => homes.setColorAt(j, C(mode === 'night' ? (j % 3 ? '#4a5f8a' : '#ffe0a8') : [...STUCCO, WHITE][j % 8]).lerp(low, min(0.95, 0.42 + 0.5 * max(0, 1 - y / 26))))); homes.instanceColor.needsUpdate = true; });
    // Sutro Tower: three legs with a waist and three masts, in red and white
    const X = 70, Y = near(X) - 6, legs = [flat(), flat()]; onMode((mode, c, low) => { legs[0].color.set(c.mast).lerp(low, 0.12); legs[1].color.set(mode === 'night' ? '#b9c3e6' : WHITE).lerp(low, 0.1); }); const bar = (a, b, t, m) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), o = new THREE.Mesh(new THREE.BoxGeometry(t, A.distanceTo(B), t), m); o.position.copy(A).add(B).multiplyScalar(0.5); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()); far.add(o); };
    const leg = (j, y) => { const r = y < 21 ? 5.6 - y * 0.157 : min(3.7, 2.3 + (y - 21) * 0.233); return [X + [-1, 0.12, 1][j] * r, Y + y, -512 + [0, 3, 0][j] * r * 0.3]; }, ys = [0, 5, 10, 15.5, 21, 24, 27, 31, 35]; for (let j = 0; j < 3; j++) each(8, (q) => bar(leg(j, ys[q]), leg(j, ys[q + 1]), q > 5 ? 0.65 : 1.15, legs[q % 2])); for (const [y, m] of [[5, 0], [10, 1], [15.5, 0], [21, 1], [27, 0]]) bar(leg(0, y), leg(2, y), 0.8, legs[m]);
    const fog = flat({ map: puffs({ canvas }, 60, 256), transparent: true, depthWrite: false }); onMode((mode, c, low) => { fog.color.set(c.fog); if (mode === 'night') fog.color.lerp(low, 0.45); fog.opacity = mode === 'night' ? 0.55 : 0.9; });
    for (const [x, y, z, w, h] of [[135, 34, -548, 190, 26], [40, 22, -546, 120, 18], [160, 14, -500, 200, 20], [0, 5, -498, 260, 16], [-150, 8, -500, 240, 20], [-100, 24, -550, 170, 18]]) { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), fog); o.position.set(x, y, z); far.add(o); }
  },
  flat: {
    look: {
      day: { sky: ['#6fb4de', '#e8f0f4'], orb: '#fff4c2', far: '#b3cbd0', hill: '#8fb09a', slope: '#79a878', ink: '#14304a', walls: ['#e9e4d4', '#c3d6e0', '#d6dfd0', '#e6cfc6', '#cfd3e6'], win: '#3f7690', dim: '#00000012', ground: '#3f7488', label: '#fff', plot: '#7f93e2', bridge: RED, cable: '#d8684e', pier: '#b9bcb4', white: '#fbfaf5', edge: '#a9b9c2', glass: '#86b2c9', glass2: '#a9cddc', stone: '#e4e0d2', dark: '#5f7888', fog: '#fff', gold: '#e6c49a', dome: '#c98a5c' },
      night: { sky: ['#0d1a42', '#7f9bd8'], orb: '#e4edff', far: '#46598c', hill: '#2d456e', slope: '#28486a', ink: '#eef4ff', walls: ['#22325c', '#2c3a66', '#1e3e62', '#33335f', '#293a5a'], win: '#cfe6ff', dim: '#ffffff10', ground: '#11264a', label: '#eef4ff', plot: '#6f7fe0', bridge: '#e0593c', cable: '#d8684e', pier: '#5f6b8c', white: '#dfe6f8', edge: '#7f8fbc', glass: '#3f6fa4', glass2: '#5f93c4', stone: '#cfd3e2', dark: '#33486e', fog: '#b9c6ee', gold: '#f0c48a', dome: '#c9805a' },
    },
    back: (c, mode, G) => {  // the sun or the moon, Twin Peaks, fog
      const day = mode === 'day', s = day ? '#d8604a' : '#c06a70'; return `<circle cx="${day ? 598 : 606}" cy="${day ? 50 : 46}" r="${day ? 22 : 17}" fill="${c.orb}"/><path fill="${c.far}" d="M0 ${G}V190Q80 160 170 172T350 168Q430 140 520 150T700 120 840 140V${G}z"/><path fill="${c.hill}" d="M400 ${G}Q470 176 540 150 566 122 590 126 606 132 616 134 632 118 650 122 676 134 700 130 740 122 770 140T840 168V${G}z"/><path fill="none" stroke="${s}" stroke-width="2.2" d="M617 134l8-44-3-15v-12M637 134l-8-44 3-15v-12M627 134V62"/><path stroke="${c.white}" stroke-width="2.2" d="M619.5 120h15M622 105h10M625 90h4M622 75h10"/><path fill="${c.fog}" opacity="${day ? 0.75 : 0.28}" d="M0 206q30-14 62-6 26-18 60-4 40-14 78 2 40-12 74 2 44-16 84 0 40-14 80-2 34-14 70 0 40-16 84-2 36-12 70 2 44-14 92 0 40-10 86 2V${G}H0z"/>`;
    },
    landmarks: (c, mode, G) => {
      const D = G - 62, tower = (x) => { let p = ''; for (const [a, b, w] of [[G, D, 9], [D, D - 40, 8], [D - 40, D - 70, 7], [D - 70, D - 96, 6], [D - 96, D - 116, 5]]) p += `M${x - 13} ${a}V${b}h${w}V${a}zM${x + 13 - w} ${a}V${b}h${w}V${a}z`; for (const y of [40, 70, 96, 116]) p += `M${x - 13} ${D - y}h26v${y > 90 ? 6 : 8}h-26z`; return `<path fill="${c.pier}" d="M${x - 20} ${G}v-12h40v12z"/><path fill="${c.bridge}" d="${p}"/><path stroke="${c.bridge}" stroke-width="2.6" d="M${x - 8} ${D + 6}l16 38M${x + 8} ${D + 6}l-16 38"/>`; };
      let hang = ''; const T = D - 116, y = (x) => (x < 118 ? D - 2 - 114 * (x / 118) ** 1.5 : x > 350 ? D - 2 - 114 * max(0, (468 - x) / 118) ** 1.5 : D - 6 - 110 * ((x - 234) / 116) ** 2); for (let x = 12; x < 460; x += 7.5) if (abs(x - 118) > 13 && abs(x - 350) > 13) hang += `M${x} ${D}V${y(x).toFixed(1)}`; let line = `M0 ${D - 2}`; for (let x = 6; x <= 468; x += 6) line += `L${x} ${y(x).toFixed(1)}`; let truss = ''; for (let x = 0; x < 468; x += 9) truss += `M${x} ${D + 9}l4.5-8 4.5 8`;
      const bridge = `<path stroke="${c.cable}" stroke-width=".9" d="${hang}"/><path fill="none" stroke="${c.bridge}" stroke-width="3" d="${line}"/>${tower(118)}${tower(350)}<path fill="${c.bridge}" d="M0 ${D - 3}h468v4H0zM0 ${D + 8}h468v2H0z"/><path fill="none" stroke="${c.bridge}" stroke-width="1.2" d="${truss}"/>`;
      let win = ''; each(19, (q) => { const Y = -18 - q * 6.8, r = 21.5 * (1 + Y / 182); win += `M${(-r).toFixed(1)} ${Y}h${(r * 2).toFixed(1)}`; }); const pyramid = `<path fill="${c.white}" d="M-22-9L0-184 22-9z"/><path stroke="${c.dark}" stroke-width="2.6" stroke-dasharray="2.6 1.3" d="${win}"/><path fill="${c.white}" d="M-12-86h4v-58h-4zM12-86h-4v-58h4z"/><path fill="${c.edge}" d="M-4.5-148L0-186l4.5 38z"/><path fill="none" stroke="${c.white}" stroke-width="2.6" d="M-23 0l5-10 5 10 5-10 5 10 5-10 5 10 5-10 5 10 5-10"/>`;
      let shade = ''; for (let q = 1; q < 27; q++) { const Y = -q * 7, r = 21 - 7.5 * (q / 28) ** 2.4; shade += `M${(-r).toFixed(1)} ${Y}h${(r * 2).toFixed(1)}`; } const force = `<path fill="${c.glass}" d="M-21 0V-90Q-20-170-13-196q13-6 26 0Q20-170 21-90V0z"/><path fill="${c.glass2}" d="M-16.5-170q2-18 3.5-26 13-6 26 0 1.5 8 3.5 26z"/><path stroke="${c.white}" stroke-width="1.3" d="${shade}"/>`;
      const coit = `<path fill="${c.stone}" d="M-9 0h18v-9H-9zM-6-9h12v-50H-6zM-7.5-59h15v-13h-15zM-5-72H5v-5H-5z"/><path stroke="${c.edge}" stroke-width="1" d="M-3-10v-48M0-10v-48M3-10v-48"/><path fill="${mode === 'night' ? '#ffd890' : c.dark}" d="M-6-61v-6q1.3-2 2.6 0v6zM-1.3-61v-6q1.3-2 2.6 0v6zM3.4-61v-6q1.3-2 2.6 0v6z"/>`;
      const lit = mode === 'night' ? '#ffe2ac' : c.dark, LADY = mode === 'night' ? ['#5f7fb0', '#c9b98a', '#6f9a86', '#a98aa0', '#7f93c9'] : [0, 1, 2, 4, 3].map((n) => PAINT[n][0]); let ladies = ''; each(5, (j) => { ladies += `<g transform="translate(${j * 21} ${-j * 3})"><path fill="${LADY[j]}" d="M0 30V-32L10-52 20-32V30z"/><path fill="none" stroke="${c.white}" stroke-width="2" d="M-.5-31L10-52l10.5 21zM8 0V-28h10V0z"/><path fill="${lit}" d="M10.5-3v-8h5v8zM10.5-15v-8h5v8zM2-3v-9h4v9zM2.5-16v-7h3v7zM8-36v-6h4v6z"/></g>`; });
      const ferry = `<path fill="${c.stone}" d="M-9 0V-86H9V0zM-10-86h20v-3h-20zM-7-89H7v-14H-7zM-8-103H8v-3H-8zM-5-106H5v-11H-5zM-6-117H6v-2H-6zM-3.5-119h7v-8h-7zM-3-127q3-7 6 0zM-.6-132h1.2v-9h-1.2z"/><path fill="${c.dark}" d="M-5-90v-11h2.5v11zM-1.2-90v-11h2.4v11zM2.5-90v-11H5v11zM-3.5-107v-8h2.5v8zM1-107v-8h2.5v8z"/><circle cy="-75" r="7" fill="${c.dark}"/><circle cy="-75" r="5.8" fill="${c.white}"/><path stroke="${c.dark}" stroke-width="1.2" d="M0-75v-4M0-75l3 1.5"/>`;
      return `${bridge}<g transform="translate(494 ${G})">${ferry}</g><g transform="translate(534 ${G})scale(.98)">${force}</g><g transform="translate(588 ${G})">${pyramid}</g><path fill="${c.slope}" d="M612 ${G}Q640 152 664 144q24 6 40 50T730 ${G}z"/><g transform="translate(662 148)">${coit}</g><path fill="${c.slope}" d="M686 ${G}Q700 184 726 168L840 151V${G}z"/><g transform="translate(728 146)">${ladies}</g>`;
    },
    line: { body: '#e6e9ea', stripe: '#c2303a', glass: '#26333f' },
  },
};
