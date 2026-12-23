// Nagoya: Nagoya Castle with its golden shachi, the Mirai Tower over Hisaya Odori Park, Oasis 21, the silver sphere of the Science Museum, the Spiral Towers and the station towers, Atsuta Shrine in its forest, the port and the three Meiko Triton bridges, Mount Ontake far away.
import { flats, gable, hedge, hip, lathe, lit, parasol, path, pavilion, pine, podium, rock, row, sash, slabs, strips, tank, tree, water as basinOf } from '../parts.js';
const TAU = 6.28319, { sin, cos, abs, max, min, round, hypot, PI } = Math, WHITE = '#f5f6f3', COPPER = '#62a08d', TILE = '#4f6072', DARK = '#3b4249', GOLD = '#f0bb32', WOOD = '#74533c', CYPRESS = '#c3a27a', STONE = ['#a7a59c', '#b6b3a8', '#98978f', '#aeaca4'], GRASS = '#74a860', GREY = '#7a828a', STEEL = '#c9d1d6', CREAM = '#eef0ea', WARM = '#ffe9b8', SHOP = '#fff0cf', COOL = '#e6f2ff', ICE = '#bfe6ff';   // the last four are light in windows
const LEAF = ['#5f9a52', '#6fa858', '#558f50', '#7bb05c'], CERAMIC = ['#3f8f96', '#5aa7ad', '#2f7487', '#8cc3c4', '#dfe9e6', '#4a7fa6'], BRICKS = ['#a9654c', '#96705a', '#b58467'], PLASTER = ['#f5f4ee', '#eceae0', '#e4e8e8'];
const times = (n, f) => { for (let j = 0; j < n; j++) f(j); }, both = (f) => { f(-1); f(1); }, mix = (a, b, t) => a + (b - a) * t;

/* ---------- small parts ---------- */
// floor plans: a list of [x, z], first the front right corner, then to the left and around
const rect = (x, z, w, d) => [[x + w / 2, z + d / 2], [x - w / 2, z + d / 2], [x - w / 2, z - d / 2], [x + w / 2, z - d / 2]];
const soft = (x, z, w, d, r, n = 4) => [[1, 1], [-1, 1], [-1, -1], [1, -1]].flatMap(([a, b], q) => { const R = Array.isArray(r) ? r[q] : r; return R ? Array.from({ length: n + 1 }, (_, m) => { const t = ((q + m / n) * PI) / 2; return [x + a * (w / 2 - R) + cos(t) * R, z + b * (d / 2 - R) + sin(t) * R]; }) : [[x + (a * w) / 2, z + (b * d) / 2]]; });
// a body from floor plan to floor plan, S = [[height, plan], ...]; win: with windows, col may be a list of colours that take turns
function loft(k, S, col, i, { win = 0, lid = '#cfd6d8', put = k.solid } = {}) {
  S.slice(1).forEach(([Y, Q], j) => { const [y, P] = S[j], n = P.length, v = max(2, round((Y - y) / 0.42) * 2); let u = 0;
    times(n, (m) => { const e = (m + 1) % n, L = hypot(P[e][0] - P[m][0], P[e][1] - P[m][1]) / 0.17, q = [[P[e][0], y, P[e][1]], [P[m][0], y, P[m][1]], [Q[m][0], Y, Q[m][1]], [Q[e][0], Y, Q[e][1]]], c = Array.isArray(col) ? col[(m + j) % col.length] : col; if (win) k.wall(...q, c, i, [u / 16, (j * v) / 16, (u + L) / 16, ((j + 1) * v) / 16]); else put(...q, c, i); u += L; }); });
  const [Y, P] = S.at(-1); if (lid) { const c = [0, 1].map((a) => P.reduce((s, p) => s + p[a], 0) / P.length); P.forEach((p, m) => { const e = P[(m + 1) % P.length]; put([e[0], Y, e[1]], [p[0], Y, p[1]], [c[0], Y, c[1]], [c[0], Y, c[1]], lid, i); }); }
}
const plate = (k, P, y, h, col, i, lid = col) => loft(k, [[y, P], [y + h, P]], col, i, { lid });
// a lit face that looks to the front, with a round top when arch is true
function pane(k, x, y, z, w, h, col, i, arch) {
  const a = x - w / 2, b = x + w / 2; k.glow([a, y, z], [b, y, z], [b, y + h, z], [a, y + h, z], col, i);
  if (arch) times(6, (n) => { const p = (m) => [x + (cos((m / 6) * PI) * w) / 2, y + h + (sin((m / 6) * PI) * w) / 2, z]; k.glow(p(n), p(n + 1), [x, y + h, z], [x, y + h, z], col, i); });
}
// a shop sign that sticks out at the corner, readable from two sides
function board(k, X, y, Z, H, i) { const u = H * 0.26, q = Math.floor(k.rnd() * 8); k.sign([X - u, y, Z], [X, y, Z], [X, y + H, Z], [X - u, y + H, Z], q, i); k.sign([X + 0.012, y, Z], [X + 0.012, y, Z - u], [X + 0.012, y + H, Z - u], [X + 0.012, y + H, Z], q, i); }
function awning(k, x, y, z, w, col, i) { const n = 6; times(n, (q) => { const a = x - w / 2 + (w * q) / n, b = a + w / n; k.solid([a, y - 0.1, z + 0.14], [b, y - 0.1, z + 0.14], [b, y, z], [a, y, z], q % 2 ? WHITE : col, i); }); }
// a short curtain over a shop door, in split pieces
const noren = (k, x, y, z, w, h, col, i, n = 3) => times(n, (q) => k.box(x + ((q + 0.5) / n - 0.5) * w, y, z, (w / n) * 0.9, h, 0.012, col, i));
// the camphor, tree of the city: a short trunk that forks, and a wide crown in several cushions
function camphor(k, x, y, z, s, i) {
  const h = 1.05 * s, a = x * 3.1 + z; k.beam([x, y, z], [x, y + h * 0.4, z], 0.11 * s, '#6d5a48', i);
  times(3, (n) => { const t = a + n * 2.1, X = x + cos(t) * 0.17 * s, Z = z + sin(t) * 0.17 * s; k.beam([x, y + h * 0.3, z], [X, y + h * 0.55, Z], 0.06 * s, '#6d5a48', i); lathe(k, X, y + h * (0.42 + 0.05 * n), Z, [[0.12 * s, 0], [0.27 * s, 0.1 * s], [0.25 * s, 0.28 * s], [0, 0.42 * s]], LEAF[(n + round(abs(a) * 5)) % 4], i, 7); });
  lathe(k, x, y + h * 0.66, z, [[0.2 * s, 0], [0.24 * s, 0.1 * s], [0, 0.34 * s]], '#a3c65c', i, 7);
}
function plum(k, x, y, z, s, i) {                            // a weeping plum: thin branches hang from a round crown
  const c = k.pick(['#f2a9c3', '#ec8fb2', '#f7cddb']), h = 0.95 * s, r = 0.33 * s, b = y + h * 0.34; k.beam([x, y, z], [x + 0.04, y + h * 0.75, z], 0.07 * s, '#6b5243', i); lathe(k, x, b, z, [[r, 0], [r * 0.92, h * 0.22], [r * 0.6, h * 0.48], [0, h * 0.64]], c, i, 9);
  times(9, (n) => { const a = (n + 0.5) * 0.698, t = h * (0.08 + 0.05 * ((n * 4) % 5)); k.box(x + cos(a) * r * 0.92, b - t, z + sin(a) * r * 0.92, 0.09 * s, t + h * 0.1, 0.09 * s, n % 3 ? c : '#fbe3ea', i); });
}
const dogwood = (k, x, y, z, s, i) => tree(k, x, y, z, 0.17 * s, 0.85 * s, 'flat', k.pick(['#f4f3ee', '#f3c6d3', '#8fbf6a']), i, 0.42);
const azalea = (k, x, y, z, r, i) => lathe(k, x, y, z, [[r, 0], [r * 0.95, r * 0.45], [0, r * 0.85]], k.pick(['#5c9650', '#6ba35a', '#d9729c']), i, 7);
function lantern(k, x, y, z, s, i) { k.box(x, y, z, 0.16 * s, 0.05 * s, 0.16 * s, STONE[1], i); k.box(x, y, z, 0.07 * s, 0.24 * s, 0.07 * s, STONE[1], i); lit(k, x, y + 0.24 * s, z, 0.12 * s, 0.1 * s, 0.12 * s, WARM, i); hip(k, x, y + 0.34 * s, z, 0.24 * s, 0.24 * s, 0.1 * s, STONE[0], i); }

/* ---------- old roofs ---------- */
const SIDES = [[0, 1, 1, 0], [1, 0, 0, -1], [0, -1, -1, 0], [-1, 0, 0, 1]];   // outward direction, then the direction along the wall
const around = (X, Z) => (s, u, o, y) => { const [a, b, c, d] = SIDES[s]; return [X + a * o + c * u, y, Z + b * o + d * u]; };
// a tiled skirt on four sides with corners that turn up from [a, b] to [c, d]
function tier(k, X, Z, [a, b], [c, d], y, h, col, i, { lift = 0.16, t = 0.1, under = '#f3efe2' } = {}) {
  const P = around(X, Z), U = [-1, -0.8, -0.35, 0.35, 0.8, 1], S = [[0, 0], [0.5, 0.38], [1, 1]];
  times(4, (s) => { const [l0, o0, l1, o1] = s % 2 ? [b, a, d, c] : [a, b, c, d], at = (u, [q, v]) => P(s, u * mix(l0, l1, q), mix(o0, o1, q), y + h * v + lift * (1 - q) ** 2 * abs(u) ** 4), low = (u) => { const p = at(u, S[0]); p[1] -= t; return p; };
    times(5, (n) => { const u = U[n], v = U[n + 1]; times(2, (j) => k.solid(at(u, S[j]), at(v, S[j]), at(v, S[j + 1]), at(u, S[j + 1]), col, i)); k.solid(low(u), low(v), at(v, S[0]), at(u, S[0]), under, i); k.solid(P(s, u * l1, o1, y), P(s, v * l1, o1, y), low(v), low(u), '#ddd8c8', i); }); });
}
// a triangular gable standing on a roof, on side s, and one with a curved brow
function dormer(k, P, s, u, o, y, w, g, deep, col) {
  const [A, B, T] = [P(s, u - w, o, y), P(s, u + w, o, y), P(s, u, o, y + g)], [a, b, t] = [P(s, u - w, o - deep, y), P(s, u + w, o - deep, y), P(s, u, o - deep, y + g)], q = (v, h) => P(s, u + v, o - 0.09, y + h);
  k.solid(B, b, t, T, col); k.solid(a, A, T, t, col); k.glow(q(-w * 0.9, 0), q(w * 0.9, 0), q(0, g * 0.93), q(0, g * 0.93), WHITE); k.beam(A, T, 0.1, CREAM); k.beam(B, T, 0.1, CREAM); k.beam(T, t, 0.1, '#4c8474'); k.box(...P(s, u, o - 0.04, y + g * 0.42), 0.13, 0.13, 0.13, '#5b6660');
}
function brow(k, P, s, o, y, w, g, deep, col) {
  const f = (t) => [t * w, g * (0.5 + 0.5 * cos(t * PI))]; times(10, (n) => { const [a, b] = f(n / 5 - 1), [c, d] = f((n + 1) / 5 - 1), p = (u, h, q) => P(s, u, o - q, y + h); k.solid(p(a, b, 0), p(c, d, 0), p(c, d, deep), p(a, b, deep), col); k.solid(p(a, b - 0.12, 0), p(c, d - 0.12, 0), p(c, d, 0), p(a, b, 0), '#f3efe2'); k.solid(p(a, 0, 0.08), p(c, 0, 0.08), p(c, max(0, d - 0.1), 0.08), p(a, max(0, b - 0.1), 0.08), WHITE); });
}

