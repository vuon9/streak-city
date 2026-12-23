// Suzhou: Tiger Hill with its leaning pagoda, the Humble Administrator's Garden, Suzhou Museum, North Temple Pagoda, Pan Gate with Wumen Bridge and Ruiguang Pagoda, Baodai Bridge, Pingjiang canal, Jinji Lake with the Gate to the East, the tallest tower and the Ferris wheel.
import { bamboo, flats, gable, hip, lathe, lit, parasol, path, piers, podium, rock, row, slabs, strips, tree, water, willow } from '../parts.js';
const TAU = 6.28319, { sin, cos, abs, max, min, round, sqrt, sign, PI } = Math, WHITE = '#f5f6f3', INK = '#3a4753', SLATE = '#506371', GREY = '#727d84', STONE = '#bfc2bc', PALE = '#d9dad4', WOOD = '#6d4a38', DARK = '#453631', GLASS = '#5a7787', LIT = '#ffdf9f', GREEN = '#78a662', ROAD = '#646d75';
const LEAF = ['#4f8a55', '#5d9a5c', '#46804f', '#6ba363'], WILLOW = ['#8fb766', '#9cc070', '#84ad60'], LOTUS = ['#5c9f68', '#76b272', '#4d9062'], PLASTER = ['#f6f7f4', '#eef0ed', '#e6eaea', '#f4f2ea'];
const times = (n, f) => { for (let j = 0; j < n; j++) f(j); }, both = (f) => { f(-1); f(1); }, lerp = (p, q, t) => p.map((v, j) => v + (q[j] - v) * t), pw = (v, p) => sign(v) * abs(v) ** p;

/* ---------- small parts ---------- */
// the same drawing kit moved to X, Y, Z and turned by the angle a; i is the day everything belongs to
function at(k, X, Y, Z, i, a = 0) {
  const c = cos(a), s = sin(a), m = ([x, y, z]) => [X + x * c + z * s, Y + y, Z - x * s + z * c], own = (r, j) => { r[j] ??= i; return r; }, face4 = (f) => (A, B, C, D, ...r) => f(m(A), m(B), m(C), m(D), ...own(r, 1)), put = (f, j) => (x, y, z, ...r) => f(...m([x, y, z]), ...own(r, j)), T = { ...k, beam: (A, B, ...r) => k.beam(m(A), m(B), ...own(r, 2)) };
  for (const f of ['solid', 'glow', 'wall', 'pool', 'sign']) T[f] = face4(k[f]); for (const [f, j] of [['box', 4], ['block', 4], ['lawn', 2], ['pond', 2], ['bench', 0], ['flowers', 2], ['mast', 1], ['rounded', 5], ['greenTree', 1], ['quietTree', 1], ['beacon', 0]]) T[f] = put(k[f], j); if (!a) return T;
  const sides = (x, y, z, w, h, d, f) => { const A = x - w / 2, B = x + w / 2, C = z - d / 2, D = z + d / 2, t = y + h; for (const [p, q, u, v, l] of [[A, D, B, D, w], [B, D, B, C, d], [B, C, A, C, w], [A, C, A, D, d]]) f([p, y, q], [u, y, v], [u, t, v], [p, t, q], l); return [[A, t, D], [B, t, D], [B, t, C], [A, t, C]]; };
  T.box = (x, y, z, w, h, d, col, i) => T.solid(...sides(x, y, z, w, h, d, (p, q, u, v) => T.solid(p, q, u, v, col, i)), col, i); T.block = (x, y, z, w, h, d, col, i) => T.solid(...sides(x, y, z, w, h, d, (p, q, u, v, l) => T.wall(p, q, u, v, col, i, [0, 0, max(2, round(l / 0.17)) / 16, max(1, round(h / 0.21)) / 16])), col, i); return T;
}
const turn = (k, X, Z, a) => at(k, X, 0, Z, undefined, a);
// a round body from [radius, height] pairs with N sides
const spin = (k, x, y, z, prof, col, N) => lathe(k, x, y, z, prof, col, undefined, N);
// a lit window or door that looks to the front, its foot in the middle at x
const face = (k, x, y, z, w, h, col) => k.glow([x - w / 2, y, z], [x + w / 2, y, z], [x + w / 2, y + h, z], [x - w / 2, y + h, z], col);
// n tall windows with a wooden lattice, side by side over the width w
const lattice = (k, x, y, z, w, h, n, col = '#e2c18c', c = WOOD) => { times(n, (q) => { const X = x + ((q + 0.5) / n - 0.5) * w, a = w / n; face(k, X, y, z, a * 0.82, h, col); k.box(X, y, z + 0.006, 0.013, h, 0.01, c); }); for (const t of [0.3, 0.72]) k.box(x, y + h * t, z + 0.006, w, 0.013, 0.012, c); };
// a tiled roof on N sides with corners that sweep up; from w by d at the eaves to w2 by d2 at the top
function tier(k, x, y, z, N, [w, d], [w2, d2], h, lift, col = INK, under = WOOD) {
  const C = (n) => (N === 4 ? [[0.5, 0.5], [0.5, -0.5], [-0.5, -0.5], [-0.5, 0.5]][n % 4] : [cos(((n + 0.5) / N) * TAU) / 2, sin(((n + 0.5) / N) * TAU) / 2]), S = [[0, 0], [0.42, 0.24], [1, 1]], U = N === 4 ? [0, 0.14, 0.5, 0.86, 1] : [0, 0.5, 1];
  const at = (n, u, [t, v]) => { const [a, b] = lerp(C(n), C(n + 1), u), o = 1 + (lift / w) * 0.5 * (1 - t) ** 3 * abs(2 * u - 1) ** 4; return [x + a * (w + (w2 - w) * t) * o, y + h * v + lift * (1 - t) ** 2 * abs(2 * u - 1) ** 3, z + b * (d + (d2 - d) * t) * o]; };
  times(N, (n) => times(U.length - 1, (q) => { times(2, (s) => k.solid(at(n, U[q], S[s]), at(n, U[q + 1], S[s]), at(n, U[q + 1], S[s + 1]), at(n, U[q], S[s + 1]), col)); const g = (u) => { const p = at(n, u, S[0]); return [x + (p[0] - x) * 0.84, p[1] - h * 0.1, z + (p[2] - z) * 0.84]; }; k.solid(g(U[q]), g(U[q + 1]), at(n, U[q + 1], S[0]), at(n, U[q], S[0]), under); }));
}
// a pitched black roof whose ridge ends turn up
const ridge = (k, x, y, z, w, d, h, c, col = INK) => { gable(k, x, y, z, w, d, h, col, c); k.box(x, y + h - 0.012, z, w * 0.9, 0.035, 0.05, '#343c42'); both((s) => k.beam([x + s * w * 0.42, y + h + 0.01, z], [x + s * w * 0.51, y + h + 0.07, z], 0.035, '#343c42')); };
// a white gable wall with a round hood, the "Guanyin hood" of old houses here; it stands across x
function hood(k, x, y, z, d, e, h, c = WHITE) { const N = 8, P = (j, o) => { const v = (j / N) * 2 - 1; return [x + o, y + e + (h - e) * max(0, cos((v * PI) / 2)) ** 1.5, z + (v * d) / 2]; }; times(N, (j) => { both((s) => { const a = P(j, s * 0.03), b = P(j + 1, s * 0.03); k.solid([a[0], y, a[2]], [b[0], y, b[2]], b, a, c); }); k.beam(P(j, 0), P(j + 1, 0), 0.085, INK); }); both((s) => k.box(x, y, z + (s * d) / 2, 0.06, e, 0.012, c)); }
// a white garden wall along x with a black cap and, at g, a round moon gate of radius r
function moonWall(k, x, y, z, w, h, g, r, t = 0.07) {
  const a = x - w / 2, b = x + w / 2, N = 12, Y = y + r * 0.88; for (const [p, q] of r ? [[a, g - r], [g + r, b]] : [[a, b]]) k.box((p + q) / 2, y, z, q - p, h, t, WHITE); k.box(x, y + h, z, w + 0.04, h * 0.07 + 0.015, t * 2.2, INK);
  if (r) times(N, (j) => { const p = (n) => [g - cos((n / N) * PI) * r, sin((n / N) * PI) * r], [X, H] = p(j), [V, L] = p(j + 1); both((s) => { const Z = z + (s * t) / 2; k.solid([X, Y + H, Z], [V, Y + L, Z], [V, y + h, Z], [X, y + h, Z], WHITE); k.solid([X, y, Z], [V, y, Z], [V, max(y, Y - L), Z], [X, max(y, Y - H), Z], WHITE); }); for (const s of [-1, 1]) if (Y + s * H >= y && Y + s * L >= y) k.beam([X, Y + s * H, z], [V, Y + s * L, z], t * 1.25, GREY); });
}
// the skin of a curved tower: at(n, t, e) is point n of N at height t, e times as wide; M rows of v storeys
function skin(k, at, N, M, v, cols, { fin = 0, ring = 1, t = 0.035, c = WHITE, cap = '#cfd8db' } = {}) {
  times(M, (j) => { const a = j / M, b = (j + 1) / M; times(N, (n) => { k.wall(at(n + 1, a), at(n, a), at(n, b), at(n + 1, b), cols[n % cols.length], undefined, [n / 16, 0, (n + 1) / 16, v / 8]); if (fin && n % fin === 0) k.beam(at(n, a, 1.02), at(n, b, 1.02), t, c); if (ring && (j + 1) % ring === 0) k.beam(at(n, b, 1.015), at(n + 1, b, 1.015), t * 1.3, c); }); });
  if (cap) { let m = [0, 0, 0]; times(N, (n) => { m = m.map((q, j) => q + at(n, 1)[j] / N); }); times(N, (n) => k.solid(at(n + 1, 1), at(n, 1), m, m, cap)); }
}
// a floor plan: p 1 is an oval, smaller is closer to a rectangle
const plan = (x, z, rx, rz, N, p = 1) => (n, e = 1) => { const a = ((n % N) / N) * TAU; return [x + pw(cos(a), p) * rx * e, z + pw(sin(a), p) * rz * e]; };
// a flat plate with the outline o(n, e), such as a floor, a deck or a terrace
function plate(k, o, N, y, h, col, top = col, e = 1) { let X = 0, Z = 0; times(N, (n) => { X += o(n, e)[0] / N; Z += o(n, e)[1] / N; }); times(N, (n) => { const [a, b] = o(n, e), [c, d] = o(n + 1, e); k.solid([c, y, d], [a, y, b], [a, y + h, b], [c, y + h, d], col); k.solid([c, y + h, d], [a, y + h, b], [X, y + h, Z], [X, y + h, Z], top); }); }
// an open pavilion on N sides with a swept roof and a low railing
function ting(k, x, y, z, w, h, N = 4, c = '#7d4636', tile = INK) {
  const p = (n, r) => { const a = ((n + 0.5) / N) * TAU; return [x + cos(a) * w * r, y, z + sin(a) * w * r]; }; spin(k, x, y, z, [[w * 0.72, 0], [w * 0.72, 0.05 + w * 0.05], [0, 0.05 + w * 0.05]], STONE, N === 4 ? 12 : N);
  times(N, (n) => { const a = p(n, N === 4 ? 0.52 : 0.5), b = p(n + 1, N === 4 ? 0.52 : 0.5), u = y + 0.05 + w * 0.17; k.box(...a, w * 0.07, h * 0.6, w * 0.07, c); if (n % N !== (N === 4 ? 0 : 1)) k.beam([a[0], u, a[2]], [b[0], u, b[2]], w * 0.05, c); k.beam([a[0], y + h * 0.55, a[2]], [b[0], y + h * 0.55, b[2]], w * 0.06, c); }); tier(k, x, y + h * 0.56, z, N, [w * 1.4, w * 1.4], [0.04, 0.04], h * 0.42, w * 0.18, tile, c); spin(k, x, y + h * 0.95, z, [[w * 0.045, 0], [w * 0.06, h * 0.04], [0, h * 0.12]], GREY, 6);
}
// a rock from Lake Tai: tall, thin in the waist, full of holes
function taihu(k, x, y, z, s) { for (const [a, b, h, l] of [[0, 0, 1, 0.12], [0.2, 0.08, 0.62, -0.1], [-0.17, 0.1, 0.46, 0.06]]) { const c = h > 0.6 ? '#a9b2b4' : '#929c9f'; spin(k, x + a * s, y, z + b * s, [[0.13 * s, 0], [0.07 * s, h * s * 0.3], [0.14 * s, h * s * 0.55], [0.06 * s, h * s * 0.72], [0.12 * s, h * s * 0.88], [0, h * s]], c, 5); k.box(x + (a + l * 0.35) * s, y + h * s * 0.42, z + b * s + 0.1 * s, 0.05 * s, 0.09 * s, 0.08 * s, '#5f696d'); } }
// a shop sign that sticks out of the front, readable from two sides; X, Z is its outer corner
function board(k, X, y, Z, H) { const u = H * 0.27, q = Math.floor(k.rnd() * 8); k.sign([X - u, y, Z], [X, y, Z], [X, y + H, Z], [X - u, y + H, Z], q); k.sign([X, y, Z], [X, y, Z - u], [X, y + H, Z - u], [X, y + H, Z], q); }
// lotus leaves and flowers
function lotus(k, x, y, z, rx, rz, n, s = 1) { times(n, (j) => { const a = k.rnd() * TAU, r = sqrt(k.rnd()), X = x + cos(a) * rx * r, Z = z + sin(a) * rz * r, q = (0.05 + k.rnd() * 0.03) * s, Y = y + (0.012 + k.rnd() * 0.05) * s; spin(k, X, Y, Z, [[q, 0.012 * s], [0, 0]], k.pick(LOTUS), 6); if (j % 4 === 0) spin(k, X + q, Y + 0.03 * s, Z, [[0.012 * s, 0], [0.036 * s, 0.045 * s], [0, 0.06 * s]], k.pick(['#f09cba', '#f7c3d3', '#ffffff']), 5); }); }
// a plum tree: dark crooked branches with white and pink flowers before the leaves
function plum(k, x, y, z, s) {
  const c = k.pick([['#f6dfe6', '#ffffff'], ['#e98fab', '#f5c3d0'], ['#fbeff2', '#f2b6c6']]), b = '#54443f', m = [x + 0.06 * s, y + 0.34 * s, z]; k.beam([x, y, z], m, 0.075 * s, b);
  times(5, (n) => { const a = n * 1.26 + x * 3, r = (0.24 + k.rnd() * 0.12) * s, j = [m[0] + cos(a) * r * 0.55, m[1] + (0.14 + k.rnd() * 0.1) * s, z + sin(a) * r * 0.55], e = [m[0] + cos(a + 0.4) * r, m[1] + (0.36 + k.rnd() * 0.3) * s, z + sin(a + 0.4) * r]; k.beam(m, j, 0.045 * s, b); k.beam(j, e, 0.026 * s, b); times(6, (q) => { const p = lerp(j, e, (q + 0.6) / 6), g = (0.06 + k.rnd() * 0.035) * s; spin(k, p[0] + (k.rnd() - 0.5) * 0.1 * s, p[1] - g * 0.5, p[2] + (k.rnd() - 0.5) * 0.1 * s, [[g * 0.6, 0], [g, g * 0.7], [g * 0.5, g * 1.4]], c[q % 2], 5); }); });
}
// sweet osmanthus, the city flower: a dense round tree full of tiny golden flowers
function osmanthus(k, x, y, z, s) { const r = 0.33 * s, h = 0.95 * s; tree(k, x, y, z, r, h, 'round', k.pick(LEAF), undefined, 0.3); times(9, (n) => { const a = n * 2.4 + x, v = 0.1 + (0.8 * ((n * 5) % 9)) / 9, q = r * (0.54 + 0.49 * sin(v * PI)); k.box(x + cos(a) * q, y + h * (0.32 + 0.6 * v), z + sin(a) * q, 0.055 * s, 0.045 * s, 0.055 * s, n % 3 ? '#f1b83a' : '#f7d777'); }); }
const camphor = (k, x, y, z, s) => tree(k, x, y, z, 0.29 * s, (0.95 + k.rnd() * 0.2) * s, 'round', k.pick(LEAF));
// a green tree, or a plum tree in blossom with chance p
const grow = (k, p, x, y, z, s) => (k.rnd() < p ? k.quietTree : k.greenTree)(x, y, z, s + k.rnd() * 0.5);
// how a humpbacked deck rises: from y0 at both ends by H in the middle of the length L
const hump = (y0, H, L, p = 1.7) => (x) => y0 + H * (1 - min(1, abs((2 * x) / L)) ** p);
// a stone bridge or a wall from left to right (turned: from back to front). top(x) is its deck, arcs: [middle, radius, foot] of each opening
function bridge(k, X, Z, L, w, top, arcs, { c = STONE, deck = PALE, rail = PALE, tall = 1, base = -1.25, turned = false, r = 0.2, n = 30, gap = 0.55, ring = 0.11 } = {}) {
  const P = (x, y, v) => (turned ? [X + v, y, Z - x] : [X + x, y, Z + v]), under = (x) => { for (const [m, R, f] of arcs) if (abs(x - m) < R) return f + sqrt(R * R - (x - m) ** 2) * tall; return base; };
  const xs = [...Array.from({ length: n + 1 }, (_, j) => (j / n - 0.5) * L), ...arcs.flatMap(([m, R]) => [m - R - 1e-3, m - R + 1e-3, m + R - 1e-3, m + R + 1e-3, m - R * 0.86, m + R * 0.86, m - R * 0.45, m + R * 0.45])].sort((a, b) => a - b);
  xs.slice(1).forEach((b, j) => { const a = xs[j]; both((s) => { const v = (s * w) / 2; k.solid(P(a, under(a), v), P(b, under(b), v), P(b, top(b), v), P(a, top(a), v), c); if (r) { const V = v - s * 0.04; k.solid(P(a, top(a), V), P(b, top(b), V), P(b, top(b) + r, V), P(a, top(a) + r, V), rail); } }); k.solid(P(a, top(a), w / 2), P(b, top(b), w / 2), P(b, top(b), -w / 2), P(a, top(a), -w / 2), deck); if (under(a) > base) k.solid(P(a, under(a), w / 2), P(b, under(b), w / 2), P(b, under(b), -w / 2), P(a, under(a), -w / 2), '#a3a79f'); });
  both((s) => k.solid(P((s * L) / 2, base, -w / 2), P((s * L) / 2, base, w / 2), P((s * L) / 2, top((s * L) / 2), w / 2), P((s * L) / 2, top((s * L) / 2), -w / 2), c));
  if (ring) for (const [m, R, f] of arcs) times(10, (j) => { const q = (u) => [m - cos((u / 10) * PI) * R * 1.03, f + sin((u / 10) * PI) * R * 1.03 * tall]; both((s) => k.beam(P(...q(j), s * (w / 2 + 0.01)), P(...q(j + 1), s * (w / 2 + 0.01)), R * ring, '#e2e3dc')); });
  if (r && gap) for (let x = -L / 2; x <= L / 2 + 0.01; x += gap) both((s) => { const q = P(x, top(x), s * (w / 2 - 0.04)); k.box(...q, r * 0.36, r * 1.45, r * 0.36, '#e6e7e1'); });
}
// a hill; returns the point on it at angle a and distance t from the middle (0 to 1)
function hill(k, mat, x, y, z, rx, rz, h, seed, flat = 1) {
  const R = (a) => 1 + 0.07 * sin(3 * a + seed) + 0.05 * sin(5 * a + seed * 2), at = (a, t) => [x + cos(a) * rx * R(a) * t, y + h * min(1, (1 - t * t) ** 1.5 * flat) * (1 + 0.1 * sin(2 * a + seed) * t), z + sin(a) * rz * R(a) * t], N = 40, M = 9, p = [], ix = [];
  for (let j = 0; j <= M; j++) for (let n = 0; n <= N; n++) { p.push(...at((n / N) * TAU, j / M)); if (j && n) { const a = (j - 1) * (N + 1) + n - 1, b = a + N + 1; ix.push(a, b + 1, b, a, a + 1, b + 1); } }
  const g = new k.THREE.BufferGeometry(); g.setAttribute('position', new k.THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); k.add(g, mat).castShadow = true; return at;
}
// a brick pagoda on eight sides with wooden eaves and railings: n storeys, radius r0 to r1, H high without its spire S
function pagoda(k, X, Y, Z, { n, r0, r1, H, S, out, wall, wood, foot }) {
  const at = (m, r, y) => [X + cos(((m + 0.5) / 8) * TAU) * r, y, Z + sin(((m + 0.5) / 8) * TAU) * r], oct = (y0, y1, a, b, c, g = k.solid) => times(8, (m) => g(at(m + 1, a, y0), at(m, a, y0), at(m, b, y1), at(m + 1, b, y1), c)), sum = n - (n * (n - 1) * 0.022) / 1; let y = Y;
  oct(y, y + 0.3, foot, foot, STONE); oct(y + 0.3, y + 0.3, foot, 0, PALE); y += 0.3; const Hs = H - 0.3;
  times(n, (j) => { const r = r0 + ((r1 - r0) * j) / (n - 1), q = r0 + ((r1 - r0) * min(n - 1, j + 1)) / (n - 1), h = (Hs * (1 - j * 0.044)) / sum, e = r + out * (j ? 1 : 1.7) * (1 - j * 0.035), a = h * 0.66;
    oct(y, y + a + 0.05, r, r, wall); times(8, (m) => { const u = at(m, r + 0.012, y), v = at(m + 1, r + 0.012, y), g = (t, up) => { const p = lerp(u, v, t); return [p[0], y + up, p[2]]; }; if (m % 2) k.glow(g(0.64, h * 0.08), g(0.36, h * 0.08), g(0.36, a * 0.78), g(0.64, a * 0.78), '#f3c479'); else k.solid(g(0.66, h * 0.16), g(0.34, h * 0.16), g(0.34, a * 0.7), g(0.66, a * 0.7), wood); for (const t of [0, 0.3, 0.7]) { const p = g(t, 0); k.box(p[0], y, p[2], t ? 0.045 : 0.085, a, t ? 0.045 : 0.085, wood); } });
    if (j) { const R = r + out * 0.52; oct(y - 0.05, y, R, R, '#b9a48c'); oct(y, y, R, 0, '#a08a74'); times(8, (m) => { k.beam(at(m, R, y + h * 0.2), at(m + 1, R, y + h * 0.2), 0.035, wood); k.beam(at(m, R, y + h * 0.1), at(m + 1, R, y + h * 0.1), 0.025, wood); k.beam(at(m, R, y), at(m, R, y + h * 0.24), 0.05, wood); }); }
    else { times(8, (m) => { for (const t of [0, 0.5]) { const p = lerp(at(m, e * 0.86, y), at(m + 1, e * 0.86, y), t); k.box(p[0], y, p[2], 0.07, a, 0.07, wood); } }); }
    oct(y + a - 0.04, y + a + h * 0.06, r + 0.02, r + out * 0.5, wood); const last = j === n - 1; tier(k, X, y + a, Z, 8, [e * 2, e * 2], last ? [0.16, 0.16] : [q * 2, q * 2], last ? h * 0.95 : h * 0.33, out * 0.34, INK, wood); y += last ? a + h * 0.95 : h; });
  spin(k, X, y - 0.06, Z, [[0.16, 0], [0.2, S * 0.06], [0.08, S * 0.14], [0.06, S * 0.2]], '#8f8a6a', 8); k.box(X, y, Z, 0.055, S * 0.94, 0.055, '#7d7a63'); times(7, (j) => spin(k, X, y + S * (0.2 + j * 0.075), Z, [[0.17 - j * 0.014, 0], [0.17 - j * 0.014, S * 0.03], [0.03, S * 0.035]], '#a39a68', 8)); spin(k, X, y + S * 0.8, Z, [[0.03, 0], [0.09, S * 0.07], [0, S * 0.22]], '#c9b566', 6);
}

