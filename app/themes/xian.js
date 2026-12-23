// Xi'an: the Ming city wall with its moat and South Gate, the Bell Tower, the Drum Tower, the Giant and Small Wild Goose Pagodas, Tang Paradise, Chang'an Tower, the Terracotta Army's hall and the Qinling mountains.
import { gable, hedge, hip, lathe, lit, path, rock, row, sash, stall, stools, strips, tree, willow } from '../parts.js';
const { sin, cos, abs, max, min, round, hypot } = Math, TAU = 6.28319;
const BRICK = '#8f9aa5', COURSE = '#7c8792', PAVE = '#b3babd', TILE = '#4e6070', RIDGE = '#3b4a57', GREEN = '#2f7364', RED = '#93392d', POST = '#7d3b30', LIME = '#f2ede1', BAND = '#2c6c7c', WARM = '#d9a55c', GOLD = '#e2b04a', WHITE = '#f4f6f5', STONE = '#d7d6ce';
const LEAF = ['#5f8f4e', '#6b9b55', '#548653'], NUM = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二'];
const each = (n, draw) => { for (let j = 0; j < n; j++) draw(j); }, both = (draw) => { draw(-1); draw(1); };

// models are drawn around 0, 0, 0; `local` moves them to their day
const SPOT = { box: 7, block: 7, rounded: 8, lawn: 5, pond: 5, bench: 3, flowers: 5, mast: 4, beacon: 3 }, FACE = { solid: 5, glow: 5, pool: 5, wall: 5, sign: 5, beam: 4 };
const local = (draw) => (k, x, y, z, W, h, i) => {
  const o = { ...k, greenTree: (a, b, c, s) => k.greenTree(a + x, b + y, c + z, s) }, move = (p) => (Array.isArray(p) && p.length === 3 ? [p[0] + x, p[1] + y, p[2] + z] : p);
  for (const f in SPOT) o[f] = (a, b, c, ...r) => { r[SPOT[f] - 3] ??= i; k[f](a + x, b + y, c + z, ...r); }; for (const f in FACE) o[f] = (...r) => { r[FACE[f]] ??= i; k[f](...Array.from(r, move)); }; draw(o, W, h, i);
};
// `spin` puts a landmark at X, Z and turns it to the right (1), the back (2) or the left (3)
const spin = (k, X, Z, q = 0) => {
  const at = (a, c) => { const [u, v] = [[a, c], [c, -a], [-a, -c], [-c, a]][q]; return [u + X, v + Z]; }, p = ([a, y, c]) => { const [u, v] = at(a, c); return [u, y, v]; }, o = { ...k };
  for (const f of ['box', 'block']) o[f] = (x, y, z, w, h, d, ...r) => { const [a, c] = at(x, z); k[f](a, y, c, ...(q % 2 ? [d, h, w] : [w, h, d]), ...r); };
  for (const f of ['solid', 'glow', 'wall', 'pool', 'sign']) o[f] = (a, b, c, d, ...r) => k[f](p(a), p(b), p(c), p(d), ...r); for (const f of ['beam', 'neon']) o[f] = (a, b, ...r) => k[f](p(a), p(b), ...r);
  for (const f of ['greenTree', 'quietTree', 'beacon', 'lawn']) o[f] = (x, y, z, ...r) => { const [a, c] = at(x, z); k[f](a, y, c, ...r); }; return o;
};

/* ---------- old buildings ---------- */
// four hollow slopes of tiles whose corners turn up: w by d at the eaves, tw by td at the top
function tiles(k, x, y, z, w, d, h, tw, td, { lift = 0.06, col = TILE, rim = RIDGE, m = 1, t = 0.05 } = {}) {
  const C = [[-1, 1], [1, 1], [1, -1], [-1, -1]], cuts = [0, 0.2, 0.8, 1];
  C.forEach((A, n) => { const B = C[(n + 1) % 4], at = (u, s, e = 0) => { const W = w + (tw - w) * s, D = d + (td - d) * s; return [x + ((A[0] + (B[0] - A[0]) * u) * W) / 2, y + e + h * (m > 1 ? s ** 1.5 : s) + (u % 1 ? 0 : lift * (1 - s)), z + ((A[1] + (B[1] - A[1]) * u) * D) / 2]; };
    each(3, (j) => { const u = cuts[j], v = cuts[j + 1]; k.solid(at(u, 0, -t), at(v, 0, -t), at(v, 0), at(u, 0), rim); each(m, (s) => k.solid(at(u, s / m), at(v, s / m), at(v, (s + 1) / m), at(u, (s + 1) / m), col)); }); });
}
// a hip and gable roof
function xieshan(k, x, y, z, w, d, h, o = {}) {
  const { col = TILE, end = POST } = o; tiles(k, x, y, z, w, d, h * 0.42, w * 0.82, d * 0.52, o); gable(k, x, y + h * 0.4, z, w * 0.82, d * 0.56, h * 0.5, col, end); k.box(x, y + h * 0.87, z, w * 0.82, h * 0.09, 0.05, RIDGE); both((s) => k.box(x + s * w * 0.4, y + h * 0.87, z, w * 0.03, h * 0.2, 0.06, RIDGE));
}
// one floor of a timber hall with n bays on the front and m on the sides
function timber(k, x, y, z, w, h, d, n, m, { post = RED, wall = '#74332b', band = BAND, t = 0.09, light = WARM } = {}) {
  k.box(x, y, z, w * 0.97, h, d * 0.95, wall); k.box(x, y + h * 0.8, z, w + t * 0.6, h * 0.2, d + t * 0.6, band); const a = w / n, b = d / m;
  each(n + 1, (q) => both((s) => k.box(x + (q - n / 2) * a, y, z + (s * d) / 2, t, h * 0.82, t, post))); each(m - 1, (q) => both((s) => k.box(x + (s * w) / 2, y, z + (q + 1 - m / 2) * b, t, h * 0.82, t, post)));
  each(n, (q) => { const X = x + (q + 0.5 - n / 2) * a; lit(k, X, y + h * 0.12, z, a * 0.62, h * 0.56, d * 0.95 + 0.03, light); k.box(X, y + h * 0.12, z, 0.02, h * 0.56, d * 0.95 + 0.05, post); }); each(m, (q) => lit(k, x, y + h * 0.12, z + (q + 0.5 - m / 2) * b, w * 0.97 + 0.03, h * 0.56, b * 0.6, light));
}
const frame = (k, x, y, z, w, d, col, t) => both((s) => { k.neon([x - w / 2, y, z + (s * d) / 2], [x + w / 2, y, z + (s * d) / 2], col, t); k.neon([x + (s * w) / 2, y, z - d / 2], [x + (s * w) / 2, y, z + d / 2], col, t); });   // a line of light along the eaves
const smallHall = (k, w, d, h, n, o = { wall: LIME, band: LIME, post: POST }) => { k.box(0, -1.2, 0, w * 1.15, 0.16, d * 1.3, STONE); timber(k, 0, -1.04, 0, w, h, d, n, 2, { t: 0.07, ...o }); xieshan(k, 0, h - 1.04, 0, w * 1.32, d * 1.6, h * 1.1, { end: LIME }); frame(k, 0, h - 1.04, 0, w * 1.32, d * 1.6); };
const lines = (k, x, z, w, d, ys = [-0.7, -0.2, 0.3, 0.8]) => { for (const y of ys) k.box(x, y, z, w + 0.03, 0.033, d + 0.03, COURSE); }, FEET = [0.35, 0.65, 0.95, 1.25];
const mass = (k, x, z, w, d, top = 1.4) => { k.box(x, -1.2, z, w, top + 1.2, d, BRICK); lines(k, x, z, w, d); };   // a block of brick with lines between its layers
const deck = (k, x, y, z, w, d, col = POST) => { k.box(x, y, z, w, 0.07, d, '#cfc8b8'); both((s) => { k.box(x, y + 0.2, z + s * (d / 2 - 0.03), w, 0.03, 0.03, col); k.box(x + s * (w / 2 - 0.03), y + 0.2, z, 0.03, 0.03, d, col); }); row(x, w - 0.06, 0.4, (X) => both((s) => k.box(X, y + 0.07, z + s * (d / 2 - 0.03), 0.03, 0.15, 0.03, col))); };   // a gallery with a rail
const crenels = (k, x, y, z, w, step = 0.52) => { k.box(x, y, z, w, 0.09, 0.1, BRICK); row(x, w, step, (X, a) => k.box(X, y + 0.09, z, a * 0.58, 0.16, 0.1, BRICK)); };   // the notched top of a wall, along x
const crown = (k, y, w, d) => { both((s) => crenels(k, 0, y, s * (d / 2 - 0.05), w)); for (const q of [1, 3]) crenels(spin(k, 0, 0, q), 0, y, w / 2 - 0.05, d - 0.2); };   // the same around a square
function arch(k, x, y, z, w, h, col, kind = 'solid') { const r = w / 2, b = y + h - r, p = [[-1, 0], [-0.7, 0.7], [0, 1], [0.7, 0.7], [1, 0]].map(([a, c]) => [x + a * r, b + c * r, z]), g = k[kind]; g([x - r, y, z], [x + r, y, z], [x + r, b, z], [x - r, b, z], col); g(p[4], p[3], p[2], p[2], col); g(p[4], p[2], p[0], p[0], col); g(p[2], p[1], p[0], p[0], col); }
const door = (k, y, z, w, h) => { arch(k, 0, y, z, w, h, '#6a747d'); arch(k, 0, y, z + 0.007, w * 0.82, h * 0.89, '#3a434b'); };
const pane = (k, x, y, z, w, h, col = WARM) => k.glow([x - w / 2, y, z], [x + w / 2, y, z], [x + w / 2, y + h, z], [x - w / 2, y + h, z], col);
const side = (k, x, y, z, w, h, col = WARM) => k.glow([x, y, z + w / 2], [x, y, z - w / 2], [x, y + h, z - w / 2], [x, y + h, z + w / 2], col);
const sheet = (k, x, y, z, w, d) => k.pool([x - w, y, z + d], [x + w, y, z + d], [x + w, y, z - d], [x - w, y, z - d], '#ffffff');   // a face of water
const lantern = (k, x, y, z, r = 0.045, col = '#e23c2c') => { lit(k, x, y, z, r * 1.7, r * 2, r * 1.7, col); k.box(x, y + r * 2, z, r, 0.015, r, GOLD); };
// a narrow courtyard house, the roofs of both wings fall to the inside
function halfHouse(k, x, y, z, w, d, h, brick = BRICK, tile = TILE) {
  const f = z + d / 2, a = w * 0.27, e = h * 0.55; k.box(x, y, z, w, 0.025, d, '#c3c7c3'); for (const [Z, D, H] of [[f - d * 0.14, d * 0.26, e], [z - d * 0.35, d * 0.28, h * 0.62]]) { k.box(x, y, Z, w * 0.96, H, D, brick); gable(k, x, y + H, Z, w, D * 1.28, h - H - 0.02 - (Z > z ? h * 0.08 : 0), tile, brick); k.box(x, y + (Z > z ? h * 0.9 : h * 0.97), Z, w, 0.03, 0.045, RIDGE); }
  both((s) => { const X = x + s * (w * 0.48 - a / 2), o = X + s * a / 2, n = X - s * a / 2, l = z - d * 0.21, r = f - d * 0.27, t = y + h * 0.78, b = y + h * 0.42; k.box(X, y, (l + r) / 2, a, h * 0.42, r - l, brick); k.solid([o, b, l], [o, b, r], [o, t, r], [o, t, l], brick); k.solid([n - s * 0.04, b - 0.02, r], [n - s * 0.04, b - 0.02, l], [o, t, l], [o, t, r], tile); lit(k, n, y + h * 0.1, (l + r) / 2, 0.02, h * 0.22, (r - l) * 0.6, WARM); });
  k.box(x + w * 0.2, y, f - 0.005, w * 0.26, e * 0.9, 0.05, '#79848e'); k.box(x + w * 0.2, y, f + 0.025, w * 0.17, e * 0.68, 0.02, '#2f3a42'); k.box(x + w * 0.2, y + e * 0.7, f + 0.03, w * 0.19, e * 0.1, 0.02, GOLD); pane(k, x + w * 0.2, y + h * 0.18, z - d * 0.206, w * 0.3, h * 0.26);
}

/* ---------- towers ---------- */
const form = (x, y, z, h, plan, size = () => 1, twist = 0) => (a, t, e = 1) => { const [u, v] = plan(a), s = size(t) * e, c = cos(twist * t), n = sin(twist * t); return [x + (u * c - v * n) * s, y + h * t, z + (u * n + v * c) * s]; };   // the points of a tower: a plan that changes on the way up
const octa = (w, d, c = 0.7) => (a) => [[w, d * c], [w * c, d], [-w * c, d], [-w, d * c], [-w, -d * c], [-w * c, -d], [w * c, -d], [w, -d * c]][((a % 8) + 8) % 8];   // a rectangle with cut corners
const soft = (N, w, d, e = 0.5) => (a) => { const t = ((a + 0.5) / N) * TAU, c = cos(t), s = sin(t); return [Math.sign(c) * abs(c) ** e * w, Math.sign(s) * abs(s) ** e * d]; };   // between an oval (1) and a rectangle (0)
const gap = (p, q) => hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
// a skin of windows through the points at(a, t)
function skin(k, at, N, R, col, cap = '#91a3ad') {
  const v = max(2, round(gap(at(0, 0), at(0, 1)) / R / 0.42) * 2), g = Math.floor(k.rnd() * 8) * 2, T = [0, 1, 2].map((j) => { let s = 0; each(N, (a) => (s += at(a, 1)[j] / N)); return s; });
  each(N, (a) => { const n = max(1, round(gap(at(a, 0), at(a + 1, 0)) / 0.17)); each(R, (j) => k.wall(at(a + 1, j / R), at(a, j / R), at(a, (j + 1) / R), at(a + 1, (j + 1) / R), Array.isArray(col) ? col[a % col.length] : col, undefined, [g / 16, (j * v) / 16, (g + n) / 16, ((j + 1) * v) / 16])); k.solid(at(a + 1, 1), at(a, 1), T, T, cap); });
}
function band(k, at, N, t, m, e, col, kind = 'solid') { each(N, (a) => { const A = at(a, t, e), B = at(a + 1, t, e), up = ([x, y, z]) => [x, y + m, z]; k[kind](B, A, up(A), up(B), col); k.solid(up(A), up(at(a, t, e - 0.14)), up(at(a + 1, t, e - 0.14)), up(B), col); }); }   // a ring around such a skin
const ribs = (k, at, N, step, t, col, { e = 1.03, n = 5, from = 0, to = 1 } = {}) => { for (let a = 0; a < N; a += step) each(n, (j) => k.beam(at(a, from + ((to - from) * j) / n, e), at(a, from + ((to - from) * (j + 1)) / n, e), t, col)); };   // upright lines
const foot = (k, W, p, col = STONE, light = '#ffe9bd') => { k.box(0, 0, 0, W, p, 1.04, col); lit(k, 0, p * 0.14, 0, W * 0.92, p * 0.5, 1.06, light); row(0, W, 0.36, (X) => k.box(X, 0, 0.52, 0.045, p, 0.05, col)); k.box(0, p - 0.05, 0, W + 0.02, 0.05, 1.08, WHITE); };   // the lit foot of a tower
const post = (k, x, y, z, h, n = Math.floor(k.rnd() * 8)) => { const w = h * 0.25; k.box(x, y - 0.02, z - 0.02, w + 0.03, h + 0.04, 0.025, '#3b444a'); k.sign([x - w / 2, y, z], [x + w / 2, y, z], [x + w / 2, y + h, z], [x - w / 2, y + h, z], n); };   // a shop sign