/* ---------- houses and shops ---------- */
// an Owari merchant house: lattice below, white plaster above, fire walls on the eaves and a tiny shrine on the roof
function townhouse(k, x, y, z, W, h, i) {
  const w = 1.02, g = h * 0.44, u = h * 0.25, wood = k.pick(['#6a4d39', '#5b4333', '#7c5c43']), c = k.pick([TILE, '#66717a', '#4f5860']), f = z + 0.34;
  k.box(x, y, z, w, g, 0.68, wood, i); pane(k, x - 0.2, y + 0.05, f + 0.012, 0.5, g * 0.62, '#f3e2b4', i); times(9, (q) => k.box(x - 0.45 + q * 0.0625, y + 0.02, f + 0.025, 0.018, g * 0.72, 0.02, '#3f2f26', i)); noren(k, x + 0.28, y + g * 0.42, f + 0.02, 0.3, g * 0.36, k.pick(['#2f4f86', '#f2efe4', '#3b6f7a']), i);
  k.solid([x - 0.53, y + g - 0.05, f + 0.17], [x + 0.53, y + g - 0.05, f + 0.17], [x + 0.53, y + g + 0.08, f - 0.05], [x - 0.53, y + g + 0.08, f - 0.05], c, i);
  k.box(x, y + g, z - 0.04, w * 0.98, u, 0.6, WHITE, i); for (const q of [-0.3, 0.02, 0.33]) { k.box(x + q, y + g + u * 0.42, z + 0.262, 0.22, u * 0.36, 0.012, '#4b4038', i); times(3, (n) => k.box(x + q - 0.055 + n * 0.055, y + g + u * 0.42, z + 0.27, 0.016, u * 0.36, 0.014, WHITE, i)); }
  both((s) => { k.box(x + s * 0.5, y + g, f - 0.02, 0.05, u * 0.95, 0.2, WHITE, i); k.box(x + s * 0.5, y + g + u * 0.95, f - 0.02, 0.09, 0.03, 0.24, c, i); });
  gable(k, x, y + g + u, z - 0.04, 1.08, 0.88, h - g - u, c, WHITE, i); k.box(x, y + h - 0.03, z - 0.04, 1.06, 0.05, 0.07, DARK, i);
  k.box(x - 0.2, y + g + 0.05, f + 0.02, 0.1, 0.09, 0.08, CYPRESS, i); gable(k, x - 0.2, y + g + 0.14, f + 0.02, 0.15, 0.14, 0.05, '#7b8a80', CYPRESS, i);
}
// a new family house: two white boxes, a slanted roof with solar panels, a carport
function familyHouse(k, x, y, z, W, h, i) {
  const c = k.pick(['#f2f4f3', '#d5dde0', '#e9e4d8']), X = x + 0.16, a = h * 0.72; k.box(X, y, z - 0.08, 0.7, a, 0.76, c, i); k.box(X - 0.17, y, z + 0.22, 0.34, h * 0.4, 0.3, '#59666f', i); pane(k, X - 0.17, y + 0.05, z + 0.374, 0.2, h * 0.26, '#fbeecb', i); k.box(X + 0.18, y + 0.06, z + 0.305, 0.22, h * 0.26, 0.014, '#7f9fb0', i); for (const q of [-0.18, 0.16]) k.box(X + q, y + h * 0.44, z + 0.305, 0.2, h * 0.17, 0.014, k.rnd() < 0.4 ? '#fbeecb' : '#7f9fb0', i);
  const l = X - 0.4, r = X + 0.4, s = z + 0.38, b = z - 0.52, t = y + a; k.solid([l, t, s], [r, t, s], [r, y + h, b], [l, y + h, b], '#6b7780', i); k.solid([r, t, b], [l, t, b], [l, y + h, b], [r, y + h, b], c, i); k.solid([r, t, s], [r, t, b], [r, y + h, b], [r, y + h, b], c, i); k.solid([l, t, b], [l, t, s], [l, y + h, b], [l, y + h, b], c, i);
  const at = (u, v) => [X + u, mix(t, y + h, v) + 0.02, mix(s, b, v)]; for (const u of [-0.24, 0, 0.24]) k.solid(at(u - 0.105, 0.2), at(u + 0.105, 0.2), at(u + 0.105, 0.82), at(u - 0.105, 0.82), '#2c4a70', i);
  k.box(x - 0.36, y, z + 0.06, 0.32, 0.02, 0.9, '#c3cacc', i); k.box(x - 0.36, y + 0.33, z - 0.02, 0.32, 0.025, 0.6, '#b9d3dd', i); for (const q of [-0.28, 0.24]) k.box(x - 0.49, y, z + q, 0.022, 0.33, 0.022, '#8b979d', i); dogwood(k, x + 0.1, y, z + 0.44, 0.8, i);
}
// a white storehouse of the old merchant quarter: stone foot, black boards, thick plaster, its gable to the street
function storehouse(k, x, y, z, W, h, i) {
  const e = h * 0.66, w = 0.72, X = x - 0.08; times(5, (q) => k.box(X + (q - 2) * 0.155, y, z, 0.15, 0.1, 0.92, STONE[q % 4], i)); k.box(X, y + 0.1, z, w, e * 0.44, 0.86, '#454b50', i); times(6, (q) => k.box(X + (q / 5 - 0.5) * w * 0.96, y + 0.1, z, 0.018, e * 0.44, 0.88, '#2f3438', i)); k.box(X, y + 0.1 + e * 0.44, z, w - 0.02, e * 0.56 - 0.1, 0.84, WHITE, i); k.box(X, y + 0.1 + e * 0.44, z, w + 0.05, 0.03, 0.9, WHITE, i);
  gable(k, X, y + e, z, w + 0.2, 1.02, h - e, k.pick([TILE, '#66717a']), WHITE, i, true); k.box(X, y + h - 0.03, z, 0.08, 0.06, 1.04, DARK, i); k.box(X, y + 0.1, z + 0.44, 0.24, e * 0.4, 0.02, WOOD, i); const Y = y + e * 0.92; k.box(X, Y, z + 0.44, 0.13, h * 0.13, 0.03, '#4b5358', i); both((s) => k.box(X + s * 0.12, Y - 0.01, z + 0.45, 0.09, h * 0.15, 0.04, WHITE, i));
  pine(k, x + 0.42, y, z - 0.4, h * 0.95, i);
}
// a coffee house, where the morning set comes with the coffee: brick arches, a striped awning, flats above
function coffeeHouse(k, x, y, z, W, h, i) {
  const g = min(0.68, h * 0.4), n = max(1, round((h - g) / 0.46)), c = k.pick(PLASTER), f = z + 0.42; k.box(x, y, z, 1, g, 0.84, k.pick(BRICKS), i); for (const q of [-0.34, -0.1, 0.36]) pane(k, x + q, y + 0.12, f + 0.012, 0.17, g * 0.36, '#ffe7b4', i, true); k.box(x + 0.13, y, f + 0.01, 0.16, g * 0.62, 0.025, '#4a3428', i); pane(k, x + 0.13, y + g * 0.24, f + 0.026, 0.09, g * 0.3, '#ffe7b4', i); awning(k, x, y + g - 0.02, f + 0.02, 0.98, k.pick(['#2f7f78', '#355f96', '#7c4a35']), i); k.box(x, y + g, z, 1.04, 0.05, 0.9, '#efe9da', i);
  k.box(x, y + g + 0.05, z - 0.04, 0.9, h - g - 0.05, 0.74, c, i); sash(k, x, y + g + 0.05, z - 0.04, 0.84, h - g - 0.12, 0.74, 3, n, '#6f8f9e', i, WHITE); k.box(x, y + h - 0.04, z - 0.04, 0.98, 0.06, 0.82, '#d9ddd8', i); for (const q of [-0.3, 0.02]) k.box(x + q, y + g + 0.05, f - 0.03, 0.24, 0.07, 0.07, '#6da257', i);
  board(k, x + 0.5, y + g + 0.08, f + 0.05, min(1.15, h - g - 0.1), i); for (const q of [-0.42, 0.44]) { k.box(x + q, y, z + 0.5, 0.1, 0.09, 0.09, '#8a6248', i); azalea(k, x + q, y + 0.09, z + 0.5, 0.08, i); }
}
// a narrow house of restaurants, its front covered in glazed tiles from the kilns near the city
function tiledShop(k, x, y, z, W, h, i) {
  const w = 0.86, n = max(2, round(h / 0.56)), s = h / n, f = z + 0.41, base = k.pick(['#dfe6e4', '#c9d6d8', '#eae6da']), hue = Math.floor(k.rnd() * 3); k.box(x, y, z, w, h, 0.82, base, i);
  const C = [CERAMIC, ['#6d8fb8', '#a9c1da', '#4a6c9c', '#e6ecef', '#7fa3c4', '#36507d'], ['#8aa88a', '#c9d6bd', '#5f8a78', '#eceadb', '#a6bf9f', '#3f6f66']][hue], m = 6, q = w / m, rows = max(3, round((h - 0.5) / q)), t = (h - 0.5) / rows;
  times(rows, (r) => times(m, (c) => { const a = x - w / 2 + q * c + 0.008, b = a + q - 0.016, Y = y + 0.5 + r * t; k.solid([a, Y + 0.008, f + 0.012], [b, Y + 0.008, f + 0.012], [b, Y + t - 0.008, f + 0.012], [a, Y + t - 0.008, f + 0.012], k.pick(C), i); }));
  for (let j = 1; j < n; j++) { const Y = y + j * s + s * 0.24; k.box(x - 0.1, Y - 0.03, f + 0.01, 0.5, s * 0.5 + 0.06, 0.03, '#f7f8f6', i); if (k.rnd() < 0.55) pane(k, x - 0.1, Y, f + 0.03, 0.42, s * 0.5, WARM, i); else k.box(x - 0.1, Y, f + 0.012, 0.42, s * 0.5, 0.032, '#5f7f8f', i); k.box(x + w / 2, Y, z, 0.03, s * 0.44, 0.5, '#6f8f9e', i); }
  pane(k, x, y + 0.04, f + 0.014, w * 0.86, 0.36, '#ffe4ac', i); noren(k, x - 0.08, y + 0.24, f + 0.05, 0.54, 0.17, k.pick(['#2b4a80', '#f4f1e6', '#2f7f78']), i, 4); k.box(x, y + 0.43, f + 0.04, w + 0.06, 0.06, 0.1, WOOD, i); board(k, x + w / 2 + 0.02, y + h * 0.42, f + 0.05, min(1.4, h * 0.5), i); k.box(x, y + h, z, w + 0.05, 0.05, 0.86, '#eef1ef', i); tank(k, x - 0.2, y + h + 0.05, z - 0.18, 0.1, 0.14, '#d5dde0', i);
}
// a shop of the 1920s with a false front of green copper sheets, stepped at the top
function copperShop(k, x, y, z, W, h, i) {
  const g = min(0.62, h * 0.36), w = 0.96, f = z + 0.4, c = k.pick(['#5d9484', '#6aa394', '#7a8f94']), b = h * 0.84; k.box(x, y, z - 0.05, w - 0.04, b - 0.08, 0.8, '#b9a58a', i); k.box(x, y, f - 0.04, w, b, 0.1, c, i); k.box(x, y + b, f - 0.04, w * 0.7, h * 0.09, 0.1, c, i); k.box(x, y + b + h * 0.09, f - 0.04, w * 0.36, h * 0.07, 0.1, c, i); for (const [q, t] of [[w, b], [w * 0.7, b + h * 0.09], [w * 0.36, h]]) k.box(x, y + t - 0.03, f - 0.035, q + 0.04, 0.035, 0.13, '#3f6f63', i);
  const n = max(1, round((b - g) / 0.52)), s = (b - g) / n; times(n, (j) => { for (const q of [-0.27, 0.05]) { k.box(x + q, y + g + s * (j + 0.2), f + 0.015, 0.24, s * 0.56, 0.03, WOOD, i); pane(k, x + q, y + g + s * (j + 0.2) + 0.02, f + 0.034, 0.2, s * 0.56 - 0.04, k.rnd() < 0.5 ? WARM : '#87a3ae', i); } });
  pane(k, x, y + 0.03, f + 0.014, w * 0.88, g * 0.66, '#ffe4ac', i); noren(k, x, y + g * 0.46, f + 0.05, w * 0.84, g * 0.26, '#f4f1e6', i, 5); k.solid([x - 0.5, y + g - 0.08, f + 0.18], [x + 0.5, y + g - 0.08, f + 0.18], [x + 0.5, y + g + 0.02, f], [x - 0.5, y + g + 0.02, f], TILE, i); board(k, x + 0.49, y + g + 0.12, f + 0.06, min(1.1, b - g - 0.1), i);
}