/* ---------- towers ---------- */
// a lakeside hotel: an oval glass tower, white bands climb around it like silk ribbon
function ribbon(k, W, h, i) {
  podium(k, 0, 0, 0, W, 0.45, '#d9dedd', i, '#f0dfb4');
  row(0, W, 1.5, (X, w, q) => { const H = h * [1, 0.8, 0.9, 0.72][q % 4] - 0.5, y0 = 0.45, N = 20, rx = min(w * 0.45, 0.68), o = plan(X, 0, rx, 0.45, N, 0.85), at = (n, t, e = 1) => { const [a, b] = o(n, e * (1 - 0.1 * t * t)); return [a, y0 + H * t * (0.94 + 0.06 * sin((n / N) * TAU + 0.6)), b]; }, M = max(3, round(H / 1.7));
    skin(k, at, N, M, max(1, round(H / M / 0.42)), ['#8fb4c4', '#a3c2ce'], { ring: 0, cap: '#c9d6d8' });
    times(2, (b) => { const st = max(18, round(H * 6)), S = (j, up, e) => { const v = ((j / st) * max(1, H / 4.4) + b / 2) * N, n = Math.floor(v), t = min(1, (j / st) * 0.95 + (up * 0.17) / H); return lerp(at(n, t, e), at(n + 1, t, e), v - n); }; times(st, (j) => { k.solid(S(j, 0, 1.1), S(j + 1, 0, 1.1), S(j + 1, 1, 1.1), S(j, 1, 1.1), WHITE); k.solid(S(j, 1, 1.1), S(j + 1, 1, 1.1), S(j + 1, 1, 0.98), S(j, 1, 0.98), '#dfe6e6'); }); });
    times(N, (n) => k.beam(at(n, 1, 1.02), at(n + 1, 1, 1.02), 0.07, WHITE)); if (h > 7) k.beacon(X, y0 + H + 0.1, 0); });
}
// flats that bend around the lake and step down at one end
function curved(k, W, h, i) {
  k.box(0, 0, 0, W, 0.12, 1.06, PALE); k.lawn(0, 0.11, 0.36, W * 0.9, 0.3); const wall = k.pick(['#e9ecea', '#dfe4e3', '#efece2']), N = W > 1.5 ? round(W / 0.8) : 3, R = W * 0.75, s = h / max(5, round(h / 0.42));
  times(N, (q) => { const u = (q + 0.5) / N, a = (u - 0.5) * 1.42, H = s * round((h * (u < 0.7 ? 1 : 0.8 - (u - 0.7) * 0.8)) / s) - 0.3, K = at(k, sin(a) * R, 0.12, 0.05 + ((1 - cos(a)) * (W > 1.5 ? 0.36 : 0.62) * R) / (0.25 * W + 0.4) - 0.16, i, (-a * 1.1) / max(1, W * 0.8)), w = W / N + 0.03; flats(K, 0, 0, 0, w, H, 0.5, i, { wall, glass: '#5f7f8e', n: round(H / s), rail: '#cfd9dc', out: 0.12 }); K.box(0, H, 0, w, 0.07, 0.62, GREY); if (u > 0.7) K.greenTree(0, H + 0.05, 0, 0.35); });
}
// two towers of flats with pitched roofs, a gate house and a garden court between them
function courtTwins(k, W, h, i) {
  const w = min(W * 0.38, 1.35), u = W / 2 - w / 2 - 0.01, c = k.pick(['#e9ebe8', '#dfe3e2', '#eae4d8']); k.box(0, 0, 0, W, 0.16, 1.06, PALE); k.lawn(0, 0.15, 0.2, W - 2 * w, 0.6); k.greenTree(0, 0.16, 0.28, 0.5);
  both((s) => { const X = s * u, H = h * (s < 0 ? 1 : 0.88), cr = min(0.8, H * 0.11), e = H - cr - 0.16, n = max(5, round(e / 0.4)), y0 = 0.16; k.box(X, y0, 0, w * 0.86, e, 0.86, c); strips(k, X, y0, -0.02, w * 0.6, e, 0.9, n, GLASS); slabs(k, X, y0, 0, w * 0.62, e, 0.9, n, WHITE, i, 0.05, 0.07); both((q) => { k.block(X + q * w * 0.4, y0, 0, w * 0.2, e + 0.12, 0.98, c); k.box(X + q * w * 0.4, y0, 0, w * 0.06, e + 0.2, 1.01, GREY); }); for (const t of [0.33, 0.67]) k.box(X, y0 + e * t, 0, w + 0.02, 0.08, 1.02, GREY);
    k.box(X, y0 + e, 0, w * 0.96, 0.07, 0.98, GREY); lit(k, X, y0 + e + 0.07, 0, w * 0.5, cr * 0.42, 0.5, '#ffe3ac'); hip(k, X, y0 + e + 0.05 + cr * 0.44, 0, w * 0.98, 0.9, cr * 0.56, SLATE); });
  const g = W - 2 * w + 0.06, Y = min(1.2, h * 0.22); k.box(0, Y, -0.1, g, 0.2, 0.5, WHITE); lit(k, 0, Y + 0.03, -0.1, g * 0.9, 0.12, 0.52, '#ffe3ac'); gable(k, 0, Y + 0.2, -0.1, g, 0.7, 0.22, SLATE, WHITE);
}
// two office slabs with slanting tops, white fins and a garden bridge
function slantTwins(k, W, h, i) {
  const p = min(1.1, h * 0.2), w = min(W * 0.4, 1.5), u = W / 2 - w / 2 - 0.02; podium(k, 0, 0, 0, W, p, '#7f98a4', i, '#dbe9ea');
  both((s) => { const X = s * u, T = h * (s < 0 ? 1 : 0.9), y0 = p, B = T * 0.84 - p, cr = T * 0.16, d = 0.78, f = max(4, round(w / 0.17)); k.block(X, y0, 0, w * 0.96, B, d, s < 0 ? '#89aebd' : '#9dbdc8'); piers(k, X, y0, 0, w * 0.92, B, d - 0.05, f, '#eef2f2', i, 0.03); for (const t of [0.3, 0.6, 1]) k.box(X, y0 + B * t - 0.06, 0, w + 0.02, 0.1, d + 0.09, WHITE);
    const A = (v, b, r = 1) => [X + s * (v - 0.5) * w * 0.96, y0 + B + cr * (1 - 0.72 * v) * r, (b * d) / 2]; both((b) => { k.glow(A(0, b, 0), A(1, b, 0), A(1, b), A(0, b), '#b9d5de'); times(f + 1, (j) => k.beam(A(j / f, b, 0), A(j / f, b), 0.03, WHITE)); k.beam(A(0, b), A(1, b), 0.07, WHITE); }); both((e) => { const v = (e + 1) / 2; k.glow(A(v, 1, 0), A(v, -1, 0), A(v, -1), A(v, 1), '#a9cad6'); k.beam(A(v, 1), A(v, -1), 0.07, WHITE); }); k.solid(A(0, 1), A(1, 1), A(1, -1), A(0, -1), '#dbe5e7'); });
  k.box(0, h * 0.56, 0, 2 * u - w * 0.9, 0.3, 0.36, '#7197a8'); k.box(0, h * 0.56 + 0.3, 0, 2 * u - w * 0.9, 0.06, 0.44, GREEN); k.beacon(-u - w * 0.4, h + 0.08, 0);
}
// a square tower that turns by an eighth as it rises, with cut corners and fine silver fins
function silk(k, W, h, i) {
  podium(k, 0, 0, 0, W, 0.6, '#cfd8da', i, '#dcebee'); row(0, W, 1.8, (X, w, q) => { const T = h * [1, 0.8, 0.9][q % 3], y0 = 0.6, H = T * 0.93 - 0.6, N = 16, M = max(5, round(H / 1.5)), rx = min(w * 0.46, 0.7) / 0.5, at = (n, t, e = 1) => { const a = (n / N) * TAU + 0.13, b = a - t * PI * 0.25, r = min(0.5, 0.41 / max(abs(cos(b)), abs(sin(b)))) * (1 - 0.16 * t * t) * e; return [X + cos(a) * r * lerp([rx], [1], t)[0], y0 + H * t, sin(a) * r]; };
    skin(k, at, N, M, max(1, round(H / M / 0.42)), ['#86adbd', '#9fc0cb', '#93b7c5'], { fin: 2, ring: 0, t: 0.026, c: '#edf2f3', cap: '#cfdadc' }); for (const t of [0.34, 0.67]) times(N, (n) => k.beam(at(n, t, 1.02), at(n + 1, t, 1.02), 0.09, WHITE)); const g = T * 0.07, C = (n, t) => { const p = at(n, 1, 1 - 0.1 * t); return [p[0], y0 + H + g * t * (0.6 + 0.4 * cos((n / N) * TAU)), p[2]]; }; times(N, (n) => { k.glow(C(n + 1, 0), C(n, 0), C(n, 1), C(n + 1, 1), n % 2 ? '#cfe6ec' : '#b5d4de'); k.beam(C(n, 1), C(n + 1, 1), 0.05, WHITE); }); k.beacon(X, y0 + H + g + 0.08, 0); });
}
// a tower of lanterns: each part leans out a little, with a garden in the gap above it
function lanterns(k, W, h, i) {
  podium(k, 0, 0, 0, W, 0.55, '#d3d9d8', i, '#f0e0b8'); row(0, W, 1.8, (X, w, q) => { const T = h * [1, 0.82, 0.92][q % 3], cr = T * 0.09, n = max(3, round(T / 1.9)), y0 = 0.55, st = (T - cr - 0.55) / n, a = min(w * 0.44, 0.66); times(n, (j) => { const Y = y0 + j * st, g = st * 0.13, sc = 1 - 0.045 * j, o = plan(X, 0, a * sc, 0.48 * sc, 12, 0.36), at = (m, t, e = 1) => { const [u, v] = o(m, e * (0.84 + 0.16 * t)); return [u, Y + (st - g) * t, v]; }; skin(k, at, 12, 1, max(2, round(st / 0.4)), j % 2 ? ['#93b3bf', '#a9c4cb'] : ['#84a8b7', '#9ab9c5'], { fin: 2, t: 0.04, c: '#e9eeed', cap: j < n - 1 ? GREEN : '#cfd8d8' }); if (j < n - 1) { lit(k, X, Y + st - g, 0, a * 1.1, g, 0.5, '#ffe6b4'); both((s) => k.greenTree(X + s * a * 0.72, Y + st - g, 0.34, min(0.3, g * 1.4))); } });
    const Y = T - cr, sc = 1 - 0.045 * n; lit(k, X, Y - st * 0.13, 0, a * sc * 1.2, st * 0.13 + cr * 0.4, 0.6 * sc, '#ffe6b4'); hip(k, X, Y + cr * 0.4, 0, a * sc * 1.6, 0.8 * sc, cr * 0.6, '#7f97a3'); k.beacon(X, T + 0.08, 0); });
}
// a crystal of eight tall triangles, its top turned against its foot, with low wings
function crystal(k, W, h, i) {
  podium(k, 0, 0, 0, W, 0.6, '#d3dadb', i, '#dcebee'); const w = min(W * 0.5, 0.86), B = h * 0.9, M = max(10, round(h / 0.7)), Q = [1, 1, -1, -1, 1], A = (n) => [Q[(n + 1) % 4] * -w, 0.6, Q[n % 4] * 0.52], C = (n, y = B, e = 1) => { const g = (n * PI) / 2; return [sin(g) * w * 0.8 * e, y, cos(g) * 0.46 * e]; }, far = (p, q) => Math.hypot(p[0] - q[0], p[2] - q[2]);
  const facet = (a, b, c, d, col) => { times(M, (j) => { const P = lerp(a, d, j / M), R = lerp(b, c, j / M), S = lerp(b, c, (j + 1) / M), T = lerp(a, d, (j + 1) / M); k.wall(P, R, S, T, col, i, [0, 0, max(1, round((far(P, R) + far(S, T)) / 0.34)) / 16, 0.125]); if (j % 2) k.beam(P, R, 0.03, '#e3ebec'); }); k.beam(b, c, 0.055, WHITE); k.beam(a, d, 0.055, WHITE); };
  times(4, (n) => { facet(A(n), A(n + 1), C(n), C(n), n % 2 ? '#86adbd' : '#93b8c6'); facet(A(n), A(n), C(n), C(n + 3), '#b4ced7'); k.solid(C(n), C(n + 1), [0, B, 0], [0, B, 0], '#c5d3d7'); times(4, (j) => { const g = (y, e, v) => lerp(C(n, y, e), C(n + 1, y, e), v / 4), p = g(B, 1, j), q = g(h, 0.7, j), r = g(h, 0.7, j + 1); k.glow(p, g(B, 1, j + 1), r, q, j % 2 ? '#d3e9ee' : '#bcd9e2'); k.beam(p, q, 0.035, WHITE); k.beam(q, r, 0.06, WHITE); }); }); k.beacon(0, h + 0.1, 0);
  if (W > 1.9) both((s) => { const u = W / 2 - w - 0.06, X = s * (w + 0.06 + u / 2), H = h * (s < 0 ? 0.4 : 0.32), D = u * 0.96; k.block(X, 0.6, 0, D, H, 0.84, '#a9c3cc'); slabs(k, X, 0.6, 0, D, H, 0.84, round(H / 0.8), WHITE); k.box(X, 0.6 + H, 0, D * 0.9, 0.06, 0.74, GREEN); });
}

