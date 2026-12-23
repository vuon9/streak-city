// Guangzhou: Canton Tower and the two high towers, the Opera House, the old halls, the cathedral and Shamian Island on the Pearl River.
import { bamboo, banyan, gable, lathe, lit, palm, parasol, path, piers, podium, slabs, stall, stools, tree, water } from '../parts.js';
const TAU = 6.28319, WHITE = '#f2f4f2', BRICK = ['#8d979a', '#7f8b90', '#9aa2a2'], TILE = ['#4c565c', '#565f63', '#434d55'], GRANITE = '#cfd2cd', LEAF = ['#4f8f56', '#5f9f58', '#3f7f52'], LR = [-1, 1], SQ = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
const QILOU = ['#eef0e6', '#cfe0d8', '#f0e4b8', '#d6e2ea', '#f0d3c4', '#dfe8cf', '#e9e2d0'], VILLAGE = ['#e3e7e4', '#d3dfe2', '#ead9d3', '#cfdcd2', '#d9dbe6'], FLATS = ['#e6ebea', '#d5e0e4', '#e9dbd6', '#d8e3da', '#e8e4d8'], GLASS = ['#3f8fa8', '#d9a32c', '#c8452f', '#3f9a62', '#4a68b8'], SHUTTER = ['#3f7f72', '#3d6f94', '#7a5038'];
const F = (v) => v.toFixed(1), NUM = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二'];

// a whole number of floors or parts, at least n
const most = (n, v) => Math.max(n, Math.round(v));
// a lit pane on the front (s 1) or the back (s -1), and one on the right or left side
const pane = (k, x, y, z, w, h, col, i, s = 1) => k.glow([x - s * w / 2, y, z], [x + s * w / 2, y, z], [x + s * w / 2, y + h, z], [x - s * w / 2, y + h, z], col, i);
const side = (k, x, y, z, w, h, col, i, s = 1) => k.glow([x, y, z + s * w / 2], [x, y, z - s * w / 2], [x, y + h, z - s * w / 2], [x, y + h, z + s * w / 2], col, i);
// a tiled roof whose eaves curve up at the corners: w by d at the eaves, tw by td at the top
function tiled(k, x, y, z, w, d, h, tw, td, lift, col, i = -1) {
  const N = 6, P = (s, t, a, b, v, up) => [x + s * a, y + v + up * Math.abs(s * t) ** 3, z + t * b];
  for (const [ux, uz, nx, nz] of [[1, 0, 0, 1], [0, -1, 1, 0], [-1, 0, 0, -1], [0, 1, -1, 0]]) for (let j = 0; j < N; j++) {
    const a = -1 + (2 * j) / N, b = a + 2 / N, at = (q, [W, D, v, up]) => P(ux * q + nx, uz * q + nz, W / 2, D / 2, v, up), m = [tw + (w - tw) * 0.42, td + (d - td) * 0.42, h * 0.42, lift * 0.3];
    for (const [A, B] of [[[w, d, 0, lift], m], [m, [tw, td, h, 0]]]) k.solid(at(a, A), at(b, A), at(b, B), at(a, B), col, i);
  }
  k.solid([x - tw / 2, y + h, z + td / 2], [x + tw / 2, y + h, z + td / 2], [x + tw / 2, y + h, z - td / 2], [x - tw / 2, y + h, z - td / 2], col, i);
}
// a temple roof: curved eaves all around, a gable on top, a ridge with raised ends
function temple(k, x, y, z, w, d, h, col, ridge, end, i = -1, turn = false) {
  const m = h * 0.4, W = w * 0.8, D = d * 0.56, lift = Math.min(w, d) * 0.07; tiled(k, x, y, z, turn ? d : w, turn ? w : d, m, turn ? D : W, turn ? W : D, lift, col, i); gable(k, x, y + m, z, turn ? D : W, turn ? W : D, h - m, col, end, i, turn);
  const t = Math.min(0.12, h * 0.13); k.box(x, y + h - t * 0.5, z, turn ? t : W, t, turn ? W : t, ridge, i); for (const s of LR) k.box(x + (turn ? 0 : s * W * 0.48), y + h, z + (turn ? s * W * 0.48 : 0), t, t * 1.5, t, ridge, i);
}
// point a of N on an outline between an oval (e 1) and a box with round corners (e 0.4)
const OUTLINES = {};
function outline(a, N, rx, rz, e = 1) {
  const q = rx / rz, key = [N, q.toFixed(3), e].join(), M = 720; let o = OUTLINES[key]; if (!o) { o = OUTLINES[key] = []; const p = [], L = [0]; for (let j = 0; j <= M; j++) { const t = (j / M) * TAU, r = (v) => Math.sign(v) * Math.abs(v) ** e; p.push([r(Math.cos(t)), r(Math.sin(t))]); if (j) L.push(L[j - 1] + Math.hypot((p[j][0] - p[j - 1][0]) * q, p[j][1] - p[j - 1][1])); } for (let n = 0, j = 0; n < N; n++) { while (L[j] < (L[M] * (n + 0.5)) / N) j++; o.push(p[j]); } }
  const [u, v] = o[((a % N) + N) % N]; return [u * rx, v * rz];
}
// a glass skin through at(a, t), a from 0 to N and t from t0 to t1, H the full height
function skin(k, at, N, R, t0, t1, H, col, i) {
  const A = at(0, t0), B = at(1, t0), per = most(1, Math.hypot(A[0] - B[0], A[2] - B[2]) / 0.17);
  const C = [col].flat(), v = most(1, (H * (t1 - t0)) / R / 0.21), g = Math.floor(k.rnd() * 8) * 2;
  for (let j = 0; j < R; j++) { const a0 = t0 + ((t1 - t0) * j) / R, a1 = t0 + ((t1 - t0) * (j + 1)) / R; for (let a = 0; a < N; a++) k.wall(at(a + 1, a0), at(a, a0), at(a, a1), at(a + 1, a1), C[a % C.length], i, [(g + a * per) / 16, (j * v) / 16, (g + (a + 1) * per) / 16, ((j + 1) * v) / 16]); }
}
const lid = (k, at, N, t, col, i) => { const m = [0, 0, 0]; for (let a = 0; a < N; a++) at(a, t).forEach((v, j) => (m[j] += v / N)); for (let a = 0; a < N; a++) k.solid(at(a + 1, t), at(a, t), m, m, col, i); };
// the kapok tree: a straight grey trunk, red flowers in tiers, some fallen
function kapok(k, x, y, z, i, s = 1) {
  k.box(x, y, z, 0.075 * s, 0.95 * s, 0.075 * s, '#9a928a', i); const q = k.rnd() * 6;
  for (let j = 0; j < 3; j++) { const a = q + j * 2.1, c = Math.cos(a), e = Math.sin(a), Y = y + (0.42 + j * 0.13) * s; k.beam([x, Y, z], [x + c * 0.25 * s, Y + 0.08 * s, z + e * 0.25 * s], 0.035 * s, '#9a928a', i); k.quietTree(x + c * 0.25 * s, Y - 0.16 * s, z + e * 0.25 * s, 0.42 * s); }
  k.quietTree(x, y + 0.56 * s, z, 0.58 * s);
  for (let j = 0; j < 5; j++) { const a = k.rnd() * 6.3, r = 0.12 + k.rnd() * 0.24; k.box(x + Math.cos(a) * r, y + 0.015, z + Math.sin(a) * r, 0.04, 0.015, 0.04, '#d8513c', i); }
}
const lotus = (k, x, y, z, i) => { k.box(x, y + 0.045, z, 0.09, 0.012, 0.08, '#5f9f62', i); if (k.rnd() < 0.5) k.box(x, y + 0.057, z, 0.035, 0.04, 0.035, '#f0b4cc', i); };
// three different colours of glass
const three = (k) => { const a = Math.floor(k.rnd() * 5); return [0, 1, 3].map((n) => GLASS[(a + n) % 5]); };
// a tall shop sign on a dark board
const board = (k, X, Z, b, H, i) => { const u = H * 0.26; k.box(X, b - 0.02, Z - 0.025, u + 0.03, H + 0.04, 0.03, '#3f4a50', i); k.sign([X - u / 2, b, Z], [X + u / 2, b, Z], [X + u / 2, b + H, Z], [X - u / 2, b + H, Z], Math.floor(k.rnd() * 8), i); };
// a street lamp with a square lantern
const post = (k, x, y, z, i, h = 0.42) => { k.box(x, y, z, 0.03, h, 0.03, '#4d5a62', i); lit(k, x, y + h, z, 0.08, 0.09, 0.08, '#e8f2ff', i); k.box(x, y + h + 0.09, z, 0.11, 0.02, 0.11, '#4d5a62', i); };
// a humped bridge along P(t, o), t from 0 to 1 and o from side to side: deck, edges, rails
const arch = (k, P, n, w, t, up, i) => { for (let j = 0; j < n; j++) { const a = j / n, b = (j + 1) / n; k.solid(P(a, -w), P(b, -w), P(b, w), P(a, w), '#dadfdc', i); for (const o of [-w, w]) { const p = P(a, o), q = P(b, o); k.beam(p, q, t, GRANITE, i); p[1] += up; q[1] += up; k.beam(p, q, t * 0.4, WHITE, i); } } };
// a ring of beams around the outline at(a, t)
const hoop = (k, at, N, w, col, i) => { for (let a = 0; a < N; a++) k.beam(at(a), at(a + 1), w, col, i); };
// the orchid tree, the pink cloud over the streets in spring
const orchid = (k, x, y, z, s, i) => { tree(k, x, y, z, 0.27 * s, s, 'round', '#d58fc4', i); lathe(k, x + 0.16 * s, y + 0.5 * s, z + 0.1 * s, [[0.1 * s, 0], [0.18 * s, 0.12 * s], [0, 0.32 * s]], '#e7aed6', i, 6); };