/* ---------- offices and high-rises ---------- */
// an office on a wide boulevard: long bands of windows that run around one round corner
function bandOffice(k, x, y, z, W, h, i) {
  const c = k.pick(['#e6e9e6', '#cdd8da', '#d9d2c2', '#b9c9cf']), g = 0.5, n = max(4, round((h - g) / 0.46)), s = (h - g) / n, o = (e) => soft(x, z, 0.96 + e, 0.94 + e, [0.34, 0, 0, 0], 5); loft(k, [[y, o(-0.16)], [y + g, o(-0.16)]], '#8fb0bd', i, { lid: 0 }); lit(k, x - 0.08, y + 0.04, z, 0.64, 0.3, 0.8, COOL, i); loft(k, [[y + g, o(-0.06)], [y + h, o(-0.06)]], '#7f9fae', i, { win: 1, lid: c });
  times(n + 1, (j) => plate(k, o(0), y + g + j * s - (j === n ? 0.16 : 0.08), j === n ? 0.2 : 0.17, c, i)); for (const [a, b] of [[-0.44, 0.44], [-0.44, -0.44], [0.44, -0.44]]) k.box(x + a, y, z + b, 0.08, g, 0.08, c, i); k.box(x - 0.14, y + h, z - 0.12, 0.44, 0.24, 0.42, '#aeb9bd', i);
}
// city flats in glazed brown or sand tiles, a white balcony on every floor, the stairs outside
function tileFlats(k, x, y, z, W, h, i) {
  const c = k.pick(['#9a7f6e', '#b59c84', '#8d97a0', '#c9bfae']), n = max(4, round((h - 0.42) / 0.42)), s = (h - 0.42) / n; k.box(x - 0.1, y, z, 0.84, 0.42, 0.9, '#d9ddda', i); lit(k, x - 0.1, y + 0.05, z + 0.02, 0.72, 0.24, 0.9, SHOP, i); flats(k, x - 0.1, y + 0.42, z - 0.04, 0.82, h - 0.42, 0.78, i, { wall: c, glass: '#5f7c8b', n, balcony: 0.96, rail: '#f3f5f3', out: 0.13, plants: 0.35 }); for (const q of [-0.5, 0.31]) k.box(x + q, y + 0.42, z + 0.4, 0.035, h - 0.42, 0.14, c, i);
  const X = x + 0.42; times(n, (f) => { const Y = y + 0.42 + f * s, d = f % 2 ? 1 : -1; k.beam([X, Y, z - d * 0.26], [X, Y + s, z + d * 0.26], 0.06, '#aab6bb', i); k.box(X, Y + s - 0.03, z + d * 0.31, 0.2, 0.03, 0.14, '#cbd3d5', i); }); k.box(X, y, z - 0.38, 0.1, h, 0.05, '#aab6bb', i); tank(k, x - 0.26, y + h, z - 0.2, 0.13, 0.18, '#d5dde0', i); k.box(x + 0.08, y + h, z - 0.18, 0.3, 0.26, 0.34, c, i);
}
// a parking tower that lifts the cars up inside, closed walls with coloured lines, beside a slim office
function carTower(k, x, y, z, W, h, i) {
  const c = k.pick([['#e8ecec', '#3f8fa6'], ['#d3dde0', '#355f96'], ['#eceae2', '#5b9a83']]), X = x - 0.2, w = 0.6, o = h * 0.74; k.box(X, y, z, w, h, 0.92, c[0], i); times(4, (q) => k.box(X + (q - 1.5) * 0.15, y + 0.75, z, 0.045, h - 0.75 - q * h * 0.12, 0.935, c[1], i));
  k.box(X, y, z + 0.45, w * 0.84, 0.56, 0.04, DARK, i); pane(k, X, y + 0.05, z + 0.474, w * 0.66, 0.42, '#d8ecff', i); lit(k, X, y + 0.58, z + 0.47, w * 0.9, 0.09, 0.03, ICE, i); k.box(X, y + h, z, w + 0.05, 0.07, 0.96, c[1], i);
  const n = max(3, round(o / 0.44)); k.box(x + 0.3, y, z - 0.05, 0.4, o, 0.8, '#eef2f2', i); strips(k, x + 0.3, y, z - 0.05, 0.4, o, 0.8, n, '#7fa6b8', i); slabs(k, x + 0.3, y, z - 0.05, 0.4, o, 0.8, n, WHITE, i, 0.04, 0.05); board(k, x + 0.51, y + 0.5, z + 0.42, min(1.5, o * 0.5), i); k.lawn(x + 0.3, y + o, z - 0.05, 0.38, 0.78, i); k.greenTree(x + 0.32, y + o, z + 0.1, 0.35);
}
// an office with a floor plan like a leaf: two curved glass fronts, white fins, the top cut at a slant
function leafTower(k, x, y, z, W, h, i) {
  podium(k, x, y, z, W, 0.5, '#dfe4e4', i, '#e3f0ff'); row(x, W, 1.9, (X, w, q) => {
    const T = h * [1, 0.84, 0.92][q % 3], y0 = y + 0.5, a = min(w * 0.94, 1.9), N = 10, H = T * 0.86 - 0.5, L = (e) => Array.from({ length: 2 * N }, (_, m) => { const t = m < N ? 1 - (2 * m) / N : (2 * (m - N)) / N - 1; return [X + (t * a * e) / 2, z + (m < N ? 1 : -1) * 0.5 * e * (1 - t * t * 0.94)]; }), C = ['#86b1c4', '#9cc1cf', '#79a5bb'], P = L(1), slant = (p) => y0 + H + (T - 0.5 - H) * (0.5 + (p[0] - X) / a);
    const R = max(1, round(H / 3)); loft(k, Array.from({ length: R + 1 }, (_, j) => [y0 + (H * j) / R, P]), C, i, { win: 1 }); P.forEach((p, m) => { const e = P[(m + 1) % P.length]; k.solid([e[0], y0 + H, e[1]], [p[0], y0 + H, p[1]], [p[0], slant(p), p[1]], [e[0], slant(e), e[1]], '#b9d8e2', i); }); L(1.03).forEach((p, m) => k.beam([p[0], y0, p[1]], [p[0], slant(p) + 0.05, p[1]], m % N ? 0.035 : 0.07, WHITE, i));
    const f = max(2, round(H / 1.1)); for (let j = 1; j <= f; j++) plate(k, L(1.02), y0 + (H * j) / f - 0.05, 0.05, WHITE, i, j === f ? GRASS : WHITE); lit(k, X, y0 + H, z, a * 0.5, 0.12, 0.3, ICE, i); k.beacon(X + a * 0.42, y + T + 0.12, z); });
}
// tower flats over a small theatre: the foot in black tiles with white crossed joints, as on old storehouses
function theatreFlats(k, x, y, z, W, h, i) {
  const p = min(1.0, h * 0.24), n = max(4, round(W / 0.24)), s = W / n; k.box(x, y, z, W, p, 1.06, '#46515a', i); times(n, (q) => { const a = x - W / 2 + q * s; for (const [u, v] of [[0, 1], [1, 0]]) k.beam([a + u * s, y + p * 0.46, z + 0.54], [a + v * s, y + p * 0.92, z + 0.54], 0.035, WHITE, i); });
  lit(k, x, y + 0.05, z, W * 0.88, p * 0.3, 1.075, '#ffe7b4', i); tier(k, x, z, [W / 2 + 0.07, 0.61], [W / 2 - 0.12, 0.42], y + p, 0.16, TILE, i, { lift: 0.03, t: 0.04 });
  row(x, W, 1.7, (X, w, q) => { const T = h * [1, 0.86, 0.94][q % 3], a = min(w - 0.16, 1.4), H = T - p - 0.1, Y = y + p + 0.1, f = max(6, round(H / 0.36)), t = H / f; k.block(X, Y, z, a, H, 0.78, '#6f8d9c', i); for (let j = 1; j <= f; j++) both((e) => { k.box(X + e * a * 0.27, Y + j * t - 0.05, z, a * 0.4, 0.11, 0.98, '#f1f3f1', i); }); both((e) => { k.box(X + e * a * 0.5, Y, z, 0.07, H + 0.1, 0.5, '#5d5a5c', i); k.box(X + e * a * 0.05, Y, z, 0.05, H, 0.96, '#5d5a5c', i); }); lit(k, X, Y, z + 0.4, 0.06, H, 0.06, '#d9ecff', i); k.box(X, Y + H, z, a * 0.66, min(0.24, h * 0.05), 0.6, '#5d5a5c', i); k.beacon(X, y + T + 0.3, z); });
}
// two towers over a round-cornered shopping house: one with upright white fins, one with shelves, a glass street between them
function mallTwins(k, x, y, z, W, h, i) {
  const p = min(1.35, h * 0.22), o = (e) => soft(x, z, W * e, 1.08 * e, [0.36, 0.36, 0.08, 0.08], 4); times(3, (j) => { const Y = y + (p * j) / 3; loft(k, [[Y, o(0.94)], [Y + p / 3, o(0.94)]], j ? '#a9c9d4' : '#cfe0e4', i, { lid: 0 }); plate(k, o(1), Y + p * 0.24, p * 0.1, WHITE, i, j === 2 ? GRASS : WHITE); }); pane(k, x, y + 0.05, z + 0.515, W * 0.6, p * 0.18, SHOP, i);
  const w = min(0.4 * W, 1.35), u = W / 2 - w / 2 - 0.04; { const X = x - u, H = h - p; k.block(X, y + p, z - 0.06, w, H, 0.84, '#84acbf', i); const m = max(3, round(w / 0.14)); times(m + 1, (q) => k.box(X + (q / m - 0.5) * w, y + p, z - 0.06, 0.028, H + 0.22, 0.94, WHITE, i)); times(5, (q) => k.box(X, y + p, z - 0.06 + (q / 4 - 0.5) * 0.8, w + 0.08, H + 0.22, 0.028, WHITE, i)); lit(k, X, y + h, z - 0.06, w * 0.86, 0.14, 0.7, ICE, i); k.beacon(X, y + h + 0.35, z); }
  { const X = x + u, H = h * 0.86 - p, n = max(4, round(H / 0.4)), P = (e) => soft(X, z - 0.06, w + e, 0.84 + e, 0.16, 3); loft(k, [[y + p, P(0)], [y + p + H, P(0)]], '#9dbfca', i, { win: 1 }); for (let j = 1; j <= n; j++) plate(k, P(0.1), y + p + (H * j) / n - 0.05, 0.06, '#eceade', i, j === n ? '#c9d2d2' : '#eceade'); k.box(X, y + p + H, z - 0.1, w * 0.5, 0.22, 0.4, '#b3bfc3', i); k.beacon(X, y + p + H + 0.35, z); }
  const g = 2 * u - w + 0.04; for (const t of [0.4, 0.62]) { k.box(x, y + h * t, z - 0.06, g, 0.05, 0.4, WHITE, i); k.block(x, y + h * t + 0.05, z - 0.06, g, min(0.36, h * 0.06), 0.34, '#a9d3e2', i); }
}
// a hotel and an office that rise out of planted terraces
function terraceTwins(k, x, y, z, W, h, i) {
  const N = 4, p = min(1.7, h * 0.27), t = p / N; times(N, (j) => { const w = W * (1 - j * 0.02), d = 1.08 - j * 0.17, Z = z - (1.08 - d) / 2; k.box(x, y + j * t, Z, w, t, d, '#dcd8cb', i); lit(k, x, y + j * t + t * 0.2, Z, w * 0.94, t * 0.42, d + 0.012, '#e9f3ff', i); k.box(x, y + (j + 1) * t, Z + d / 2 - 0.08, w, 0.07, 0.13, k.pick(LEAF), i); }); row(x, W, 0.6, (X, w, q) => k.greenTree(X, y + t * (1 + (q % 3)), z + 0.45 - (q % 3) * 0.17, 0.34));
  const w = min(0.42 * W, 1.4), u = W / 2 - w / 2 - 0.02, Z = z - 0.2, d = 0.62; { const X = x + u, H = h - p, m = max(2, round(w / 0.24)), n = max(4, round(H / 0.42)); k.box(X, y + p, Z, w, H, d, '#d9d0bf', i); sash(k, X, y + p, Z, w, H, d, m, n, '#5f7f90', i, '#f3efe6'); both((s) => k.box(X + s * (w / 2 - 0.02), y + p, Z, 0.09, H + 0.18, d + 0.07, '#efe9db', i)); lit(k, X, y + h, Z, w * 0.8, 0.12, d * 0.8, '#ffeac0', i); k.beacon(X, y + h + 0.3, Z); }
  { const X = x - u, H = h * 0.8 - p, c = 0.14, P = (e, s = 0) => rect(X, Z, w * e, d * e - s); const R = max(1, round(H / 2.6)); loft(k, Array.from({ length: R + 1 }, (_, j) => [y + p + (H * j) / R, P(1)]), ['#8ab4c2', '#a3c6cf'], i, { win: 1 }); loft(k, [[y + p + H, P(1)], [y + h * 0.8 + min(0.7, h * 0.07), P(1, d * 0.7)]], '#bcdbe3', i, { lid: WHITE }); times(R + 1, (j) => k.box(X, y + p + (H * j) / R - 0.05, Z, w + c / 2, 0.09, d + c / 2, WHITE, i)); times(3, (q) => k.box(X + (q - 1) * w * 0.5, y + p, Z, 0.045, H, d + 0.06, WHITE, i)); k.beacon(X, y + h * 0.88 + 0.1, Z); }
}
// a tower of folded glass over a curved street front, with a garden between the two
function foldedTower(k, x, y, z, W, h, i) {
  const p = min(1.7, h * 0.2), o = (e) => soft(x, z, W + e, 1.06 + e, [0.42, 0.3, 0.05, 0.05], 5), n = 3; loft(k, [[y, o(-0.12)], [y + p, o(-0.12)]], '#c4d9de', i, { win: 1, lid: GRASS }); times(n, (j) => plate(k, o(0), y + (p * (j + 1)) / n - 0.13, 0.13, CREAM, i, j === n - 1 ? GRASS : CREAM)); pane(k, x, y + 0.05, z + 0.48, W * 0.55, p * 0.2, SHOP, i); row(x, W, 0.55, (X, w, q) => k.greenTree(X, y + p, z + (q % 2 ? 0.38 : 0.42), 0.4));
  const w = min(W * 0.86, 2.6), d = 0.86, y0 = y + p + 0.35, H = h - p - 0.35, M = max(3, round(H / 1.05)), oct = (c, e) => { const a = (w * e) / 2, b = (d * e) / 2; return [[a - c, b], [c - a, b], [-a, b - c], [-a, c - b], [c - a, -b], [a - c, -b], [a, c - b], [a, b - c]]; }, Z = z - 0.06; k.box(x, y + p, Z, w * 0.8, 0.35, d * 0.8, '#5d7c8a', i); for (const q of [-0.4, 0, 0.4]) both((s) => k.box(x + q * w, y + p, Z + s * d * 0.42, 0.06, 0.35, 0.06, WHITE, i));
  const S = Array.from({ length: M + 1 }, (_, j) => [y0 + (H * j) / M, oct(j % 2 ? 0.34 : 0.05, (j % 2 ? 1.03 : 0.95) * (1 - 0.1 * (j / M) ** 2)).map(([a, b]) => [x + a, Z + b])]); loft(k, S, ['#7fb0c6', '#a5cbd8', '#92bdce', '#b9d8e0'], i, { win: 1, lid: '#d5e2e5' }); times(M, (j) => { const [Y, P] = S[j], [V, Q] = S[j + 1]; for (const m of [0, 1, 3, 6, 7]) k.beam([P[m][0], Y, P[m][1]], [Q[m][0], V, Q[m][1]], 0.045, '#eef6f8', i); }); { const [Y, P] = S[M]; P.forEach((a, m) => { const e = P[(m + 1) % 8]; k.beam([a[0], Y, a[1]], [e[0], Y, e[1]], 0.08, WHITE, i); }); } k.beacon(x, y + h + 0.12, Z);
}
// upright stone ribs in three heights, glass lifts outside
function ribTower(k, x, y, z, W, h, i) {
  const w = min(W, 2.9), p = 0.75; podium(k, x, y, z, W, p, '#d9d0bd', i, SHOP); const parts = [[-0.3, 0.38, 1, 0.8], [0.06, 0.36, 0.9, 0.94], [0.36, 0.26, 0.78, 0.8]]; for (const [u, a, t, d] of parts) { const X = x + u * w, b = a * w, H = h * t - p, m = max(2, round(b / 0.17)); k.block(X, y + p, z, b, H, d, '#7e9dab', i); times(m + 1, (q) => k.box(X + (q / m - 0.5) * (b - 0.04), y + p, z, 0.05, H + 0.1, d + 0.08, '#e3d9c5', i)); times(4, (q) => k.box(X, y + p, z + (q / 3 - 0.5) * (d - 0.06), b + 0.06, H + 0.1, 0.05, '#e3d9c5', i)); k.box(X, y + p + H, z, b * 0.9, 0.05, d * 0.9, '#b9b3a4', i); }
  const X = x + w * 0.4, H = h * 0.78 - p; k.box(X, y + p, z + 0.44, 0.24, H, 0.09, '#a9d0de', i); lit(k, X, y + p, z + 0.49, 0.03, H, 0.02, '#cfeaff', i); for (const t of [0.24, 0.62]) lit(k, X, y + p + H * t, z + 0.48, 0.2, 0.2, 0.06, '#fff6d8', i); k.lawn(x + w * 0.36, y + h * 0.78 + 0.05, z, w * 0.2, 0.6, i); k.greenTree(x + w * 0.38, y + h * 0.78 + 0.05, z, 0.42); lit(k, x - w * 0.3, y + h, z, w * 0.3, 0.12, 0.6, COOL, i); k.beacon(x - w * 0.3, y + h + 0.35, z);
}
// four glass houses piled up, each cut differently, garden floors between, a crystal on top
function gardenGiant(k, x, y, z, W, h, i) {
  const w = min(W, 3), N = 4, p = 0.7, C = [['#7fa9c4', '#97bdd0'], ['#8fbac8', '#a9ccd6'], ['#86b0cb', '#9fc4d6'], ['#a2c8d4', '#b9d8e0']]; podium(k, x, y, z, W, p, '#e4e8e6', i, COOL); const body = h * 0.88 - p, s = body / N, gap = min(0.55, s * 0.2);
  times(N, (j) => { const a = w * [0.98, 0.9, 0.82, 0.7][j], d = 1.02 - j * 0.08, X = x + (j % 2 ? 1 : -1) * (w - a) * 0.4, Y = y + p + j * s, H = s - gap, q = [[0.3, 0.05, 0.05, 0.3], [0.05, 0.3, 0.3, 0.05]][j % 2], R = max(1, round(H / 1.7)), P = (e) => soft(X, z, a * e, d * e, q, 1); loft(k, Array.from({ length: R + 1 }, (_, m) => [Y + (H * m) / R, P(1)]), C[j], i, { win: 1, lid: GRASS }); P(1.01).forEach((v) => k.beam([v[0], Y, v[1]], [v[0], Y + H, v[1]], 0.05, WHITE, i)); plate(k, P(1.05), Y + H - 0.08, 0.1, WHITE, i, GRASS);
    if (j < N - 1) { k.box(X, Y + H, z - 0.04, a * 0.42, gap, d * 0.42, '#6d8f9e', i); row(X, a, 0.6, (T, b, n) => k.greenTree(T, Y + H, z + d * 0.36 * (n % 2 ? 0.86 : 1), 0.42)); for (const u of [-0.42, 0.42]) both((b) => k.box(X + u * a * 0.86, Y + H, z + b * d * 0.36, 0.05, gap, 0.05, WHITE, i)); }
    else { const t = y + h, e = Y + H; loft(k, [[e, P(0.8)], [e + (t - e) * 0.62, soft(X, z, a * 0.62, d * 0.62, q, 1)], [t, soft(X + a * 0.1, z, a * 0.2, d * 0.2, 0.02, 1)]], ['#cfe8ef', '#b5d7e2'], i, { lid: WHITE }); lit(k, X, e + 0.02, z, a * 0.86, 0.09, d * 0.86, ICE, i); k.beacon(X + a * 0.1, t + 0.12, z); } });
}