// more towers around the landmarks: x, z, size, height, model, version, width
const CITY = [[30.2, -21.4, 2, 4.4, 'cocoon'], [34.4, -24.7, 1.8, 3.3, 'office', 0], [29.2, -24.9, 1.6, 3.4, 'office'], [49.8, -21.4, 1.8, 4.2, 'cocoon', 0], [53.4, -18.4, 1.8, 3.3, 'office', 0], [27.2, -14.8, 1.7, 3.6, 'office', 1], [54, -11.6, 2, 2.6, 'round', 0], [53.9, 0.4, 1.9, 2.4, 'office'], [54, 17, 2, 2.3, 'round', 0], [54, 24, 1.9, 1.6, 'twin', , 2.4], [54.2, 30, 1.8, 0.9, 'house', 1]];
const suzhou = {
  id: 'suzhou', city: 'Suzhou', country: 'China',
  signFont: '"ZCOOL QingKe HuangYou",sans-serif', fontUrl: 'https://fonts.googleapis.com/css2?family=ZCOOL+QingKe+HuangYou&display=swap', fontSample: 'JanFebMarAprMayJunJulAugSepOctNovDec0123456789月苏绣评弹汤面糕团茶馆提交合并推送',
  streetName: (name, m) => `${name} ${m + 1}月`,
  quiet: 'Plum blossom', quietLine: 'Quiet days grow a plum tree, white and pink before spring.',
  modelNames: { tree: 'Plum blossom', meadow: 'Willow canal', house: 'Canal house', garden: 'Classical garden', shop: 'Old street shop', pond: 'Water pavilion', office: 'Lake district flats', round: 'Ribbon hotel', twin: 'Courtyard towers', cocoon: 'Turning tower', sky: 'Crystal tower' },
  // wintersweet, plum blossom, new willow, spring tea, loquat, plum rain, lotus, lake teal, silk violet, osmanthus, red maple, ink
  monthColors: ['#e6cf62', '#d8708f', '#9fcb6e', '#3f9470', '#efa748', '#6b92be', '#ea90b1', '#2a9aa6', '#7d75b8', '#f0c14c', '#b2593f', '#4a647f'], darkText: [0, 2, 4, 6, 9],
  look: {
    day: { top: '#8fbcdc', low: '#eef3f3', water: '#6f9fae', land: '#c8cdd0', road: ROAD, plot: '#d5dadb', park: '#84ab72', sun: '#fffdf6', sunI: 2.45, hemi: 1.6, win: 0, neon: 0.9, hemiSky: '#ffffff', hemiGround: '#a9b6bd', glow: '#000000', quiet: '#f6cfdb', trees: '#5a8f5d', canal: '#6d9c98', h0: '#c9dae3', h1: '#aec7d3', h2: '#93b2bd', haze: '#b4c9d6' },
    night: { top: '#0f1a45', low: '#6f8fc8', water: '#26507c', land: '#5a667f', road: '#2f3956', plot: '#6e7a94', park: '#33605f', sun: '#b0c4ff', sunI: 1.2, hemi: 1.25, win: 1.35, neon: 1.5, hemiSky: '#98b0e6', hemiGround: '#414c68', glow: '#1a2744', quiet: '#cbaec8', trees: '#3a6d62', canal: '#235073', h0: '#5877b0', h1: '#47659c', h2: '#365287', haze: '#4b69a3' },
  },
  paint: PLASTER, roofs: [INK, SLATE], offices: ['#c9d6dc', '#e3e8e8', '#b7cad3'],
  // embroidery, story singing, noodles, rice cakes, tea house, commit, merge, push
  signs: [['苏绣', '#f4efe6', '#9a3a5c'], ['评弹', '#2f5f78', '#f3f1e2'], ['汤面', '#6b4636', '#ffe7b8'], ['糕团', '#f1c0cf', '#5d2340'], ['茶馆', '#2f7a5c', '#f3f7e0'], ['提交', '#2a65a8', '#fff'], ['合并', '#3f8f8f', '#fff'], ['推送', '#5a4f98', '#fff']],
  line: { body: '#f0f3f3', stripe: '#7ab73a' }, // a white metro train with the green of line 1
  density: 11080, // people per km2 in Gusu, the old city
  roads: [
    { w: 1.5, path: [[21, -9], [28, -9.4], [32.2, -14], [35.4, -21], [41, -24.6], [50, -24.8], [58.4, -24.8]] },
    { w: 1.3, path: [[52.5, -24.8], [56.2, -21.5], [56.9, -15], [56.8, 0], [56.9, 20], [56.8, 40.4]] },
    { w: 1.5, path: [[10.3, 13.6], [10.3, 18.35, 0.24]] }, { w: 1.5, path: [[10.3, 21.85, 0.24], [10.3, 26], [10.3, 34], [10.3, 40.4]] },
    { w: 1.5, path: [[-21, -11], [-30, -11], [-33.65, -11, 0.24]] }, { w: 1.5, path: [[-36.95, -11, 0.24], [-41.4, -11]] },
    { w: 1, path: [[10.3, 36.4], [20, 36.9], [30.6, 36]], paint: '#cfd0c8' }, { w: 1, path: [[51.4, 36], [56.8, 35.6]], paint: '#cfd0c8' },
  ],
  street: { blocks: { car: 1.5, taxi: 1.2, bus: 0.5, scooter: 5, bicycle: 3.5 }, ring: { car: 6, taxi: 4, bus: 4 }, people: { person: 13, parasol: 4 }, paint: { taxi: ['#2f8fa8', '#eef2f0', '#8cc3dc', '#3f9a8b'], bus: ['#3f8fb8', '#f0f3f0', '#4fa37c'] } },

  models: {
    house(k, W, h, i) { // canal house: white walls, black tiles, a wooden gallery over the water
      const c = k.pick(PLASTER), w = k.pick([WOOD, '#7d5a42', '#5f4a40']), e = h * 0.62, Z = -0.2, f = Z + 0.3; water(k, 0, 0, 0.37, 0.98, 0.24, i, STONE); k.box(0, 0, Z, 0.96, e, 0.6, c); ridge(k, 0, e, Z, 1.06, 0.84, h * 0.33, c); k.box(0, 0, f + 0.03, 1.0, 0.1, 0.16, STONE);
      k.box(0.16, e * 0.48, f + 0.06, 0.6, e * 0.46, 0.14, w); lattice(k, 0.16, e * 0.58, f + 0.135, 0.54, e * 0.3, 4, '#e2c18c', w); both((s) => k.beam([0.16 + s * 0.24, 0.1, f + 0.1], [0.16 + s * 0.24, e * 0.5, f + 0.1], 0.03, DARK)); k.box(-0.3, 0.1, f + 0.008, 0.18, e * 0.42, 0.02, DARK); face(k, -0.3, e * 0.62, f + 0.012, 0.17, e * 0.22, '#dcb784'); face(k, 0.16, 0.1, f + 0.012, 0.42, e * 0.3, '#d8b680');
      times(2, (j) => k.box(-0.3, 0, 0.27 + j * 0.05, 0.2, 0.09 - j * 0.02, 0.05, '#d3d5cf')); if (k.rnd() < 0.7) { k.box(0.16, 0.05, 0.38, 0.36, 0.045, 0.09, '#6b4b38'); k.box(0.12, 0.09, 0.38, 0.17, 0.06, 0.085, '#4f7186'); }
    },
    shop(k, W, h, i) { // Shantang Street: folding wooden doors, balconies, red lanterns under a swept black roof
      const c = k.pick(PLASTER), w = k.pick(['#7a4a38', '#6b4c3b', '#5f4238', '#8a5a40']), rf = min(0.45, h * 0.23), e = h - rf, n = max(2, round(e / 0.52)), s = e / n, Z = -0.1, f = Z + 0.36; k.box(0, 0, Z, 0.9, e, 0.7, w); both((q) => { k.box(q * 0.475, 0, Z - 0.01, 0.06, e * 1.0 - 0.02, 0.84, c); k.box(q * 0.475, e - 0.02, Z - 0.01, 0.1, 0.035, 0.88, INK); }); tier(k, 0, e + 0.01, Z, 4, [1.12, 1.08], [0.72, 0.05], rf - 0.02, 0.13, INK); k.box(0, h - 0.02, Z, 0.74, 0.05, 0.05, '#343c42');
      times(n, (j) => { const Y = j * s; if (!j) { face(k, 0, Y + 0.03, f + 0.004, 0.74, s * 0.6, LIT); times(3, (q) => k.box((q - 1) * 0.28, Y, f + 0.03, 0.045, s * 0.74, 0.05, w)); k.solid([-0.46, Y + s * 0.74, f + 0.26], [0.46, Y + s * 0.74, f + 0.26], [0.44, Y + s * 0.96, f], [-0.44, Y + s * 0.96, f], SLATE); return; }
        lattice(k, 0, Y + s * 0.26, f + 0.012, 0.8, s * 0.52, 5, '#e3bf86', w); k.box(0, Y, f + 0.08, 0.88, 0.04, 0.18, w); k.box(0, Y + s * 0.3, f + 0.16, 0.88, 0.025, 0.025, w); times(6, (q) => k.box((q / 5 - 0.5) * 0.84, Y + 0.04, f + 0.16, 0.016, s * 0.28, 0.016, w)); both((v) => k.box(0, Y + s * 0.3, Z + v * 0.19, 1.02, s * 0.36, 0.13, GLASS)); });
      times(3, (q) => { const Y = e - 0.17; spin(k, (q - 1) * 0.3, Y, f + 0.17, [[0.025, 0], [0.055, 0.04], [0.025, 0.09]], '#d8493c', 6); lit(k, (q - 1) * 0.3, Y + 0.02, f + 0.17, 0.05, 0.045, 0.05, '#ff7a5c'); }); if (k.rnd() < 0.75) board(k, 0.5, s * 1.05, f + 0.32, min(0.95, (h - s) * 0.6));
    },
    office(k, W, h, i) { // flats of the lake district: pale stone, dark frames, glass balconies, a lit roof
      const wall = k.pick(['#e6e8e5', '#dcdcd4', '#d5dcde', '#e9e2d5']), cr = min(0.8, h * 0.13), p = min(0.7, h * 0.13), e = h - cr, n = max(4, round((e - p) / 0.4)); podium(k, 0, 0, 0, 1.04, p, '#8b959a', i, '#ffe7ba'); flats(k, 0, p, -0.05, 0.96, e - p, 0.74, i, { wall, glass: GLASS, n, balcony: 0 }); flats(k, 0, p, 0.3, 0.64, e - p, 0.2, i, { wall, glass: '#6d8b99', n, rail: '#a9c6d0', out: 0.12 });
      both((q) => { k.box(q * 0.35, p, 0.02, 0.05, e - p + 0.14, 0.96, GREY); both((v) => k.box(q * 0.48, p, v * 0.4 - 0.04, 0.05, e - p, 0.07, GREY)); k.box(q * 0.31, e + 0.07, 0, 0.05, cr * 0.4, 0.6, wall); }); k.box(0, e, 0, 1.02, 0.07, 0.94, GREY); lit(k, 0, e + 0.07, 0, 0.52, cr * 0.38, 0.5, '#ffe3ac'); gable(k, 0, e + 0.05 + cr * 0.4, 0, 0.92, 0.82, cr * 0.6, SLATE, wall);
    },
    round: ribbon, twin: courtTwins, cocoon: silk, sky: crystal,
    tree(k, W, h) { k.lawn(0, 0, 0, 1.02, 1.02); plum(k, -0.04, 0, -0.02, 1.05 + k.rnd() * 0.25); if (k.rnd() < 0.5) taihu(k, 0.32, 0, 0.3, 0.34); times(6, () => k.box((k.rnd() - 0.5) * 0.8, 0.018, (k.rnd() - 0.5) * 0.8, 0.035, 0.01, 0.035, '#f6d3de')); },
    garden(k, W, h, i) { // a classical garden: a moon gate, a rock from Lake Tai, a covered walk
      k.lawn(0, 0, 0, 1.08, 1.08); path(k, 0.08, 0, 0, 0.62, 0.9, i, '#d3d5d0'); moonWall(k, 0, 0, -0.26, 1.06, 0.56, 0.1, 0.2); path(k, 0.1, 0, -0.42, 0.3, 0.2, i, '#d3d5d0'); taihu(k, 0.38, 0, 0.1, 0.62); bamboo(k, 0.4, 0, -0.4, 0.2, 0.14, 5, 0.8);
      const X = -0.38; times(4, (n) => both((s) => k.box(X + s * 0.11, 0, -0.14 + n * 0.2, 0.025, 0.36, 0.025, '#7d4636'))); k.box(X - 0.11, 0.09, 0.16, 0.02, 0.035, 0.62, '#7d4636'); gable(k, X, 0.35, 0.16, 0.38, 0.78, 0.14, INK, WHITE, i, true); lattice(k, -0.24, 0.2, -0.222, 0.16, 0.16, 2, '#8fa3a8', GREY); osmanthus(k, 0.14, 0, 0.36, 0.55);
    },
    pond(k, W, h, i) { // a pavilion in a lotus pond and a bridge with sharp turns
      k.lawn(0, 0, 0, 1.1, 1.1); k.pond(0, 0, 0.06, 0.48, 0.4); ting(k, 0.12, 0.03, -0.1, 0.32, 0.72, 6); const P = [[-0.52, 0.34], [-0.28, 0.34], [-0.28, 0.12], [-0.06, 0.12], [-0.06, -0.06]]; times(4, (n) => { const [a, b] = P[n], [c, d] = P[n + 1]; k.box((a + c) / 2, 0.085, (b + d) / 2, abs(a - c) + 0.09, 0.025, abs(b - d) + 0.09, PALE); k.box(c, 0, d, 0.04, 0.16, 0.04, GREY); });
      lotus(k, 0.16, 0.05, 0.28, 0.26, 0.13, 12); taihu(k, -0.42, 0, -0.18, 0.42); willow(k, 0.42, 0, -0.4, 0.22, min(1.5, 0.85 + h * 0.2), i, k.pick(WILLOW)); k.greenTree(-0.2, 0, -0.44, min(1.5, 0.7 + h * 0.2)); k.quietTree(-0.44, 0, 0.0, 0.5);
    },
    meadow(k, W, h, i) { // a small canal, a humpbacked bridge, a boat, willows and plum trees
      const n = round((W + 0.14) / 1.2), w = W - 0.12; k.lawn(0, 0, 0, W + 0.06, 1.1); water(k, 0, 0, 0.08, w, 0.3, i, STONE); path(k, 0, 0, 0.4, W, 0.14, i, '#d3d5d0'); const B = (n % 2 ? 0 : 0.6) - (n > 3 ? 1.2 : 0); bridge(k, B, 0.08, 0.62, 0.2, hump(0.04, 0.2, 0.62), [[0, 0.17, 0.02]], { base: 0, r: 0.06, n: 6, gap: 0, ring: 0, turned: true });
      times(n, (q) => { const X = -W / 2 + (W * (q + 0.5)) / n; willow(k, X - 0.32, 0, -0.3, 0.24, 1 + k.rnd() * 0.25, i, k.pick(WILLOW)); if (q % 2) plum(k, X + 0.3, 0, -0.34, 0.8); else k.greenTree(X + 0.3, 0, -0.4, 0.8); if (q % 2 === 0 && n > 1) { const b = X + (q ? 0.1 : -0.1); if (abs(b - B) > 0.35) { k.box(b, 0.055, 0.08, 0.38, 0.045, 0.1, '#6b4b38'); k.box(b - 0.03, 0.1, 0.08, 0.18, 0.07, 0.09, '#4f7186'); } } if (q % 2) k.bench(X, 0, -0.18); });
    },
  },
  more: {
    house: [
      (k, W, h, i) => { // an old family house: a carved brick gate, side walls with round hoods, a tree in the court
        const c = k.pick(PLASTER), e = h * 0.56, g = h * 0.44, Z = -0.2; k.box(0, 0, Z, 0.94, e, 0.5, c); gable(k, 0, e, Z, 0.92, 0.7, h * 0.36, INK, c); both((s) => hood(k, s * 0.48, 0, Z, 0.68, e * 1.08, h, c)); lattice(k, 0, e * 0.5, Z + 0.258, 0.72, e * 0.38, 6); moonWall(k, 0, 0, 0.44, 1.02, g, 0, 0); both((s) => k.box(s * 0.485, 0, 0.24, 0.06, g, 0.4, c));
        k.box(-0.12, 0, 0.45, 0.32, g * 1.2, 0.11, '#8f948f'); k.box(-0.12, 0, 0.51, 0.18, g * 0.8, 0.012, '#2f3638'); k.box(-0.12, g * 0.86, 0.512, 0.24, g * 0.2, 0.012, '#b9bdb6'); tier(k, -0.12, g * 1.2, 0.45, 4, [0.46, 0.26], [0.26, 0.02], 0.09, 0.05, INK, '#8f948f'); osmanthus(k, 0.28, 0, 0.2, h * 0.85);
      },
      (k, W, h, i) => { // a new house in the old style: white cubes, sharp grey roofs, bamboo
        const a = 0.56, b = 0.4, C = k.pick(['#66717a', '#737e85', '#5b666e']), cube = (X, Z, w, d, H, r) => { k.box(X, 0, Z, w, H, d, WHITE); k.box(X, H - 0.03, Z, w + 0.03, 0.03, d + 0.03, C); k.box(X, 0, Z, w + 0.02, 0.05, d + 0.02, C); both((s) => k.box(X + s * (w / 2 - 0.012), 0, Z + d / 2, 0.028, H, 0.014, C)); hip(k, X, H, Z, w + 0.08, d + 0.08, r, C); k.box(X, H + r * 0.42, Z, w * 0.3, r * 0.5, d * 0.26, '#a9c4cf'); };
        cube(-0.2, -0.16, a, 0.66, h * 0.7, h * 0.3); cube(0.26, -0.06, b, 0.62, h * 0.48, h * 0.24); face(k, -0.2, h * 0.4, 0.178, 0.34, h * 0.18, '#cfe0e4'); k.box(-0.2, 0.05, 0.176, 0.13, h * 0.24, 0.012, '#3f4a50'); times(6, (n) => k.box(0.13 + n * 0.05, 0.05, 0.262, 0.022, h * 0.32, 0.02, '#8a6a4e')); k.box(0, 0, 0.47, 0.94, h * 0.2, 0.04, WHITE); k.box(0, h * 0.2, 0.47, 0.96, 0.025, 0.07, C); bamboo(k, -0.38, 0, 0.33, 0.2, 0.14, 5, h * 0.72); taihu(k, 0.12, 0, 0.36, h * 0.3);
      },
    ],
    shop: [
      (k, W, h, i) => { // flats of the 1980s: painted white, a small tiled eave over every window
        const c = k.pick(['#f3f4f1', '#e9ecea', '#eeeae0']), rf = min(0.36, h * 0.18), e = h - rf, n = max(2, round(e / 0.46)), s = e / n, Z = -0.06, f = Z + 0.38; k.box(0, 0, Z, 0.98, e, 0.76, c); k.box(0, 0, Z, 1.0, s * 0.8, 0.78, '#8b959b'); ridge(k, 0, e, Z, 1.12, 1.0, rf, c); k.box(0, e - 0.05, Z, 1.02, 0.04, 0.8, GREY); k.box(-0.02, 0, f + 0.012, 0.15, s * 0.64, 0.03, '#4a555c'); gable(k, -0.02, s * 0.68, f + 0.08, 0.3, 0.24, 0.07, INK, c);
        times(n, (j) => { const Y = j * s; both((q) => { const X = q * 0.28; face(k, X, Y + s * 0.26, f + 0.016, 0.28, s * 0.44, j ? '#a9c3cf' : '#f0d9a8'); k.box(X, Y + s * 0.26, f + 0.022, 0.02, s * 0.44, 0.01, WOOD); if (j) { k.solid([X - 0.2, Y + s * 0.76, f + 0.12], [X + 0.2, Y + s * 0.76, f + 0.12], [X + 0.18, Y + s * 0.92, f], [X - 0.18, Y + s * 0.92, f], INK); k.box(X, Y + s * 0.08, f + 0.05, 0.32, 0.07, 0.1, k.rnd() < 0.5 ? '#6ba363' : WOOD); } both((v) => k.box(0, Y + s * 0.28, Z + v * 0.18, 1.01, s * 0.4, 0.15, GLASS)); }); if (j) { k.box(0, Y + s * 0.2, f + 0.02, 0.1, s * 0.6, 0.02, GREY); if (k.rnd() < 0.6) { k.box(0.54, Y + s * 0.24, Z + 0.02, 0.1, 0.16, 0.2, '#8a6a4e'); } } }); if (k.rnd() < 0.5) camphor(k, -0.4, 0, 0.44, 0.55);
      },
      (k, W, h, i) => { // a restaurant by the lake: grey brick, a glass gable, a terrace with parasols
        const c = k.pick(['#828c91', '#949c9d', '#747f86']), n = max(1, round((h - 0.5) / 0.6)), g = min(0.5, h * 0.28), s = (h - g) / n, S = '#3f4a52', Z = -0.14; times(n, (j) => { const Y = j * s, o = j % 2 ? 0.05 : -0.05, w = 0.92 - j * 0.03; if (j % 2) { lit(k, o, Y, Z, w * 0.94, s, 0.74, '#bcd6df'); piers(k, o, Y, Z, w * 0.92, s, 0.7, 4, S, i, 0.03); } else { k.box(o, Y, Z, w * 0.96, s, 0.76, c); face(k, o - w * 0.14, Y + s * 0.12, Z + 0.392, w * 0.5, s * 0.62, j ? '#bcd3da' : LIT); k.box(o + w * 0.29, Y + s * 0.12, Z + 0.386, 0.2, s * 0.62, 0.02, '#a0784f'); k.box(o, Y + s * 0.3, Z, w * 0.98, s * 0.4, 0.34, GLASS); } k.box(o, Y + s - 0.04, Z + 0.05, w, 0.05, 0.9, S); });
        gable(k, 0, h - g, Z, 0.8, 0.72, g, '#6d7a82', '#bcd6df', i, true); both((q) => k.beam([q * 0.4, h - g, 0.21], [0, h, 0.21], 0.04, S)); for (const q of [-0.26, 0.14]) parasol(k, q, 0, 0.44, k.pick(['#e9eef0', '#5f93b0', '#7fb8a4']), i, 0.13); if (k.rnd() < 0.55) board(k, 0.52, s * 0.5, 0.42, min(0.9, h * 0.42));
      },
    ],
    office: [
      (k, W, h, i) => { // offices behind a white screen like an old lattice window
        const g = k.pick(['#86abbc', '#9bbac7', '#7a9fb0']), p = min(0.6, h * 0.2), e = h * 0.95, B = e - p, m = max(3, round(B / 0.75)), s0 = B / m; podium(k, 0, 0, 0, 1.06, p, '#dfe3e3', i, '#dcebee'); k.block(0, p, -0.03, 0.92, B, 0.88, g); slabs(k, 0, p, -0.03, 0.92, B, 0.88, m, WHITE, i, 0.05, 0.06); const F = 0.48; times(m, (j) => { for (const q of [-0.315, -0.045]) both((s) => { for (const t of [0, 1]) k.beam([q + s * 0.135, p + (j + t) * s0, F], [q, p + (j + 0.5) * s0, F], 0.026, WHITE); }); }); for (const q of [-0.45, 0.09]) k.box(q, p, F, 0.035, B + 0.12, 0.05, WHITE); both((v) => k.box(0.45, p, v * 0.42 - 0.03, 0.1, B + 0.12, 0.1, '#e4e9e9')); k.box(0, e, -0.03, 0.96, 0.05, 0.9, '#cfd8d8'); k.greenTree(0.16, e + 0.04, 0.16, 0.36);
      },
      (k, W, h, i) => { // the new district of the 1990s: white tiles, a bow of blue glass, a drum on top
        const c = k.pick(['#e9ecec', '#efe8dc', '#dfe6e8']), b = k.pick(['#5a93bd', '#639bc0', '#4f98aa']), p = min(0.7, h * 0.18), T = h * 0.86 - p, n = max(3, round(T / 0.44)), s = T / n; podium(k, 0, 0, 0, 1.06, p, '#b9c0c2', i, '#ffe7ba'); k.box(0, p, -0.1, 0.98, T, 0.76, c); strips(k, 0, p, -0.1, 0.98, T, 0.62, n, '#5f7f92'); k.box(0, p, -0.1, 0.5, T, 0.79, c); both((q) => both((v) => k.box(q * 0.47, p, v * 0.35 - 0.1, 0.1, T + 0.1, 0.12, c)));
        k.rounded(0, p, 0.27, T + 0.16, 0.3, 0.25, () => 1, b, i, 1, 12); times(n, (m) => spin(k, 0, p + m * s, 0.27, [[0.32, 0], [0.32, 0.05]], WHITE, 12)); k.box(0, p + T, -0.14, 0.8, h * 0.05, 0.5, c); spin(k, 0, h * 0.91, -0.14, [[0.24, 0], [0.24, h * 0.06], [0.3, h * 0.062], [0.3, h * 0.085], [0, h * 0.09]], '#cfd8da', 12); if (h > 7) k.mast(0, h * 0.99, -0.14, 0.7);
      },
    ],
    round: [curved], twin: [slantTwins], cocoon: [lanterns],
    garden: [
      (k, W, h, i) => { // a playground on soft blue ground, a ginkgo, a flower bed
        k.lawn(0, 0, 0, 1.08, 1.08); plate(k, plan(0, 0.08, 0.48, 0.38, 16, 0.7), 16, 0, 0.03, '#7fb0c4'); const X = -0.2, Z = 0.02; both((s) => k.box(X - 0.1, 0, Z + s * 0.08, 0.03, 0.42, 0.03, '#f0c34e')); k.box(X - 0.05, 0.26, Z, 0.16, 0.03, 0.18, WHITE); k.solid([X + 0.02, 0.29, Z + 0.07], [X + 0.02, 0.29, Z - 0.07], [X + 0.28, 0.05, Z - 0.07], [X + 0.28, 0.05, Z + 0.07], '#e07a6a');
        spin(k, 0.26, 0.03, 0.2, [[0.16, 0], [0.16, 0.03], [0, 0.03]], '#e6d3a3', 12);
        tree(k, -0.36, 0, -0.38, 0.24, 1.2, 'cone', '#e3c04e', i, 0.25); camphor(k, 0.34, 0, -0.38, 0.95); k.flowers(0, 0, -0.4, 0.3, 0.14); k.bench(0, 0, 0.48);
      },
    ],
    pond: [
      (k, W, h, i) => { // a wooden deck through the reeds, herons on the shallow water
        k.lawn(0, 0, 0, 1.1, 1.1); k.pond(-0.02, 0, 0, 0.5, 0.42); times(7, (n) => k.box(-0.48 + n * 0.16, 0.1, 0.14 - sin(n * 0.7) * 0.16, 0.15, 0.03, 0.2, n % 2 ? '#a98a68' : '#b59674')); times(4, (n) => k.box(-0.4 + n * 0.26, 0, 0.2 - sin(n * 1.1) * 0.14, 0.025, 0.12, 0.025, '#7d6248')); times(18, (n) => { const a = n * 2.4, r = 0.36 + 0.1 * k.rnd(), u = cos(a) * r * 1.1, v = sin(a) * r, H = 0.2 + k.rnd() * 0.2; if (abs(v - 0.1) < 0.12) return; k.beam([u, 0, v], [u + 0.03, H, v], 0.022, n % 3 ? '#8fa862' : '#a5b56c'); k.box(u + 0.03, H, v, 0.035, 0.08, 0.03, '#e2d8bd'); });
        for (const [a, b] of [[-0.16, -0.2], [0.2, -0.16]]) { k.box(a, 0.05, b, 0.012, 0.1, 0.012, GREY); k.box(a, 0.14, b, 0.09, 0.045, 0.04, WHITE); k.beam([a + 0.04, 0.17, b], [a + 0.06, 0.25, b], 0.016, WHITE); } lotus(k, 0.1, 0.05, 0.3, 0.2, 0.08, 7); willow(k, -0.38, 0, -0.4, 0.24, min(1.5, 0.9 + h * 0.2), i, k.pick(WILLOW)); k.greenTree(0.38, 0, -0.42, 1);
      },
    ],
    tree: [(k, W, h, i) => { k.lawn(0, 0, 0, 1.02, 1.02); osmanthus(k, -0.04, 0, -0.04, 1.05 + k.rnd() * 0.25); times(6, () => k.box((k.rnd() - 0.5) * 0.8, 0.018, (k.rnd() - 0.5) * 0.8, 0.035, 0.01, 0.035, '#f1b83a')); }],
    meadow: [
      (k, W, h, i) => { // water fields: lotus and water chestnut, mulberry trees for the silkworms
        const n = round((W + 0.14) / 1.2), w = W / n; k.lawn(0, 0, 0, W + 0.06, 1.1); times(n, (q) => { const X = -W / 2 + w * (q + 0.5); water(k, X, 0, 0.18, w - 0.2, 0.56, i, '#8aa870'); if (q % 2) times(5, (j) => times(3, (m) => both((s) => { const u = X + (j - 2) * 0.18, v = 0.01 + m * 0.17; k.beam([u, 0.05, v], [u + s * 0.05, 0.2, v], 0.024, s > 0 ? '#7fae5c' : '#6a9c50'); }))); else lotus(k, X, 0.056, 0.18, 0.4, 0.22, 10); times(3, (j) => { const u = X + (j - 1) * 0.36; k.box(u, 0, -0.34, 0.06, 0.36, 0.06, '#7a6350'); spin(k, u, 0.3, -0.34, [[0.08, 0], [0.17, 0.1], [0.13, 0.24], [0, 0.3]], j % 2 ? '#6fa850' : '#7db35a', 7); }); });
      },
    ],
    corner: [
      (k) => { k.lawn(0, 0, 0, 1.2, 1.2); path(k, 0, 0, 0.06, 0.86, 0.7, undefined, '#d3d5d0'); spin(k, 0.1, 0, 0.1, [[0.15, 0], [0.13, 0.17], [0.16, 0.19], [0.1, 0.19], [0.1, 0.08], [0, 0.08]], '#aab0ac', 8); k.box(0.32, 0, 0.2, 0.09, 0.09, 0.09, '#7d6248'); camphor(k, -0.34, 0, -0.36, 1.1); k.bench(-0.26, 0, 0.12); },
      null, null, null, null,
    ],
  },
  tells: {     // what each model and its other versions are
    house: ['Canal house|White walls, black tiles, a gallery over the water', 'Old family house|A carved brick gate, round hooded walls, a tree in the court', 'New house, old lines|White cubes, sharp grey roofs, bamboo at the wall'],
    shop: ['Old street shop|Folding doors, wooden balconies, red lanterns', 'Old city flats|Painted white, with a tiled eave over every window', 'Lakeside restaurant|Grey brick, a glass gable, tables on the terrace'],
    office: ['Lake district flats|Pale stone, dark frames, a lantern on the roof', 'Lattice office|Glass behind a white screen like an old window', 'New district tower|White tiles and a bow of blue glass'],
    round: ['Ribbon hotel|White bands climb around an oval tower', 'Curved flats|Long balconies that bend toward the lake'],
    twin: ['Courtyard towers|Two pitched roofs over one garden gate', 'Slanted twins|White fins and tops cut at an angle'],
    cocoon: ['Turning tower|A square that turns as it climbs', 'Lantern tower|Parts that lean out, with gardens in the gaps'],
    sky: ['Crystal tower|Eight tall triangles of glass'],
    tree: ['Plum blossom|Flowers on bare branches, before the leaves', 'Sweet osmanthus|Tiny golden flowers and a scent of autumn'],
    garden: ['Classical garden|A moon gate, a tall rock and a covered walk', 'Neighbourhood square|A slide, a sand pit and a yellow ginkgo'],
    pond: ['Water pavilion|Six corners, lotus and a bridge with sharp turns', 'Reed deck|Wooden boards over shallow water, two herons'],
    meadow: ['Willow canal|A humpbacked bridge, a boat and plum trees', 'Water fields|Lotus, water chestnut and rows of mulberry'],
  },
  kerb: { // camphor trees, willows along the moat, lanterns, bus stops with tiled roofs
    light: '#ffeccb', skip: [-4.6],
    lamp(k, x, y, z) { k.box(x, y, z, 0.035, 0.94, 0.035, '#3f4a52'); k.box(x + 0.05, y + 0.9, z, 0.16, 0.025, 0.025, '#3f4a52'); lit(k, x + 0.11, y + 0.7, z, 0.085, 0.14, 0.085, '#fff1cf'); hip(k, x + 0.11, y + 0.84, z, 0.14, 0.14, 0.05, '#3f4a52'); },
    tree(k, x, y, z, s = 1) { if (s === 1) camphor(k, x, y, z, 0.95); else if (round(x * 10) % 4) willow(k, x, y, z, 0.42, 1.7, undefined, k.pick(WILLOW)); else k.quietTree(x, y, z, 1.4); },
    quay: [(k, x, y, z) => { taihu(k, x - 0.3, y, z, 0.6); k.bench(x + 0.3, y, z - 0.1); }],
    side(k, x, y, a, b, m) { const Z = a + (b - a) * (m % 2 ? 0.26 : 0.72); for (const s of [-0.3, 0, 0.3]) k.box(x, y, Z + s, 0.03, 0.46, 0.03, WOOD); lit(k, x, y + 0.2, Z + 0.15, 0.02, 0.2, 0.22, '#cfe0e4'); gable(k, x, y + 0.44, Z, 0.24, 0.86, 0.12, INK, WHITE, undefined, true); k.box(x, y, a + (b - a) * (m % 2 ? 0.74 : 0.24), 0.12, 0.09, 0.7, '#4d8550'); },
  },
  secrets: [   // stories about the city, for the person who walks there
    { kind: 'shop', sign: 'Squirrel Fish', title: 'The fish that squeals', text: 'The cook cuts the fish in a pattern of diamonds and fries it, until the meat stands up like golden fur. Then the hot sweet and sour sauce goes on, and it squeals. They say that the Qianlong Emperor came in disguise to eat it.', link: 'https://www.atlasobscura.com/articles/how-did-squirrel-shaped-fish-become-popular' },
    { kind: 'shop', sign: 'Biluochun', title: 'A tea called Scary Fragrance', text: 'A legend tells of a tea picker whose basket was full, so she tucked the last leaves into her dress. They grew warm, and the scent surprised her. The tea was called Scary Fragrance, until the Kangxi Emperor gave it a finer name: Green Snail Spring.', link: 'https://en.wikipedia.org/wiki/Biluochun' },
    { kind: 'shop', sign: 'Suzhou Noodles', title: 'Noodles cross the bridge', text: 'In a good noodle shop here the eel, the pork or the shrimps come on a dish of their own, so that the soup stays clear. You carry them over to your bowl, and that is called crossing the bridge. In winter people like a rich red soup, in summer a light white one.', link: 'https://archive.shine.cn/feature/ideal/Noodling-up-Suzhou-soup/shdaily.shtml' },
    { kind: 'plaque', sign: 'Stone Map', title: 'A map you can still use', text: 'In 1229 somebody carved a map of Suzhou into a stone three metres tall. It shows 359 bridges, and no older city map is left in China. The old town has changed so little that you can still find your way with it.', link: 'https://www.atlasobscura.com/places/map-of-pingjiang-suzhou' },
    { kind: 'plaque', sign: 'Kuai Xiang', title: 'From Suzhou to the palace', text: 'Kuai Xiang was born in 1377 in a place that is now part of Suzhou. He was only in his early thirties when the emperor told him to design the Forbidden City in Beijing. The carpenters of his home, Xiangshan, look back to him as their first master.', link: 'https://en.wikipedia.org/wiki/Kuai_Xiang' },
    { kind: 'plaque', sign: 'Lion Grove', title: 'Get lost among lions', text: 'A monk built this garden in 1342 in memory of his teacher. People see lions in the shapes of its rocks. They form a maze with 9 paths and 21 caves, on three levels.', link: 'https://en.wikipedia.org/wiki/Lion_Grove_Garden' },
    { kind: 'gem', sign: 'Kunqu', title: 'The ancestor of a hundred operas', text: 'This way of singing began in Kunshan, today a part of Suzhou, and ruled the stages of China from the 16th to the 18th century. Many other operas learned from it. In 2001 UNESCO named it a masterpiece of humanity.', link: 'https://en.wikipedia.org/wiki/Kunqu' },
    { kind: 'gem', sign: 'Su Embroidery', title: 'Thinner than a hair', text: 'A silk thread is already as thin as a hair, but the embroiderers of Suzhou split it into as many as sixteen. Some pictures look the same from the front and the back, and you cannot find a single knot.', link: 'https://en.wikipedia.org/wiki/Suzhou_embroidery' },
    { kind: 'gem', sign: 'Garden Builders', title: 'A courtyard flies to New York', text: 'A museum in New York wanted a court like the ones in Suzhou, so Suzhou sent its own people. A team of 27 put it together by hand in less than five months. The wooden parts fit into each other, a way of joining that is more than 2,000 years old.', link: 'https://en.wikipedia.org/wiki/Astor_Court_(Metropolitan_Museum_of_Art)' },
    { kind: 'lantern', sign: 'Maple Bridge', title: 'A bell at midnight', text: 'A traveller lies awake in his boat, and at midnight the bell of Hanshan Temple reaches him. Zhang Ji wrote this poem in the Tang dynasty, and children in China and Japan still read it at school. On the eve of Chinese New Year people come from far away to hear the bell.', link: 'https://en.wikipedia.org/wiki/Hanshan_Temple' },
    { kind: 'lantern', sign: 'Pingtan', title: 'A story that lasts for months', text: 'Often two people sit down with a lute and a three-stringed sanxian, and tell a story in the soft speech of Suzhou. They talk, sing and play all the parts. A long story goes on day after day, sometimes for months.', link: 'https://en.wikipedia.org/wiki/Suzhou_Pingtan' },
    { kind: 'lantern', sign: 'Sword Pond', title: '3,000 swords under the water', text: 'People believe that King Helü lies buried beside this small pond on Tiger Hill, with 3,000 swords under it. In the 1950s experts began to dig. They had to stop, because the leaning pagoda stands on the same ground.', link: 'https://en.wikipedia.org/wiki/Tiger_Hill,_Suzhou' },
  ],
  places: [
    { name: 'Tiger Hill', is: 'A brick pagoda from 961, 47 metres high, that leans by about 3 degrees', at: [-31.8, 11.6, 30] }, { name: "Humble Administrator's Garden", is: 'The largest garden in Suzhou, made by a retired official from 1513', at: [-1.4, 2.1, 25.7] }, { name: 'Suzhou Museum', is: 'By I. M. Pei, opened in 2006, white walls under grey stone roofs', at: [19.4, 3.6, 25.2] }, { name: 'North Temple Pagoda', is: 'Nine floors and 76 metres, once it had eleven floors', at: [28.4, 15.5, 4], find: '北寺塔, 苏州' }, { name: 'Pan Gate', is: 'A gate for the road and a gate for boats, built around 1351', at: [-30, 4, 2.4], find: '盘门, 苏州' }, { name: 'Gate to the East', is: 'Two towers that join at the top, 302 metres high, from 2016', at: [38.6, 16.3, -12.4], find: '东方之门, 苏州' }, { name: 'Baodai Bridge', is: 'Stone bridge with 53 arches and 317 metres, first built in 816', at: [36.4, 0.8, 36], find: '宝带桥, 苏州' },
  ],

  block: { size: [-41, 58, -27, 40], land: [] },
  landmarks(k) {
    const { THREE, add, slab, box, beam, solid, glow, rnd, pick, parkMat, onMode, scene, sail } = k, M = suzhou.models, V = suzhou.more, canal = k.water(new THREE.MeshBasicMaterial(), { scale: 2.4 }), paving = new THREE.MeshLambertMaterial({ color: '#d2d5d2' }); onMode((mode, c) => canal.color.set(c.canal));
    const lamps = [[-29.6, 5, 33.4, 12], [30.6, 4, 8, 12], [-28, 4, -2, 10]].map(([x, y, z, r]) => { const o = new THREE.PointLight('#ffc27a', 0, r, 1); o.position.set(x, y, z); scene.add(o); return o; }); onMode((mode) => lamps.forEach((o) => (o.intensity = mode === 'night' ? 10 : 0))); // warm light on the pagodas
    const put = (fn, X, Z, s, h, w = 1.06, a = 0) => k.resize(s, [0, 0], [X, Z], () => fn(a ? turn(k, 0, 0, a) : k, 0, (-1.2 * (s - 1)) / s, 0, w, h));

    // the land: the old city inside its square of canals, and the soft shore of Jinji Lake
    const curve = (p) => new THREE.SplineCurve(p.map(([x, z]) => new THREE.Vector2(x, -z))).getPoints(p.length * 6), land = (h, y, mat, line, ...rest) => { const s = new THREE.Shape(); s.setFromPoints([...(line.length ? curve(line) : []), ...rest.map(([x, z]) => new THREE.Vector2(x, -z))]); return add(new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false }).rotateX(-PI / 2), mat, 0, y, 0); };
    const bay = [[34.4, 18.4], [35.2, 12], [34.9, 4], [36.2, -3], [41, -6.6], [46, -11], [50, -14], [51.6, -9], [51, 2], [51.8, 14], [51, 26], [51.6, 40]], west = [[33.2, 21.8], [32.4, 27], [31.2, 32], [30.4, 36], [31, 40]];
    land(1.15, -1.2, parkMat, bay, [58, 40], [58, -27], [26.6, -27], [26.6, -18.4], [-33.6, -18.4], [-33.6, 18.4]); land(1.15, -1.2, parkMat, west, [-16.8, 40], [-16.8, 21.8]);
    for (const [a, b, c, d] of [[-33.6, 23.6, -27, -21.6], [-41, -37, -27, 18.4], [-41, -19.6, 21.8, 40]]) land(1.15, -1.2, parkMat, [], [a, d], [b, d], [b, c], [a, c]);
    for (const [x, z, X, Z] of [[-33.6, 18.4, 34.4, 18.4], [-41, 21.8, -19.6, 21.8], [-16.8, 21.8, 33.2, 21.8], [-19.6, 21.8, -19.6, 40], [-16.8, 21.8, -16.8, 40], [-33.6, -18.4, -33.6, 18.4], [-37, -27, -37, 18.4], [-41, 18.4, -37, 18.4], [-33.6, -18.4, 26.6, -18.4], [-33.6, -21.6, 23.6, -21.6], [-33.6, -27, -33.6, -21.6], [26.6, -27, 26.6, -18.4], [23.6, -27, 23.6, -21.6]]) box((x + X) / 2, -1.25, (z + Z) / 2, X - x + 0.3, 1.27, Z - z + 0.3, '#b7bbb5');   // stone banks
    const trail = (p, d, w, c) => { const q = curve(p); times(q.length - 1, (n) => { const f = (v) => { const a = q[max(0, v - 1)], b = q[min(q.length - 1, v + 1)], l = Math.hypot(b.x - a.x, b.y - a.y) || 1; return [q[v], (-(b.y - a.y) / l), (b.x - a.x) / l]; }, P = ([v, e, g], s) => [v.x + e * (d + s * w), -0.01, -v.y - g * (d + s * w)], a = f(n), b = f(n + 1); solid(P(a, -1), P(b, -1), P(b, 1), P(a, 1), c); }); }; trail(bay, 0.5, 0.36, '#dfe2df'); trail(west, 0.5, 0.36, '#dfe2df');

    // Tiger Hill: the leaning brick pagoda of 961, 47 m; a stair, a yellow temple gate, bare rock and the Sword Pool
    { const X = -31.6, Z = 30, at = hill(k, parkMat, X, -0.08, Z, 8, 7.2, 3, 2, 1.25), y0 = 2.95, lean = 0.062, o = (r, y, n) => [X - (y - y0) * lean + cos(((n + 0.5) / 8) * TAU) * r, y, Z + sin(((n + 0.5) / 8) * TAU) * r], oct = (a, b, y, t, c) => times(8, (n) => solid(o(a, y, n + 1), o(a, y, n), o(b, t, n), o(b, t, n + 1), c)); spin(k, X, y0 - 0.5, Z, [[1.9, 0], [1.9, 0.5], [0, 0.5]], STONE, 8); let y = y0;
      times(7, (j) => { const r = [1.2, 1.19, 1.16, 1.11, 1.04, 0.95, 0.83][j], h = [1.35, 1.2, 1.14, 1.08, 1, 0.92, 0.9][j], e = [1.19, 1.16, 1.11, 1.04, 0.95, 0.83, 0.7][j]; oct(r, r, y, y + h * 0.7, j % 2 ? '#c4a684' : '#cbae8c'); oct(r + 0.02, r + 0.02, y + h * 0.56, y + h * 0.61, '#94694c'); oct(r, r + 0.2, y + h * 0.7, y + h * 0.82, '#a98560'); oct(r + 0.2, r + 0.17, y + h * 0.82, y + h * 0.87, '#8f8067'); oct(r + 0.17, e, y + h * 0.87, y + h, '#7d8467');
        times(8, (n) => { const g = (t, v) => { const p = lerp(o(r + 0.012, y, n), o(r + 0.012, y, n + 1), t); return [p[0], y + v * h, p[2]]; }, d = n % 2 ? glow : solid, C = n % 2 ? '#d99a5c' : '#5d463a'; d(g(0.68, 0.06), g(0.32, 0.06), g(0.32, 0.4), g(0.68, 0.4), C); d(g(0.68, 0.4), g(0.32, 0.4), g(0.5, 0.52), g(0.5, 0.52), C); beam(o(r, y, n), o(r, y + h * 0.7, n), 0.09, '#a98560'); }); y += h; });
      oct(0.7, 0.12, y, y + 0.34, '#7d8467'); oct(0.12, 0.1, y + 0.34, y + 0.75, '#8f8067');
      times(13, (n) => { const t = 0.27 + n * 0.058, p = at(PI / 2 - 0.25, t); box(p[0], p[1] - 0.2, p[2], 1, 0.34, 0.5, PALE); }); { const p = at(PI / 2 - 0.25, 1), G = [p[0], p[2] + 0.35]; box(G[0], -0.05, G[1], 2.6, 1.15, 0.8, '#d9b660'); box(G[0], -0.05, G[1], 0.66, 0.8, 0.84, '#5a3a30'); both((s) => box(G[0] + s * 0.85, 0.3, G[1], 0.34, 0.34, 0.83, '#8c5a3c')); tier(k, G[0], 1.08, G[1], 4, [3.2, 1.5], [2.2, 0.06], 0.6, 0.24); }
      { const p = at(0.62, 0.72); for (const [a, b, s] of [[-1, -0.3, 0.9], [1, -0.4, 1], [0, -0.9, 1.1]]) rock(k, p[0] + a, p[1] - 0.45, p[2] + b, s, -1, '#a08c80'); spin(k, p[0], p[1] - 0.6, p[2] + 0.25, [[1.1, 0], [1, 0.62], [0, 0.62]], '#b39f92'); k.pond(p[0], p[1] + 0.05, p[2] + 0.2, 0.6, 0.34); }
      times(120, () => { const a = rnd() * TAU, t = 0.36 + sqrt(rnd()) * 0.6, p = at(a, t); if (p[0] < -40.4 || (abs(a - PI / 2 + 0.25) < 0.2 && t > 0.2) || (abs(a - 0.62) < 0.32 && t > 0.45) || p[2] > 39.3) return; grow(k, 0.12, p[0], p[1] - 0.05, p[2], 0.8); }); }

    // Pan Gate: a gate for boats and a gate for people side by side; Wumen Bridge; Ruiguang Pagoda, seven storeys
    { const Z = 2, c = '#99a2a3', X = -32.2; bridge(k, X, Z, 14.6, 1.6, () => 1.75, [[-3.1, 1.02, -0.2], [2.2, 0.62, 0.35]], { c, deck: '#a9b0ae', r: 0, n: 14, base: -1.2, ring: 0.16 }); times(24, (n) => both((s) => box(X - 7.05 + n * 0.612, 1.74, Z + s * 0.7, 0.34, 0.26, 0.18, c)));
      const T = X + 2.2; box(T, 1.75, Z, 3.3, 0.12, 1.3, STONE); box(T, 1.87, Z, 2.4, 0.66, 0.8, '#e8e4da'); lattice(k, T, 1.93, Z + 0.415, 2.1, 0.5, 7); times(6, (n) => both((s) => box(T + (n / 5 - 0.5) * 2.9, 1.87, Z + s * 0.52, 0.08, 0.66, 0.08, '#7d4636'))); tier(k, T, 2.52, Z, 4, [3.7, 1.8], [2.3, 0.8], 0.34, 0.26); box(T, 2.8, Z, 2, 0.34, 0.6, '#7d4636'); tier(k, T, 3.14, Z, 4, [2.9, 1.45], [1.9, 0.06], 0.52, 0.26); k.lawn(-28.6, -0.02, 4.6, 6, 0.6); path(k, T, -0.03, 6.6, 1, 7.6, -1, PALE);
      bridge(k, -35.3, 9.6, 6.4, 1.3, hump(0.02, 1.35, 6.4, 1.3), [[0, 1.42, -0.95]], { n: 34, tall: 1.1, r: 0.22 });
      pagoda(k, -28.4, -0.05, -4.2, { n: 7, r0: 0.95, r1: 0.62, H: 7.7, S: 1.7, out: 0.5, wall: '#e0c08a', wood: '#8a4a38', foot: 2 }); }

    // North Temple Pagoda, 76 m: nine storeys on eight sides; a yellow temple hall in front
    { const X = 28.4, Z = 4; add(slab(7.4, 13.6, 0.4, 0.05), paving, X, -0.01, 5.6); pagoda(k, X, 0.04, Z, { n: 9, r0: 1.38, r1: 0.86, H: 12, S: 2.5, out: 0.68, wall: '#efe9dc', wood: '#84483a', foot: 2.9 }); tier(k, X, 0.96, Z, 8, [5.4, 5.4], [3, 3], 0.44, 0.3); times(16, (n) => { const a = (n / 16) * TAU; box(X + cos(a) * 2.5, 0.34, Z + sin(a) * 2.5, 0.08, 0.66, 0.08, '#84483a'); });
      box(X, 0.04, 9.9, 4, 0.22, 2, STONE); box(X, 0.26, 9.9, 3.3, 1, 1.3, '#d9b660'); lattice(k, X, 0.36, 10.57, 2.5, 0.72, 7); times(6, (n) => box(X + (n / 5 - 0.5) * 3.5, 0.26, 10.86, 0.1, 1, 0.1, '#84483a')); tier(k, X, 1.22, 9.95, 4, [4.8, 2.9], [2.9, 0.08], 1, 0.4); for (const [z, a] of [[12.3, 0], [-1, 1]]) moonWall(k, X, 0, z, 7.3, 0.62, X, a ? 0 : 0.42, 0.1); }

    // the Humble Administrator's Garden: a pond with islands, halls and pavilions around it
    { const X = -2.6, Z = 31, g = at(k, X, 0, Z), { box } = g, outline = (e) => new THREE.Shape(new THREE.SplineCurve([[-8.6, -1.6], [-6, -3.1], [-3, -2.2], [0, -3], [3.4, -2.9], [6.6, -3.6], [8.8, -1], [7.8, 1.6], [8.4, 3.8], [5.4, 4.6], [2.4, 3.6], [-1, 4.8], [-4.4, 4], [-7, 5], [-9, 2.6], [-8.6, -1.6]].map(([x, z]) => new THREE.Vector2(x * e, -z * (e * 1.5 - 0.5)))).getPoints(80));
      for (const [e, m, y] of [[1.045, paving, -0.05], [1, canal, -0.02]]) add(new THREE.ExtrudeGeometry(outline(e), { depth: 0.06, bevelEnabled: false }).rotateX(-PI / 2), m, X, y, Z);
      for (const [x, z, L, t, r] of [[0, -8, 22.6, 0, 0], [0, 8, 22.6, 0, 0.44], [-11.3, 0, 16, PI / 2, 0], [11.3, 0, 16, PI / 2, 0.4]]) moonWall(turn(g, x, z, t), 0, -0.04, 0, L, 0.72, 0, r, 0.1);
      for (const [x, z, w, d, n] of [[-2.6, 0.7, 2, 1.15, 6], [2.6, 0.4, 1.5, 0.95, 4]]) { plate(g, plan(x, z, w, d, 14), 14, 0, 0.2, '#a3aaa4', '#84ab72'); spin(g, x, 0.2, z, [[w * 0.6, 0], [w * 0.3, 0.22], [0, 0.22]], '#84ab72'); ting(g, x, 0.4, z, 0.9, 1.45, n); }
      for (const [x, z, w, d, h] of [[1.2, -5.3, 3.6, 1.7, 0.95], [-5.6, -5.7, 2.2, 1.2, 0.8], [7.4, -5.7, 2, 1.2, 0.8]]) { const m = round(w / 0.7), f = z + d / 2; box(x, -0.04, z, w + 0.7, 0.16, d + 0.8, STONE); box(x, 0.12, z, w, h, d, '#efeee8'); lattice(g, x, 0.16, f + 0.015, w * 0.94, h * 0.8, m * 2); times(m + 1, (n) => box(x + (n / m - 0.5) * (w + 0.3), 0.12, f + 0.3, 0.07, h, 0.07, '#7d4636')); tier(g, x, 0.08 + h, z + 0.05, 4, [w + 1.1, d + 1.2], [w * 0.66, 0.06], h * 0.8, 0.28); }
      for (const P of [[[-9.1, 1.9], [-7.6, 1.9], [-6.9, 0.9], [-5.6, 1.2], [-4.5, 0.8]], [[-0.7, 0.8], [0.2, 0.2], [1.2, 0.5]], [[4, 0.6], [5.2, 1.4], [6.3, 0.9], [8.2, 1.2]]]) times(P.length - 1, (n) => { const [x, z] = P[n], [u, v] = P[n + 1], K = turn(g, (x + u) / 2, (z + v) / 2, -Math.atan2(v - z, u - x)), L = Math.hypot(u - x, v - z); K.box(0, 0.16, 0, L + 0.2, 0.06, 0.4, PALE); both((s) => { K.box(0, 0.32, s * 0.18, L + 0.1, 0.035, 0.03, GREY); times(4, (q) => K.box((q / 3 - 0.5) * L, 0, s * 0.18, 0.045, 0.36, 0.045, GREY)); }); });
      // a covered bridge with red railings, a pavilion with four round openings
      { const K = turn(g, -6.7, -1.7, 0.35), t = hump(0.14, 0.26, 2.6); bridge(K, 0, 0, 2.6, 0.6, t, [], { r: 0, n: 8, base: 0.1 }); times(6, (n) => both((s) => { const x = n * 0.46 - 1.15; K.box(x, t(x), s * 0.25, 0.045, 0.72, 0.045, '#9a4a3a'); if (n < 5) K.beam([x, t(x) + 0.2, s * 0.25], [x + 0.46, t(x + 0.46) + 0.2, s * 0.25], 0.035, '#9a4a3a'); })); gable(K, 0, 0.98, 0, 2.7, 0.95, 0.3, INK, WHITE); }
      box(8.9, -0.04, -0.4, 2, 0.14, 2, STONE); times(4, (n) => { const K = turn(g, 8.9, -0.4, n * PI / 2); moonWall(K, 0, 0.1, 0.55, 1.1, 0.95, 0, 0.4); K.box(0.82, 0.1, 0.82, 0.06, 0.95, 0.06, '#7d4636'); }); tier(g, 8.9, 1, -0.4, 4, [2.5, 2.5], [0.05, 0.05], 0.85, 0.32);
      for (const [x, z, w, d, n] of [[-6.4, 3.5, 1.6, 0.7, 22], [2.4, 2.6, 1.8, 0.55, 22], [5.6, -2, 1.5, 0.7, 18], [-1, -1.6, 1.4, 0.5, 14]]) lotus(g, x, 0.04, z, w, d, n, 2.6); for (const [x, z, s] of [[-9.6, 4.6, 1.5], [-3.4, 5.9, 1.3], [9.6, 4.6, 1.7], [4.4, -4.2, 1.2]]) { taihu(g, x, -0.04, z, s); taihu(g, x + 0.5 * s, -0.04, z + 0.1, s * 0.6); }
      times(46, (n) => { const t = (n / 46) * TAU, x = cos(t) * 10.4, z = sin(t) * (6.6 + (n % 2) * 0.5); if (abs(x) < 0.8 || (abs(x) < 6.5 && z < 0)) return; n % 6 === 1 ? willow(g, x, -0.05, z, 0.55, 1.9, -1, pick(WILLOW)) : n % 6 === 4 ? bamboo(g, x, -0.05, z, 0.5, 0.4, 7, 1.4) : grow(g, 0.25, x, -0.05, z, 0.7); }); for (const [x, z] of [[-3.8, 0.5], [-1.5, 1.1], [3.5, 0.2]]) g.greenTree(x, 0.2, z, 0.9); }

    // Suzhou Museum: white walls, grey roofs in sharp angles, a mountain of sliced rock against a white wall
    { const C = '#69747b', R = '#838d93', Y = -0.04, g = at(k, 19.4, 0, 0), { box, solid, beam } = g, wing = (x, z, w, d, h) => { box(x, Y, z, w, h, d, WHITE); box(x, Y, z, w + 0.03, 0.12, d + 0.03, C); box(x, Y + h - 0.07, z, w + 0.05, 0.08, d + 0.05, C); both((s) => box(x + s * (w / 2 - 0.03), Y, z + d / 2 + 0.01, 0.07, h, 0.02, C)); const t = Y + h, a = 0.62; hip(g, x, t, z, w + 0.1, d + 0.1, h * 0.3, R); box(x, t, z, w * a, h * 0.32, d * a, WHITE); hip(g, x, t + h * 0.32, z, w * a + 0.1, d * a + 0.1, h * 0.34, R); lit(g, x, t + h * 0.42, z, w * 0.2, h * 0.16, d * 0.2, '#cfe3ea'); };
      for (const v of [[-5.6, 25.4, 3, 3, 1.25], [-2.9, 24.9, 2.2, 2, 0.95], [5.4, 25.4, 3, 3, 1.25], [2.9, 24.9, 2.2, 2, 0.95], [5.7, 29, 2.3, 3.4, 0.95], [-6.1, 28.4, 1.9, 2.4, 0.9]]) wing(...v); for (const x of [-5.6, 5.4]) { box(x, 0.3, 26.915, 0.62, 0.62, 0.02, C); face(g, x, 0.36, 26.935, 0.5, 0.5, '#d6e6ea'); }
      spin(g, 0, Y, 25.2, [[1.75, 0], [1.75, 1.5]], WHITE, 8); spin(g, 0, Y + 1.42, 25.2, [[1.82, 0], [1.82, 0.1], [1.2, 0.6]], R, 8); spin(g, 0, Y + 1.9, 25.2, [[1.22, 0], [1.22, 0.5]], WHITE, 8); times(4, (n) => { const p = (m, r, y) => [cos((m / 8) * TAU) * r, y, 25.2 + sin((m / 8) * TAU) * r]; for (const [m, c] of [[n * 2, '#c6dbe3'], [n * 2 + 1, R]]) solid(p(m + 1, 1.3, 2.36), p(m, 1.3, 2.36), [0, 3.35, 25.2], [0, 3.35, 25.2], c); }); lit(g, 0, 0.02, 26.55, 1.5, 1.05, 0.5, '#d6e6ea'); for (const x of [-0.8, -0.27, 0.27, 0.8]) box(x, 0, 26.82, 0.05, 1.12, 0.05, C); box(0, 1.1, 26.6, 1.9, 0.07, 0.66, C);
      add(slab(10.8, 6.2, 0.3, 0.05), paving, 19.2, -0.045, 30.9); add(slab(9.6, 4.9, 0.2, 0.05), canal, 19.2, -0.01, 31.2); box(0.9, 0.06, 31.2, 0.5, 0.07, 5, PALE); ting(g, 2.9, 0, 32, 1.3, 1.5, 8, C, '#a9bcc4');
      box(-2.9, -0.04, 28.4, 4.4, 1.2, 0.12, WHITE); box(-2.9, 1.16, 28.4, 4.5, 0.06, 0.2, C); times(11, (n) => { const x = -4.7 + n * 0.36, h = [0.3, 0.45, 0.7, 0.52, 0.85, 1, 0.66, 0.5, 0.72, 0.4, 0.28][n], z = 28.95 + (n % 3) * 0.13, c = ['#b7a894', '#9aa09f', '#a89f92'][n % 3], p = [[x - 0.36, 0], [x - 0.1, h * 0.92], [x + 0.08, h], [x + 0.36, 0]].map((v) => [...v, z]); solid(p[0], p[3], p[2], p[1], c); times(3, (j) => beam(p[j], p[j + 1], 0.08, c)); }); bamboo(g, 5.8, -0.05, 32.3, 1.6, 2.4, 16, 1.6); }

    // Pingjiang canal: houses with their feet in the water; more old houses along the moat
    const old = [M.shop, V.house[0], V.shop[0]];
    [23.7, 28.6, 30.9, 33.2, 37.7].forEach((z, n) => both((s) => { const v = (n * 2 + (s > 0)) % 3; put(old[v], -18.2 + s * 2.65, z, 2.1, [0.72, 0.9, 0.86][v], 1.06, (-s * PI) / 2); })); for (const z of [26.6, 35.4]) bridge(k, -18.2, z, 4.6, 1.1, hump(0.02, 0.85, 4.6), [[0, 0.98, -0.75]], { r: 0.2 }); bridge(k, -4.6, 20.1, 5, 1.2, hump(0.02, 0.9, 5), [[0, 1.12, -0.85]], { turned: true }); bridge(k, -8, -20, 4.6, 1.2, hump(0.02, 0.85, 4.6), [[0, 1, -0.8]], { turned: true });
    [[-38.2, 15.4, 1], [-38.2, 5.6, 1], [-38.2, -3.6, 1], [-38.2, -7.4, 1], [-38.2, -15.4, 1], [-32.4, 14.4, -1], [-32.4, -14.6, -1]].forEach(([x, z, s], n) => put(old[n % 3], x, z, 2.1, 0.8, 1.06, (s * PI) / 2)); [[20.1, [[10.3]], false], [-11, [[-35.3]], true]].forEach(([z, [[x]], side]) => bridge(k, x, z, 3.7, 1.8, () => 0.335, [[0, 1.1, -0.98]], { turned: !side, deck: ROAD, tall: 0.95, r: 0.24, n: 6 }));

    // Baodai Bridge: 53 stone arches in one long line, three of them higher for the boats
    { const L = 20.8, st = 0.366, big = [15, 16, 17], at = (n) => (n - 26) * st + (n > 16 ? 0.24 : n < 16 ? -0.24 : 0), m = at(16), top = (x) => -0.36 + 0.72 * max(0, cos(min(1, abs(x - m) / 2.3) * PI * 0.5)) ** 1.6 + 0.4 * max(0, (abs(x) - L / 2 + 1.2) / 1.2); bridge(k, 41, 36, L, 1, top, Array.from({ length: 53 }, (_, n) => (big.includes(n) ? [at(n), n === 16 ? 0.29 : 0.24, -0.78] : [at(n), 0.145, -0.98])), { c: '#c4c6bf', r: 0.1, n: 60, gap: 0, tall: 1.5, ring: 0.16 }); both((s) => { spin(k, 41 + s * 10.2, -0.05, 36.95, [[0.3, 0], [0.24, 0.7], [0.34, 0.76], [0.16, 0.9], [0.24, 1.3], [0, 1.9]], '#b3b7b0', 8); }); }

    // the Gate to the East, 302 m: two towers that become one at the top
    { const K = turn(k, 38.6, -12.4, 0.5), H = 15.9, R = 26, T = 0.77, D = (t) => 1.02 - 0.2 * t, O = (t) => (3.25 - 0.5 * t) * (t > 0.84 ? 1 - 0.34 * ((t - 0.84) / 0.16) ** 2.4 : 1), I = (t) => (t < T ? 1.16 * (1 - (t / T) ** 2.6) ** 0.62 : 0), g = ['#8fb2c2', '#a6c3ce', '#9abac8'], W = (e, [a, b, c, d], n, w) => K.wall(...(e > 0 ? [a, b, c, d] : [b, a, d, c]), g[n % 3], -1, [0, 0, w / 16, 3 / 16]);
      times(R, (j) => { const a = j / R, b = (j + 1) / R, y = H * a, t = H * b; both((s) => times(5, (q) => { const p = (f, u) => s * (I(u) + (O(u) - I(u)) * f), l = p(q / 5, a), m = p((q + 1) / 5, a), n = p((q + 1) / 5, b), o = p(q / 5, b); both((e) => W(s * e, [[l, y, e * D(a)], [m, y, e * D(a)], [n, t, e * D(b)], [o, t, e * D(b)]], q + (e > 0), 3)); if (q === 4) W(s, [[m, y, D(a)], [m, y, -D(a)], [n, t, -D(b)], [n, t, D(b)]], 1, 10); if (!q && a < T) W(s, [[l, y, -D(a)], [l, y, D(a)], [o, t, D(b)], [o, t, -D(b)]], 0, 10); }));
        both((s) => both((e) => { K.beam([s * O(a), y, e * D(a)], [s * O(b), t, e * D(b)], 0.13, WHITE); if (a < T) K.beam([s * I(a), y, e * D(a)], [s * I(b), t, e * D(b)], 0.13, WHITE); if (j % 2) K.beam([s * I(a), y, e * (D(a) + 0.01)], [s * O(a), y, e * (D(a) + 0.01)], 0.045, '#e6eef0'); times(3, (q) => { const v = (u) => s * (I(u) + (O(u) - I(u)) * (q + 1) * 0.25); K.beam([v(a), y, e * (D(a) + 0.01)], [v(b), t, e * (D(b) + 0.01)], 0.035, '#e6eef0'); }); })); });
      K.box(0, H, 0, 2 * O(1), 0.1, 2 * D(1), WHITE); K.beacon(0, H + 0.2, 0); both((s) => { K.box(s * 2.75, -0.03, 0, 3.4, 0.72, 3, '#a9bfc8'); lit(K, s * 2.75, 0.08, 0, 3.2, 0.3, 3.03, '#dcebee'); K.box(s * 2.75, 0.69, 0, 3.5, 0.08, 3.1, WHITE); }); }
    // the tallest tower of the city, 450 m: its foot spreads out like the tail of a fish
    { const K = turn(k, 45.6, -19.6, 0.75), H = 22.6, N = 28, f = (t) => 1.42 * (1 - 0.4 * t ** 2.2) + 1.15 * max(0, 1 - t / 0.24) ** 2, at = (n, t, e = 1) => { const a = ((n % N) / N) * TAU; return [pw(cos(a), 0.62) * f(t) * e, H * t * (0.97 + 0.03 * cos(a)), pw(sin(a), 0.62) * (0.98 - 0.36 * t ** 1.6) * e]; }; skin(K, at, N, 30, 3, ['#86adbe', '#9dbfcb'], { fin: 2, ring: 5, t: 0.045 }); times(N, (n) => { const p = at(n, 1), q = at(n + 1, 1), u = (v) => [v[0] * 0.96, v[1] + 0.55 + 0.2 * v[0], v[2] * 0.9]; K.glow(q, p, u(p), u(q), '#cfe6ee'); K.beam(u(p), u(q), 0.07, WHITE); }); K.beacon(0, H + 0.9, 0); }
    // the Ferris wheel on the other shore, 120 m
    { const K = turn(k, 54, 9, -0.75), R = 2.75, Y = 3.35, p = (n, r, z) => [cos((n / 30) * TAU) * r, Y + sin((n / 30) * TAU) * r, z]; both((s) => { both((e) => K.beam([e * 1.35, 0, s * 0.75], [0, Y, s * 0.24], 0.15, WHITE)); times(30, (n) => { const a = p(n, R, s * 0.17), b = p(n + 1, R, s * 0.17), c = p(n + 1, R * 0.95, s * 0.17), d = p(n, R * 0.95, s * 0.17); K.glow(a, b, c, d, n % 2 ? '#9fd4ee' : '#d8effa'); if (n % 2) K.beam([0, Y, s * 0.2], p(n, R * 0.96, s * 0.17), 0.03, '#dbe4e8'); }); }); times(30, (n) => { const c = p(n, R + 0.17, 0); K.box(c[0], c[1] - 0.12, 0, 0.19, 0.21, 0.24, n % 3 ? '#eef3f5' : '#6fa9c9'); K.beam(p(n, R, -0.17), p(n, R, 0.17), 0.04, WHITE); }); K.box(0, Y - 0.2, 0, 0.4, 0.4, 0.62, '#c9d5da'); K.box(0, -0.04, 0, 3.4, 0.2, 2, PALE); }

    // more of the city: new towers, low white streets behind the moat, flats on the far shore
    for (const [X, Z, s, h, m, v, w] of CITY) put(v >= 0 ? V[m][v] : M[m], X, Z, s, h, w);
    times(12, (n) => { const x = -31 + n * 4.7; put([V.shop[0], V.house[0], M.shop][n % 3], x, -23.5, 1.8, [1.75, 0.95, 1.3][n % 3]); put(n % 3 === 2 ? M.office : V.shop[0], x + 2, -25.6, 1.6, n % 3 === 2 ? 2.4 : 1.9); }); for (const [x, z, n] of [[26, -5.6, 0], [28.6, -5.8, 1], [31.2, -5.6, 0], [-24.9, -13.6, 1], [-28.3, -14.2, 0], [-26.4, 14.6, 1], [-29.3, 14.8, 0]]) put(n ? V.house[0] : M.house, x, z, 1.9, 0.95);

    // boats: small ones with a long oar, canal boats with a tiled roof, a white lake ferry
    const hull = (L, w, h, c, d = '#c9b897') => { box(-0.2, -1.25, 0, L, h, w, c); const a = L / 2 - 0.2, e = -L / 2 - 0.2, y = -1.25, t = y + h; for (const [m, o] of [[a, w * 0.9], [e, -w * 0.6]]) { both((s) => solid([m, y, (s * w) / 2], [m + o * 0.7, y + h * 0.3, 0], [m + o, t + 0.08, 0], [m, t, (s * w) / 2], c)); solid([m, t, w / 2], [m + o, t + 0.08, 0], [m, t, -w / 2], [m, t, -w / 2], d); } };
    const oar = (c) => () => { hull(1.7, 0.52, 0.2, '#6b4b38'); gable(k, -0.25, -0.88, 0, 1.1, 0.56, 0.2, c); box(-0.25, -1.06, 0, 1, 0.18, 0.46, c); beam([-0.9, -0.82, 0.05], [-1.7, -1.22, 0.3], 0.04, '#b0916a'); }, tour = (c, d, roof) => () => { hull(3, 0.95, 0.3, c); box(-0.3, -0.95, 0, 2.3, 0.4, 0.74, d); lit(k, -0.3, -0.88, 0, 2.1, 0.25, 0.76, '#f3dba6'); tier(k, -0.3, -0.56, 0, 4, [2.7, 1.1], [1.8, 0.05], 0.28, 0.1, roof); };
    for (const [a, b, v, f] of [[[-31, 20.1], [31, 20.1], 0.5, tour('#5f3f34', '#7d4636')], [[-18.2, 24], [-18.2, 38.6], 0.25, oar('#4f7186')], [[-35.3, 17], [-35.3, -25], 0.4, oar('#5f86a0')], [[-30, -20], [21, -20], 0.45, tour('#4a5c66', '#e9ecea')], [[37, 31], [44, 4], 0.4, oar('#eef0ea')], [[48, 28], [40, 0], 0.7, tour('#f1f4f4', WHITE, '#6fa3bd')], [[47.4, 16], [47.6, -8], 0.5, oar('#eef0ea')]]) sail([a, b], v, f);
  },
  trees(k) {
    const { rnd } = k, near = (x, z) => [[38.6, -12.4, 4.6], [45.6, -19.6, 3.4], [54, 9, 3.4], [-28.4, -4.2, 2.9], [-30, 6.6, 1.9], [-30, 9.4, 1.5], ...CITY.map(([x, z, r]) => [x, z, r])].some(([a, b, r]) => Math.hypot(x - a, z - b) < r), scatter = (n, x0, x1, z0, z1, p = 0.16, s = 0.9) => times(n, () => { const x = x0 + rnd() * (x1 - x0), z = z0 + rnd() * (z1 - z0); if (!near(x, z)) grow(k, p, x, -0.05, z, s); });
    for (let z = -15.5; z < 14; z += 1.45) if (abs(z + 9) > 1.6) k.greenTree(24, 0, z, 0.9 + rnd() * 0.4); for (let z = 13.6; z < 18; z += 1.3) for (let x = 25; x < 34; x += 1.5) grow(k, 0.3, x + rnd() * 0.6, -0.02, z + rnd() * 0.4, 0.8); for (let x = -32; x < 25; x += 1.7) { k.greenTree(x, 0, -17.6, 0.9 + rnd() * 0.4); grow(k, 0.15, x + rnd(), -0.05, -22.2, 0.6); }
    scatter(26, 52.4, 55.6, -24, 39.4); scatter(34, 27.4, 44, -23.4, -8); scatter(10, 33, 34, -5, 16); scatter(26, -32, -24.6, -9.6, 0.4); scatter(30, -32, -24.6, 3.4, 13.2); scatter(18, -40.4, -39.4, -26, 17); scatter(14, -40, -38, -26, 17); scatter(14, 11.8, 30, 34.2, 39.4, 0.3); scatter(10, 27.6, 30, 23, 35, 0.3); scatter(16, -23, -20.5, 22.6, 39.4); scatter(20, 28, 57.5, -26.6, -26);
  },
  backdrop({ THREE, far, onMode, rnd }) { // towers in the haze, low hills in the west and a pagoda on one of them
    const sheet = (z, key, fade, draw) => { const p = []; draw((...v) => { for (const j of [0, 1, 2, 0, 2, 3]) p.push(v[j * 2], v[j * 2 + 1], 0); }); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(p.length), 3)); const o = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide })); o.position.z = z; far.add(o);
      onMode((mode, c, low) => { const a = g.attributes.color, q = g.attributes.position, top = new THREE.Color(c[key]); for (let j = 0; j < a.count; j++) { const t = low.clone().lerp(top, min(1, max(0, (q.getY(j) - fade[0]) / fade[1])) ** 1.2); a.setXYZ(j, t.r, t.g, t.b); } a.needsUpdate = true; }); };
    const bump = (x, c, w) => Math.exp(-(((x - c) / w) ** 2)), ridge = (f) => (q) => { for (let x = -780; x < 780; x += 6) q(x, -5, x + 6, -5, x + 6, f(x + 6), x, f(x)); }, low = (x) => 5 + 2 * sin(x / 40) + 19 * bump(x, 10, 66) + 13 * bump(x, -100, 60) + 10 * bump(x, 110, 50) + 8 * bump(x, 330, 90);
    sheet(-590, 'h0', [4, 30], ridge((x) => 11 + 3 * sin(x / 47) + 21 * bump(x, -50, 90) + 14 * bump(x, 90, 70) + 9 * bump(x, 300, 120))); const city = (n, x0, w, h, seed) => (q) => times(n, (j) => { const x = x0 + (w * (j + rnd() * 0.7)) / n, H = 10 + h * bump(j / n, seed, 0.3) * (0.5 + 0.5 * rnd()), a = 3 + rnd() * 4; q(x - a, -5, x + a, -5, x + a, H, x - a, H); if (j % 3) q(x - a * 0.7, H, x + a * 0.7, H, x + a * 0.4, H + 4, x - a * 0.4, H + 4); });
    sheet(-575, 'haze', [4, 34], city(44, 100, 400, 46, 0.42)); sheet(-565, 'h1', [0, 26], ridge(low)); sheet(-563, 'h2', [0, 20], (q) => times(7, (j) => { const y = low(10) - 1 + j * 2.1, w = 2.6 - j * 0.16; q(10 - w, y, 10 + w, y, 10 + w, y + 1.6, 10 - w, y + 1.6); q(8.7 - w, y + 1.4, 11.3 + w, y + 1.4, 10 + w, y + 2.2, 10 - w, y + 2.2); })); 
  },

  // the flat README picture, 840 wide, ground line at y = G
  flat: {
    look: {
      day: { sky: ['#93bfdd', '#eef3f3'], orb: '#fff8d8', h0: '#c3d6df', h1: '#a3c0c9', far: '#cdd9de', ink: '#173a4d', walls: ['#e6ebec', '#d8dfe2', '#b4ccd6', '#c9d6da', '#eeeeea'], win: '#3f7288', dim: '#00000012', ground: '#56727e', label: '#ffffff', plot: '#f0b9ca', tile: '#424c53', white: '#f7f8f6', line: '#6d7880', brick: '#c9aa86', brick2: '#94724f', wood: '#8a4b3b', stone: '#c3c7c1', glass: '#8fb5c6', rib: '#f0f6f7', pane: '#f3d9a4', water: '#7fabb8', leaf: '#7fa97a' },
      night: { sky: ['#0f1a45', '#6f8fc8'], orb: '#eef4ff', h0: '#4a69a2', h1: '#355187', far: '#3f5c95', ink: '#eef4fb', walls: ['#24406a', '#2f3f68', '#1f4a70', '#2b3868', '#2d4d72'], win: '#d2ecf8', dim: '#ffffff10', ground: '#152b4c', label: '#eef4fb', plot: '#cf9fbf', tile: '#232c3f', white: '#aebfda', line: '#5f7196', brick: '#e0a462', brick2: '#94613c', wood: '#a5553f', stone: '#8c9cb8', glass: '#4d86ac', rib: '#cfeaf5', pane: '#ffe2a0', water: '#2d5c88', leaf: '#35685f' },
    },
    back: (c, mode, G) => `<circle cx="540" cy="66" r="${mode === 'day' ? 23 : 18}" fill="${c.orb}"/><path fill="${c.h0}" d="M0 ${G}V150Q60 126 120 146T250 170 380 158 520 178 700 166 840 158V${G}z"/><path fill="${c.h1}" d="M0 ${G}V192Q40 168 90 170T180 200 320 206 480 196 640 208 840 194V${G}z"/>`,
    landmarks(c, mode, G) {
      const f = (v) => v.toFixed(1), rep = (n, g) => Array.from({ length: n }, (_, j) => g(j)).join(''), P = (col, d, more = '') => `<path fill="${col}" d="${d}"${more}/>`, L = (col, w, d) => `<path fill="none" stroke="${col}" stroke-width="${w}" d="${d}"/>`, at = (x, y, s, z = 1, a = 0) => `<g transform="translate(${x} ${y}) scale(${z}) rotate(${a})">${s}</g>`;
      // a pagoda with n storeys, w0 to w1 wide; e: how far its eaves reach
      const tower = (n, w0, w1, h0, e, wall, tile, post) => { let y = 0, s = ''; times(n, (j) => { const w = w0 + ((w1 - w0) * j) / (n - 1), h = h0 * (1 - j * 0.04), o = w + e * (j ? 1 : 1.6), l = j === n - 1; s += P(wall, `M${f(-w)} ${f(y)}v-${f(h)}h${f(2 * w)}v${f(h)}z`) + P(c.pane, rep(3, (q) => `M${f((q - 1) * w * 0.62 - 1.6)} ${f(y - 2)}v-${f(h * 0.5)}h3v${f(h * 0.5)}z`)) + (post ? L(post, 1.2, `M${f(-w - 3)} ${f(y - 2.6)}h${f(2 * w + 6)}M${f(-w)} ${f(y)}v-${f(h)}M${f(w)} ${f(y)}v-${f(h)}`) : ''); y -= h; s += P(tile, `M${f(-o)} ${f(y - 1.8)}Q${l ? `-8 ${f(y - 2)} -1.500 ${f(y - 12)}h3Q8 ${f(y - 2)}` : `${f(-w - 1)} ${f(y - 0.6)} ${f(-w)} ${f(y - 4)}H${f(w)}Q${f(w + 1)} ${f(y - 0.6)}`} ${f(o)} ${f(y - 1.8)}L${f(o - 2)} ${f(y + 1.4)}H${f(2 - o)}z`); y -= l ? 11 : 2.4; }); return s + P(tile, `M-.8 ${f(y + 1)}v-${post ? 18 : 6}h1.600v${post ? 18 : 6}z${post ? rep(5, (q) => `M${f(q * 0.4 - 3)} ${f(y - 3 - q * 2.4)}h${f(6 - q * 0.8)}v-1.200h-${f(6 - q * 0.8)}z`) : ''}`); };
      const house = (w, h) => P(c.white, `M${-w} 0V${-h}L0 ${-h * 1.5} ${w} ${-h}V0z`) + L(c.tile, 3, `M${-w - 4} ${-h + 1}L0 ${-h * 1.5} ${w + 4} ${-h + 1}`) + P(c.pane, `M${-w * 0.6} ${-h * 0.35}v-${h * 0.4}h${w * 0.45}v${h * 0.4}zM${w * 0.15} ${-h * 0.35}v-${h * 0.4}h${w * 0.45}v${h * 0.4}z`);
      const wing = (x, w, h) => P(c.white, `M${x - w} 0v-${h}h${2 * w}v${h}z`) + P(c.line, `M${x - w - 2} ${-h}L${x} ${-h * 1.55} ${x + w + 2} ${-h}zM${x - w} 0v-2h${2 * w}v2z`), museum = wing(-46, 17, 20) + wing(46, 17, 20) + wing(-24, 12, 15) + wing(24, 12, 15) + P(c.white, 'M-17 0V-30H17V0z') + P(c.line, 'M-20-30L-9-42H9L20-30z') + P(c.white, 'M-9-41V-49H9V-41z') + P(c.line, 'M-12-49L0-63 12-49z') + P(c.glass, 'M-5-50L0-61 5-50zM-8 0V-19H8V0z') + L(c.line, 1.2, 'M-17-2V-30M17-2V-30M0 0V-19');
      const rim = 'M-38 0L-33-142Q-31-166-16-167H16Q31-166 33-142L38 0', gap = 'M-13 0C-12-70-9-128 0-129 9-128 12-70 13 0', gate = `<path fill="${c.glass}" fill-rule="evenodd" d="${rim}z${gap}z"/>` + L(c.rib, 0.7, rep(19, (j) => { const y = 8 + j * 8, i = y < 125 ? 13 * (1 - (y / 129) ** 3) : 0, o = 38 - y * 0.035; return `M${f(-o)}-${y}H${f(-i)}M${f(i)}-${y}H${f(o)}`; })) + L(c.rib, 2, rim + gap);
      const wheel = L(c.white, 3, 'M-17 0L0-46 17 0') + `<circle cy="-46" r="37" fill="none" stroke="${c.white}" stroke-width="3"/>` + L(c.rib, 0.8, rep(8, (j) => `M${f(cos(j * 0.3927) * 37)} ${f(-46 + sin(j * 0.3927) * 37)}L${f(-cos(j * 0.3927) * 37)} ${f(-46 - sin(j * 0.3927) * 37)}`)) + rep(16, (j) => `<circle cx="${f(cos(j * 0.3927) * 40)}" cy="${f(-46 + sin(j * 0.3927) * 40)}" r="3" fill="${j % 2 ? c.glass : c.pane}"/>`);
      return P(c.leaf, `M0 ${G}V206Q36 176 78 172 126 174 170 ${G}z`) + at(84, 175, tower(7, 15, 9, 13, 2.6, c.brick, c.brick2), 0.85, -3.5) + at(258, G - 6, tower(9, 16, 10.5, 14.6, 7, c.white, c.tile, c.wood), 1) + at(176, G - 24, house(20, 26)) + at(330, G - 20, house(18, 24)) + at(362, G - 18, house(20, 30)) + at(452, G - 20, museum, 1.25) + at(604, G, gate, 1.12) + at(742, G - 8, wheel, 1.5);
    },
    line: { body: '#f0f3f3', stripe: '#7ab73a', glass: '#26333f' },
  },
};
// every model above draws around its own middle: move it to its day
const own = (f) => f && ((k, x, y, z, W, h, i) => f(at(k, x, y, z, i), W, h, i));
for (const list of [suzhou.models, suzhou.more]) for (const id in list) list[id] = Array.isArray(list[id]) ? list[id].map(own) : own(list[id]);
export default suzhou;
