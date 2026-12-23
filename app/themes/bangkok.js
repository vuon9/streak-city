// Bangkok: Wat Arun, the pixel tower of Sathorn, a golden temple, the Giant Swing, the Golden Mount and Rama VIII Bridge over the Chao Phraya River.
import { banyan, basin, flats, gable, hedge, hip, lit, palm, parasol, path, pavilion, piers, podium, row, sash, slabs, stall, stools, strips, tank, tree, water } from '../parts.js';
const PASTEL = ['#f6e2a6', '#f4c98a', '#cfe0c0', '#f3b9a4', '#f7efdc', '#bcd9d6', '#eed3b0', '#e8b7bd'];
const GOLD = '#e9b03a', TILE = '#dd6b2c', LEAF = '#2f7d55', WHITE = '#faf5e9', GREEN = '#5fa653';
const AWNING = ['#d8372c', '#1f7f5e', '#f0a92b', '#2a6fb5', '#e8559a'];
const LONGTAIL = ['#c8372d', '#2a7a4f', '#2a62a8', '#e0a02c'];

// one column of large windows on an upright wall from a to b, seen from outside left to right
function pane(kit, a, b, y, h, col, i) {
  const u = Math.floor(kit.rnd() * 8) / 8, v = Math.floor(kit.rnd() * 8) / 8;
  kit.wall([a[0], y, a[1]], [b[0], y, b[1]], [b[0], y + h, b[1]], [a[0], y + h, a[1]], col, i, [u, v, u + 0.125, v + Math.max(1, Math.round(h / 0.55)) / 8]);
}
// n columns on the front and back and m on both sides of a box
function panes(kit, x, y, z, w, h, d, n, m, size, col, i) {
  const f = d / 2 + 0.006, s = size / 2;
  for (let k = 0; k < n; k++) { const X = x - w / 2 + (w / n) * (k + 0.5); pane(kit, [X - s, z + f], [X + s, z + f], y, h, col, i); pane(kit, [X + s, z - f], [X - s, z - f], y, h, col, i); }
  for (let k = 0; k < m; k++) for (const e of [-1, 1]) { const Z = z - d / 2 + (d / m) * (k + 0.5), X = x + e * (w / 2 + 0.006); pane(kit, [X, Z + e * s], [X, Z - e * s], y, h, col, i); }
}
// plain round body through a list of [height, radius] points
function lathe(kit, x, y, z, prof, col, i, N = 20, face = kit.solid) {
  const p = (k, [h, r]) => { const t = (k / N) * 6.28319; return [x + Math.cos(t) * r, y + h, z + Math.sin(t) * r]; };
  for (let j = 0; j + 1 < prof.length; j++) for (let k = 0; k < N; k++) face(p(k + 1, prof[j]), p(k, prof[j]), p(k, prof[j + 1]), p(k + 1, prof[j + 1]), Array.isArray(col) ? col[j % col.length] : col, i);
}
// a steep Thai temple roof with the ridge along z: tiles with a border, gold gable boards and raised horns
function temple(kit, x, y, z, w, len, h, tile = TILE, edge = LEAF) {
  const P = [[w / 2, 0], [w * 0.4, h * 0.13], [w * 0.2, h * 0.5], [0, h]], a = z + len / 2, b = z - len / 2;
  for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const [r, u] = P[k], [q, v] = P[k + 1];
    kit.solid([x + s * r, y + u, s > 0 ? a : b], [x + s * r, y + u, s > 0 ? b : a], [x + s * q, y + v, s > 0 ? b : a], [x + s * q, y + v, s > 0 ? a : b], k ? tile : edge, -1);
    for (const e of [a, b]) kit.beam([x + s * r, y + u, e], [x + s * q, y + v, e], 0.1, GOLD); }
  for (const e of [a - 0.05, b + 0.05]) for (let k = 0; k < 3; k++) { const [r, u] = P[k], [q, v] = P[k + 1]; kit.glow([x - r, y + u, e], [x + r, y + u, e], [x + q, y + v, e], [x - q, y + v, e], k ? '#c98a24' : '#a3312a', -1); }
  kit.beam([x, y + h, a], [x, y + h, b], 0.09, GOLD);
  for (const [e, s] of [[a, 1], [b, -1]]) { kit.beam([x, y + h, e], [x, y + h + 0.24, e + s * 0.13], 0.07, GOLD); kit.beam([x, y + h + 0.24, e + s * 0.13], [x, y + h + 0.5, e + s * 0.06], 0.045, GOLD); }
}
// a stepped square with folded corners, drawn through [height, half size, colour] rings: the plan of a Khmer style tower
const FOLD = [[1, -0.42], [1, 0.42], [0.84, 0.42], [0.84, 0.63], [0.63, 0.63], [0.63, 0.84], [0.42, 0.84]];
const PLAN = [0, 1, 2, 3].flatMap((q) => FOLD.map(([a, b]) => [[a, b], [-b, a], [-a, -b], [b, -a]][q]));
const LIT = '#ddc391';                                    // stone that is floodlit at night
function prang(kit, x, y, z, s, rings) {
  const at = (k, [h, r]) => { const [a, b] = PLAN[k % PLAN.length]; return [x + a * r * s, y + h * s, z + b * r * s]; };
  for (let j = 0; j + 1 < rings.length; j++) for (let k = 0; k < PLAN.length; k++) (rings[j + 1][2] === LIT ? kit.glow : kit.solid)(at(k + 1, rings[j]), at(k, rings[j]), at(k, rings[j + 1]), at(k + 1, rings[j + 1]), rings[j + 1][2], -1);
}
export default {
  id: 'bangkok', city: 'Bangkok', country: 'Thailand',
  signFont: '"Mitr",sans-serif', fontUrl: 'https://fonts.googleapis.com/css2?family=Mitr:wght@600&display=swap', fontSample: 'JanFebMarAprMayJunJulAugSepOctNovDec COMMIT MERGE ม.ค. ก.พ. มี.ค. เม.ย. พ.ค. มิ.ย. ก.ค. ส.ค. ก.ย. ต.ค. พ.ย. ธ.ค. ทอง นวด มวย ขนม นมสด อบสด',
  streetName: (name, m) => `${name} ${['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'][m]}`,
  quiet: 'Golden shower tree', quietLine: 'Quiet days grow a golden shower tree.',
  modelNames: { house: 'Old town shophouse', shop: 'Soi shophouse', office: 'Balcony condo', round: 'Classical condo', twin: 'Sky pool condos', cocoon: 'Folded glass office', sky: 'Rooftop bar tower' },
  // cool season sky, temple tile, pink trumpet tree, Songkran water, flame tree, first rain, lotus, jasmine leaf, monsoon, river, Loy Krathong candle, saffron
  monthColors: ['#5bb4e6', '#c9502b', '#f29ac0', '#1fa9b8', '#e8402a', '#4f9f4a', '#a457a8', '#a9cf6a', '#4a69b0', '#9c7a4a', '#f7c531', '#ef8a24'], darkText: [2, 7, 10],
  look: {
    day: { top: '#3f9fe0', low: '#dcf1f3', water: '#93a27f', land: '#afbac2', road: '#74797f', plot: '#c4cfd6', park: '#6fae4a', sun: '#fffaf0', sunI: 2.7, hemi: 1.5, win: 0, neon: 0.8, hemiSky: '#ffffff', hemiGround: '#9eb2c0', glow: '#000000', quiet: '#ffdc3a', trees: '#3d8544', bank: '#8caa62', haze: '#aebfc6', lines: 0 },
    night: { top: '#0f205a', low: '#58a2c8', water: '#3a4668', land: '#686f8c', road: '#383f5a', plot: '#797f98', park: '#3c6d56', sun: '#a9bcff', sunI: 1.3, hemi: 1.35, win: 1.3, neon: 1.5, hemiSky: '#9c9aea', hemiGround: '#4c5370', glow: '#1e2232', quiet: '#f2bd45', trees: '#3a7550', bank: '#50657a', haze: '#545b78', lines: 0.7 },
  },
  paint: PASTEL, roofs: [TILE, '#b5482e', LEAF],
  offices: ['#a9c6d2', '#e9e4d6', '#8fb0bf', '#d8dcd8', '#c6b9a4'],
  // gold shop, massage, Thai boxing, commit, sweets, fresh milk, merge, freshly baked
  signs: [['ทอง', '#d3201f', '#ffd64a'], ['นวด', '#6b3fa0', '#fff'], ['มวย', '#1c4fa8', '#ffe14d'], ['COMMIT', '#0f8a63', '#fff'], ['ขนม', '#ffcf2e', '#b3201b'], ['นมสด', '#f7f4ea', '#1c6fc4'], ['MERGE', '#ec4f97', '#fff'], ['อบสด', '#f07a22', '#fff']],
  line: { body: '#f4f6f7', stripe: '#0b8272' },            // the elevated train of the Silom Line
  density: 6341,                                          // people per km2, sets how crowded the pavements are
  street: { left: true, blocks: { car: 1.6, taxi: 2, bus: 0.3, tuktuk: 1.6, scooter: 7 }, ring: { car: 5, taxi: 6, bus: 3, tuktuk: 3 }, people: { person: 13 }, paint: { tuktuk: ['#2a62b8', '#2f9e58', '#d8372c', '#f3c21c'], taxi: ['#ee4f9b', '#f3c21c', '#2f9e58', '#f27a22', '#3a78c8'], bus: ['#d8432f', '#f1e6c8', '#2f86c8'], scooter: ['#f07a22', '#d7342c', '#2a6fb5', '#3a454d', '#eceff1'] } },
  roads: [{ w: 1.5, path: [[2.4, -17.8, 1.76], [5, -17.2], [9, -17.2], [12.5, -14]] }, { w: 1.5, path: [[-28.2, -43.3, 1.76], [-36.2, -50.1]] }],
  models: {
    house(kit, x, y, z, W, h, i) {                         // two old town shophouses under one tiled roof: folding doors below, green shutters above
      const { box, solid, pick } = kit, w = 0.98, d = 0.74, col = pick(PASTEL), r = Math.min(0.42, h * 0.32), H = h - r, zf = z - 0.06 + d / 2, sh = pick(['#2f7d62', '#3a6f8f', '#8a4a2c', '#2f7d62']), g = Math.min(0.34, H * 0.5), tile = pick([TILE, '#c4552f', '#b0482f']);
      box(x, y, z - 0.06, w, H, d, col, i); const n = Math.max(1, Math.round((H - g) / 0.42)), s = (H - g) / n;
      for (const q of [-1, 1]) { const X = x + q * 0.245; box(X, y, zf, 0.38, g - 0.07, 0.02, '#7a4a30', i); for (const e of [-0.1, 0, 0.1]) box(X + e, y, zf + 0.01, 0.015, g - 0.07, 0.02, '#4c2e20', i); box(X, y + g - 0.06, zf + 0.09, 0.44, 0.035, 0.2, pick(AWNING), i);
        for (let f = 0; f < n; f++) for (const e of [-0.1, 0.1]) { const Y = y + g + f * s + s * 0.18; box(X + e, Y, zf, 0.13, s * 0.62, 0.025, WHITE, i); pane(kit, [X + e - 0.05, zf + 0.018], [X + e + 0.05, zf + 0.018], Y + 0.02, s * 0.56, WHITE, i); box(X + e, Y + s * 0.02, zf + 0.012, 0.1, s * 0.27, 0.02, sh, i); } }
      for (const q of [-0.49, 0, 0.49]) box(x + q * 0.98, y, zf + 0.01, 0.045, H, 0.05, WHITE, i); for (let f = 0; f <= n; f++) box(x, y + g + f * s - 0.03, zf + 0.015, w + 0.02, 0.04, 0.06, WHITE, i);
      const a = w / 2 + 0.03, f = zf + 0.1, b = z - 0.06 - d / 2 - 0.08, m = z - 0.06, Y = y + H, T = y + h;
      solid([x - a, Y, f], [x + a, Y, f], [x + a, T, m], [x - a, T, m], tile, i); solid([x + a, Y, b], [x - a, Y, b], [x - a, T, m], [x + a, T, m], tile, i); for (const q of [-1, 1]) { solid([x + q * (a - 0.03), Y, f], [x + q * (a - 0.03), Y, b], [x + q * (a - 0.03), T, m], [x + q * (a - 0.03), T, m], col, i); kit.beam([x + q * a, Y, f], [x + q * a, T, m], 0.05, WHITE, i); }
      kit.beam([x, Y, f], [x, T, m], 0.05, WHITE, i);
    },
    shop(kit, x, y, z, W, h, i) {                          // a concrete shophouse of the 1980s: caged balconies, air conditioners, a tin roof room, umbrellas on the pavement
      const { box, rnd, pick } = kit, w = 0.94, d = 0.76, zf = z - 0.08 + d / 2, col = pick(['#e6e0d2', '#d5dad6', '#efd9ae', '#c9d9d8', '#e9c5b2', '#f2ede0']), H = h - 0.3, n = Math.max(2, Math.round(H / 0.46)), s = H / n, tin = pick(['#4d8fb8', '#4f9a72', '#c9673f']);
      box(x, y, z - 0.08, w, H, d, col, i); panes(kit, x, y + s, z - 0.08, w, H - s - 0.04, d, 2, 1, 0.26, col, i);
      box(x, y, zf, w * 0.86, s * 0.72, 0.02, '#56616a', i);
      for (let f = 1; f < n; f++) { const b = y + f * s; box(x, b - 0.02, zf + 0.07, w + 0.02, 0.05, 0.16, WHITE, i);
        for (const q of [-1, 1]) { const X = x + q * 0.235, r = rnd(); if (r < 0.45) { for (let e = -3; e <= 3; e++) box(X + e * 0.06, b + 0.03, zf + 0.13, 0.015, s * 0.62, 0.015, '#8d979d', i); box(X, b + s * 0.62, zf + 0.13, 0.4, 0.02, 0.02, '#8d979d', i); } else if (r < 0.75) box(X + 0.1, b + 0.03, zf + 0.09, 0.16, 0.12, 0.08, '#f8f8f4', i); else box(X, b + 0.03, zf + 0.12, 0.34, 0.1, 0.06, GREEN, i); } }
      box(x, y + H, z - 0.08, w + 0.03, 0.06, d + 0.03, WHITE, i); box(x - 0.14, y + H + 0.06, z - 0.18, 0.56, 0.18, 0.44, col, i); box(x - 0.14, y + H + 0.24, z - 0.18, 0.66, 0.06, 0.56, tin, i); box(x + 0.32, y + H + 0.06, z - 0.2, 0.18, 0.17, 0.18, '#c5ced3', i);
      for (const q of [-0.25, 0.22]) if (rnd() < 0.75) { const c = pick(['#e8402a', '#f3c21c', '#2a7fc0', '#ec4f97', '#2f9e58']), X = x + q, Z = zf + 0.2, Y = y + 0.24; box(X, y, Z, 0.02, 0.26, 0.02, '#8b8f92', i); for (let k = 0; k < 6; k++) { const p = (j) => { const a = (j / 6) * 6.28319; return [X + Math.cos(a) * 0.16, Y, Z + Math.sin(a) * 0.12]; }; kit.solid(p(k + 1), p(k), [X, Y + 0.09, Z], [X, Y + 0.09, Z], k % 2 ? '#fff8ea' : c, i); } }
      if (rnd() < 0.8) { const k = Math.floor(rnd() * 8), sh = Math.min(1.7, H * 0.7), q = sh * 0.25, b = y + H - sh - 0.04, X = x + w / 2 + 0.03, xr = x + 0.49, Z = zf + 0.18; kit.sign([xr - q, b, Z], [xr, b, Z], [xr, b + sh, Z], [xr - q, b + sh, Z], k, i); kit.sign([X, b, zf - 0.04], [X, b, zf - 0.04 - q], [X, b + sh, zf - 0.04 - q], [X, b + sh, zf - 0.04], k, i); }
    },
    office(kit, x, y, z, W, h, i) {                        // a condo: balconies floor by floor beside a coloured spine, a hedge on the roof
      const { box, rnd, pick } = kit, w = 0.92, d = 0.8, C = pick(['#f4efe3', '#e5e7e4', '#efe2cc']), A = pick(['#b5613c', '#4c7f93', '#7f8b52', '#c99b3f', '#6d5b52']), G = '#86a9b5', p = 0.5, H = h - p - 0.2, n = Math.max(3, Math.round(H / 0.4)), s = H / n, e = rnd() < 0.5 ? -1 : 1;
      box(x, y, z, 1.04, p, 1, '#d8cdb8', i); for (const q of [0.1, 0.22, 0.34]) box(x, y + q, z, 1.05, 0.05, 1.01, '#7d7a72', i); box(x, y + p, z, 1.04, 0.05, 1, GREEN, i);
      box(x, y + p, z, w - 0.14, H, d - 0.12, C, i); panes(kit, x, y + p + 0.06, z, w - 0.14, H - 0.08, d - 0.12, 3, 2, 0.21, C, i);
      box(x + e * (w / 2 - 0.09), y + p, z + 0.02, 0.2, h - p, d + 0.02, A, i);
      for (let f = 0; f < n; f++) { const b = y + p + f * s, o = f % 2 ? 0.05 : 0; box(x - e * 0.08, b, z, w - 0.16, 0.055, d + 0.08 + o, C, i); box(x - e * 0.08, b + 0.055, z + d / 2 + 0.03 + o / 2, w - 0.2, 0.09, 0.02, G, i); }
      box(x, y + h - 0.2, z, w, 0.07, d + 0.06, C, i); box(x - e * 0.08, y + h - 0.13, z, w - 0.28, 0.1, d - 0.14, GREEN, i);
    },
    round(kit, x, y, z, W, h, i) {                         // 25+: the classical condo of the 1990s: cream stone, round bays, cornices, a colonnade and a green hipped roof
      const { box, solid } = kit, c = Math.max(1, Math.round(W / 1.25)), C = '#f3e4c4', T = '#fffaf0', w = W - 0.12, d = 0.7, bw = w / c, p = Math.min(1, h * 0.13), t = Math.min(1.7, h * 0.2), H = h - p - t, zc = z - 0.1, n = Math.max(2, Math.round(H / 0.5)), s = H / n;
      box(x, y, z, W, p, 1.06, '#ead7b0', i); for (let k = 0; k < c * 3; k++) { const X = x - w / 2 + (w / (c * 3)) * (k + 0.5); kit.glow([X - 0.1, y, z + 0.536], [X + 0.1, y, z + 0.536], [X + 0.1, y + p * 0.62, z + 0.536], [X - 0.1, y + p * 0.62, z + 0.536], '#8a6a48', i); } box(x, y + p, z, W + 0.04, 0.08, 1.1, T, i);
      box(x, y + p, zc, w, H, d, C, i); panes(kit, x, y + p + 0.14, zc, w, H - 0.2, d, c * 3, 2, 0.17, C, i);
      for (let q = 0; q < c; q++) { const X = x - w / 2 + bw * (q + 0.5), Z = zc + d / 2 - 0.03; kit.rounded(X, y + p, Z, H, 0.27, 0.27, () => 1, C, i); for (let f = 1; f <= n; f++) lathe(kit, X, y + p + f * s - 0.1, Z, [[0, 0.27], [0, 0.32], [0.1, 0.32], [0.1, 0]], T, i, 14); }
      for (let q = 0; q <= c; q++) box(x - w / 2 + bw * q, y + p, zc + d / 2, 0.1, H, 0.08, T, i);
      let Y = y + p + H; box(x, Y, zc, w + 0.12, 0.1, d + 0.14, T, i); Y += 0.1;
      const m = t * 0.42, cw = w * 0.86; box(x, Y, zc, cw - 0.2, m, d - 0.2, '#8fa7a4', i); for (let k = 0; k <= c * 4; k++) for (const e of [-1, 1]) box(x + (k / (c * 4) - 0.5) * (cw - 0.08), Y, zc + e * (d / 2 - 0.06), 0.06, m, 0.06, T, i); Y += m; box(x, Y, zc, cw + 0.06, 0.09, d + 0.04, T, i); Y += 0.09;
      const a = cw / 2, b = d / 2, R = y + h - 0.22 - Y, u = Math.max(0.06, a - 0.4), v = 0.07, g = '#3f7f6d'; solid([x - a, Y, zc + b], [x + a, Y, zc + b], [x + u, Y + R, zc + v], [x - u, Y + R, zc + v], g, i); solid([x + a, Y, zc - b], [x - a, Y, zc - b], [x - u, Y + R, zc - v], [x + u, Y + R, zc - v], g, i); solid([x + a, Y, zc + b], [x + a, Y, zc - b], [x + u, Y + R, zc - v], [x + u, Y + R, zc + v], g, i); solid([x - a, Y, zc - b], [x - a, Y, zc + b], [x - u, Y + R, zc + v], [x - u, Y + R, zc - v], g, i);
      box(x, Y + R, zc, u * 2, 0.08, v * 2, T, i); box(x, Y + R + 0.08, zc, 0.05, 0.14, 0.05, GOLD, i);
    },
    twin(kit, x, y, z, W, h, i) {                          // 50+: two condo towers on a car park, joined at the top by a pool
      const { box, rnd } = kit, p = Math.min(1.5, h * 0.14), w = Math.min(0.42 * W, 1.35), o = W / 2 - w / 2 - 0.02, d = 0.8, L = '#f3f1ea', D = '#59636b', deck = y + h - 0.62;
      box(x, y, z, W, p, 1.04, '#cfc6b4', i); for (let q = 0.14; q < p - 0.08; q += 0.19) box(x, y + q, z, W + 0.015, 0.08, 1.055, '#6f6a62', i); box(x, y + p, z, W, 0.08, 1.04, GREEN, i);
      for (const q of [-1, 1]) { const X = x + q * o, H = deck - y - p, n = Math.max(4, Math.round(H / 0.46)), s = H / n, b = Math.max(1, Math.round(w / 0.55)), cw = w / b; box(X, y + p, z, w - 0.1, H, d - 0.14, q < 0 ? '#dfe3e2' : '#d9d2c4', i); panes(kit, X, y + p + 0.1, z, w - 0.1, H - 0.12, d - 0.14, b * 2, 2, 0.17, L, i);
        box(X + q * (w / 2 - 0.06), y + p, z, 0.12, H, d + 0.04, D, i);
        for (let f = 0; f < n; f++) for (let k = 0; k < b; k++) { const Y = y + p + 0.08 + f * s, Q = X - w / 2 + cw * (k + 0.5) + ((f + k) % 2 ? 0.06 : -0.06); for (const e of [1, -1]) { box(Q, Y, z + e * (d / 2), cw * 0.72, 0.07, 0.24, L, i); box(Q, Y + 0.07, z + e * (d / 2 + 0.1), cw * 0.7, 0.09, 0.02, '#8fc0cc', i); } } }
      box(x, deck, z, W, 0.2, 0.94, L, i); box(x, deck + 0.2, z + 0.1, W - 0.1, 0.12, 0.7, '#5a6a72', i); const f = z + 0.455, t = deck + 0.325;
      kit.glow([x - W / 2 + 0.05, t, f], [x + W / 2 - 0.05, t, f], [x + W / 2 - 0.05, t, z - 0.25], [x - W / 2 + 0.05, t, z - 0.25], '#2fc4dc', i); kit.glow([x - W / 2 + 0.05, deck + 0.2, f + 0.01], [x + W / 2 - 0.05, deck + 0.2, f + 0.01], [x + W / 2 - 0.05, t, f + 0.01], [x - W / 2 + 0.05, t, f + 0.01], '#4fd2e6', i);
      for (const q of [-1, 1]) { const X = x + q * o; box(X, deck + 0.2, z - 0.33, w * 0.7, 0.36, 0.2, D, i); box(X, deck + 0.56, z - 0.25, w * 0.82, 0.06, 0.42, L, i); kit.beacon(X, y + h + 0.1, z - 0.3); }
    },
    cocoon(kit, x, y, z, W, h, i) {                        // 100+: an office tower of folded glass whose two halves lean together at the top
      const { wall, solid, beam, box } = kit, w = Math.min(W, 2.7), d = 1, B = 0.55, G = ['#7fb2c6', '#9cc8d6', '#6a9fb6'], E = '#f5f3ea'; box(x, y, z, W, B, 1.06, '#dcd3c0', i); if (W > w) box(x, y + B, z, W, 0.07, 1.06, GREEN, i);
      // each half is an outline of 6 points at three levels; the fold moves from the corner toward the middle
      for (const q of [-1, 1]) { const top = q < 0 ? 1 : 0.9, Y0 = y + B, H = h - B, a = w / 2, b = d / 2, g = 0.035, P = (X, Y, Z) => [x + q * X, Y0 + H * Y, z + Z];
        const low = [[g, 0, b], [a * 0.9, 0, b], [a, 0, b * 0.8], [a, 0, -b * 0.8], [a * 0.9, 0, -b], [g, 0, -b]], mid = [[g, 0.5, b], [a * 0.42, 0.5, b], [a, 0.42, b * 0.3], [a, 0.42, -b * 0.3], [a * 0.42, 0.5, -b], [g, 0.5, -b]], hi = [[g, top, b * 0.55], [a * 0.36, top * 0.93, b * 0.5], [a * 0.66, top * 0.84, b * 0.36], [a * 0.66, top * 0.84, -b * 0.36], [a * 0.36, top * 0.93, -b * 0.5], [g, top, -b * 0.55]];
        const flip = (l, r, R, Lf, col) => { const u = Math.floor(kit.rnd() * 8) * 2, n = Math.max(2, Math.round(Math.hypot(r[0] - l[0], r[2] - l[2]) / 0.36) * 2), v = Math.round((R[1] - r[1]) / 0.42) * 2, uv = [u / 16, 0, (u + n) / 16, v / 16]; q > 0 ? wall(l, r, R, Lf, col, i, uv) : wall(r, l, Lf, R, col, i, uv); };
        for (const [lo, up] of [[low, mid], [mid, hi]]) for (let k = 0; k < 5; k++) { flip(P(...lo[k]), P(...lo[k + 1]), P(...up[k + 1]), P(...up[k]), G[(k + (up === hi ? 1 : 0)) % 3]); if (k) beam(P(...lo[k]), P(...up[k]), 0.055, E, i); }
        for (let k = 0; k < 5; k++) { beam(P(...hi[k]), P(...hi[k + 1]), 0.07, E, i); solid(P(...hi[k]), P(...hi[k + 1]), P(g, top * 0.9, 0), P(g, top * 0.9, 0), '#5f8fa3', i); }
        for (const e of [1, -1]) { beam(P(g, 0, b * e), P(g, 0.5, b * e), 0.06, GOLD, i); beam(P(g, 0.5, b * e), P(g, top, b * 0.55 * e), 0.06, GOLD, i); } solid(P(0, 0, b * 0.9), P(0, 0, -b * 0.9), P(0, top, -b * 0.5), P(0, top, b * 0.5), '#d9a441', i); }
      kit.beacon(x, y + h + 0.1, z);
    },
    sky(kit, x, y, z, W, h, i) {                           // 200+: a slim hotel tower with two open garden floors and stepped rooftop bars lit in gold
      const { box, glow } = kit, w = Math.min(W, 2.9), d = 0.82, S = '#e6d9c0', B = '#7a5a40', L = '#fff8e8', p = Math.min(1.3, h * 0.08), n = Math.max(3, Math.round(w / 0.42)), top = Math.min(h * 0.84, h - 1.7);
      box(x, y, z, W, p, 1.06, '#d9c7a4', i); for (let k = 0; k < Math.round(W / 0.3); k++) box(x - W / 2 + 0.15 + k * 0.3, y, z + 0.53, 0.07, p, 0.06, L, i); box(x, y + p, z, W, 0.08, 1.08, GREEN, i);
      const gap = 0.55, cut = [p + 0.08, h * 0.36, h * 0.62, top];
      for (let k = 0; k < 3; k++) { const a = y + cut[k] + (k ? gap : 0), H = y + cut[k + 1] - a; box(x, a, z, w - 0.08, H, d, S, i); panes(kit, x, a + 0.08, z, w - 0.08, H - 0.16, d, n, 2, 0.22, S, i);
        for (let q = 0; q <= n; q++) for (const e of [-1, 1]) box(x + (q / n - 0.5) * (w - 0.08), a, z + e * d / 2, 0.06, H, 0.08, B, i); box(x, a - 0.03, z, w + 0.02, 0.07, d + 0.1, L, i); box(x, a + H - 0.04, z, w + 0.02, 0.07, d + 0.1, L, i);
        if (k) { const Y = y + cut[k]; box(x, Y, z, w - 0.5, gap, d * 0.45, '#b98a4a', i); box(x, Y + 0.03, z, w - 0.06, 0.14, d + 0.02, GREEN, i); for (let q = 0; q <= n; q += 1) for (const e of [-1, 1]) box(x + (q / n - 0.5) * (w - 0.1), Y, z + e * (d / 2 - 0.06), 0.05, gap, 0.05, L, i); } }
      const bar = (X, Y, ww, dd) => { box(X, Y, z, ww, 0.07, dd, B, i); const a = ww / 2, b = dd / 2, t = Y + 0.24, u = Y + 0.07; glow([X - a, u, z + b], [X + a, u, z + b], [X + a, t, z + b], [X - a, t, z + b], '#ffc95a', i); glow([X + a, u, z + b], [X + a, u, z - b], [X + a, t, z - b], [X + a, t, z + b], '#ffc95a', i); glow([X - a, u, z - b], [X - a, u, z + b], [X - a, t, z + b], [X - a, t, z - b], '#ffc95a', i); glow([X + a, u, z - b], [X - a, u, z - b], [X - a, t, z - b], [X + a, t, z - b], '#ffc95a', i); };
      const T = h - top - 0.75, e = w / 2; bar(x, y + top, w + 0.1, d + 0.16);
      for (const [f, ww] of [[0.36, 0.74], [0.7, 0.5], [1, 0.3]]) { const H = T * f, cw = w * ww, X = x - e + cw / 2 + 0.05; box(X, y + top, z, cw - 0.1, H, d - 0.16, S, i); panes(kit, X, y + top + Math.max(0.3, H - T * 0.32), z, cw - 0.1, T * 0.28, d - 0.16, Math.max(1, Math.round(cw / 0.42)), 1, 0.2, S, i); bar(X, y + top + H, cw, d); }
      const X = x - e + w * 0.15 + 0.05, Y = y + top + T; lathe(kit, X, Y, z, [[0.07, 0.1], [0.42, 0.1], [0.5, 0.38], [0.56, 0.38], [0.58, 0]], L, i, 16); box(X, Y + 0.58, z, 0.04, 0.17, 0.04, GOLD, i); kit.beacon(X, y + h + 0.1, z);
    },
  },
  // other versions of the models, they take turns from day to day
  more: {
    house: [
      (k, x, y, z, W, h, i) => {                           // a teak house on posts: two steep roofs with pointed ends, an open deck, water jars below
        const f = h * 0.24, wood = '#8a5236', dark = '#6b3f2c'; for (const a of [-0.42, 0, 0.42]) for (const b of [-0.32, 0.1, 0.36]) k.box(x + a, y, z + b, 0.04, f, 0.04, dark, i); k.box(x, y + f, z + 0.02, 1.02, 0.035, 0.84, '#a86b48', i); for (const [q, w, s] of [[-0.24, 0.46, 1], [0.26, 0.42, 0.82]]) { const e = h * 0.3 * s; k.box(x + q, y + f + 0.03, z - 0.14, w - 0.06, e, 0.44, wood, i); for (const t of [-0.1, 0.1]) k.box(x + q + t, y + f + 0.08, z + 0.085, 0.1, e * 0.6, 0.012, '#d9b98a', i); gable(k, x + q, y + f + e, z - 0.14, w, 0.62, h * 0.5 * s, TILE, wood, i, true); for (const s2 of [-1, 1]) k.beam([x + q, y + f + e + h * 0.5 * s - 0.02, z - 0.14 + s2 * 0.3], [x + q, y + f + e + h * 0.5 * s + 0.09, z - 0.14 + s2 * 0.34], 0.025, dark, i); }
        for (const q of [-0.48, -0.24, 0, 0.24, 0.48]) k.box(x + q, y + f, z + 0.43, 0.02, 0.12, 0.02, dark, i); k.box(x, y + f + 0.11, z + 0.43, 1, 0.018, 0.02, dark, i); k.beam([x + 0.3, y, z + 0.52], [x + 0.3, y + f, z + 0.42], 0.09, wood, i); for (const q of [-0.3, -0.16]) k.rounded(x + q, y, z + 0.24, 0.12, 0.055, 0.055, (t) => 0.7 + Math.sin(t * 3.1) * 0.3, '#7a5236', i, 3, 8); k.greenTree(x - 0.46, y, z + 0.48, 0.32);
      },
      (k, x, y, z, W, h, i) => {                           // a white town house with a gate, a balcony full of plants and a frangipani
        const e = h * 0.76; k.box(x - 0.1, y, z - 0.14, 0.76, e, 0.68, WHITE, i); k.box(x + 0.02, y + e * 0.48, z + 0.24, 0.52, 0.04, 0.2, '#ffffff', i); k.box(x + 0.02, y + e * 0.48 + 0.04, z + 0.32, 0.5, 0.09, 0.05, GREEN, i); sash(k, x - 0.1, y, z - 0.14, 0.74, e, 0.68, 3, 2, '#5f7f88', i); hip(k, x - 0.1, y + e, z - 0.14, 0.9, 0.84, h * 0.24, '#5f8f7a', i); for (const q of [-0.42, 0.42]) k.box(x + q, y, z + 0.47, 0.2, 0.17, 0.05, WHITE, i); for (let q = 0; q < 8; q++) k.box(x - 0.28 + q * 0.08, y, z + 0.47, 0.018, 0.16, 0.018, '#3a4a4a', i); tree(k, x + 0.4, y, z + 0.14, 0.2, 0.72, 'round', '#7fb565', i, 0.35); for (const [a, b] of [[0.36, 0.2], [0.44, 0.06], [0.34, 0.06]]) k.box(x + a, y + 0.66, z + b, 0.05, 0.04, 0.05, '#ffffff', i);
      },
    ],
    shop: [
      (k, x, y, z, W, h, i) => {                           // a corner shop house of the 1950s: a curved front, a tall fin, colourful umbrellas on the pavement
        const c = k.pick(PASTEL), n = Math.max(2, Math.round((h - 0.45) / 0.5)), s = (h - 0.45) / n; k.box(x - 0.14, y, z - 0.06, 0.68, h, 0.82, c, i); k.rounded(x + 0.2, y, z - 0.06, h, 0.3, 0.41, () => 1, c, i, 1, 16); for (let f = 0; f < n; f++) { const Y = y + 0.45 + f * s; k.box(x - 0.14, Y + s * 0.22, z - 0.06, 0.6, s * 0.46, 0.835, '#5f7f88', i); k.rounded(x + 0.2, Y + s * 0.22, z - 0.06, s * 0.46, 0.306, 0.418, () => 1, '#5f7f88', i, 1, 16); k.box(x - 0.1, Y - 0.02, z - 0.06, 0.76, 0.05, 0.9, '#ffffff', i); k.rounded(x + 0.2, Y - 0.02, z - 0.06, 0.05, 0.34, 0.45, () => 1, '#ffffff', i, 1, 16); if (k.rnd() < 0.6) lit(k, x - 0.2, Y + s * 0.24, z - 0.05, 0.18, s * 0.42, 0.83, '#fff0cf', i); }
        k.box(x + 0.06, y + 0.4, z + 0.36, 0.06, h - 0.1, 0.12, '#ffffff', i); lit(k, x - 0.14, y + 0.05, z - 0.05, 0.56, 0.28, 0.83, '#fff0cf', i); for (const [q, col] of [[-0.34, '#e8559a'], [0.0, '#2a6fb5'], [0.34, '#f0a92b']]) { parasol(k, x + q, y, z + 0.42, col, i, 0.16); } tank(k, x - 0.3, y + h, z - 0.2, 0.1, 0.2, '#cfd6d8', i);
      },
      (k, x, y, z, W, h, i) => {                           // a market hall with a green iron roof, stalls all around, rooms above
        const g = 0.62, e = Math.max(g + 0.3, h - 0.34); k.box(x, y, z, 1, 0.03, 0.98, '#cfcabc', i); for (const a of [-0.46, 0.46]) for (const b of [-0.4, 0.4]) k.box(x + a, y, z + b, 0.05, g, 0.05, LEAF, i); for (const [q, c] of [[-0.26, AWNING[0]], [0.26, AWNING[2]]]) stall(k, x + q, y, z + 0.32, c, i, 0.4, ['#6fae5a', '#e6c04a', '#e0702a']); stall(k, x, y, z - 0.06, AWNING[1], i, 0.6, ['#d8574a', '#8fbf5a', '#f2d06a', '#9a7fe0']); k.box(x, y + g, z - 0.02, 0.96, e - g, 0.86, '#e6ddc4', i); strips(k, x, y + g, z - 0.02, 0.96, e - g, 0.86, Math.max(1, Math.round((e - g) / 0.45)), '#6f8f90', i); k.box(x, y + g - 0.03, z, 1.04, 0.06, 1, '#ffffff', i); gable(k, x, y + e, z - 0.02, 1.06, 1.02, 0.24, '#3f8f6b', '#e6ddc4', i); k.box(x, y + e + 0.16, z - 0.02, 0.8, 0.12, 0.2, '#e6ddc4', i); gable(k, x, y + e + 0.26, z - 0.02, 0.9, 0.34, 0.1, '#3f8f6b', '#e6ddc4', i);
      },
    ],
    office: [
      (k, x, y, z, W, h, i) => {                           // rooms to rent: a tiled block, a rail with plants and an air conditioner for every room, a stair tower
        const n = Math.max(5, Math.round(h / 0.4)), s = h / n, c = k.pick(['#cfe0dc', '#efe0c0', '#e9cfc0']); k.box(x - 0.06, y, z - 0.06, 0.84, h, 0.78, c, i); strips(k, x - 0.06, y, z - 0.06, 0.84, h, 0.78, n, '#6b8a92', i); for (let f = 1; f < n; f++) { k.box(x - 0.06, y + f * s - 0.02, z + 0.4, 0.88, 0.04, 0.18, '#ffffff', i); for (const q of [-0.34, -0.06, 0.22]) { for (const t of [-0.1, -0.03, 0.04, 0.11]) k.box(x + q + t, y + f * s, z + 0.485, 0.012, 0.12, 0.012, '#6f8f90', i); const r = k.rnd(); if (r < 0.4) k.box(x + q, y + f * s + 0.02, z + 0.45, 0.2, 0.12, 0.05, GREEN, i); else if (r < 0.8) k.box(x + q + 0.06, y + f * s + 0.02, z + 0.42, 0.11, 0.09, 0.07, '#eef2f2', i); } k.box(x - 0.06, y + f * s + 0.12, z + 0.485, 0.86, 0.014, 0.014, '#6f8f90', i); }
        k.box(x + 0.42, y, z - 0.1, 0.18, h + 0.22, 0.5, '#ffffff', i); for (let f = 0; f < n; f++) k.box(x + 0.42, y + (f + 0.4) * s, z + 0.152, 0.1, 0.05, 0.01, '#6b8a92', i); lit(k, x - 0.06, y + 0.05, z - 0.05, 0.7, s * 0.6, 0.79, '#fff0cf', i); for (const q of [-0.3, -0.04]) tank(k, x + q, y + h, z - 0.2, 0.1, 0.2, '#cfd6d8', i);
      },
      (k, x, y, z, W, h, i) => {                           // an office of the 1990s boom: green mirror glass with white stone corners, a stepped top with a small golden roof
        const e = h - 0.7; podium(k, x, y, z, 1.02, 0.45, '#efe6d2', i); k.block(x, y + 0.45, z, 0.86, e - 0.45, 0.84, '#6fa898', i); for (const a of [-1, 1]) for (const b of [-1, 1]) k.box(x + a * 0.41, y + 0.45, z + b * 0.4, 0.13, e - 0.45, 0.13, WHITE, i); slabs(k, x, y + 0.45, z, 0.86, e - 0.45, 0.84, 4, WHITE, i, 0.06, 0.08); k.block(x, y + e, z, 0.62, 0.36, 0.6, '#6fa898', i); k.box(x, y + e + 0.36, z, 0.7, 0.05, 0.68, WHITE, i); hip(k, x, y + e + 0.41, z, 0.6, 0.58, 0.26, GOLD, i); for (const q of [-0.36, 0.36]) k.box(x + q, y + e, z + 0.36, 0.12, 0.1, 0.12, GREEN, i); k.beacon(x, y + h, z);
      },
    ],
    round: [
      (k, x, y, z, W, h, i) => row(x, W, 1.9, (X, w, q) => {   // 25+: a new condo: grey and white boxes pushed in and out, tall green walls, a garden on the top
        const H = h * (q % 2 ? 1 : 0.9) - 0.15, a = w - 0.14, n = Math.round((H - 0.5) / 0.42), s = (H - 0.5) / n; k.box(X, y, z, w - 0.02, 0.5, 1, '#8f989a', i); for (let t = 0; t < 7; t++) k.box(X + (t / 6 - 0.5) * a, y + 0.06, z + 0.505, 0.03, 0.38, 0.012, '#c9b08a', i); k.box(X, y + 0.5, z - 0.05, a, H - 0.5, 0.78, '#f4f4f0', i); strips(k, X, y + 0.5, z - 0.05, a, H - 0.5, 0.78, n, '#7f9ba4', i); for (let f = 0; f < n; f++) { const t = (f >> 1) % 2 ? 1 : -1; k.box(X + t * a * 0.24, y + 0.5 + f * s, z + 0.4, a * 0.44, s - 0.03, 0.16, f % 4 < 2 ? '#aeb6b8' : '#ffffff', i); k.box(X + t * a * 0.24, y + 0.5 + f * s + s * 0.3, z + 0.484, a * 0.34, s * 0.5, 0.005, '#6f8b94', i); } k.box(X + a / 2, y + 0.5, z - 0.05, 0.08, H - 0.8, 0.4, GREEN, i); k.lawn(X, y + H, z, a, 0.76, i); for (const t of [-0.3, 0.25]) tree(k, X + t * a, y + H, z, 0.14, 0.5, 'round', GREEN, i, 0.3); k.box(X, y + H, z - 0.2, a * 0.3, 0.26, 0.3, '#ffffff', i); k.beacon(X, y + H + 0.32, z - 0.2);
      }),
    ],
    twin: [
      (k, x, y, z, W, h, i) => {                           // 50+: a shopping mall with a glass front and gardens on top, two hotel towers behind
        const p = Math.min(1.1, h * 0.2), w = Math.max(0.36, W * 0.32), o = W / 2 - w / 2 - 0.06; k.box(x, y, z, W, p, 1.06, WHITE, i); lit(k, x, y + 0.1, z + 0.02, W * 0.7, p * 0.7, 1.05, '#dff0ff', i); row(x, W * 0.7, 0.3, (X) => k.box(X, y + 0.08, z + 0.55, 0.03, p * 0.76, 0.03, '#8fa9ae', i)); k.box(x, y + p - 0.05, z, W + 0.04, 0.07, 1.1, GOLD, i); k.lawn(x, y + p + 0.02, z, W * 0.96, 1.02, i); row(x, W * 0.9, 0.5, (X) => tree(k, X, y + p, z + 0.38, 0.1, 0.38, 'round', GREEN, i, 0.3)); water(k, x, y + p + 0.01, z + 0.12, Math.max(0.12, W - 2 * w - 0.35), 0.26, i);
        for (const s of [-1, 1]) { const X = x + s * o, H = (s > 0 ? h : h * 0.86) - p; k.block(X, y + p, z - 0.1, w, H - 0.3, 0.76, '#8fb6bc', i); piers(k, X, y + p, z - 0.1, w, H - 0.3, 0.76, Math.max(1, Math.round(w / 0.36)), '#f4ecd8', i, 0.05); slabs(k, X, y + p, z - 0.1, w, H - 0.3, 0.76, 6, '#f4ecd8', i, 0.05, 0.09); k.box(X, y + p + H - 0.3, z - 0.1, w * 0.7, 0.3, 0.5, WHITE, i); lit(k, X, y + p + H - 0.24, z - 0.1, w * 0.72, 0.1, 0.52, '#ffe2a0', i); k.beacon(X, y + p + H + 0.1, z - 0.1); }
      },
    ],
    cocoon: [
      (k, x, y, z, W, h, i) => {                           // 100+: a hotel tower of soft round floors with four hanging gardens cut out of its side
        const w = Math.min(W, 2.6) / 2 - 0.05, p = 0.6, n = Math.round((h - p) / 0.44), s = (h - p) / n; podium(k, x, y, z, W, p, '#efe6d2', i); k.rounded(x, y + p, z, h - p, w * 0.9, 0.42, () => 1, '#7fa9b4', i, 1, 22); for (let f = 1; f <= n; f++) { const cut = f % 7 === 4 || f % 7 === 5; k.rounded(x, y + p + f * s - 0.06, z, 0.07, w * (1 + 0.03 * Math.sin(f * 0.7)), 0.5, () => 1, f % 7 === 6 ? GOLD : '#fbf8ef', i, 1, 22); if (cut) { k.rounded(x, y + p + f * s, z, s * 0.4, w * 0.95, 0.47, (t) => 1 - t * 0.08, f % 2 ? GREEN : '#79b86a', i, 1, 16); } else for (let q = 0; q < 6; q++) if (k.rnd() < 0.4) { const a = 0.2 + q * 0.5; lit(k, x + Math.cos(a) * w * 0.89, y + p + f * s + 0.04, z + Math.sin(a) * 0.41, 0.16, s * 0.56, 0.05, '#ffe9b8', i); } } k.rounded(x, y + h, z, 0.18, w * 0.5, 0.26, () => 1, '#efe6d2', i, 1, 16); k.mast(x, y + h + 0.18, z, 0.5, i);
      },
    ],
    garden: [
      (k, x, y, z, W, h, i) => {                           // a spirit house: a small golden house on a post, garlands, offerings, in the shade of a big tree
        k.lawn(x, y, z, 1.06, 1.06, i); path(k, x, y, z + 0.1, 0.7, 0.7, i, '#e6e0d0'); banyan(k, x - 0.26, y, z - 0.3, 0.36, 1.3, i); k.box(x + 0.14, y, z, 0.36, 0.06, 0.36, '#ffffff', i); k.box(x + 0.14, y + 0.06, z, 0.09, 0.28, 0.09, WHITE, i); k.box(x + 0.14, y + 0.34, z, 0.3, 0.03, 0.3, GOLD, i); k.box(x + 0.14, y + 0.37, z, 0.17, 0.14, 0.17, WHITE, i); lit(k, x + 0.14, y + 0.39, z + 0.05, 0.08, 0.1, 0.08, '#ffd98a', i); gable(k, x + 0.14, y + 0.51, z, 0.26, 0.26, 0.13, TILE, GOLD, i, true); gable(k, x + 0.14, y + 0.51, z, 0.27, 0.2, 0.1, '#2f7d55', GOLD, i); k.box(x + 0.14, y + 0.6, z, 0.02, 0.2, 0.02, GOLD, i); for (const [a, c] of [[-0.1, '#f0a92b'], [0.02, '#e8559a'], [0.14, '#f0a92b'], [0.26, '#ffffff'], [0.38, '#f0a92b']]) k.box(x + a, y + 0.02, z + 0.3, 0.07, 0.07, 0.07, c, i); for (const s of [-1, 1]) { k.box(x + 0.14 + s * 0.3, y, z + 0.06, 0.09, 0.09, 0.09, '#b5653e', i); k.box(x + 0.14 + s * 0.3, y + 0.09, z + 0.06, 0.13, 0.13, 0.13, GREEN, i); }
      },
      (k, x, y, z, W, h, i) => {                           // a plant market: rows of pots, orchids in hanging baskets, shade nets
        path(k, x, y, z, 1.06, 1.06, i, '#cfcabc'); for (const b of [-0.3, 0.12]) { for (const a of [-0.46, 0, 0.46]) k.box(x + a, y, z + b, 0.03, 0.44, 0.03, '#8fa0a0', i); k.box(x, y + 0.44, z + b, 1, 0.012, 0.3, '#4f7f6a', i); for (let q = 0; q < 6; q++) { k.box(x - 0.4 + q * 0.16, y + 0.28, z + b, 0.012, 0.16, 0.012, '#8fa0a0', i); k.box(x - 0.4 + q * 0.16, y + 0.24, z + b, 0.09, 0.06, 0.09, k.pick(['#c97fd8', '#ffffff', '#f0c33c', '#e8559a']), i); } for (let q = 0; q < 8; q++) { k.box(x - 0.44 + q * 0.125, y + 0.02, z + b, 0.09, 0.06, 0.2, '#b5653e', i); k.box(x - 0.44 + q * 0.125, y + 0.08, z + b, 0.1, 0.06 + (q % 3) * 0.02, 0.2, q % 2 ? GREEN : '#7fb565', i); } } for (const a of [-0.42, -0.14, 0.14, 0.42]) palm(k, x + a, y, z + 0.42, 0.45, i);
      },
    ],
    pond: [
      (k, x, y, z, W, h, i) => {                           // a park lake with an open hall in the old style: two stacked roofs, white posts
        k.lawn(x, y, z, 1.1, 1.1, i); k.pond(x, y, z + 0.12, 0.48, 0.38, i); const Z = z - 0.12; k.box(x + 0.1, y, Z, 0.44, 0.08, 0.36, '#e6e0d0', i); for (const a of [-0.17, 0.17]) for (const b of [-0.13, 0.13]) k.box(x + 0.1 + a, y + 0.08, Z + b, 0.03, 0.24, 0.03, WHITE, i); gable(k, x + 0.1, y + 0.32, Z, 0.52, 0.46, 0.18, '#2f7d55', GOLD, i); gable(k, x + 0.1, y + 0.4, Z, 0.36, 0.34, 0.2, TILE, GOLD, i); for (const s of [-1, 1]) k.box(x + 0.1 + s * 0.17, y + 0.58, Z, 0.02, 0.08, 0.02, GOLD, i); for (const [a, b] of [[-0.26, 0.18], [0.02, 0.32], [0.28, 0.2]]) { k.box(x + a, y + 0.045, z + b, 0.12, 0.015, 0.11, '#5fa65f', i); k.box(x + a + 0.02, y + 0.06, z + b, 0.05, 0.06, 0.05, '#ee9dbb', i); } palm(k, x - 0.42, y, z - 0.34, 1.25, i); palm(k, x - 0.28, y, z - 0.44, 1, i); k.quietTree(x + 0.44, y, z - 0.42, 0.8); k.bench(x - 0.4, y, z + 0.46, i);
      },
    ],
    tree: [
      null,
      (k, x, y, z, W, h, i) => { k.lawn(x, y, z, 1, 1, i); tree(k, x, y, z, 0.46, 1.15, 'flat', GREEN, i, 0.42); },   // a rain tree
      (k, x, y, z, W, h, i) => { k.lawn(x, y, z, 1, 1, i); for (const [a, b, H] of [[-0.24, 0.1, 1.2], [0.2, -0.16, 1.45], [0.24, 0.28, 1]]) palm(k, x + a, y, z + b, H, i); },
    ],
    meadow: [
      (k, x, y, z, W, h, i) => {                           // a forest park: water with many small round islands, each with its tree, and a raised walk above it
        k.lawn(x, y, z, W + 0.06, 1.1, i); const a = W / 2, t = y + 0.03; k.pool([x - a, t, z + 0.5], [x + a, t, z + 0.5], [x + a, t, z - 0.38], [x - a, t, z - 0.38], '#ffffff', i); for (const [b, o] of [[-0.24, 0], [0.32, 0.5]]) row(x, W, 0.52, (X, w, q) => { const Q = X + (o - 0.25) * w * 0.8; k.rounded(Q, y, z + b, 0.09, 0.17, 0.14, (e) => 1 - e * 0.35, '#7fae5a', i, 1, 12); tree(k, Q, y + 0.08, z + b, 0.13, 0.6 + k.rnd() * 0.3, 'round', q % 2 ? GREEN : '#79b86a', i, 0.35); }); k.box(x, y + 0.2, z + 0.06, W + 0.06, 0.03, 0.14, '#cfd6d2', i); for (const s of [-1, 1]) k.box(x, y + 0.29, z + 0.06 + s * 0.07, W + 0.06, 0.014, 0.014, '#8fa0a0', i); row(x, W, 0.6, (X) => { k.box(X, y, z + 0.06, 0.04, 0.2, 0.04, '#aeb6b2', i); for (const s of [-1, 1]) k.box(X, y + 0.22, z + 0.06 + s * 0.07, 0.014, 0.08, 0.014, '#8fa0a0', i); });
      },
      (k, x, y, z, W, h, i) => {                           // a wide park lawn under rain trees
        k.lawn(x, y, z, W + 0.06, 1.1, i); path(k, x, y, z + 0.2, W + 0.06, 0.13, i, '#d9a890'); row(x, W, 1.05, (X, w, q) => { tree(k, X, y, z - 0.3, 0.44, 1.15, 'flat', q % 2 ? GREEN : '#4f9a52', i, 0.42); k.quietTree(X + w * 0.36, y, z + 0.4, 0.75); k.bench(X - 0.2, y, z + 0.08, i); });
      },
    ],
    corner: [
      (k, x, y, z) => { k.lawn(x, y, z, 1.2, 1.2); path(k, x, y, z + 0.08, 0.94, 0.66, undefined, '#cfcabc'); k.box(x - 0.2, y + 0.05, z, 0.34, 0.16, 0.18, '#dfe5e4'); lit(k, x - 0.2, y + 0.21, z - 0.02, 0.32, 0.12, 0.14, '#fff6dc'); for (const q of [-0.3, -0.1]) k.box(x + q, y + 0.02, z + 0.1, 0.02, 0.08, 0.08, '#3a4244'); parasol(k, x - 0.12, y + 0.12, z - 0.04, k.pick(AWNING), undefined, 0.3); stools(k, x + 0.22, y + 0.02, z + 0.16, undefined, '#d8372c', '#eef2f2'); stools(k, x + 0.42, y + 0.02, z + 0.02, undefined, '#2a6fb5', '#eef2f2'); tree(k, x + 0.36, y, z - 0.38, 0.32, 1, 'flat', GREEN); },   // a food cart
      null,
      (k, x, y, z) => { k.lawn(x, y, z, 1.2, 1.2); tree(k, x - 0.1, y, z - 0.1, 0.5, 1.2, 'flat', GREEN, undefined, 0.42); k.quietTree(x + 0.4, y, z + 0.4, 0.6); k.bench(x - 0.3, y, z + 0.36); },
    ],
  },
  kerb: {                                                  // golden lamps, tamarind trees in cut shapes, thick black wires
    light: '#ffe6b4',
    lamp(k, x, y, z) { k.box(x, y, z, 0.09, 0.14, 0.09, '#2f7d55'); k.box(x, y, z, 0.035, 0.82, 0.035, GOLD); k.box(x, y + 0.76, z, 0.3, 0.025, 0.025, GOLD); k.box(x, y + 0.8, z, 0.05, 0.12, 0.05, GOLD); for (const s of [-1, 1]) lit(k, x + s * 0.14, y + 0.66, z, 0.07, 0.1, 0.07, '#fff3cf'); },
    tree(k, x, y, z, s = 1) { const r = k.rnd(); if (r < 0.25) k.quietTree(x, y, z, 0.75 * s); else if (r < 0.5) { k.box(x, y, z, 0.05, 0.5 * s, 0.05, '#6b5243'); for (const [a, H, R] of [[0, 0.62, 0.14], [0.1, 0.44, 0.1], [-0.1, 0.5, 0.1]]) k.rounded(x + a * s, y + H * s, z, R * 1.7 * s, R * s, R * s, (t) => Math.sqrt(Math.max(0.04, 1 - (t * 2 - 1) ** 2)), GREEN, undefined, 3, 7); } else tree(k, x, y, z, 0.24 * s, 0.98 * s, 'flat', k.pick([GREEN, '#4f9a52']), undefined, 0.48); },
    side(k, x, y, a, b) { const at = (q) => a + ((b - a) * q) / 2; for (let q = 0; q <= 2; q++) { k.box(x, y, at(q), 0.055, 1.45, 0.055, '#b3b0a6'); k.box(x, y + 1.26, at(q), 0.2, 0.05, 0.05, '#b3b0a6'); } k.box(x + 0.02, y + 1.02, at(1), 0.16, 0.16, 0.16, '#8f9a9a'); for (let q = 0; q < 2; q++) for (const [d, H, t] of [[-0.06, 1.3, 0.04], [0.06, 1.26, 0.03], [0, 1.16, 0.05]]) { const m = (at(q) + at(q + 1)) / 2; k.beam([x + d, y + H, at(q)], [x + d, y + H - 0.15, m], t * 0.6, '#2e3436'); k.beam([x + d, y + H - 0.15, m], [x + d, y + H, at(q + 1)], t * 0.6, '#2e3436'); } },
    quay: [(k, x, y, z) => { k.box(x, y, z, 0.7, 0.05, 0.6, '#a86b48'); for (const a of [-0.28, 0.28]) for (const b of [-0.22, 0.22]) k.box(x + a, y, z + b, 0.03, 0.34, 0.03, WHITE); gable(k, x, y + 0.34, z, 0.8, 0.66, 0.24, TILE, GOLD); gable(k, x, y + 0.46, z, 0.5, 0.44, 0.22, '#2f7d55', GOLD); }, (k, x, y, z) => { palm(k, x - 0.2, y, z, 1.4); palm(k, x + 0.3, y, z, 1.1); }, (k, x, y, z) => { k.bench(x, y, z); parasol(k, x + 0.4, y, z, '#2a6fb5', undefined, 0.2); }],
  },
  block: { size: [-36, 38, -50, 29], land: ['left', 'right'] },
  tells: {     // what each model and its other versions are, for the person who walks past
    tree: ['Golden shower tree', null, 'A rain tree'],
    meadow: [null, 'A forest park|Water with many small round islands, each with its tree, and a raised walk above it', 'A wide park lawn under rain trees'],
    house: ['Old town shophouse|Folding doors below, green shutters above', 'A teak house on posts|Two steep roofs with pointed ends, an open deck, water jars below', 'A white town house with a gate|A balcony full of plants and a frangipani'],
    garden: [null, 'A spirit house|A small golden house on a post, garlands, offerings, in the shade of a big tree', 'A plant market|Rows of pots, orchids in hanging baskets, shade nets'],
    shop: ['Soi shophouse|A concrete shophouse of the 1980s: caged balconies, air conditioners, a tin roof room, umbrellas on the pavement', 'A corner shop house of the 1950s|A curved front, a tall fin, colourful umbrellas on the pavement', 'A market hall with a green iron roof|Stalls all around, rooms above'],
    pond: [null, 'A park lake with an open hall in the old style|Two stacked roofs, white posts'],
    office: ['Balcony condo|A condo: balconies floor by floor beside a coloured spine, a hedge on the roof', 'Rooms to rent|A tiled block, a rail with plants and an air conditioner for every room, a stair tower', 'An office of the 1990s boom|Green mirror glass with white stone corners, a stepped top with a small golden roof'],
    round: ['Classical condo|Cream stone, round bays, cornices, a colonnade and a green hipped roof', 'A new condo|Grey and white boxes pushed in and out, tall green walls, a garden on the top'],
    twin: ['Sky pool condos|Two condo towers on a car park, joined at the top by a pool', 'A shopping mall with a glass front and gardens on top|Two hotel towers behind'],
    cocoon: ['Folded glass office|An office tower of folded glass whose two halves lean together at the top', 'A hotel tower of soft round floors with four hanging gardens cut out of its side'],
    sky: ['Rooftop bar tower|A slim hotel tower with two open garden floors and stepped rooftop bars lit in gold'],
  },
  secrets: [   // stories about the city, for the person who walks there
    { kind: 'gem', sign: 'Krung Thep', title: 'A name with 168 letters', text: 'Thai people call Bangkok Krung Thep, often translated as city of angels. That is only the beginning: the full name has 168 letters, the longest place name in the world.', link: 'https://en.wikipedia.org/wiki/Bangkok' },
    { kind: 'plaque', sign: 'Wat Arun', title: 'Made of broken plates', text: 'The Temple of Dawn is covered in pieces of porcelain and shells. Boats from China had carried them as weight to stay steady on the sea.', link: 'https://en.wikipedia.org/wiki/Wat_Arun' },
    { kind: 'lantern', sign: 'Giant Swing', title: 'Swinging for coins', text: 'Men once swung high up on this red frame to catch a bag of coins. After several deaths the ceremony ended in 1935. The frame of today is teak, from 2007.', link: 'https://en.wikipedia.org/wiki/Giant_Swing' },
    { kind: 'lantern', sign: 'Emerald Buddha', title: 'Three sets of clothes', text: 'The Emerald Buddha is only 66 centimetres tall. Three times a year, for the hot, the rainy and the cool season, the king changes its golden clothes.', link: 'https://en.wikipedia.org/wiki/Emerald_Buddha' },
    { kind: 'gem', sign: 'Wat Traimit', title: 'The gold under the plaster', text: 'In 1955 workers let a plain old Buddha fall while moving it. The plaster cracked, and there was gold underneath: the whole statue was made of it.', link: 'https://en.wikipedia.org/wiki/Wat_Traimit' },
    { kind: 'shop', sign: 'Pad Thai', title: 'A dish for the nation', text: 'During the Second World War the government asked people to eat noodles, to save rice and to feel more Thai. That is how pad thai became famous.', link: 'https://en.wikipedia.org/wiki/Pad_thai' },
    { kind: 'gem', sign: 'Tuk-tuk', title: 'Say it out loud', text: 'The tuk-tuk is named after the sound of its small engine. The first ones in this part of the world were built from Japanese parts.', link: 'https://en.wikipedia.org/wiki/Tuk-tuk' },
    { kind: 'lantern', sign: 'Songkran', title: 'Water for the new year', text: 'On 13 April the Thai new year begins, and everyone throws water at everyone. It washes away the bad luck of the old year.', link: 'https://en.wikipedia.org/wiki/Songkran_(Thailand)' },
    { kind: 'lantern', sign: 'Muay Thai', title: 'Eight limbs', text: 'Thai boxers fight with fists, elbows, knees and shins, so it is called the art of eight limbs. Before each fight they show respect to their teacher with the wai khru.', link: 'https://en.wikipedia.org/wiki/Muay_Thai' },
    { kind: 'gem', sign: 'Jim Thompson', title: 'The silk man who vanished', text: 'Jim Thompson helped to bring Thai silk back to life. His home in Bangkok is made of six old Thai houses. In 1967 he went for a walk in Malaysia and was never seen again.', link: 'https://en.wikipedia.org/wiki/Jim_Thompson_(designer)' },
    { kind: 'plaque', sign: 'Wat Pho', title: 'A school made of stone', text: 'The reclining Buddha of Wat Pho is 46 metres long. The temple is called the first university of Thailand, and Thai massage is still taught there.', link: 'https://en.wikipedia.org/wiki/Wat_Pho' },
    { kind: 'lantern', sign: 'Loy Krathong', title: 'Little boats of light', text: 'At the full moon, usually in November, people let small baskets with a candle float away on the water. They thank the goddess of the water and let go of what was bad.', link: 'https://en.wikipedia.org/wiki/Loy_Krathong' },
  ],
  places: [{ name: 'Wat Arun', is: 'The Temple of Dawn, covered in pieces of porcelain and shells', at: [-27.9, 14.7, 4.6] }, { name: 'Giant Swing', is: 'A tall red frame of teak, men once swung on it to catch a bag of coins', at: [-28.6, 7.8, -8] }, { name: 'Mahanakhon', is: 'Tower of 314 metres with a ribbon of pixels cut out of its sides', at: [27.8, 23.2, -9.4], find: 'Mahanakhon SkyWalk, Bangkok' }, { name: 'Wat Phra Kaew', is: 'The temple of the Emerald Buddha, whose golden clothes the king changes', at: [27.5, 5.8, 1.6] }, { name: 'Golden Mount', is: 'A hill made by people, with a golden chedi on top', at: [21, 9.7, -43.6], find: 'Golden Mount, Wat Saket, Bangkok' }, { name: 'Rama VIII Bridge', is: 'Bridge from 2002 that hangs on a single tower of 160 metres', at: [-18.8, 16.9, -35.5] }],   // each gets a small pin that opens Google Maps
  landmarks(kit) {
    const { THREE, add, slab, std, box, beam, beacon, solid, wall, glow, rnd, greenTree, parkMat, onMode } = kit;
    add(slab(8.8, 29, 3.4, 0.05), parkMat, -27.8, 0, -0.5); add(slab(8.4, 25, 3.4, 0.05), parkMat, 27.8, 0, -3);
    const bank = std({}); onMode((mode, c) => bank.color.set(c.bank));
    // Wat Arun: a steep tower of white porcelain on three terraces, with four small towers at the corners
    { const X = -27.9, Z = 4.6, A = '#f1ead9', B = LIT, R = '#c58a6a', V = '#7fa594', Y = '#e2b95c';
      box(X, 0.05, Z, 8.2, 0.45, 8.2, '#e9e2d2'); box(X, 0.5, Z, 8.4, 0.07, 8.4, WHITE); for (let k = 0; k < 13; k++) for (const e of [-1, 1]) { box(X - 4.05 + k * 0.675, 0.57, Z + e * 4.05, 0.12, 0.3, 0.12, WHITE); box(X + e * 4.05, 0.57, Z - 4.05 + k * 0.675, 0.12, 0.3, 0.12, WHITE); }
      // height and half size of each ring; the narrow colour bands stand for the porcelain flowers
      const step = (list, y0, r0, y1, r1, n, cols) => { for (let k = 0; k < n; k++) { const t = k / n, u = (k + 1) / n, a = r0 + (r1 - r0) * t, b = r0 + (r1 - r0) * u, H = y1 - y0; list.push([y0 + H * t, a * 1.04, A], [y0 + H * (t + (u - t) * 0.35), a * 1.04, cols[k % cols.length]], [y0 + H * (t + (u - t) * 0.35), a * 0.97, B], [y0 + H * u, b * 0.97, A]); } };
      const main = [[0, 2.75, A]]; step(main, 0, 2.75, 1.5, 2.5, 3, [B, V, R]); main.push([1.5, 2.15, WHITE]); step(main, 1.5, 2.12, 3.2, 1.85, 4, [R, B, V]); main.push([3.2, 1.55, WHITE]); step(main, 3.2, 1.52, 5, 1.2, 4, [V, Y, B]); main.push([5, 0.98, WHITE]); step(main, 5, 0.95, 7, 0.74, 4, [R, V, Y]);
      step(main, 7, 0.78, 11.2, 0.62, 9, [B, R, B, V]); step(main, 11.2, 0.62, 12.3, 0.3, 3, [Y, R, B]); main.push([12.7, 0, A]); prang(kit, X, 0.5, Z, 1, main);
      for (const e of [-1, 1]) for (let k = 0; k < 14; k++) { const t = k / 14, y = 0.5 + t * 5, r = 2.95 - t * 1.85; box(X, y, Z + e * r, 0.62, 0.38, 0.32, WHITE); box(X + e * r, y, Z, 0.32, 0.38, 0.62, WHITE); }
      for (const e of [-1, 1]) for (const s of [-1, 1]) { beam([X + s * 0.38, 0.9, Z + e * 3.1], [X + s * 0.38, 5.9, Z + e * 1.12], 0.1, V); beam([X + e * 3.1, 0.9, Z + s * 0.38], [X + e * 1.12, 5.9, Z + s * 0.38], 0.1, V); }
      for (const [y, r] of [[2, 2.3], [3.7, 1.7], [5.5, 1.1]]) for (let k = 0; k < 4; k++) for (let j = -3; j <= 3; j++) { if (!j) continue; const a = (j / 3) * r * 0.62, [px, pz] = [[a, r], [r, a], [a, -r], [-r, a]][k]; box(X + px, y, Z + pz, 0.13, 0.34, 0.13, j % 2 ? Y : R); }   // the row of figures that carries each terrace
      for (let k = 0; k < 4; k++) { const [dx, dz] = [[0, 1], [1, 0], [0, -1], [-1, 0]][k], N = 0.82; box(X + dx * N, 7.5, Z + dz * N, 0.5, 0.9, 0.5, A); box(X + dx * (N + 0.24), 7.6, Z + dz * (N + 0.24), dx ? 0.05 : 0.26, 0.55, dz ? 0.05 : 0.26, '#3f7f6d'); prang(kit, X + dx * N, 8.4, Z + dz * N, 0.3, [[0, 1, Y], [0.7, 0.7, A], [1.6, 0.5, R], [2.5, 0, A]]); }
      const fork = (x, y, z, s) => { beam([x, y, z], [x, y + 1.3 * s, z], 0.09 * s, GOLD); for (const [q, u] of [[0.2, 0.85], [0.32, 0.5]]) for (const e of [-1, 1]) { beam([x, y + (u - 0.35) * s, z], [x + e * q * s, y + u * s, z], 0.05 * s, GOLD); beam([x + e * q * s, y + u * s, z], [x + e * q * 0.9 * s, y + (u + 0.3) * s, z], 0.05 * s, GOLD); } }; fork(X, 13.1, Z, 1);
      const small = [[0, 1, A]]; step(small, 0, 1, 1.1, 0.72, 3, [V, R, B]); small.push([1.1, 0.55, WHITE]); step(small, 1.1, 0.52, 4, 0.4, 7, [B, R, V]); step(small, 4, 0.4, 4.7, 0.18, 2, [Y, B]); small.push([5, 0, A]);
      for (const a of [-1, 1]) for (const b of [-1, 1]) { prang(kit, X + a * 3.05, 0.5, Z + b * 3.05, 1, small); fork(X + a * 3.05, 5.4, Z + b * 3.05, 0.6); }
      const sx = X + 0.4, sz = Z + 6.3; box(sx, 0.05, sz, 2, 0.2, 1.6, WHITE); for (const a of [-0.75, 0.75]) for (const b of [-0.6, 0, 0.6]) box(sx + a, 0.25, sz + b, 0.1, 0.8, 0.1, WHITE); temple(kit, sx, 1.05, sz, 2.1, 1.7, 0.75, LEAF, TILE); temple(kit, sx, 1.4, sz, 1.5, 1.1, 0.8, LEAF, TILE); }
    // the Giant Swing: two red teak masts on a white base with a carved beam on top
    { const X = -28.6, Z = -8, R = '#b8261c', y = 0.05; lathe(kit, X, y, Z, [[0, 1.9], [0.22, 1.9], [0.22, 1.6], [0.45, 1.6], [0.45, 0]], WHITE, -1, 28);
      for (const e of [-1, 1]) { beam([X + e * 0.95, 0.4, Z], [X + e * 0.62, 6.2, Z], 0.27, R); for (const s of [-1, 1]) beam([X + e * 1, 0.4, Z + s * 0.55], [X + e * 0.8, 2.7, Z + s * 0.08], 0.17, R); box(X + e * 0.95, 0.45, Z, 0.42, 0.3, 0.42, GOLD); }
      box(X, 5.35, Z, 1.6, 0.16, 0.22, R); box(X, 5.95, Z, 2, 0.2, 0.26, R); for (const e of [-1, 1]) { solid([X - e * 0.95, 6.15, Z + e * 0.1], [X + e * 0.95, 6.15, Z + e * 0.1], [X, 6.95, Z + e * 0.1], [X, 6.95, Z + e * 0.1], R, -1); beam([X + e * 1, 6.05, Z], [X + e * 1.35, 6.5, Z], 0.12, R); beam([X + e * 0.95, 6.2, Z], [X, 6.98, Z], 0.1, GOLD); } beam([X, 6.9, Z], [X, 7.5, Z], 0.08, GOLD); }
    // the pixel tower of Sathorn: a square glass shaft with a ribbon of missing cubes that climbs around it, 314 m drawn as 22
    { const X = 27.8, Z = -9.4, N = 7, U = 0.5, L = 44, keep = [], D = '#6f9cb8', K = '#f3dfb4';
      for (let l = 0; l < L; l++) { const t = l / L, at = (t * 6 + 3.1) % 4, slab = []; for (let a = 0; a < N; a++) for (let b = 0; b < N; b++) { const ring = Math.min(a, b, N - 1 - a, N - 1 - b), dx = a - 3, dz = b - 3; let q = dz === 3 && ring === 0 ? (a + 0.5) / N : dx === 3 && ring === 0 ? 1 + (N - b - 0.5) / N : dz === -3 && ring === 0 ? 2 + (N - a - 0.5) / N : 3 + (b + 0.5) / N; if (ring) q = ((Math.atan2(dx, dz) / 1.5708 + 4.5) % 4); let far = Math.abs(q - at); far = Math.min(far, 4 - far);
          const j = rnd(); slab.push(l < 3 || ring > 1 && t < 0.93 || !(far < (ring ? 0.2 : 0.42) + (j - 0.5) * 0.4) && !(t > 0.86 && ring === 0 && j < (t - 0.86) * 5)); } keep.push(slab); }
      const has = (a, b, l) => a >= 0 && b >= 0 && a < N && b < N && l >= 0 && l < L && keep[l][a * N + b];
      for (let l = 0; l < L; l++) for (let a = 0; a < N; a++) for (let b = 0; b < N; b++) { if (!has(a, b, l)) continue; const x0 = X + (a - 3.5) * U, x1 = x0 + U, z0 = Z + (b - 3.5) * U, z1 = z0 + U, y0 = 0.9 + l * U, y1 = y0 + U, f = (o, ...p) => { const u = (Math.floor(rnd() * 8) * 2) / 16, v = (Math.floor(rnd() * 8) * 2) / 16; wall(...p, o ? K : (l + a + b) % 5 ? D : '#86b0c8', -1, [u, v, u + 0.125, v + 0.125]); };
        if (!has(a, b + 1, l)) f(b < N - 1, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]); if (!has(a + 1, b, l)) f(a < N - 1, [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]); if (!has(a, b - 1, l)) f(b > 0, [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]); if (!has(a - 1, b, l)) f(a > 0, [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]);
        if (!has(a, b, l + 1)) solid([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], '#eef0ea', -1); if (l && !has(a, b, l - 1)) solid([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], '#cdbb95', -1); }
      box(X, 0.05, Z, 5.4, 0.85, 5, '#d9d3c6'); box(X, 0.5, Z, 5.45, 0.16, 5.05, '#6d7f88'); beacon(X, 0.9 + L * U + 0.3, Z); }
    // a royal style temple: white walls, three layers of tiled roof, a golden bell stupa and a tiled spire
    { const X = 27.5, Z = 1.6, W = '#fbf6ea';
      for (const [x, z, w, d] of [[X + 0.3, Z + 5.2, 7.4, 0.25], [X - 3.4, Z + 0.6, 0.25, 9.4], [X + 4, Z + 0.6, 0.25, 9.4]]) { box(x, 0.05, z, w, 0.7, d, W); box(x, 0.75, z, w + 0.06, 0.08, d + 0.1, '#d9744a'); }
      box(X + 0.3, 0.05, Z + 5.2, 1.1, 1.1, 0.5, W); temple(kit, X + 0.3, 1.15, Z + 5.2, 1.4, 0.8, 0.8, TILE, LEAF);
      const hx = X - 0.9, hz = Z + 1.6; box(hx, 0.05, hz, 3.6, 0.35, 5.6, '#e6dcc6'); box(hx, 0.4, hz - 0.2, 2.3, 1.75, 4.2, W); for (let k = 0; k < 6; k++) for (const e of [-1, 1]) { box(hx + e * 1.55, 0.4, hz - 2.4 + k * 0.96, 0.17, 1.45, 0.17, GOLD); if (k < 5) glow([hx + e * 1.16, 0.7, hz - 1.7 + k * 0.8 + e * 0.13], [hx + e * 1.16, 0.7, hz - 1.7 + k * 0.8 - e * 0.13], [hx + e * 1.16, 1.6, hz - 1.7 + k * 0.8 - e * 0.13], [hx + e * 1.16, 1.6, hz - 1.7 + k * 0.8 + e * 0.13], '#d99a2b', -1); }
      for (const q of [-0.95, -0.35, 0.35, 0.95]) box(hx + q, 0.4, hz + 2.4, 0.17, 1.45, 0.17, GOLD); for (const q of [-0.6, 0, 0.6]) glow([hx + q - 0.16, 0.42, hz + 1.92], [hx + q + 0.16, 0.42, hz + 1.92], [hx + q + 0.16, 1.45, hz + 1.92], [hx + q - 0.16, 1.45, hz + 1.92], '#d99a2b', -1);
      temple(kit, hx, 1.85, hz, 3.7, 5.5, 1.5); temple(kit, hx, 2.3, hz - 0.1, 3, 4.5, 1.9); temple(kit, hx, 2.85, hz - 0.2, 2.3, 3.3, 2.1);
      const g = std({ color: '#efb52f', emissive: '#e08a1c' }); onMode((mode, c) => (g.emissiveIntensity = 0.12 + c.lines * 0.7));
      const pts = [[1.75, 0], [1.75, 0.35], [1.6, 0.35], [1.6, 0.7], [1.42, 0.7], [1.42, 1], [1.3, 1.1], [1.36, 1.2], [1.2, 1.35], [1.25, 1.45], [1.12, 1.6], [1, 2.1], [0.86, 2.7], [0.6, 3.1], [0.45, 3.2], [0.45, 3.5], [0.28, 3.5], [0.28, 3.75], [0.42, 3.8], [0.36, 4.1], [0.3, 4.4], [0.22, 5], [0.12, 5.8], [0.04, 6.8], [0, 7.2]].map((p) => new THREE.Vector2(...p)); add(new THREE.LatheGeometry(pts, 36), g, X + 1.7, 0.05, Z - 2).castShadow = true;
      prang(kit, X - 1.6, 0.05, Z - 2.9, 1, [[0, 1.2, W], [0.4, 1.2, W], [0.4, 0.95, W], [1.9, 0.95, '#3f7f8f'], [1.95, 1.2, GOLD], [2.35, 0.85, LEAF], [2.4, 0.95, GOLD], [2.8, 0.62, TILE], [2.85, 0.7, GOLD], [3.25, 0.4, LEAF], [3.3, 0.45, GOLD], [3.9, 0.2, GOLD], [5.6, 0, GOLD]]); }
    // the far bank, with the Golden Mount and wooden houses on stilts by the water
    add(slab(90, 22, 3, 0.5), bank, 0, -1.2, -48);
    kit.resize(0.74, [21, -66], [21, -43.6], () => { const X = 21, Z = -66, y = -0.7; for (const [h, r, s] of [[0, 7, 6.4], [1.5, 6, 5.3], [3, 4.9, 4.2], [4.5, 3.7, 3.2]]) { lathe(kit, X, y + h, Z, [[0, r], [1.35, s]], '#6f9a58', -1, 28); lathe(kit, X, y + h + 1.35, Z, [[0, s + 0.1], [0.25, s + 0.1], [0.25, 0]], WHITE, -1, 28); }
      for (let k = 0; k < 46; k++) { const a = rnd() * 6.283, l = Math.floor(rnd() * 3); greenTree(X + Math.cos(a) * (6.8 - l * 1.1), y + l * 1.5, Z + Math.sin(a) * (6.8 - l * 1.1), 1.4 + rnd()); }
      box(X, y + 6.1, Z, 4, 1.5, 4, WHITE); box(X, y + 7.6, Z, 4.3, 0.2, 4.3, '#d9744a'); const g = std({ color: '#efb52f', emissive: '#e08a1c' }); onMode((mode, c) => (g.emissiveIntensity = 0.12 + c.lines * 0.7)); add(new THREE.LatheGeometry([[1.7, 0], [1.7, 0.6], [1.45, 0.6], [1.35, 1.3], [1.1, 2.2], [0.6, 2.8], [0.45, 3.2], [0.35, 3.6], [0.1, 5.4], [0, 6]].map((p) => new THREE.Vector2(...p)), 28), g, X, y + 7.8, Z); });
    for (let k = 0; k < 9; k++) { const x = -14 + k * 5.6 + rnd() * 1.4, z = -36.6; if (Math.abs(x - 21) < 7.5 || x > 33) continue; box(x, -1.2, z, 0.2, 1.2, 1.8, '#6b4a35'); box(x + 1.8, -1.2, z, 0.2, 1.2, 1.8, '#6b4a35'); box(x + 0.9, 0, z, 2.6, 1.1, 2, ['#9a6a44', '#b98358', '#7f5638'][k % 3]); solid([x - 0.6, 1.1, z + 1.3], [x + 2.4, 1.1, z + 1.3], [x + 2.2, 2.5, z], [x - 0.4, 2.5, z], '#a8492e', -1); solid([x + 2.4, 1.1, z - 1.3], [x - 0.6, 1.1, z - 1.3], [x - 0.4, 2.5, z], [x + 2.2, 2.5, z], '#a8492e', -1); }
    // Rama VIII Bridge: one mast on the far bank, two rows of golden cables over the river and a single row behind the mast
    { const A = new THREE.Vector3(4, 0, -16.5), B = new THREE.Vector3(-29, 0, -44), n = new THREE.Vector3(B.z - A.z, 0, A.x - B.x).normalize(), at = (t, y, s = 0) => [A.x + (B.x - A.x) * t + n.x * s, y, A.z + (B.z - A.z) * t + n.z * s], P = 0.69, deck = 1.6, H = 15, C = '#f7f1e2', Y = '#f0b62f';
      for (const s of [-0.9, -0.45, 0, 0.45, 0.9]) beam(at(0.05, deck, s), at(0.98, deck, s), 0.5, Math.abs(s) > 0.8 ? '#e9d9a8' : '#7f8a92'); for (const t of [0.12, 0.88]) beam(at(t, -1.2), at(t, deck), 0.6, '#dfe0d6');
      for (const s of [-1, 1]) { beam(at(P, -1.2, s * 1.7), at(P, 4, s * 1.9), 0.75, C); beam(at(P, 4, s * 1.9), at(P, H * 0.6, s * 0.25), 0.7, C); } beam(at(P, H * 0.57), at(P, H, 0), 0.9, C); beam(at(P, H), at(P, H + 1.6), 0.4, Y); beacon(...at(P, H + 1.9));
      for (let k = 0; k < 14; k++) { const y = H * (0.62 + k * 0.026); for (const s of [-0.9, 0.9]) beam(at(P, y), at(P - 0.07 - k * 0.041, deck + 0.2, s), 0.1, Y); beam(at(P, y), at(P + 0.05 + k * 0.017, deck + 0.2), 0.1, Y); } }
    // long-tail boats with a raised bow and a canopy, orange river buses and a row of rice barges
    const boat = (x, z, a, len, draw, v = 1.5) => { const X = Math.cos(a), Z = -Math.sin(a), far = Math.abs(X) > 0.6 ? [(X > 0 ? 62 : -62) - x, (X > 0 ? -62 : 62) - x].map((q) => q / X) : [5, -7], end = z > 0 && X > 0.6 ? Math.min(far[0], (42 - x) / X) : far[0]; kit.sail([[x + X * far[1], z + Z * far[1] * 0.3], [x + X * end, z + Z * end * 0.3]], v, () => draw((l, y, s = 0) => [l * len, y, s])); };
    [[6, -29, 0.1], [-19, -26, 3], [25, -31.5, 0.2], [32, 24, 0.25], [-6, 25, 0.1], [44, 12, 1.2]].forEach(([x, z, a], k) => boat(x, z, a, 1.25, (p) => { const c = LONGTAIL[k % 4]; beam(p(-1.8, -0.95), p(1.3, -0.95), 0.5, '#8a5a34'); beam(p(1.3, -0.95), p(2.2, -0.45), 0.36, '#8a5a34'); beam(p(2.2, -0.45), p(2.6, 0.15), 0.2, '#8a5a34'); beam(p(2.15, -0.5), p(2.3, -0.2), 0.34, ['#f0559a', '#f3c21c', '#5fd08a'][k % 3]); for (const l of [-1.2, 0, 1]) for (const s of [-0.28, 0.28]) beam(p(l, -0.8, s), p(l, 0, s), 0.05, '#e9e2d0'); beam(p(-1.35, 0.03, -0.18), p(1.15, 0.03, -0.18), 0.32, c); beam(p(-1.35, 0.03, 0.18), p(1.15, 0.03, 0.18), 0.32, c); beam(p(-1.8, -0.7), p(-3, -1.1), 0.07, '#555b60'); }));
    for (const [x, z, a] of [[-2, -23.5, 0.05], [14, 24.5, 0.1]]) boat(x, z, a, 1.5, (p) => { beam(p(-2, -0.95), p(1.9, -0.95), 0.8, '#fbf6ea'); beam(p(1.9, -0.9), p(2.4, -0.75), 0.5, '#fbf6ea'); beam(p(-1.8, -0.6), p(1.6, -0.6), 0.5, '#4a5a66'); beam(p(-1.95, -0.22), p(1.8, -0.22), 0.85, '#f07a22'); beam(p(-2, -0.2), p(-2, 0.5), 0.05, '#e9e2d0'); beam(p(-2, 0.4), p(-2.3, 0.4), 0.2, '#f07a22'); });
    boat(9, -34, 0, 1, (p) => { for (let k = -4.7; k < 5; k += 4.7) { beam(p(k - 1.8, -0.95), p(k + 1.8, -0.95), 1.3, '#7a4a30'); beam(p(k - 1.4, -0.35), p(k + 1.2, -0.35), 1, '#5f6a62'); } }, 0.8);
  },
  trees({ rnd, quietTree, greenTree }) {
    for (let i = 0; i < 120; i++) { const x = -31.6 + rnd() * 7.8, z = -14 + rnd() * 27; if (z > 0 && z < 12.6 || Math.hypot(x + 28.6, z + 8) < 2.8) continue; (rnd() < 0.35 ? quietTree : greenTree)(x, 0.05, z, 0.9 + rnd() * 0.7); }
    for (let i = 0; i < 60; i++) { const x = 24.2 + rnd() * 7.2, z = -14.6 + rnd() * 11.4; if (Math.abs(x - 27.8) < 3 && Math.abs(z + 9.4) < 2.9) continue; (rnd() < 0.35 ? quietTree : greenTree)(x, 0.05, z, 0.8 + rnd() * 0.6); }
    for (let i = 0; i < 150; i++) { const x = -36 + rnd() * 74, z = -39.4 - rnd() * 11; if (Math.abs(x + 29 - (z + 44) * -1.22) > 5 && Math.hypot(x - 21, z + 43.6) > 6) greenTree(x, -0.75, z, 1.4 + rnd() * 1.8); }
  },
  backdrop({ THREE, far, rnd, onMode }) {                   // the endless hazy skyline, with one very tall tower and its round top
    const m = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }), all = [], g = new THREE.Group(); g.position.set(10, -4, -520); far.add(g);
    const part = (geo, x, y) => { geo.translate(x, y, 0); geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(geo.attributes.position.count * 3), 3)); g.add(new THREE.Mesh(geo, m)); all.push(geo); };
    for (let i = 0; i < 120; i++) { const x = -330 + i * 5.6 + rnd() * 4, near = Math.exp(-Math.pow((x - 60) / 80, 2)) + 0.7 * Math.exp(-Math.pow((x + 70) / 45, 2)), h = 7 + rnd() * 13 + near * rnd() * 32, w = 4 + rnd() * 5, r = rnd(); part(new THREE.BoxGeometry(w, h, 4), x, h / 2); if (r < 0.16) part(new THREE.ConeGeometry(w * 0.66, w, 4).rotateY(Math.PI / 4), x, h + w / 2); else if (r < 0.4) part(new THREE.BoxGeometry(w * 0.5, 4, 3), x, h + 2); }
    for (const [w, h, y] of [[15, 34, 17], [11, 16, 42], [8, 8, 54]]) part(new THREE.BoxGeometry(w, h, 5), 24, y); part(new THREE.CylinderGeometry(3.4, 3.4, 5, 16), 24, 60); part(new THREE.CylinderGeometry(0.4, 0.6, 11, 6), 24, 68);
    onMode((mode, c, low) => { const top = new THREE.Color(c.haze).lerp(low, 0.35), k = new THREE.Color(); for (const q of all) { const a = q.attributes.color; for (let j = 0; j < a.count; j++) { k.copy(low).lerp(top, Math.min(1, Math.max(0, q.attributes.position.getY(j) / 16))); a.setXYZ(j, k.r, k.g, k.b); } a.needsUpdate = true; } });
  },
  flat: {
    look: {
      day: { sky: ['#7cc6ee', '#dcf1f3'], orb: '#fff4c2', far: '#bccfcb', ink: '#17324a', walls: ['#fbf3df', '#f5d694', '#c4dccb', '#f2bfa8', '#c2d8e2'], win: '#2c7f8f', dim: '#00000012', ground: '#63695f', label: '#ffffff', prang: '#fffaf0', shade: '#d9c7a4', band: '#bd7f5e', gold: '#d9981f', glass: '#5f93b0', cube: '#f3dfb4', mast: '#fffaf0', plot: '#5491bc' },
      night: { sky: ['#0f205a', '#58a2c8'], orb: '#e4edff', far: '#4a516d', ink: '#eef4ff', walls: ['#2a285a', '#333a55', '#223a58', '#363c54', '#2b2a4e'], win: '#cfe6ff', dim: '#ffffff10', ground: '#171b2c', label: '#eef4ff', prang: '#ffdf9e', shade: '#d99a52', band: '#a85a3c', gold: '#ffc64a', glass: '#4f6fa6', cube: '#ffd68a', mast: '#ffe9c8', plot: '#4a63c9' },
    },
    back: (c, mode, G) => { let cab = ''; for (let k = 0; k < 11; k++) { const y = G - 112 - k * 5; cab += `M500 ${y}L${486 - k * 16} ${G - 42}M500 ${y}L${512 + k * 8} ${G - 42}`; }
      return `<circle cx="${mode === 'day' ? 408 : 420}" cy="${mode === 'day' ? 112 : 92}" r="${mode === 'day' ? 32 : 18}" fill="${c.orb}"/><path fill="none" stroke="${c.gold}" stroke-width="1.2" d="${cab}"/><g fill="none" stroke="${c.mast}"><path stroke-width="4" d="M290 ${G - 40}H606"/><path stroke-width="5" stroke-linejoin="round" d="M486 ${G}L484 ${G - 44}L500 ${G - 104}L516 ${G - 44}L514 ${G}M500 ${G - 102}V${G - 172}"/></g><path stroke="${c.gold}" stroke-width="2.4" d="M500 ${G - 172}v-10"/>`; },
    landmarks: (c, mode, G) => { const tower = (x, s) => { let band = ''; for (const [y, w] of [[10, 33], [20, 30], [34, 25], [46, 21], [60, 15.5], [72, 11.5], [88, 8], [98, 7.6], [108, 7.2], [118, 6.8], [128, 6.2], [138, 5]]) band += `M${-w} ${-y}H${w}`; return `<g transform="translate(${x} ${G}) scale(${s})"><path fill="${c.prang}" d="M-36 0l3-26h5l3-26h6l3-24h5l3-26 2-36Q-5-148 0-154 5-148 6-138l2 36 3 26h5l3 24h6l3 26h5l3 26z"/><path fill="${c.shade}" opacity=".55" d="M0-154Q5-148 6-138l2 36 3 26h5l3 24h6l3 26h5l3 26H8z"/><path stroke="${c.band}" stroke-width="1.8" d="${band}"/><path stroke="${c.shade}" stroke-width="5" d="M0 0V-70"/><path fill="none" stroke="${c.gold}" stroke-width="1.6" d="M0-153v-18M-4-168v6l4 3 4-3v-6"/></g>`; };
      let cubes = ''; const bite = [0, 2, 1, 3, 1, 2, 0, 1]; for (let r = 0; r < 26; r++) { const at = 6 - ((r * 0.4 + 1.5) % 7.6), n = 0.7 + bite[r % 8] * 0.3; for (let k = 0; k < 5; k++) if (Math.abs(k - at) < n) cubes += `M${-17.5 + k * 7} ${-(r * 7.6).toFixed(1)}h7v-7.600h-7z`; }
      return tower(222, 0.52) + tower(302, 0.52) + tower(262, 1.12) + `<g transform="translate(664 ${G})"><path fill="${c.glass}" d="M-17.500 0V-198h7v-8h7v8h7v-15h7v8h7V0z"/><path fill="${c.cube}" d="${cubes}"/><path fill="#000" opacity=".12" d="M7 0V-206h10.500V0z"/></g>`; },
    line: { body: '#f4f6f7', stripe: '#0b8272', glass: '#26333f' },
  },
};