/* ---------- trees and small things ---------- */
const blobs = (k, x, y, z, list, col, n = 6) => { for (const [a, b, c, r] of list) lathe(k, x + a, y + b, z + c, [[r * 0.55, 0], [r, r * 0.55], [r * 0.7, r * 1.1], [0, r * 1.35]], Array.isArray(col) ? k.pick(col) : col, undefined, n); };
const CROWN = [[0, 0.42, 0, 0.27], [0.2, 0.36, 0.08, 0.17], [-0.18, 0.38, -0.07, 0.18]];
const pomegranate = (k, x, y, z, s = 1, col = '#e2492f') => { both((q) => k.beam([x + q * 0.02 * s, y, z], [x + q * 0.12 * s, y + 0.44 * s, z - q * 0.04 * s], 0.045 * s, '#77604f')); blobs(k, x, y, z, CROWN.map((l) => l.map((v) => v * s)), ['#5b9550', '#6aa257'], 5); each(7, (j) => { const a = j * 2.4, u = 0.57 + 0.14 * sin(j * 1.7), r = (0.235 - abs(u - 0.57) * 0.6) * s; k.box(x + cos(a) * r, y + u * s, z + sin(a) * r, 0.065 * s, 0.07 * s, 0.065 * s, col); }); };
const scholar = (k, x, y, z, s = 1, col = LEAF) => { k.beam([x, y, z], [x + 0.03 * s, y + 0.42 * s, z], 0.08 * s, '#5f5148'); both((q) => k.beam([x + 0.03 * s, y + 0.36 * s, z], [x + q * 0.2 * s, y + 0.6 * s, z + q * 0.05 * s], 0.05 * s, '#5f5148')); blobs(k, x, y, z, [[0, 0.56, 0, 0.3], [0.23, 0.5, 0.09, 0.2], [-0.22, 0.52, -0.08, 0.22], [0.02, 0.5, 0.2, 0.16]].map((l) => l.map((v) => v * s)), col, 5); };
const fruit = (k, x, z, s) => each(6, (j) => k.box(x + cos(j * 2.3) * 0.28 * s, (0.6 + 0.07 * (j % 4)) * s, z + sin(j * 2.3) * 0.28 * s, 0.05, 0.05, 0.05, '#ec7f2c'));   // persimmons
const small = (k, x, y, z, r, h) => tree(k, x, y, z, r, h, 'round', '#6aa257', undefined, 0.4), weep = (k, x, y, z, r, h) => willow(k, x, y, z, r, h, undefined, '#8dbb66');
const cypress = (k, x, y, z, h = 1.2) => tree(k, x, y, z, h * 0.16, h, 'tall', '#4b7a58', undefined, 0.12);
const lotus = (k, x, y, z, w, d, n) => each(n, (j) => { const X = x + (k.rnd() - 0.5) * w, Z = z + (k.rnd() - 0.5) * d, r = 0.05 + k.rnd() * 0.04, h = k.rnd() * 0.06; k.box(X, y + h, Z, r * 2, 0.014, r * 1.7, j % 3 ? '#5f9f5c' : '#4a8a58'); if (j % 4 === 0) { k.box(X + 0.05, y, Z, 0.012, h + 0.1, 0.012, '#5f8a4a'); k.box(X + 0.05, y + h + 0.1, Z, 0.055, 0.05, 0.055, '#ee8fb0'); } });
const kiosk = (k, x, y, z, w, h) => { k.box(x, y, z, w * 1.1, 0.06, w * 1.1, STONE); for (const a of [-0.42, 0.42]) for (const b of [-0.42, 0.42]) k.box(x + a * w, y + 0.06, z + b * w, 0.04, h * 0.6, 0.04, POST); k.box(x, y + h * 0.58, z, w * 0.95, h * 0.07, w * 0.95, LIME); tiles(k, x, y + h * 0.65, z, w * 1.6, w * 1.6, h * 0.32, 0.04, 0.04, { lift: 0.03, t: 0.03, m: 2 }); k.box(x, y + h * 0.95, z, 0.05, h * 0.08, 0.05, RIDGE); };