/* ---------- parks ---------- */
const parks = {
  camphor(k, x, y, z, W, h, i) { k.lawn(x, y, z, 1, 1, i); camphor(k, x, y, z, 0.95 + k.rnd() * 0.25, i); if (k.rnd() < 0.5) k.bench(x + 0.3, y, z + 0.32, i); else azalea(k, x - 0.32, y, z + 0.32, 0.1, i); },
  plum(k, x, y, z, W, h, i) { k.lawn(x, y, z, 1, 1, i); plum(k, x, y, z, 1.15, i); times(9, (n) => k.box(x + cos(n * 2.4) * (0.12 + n * 0.035), y + 0.016, z + sin(n * 2.4) * (0.12 + n * 0.035), 0.05, 0.008, 0.05, '#f3b3c9', i)); },
  // a piece of the wide park in the middle of the boulevard: a long basin with jets between two rows of trees
  boulevard(k, x, y, z, W, h, i) { k.lawn(x, y, z, 1.06, 1.06, i); path(k, x, y, z, 0.5, 1.06, i, '#e0e2dc'); basinOf(k, x, y + 0.02, z, 0.24, 0.72, i); for (const q of [-0.24, 0, 0.24]) { k.box(x, y + 0.06, z + q, 0.02, 0.3, 0.02, '#eef9fd', i); lathe(k, x, y + 0.28, z + q, [[0.055, 0], [0, 0.05]], '#dff2f8', i, 6); } both((s) => { for (const q of [-0.36, 0.02]) dogwood(k, x + s * 0.4, y, z + q, 0.85, i); hedge(k, x + s * 0.4, y, z + 0.4, 0.14, 0.2, i); k.bench(x + s * 0.17, y + 0.02, z + 0.45, i); }); },
  // peonies in spring, each bed under white paper umbrellas
  peonies(k, x, y, z, W, h, i) { k.lawn(x, y, z, 1.06, 1.06, i); path(k, x, y, z, 1.06, 0.14, i, '#d8d3c4'); for (const [a, b] of [[-0.3, -0.3], [0.05, -0.32], [0.37, -0.28], [-0.32, 0.3], [0.04, 0.32], [0.38, 0.29]]) { lathe(k, x + a, y, z + b, [[0.13, 0], [0.14, 0.05], [0, 0.11]], '#5c9650', i, 7); const c = k.pick(['#d6568a', '#f3a9c4', WHITE, '#9a4f9c']); times(5, (n) => k.box(x + a + cos(n * 1.26) * 0.09, y + 0.07, z + b + sin(n * 1.26) * 0.09, 0.055, 0.045, 0.055, c, i)); k.box(x + a, y, z + b, 0.014, 0.33, 0.014, WOOD, i); lathe(k, x + a, y + 0.27, z + b, [[0.17, 0], [0, 0.1]], WHITE, i, 9); } pine(k, x + 0.46, y, z + 0.46, 0.7, i); },
  // a playground with a slide in the shape of a small mountain
  mountain(k, x, y, z, W, h, i) { k.lawn(x, y, z, 1.06, 1.06, i); k.box(x, y, z + 0.04, 0.94, 0.02, 0.86, '#e2d6b8', i); const p = [[0.42, 0.02], [0.27, 0.12], [0.15, 0.27], [0.1, 0.4]]; lathe(k, x - 0.05, y, z, [...p, [0.1, 0.4], [0, 0.4]], '#c2c8c6', i, 14); lathe(k, x - 0.05, y + 0.31, z, [[0.142, 0], [0.108, 0.093], [0, 0.095]], WHITE, i, 14); for (const [a, c] of [[0.5, '#4a9fc0'], [1.5, '#e8c04e'], [2.6, '#4a9fc0']]) times(3, (n) => { const q = (j, u) => { const [r, t] = p[j], s = 0.05 / r; return [x - 0.05 + cos(a + u * s) * (r + 0.012), y + t + 0.012, z + sin(a + u * s) * (r + 0.012)]; }; k.solid(q(n, 1), q(n, -1), q(n + 1, -1), q(n + 1, 1), c, i); }); pane(k, x - 0.05, y + 0.03, z + 0.36, 0.12, 0.05, '#5b6468', i, true);
    for (const b of [-0.16, 0.16]) k.box(x + 0.44, y, z + 0.1 + b, 0.022, 0.38, 0.022, '#3f7fb0', i); k.box(x + 0.44, y + 0.37, z + 0.1, 0.03, 0.025, 0.36, '#3f7fb0', i); for (const b of [-0.07, 0.07]) { k.box(x + 0.44, y + 0.12, z + 0.1 + b, 0.05, 0.014, 0.08, '#e8c04e', i); k.box(x + 0.44, y + 0.13, z + 0.1 + b, 0.008, 0.25, 0.008, '#aeb9bf', i); } camphor(k, x + 0.36, y, z - 0.4, 0.8, i); tree(k, x - 0.42, y, z - 0.42, 0.17, 0.8, 'round', '#6fa858', i); },
  // a lord's garden: a waterfall over dark rocks into a pond, stepping stones, a tea house and pines
  stroll(k, x, y, z, W, h, i) { k.lawn(x, y, z, 1.1, 1.1, i); k.pond(x, y, z + 0.14, 0.4, 0.26, i); for (const [a, b, r, t] of [[-0.42, -0.34, 0.17, 0.2], [-0.12, -0.36, 0.17, 0.22], [-0.27, -0.45, 0.18, 0.34], [-0.44, -0.16, 0.1, 0], [-0.08, -0.18, 0.09, 0]]) { if (t) k.box(x + a, y, z + b, r * 1.5, t, r * 1.3, '#7b8486', i); rock(k, x + a, y + t, z + b, r, i, '#8a9394'); } for (const [t, Z, H] of [[0.32, -0.27, 0.2], [0.13, -0.2, 0.1]]) k.pool([x - 0.33, y + t - H + 0.02, z + Z + 0.03], [x - 0.21, y + t - H + 0.02, z + Z + 0.03], [x - 0.22, y + t + 0.02, z + Z], [x - 0.32, y + t + 0.02, z + Z], '#f2fbff', i); k.box(x - 0.27, y, z - 0.24, 0.13, 0.33, 0.04, '#6c7577', i); times(4, (n) => k.box(x + 0.02 + n * 0.09, y + 0.05, z + 0.12 + (n % 2) * 0.05, 0.075, 0.03, 0.065, STONE[1], i));
    pavilion(k, x + 0.33, y, z - 0.28, 0.3, 0.28, 0.42, '#7b6a55', WOOD, i); k.box(x + 0.33, y + 0.05, z - 0.36, 0.24, 0.18, 0.02, WHITE, i); pine(k, x - 0.42, y, z + 0.36, 0.75, i); lantern(k, x + 0.42, y, z + 0.38, 0.8, i); for (const [a, b] of [[0.18, 0.46], [-0.1, 0.48], [0.5, 0.1]]) azalea(k, x + a, y, z + b, 0.09, i); tree(k, x + 0.05, y, z - 0.48, 0.18, 0.9, 'round', '#c9613f', i); },
  // an iris pond in June, crossed by a plank bridge that turns at every step
  irises(k, x, y, z, W, h, i) { k.lawn(x, y, z, 1.1, 1.1, i); basinOf(k, x, y, z, 0.98, 0.7, i, '#b9bba9'); [[-0.42, 0.12], [-0.21, -0.02], [0, 0.12], [0.21, -0.02], [0.42, 0.12]].forEach(([a, b]) => k.box(x + a, y + 0.1, z + b, 0.25, 0.022, 0.1, '#a98a66', i)); for (const [a, b] of [[-0.32, -0.21], [-0.02, -0.23], [0.3, -0.21], [-0.2, 0.25], [0.16, 0.26], [0.4, 0.27], [-0.42, 0.27]]) times(5, (n) => { const X = x + a + cos(n * 1.9) * 0.07, Z = z + b + sin(n * 1.9) * 0.04; k.box(X, y + 0.04, Z, 0.014, 0.17 + (n % 3) * 0.03, 0.014, '#5a9a50', i); k.box(X, y + 0.2 + (n % 3) * 0.03, Z, 0.045, 0.035, 0.045, k.pick(['#6a55c0', '#8f7ae0', '#f3f1fb', '#4a5fc4']), i); }); for (const q of [-0.4, 0.02, 0.42]) (q > 0.3 ? camphor : dogwood)(k, x + q, y, z - 0.46, 0.8, i); k.bench(x, y, z + 0.48, i); },
  // the little river in the south of the city, cherry trees leaning over stone banks
  river(k, x, y, z, W, h, i) { k.lawn(x, y, z, W + 0.06, 1.1, i); const t = y + 0.03, a = x - W / 2, b = x + W / 2; k.pool([a, t, z + 0.17], [b, t, z + 0.17], [b, t, z - 0.17], [a, t, z - 0.17], WHITE, i); both((s) => { k.box(x, y, z + s * 0.2, W + 0.02, 0.07, 0.06, STONE[1], i); path(k, x, y, z + s * 0.31, W, 0.09, i, '#d9d6cb'); }); row(x, W, 0.62, (X, w, q) => { tree(k, X, y, z - 0.43, 0.2, 0.86, 'round', k.pick(['#f6c9d7', '#f3b3c9', '#f9dde5']), i, 0.4); tree(k, X + 0.28, y, z + 0.44, 0.17, 0.72, 'round', k.pick(['#f6c9d7', '#f9dde5', '#8fbf6a']), i, 0.4); if (q % 3 === 1) { k.box(X, y + 0.09, z, 0.18, 0.03, 0.5, '#cfd2cb', i); both((s) => k.box(X + s * 0.08, y + 0.12, z, 0.02, 0.07, 0.5, '#e6e8e2', i)); } else if (q % 3 === 0) rock(k, X, y, z + 0.06, 0.05, i); }); },
  // a sunny lawn under camphors, with beds of white lilies, the flower of the city
  lilies(k, x, y, z, W, h, i) { k.lawn(x, y, z, W + 0.06, 1.1, i); path(k, x, y, z + 0.3, W, 0.12, i, '#e0e2dc'); row(x, W, 1.2, (X, w, q) => { camphor(k, X - 0.3, y, z - 0.26, 1.05, i); k.box(X + 0.26, y, z - 0.05, 0.4, 0.04, 0.3, '#6da257', i); times(12, (n) => { const u = X + 0.11 + (n % 4) * 0.1, v = z - 0.14 + Math.floor(n / 4) * 0.09, t = 0.09 + ((n * 7) % 4) * 0.016; k.box(u, y + 0.04, v, 0.012, t, 0.012, '#5a9a50', i); lathe(k, u, y + 0.04 + t, v, [[0.012, 0], [0.036, 0.045]], WHITE, i, 5); }); (q % 2 ? k.bench(X + 0.24, y, z + 0.44, i) : parasol(k, X + 0.2, y, z + 0.46, '#5fa8c8', i, 0.16)); }); },
};

