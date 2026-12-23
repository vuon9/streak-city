// Los Angeles: City Hall, a pleasure pier with a big wheel, a space age arch restaurant, Griffith Observatory and the San Gabriel Mountains.
// Seen from the south, as on a map: the ocean and the pier are on the left (west), City Hall is on the right (east), the hills are behind (north).
// The Hollywood Sign is left out on purpose: the Hollywood Chamber of Commerce claims trademark rights over its likeness.
import { basin, court, flats, gable, hedge, hip, lit, palm, parasol, path, pavilion, piers, podium, rock, row, sash, slabs, stall, stools, strips, tree, water } from '../parts.js';
const STUCCO = ['#fbf3e3', '#f6dcb8', '#f3c9a4', '#fffaf0', '#f0b48c', '#e9e2cc', '#f7e6a8'], DINGBAT = ['#f4a988', '#8fcfc4', '#f7d774', '#fbf3e3', '#9fc4e0', '#f0c3b4', '#c9d9a4'], DECO = ['#f2e6cb', '#e6cfa6', '#7fb8a8', '#eadfce', '#d8a57e'], TILE = ['#c65a34', '#b84c2c', '#d26d3e'];
const TAU = Math.PI * 2;
// walls (with windows) around a floor plan; points go front left, front right, back right, back left
function prism(k, P, y0, y1, col, i, plain) {
  const v = Math.max(2, Math.round((y1 - y0) / 0.21 / 2) * 2);
  P.forEach((p, j) => { const q = P[(j + 1) % P.length], n = Math.max(2, Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / 0.17 / 2) * 2), u = Math.floor(k.rnd() * 8) * 2; (plain ? k.solid : k.wall)([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], col, i, plain ? undefined : [u / 16, 0, (u + n) / 16, v / 16]); });
  lid(k, P, y1, plain ? col : '#cfc6b8', i);
}
function lid(k, P, y, col, i) { const c = [P.reduce((a, p) => a + p[0], 0) / P.length, y, P.reduce((a, p) => a + p[1], 0) / P.length]; P.forEach((p, j) => { const q = P[(j + 1) % P.length]; k.solid([p[0], y, p[1]], [q[0], y, q[1]], c, c, col, i); }); }
const cut = (x, z, a, b, c) => [[x - a + c, z + b], [x + a - c, z + b], [x + a, z + b - c], [x + a, z - b + c], [x + a - c, z - b], [x - a + c, z - b], [x - a, z - b + c], [x - a, z + b - c]];   // a rectangle with cut corners
function helipad(k, x, y, z, r, i) {                         // for decades every tall roof here had to carry one
  const at = (a, q) => [x + Math.cos(a) * q, y, z + Math.sin(a) * q], N = 16;
  for (let j = 0; j < N; j++) { const a = (j / N) * TAU, b = ((j + 1) / N) * TAU; k.solid(at(b, r), at(a, r), at(a, r * 0.8), at(b, r * 0.8), '#ffffff', i); }
  for (const [dx, w, d] of [[-0.3, 0.14, 0.9], [0.3, 0.14, 0.9], [0, 0.5, 0.14]]) k.box(x + dx * r, y, z, w * r, 0.012, d * r, '#ffffff', i);
}
// the tall thin Mexican fan palm: a bare trunk, a skirt of dry leaves and a small round crown
function fanPalm({ beam, solid }, x, y, z, h, turn, i = -1) {
  const X = x + Math.cos(turn) * h * 0.05, Z = z + Math.sin(turn) * h * 0.05, T = y + h, s = 0.5 + h * 0.05;
  beam([x, y, z], [X, T, Z], 0.08, '#8d7358', i); beam([X, T - 0.42 * s, Z], [X, T, Z], 0.18 * s, '#a98a5c', i);
  for (let k = 0; k < 11; k++) { const a = turn + k * 2.4, up = 0.75 - (k / 10) * 1.15, c = Math.cos(a), d = Math.sin(a), L = 0.78 * s, w = 0.24 * s, P = (r, q, e) => [X + c * r - d * q, T + r * up + e, Z + d * r + c * q]; solid(P(0, 0, 0), P(L * 0.7, -w, 0), P(L, 0, -0.1 * s), P(L * 0.7, w, 0), ['#4f8a48', '#6aa352', '#3f7741'][k % 3], i); }
}
export default {
  id: 'los-angeles', city: 'Los Angeles', country: 'United States',
  signFont: '"Fugaz One",sans-serif', fontUrl: 'https://fonts.googleapis.com/css2?family=Fugaz+One&display=swap', fontSample: 'Jan Blvd COMMIT TACOS MERGE DONUTS PUSH MOTEL SURF DINER',
  streetName: (name) => `${name} Blvd`,
  quiet: 'Jacaranda', quietLine: 'Quiet days grow a jacaranda.',
  modelNames: { house: 'Spanish bungalow', shop: 'Dingbat apartments', office: 'Deco offices', round: 'Boulevard condos', twin: 'Helipad twins', cocoon: 'Granite tower', sky: 'Sail top tower' },
  // winter rain, snow on the mountains, poppies, bougainvillea, jacaranda, June gloom, surf, late sun, dry hills, Santa Ana wind, sage, clear nights
  monthColors: ['#3f7fc4', '#a3d0e8', '#f58a1f', '#d9368b', '#8a63c9', '#8c9dad', '#12a8a5', '#f8c030', '#c98d4e', '#cf3a27', '#6f9a52', '#2b5480'], darkText: [1, 7],
  look: {
    day: { top: '#2b8fe2', low: '#e0eefa', water: '#2f8fb0', land: '#efd9a8', road: '#74797f', plot: '#ccd8e0', park: '#93b05c', sun: '#fffaf0', sunI: 2.7, hemi: 1.45, win: 0, neon: 0.85, hemiSky: '#ffffff', hemiGround: '#a5b9c7', glow: '#000000', quiet: '#a07fdc', trees: '#5c8a4a', basin: '#bfb884', hill: '#a89a5c', shade: '#7f8450', peak: '#8d9fc0', snow: '#ffffff', roofs: 1, stone: '#fff8ea', copper: '#5a8f80' },
    night: { top: '#15194e', low: '#8890e8', water: '#33356b', land: '#6e7387', road: '#383e55', plot: '#6c7287', park: '#4d6a5c', sun: '#a9bcff', sunI: 1.4, hemi: 1.25, win: 1.25, neon: 1.5, hemiSky: '#98a6dd', hemiGround: '#495275', glow: '#1d2234', quiet: '#a274dc', trees: '#3f6d55', basin: '#484d64', hill: '#3e445e', shade: '#3a2850', peak: '#505a80', snow: '#b0bbe9', roofs: 0.62, stone: '#ffe2b0', copper: '#4b7a86' },
  },
  paint: STUCCO, roofs: TILE, offices: DECO,
  signs: [['COMMIT', '#d8342a', '#fff'], ['TACOS', '#ffc928', '#b3261a'], ['MERGE', '#0f8f86', '#fff'], ['DONUTS', '#f07fae', '#fff'], ['PUSH', '#2360b0', '#fff'], ['MOTEL', '#fff4dc', '#d8342a'], ['SURF', '#19a9c9', '#fff'], ['DINER', '#f27a24', '#fff']],
  line: { body: '#eef0f0', stripe: '#f0a81c' },
  density: 2252,                                          // people per km2, sets how crowded the pavements are
  street: { blocks: { car: 3.4, van: 0.5, bus: 0.25, taxi: 0.2, bicycle: 0.5 }, ring: { car: 13, van: 2, bus: 2 }, people: { person: 9 }, paint: { bus: ['#f07a22', '#d8342a'], taxi: ['#f4c430', '#2f9a6b'], car: ['#f4f4f0', '#2d3440', '#b9c0c6', '#c8372d', '#2f66a8', '#e9e2d0', '#58b8b0'] } },
  beach: true,
  models: {
    // stucco walls, a low red tile roof, an arched door and a chimney
    house({ box, block, solid, rnd, pick }, x, y, z, W, h, i) {
      const col = pick(STUCCO), c = pick(TILE), side = rnd() < 0.5 ? -1 : 1, w = 0.94, d = 0.78, e = h * 0.7, Y = y + e, f = z - 0.06 + d / 2, X = x + side * 0.24;
      block(x, y, z - 0.06, w, e, d, col, i);
      const a = w / 2 + 0.05, b = d / 2 + 0.05, Z = z - 0.06, r = y + h * 0.95;
      solid([x - a, Y, Z + b], [x + a, Y, Z + b], [x + a, r, Z], [x - a, r, Z], c, i); solid([x + a, Y, Z - b], [x - a, Y, Z - b], [x - a, r, Z], [x + a, r, Z], c, i); for (const q of [-1, 1]) solid([x + q * w / 2, Y, Z + b], [x + q * w / 2, Y, Z - b], [x + q * w / 2, r, Z], [x + q * w / 2, r, Z], col, i);
      const p = e * 0.92, g = e * 1.12; box(X, y, f + 0.05, 0.4, p, 0.14, col, i); solid([X - 0.25, y + p, f + 0.14], [X + 0.25, y + p, f + 0.14], [X, y + g + 0.05, f + 0.14], [X, y + g + 0.05, f + 0.14], col, i);
      for (const q of [-1, 1]) solid([X + q * 0.27, y + p - 0.02, f + 0.16], [X + q * 0.27, y + p - 0.02, f - 0.16], [X, y + g + 0.07, f - 0.16], [X, y + g + 0.07, f + 0.16], c, i);
      const D = Math.min(0.34, p * 0.6); box(X, y, f + 0.12, 0.17, D, 0.012, '#5b3524', i); for (let s = 0; s < 6; s++) { const m = (t) => [X + Math.cos(t) * 0.085, y + D + Math.sin(t) * 0.085, f + 0.127]; solid(m((s / 6) * Math.PI), m(((s + 1) / 6) * Math.PI), [X, y + D, f + 0.127], [X, y + D, f + 0.127], '#5b3524', i); }
      box(x - side * 0.28, Y, z - 0.18, 0.13, h - e, 0.13, col, i);
    },
    // a stucco box on thin posts over the parking places, with a starburst on the blank front
    shop({ box, block, beam, sign, rnd, pick }, x, y, z, W, h, i) {
      const col = pick(DINGBAT), trim = pick(['#ffffff', '#2f7f86', '#d8552f', '#3b4a58']), w = 1.0, d = 0.96, p = 0.4, H = h - p, f = z + d / 2, side = rnd() < 0.5 ? -1 : 1;
      box(x, y, z - 0.3, w * 0.96, p, 0.34, '#6d6259', i); for (const q of [-0.46, -0.15, 0.15, 0.46]) box(x + q, y, f - 0.05, 0.045, p, 0.045, '#ffffff', i);
      for (const q of [-0.3, 0.3]) if (rnd() < 0.7) { const c = pick(['#d8342a', '#2f66a8', '#f4f4f0', '#58b8b0']); box(x + q, y + 0.05, z + 0.17, 0.2, 0.11, 0.46, c, i); box(x + q, y + 0.16, z + 0.13, 0.18, 0.08, 0.24, '#4b5d6b', i); }
      block(x, y + p, z, w, H - 0.07, d, col, i); box(x, y + p - 0.03, z, w + 0.05, 0.07, d + 0.05, trim, i); box(x, y + h - 0.07, z, w + 0.08, 0.07, d + 0.08, trim, i);
      // the blank panel that carries the starburst and the sign
      const P = x - side * 0.2, b = y + p + 0.04, t = y + h - 0.07; box(P, b, f, 0.5, t - b, 0.03, trim === '#ffffff' ? '#fff6e2' : '#ffffff', i);
      const S = Math.min(1.6, (t - b) * 0.72), q = S * 0.25, Y = t - 0.08; sign([P - q / 2, Y - S, f + 0.05], [P + q / 2, Y - S, f + 0.05], [P + q / 2, Y, f + 0.05], [P - q / 2, Y, f + 0.05], Math.floor(rnd() * 8), i);
      if (t - b - S > 0.55) for (let a = 0; a < 4; a++) { const c = Math.cos(a * 0.785) * 0.17, s = Math.sin(a * 0.785) * 0.17, m = Y - S - 0.24; beam([P - c, m - s, f + 0.03], [P + c, m + s, f + 0.03], 0.025, '#e0a020', i); }
      box(x + 0.2, y + h, z - 0.2, 0.26, 0.12, 0.26, '#a9b0b4', i);
    },
    // a terracotta office block of the 1920s: strong upright piers, a stepped top and a coloured crown
    office({ box, block, mast, rnd, pick }, x, y, z, W, h, i) {
      const c = pick(DECO), teal = c === '#7fb8a8', edge = teal ? '#d9a83c' : pick(['#4f9c90', '#c9743e', '#d9a83c']), w = 0.9, a = h * 0.8, b = h * 0.93, pier = teal ? '#97cabb' : '#fff6e2';
      box(x, y, z, 1.04, 0.34, 1.04, '#5f5148', i); box(x, y + 0.34, z, 1.06, 0.08, 1.06, edge, i);
      block(x, y + 0.42, z, w, a - 0.42, w, c, i); block(x, y + a, z, w * 0.72, b - a, w * 0.72, c, i); box(x, y + b, z, w * 0.42, h - b, w * 0.42, edge, i);
      for (const q of [-1, -0.34, 0.34, 1]) { const o = q * (w / 2 - 0.05), t = a + (Math.abs(q) < 0.5 ? 0.24 : 0.1); for (const s of [-1, 1]) { box(x + o, y + 0.42, z + s * (w / 2 + 0.01), 0.1, t - 0.42, 0.08, pier, i); box(x + s * (w / 2 + 0.01), y + 0.42, z + o, 0.08, t - 0.42, 0.1, pier, i); } }
      box(x, y + a, z, w - 0.04, 0.04, w - 0.04, edge, i); box(x, y + b, z, w * 0.78, 0.05, w * 0.78, edge, i); if (h > 8) mast(x, y + h, z, 0.7, i);
    },
    // 25+: a white apartment tower from the west side, with rows of round balconies, bronze glass and a penthouse garden
    round(k, x, y, z, W, h, i) {
      const n = Math.max(2, Math.round(W / 0.55)), w = W * 0.92, s = w / n, base = Math.min(0.55, h * 0.12), pent = Math.min(0.5, h * 0.1), top = h - pent, F = Math.max(3, Math.round((top - base) / 0.42)), e = (top - base) / F, f = z + 0.24;
      k.box(x, y, z, W, base - 0.07, 1.0, '#7a5a42', i); k.glow([x - W * 0.42, y + 0.06, z + 0.51], [x + W * 0.42, y + 0.06, z + 0.51], [x + W * 0.42, y + base - 0.14, z + 0.51], [x - W * 0.42, y + base - 0.14, z + 0.51], '#ffd694', i); k.box(x, y + base - 0.07, z, W + 0.02, 0.07, 1.08, '#fffaf0', i);
      k.block(x, y + base, z - 0.1, w, top - base, 0.68, '#efe4d0', i);
      for (let c = 0; c < n; c++) { const X = x - w / 2 + s * (c + 0.5), r = s * 0.42; k.box(X, y + base, f, s * 0.72, top - base, 0.03, '#8a6a4a', i);
        for (let j = 0; j < F; j++) { const Y = y + base + j * e, N = 7, at = (a, q) => [X + Math.cos(a) * r, Y + q, f + Math.sin(a) * 0.29]; if (k.rnd() < 0.3) k.glow([X - s * 0.3, Y + 0.16, f + 0.022], [X + s * 0.3, Y + 0.16, f + 0.022], [X + s * 0.3, Y + e * 0.95, f + 0.022], [X - s * 0.3, Y + e * 0.95, f + 0.022], '#e8b878', i);
          for (let a = 0; a < N; a++) { const A = (a / N) * Math.PI, B = ((a + 1) / N) * Math.PI; k.solid(at(B, 0), at(A, 0), at(A, 0.16), at(B, 0.16), '#fffdf6', i); k.solid(at(A, 0.13), at(B, 0.13), [X, Y + 0.13, f], [X, Y + 0.13, f], '#e6d9c2', i); } } }
      for (let c = 0; c <= n; c++) k.box(x - w / 2 + s * c, y + base, f, 0.07, top - base, 0.1, '#fffdf6', i);
      k.box(x, y + top, z - 0.04, w + 0.06, 0.07, 0.9, '#fffdf6', i); k.box(x, y + top + 0.07, z - 0.14, w * 0.66, pent - 0.13, 0.42, '#8a6a4a', i); k.box(x, y + h - 0.06, z - 0.12, w * 0.8, 0.06, 0.62, '#fffdf6', i);
      for (let c = 0; c < n * 2; c++) k.box(x - w * 0.44 + (w * 0.88 * c) / (n * 2 - 1), y + top + 0.07, z + 0.3, 0.13, 0.12 + (c % 3) * 0.05, 0.12, c % 2 ? '#6aa352' : '#4f8a48', i);
    },
    // 50+: two bank towers of the 1970s with cut corners, bronze glass, pale fins and a helipad each
    twin(k, x, y, z, W, h, i) {
      const w = Math.min(0.45 * W, 1.3), o = W / 2 - w / 2, pod = Math.min(0.9, h * 0.1), d = 0.46;
      k.block(x, y, z, W, pod, 1.06, '#d9c7ab', i); k.box(x, y + pod, z, W, 0.05, 1.08, '#fff6e2', i);
      for (const q of [-1, 1]) { const X = x + q * o, H = q < 0 ? h : h * 0.88, a = w / 2, c = Math.min(0.13, w * 0.25), y0 = y + pod + 0.05, y1 = y + H - 0.42;
        prism(k, cut(X, z, a, d, c), y0, y1, '#b98d68', i);
        const n = Math.max(2, Math.round((w - 2 * c) / 0.16)); for (let j = 0; j <= n; j++) for (const s of [-1, 1]) k.box(X - a + c + ((w - 2 * c) * j) / n, y0, z + s * (d + 0.005), 0.035, y1 - y0, 0.05, '#f3e3c8', i); for (let j = 0; j <= 4; j++) for (const s of [-1, 1]) k.box(X + s * (a + 0.005), y0, z - d + c + ((2 * d - 2 * c) * j) / 4, 0.05, y1 - y0, 0.035, '#f3e3c8', i);
        prism(k, cut(X, z, a + 0.02, d + 0.02, c), y1, y + H - 0.12, '#6b4a38', i, true); const r = Math.min(a * 0.9, 0.42); k.box(X, y + H - 0.12, z, r * 2.1, 0.1, r * 2.1, '#7d8288', i); helipad(k, X, y + H - 0.015, z, r, i); k.beacon(X + a - 0.08, y + H + 0.08, z + d - 0.1); }
    },
    // 100+: two sharp-edged blades of red granite and dark glass that slide past each other, flat on top
    cocoon(k, x, y, z, W, h, i) {
      const pod = Math.min(0.6, h * 0.07), a = W / 2 - 0.03, y0 = y + pod;
      k.box(x, y, z, W, pod - 0.05, 1.06, '#9c6a5c', i); k.glow([x - a * 0.86, y + 0.06, z + 0.54], [x + a * 0.86, y + 0.06, z + 0.54], [x + a * 0.86, y + pod - 0.14, z + 0.54], [x - a * 0.86, y + pod - 0.14, z + 0.54], '#ffd694', i); k.box(x, y + pod - 0.05, z, W + 0.02, 0.05, 1.08, '#e8c9ac', i);
      const blades = [[[[x - a, z + 0.1], [x + a * 0.62, z + 0.5], [x + a * 0.5, z + 0.02], [x - a * 0.86, z - 0.12]], h], [[[x - a * 0.62, z - 0.02], [x + a * 0.86, z + 0.1], [x + a, z - 0.14], [x - a * 0.5, z - 0.5]], h * 0.88]];
      blades.forEach(([P, H], b) => { const y1 = y + H - 0.3, F = Math.max(5, Math.round((y1 - y0) / 0.42)), e = (y1 - y0) / F, m = [x, z], grow = (g) => P.map((p) => [m[0] + (p[0] - m[0]) * g, m[1] + (p[1] - m[1]) * g]), O = grow(1.012);
        prism(k, P, y0, y1, b ? '#b98a7c' : '#cfa494', i); O.forEach((p, j) => { const q = O[(j + 1) % 4]; for (let f = 0; f < F; f++) { const Y = y0 + f * e; k.solid([p[0], Y + e * 0.3, p[1]], [q[0], Y + e * 0.3, q[1]], [q[0], Y + e * 0.72, q[1]], [p[0], Y + e * 0.72, p[1]], b ? '#46586a' : '#536a7e', i); if (j === 0) for (let t = 0; t < 8; t++) if (k.rnd() < 0.22) { const L = (u, Q) => [p[0] + (q[0] - p[0]) * u, Q, p[1] + (q[1] - p[1]) * u + 0.012]; k.glow(L(t / 8, Y + e * 0.32), L((t + 1) / 8, Y + e * 0.32), L((t + 1) / 8, Y + e * 0.7), L(t / 8, Y + e * 0.7), '#7f98a8', i); } } });
        for (const p of [P[0], P[1]]) k.beam([p[0], y0, p[1]], [p[0], y1, p[1]], 0.05, '#f0d3b8', i); prism(k, O, y1, y + H, '#9c6a5c', i, true); });
      if (W > 1.5) helipad(k, x - a * 0.12, y + h + 0.012, z + 0.13, 0.2, i); k.beacon(x + a * 0.55, y + h + 0.1, z + 0.4);
    },
    // 200+: the new generation, blue glass with a bowed front, a glass sail on the roof, light lines and a spire
    sky(k, x, y, z, W, h, i) {
      const N = 12, a = W / 2 - 0.05, pod = Math.min(0.8, h * 0.07), y0 = y + pod + 0.05, body = y + h * 0.78, bow = (e) => z + 0.28 + 0.22 * (1 - e * e), X = (u) => x - a + 2 * a * u, sail = (u) => body + h * (0.02 + 0.12 * Math.sin(Math.min(1, u * 1.15) * 1.5708) ** 1.6), v = Math.max(4, Math.round((body - y0) / 0.21 / 2) * 2), cells = Math.max(6, Math.round((W * 1.1) / 0.17 / 2) * 2);
      k.block(x, y, z, W, pod, 1.08, '#eadcc6', i); k.box(x, y + pod, z, W, 0.05, 1.08, '#ffffff', i); k.box(x - a * 0.4, y + pod + 0.05, z + 0.5, a * 0.8, 0.02, 0.08, '#2cc3d6', i);
      for (let j = 0; j < N; j++) { const u = j / N, t = (j + 1) / N, p = bow(u * 2 - 1), q = bow(t * 2 - 1); k.wall([X(u), y0, p], [X(t), y0, q], [X(t), body, q], [X(u), body, p], '#7db4d6', i, [(u * cells) / 16, 0, (t * cells) / 16, v / 16]); k.solid([X(u), body, p], [X(t), body, q], [X(t), body, z - 0.42], [X(u), body, z - 0.42], '#c9d6dc', i);
        k.solid([X(u), body, p - 0.03], [X(t), body, q - 0.03], [X(t), sail(t), q - 0.12], [X(u), sail(u), p - 0.12], j % 2 ? '#b9dcee' : '#a7d0e6', i); k.beam([X(u), sail(u), p - 0.12], [X(t), sail(t), q - 0.12], 0.07, '#ffffff', i); k.glow([X(u), sail(u) - 0.09, p - 0.085], [X(t), sail(t) - 0.09, q - 0.085], [X(t), sail(t) + 0.03, q - 0.085], [X(u), sail(u) + 0.03, p - 0.085], '#ff9ad0', i); if (j % 3 === 0) k.beam([X(u), y0, p + 0.005], [X(u), body, p + 0.005], 0.045, '#eaf4f8', i); }
      for (const [s, A, B] of [[1, z + 0.28, z - 0.42], [-1, z - 0.42, z + 0.28]]) k.wall([x + s * a, y0, A], [x + s * a, y0, B], [x + s * a, body, B], [x + s * a, body, A], '#5f98bd', i, [0, 0, 4 / 16, v / 16]); k.wall([x + a, y0, z - 0.42], [x - a, y0, z - 0.42], [x - a, body, z - 0.42], [x + a, body, z - 0.42], '#5f98bd', i, [0, 0, cells / 16, v / 16]);
      for (const s of [-1, 1]) { k.beam([x + s * a, y0, z + 0.29], [x + s * a, s > 0 ? sail(1) : body, z + 0.29 - (s > 0 ? 0.12 : 0)], 0.07, '#ffffff', i); k.glow([x + s * a - 0.03, y0, z + 0.33], [x + s * a + 0.03, y0, z + 0.33], [x + s * a + 0.03, body, z + 0.33], [x + s * a - 0.03, body, z + 0.33], '#8fe0ff', i); }
      k.box(x, body, z - 0.16, a * 1.1, h * 0.05, 0.4, '#dfe8ec', i); const S = x + a * 0.62; k.beam([S, body, z - 0.05], [S, y + h * 0.93, z - 0.05], 0.13, '#eef4f6', i); k.beam([S, y + h * 0.92, z - 0.05], [S, y + h, z - 0.05], 0.07, '#ffffff', i); k.beacon(S, y + h + 0.08, z - 0.05);
    },
  },
  // other versions of the models, they take turns from day to day
  more: {
    house: [
      (k, x, y, z, W, h, i) => {                           // a craftsman bungalow: a wide low roof, thick tapered porch posts on stone, brown and green boards
        const e = h * 0.48, c = k.pick(['#7f9a7a', '#a8805c', '#6f8a94']), X = x - 0.04; k.box(X, y, z - 0.16, 0.84, e, 0.6, c, i); for (let f = 1; f < 5; f++) k.box(X, y + (f * e) / 5, z - 0.16, 0.846, 0.008, 0.606, '#5f6f62', i); gable(k, X, y + e, z - 0.16, 1.06, 0.82, h * 0.42, '#5b4a40', c, i); k.box(X - 0.06, y, z + 0.28, 0.66, 0.06, 0.34, '#b3a38c', i); for (const q of [-0.32, 0.2]) { k.box(X + q, y, z + 0.38, 0.13, e * 0.5, 0.13, '#a39884', i); k.box(X + q, y + e * 0.5, z + 0.38, 0.08, e * 0.42, 0.08, '#f4ead6', i); } gable(k, X - 0.06, y + e * 0.9, z + 0.26, 0.76, 0.52, h * 0.27, '#5b4a40', '#f4ead6', i, true); lit(k, X + 0.02, y + 0.12, z + 0.145, 0.24, e * 0.5, 0.012, '#ffe3ae', i); k.box(X - 0.2, y + 0.06, z + 0.145, 0.12, e * 0.66, 0.012, '#6b3f2c', i); k.lawn(x, y + 0.005, z + 0.46, 1, 0.12, i); k.quietTree(x + 0.42, y, z + 0.3, 0.6); k.box(X + 0.3, y + e, z - 0.24, 0.12, h * 0.5, 0.12, '#a39884', i);
      },
      (k, x, y, z, W, h, i) => {                           // a glass house of the 1950s: a thin flat roof, stone wall, sliding glass, a blue pool
        const e = h * 0.56, Z = z - 0.18; k.box(x, y, Z, 1, 0.04, 0.68, '#d9d4c8', i); lit(k, x + 0.14, y + 0.04, Z, 0.62, e - 0.06, 0.44, '#e6f2f4', i); for (let q = 0; q < 6; q++) k.box(x - 0.17 + q * 0.125, y + 0.04, Z + 0.225, 0.02, e - 0.05, 0.02, '#3f4a4c', i); k.box(x - 0.34, y, Z + 0.02, 0.34, e + 0.05, 0.56, '#b39a80', i); for (let f = 0; f < 4; f++) k.box(x - 0.34, y + f * e * 0.25 + 0.04, Z + 0.02, 0.35, 0.012, 0.57, '#8f7a64', i); k.box(x + 0.04, y + e - 0.02, Z + 0.03, 1.04, 0.05, 0.74, '#fbf8ef', i); k.box(x + 0.24, y + e + 0.03, Z - 0.1, 0.3, h * 0.18, 0.3, '#d8a57e', i); water(k, x + 0.14, y, z + 0.34, 0.56, 0.22, i); parasol(k, x - 0.3, y, z + 0.34, '#f0a92b', i, 0.14); rock(k, x + 0.46, y, z + 0.18, 0.07, i, '#b3a38c'); for (const [a, H] of [[0.46, 0.34], [0.48, 0.24]]) k.box(x + a, y, z + 0.44 - H * 0.2, 0.05, H, 0.05, '#6f9a6a', i);
      },
    ],
    shop: [
      (k, x, y, z, W, h, i) => {                           // a diner of the space age: a roof that shoots up, big slanted glass, a tall star sign
        const e = Math.min(0.7, h * 0.36), c = k.pick(['#e2664a', '#3fa0a8', '#f0a92b']); k.box(x, y, z - 0.08, 0.96, 0.14, 0.8, '#b3a38c', i); lit(k, x, y + 0.14, z - 0.08, 0.9, e - 0.1, 0.74, '#fff0cf', i); for (let q = 0; q <= 6; q++) k.box(x - 0.45 + q * 0.15, y + 0.14, z + 0.295, 0.02, e - 0.1, 0.02, '#ffffff', i); const T = [[-0.54, 0.5], [0.0, 0.16], [0.54, 0.02]]; for (let q = 0; q < 2; q++) { const [a, u] = T[q], [b, v] = T[q + 1]; for (const t of [0, 0.06]) k.solid([x + a, y + e + u * 0.7 + t, z + 0.48], [x + b, y + e + v * 0.7 + t, z + 0.48], [x + b, y + e + v * 0.7 + t, z - 0.5], [x + a, y + e + u * 0.7 + t, z - 0.5], t ? '#fbf8ef' : c, i); k.solid([x + a, y + e + u * 0.7, z + 0.48], [x + b, y + e + v * 0.7, z + 0.48], [x + b, y + e + v * 0.7 + 0.06, z + 0.48], [x + a, y + e + u * 0.7 + 0.06, z + 0.48], c, i); } k.box(x + 0.3, y, z + 0.4, 0.07, h - 0.16, 0.07, c, i); const Y = y + h - 0.16; for (let q = 0; q < 8; q++) { const a = q * 0.785; k.beam([x + 0.3, Y, z + 0.4], [x + 0.3 + Math.cos(a) * 0.2, Y + Math.sin(a) * 0.2, z + 0.4], 0.028, q % 2 ? '#ffd35c' : '#ffffff', i); } lit(k, x + 0.3, Y - 0.06, z + 0.4, 0.12, 0.12, 0.12, '#fff0cf', i); lit(k, x + 0.3, y + h * 0.5, z + 0.445, 0.34, 0.2, 0.03, '#8fe0e6', i); k.box(x - 0.3, y, z + 0.44, 0.4, 0.1, 0.1, '#6f9a6a', i);
      },
      (k, x, y, z, W, h, i) => {                           // homes around a small court in the Spanish way: arches, tiled steps, a round tower, a fountain
        const c = k.pick(['#fbf3e3', '#f6dcb8', '#f7e0cc']), e = h * 0.76; k.box(x, y, z - 0.32, 1, e, 0.36, c, i); for (const s of [-1, 1]) { k.box(x + s * 0.36, y, z + 0.08, 0.28, e * (s > 0 ? 0.8 : 0.66), 0.5, c, i); gable(k, x + s * 0.36, y + e * (s > 0 ? 0.8 : 0.66), z + 0.08, 0.36, 0.6, 0.14, TILE[0], c, i, true); for (let f = 0; f < 2; f++) k.box(x + s * 0.36, y + 0.12 + f * e * 0.36, z + 0.335, 0.12, e * 0.2, 0.012, k.rnd() < 0.4 ? '#ffe3ae' : '#56707c', i); } gable(k, x, y + e, z - 0.32, 1.06, 0.48, 0.16, TILE[1], c, i); const m = Math.max(1, Math.round((e - 0.4) / 0.46)); for (let f = 0; f <= m; f++) for (const q of [-0.13, 0.05]) k.box(x + q, y + 0.1 + f * 0.46, z - 0.135, 0.11, 0.24, 0.012, f ? '#56707c' : '#6b3f2c', i); k.rounded(x + 0.2, y, z - 0.16, h - 0.2, 0.13, 0.13, () => 1, c, i, 1, 12); k.rounded(x + 0.2, y + h - 0.2, z - 0.16, 0.2, 0.17, 0.17, (t) => 1 - t, TILE[0], i, 1, 12); k.box(x + 0.2, y + h - 0.42, z - 0.02, 0.07, 0.13, 0.02, '#56707c', i); path(k, x, y, z + 0.24, 0.42, 0.56, i, '#d9a07e'); basin(k, x, y + 0.01, z + 0.2, 0.12, i, 8, 0.12); for (const s of [-1, 1]) k.box(x + s * 0.16, y, z + 0.44, 0.09, 0.14, 0.09, k.pick(['#d9479a', '#6f9a4a']), i); palm(k, x - 0.42, y, z + 0.44, 0.9, i);
      },
    ],
    office: [
      (k, x, y, z, W, h, i) => {                           // a streamlined block of the 1930s: round corners, speed lines, portholes, a slim tower with a light
        const n = Math.max(4, Math.round((h - 0.3) / 0.46)), H = h - 0.3, s = H / n, c = k.pick(['#fbf3e3', '#dfeee8', '#f3e2cc']), body = (Y, t, g, col) => { k.box(x, Y, z, 0.54, t, 0.84 + g * 2, col, i); for (const e of [-1, 1]) k.rounded(x + e * 0.25, Y, z, t, 0.23 + g, 0.42 + g, () => 1, col, i, 1, 14); }; body(y, H, 0, c); for (let f = 0; f < n; f++) { body(y + f * s + s * 0.3, s * 0.42, 0.008, '#5f8894'); body(y + f * s + s * 0.9, 0.05, 0.035, f % 2 ? '#3fa0a8' : '#ffffff'); if (k.rnd() < 0.6) lit(k, x + (k.rnd() - 0.5) * 0.4, y + f * s + s * 0.32, z + 0.425, 0.15, s * 0.38, 0.012, '#fff0cf', i); } lit(k, x, y + 0.04, z, 0.5, 0.26, 0.86, '#fff0cf', i); k.box(x + 0.16, y, z + 0.36, 0.18, h - 0.12, 0.2, c, i); for (let f = 0; f < 4; f++) k.rounded(x + 0.16, y + H * (0.35 + f * 0.16), z + 0.462, 0.05, 0.045, 0.004, (t) => Math.sqrt(Math.max(0.05, 1 - (t * 2 - 1) ** 2)), '#5f8894', i, 3, 10); lit(k, x + 0.16, y + h - 0.12, z + 0.36, 0.12, 0.14, 0.14, '#9be8f0', i); body(y + H, 0.05, 0.02, '#ffffff');
      },
      (k, x, y, z, W, h, i) => {                           // an old downtown block: tan brick, a carved cornice, iron stairs, an empty sign frame on the roof
        const g = 0.5, e = h - 0.34, c = k.pick(['#d8b48a', '#c99a72', '#e2c9a4']), n = Math.max(3, Math.round((e - g) / 0.44)), s = (e - g) / n; k.box(x, y, z, 0.98, g, 0.94, '#e9dfc9', i); lit(k, x, y + 0.05, z, 0.84, 0.28, 0.955, '#ffe3ae', i); k.box(x, y + g, z, 0.94, e - g, 0.88, c, i); sash(k, x, y + g, z, 0.92, e - g, 0.88, 4, n, '#5b7480', i, '#f2e6cb'); k.box(x, y + e - 0.1, z, 1.06, 0.12, 1, '#f2e6cb', i); for (let q = 0; q < 8; q++) k.box(x - 0.46 + q * 0.131, y + e - 0.18, z, 0.05, 0.08, 0.96, '#f2e6cb', i); for (let f = 0; f < n; f++) { k.box(x - 0.23, y + g + f * s + s * 0.14, z + 0.49, 0.44, 0.018, 0.1, '#3f4a4c', i); k.box(x - 0.23, y + g + f * s + s * 0.14 + 0.1, z + 0.535, 0.44, 0.012, 0.01, '#3f4a4c', i); if (f) k.beam([x - 0.4 + (f % 2) * 0.32, y + g + (f - 1) * s + s * 0.14, z + 0.5], [x - 0.08 - (f % 2) * 0.32, y + g + f * s + s * 0.14, z + 0.5], 0.024, '#3f4a4c', i); }
        for (const q of [-0.36, -0.12, 0.12, 0.36]) { k.box(x + q, y + e, z - 0.06, 0.022, 0.42, 0.022, '#5b6468', i); k.beam([x + q, y + e + 0.4, z - 0.06], [x + q, y + e, z - 0.32], 0.018, '#5b6468', i); } for (const f of [0.12, 0.38]) k.box(x, y + e + f, z - 0.06, 0.8, 0.022, 0.022, '#5b6468', i);
      },
    ],
    round: [
      (k, x, y, z, W, h, i) => row(x, W, 1.9, (X, w, q) => {   // 25+: an apartment tower of the 1960s: white screens with a pattern of holes, thin balconies, a carport on posts
        const H = h * (q % 2 ? 0.88 : 1) - 0.3, a = w - 0.12, g = 0.5, n = Math.round((H - g) / 0.4), s = (H - g) / n; for (const t of [-0.42, -0.14, 0.14, 0.42]) for (const b of [-0.36, 0.36]) k.box(X + t * a, y, z + b, 0.06, g, 0.06, '#ffffff', i); k.box(X, y, z, a * 0.5, g, 0.5, '#d8a57e', i); lit(k, X, y + 0.06, z, a * 0.4, 0.3, 0.52, '#ffe3ae', i); flats(k, X, y + g, z - 0.02, a, H - g, 0.82, i, { wall: '#fbf6ea', glass: '#76a0a8', n, rail: '#fbf6ea', balcony: 0, out: 0.1 }); for (const t of [-0.34, 0.34]) for (let f = 1; f < n; f++) { k.box(X + t * a, y + g + f * s - 0.02, z + 0.45, a * 0.3, 0.035, 0.14, '#ffffff', i); k.box(X + t * a, y + g + f * s, z + 0.515, a * 0.3, 0.11, 0.01, q % 2 ? '#f0a98a' : '#7fc4c0', i); } const m = Math.round((H - g) / 0.16); k.box(X, y + g, z + 0.4, a * 0.26, H - g, 0.03, '#d9d0bc', i); for (let f = 0; f < m; f++) for (const t of [-1, 0, 1]) if ((f + t) % 2) k.box(X + t * a * 0.08, y + g + f * 0.16, z + 0.42, a * 0.075, 0.13, 0.03, '#ffffff', i); k.box(X, y + H, z, a + 0.08, 0.06, 0.94, '#ffffff', i); k.box(X, y + H + 0.06, z - 0.08, a * 0.5, 0.22, 0.4, '#d8a57e', i); k.beacon(X, y + H + 0.35, z);
      }),
    ],
    twin: [
      (k, x, y, z, W, h, i) => {                           // 50+: two bronze glass towers with sharp slanted corners, set on a square with palms
        const w = Math.max(0.42, W * 0.4), o = W / 2 - w / 2 - 0.01, b = 0.46; path(k, x, y, z, W, 1.06, i, '#e2d8c6'); for (const s of [-1, 1]) { const X = x + s * o, H = y + (s > 0 ? h : h * 0.92), a = w / 2, P = s > 0 ? [[X - a, z + b * 0.2], [X + a, z + b], [X + a, z - b], [X - a, z - b]] : [[X - a, z + b], [X + a, z + b * 0.2], [X + a, z - b], [X - a, z - b]]; prism(k, P, y + 0.5, H, '#a88a70', i); prism(k, P, y, y + 0.5, '#5f5048', i, true); for (let f = 1; f < 7; f++) { const Y = y + 0.5 + ((H - y - 0.5) * f) / 7; for (let q = 0; q < 3; q++) k.beam([P[q][0], Y, P[q][1]], [P[q + 1][0], Y, P[q + 1][1]], 0.05, '#d9c2a4', i); } lit(k, s > 0 ? X - a : X + a, y + 0.5, z + b * 0.2, 0.04, H - y - 0.5, 0.04, '#ffe3ae', i); helipad(k, X, H, z - 0.12, Math.min(0.3, a * 0.8), i); } for (const q of W > 1.5 ? [-0.1, 0.1] : [0]) palm(k, x + q, y, z + 0.38, 0.9, i);
      },
    ],
    cocoon: [
      (k, x, y, z, W, h, i) => {                           // 100+: a new downtown home tower: glass boxes that slide out left and right, a pool on every ledge
        const w = Math.min(W, 2.7) - 0.3, p = 0.7, n = Math.max(4, Math.round((h - p) / 1.5)), s = (h - p - 0.3) / n; podium(k, x, y, z, W, p, '#e6dccb', i); for (let f = 0; f < n; f++) { const t = [-1, 1, 0, 1, -1][f % 5], X = x + t * 0.12, Y = y + p + f * s; k.block(X, Y, z, w, s - 0.08, 0.92, f % 2 ? '#7fb0c0' : '#95c0c8', i); k.box(X, Y + s - 0.09, z, w + 0.08, 0.09, 1, '#fbf8ef', i); k.box(X, Y, z, w + 0.05, 0.05, 0.97, '#fbf8ef', i); for (const q of [-0.3, 0.1, 0.36]) k.box(X + q * w, Y + 0.05, z + 0.47, 0.03, s - 0.13, 0.03, '#fbf8ef', i); if (f && t) { k.box(x + 0.0 - t * (w / 2 + 0.02), Y + 0.01, z + 0.1, 0.18, 0.03, 0.5, '#57c0d2', i); } if (f % 2) for (const q of [-0.2, 0.24]) k.box(X + q * w, Y + 0.03, z + 0.49, w * 0.22, 0.12, 0.07, '#6f9a4a', i); } k.box(x, y + h - 0.3, z, w * 0.6, 0.3, 0.6, '#e6dccb', i); lit(k, x, y + h - 0.22, z, w * 0.62, 0.1, 0.62, '#ffd9a0', i); helipad(k, x, y + h, z, 0.3, i);
      },
    ],
    garden: [
      (k, x, y, z, W, h, i) => {                           // a desert garden: tall cactus, agaves, golden barrels between pale stones
        k.box(x, y, z, 1.06, 0.03, 1.06, '#ecd9b4', i); path(k, x, y + 0.01, z + 0.2, 1.06, 0.18, i, '#d9b48c'); for (const [a, b, H] of [[-0.3, -0.2, 0.75], [0.12, -0.32, 0.95], [0.38, -0.12, 0.6]]) { k.rounded(x + a, y, z + b, H, 0.055, 0.055, (t) => 1 - Math.max(0, t - 0.85) * 4, '#5f9a6a', i, 6, 7); for (const s of [-1, 1]) { k.beam([x + a, y + H * 0.42, z + b], [x + a + s * 0.12, y + H * 0.46, z + b], 0.05, '#5f9a6a', i); k.beam([x + a + s * 0.12, y + H * 0.45, z + b], [x + a + s * 0.12, y + H * (s > 0 ? 0.78 : 0.68), z + b], 0.05, '#5f9a6a', i); } } for (const [a, b, r] of [[-0.12, 0.0, 0.08], [0.02, 0.04, 0.06], [0.28, 0.42, 0.08]]) k.rounded(x + a, y + 0.02, z + b, r * 1.6, r, r, (t) => Math.sqrt(Math.max(0.06, 1 - (t * 2 - 1) ** 2)), '#c9b84a', i, 4, 9); for (const [a, b] of [[-0.36, 0.4], [0.04, 0.42], [0.42, 0.06]]) for (let q = 0; q < 7; q++) { const g = q * 0.9; k.beam([x + a, y + 0.02, z + b], [x + a + Math.cos(g) * 0.11, y + 0.16, z + b + Math.sin(g) * 0.11], 0.03, '#8fb8a4', i); } for (const [a, b] of [[-0.46, 0.1], [0.2, -0.02], [-0.16, 0.44]]) rock(k, x + a, y + 0.02, z + b, 0.07, i, '#c9b498');
      },
      (k, x, y, z, W, h, i) => {                           // a skate park by the beach: pale bowls, ramps and a rail
        k.box(x, y, z, 1.06, 0.06, 1.06, '#d3d6d2', i); for (const [a, b, r] of [[-0.2, 0.1, 0.27], [0.22, 0.24, 0.2]]) { k.rounded(x + a, y + 0.055, z + b, 0.012, r, r * 0.9, () => 1, '#aeb6b6', i, 1, 18); k.rounded(x + a, y + 0.06, z + b, 0.012, r * 0.72, r * 0.64, () => 1, '#8f9a9c', i, 1, 16); k.rounded(x + a, y + 0.065, z + b, 0.012, r * 0.42, r * 0.36, () => 1, '#767f82', i, 1, 14); } k.solid([x - 0.3, y + 0.06, z - 0.16], [x + 0.1, y + 0.06, z - 0.16], [x + 0.1, y + 0.26, z - 0.4], [x - 0.3, y + 0.26, z - 0.4], '#c3c9c6', i); k.box(x - 0.1, y + 0.06, z - 0.45, 0.4, 0.2, 0.1, '#aeb6b6', i); k.box(x - 0.1, y + 0.1, z - 0.396, 0.36, 0.1, 0.012, k.pick(['#e2664a', '#3fa0a8']), i); k.box(x + 0.32, y + 0.14, z - 0.2, 0.3, 0.02, 0.02, '#e2664a', i); for (const q of [0.2, 0.44]) k.box(x + q, y + 0.06, z - 0.2, 0.02, 0.09, 0.02, '#e2664a', i); fanPalm(k, x + 0.44, y, z - 0.44, 1.7, 0.6, i); fanPalm(k, x - 0.46, y, z + 0.46, 1.4, 1.2, i);
      },
    ],
    pond: [
      (k, x, y, z, W, h, i) => {                           // a park lake with a high jet of water, lotus along the edge, tall palms
        k.lawn(x, y, z, 1.1, 1.1, i); k.pond(x, y, z + 0.06, 0.49, 0.4, i); k.box(x + 0.06, y + 0.04, z + 0.02, 0.03, 0.62, 0.03, '#f2fafd', i); for (let q = 0; q < 8; q++) { const a = q * 0.785; k.beam([x + 0.06, y + 0.66, z + 0.02], [x + 0.06 + Math.cos(a) * 0.16, y + 0.1, z + 0.02 + Math.sin(a) * 0.14], 0.016, '#dff0f8', i); } for (const [a, b] of [[-0.32, 0.18], [-0.2, 0.28], [-0.06, 0.34], [0.3, 0.24]]) { k.box(x + a, y + 0.045, z + b, 0.12, 0.014, 0.11, '#5f9f5a', i); if (a < 0) k.box(x + a, y + 0.06, z + b, 0.05, 0.07, 0.05, '#f0a3bf', i); } for (const [a, b, H] of [[-0.44, -0.4, 2.3], [0.1, -0.46, 1.9], [0.46, -0.36, 2.2]]) fanPalm(k, x + a, y, z + b, H, a * 5, i); k.bench(x + 0.3, y, z + 0.47, i); k.quietTree(x - 0.42, y, z + 0.46, 0.55);
      },
    ],
    tree: [
      null,
      (k, x, y, z, W, h, i) => { k.lawn(x, y, z, 1, 1, i); for (const [a, b, H] of [[-0.24, 0.1, 2.1], [0.18, -0.16, 2.5], [0.26, 0.26, 1.7]]) fanPalm(k, x + a, y, z + b, H, a * 7, i); },
      (k, x, y, z, W, h, i) => { k.lawn(x, y, z, 1, 1, i); for (const [a, b] of [[-0.22, -0.18], [0.24, -0.2], [-0.2, 0.24], [0.24, 0.22]]) { tree(k, x + a, y, z + b, 0.19, 0.6, 'round', '#5a8f42', i, 0.25); for (const [c, d, e] of [[0.13, 0.32, 0.11], [-0.06, 0.4, 0.15], [0.04, 0.28, 0.18]]) k.box(x + a + c, y + d, z + b + e, 0.045, 0.045, 0.045, '#f0932b', i); } },   // orange trees
    ],
    meadow: [
      (k, x, y, z, W, h, i) => {                           // a canyon park: dry golden grass, a winding trail, oaks and eucalyptus, picnic tables
        k.box(x, y, z, W + 0.06, 0.025, 1.1, '#cfc07a', i); const N = Math.max(4, Math.round(W / 0.35)), c = (q) => z + Math.sin(q * 0.8) * 0.16, X = (q) => x - W / 2 - 0.03 + (q / N) * (W + 0.06); for (let q = 0; q < N; q++) k.solid([X(q), y + 0.03, c(q) + 0.07], [X(q + 1), y + 0.03, c(q + 1) + 0.07], [X(q + 1), y + 0.03, c(q + 1) - 0.07], [X(q), y + 0.03, c(q) - 0.07], '#e6cfa4', i); row(x, W, 0.72, (Q, w, q) => { if (q % 3 === 1) tree(k, Q, y, z - 0.38, 0.17, 1.6, 'tall', '#8fae92', i, 0.4); else tree(k, Q, y, z - 0.36, 0.3, 0.95, 'round', '#6a8f4a', i, 0.32); if (q % 2) { k.box(Q, y + 0.1, z + 0.36, 0.26, 0.02, 0.1, '#a9784e', i); for (const s of [-0.09, 0.09]) k.box(Q, y + 0.05, z + 0.36 + s, 0.26, 0.015, 0.05, '#a9784e', i); k.box(Q, y, z + 0.36, 0.14, 0.1, 0.05, '#7a5a40', i); } else tree(k, Q, y, z + 0.4, 0.2, 0.7, 'round', '#7f9f52', i, 0.3); }); for (const q of [-0.4, 0.1, 0.42]) rock(k, x + q * W, y, z + 0.24, 0.07, i, '#c9b498');
      },
      (k, x, y, z, W, h, i) => {                           // a green lawn with a double row of fan palms
        k.lawn(x, y, z, W + 0.06, 1.1, i); path(k, x, y, z, W + 0.06, 0.2, i, '#e6dccb'); for (const b of [-0.32, 0.32]) row(x, W, 0.7, (X, w, q) => { fanPalm(k, X, y, z + b, 2 + k.rnd() * 0.6, q * 1.3, i); if (q % 2) k.bench(X + 0.3, y, z + b * 0.5, i); else k.flowers(X, y, z + b * 1.25, w * 0.6, 0.12, i); });
      },
    ],
    corner: [
      (k, x, y, z) => { k.lawn(x, y, z, 1.2, 1.2); path(k, x, y, z + 0.08, 0.94, 0.66, undefined, '#e6dccb'); stall(k, x - 0.16, y, z, k.pick(['#3fa0a8', '#e2664a']), undefined, 0.46, ['#f0932b', '#f2d14a', '#6f9a4a']); k.box(x + 0.26, y + 0.12, z + 0.16, 0.3, 0.02, 0.11, '#a9784e'); for (const s of [-0.1, 0.1]) k.box(x + 0.26, y + 0.07, z + 0.16 + s, 0.3, 0.015, 0.05, '#a9784e'); k.box(x + 0.26, y, z + 0.16, 0.16, 0.12, 0.05, '#7a5a40'); fanPalm(k, x + 0.42, y, z - 0.4, 2.3, 0.4); k.quietTree(x - 0.4, y, z - 0.38, 0.95); },   // a fruit stand and a picnic table
      null,
      (k, x, y, z) => { k.lawn(x, y, z, 1.2, 1.2); for (const [a, b, H] of [[-0.34, -0.3, 2.2], [0.1, -0.1, 2.6], [0.4, 0.24, 1.9]]) fanPalm(k, x + a, y, z + b, H, a * 5); k.quietTree(x - 0.28, y, z + 0.34, 0.7); },
    ],
  },
  kerb: {                                                  // very tall fan palms, jacarandas between them, lamps with two old glass lanterns; the beach is in front
    light: '#ffe2b0',
    lamp(k, x, y, z) { k.box(x, y, z, 0.08, 0.14, 0.08, '#6f8a84'); k.box(x, y, z, 0.035, 0.82, 0.035, '#6f8a84'); k.box(x, y + 0.76, z, 0.22, 0.025, 0.025, '#6f8a84'); for (const s of [-1, 1]) { lit(k, x + s * 0.1, y + 0.78, z, 0.075, 0.12, 0.075, '#fff0cf'); k.box(x + s * 0.1, y + 0.9, z, 0.09, 0.02, 0.09, '#6f8a84'); } },
    tree(k, x, y, z, s = 1) { const r = k.rnd(); if (r < 0.4) fanPalm(k, x, y, z, (1.9 + k.rnd() * 0.7) * s, r * 11); else if (r < 0.65) k.quietTree(x, y, z, 0.8 * s); else tree(k, x, y, z, 0.18 * s, 0.85 * s, 'round', '#6a8f4a', undefined, 0.4); },
  },
  terrain: [['slope', 6.5]],
  block: { size: [-60, 46, -30, 31], land: [] },
  tells: {     // what each model and its other versions are, for the person who walks past
    tree: ['Jacaranda', null, null, 'Orange trees'],
    meadow: [null, 'A canyon park|Dry golden grass, a winding trail, oaks and eucalyptus, picnic tables', 'A green lawn with a double row of fan palms'],
    house: ['Spanish bungalow|Stucco walls, a low red tile roof, an arched door and a chimney', 'A craftsman bungalow|A wide low roof, thick tapered porch posts on stone, brown and green boards', 'A glass house of the 1950s|A thin flat roof, stone wall, sliding glass, a blue pool'],
    garden: [null, 'A desert garden|Tall cactus, agaves, golden barrels between pale stones', 'A skate park by the beach|Pale bowls, ramps and a rail'],
    shop: ['Dingbat apartments|A stucco box on thin posts over the parking places, with a starburst on the blank front', 'A diner of the space age|A roof that shoots up, big slanted glass, a tall star sign', 'Homes around a small court in the Spanish way|Arches, tiled steps, a round tower, a fountain'],
    pond: [null, 'A park lake with a high jet of water|Lotus along the edge, tall palms'],
    office: ['Deco offices|A terracotta office block of the 1920s: strong upright piers, a stepped top and a coloured crown', 'A streamlined block of the 1930s|Round corners, speed lines, portholes, a slim tower with a light', 'An old downtown block|Tan brick, a carved cornice, iron stairs, an empty sign frame on the roof'],
    round: ['Boulevard condos|A white apartment tower from the west side, with rows of round balconies, bronze glass and a penthouse garden', 'An apartment tower of the 1960s|White screens with a pattern of holes, thin balconies, a carport on posts'],
    twin: ['Helipad twins|Two bank towers of the 1970s with cut corners, bronze glass, pale fins and a helipad each', 'Two bronze glass towers with sharp slanted corners|Set on a square with palms'],
    cocoon: ['Granite tower|Two sharp-edged blades of red granite and dark glass that slide past each other, flat on top', 'A new downtown home tower|Glass boxes that slide out left and right, a pool on every ledge'],
    sky: ['Sail top tower|The new generation, blue glass with a bowed front, a glass sail on the roof, light lines and a spire'],
  },
  secrets: [   // stories about the city, for the person who walks there
    { kind: 'plaque', sign: 'Hollywood', title: 'A sign for new houses', text: 'In 1923 the famous sign said HOLLYWOODLAND. It was an advert for new houses and was meant to stay for a year and a half. In 1978 nine donors paid for new letters.', link: 'https://en.wikipedia.org/wiki/Hollywood_Sign' },
    { kind: 'gem', sign: 'La Brea', title: 'Mammoths in the city', text: 'In the middle of Los Angeles, black tar still bubbles out of the ground. For tens of thousands of years it trapped mammoths, dire wolves and sabre-toothed cats, and people still dig them out.', link: 'https://en.wikipedia.org/wiki/La_Brea_Tar_Pits' },
    { kind: 'gem', sign: 'Griffith Observatory', title: 'The stars are for everyone', text: 'Griffith J. Griffith wanted everyone to be able to see the stars, so entry has been free since 1935. No telescope in the world has been looked through by more people.', link: 'https://en.wikipedia.org/wiki/Griffith_Observatory' },
    { kind: 'gem', sign: 'Watts Towers', title: 'One man, 33 years', text: 'Simon Rodia built these towers alone, from 1921 to 1954, with steel, broken glass, tiles and shells. The tallest is 30 metres high.', link: 'https://en.wikipedia.org/wiki/Watts_Towers' },
    { kind: 'shop', sign: 'French dip', title: 'Two places, one sandwich', text: 'A roll with roast beef that you dip into the hot broth. Cole\'s and Philippe\'s both say that they invented it, and both have been open since 1908.', link: 'https://en.wikipedia.org/wiki/French_dip' },
    { kind: 'gem', sign: 'Angels Flight', title: 'A very short railway', text: 'Since 1901 two small orange cars have carried people up and down Bunker Hill, on 91 metres of track. Their names are Olivet and Sinai.', link: 'https://en.wikipedia.org/wiki/Angels_Flight' },
    { kind: 'plaque', sign: 'El Pueblo', title: 'The first 44', text: 'Los Angeles began in 1781 with 11 families, 44 people in all. The oldest house still standing is the Avila Adobe on Olvera Street, from 1818.', link: 'https://en.wikipedia.org/wiki/Olvera_Street' },
    { kind: 'gem', sign: 'The Great Wall', title: 'History painted by the young', text: 'Along a river channel runs a painting 840 metres long. Judy Baca and more than 400 young people painted the history of California, with those whom school books often forget.', link: 'https://en.wikipedia.org/wiki/Great_Wall_of_Los_Angeles' },
    { kind: 'shop', sign: 'Korean taco', title: 'Seoul meets Mexico', text: 'Korean barbecue in a Mexican tortilla: a food truck called Kogi made this taco famous, driving through the streets of Los Angeles.', link: 'https://en.wikipedia.org/wiki/Korean_taco' },
    { kind: 'lantern', sign: 'Walk of Fame', title: 'The star on the wall', text: 'More than 2,800 stars lie in the pavement of Hollywood. Only one hangs on a wall. Muhammad Ali asked for it, so that nobody would step on the name of the prophet.', link: 'https://en.wikipedia.org/wiki/Hollywood_Walk_of_Fame' },
    { kind: 'gem', sign: 'P-22', title: 'The lion of Griffith Park', text: 'A mountain lion called P-22 crossed two huge motorways and lived in Griffith Park for about ten years. His fame helped to pay for a bridge for wild animals.', link: 'https://en.wikipedia.org/wiki/P-22' },
    { kind: 'plaque', sign: 'Venice', title: 'Canals by the Pacific', text: 'Abbot Kinney opened Venice in 1905, a seaside town with canals like in Italy. When Los Angeles took it over in 1926, most of them became streets. A few are left.', link: 'https://en.wikipedia.org/wiki/Venice,_Los_Angeles' },
  ],
  places: [{ name: 'City Hall', is: 'Tower from 1928, its concrete has sand from all 58 counties of California', at: [27.7, 21.7, -8], find: 'Los Angeles City Hall' }, { name: 'Santa Monica Pier', is: 'Pier from 1909, with a Ferris wheel that runs on sunlight', at: [-28.3, 13.5, 1.8], find: 'Santa Monica Pier' }, { name: 'Theme Building', is: 'It looks like a flying saucer that landed at the airport, from 1961', at: [27.9, 5, 4.4], find: 'Theme Building, LAX, Los Angeles' }, { name: 'Griffith Observatory', is: 'A house for looking at the stars, free for everyone since 1935', at: [26, 55.5, -503], far: true, find: 'Griffith Observatory' }],   // each gets a small pin that opens Google Maps
  landmarks(kit) {
    const { THREE, add, slab, std, scene, box, beam, glow, solid, rounded, rnd, parkMat, onMode } = kit, M = new THREE.Matrix4();
    // the mainland: beach along the coast, then the flat city up to the hills
    const basin = std({}), low = std({ color: '#ffffff' }), tiles = std({ color: '#ffffff' }), sand = std({}); onMode((mode, c) => { basin.color.set(c.basin); sand.color.set(c.land); low.color.setScalar(c.roofs); tiles.color.setScalar(c.roofs); });
    const coast = (o) => { const s = new THREE.Shape(); s.moveTo(-420, 600); s.lineTo(-420, 190 - o); s.bezierCurveTo(-220, 150 - o, -130, 60 - o, -70, 32 - o); s.bezierCurveTo(-48, 22 - o, -36, 15 - o, -26, 12 - o); s.lineTo(26, 8 - o); s.bezierCurveTo(32 + o * 0.6, 4, 32 + o * 0.6, 0, 34 + o * 0.6, -6); s.bezierCurveTo(44 + o * 0.3, -14 - o, 90, -12 - o, 420, -30 - o); s.lineTo(600, 600); return new THREE.ShapeGeometry(s, 24).rotateX(-Math.PI / 2); };
    add(coast(5), sand, 0, -0.62, 0); add(coast(0), basin, 0, -0.42, 0);
    const inland = (x, z) => (x > 37 && z < 8 && z > -400) || (z < -26 && x > -30 + (z + 26) * 0.9);
    { const spots = []; for (let r = 0; r < 34; r++) for (let c = -34; c < 60; c++) { const x = c * 4.4 + (c % 4 === 0 ? 1.2 : 0), z = 4 - r * 5.4 - (r % 3) * 0.7; if (inland(x, z) && kit.inside(x, z, 2.6) && rnd() < 0.86) spots.push([x + rnd() * 0.8, z + rnd() * 0.8, 1.7 + rnd() * 1.5, 0.7 + (rnd() < 0.1 ? 1.6 + rnd() * 2 : rnd() * 0.5), 1.5 + rnd() * 1.4]); }
      const walls = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), low, spots.length), caps = new THREE.InstancedMesh(new THREE.ConeGeometry(0.76, 1, 4).rotateY(Math.PI / 4), tiles, spots.length), C = new THREE.Color(), pale = new THREE.Color('#d9cba8');
      spots.forEach(([x, z, w, h, d], i) => { walls.setMatrixAt(i, M.makeScale(w, h, d).setPosition(x, -0.42 + h / 2, z)); walls.setColorAt(i, C.set(STUCCO[i % 7]).lerp(pale, 0.45)); caps.setMatrixAt(i, M.makeScale(w, h > 1.3 ? 0.01 : 0.5, d).setPosition(x, -0.42 + h + (h > 1.3 ? 0 : 0.25), z)); caps.setColorAt(i, C.set(['#c9825f', '#b9ab98', '#d8cbb4', '#a89c8c', '#cf9570'][(i * 7) % 5]).lerp(pale, 0.25)); }); for (const o of [walls, caps]) { o.frustumCulled = false; scene.add(o); }
      const n = 34, bush = 80, trunk = new THREE.InstancedMesh(new THREE.BoxGeometry(0.16, 1, 0.16), std({ color: '#8d7358' }), n), leaf = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.75, 0), std({ color: '#5c8a4a' }), n); for (let i = 0; i < n; i++) { let x, z; do { x = -30 + rnd() * 76; z = 2 - rnd() * 32; } while (!inland(x, z) || !kit.inside(x, z, 0.9)); const h = 3 + rnd() * 2.6; trunk.setMatrixAt(i, M.makeScale(1, h, 1).setPosition(x, h / 2 - 0.42, z)); leaf.setMatrixAt(i, M.makeScale(1, 0.62, 1).setPosition(x, h - 0.3, z)); } const shrub = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.9, 0), std({ color: '#7f9660' }), bush); for (let i = 0; i < bush; i++) { let x, z; do { x = -30 + rnd() * 76; z = 2 - rnd() * 32; } while (!inland(x, z) || !kit.inside(x, z, 1.4)); const g = 0.7 + rnd() * 0.8; shrub.setMatrixAt(i, M.makeScale(g, g * 0.8, g).setPosition(x, 0, z)); } for (const o of [trunk, leaf, shrub]) { o.frustumCulled = false; scene.add(o); } }
    // a freeway into the hills: red lights one way, white lights the other
    { const P = new THREE.CatmullRomCurve3([[48, -4], [40, -17], [26, -23], [8, -25], [-14, -32]].map(([x, z]) => new THREE.Vector3(x, 1.5, z))).getSpacedPoints(60); P.slice(1).forEach((p, j) => { const q = P[j], d = p.clone().sub(q).normalize(), n = [-d.z, d.x], at = (e, s, y) => [e.x + n[0] * s, y, e.z + n[1] * s]; solid(at(q, -2, 1.5), at(p, -2, 1.5), at(p, 2, 1.5), at(q, 2, 1.5), '#b5b0a8', -1); for (const s of [-2, 2]) solid(at(q, s, 1.1), at(p, s, 1.1), at(p, s, 1.85), at(q, s, 1.85), '#cfc9be', -1); for (const [s, c] of [[-1, '#ff4a34'], [1, '#fff0c4']]) glow(at(q, s - 0.35, 1.56), at(p, s - 0.35, 1.56), at(p, s + 0.35, 1.56), at(q, s + 0.35, 1.56), c, -1); if (j % 3 === 0) box(q.x, -0.4, q.z, 1.2, 1.8, 0.6, '#b5b0a8'); }); }

    // City Hall: a wide base, a slim shaft, a temple of columns and a stepped pyramid
    {
      const g = 0.89, fit = (p) => [27.7 + (p[0] - 27.7) * g, p[1] * g, -8 + (p[2] + 8) * g], part = (f) => (x, y, z, w, h, d, ...a) => { const q = fit([x, y, z]); f(q[0], q[1], q[2], w * g, h * g, d * g, ...a); }, box = part(kit.box), block = part(kit.block), glow = (a, b, c, d, ...e) => kit.glow(fit(a), fit(b), fit(c), fit(d), ...e), beacon = (x, y, z) => kit.beacon(...fit([x, y, z]));
      const X = 27.7, Z = -8, S = '#f4eddc', L = '#fffaf0', G = '#d9cdb6'; add(slab(9, 12.6, 3, 0.06), parkMat, X, 0, Z);
      const tier = (y, w, h, d, z = Z) => { block(X, y, z, w, h - 0.12, d, S, -1); box(X, y + h - 0.12, z, w + 0.14, 0.12, d + 0.14, L); };
      const piers = (y, h, w, d, n) => { for (let j = 0; j <= n; j++) for (const s of [-1, 1]) { box(X - w / 2 + (w * j) / n, y, Z + s * (d / 2 + 0.02), 0.16, h, 0.12, L); box(X + s * (w / 2 + 0.02), y, Z - d / 2 + (d * j) / n, 0.12, h, 0.16, L); } };
      box(X, 0.05, Z, 8.4, 0.35, 8.2, G); tier(0.4, 7.9, 2, 7.2); for (const s of [-1, 1]) block(X + s * 2.75, 2.4, Z, 1.7, 1.5, 5.4, S, -1); tier(2.4, 5.3, 2.6, 5); tier(5, 4.4, 1.1, 4.4);
      tier(6.1, 3.7, 9.4, 3.7); piers(6.1, 9.4, 3.7, 3.7, 5); for (const a of [-1, 1]) for (const b of [-1, 1]) box(X + a * 1.72, 6.1, Z + b * 1.72, 0.5, 9.9, 0.5, S);
      tier(15.5, 3.2, 1.3, 3.2); piers(15.5, 1.3, 3.2, 3.2, 4);
      box(X, 16.8, Z, 1.9, 2.5, 1.9, '#8f836f'); glow([X - 0.95, 16.8, Z + 0.96], [X + 0.95, 16.8, Z + 0.96], [X + 0.95, 19.2, Z + 0.96], [X - 0.95, 19.2, Z + 0.96], '#e0b878', -1); glow([X - 0.96, 16.8, Z - 0.95], [X - 0.96, 16.8, Z + 0.95], [X - 0.96, 19.2, Z + 0.95], [X - 0.96, 19.2, Z - 0.95], '#e0b878', -1);
      for (let j = 0; j < 7; j++) for (const s of [-1, 1]) { const o = -1.32 + j * 0.44; box(X + o, 16.8, Z + s * 1.32, 0.2, 2.4, 0.2, L); box(X + s * 1.32, 16.8, Z + o, 0.2, 2.4, 0.2, L); }
      box(X, 19.2, Z, 3.1, 0.4, 3.1, L); for (let j = 0; j < 9; j++) box(X, 19.6 + j * 0.36, Z, 2.7 - j * 0.25, 0.36, 2.7 - j * 0.25, j % 2 ? S : L); box(X, 22.8, Z, 0.5, 0.75, 0.5, G); box(X, 23.55, Z, 0.28, 0.5, 0.28, L); beacon(X, 24.3, Z);
      for (let j = 0; j < 6; j++) box(X - 1.25 + j * 0.5, 0.4, Z + 3.85, 0.17, 1.6, 0.17, L); box(X, 2, Z + 3.85, 3, 0.26, 0.5, L); for (let s = 0; s < 4; s++) box(X, 0.05, Z + 4.3 + s * 0.24, 3.4, 0.35 - s * 0.08, 0.24, G);
    }

    // the pier: a wooden deck over sand and sea, a big wheel, a yellow coaster and small rides
    {
      const back = 3.4, up = (p) => [p[0], p[1], p[2] - back], { box, beam, solid, glow } = { box: (x, y, z, ...a) => kit.box(x, y, z - back, ...a), beam: (a, b, ...c) => kit.beam(up(a), up(b), ...c), solid: (a, b, c, d, ...e) => kit.solid(up(a), up(b), up(c), up(d), ...e), glow: (a, b, c, d, ...e) => kit.glow(up(a), up(b), up(c), up(d), ...e) };
      const D = 1.35, X = -28.3, Z = 5.2, wood = ['#c39a6b', '#b58b5e', '#cfa878']; for (let x = -23.9, j = 0; x > -58; x -= 0.6, j++) box(x, D - 0.16, 3.2, 0.57, 0.16, x > -36 ? 11.6 : 8, wood[j % 3]);
      for (let x = -24.4; x > -58; x -= 2.4) for (const z of x > -36 ? [-2.2, 1.4, 5, 8.7] : [-0.4, 3.2, 6.8]) box(x, -2, z, 0.26, D + 1.86, 0.26, '#7d5f45'); for (let x = -23.9; x > -36; x -= 1.2) { box(x, D, 8.95, 0.06, 0.5, 0.06, '#ffffff'); } box(-30, D + 0.46, 8.95, 12.2, 0.07, 0.07, '#ffffff'); for (const z of [-0.7, 7.1]) box(-47, D + 0.46, z, 22, 0.07, 0.07, '#ffffff');
      box(-23.2, 0, 5.6, 1.6, 0.4, 3, wood[0]); box(-23.5, 0.4, 5.6, 1, 0.45, 3, wood[1]);
      // the wheel turns a little toward the city
      const R = 5.3, cy = D + R + 1.15, turn = 0.2, W = (a, r, s) => [X + Math.cos(a) * r * Math.cos(turn) + Math.sin(turn) * s, cy + Math.sin(a) * r, Z - Math.cos(a) * r * Math.sin(turn) + Math.cos(turn) * s], N = 20;
      for (let j = 0; j < N; j++) { const a = (j / N) * TAU, b = ((j + 1) / N) * TAU, red = j % 2;
        for (const s of [-0.36, 0.36]) { beam(W(a, R, s), W(b, R, s), 0.15, '#fffdf6'); beam(W(a, R * 0.7, s), W(b, R * 0.7, s), 0.09, '#fffdf6'); beam(W(a, 0.35, s), W(a, R, s), 0.08, red ? '#e23a2c' : '#ffc928'); } beam(W(a, R, -0.36), W(a, R, 0.36), 0.09, '#fffdf6');
        const w = 0.07, h = 0.4; glow(W(a - w * 0.13, R * 0.98, h), W(a + w * 0.13, R * 0.98, h), W(a + w * 0.9, 0.6, h), W(a - w * 0.9, 0.6, h), ['#ff5a3c', '#ffd23a', '#ff7fc0', '#5fd0ff'][j % 4], -1); glow(W(a, R - 0.1, h + 0.05), W(b, R - 0.1, h + 0.05), W(b, R + 0.1, h + 0.05), W(a, R + 0.1, h + 0.05), red ? '#ffd23a' : '#ff8a5c', -1);
        const [gx, gy, gz] = W(a, R + 0.05, 0), c = red ? '#e23a2c' : '#ffc928'; box(gx, gy - 0.75, gz, 0.62, 0.32, 0.62, c); box(gx, gy - 0.1, gz, 0.7, 0.09, 0.7, c); for (const q of [-0.26, 0.26]) box(gx + q, gy - 0.5, gz, 0.05, 0.42, 0.05, '#fffdf6'); }
      for (const s of [-0.85, 0.85]) for (const q of [-1, 1]) { const f = W(q > 0 ? 0 : Math.PI, 2.9, s * 1.35), t = W(0, 0, s * 0.8); beam([f[0], D, f[2]], t, 0.26, '#3f9fd0'); } beam(W(0, 0, -0.8), W(0, 0, 0.8), 0.6, '#e23a2c');
      // the coaster loops around behind the wheel
      const T = new THREE.CatmullRomCurve3([[-24.6, 2.2, -1.4], [-24.7, 4.6, 0.8], [-25.6, 5.8, 2.6], [-28, 3.2, 3], [-31, 2.4, 2.2], [-33.8, 4.6, 1.6], [-35, 5.4, -0.4], [-33.2, 3.4, -1.9], [-30, 2.2, -1.6], [-27.2, 3.6, -2]].map((p) => new THREE.Vector3(...p)), true), P = T.getSpacedPoints(90);
      P.slice(1).forEach((p, j) => { const q = P[j], d = p.clone().sub(q).normalize(), nx = -d.z * 0.2, nz = d.x * 0.2; for (const s of [-1, 1]) beam([q.x + nx * s, q.y, q.z + nz * s], [p.x + nx * s, p.y, p.z + nz * s], 0.1, '#ffc928'); if (j % 5 === 0) beam([q.x, D, q.z], [q.x, q.y, q.z], 0.12, '#f4f6f6'); if (j > 40 && j < 48) box(q.x, q.y + 0.08, q.z, 0.36, 0.34, 0.36, j % 2 ? '#e23a2c' : '#2f6db5'); });
      // stalls with striped roofs, and a carousel house with a pointed top
      [[-24.9, 7.6, '#58b8b0'], [-32.4, 7.8, '#f07fae'], [-34.6, 7.6, '#ffc928'], [-34.4, 4.8, '#58b8b0']].forEach(([x, z, c], j) => { box(x, D, z, 1.5, 0.9, 1.3, '#fff6e2'); for (let s = 0; s < 6; s++) { const a = x - 0.85 + s * 0.284; solid([a, D + 0.85, z + 0.95], [a + 0.284, D + 0.85, z + 0.95], [a + 0.284, D + 1.4, z], [a, D + 1.4, z], s % 2 ? '#ffffff' : c, -1); solid([a + 0.284, D + 0.85, z - 0.95], [a, D + 0.85, z - 0.95], [a, D + 1.4, z], [a + 0.284, D + 1.4, z], s % 2 ? '#ffffff' : c, -1); } glow([x - 0.6, D + 0.3, z + 0.66], [x + 0.6, D + 0.3, z + 0.66], [x + 0.6, D + 0.72, z + 0.66], [x - 0.6, D + 0.72, z + 0.66], '#ffd694', -1); });
      { const x = -44, z = 3.2, at = (j, r, y) => [x + Math.cos((j / 10) * TAU) * r, y, z + Math.sin((j / 10) * TAU) * r]; for (let j = 0; j < 10; j++) { solid(at(j + 1, 2.4, D), at(j, 2.4, D), at(j, 2.4, D + 1.7), at(j + 1, 2.4, D + 1.7), j % 2 ? '#fff6e2' : '#f3c9a4', -1); solid(at(j + 1, 2.8, D + 1.6), at(j, 2.8, D + 1.6), [x, D + 3.4, z], [x, D + 3.4, z], j % 2 ? '#ffffff' : '#e23a2c', -1); } }
    }

    // a space age restaurant: two crossing arches with a round dining room hanging between them
    {
      const X = 27.9, Z = 4.4, w = '#fffdf8'; add(slab(8.4, 8.6, 3.4, 0.05), parkMat, X, 0, Z);
      for (const t of [0.62, 0.62 + Math.PI / 2]) for (const [r, H, th] of [[4.1, 4.5, 0.32], [3.4, 3.4, 0.18]]) for (let j = 0; j < 22; j++) { const at = (u) => { const e = u * 2 - 1; return [X + Math.cos(t) * e * r, 0.05 + H * (1 - Math.pow(Math.abs(e), 2.3)), Z + Math.sin(t) * e * r]; }; beam(at(j / 22), at((j + 1) / 22), th, w); }
      rounded(X, 0.05, Z, 1.9, 0.75, 0.75, () => 1, '#e9dcc4', -1); const ring = (y, h, r, r2, c, how) => { for (let j = 0; j < 28; j++) { const p = (k, q, Y) => [X + Math.cos((k / 28) * TAU) * q, Y, Z + Math.sin((k / 28) * TAU) * q]; how(p(j + 1, r, y), p(j, r, y), p(j, r2, y + h), p(j + 1, r2, y + h), c, -1); } };
      ring(1.7, 0.35, 1.4, 2.35, w, solid); ring(2.05, 0.5, 2.3, 2.45, '#7fb4c8', solid); ring(2.12, 0.3, 2.36, 2.44, '#ffd694', glow); ring(2.55, 0.22, 2.6, 2.5, w, solid); ring(2.77, 0.35, 2.5, 0, w, solid);
    }

    // the beach: lifeguard towers, volleyball, umbrellas, a bike path and surfers
    {
      for (let x = -26; x < 27; x += 1.05) box(x, -0.01, 16.75, 1.07, 0.03, 0.34, '#d6d0c6');
      const tower = (x, z) => { const B = '#58b4dc', y = -0.1; for (const a of [-0.42, 0.42]) for (const b of [-0.36, 0.36]) box(x + a, y - 0.3, z + b, 0.08, 1.05, 0.08, '#f4f4ee'); box(x, y + 0.72, z, 1.35, 0.08, 1.15, '#f4f4ee'); box(x, y + 0.8, z - 0.08, 0.86, 0.68, 0.7, B); box(x, y + 1.02, z + 0.275, 0.7, 0.3, 0.02, '#2f4f63'); solid([x - 0.62, y + 1.44, z + 0.62], [x + 0.62, y + 1.44, z + 0.62], [x + 0.62, y + 1.62, z - 0.55], [x - 0.62, y + 1.62, z - 0.55], '#ffffff', -1); beam([x + 0.66, y + 0.74, z], [x + 2, y, z], 0.1, '#f4f4ee'); beam([x + 0.66, y + 1.02, z + 0.2], [x + 2, y + 0.3, z + 0.2], 0.04, '#f4f4ee'); box(x + 0.5, y + 1.55, z - 0.4, 0.04, 0.7, 0.04, '#f4f4ee'); box(x + 0.66, y + 2.02, z - 0.4, 0.32, 0.2, 0.02, '#ffc928'); };
      for (const x of [-15.5, 1.5, 17.5]) tower(x, 18.3);
      const cols = ['#e23a2c', '#ffc928', '#2f8fc0', '#f07fae', '#58b8b0']; for (let j = 0; j < 20; j++) { const x = -24 + j * 2.5 + rnd(), z = 17.7 + rnd() * 2.6, y = -0.08 - Math.max(0, z - 18) * 0.25; if ([-15.5, 1.5, 17.5].some((q) => x > q - 1.5 && x < q + 2.8) || (x > 6 && x < 12)) continue; beam([x, y, z], [x, y + 0.62, z], 0.05, '#ffffff'); for (let k = 0; k < 8; k++) { const p = (q) => [x + Math.cos((q / 8) * TAU) * 0.5, y + 0.5, z + Math.sin((q / 8) * TAU) * 0.5]; solid(p(k + 1), p(k), [x, y + 0.76, z], [x, y + 0.76, z], k % 2 ? '#ffffff' : cols[j % 5], -1); } box(x + 0.62, y, z + 0.1, 0.3, 0.03, 0.75, cols[(j + 2) % 5]); }
      for (const q of [7.2, 10.8]) box(q, -0.3, 18.6, 0.07, 1.1, 0.07, '#ffffff'); for (const y of [0.45, 0.6, 0.75]) box(9, y, 18.6, 3.6, 0.025, 0.02, '#ffffff');
      for (const [X, Z, c] of [[-20, 25.5, 0], [-9, 27.5, 1], [6, 26, 3], [14, 28.5, 4], [22, 26.5, 0]]) kit.sail([[X - 3, Z + 5], [X + 5, Z - 2.5]], 1.4, () => { const x = 0, z = 0; box(x, -1.16, z, 1.5, 0.07, 0.4, '#fff6e2'); box(x, -1.09, z, 0.12, 0.3, 0.12, '#38424f'); box(x, -0.79, z, 0.2, 0.26, 0.13, cols[c]); box(x, -0.53, z, 0.13, 0.13, 0.13, '#d9a07a'); });
      const foam = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.6 }); onMode((mode) => foam.color.set(mode === 'night' ? '#e0a0b8' : '#ffffff'));
      for (const [z, a, o] of [[22.7, 0.5, 0], [25, 0.7, 2], [28, 0.6, 4]]) { const g = new THREE.PlaneGeometry(56, 0.3, 80, 1).rotateX(-Math.PI / 2), p = g.attributes.position; for (let j = 0; j < p.count; j++) { const x = p.getX(j); p.setZ(j, p.getZ(j) * (0.6 + 0.6 * Math.sin(x * 0.5 + o)) * Math.max(0, 1 - Math.pow(Math.abs(x) / 28, 4)) + a * Math.sin(x * 0.23 + o)); } kit.roll(add(g, foam, 0, -1.17, z)); }
    }
  },
  trees(kit) {
    const { rnd, quietTree, greenTree } = kit;
    for (let i = 0; i < 26; i++) { const a = rnd() * TAU, x = 27.7 + Math.cos(a) * 4.1, z = -8 + Math.sin(a) * 5.7; if (z > -3.4 && Math.abs(x - 27.7) < 2) continue; (rnd() < 0.55 ? quietTree : greenTree)(x, 0.05, z, 0.8 + rnd() * 0.5); }
    for (const [x, z] of [[24.8, 1.3], [31.4, 1.2], [24.8, 7.8], [31.2, 7.9], [27.9, 0.7]]) greenTree(x, 0.05, z, 0.7 + rnd() * 0.4);
    for (let i = 0; i < 9; i++) fanPalm(kit, 31.9, -0.02, -15 + i * 3.4, 4.6 + rnd() * 2, rnd() * TAU);
    for (let i = 0; i < 17; i++) fanPalm(kit, -25 + i * 3.2, -0.02, -17.2, 4.4 + rnd() * 2, rnd() * TAU);
    for (let i = 0; i < 4; i++) fanPalm(kit, -25.4 - (i % 2) * 2.6, 0, -14 + i * 1.9, 4.8 + rnd() * 1.8, rnd() * TAU);
  },
  backdrop({ THREE, far, std, onMode }) {                   // Griffith Observatory on its hill, with the snowy San Gabriel Mountains behind
    const noise = (x, z) => Math.sin(x * 0.11 + z * 0.2) + 0.6 * Math.sin(x * 0.27 - z * 0.31) + 0.35 * Math.sin(x * 0.61 + z * 0.5);
    const range = (w, d, nx, nz, f) => { const g = new THREE.PlaneGeometry(w, d, nx, nz).rotateX(-Math.PI / 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, f(p.getX(i), p.getZ(i))); g.computeVertexNormals(); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(p.count * 3), 3)); const o = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false })); far.add(o); return o; };
    const tops = [[-150, 60, 26], [-70, 50, 34], [10, 60, 44], [85, 42, 62], [150, 50, 54], [225, 60, 58], [310, 60, 46]];
    const peaks = range(760, 120, 230, 26, (x, z) => { let y = 0; for (const [c, w, h] of tops) y = Math.max(y, h * Math.exp(-Math.pow(Math.abs(x - c) / w, 1.5))); return (y + noise(x, z) * 2.2 + 2.2 * Math.abs(Math.sin(x * 0.19 + z * 0.08))) * Math.exp(-((z / 44) ** 2)) - 3; }); peaks.position.set(30, -4, -600);
    const HX = 26, flat = 31, hills = range(640, 90, 210, 24, (x, z) => { const q = Math.abs(x - HX), knoll = flat * Math.exp(-Math.pow(Math.max(0, q - 34) / 34, 1.7)), side = 21 * Math.exp(-(((x - 150) / 60) ** 2)) + 17 * Math.exp(-(((x - 250) / 60) ** 2)) + 13 * Math.exp(-(((x + 90) / 60) ** 2)), calm = q < 38 ? 0.12 : 1; return (Math.max(knoll, side) + noise(x, z) * 1.5 * calm) * Math.exp(-((Math.max(0, Math.abs(z) - 13) / 17) ** 2)) - 2; }); hills.position.set(0, -4, -520);
    onMode((mode, c, low) => {
      const C = (h) => new THREE.Color(h), [hill, shade, peak, snow] = [c.hill, c.shade, c.peak, c.snow].map(C);
      { const p = hills.geometry.attributes.position, n = hills.geometry.attributes.normal, k = hills.geometry.attributes.color; for (let i = 0; i < k.count; i++) { const q = shade.clone().lerp(hill, Math.min(1, Math.max(0, 0.55 + n.getX(i) * 1.1 + 0.12 * noise(p.getX(i) * 4, p.getZ(i) * 3)))).lerp(low, 0.12 + 0.75 * Math.pow(Math.max(0, 1 - p.getY(i) / 32), 1.6)); k.setXYZ(i, q.r, q.g, q.b); } k.needsUpdate = true; }
      { const p = peaks.geometry.attributes.position, n = peaks.geometry.attributes.normal, k = peaks.geometry.attributes.color; for (let i = 0; i < k.count; i++) { const y = p.getY(i), s = Math.min(1, Math.max(0, (y - 37 - 4 * Math.sin(p.getX(i) * 0.33)) / 6)), q = peak.clone().multiplyScalar(0.94 + n.getX(i) * 0.25).lerp(snow, s * (0.75 + 0.3 * n.getX(i))).lerp(low, 0.2 + 0.7 * Math.pow(Math.max(0, 1 - y / 56), 1.3)); k.setXYZ(i, q.r, q.g, q.b); } k.needsUpdate = true; }
    });
    // the observatory as the city sees it: a great dome in the middle, long wings and a small dome at each end
    const wall = std({ fog: false }), copper = std({ fog: false }), trim = std({ fog: false }), arch = new THREE.MeshBasicMaterial({ fog: false }); onMode((mode, c) => { const night = mode === 'night'; wall.color.set(c.stone); wall.emissive.set(night ? '#8a5a34' : '#000000'); trim.color.set(night ? '#ffe9c4' : '#ffffff'); trim.emissive.set(night ? '#8a5a34' : '#000000'); copper.color.set(c.copper); copper.emissive.set(night ? '#2a2f3c' : '#000000'); arch.color.set(night ? '#ffcf7a' : '#8b7f6c'); });
    const G = new THREE.Group(), put = (g, m, x, y, z) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); G.add(o); }, bar = (x, y, z, w, h, d, m) => put(new THREE.BoxGeometry(w, h, d), m, x, y + h / 2, z), drum = (x, y, z, r, h, m) => put(new THREE.CylinderGeometry(r, r, h, 40), m, x, y + h / 2, z);
    const dome = (x, y, z, r) => { put(new THREE.SphereGeometry(r, 40, 16, 0, TAU, 0, Math.PI / 2), copper, x, y, z); for (let j = 0; j < 12; j++) { const o = new THREE.TorusGeometry(r * 1.004, r * 0.012, 5, 20, Math.PI); put(o.rotateY((j / 12) * Math.PI), trim, x, y, z); } drum(x, y + r * 0.98, z, r * 0.12, r * 0.1, trim); };
    const arches = (n, x0, x1, y, h, w, z) => { for (let j = 0; j < n; j++) { const x = x0 + ((x1 - x0) * j) / (n - 1); bar(x, y, z, w, h, 0.1, arch); put(new THREE.CircleGeometry(w / 2, 14, 0, Math.PI), arch, x, y + h, z + 0.05); } };
    bar(0, -4, 0, 62, 5, 20, wall); bar(0, 0.8, 0, 63, 0.7, 21, trim); drum(0, -4, 7, 16, 5.6, wall); drum(0, 1.4, 7, 16.5, 0.7, trim);                      // terraces
    bar(0, 1.5, -2, 46, 6, 9, wall); bar(0, 7.3, -2, 47, 0.8, 10, trim); for (const s of [-1, 1]) arches(6, s * 14, s * 21.5, 2.6, 2.4, 0.9, 2.6);
    for (const s of [-1, 1]) { bar(s * 26, 1.5, -1, 9.5, 7.2, 10, wall); bar(s * 26, 8.5, -1, 10.2, 0.7, 10.7, trim); arches(3, s * 26 - 2.6, s * 26 + 2.6, 2.4, 3, 1.3, 4.1); drum(s * 26, 9.2, -1, 4, 2.2, wall); drum(s * 26, 11.2, -1, 4.3, 0.5, trim); dome(s * 26, 11.6, -1, 3.9); }
    drum(0, 1.5, 1, 11.4, 9.4, wall); drum(0, 10.6, 1, 11.9, 0.9, trim); drum(0, 11.4, 1, 10.3, 1.4, wall); dome(0, 12.6, 1, 10.1); for (let j = 0; j < 9; j++) { const a = Math.PI * (0.14 + 0.09 * j), g = new THREE.PlaneGeometry(1.5, 5.6).rotateY(Math.PI / 2 - a); put(g, arch, Math.cos(a) * 11.5, 5.6, 1 + Math.sin(a) * 11.5); }
    G.position.set(HX, flat - 5.4, -503); G.scale.setScalar(1.08); far.add(G);
  },
  flat: {
    look: {
      day: { sky: ['#6fbce8', '#e0eefa'], orb: '#fff4c2', peak: '#a9b6d0', snow: '#ffffff', hill: '#b9a868', far: '#dcc9a4', ink: '#17324a', walls: ['#fbf3e3', '#f3cba8', '#a9d3ca', '#e6cfa6', '#e2a98c'], win: '#3b7f9a', dim: '#00000012', ground: '#6b6f75', label: '#ffffff', stone: '#fffaf0', edge: '#c9b48e', copper: '#5a8f80', red: '#e23a2c', yellow: '#f5b81c', palm: '#4f7d46', trunk: '#8d7358', plot: '#a07fdc' },
      night: { sky: ['#15194e', '#8890e8'], orb: '#e4edff', peak: '#4c567e', snow: '#a9b4e1', hill: '#343a54', far: '#4b5478', ink: '#eef4ff', walls: ['#2b3149', '#313751', '#24305a', '#32384e', '#262b40'], win: '#cfe6ff', dim: '#ffffff10', ground: '#161b2d', label: '#eef4ff', stone: '#ffe2b0', edge: '#b9805e', copper: '#5a8a94', red: '#ff5a3c', yellow: '#ffd23a', palm: '#241a3a', trunk: '#241a3a', plot: '#7e8fd2' },
    },
    back: (c, mode, G) => `<circle cx="${mode === 'day' ? 618 : 640}" cy="${mode === 'day' ? 50 : 150}" r="${mode === 'day' ? 22 : 34}" fill="${c.orb}"/><path fill="${c.peak}" d="M210 ${G}L300 168 340 150 372 158 420 124 452 134 486 100 516 112 556 82 590 108 622 96 664 128 704 116 760 156 840 140V${G}z"/><path fill="${c.snow}" d="M486 100l-20 20 12-3 8 9 9-11 12 6 9-9zM556 82l-28 21 13-1 10 11 10-12 12 9 17-2zM622 96l-18 7 9 9 10-7 11 9 7-6zM704 116l-17 5 10 8 9-6 13 7 3-5z"/><path fill="${c.hill}" d="M250 ${G}Q330 184 392 146L404 138H532L546 146Q620 190 700 186 780 180 840 204V${G}z"/>`,
    landmarks: (c, mode, G) => {
      const lit = mode === 'night' ? '#ffcf7a' : c.edge, palm = (x, h) => `<path stroke="${c.trunk}" stroke-width="2" fill="none" d="M${x} ${G}q3-${h / 2} 1-${h}"/><path stroke="${c.palm}" stroke-width="2.600" stroke-linecap="round" fill="none" d="M${x + 1} ${G - h}q-7-6-12 2M${x + 1} ${G - h}q7-6 12 2M${x + 1} ${G - h}q-4-10-10-7M${x + 1} ${G - h}q4-10 10-7M${x + 1} ${G - h}q-5 0-8 8M${x + 1} ${G - h}q5 0 8 8"/>`;
      let wheel = ''; for (let j = 0; j < 16; j++) { const a = (j / 16) * TAU, x = Math.cos(a) * 52, y = Math.sin(a) * 52; wheel += `<path stroke="${j % 2 ? c.red : c.yellow}" stroke-width="1.600" d="M0 0L${x.toFixed(1)} ${y.toFixed(1)}"/><rect x="${(x - 4).toFixed(1)}" y="${y.toFixed(1)}" width="8" height="7" rx="2" fill="${j % 2 ? c.yellow : c.red}"/>`; }
      let bays = ''; for (let x = -52; x <= 52; x += 8) if (Math.abs(x) > 22) bays += `M${x - 1.5} -4v-6q1.500-2 3 0v6z`; let ribs = ''; for (const x of [-9, -4.5, 0, 4.5, 9]) ribs += `M${x}-52V-150`; let col = ''; for (let x = -8; x <= 8; x += 4) col += `M${x}-160v-13`;
      return `<g transform="translate(468 140)"><path fill="${c.edge}" d="M-64 0h128v5H-64z"/><path fill="${c.stone}" d="M-56-14H56V0H-56zM-60-18h18V0h-18zM42-18h18V0H42zM-21-22h42V0h-42z"/><path fill="${lit}" d="${bays}M-16-4v-12h3v12zM-9-4v-12h3v12zM-2-4v-12h3v12zM5-4v-12h3v12zM12-4v-12h3v12z"/><path fill="${c.copper}" d="M-19-22a19 19 0 0 1 38 0zM-59-18a8 8 0 0 1 16 0zM43-18a8 8 0 0 1 16 0z"/><path stroke="${c.stone}" stroke-width=".8" opacity=".7" fill="none" d="M0-41V-22M-10-38Q-13-30-13-22M10-38Q13-30 13-22"/></g>`
        + `<g transform="translate(112 ${G - 78})"><path stroke="${c.edge}" stroke-width="3" fill="none" d="M-26 78 0 0 26 78"/>${wheel}<circle r="52" fill="none" stroke="${c.stone}" stroke-width="2.600"/><circle r="36" fill="none" stroke="${c.stone}" stroke-width="1.200"/><circle r="5" fill="${c.red}"/></g><path fill="none" stroke="${c.yellow}" stroke-width="2.600" d="M160 ${G}q8-66 24-66t22 50q8 14 18-16t22 32"/>`
        + `<g transform="translate(722 ${G})"><path fill="${c.edge}" d="M-40 0v-26h80V0z"/><path fill="${c.stone}" d="M-30 0v-46h60V0zM-20-46h40v-8h-40zM-14-54h28v-98h-28zM-12-152h24v-7h-24zM-12-174h24v-3h-24z"/><path stroke="${c.edge}" stroke-width="1.400" d="${ribs}"/><path fill="${lit}" d="M-9-159H9v-15H-9z"/><path stroke="${c.stone}" stroke-width="2" d="${col}"/><path fill="${c.stone}" d="M-11-177h22l-2-5h-2l-2-5h-2l-2-5h-6l-2 5h-2l-2 5h-2zM-1.500-192h3v-7h-3z"/></g>`
        + palm(34, 116) + palm(196, 104) + palm(258, 124) + palm(652, 134) + palm(784, 128) + palm(810, 108);
    },
    line: { body: '#eef0f0', stripe: '#f0a81c', glass: '#26333f' },
  },
};