const guangzhou = {
  id: 'guangzhou', city: 'Guangzhou', country: 'China',
  signFont: '"ZCOOL QingKe HuangYou",sans-serif', fontUrl: 'https://fonts.googleapis.com/css2?family=ZCOOL+QingKe+HuangYou&display=swap', fontSample: 'JanFebMarAprMayJunJulAugSepOctNovDec一二三四五六七八九十月提交合并推送早茶肠粉云吞花市凉',
  streetName: (name, m) => `${name} ${NUM[m]}月`,
  quiet: 'Kapok tree', quietLine: 'Quiet days grow a kapok, the flower of the city.',
  modelNames: { tree: 'Kapok tree', house: 'Xiguan house', shop: 'Arcade shophouse', garden: 'Flower market', pond: 'Lingnan garden', office: 'Tiled flats', round: 'Riverside flats', twin: 'Mall and towers', cocoon: 'Wind-slot offices', sky: 'Crystal tower' },
  // kumquat, peach blossom, kapok, spring mist, banyan, lychee, Pearl River, star fruit, orchid, jade, orchid tree, grey brick
  monthColors: ['#f2b12e', '#ee7fa6', '#d9432f', '#93c6dc', '#3f9a5b', '#b92d52', '#1f86b8', '#f0ca3f', '#7a5cc0', '#17a090', '#d65aa0', '#4c6788'], darkText: [0, 3, 7],
  look: {
    day: { top: '#4fa3cf', low: '#e0edf0', water: '#5b9fae', land: '#b3bcc0', road: '#6b7075', plot: '#c9d3d7', park: '#77a85c', sun: '#fffaf0', sunI: 2.6, hemi: 1.5, win: 0, neon: 0.9, hemiSky: '#ffffff', hemiGround: '#a5b8bd', glow: '#000000', quiet: '#dc604b', trees: '#3f8450', ridge: '#7ba79a', ridge2: '#a3c1c2', haze: '#a9c0ca', stone: '#cfd2cd' },
    night: { top: '#0f1f48', low: '#6a8fc4', water: '#23466e', land: '#5f6a82', road: '#343a58', plot: '#6f7c98', park: '#386a5c', sun: '#a9c0ff', sunI: 1.2, hemi: 1.3, win: 1.35, neon: 1.5, hemiSky: '#98a8e8', hemiGround: '#45506c', glow: '#17213c', quiet: '#c2525a', trees: '#3a7560', ridge: '#2c3f62', ridge2: '#46608a', haze: '#54709e', stone: '#737e96' },
  },
  paint: QILOU, roofs: TILE, offices: FLATS,
  // morning tea, rice rolls, commit, wonton, flower market, merge, herbal tea, push
  signs: [['早茶', '#1f6f5c', '#fff'], ['肠粉', '#f4f2e6', '#c43a2c'], ['提交', '#1f5fae', '#fff'], ['云吞', '#c8372a', '#ffe9a8'], ['花市', '#d65a90', '#fff'], ['合并', '#5b4a9c', '#fff'], ['凉茶', '#2c4a3c', '#e8d98a'], ['推送', '#0f8fa8', '#fff']],
  line: { body: '#f2f5f4', stripe: '#3aa564' },             // the riverside tram of Haizhu: white and green
  density: 11940,                                         // people per km2 in the urban area, sets how crowded the pavements are
  street: { blocks: { car: 1.5, taxi: 1.2, bus: 0.6, scooter: 7, bicycle: 3 }, ring: { car: 6, taxi: 3, bus: 4 }, people: { person: 14, parasol: 3 }, paint: { taxi: ['#efc22f', '#2f7fc0', '#2f9a78'], bus: ['#2f86c4', '#3fa070', '#eef2f2'], bicycle: ['#2f8fd0', '#f1c12f', '#3fb59a'] } },

  roads: [{ w: 1.5, path: [[31.8, -16.8, 0.17], [26, -16.8], [22, -16.2], [19, -14]] }, { w: 1.4, path: [[42.6, -16.8, 0.14], [46.4, -17.2]] }, { w: 1.3, circle: [50.2, -21.3, 6, 5.7] }],
  ends: [[-35, 10]],
  models: {
    house(k, x, y, z, W, h, i) {                            // Xiguan house: grey brick on granite, a barred door, coloured glass
      const w = 0.98, brick = k.pick(BRICK), e = h * 0.64, f = z + 0.43, p = three(k); k.box(x, y, z, w, e, 0.86, brick, i); k.box(x, y, z, w + 0.02, h * 0.12, 0.885, GRANITE, i); gable(k, x, y + e, z, w * 1.02, 0.98, h - e - 0.03, k.pick(TILE), brick, i); k.box(x, y + h - 0.06, z, w, 0.06, 0.05, '#dfe2d8', i);
      k.box(x, y, f + 0.02, 0.3, e * 0.86, 0.05, GRANITE, i); pane(k, x, y + 0.03, f + 0.05, 0.19, e * 0.72, '#6b4632', i); for (let j = 1; j < 5; j++) k.box(x, y + 0.03 + e * 0.14 * j, f + 0.055, 0.19, 0.014, 0.014, '#b98a5c', i);
      for (const s of LR) { const X = x + s * 0.32; k.box(X, y + e * 0.36, f + 0.01, 0.22, e * 0.42, 0.03, '#5a4334', i); for (let a = 0; a < 3; a++) for (let b = 0; b < 2; b++) pane(k, X + (a - 1) * 0.064, y + e * (0.4 + b * 0.18), f + 0.028, 0.05, e * 0.15, p[(a + b * 2) % 3], i); }
      k.box(x, y + e * 0.94, f + 0.03, w, 0.025, 0.08, '#e7e8e0', i);
    },
    shop(k, x, y, z, W, h, i) {                             // qilou: floors on columns over the pavement, shutters, a gable
      const two = k.rnd() < 0.5, g = 0.52, f = z + 0.49;
      for (const s of two ? [-1, 1] : [0]) {
        const w = two ? 0.52 : 1.04, X = x + s * 0.26, H = s === 1 ? h * (0.84 + k.rnd() * 0.08) : h, par = Math.min(0.34, H * 0.15), b = H - par, n = most(2, (b - g) / 0.5), fl = (b - g) / n, col = k.pick(QILOU), sh = k.pick(SHUTTER), m = two ? 2 : 3;
        k.box(X, y, z - 0.18, w, g, 0.66, col, i); k.box(X, y + g, z, w, b - g, 0.98, col, i); pane(k, X, y + 0.03, z + 0.16, w * 0.84, g * 0.72, k.pick(['#e8d6a4', '#cfe2ea', '#dfe8e0']), i);
        for (let q = 0; q <= m - (two ? 1 : 0); q++) k.box(X + (q / (two ? 1 : 3) - 0.5) * (w - 0.09), y, f - 0.045, 0.08, g, 0.08, col, i); k.box(X, y + g - 0.03, f + 0.005, w, 0.07, 0.05, WHITE, i);
        for (let j = 0; j < n; j++) { const Y = y + g + fl * j + fl * 0.2, wh = fl * 0.6; for (let q = 0; q < m; q++) { const V = X + ((q + 0.5) / m - 0.5) * w * 0.9, a = (w / m) * 0.36; pane(k, V, Y, f + 0.008, a, wh, '#9fbccb', i); for (const e of LR) k.box(V + e * a * 0.78, Y, f + 0.005, a * 0.42, wh, 0.02, sh, i); k.box(V, Y + wh, f + 0.01, a * 2, 0.03, 0.035, WHITE, i); } k.box(X, y + g + fl * (j + 1) - 0.02, f, w, 0.035, 0.06, WHITE, i); }
        k.box(X, y + b, f - 0.03, w, par * 0.45, 0.06, col, i); k.box(X, y + b + par * 0.42, f - 0.03, w + 0.01, 0.03, 0.08, WHITE, i);   // the gable: a low wall with a round top in the middle
        const r = w * 0.27, P = (q, up, d) => { const a = Math.PI * (1 - q / 8); return [X + Math.cos(a) * r, y + b + up * par * (0.45 + Math.sin(a) * 0.55), f - d]; }; for (let j = 0; j < 8; j++) for (const [d, u, v] of [[0, j, j + 1], [0.06, j + 1, j]]) { k.solid(P(u, 0, d), P(v, 0, d), P(v, 1, d), P(u, 1, d), WHITE, i); if (!d) k.solid(P(u, 1, 0), P(v, 1, 0), P(v, 1, 0.06), P(u, 1, 0.06), WHITE, i); }
        k.box(X, y + b + par * 0.45, f + 0.005, r * 0.55, par * 0.25, 0.02, sh, i); gable(k, X, y + b, z - 0.1, w * 0.98, 0.76, par * 0.75, k.pick(TILE), col, i);
      }
      if (k.rnd() < 0.65) board(k, x + (two ? 0 : 0.17), f + 0.1, y + g + 0.12, Math.min(0.95, (h - g) * 0.6), i);
    },
    office(k, x, y, z, W, h, i) {                           // flats of the 1990s: pale tiles, four wings, bay windows
      const col = k.pick(FLATS), p = 0.5, top = Math.min(0.8, h * 0.13), B = h - top, trim = k.pick(['#7fa3b0', '#9fb0a4', '#b08f86', '#8d9db4']), P = '#8fb3c2'; podium(k, x, y, z, 1.06, p, '#c3cbcb', i, '#d8e6ea');
      k.box(x, y + p, z, 1.08, 0.05, 1.08, '#6fa468', i); k.block(x, y + p, z, 0.5, B - p + 0.2, 0.92, '#b8cbd3', i);
      for (const [a, b] of SQ) { const X = x + a * 0.29, Z = z + b * 0.29; k.block(X, y + p, Z, 0.4, B - p, 0.4, col, i); k.box(X, y + p, Z + b * 0.215, 0.22, B - p - 0.1, 0.05, P, i); k.box(X + a * 0.215, y + p, Z, 0.05, B - p - 0.1, 0.22, P, i); k.box(X, y + B, Z, 0.45, 0.06, 0.45, trim, i);
        for (let Y = 0.35; Y < B - p - 0.1; Y += 0.42) { k.box(X, y + p + Y, Z + b * 0.22, 0.24, 0.07, 0.07, WHITE, i); k.box(X + a * 0.22, y + p + Y, Z, 0.07, 0.07, 0.24, WHITE, i); } }
      for (const a of [-0.3, 0.3]) k.box(x + a, y + B, z, 0.06, top, 0.4, trim, i); k.box(x, y + h - 0.08, z, 0.72, 0.08, 0.46, trim, i); k.box(x, y + B, z, 0.34, top * 0.6, 0.34, col, i);
    },
    round(k, x, y, z, W, h, i) {                            // 25+: oval river flats, balconies that swell like a wave
      const c = most(1, W / 1.6), w = W / c;
      for (let q = 0; q < c; q++) {
        const X = x - W / 2 + w * (q + 0.5), H = h * [1, 0.82, 0.7][(q + (c > 2 ? 2 : 0)) % 3], rx = Math.min(0.78, w * 0.49), rz = 0.53, top = Math.min(0.75, H * 0.12), p = 0.46, B = H - top - p, n = most(5, B / 0.4), N = 22, ph = k.rnd() * 6;
        k.box(X, y, z, w * 0.94, 0.12, 1.06, GRANITE, i); k.rounded(X, y + 0.1, z, p - 0.1, rx * 0.72, rz * 0.72, () => 1, '#a9c6d0', i, 1, 16); k.rounded(X, y + p, z, B, rx * 0.8, rz * 0.8, () => 1, '#8ab0c2', i, n, N);
        for (let a = 0; a < 8; a++) { const t = (a / 8) * TAU; k.box(X + Math.cos(t) * rx * 0.86, y, z + Math.sin(t) * rz * 0.86, 0.06, p, 0.06, WHITE, i); }
        for (let j = 0; j <= n; j++) { const Y = y + p + (B / n) * j, P = (a, up, e = 1) => { const t = (a / N) * TAU, r = (0.93 + 0.07 * Math.sin(t * 2 + j * 0.42 + ph)) * e; return [X + Math.cos(t) * rx * r, Y + up, z + Math.sin(t) * rz * r]; }; for (let a = 0; a < N; a++) { k.solid(P(a + 1, -0.03), P(a, -0.03), P(a, 0.09), P(a + 1, 0.09), WHITE, i); k.solid(P(a + 1, 0.09), P(a, 0.09), P(a, 0.09, 0.84), P(a + 1, 0.09, 0.84), '#dbe5e6', i); k.solid(P(a, -0.03), P(a + 1, -0.03), P(a + 1, -0.03, 0.84), P(a, -0.03, 0.84), '#b9c8cc', i); } }
        const t = y + p + B + 0.09; k.rounded(X, t, z, top * 0.55, rx * 0.5, rz * 0.5, () => 1, '#a9c6d0', i, 1, 16); for (let a = 0; a < 11; a++) { const e = (a / 11) * TAU; k.box(X + Math.cos(e) * rx * 0.74, t, z + Math.sin(e) * rz * 0.74, 0.04, top - 0.16, 0.04, WHITE, i); } k.rounded(X, y + H - 0.08, z, 0.08, rx * 0.84, rz * 0.84, () => 1, '#e3eaea', i, 1, 20);
      }
    },
    twin(k, x, y, z, W, h, i) {                             // 50+: a mall with a roof garden, two glass towers with silver fins
      const w = Math.min(0.43 * W, 1.35), o = W / 2 - w / 2 - 0.01, p = Math.min(1.1, h * 0.16), N = 20;
      const mall = (a, t) => { const [u, v] = outline(a, 24, W / 2, 0.545, 0.35); return [x + u, y + p * t, z + v]; }; skin(k, mall, 24, 1, 0, 1, p, '#9fc0cc', i); lid(k, mall, 24, 1, '#6fa468', i); for (const t of [0.04, 0.52, 1]) hoop(k, (a) => mall(a, t), 24, 0.07, WHITE, i);
      for (const a of [-0.4, 0, 0.4]) k.greenTree(x + a * W, y + p, z + 0.36, 0.5);
      for (const q of LR) {
        const X = x + q * o, H = (q < 0 ? h : h * 0.84) - p, body = 0.93, at = (a, t, e = 1) => { const [u, v] = outline(a, N, (w / 2) * e, 0.42 * e, 0.45); return [X + u, y + p + H * t, z + v]; };
        skin(k, at, N, 1, 0, body, H, q < 0 ? '#86aec4' : '#9cc0c8', i); lid(k, at, N, body, '#8fa2aa', i);
        for (let a = 0; a < N; a++) { k.beam(at(a, 0, 1.03), at(a, 1, 1.03), 0.035, WHITE, i); const g = (t) => at(a, t, 0.94), f = (t) => at(a + 1, t, 0.94); k.glow(f(body), g(body), g(0.985), f(0.985), '#cfe6f4', i); }
        for (const t of [0.34, 0.67, 1]) hoop(k, (a) => at(a, t, 1.03), N, t < 1 ? 0.09 : 0.06, WHITE, i);
      }
      const gap = 2 * o - w, Y = y + p + (h * 0.84 - p) * 0.62; k.box(x, Y, z, gap + 0.1, 0.24, 0.32, '#b9d6e0', i); for (const v of [0, 0.22]) k.box(x, Y + v, z, gap + 0.1, 0.04, 0.36, WHITE, i);
    },
    cocoon(k, x, y, z, W, h, i) {                           // 100+: offices that let the wind through two open slots, with white sunshades
      const N = 24, dip = (t) => Math.exp(-(((t - 0.35) / 0.1) ** 2)) + Math.exp(-(((t - 0.69) / 0.1) ** 2)), p = 0.5, H = h - p, body = 0.95, S = [0.35, 0.69], sw = 0.014 + 0.1 / H;
      const at = (a, t, e = 1) => { const [u, v] = outline(a, N, W / 2 - 0.03, 0.51, 0.5), l = t > 0.88 ? 1 - 1.6 * (t - 0.88) : 1; return [x + u * e * (l + (1 - l) * 0.2), y + p + H * t, z + v * e * l * (1 - 0.26 * Math.min(1, dip(t)))]; };
      k.box(x, y, z, W, 0.08, 1.08, GRANITE, i); k.block(x, y + 0.08, z, W * 0.86, p, 0.8, '#c3d6dc', i); for (const s of LR) for (let a = -1; a <= 1; a++) k.box(x + a * W * 0.42, y, z + s * 0.44, 0.09, p, 0.09, WHITE, i);
      for (const [a, b] of [[0, S[0] - sw], [S[0] + sw, S[1] - sw], [S[1] + sw, body]]) { const R = most(3, (b - a) * H / 0.45); skin(k, at, N, R, a, b, H, '#7fabbf', i); lid(k, at, N, b, '#5f7f8c', i);
        for (let j = 0; j <= R; j++) { const t = a + ((b - a) * j) / R; for (let q = 0; q < N; q++) { const A = at(q, t, 1.035), B = at(q + 1, t, 1.035), m = 0.045; k.solid([B[0], B[1] - m, B[2]], [A[0], A[1] - m, A[2]], [A[0], A[1] + m, A[2]], [B[0], B[1] + m, B[2]], '#eef3f3', i); } } }
      for (const s of S) { const Y = y + p + H * s, t = sw * H; const m = most(3, W / 0.3); k.box(x, Y - t, z, W * 0.74, 2 * t, 0.4, '#54788a', i); for (let a = 0; a <= m; a++) for (const e of LR) k.box(x + (a / m - 0.5) * W * 0.78, Y - t, z + e * 0.27, 0.05, 2 * t, 0.12, '#e3ebec', i); for (const e of LR) pane(k, x, Y - t, z + e * 0.207, W * 0.72, 0.07, '#8fd0ea', i, e); }
      for (let a = 0; a < N; a++) k.wall(at(a + 1, body, 0.96), at(a, body, 0.96), at(a, 1, 0.96), at(a + 1, 1, 0.96), '#b9d2db', i, [0, 0, 1 / 16, 2 / 16]); hoop(k, (a) => at(a, 1, 0.97), N, 0.05, WHITE, i); k.beacon(x, y + h + 0.1, z);
    },
    sky(k, x, y, z, W, h, i) {                              // 200+: a glass crystal whose corners open into long diamonds, a lit crown
      const p = 0.6, H = h * 0.9 - p, rx = W / 2 - 0.02, rz = 0.53, K = [0, 0.3, 0.62, 1], C = [0.06, 0.34, 0.08, 0.36], open = (t) => { let j = 0; while (j < 2 && t > K[j + 1]) j++; const u = (t - K[j]) / (K[j + 1] - K[j]); return C[j] + (C[j + 1] - C[j]) * u; };
      const at = (a, t, e = 1) => { const s = 1 - 0.2 * t, X = rx * s, Z = rz * s, c = open(Math.min(1, t)) * Math.min(1, s), n = ((a % 8) + 8) % 8, [u, v] = [[X, Z - c], [X - c, Z], [c - X, Z], [-X, Z - c], [-X, c - Z], [c - X, -Z], [X - c, -Z], [X, c - Z]][n]; return [x + u * e, y + p + H * t, z + v * e]; };
      const wide = [2, Math.round((rx * 1.7) / 0.17), 2, 5];   // windows on a corner, the front, a corner and a side
      k.block(x, y, z, W, p, 1.08, '#cfdadd', i); k.box(x, y + p, z, W, 0.05, 1.08, WHITE, i);
      for (let j = 0; j < 3; j++) { const R = most(2, (H * (K[j + 1] - K[j])) / 1.1); for (let a = 0; a < 8; a++) for (let r = 0; r < R; r++) { const t = K[j] + ((K[j + 1] - K[j]) * r) / R, u = K[j] + ((K[j + 1] - K[j]) * (r + 1)) / R, A = at(a, t), B = at(a + 1, t), D = at(a, u), E = at(a + 1, u), n = wide[a % 4], v = Math.round((H * (u - t)) / 0.21); k.wall(B, A, D, E, a % 2 ? (a === 1 || a === 5 ? '#86b2cc' : '#79a5c0') : '#b4d6e2', i, [a / 16, (r * v) / 16, (a + n) / 16, ((r + 1) * v) / 16]); }
        for (let a = 0; a < 8; a++) k.beam(at(a, K[j], 1.012), at(a, K[j + 1], 1.012), 0.05, '#f4fafb', i); }
      for (let a = 0; a < 8; a++) { const q = (t, b) => { const v = at(a + b, 1, 1 - t * 0.25); return [v[0], y + p + H + (h - p - H) * t * 0.62, v[2]]; }; k.beam(at(a, 1, 1.012), at(a + 1, 1, 1.012), 0.08, WHITE, i); k.glow(q(0, 1), q(0, 0), q(1, 0), q(1, 1), '#c9ecfa', i); k.beam(q(0, 0), q(1, 0), 0.05, WHITE, i); k.beam(q(1, 0), q(1, 1), 0.05, WHITE, i); }
      lid(k, at, 8, 1, '#8fa2aa', i); k.box(x, y + p + H, z, 0.07, h - p - H, 0.07, '#dfe6e8', i); k.beacon(x, y + h + 0.08, z);
    },
    garden(k, x, y, z, W, h, i) {                           // the flower market before New Year: bamboo stalls, pots of flowers, kumquat trees
      k.lawn(x, y, z, 1.06, 1.06, i); path(k, x, y, z, 0.26, 1.06, i, '#d5dad8'); for (const [s, t] of SQ) { const X = x + s * 0.34, Z = z - 0.05 + t * 0.25, c = k.pick(['#4f9ac0', '#5fae9a', '#e7eeee', '#7f8fd0']); for (const [a, e] of SQ) k.box(X + a * 0.14, y, Z + e * 0.15, 0.018, 0.34, 0.018, '#c9b98a', i); gable(k, X, y + 0.33, Z, 0.4, 0.36, 0.1, c, c, i, true);
        for (let j = 0; j < 3; j++) { const V = X - s * (0.09 - j * 0.09), f = k.pick(['#f08fb0', '#f2c53a', '#ffffff', '#b98fe0', '#e0605a']); k.box(V, y, Z, 0.08, 0.06 + j * 0.05, 0.3, '#c2ab84', i); for (let q = 0; q < 4; q++) k.box(V, y + 0.06 + j * 0.05, Z - 0.11 + q * 0.073, 0.055, 0.05, 0.05, f, i); } }
      for (const s of [-0.2, 0.2]) { k.box(x + s, y, z + 0.45, 0.08, 0.07, 0.08, '#4a7a94', i); k.box(x + s, y + 0.07, z + 0.45, 0.13, 0.17, 0.13, '#4c8c4e', i); for (let j = 0; j < 5; j++) k.box(x + s + (k.rnd() - 0.5) * 0.12, y + 0.1 + k.rnd() * 0.12, z + 0.515, 0.026, 0.026, 0.026, '#f0a02c', i); }
    },
    pond(k, x, y, z, W, h, i) {                             // lychee bay: a lotus pond, a zigzag bridge and a pavilion with curved eaves
      const s = k.rnd() < 0.5 ? 1 : -1, X = x + s * 0.24, Z = z - 0.27, R = '#8a4a3c'; k.lawn(x, y, z, 1.1, 1.1, i); k.pond(x - s * 0.06, y, z + 0.16, 0.4, 0.3, i); k.box(X, y, Z, 0.44, 0.07, 0.4, GRANITE, i); for (const [a, b] of SQ) k.box(X + a * 0.16, y + 0.07, Z + b * 0.14, 0.035, 0.36, 0.035, R, i); for (const a of [-0.16, 0.16]) k.box(X + a, y + 0.12, Z, 0.02, 0.07, 0.28, R, i); k.box(X, y + 0.4, Z, 0.38, 0.035, 0.34, '#4a7f8f', i); temple(k, X, y + 0.43, Z, 0.58, 0.52, 0.26, '#3f8a72', '#d8dccc', R, i);
      const B = [[0.36, 0.1], [0.1, 0.1], [0.1, 0.24], [-0.16, 0.24], [-0.16, 0.42]].map(([a, b]) => [x + s * a, y + 0.1, z + b]); for (let j = 0; j < 4; j++) k.beam(B[j], B[j + 1], 0.07, '#dfe2da', i); for (let j = 0; j < 5; j++) lotus(k, x + (k.rnd() - 0.5) * 0.5, y, z + 0.02 + k.rnd() * 0.3, i);
      banyan(k, x - s * 0.3, y, z - 0.3, 0.34, 0.95, i); k.greenTree(x + s * 0.44, y, z + 0.42, 0.7);
    },
    tree(k, x, y, z, W, h, i) { k.lawn(x, y, z, 1, 1, i); kapok(k, x + k.rnd() * 0.24 - 0.12, y, z + k.rnd() * 0.24 - 0.12, i, 0.95 + k.rnd() * 0.3); if (k.rnd() < 0.5) k.box(x + 0.33, y, z + 0.34, 0.22, 0.09, 0.14, k.pick(LEAF), i); },
    meadow(k, x, y, z, W, h, i) {                           // quiet days in a row: a green way with a red path, kapoks, banyans and a stream
      const n = Math.round((W + 0.14) / k.CELL), a0 = x - W / 2, go = (t) => z + 0.1 + Math.sin(t * Math.PI * n * 0.8) * 0.13, M = n * 6, strip = (o, w, up, c) => { for (let j = 0; j < M; j++) { const t = j / M, u = (j + 1) / M, e = (q) => a0 + W * q; k.solid([e(t), y + up, go(t) + o + w], [e(u), y + up, go(u) + o + w], [e(u), y + up, go(u) + o - w], [e(t), y + up, go(t) + o - w], c, i); } };
      k.lawn(x, y, z, W + 0.06, 1.1, i); strip(0, 0.075, 0.03, '#b9a09a'); strip(0, 0.012, 0.034, '#eef0ee'); if (n > 2) { strip(0.2, 0.075, 0.026, '#d5dad4'); strip(0.2, 0.055, 0.032, '#5fa6b4'); }
      for (let j = 0; j < n; j++) { const X = a0 + W * ((j + 0.5) / n); kapok(k, X, y, z - 0.27 + k.rnd() * 0.08, i, 0.95 + k.rnd() * 0.3); if (j % 3 === 1) banyan(k, X + 0.5, y, z - 0.3, 0.32, 0.8, i); else k.greenTree(X + 0.5, y, z - 0.4, 0.6 + k.rnd() * 0.5); if (n < 3) k.greenTree(X - 0.36, y, z + 0.44, 0.55); if (j % 2) k.bench(X, y, z - 0.09, i); else post(k, X - 0.4, y, z - 0.1, i); }
    },
  },
  more: {
    house: [
      (k, x, y, z, W, h, i) => {                            // Lingnan village house: end walls shaped like the handles of a wok
        const w = 0.98, brick = k.pick(BRICK), tile = k.pick(TILE), e = h * 0.5, a = w / 2 - 0.05, D = 0.46, top = (u) => (Math.abs(u) > 0.74 ? h * (0.72 - 0.16 * Math.abs(u)) : h * (0.62 + 0.38 * Math.sqrt(1 - (u / 0.78) ** 2))), f = z + 0.41;
        k.box(x, y, z, w - 0.1, e, 0.82, brick, i); gable(k, x, y + e, z, w - 0.12, 0.94, h * 0.34, tile, brick, i);
        for (const s of LR) for (let j = 0; j < 12; j++) { const u = -1 + j / 6, v = u + 1 / 6, P = (q, t, up) => [x + s * a + q * 0.04, y + (up ? top(t) : 0), z + t * D]; for (const [q, b, c] of [[1, v, u], [-1, u, v]]) k.solid(P(q, b), P(q, c), P(q, c, 1), P(q, b, 1), brick, i);
          k.beam(P(0, u, 1), P(0, v, 1), 0.095, tile, i); if (j % 11 === 0) { const t = j ? v : u, q = j ? 1 : -1; k.solid(P(-q, t), P(q, t), P(q, t, 1), P(-q, t, 1), brick, i); } }
        k.box(x, y, f + 0.005, 0.26, e * 0.92, 0.03, GRANITE, i); pane(k, x, y + 0.02, f + 0.025, 0.16, e * 0.76, '#8a4a38', i); for (const s of [-0.28, 0.28]) { k.box(x + s, y + e * 0.42, f, 0.13, e * 0.34, 0.03, GRANITE, i); pane(k, x + s, y + e * 0.48, f + 0.02, 0.09, e * 0.22, '#a9c4cc', i); }
        k.box(x, y + e * 0.98, f + 0.02, w - 0.2, 0.03, 0.06, '#7fb0a8', i);
      },
      (k, x, y, z, W, h, i) => {                            // Dongshan villa: red brick, white columns, a balcony and a garden wall
        const red = k.pick(['#a8604c', '#b06e58', '#9c5a4a']), P = '#8fb4c4', e = h * 0.78, Z = z - 0.12, f = Z + 0.31; k.box(x, y, Z, 0.8, e, 0.62, red, i); k.box(x, y + e * 0.5, Z, 0.83, 0.03, 0.65, WHITE, i); k.box(x, y + e, Z, 0.86, 0.04, 0.68, WHITE, i); tiled(k, x, y + e + 0.03, Z, 0.8, 0.62, h - e - 0.03, 0.4, 0.05, 0, '#6d5650', i);
        for (const s of LR) { k.box(x + s * 0.13, y, f + 0.14, 0.045, e * 0.5, 0.045, WHITE, i); for (const t of [0.12, 0.62]) { k.box(x + s * 0.27, y + e * t, f + 0.005, 0.15, e * 0.28, 0.02, WHITE, i); pane(k, x + s * 0.27, y + e * t + 0.012, f + 0.018, 0.11, e * 0.24, P, i); side(k, x + s * 0.405, y + e * t, Z, 0.16, e * 0.24, P, i, s); }
          k.box(x + s * 0.31, y, z + 0.49, 0.36, h * 0.2, 0.05, red, i); k.box(x + s * 0.31, y + h * 0.2, z + 0.49, 0.37, 0.02, 0.07, WHITE, i); k.box(x + s * 0.34, y, z + 0.38, 0.24, h * 0.17, 0.12, k.pick(LEAF), i); }
        k.box(x, y + e * 0.5, f + 0.09, 0.36, 0.035, 0.19, WHITE, i); k.box(x, y + e * 0.5, f + 0.175, 0.36, 0.09, 0.02, WHITE, i); pane(k, x, y + 0.02, f + 0.012, 0.14, e * 0.4, '#5b4336', i); pane(k, x, y + e * 0.6, f + 0.012, 0.14, e * 0.3, P, i);
      },
    ],
    shop: [
      (k, x, y, z, W, h, i) => {                            // handshake houses of the urban villages: walls almost touching, steel cages, water tanks
        for (const s of LR) {
          const w = 0.49, X = x + s * 0.27, H = s < 0 ? h : h * (0.78 + k.rnd() * 0.16), top = 0.26, b = H - top, g = 0.38, n = most(2, (b - g) / 0.36), fl = (b - g) / n, col = k.pick(VILLAGE), trim = k.pick(['#7f9fae', '#a9b8ae', '#b0948c', '#8d98ac']), f = z + 0.47, P = '#7fa6b8';
          k.box(X, y, z, w * 0.94, g, 0.86, '#aeb4b4', i); pane(k, X, y + 0.03, z + 0.436, w * 0.74, g * 0.7, k.pick(['#dfeaf0', '#e9d9a8', '#bfd8e4']), i); k.box(X, y + g, z, w, b - g, 0.94, col, i);
          for (let j = 0; j < n; j++) { const Y = y + g + fl * j; k.box(X, Y, z, w + 0.012, 0.03, 0.955, trim, i); for (const q of LR) { const V = X + q * w * 0.24, a = w * 0.34; pane(k, V, Y + fl * 0.3, f + 0.006, a, fl * 0.48, k.rnd() < 0.8 ? P : '#cfe0e8', i); for (const e of [-1, 0, 1]) k.box(V + e * a * 0.5, Y + fl * 0.24, f + 0.07, 0.012, fl * 0.52, 0.012, '#dfe5e6', i); k.box(V, Y + fl * 0.76, f + 0.045, a * 1.15, 0.016, 0.1, '#9fb0b6', i); }
            if (s > 0) for (const q of [-0.2, 0.2]) side(k, X + w / 2 + 0.008, Y + fl * 0.3, z + q, 0.16, fl * 0.44, P, i); if (k.rnd() < 0.55) k.box(X + s * (w / 2 + 0.03), Y + 0.06, z + 0.02 + k.rnd() * 0.3, 0.06, 0.09, 0.13, '#eef1f0', i); }
          k.box(X, y + b, z, w, 0.07, 0.94, col, i); k.box(X - 0.08, y + b + 0.05, z - 0.24, 0.24, top * 0.6, 0.3, col, i); k.box(X + 0.12, y + b, z + 0.15, 0.14, top, 0.14, k.pick(['#dfe7ea', '#4f8fc0']), i);
        }
        if (k.rnd() < 0.6) board(k, x - 0.02, z + 0.53, y + 0.42, Math.min(0.8, h * 0.36), i);
      },
      (k, x, y, z, W, h, i) => {                            // Cantonese teahouse: walls of coloured glass between green tiled eaves
        const n = h > 2.3 ? 3 : 2, r = Math.min(0.55, h * 0.24), fl = (h - r) / n, green = k.pick(['#3f8a72', '#4a7f8f', '#4c565c']), p = three(k), m = 5;
        for (let j = 0; j < n; j++) { const q = 1 - j * 0.09, w = 0.92 * q, d = 0.86 * q, Y = y + j * fl; k.box(x, Y, z, w, fl, d, '#6a4a3a', i); k.box(x, Y, z, w + 0.01, fl * 0.2, d + 0.01, j ? '#d9dccf' : GRANITE, i);
          for (const s of LR) for (let a = 0; a < m; a++) { const u = (a + 0.5) / m - 0.5; for (const [e, l, v] of [[0.26, 0.24, '#cfe0dc'], [0.52, 0.2, p[(a + j) % 3]]]) { pane(k, x + u * w * 0.94, Y + fl * e, z + s * (d / 2 + 0.008), (w / m) * 0.74, fl * l, v, i, s); side(k, x + s * (w / 2 + 0.008), Y + fl * e, z + u * d * 0.94, (d / m) * 0.74, fl * l, v, i, s); } }
          if (!j) { k.box(x, Y, z + d / 2 + 0.01, 0.2, fl * 0.7, 0.04, WHITE, i); pane(k, x, Y, z + d / 2 + 0.034, 0.13, fl * 0.62, '#e2c98c', i); }
          if (j < n - 1) tiled(k, x, Y + fl * 0.84, z, w + 0.18, d + 0.18, fl * 0.2, w * 0.92, d * 0.92, 0.05, green, i); else temple(k, x, Y + fl, z, w + 0.16, d + 0.16, r - 0.12, green, '#d8dccc', '#b9c0b8', i); }
        for (const s of [-0.3, 0.3]) k.box(x + s, y, z + 0.5, 0.12, 0.13, 0.1, k.pick(LEAF), i);
      },
    ],
    office: [
      (k, x, y, z, W, h, i) => {                            // glass offices of the 1990s: blue glass between white stone, the top steps back three times
        const g = k.pick(['#5f98bd', '#6ba6b4', '#7a9fc4']), p = 0.6, B = h * 0.8, cr = h - B; k.block(x, y, z, 1.06, p, 1, '#dfe3e2', i); k.block(x, y + p, z, 0.88, B - p, 0.88, g, i); piers(k, x, y + p, z, 0.86, B - p + 0.1, 0.86, 4, WHITE, i);
        for (const [t, w, q] of [[0, 0.72, 0.34], [0.34, 0.54, 0.3], [0.64, 0.34, 0.2]]) { k.block(x, y + B + cr * t, z, w, cr * q, w, g, i); k.box(x, y + B + cr * (t + q) - 0.05, z, w + 0.06, 0.06, w + 0.06, WHITE, i); } k.box(x, y + B + cr * 0.84, z, 0.05, cr * 0.16, 0.05, '#d8dde0', i);
      },
      (k, x, y, z, W, h, i) => {                            // new lofts: white boxes shifted left and right with gardens between them
        const n = most(2, h / 1.7), s = h / n, g = 0.26, col = k.pick(FLATS); for (let j = 0; j < n; j++) { const Y = y + j * s, X = x + (j % 2 ? 0.06 : -0.06), H = s - (j < n - 1 ? g : 0.1); k.block(X, Y, z, 0.92, H, 0.96, j % 2 ? '#c9dbe2' : col, i); for (const [a, b] of SQ) k.box(X + a * 0.46, Y, z + b * 0.48, 0.05, H, 0.05, WHITE, i); k.box(X, Y + H - 0.03, z, 0.98, 0.05, 1.02, WHITE, i);
          if (j < n - 1) { k.box(x, Y + H, z, 0.6, g, 0.66, '#6f97a8', i); for (const b of [-0.42, 0.42]) for (const a of [-0.3, 0, 0.3]) k.box(X + a, Y + H + 0.02, z + b, 0.24, 0.07 + k.rnd() * 0.08, 0.12, k.pick(LEAF), i); } }
        k.box(x + 0.05, y + h - 0.1, z - 0.1, 0.4, 0.1, 0.4, '#a9b8be', i);
      },
    ],
    round: [
      (k, x, y, z, W, h, i) => {                            // 25+: flats shaped like a clover: three round wings around a lift tower
        const c = most(1, W / 1.5), w = W / c, g = k.pick(['#e9dccb', '#dbe6e6', '#ecd9d2']); k.box(x, y, z, W, 0.34, 1.06, GRANITE, i); k.box(x, y + 0.34, z, W, 0.04, 1.06, '#6fa468', i);
        for (let q = 0; q < c; q++) { const X = x - W / 2 + w * (q + 0.5), H = h * [1, 0.84, 0.72][q % 3], s = Math.min(1.15, w / 1.06), e = H - 0.75, n = most(4, e / 0.4), y0 = y + 0.34; k.block(X, y0, z - 0.06, 0.34 * s, e + 0.2, 0.4, '#8fb0bf', i);
          for (const [a, b, v] of [[0, 0.24, 1], [-0.27, -0.2, 0.96], [0.27, -0.2, 0.96]]) { const V = X + a * s, Z = z + b, E = e * v; k.rounded(V, y0, Z, E, 0.21, 0.21, () => 1, '#86aebf', i, Math.ceil(E / 2), 12); for (let j = 1; j <= n; j++) lathe(k, V, y0 + (E * j) / n - 0.1, Z, [[0.2, 0], [0.26, 0], [0.26, 0.1], [0, 0.1]], j % 4 ? WHITE : g, i, 12); k.box(V, y0 + E, Z, 0.2, 0.16, 0.2, g, i); }
          for (const [a, b] of SQ) k.box(X + a * 0.13 * s, y0 + e, z - 0.06 + b * 0.13, 0.04, 0.38, 0.04, WHITE, i); k.rounded(X, y0 + e + 0.34, z - 0.06, 0.07, 0.3 * s, 0.3, () => 1, WHITE, i, 1, 14); }
      },
    ],
    twin: [
      (k, x, y, z, W, h, i) => {                            // 50+: offices by the river: two thin slabs that slide past each other in a steel net
        const w = Math.min(0.47 * W, 2), o = (W - w) / 2, d = 0.52, p = 0.5; k.box(x, y, z, W, 0.08, 1.08, GRANITE, i); k.block(x, y + 0.08, z, W * 0.6, 0.6, 0.4, '#c3d6dc', i);
        for (const q of LR) { const X = x + q * o, Z = z + q * 0.24, H = (q < 0 ? h : h * 0.88) - p - 0.3, m = most(2, H / Math.max(1, w * 1.1)), y0 = y + p, F = (a, t, e) => [X + a * w * 0.5, y0 + H * t, Z + e * (d / 2 + 0.05)]; for (const [a, b] of SQ) k.box(X + a * w * 0.42, y, Z + b * 0.2, 0.07, p, 0.07, WHITE, i);
          k.block(X, y0, Z, w, H, d, q < 0 ? '#7faabf' : '#93bac6', i); slabs(k, X, y0, Z, w, H, d, Math.round(H / 0.42), '#dfe8ea', i, 0.04, 0.05); for (const e of LR) { for (let j = 0; j < m; j++) for (const s of LR) k.beam(F(j % 2 ? s : 0, j / m, e), F(j % 2 ? 0 : s, (j + 1) / m, e), 0.06, WHITE, i); for (const a of LR) k.beam(F(a, 0, e), F(a, 1 + 0.3 / H, e), 0.07, WHITE, i); }
          for (const e of LR) k.beam(F(-1, 1 + 0.3 / H, e), F(1, 1 + 0.3 / H, e), 0.07, WHITE, i); k.box(X, y0 + H, Z, w * 0.7, 0.2, 0.3, '#a9b8be', i); for (const a of [-0.25, 0.25]) k.greenTree(X + a * w, y + 0.05, z - q * 0.38, 0.55); }
      },
    ],
    cocoon: [
      (k, x, y, z, W, h, i) => {                            // 100+: a slim tower of the 1990s with silver ribs and two needles
        const w = Math.min(1.3, W * 0.94), S = '#dfe6e8', g = '#7f9fb2', p = 0.7; podium(k, x, y, z, W, p, '#cfd6d6', i, '#d8e6ea'); if (W > 2) for (const s of LR) { const u = (W - w) / 2 - 0.08, X = x + s * (w + u) / 2 + s * 0.04, H = h * (s < 0 ? 0.42 : 0.5) - p; k.block(X, y + p, z, u, H, 0.8, '#a9c2cc', i); piers(k, X, y + p, z, u, H + 0.12, 0.8, Math.round(u / 0.22), S, i, 0.04); k.box(X, y + p + H, z, u * 0.8, 0.1, 0.6, '#6fa468', i); }
        for (const [t, r] of [[0.66, 1], [0.76, 0.84], [0.84, 0.66]]) { const H = h * t - p, a = w * r; for (const [b, d] of [[a, 0.62 * r], [a * 0.7, 0.94 * r]]) { k.block(x, y + p, z, b, H, d, g, i); piers(k, x, y + p, z, b - 0.05, H + 0.14, d - 0.05, most(3, b / 0.16), S, i, 0.035); } k.box(x, y + p + H, z, a * 0.7, 0.05, 0.62 * r, S, i); }
        lit(k, x, y + h * 0.84, z, w * 0.44, h * 0.035, 0.36, '#d5ecf6', i); k.box(x, y + h * 0.875, z, w * 0.5, 0.06, 0.42, WHITE, i); for (const s of LR) { k.box(x + s * w * 0.15, y + h * 0.87, z, 0.09, h * 0.05, 0.09, S, i); k.box(x + s * w * 0.15, y + h * 0.92, z, 0.04, h * 0.08, 0.04, WHITE, i); k.beacon(x + s * w * 0.15, y + h + 0.05, z); }
      },
    ],
    garden: [
      (k, x, y, z, W, h, i) => {                            // a corner under a banyan with a stone table tennis table
        k.lawn(x, y, z, 1.06, 1.06, i); path(k, x + 0.16, y, z + 0.2, 0.7, 0.62, i, '#a9c4bc'); banyan(k, x - 0.2, y, z - 0.22, 0.42, 1.05, i); k.box(x + 0.18, y, z + 0.22, 0.3, 0.12, 0.08, GRANITE, i); k.box(x + 0.18, y + 0.12, z + 0.22, 0.48, 0.022, 0.27, '#2f7f9a', i); k.box(x + 0.18, y + 0.142, z + 0.22, 0.012, 0.035, 0.27, WHITE, i); k.bench(x - 0.34, y, z + 0.34, i); post(k, x + 0.46, y, z - 0.44, i); k.greenTree(x + 0.38, y, z - 0.3, 0.6);
      },
      (k, x, y, z, W, h, i) => {                            // a small garden behind a white wall with a round gate, bamboo and a stone
        const Z = z - 0.12, H = 0.62, N = 14, w = '#f1f3ee', R = (a, e) => { const t = (a / N) * TAU, u = Math.sin(t); return [x + Math.cos(t) * 0.2, y + (e ? (u > 0 ? H : 0) : Math.max(0.01, 0.24 + u * 0.2)), Z + 0.032]; }; k.lawn(x, y, z, 1.06, 1.06, i); for (const s of [-0.36, 0.36]) k.box(x + s, y, Z, 0.32, H, 0.06, w, i);
        for (let a = 0; a < N; a++) { k.solid(R(a), R(a + 1), R(a + 1, 1), R(a, 1), w, i); k.beam(R(a), R(a + 1), 0.05, '#8d979a', i); } gable(k, x, y + H, Z, 1.08, 0.18, 0.09, '#4c565c', '#4c565c', i); path(k, x, y, z + 0.24, 0.24, 0.6, i, GRANITE); k.pond(x + 0.3, y, z + 0.26, 0.16, 0.14, i); lotus(k, x + 0.3, y, z + 0.24, i);
        bamboo(k, x - 0.33, y, z + 0.18, 0.24, 0.3, 7, 0.7, i); k.box(x - 0.24, y, z + 0.44, 0.13, 0.16, 0.1, '#9aa3a3', i); k.greenTree(x + 0.3, y, z - 0.36, 0.95); k.greenTree(x - 0.32, y, z - 0.38, 0.7);
      },
    ],
    pond: [
      (k, x, y, z, W, h, i) => {                            // Yuexiu park: a humped stone bridge, rowing boats and kapoks on the bank
        const s = k.rnd() < 0.5 ? 1 : -1, P = (t, o) => [x + o, y + 0.05 + 0.2 * Math.sin(Math.PI * t), z - 0.36 + 0.84 * t]; k.lawn(x, y, z, 1.1, 1.1, i); k.pond(x, y, z + 0.06, 0.47, 0.3, i); arch(k, P, 8, 0.085, 0.05, 0.09, i);
        for (const [a, b, c] of [[-0.26, 0.1, '#3f8fc8'], [0.28, 0, '#f0c23a']]) { k.box(x + a, y + 0.05, z + b, 0.1, 0.035, 0.19, c, i); k.box(x + a, y + 0.086, z + b, 0.06, 0.012, 0.13, WHITE, i); }
        kapok(k, x + s * 0.34, y, z - 0.38, i, 1.1); k.greenTree(x - s * 0.36, y, z - 0.4, 1.15); k.greenTree(x + s * 0.45, y, z + 0.44, 0.65); k.bench(x - s * 0.36, y, z + 0.46, i); post(k, x + s * 0.2, y, z + 0.46, i);
      },
    ],
    tree: [(k, x, y, z, W, h, i) => { k.lawn(x, y, z, 1, 1, i); orchid(k, x - 0.05, y, z - 0.05, 1.1 + k.rnd() * 0.25, i); k.bench(x + 0.2, y, z + 0.36, i); }],   // an orchid tree in flower
    meadow: [
      (k, x, y, z, W, h, i) => {                            // the wetland of Haizhu: a wooden path over lotus water between lychee trees full of fruit
        const n = Math.round((W + 0.14) / k.CELL), w = W / n; k.lawn(x, y, z, W + 0.06, 1.1, i); water(k, x, y, z + 0.12, W - 0.24, 0.44, i, '#a9bd8c');
        for (let j = 0; j < n; j++) { const X = x - W / 2 + w * (j + 0.5), Z = z + 0.12 + (j % 2 ? 0.1 : -0.1); k.box(X, y + 0.07, Z, w * 0.96, 0.03, 0.12, '#b79b78', i); k.box(X + w / 2, y + 0.07, z + 0.12, 0.12, 0.03, 0.32, '#b79b78', i); for (let q = 0; q < 4; q++) lotus(k, X + (k.rnd() - 0.5) * 0.9, y + 0.015, z + 0.24 - (Z - z) + k.rnd() * 0.08, i);
          banyan(k, X - 0.2, y, z - 0.34, 0.28, 0.72, i, '#4a8a52'); for (let q = 0; q < 7; q++) { const a = q * 0.9; k.box(X - 0.2 + Math.cos(a) * 0.25, y + 0.42 + (q % 3) * 0.06, z - 0.34 + Math.sin(a) * 0.25, 0.05, 0.05, 0.05, '#c8344a', i); } k.greenTree(X + 0.36, y, z - 0.42, 0.7); if (j % 2) k.bench(X + 0.2, y, z + 0.47, i); else orchid(k, X - 0.36, y, z + 0.46, 0.6, i); }
      },
    ],
    corner: [
      (k, x, y, z) => { k.lawn(x, y, z, 1.2, 1.2); path(k, x, y, z + 0.05, 0.96, 0.7, -1, '#cfd6d4'); stall(k, x - 0.14, y + 0.02, z - 0.08, k.pick(['#2c6f5c', '#2f86c4', '#e0a52c']), -1, 0.5, ['#6a4a3a', '#e6c04a', '#7fae5a']); parasol(k, x + 0.32, y + 0.02, z + 0.2, '#3fa070', -1, 0.18); stools(k, x - 0.14, y + 0.02, z + 0.26, -1); orchid(k, x + 0.4, y, z - 0.4, 1); },   // a stand with herbal tea and sugar cane
      null, null,
      (k, x, y, z) => { k.lawn(x, y, z, 1.2, 1.2); banyan(k, x, y, z - 0.1, 0.5, 1.2, -1); for (const s of LR) stools(k, x + s * 0.32, y, z + 0.34, -1, '#b9bfba', GRANITE); },   // chess under a banyan
      null,
    ],
  },
  kerb: {                                                  // orchid trees, square lanterns, bougainvillea in long boxes, and the walk along the Pearl River
    light: '#e8f2ff', skip: [-13.5],
    lamp: (k, x, y, z) => post(k, x, y, z, -1, 0.8),
    tree(k, x, y, z, s = 1) { const r = k.rnd(); if (z > 16) palm(k, x, y, z, s * 0.95, -1); else if (r < 0.28) orchid(k, x, y, z, 0.85 * s, -1); else tree(k, x, y, z, 0.24 * s, 0.95 * s, 'round', k.pick(LEAF), -1); },
    side(k, x, y, a, b, m) { const Z = (a + b) / 2; k.box(x, y, Z, 0.1, 0.1, 0.8, '#dfe3e0'); for (let q = -3; q < 4; q++) { k.box(x, y + 0.1, Z + q * 0.11, 0.1, 0.05 + (q & 1) * 0.03, 0.09, q % 3 ? '#d1458f' : '#4f8f56'); const V = a + (b - a) * 0.12 + (q + 3) * 0.12; if (q < 1 && m % 2) { k.box(x, y + 0.01, V, 0.17, 0.06, 0.02, '#3a454d'); k.box(x + 0.02, y + 0.07, V, 0.12, 0.05, 0.03, '#2f9fd0'); } } },
    quay: [(k, x, y, z) => { k.bench(x - 0.2, y, z); parasol(k, x + 0.32, y, z, '#3f9ac0', -1, 0.2); }, (k, x, y, z) => k.flowers(x, y, z, 1, 0.3), (k, x, y, z) => kapok(k, x, y, z, -1, 1.2), (k, x, y, z) => { for (const q of [-0.25, 0.25]) stools(k, x + q, y, z, -1, '#e0705c'); }],   // benches, flowers, kapoks and tables for tea
  },
  tells: {     // what each model and its other versions are, for the person who walks past
    tree: ['Kapok tree', 'An orchid tree in flower'],
    meadow: ['A green way with a red path|Kapoks, banyans and a stream', 'The wetland of Haizhu|A wooden path over lotus water between lychee trees full of fruit'],
    house: ['Xiguan house|Grey brick on granite, a barred door, coloured glass', 'Lingnan village house|End walls shaped like the handles of a wok', 'Dongshan villa|Red brick, white columns, a balcony and a garden wall'],
    garden: ['The flower market before New Year|Bamboo stalls, pots of flowers, kumquat trees', 'A corner under a banyan with a stone table tennis table', 'A small garden behind a white wall with a round gate|Bamboo and a stone'],
    shop: ['Arcade shophouse|Qilou: floors on columns over the pavement, shutters, a gable', 'Handshake houses of the urban villages|Walls almost touching, steel cages, water tanks', 'Cantonese teahouse|Walls of coloured glass between green tiled eaves'],
    pond: ['Lychee bay|A lotus pond, a zigzag bridge and a pavilion with curved eaves', 'Yuexiu park|A humped stone bridge, rowing boats and kapoks on the bank'],
    office: ['Tiled flats|Flats of the 1990s: pale tiles, four wings, bay windows', 'Glass offices of the 1990s|Blue glass between white stone, the top steps back three times', 'New lofts|White boxes shifted left and right with gardens between them'],
    round: ['Riverside flats|Oval river flats, balconies that swell like a wave', 'Flats shaped like a clover|Three round wings around a lift tower'],
    twin: ['Mall and towers|A mall with a roof garden, two glass towers with silver fins', 'Offices by the river|Two thin slabs that slide past each other in a steel net'],
    cocoon: ['Wind-slot offices|Offices that let the wind through two open slots, with white sunshades', 'A slim tower of the 1990s with silver ribs and two needles'],
    sky: ['Crystal tower|A glass crystal whose corners open into long diamonds, a lit crown'],
  },
  secrets: [   // stories about the city, for the person who walks there
    { kind: 'lantern', sign: 'Five Rams', title: 'The goats that brought rice', text: 'A legend tells of five immortals who rode into a hungry city on five goats, and brought it rice. The goats turned to stone. Guangzhou is still called the City of Rams.', link: 'https://en.wikipedia.org/wiki/Guangzhou' },
    { kind: 'shop', sign: 'Dim sum', title: 'Touch the heart', text: 'Dim sum means to touch the heart: small dishes that came with tea in the tea houses of Guangzhou. Tap two fingers on the table to say thank you when someone fills your cup.', link: 'https://en.wikipedia.org/wiki/Dim_sum' },
    { kind: 'gem', sign: 'Canton Tower', title: 'A tower with a waist', text: 'Canton Tower is 602 metres high. When it was new it was the tallest tower in the world, until the Tokyo Skytree in 2011. You can walk up in the open air through its narrow waist.', link: 'https://en.wikipedia.org/wiki/Canton_Tower' },
    { kind: 'gem', sign: 'Canton Fair', title: 'Twice a year since 1957', text: 'Every spring and every autumn the world comes to Guangzhou to buy and sell. The Canton Fair is the oldest and largest trade fair in China.', link: 'https://en.wikipedia.org/wiki/Canton_Fair' },
    { kind: 'plaque', sign: 'Chen Clan Hall', title: '72 families, one name', text: 'In 1894 families called Chen from 72 clans built this hall together, so that their sons had a place to study for the great exams. On one ridge of the roof stand 224 small figures.', link: 'https://en.wikipedia.org/wiki/Chen_Clan_Ancestral_Hall' },
    { kind: 'plaque', sign: 'Huaisheng Mosque', title: 'A tower for prayer and for ships', text: 'The old mosque of Guangzhou has a minaret 36 metres high. It also showed ships the way, and so people call it the Lighthouse Mosque.', link: 'https://en.wikipedia.org/wiki/Huaisheng_Mosque' },
    { kind: 'plaque', sign: 'Shamian', title: 'The gate closed at ten', text: 'Shamian means sandy surface. From 1859 Britain and France ran this small island. Its two bridges were closed every night at ten.', link: 'https://en.wikipedia.org/wiki/Shamian_Island' },
    { kind: 'gem', sign: 'Stone House', title: 'All granite', text: 'Walls, columns and towers: the whole cathedral of Guangzhou is granite. It took until 1888 to finish it. People simply call it the Stone House.', link: 'https://en.wikipedia.org/wiki/Sacred_Heart_Cathedral_(Guangzhou)' },
    { kind: 'plaque', sign: 'Whampoa', title: 'A school for two armies', text: 'Sun Yat-sen\'s officers learned here from 1924. Chiang Kai-shek led the school and Zhou Enlai taught in it. Later the two stood on opposite sides of a civil war.', link: 'https://en.wikipedia.org/wiki/Whampoa_Military_Academy' },
    { kind: 'plaque', sign: 'King of Nanyue', title: 'A king in a suit of jade', text: 'In 1983 builders digging for a hotel found the grave of a king, about 2,000 years old. He wore a suit of 2,291 pieces of jade, tied together with silk.', link: 'https://en.wikipedia.org/wiki/Museum_of_the_Mausoleum_of_the_Nanyue_King' },
    { kind: 'shop', sign: 'Double-skin milk', title: 'One pudding, two skins', text: 'Hot buffalo milk cools and gets a skin. Then it is cooked again, and gets a second one. The soft, sweet pudding comes from Shunde, near the city.', link: 'https://en.wikipedia.org/wiki/Double-skin_milk' },
    { kind: 'plaque', sign: 'Six Banyans', title: 'A temple named by a poem', text: 'The temple is from the year 537. The poet Su Shi wrote about its six banyan trees, and that gave the temple its name. The flower pagoda beside it was built in 1097.', link: 'https://en.wikipedia.org/wiki/Temple_of_the_Six_Banyan_Trees' },
  ],
  places: [
    { name: 'Canton Tower', is: '602 metres high, once the tallest tower in the world, with a narrow waist', at: [50.5, 26.4, -21] }, { name: 'Guangzhou Opera House', is: 'Opera from 2010 by Zaha Hadid, like two stones washed by the river', at: [48, 3.4, 26.5] }, { name: 'Chen Clan Ancestral Hall', is: 'Hall from 1894, built by all the families called Chen together', at: [27.8, 2.8, 8.6] }, { name: 'Sacred Heart Cathedral', is: 'The Stone House, a cathedral all of granite, finished in 1888', at: [27.8, 9.2, -3.7] },
    { name: 'Sun Yat-sen Memorial Hall', is: 'Hall with eight sides from 1931, not one pillar stands in its 71 metres', at: [-27.8, 6.6, 5.4] }, { name: 'Zhenhai Tower', is: 'The tower that guards the sea, first built in 1380, now a museum', at: [-27.9, 8.6, -8.6] }, { name: 'Shamian Island', is: 'A small island that Britain and France ran from 1859', at: [-20.4, 2, 28.4] },
  ],

  terrain: [['waves', 1.2], ['hill', -5, -6, 9, 3.5]],
  block: { size: [-37, 61, -36, 36] },
  landmarks(k) {
    const { THREE, add, slab, std, box, block, beam, solid, wall, glow, rnd, pick, parkMat, onMode, scene } = k, stone = std({}); onMode((mode, c) => stone.color.set(c.stone));
    const lamps = [[-23.6, 4, 12, 15], [-25, 7, -5, 11], [31, 4, 0, 13], [27.6, 5, 15.5, 11], [50, 6, -13, 16]].map(([x, y, z, r]) => { const o = new THREE.PointLight('#ffdcae', 0, r, 1); o.position.set(x, y, z); scene.add(o); return o; }); onMode((mode) => lamps.forEach((o) => (o.intensity = mode === 'night' ? 9 : 0)));

    // Sun Yat-sen Memorial Hall: an eight-sided hall under blue roofs, a wing on each of four sides
    { const X = -27.8, Z = 5.4, B = '#2f66b4', B2 = '#3d78c6', G = '#e3bb4c', CREAM = '#efe4c4', RED = '#b8463a'; add(slab(9, 14.4, 1.2, 0.05), parkMat, X, 0, Z + 1.2); box(X, 0.04, Z + 5.4, 2.6, 0.04, 5.6, '#d8dbd4'); box(X, 0.05, Z, 8.2, 0.22, 8.2, '#e3e4de'); box(X, 0.27, Z, 7.8, 0.14, 7.8, '#eff0ea');
      const oct = (a, r, y) => { const t = ((a + 0.5) / 8) * TAU; return [X + Math.cos(t) * r, y, Z + Math.sin(t) * r]; }, ring = (r, y, r2, y2, c, c2 = c) => { for (let a = 0; a < 8; a++) { const [p, q, u, v] = [oct(a + 1, r, y), oct(a, r, y), oct(a, r2, y2), oct(a + 1, r2, y2)]; solid(p, q, u, v, a % 2 ? c : c2); } };
      ring(2.75, 0.4, 2.75, 3.35, CREAM); ring(2.8, 2.72, 2.8, 2.86, '#4a8f8a'); ring(2.8, 3.1, 2.8, 3.35, '#3f7f9a'); for (let a = 0; a < 8; a++) beam(oct(a, 2.78, 0.4), oct(a, 2.78, 3.3), 0.2, RED);
      for (let a = 0; a < 8; a++) for (const t of [0.26, 0.5, 0.74]) { const p = (e, y) => { const A = oct(a, 2.78, y), C = oct(a + 1, 2.78, y); return [A[0] + (C[0] - A[0]) * e, y, A[2] + (C[2] - A[2]) * e]; }; glow(p(t + 0.07, 2.9), p(t - 0.07, 2.9), p(t - 0.07, 3.08), p(t + 0.07, 3.08), '#d9b56a', -1); }
      const curve = (t) => [3.55 * (1 - t) + 0.12 * t, 3.3 + 2.35 * t ** 1.5]; for (let j = 0; j < 7; j++) { const [r, y] = curve(j / 7), [r2, y2] = curve((j + 1) / 7); ring(r, y, r2, y2, B, B2); for (let a = 0; a < 8; a++) beam(oct(a, r, y + 0.03), oct(a, r2, y2 + 0.03), 0.1, '#2a589c'); } ring(3.5, 3.2, 3.55, 3.3, G); ring(2.7, 3.24, 3.5, 3.2, '#4a7f78');
      lathe(k, X, 5.6, Z, [[0.28, 0], [0.2, 0.2], [0.31, 0.34], [0.31, 0.5], [0.21, 0.66], [0.03, 0.84]], '#f0cf62', -1, 14);
      for (const s of LR) { const f = Z + s * 3.05; box(X, 0.4, f - s * 0.25, 4.5, 1.75, 1.1, CREAM); box(X, 1.78, f, 5, 0.34, 1.7, '#3f7f9a'); for (let j = 0; j < 8; j++) box(X - 2.35 + j * 0.671, 0.4, f + s * 0.72, 0.17, 1.4, 0.17, RED);   // the front and the back
        for (let j = 0; j < 7; j++) if (Math.abs(j - 3) < 2 || s > 0) pane(k, X - 2.01 + j * 0.671, 0.42, f + s * 0.315, 0.36, 1.05, j === 3 || Math.abs(j - 3) === 1 ? '#a8593c' : '#d9b56a', -1, s);
        tiled(k, X, 2.1, f, 5.9, 2.5, 0.42, 4.5, 1.2, 0.16, B2); box(X, 2.48, f, 4.4, 0.36, 1.15, '#3f7f9a'); temple(k, X, 2.8, f, 5.3, 2.05, 1.05, B, G, '#c25a44');
        const e = X + s * 3.15; box(e - s * 0.2, 0.4, Z, 1, 1.75, 3.7, CREAM); box(e, 1.78, Z, 1.4, 0.3, 4, '#3f7f9a'); for (let j = 0; j < 6; j++) box(e + s * 0.55, 0.4, Z - 1.8 + j * 0.72, 0.15, 1.4, 0.15, RED); for (let j = 0; j < 5; j++) side(k, e + s * 0.32, 0.6, Z - 1.44 + j * 0.72, 0.34, 0.95, '#d9b56a', -1, s); temple(k, e, 2.06, Z, 4.6, 2.1, 1.25, B, G, '#c25a44', -1, true); }
      box(X, 2.42, Z + 4.02, 1.25, 0.42, 0.08, '#24509a'); for (const v of [2.42, 2.8]) box(X, v, Z + 4.03, 1.33, 0.05, 0.1, G); for (let j = 0; j < 5; j++) box(X, 0.05, Z + 4.75 - j * 0.14, 4.6, 0.07 * (j + 1), 0.15, '#dfe1da');
      box(X, 0.05, Z + 6.6, 1.2, 0.14, 1.2, GRANITE); box(X, 0.19, Z + 6.6, 0.5, 0.6, 0.5, '#e6e7e1'); lathe(k, X, 0.79, Z + 6.6, [[0.12, 0], [0.09, 0.46], [0.04, 0.51], [0.055, 0.53], [0.045, 0.62], [0, 0.63]], '#5a5f54', -1);   // the bronze statue on its granite base
    }

    // Zhenhai Tower on Yuexiu Hill: five red floors, each under a green tiled eave, 31 m wide and 28 m high
    { const X = -27.9, Z = -8.6, H = 2.5, hill = add(new THREE.SphereGeometry(1, 30, 14, 0, TAU, 0, 1.571), parkMat, X, 0, Z); hill.scale.set(4.5, H, 5.5); hill.castShadow = true; const T = '#3f8a66', T2 = '#4a9a72';
      box(X, H - 1.3, Z, 6.2, 1.3, 3.9, '#a8aca4'); box(X, H, Z, 6.3, 0.12, 4, '#cdd0c8'); let y = H + 0.12; const fl = [1.12, 0.98, 0.9, 0.84, 0.78];
      for (let j = 0; j < 5; j++) { const w = 5.1 - j * 0.34, d = 2.75 - j * 0.23, h = fl[j]; box(X, y, Z, w, h, d, j < 2 ? '#a8493c' : '#b4503f'); if (j < 2) for (const s of LR) box(X + s * w * 0.47, y, Z, w * 0.07, h, d + 0.05, '#9a4438');
        for (const s of LR) { const m = j ? 7 : 3; for (let q = 0; q < m; q++) pane(k, X + ((q + 0.5) / m - 0.5) * w * 0.86, y + h * (j ? 0.24 : 0.04), Z + s * (d / 2 + 0.015), j ? 0.32 : 0.5, h * (j ? 0.4 : 0.6), q === (m - 1) / 2 && !j ? '#5a3a30' : '#d8b474', -1, s); for (const q of [-0.26, 0.26]) side(k, X + s * (w / 2 + 0.015), y + h * 0.26, Z + q * d, 0.28, h * 0.36, '#d8b474', -1, s); }
        y += h; if (j < 4) tiled(k, X, y - 0.2, Z, w + 0.8, d + 0.8, 0.3, w - 0.25, d - 0.16, 0.1, j % 2 ? T : T2); else { temple(k, X, y - 0.16, Z, w + 0.95, d + 0.95, 1.15, T, '#c9503c', '#b4503f'); box(X, y - 0.52, Z + d / 2 + 0.04, 0.95, 0.3, 0.05, '#2c4a6a'); } }
      for (let j = 0; j < 9; j++) box(X, 0.05, Z + 5.7 - j * 0.42, 0.9, 0.25 + H * Math.sqrt(Math.max(0, 1 - ((5.7 - j * 0.42) / 5.5) ** 2)), 0.43, '#d3d5cd'); }

    // Sacred Heart Cathedral: grey granite, 33 m wide and 77 m long, twin spires and a rose window
    { const X = 27.8, F = -3, S = '#b9bec0', S2 = '#c9cdcd', D = '#a3a9ac', R = '#7f6a62', W = '#5f8fc0'; add(slab(8.8, 13.2, 1, 0.05), parkMat, X, 0, -8.4); box(X, 0.04, F - 5.2, 6, 0.14, 11.8, '#cfd2cd');
      const lancet = (x, y, z, w, h, c, s = 1, X) => { (X ? side : pane)(k, x, y, z, w, h * 0.7, c, -1, s); const p = (e) => [X ? x : x + e, y + h * 0.7, X ? z - e : z], t = [x, y + h, z]; glow(p((-s * w) / 2), p((s * w) / 2), t, t, c, -1); }, lancetX = (...a) => lancet(...a, 1);
      const spire = (x, y, z, r, h, c = S2) => { const p = (a) => { const t = ((a + 0.5) / 8) * TAU; return [x + Math.cos(t) * r, y, z + Math.sin(t) * r]; }; for (let a = 0; a < 8; a++) solid(p(a + 1), p(a), [x, y + h, z], [x, y + h, z], a % 2 ? c : S); };
      box(X, 0.1, F - 5.7, 2, 3.1, 9.2, S); gable(k, X, 3.2, F - 5.7, 2.3, 9.2, 1, R, S, -1, true); box(X, 0.1, F - 5.2, 4.3, 1.55, 8, S); for (const s of LR) { const a = X + s * 2.25, b = X + s * 0.98, q = s > 0 ? [F - 1.2, F - 9.2] : [F - 9.2, F - 1.2]; solid([a, 1.62, q[0]], [a, 1.62, q[1]], [b, 2.25, q[1]], [b, 2.25, q[0]], R); }
      for (let j = 0; j < 7; j++) { const z = F - 1.75 - j * 1.12; for (const s of LR) { box(X + s * 2.28, 0.1, z, 0.26, 2.05, 0.22, S2); spire(X + s * 2.28, 2.15, z, 0.16, 0.5); beam([X + s * 2.25, 2, z], [X + s * 1, 2.85, z], 0.12, S2); lancetX(X + s * 2.165, 0.55, z - 0.56, 0.34, 0.9, W, s); lancetX(X + s * 1.015, 2.35, z - 0.56, 0.36, 0.75, W, s); } }
      box(X, 0.1, F - 7.6, 4.9, 2.9, 1.5, S); gable(k, X, 3, F - 7.6, 4.9, 1.7, 1.05, R, S); for (const s of LR) { lancetX(X + s * 2.465, 0.9, F - 7.6, 0.7, 1.7, W, s); }
      k.rounded(X, 0.1, F - 10.2, 2.7, 1.25, 1.2, () => 1, S, -1, 1, 12); spire(X, 2.8, F - 10.2, 1.4, 1.1, R);
      box(X, 0.1, F - 0.72, 1.9, 4, 1.1, S2); gable(k, X, 4.1, F - 0.72, 2.1, 1.1, 0.95, R, S2, -1, true); solid([X - 1, 4.1, F - 0.13], [X + 1, 4.1, F - 0.13], [X, 5.1, F - 0.13], [X, 5.1, F - 0.13], S2);
      for (const s of LR) { const x = X + s * 1.68, z = F - 0.72; box(x, 0.1, z, 1.45, 5.35, 1.45, S2); for (const [a, b] of SQ) { box(x + a * 0.68, 0.1, z + b * 0.68, 0.26, 4.6, 0.26, S); box(x + a * 0.6, 5.45, z + b * 0.6, 0.24, 0.35, 0.24, S); spire(x + a * 0.6, 5.8, z + b * 0.6, 0.17, 0.8); } for (const v of [1.95, 3.55, 5.35]) box(x, v, z, 1.56, 0.11, 1.56, D);
        for (const q of [-0.26, 0.26]) { lancet(x + q, 3.85, z + 0.735, 0.26, 1.25, '#56636c'); lancet(x + q, 3.85, z - 0.735, 0.26, 1.25, '#56636c', -1); for (const e of LR) lancetX(x + e * 0.735, 3.85, z + q, 0.26, 1.25, '#56636c', e); } lancet(x, 2.25, z + 0.735, 0.44, 1.05, W); lancetX(x + s * 0.735, 2.25, z, 0.44, 1.05, W, s); lancet(x, 0.15, z + 0.735, 0.62, 1.35, '#5a463c');
        spire(x, 5.46, z, 0.68, 3.1); box(x, 8.5, z, 0.04, 0.36, 0.04, D); box(x, 8.68, z, 0.18, 0.04, 0.04, D); }
      lancet(X, 0.15, F - 0.155, 0.95, 1.75, '#5a463c'); const N = 16, P = (a, r, o = 0) => [X + Math.cos((a / N) * TAU) * r, 3 + Math.sin((a / N) * TAU) * r, F - 0.14 + o]; for (let a = 0; a < N; a++) { glow(P(a, 0.62), P(a + 1, 0.62), [X, 3, F - 0.14], [X, 3, F - 0.14], a % 2 ? '#4f86c8' : '#7a6ac0', -1); beam(P(a, 0.66, 0.03), P(a + 1, 0.66, 0.03), 0.1, S); if (a % 2) beam([X, 3, F - 0.11], P(a, 0.62, 0.03), 0.035, S2); } }

    // Chen Clan Ancestral Hall: nine halls and six courtyards of grey brick, the ridges full of coloured pottery
    { const X = 27.8, Z = 8.6, C = ['#3f8f8a', '#d9a83c', '#4f9a62', '#b8543f', '#ece6d2', '#4a6fae']; box(X, 0.03, Z, 8.9, 0.09, 10.4, '#d3d5ce');
      const row = (x, y, z, w, turn, s = 1) => { const n = Math.round(w / 0.17); box(x, y, z, turn ? 0.11 : w, 0.13 * s, turn ? w : 0.11, '#e6e0cc'); for (let j = 0; j < n; j++) { const o = ((j + 0.5) / n - 0.5) * w, h = (0.1 + 0.08 * rnd() + (Math.abs(j - (n - 1) / 2) < n * 0.16 ? 0.08 : 0)) * s; box(x + (turn ? 0 : o), y + 0.13 * s, z + (turn ? o : 0), turn ? 0.09 : (w / n) * 0.9, h, turn ? (w / n) * 0.9 : 0.09, C[Math.floor(rnd() * 6)]); } for (const e of LR) box(x + (turn ? 0 : e * w * 0.49), y + 0.1, z + (turn ? e * w * 0.49 : 0), 0.13, 0.36 * s, 0.13, '#3f8f8a'); };
      const hall = (x, z, w, d, h, r, front) => { box(x, 0.1, z, w, 0.12, d + 0.1, GRANITE); box(x, 0.2, z, w * 0.96, h, d * 0.82, '#8d979a'); gable(k, x, 0.2 + h, z, w, d + 0.2, r, '#59646a', '#7f8b90'); row(x, 0.2 + h + r - 0.05, z, w * 0.96, false); for (const e of LR) { for (const s of LR) beam([x + e * w * 0.485, 0.2 + h, z + s * (d / 2 + 0.1)], [x + e * w * 0.485, 0.24 + h + r, z], 0.1, '#3c464c'); box(x + e * w * 0.47, 0.2, z, w * 0.05, h, d, '#7f8b90'); }
        for (const s of LR) { const m = 3; for (let j = 0; j < m; j++) pane(k, x + ((j + 0.5) / m - 0.5) * w * 0.84, 0.24, z + s * (d * 0.41 + 0.015), w * 0.2, h * 0.76, j === 1 && front && s > 0 ? '#4a3a34' : '#b98a5a', -1, s); for (let j = 0; j <= m; j++) box(x + (j / m - 0.5) * w * 0.84, 0.2, z + s * d * 0.47, 0.09, h, 0.09, '#cfd2cb'); } };
      for (const [z, d, h, r] of [[3.5, 1.7, 1.15, 0.72], [0, 2.1, 1.3, 0.85], [-3.6, 1.8, 1.25, 0.78]]) { hall(X, Z + z, 2.75, d, h, r, z > 3); for (const s of LR) hall(X + s * 2.5, Z + z, 2, d * 0.9, h * 0.9, r * 0.86, false); }
      for (const s of LR) { box(X + s * 4, 0.1, Z - 0.1, 0.78, 1, 8.7, '#8d979a'); gable(k, X + s * 4, 1.1, Z - 0.1, 0.95, 8.8, 0.42, '#59646a', '#7f8b90', -1, true); row(X + s * 4, 1.48, Z - 0.1, 8.7, true, 0.7); for (let j = 0; j < 8; j++) side(k, X + s * 4.4, 0.45, Z - 3.9 + j * 1.08, 0.36, 0.36, '#c9a878', -1, s);
        for (const [a, b] of [[1.05, 2.68], [-2.7, -1.05]]) { const L = b - a, z = Z + (a + b) / 2; gable(k, X + s * 1.43, 1.02, z, 0.46, L, 0.2, '#59646a', '#7f8b90', -1, true); for (let j = 0; j < 4; j++) for (const e of LR) box(X + s * 1.43 + e * 0.17, 0.12, z - L / 2 + (L / 3) * j, 0.05, 0.9, 0.05, '#d8dbd4'); box(X + s * 2.6, 0.12, z, 0.34, 0.2, 0.34, '#4a7a94'); k.greenTree(X + s * 2.6, 0.25, z, 0.75); } }
      box(X, 0.12, Z + 1.4, 1.5, 0.12, 0.7, '#e3e5de'); for (const s of LR) lathe(k, X + s * 0.42, 0.12, Z + 4.62, [[0.1, 0], [0.1, 0.4], [0, 0.4]], '#dfe1da', -1); }

    // Canton Tower, 604 m: 24 straight columns between two turned ovals, tilted rings, a mast
    const u = 0.0445;                                       // units per metre for the three highest towers
    { const X = 50.5, Z = -21, Y = -0.75, H = 454 * u, N = 24, R = 34, f = u * 1.22, A = [30 * f, 40 * f], B = [20.25 * f, 27 * f], turn = 2.36, cs = Math.cos(turn), sn = Math.sin(turn), tilt = 0.24;
      const col = (a, t) => { const e = (a / N) * TAU, p = [Math.cos(e) * A[0], Math.sin(e) * A[1]], c = [Math.cos(e) * B[0], Math.sin(e) * B[1]], q = [c[0] * cs - c[1] * sn, c[0] * sn + c[1] * cs]; return [X + p[0] + (q[0] - p[0]) * t, Y + H * t, Z + p[1] + (q[1] - p[1]) * t]; };
      const at = (a, t) => { let v = t; for (let j = 0; j < 4; j++) v = t + ((col(a, v)[0] - X) * tilt * Math.min(1, t * 3)) / H; return col(a, v); }, lit = [], tint = [], hue = new THREE.Color();
      add(slab(19, 26.5, 7, 1.15), parkMat, 51, -1.2, -21.8); add(slab(9.6, 9.6, 4.6, 0.12), stone, X, -0.05, Z); k.rounded(X, 0, Z, 0.75, 2.3, 2.6, (t) => 1 - 0.1 * t, '#a9c4ce', -1, 1, 24);
      k.rounded(X, 0, Z, H - 1.5, 0.36, 0.42, () => 1, '#aeb9be', -1, 12, 14);   // the core
      for (const [a, b] of [[0.17, 0.25], [0.33, 0.37], [0.73, 0.8], [0.84, 0.985]]) { const q = (e, t) => { const p = at(e, t); return [X + (p[0] - X) * 0.86, p[1], Z + (p[2] - Z) * 0.86]; }; skin(k, q, N, 2, a, b, H, '#7fa8ba', -1); lid(k, q, N, b, '#9fb2ba', -1); lid(k, q, N, a, '#8496a0', -1); }
      for (let a = 0; a < N; a++) { beam(col(a, 0.02), at(a, 1), 0.105, '#eef2f3'); for (let j = 1; j <= R; j++) { const t = j / R; beam(at(a, t), at(a + 1, t), j === R ? 0.13 : 0.06, '#dfe6e9'); beam(at(a, t - 1 / R), at(a + 1, t), 0.045, '#d3dce0');
        const p = at(a, t), q = at(a + 1, t), m = 0.115, out = (v) => [X + (v[0] - X) * 1.07, v[1], Z + (v[2] - Z) * 1.07], [P, Q] = [out(p), out(q)]; for (const v of [[P, -m], [Q, -m], [Q, m], [P, -m], [Q, m], [P, m]]) { lit.push(v[0][0], v[0][1] + v[1], v[0][2]); hue.setHSL(0.48 + t * 0.4, 0.95, 0.66); tint.push(hue.r, hue.g, hue.b); } } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(lit, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(tint, 3)); g.computeVertexNormals(); const glowing = add(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide })); onMode((mode) => (glowing.visible = mode === 'night'));   // at night the rings shine in blue, violet and pink
      let y = Y + H - 0.1; const top = Y + 604 * u; box(X, y, Z, 0.7, 0.55, 0.7, '#b9c6cc'); y += 0.5; for (const [w, q] of [[0.4, 0.35], [0.28, 0.65], [0.16, 0.86], [0.08, 1]]) { const e = Y + H + 0.4 + (top - Y - H - 0.4) * q; for (const [a, b] of SQ) beam([X + a * w / 2, y, Z + b * w / 2], [X + a * w / 2, e, Z + b * w / 2], 0.05, '#e3e9eb'); for (let v = y; v < e; v += 0.4) box(X, v, Z, w + 0.04, 0.05, w + 0.04, '#d3dce0'); box(X, y, Z, w * 0.5, e - y, w * 0.5, '#c9d3d8'); y = e; } k.beacon(X, top + 0.1, Z); k.beacon(X, Y + H + 3.2, Z); }

    // the IFC tower: a round-sided triangle of glass over a net of steel tubes, 440 m high
    { const X = 13.6, Z = -26.6, Y = 0.05, H = 440 * u, N = 30, plan = (a) => { const t = (a / N) * TAU + 0.52; const r = 1 + 0.1 * Math.cos(3 * (t - 0.52)); return [Math.cos(t) * r, Math.sin(t) * r]; }, half = (t) => 37 * u * 1.15 * (1 + 0.16 * Math.sin(Math.PI * Math.min(1, t * 1.15) * 0.75) - 0.42 * t ** 2), at = (a, t, e = 1) => { const [p, q] = plan(a), r = half(t) * e; return [X + p * r, Y + H * t, Z + q * r]; };
      skin(k, at, N, 20, 0, 0.97, H, ['#8db7cc', '#86b0c6'], -1); lid(k, at, N, 0.97, '#6f8c9a', -1); const R = 16; for (let j = 0; j < R; j++) for (let a = 0; a < N; a += 2) { const s = j % 2, t = j / R, v = (j + 1) / R; for (const d of LR) beam(at(a + s, t, 1.012), at(a + s + d, v, 1.012), 0.075, '#e9f1f4'); }
      for (let a = 0; a < N; a++) { glow(at(a + 1, 0.97, 0.98), at(a, 0.97, 0.98), at(a, 0.995, 0.98), at(a + 1, 0.995, 0.98), '#bfe6fa', -1); beam(at(a, 1, 1.01), at(a + 1, 1, 1.01), 0.09, WHITE); } k.beacon(X, Y + H + 0.1, Z); box(X, 0.03, Z, 5.6, 0.1, 5.4, '#d3d8d6'); }

    // the CTF tower: four steps with slanted glass edges and white terracotta ribs, 530 m high
    { const X = 27, Z = -26.6, Y = 0.05, H = 530 * u, F = 34 * u * 1.18, step = [[0, 0.56, 1, 1], [0.56, 0.77, 0.86, 0.94], [0.77, 0.915, 0.68, 0.84], [0.915, 1, 0.5, 0.7]]; box(X, 0.03, Z, 6.6, 0.1, 6, '#d3d8d6'); block(X + 0.4, 0.1, Z + 0.3, 5.2, 1.9, 4.2, '#c9dade', -1); box(X + 0.4, 2, Z + 0.3, 5.3, 0.1, 4.3, '#7fae74');
      const c = 0.8, ring = (w, d) => [[w, d * c], [w * c, d], [-w * c, d], [-w, d * c], [-w, -d * c], [-w * c, -d], [w * c, -d], [w, -d * c]];
      step.forEach(([a, b, w, d], j) => { const y0 = Y + H * a, y1 = Y + H * b, lean = 0.965, lo = ring(F * w, F * d), hi = ring(F * w * lean, F * d * lean), at = (q, t, e = 1) => { const p = lo[q % 8], r = hi[q % 8]; return [X + (p[0] + (r[0] - p[0]) * t) * e, y0 + (y1 - y0) * t, Z + (p[1] + (r[1] - p[1]) * t) * e]; }, R = most(1, (y1 - y0) / 1.6);
        for (let q = 0; q < 8; q++) { const A = at(q, 0), B = at(q + 1, 0), len = Math.hypot(A[0] - B[0], A[2] - B[2]), n = most(1, len / 0.17), v = Math.round((y1 - y0) / R / 0.21); for (let r = 0; r < R; r++) wall(at(q + 1, r / R), at(q, r / R), at(q, (r + 1) / R), at(q + 1, (r + 1) / R), q % 2 ? '#b9d6df' : '#d0e6ea', -1, [0, (r * v) / 16, n / 16, ((r + 1) * v) / 16]);
          const m = most(1, len / 0.24); for (let f = 0; f < m; f++) { const p = (t, up = 0) => { const D = at(q, t, 1.012), E = at(q + 1, t, 1.012); return [D[0] + (E[0] - D[0]) * f / m, D[1] + up, D[2] + (E[2] - D[2]) * f / m]; }; beam(p(0), p(1, j < 3 ? 0.24 : 0.1), 0.06, '#ffffff'); } }
        const m = [X, y1 - 0.02, Z]; for (let q = 0; q < 8; q++) { solid(at(q + 1, 1), at(q, 1), m, m, j < 3 ? '#8fb58a' : '#a9bcc2', -1); const o = (s, e, up) => { const D = at(q + s, 1, e); return [D[0], D[1] + up, D[2]]; }; glow(o(1, 1, 0), o(0, 1, 0), o(0, 0.97, 0.3), o(1, 0.97, 0.3), j < 3 ? '#cfe9ee' : '#dff4fa', -1); } });
      k.beacon(X, Y + H + 0.4, Z); }

    // Flower City Square between them: beds of flowers in long curves, water and trees
    { const c = ['#e88fae', '#f0c94a', '#a58fd8', '#f4f4f0', '#dd6a5c']; box(20.3, 0, -27, 5.4, 0.06, 14, '#cfd6d4'); for (let j = 0; j < 22; j++) for (const s of [-1, 0, 1]) { const z = -33.4 + j * 0.6; box(20.3 + s * 1.7 + Math.sin(j * 0.55) * 0.45, 0.05, z, s ? 0.85 : 0.5, s ? 0.12 : 0.03, 0.6, s ? c[(j >> 2) % 5] : '#6fb4c4'); } }

    // the new town around the two high towers
    for (const [x, z, w, d, h, c] of [[7.6, -31.8, 2.4, 2.2, 8, '#a9c8d4'], [8, -24.4, 2, 2, 5.8, '#c3d8de'], [3.8, -28, 2.2, 2.2, 7, '#93b8c8'], [0.2, -32, 2.4, 2, 5.4, '#d5e0e2'], [-0.4, -25, 2, 2, 4.6, '#b4cdd4'], [16.6, -33, 2.2, 1.8, 6.4, '#b9d2da'], [24.4, -33, 2, 1.8, 5.6, '#a4c2ca']]) { block(x, 0, z, w, h, d, c, -1); for (const [a, b] of SQ) box(x + a * w / 2, 0, z + b * d / 2, 0.1, h + 0.25, 0.1, WHITE); box(x, h, z, w * 0.55, 0.45, d * 0.55, '#a9b8be'); box(x, h + 0.2, z, w + 0.08, 0.08, 0.1, WHITE); }

    // old town and urban village behind and to the left
    const old = (x, y, z, s) => { const c = pick(BRICK), t = pick(TILE); box(x, y, z, 2 * s, 0.75 * s, 1.3 * s, c); gable(k, x, y + 0.75 * s, z, 2.1 * s, 1.5 * s, 0.5 * s, t, c); box(x, y + 1.2 * s, z, 2 * s, 0.08 * s, 0.08, '#d8dcd0'); }, tall = (x, y, z) => { const h = 1.5 + rnd() * 1.7, c = pick(VILLAGE); block(x, y, z, 1.35, h, 1.3, c, -1); box(x, y + h, z, 1.42, 0.07, 1.36, WHITE); box(x - 0.3, y + h, z - 0.2, 0.5, 0.3, 0.5, c); if (rnd() < 0.6) box(x + 0.35, y + h, z + 0.25, 0.25, 0.28, 0.25, pick(['#dfe7ea', '#4f8fc0'])); };
    for (let r = 0; r < 6; r++) for (let j = 0; j < 17; j++) { const x = -34.6 + j * 2.1, z = -20.6 - r * 2.55; if (x > -2.6 || !k.inside(x, z, 1.4) || rnd() < 0.2) continue; (j + r * 3) % 7 < 3 || r > 3 ? tall(x, 0, z) : old(x, 0, z, 0.92); }
    for (let j = 0; j < 19; j++) { const z = -15.8 + j * 1.75; if (z < 17 && rnd() < 0.8) old(-34.6, -0.03, z, 0.8); }

    // the Opera House: two boulders of granite and glass on the river bank
    { add(slab(17, 12.4, 5.4, 1.15), parkMat, 49.6, -1.2, 27); add(slab(14.4, 9.4, 4, 0.06), stone, 49.4, -0.05, 27);
      const boulder = (X, Z, rx, rz, H, spin, cols, p0) => { const N = 16, rows = [[0.92, 0], [1.05, 0.26], [1.02, 0.52], [0.84, 0.78], [0.48, 0.95], [0, 1]], at = (a, j) => { const n = ((a % N) + N) % N, t = ((n + (j % 2) * 0.5) / N) * TAU, w = 1 + 0.1 * Math.sin(t * 2 + p0) + 0.06 * Math.sin(t * 3 + p0 * 2 + j), [r, y] = rows[j], c = Math.cos(t) * rx * r * w + r * 0.2 + (1 - r) * rx * 0.12, s = Math.sin(t) * rz * r * w; return [X + c * Math.cos(spin) - s * Math.sin(spin), 0.01 + H * y * (1 + 0.16 * Math.cos(t + p0) * (j < 5 ? 1 : 0)), Z + c * Math.sin(spin) + s * Math.cos(spin)]; };
        for (let j = 0; j < 5; j++) for (let a = 0; a < N; a++) { const o = j % 2, T = [[at(a + 1, j), at(a, j), at(a + o, j + 1)], [at(a + 1, j), at(a + o, j + 1), at(a + 1 + o, j + 1)]]; if (!o) T[1] = [at(a + 1, j), at(a, j + 1), at(a + 1, j + 1)]; T.forEach((q, n) => { const g = (a + n + Math.floor(p0)) % 16 < 5 && j > 0 && j < 4 && Math.abs(a - 4) < 5; g ? glow(q[0], q[1], q[2], q[2], n ? '#9cc4d4' : '#b9dbe6', -1) : solid(q[0], q[1], q[2], q[2], cols[(a * 3 + j * 5 + n) % cols.length], -1); if (g) for (let e = 0; e < 3; e++) beam(q[e], q[(e + 1) % 3], 0.05, WHITE); }); } };
      boulder(47.6, 26.2, 4.3, 2.9, 2.9, -0.2, ['#69747b', '#737e85', '#626c74', '#7b868c'], 0.6); boulder(53.6, 28.4, 2.5, 1.9, 2, 0.3, ['#d9dedd', '#e5e8e6', '#cdd3d3'], 2.2);
      const P = (t, s) => [31.4 + 11 * t + Math.sin(Math.PI * t) * 1.2 * 0.5, -0.02 + 1.0 * Math.sin(Math.PI * t), 16.2 + 7 * t - Math.sin(Math.PI * t) * 1.2 + s]; arch(k, P, 16, -0.55, 0.16, 0.4, -1);   // the footbridge with its leaning arch
      const arc = (t) => { const p = P(0.12 + 0.76 * t, -0.55 - 0.9 * Math.sin(Math.PI * t)); return [p[0], p[1] + 2.5 * Math.sin(Math.PI * t), p[2]]; }; for (let j = 0; j < 14; j++) { beam(arc(j / 14), arc((j + 1) / 14), 0.2, WHITE); if (j) beam(arc(j / 14), P(0.12 + (0.76 * j) / 14, -0.55), 0.035, '#dfe6e9'); } }

    // Liede Bridge: one white tower like an open shell, hung on two cables
    { const Z = -16.7, x0 = 30.8, x1 = 44, M = 37.4, C = '#eef2f2', deck = (x) => 0.02 + 1.5 * Math.sin((Math.PI * (x - x0)) / (x1 - x0)), n = 22; for (let j = 0; j < n; j++) { const a = x0 + ((x1 - x0) * j) / n, b = x0 + ((x1 - x0) * (j + 1)) / n; solid([a, deck(a), Z + 0.95], [b, deck(b), Z + 0.95], [b, deck(b), Z - 0.95], [a, deck(a), Z - 0.95], '#7f888e'); for (const s of LR) beam([a, deck(a), Z + s * 0.95], [b, deck(b), Z + s * 0.95], 0.24, C); }
      const T = 6.6, wide = (t) => 0.18 + 1.32 * (Math.sin(Math.PI * (0.22 + 0.78 * t))) ** 0.8, leg = (t, s) => [M, -1.3 + (T + 1.3) * t, Z + s * wide(t)]; box(M, -1.3, Z, 1.6, 0.5, 3.4, GRANITE); for (let j = 0; j < 14; j++) for (const s of LR) { beam(leg(j / 14, s), leg((j + 1) / 14, s), 0.42, C); } for (let j = 7; j < 14; j++) beam(leg(j / 14, -1), leg(j / 14, 1), 0.15, C); box(M, T - 0.1, Z, 0.42, 0.3, 0.5, C);
      for (const s of LR) for (const e of [x0 + 0.9, x1 - 0.9]) { const c = (t) => [M + (e - M) * t, T - 0.4 + (deck(e) + 0.1 - T + 0.4) * (1 - (1 - t) ** 1.7), Z + s * 0.95 * Math.min(1, t * 3 + 0.2)]; for (let j = 0; j < 9; j++) { beam(c(j / 9), c((j + 1) / 9), 0.09, C); const p = c((j + 0.5) / 9); if (p[1] > deck(p[0]) + 0.3) beam(p, [p[0], deck(p[0]), Z + s * 0.95], 0.03, '#d3dce0'); } } }

    // Haixinsha, the long green island in the river, shaped like a boat
    { const s = new THREE.Shape(); s.moveTo(0, -8.5); for (const p of [[4.6, -3, 3.3, 5.6], [2.6, 7.4, 0, 7.6], [-2.6, 7.4, -3.3, 5.6], [-4.6, -3, 0, -8.5]]) s.quadraticCurveTo(...p); const g = new THREE.ExtrudeGeometry(s, { depth: 0.9, bevelEnabled: false, curveSegments: 14 }).rotateX(-Math.PI / 2); add(g, parkMat, 50.5, -1.2, 5); box(50.5, -0.3, 4.4, 1.1, 0.04, 9.5, '#d5dad8'); box(50.5, -0.3, 3.2, 4.2, 0.05, 2.6, '#d5dad8');
      for (let j = 0; j < 5; j++) box(48.6 + j * 0.95, -0.28, 0.4, 0.72, 0.35 + 0.12 * j, 1.1, j % 2 ? '#c3d8de' : '#dfe6e6'); for (let j = 0; j < 9; j++) for (const e of LR) box(50.5 + e * 0.95, -0.28, 0.6 + j * 1.05, 0.45, 0.14, 0.7, pick(['#e88fae', '#a58fd8', '#f0c94a', '#f4f4f0'])); }

    // Shamian Island: old trading houses with arcades under banyans, two footbridges to the old town
    { add(slab(26, 10.6, 5, 1.05), parkMat, -20.4, -1.2, 28.6); add(slab(22.5, 1.5, 0.7, 0.05), stone, -20.4, -0.15, 28.4);
      const house = (x, z, w, d, n, c, roof) => { const f = 0.62, s = Math.sign(28.4 - z); box(x, -0.15, z, w, f * n, d, c); for (let j = 0; j < n; j++) { const y = -0.15 + j * f, m = Math.round(w / 0.42); for (const e of LR) for (let q = 0; q < m; q++) { const X = x + ((q + 0.5) / m - 0.5) * w * 0.94, F = z + e * (d / 2 + 0.012); pane(k, X, y + 0.12, F, 0.22, 0.32, j ? '#9fbccb' : '#d9cba0', -1, e); } for (const e of LR) for (const q of [-0.25, 0.25]) side(k, x + e * (w / 2 + 0.012), y + 0.12, z + q * d, 0.2, 0.32, '#9fbccb', -1, e); box(x, y + f - 0.05, z, w + 0.1, 0.07, d + 0.1, WHITE); }
        const y = -0.15 + n * f; if (roof) tiled(k, x, y, z, w + 0.2, d + 0.2, 0.5, w * 0.6, d * 0.1, 0, roof); else { box(x, y, z + s * d * 0.46, w * 0.36, 0.34, 0.1, WHITE); for (const e of LR) box(x + e * w * 0.44, y, z + s * d * 0.46, 0.14, 0.2, 0.14, WHITE); } for (let q = 0; q <= 4; q++) box(x + (q / 4 - 0.5) * w * 0.96, -0.15, z + s * (d / 2 + 0.16), 0.08, f, 0.08, WHITE); box(x, -0.15 + f - 0.06, z + s * (d / 2 + 0.1), w, 0.07, 0.3, WHITE); };
      const C = ['#d8e2e0', '#e9e2cc', '#c9dad2', '#e6d2c6', '#d3dfe8', '#b8796a', '#eef0ea']; for (let j = 0; j < 7; j++) { house(-29.6 + j * 3.1, 25.9, 1.9 + (j % 2) * 0.3, 1.7, 2 + (j % 3 === 1 ? 1 : 0), C[j], j % 2 ? '#8a5a4c' : null); if (j < 6) house(-28 + j * 3.05, 31, 2 + (j % 3) * 0.15, 1.6, 2 + (j % 3 === 0 ? 1 : 0), C[(j + 3) % 7], j % 2 ? null : '#6f7f88'); }
      for (const x of [-26, -13.5]) arch(k, (t, o) => [x + o, -0.05 + 0.75 * Math.sin(Math.PI * t), 17.6 + 6.4 * t], 8, 0.45, 0.18, 0.4, -1); }

    // the river: piers, night boats with lit decks, a water bus and barges
    const pier = (x, z) => { box(x, -0.95, z, 4.6, 0.14, 1.3, '#c3cbcc'); for (const a of [-1.7, 1.7]) box(x + a, -0.81, z, 0.1, 1, 0.1, WHITE); box(x, 0.19, z, 4, 0.09, 1.2, '#4f9ac0'); box(x, -0.9, z - 1.2, 0.8, 0.12, 1.6, '#d8dbd4'); }; pier(1, 19.7); pier(21, 19.7);
    const cruise = (c, L) => () => { box(0, -1.35, 0, L, 0.5, 1.5, c); const a = [L / 2, -0.85, 0.75], b = [L / 2, -0.85, -0.75], t = [L / 2 + 0.9, -0.85, 0], f = [L / 2 + 0.7, -1.3, 0]; solid(a, t, t, b, '#dfe5e6'); solid([L / 2, -1.3, 0.75], f, t, a, c); solid(f, [L / 2, -1.3, -0.75], b, t, c);
      for (const [y, l, o] of [[-0.85, L * 0.9, 0], [-0.3, L * 0.74, -0.15]]) { box(o, y, 0, l, 0.42, 1.24, '#e3eaec'); for (const s of LR) { pane(k, o, y + 0.1, s * 0.63, l * 0.94, 0.24, '#aee0f4', -1, s); pane(k, o, y + 0.4, s * 0.76, l, 0.05, y > -0.5 ? '#c79af0' : '#6fd0ee', -1, s); } box(o, y + 0.42, 0, l + 0.2, 0.06, 1.5, WHITE); } box(L * 0.18, 0.18, 0, 0.8, 0.36, 0.9, '#dfe8ea'); pane(k, L * 0.18, 0.26, 0.46, 0.66, 0.2, '#9cc8dc', -1); for (const a of [-0.3, -0.12]) { box(L * a, 0.18, 0, 0.05, 0.5, 1.1, WHITE); } box(L * -0.21, 0.66, 0, L * 0.26, 0.05, 1.2, '#4f9ac0'); };
    k.sail([[-9, 21.7], [35, 21.7]], 0.9, cruise('#2f6f9a', 4.4)); k.sail([[36, 33.4], [-2, 31]], 0.75, cruise('#e9eef0', 5.2)); k.sail([[38.6, 14], [38.6, -12]], 0.7, cruise('#3f8f8a', 3.6));
    k.sail([[-3, 25.5], [35, 26.5]], 0.55, () => { box(0, -1.35, 0, 5.4, 0.45, 1.5, '#4d6674'); box(0.4, -0.9, 0, 3.9, 0.22, 1.2, '#b9c3c4'); for (const a of [-1, 0.2, 1.4]) box(a, -0.7, 0, 1, 0.16, 1, '#a9b0aa'); box(-2.1, -0.9, 0, 0.8, 0.8, 1.1, '#e9eeee'); pane(k, -2.1, -0.45, 0.56, 0.6, 0.2, '#aee0f4', -1); });
    k.sail([[59, 17.2], [36, 17.2]], 0.6, () => { box(0, -1.3, 0, 2.2, 0.36, 0.9, '#3fa070'); box(-0.1, -0.94, 0, 1.6, 0.42, 0.76, '#eef2f2'); for (const s of LR) pane(k, -0.1, -0.82, s * 0.385, 1.4, 0.2, '#aee0f4', -1, s); });
    for (const [a, b, c, d] of [[-32.4, 17.94, 32.4, 17.94], [32.44, -15, 32.44, 17.9]]) { beam([a, 0.38, b], [c, 0.38, d], 0.06, '#dfe4e2'); const n = 44; for (let j = 0; j <= n; j++) box(a + ((c - a) * j) / n, 0, b + ((d - b) * j) / n, 0.05, 0.38, 0.05, '#dfe4e2'); }
  },
  trees(k) {
    const { rnd, quietTree, greenTree } = k, red = (x, y, z, s) => { quietTree(x, y + 0.3 * s, z, s * 0.8); quietTree(x + 0.3 * s, y + 0.1 * s, z, s * 0.5); quietTree(x - 0.28 * s, y + 0.12 * s, z + 0.1 * s, s * 0.5); };
    for (let j = 0; j < 30; j++) { const s = j % 2 ? 1 : -1, z = -0.6 + rnd() * 13.6; (j % 5 ? greenTree : red)(-27.8 + s * (4.2 + rnd() * 0.2), 0.05, z, 0.8 + rnd() * 0.5); } for (const s of LR) for (let j = 0; j < 4; j++) { banyan(k, -27.8 + s * 2.6, 0.05, 10.6 + j * 0.75, 0.5, 1.05, -1); } red(-31, 0.05, 11.5, 1.5); red(-24.6, 0.05, 11.7, 1.4);
    for (let j = 0; j < 70; j++) { const a = rnd() * TAU, q = 0.55 + rnd() * 0.42, dx = Math.cos(a) * q, dz = Math.sin(a) * q; if ((Math.abs(dx) < 0.75 && Math.abs(dz) < 0.42) || (Math.abs(dx) < 0.18 && dz > 0)) continue; (j % 6 ? greenTree : red)(-27.9 + dx * 4.5, 2.5 * Math.sqrt(1 - q * q) - 0.12, -8.6 + dz * 5.5, 0.8 + rnd() * 0.6); }
    for (let j = 0; j < 9; j++) for (const s of LR) greenTree(27.8 + s * 3.9, 0.05, -2.6 - j * 1.4, 0.9 + rnd() * 0.4); for (const s of LR) palm(k, 27.8 + s * 3.4, 0.05, -2.4, 1.3, -1);
    for (let j = 0; j < 40; j++) { const a = (j / 40) * TAU, c = Math.cos(a), s = Math.sin(a), x = 51 + Math.sign(c) * Math.abs(c) ** 0.6 * 8.4, z = -21.8 + Math.sign(s) * Math.abs(s) ** 0.6 * 11.9; if (x < 45 && Math.abs(z + 16.7) < 2) continue; (j % 6 ? greenTree : red)(x, -0.05, z, 1 + rnd() * 0.8); } for (let j = 0; j < 34; j++) { const x = 44 + rnd() * 14, z = -32.5 + rnd() * 22; if (Math.hypot(x - 50.5, z + 21) > 5.8 && (x > 46 || Math.abs(z + 16.7) > 2)) greenTree(x, -0.05, z, 0.9 + rnd() * 0.8); }
    for (let j = 0; j < 26; j++) { const a = (j / 26) * TAU, x = 49.6 + Math.cos(a) * 7.8, z = 27 + Math.sin(a) * 5.5; if (x > 43.4) (j % 4 ? greenTree : red)(x, -0.05, z, 0.8 + rnd() * 0.5); }
    for (let j = 0; j < 14; j++) for (const s of LR) { const z = -1.6 + j * 0.98, w = 3.2 * Math.min(1, (z + 4) / 5); (j % 5 === 2 ? red : greenTree)(50.5 + s * w * 0.88, -0.3, z, 0.8 + rnd() * 0.4); }
    for (let j = 0; j < 9; j++) banyan(k, -31.4 + j * 2.75, -0.15, 28.4 + (j % 2 ? 0.75 : -0.75), 0.95, 1.7, -1); for (let j = 0; j < 22; j++) greenTree(-31 + j * 1.02, -0.15, j % 2 ? 33.2 : 24, 0.7 + rnd() * 0.4);
    for (let j = 0; j < 12; j++) for (const s of LR) greenTree(20.3 + s * 2.95, 0.03, -33.4 + j * 1.15, 0.9 + rnd() * 0.4); for (let j = 0; j < 90; j++) { const x = -36 + rnd() * 68, z = -35 + rnd() * 16; if ((x > 9.6 && x < 31.3) || (x > -3 && x < 9 && [[7.6, -31.8], [8, -24.4], [3.8, -28], [0.2, -32], [-0.4, -25]].some(([a, b]) => Math.hypot(a - x, b - z) < 1.9))) continue; (rnd() < 0.14 ? red : greenTree)(x, 0, z, 0.8 + rnd() * 0.6); } for (let j = 0; j < 22; j++) greenTree(-33.2, 0, -17 + j * 1.6, 0.8 + rnd() * 0.5);
  },
  backdrop({ THREE, far, onMode }) {                        // Baiyun Mountain with the hazy city at its foot
    const sheet = (pts, z, key, clear) => { const s = new THREE.Shape(); s.moveTo(pts[0][0], -6); for (const p of pts) s.lineTo(...p); s.lineTo(pts.at(-1)[0], -6); const g = new THREE.ShapeGeometry(s), p = g.attributes.position; g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(p.count * 3), 3)); const o = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false })); o.position.set(10, -4, z); far.add(o);
      onMode((mode, c, low) => { const a = g.attributes.color, f = new THREE.Color(c[key]); for (let i = 0; i < a.count; i++) { const q = f.clone().lerp(low, p.getY(i) < 1 ? 1 : clear + (1 - clear) * Math.min(1, Math.max(0, (Math.abs(p.getX(i) - 40) - 170) / 110))); a.setXYZ(i, q.r, q.g, q.b); } a.needsUpdate = true; }); };
    const hill = (x, list) => list.reduce((y, [c, h, w]) => y + h * Math.exp(-(((x - c) / w) ** 2)), 0) + 1.5 * Math.sin(x / 9) + 0.9 * Math.sin(x / 3.7), line = (a, b, list) => { const p = []; for (let x = a; x <= b; x += 4) { const e = Math.min(1, (x - a) / 40, (b - x) / 40); p.push([x, Math.max(0, hill(x, list) * e)]); } return p; };
    sheet(line(-260, 330, [[-150, 20, 60], [-60, 30, 50], [30, 40, 60], [120, 46, 55], [200, 26, 50]]), -540, 'ridge2', 0.15); sheet(line(-230, 310, [[-70, 24, 45], [6, 36, 30], [52, 46, 26], [96, 40, 28], [146, 30, 34]]), -528, 'ridge', 0);
    const roofs = []; for (let j = 0, x = -250; x < 330; j++) { const w = 5 + ((j * 37) % 7), h = 5 + ((j * 53) % 11) + (j % 9 === 4 ? 8 : 0); roofs.push([x, h], [x + w, h]); x += w; } sheet(roofs, -516, 'haze', 0.3);
  },

  // the flat README picture, 840 wide, ground line at y = G
  flat: {
    look: {
      day: { sky: ['#7cc0de', '#e0edf0'], orb: '#fff4c2', ridge: '#8fb8a6', ridge2: '#b3cfcc', far: '#b9ccd2', ink: '#14324a', walls: ['#d6e6ea', '#e6ddd2', '#8fb6c8', '#b9d2cc', '#c3cdd6'], win: '#3a6f8a', dim: '#00000012', ground: '#4c7f92', label: '#ffffff', plot: '#d8513c', hill: '#6fa268', green: '#3f8a66', red: '#b4503f', cream: '#ecd9a8', blue: '#2f66b4', gold: '#e3bb4c', stone: '#aab2b6', dark: '#7c868c', rose: '#5f8fc0', glass: '#86b2c8', glass2: '#a9cbd4', rib: '#eef5f7', net: ['#eef4f6', '#eef4f6', '#eef4f6'], core: '#8fa6b2', bridge: '#eef2f2' },
      night: { sky: ['#0f1f48', '#6a8fc4'], orb: '#e4edff', ridge: '#2c4064', ridge2: '#40598a', far: '#3f5680', ink: '#eef4ff', walls: ['#2c3a58', '#35345a', '#263f5e', '#2c3650', '#33406a'], win: '#cfe8ff', dim: '#ffffff10', ground: '#14264a', label: '#eef4ff', plot: '#d2606a', hill: '#2f5a58', green: '#3f8a78', red: '#c25a4a', cream: '#ffd88a', blue: '#3f7ad0', gold: '#ffd66a', stone: '#8492ac', dark: '#4c5874', rose: '#7fc0ff', glass: '#3f6fa0', glass2: '#4f86ac', rib: '#cfe8fa', net: ['#5fe0e8', '#8a9cff', '#f08ad8'], core: '#5a6f9c', bridge: '#c9dcf4' },
    },
    back(c, mode, G) {
      const y = (x, l) => 196 - l.reduce((s, [a, h, w]) => s + h * Math.exp(-(((x - a) / w) ** 2)), 0) + 2.5 * Math.sin(x / 13) + 1.5 * Math.sin(x / 5), path = (l) => { let p = `M0 ${G}`; for (let x = 0; x <= 840; x += 10) p += `L${x} ${F(y(x, l))}`; return `${p}V${G}z`; };
      const [a, b, r] = mode === 'day' ? [660, 84, 22] : [650, 80, 15]; return `<circle cx="${a}" cy="${b}" r="${r}" fill="${c.orb}"/><path fill="${c.ridge2}" d="${path([[80, 40, 90], [330, 56, 100], [560, 62, 90], [760, 66, 90]])}"/><path fill="${c.ridge}" d="${path([[180, 20, 60], [430, 44, 50], [660, 46, 60], [800, 30, 50]])}"/>`;
    },
    landmarks(c, mode, G) {
      const red = (y) => `<circle class="b" cy="${y}" r="1.5" fill="#ff4a3d"/>`, eave = (y, w, t, h, col) => `<path fill="${col}" d="M${-w} ${y - 3}Q${-w + 4} ${y} ${-w + 9} ${y}H${w - 9}Q${w - 4} ${y} ${w} ${y - 3}Q${t + 5} ${y - h * 0.4} ${t} ${y - h}H${-t}Q${-t - 5} ${y - h * 0.4} ${-w} ${y - 3}z"/>`, row = (y, w, n, a, h) => { let s = ''; for (let j = 0; j < n; j++) s += `M${F(((j + 0.5) / n - 0.5) * 2 * w - a / 2)} ${y}v${-h}h${a}v${h}z`; return `<path fill="${c.cream}" d="${s}"/>`; };
      // Zhenhai Tower on its hill
      let zh = '', y = -76; for (let j = 0; j < 5; j++) { const w = 47 - j * 3.5; zh += `<path fill="${c.red}" d="M${-w} ${y}v-15h${2 * w}v15z"/>${row(y - 3, w * 0.86, 7, 5, 7)}`; y -= 13; zh += eave(y, w + 9, w - 4, j < 4 ? 6 : 9, c.green); y -= j < 4 ? 3 : 8; } zh += `<path fill="${c.green}" d="M-28 ${y}L-24 ${y - 11}H24L28 ${y}z"/><path fill="${c.red}" d="M-26 ${y - 13}h52v3h-52zM-28 ${y - 17}h4v6h-4zM24 ${y - 17}h4v6h-4z"/>`;
      // Sun Yat-sen Memorial Hall
      let col = ''; for (let j = 0; j < 8; j++) col += `M${-41 + j * 11} -10v-34h4v34z`; const hall = `<path fill="${c.bridge}" d="M-84 0v-10H84V0z"/><path fill="${c.cream}" d="M-76-10v-36H76v36zM-48-60v-36h96v36z"/>${eave(-44, 88, 58, 14, c.blue)}<path fill="${c.red}" d="${col}"/>${eave(-46, 58, 46, 10, c.blue)}${eave(-62, 54, 36, 16, c.blue)}<path fill="${c.red}" d="M-46-94v20h4v-20zM42-94v20h4v-20z"/><path fill="${c.blue}" d="M-66-96Q-64-93-58-93H58Q64-93 66-96Q18-110 4-140H-4Q-18-110-66-96z"/><path fill="${c.gold}" d="M-58-93h116v2h-116zM-4-140Q-7-150 0-154 7-150 4-140zM-34-79h68v2.500h-68z"/>`;
      // the cathedral
      const tower = (x) => `<path fill="${c.stone}" d="M${x - 13} 0v-98h26v98z"/><path fill="${c.dark}" d="M${x - 14}-36h28v2h-28zM${x - 14}-66h28v2h-28zM${x - 14}-98h28v3h-28zM${x - 7}-71v-16l3-5 3 5v16zM${x + 1}-71v-16l3-5 3 5v16z"/><path fill="${c.stone}" d="M${x - 11}-98L${x}-158 ${x + 11}-98zM${x - 14}-98l3-16 3 16zM${x + 8}-98l3-16 3 16z"/><path stroke="${c.stone}" stroke-width="1.5" d="M${x}-157v-8M${x - 3}-162h6"/><path fill="${c.rose}" d="M${x - 4}-42v-13l4-6 4 6v13z"/>`; const church = `<path fill="${c.stone}" d="M-20 0v-74L0-94 20-74V0z"/>${tower(-31)}${tower(31)}<circle cy="-56" r="12" fill="${c.dark}"/><circle cy="-56" r="10" fill="${c.rose}"/><path stroke="${c.stone}" stroke-width="1.2" d="M0-66v20M-10-56h20M-7-63l14 14M7-63l-14 14"/><path fill="${c.dark}" d="M-9 0v-22l9-12 9 12V0zM-38 0v-17l7-9 7 9V0zM24 0v-17l7-9 7 9V0z"/>`;
      // Canton Tower: straight columns between two turned ovals
      const H = 172, cs = Math.cos(2.36), sn = Math.sin(2.36), at = (a, t) => { const e = (a / 24) * TAU, p = [Math.cos(e) * 20, Math.sin(e) * 27], q = [Math.cos(e) * 14, Math.sin(e) * 19], r = [q[0] * cs - q[1] * sn, q[0] * sn + q[1] * cs], X = p[1] * 1.0 * (1 - t) + (r[0] * 0.3 + r[1] * 0.95) * t; return [X, -H * t]; }; let bars = '', rings = ['', '', '']; for (let a = 0; a < 24; a++) { const p = at(a, 0), q = at(a, 1); bars += `M${F(p[0])} 0L${F(q[0])}-${H}`; } for (let j = 1; j <= 30; j++) { const t = j / 30, x = []; for (let a = 0; a < 24; a++) x.push(at(a, t)[0]); const l = Math.min(...x), r = Math.max(...x); rings[Math.min(2, Math.floor(t * 3))] += `M${F(l)} ${F(-H * t - 1.5)}L${F(r)} ${F(-H * t + 1.5)}`; }
      const canton = `<path fill="${c.core}" d="M-4 0h8v-${H}h-8z"/><path fill="none" stroke="${c.rib}" stroke-width="1.2" d="${bars}"/>${rings.map((d, j) => `<path fill="none" stroke="${c.net[j]}" stroke-width="1.3" d="${d}"/>`).join('')}<path fill="${c.rib}" d="M-3-${H}v-16h1.500v-18h1v-20h1v20h1v18h1.500v16z"/>${red(-228)}`;
      // the CTF tower with its steps and the IFC tower with its net
      let ribs = ''; for (const [a, b, w] of [[0, -112, 17], [-112, -152, 14], [-152, -182, 11], [-182, -200, 7.5]]) for (let x = -w; x <= w + 0.1; x += w / 3) ribs += `M${F(x)} ${a}V${b - 2}`; const ctf = `<path fill="${c.glass2}" d="M-17 0V-112h3v-40h3v-30h3.500v-18h15v18H11v30h3v40h3V0z"/><path stroke="${c.rib}" stroke-width="1.1" d="${ribs}"/>${red(-203)}`;
      const e = (t) => 17.5 * (1 + 0.14 * Math.sin(Math.PI * t * 0.8) - 0.36 * t * t); let l = '', r = '', net = ''; for (let j = 0; j <= 12; j++) { const t = j / 12; l += `L${F(-e(t))} ${F(-166 * t)}`; r = `L${e(t).toFixed(1)} ${F(-166 * t)}${r}`; if (j < 12) for (let q = 0; q < 4; q++) { const a = (q / 4) * 2 - 1, m = a + 0.25, z = a + 0.5, u = (j + 1) / 12, [o, p] = j % 2 ? [[a, m], [z, m]] : [[m, a], [m, z]]; for (const [s, f] of [o, p]) net += `M${F(s * e(t))} ${F(-166 * t)}L${F(f * e(u))} ${F(-166 * u)}`; } } const ifc = `<path fill="${c.glass}" d="M${l.slice(1)}${r}z"/><path fill="none" stroke="${c.rib}" stroke-width="1" d="${net}"/>${red(-169)}`;
      return `<path fill="${c.hill}" d="M150 ${G}Q196 ${G - 80} 236 ${G - 78}H312Q352 ${G - 80} 400 ${G}z"/><g transform="translate(274 ${G})">${zh}</g><g transform="translate(102 ${G})">${hall}</g><g transform="translate(414 ${G})">${church}</g><g transform="translate(494 ${G})">${ctf}</g><g transform="translate(566 ${G}) scale(1.05 1)">${canton}</g><g transform="translate(700 ${G})">${ifc}</g>`;
    },
    line: { body: '#f2f5f4', stripe: '#3aa564', glass: '#26333f' },
  },
};
export default guangzhou;