/* ---------- landmarks ---------- */
const tint = (k, key, moving) => { const m = new k.THREE.MeshBasicMaterial(); k.onMode((mode, c) => m.color.set(c[key])); return moving ? k.water(m, moving) : m; };
const night = (k, color, emissive, e) => { const m = k.std({ color, emissive }); k.onMode((mode) => (m.emissiveIntensity = mode === 'night' ? e : 0)); return m; };
// stone walls that lean back and grow steeper towards the top
function stones(k, X, Z, [a, b], y0, y1, out) {
  const P = around(X, Z), n = max(2, round((y1 - y0) / 0.42)), r = (t) => out * (1 - t) ** 1.8; times(4, (s) => { const [l, o] = s % 2 ? [b, a] : [a, b], m = round(l * 2.6); times(n, (j) => times(m, (q) => { const t = j / n, v = (j + 1) / n, at = (u, w) => P(s, (u / m * 2 - 1) * (l + r(w)), o + r(w), y0 + (y1 - y0) * w); k.solid(at(q, t), at(q + 1, t), at(q + 1, v), at(q, v), k.pick(STONE)); })); }); k.box(X, y1 - 0.05, Z, 2 * a, 0.05, 2 * b, '#c9c6b8');
}
// white castle walls with rows of barred windows
function keepWalls(k, mat, X, Z, [a, b], y, h, gap = 0.72) {
  k.add(new k.THREE.BoxGeometry(2 * a, h, 2 * b), mat, X, y + h / 2, Z).castShadow = true; const P = around(X, Z);
  times(4, (s) => { const [l, o] = s % 2 ? [b, a] : [a, b], n = round((2 * l - 0.5) / gap); times(n, (q) => { const u = ((q + 0.5) / n - 0.5) * (2 * l - 0.3), w = min(0.2, gap * 0.3), f = (v, t) => P(s, u + v, o + 0.015, y + h * t); k.solid(f(-w, 0.34), f(w, 0.34), f(w, 0.7), f(-w, 0.7), '#444b52'); const g = (v) => P(s, u + v, o + 0.02, y + h * 0.52); for (const v of [-w * 0.4, w * 0.4]) { const [c, d, e] = g(v); k.box(c, d - h * 0.18, e, 0.035, h * 0.36, 0.035, WHITE); } }); });
}
// a golden shachi, a fish with the head of a tiger: head down on the ridge, tail up; s is the side it looks to
function shachi(k, x, y, z, s) {
  const S = [[-0.05, 0.02, 0.2, 0.17], [0.1, 0.06, 0.25, 0.2], [0.28, 0.13, 0.19, 0.18], [0.5, 0.13, 0.13, 0.14], [0.72, 0.03, 0.08, 0.09], [0.86, -0.06, 0.05, 0.05]].map(([h, a, p, q]) => [y + h, Array.from({ length: 8 }, (_, n) => [x + s * a + cos((n / 8) * TAU) * p, z + sin((n / 8) * TAU) * q])]), fin = (...p) => k.glow(...p.map(([a, b, c = 0]) => [x + s * a, y + b, z + c]), GOLD);
  loft(k, S, [GOLD, '#dfa227'], undefined, { put: k.glow, lid: GOLD }); both((q) => { fin([-0.12, 0.76], [0.04, 0.76], [q * 0.12 - 0.08, 1.24, q * 0.06], [q * 0.36 - 0.08, 1.12, q * 0.14]); fin([0.1, 0.16, q * 0.16], [0.24, 0.3, q * 0.16], [0.1, 0.46, q * 0.4], [0.1, 0.46, q * 0.4]); }); for (const t of [0.24, 0.42, 0.6]) fin([0.3 - t * 0.2, t - 0.06], [0.42 - t * 0.28, t + 0.02], [0.34 - t * 0.26, t + 0.12], [0.24 - t * 0.2, t + 0.1]); k.glow([x - s * 0.18, y, z + 0.13], [x - s * 0.18, y, z - 0.13], [x - s * 0.12, y + 0.18, z - 0.13], [x - s * 0.12, y + 0.18, z + 0.13], GOLD);
}
function castle(k) {
  const { add, slab, box, beam } = k, X = 39.6, Z = -7.2, x = 29.2, plaster = night(k, WHITE, '#dfeaff', 0.55), moat = tint(k, 'moat', { flow: [0.18, 0.05], scale: 2 }), P = around(X, Z), Q = around(x, Z), G = COPPER;
  add(slab(25.3, 16, 1.4, 0.03), moat, 36.4, 0.01, Z); stones(k, 36.2, Z, [10.7, 6.1], 0, 0.5, 0.12); add(slab(21, 11.8, 0.5, 0.02), k.parkMat, 36.2, 0.5, Z);
  // the great keep: five roofs, the lowest in grey tiles, the others in green copper
  stones(k, X, Z, [5.02, 4.45], 0.5, 3.3, 0.95); const W = [[5, 4.43], [3.73, 3.15], [2.87, 2.29], [2.29, 1.72]], T = (a, b, y, h, c = G) => tier(k, X, Z, a, b, y, h, c);
  keepWalls(k, plaster, X, Z, W[0], 3.3, 1.15); T([5.55, 4.98], W[0], 4.38, 0.36, TILE); keepWalls(k, plaster, X, Z, W[0], 4.7, 1.3); T([5.65, 5.08], W[1], 5.95, 1.05); keepWalls(k, plaster, X, Z, W[1], 6.8, 1.2); T([4.35, 3.77], W[2], 7.95, 0.8); keepWalls(k, plaster, X, Z, W[2], 8.6, 1.05); T([3.42, 2.84], W[3], 9.6, 0.58); keepWalls(k, plaster, X, Z, W[3], 10.05, 1.1, 0.5);
  T([2.9, 2.33], [2.05, 1.2], 11.1, 0.62); gable(k, X, 11.7, Z, 4.3, 2.5, 1.02, G, WHITE); both((s) => { both((q) => beam([X + s * 2.12, 11.72, Z + q * 1.2], [X + s * 2.12, 12.7, Z], 0.13, CREAM)); k.resize(0.66, [0, 0], [X + s * 2, Z], () => shachi(k, 0, 19.92, 0, s)); box(X + s * 2.06, 12.02, Z, 0.05, 0.22, 0.22, GOLD); }); box(X, 12.62, Z, 4.3, 0.16, 0.18, '#4c8474');
  for (const s of [0, 2]) { both((u) => dormer(k, P, s, u * 2.3, 4.85, 6.12, 1.25, 1.12, 1.5, G)); dormer(k, P, s, 0, 3.6, 8.08, 1.5, 1.35, 1.4, G); brow(k, P, s, 2.9, 9.66, 1.05, 0.42, 1, G); } for (const s of [1, 3]) { dormer(k, P, s, 0, 5.45, 6.12, 1.4, 1.25, 1.6, G); both((u) => dormer(k, P, s, u * 1.55, 4.2, 8.08, 0.95, 0.88, 1.2, G)); dormer(k, P, s, 0, 3.25, 9.7, 0.8, 0.78, 0.9, G); }
  // the small keep and the walled way between them
  stones(k, x, Z, [2.45, 3.52], 0.5, 2.5, 0.6); keepWalls(k, plaster, x, Z, [2.42, 3.5], 2.5, 1.25); tier(k, x, Z, [2.98, 4.06], [1.35, 2.4], 3.7, 0.85, TILE); for (const s of [1, 3]) dormer(k, Q, s, 0, 2.7, 3.86, 1.15, 0.95, 1.2, TILE); keepWalls(k, plaster, x, Z, [1.33, 2.4], 4.4, 0.95, 0.6); tier(k, x, Z, [1.85, 2.95], [0.95, 2.1], 5.3, 0.5, TILE); gable(k, x, 5.78, Z, 1.98, 4.4, 0.92, TILE, WHITE, undefined, true); box(x, 6.62, Z, 0.16, 0.14, 4.4, DARK); both((q) => k.box(x, 6.76, Z + q * 2.08, 0.12, 0.2, 0.16, TILE));
  stones(k, 33.1, Z, [1.7, 1.15], 0.5, 2.4, 0.3); both((q) => { box(33, 2.4, Z + q * 0.95, 3, 0.75, 0.16, WHITE); gable(k, 33, 3.15, Z + q * 0.95, 3, 0.5, 0.2, TILE, WHITE); });
  box(x, 0.5, Z + 4.6, 1.5, 0.75, 1.3, STONE[1]); k.solid([x - 0.7, 0.5, Z + 6], [x + 0.7, 0.5, Z + 6], [x + 0.7, 1.25, Z + 5.2], [x - 0.7, 1.25, Z + 5.2], '#d3cfc0'); box(x, 0.0, Z + 7.1, 1.7, 0.52, 2.1, STONE[1]); box(x, 0.52, Z + 7.0, 1.4, 0.03, 2.3, '#d9d5c6');
}
// the tower of 1954: four lattice legs, a low restaurant floor, two decks half way up, a long mast
function miraiTower(k) {
  const X = -31, Z = -5, S = STEEL, D = '#a3afb6', Q = [[-1, -1], [1, -1], [1, 1], [-1, 1]], { beam, box } = k, light = tint(k, 'led'), r = (y) => (y < 7.4 ? 0.5 + 1.3 * (1 - y / 7.4) ** 1.75 : mix(0.44, 0.13, (y - 7.4) / 5.6)), N = 17, H = 13;
  times(N, (n) => { const y = (n / N) * H, t = ((n + 1) / N) * H, a = r(y), b = r(t); Q.forEach(([p, q], j) => { const [u, v] = Q[(j + 1) % 4], P = (m, o, e, h) => [X + m * e, h, Z + o * e]; beam(P(p, q, a, y), P(p, q, b, t), y < 7 ? 0.2 : 0.11, S); if (n > 2) { beam(P(p, q, b, t), P(u, v, b, t), 0.07, S); beam(P(p, q, a, y), P(u, v, b, t), 0.055, D); beam(P(u, v, a, y), P(p, q, b, t), 0.055, D); } }); });
  times(4, (s) => { const P = around(X, Z); times(8, (n) => { const a = (n / 8) * PI, b = ((n + 1) / 8) * PI, f = (q) => P(s, -cos(q) * 1.18, r(0.2 + sin(q) * 1.7) + 0.02, 0.15 + sin(q) * 1.75); beam(f(a), f(b), 0.11, S); }); });
  k.block(X, 2.15, Z, 2.1, 0.62, 2.1, '#dbe4e8'); box(X, 2.77, Z, 2.3, 0.09, 2.3, WHITE); box(X, 2.1, Z, 2.3, 0.07, 2.3, WHITE); box(X, 0, Z, 0.5, 7.4, 0.5, '#8fa1ab');
  k.block(X, 7.2, Z, 1.5, 0.52, 1.5, '#b9d3de'); lit(k, X, 7.3, Z, 1.52, 0.26, 1.52, '#cfe8ff'); for (const y of [7.12, 7.72, 8.35]) box(X, y, Z, 1.66, 0.08, 1.66, WHITE); times(4, (s) => { const P = around(X, Z); beam(P(s, -0.78, 0.78, 8.12), P(s, 0.78, 0.78, 8.12), 0.05, S); for (const u of [-0.76, -0.25, 0.25]) beam(P(s, u, 0.78, 7.8), P(s, u, 0.78, 8.35), 0.05, S); }); box(X, 7.8, Z, 0.8, 0.55, 0.8, '#a9bcc6');
  box(X, 12.95, Z, 0.4, 0.1, 0.4, S); box(X, 13, Z, 0.09, 1.9, 0.09, S); box(X, 13.6, Z, 0.26, 0.05, 0.26, S); k.beacon(X, 15, Z); for (const [p, q] of Q) k.add(new k.THREE.BoxGeometry(0.06, 5.6, 0.06).rotateZ(p * 0.055).rotateX(-q * 0.055), light, X + p * 0.3, 10.7, Z + q * 0.3);
}
// a great oval of glass with a sheet of water on it, held in the air by slim white legs
function oasis(k) {
  const { THREE, add, beam } = k, X = -27.6, Z = 6.6, a = 2.45, b = 4.9, Y = 1.75, N = 40, at = (n, q, y) => { const t = (n / N) * TAU; return [X + cos(t) * a * q, y, Z + sin(t) * b * q]; }, oval = (p, q, y, m) => add(new THREE.CircleGeometry(1, 40).rotateX(-PI / 2).scale(p, 1, q), m, X, y, Z);
  add(k.slab(6, 11.4, 1.2, 0.05), k.std({ color: '#d5dad8' }), X - 0.1, 0.02, Z); oval(a * 1.05, b * 1.03, 0.085, k.parkMat); oval(a * 0.72, b * 0.74, 0.11, k.std({ color: '#e6e3d8' })); oval(a * 0.9, b * 0.95, Y, tint(k, 'aqua', { flow: [0.1, 0.16], scale: 3.2 }));
  times(N, (n) => { const m = n + 1, t = Y + 0.09, band = (p, a, q, b, c) => k.solid(at(m, p, a), at(n, p, a), at(n, q, b), at(m, q, b), c); band(1, Y - 0.03, 1, t, WHITE); band(1, t, 0.88, t, '#e9eeee'); band(0.4, Y - 0.2, 1, Y - 0.03, n % 2 ? '#a9cfdc' : '#c0dfe8'); band(0.88, Y - 0.02, 0.88, t, WHITE); beam(at(n, 0.99, Y + 0.27), at(n + 1, 0.99, Y + 0.27), 0.025, '#dfe7ea'); if (n % 2) beam(at(n, 0.99, Y + 0.09), at(n, 0.99, Y + 0.27), 0.02, '#dfe7ea'); });
  for (const n of [4, 9, 16, 24, 31, 36]) { beam(at(n, 0.62, 0.05), at(n - 1.2, 0.88, Y - 0.04), 0.09, WHITE); beam(at(n, 0.62, 0.05), at(n + 1.2, 0.88, Y - 0.04), 0.09, WHITE); } add(new THREE.TorusGeometry(1, 0.012, 4, 60).rotateX(PI / 2).scale(a * 1.012, 3, b * 1.006), tint(k, 'led'), X, Y + 0.02, Z);
}
// the science museum: a silver globe that hangs between two buildings
function museum(k) {
  const { THREE, add, box } = k, X = -30.4, Z = 21, R = 2.15, Y = 3.05; add(k.slab(11, 7, 1.2, 0.05), k.std({ color: '#d3d9d8' }), X, 0.02, Z);
  { const x = X - 3.15; box(x, 0.06, Z - 0.2, 2.5, 5.5, 3.6, '#e3e8e8'); strips(k, x, 0.5, Z - 0.2, 2.5, 4.9, 3.6, 7, '#7d9fae'); for (const q of [-0.62, -0.02]) k.box(x + q, 0.9, Z + 1.63, 0.5, 4.1, 0.05, k.pick(LEAF)); box(x, 5.56, Z - 0.2, 2.6, 0.1, 3.7, WHITE); }
  { const x = X + 3; box(x, 0.06, Z - 0.2, 2.2, 4.3, 3.6, '#c9d2d4'); sash(k, x, 0.6, Z - 0.2, 2.2, 3.6, 3.6, 5, 5, '#6f909f', undefined, '#e9eded'); box(x, 4.36, Z - 0.2, 2.3, 0.1, 3.7, WHITE); k.lawn(x, 4.47, Z - 0.2, 2, 3.4); }
  const silver = night(k, '#c5ced4', '#8fb4e0', 0.28); add(new THREE.SphereGeometry(R, 40, 28), silver, X, Y, Z + 0.7).castShadow = true; for (let j = -5; j <= 5; j++) { const t = (j / 6) * (PI / 2), r = cos(t) * R + 0.016; lathe(k, X, Y + sin(t) * R - 0.013, Z + 0.7, [[r - 0.02, 0], [r, 0], [r, 0.026], [r - 0.02, 0.026]], '#9aa7af', undefined, 40); }
  box(X, 2.6, Z - 1.4, 4.2, 0.9, 0.7, '#9fb0b8'); lit(k, X, 0.06, Z - 0.7, 3.4, 0.62, 1.2, COOL); box(X, 0.7, Z - 0.6, 3.9, 0.08, 1.7, WHITE); for (const x of [-4.6, -3.4, -2.2, 2.2, 3.4, 4.6]) dogwood(k, X + x, 0.06, Z + 2.5, 1.7); basinOf(k, X, 0.06, Z + 2.9, 2.6, 0.5);
}
// three wings around a core, each floor turned a little more, and each wing ends at another height
function spiral(k) {
  const X = 11.5, Z = -21.4, H = 14, R = 2.15, M = 24; times(3, (w) => { const top = [36, 31, 26][w] / 36, m = round(M * top), S = Array.from({ length: m + 1 }, (_, j) => { const t = j / M, a = (w * TAU) / 3 + 0.5 - t * 1.88, r = R * (1 - 0.26 * t), P = [[X + cos(a - 1.5) * r * 0.36, Z + sin(a - 1.5) * r * 0.36]]; times(7, (n) => { const q = a - 0.72 + n * 0.24; P.push([X + cos(q) * r, Z + sin(q) * r]); }); P.push([X + cos(a + 1.5) * r * 0.36, Z + sin(a + 1.5) * r * 0.36]); return [0.6 + (H - 1) * t, P]; });
    loft(k, S, ['#6f93a8', '#7fa3b6', '#8db0c0'], undefined, { win: 1, lid: '#dfe6e8' }); S.slice(1).forEach(([Y, P], j) => { const [y, O] = S[j]; for (const n of [1, 4, 7]) k.beam([O[n][0], y, O[n][1]], [P[n][0], Y, P[n][1]], n === 4 ? 0.05 : 0.13, WHITE); if (j % 2) for (let n = 1; n < 7; n++) k.beam([P[n][0], Y, P[n][1]], [P[n + 1][0], Y, P[n + 1][1]], 0.05, '#dfe9ed'); }); });
  k.rounded(X, 0.02, Z, H, 0.62, 0.62, () => 1, '#8fa9b8', -1, 6, 12); lathe(k, X, 0.02, Z, [[2.5, 0], [2.5, 0.6], [0, 0.6]], '#dfe5e5', undefined, 24); lit(k, X, 0.1, Z, 3.2, 0.36, 3.6, COOL); k.beacon(X, H + 0.4, Z);
}
// the two towers over the central station, each a slab with a round front, on one long house of shops
function station(k) {
  const X = -3.6, Z = -21.6, { block, box, rounded } = k, C = '#e6e2d6', G = '#a9b9c0'; block(X, 0.02, Z, 15, 5.4, 4.6, C, -1); for (const y of [1.1, 2.6, 4, 5.3]) box(X, y, Z, 15.2, 0.16, 4.8, WHITE); lit(k, X, 0.2, Z, 14, 0.7, 4.64, SHOP); box(X, 5.46, Z, 15, 0.06, 4.6, '#cfd3cd'); box(X, 5.5, Z + 0.4, 4.6, 0.12, 3.4, GRASS); row(X, 4.2, 1.1, (x) => k.greenTree(x, 5.6, Z + 1.2, 0.9));
  for (const [x, h, w] of [[X - 4.4, 15.8, 3.7], [X + 4.5, 14.6, 3.4]]) { block(x, 5.5, Z - 0.5, w, h - 6.2, 3, G, -1); times(8, (q) => box(x + (q / 7 - 0.5) * (w - 0.1), 5.5, Z - 0.5, 0.09, h - 6.1, 3.1, C)); times(5, (q) => box(x, 5.5, Z - 0.5 + (q / 4 - 0.5) * 2.9, w + 0.1, h - 6.1, 0.09, C)); for (const t of [0.34, 0.67, 1]) box(x, 5.4 + (h - 6.2) * t, Z - 0.5, w + 0.14, 0.2, 3.14, C);
    rounded(x, 5.5, Z + 0.95, h - 5.5, 1.25, 1.25, () => 1, '#d5dcdb', -1, 9, 20); lathe(k, x, h, Z + 0.95, [[1.34, 0], [1.34, 0.14], [0, 0.14]], WHITE, undefined, 20); lit(k, x, h - 0.72, Z - 0.5, w * 0.8, 0.3, 2.3, '#dfeeff'); k.beacon(x, h + 0.4, Z + 0.9); }
}
// a gate of plain wood: two posts, two straight beams
function torii(k, x, y, z, w, h) { const c = '#a58561', t = w * 0.09; both((s) => k.beam([x + s * w * 0.4, y, z], [x + s * w * 0.36, y + h * 0.94, z], t * 1.2, c)); k.box(x, y + h * 0.68, z, w * 0.98, t * 0.8, t * 0.7, c); k.box(x, y + h * 0.92, z, w * 1.12, t * 1.1, t * 1.2, c); }
// a hall in the oldest style: straight gable roof, crossed beams over both ends, short logs on the ridge
function hall(k, x, y, z, w, d, h, logs) {
  const e = h * 0.5, c = '#6f9385'; k.box(x, y, z, w * 1.12, 0.05, d * 1.2, '#b9a079'); k.box(x, y + 0.05, z, w * 0.9, e - 0.05, d * 0.72, CYPRESS); const n = round(w / 0.6); times(n + 1, (q) => both((s) => k.box(x + (q / n - 0.5) * w * 0.92, y, z + s * d * 0.38, 0.07, e, 0.07, '#a07d57'))); pane(k, x, y + 0.08, z + d * 0.366, w * 0.3, e * 0.7, WARM); gable(k, x, y + e, z, w * 1.14, d * 1.34, h * 0.5, c, CYPRESS); k.box(x, y + h, z, w * 1.16, 0.09, 0.16, '#557a6d'); times(logs, (q) => k.box(x + ((q + 0.5) / logs - 0.5) * w * 0.86, y + h + 0.09, z, 0.09, 0.09, 0.4, '#c9ab7d'));
  if (logs) both((s) => both((q) => k.beam([x + s * w * 0.56, y + h - 0.22, z - q * 0.24], [x + s * w * 0.56, y + h + 0.42, z + q * 0.34], 0.06, '#c9ab7d')));
}
function shrine(k) {
  const X = 35.4, S = k.std({ color: '#dcd8c9' }), { add, slab, box } = k; add(slab(22, 12, 2.5, 0.03), k.parkMat, 36.4, 0.01, 10.1); add(slab(7.6, 5.2, 0.4, 0.03), S, X, 0.05, 8.1); add(slab(1.7, 6.4, 0.2, 0.03), S, X, 0.045, 13);
  box(X, 0.08, 6.5, 3.6, 0.14, 2.5, STONE[1]); hall(k, X, 0.22, 6.5, 2.7, 1.5, 2.1, 10); hall(k, X, 0.09, 9.3, 3.8, 1.3, 1.55, 0); both((s) => { hall(k, X + s * 2.9, 0.09, 7.4, 1.1, 1, 1.1, 4); times(7, (q) => box(X + s * 3.65, 0.08, 5.8 + q * 0.62, 0.06, 0.46, 0.06, '#a58561')); box(X + s * 3.65, 0.4, 7.66, 0.05, 0.05, 3.9, '#a58561'); }); torii(k, X, 0.07, 15.2, 1.9, 1.75); torii(k, X, 0.07, 12, 1.5, 1.4); for (const z of [11.2, 12.9, 14.2]) both((s) => lantern(k, X + s * 1.15, 0.04, z, 1.7));
  // the old wall of earth and tiles that a warlord gave to the shrine
  both((s) => { const x = X + s * 3.2; times(5, (j) => box(x, 0.04 + j * 0.11, 11.1, 3.3, j % 2 ? 0.045 : 0.11, 0.26 - (j % 2) * 0.03, j % 2 ? TILE : '#d3c3a0')); gable(k, x, 0.56, 11.1, 3.4, 0.5, 0.16, TILE, '#d3c3a0'); });
}
// the harbour: a white building like a sailing ship, and the red ship that once sailed to the ice of the south
function harbour(k) {
  const X = 36.5, Z = 21.9, { box, solid, beam } = k, sail = (x, s, w, h, z) => { const P = (t, d) => [x + s * (w * (1 - 0.62 * t * t)), 0.6 + h * t, z + d], O = (t, d) => [x, 0.6 + h * t, z + d], n = 7; times(n, (j) => { const a = j / n, b = (j + 1) / n; for (const d of [0.7, -0.7]) solid(O(a, d), P(a, d), P(b, d), O(b, d), WHITE); solid(P(a, 0.7), P(a, -0.7), P(b, -0.7), P(b, 0.7), '#e3e9ea'); }); solid(O(1, 0.7), P(1, 0.7), P(1, -0.7), O(1, -0.7), WHITE); };
  k.add(k.slab(9, 4.6, 0.6, 0.05), k.std({ color: '#d5dad8' }), X, 0.02, Z); box(X, 0.05, Z, 5.4, 0.55, 2.1, '#dfe6e7'); lit(k, X, 0.14, Z, 5, 0.3, 2.13, COOL); k.block(X, 0.6, Z, 0.85, 3.7, 1.25, '#7fa9bd', -1); sail(X + 0.4, 1, 1.75, 4.5, Z); sail(X - 0.4, -1, 1.5, 3.7, Z); box(X - 0.25, 4.3, Z, 1.35, 0.08, 1.5, WHITE); lit(k, X - 0.25, 4.46, Z, 1.26, 0.2, 1.42, '#dff0ff'); box(X - 0.25, 4.38, Z, 1.24, 0.4, 1.4, '#7fa9bd'); box(X - 0.25, 4.78, Z, 1.42, 0.1, 1.56, WHITE); box(X, 4.88, Z, 0.06, 0.8, 0.06, STEEL); k.beacon(X, 5.75, Z);
  { const x = 38.6, z = 25.4, R = '#e2593a', Y = -1.25; box(x, Y, z, 3.6, 0.72, 0.86, R); both((s) => { solid(...(s > 0 ? [[x + 1.8, Y, z + 0.43], [x + 2.5, Y + 0.1, z], [x + 2.75, Y + 0.84, z], [x + 1.8, Y + 0.72, z + 0.43]] : [[x + 2.5, Y + 0.1, z], [x + 1.8, Y, z - 0.43], [x + 1.8, Y + 0.72, z - 0.43], [x + 2.75, Y + 0.84, z]]), R); }); solid([x + 1.8, Y + 0.72, z + 0.43], [x + 2.75, Y + 0.84, z], [x + 1.8, Y + 0.72, z - 0.43], [x + 1.8, Y + 0.72, z - 0.43], '#b9a07c'); box(x + 0.5, Y + 0.72, z, 1.3, 0.34, 0.66, '#efe9d6'); box(x + 0.7, Y + 1.06, z, 0.7, 0.26, 0.56, '#efe9d6'); box(x + 0.72, Y + 1.13, z, 0.7, 0.1, 0.58, '#4b6472'); box(x - 0.1, Y + 1.06, z, 0.34, 0.44, 0.34, R); box(x + 0.75, Y + 0.72, z, 0.05, 1.1, 0.05, '#efe9d6'); }
}
// the three bridges over the harbour: red, white and blue
const TRITON = [[-35.6, 20.2, 3.3, '#d8443c', '#ff6a5a'], [-9.2, 30.4, 5.1, '#f4f6f5', WHITE], [27.2, 18.6, 3.2, '#3a7fc4', '#66b4ff']], BZ = 30.6, DECK = 0.3;
function triton(k) {
  const { box, beam, add, slab } = k; box(5.5, DECK - 0.16, BZ, 100, 0.16, 1.5, GREY); both((s) => box(5.5, DECK, BZ + s * 0.71, 100, 0.07, 0.06, '#d9dee0')); for (let x = -37; x < 49; x += 1.6) box(x, DECK, BZ, 0.6, 0.01, 0.045, WHITE);
  for (const [x0, L, H, c, g] of TRITON) { const side = L * 0.24, top = -1.2 + H; box(x0 + L / 2, DECK - 0.24, BZ, L, 0.14, 1.62, c); for (const [t, d] of [[x0 + side, -1], [x0 + L - side, 1]]) {
      box(t, -1.25, BZ, 1.2, 0.3, 2.6, STONE[1]); both((s) => { beam([t, -0.95, BZ + s * 0.86], [t, DECK, BZ + s * 0.95], 0.24, c); beam([t, DECK, BZ + s * 0.95], [t, mix(DECK, top, 0.72), BZ + s * 0.13], 0.22, c); const q = (y, o) => [t + 0.12, y, BZ + s * o]; k.glow(q(DECK + 0.1, 1.02), q(DECK + 0.1, 0.9), q(mix(DECK, top, 0.7), 0.1), q(mix(DECK, top, 0.7), 0.2), g); }); box(t, mix(DECK, top, 0.7), BZ, 0.3, (top - DECK) * 0.3, 0.42, c); lit(k, t, top - 0.05, BZ, 0.32, 0.07, 0.44, g); box(t, DECK - 0.36, BZ, 0.26, 0.14, 2, c); k.beacon(t, top + 0.12, BZ);
      const n = round(L / 3.2); both((e) => { const far = (e === d ? side : L / 2 - side) - 0.25; for (let m = 1; m <= n; m++) both((s) => beam([t + (e * far * m) / n, DECK, BZ + s * 0.72], [t, mix(DECK, top, 0.72 + 0.26 * (m / n)), BZ + s * 0.13], 0.028, c === '#f4f6f5' ? WHITE : c)); }); } }
  // the islands between them, with containers
  for (const [x, w] of [[-12.3, 6.2], [24.2, 6]]) { add(slab(w, 7.4, 1, 1.02), k.landMat, x, -1.2, BZ - 0.4); for (const q of [-1.6, 1.6]) box(x + q, -0.2, BZ, 0.3, DECK, 1.2, '#c9d0d2'); times(15, (n) => { const h = 1 + ((n * 7) % 3); times(h, (j) => box(x - w * 0.36 + (n % 5) * w * 0.18, -0.17 + j * 0.23, BZ - 1.6 - Math.floor(n / 5) * 0.46, w * 0.16, 0.22, 0.32, k.pick(['#3f7fa6', '#6fa8b8', '#dfe4e4', '#4a8f84', '#b9604a', '#8fa3ae']))); }); times(3, (q) => k.greenTree(x + (q - 1) * w * 0.36, -0.18, BZ + 2.2, 0.9)); }
}
function ships(k) {
  const { sail, box, solid } = k, bow = (x, w, y, h, c, l = 0.8) => { solid([x, y, w], [x + l, y, 0], [x + l * 1.15, y + h, 0], [x, y + h, w], c); solid([x + l, y, 0], [x, y, -w], [x, y + h, -w], [x + l * 1.15, y + h, 0], c); solid([x, y + h, w], [x + l * 1.15, y + h, 0], [x, y + h, -w], [x, y + h, -w], '#d5dbdc'); };
  // a ship full of new cars, high and closed, and a container ship
  sail([[-20, 26.6], [22, 26]], 0.5, () => { box(0, -1.25, 0, 5, 0.42, 1.1, '#2f5f86'); bow(2.5, 0.55, -1.25, 0.42, '#2f5f86'); box(0, -0.83, 0, 5, 0.95, 1.1, WHITE); bow(2.5, 0.55, -0.83, 0.95, WHITE, 0.92); times(9, (n) => box(-2.2 + n * 0.52, -0.3, 0, 0.26, 0.05, 1.115, '#8fa9b6')); box(1.9, 0.12, 0, 0.5, 0.2, 1.2, '#dfe6e7'); times(6, (n) => box(-1.2 + n * 0.45, 0.12, n % 2 ? 0.3 : -0.3, 0.13, 0.1, 0.13, '#c3cdd0')); });
  sail([[14, 22.4], [-17, 22]], 0.4, () => { box(0, -1.25, 0, 3.9, 0.4, 0.8, '#3d566b'); bow(1.95, 0.4, -1.25, 0.46, '#3d566b', 0.7); box(-1.55, -0.85, 0, 0.45, 0.8, 0.7, WHITE); times(5, (n) => times(2 + (n % 2), (j) => box(-0.95 + n * 0.58, -0.85 + j * 0.2, 0, 0.53, 0.19, 0.7, k.pick(['#4a8fb0', '#dfe4e4', '#6fae9f', '#b9604a', '#8fa3ae'])))); });
  sail([[-6, 20], [18, 20.4]], 0.65, () => { box(0, -1.22, 0, 1.6, 0.2, 0.5, WHITE); bow(0.8, 0.25, -1.22, 0.2, WHITE, 0.4); box(-0.1, -1.02, 0, 1.2, 0.2, 0.4, '#7fb4c9'); box(-0.1, -0.82, 0, 1.3, 0.04, 0.46, WHITE); box(0.25, -0.78, 0, 0.3, 0.14, 0.3, '#4f9fc0'); });
}