const xian = {
  id: 'xian', city: "Xi'an", country: 'China',
  signFont: '"ZCOOL QingKe HuangYou",sans-serif', fontUrl: 'https://fonts.googleapis.com/css2?family=ZCOOL+QingKe+HuangYou&display=swap', fontSample: 'JanFebMarAprMayJunJulAugSepOctNovDec一二三四五六七八九十月泡馍凉皮肉夹面馆长安提交合并推送',
  streetName: (name, m) => `${name} ${NUM[m]}月`,
  quiet: 'Pomegranate tree', quietLine: 'Quiet days grow a pomegranate tree.',
  modelNames: { tree: 'Pomegranate tree', meadow: 'Park at the moat', house: 'Half-roof courtyard', garden: 'Pomegranate garden', shop: 'Old street shop', pond: 'Tang garden', office: 'Bay window flats', round: 'Pleated tower', twin: 'Crystal pair', cocoon: 'Tiered tower', sky: 'Silver rib tower' },
  // snow, lanterns, cherry blossom, peony, pomegranate, lotus, the moat, Qinling, celadon, persimmon, ginkgo, brick
  monthColors: ['#8dbbdc', '#c93a30', '#f4c3d2', '#b0489a', '#f0743f', '#e88fb0', '#2b83b5', '#4a9a60', '#5fb6a4', '#ea9434', '#efcb45', '#586a7f'], darkText: [0, 2, 5, 8, 9, 10],
  look: {
    day: { top: '#6ba6d6', low: '#eef1ee', water: '#93ad78', land: '#c3c8c6', road: '#6b7075', plot: '#d3d8d8', park: '#86ab62', sun: '#fff8ea', sunI: 2.6, hemi: 1.5, win: 0, neon: 0.95, hemiSky: '#ffffff', hemiGround: '#a9b6b4', glow: '#000000', quiet: '#7fa95c', trees: '#4f8356', lake: '#5fa3ad', r1: '#a9c6d6', r2: '#86afb8', r3: '#6d9c98', r4: '#6a9a78', snow: '#ffffff' },
    night: { top: '#0f1c49', low: '#8792c8', water: '#3f5a5c', land: '#6d7288', road: '#35385a', plot: '#777e98', park: '#3d6458', sun: '#a9bcff', sunI: 1.2, hemi: 1.3, win: 1.3, neon: 1.4, hemiSky: '#98a0e4', hemiGround: '#4a4f66', glow: '#1b2032', quiet: '#54806a', trees: '#417060', lake: '#2f5482', r1: '#5d69a0', r2: '#495789', r3: '#364673', r4: '#2a3a62', snow: '#a9b6e2' },
  },
  paint: [BRICK, '#a6afb6', '#8394a6', '#b0b4b3'], roofs: [TILE, '#586b7c', '#465969'],
  offices: ['#e6e0d2', '#d8dde0', '#d9c7b2', '#eef0ee', '#c9d5dc'],
  // bread soup, commit, cold noodles, merge, bread with meat, push, noodle house, Chang'an
  signs: [['泡馍', '#1f6b57', '#fff'], ['提交', '#1f5fae', '#fff'], ['凉皮', '#f4f0e2', '#c8281f'], ['合并', '#7a3f98', '#fff'], ['肉夹馍', '#c8372c', '#fff3d6'], ['推送', '#2b7fb0', '#fff'], ['面馆', '#f2c53a', '#7a2418'], ['长安', '#2d3d4d', '#f3d694']],
  line: { body: '#eef1f3', stripe: '#8e4a9e' },   // like metro line 3
  density: 26299,   // people per km2 in Beilin, the district of the wall
  street: { blocks: { car: 2, taxi: 1.1, bus: 0.5, bicycle: 2, scooter: 2.5 }, ring: { car: 8, taxi: 3, bus: 3 }, people: { person: 15, parasol: 1.5 }, paint: { taxi: ['#6fbf5f', '#5cb068'], bus: ['#2f86c2', '#e9eef0', '#46a08c'], bicycle: ['#3f8fd0', '#f0c832', '#46b0a0'] } },
  roads: [
    { w: 1.7, path: [[-21, 0], [-33, 0], [-36.4, 0, 0], [-40.8, 0, -0.05], [-46, 0], [-48.5, 0]] }, { w: 1.7, path: [[0, -14], [0, -18.6], [0, -21.9, 0], [0, -26.3, -0.05], [0, -31], [0, -33.5]] },
    { w: 1.5, circle: [31, 8, 5.7, 5.7] }, { w: 1.7, path: [[21, 8], [25.4, 8]] }, { w: 1.7, path: [[36.6, 8], [39.4, 8], [42.4, 8, 0], [46.8, 8, -0.05], [52, 8], [66.5, 8]] },
    { w: 1.7, path: [[31, 13.6], [31, 20], [31, 32.6, 0], [31, 36, -0.05], [31, 41], [31, 46.5]] }, { w: 1.4, path: [[31, 40.6], [12, 40.6], [-16, 40.6], [-48.5, 40.6]] },
    { w: 1.6, path: [[53, 39.4], [53, 46.5]], paint: '#d9ccb0' }, { w: 1.2, path: [[31, 41.6], [40, 41.2], [47.8, 41.4], [53, 41.6]], paint: '#d9ccb0' }, { w: 1.1, path: [[-10, 40.6], [-10, 37.2]], paint: '#d9ccb0' }, { w: 1.4, path: [[56, 8], [56, 4.6]], paint: '#d9ccb0' },
  ],
  sea: false,

  models: {
    house(k, W, h) { halfHouse(k, 0, 0, 0, 0.92, 1.04, h, k.pick(xian.paint), k.pick(xian.roofs)); small(k, 0.04, 0.02, 0.06, 0.14, 0.5); },   // a gate house, a hall and two wings
    garden(k) {   // a pomegranate garden
      k.lawn(0, 0, 0, 1.06, 1.06); lathe(k, 0, 0, 0.06, [[0.34, 0], [0.34, 0.03], [0, 0.03]], '#cfd3cf', undefined, 14); path(k, 0, 0, 0.42, 0.18, 0.22, undefined, '#cfd3cf'); stools(k, 0, 0.03, 0.06, undefined, '#aab3b5', '#b9c1c2'); k.box(0, 0, -0.47, 1.02, 0.36, 0.05, LIME); gable(k, 0, 0.36, -0.47, 1.06, 0.15, 0.07, TILE, LIME);
      for (const [a, b, s] of [[-0.34, -0.2, 0.95], [0.35, -0.2, 0.85], [-0.36, 0.34, 0.66]]) pomegranate(k, a, 0.01, b, s);
    },
    shop(k, W, h) {   // a shop of the old streets by the Drum Tower
      const w = 0.98, e = h - 0.36, n = max(1, round(e / 0.62)), s = e / n, wood = k.pick([POST, '#6a4031', '#84473a']), f = 0.36; both((q) => k.box(q * 0.47, 0, -0.04, 0.07, e + 0.16, 0.9, BRICK)); k.box(0, 0, -0.06, 0.88, e, 0.8, BRICK);
      each(n, (j) => { const Y = j * s; if (j) { k.box(0, Y - 0.03, f + 0.02, 0.9, 0.07, 0.22, wood); k.box(0, Y + 0.16, f + 0.11, 0.88, 0.02, 0.02, wood); row(0, 0.86, 0.22, (X) => k.box(X, Y + 0.03, f + 0.11, 0.018, 0.14, 0.018, wood)); } lit(k, 0, Y + s * 0.14, 0, 0.8, s * 0.56, 2 * f - 0.04, WARM); row(0, 0.84, 0.21, (X, a) => { k.box(X - a / 2, Y, f, 0.03, s, 0.04, wood); if (j) { k.box(X, Y + s * 0.14, f - 0.012, 0.012, s * 0.56, 0.012, wood); k.box(X, Y + s * 0.42, f - 0.012, a, 0.014, 0.012, wood); } }); k.box(0, Y + s * 0.76, f, 0.88, s * 0.2, 0.05, j ? BAND : wood); });
      stall(k, 0.1, 0, 0.44, k.pick(['#c9452f', '#2f7fa8', '#d99a35']), undefined, 0.5, ['#d8a45a', '#b0452f', '#e9d9a4']); row(0, 0.8, 0.26, (X) => lantern(k, X, s * 0.98 - 0.12 + (n > 1 ? 0 : -0.04), 0.5));
      gable(k, 0, e, -0.02, 1.04, 1.08, 0.32, k.pick(xian.roofs), BRICK); k.box(0, h - 0.06, -0.02, 1.04, 0.05, 0.05, RIDGE); both((q) => k.box(q * 0.5, h - 0.05, -0.02, 0.05, 0.1, 0.06, RIDGE)); if (n > 1) post(k, -0.38, s + 0.12, 0.52, min(0.9, e - s - 0.2));
    },
    pond(k, W, h) {   // a Tang garden
      k.lawn(0, 0, 0, 1.08, 1.08); k.pond(0.04, 0, 0.12, 0.42, 0.31); kiosk(k, 0.22, 0.03, -0.2, 0.34, 0.72); let p = [-0.5, 0.36]; for (const q of [[-0.24, 0.3], [-0.12, 0.08], [0.06, 0.02], [0.12, -0.06]]) { k.beam([p[0], 0.1, p[1]], [q[0], 0.1, q[1]], 0.09, STONE); k.box(q[0], 0.1, q[1] + 0.05, 0.025, 0.12, 0.025, WHITE); p = q; }
      lotus(k, 0.2, 0.06, 0.24, 0.36, 0.2, 9); weep(k, -0.34, 0, -0.3, 0.24, min(1.7, 0.9 + h * 0.2)); rock(k, -0.4, 0, 0.04, 0.1); rock(k, 0.44, 0, 0.42, 0.08);
    },
    office(k, W, h) {   // 9+: flats of the 2000s
      const B = h - 0.34, n = max(4, round(B / 0.36)), s = B / n, up = k.pick(['#ece5d6', '#e3e6e4', '#e9dccb']), low = k.pick(['#a5775f', '#8f8078', '#b08a6c']), m = max(1, round(n * 0.3)); k.box(0, 0, -0.04, 0.94, B, 0.82, up); k.box(0, 0, -0.04, 0.97, m * s, 0.85, low); strips(k, 0, 0, -0.04, 0.975, B, 0.855, n, '#7f9cab');
      both((q) => { k.box(q * 0.36, 0, 0.4, 0.2, B + 0.16, 0.16, up); k.box(q * 0.36, 0, 0.4, 0.215, m * s, 0.175, low); each(n, (j) => { const Y = j * s; pane(k, q * 0.36, Y + s * 0.24, 0.49, 0.15, s * 0.54, k.rnd() < 0.35 ? '#ffe2a8' : '#8fb2c4'); k.box(q * 0.12, Y, 0.42, 0.24, s * 0.34, 0.14, j < m ? low : WHITE); }); k.box(q * 0.27, B, -0.04, 0.4, 0.14, 0.6, up); row(q * 0.27, 0.4, 0.08, (X) => k.box(X, B, 0.28, 0.025, 0.31, 0.03, '#6b7a84')); k.box(q * 0.27, B + 0.29, 0.1, 0.46, 0.05, 0.46, '#5b6b76'); });
      k.box(0, 0, 0.4, 0.05, B + 0.05, 0.18, up); lit(k, 0, 0.03, 0.02, 0.5, s * 0.6, 0.99, '#ffe9bd'); k.box(0, s * 0.8, 0.5, 0.56, 0.04, 0.12, low);
    },
    round(k, W, h) {   // 25+: folded glass that turns a little on the way up
      const n = max(1, round(W / 1.75)), w = W / n; row(0, W, w, (X, _, q) => { const H = (h - 0.72) * (q % 2 ? 0.86 : 1), r = min(0.5, w * 0.48), N = 20, at = form(X, 0.44, 0, H, (a) => { const t = (a / N) * TAU, e = a % 2 ? 0.84 : 1; return [cos(t) * r * e, sin(t) * 0.5 * e]; }, (t) => 1 - 0.16 * sin(t * 2.6) * t, 0.9); lathe(k, X, 0, 0, [[r, 0], [r, 0.12], [r * 0.9, 0.12], [r * 0.9, 0.46]], STONE, undefined, 14); lit(k, X, 0.14, 0, r * 1.7, 0.24, 0.6, '#ffe9bd'); skin(k, at, N, 9, ['#a9cbd9', '#7fa9bd']); each(6, (j) => band(k, at, N, (j + 1) / 6, 0.03, 1.02, WHITE)); ribs(k, at, N, 2, 0.028, WHITE, { n: 6, e: 1.02 }); lathe(k, X, 0.44 + H, 0, [[r * 0.72, 0.01], [r * 0.72, 0.2]], '#8fb2c4', undefined, 16); lathe(k, X, 0.62 + H, 0, [[r * 0.6, 0], [r * 0.9, 0.03], [r * 0.9, 0.08], [0, 0.09]], WHITE, undefined, 20); band(k, form(X, 0.46 + H, 0, 1, soft(12, r * 0.73, r * 0.73, 1)), 12, 0, 0.15, 1, '#ffdf9a', 'glow'); k.beacon(X, h * (q % 2 ? 0.88 : 1) + 0.05, 0); });
    },
    twin(k, W, h) {   // 50+: two towers cut like crystals
      const w = min(W * 0.43, 1.25), o = W / 2 - w / 2, p = min(1, h * 0.17); foot(k, W, p); hedge(k, 0, p, 0.32, max(0.1, W - 2 * w), 0.3, undefined, 0.12);
      both((q) => { const X = q * o, H = (q < 0 ? h : h * 0.88) - p - 0.18, at = (a, t, e = 1) => { const c = 0.98 - 0.5 * t, [u, v] = octa((w / 2) * (1 - 0.06 * t), 0.49 * (1 - 0.08 * t), c)(a); return [X + u * e, p + H * t, v * e]; }; skin(k, at, 8, 5, ['#8fb7cb', '#b9d6e2', '#9fc3d4', '#b9d6e2']); ribs(k, at, 8, 1, 0.04, WHITE); for (const t of [0.34, 0.67, 0.985]) band(k, at, 8, t, 0.07, 1.03, WHITE); lit(k, X, p + H + 0.012, 0, w * 0.5, 0.15, 0.44, '#d9efff'); k.box(X, p + H + 0.16, 0, w * 0.6, 0.03, 0.52, WHITE); k.beacon(X, p + H + 0.3, 0); });
      lit(k, 0, p + (h - p) * 0.4, -0.05, W - 2 * w + 0.1, 0.16, 0.22, '#dcefff'); k.box(0, p + (h - p) * 0.4 + 0.165, -0.05, W - 2 * w + 0.1, 0.03, 0.26, WHITE);
    },
    cocoon(k, W, h) {   // 100+: a tower in tiers with thin eaves of steel
      const w = min(W, 2.3) / 2 - 0.03, p = 0.7, N = 6, body = h - p - 0.75; foot(k, W, p); let y = p, s = 1; each(N, (j) => { const H = (body / N) * (1.16 - j * 0.064), at = form(0, y, 0, H, octa(w * s, 0.5 * s, 0.76), (t) => 1 - 0.035 * t); skin(k, at, 8, 1, ['#8eb0be', '#a9c5d0']); ribs(k, at, 8, 1, 0.045, '#dfe6e8', { n: 1 }); row(0, w * s * 1.4, 0.26, (X) => both((q) => k.box(X, y, q * 0.49 * s, 0.03, H, 0.035, '#dfe6e8'))); tiles(k, 0, y + H - 0.02, 0, w * s * 2.2, 1.1 * s, 0.09, w * s * 1.7, 0.84 * s, { col: '#cfd9dd', rim: '#f4f7f7', lift: 0.03, t: 0.035 }); lit(k, 0, y + H - 0.09, 0, w * s * 1.7, 0.045, 1.0 * s, '#ffdf9a'); y += H; s *= 0.925; });
      const r = w * s * 0.62; lit(k, 0, y + 0.04, 0, r * 1.7, 0.42, 0.52, '#ffe3a4'); both((q) => { k.box(q * r * 0.86, y, 0, 0.04, 0.48, 0.56, '#dfe6e8'); row(0, r * 1.5, 0.2, (X) => k.box(X, y, q * 0.265, 0.02, 0.48, 0.02, '#dfe6e8')); }); tiles(k, 0, y + 0.48, 0, r * 2.5, 0.86, 0.2, 0.12, 0.05, { col: '#b9c8ce', rim: '#f4f7f7', lift: 0.03, t: 0.03 }); k.mast(0, y + 0.66, 0, 0.35);
    },
    sky(k, W, h) {   // 200+: a business tower of the High-tech Zone
      const w = min(W, 2.7) / 2 - 0.03, p = 0.6, H = h - p - 0.9, N = 20, size = (t) => 1 - 0.3 * t ** 1.7, at = form(0, p, 0, H, soft(N, w, 0.5, 0.45), size); foot(k, W, p); skin(k, at, N, 14, '#86abc0', '#7f97a6'); for (const t of [0.24, 0.5, 0.76]) { band(k, at, N, t, 0.12, 1.02, '#ffe3a4', 'glow'); band(k, at, N, t + 0.12 / H, 0.05, 1.035, WHITE); band(k, at, N, t - 0.05 / H, 0.05, 1.035, WHITE); }
      ribs(k, at, N, 1, 0.042, '#e8eef0', { n: 4, e: 1.035 }); const top = form(0, p + H, 0, 0.9, soft(N, w * 0.7, 0.35, 0.45), (t) => 1 - 0.12 * t); each(N, (a) => { const c = 0.6 + 0.4 * abs(cos(((a + 0.5) / N) * TAU * 2)); k.beam(top(a, 0, 1.035), top(a, c, 1.035), 0.042, '#e8eef0'); k.glow(top(a + 1, 0.012, 0.9), top(a, 0.012, 0.9), top(a, 0.55, 0.9), top(a + 1, 0.55, 0.9), '#cfe9ff'); }); band(k, top, N, 0.55, 0.03, 0.92, WHITE); k.mast(0, p + H, 0, 0.95);
    },
    tree(k) { k.lawn(0, 0, 0, 1, 1); pomegranate(k, 0, 0, 0, 1.25 + k.rnd() * 0.3); },
    meadow(k, W) {   // the park at the moat
      const n = max(1, round((W + 0.14) / 1.2)); k.lawn(0, 0, 0, W + 0.06, 1.1); k.box(0, 0, -0.4, W, 0.05, 0.28, STONE); sheet(k, 0, 0.06, -0.41, W / 2 - 0.03, 0.11); k.box(0, 0.16, -0.25, W, 0.025, 0.03, WHITE); row(0, W, 0.3, (X) => k.box(X, 0, -0.25, 0.035, 0.18, 0.035, WHITE)); path(k, 0, 0, 0.12, W + 0.04, 0.2, undefined, '#b9705e');
      row(0, W, 1.2, (X, w, q) => { pomegranate(k, X + 0.25, 0, 0.38, 0.72); weep(k, X - 0.3, 0, -0.12, 0.2, 1.1); if (q % 2) k.bench(X - 0.2, 0, 0.34); else scholar(k, X - 0.28, 0, 0.36, 0.9); });
    },
  },

  more: {
    house: [
      (k, W, h) => {   // a village house below the mountains
        const n = max(1, round(h / 0.6)), e = h * 0.88, s = e / n, wall = k.pick(['#a8705a', '#b27a60', '#9c6654']); k.box(-0.04, 0, -0.2, 0.86, e, 0.58, wall); k.box(-0.04, 0, 0.095, 0.86, e, 0.02, '#e9ecea'); each(n, (j) => { const Y = j * s; k.box(-0.04, Y + s - 0.05, -0.16, 0.92, 0.05, 0.72, '#dfe1dc'); for (const q of [-0.3, -0.02, 0.26]) { pane(k, q, Y + s * 0.24, 0.112, 0.17, s * 0.48, k.rnd() < 0.4 ? '#ffe2a8' : '#86a9b8'); k.box(q, Y + s * 0.24, 0.118, 0.014, s * 0.48, 0.01, WHITE); } }); k.box(-0.04, e, 0.14, 0.92, h - e, 0.05, wall); k.box(-0.36, e, -0.3, 0.2, 0.2, 0.26, wall);
        for (const q of [-0.1, 0.06, 0.22]) k.box(q, e + 0.005, -0.22, 0.13, 0.07, 0.3, '#e6b52f'); k.box(0, 0, 0.47, 1, 0.24, 0.05, wall); k.box(-0.2, 0, 0.47, 0.34, 0.34, 0.07, '#a83a30'); k.box(-0.2, 0.34, 0.47, 0.42, 0.04, 0.13, TILE); k.box(0, 0, 0.28, 0.98, 0.02, 0.34, '#c9cbc4'); scholar(k, 0.33, 0.02, 0.26, 0.6, ['#7c9f4a', '#8aa84f']); fruit(k, 0.33, 0.26, 0.6);
      },
      (k, W, h) => {   // a cave house of the loess plateau
        const e = h * 0.76, c = '#c7a67a'; k.box(0, 0, -0.18, 0.98, e, 0.68, c); k.box(0, 0, 0.17, 1, e, 0.04, '#b29a7c'); k.lawn(0, e, -0.2, 0.96, 0.62); row(0, 1, 0.125, (X) => k.box(X, e, 0.17, 0.07, h * 0.08, 0.05, '#b29a7c')); k.box(0, e, 0.17, 1.02, h * 0.04, 0.09, TILE); for (const q of [-0.32, 0, 0.32]) { arch(k, q, 0.02, 0.195, 0.27, e * 0.84, '#8d7558'); arch(k, q, 0.02, 0.202, 0.22, e * 0.76, '#f3dfae', 'glow'); k.box(q + 0.05, 0.02, 0.206, 0.09, e * 0.46, 0.012, q ? '#3f6f8f' : '#a83a30'); k.box(q - 0.03, e * 0.22, 0.206, 0.01, e * 0.5, 0.008, '#7a5a42'); k.box(q, e * 0.48, 0.207, 0.2, 0.01, 0.008, '#7a5a42'); }
        k.box(0, 0, 0.36, 1, 0.02, 0.34, '#d2bd97'); small(k, 0.34, e, -0.3, 0.15, max(0.3, h * 0.5));
      },
    ],
    shop: [
      (k, W, h) => {   // a walk-up of the 1990s
        const g = 0.46, e = h - 0.16, n = max(1, round((e - g) / 0.42)), s = (e - g) / n, c = k.pick(['#dfe7e6', '#e9d9c4', '#cfe0e6', '#e8cfc6']), t = k.pick(['#5f93b4', '#b0705a', '#5fa08c']); k.box(0, 0, -0.06, 0.92, g, 0.8, '#8a9096'); pane(k, -0.1, 0.04, 0.346, 0.6, 0.27, '#ffe2a8'); k.box(0, g - 0.13, 0.36, 0.94, 0.13, 0.05, k.pick(['#1f6b57', '#c8372c', '#2b7fb0']));
        k.box(0, g, -0.02, 0.96, e - g, 0.88, c); each(n, (j) => { const Y = g + j * s; for (const [q, w] of [[-0.26, 0.38], [0.2, 0.3]]) { k.box(q, Y + s * 0.12, 0.46, w, s * 0.26, 0.12, t); k.box(q, Y + s * 0.38, 0.46, w - 0.03, s * 0.42, 0.1, k.rnd() < 0.35 ? '#ffe7b8' : '#88adc0'); k.box(q, Y + s * 0.8, 0.465, w + 0.02, s * 0.08, 0.13, WHITE); row(q, w - 0.02, 0.15, (X) => k.box(X, Y + s * 0.38, 0.514, 0.012, s * 0.42, 0.008, WHITE)); } side(k, 0.486, Y + s * 0.3, 0, 0.3, s * 0.44, '#88adc0'); });
        k.box(0, e, -0.02, 1, 0.05, 0.92, t); k.solid([-0.38, e + 0.06, 0.2], [0.12, e + 0.06, 0.2], [0.12, e + 0.16, 0], [-0.38, e + 0.16, 0], '#2f4f7a'); if (h > 1.4) post(k, 0.42, g + 0.1, 0.53, min(1, e - g - 0.2));
      },
      (k, W, h) => {   // a shop in the new Tang style
        const e = h - 0.36, m = e * 0.62; for (const [y, H, w, d] of [[0, m, 0.96, 0.86], [m + 0.1, e - m - 0.1, 0.74, 0.62]]) { const n = max(1, round(H / 0.6)), s = H / n; k.box(0, y, -0.02, w, H, d, LIME); each(n, (j) => { const Y = y + j * s; lit(k, 0, Y + s * 0.12, -0.02, w * 0.78, s * (y || j ? 0.44 : 0.62), d + 0.02, WARM); k.box(0, Y + s * 0.84, -0.02, w + 0.04, 0.05, d + 0.04, POST); }); const c = w > 0.8 ? 5 : 4; each(c, (j) => both((q) => k.box((j / (c - 1) - 0.5) * w, y, -0.02 + (q * d) / 2, 0.045, H, 0.045, POST))); both((q) => k.box((q * w) / 2, y, -0.02, 0.045, H, 0.045, POST)); }
        tiles(k, 0, m, -0.02, 1.16, 1.08, 0.16, 0.76, 0.64, { lift: 0.03 }); xieshan(k, 0, e, -0.02, 1.0, 0.92, 0.34, { lift: 0.03, end: LIME }); both((q) => lantern(k, q * 0.42, m - 0.16, 0.46, 0.055)); post(k, 0, m * 0.36, 0.45, min(0.5, m * 0.5), 7);
      },
    ],
    office: [
      (k, W, h) => {   // offices in the new Tang style
        const p = 0.44, r = min(1.0, h * 0.28), B = h - r, n = max(3, round((B - p) / 0.4)), s = (B - p) / n; k.box(0, 0, 0, 1.04, p, 0.98, '#a7afb2'); lit(k, 0, 0.06, 0, 0.8, p * 0.6, 1.0, '#ffe9bd'); k.box(0, p, 0, 0.9, B - p, 0.82, LIME); strips(k, 0, p, 0, 0.905, B - p, 0.825, n, '#6f92a4'); each(6, (j) => both((q) => k.box((j / 5 - 0.5) * 0.9, p, q * 0.42, 0.035, B - p, 0.035, POST))); each(3, (j) => both((q) => k.box(q * 0.46, p, (j / 3 - 0.33) * 0.8, 0.035, B - p, 0.035, POST))); for (const t of [p, p + s * n * 0.5, B - 0.06]) k.box(0, t, 0, 0.96, 0.06, 0.88, LIME);
        tiles(k, 0, B, 0, 1.12, 1.06, r * 0.2, 0.8, 0.72, { lift: 0.035 }); k.box(0, B + r * 0.1, 0, 0.74, r * 0.4, 0.62, LIME); lit(k, 0, B + r * 0.24, 0, 0.62, r * 0.2, 0.64, WARM); each(5, (j) => k.box((j / 4 - 0.5) * 0.74, B + r * 0.16, 0, 0.035, r * 0.34, 0.66, POST)); xieshan(k, 0, B + r * 0.5, 0, 1.06, 0.94, r * 0.46, { lift: 0.035, end: LIME });
      },
      (k, W, h) => {   // a software park
        const n = max(3, round(h / 1.0)), s = h / n; each(n, (j) => { const y = j * s, x = j % 2 ? -0.07 : 0.07, z = j % 4 > 1 ? 0.05 : -0.05, w = 0.9, d = 0.88, c = j % 2 ? '#b98a72' : '#e8ecec'; k.box(x, y, z, w - 0.04, s - 0.05, d - 0.04, '#8fb0bf'); strips(k, x, y, z, w - 0.03, s - 0.05, d - 0.03, 2, '#7797a8'); k.box(x, y + s - 0.08, z, w + 0.02, 0.08, d + 0.02, WHITE); row(x, w, j % 2 ? 0.18 : 0.26, (X) => k.box(X, y + 0.02, z + d / 2, 0.025, s - 0.1, 0.04, c)); row(z, d, 0.29, (Z) => k.box(x + w / 2, y + 0.02, Z, 0.04, s - 0.1, 0.025, c)); if (j) { k.greenTree(-x * 6.2, y, 0.43, 0.3); } }); k.box(0.1, h, -0.1, 0.5, 0.1, 0.4, '#5f9a4c'); each(3, (j) => k.greenTree(-0.1 + j * 0.2, h + 0.08, -0.1, 0.32));
      },
    ],
    round: [
      (k, W, h) => {   // 25+: an oval tower with its top cut at a slant
        const n = max(1, round(W / 1.75)), w = W / n, N = 16, F = max(7, round(h / 0.4)); row(0, W, w, (X, _, q) => { const rx = w * 0.47, tilt = (q % 2 ? -0.2 : 0.2) * min(1, h / 5), at = (a, t, e = 1) => { const b = ((a + 0.5) / N) * TAU, u = cos(b); return [X + u * rx * e, (h - 0.2 + u * tilt) * t, sin(b) * 0.49 * e]; }; skin(k, at, N, 7, ['#8fb5c6', '#a9c9d6'], '#6aa257'); each(F, (f) => band(k, at, N, (f + 1) / F - 0.002, 0.11, 1.05, WHITE)); lathe(k, X, 0, 0, [[0.5, 0], [0.5, 0.1]], STONE, undefined, 20); lit(k, X, 0.02, 0, rx * 1.3, 0.3, 0.86, '#ffe9bd'); each(3, (j) => k.greenTree(X + (j - 1) * rx * 0.45, h - 0.2 + (j - 1) * tilt * 0.45, 0, 0.36)); });
      },
    ],
    twin: [
      (k, W, h) => {   // 50+: a pair joined on top like a gate
        const w = min(W * 0.33, 1.1), o = W / 2 - w / 2 - 0.02, B = h - 0.3, t = min(1.3, h * 0.2), n = round(B / 0.42), s = B / n; k.box(0, 0, 0, W, 0.16, 1.06, STONE); both((q) => { const X = q * o; k.box(X, 0.16, 0, w, B - 0.16, 0.86, '#d9cdb8'); strips(k, X, 0.16, 0, w, B - t - 0.16, 0.86, n - round(t / s), '#7396a8'); row(X, w, 0.17, (x) => k.box(x, 0.16, 0, 0.045, B - t - 0.16, 0.92, '#e9e0cf')); k.box(X, B * 0.42, 0, w + 0.04, 0.1, 0.94, '#8c6a58'); lit(k, X, 0.18, 0, w * 0.7, 0.34, 0.94, '#ffe9bd'); });
        k.box(0, B - t, 0, W, t, 0.9, '#d9cdb8'); strips(k, 0, B - t, 0, W + 0.01, t, 0.91, 3, '#7396a8'); row(0, W, 0.3, (X) => k.box(X, B - t, 0, 0.04, t, 0.97, '#8c6a58')); k.box(0, B - t - 0.07, 0, W, 0.07, 0.96, '#8c6a58'); lit(k, 0, B - t - 0.09, 0, W - 2 * w - 0.12, 0.018, 0.6, '#ffdf9a'); tiles(k, 0, B + 0.03, 0, W + 0.02, 1.08, 0.18, W * 0.72, 0.56, { lift: 0.04 }); k.greenTree(0, 0.14, 0.2, 0.6); both((q) => k.beacon(q * W * 0.3, h + 0.08, 0));
      },
    ],
    cocoon: [
      (k, W, h) => {   // 100+: a tower folded from triangles of glass
        const w = min(W, 2.2) / 2 - 0.02, p = 0.6, H = h - p - 0.12, L = 6; foot(k, W, p); const P = (l, a) => { const r = (1 - 0.055 * l) * (l === L ? 0.94 : 1), t = ((a + (l % 2 ? 0.5 : 0)) / 4) * TAU + TAU / 8, e = l % 2 ? 0.98 : 1.3; return [min(1, max(-1, cos(t) * e)) * w * r, p + (H * l) / L, min(1, max(-1, sin(t) * e)) * 0.5 * r]; };
        each(L, (l) => each(4, (a) => { const A = P(l, a), B = P(l, a + 1), C = P(l + 1, l % 2 ? a + 1 : a), D = P(l + 1, l % 2 ? a + 2 : a + 1), u = round(H / L / 0.21); k.wall(B, A, C, C, ['#7fa7bd', '#a9cbda'][a % 2], undefined, [0, 0, 5 / 16, u / 16]); k.wall(B, C, D, D, ['#c0dbe5', '#93b9cb'][a % 2], undefined, [0, 0, 5 / 16, u / 16]); for (const [m, n] of [[A, B], [A, C], [B, C]]) k.beam(m, n, 0.05, WHITE); })); const T = [0, 1, 2, 3].map((a) => P(L, a)); k.solid(T[3], T[2], T[1], T[0], '#8fa6b2'); T.forEach((t, a) => k.beam(t, T[(a + 1) % 4], 0.06, WHITE)); lit(k, 0, p + H + 0.012, 0, w * 0.6, 0.1, 0.34, '#d9efff'); k.mast(0, p + H + 0.1, 0, 0.5);
      },
    ],
    garden: [
      (k) => {   // a playground with a small fort and a kite
        k.lawn(0, 0, 0, 1.06, 1.06); k.box(0.04, 0, 0.14, 0.92, 0.022, 0.62, '#e6d6ae'); both((q) => { const X = q * 0.26 - 0.06; k.box(X, 0, -0.18, 0.24, 0.42, 0.24, '#9aa6b0'); arch(k, X, 0.02, -0.056, 0.11, 0.2, '#4c6070'); both((e) => k.box(X + e * 0.09, 0.42, -0.18, 0.06, 0.06, 0.24, '#9aa6b0')); }); k.box(-0.06, 0.24, -0.18, 0.3, 0.04, 0.12, '#3f8fc0'); k.beam([-0.32, 0.36, -0.05], [-0.32, 0.05, 0.32], 0.13, '#f0c23c'); each(3, (j) => { k.beam([0.12 + j * 0.08, 0.4, -0.05], [0.12 + j * 0.08, 0.02, 0.16], 0.016, '#d8453a'); k.beam([0.1, 0.12 + j * 0.1, 0.11 - j * 0.055], [0.3, 0.12 + j * 0.1, 0.11 - j * 0.055], 0.016, '#d8453a'); });
        k.beam([0.4, 0.05, 0.36], [0.28, 1.05, 0.1], 0.008, '#ffffff'); k.solid([0.28, 0.92, 0.1], [0.4, 1.06, 0.08], [0.28, 1.24, 0.06], [0.16, 1.06, 0.08], '#e2492f'); k.greenTree(-0.4, 0, -0.42, 0.9); k.greenTree(0.4, 0, -0.42, 1.05);
      },
    ],
    pond: [
      (k, W, h) => {   // a square of fountains
        k.lawn(0, 0, 0, 1.08, 1.08); k.box(0, 0, 0, 0.98, 0.03, 1.02, '#d3d5d0'); each(3, (j) => { const z = -0.3 + j * 0.3, y = 0.16 - j * 0.06; k.box(0, 0, z, 0.74, y, 0.28, STONE); sheet(k, 0, y + 0.012, z, 0.33, 0.11); const J = [0.52, 0.34, 0.2][j]; each(5 - (j === 1), (q) => { const X = (q - (4 - (j === 1)) / 2) * 0.13; lit(k, X, y, z, 0.03, J * (q % 2 ? 0.8 : 1), 0.022, '#e4f5fc'); }); });
        both((s) => { for (const z of [-0.36, 0.36]) { k.box(s * 0.44, 0.03, z, 0.06, 0.34, 0.06, LIME); lit(k, s * 0.44, 0.37, z, 0.08, 0.08, 0.08, '#ffdf9a'); k.box(s * 0.44, 0.45, z, 0.11, 0.02, 0.11, POST); } }); for (const [a, b] of [[-0.44, -0.18], [0.44, -0.18], [-0.44, 0.18], [0.44, 0.18]]) small(k, a, 0.02, b, 0.09, 0.44);
      },
    ],
    meadow: [
      (k, W) => {   // wheat before the harvest
        k.lawn(0, 0, 0, W + 0.06, 1.1); for (const [z, d] of [[-0.32, 0.4], [0.36, 0.3]]) { k.box(0, 0, z, W, 0.1, d, '#d8b650'); row(0, W, 0.13, (X, w, q) => k.box(X, 0.1, z, 0.06, 0.05 + 0.02 * (q % 3), d - 0.03, q % 2 ? '#e6c866' : '#cfa844')); } path(k, 0, 0, 0.04, W + 0.04, 0.16, undefined, '#d2bd97');
        row(0, W, 1.2, (X, w, q) => { scholar(k, X + 0.3, 0, 0.12, 0.85, ['#7c9f4a', '#8aa84f']); fruit(k, X + 0.3, 0.12, 0.85); pomegranate(k, X - 0.36, 0, -0.08, 0.5); });
      },
    ],
    tree: [
      (k) => { k.lawn(0, 0, 0, 1, 1); lathe(k, 0, 0, 0, [[0.26, 0], [0.26, 0.09], [0.16, 0.09]], '#c3c9c8', undefined, 10); scholar(k, 0, 0, 0, 1.4 + k.rnd() * 0.25); },   // an old scholar tree
      (k) => { k.lawn(0, 0, 0, 1, 1); tree(k, 0, 0, 0, 0.36, 1.5 + k.rnd() * 0.3, 'tall', '#e8c23f', undefined, 0.26); k.box(0, 0.016, 0.04, 0.6, 0.012, 0.56, '#dcc25a'); },   // a ginkgo in autumn
    ],
    corner: [
      null,
      (k) => { k.lawn(0, 0, 0, 1.2, 1.2); path(k, 0, 0, 0.08, 0.98, 0.72, undefined, '#c9cdca'); stall(k, -0.14, 0.025, -0.04, k.pick(['#c9452f', '#2f7fa8']), undefined, 0.52, ['#e9d9a4', '#c98a4a', '#f3ead2']); each(2, (j) => { lathe(k, -0.24 + j * 0.2, 0.22, -0.02, [[0.075, 0], [0.075, 0.05], [0, 0.07]], '#c9a26a', undefined, 8); }); stools(k, 0.32, 0.025, 0.14, undefined, '#3f8fc0'); scholar(k, 0.36, 0, -0.38, 0.9); },   // steamed buns
    ],
  },
  kerb: {
    light: '#ffe0b0', birds: '#3d4a57',
    lamp(k, x, y, z) { k.box(x, y, z, 0.09, 0.08, 0.09, STONE); k.box(x, y, z, 0.035, 0.74, 0.035, '#4b5863'); lit(k, x, y + 0.74, z, 0.1, 0.15, 0.1, '#fff0cf'); k.box(x, y + 0.72, z, 0.13, 0.025, 0.13, '#4b5863'); hip(k, x, y + 0.9, z, 0.19, 0.19, 0.07, '#4b5863'); },
    tree: (k, x, y, z, s = 1) => tree(k, x, y, z, 0.21 * s, (0.92 + k.rnd() * 0.22) * s, k.rnd() < 0.7 ? 'round' : 'tall', k.pick([...LEAF, ...LEAF, '#8aa84f']), undefined, 0.42),
    side(k, x, y, a, b) { row((a + b) / 2, b - a, 1.2, (Z, w) => { k.box(x, y, Z - w / 2, 0.05, 0.19, 0.05, '#dfe2df'); k.box(x, y + 0.04, Z, 0.022, 0.09, w - 0.05, '#dfe2df'); }); },
  },
  block: { size: [-48, 66, -33, 46], land: [] },
  tells: {
    tree: ['Pomegranate tree|Red flowers, small leaves', 'A scholar tree|Old and wide, with a round bench', 'A ginkgo in autumn|Yellow leaves all around it'],
    meadow: ['Park at the moat|Water, a running path and willows', 'Wheat before the harvest|Golden rows and persimmon trees'],
    house: ['Half-roof courtyard|Narrow, with roofs that lean to the yard', 'A brick house in a village|Maize dries on the flat roof', 'A cave house|Three arched rooms, grass on the roof'],
    garden: ['Pomegranate garden|A stone table under trees in flower', 'A playground with a small fort|Notched towers, a slide and a kite'],
    shop: ['Old street shop|Lattice windows, lanterns and food', 'A walk-up of the 1990s|Bays over the street, a noodle shop below', 'A shop in the new Tang style|White walls, brown posts, wide eaves'],
    pond: ['Tang garden|A pavilion, a bent bridge and a willow', 'A square of fountains|Three steps of water with jets'],
    office: ['Bay window flats|Brown tiles below, cream walls above', 'Offices in the new Tang style|Pale walls under deep grey eaves', 'A software park|Shifted glass boxes with trees on the steps'],
    round: ['Pleated tower|Glass folded like a fan', 'Garden oval|White balconies, a garden on the slanted roof'],
    twin: ['Crystal pair|Square at the foot, eight-sided at the top', 'A pair like a gate|Two slabs under one wide roof'],
    cocoon: ['Tiered tower|Steel eaves at every step, a lantern on top', 'Folded tower|Large triangles of light and dark glass'],
    sky: ['Silver rib tower|Ribs from the street up to an open crown'],
  },
  secrets: [   // stories about the city, for the person who walks there
    { kind: 'shop', sign: 'Roujiamo', title: 'The oldest burger?', text: 'Crisp flat bread, cut open and filled with pork that was stewed for hours with spices. In the Muslim streets it is usually beef with cumin and pepper. Many people call it the Chinese hamburger.', link: 'https://en.wikipedia.org/wiki/Roujiamo' },
    { kind: 'shop', sign: 'Biangbiang noodles', title: 'A bill paid with a word', text: 'These noodles are as thick and long as a belt. Their name is one character of almost 60 strokes, and you will not find it in a modern dictionary. A popular tale says that a student made it up to get out of paying for the noodles.', link: 'https://en.wikipedia.org/wiki/Biangbiang_noodles' },
    { kind: 'shop', sign: 'Paomo', title: 'Break your own bread', text: 'First you break your bread into pieces as small as your thumb. Then the cook takes them back and turns them into a hot stew with lamb. Legend says that a traveller once tore his last dry pancakes into lamb soup. Later he became emperor, and he came back for the same soup.', link: 'https://en.wikipedia.org/wiki/Paomo' },
    { kind: 'plaque', sign: 'Banpo', title: 'A village before the city', text: 'People lived here more than 6,000 years ago, in round houses of mud and wood with thatched roofs. They ate millet and painted their bowls. On one of these you see a human face together with fish.', link: 'https://en.wikipedia.org/wiki/Banpo' },
    { kind: 'plaque', sign: 'Xi\'an Stele', title: 'A stone in two languages', text: 'This stone from 781 tells in Chinese and Syriac how Christians came to China. It lay in the ground until the 1620s. In 1907 a Danish adventurer wanted to take it to Europe. The officials here said no, and he left with a copy.', link: 'https://en.wikipedia.org/wiki/Xi%27an_Stele' },
    { kind: 'plaque', sign: 'Chang\'an', title: '300 beats at noon', text: 'In Tang times the city was called Chang\'an, perpetual peace. Up to a million people lived inside its walls. At noon 300 beats on a drum opened the markets. Japan built its old capitals Nara and Kyoto after this model.', link: 'https://en.wikipedia.org/wiki/Chang%27an' },
    { kind: 'gem', sign: 'Stone books', title: 'A library you cannot lend', text: 'In 833 the emperor had twelve classic books cut into stone, so that scholars always had a text to check. It took until 837. The 114 tablets carry more than 650,000 characters, and they still stand in Xi\'an.', link: 'https://en.wikipedia.org/wiki/Kaicheng_Stone_Classics' },
    { kind: 'gem', sign: 'Great Mosque', title: 'A mosque without a dome', text: 'The Great Mosque was founded in 742. It is built in the Chinese way, with gardens and pavilions, but it faces west, towards Mecca. Inside the prayer hall, wooden panels carry the words of the Quran.', link: 'https://en.wikipedia.org/wiki/Great_Mosque_of_Xi%27an' },
    { kind: 'gem', sign: 'The well', title: 'The farmers who dug a well', text: 'In March 1974 some farmers dug a well and found soldiers of clay. There are more than 8,000 of them. They were once painted in pink, red, green and purple. In the dry air the old paint can peel off within minutes.', link: 'https://en.wikipedia.org/wiki/Terracotta_Army' },
    { kind: 'lantern', sign: 'The dragon', title: 'A tower to hold a dragon', text: 'A legend tells of a dragon in a river under the city, which made the ground shake. Smiths forged a long iron chain to bind it. Then 5,000 workers built day and night on the Bell Tower, to keep the dragon down.', link: 'https://en.wikipedia.org/wiki/Bell_Tower_of_Xi%27an' },
    { kind: 'lantern', sign: 'The river bell', title: 'The bell that was lost', text: 'A bell from 1192 hung in a temple at the Wei River, until the river moved and the bell sank into its bank. Centuries later it was found again and brought to the Small Wild Goose Pagoda. Its morning sound is one of the eight famous scenes of the old city.', link: 'https://en.wikipedia.org/wiki/Small_Wild_Goose_Pagoda' },
    { kind: 'lantern', sign: 'Lantern wheel', title: '50,000 lights in one wheel', text: 'On the nights of the lantern festival nobody had to be home early, and all of Chang\'an went for a walk. In 713 a wheel of lanterns stood at a gate, about 60 metres high and hung with silk. People could see its 50,000 lights from miles away.', link: 'https://en.wikipedia.org/wiki/Chang%27an' },
  ],
  places: [{ name: 'South Gate of the City Wall', is: 'Also called Yongning Gate, the oldest gate of the city wall', at: [31, 7.4, 21], find: '西安城墙 永宁门' }, { name: 'Bell Tower', is: 'Built in 1384 under dark green tiles, where four big streets meet', at: [31, 7.2, 8], find: '西安钟楼' }, { name: 'Drum Tower', is: 'Built in 1380, with 24 drums outside for the 24 parts of the year', at: [30.5, 6.4, -7], find: '西安鼓楼' }, { name: 'Giant Wild Goose Pagoda', is: 'Built around 652 for the books that the monk Xuanzang brought from India', at: [53, 13, 33.5], find: '大雁塔 西安' }, { name: 'Small Wild Goose Pagoda', is: 'Tang pagoda from 707 to 709, thirteen of its fifteen storeys are left', at: [-10, 8.6, 33.5], find: '小雁塔 西安' }, { name: 'Terracotta Army', is: 'The hall over the largest pit, where clay soldiers stand in long rows', at: [56, 3, -4], find: '秦始皇帝陵博物院 西安' }, { name: "Chang'an Tower", is: 'Steel tower in the style of the Tang, 99 metres high, for the Expo of 2011', at: [54, 19.8, -21.5], find: '长安塔 西安世博园' }],

  landmarks(kit) {
    const { THREE, add, slab, std, rnd, pick, parkMat, landMat, onMode, scene } = kit, wet = kit.water(new THREE.MeshBasicMaterial(), { flow: [0.25, 0.1], scale: 1.5 }); onMode((mode, c) => wet.color.set(c.lake));
    const shore = (x, y, z, w, d, dent, n, ph) => { const s = new THREE.Shape(); each(28, (j) => { const a = (j / 28) * TAU, r = 1 + dent * sin(a * n + ph); s[j ? 'lineTo' : 'moveTo'](cos(a) * w * r, sin(a) * d * r); }); add(new THREE.ShapeGeometry(s).rotateX(-Math.PI / 2), wet, x, y, z); };
    const lamps = [[31, 4.5, 14.4, 13, 13], [30, 4.4, -1.6, 11, 9], [31, 3.4, 35, 13, 10], [53, 6, 41, 17, 17], [-10, 4, 39, 12, 10], [56, 4, 18, 12, 9]].map(([x, y, z, r, n]) => { const o = new THREE.PointLight('#ffc47c', 0, r, 1); o.position.set(x, y, z); scene.add(o); return [o, n]; }); onMode((mode) => lamps.forEach(([o, n]) => (o.intensity = mode === 'night' ? n : 0)));   // light on the old buildings in the evening
    // lines of light, only at night
    const np = [], nc = [], hue = new THREE.Color(), neon = (a, b, col = '#ffc65e', t = 0.05) => { hue.set(col); for (const [u, v, w] of [[0, t, 0], [t, 0, 0], [0, 0, t]]) for (const [p, s] of [[a, -1], [b, -1], [b, 1], [a, -1], [b, 1], [a, 1]]) { np.push(p[0] + s * w, p[1] + s * u, p[2] + s * v); nc.push(hue.r, hue.g, hue.b); } }, k = { ...kit, neon };

    // the ground inside the wall, and the moat
    const T = 1.4, [L, R, B, F] = [-35, 41, -20.5, 21], GX = 31;
    add(slab(R - L + 2.6, F - B + 2.6, 1, 1.188), landMat, (L + R) / 2, -1.2, (B + F) / 2); add(slab(11, 13, 0.6, 1.176), landMat, GX, -1.2, F + 6.2);
    const ring = (o, bump) => [[L - o, F + o], [GX - bump, F + o], [GX - bump, F + 9.6 + o], [GX + bump, F + 9.6 + o], [GX + bump, F + o], [R + o, F + o], [R + o, B - o], [L - o, B - o]], [bankIn, bankOut] = [ring(3, 6.1), ring(5.4, 8.5)];
    { const s = new THREE.Shape(bankOut.map(([x, z]) => new THREE.Vector2(x, -z))); s.holes.push(new THREE.Shape(bankIn.map(([x, z]) => new THREE.Vector2(x, -z)))); add(new THREE.ShapeGeometry(s).rotateX(-Math.PI / 2), wet, 0, -1.17, 0); }
    for (const P of [bankIn, bankOut]) P.forEach(([x, z], j) => { const [u, v] = P[(j + 1) % 8]; k.box((x + u) / 2, -1.2, (z + v) / 2, abs(u - x) + 0.16, 0.12, abs(v - z) + 0.16, '#c9cdc8'); });

    // the city wall with its bastions
    const run = (k, a, b) => {
      const c = (a + b) / 2, w = b - a; k.solid([a, -1.2, 1.5], [b, -1.2, 1.5], [b, T, 1.2], [a, T, 1.2], BRICK); k.solid([b, -0.02, -1.42], [a, -0.02, -1.42], [a, T, -1.2], [b, T, -1.2], BRICK); k.solid([a, T, 1.2], [b, T, 1.2], [b, T, -1.2], [a, T, -1.2], PAVE); for (const e of [a, b]) k.solid([e, -1.2, 1.5], [e, -1.2, -1.42], [e, T, -1.2], [e, T, 1.2], COURSE);
      for (const y of [-0.7, -0.2, 0.3, 0.8]) { k.box(c, y, 1.5 - (0.3 * (y + 1.2)) / 2.6, w, 0.035, 0.03, COURSE); if (y > 0) k.box(c, y, -1.42 + (0.22 * y) / T, w, 0.03, 0.03, COURSE); } crenels(k, c, T, 1.14, w); k.box(c, T, -1.15, w, 0.1, 0.08, BRICK); k.neon([a, T + 0.3, 1.2], [b, T + 0.3, 1.2]); k.neon([a, T + 0.14, -1.2], [b, T + 0.14, -1.2]);
    };
    const bastion = (k, x, hut) => { const o = spin(k, 0, 0), z = 2; mass(o, x, z, 2.3, 1.7); o.box(x, T, z - 0.1, 2.1, 0.012, 1.5, PAVE); crenels(o, x, T, z + 0.8, 2.3); both((s) => { o.box(x + s * 1.1, T, z, 0.1, 0.09, 1.5, BRICK); each(3, (j) => o.box(x + s * 1.1, T + 0.09, z + 0.45 - j * 0.44, 0.1, 0.16, 0.24, BRICK)); }); k.neon([x - 1.15, T + 0.3, z + 0.87], [x + 1.15, T + 0.3, z + 0.87]); if (hut) { timber(o, x, T, 1.35, 1.3, 0.5, 0.8, 3, 2, { t: 0.05 }); xieshan(o, x, T + 0.5, 1.35, 1.75, 1.25, 0.5, { lift: 0.05, t: 0.03 }); } };
    // a gate: a passage and a tower of three eaves
    const tower = (k, s = 1) => { const y = T + 0.02; k.box(0, T, -0.3, 8.8, 0.012, 3.5, PAVE); k.box(0, -0.02, -1.75, 9.4, T + 0.02, 0.75, BRICK); each(2, (j) => both((q) => k.box(q * (1.55 + j), 0, -1.76, 0.5, 0.02, 0.8, PAVE))); const w = 6.6 * s, d = 2.2, z = -0.45; timber(k, 0, y, z, w, 0.95, d, 7, 3, { t: 0.1 }); tiles(k, 0, y + 0.95, z, w + 1.3, d + 1.25, 0.42, w * 0.9, d * 0.8, { m: 2, rim: GREEN, lift: 0.09 }); deck(k, 0, y + 1.32, z, w * 0.95, d * 0.98); timber(k, 0, y + 1.39, z, w * 0.86, 0.72, d * 0.74, 7, 2, { t: 0.08 }); tiles(k, 0, y + 2.1, z, w + 0.6, d + 0.7, 0.34, w * 0.84, d * 0.66, { m: 2, rim: GREEN, lift: 0.09 }); k.box(0, y + 2.36, z, w * 0.82, 0.26, d * 0.64, BAND); xieshan(k, 0, y + 2.6, z, w + 0.5, d + 0.7, 1.35, { m: 2, rim: GREEN, lift: 0.1, end: RED }); frame(k, 0, y + 0.95, z, w + 1.3, d + 1.25); frame(k, 0, y + 2.1, z, w + 0.6, d + 0.7); frame(k, 0, y + 2.6, z, w + 0.5, d + 0.7); };
    const passage = (k, z, d, w = 1.05) => { k.box(0, 1.08, z, w * 2, T - 1.08, d, BRICK); k.box(0, 0.96, z, 1.2, 0.03, d - 0.02, '#5c6770'); both((s) => { for (const q of [-1, 1]) k.solid([s * w, 0.62, z + (q * d) / 2], [s * 0.5, 1.08, z + (q * d) / 2], [s * w, 1.08, z + (q * d) / 2], [s * w, 1.08, z + (q * d) / 2], BRICK); k.box(s * (w + 0.1), -0.02, z, 0.2, T, d + 0.05, COURSE); }); };
    const causeway = (k, z0, z1) => { both((s) => { k.box(s * 1.02, -0.02, (z0 + z1) / 2, 0.07, 0.05, z1 - z0, STONE); each(7, (j) => k.box(s * 1.02, 0, z0 + ((z1 - z0) * j) / 6, 0.09, 0.32, 0.09, WHITE)); k.box(s * 1.02, 0.18, (z0 + z1) / 2, 0.05, 0.05, z1 - z0, WHITE); for (const q of [0.3, 0.7]) arch(spin(k, s * 1.012, z0 + (z1 - z0) * q, s > 0 ? 1 : 3), 0, -1.16, 0, 1.1, 0.8, '#4a5a64'); }); };
    // each side: its middle, quarter turns, length, gate, bastions
    for (const [X, Z, q, len, g, spots] of [[3, F, 0, 76, GX - 3, [-30, -22, -14, -6, 2, 10, 18]], [R, 0.25, 1, 41.5, -7.75, [-14.6, 2.2, 11.6]], [3, B, 2, 76, 3, [-30, -22, -14, -5, 11, 20, 30]], [L, 0.25, 3, 41.5, -0.25, [-14, -7.6, 7.2, 14]]]) {
      const o = spin(k, X, Z, q); run(o, -len / 2, g - 1.05); run(o, g + 1.05, len / 2); spots.forEach((x, j) => bastion(o, x, j % 3 === 1)); const G = spin(k, ...(q === 0 ? [X + g, Z] : q === 1 ? [X, Z - g] : q === 2 ? [X - g, Z] : [X, Z + g]), q); passage(G, 0, 2.5); tower(G, q ? 0.86 : 1); if (q) { causeway(G, 1.6, 5.9); both((s) => { mass(G, s * 1.9, 2, 1.5, 1.3); crenels(G, s * 1.9, T, 2.58, 1.5); }); }
    }
    // the corners: three square bastions with a tower, and the round one in the southwest
    for (const [x, z, sx, sz] of [[L, B, -1, -1], [R, B, 1, -1], [R, F, 1, 1]]) { const o = spin(k, x + sx * 0.5, z + sz * 0.5); mass(o, 0, 0, 4.4, 4.4, T + 0.06); o.box(0, T + 0.06, 0, 4.2, 0.012, 4.2, PAVE); crown(o, T + 0.06, 4.4, 4.4); timber(o, 0, T + 0.07, 0, 2.3, 0.85, 2.3, 3, 3); tiles(o, 0, T + 0.92, 0, 3.4, 3.4, 0.36, 1.9, 1.9, { m: 2, rim: GREEN, lift: 0.08 }); timber(o, 0, T + 1.22, 0, 1.75, 0.5, 1.75, 3, 3, { t: 0.06 }); xieshan(o, 0, T + 1.72, 0, 2.8, 2.6, 1.0, { m: 2, rim: GREEN, lift: 0.08, end: RED }); frame(o, 0, T + 0.92, 0, 3.4, 3.4); frame(o, 0, T + 1.72, 0, 2.8, 2.6); }
    { const [x, z] = [L - 0.3, F + 0.3], N = 28; lathe(k, x, -1.2, z, [[2.75, 0], [2.5, T + 1.26], [0, T + 1.261]], BRICK, undefined, N); for (const y of [-0.7, -0.2, 0.3, 0.8]) lathe(k, x, y, z, [[2.75 - (y + 1.2) * 0.092, 0], [2.75 - (y + 1.2) * 0.092, 0.035]], COURSE, undefined, N); each(N, (j) => { const a = (j / N) * TAU; k.box(x + cos(a) * 2.38, T + 0.06, z + sin(a) * 2.38, 0.26, j % 2 ? 0.26 : 0.1, 0.26, BRICK); }); kiosk(k, x, T + 0.06, z, 1.5, 2.1); }

    // South Gate: the main tower, a court between walls, the arrow tower, the low gate at the drawbridge
    { const o = spin(k, GX, F); both((s) => { const e = spin(o, s * 4.75, 5.2, s > 0 ? 1 : 3); mass(e, 0, 0, 7.8, 1.5); e.box(0, T, 0, 7.8, 0.012, 1.3, PAVE); crenels(e, 0, T, 0.7, 7.8); e.neon([-3.9, T + 0.3, 0.76], [3.9, T + 0.3, 0.76]); });
      const z = 9.2; both((s) => { mass(o, s * 3.4, z, 4.7, 2.3); crenels(o, s * 3.4, T, z + 1.1, 4.7); }); passage(o, z, 2.3); o.box(0, T, z, 11.4, 0.012, 2.0, PAVE); crenels(o, 0, T, z + 1.1, 2.1); o.neon([-5.7, T + 0.3, z + 1.18], [5.7, T + 0.3, z + 1.18]);
      const w = 7.4, d = 1.5, y = T + 0.012, H = 2.05, A = z - 0.12; o.box(0, y, A, w, H, d, '#99a3ac'); for (const t of [0.24, 0.49, 0.74]) o.box(0, y + H * t, A, w + 0.03, 0.03, d + 0.03, COURSE); each(4, (f) => { const Y = y + 0.14 + f * 0.5; each(12, (j) => { const X = ((j + 0.5) / 12 - 0.5) * w; o.box(X, Y, A, 0.3, 0.27, d + 0.04, '#6d2f28'); lit(o, X, Y + 0.05, A, 0.16, 0.16, d + 0.06, '#b9764a'); }); each(3, (j) => o.box(0, Y, A + (j - 1) * 0.45, w + 0.04, 0.27, 0.24, '#6d2f28')); });
      tiles(o, 0, y + H - 0.02, A, w + 1.1, d + 1.1, 0.4, w * 0.95, d * 0.86, { m: 2, rim: GREEN, lift: 0.09 }); o.box(0, y + H + 0.34, A, w * 0.93, 0.26, d * 0.8, BAND); xieshan(o, 0, y + H + 0.58, A, w + 0.7, d + 0.95, 1.2, { m: 2, rim: GREEN, lift: 0.1, end: RED }); frame(o, 0, y + H, A, w + 1.1, d + 1.1); frame(o, 0, y + H + 0.58, A, w + 0.7, d + 0.95);
      const c = 11.7; both((s) => { mass(o, s * 2.1, c, 2.1, 1, 1); crenels(o, s * 2.1, 1.0, c + 0.45, 2.1); }); o.box(0, 0.99, c, 2.2, 0.18, 1.0, BRICK); o.box(0, 1.0, c, 6.1, 0.012, 0.8, PAVE); timber(o, 0, 1.17, c, 3.4, 0.6, 0.8, 3, 1, { t: 0.07 }); xieshan(o, 0, 1.77, c, 4.3, 1.5, 0.75, { rim: GREEN, lift: 0.07, end: RED }); frame(o, 0, 1.77, c, 4.3, 1.5); causeway(o, 12.4, 15.2); }

    // the Bell Tower, 36 m high: three eaves of green tiles, a golden top
    { const o = spin(k, GX, 8), G = { col: GREEN, rim: '#255b50', m: 2, lift: 0.12 }, b = 1.5; lathe(o, 0, 0, 0, [[4.72, 0], [4.72, 0.1], [0, 0.1]], '#cdd2cd', undefined, 32); o.box(0, 0.09, 0, 6.3, b - 0.09, 6.3, BRICK); lines(o, 0, 0, 6.3, 6.3, FEET); o.box(0, b, 0, 6.2, 0.012, 6.2, PAVE); crown(o, b, 6.3, 6.3); each(4, (q) => { const s = spin(o, 0, 0, q); door(s, 0.1, 3.175, 1.3, 1.1); });
      timber(o, 0, b + 0.01, 0, 4.1, 1.05, 4.1, 5, 5, { t: 0.12 }); tiles(o, 0, b + 1.06, 0, 5.7, 5.7, 0.5, 3.7, 3.7, G); deck(o, 0, b + 1.5, 0, 4.0, 4.0); timber(o, 0, b + 1.57, 0, 3.2, 0.85, 3.2, 5, 5, { t: 0.1 }); tiles(o, 0, b + 2.42, 0, 4.9, 4.9, 0.42, 3.0, 3.0, G); o.box(0, b + 2.78, 0, 2.95, 0.3, 2.95, BAND); tiles(o, 0, b + 3.06, 0, 4.4, 4.4, 1.5, 0.2, 0.2, { ...G, m: 4, lift: 0.14 }); lathe(o, 0, b + 4.5, 0, [[0.2, 0], [0.24, 0.08], [0.12, 0.14], [0.21, 0.28], [0.17, 0.42], [0.05, 0.52], [0, 0.72]], '#f0bd45', undefined, 10); for (const [y, w] of [[1.06, 5.7], [2.42, 4.9], [3.06, 4.4]]) frame(o, 0, b + y, 0, w, w); for (const [a, c] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) o.neon([a * 2.2, b + 3.2, c * 2.2], [a * 0.1, b + 4.55, c * 0.1]); }

    // the Drum Tower, 34 m high, with its rows of drums
    { const o = spin(k, 30.5, -7), G = { m: 2, rim: GREEN, lift: 0.12 }, b = 1.5, W = 9.8, D = 6.9; o.box(0, -0.01, 0, W, b + 0.01, D, BRICK); lines(o, 0, 0, W, D, FEET); o.box(0, b, 0, W - 0.1, 0.012, D - 0.1, PAVE); crown(o, b, W, D); for (const q of [0, 2]) { const s = spin(o, 0, 0, q); door(s, 0.01, D / 2 + 0.025, 1.4, 1.2); each(12, (j) => { const X = (j < 6 ? -4 : 1.35) + (j % 6) * 0.53; s.box(X, b, 2.75, 0.24, 0.26, 0.3, POST); each(10, (n) => { const p = (a, r, z) => [X + cos((a / 10) * TAU) * r, b + 0.44 + sin((a / 10) * TAU) * r, z], c = [X, b + 0.44, 2.98]; s.solid(p(n + 1, 0.21, 2.6), p(n, 0.21, 2.6), p(n, 0.19, 2.97), p(n + 1, 0.19, 2.97), '#b93a2b'); s.solid(p(n, 0.19, 2.97), p(n + 1, 0.19, 2.97), c, c, '#efe2c4'); }); }); }
      timber(o, 0, b + 0.01, 0, 7.0, 1.05, 3.9, 7, 4, { t: 0.12 }); tiles(o, 0, b + 1.06, 0, 8.5, 5.4, 0.5, 6.5, 3.4, G); deck(o, 0, b + 1.5, 0, 6.8, 3.7); timber(o, 0, b + 1.57, 0, 6.0, 0.85, 2.9, 7, 3, { t: 0.1 }); tiles(o, 0, b + 2.42, 0, 7.6, 4.5, 0.42, 5.8, 2.7, G); o.box(0, b + 2.78, 0, 5.7, 0.3, 2.65, BAND); xieshan(o, 0, b + 3.06, 0, 7.2, 4.1, 1.5, { ...G, end: RED, lift: 0.14 }); for (const [y, w, d] of [[1.06, 8.5, 5.4], [2.42, 7.6, 4.5], [3.06, 7.2, 4.1]]) frame(o, 0, b + y, 0, w, d); }
    k.lawn(-2.4, -0.012, 17.8, 60, 1.6); k.lawn(1, -0.012, -17.6, 62, 1.6); k.lawn(38.4, -0.012, -4, 1.8, 20);
    // the square between the two towers
    each(10, (j) => { if (j % 2 === (j > 4 ? 0 : 1)) k.box(26.6 + (j % 5) * 2, -0.011, -2.4 + (j > 4 ? 1.7 : 0), 1.86, 0.06, 1.5, '#86ab62'); });
    // the food street behind the Drum Tower
    for (const [z, q] of [[-17.5, 0], [-13.5, 2]]) each(9, (j) => kit.resize(1.55, [0, 0], [25 + j * 1.62, z], () => xian.models.shop(spin(k, 0, 0, q), 0, -0.44, 0, 1, 1.1 + 0.28 * ((j * 7) % 3), -1))); each(8, (j) => { const X = 25 + j * 1.8; k.beam([X, 1.25, -16.8], [X, 1.25, -14.2], 0.015, '#4b5863'); each(2, (q) => lantern(k, X, 1.06, -15.9 + q * 0.8, 0.07)); });

    // a lotus lake, and lanes of courtyard houses
    { add(slab(9.6, 14.6, 2, 0.05), parkMat, -28.4, -0.012, -10.2); shore(-28.6, 0.055, -10.2, 3.4, 5.6, 0.12, 2, 0.6); for (const e of [0, 1]) k.beam([-28.6 + e * 1.6, 0.12, -10.2 + e * 0.6], [-27 + e * 2.6, 0.12, -9.6 + e * 0.3], 0.34, STONE); kiosk(k, -28.8, 0.02, -10.4, 1.5, 2.2); lotus(k, -28.8, 0.075, -13.4, 3.6, 2.4, 34); lotus(k, -28.2, 0.075, -7, 3, 1.8, 20); each(9, (j) => { const a = j * 0.7 + 0.3; weep(k, -28.6 + cos(a) * 4.1, 0.03, -10.2 + sin(a) * 6.5, 0.4, 1.5 + rnd() * 0.4); }); }
    each(4, (r) => each(5, (j) => { if (r === 3 && j === 2) return; halfHouse(k, -31.6 + j * 1.7, -0.011, 3.7 + r * 3.7, 1.44, 2.5, 1.15 + 0.12 * ((r + j) % 3), pick(xian.paint), pick(xian.roofs)); }));

    // the Giant Wild Goose Pagoda: seven floors of pale brown brick, 64.5 m high
    { const o = spin(k, 53, 33.5), y0 = -1.2, C = '#c4a47b', D = '#ab8a63', E = '#d6bb94'; o.box(0, y0, 0, 9.4, 0.42, 9.4, '#bcb9ae'); o.box(0, y0 + 0.42, 0, 8.7, 0.42, 8.7, '#c8bfa9'); const rail = (w, y) => each(4, (q) => { const s = spin(o, 0, 0, q); both((e) => { s.box(e * (w / 4 + 0.35), y + 0.16, w / 2 - 0.08, w / 2 - 0.7, 0.05, 0.05, WHITE); row(e * (w / 4 + 0.35), w / 2 - 0.7, 0.5, (X) => s.box(X, y, w / 2 - 0.08, 0.06, 0.24, 0.06, WHITE)); }); each(4, (j) => s.box(0, y0, w / 2 + 0.42 - j * 0.12, 1.3, (y - y0) * ((j + 1) / 4), 0.13, STONE)); }); rail(9.4, y0 + 0.42); rail(8.7, y0 + 0.84);
      let y = y0 + 0.84; [[5.0, 1.95, 9], [4.5, 1.65, 9], [4.02, 1.5, 7], [3.56, 1.36, 7], [3.12, 1.24, 5], [2.7, 1.14, 5], [2.3, 1.06, 5]].forEach(([w, h, n], f) => { const b = h * 0.8; o.box(0, y, 0, w, h, w, C); if (!f) o.box(0, y, 0, w + 0.14, 0.16, w + 0.14, D); [[0.05, 0], [0.1, 0.055], [0.16, 0.11], [0.2, 0.165]].forEach(([e, u], j) => o.box(0, y + b + u * h * 0.9, 0, w + e * 2, 0.06 * h * 0.9, w + e * 2, j % 2 ? E : D));
        each(4, (q) => { const s = spin(o, 0, 0, q), a = w / n; each(n + 1, (j) => s.box((j / n - 0.5) * (w - 0.08), y, w / 2, 0.07, b, 0.07, D)); s.box(0, y + b - 0.1, w / 2, w, 0.06, 0.07, D); arch(s, 0, y + (f ? 0.12 : 0.02), w / 2 + 0.045, a * 1.24, b * 0.74, E); arch(s, 0, y + (f ? 0.12 : 0.02), w / 2 + 0.052, a * 0.8, b * 0.62, '#7a4f30', 'glow'); }); frame(o, 0, y + h - 0.02, 0, w + 0.42, w + 0.42, '#ffb95a', 0.035); y += h; });
      tiles(o, 0, y, 0, 2.7, 2.7, 0.75, 0.5, 0.5, { col: '#8f8270', rim: D, lift: 0, m: 2 }); lathe(o, 0, y + 0.7, 0, [[0.32, 0], [0.36, 0.14], [0.2, 0.24], [0.27, 0.42], [0.14, 0.6], [0.16, 0.72], [0, 1.0]], '#a8967a', undefined, 10);
      // two halls of the temple, and the fountains on its north side
      both((s) => smallHall(spin(o, s * 6.4, 2.4, s > 0 ? 3 : 1), 2.2, 1.3, 0.75, 3));
      each(3, (j) => { const z = -9.3 + j * 1.45, y = -0.85 + j * 0.12; k.box(53, -1.2, 33.5 + z, 11, y + 1.2, 1.36, STONE); const a = 53, c = 33.5 + z; sheet(k, a, y + 0.014, c, 5.3, 0.55); each(11 - j, (q) => { const X = a + (q - (10 - j) / 2) * 0.96, H = 0.75 + 0.5 * abs(sin(q * 0.9 + j)); lit(k, X, y, c, 0.05, H, 0.05, '#e4f5fc'); }); });
    }
    // the Great Tang mall: white halls on both sides of a walk with lantern trees
    both((s) => each(3, (j) => kit.resize(1.9, [0, 0], [53 + s * 3.4, 40.2 + j * 2], () => xian.more.shop[1](spin(k, 0, 0, s > 0 ? 3 : 1), 0, -1.2, 0, 1, 1.3, -1))));
    both((s) => each(4, (j) => { const X = 53 + s * 1.35, Z = 39.9 + j * 1.6; k.box(X, -1.2, Z, 0.05, 1.5, 0.05, POST); each(2, (q) => { k.box(X, -0.3 + q * 0.4, Z, 0.5 - q * 0.14, 0.02, 0.02, POST); both((e) => lantern(k, X + e * (0.22 - q * 0.07), -0.47 + q * 0.4, Z, 0.07, q ? '#ffcf7a' : '#e8503c')); }); }));

    // the Small Wild Goose Pagoda: thirteen close eaves, its top lost in an earthquake
    { const o = spin(k, -10, 33.5), C = '#bda88a', D = '#a08c70', y0 = -1.2; o.box(0, y0, 0, 6.6, 0.22, 6.6, STONE); o.box(0, y0 + 0.22, 0, 3.7, 0.6, 3.7, '#b9b3a4'); o.box(0, y0 + 0.82, 0, 3.8, 0.06, 3.8, '#cbc6b8'); each(4, (j) => both((s) => o.box(0, y0 + 0.2, s * (2.4 - j * 0.14), 0.9, 0.17 * (j + 1), 0.15, STONE))); const wide = (t) => 2.3 * (1 + 0.12 * t - 0.62 * t * t); let y = y0 + 0.88;
      each(13, (j) => { const t = j / 13, w = wide(t), h = j ? 0.62 - 0.33 * t : 1.35; o.box(0, y, 0, w, h, w, C); [0.02, 0.055, 0.09, 0.13, 0.17].forEach((e, u) => o.box(0, y + h - 0.2 + u * 0.03, 0, w + e * 2, 0.032, w + e * 2, u % 2 ? D : '#cdbb9d')); o.box(0, y + h - 0.045, 0, w + 0.22, 0.05, w + 0.22, D); for (const q of [0, 2]) { const s = spin(o, 0, 0, q); arch(s, 0, y + (j ? 0.03 : 0), w / 2 + 0.012, j ? 0.3 : 0.62, j ? h - 0.26 : 0.95, j ? '#6d5138' : '#d8d4c6', j ? 'glow' : 'solid'); if (!j) arch(s, 0, y, w / 2 + 0.02, 0.42, 0.78, '#6d5138', 'glow'); } if (j % 2 === 0) frame(o, 0, y + h, 0, w + 0.3, w + 0.3, '#ffb95a', 0.03); y += h; }); [[0, 0, 1.0, 0.16], [-0.12, 0.1, 0.66, 0.34], [0.2, -0.14, 0.4, 0.26]].forEach(([a, b, w, h]) => o.box(a, y, b, w, h, w * 0.9, D));
      // its garden: the pavilion of the old bell, a lotus pond, halls of the temple
      kiosk(k, -15.6, -1.2, 35.2, 1.5, 2.2); lathe(k, -15.6, -0.9, 35.2, [[0.42, 0], [0.4, 0.1], [0.3, 0.6], [0.14, 0.78], [0, 0.8]], '#59706a', undefined, 12); both((s) => smallHall(spin(k, -10 + s * 5.2, 30.2), 2.6, 1.3, 0.7, 5, {}));
      shore(-3.4, -1.17, 35.4, 2.5, 1.7, 0.06, 3, 0); lotus(k, -3.8, -1.15, 35.4, 3, 2, 26); }

    // Tang Paradise: Ziyun Tower on its terrace at the lake, a curved bridge to a pavilion on each side
    { shore(56, -1.17, 18.4, 8, 3.7, 0.07, 3, 1); const o = spin(k, 56, 12.6), y = -1.2, Q = { wall: LIME, band: LIME, post: POST }, G = { m: 2, lift: 0.1 };
      o.box(0, y, 0, 7.2, 1.0, 4.0, '#c9c7bd'); o.box(0, y + 1.0, 0, 7.3, 0.06, 4.1, WHITE); each(6, (j) => o.box(0, y, 2.7 - j * 0.13, 1.8, 0.166 * (j + 1), 0.14, WHITE)); row(0, 7.1, 0.45, (X) => { if (abs(X) > 1) o.box(X, y + 1.06, 1.98, 0.06, 0.2, 0.06, WHITE); }); both((q) => o.box(q * 2.25, y + 1.2, 1.98, 2.6, 0.04, 0.05, WHITE));
      timber(o, 0, y + 1.06, 0, 5.4, 1.1, 2.7, 7, 3, { ...Q, t: 0.12 }); tiles(o, 0, y + 2.16, 0, 7.0, 4.2, 0.42, 5.0, 2.3, G); deck(o, 0, y + 2.52, 0, 5.4, 2.7); timber(o, 0, y + 2.59, 0, 4.6, 1.0, 2.1, 7, 3, { ...Q, t: 0.1 }); tiles(o, 0, y + 3.59, 0, 6.2, 3.6, 0.36, 4.4, 1.9, G); timber(o, 0, y + 3.9, 0, 4.0, 0.6, 1.7, 5, 2, { ...Q, t: 0.09 }); xieshan(o, 0, y + 4.5, 0, 5.8, 3.3, 1.55, { ...G, end: LIME }); for (const [a, w, d] of [[2.16, 7, 4.2], [3.59, 6.2, 3.6], [4.5, 5.8, 3.3]]) frame(o, 0, y + a, 0, w, d, '#ffcf7a');
      both((q) => { const X = q * 6.3; o.box(X, y, 0.4, 2.0, 1.5, 2.0, '#c9c7bd'); timber(o, X, y + 1.5, 0.4, 1.5, 0.75, 1.5, 3, 3, { ...Q, t: 0.07 }); tiles(o, X, y + 2.25, 0.4, 2.5, 2.5, 0.8, 0.12, 0.12, { m: 2, lift: 0.08 }); o.box(X, y + 3.0, 0.4, 0.12, 0.2, 0.12, RIDGE); frame(o, X, y + 2.25, 0.4, 2.5, 2.5, '#ffcf7a'); each(6, (j) => { const f = (t) => [q * (3.5 + 1.9 * t), y + 1.0 + 0.5 * t + 0.35 * sin(t * Math.PI), 0.4], a = f(j / 6), b = f((j + 1) / 6); o.beam(a, b, 0.5, '#c9c7bd'); for (const e of [-0.27, 0.27]) o.beam([a[0], a[1] + 0.4, a[2] + e], [b[0], b[1] + 0.4, b[2] + e], 0.05, POST); }); }); lotus(k, 51, -1.15, 19.6, 3.6, 2.4, 26); lotus(k, 61.4, -1.15, 17.4, 2.6, 2, 16);
      kit.sail([[50.4, 17.4], [61, 18.4]], 0.35, () => { kit.box(0, -1.2, 0, 1.7, 0.16, 0.6, POST); kit.box(0, -1.04, 0, 1.0, 0.4, 0.44, LIME); lit(kit, 0, -0.98, 0, 0.8, 0.24, 0.46, WARM); hip(kit, 0, -0.64, 0, 1.3, 0.7, 0.26, TILE); }); }

    // the Terracotta Army: only the great hall over the first pit
    { const X = 56, z0 = -10, z1 = 2.2, y = -1.2, w = 4.4, N = 14, P = (a, z, r = 1) => { const t = (a / N) * Math.PI; return [X - cos(t) * w * r, y + 1.0 + sin(t) * 2.3 * r, z]; }; k.box(X, y, (z0 + z1) / 2, w * 2, 1.0, z1 - z0, '#d8cfba'); each(N, (a) => { k.solid(P(a, z1), P(a + 1, z1), P(a + 1, z0), P(a, z0), a > 4 && a < 9 ? '#b9ccd4' : '#a9b4b8'); for (const z of [z0 + 0.02, z1 - 0.3]) k.solid(P(a, z, 0.99), P(a + 1, z, 0.99), [X, y + 1, z], [X, y + 1, z], '#d8cfba'); }); each(9, (j) => { const z = z0 + 0.1 + (j / 8) * (z1 - z0 - 0.2); each(N, (a) => k.beam(P(a, z, 1.012), P(a + 1, z, 1.012), 0.09, '#dfe3e2')); }); side(k, X + w + 0.012, y + 0.42, (z0 + z1) / 2, 10.6, 0.34, '#8fb0bf');
      each(5, (j) => { const a = (j - 2) * 1.35, H = 2.2 - abs(j - 2) * 0.36; k.box(X + a, y, z1, 1.06, H + 0.6, 0.12, '#e2dac6'); lit(k, X + a, y + 0.16, z1 + 0.03, 0.78, H, 0.1, '#a98d62'); k.box(X + a, y + 0.16, z1 + 0.09, 0.04, H, 0.03, '#6b5a45'); }); k.box(X, y + 1.3, z1 + 0.5, 3.4, 0.12, 1.0, '#e2dac6'); both((s) => k.box(X + s * 1.5, y, z1 + 0.85, 0.16, 1.3, 0.16, '#e2dac6')); add(slab(8, 3.4, 0.2, 0.03), landMat, X, y, 4.2); both((s) => each(6, (j) => { cypress(k, X + s * (1.6 + j * 0.62), y, 5.4, 1.2); if (j < 5) cypress(k, X + s * 5.3, y, -9 + j * 2.4, 1.5); })); }

    // Chang'an Tower on its hill: a pagoda of glass and steel, 99 m high
    { const X = 54, Z = -21.5, HY = 1.95, hill = add(new THREE.SphereGeometry(1, 32, 12, 0, TAU, 0, 1.571), parkMat, X, -1.2, Z); hill.scale.set(9, 3, 8.4); hill.castShadow = true; const o = spin(k, X, Z), S = '#e6ecee'; o.box(0, HY - 1.2, 0, 6.6, 1.2, 6.6, STONE); o.box(0, HY, 0, 6.8, 0.07, 6.8, WHITE);
      let y = HY + 0.07; each(7, (j) => { const w = 4.7 - j * 0.32, h = 2.05 - j * 0.07, a = h * 0.36, g = '#a9cdd6'; if (j) { o.box(0, y, 0, w, a, w, '#93b3bd'); o.box(0, y + a - 0.07, 0, w + 0.5, 0.07, w + 0.5, S); both((s) => { o.box(0, y + a + 0.16, s * (w / 2 + 0.22), w + 0.46, 0.03, 0.03, S); o.box(s * (w / 2 + 0.22), y + a + 0.16, 0, 0.03, 0.03, w + 0.46, S); }); }
        const b = j ? y + a : y, H = h - (j ? a : 0); lit(o, 0, b + 0.02, 0, w * 0.88, H * 0.84, w * 0.88, g); each(6, (q) => { const c = (q / 5 - 0.5) * w * 0.9; for (const s of [-1, 1]) { o.box(c, b, s * w * 0.45, 0.07, H * 0.86, 0.07, S); o.box(s * w * 0.45, b, c, 0.07, H * 0.86, 0.07, S); both((e) => { o.beam([c, b + H * 0.72, s * w * 0.45], [c + e * 0.16, b + H * 0.9, s * (w * 0.45 + 0.5)], 0.05, S); o.beam([s * w * 0.45, b + H * 0.72, c], [s * (w * 0.45 + 0.5), b + H * 0.9, c + e * 0.16], 0.05, S); }); } }); o.box(0, b + H * 0.84, 0, w * 0.96, 0.08, w * 0.96, S); tiles(o, 0, y + h - 0.2, 0, w + 1.7, w + 1.7, j < 6 ? 0.34 : 1.5, j < 6 ? w - 0.3 : 0.24, j < 6 ? w - 0.3 : 0.24, { col: '#bfd9df', rim: S, m: j < 6 ? 1 : 3, lift: 0.1, t: 0.07 }); frame(o, 0, y + h - 0.16, 0, w + 1.7, w + 1.7, '#ffd98a', 0.04); y += h; });
      lathe(o, 0, y + 1.2, 0, [[0.18, 0], [0.26, 0.12], [0.12, 0.24], [0.2, 0.42], [0.06, 0.62], [0, 1.0]], '#e8c768', undefined, 10); o.beacon(0, y + 2.3, 0); }

    // the High-tech Zone in the west, flats in the north, low houses in the south
    const M = xian.models, V = xian.more, far = (size, x, z, w, h, f) => kit.resize(size, [0, 0], [x, z], () => f(k, 0, -1.2, 0, w, h / size, -1));
    for (const [x, z, w, h, f] of [[-44.3, -13.6, 1.4, 14, M.cocoon], [-44.2, -21, 1.3, 19, M.sky], [-44.4, -28.6, 1.1, 13, V.cocoon[0]], [-37.4, -29.4, 1.8, 13, M.twin], [-44.6, -6.6, 1.1, 9, M.round]]) far(2.1, x, z, w, h, f);
    each(11, (j) => { const x = -30 + j * 6.4 + (j > 4 ? 2 : 0); far(1.9, x, -29.6 + (j % 2) * 1.2, 1, 5.4 + ((j * 5) % 7) * 0.45, j % 4 === 2 ? V.office[0] : M.office); });
    each(10, (j) => { const x = -45 + j * 3 + (j > 5 ? 22 : 0); far(1.9, x, 43.4, 1, 1.9, V.shop[1]); });
    { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(np, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(nc, 3)); g.computeVertexNormals(); const o = new THREE.Group(); o.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }))); scene.add(o); onMode((mode) => (o.visible = mode === 'night')); }
  },
  trees(k) {
    const { rnd, greenTree } = k, wood = (n, x, w, z, l, ok = () => true, s = 0.9) => each(n, () => { const X = x + rnd() * w, Z = z + rnd() * l; if (ok(X, Z)) greenTree(X, -1.22, Z, s + rnd() * 0.8); }), out = (...l) => (x, z) => l.every(([a, b, w, d]) => abs(x - a) > w || abs(z - b) > d);
    // along the moat, and inside the wall
    each(38, (j) => { const x = -36 + j * 2.1; if (abs(x - 31) > 9.4) greenTree(x, -1.22, 27.3, 0.9 + rnd() * 0.4); if (abs(x) > 1.6) greenTree(x, -1.22, -26.8, 0.9 + rnd() * 0.4); if (abs(x - 31) > 2 && x < 38 && x > -32) { greenTree(x, 0, x > 24 ? 16.6 : 17.8, 0.9 + rnd() * 0.4); if (abs(x) > 1.4) greenTree(x, 0, -17.6, 0.9 + rnd() * 0.4); } }); each(21, (j) => { const z = -20 + j * 2.1; for (const [x, g] of [[-41.2, 0], [47.2, 8]]) if (abs(z - g) > 1.6) greenTree(x, -1.22, z, 0.9 + rnd() * 0.3); }); each(6, (j) => { scholar(k, 24.4, 0, -11 + j * 1.8, 1.3); scholar(k, 38.4, 0, -11 + j * 3, 1.4); }); each(4, (j) => scholar(k, -24.4, 0, 3.8 + j * 3.7, 1.4));
    // parks around the sights, orchards of pomegranate
    wood(42, 47.4, 18, 27.6, 11.4, out([53, 33.8, 7.8, 5.2])); wood(16, 47.6, 17.8, 9.6, 13, out([56, 16, 8.7, 5.6])); wood(24, 47.6, 18, -11, 17.4, out([56, -3, 5.9, 9])); wood(44, -21, 21, 28.6, 10.4, out([-10, 33.5, 3.9, 3.9], [-3.4, 35.4, 2.9, 2.1], [-10, 30.2, 7.4, 1.5], [-15.6, 35.2, 1.6, 1.6], [-10, 38, 1, 3])); wood(24, -47.4, 90, 44.6, 0.9);
    each(40, () => { const a = rnd() * TAU, q = 0.62 + rnd() * 0.36; greenTree(54 + cos(a) * 9 * q, -1.3 + 3 * Math.sqrt(1 - q * q), -21.5 + sin(a) * 8.4 * q, 0.8 + rnd() * 0.7); });
    each(2, (r) => each(14, (j) => pomegranate(k, -45.4 + j * 3 + (j > 7 ? 24 : 0), -1.2, 30.4 + r * 4.4, 1.8))); each(6, (j) => { cypress(k, -33 + j * 1.6, 0, -2.2, 1.2); weep(k, 48.6 + j * 3, -1.2, 22.4 + (j % 2) * 0.4, 0.4, 1.5); });
  },
  backdrop({ THREE, far, onMode }) {   // the Qinling mountains
    const ridge = (peaks, z, key, seed, base) => { const p = [], N = 210; each(N + 1, (j) => { const x = -330 + j * 3.3, w = 2.2 * sin(x * 0.21 + seed) + 1.6 * sin(x * 0.47 + seed * 2) + 1.0 * sin(x * 0.93 + seed), h = max(base, ...peaks.map(([c, t, a]) => { const d = max(0, 1 - abs(x - c) / a); return t * (0.62 * d + 0.38 * d * d); })) + w * 0.8; for (const q of [0, 0.4, 0.78, 1]) p.push(x, h * q, 0); }); const ix = []; each(N, (j) => each(3, (q) => { const b = j * 4 + q; ix.push(b, b + 4, b + 5, b, b + 5, b + 1); })); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(p.length), 3)); g.setIndex(ix); const o = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide })); o.position.set(10, -4, z); far.add(o);
      onMode((mode, c, low) => { const a = g.attributes.color, f = new THREE.Color(c[key]), snow = new THREE.Color(c.snow); each(a.count, (i) => { const y = p[i * 3 + 1], r = i % 4, q = f.clone().lerp(low, max([1, 0.72, 0.2, 0][r], min(0.85, max(0, (abs(p[i * 3]) - 210) / 120)))); if (key === 'r1' && r === 3) q.lerp(snow, min(0.9, max(0, (y - 44) / 12))); a.setXYZ(i, q.r, q.g, q.b); }); a.needsUpdate = true; }); };
    ridge([[-150, 34, 90], [-40, 44, 90], [70, 58, 100], [150, 68, 100], [250, 50, 100]], -560, 'r1', 1, 14); ridge([[-220, 26, 80], [-95, 34, 70], [20, 38, 70], [110, 46, 70], [205, 48, 80], [300, 36, 70]], -546, 'r2', 4, 10); ridge([[-170, 20, 70], [-20, 24, 80], [62, 26, 50], [160, 32, 60], [260, 28, 70]], -532, 'r3', 2.2, 7); ridge([[-110, 11, 90], [30, 12, 90], [120, 15, 60], [220, 16, 80]], -520, 'r4', 5, 5);
  },

  // the flat README picture, 840 wide, ground line at y = G
  flat: {
    look: {
      day: { sky: ['#8cc3ea', '#f3f1ea'], orb: '#fff3c6', far: '#c3cfd4', r1: '#b5cfde', r2: '#93b8c4', r3: '#7ca59a', ink: '#17324a', walls: ['#dfe4e4', '#c4cdd3', '#e6dccb', '#a5bccb', '#d0d9d6'], win: '#446e89', dim: '#00000012', ground: '#5f6f78', label: '#ffffff', plot: '#e2603f', brick: '#8f9aa5', course: '#7a8691', tile: '#435567', green: '#2f7364', red: '#93392d', band: '#2c6c7c', ochre: '#c4a47b', ochre2: '#a5845d', ochre3: '#dcc39e', gold: '#e9b644', glass: '#a9cdd6', steel: '#eaf0f1', eave: '#7fa9b4', pane: '#dba75e', dark: '#4b3a30' },
      night: { sky: ['#101d4c', '#93a0d2'], orb: '#f0eaff', far: '#46507f', r1: '#6673a8', r2: '#48578a', r3: '#33456f', ink: '#f0f2ff', walls: ['#35406a', '#2b3f68', '#443f66', '#2c4c72', '#374569'], win: '#d9e6ff', dim: '#ffffff10', ground: '#1c2850', label: '#f0f2ff', plot: '#d2604a', brick: '#6c769a', course: '#5a648a', tile: '#4a5a90', green: '#3f8f84', red: '#b04a38', band: '#3c84a0', ochre: '#d8ac72', ochre2: '#a87f55', ochre3: '#f2cf98', gold: '#ffcf5a', glass: '#bfe6e4', steel: '#dcebff', eave: '#6f9fc4', pane: '#ffd98a', dark: '#5a3a2c' },
    },
    back(c, mode, G) {
      const line = (l, o, s) => { let p = `M0 ${G}`; for (let x = 0; x <= 840; x += 8) p += `L${x} ${(o - max(0, ...l.map(([a, h, w]) => { const d = max(0, 1 - abs(x - a) / w); return h * (0.6 * d + 0.4 * d * d); })) - 2 * sin(x / 9 + s) - 1.4 * sin(x / 4.3 + s)).toFixed(1)}`; return `${p}V${G}z`; };
      return `<circle cx="556" cy="44" r="${mode === 'day' ? 19 : 14}" fill="${c.orb}"/><path fill="${c.r1}" d="${line([[90, 36, 120], [250, 50, 130], [440, 78, 130], [640, 96, 140], [800, 60, 120]], 172, 1)}"/><path fill="${c.r2}" d="${line([[20, 26, 100], [180, 36, 110], [340, 44, 110], [530, 58, 110], [730, 62, 130]], 192, 3)}"/><path fill="${c.r3}" d="${line([[110, 24, 140], [410, 30, 130], [640, 34, 120], [820, 32, 90]], 214, 5)}"/>`;
    },
    landmarks(c, mode, G) {
      const f = (n) => +n.toFixed(1), p = (col, d) => `<path fill="${col}" d="${d}"/>`, at = (x, y, s, b) => `<g transform="translate(${x} ${y})${s === 1 ? '' : ` scale(${s})`}">${b}</g>`, eave = (y, w, h, t) => `M${-w} ${y - 3}Q${-w + 3} ${y} ${-w + 8} ${y}H${w - 8}Q${w - 3} ${y} ${w} ${y - 3}Q${f(t + (w - t) * 0.4)} ${f(y - h * 0.4)} ${t} ${y - h}H${-t}Q${f(-t - (w - t) * 0.4)} ${f(y - h * 0.4)} ${-w} ${y - 3}z`;
      const floor = (y, w, h, n) => { let a = '', b = ''; for (let j = 0; j <= n; j++) a += `M${f(-w + (j * (2 * w - 2)) / n)} ${y}h2v${-h}h-2z`; for (let j = 0; j < n; j++) b += `M${f(-w + ((j + 0.26) * (2 * w)) / n)} ${y - 2}h${f(w / n)}v${f(-h * 0.6)}h${f(-w / n)}z`; return p(c.dark, `M${-w + 1} ${y}v${-h}h${2 * w - 2}v${h}z`) + p(c.pane, b) + p(c.red, a) + p(c.band, `M${-w} ${y - h}h${2 * w}v4h${-2 * w}z`); }, notch = (x0, x1, y) => { let d = ''; for (let x = x0; x < x1 - 4; x += 9) d += `M${x} ${y}h5.500v-5h-5.500z`; return d; };
      let bast = ''; for (const x of [-150, -92, 92, 150]) bast += `M${x - 13} 0l1-44h24l1 44z`;
      const gate = p(c.brick, `M-172 0V-42H172V0z${notch(-172, 172, -42)}`) + `<path stroke="${c.course}" d="M-172-26h344M-172-18h344M-172-10h344"/>` + p(c.course, bast) + p(c.brick, [-150, -92, 92, 150].map((x) => notch(x - 13, x + 15, -44)).join('') + 'M-58 0V-46H58V0z' + notch(-58, 58, -46)) + p(c.dark, 'M-9 0v-20a9 9 0 0 1 18 0V0z') + floor(-46, 46, 16, 7) + p(c.tile, eave(-61, 57, 9, 44)) + floor(-70, 40, 13, 7) + p(c.tile, eave(-82, 52, 8, 38)) + p(c.band, 'M-37-89h74v-5h-74z') + p(c.tile, eave(-93, 51, 9, 38) + 'M-36-101H36L33-114H-33zM-37-111h6v-9h-3zM37-111h-6v-9h3z') + p(c.green, 'M-52-61h104v2h-104zM-46-82h92v2h-92zM-45-93h90v2h-90z');
      const bell = p(c.brick, `M-44 0V-26H44V0z${notch(-44, 44, -26)}`) + p(c.dark, 'M-9 0v-10a9 9 0 0 1 18 0V0z') + floor(-26, 29, 16, 5) + p(c.green, eave(-41, 41, 9, 27)) + floor(-50, 23, 13, 5) + p(c.green, eave(-62, 35, 8, 21)) + p(c.band, 'M-20-69h40v-5h-40z') + p(c.green, eave(-73, 32, 27, 2)) + p(c.gold, 'M-3-99h6l-1-4q3-5-2-9-5 4-2 9z');
      let goose = p(c.course, 'M-52 0v-6H52V0z') + p(c.brick, 'M-48-6v-6H48v6z'), y = -12, arcs = ''; for (const [w, h, n] of [[29, 26, 9], [26.4, 23, 9], [23.8, 21, 7], [21.2, 19, 7], [18.6, 17, 5], [16.2, 16, 5], [13.8, 15, 5]]) { let l = ''; for (let j = 0; j <= n; j++) l += `M${f(-w + 1 + (j * (2 * w - 2)) / n)} ${y}v${-h + 4}`; goose += p(c.ochre, `M${-w} ${y}v${-h}h${2 * w}v${h}z`) + `<path stroke="${c.ochre2}" stroke-width="1" d="${l}"/>` + p(c.ochre3, `M${-w - 1} ${y - h + 4}h${2 * w + 2}v-2h${-2 * w - 2}zM${-w - 2.5} ${y - h + 2}h${2 * w + 5}v-2.500h${-2 * w - 5}z`); arcs += `M-3 ${y}v${f(-h * 0.4)}a3 3 0 0 1 6 0V${y}z`; y -= h; } goose += p(c.dark, arcs) + p(c.ochre2, `M-16 ${y}L-4 ${y - 8}h8L16 ${y}zM-3 ${y - 8}h6l-1.500-5 1-3-2.500-7-2.500 7 1 3z`);
      let small = p(c.course, 'M-22 0v-8h44v8z'), v = -8, slit = ''; for (let j = 0; j < 13; j++) { const t = j / 13, w = f(12.5 * (1 + 0.12 * t - 0.62 * t * t)), h = j ? f(8.4 - 4 * t) : 17; small += p(c.ochre, `M${-w} ${v}v${-h}h${2 * w}v${h}z`) + p(c.ochre2, `M${-w - 2} ${f(v - h)}h${2 * w + 4}v2.200h${-2 * w - 4}z`); slit += `M-1.500 ${f(v)}h3v${j ? f(-h * 0.5) : -8}h-3z`; v = f(v - h); } small += p(c.dark, slit) + p(c.ochre2, `M-5 ${v}v-3h4v-3h5v6z`);
      let tower = p(c.course, 'M-34 0v-8h68v8z'), u = -8; for (let j = 0; j < 7; j++) { const w = 23 - j * 1.8, h = 22.5 - j * 0.8; let l = ''; for (let q = 0; q < 6; q++) l += `M${f(-w + 1 + (q * (2 * w - 2)) / 5)} ${f(u)}v${f(-h)}`; tower += p(c.glass, `M${f(-w)} ${f(u)}v${f(-h)}h${f(2 * w)}v${f(h)}z`) + `<path stroke="${c.steel}" stroke-width="1.6" d="${l}"/>` + p(c.steel, `M${f(-w - 2)} ${f(u - 7)}h${f(2 * w + 4)}v1.600h${f(-2 * w - 4)}z`); u = f(u - h); tower += p(c.eave, eave(u + 4, f(w + 9), j < 6 ? 6 : 17, j < 6 ? f(w - 2) : 2)); } tower += p(c.gold, `M-2 ${u - 12}h4l-1-5 1-3-2-7-2 7 1 3z`) + `<circle class="b" cy="${u - 29}" r="1.500" fill="#ff4a3d"/>`;
      return at(728, G, 0.98, tower) + at(574, G - 16, 1.12, small) + at(178, G - 64, 1, gate) + at(392, G - 66, 1.06, bell) + p(c.r3, `M340 ${G}v-68q52-10 104 0v68z`) + at(498, G - 6, 1.08, goose) + p(c.r3, `M0 ${G}v-66q180-8 356 2v64zM556 ${G}q4-20 32-20t34 20z`);
    },
    line: { body: '#eef1f3', stripe: '#8e4a9e', glass: '#26333f' },
  },
};
const { models, more } = xian; for (const m in models) models[m] = local(models[m]); for (const m in more) more[m] = more[m].map((f) => f && local(f));
export default xian;