export default {
  id: 'nagoya', city: 'Nagoya', country: 'Japan',
  signFont: '"Dela Gothic One",sans-serif', fontUrl: 'https://fonts.googleapis.com/css2?family=Dela+Gothic+One&display=swap', fontSample: 'JanFebMarAprMayJunJulAugSepOctNovDec0123456789月喫茶店モーニング味噌カツ手羽先きしめんコミットマージプッシュ',
  streetName: (name, m) => `${name} ${m + 1}月`,
  quiet: 'Camphor tree', quietLine: 'Quiet days grow a camphor, the tree of the city.',
  modelNames: { house: 'Merchant house', garden: 'Boulevard park', shop: 'Coffee house', pond: 'Garden with a waterfall', office: 'Boulevard office', round: 'Leaf tower', twin: 'Station twins', cocoon: 'Folded glass tower', sky: 'Garden giant' },
  // winter sky, weeping plum, cherry, wisteria, camphor leaves, iris, harbour, lotus green, glazed tiles, golden shachi, maple, night lights
  monthColors: ['#7fb2dc', '#d4639a', '#f5b3c8', '#9a86d6', '#86b84a', '#5561c0', '#1f9fb8', '#3f9f78', '#3a7f94', '#ecb52e', '#c4502f', '#2f4a8c'], darkText: [0, 2, 9],
  look: {
    day: { top: '#3f97d3', low: '#dfeff6', water: '#3f8db0', land: '#b9c2c4', road: '#70777f', plot: '#ccd4d7', park: '#7fb264', sun: '#fffaf0', sunI: 2.6, hemi: 1.5, win: 0, neon: 0.85, hemiSky: '#ffffff', hemiGround: '#a8b7bf', glow: '#000000', quiet: '#a5c95c', trees: '#4f8c55', moat: '#4f8f8c', aqua: '#7fcbe2', led: '#eef5f8', ontake: '#7598c0', snow: '#fbfdff', hill: '#7ea6b2', hill2: '#6d9c94', far: '#a3c0cc' },
    night: { top: '#0f1c4a', low: '#6496de', water: '#24406e', land: '#616b90', road: '#353b62', plot: '#737d9f', park: '#437462', sun: '#a9bcff', sunI: 1.25, hemi: 1.35, win: 1.25, neon: 1.5, hemiSky: '#9fabea', hemiGround: '#475069', glow: '#20253a', quiet: '#7fae62', trees: '#3f7c60', moat: '#2a4f74', aqua: '#4fb6e6', led: '#7fd2ff', ontake: '#4a5f93', snow: '#b4c4e8', hill: '#3f5580', hill2: '#35496f', far: '#5a74a8' },
  },
  paint: PLASTER, roofs: [TILE, '#66717a', '#4f6f78'], offices: ['#d5dde0', '#c3ced3', '#a9bcc6', '#e6eaea'],
  // coffee house, morning set, miso cutlet, chicken wings, flat noodles, commit, merge, push
  signs: [['喫茶店', '#7a4b36', '#fff3d6'], ['モーニング', '#f6f2e4', '#2f5f86'], ['味噌カツ', '#8c2f2a', '#ffe3a0'], ['手羽先', '#f2c33c', '#5a2a1c'], ['きしめん', '#2b4a80', '#fff'], ['コミット', '#2f8f86', '#fff'], ['マージ', '#e9eef0', '#1f4f7a'], ['プッシュ', '#1f7fb8', '#fff']],
  line: { body: '#dfe5e8', stripe: '#f2b81f' },            // the yellow line of the city subway
  density: 7100,                                           // people per km2, sets how crowded the pavements are
  street: { left: true, blocks: { car: 3, taxi: 1, van: 0.6, bus: 0.4, bicycle: 1.5 }, ring: { car: 8, taxi: 2, van: 1, bus: 3 }, people: { person: 14 }, paint: { taxi: ['#23282e', '#f2f4f4', '#2f4f78'], bus: ['#eef0e6', '#a9d0d6'] } },
  block: { size: [-38, 49.4, -25.5, 35], land: ['left', 'right', 'back'] },
  roads: [{ w: 1.7, path: [[-21, 12.6], [-26, 14.6], [-32, 15.2], [-39, 15.2]] }, { w: 1.7, path: [[21, 2.3], [35, 2.3], [50.5, 2.3]] }, { w: 1.6, path: [[21, 13.4], [25.4, 16.8], [32, 18], [50.5, 18]] }],
  models: { house: townhouse, shop: coffeeHouse, office: bandOffice, round: leafTower, twin: mallTwins, cocoon: foldedTower, sky: gardenGiant, tree: parks.camphor, garden: parks.boulevard, pond: parks.stroll, meadow: parks.river },
  // other versions of the models, they take turns from day to day
  more: {
    house: [familyHouse, storehouse], shop: [tiledShop, copperShop], office: [tileFlats, carTower], round: [theatreFlats], twin: [terraceTwins], cocoon: [ribTower], tree: [null, parks.plum], garden: [parks.peonies, parks.mountain], pond: [parks.irises], meadow: [parks.lilies],
    corner: [
      (k, x, y, z) => {                                    // a coffee stand with two parasols
        k.lawn(x, y, z, 1.2, 1.2); path(k, x, y, z + 0.1, 0.96, 0.7); k.box(x - 0.16, y, z - 0.12, 0.5, 0.42, 0.34, '#3f7f7a'); lit(k, x - 0.16, y + 0.17, z - 0.11, 0.42, 0.18, 0.35, SHOP); k.box(x - 0.16, y + 0.42, z - 0.08, 0.6, 0.04, 0.5, WHITE); awning(k, x - 0.16, y + 0.42, z + 0.07, 0.5, '#3f7f7a'); parasol(k, x + 0.3, y, z + 0.26, CREAM, undefined, 0.18); parasol(k, x - 0.16, y, z + 0.38, '#5fa8c8', undefined, 0.17); camphor(k, x + 0.4, y, z - 0.38, 0.85);
      },
      (k, x, y, z) => {                                    // a small shrine for the guardians of the street, on stone steps under a tree
        k.lawn(x, y, z, 1.2, 1.2); path(k, x, y, z + 0.24, 0.3, 0.6, undefined, '#d3cfc0'); k.box(x, y, z - 0.12, 0.5, 0.1, 0.4, STONE[1]); k.box(x, y + 0.1, z - 0.14, 0.38, 0.09, 0.3, STONE[0]); k.box(x, y + 0.19, z - 0.14, 0.26, 0.22, 0.2, CYPRESS); pane(k, x, y + 0.21, z - 0.03, 0.15, 0.14, WARM); gable(k, x, y + 0.41, z - 0.12, 0.42, 0.36, 0.15, '#6f9385', CYPRESS); both((s) => lantern(k, x + s * 0.26, y, z + 0.18, 0.9)); tree(k, x - 0.42, y, z - 0.36, 0.2, 1, 'round', LEAF[2]); azalea(k, x + 0.42, y, z - 0.3, 0.12);
      }, null,
    ],
  },
  kerb: {                                                  // wide boulevards: slim double lamps, camphors and dogwoods, low azaleas, a harbour walk in front
    light: '#e2eeff',
    lamp(k, x, y, z) { k.box(x, y, z, 0.07, 0.1, 0.07, '#5f7380'); k.box(x, y, z, 0.032, 0.92, 0.032, '#7f929d'); for (const s of [-1, 1]) { k.beam([x, y + 0.84, z], [x + s * 0.13, y + 0.93, z], 0.022, '#7f929d'); lit(k, x + s * 0.15, y + 0.9, z, 0.13, 0.03, 0.06, '#eaf4ff'); } },
    tree(k, x, y, z, s = 1) { const r = k.rnd(); if (r < 0.45) tree(k, x, y, z, 0.19 * s, (0.9 + k.rnd() * 0.2) * s, 'round', k.pick(LEAF), undefined, 0.4); else if (r < 0.75) dogwood(k, x, y, z, 1.05 * s); else tree(k, x, y, z, 0.15 * s, 1.05 * s, 'tall', '#8fb85a', undefined, 0.34); },
    side(k, x, y, a, b) { const n = 7; for (let q = 0; q < n; q++) if (q % 3 !== 1) k.box(x - 0.02, y, a + ((b - a) * (q + 0.5)) / n, 0.1, 0.1, 0.4, q % 2 ? '#5c9650' : '#d77fa3'); },
    quay: [(k, x, y, z) => { k.bench(x - 0.2, y, z); for (const s of [-0.62, 0.62]) k.box(x + s, y, z + 0.34, 0.08, 0.1, 0.08, '#5f7380'); }, (k, x, y, z) => times(3, (n) => azalea(k, x + (n - 1) * 0.34, y, z, 0.17)), (k, x, y, z) => parasol(k, x, y, z, CREAM, undefined, 0.24)],
  },
  tells: {     // what each model and its other versions are, for the person who walks past
    tree: ['Camphor tree|A wide crown with fresh yellow leaves on top', null, 'A weeping plum|Pink branches that hang down, petals on the grass'],
    meadow: ['A small river between stone banks|Cherry trees on both sides and low footbridges', 'A lawn under camphor trees|Beds of white lilies, benches and parasols'],
    house: ['Merchant house|Wooden lattice, white plaster, fire walls on the eaves, and a tiny shrine on the roof', 'A new family house|A slanted roof with solar panels, a carport and a small tree', 'A white storehouse|Stone foot, black boards, thick plaster, its gable to the street'],
    garden: ['Boulevard park|A long basin with three jets between rows of dogwood', 'A peony garden|Every bed under white paper umbrellas', 'A playground with a mountain slide|A concrete hill with a white top, and swings beside it'],
    shop: ['Coffee house|Brick arches, a striped awning, flats above', 'A narrow house of restaurants|Its front covered in glazed tiles', 'An old shop with a false front|Green copper sheets, stepped at the top'],
    pond: ['A garden with a waterfall|Dark rocks, stepping stones, a tea house and pines', 'An iris pond|A plank bridge that turns at every step'],
    office: ['Boulevard office|Long bands of windows that run around one round corner', 'City flats in glazed tiles|A white balcony on every floor, the stairs outside', 'A parking tower beside a slim office|It lifts the cars up inside, behind closed walls'],
    round: ['Leaf tower|Two curved glass fronts, white fins, the top cut at a slant', 'Tower flats over a small theatre|A foot in black tiles with white crossed joints'],
    twin: ['Station twins|Upright fins on one tower, shelves on the other, a glass street between them', 'A hotel and an office above planted terraces'],
    cocoon: ['Folded glass tower|Facets that catch the light, a garden over the curved street front', 'A tower of stone ribs in three heights|Glass lifts run up its outside'],
    sky: ['Garden giant|Four glass houses piled up, an open garden floor between them, a crystal on top'],
  },
  secrets: [   // stories about the city, for the person who walks there
    { kind: 'shop', sign: 'Hitsumabushi', title: 'One bowl, three meals', text: 'Grilled eel on rice, and you eat it in steps. First try it plain, then with spring onion, seaweed or wasabi. For the last part, pour broth or green tea over it.', link: 'https://en.wikipedia.org/wiki/Hitsumabushi' },
    { kind: 'shop', sign: 'Tebasaki', title: 'Wings that nobody wanted', text: 'Chicken wings were once only good enough for animal feed. In the 1960s a restaurant ran out of its usual chicken and fried the wings instead, with a sweet and salty sauce. Today they are on almost every menu here.', link: 'https://nagoya-meshi.jp/cms/wp-content/themes/nagoyameshi/nagoyameshi/en/item04.html' },
    { kind: 'shop', sign: 'Morning set', title: 'Breakfast comes with the coffee', text: 'Order a coffee in the morning, and toast and a boiled egg come with it for free. People say it began in the 1960s in Ichinomiya, a town of cloth makers, as a thank you to regular guests. Some shops do it all day long.', link: 'https://nagoya-meshi.jp/cms/wp-content/themes/nagoyameshi/nagoyameshi/en/item15.html' },
    { kind: 'plaque', sign: 'Arimatsu', title: 'The village of tied cloth', text: 'Arimatsu began in 1608, when the lords of the land were building up the Tōkaidō road and asked people to settle here. It became the home of shibori: cloth is tied before it is dyed, and the ties leave the pattern.', link: 'https://en.wikipedia.org/wiki/Arimatsu' },
    { kind: 'plaque', sign: 'Miya', title: 'Where the road became a boat', text: 'The old Tōkaidō road stopped here at the water. Travellers took a ship across the bay to Kuwana, about 27 kilometres away. A light tower from 1625 showed the ships the way, and a new one stands near its place.', link: 'https://www.aichinow.pref.aichi.jp/en/spots/detail/926/' },
    { kind: 'plaque', sign: 'Ōsu Kannon', title: 'The oldest copy', text: 'The Kojiki is a book of the old myths of Japan. This temple keeps the oldest copy that is left, written in 1371 and 1372. In 1612 the temple and its library moved here, away from the floods at the old place.', link: 'https://en.wikipedia.org/wiki/%C5%8Csu_Kannon' },
    { kind: 'gem', sign: 'Kin and Gin', title: 'Gold and Silver', text: 'The twin sisters Kin and Gin were born in 1892 in a village that is part of Nagoya today. Their names mean gold and silver. All of Japan came to love them when they were almost 100, and Gin lived to be 108.', link: 'https://en.wikipedia.org/wiki/Kinsan_Ginsan' },
    { kind: 'gem', sign: 'Blue light', title: 'The colour that was missing', text: 'At Nagoya University, Isamu Akasaki and his student Hiroshi Amano worked for years on a small light that shines blue. Blue made bright white LED light possible. In 2014 they shared the Nobel Prize in Physics with Shuji Nakamura.', link: 'https://en.wikipedia.org/wiki/Isamu_Akasaki' },
    { kind: 'gem', sign: 'Genji scrolls', title: 'One week in November', text: 'The Tokugawa Art Museum keeps three painted scrolls from the 1130s, among the oldest pictures of The Tale of Genji that are left. They are so fragile that people can see them for only about one week a year.', link: 'https://en.wikipedia.org/wiki/Tokugawa_Art_Museum' },
    { kind: 'lantern', sign: 'Golden shachi', title: 'He is taller, she has more scales', text: 'A shachi has the head of a tiger and the body of a fish, and is said to rule the rain. Two of them sit on the castle, covered in gold. He has 112 scales, she has 126, and thieves have come for the gold three times.', link: 'https://en.wikipedia.org/wiki/Nagoya_Castle' },
    { kind: 'lantern', sign: 'Kusanagi', title: 'The sword that cut the grass', text: 'A legend tells of Prince Yamato Takeru, caught by enemies in burning grass. He cut the grass with his sword, and the wind obeyed it and blew the fire back. People say that the sword rests in Atsuta Shrine, but nobody may see it.', link: 'https://en.wikipedia.org/wiki/Kusanagi_no_Tsurugi' },
    { kind: 'lantern', sign: 'Karakuri', title: 'Dolls that seem to be alive', text: 'Karakuri are dolls that move by a hidden trick. They became loved on the floats of festivals such as the Tōshōgū festival in Nagoya. A smaller kind carries a cup of tea to a guest, driven by a spring of whalebone.', link: 'https://en.wikipedia.org/wiki/Karakuri_puppet' },
  ],
  places: [{ name: 'Nagoya Castle', is: 'Begun in 1610, with copper roofs from the second level up', at: [39.6, 14.4, -7.2] }, { name: 'Chubu Electric Power Mirai Tower', is: 'The oldest TV tower in Japan, from 1954, 180 metres high', at: [-31, 15.4, -5] }, { name: 'Oasis 21', is: 'A glass roof with water on top, about 14 metres above the ground', at: [-27.6, 2.4, 6.6] }, { name: 'Nagoya City Science Museum', is: 'A planetarium 35 metres wide inside a silver globe', at: [-30.4, 5.6, 21] }, { name: 'Atsuta Shrine', is: 'Halls in the same style as Ise Shrine, with over 70 festivals a year', find: 'Atsuta Jingu, Nagoya', at: [35.4, 3, 6.5] }, { name: 'Mode Gakuen Spiral Towers', is: 'Three twisted wings with three schools, 170 metres high, from 2008', at: [11.5, 14.8, -21.4] }, { name: 'Meiko Triton', is: 'Three bridges over the port, red, white and blue, ready in 1998', find: 'Meiko Chuo Ohashi, Nagoya', at: [6, 4.4, BZ] }],
  landmarks(k) {
    const { add, slab, inside, rnd } = k;
    // more ground: the museum at the front left, the harbour at the front right, both shores of the bridges
    add(slab(40, 11, 1.6, 1.18), k.landMat, -41, -1.2, 19.6); add(slab(40, 24, 1.6, 1.15), k.landMat, -55.6, -1.2, 32); add(slab(30, 10.4, 1.6, 1.18), k.landMat, 41.6, -1.2, 19.4); add(slab(20, 24, 1.6, 1.15), k.landMat, 55.8, -1.2, 32);
    castle(k); miraiTower(k); oasis(k); museum(k); spiral(k); station(k); shrine(k); harbour(k); triton(k); ships(k);
    // the long park around the tower: lawns, a mirror of water, paths
    add(slab(13, 28, 1, 0.03), k.parkMat, -30.9, 0.01, -1.2); add(slab(3.4, 3.4, 0.3, 0.03), k.std({ color: '#d9dedc' }), -31, 0.045, -5); basinOf(k, -31, 0.05, -10.4, 1.5, 5.4); times(4, (n) => { k.box(-31, 0.1, -12.4 + n * 1.35, 0.03, 0.7, 0.03, '#eef9fd'); lathe(k, -31, 0.76, -12.4 + n * 1.35, [[0.13, 0], [0, 0.1]], '#dff2f8', undefined, 6); }); path(k, -33.4, 0.04, -1.2, 0.5, 27, undefined, '#e0e2dc');
    // old and new houses at the back, on both sides of the station and behind the castle
    const homes = []; for (const [x0, x1, z0, z1, n] of [[15, 25, -24.6, -18.4, 14], [25, 48.6, -24.6, -16.8, 24], [-37.6, -12.4, -24.8, -18, 26]]) times(n, () => { const x = mix(x0, x1, rnd()), z = mix(z0, z1, rnd()); if (!inside(x, z, 0.8) || homes.some(([a, b]) => hypot(a - x, b - z) < 1.55)) return; homes.push([x, z]); k.pick([townhouse, storehouse, familyHouse])(k, x, 0, z, 1.06, 0.95 + rnd() * 0.45); });
  },
  trees(k) {
    const { rnd, greenTree, quietTree } = k, near = (n, x0, x1, z0, z1, s, bright, skip) => times(n, () => { const x = mix(x0, x1, rnd()), z = mix(z0, z1, rnd()); if (!skip?.(x, z)) (rnd() < bright ? quietTree : greenTree)(x, 0.02, z, s + rnd() * 0.5); });
    // the forest of the shrine, dense and old
    near(170, 26.2, 47, 4.2, 16.2, 1.4, 0.2, (x, z) => (abs(x - 35.4) < 5.2 && z < 12) || abs(x - 35.4) < 1.6); for (const [x, z, s] of [[29, 8, 2.3], [41.6, 9.6, 2.5], [32.4, 13.6, 2], [39, 14.6, 2.1], [45, 6.6, 2.2], [27.6, 13, 1.9]]) camphor(k, x, 0.02, z, s);
    // cherries and pines around the castle
    times(26, (n) => { const a = (n / 26) * TAU, x = 36.2 + cos(a) * 10, z = -7.2 + sin(a) * 5.6; if (hypot((x - 39.6) / 6.6, (z + 7.2) / 5.6) < 1 || abs(x - 29.2) < 1.5) return; if (n % 3) tree(k, x, 0.52, z, 0.42, 1.2, 'round', k.pick(['#f6c9d7', '#f3b3c9', '#f9dde5']), undefined, 0.35); else pine(k, x, 0.52, z, 1.5); });
    // the boulevard park, two rows of trees, and the green beside the museum
    times(20, (n) => { const z = -14.6 + n * 1.42; if (abs(z - 15.2) < 1.4) return; quietTree(-36.2, 0.03, z, 1.2 + rnd() * 0.4); (n % 2 ? greenTree : quietTree)(-34.4, 0.03, z + 0.5, 1 + rnd() * 0.4); if (abs(z + 5) > 2.4 && z < 1) greenTree(-29.2, 0.03, z, 0.9 + rnd() * 0.4); if (z < 11) (n % 3 ? quietTree : greenTree)(-25.2 + (n % 2) * 0.5, 0.03, z, 0.9 + rnd() * 0.4); });
    near(12, -37.6, -36, 17.4, 30, 1, 0.5); near(8, -24, -22.4, 17.6, 24, 0.9, 0.5); near(12, 14.5, 25, -24.8, -17.8, 0.8, 0.4); near(22, -37, -11.8, -24.8, -17.4, 0.9, 0.4); near(16, 26, 49, -25, -16.4, 0.8, 0.4); near(8, 41.8, 48.8, 19.6, 24, 0.8, 0.5); near(8, 46.4, 49, 24, 29.4, 0.8, 0.4);
  },
  backdrop({ THREE, far, onMode }) {                       // Mount Ontake under snow in the north-east, lower hills in front of it, and the haze of the plain
    const sheet = (z, key, low0, high, f, snow, steps) => { const p = [], y = [], N = 7; for (let x = -780; x < 780; x += 6) times(N, (j) => { const u = f(x) + 5, v = f(x + (steps ? 0 : 6)) + 5, a = j / N, b = (j + 1) / N; for (const [X, Y] of [[x, u * a], [x + 6, v * a], [x + 6, v * b], [x, u * a], [x + 6, v * b], [x, u * b]]) { p.push(X, Y - 5, 0); y.push(Y - 5); } });
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(p.length), 3)); const o = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide })); o.position.z = z; far.add(o);
      onMode((mode, c, low) => { const top = new THREE.Color(c[key]), white = new THREE.Color(c.snow), q = g.attributes.color, w = new THREE.Color(); y.forEach((Y, j) => { w.copy(low).lerp(top, min(1, max(0, (Y - low0) / high))); if (snow) w.lerp(white, min(1, max(0, (Y - 44 - 5 * sin(p[j * 3] / 7) - 3 * sin(p[j * 3] / 2.9)) / 7)) * 0.95); q.setXYZ(j, w.r, w.g, w.b); }); q.needsUpdate = true; }); };
    const bump = (x, c, w) => Math.exp(-(((x - c) / w) ** 2)), wave = (x, a, s) => a * (sin(x / 57 + s) + 0.5 * sin(x / 23 + s * 3) + 0.2 * sin(x / 8 + s * 7));
    sheet(-600, 'ontake', 14, 26, (x) => 24 + wave(x, 3, 1.2) + 31 * bump(x, -20, 92) + 9 * bump(x, -46, 26) + 8 * bump(x, -4, 22) + 5 * bump(x, 24, 18) + 14 * bump(x, 260, 90), true); sheet(-580, 'hill', 6, 26, (x) => 21 + wave(x, 4.5, 2.6) + 9 * bump(x, 330, 90) + 5 * bump(x, -190, 70)); sheet(-560, 'hill2', 0, 24, (x) => 11 + wave(x, 3.4, 4.1) + 8 * bump(x, 40, 90)); let q = 5; const roofs = {}; sheet(-540, 'far', -6, 22, (x) => (roofs[round(x / 12)] ??= ((q = (q * 37) % 101), 3 + (q % 9))), false, true);
  },
  flat: {
    look: {
      day: { sky: ['#79c0e6', '#e2f1f7'], orb: '#fff6d2', ontake: '#a9c3dc', snow: '#ffffff', hill: '#9cc0c4', far: '#c5d8dd', ink: '#14324a', walls: ['#d5e6ee', '#a5c9dc', '#e2e6e2', '#b5d2d6', '#8fb8cf'], win: '#2b6f92', dim: '#00000012', ground: '#5f6b73', label: '#ffffff', plot: '#7fae5c', roof: '#4f9a86', roof2: '#3d7d6c', keep: '#fdfcf6', stone: '#9b9a90', dark: '#46525a', gold: '#eab027', tile: '#66727b', steel: '#7f929d', glass: '#86b4c8', glass2: '#a9ccd8', rib: '#f7f9f8', sand: '#e6e1d2', silver: '#c3ced4', silver2: '#a3b2ba' },
      night: { sky: ['#0f1c4a', '#5f93dc'], orb: '#eaf1ff', ontake: '#4a5f93', snow: '#a9bce4', hill: '#37507c', far: '#46608f', ink: '#eef4ff', walls: ['#22305a', '#2b4166', '#1f2a50', '#2a4a68', '#1c3a5e'], win: '#cfe8ff', dim: '#ffffff10', ground: '#121a38', label: '#eef4ff', plot: '#4f8a62', roof: '#3f8f80', roof2: '#2c6a62', keep: '#eef3ff', stone: '#5a6284', dark: '#1c2747', gold: '#ffcd4a', tile: '#4d5a7c', steel: '#8fd4ff', glass: '#3f78a4', glass2: '#5a96bd', rib: '#d5ecfb', sand: '#a9b4cf', silver: '#93abd0', silver2: '#6b84ad' },
    },
    back: (c, mode, G) => `<circle cx="${mode === 'day' ? 604 : 598}" cy="58" r="${mode === 'day' ? 25 : 18}" fill="${c.orb}"/><path fill="${c.ontake}" d="M330 ${G}V178L420 160 500 140 548 118 572 108 586 112 606 99 624 106 640 104 668 122 720 146 840 166V${G}z"/><path fill="${c.snow}" d="M520 131 548 118 572 108 586 112 606 99 624 106 640 104 668 122 694 134 676 133 664 129 652 134 640 122 628 128 614 117 604 127 590 122 574 131 560 125 546 134z"/><path fill="${c.hill}" d="M0 ${G}V170q80-22 170-8 120-26 240-4 130-18 240 6 100-14 190 4V${G}z"/>`,
    landmarks: (c, mode, G) => {
      const p = (f, d, x = '') => `<path fill="${f}" ${x}d="${d}"/>`, line = (s, w, d) => `<path fill="none" stroke="${s}" stroke-width="${w}" d="${d}"/>`;
      // each roof of the castle: y of the eaves, half width there, half width above, height
      const eave = (y, w, r, h, f = c.roof) => p(f, `M${-w - 5} ${y - 3}Q${-w + 8} ${y - 4} ${-r} ${y - h}H${r}Q${w - 8} ${y - 4} ${w + 5} ${y - 3}L${w} ${y + 1.5}H${-w}z`), wall = (y, w, h) => { let s = ''; for (let x = -w + 6; x < w - 5; x += 9) s += `M${x} ${y - h * 0.3}h4v${-h * 0.4}h-4z`; return p(c.keep, `M${-w} ${y}V${y - h}H${w}V${y}z`) + p(c.dark, s, 'opacity=".75" '); }, tip = (x, y, w, h) => p(c.roof2, `M${x - w - 3} ${y}L${x} ${y - h - 3}L${x + w + 3} ${y}z`) + p(c.keep, `M${x - w + 2} ${y}L${x} ${y - h + 2}L${x + w - 2} ${y}z`), fish = (x, s) => `<g transform="translate(${x} -190) scale(${s * 0.62} 0.62)">${p(c.gold, 'M-8 0Q-8-6-3-8 4-11 1-21L-5-28 2-25 4-32 7-25 13-27 7-20Q13-9 6 0z')}</g>`;
      const keep = `<g transform="translate(520 ${G}) scale(.98)">` + p(c.stone, 'M-74 0Q-60-22-56-50H56Q60-22 74 0z') + wall(-50, 53, 15) + eave(-63, 60, 53, 7, c.tile) + wall(-70, 53, 15) + eave(-83, 61, 40, 17) + tip(-26, -86, 15, 14) + tip(26, -86, 15, 14) + wall(-99, 39, 14) + eave(-111, 47, 31, 13) + tip(0, -113, 19, 18) + wall(-123, 30, 14) + eave(-135, 37, 24, 9) + p(c.roof2, 'M-15-138Q-7-139 0-148 7-139 15-138z') + wall(-144, 24, 15) + eave(-157, 32, 22, 10) + p(c.roof, 'M-24-166L-20-190H20L24-166z') + p(c.roof2, 'M-21-190H21V-187H-21z') + fish(-19, -1) + fish(19, 1) + '</g>';
      const small = `<g transform="translate(411 ${G})">` + p(c.stone, 'M-38 0Q-30-16-28-36H28Q30-16 38 0z') + p(c.stone, 'M24 0H56V-40H24z') + p(c.keep, 'M24-40H62V-54H24z') + wall(-36, 27, 16) + eave(-50, 33, 17, 13, c.tile) + wall(-63, 16, 12) + eave(-74, 23, 12, 8, c.tile) + p(c.tile, 'M-15-81L0-98 15-81z') + p(c.keep, 'M-9-83L0-93 9-83z') + '</g>';
      const tower = `<g transform="translate(300 ${G}) scale(.98)">` + line(c.steel, 3, 'M-27 0Q-11-34-7-92V-96M27 0Q11-34 7-92V-96M-19-20Q0-50 19-20') + line(c.steel, 1.2, 'M-14-36L10-54-10-60 8-74-8-80 7-92M14-36L-10-54 10-60-8-74 8-80-7-92M-6-108L4-122-4-126 3-140-3-144 2-158M6-108L-4-122 4-126-3-140 3-144-2-158') + line(c.steel, 1.6, 'M-6-106L-2-160M6-106L2-160') + p(c.rib, 'M-17-36H17V-44H-17z') + p(c.glass, 'M-16-37.500H16V-42H-16z') + p(c.rib, 'M-13-91H13V-107H-13z') + p(c.glass, 'M-12-93H12V-99H-12z') + p(c.steel, 'M-1-160H1V-190H-1z') + '</g>';
      const twist = (() => { let s = ''; for (let n = 0; n < 6; n++) { const y = -n * 26, a = 30 - n * 2.2, q = (u, t) => (sin(u + t * 0.33) * (30 - t * 2.2)).toFixed(1); s += p(n % 2 ? c.glass : c.glass2, `M${-a} ${y}H${a}L${a - 2.2} ${y - 26}H${2.2 - a}z`); for (const u of [-1.2, -0.4, 0.4, 1.1]) s += line(c.rib, 2.4, `M${q(u, n)} ${y}L${q(u, n + 1)} ${y - 26}`); } return s + p(c.rib, 'M-17-156L-6-170 17-156z'); })();
      const twins = `<g transform="translate(92 ${G})">` + p(c.sand, 'M-60 0V-66H60V0z') + [[-34, 176, 20], [32, 162, 18]].map(([x, h, w]) => { let s = ''; for (let y = 74; y < h - 8; y += 7) s += `M${x - w + 3} ${-y}h${2 * w - 6}v-3h-${2 * w - 6}z`; return p(c.sand, `M${x - w} -66V${-h}H${x + w}V-66z`) + p(c.glass, s) + p(c.rib, `M${x - 7} -66V${-h - 5}H${x + 7}V-66z`); }).join('') + '</g>';
      let bands = ''; for (const y of [-28, -19, -9.5, 0, 9.5, 19, 28]) { const r = Math.sqrt(36 * 36 - y * y).toFixed(1); bands += `M${-r} ${y}H${r}`; }
      const globe = `<g transform="translate(700 ${G})">` + p(c.sand, 'M-78 0V-176H-34V0z') + p(c.glass, [...Array(14)].map((_, n) => `M-73 ${-166 + n * 11}h34v5h-34z`).join('')) + p(c.plot, 'M-73-160h9V0h-9z') + p(c.silver2, 'M34 0V-146H76V0z') + p(c.glass2, [...Array(12)].map((_, n) => `M39 ${-136 + n * 11}h32v5h-32z`).join('')) + p(c.dark, 'M-34-86H34V-100H-34z') + `<circle cy="-128" r="36" fill="${c.silver}"/>` + p(c.silver2, 'M12-162A36 36 0 0 1 0-92 52 52 0 0 0 12-162z', 'opacity=".55" ') + `<g transform="translate(0 -128)">${line(c.rib, 0.9, bands)}</g></g>`;
      return twins + `<g transform="translate(206 ${G})">${twist}</g>` + tower + small + keep + globe;
    },
    line: { body: '#dfe5e8', stripe: '#f2b81f', glass: '#26333f' },
  },
};
