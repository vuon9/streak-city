// Osaka: Osaka Castle, Tsutenkaku, the Tempozan wheel, Minato Bridge and the Dotonbori canal.
import { basin, court, flats, gable, hedge, hip, lit, parasol, path, piers, pine, podium, rock, row, sash, slabs, stall, stools, strips, tank, tree, water, willow } from '../parts.js';
const RED = '#e2382c', GOLD = '#edb92e', PATINA = '#4f9f8b', WHITE = '#fbf7ee', STONE = '#a89f90', CREAM = '#fff1d6';
const SHOPS = ['#f3c14b', '#7aa6d8', '#eef2f4', '#5fb3b3', '#e86a6a', '#eef2f4', '#8fb8d8', '#6f8fc0'], TILES = ['#3d4a5c', '#4d5560', '#6a3f38'];
// the four sides of a square plan: outward direction, then the direction along the wall
const SIDES = [[0, 1, 1, 0], [1, 0, 0, -1], [0, -1, -1, 0], [-1, 0, 0, 1]];

function octopus({ box, rounded, solid, beam }, x, y, z, s, i) {
  for (let k = 0; k < 8; k++) { const a = (k / 8) * 6.283 + 0.4, c = Math.cos(a), d = Math.sin(a); beam([x + c * s * 0.3, y + s * 0.3, z + d * s * 0.3], [x + c * s * 0.62, y + s * 0.07, z + d * s * 0.62], s * 0.2, RED, i); }
  for (let j = 0; j < 5; j++) for (let k = 0; k < 10; k++) { const p = (a, t) => { const r = s * 0.47 * Math.sin(0.6 + t * 2.54), g = (a / 10) * 6.283; return [x + Math.cos(g) * r, y + s * (0.15 + t * 0.85), z + Math.sin(g) * r]; }; solid(p(k + 1, j / 5), p(k, j / 5), p(k, (j + 1) / 5), p(k + 1, (j + 1) / 5), j === 3 ? WHITE : RED, i); }
  for (const q of [-1, 1]) { box(x + q * s * 0.17, y + s * 0.38, z + s * 0.42, s * 0.17, s * 0.19, s * 0.08, '#ffffff', i); box(x + q * s * 0.17, y + s * 0.41, z + s * 0.47, s * 0.08, s * 0.1, s * 0.05, '#1c1c22', i); }
}
function crab({ box, beam }, x, y, z, s, i) {               // flat against a shop front, facing the street
  box(x, y - s * 0.17, z, s * 0.52, s * 0.34, 0.14, RED, i); box(x, y - s * 0.23, z, s * 0.34, s * 0.46, 0.12, RED, i);
  for (const q of [-1, 1]) {
    for (const t of [0.08, -0.04, -0.16]) { beam([x + q * s * 0.2, y + s * t, z], [x + q * s * 0.42, y + s * (t + 0.1), z + 0.04], s * 0.08, RED, i); beam([x + q * s * 0.42, y + s * (t + 0.1), z + 0.04], [x + q * s * 0.52, y + s * (t - 0.16), z + 0.04], s * 0.07, RED, i); }
    beam([x + q * s * 0.2, y + s * 0.15, z], [x + q * s * 0.4, y + s * 0.34, z + 0.04], s * 0.09, RED, i); beam([x + q * s * 0.4, y + s * 0.3, z + 0.05], [x + q * s * 0.24, y + s * 0.5, z + 0.05], s * 0.15, '#f0573f', i);
    box(x + q * s * 0.09, y + s * 0.2, z + 0.03, s * 0.08, s * 0.1, 0.08, '#ffffff', i);
  }
}
const lantern = ({ box }, x, y, z, s, i, c = RED) => { box(x, y, z, s, s * 1.25, s, c, i); box(x, y + s * 1.25, z, s * 0.6, s * 0.15, s * 0.6, '#2a2326', i); box(x, y - s * 0.12, z, s * 0.6, s * 0.12, s * 0.6, '#2a2326', i); };
// a plain wall with one row of windows every few floors, which light up at night
function calm({ box, block }, x, y, z, w, h, d, c, i) { box(x, y, z, w, h, d, c, i); const n = Math.max(1, Math.round(h / 1.35)); for (let k = 0; k < n; k++) block(x, y + (h / n) * (k + 0.5) - 0.21, z, w + 0.02, 0.42, d + 0.02, c, i); }
function awning({ solid }, x, y, z, w, out, drop, c, i) { const n = 6; for (let k = 0; k < n; k++) { const a = x - w / 2 + (w * k) / n, b = a + w / n, f = k % 2 ? '#ffffff' : c; solid([a, y - drop, z + out], [b, y - drop, z + out], [b, y, z], [a, y, z], f, i); solid([a, y - drop - 0.06, z + out], [b, y - drop - 0.06, z + out], [b, y - drop, z + out], [a, y - drop, z + out], f, i); } }

export default {
  id: 'osaka', city: 'Osaka', country: 'Japan',
  signFont: '"Potta One",sans-serif', fontUrl: 'https://fonts.googleapis.com/css2?family=Potta+One&display=swap', fontSample: 'JanFebMarAprMayJunJulAugSepOctNovDec0123456789月たこ焼串カツお好みコミットなんでやねんまいど商店街おおきに',
  streetName: (name, m) => `${name} ${m + 1}月`,
  quiet: 'Ginkgo tree', quietLine: 'Quiet days grow a golden ginkgo.',
  modelNames: { house: 'Street food shop', shop: 'Dotonbori shop', office: 'Big sign tower', round: 'Gate tower', cocoon: 'Brick base tower', twin: 'Floating garden', sky: 'Stepped giant' },
  // lucky bamboo, plum, rape blossom, cherry, camphor, hydrangea, river festival, octopus, float festival, chestnut, ginkgo, winter lights
  monthColors: ['#e5a823', '#b93a78', '#8fbf4d', '#f3a9c6', '#2f9e6b', '#6f6bc9', '#16a5b5', '#f0702b', '#c63a2f', '#8f6246', '#f7cf2e', '#3557c0'], darkText: [0, 2, 3, 10],
  look: {
    day: { top: '#3c9bd8', low: '#def0f8', water: '#3f98a6', land: '#b9c1c6', road: '#76777c', plot: '#c6cfd6', park: '#8db35f', sun: '#fffaf0', sunI: 2.6, hemi: 1.5, win: 0, neon: 0.8, hemiSky: '#ffffff', hemiGround: '#a8b7c1', glow: '#000000', quiet: '#f8c62c', trees: '#4b8752', hill: '#6f9f8e', hill2: '#8fb7ae', far: '#9dbcc6', canal: '#2f8791', led: '#e7f0f7', wheel: '#ffffff' },
    night: { top: '#0e1a4c', low: '#5a92e0', water: '#2b3a6b', land: '#646892', road: '#363a63', plot: '#77789f', park: '#4c7560', sun: '#a9bcff', sunI: 1.25, hemi: 1.35, win: 1.25, neon: 1.6, hemiSky: '#a3a6ea', hemiGround: '#494f67', glow: '#222533', quiet: '#f2b53a', trees: '#467f5c', hill: '#444c6d', hill2: '#585f79', far: '#4f5673', canal: '#1d2a5c', led: '#7f92df', wheel: '#ffb14a' },
  },
  paint: SHOPS, roofs: TILES,
  offices: ['#cdd7dc', '#c3ced4', '#a3b2bd', '#e3e9ec', '#9fb9c4'],
  // octopus balls, fried skewers, savoury pancake, commit, "you must be joking", hello, shopping arcade, thank you
  signs: [['たこ焼', '#e2382c', '#fff'], ['串カツ', '#ffd21f', '#b5161c'], ['お好み焼', '#1f2a5c', '#ffd21f'], ['コミット', '#fff4e0', '#d2281e'], ['なんでやねん', '#e0408f', '#fff'], ['まいど', '#0b8f6a', '#fff'], ['商店街', '#1b6fd0', '#fff'], ['おおきに', '#f07a1f', '#fff']],
  line: { body: '#e9ecee', stripe: '#f0641e' },             // Osaka Loop Line
  density: 12000,                                          // people per km2, sets how crowded the pavements are
  street: { left: true, blocks: { car: 2, taxi: 1, van: 0.6, bus: 0.3, bicycle: 4 }, ring: { car: 7, taxi: 3, bus: 2 }, people: { person: 18 }, paint: { taxi: ['#23262b', '#f0b429'], bus: ['#9fd0a5', '#f2f2ee'] } },
  roads: [{ w: 1.2, path: [[27, 14.5, 1.42], [20.9, 10.7]] }, { w: 1.2, path: [[43, 24.5, 1.42], [46.3, 26.6]], steep: 0.2 }, { w: 1.2, circle: [48.6, 28.2, 3, 2.2] }],
  ends: [[35, 20], [47, 27]],
  models: {
    house(kit, x, y, z, W, h, i) {                         // a food stall with an octopus on the roof, or a tiled shop with lanterns
      const { block, box, solid, rnd, pick } = kit, w = 0.86 + rnd() * 0.1, d = 0.78, f = z + d / 2;
      if (rnd() > 0.62) { const s = Math.min(0.72, h * 0.52), b = h - s; block(x, y, z, w, b, d, pick(SHOPS), i); awning(kit, x, y + b * 0.96, f, w, 0.16, 0.12, RED, i); octopus(kit, x, y + b, z + 0.04, s, i); return; }
      const e = h * 0.62, m = y + e, r = y + h, a = w / 2 + 0.06, b = d / 2 + 0.09, c = pick(TILES);
      block(x, y, z, w, e, d, pick([CREAM, '#d8b48a', '#f6ead2', '#b98a66']), i);
      solid([x - a, m, z + b], [x + a, m, z + b], [x + a, r, z], [x - a, r, z], c, i); solid([x + a, m, z - b], [x - a, m, z - b], [x - a, r, z], [x + a, r, z], c, i);
      for (const q of [-1, 1]) solid([x + q * w / 2, m, z + q * d / 2], [x + q * w / 2, m, z - q * d / 2], [x + q * w / 2, r - 0.04, z], [x + q * w / 2, r - 0.04, z], CREAM, i);
      box(x, y + e * 0.52, f + 0.02, w * 0.7, e * 0.26, 0.03, pick(['#24407a', RED, '#0b8f6a']), i); for (const q of [-1, 0, 1]) lantern(kit, x + q * w * 0.32, y + e * 0.62, f + 0.11, 0.13, i);
    },
    shop(kit, x, y, z, W, h, i) {                          // a loud shop: roof board, big sea creature, hanging signs
      const { block, box, solid, sign, rnd, pick } = kit, w = 0.86 + rnd() * 0.08, d = 0.82, f = z + d / 2, col = pick(SHOPS), kind = (Math.floor(rnd() * 3) + 1) % 3, s = Math.min(0.78, h * 0.32), top = kind === 1 ? h - s : h;
      const roofBoard = kind === 1 ? 0 : Math.min(0.62, h * 0.2), body = top - roofBoard;
      block(x, y, z, w, body, d, col, i); awning(kit, x, y + 0.5, f, w, 0.13, 0.1, pick([RED, '#1b6fd0', '#0b8f6a', '#f07a1f']), i);
      if (roofBoard) { const c = pick([RED, '#ffd21f', '#1b6fd0', '#e0408f']); box(x, y + body, f - 0.1, w, roofBoard, 0.1, c, i); box(x, y + body + roofBoard * 0.3, f - 0.03, w * 0.76, roofBoard * 0.4, 0.03, '#ffffff', i); }
      if (kind === 0) box(x - 0.08, y + body - s * 1.12, f + 0.01, w * 0.78, s * 1.02, 0.03, CREAM, i), crab(kit, x - 0.08, y + body - s * 0.62, f + 0.07, s * 1.02, i); if (kind === 1) octopus(kit, x, y + top, z + 0.06, s, i);
      const k = Math.floor(rnd() * 8), H = Math.min(1.7, body * 0.62), q = H * 0.25, b = y + Math.max(0.55, body - H - 0.1), X = x + w / 2 + 0.03, Z = f - 0.06;
      { sign([X, b, Z], [X, b, Z - q], [X, b + H, Z - q], [X, b + H, Z], k, i); const l = kind === 2 ? x - q / 2 : x + w / 2 - q - 0.02; if (kind) sign([l, b, f + 0.03], [l + q, b, f + 0.03], [l + q, b + H, f + 0.03], [l, b + H, f + 0.03], k, i); }
      for (const p of [-0.3, 0.3]) lantern(kit, x + p, y + 0.24, f + 0.13, 0.12, i);
    },
    office({ box, block, sign, rnd, pick }, x, y, z, W, h, i) {     // a plain slab that is mostly one giant sign, with a few window bands
      const col = pick(['#f4e7cf', '#e9d3ae', '#cfdcdc', '#efc7ac', '#d5cbbb']), w = 0.92, d = 0.8, H = Math.min(3.3, h * 0.66), q = H / 4, t = y + h - 0.22 - H, f = z + d / 2, X = x + w / 2, k = Math.floor(rnd() * 8);
      box(x, y, z, w, h - 0.1, d, col, i); box(x, y + h - 0.1, z, w + 0.06, 0.1, d + 0.06, '#5b5560', i); box(x, y, z, w + 0.05, 0.34, d + 0.05, '#5b5560', i);
      for (let b = t - 0.42; b > y + 0.45; b -= 0.9) { block(x, b - 0.09, z, w + 0.02, 0.42, d + 0.02, col, i); }
      box(x, t - 0.05, f, q + 0.1, H + 0.1, 0.08, GOLD, i); box(X, t - 0.05, z, 0.08, H + 0.1, Math.min(d, q + 0.1), GOLD, i);
      const a = f + 0.05, c = X + 0.05, e = Math.min(d - 0.08, q) / 2; sign([x - q / 2, t, a], [x + q / 2, t, a], [x + q / 2, t + H, a], [x - q / 2, t + H, a], k, i); sign([c, t, z + e], [c, t, z - e], [c, t + H, z - e], [c, t + H, z + e], k, i);
    },
    round({ box, beam, solid, rounded, beacon }, x, y, z, W, h, i) {   // a round office tower with a city expressway running through it
      const n = Math.max(1, Math.round(W / 1.2)), w = W / n, D = '#8d959b', disc = (X, b, H, r, c) => { const N = 16, P = (a, Y) => [X + Math.cos((a / N) * 6.28319) * r, Y, z + Math.sin((a / N) * 6.28319) * r]; for (let a = 0; a < N; a++) { solid(P(a + 1, b), P(a, b), P(a, b + H), P(a + 1, b + H), c, i); solid(P(a + 1, b + H), P(a, b + H), [X, b + H, z], [X, b + H, z], c, i); } };
      const road = y + Math.min(2.6, h * 0.36), gap = Math.min(0.8, h * 0.16);
      for (let q = 0; q < n; q++) { const X = x - W / 2 + w * (q + 0.5), H = h * (1 - 0.14 * Math.abs(q - (n >> 1))), t = y + H, b = road + gap; disc(X, y, road - y, 0.4, '#e8e2d4'); disc(X, b, t - b - 0.12, 0.4, '#e8e2d4'); disc(X, t - 0.12, 0.12, 0.45, '#c4573f');
        box(X, road, z - 0.27, 0.5, gap, 0.12, '#c4573f', i); const m = Math.max(1, Math.floor((t - b - 0.5) / 1.15)); for (let j = 0; j < m; j++) rounded(X, b + 0.3 + ((t - b - 0.5) / m) * j, z, 0.42, 0.415, 0.415, () => 1, '#cfe0e6', i, 1, 16); beacon(X, t + 0.1, z); }
      box(x, road, z + 0.1, W + 0.12, 0.2, 0.84, D, i); for (const s of [-0.31, 0.51]) box(x, road + 0.2, z + s, W + 0.12, 0.08, 0.04, '#f4f1e8', i);
      for (let q = 0; q < 2 * n; q++) { const X = x - W / 2 + (w / 2) * (q + 0.5); box(X, road + 0.2, z + 0.3, 0.3, 0.13, 0.17, q % 2 ? '#f3c14b' : '#2f7fd0', i); box(X, road + 0.33, z + 0.3, 0.17, 0.09, 0.15, '#2b3a48', i); }
      for (let q = 0; q <= n; q++) box(Math.min(x + W / 2, Math.max(x - W / 2, x - W / 2 + w * q)), y, z + 0.42, 0.13, road - y, 0.14, D, i);
    },
    cocoon({ box, block, beam, solid, beacon }, x, y, z, W, h, i) {   // after Nakanoshima Festival Tower: open columns, a brick lower part with round corners, a truss floor, a tall ribbed tower
      const BRICK = '#c69c79', RIB = '#ead9bd', GLASS = '#8ba9b5', prism = (y0, y1, a, b, r, c) => {
        const p = []; for (const [sx, sz, t] of [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]]) for (let k = 0; k <= 4; k++) { const g = (t + k / 4) * Math.PI / 2; p.push([x + sx * (a - r) + Math.cos(g) * r, z + sz * (b - r) + Math.sin(g) * r]); }
        p.forEach(([px, pz], k) => { const [qx, qz] = p[(k + 1) % p.length]; solid([qx, y0, qz], [px, y0, pz], [px, y1, pz], [qx, y1, qz], c, i); solid([qx, y1, qz], [px, y1, pz], [x, y1, z], [x, y1, z], c, i); }); };
      const rows = (y0, y1, a, b, r, c) => { const n = Math.max(1, Math.round((y1 - y0) / 1.1)); for (let k = 0; k < n; k++) { const Y = y0 + ((y1 - y0) / n) * (k + 0.5) - 0.21; block(x, Y, z, 2 * (a - r), 0.42, 2 * b + 0.02, c, i); block(x, Y, z, 2 * a + 0.02, 0.42, 2 * (b - r), c, i); } };
      const a = W / 2, b = 0.53, A = a - 0.08, B = 0.44, p = y + h * 0.08, m = y + h * 0.36, t = m + Math.min(0.55, h * 0.07), top = y + h, n = Math.max(3, Math.round(W / 0.27));
      box(x, y, z, W - 0.3, h * 0.08, 0.72, '#4d5f69', i); for (let k = 0; k <= n; k++) for (const q of [-1, 1]) box(x - a + 0.1 + ((W - 0.2) / n) * k, y, z + q * 0.45, 0.08, h * 0.08, 0.08, RIB, i);
      prism(p, m, a, b, 0.2, BRICK); rows(p, m, a, b, 0.2, BRICK); prism(m, m + 0.06, a + 0.02, b + 0.02, 0.2, RIB);
      box(x, m, z, 2 * A - 0.08, t - m, 2 * B - 0.08, '#4d5f69', i); const u = Math.max(2, Math.round(W / 0.5)), g = (2 * A - 0.06) / u; for (let k = 0; k < u; k++) for (const q of [-1, 1]) { const l = x - A + 0.03 + g * k, f = z + q * (B - 0.02); beam([l, m, f], [l + g / 2, t, f], 0.06, RIB, i); beam([l + g / 2, t, f], [l + g, m, f], 0.06, RIB, i); }
      prism(t, top - 0.12, A, B, 0.12, GLASS); rows(t, top - 0.12, A, B, 0.12, GLASS);
      for (let k = 0; k <= n; k++) box(x - A + 0.1 + ((2 * A - 0.2) / n) * k, t, z, 0.07, top - t - 0.12, 2 * B + 0.08, RIB, i); for (const q of [-0.28, 0, 0.28]) box(x, t, z + q, 2 * A + 0.08, top - t - 0.12, 0.07, RIB, i);
      prism(t, t + 0.1, A + 0.04, B + 0.04, 0.14, RIB); prism(top - 0.3, top, A + 0.04, B + 0.04, 0.14, RIB); beacon(x + A - 0.15, top + 0.1, z);
    },
    twin(kit, x, y, z, W, h, i) {                          // two glass towers that carry one garden deck with a round opening
      const { box, beam, solid, beacon } = kit, w = Math.min(0.37 * W, 1.3), o = W / 2 - w / 2, d = 0.94, t = h * 0.88, D = h - t, g = '#9fc3d2', c = '#d9e2e6', N = 24, r = Math.min(0.36, W * 0.2);
      box(x, y, z, W, 0.3, 1.06, '#b9b2a4', i);
      for (const q of [-1, 1]) { calm(kit, x + q * o, y + 0.3, z, w, t - 0.3, d, g, i); box(x + q * (W / 2 - 0.02), y + 0.3, z, 0.05, t - 0.3, d + 0.04, c, i); beacon(x + q * o, y + h + 0.1, z); }
      for (const [y0, y1] of [[0, D * 0.35], [D * 0.35, D * 0.75], [D * 0.75, D]]) { const s = y0 === 0 ? 1 : 1.02, a = (W / 2) * s, b = (d / 2) * s + 0.02, k = y0 === D * 0.35 ? g : c; for (const [X, , Z] of [[0, 0, 1], [0, 0, -1]]) box(x + X, y + t + y0, z + Z * (b - 0.1), 2 * a, y1 - y0, 0.2, k, i); for (const q of [-1, 1]) box(x + q * (a - 0.1), y + t + y0, z, 0.2, y1 - y0, 2 * b, k, i); }
      const at = (k, Y) => { const a = (k / N) * 6.283; return [x + Math.cos(a) * r, Y, z + Math.sin(a) * r]; }, edge = (k, Y) => { const a = (k / N) * 6.283, X = Math.cos(a), Z = Math.sin(a), m = Math.min(W / 2 / Math.max(Math.abs(X), 1e-6), d / 2 / Math.max(Math.abs(Z), 1e-6)); return [x + X * m, Y, z + Z * m]; };
      for (let k = 0; k < N; k++) { solid(edge(k + 1, y + h), edge(k, y + h), at(k, y + h), at(k + 1, y + h), '#e8edf0', i); solid(edge(k, y + t), edge(k + 1, y + t), at(k + 1, y + t), at(k, y + t), '#b9c6cc', i); solid(at(k, y + t), at(k + 1, y + t), at(k + 1, y + h), at(k, y + h), GOLD, i); beam(at(k, y + h + 0.03), at(k + 1, y + h + 0.03), 0.07, GOLD, i); }
      const n = W / 2 - w; for (const q of [-1, 1]) beam([x - q * n, y + h * 0.66, z + q * 0.2], [x + q * n, y + h * 0.88, z + q * 0.2], 0.1, GOLD, i); box(x, y + h * 0.5, z, 2 * n, 0.2, 0.26, c, i);
    },
    sky(kit, x, y, z, W, h, i) {   // three glass blocks stepping back, a garden on each step
      const { box, beam, beacon } = kit, g = ['#a9cbd8', '#bcd8e0', '#cfe5ea'], w = [1, 0.8, 0.58], t = [0, 0.44, 0.76, 1], f = z + 0.53;
      for (let k = 0; k < 3; k++) { const ww = W * w[k], X = x - W / 2 + ww / 2, d = 1.06 - k * 0.2, b = y + h * t[k], H = h * (t[k + 1] - t[k]), Z = z - 0.53 + d / 2, e = Z + d / 2; calm(kit, X, b, Z, ww, H, d, g[k], i);
        for (const q of [-1, 1]) box(X + q * (ww / 2 - 0.03), b, e, 0.07, H, 0.06, '#ffffff', i); box(X, b + H - 0.22, Z, ww + 0.04, 0.22, d + 0.04, '#ffffff', i);
        const n = Math.max(1, Math.round(H / (ww * 1.6))); for (let j = 0; j < n; j++) { const s = j % 2 ? 1 : -1; beam([X + s * ww * 0.46, b + (H * j) / n, e + 0.03], [X - s * ww * 0.46, b + (H * (j + 1)) / n, e + 0.03], 0.06, '#ffffff', i); }
        if (k < 2) { box(X + ww * 0.42, b + H, z, ww * 0.16, 0.16, 0.9, '#5fae6b', i); box(X, b + H, f - 0.12 - k * 0.2, ww, 0.16, 0.16, '#5fae6b', i); } }
      beacon(x - W / 2 + 0.1, y + h + 0.1, z - 0.4); beacon(x - W / 2 + W * 0.54, y + h + 0.1, z - 0.4);
    },
  },
  // other versions of the models, they take turns from day to day
  more: {
    house: [
      (k, x, y, z, W, h, i) => {                           // a row of three old wooden houses under one long tiled roof, flower pots at every door
        const e = h * 0.68, g = e * 0.5; k.box(x, y, z - 0.1, 1.02, e, 0.72, '#cdb58c', i); for (let q = 0; q <= 3; q++) k.box(x + (q / 3 - 0.5) * 1.02, y, z + 0.27, 0.035, e, 0.03, '#5d4231', i); for (const q of [-0.34, 0, 0.34]) { k.box(x + q - 0.06, y, z + 0.265, 0.13, g * 0.8, 0.015, '#6b4a35', i); lit(k, x + q + 0.08, y + 0.08, z + 0.265, 0.11, g * 0.5, 0.012, '#fbeecb', i); k.box(x + q, y + g + 0.05, z + 0.27, 0.25, g * 0.6, 0.02, '#7a5a40', i); for (let t = 0; t < 5; t++) k.box(x + q - 0.1 + t * 0.05, y + g + 0.05, z + 0.285, 0.014, g * 0.6, 0.02, '#4a382c', i); k.box(x + q + 0.1, y, z + 0.4, 0.08, 0.1, 0.08, k.pick(['#5f9f52', '#6f9ad8', '#e07f9a']), i); }
        k.solid([x - 0.53, y + g - 0.06, z + 0.42], [x + 0.53, y + g - 0.06, z + 0.42], [x + 0.53, y + g + 0.05, z + 0.24], [x - 0.53, y + g + 0.05, z + 0.24], TILES[0], i); gable(k, x, y + e, z - 0.1, 1.08, 0.94, h - e, TILES[0], '#cdb58c', i);
      },
      (k, x, y, z, W, h, i) => {                           // a pencil house of three floors in grey metal, washing on the roof terrace
        const w = 0.6, X = x - 0.18, c = k.pick(['#8fa0ab', '#dfe6e8', '#6f8794']); k.box(X, y, z - 0.06, w, h, 0.84, c, i); for (let q = 0; q < 7; q++) k.box(X + (q / 6 - 0.5) * w * 0.96, y, z + 0.365, 0.014, h, 0.01, '#5f7380', i); k.box(X, y, z + 0.37, w * 0.8, h * 0.26, 0.015, '#3d4a55', i); for (const f of [0.38, 0.7]) lit(k, X + 0.06, y + h * f, z + 0.37, 0.28, h * 0.16, 0.015, '#fbeecb', i); k.box(X, y + h, z + 0.35, w, 0.1, 0.02, '#ffffff', i); for (const [q, c2] of [[-0.18, '#ffffff'], [-0.04, '#8fc0de'], [0.1, '#e9a9b4'], [0.2, '#ffffff']]) k.box(X + q, y + h + 0.06, z + 0.1, 0.1, 0.14, 0.012, c2, i); for (const s of [-0.28, 0.28]) k.box(X + s, y + h, z + 0.1, 0.018, 0.22, 0.018, '#aeb9bf', i);
        k.box(x + 0.32, y, z, 0.34, 0.02, 0.96, '#c3cacc', i); tree(k, x + 0.36, y, z + 0.2, 0.13, 0.7, 'round', '#6fae5a', i); hedge(k, x + 0.42, y, z - 0.2, 0.08, 0.4, i);
      },
    ],
    shop: [
      (k, x, y, z, W, h, i) => {                           // the mouth of a covered shopping street: shops left and right, a round glass roof, a big blank clock
        const e = Math.max(0.9, h * 0.6), r = 0.24; for (const s of [-1, 1]) { k.box(x + s * 0.38, y, z, 0.28, e, 0.98, k.pick(SHOPS), i); lit(k, x + s * 0.38, y + 0.05, z, 0.22, 0.26, 0.99, '#fff0cf', i); const n = Math.max(1, Math.round((e - 0.4) / 0.4)); for (let f = 0; f < n; f++) k.box(x + s * 0.38, y + 0.44 + f * 0.4, z, 0.16, 0.2, 0.995, '#5f7a88', i); k.box(x + s * 0.38, y + e, z, 0.3, 0.05, 1, '#dfe4e5', i); } k.box(x, y, z, 0.5, 0.02, 0.98, '#d9cdb8', i);
        const N = 6, R = 0.3, p = (n, Z) => [x - Math.cos((n / N) * 3.1416) * R, y + e * 0.78 + Math.sin((n / N) * 3.1416) * (h - e * 0.78), Z]; for (let n = 0; n < N; n++) { k.solid(p(n, z + 0.46), p(n + 1, z + 0.46), p(n + 1, z - 0.46), p(n, z - 0.46), n % 2 ? '#a9d3e2' : '#c5e3ec', i); for (const Z of [0.46, 0]) k.beam(p(n, z + Z), p(n + 1, z + Z), 0.045, '#ffffff', i); } k.box(x, y + e * 0.78, z + 0.44, 0.52, 0.2, 0.05, '#1f6fb8', i); lit(k, x, y + e * 0.78 + 0.05, z + 0.475, 0.4, 0.1, 0.01, '#ffffff', i); for (const t of [-0.3, -0.05, 0.2]) lantern(k, x + (t > 0 ? 0.1 : -0.1), y + e * 0.55, z + t, 0.09, i);
      },
      (k, x, y, z, W, h, i) => {                           // a standing bar on the corner with blocks of rooms piled on top, red lanterns, crates outside
        const g = 0.45; k.box(x, y, z - 0.04, 0.96, g, 0.86, '#6b4a35', i); lit(k, x, y + 0.05, z - 0.03, 0.86, 0.26, 0.87, '#ffe3ae', i); awning(k, x, y + g, z + 0.39, 0.96, 0.13, 0.09, '#1f5fa8', i); const n = Math.max(2, Math.round((h - g) / 0.5)), s = (h - g) / n; for (let f = 0; f < n; f++) { const t = [0, 0.08, -0.06][f % 3], w = 0.86 - (f % 2) * 0.12; k.box(x + t, y + g + f * s, z - 0.06, w, s - 0.03, 0.78, k.pick(['#eef2f4', '#d8c9ae', '#b9cbd3']), i); k.box(x + t - 0.12, y + g + f * s + s * 0.25, z + 0.335, 0.3, s * 0.45, 0.015, k.rnd() < 0.4 ? '#ffe9b8' : '#5f7a88', i); k.box(x + t + 0.24, y + g + f * s + 0.03, z + 0.37, 0.13, 0.11, 0.08, '#dfe6e8', i); }
        for (const q of [-0.36, -0.18, 0, 0.18, 0.36]) lantern(k, x + q, y + 0.25, z + 0.5, 0.1, i); for (const [a, c] of [[-0.44, '#e0b03a'], [0.42, '#d7483c']]) for (const f of [0, 0.09]) k.box(x + a, y + f, z + 0.44, 0.13, 0.08, 0.1, c, i); const H = Math.min(1.3, (h - g) * 0.7), b = y + g + 0.2; k.sign([x + 0.44, b, z + 0.36], [x + 0.44 + H / 4, b, z + 0.36], [x + 0.44 + H / 4, b + H, z + 0.36], [x + 0.44, b + H, z + 0.36], Math.floor(k.rnd() * 8), i);
      },
    ],
    office: [
      (k, x, y, z, W, h, i) => {                           // a merchant office of the 1930s: brown tiles, a round corner, arches below and a green copper edge
        const g = 0.62, c = k.pick(['#a87a5a', '#b98a66', '#9a6f55']); k.box(x, y, z, 0.98, g, 0.92, '#d9cdb4', i); k.box(x, y + g, z, 0.94, h - g - 0.1, 0.88, c, i); for (const q of [-0.32, 0, 0.32]) { lit(k, x + q, y + 0.04, z + 0.01, 0.17, 0.3, 0.915, '#fff0cf', i); k.rounded(x + q, y + 0.34, z + 0.462, 0.002, 0.085, 0.085, () => 1, '#7a5a44', i, 1, 12); k.box(x + q, y + 0.34, z + 0.465, 0.17, 0.03, 0.01, '#5f4a3a', i); } sash(k, x, y + g + 0.05, z, 0.88, h - g - 0.3, 0.88, 4, Math.max(3, Math.round((h - g) / 0.5)), '#4f6a74', i, '#d9cdb4');
        for (const q of [-0.45, 0.45]) k.box(x + q, y + g, z, 0.06, h - g, 0.93, '#d9cdb4', i); k.box(x, y + h - 0.12, z, 1.04, 0.12, 0.98, '#5f9f8b', i); k.box(x - 0.2, y + h, z - 0.2, 0.36, 0.2, 0.36, c, i); tank(k, x + 0.24, y + h, z - 0.2, 0.1, 0.18, '#cfd6d8', i);
      },
      (k, x, y, z, W, h, i) => {                           // a very thin office: an open zigzag stair on one side, a column of small signs on the other
        const w = 0.56, X = x + 0.02, n = Math.max(5, Math.round(h / 0.4)), s = h / n; k.box(X, y, z, w, h, 0.86, '#eef2f4', i); strips(k, X, y, z, w, h, 0.86, n, '#7fa6b8', i); for (let f = 0; f < n; f++) { const Y = y + f * s, d = f % 2 ? 1 : -1; k.beam([X - w / 2 - 0.11, Y, z - d * 0.3], [X - w / 2 - 0.11, Y + s, z + d * 0.3], 0.05, '#8fa0ab', i); k.box(X - w / 2 - 0.11, Y + s - 0.03, z + d * 0.36, 0.18, 0.03, 0.16, '#6f8794', i); if (f > 0 && f < n - 1) lit(k, X + w / 2 + 0.1, Y + 0.03, z + 0.36, 0.18, s * 0.78, 0.05, k.pick(['#dff0ff', '#ffd9a0', '#bfe6ff', '#ffb0a0', '#c9f0dc']), i); } k.box(X + w / 2 + 0.015, y + s, z + 0.36, 0.03, h - s * 2, 0.06, '#6f8794', i); lit(k, X, y + 0.05, z, w * 0.8, s * 0.6, 0.88, '#fff0cf', i); k.box(X, y + h, z - 0.1, 0.3, 0.2, 0.4, '#c3ccd1', i); hedge(k, x + 0.42, y, z + 0.1, 0.14, 0.6, i, 0.12);
      },
    ],
    round: [
      (k, x, y, z, W, h, i) => row(x, W, 1.8, (X, w, q) => {   // 25+: tower flats: white balcony grids, dark glass corners, a place for helicopters on top
        const H = h * (q % 2 ? 0.86 : 1) - 0.25, a = w - 0.12; podium(k, X, y, z, w - 0.02, 0.45, '#cfd6d8', i); flats(k, X, y + 0.45, z, a * 0.92, H - 0.45, 0.84, i, { wall: '#e9edee', glass: '#6f8b98', rail: '#ffffff', out: 0.1 }); for (const s of [-1, 1]) k.block(X + s * a * 0.42, y + 0.45, z, a * 0.2, H - 0.45, 0.94, '#5f8296', i); k.box(X, y + 0.45, z + 0.46, 0.05, H - 0.45, 0.1, '#ffffff', i); k.box(X, y + H, z, a * 0.7, 0.14, 0.7, '#8fa0ab', i); k.rounded(X, y + H + 0.14, z, 0.05, Math.min(0.42, a * 0.44), 0.42, () => 1, '#5f8f7a', i, 1, 16); for (const [b, c] of [[-0.1, 0.05], [0.1, 0.05]]) k.box(X + b, y + H + 0.19, z, c, 0.012, 0.26, '#ffffff', i); k.box(X, y + H + 0.19, z, 0.2, 0.012, 0.05, '#ffffff', i); k.beacon(X + a * 0.4, y + H + 0.2, z);
      }),
    ],
    twin: [
      (k, x, y, z, W, h, i) => {                           // 50+: two river-side offices with upright white blades, a stepped garden between them
        const w = Math.max(0.42, W * 0.37), o = W / 2 - w / 2 - 0.01, g = W - 2 * w; for (let f = 0; f < 3; f++) { k.box(x, y, z - 0.1 - f * 0.12, g + 0.04, 0.35 * (f + 1), 0.86 - f * 0.24, '#d9cdb4', i); k.box(x, y + 0.35 * (f + 1), z + 0.33 - f * 0.25, g * 0.9, 0.09, 0.12, '#5f9f52', i); }
        for (const s of [-1, 1]) { const X = x + s * o, H = s > 0 ? h : h * 0.9; k.block(X, y, z, w, H - 0.2, 0.92, s > 0 ? '#7fabc0' : '#93b6c2', i); const m = Math.max(2, Math.round(w / 0.2)); for (let q = 0; q <= m; q++) k.box(X + (q / m - 0.5) * w, y + 0.5, z + 0.48, 0.03, H - 0.6 - ((q * 3) % 4) * 0.12, 0.09, '#f6f8f8', i); for (let q = 1; q < 4; q++) k.box(X + w / 2 + 0.03, y + 0.5, z + (q / 4 - 0.5) * 0.9, 0.08, H - 0.6, 0.03, '#f6f8f8', i); k.box(X, y, z, w + 0.02, 0.45, 0.96, '#c9b99a', i); lit(k, X, y + 0.06, z, w * 0.86, 0.28, 0.98, '#fff0cf', i); lit(k, X, y + H - 0.2, z, w * 0.9, 0.1, 0.84, '#bfe6ff', i); k.box(X, y + H - 0.1, z, w, 0.08, 0.92, '#dfe6e8', i); k.beacon(X, y + H + 0.1, z); }
      },
    ],
    cocoon: [
      (k, x, y, z, W, h, i) => {                           // 100+: blue glass held by huge white crosses, lines of blue light along the edges
        const w = Math.min(W, 2.7) - 0.12, p = 0.7, n = Math.max(2, Math.round((h - p) / 1.9)), s = (h - p - 0.2) / n, a = w / 2, b = 0.47; podium(k, x, y, z, W, p, '#e4e8e8', i); k.block(x, y + p, z, w, h - p - 0.2, 0.9, '#6f9fbe', i); for (let f = 0; f < n; f++) { const Y = y + p + f * s; for (const e of [-1, 1]) { k.beam([x - e * a, Y, z + b], [x + e * a, Y + s, z + b], 0.075, '#f6f8f8', i); k.beam([x + a + 0.02, Y, z + e * b], [x + a + 0.02, Y + s, z - e * b], 0.075, '#f6f8f8', i); } k.box(x, Y + s - 0.04, z, w + 0.08, 0.08, 1, '#f6f8f8', i); } for (const q of [-a, a]) lit(k, x + q, y + p, z + b, 0.05, h - p - 0.2, 0.05, '#7fd0ff', i); k.box(x, y + h - 0.2, z, w * 0.7, 0.26, 0.6, '#8fa9b8', i); k.beacon(x, y + h + 0.1, z);
      },
    ],
    garden: [
      (k, x, y, z, W, h, i) => {                           // a rose garden: beds in rows, white arches with roses, a path in the middle
        k.lawn(x, y, z, 1.06, 1.06, i); path(k, x, y, z, 0.2, 1.06, i, '#ddd6c6'); for (const s of [-1, 1]) for (let b = 0; b < 4; b++) { k.box(x + s * 0.32, y, z - 0.38 + b * 0.25, 0.36, 0.06, 0.12, '#4d8550', i); for (let q = 0; q < 5; q++) k.box(x + s * 0.32 + (q - 2) * 0.07, y + 0.06, z - 0.38 + b * 0.25 + (q % 2) * 0.03, 0.05, 0.045, 0.05, ['#e8657f', '#ffffff', '#f2c4d0', '#f1cf6a'][b], i); } for (const b of [-0.3, 0.1]) { for (const s of [-0.12, 0.12]) k.box(x + s, y, z + b, 0.022, 0.32, 0.022, '#ffffff', i); k.beam([x - 0.12, y + 0.32, z + b], [x, y + 0.42, z + b], 0.05, '#5f9f52', i); k.beam([x, y + 0.42, z + b], [x + 0.12, y + 0.32, z + b], 0.05, '#e8657f', i); }
      },
      (k, x, y, z, W, h, i) => {                           // a playground: swings, a climbing hill with slides, a sand pit
        k.lawn(x, y, z, 1.06, 1.06, i); k.box(x + 0.04, y, z + 0.1, 0.86, 0.025, 0.74, '#ecdcb4', i); k.rounded(x + 0.12, y, z + 0.06, 0.34, 0.26, 0.26, (t) => Math.sqrt(1 - t * t * 0.9), '#5fb3b3', i, 4, 12); for (const [a, b] of [[0.42, 0.06], [0.12, 0.42]]) k.beam([x + 0.12 + (a - 0.12) * 0.3, y + 0.3, z + 0.06 + (b - 0.06) * 0.3], [x + a, y + 0.05, z + b], 0.1, '#f1cf6a', i); for (const q of [-0.2, 0.0]) k.box(x + 0.12, y + 0.1 + q * 0.2, z + 0.31, 0.12, 0.12, 0.03, '#2f6f7a', i);
        for (const b of [-0.2, 0.2]) for (const s of [-0.07, 0.07]) k.beam([x - 0.34 + s, y, z + b], [x - 0.34, y + 0.42, z + b], 0.022, '#1f6fb8', i); k.beam([x - 0.34, y + 0.42, z - 0.2], [x - 0.34, y + 0.42, z + 0.2], 0.022, '#1f6fb8', i); for (const b of [-0.08, 0.08]) { k.box(x - 0.34, y + 0.13, z + b, 0.05, 0.015, 0.09, '#e2513f', i); k.box(x - 0.34, y + 0.14, z + b, 0.008, 0.28, 0.008, '#aeb9bf', i); } for (const q of [-0.4, 0, 0.42]) tree(k, x + q, y, z - 0.42, 0.17, 0.85, 'round', q ? '#6fae5a' : '#f0c3d3', i);
      },
    ],
    pond: [
      (k, x, y, z, W, h, i) => {                           // a corner of the castle moat: high stone walls, dark water, pines and cherry trees
        k.lawn(x, y, z, 1.1, 1.1, i); const t = y + 0.03; k.pool([x - 0.54, t, z + 0.4], [x + 0.54, t, z + 0.4], [x + 0.54, t, z - 0.1], [x - 0.54, t, z - 0.1], '#ffffff', i); for (let b = 0; b < 3; b++) for (let q = 0; q < 7; q++) k.box(x - 0.46 + q * 0.152 + (b % 2) * 0.03, y + b * 0.11, z - 0.2 - b * 0.03, 0.145, 0.105, 0.16, k.pick(['#a89f90', '#b8b0a2', '#9a9284']), i); k.lawn(x, y + 0.32, z - 0.4, 1.1, 0.3, i); k.box(x, y, z - 0.42, 1.08, 0.33, 0.26, '#a89f90', i); pine(k, x - 0.3, y + 0.33, z - 0.42, 0.75, i); tree(k, x + 0.24, y + 0.33, z - 0.42, 0.22, 0.75, 'round', '#f0c3d3', i, 0.35); k.box(x, y, z + 0.43, 1.08, 0.05, 0.06, '#c9c4b8', i); hedge(k, x - 0.24, y, z + 0.5, 0.5, 0.07, i); willow(k, x + 0.44, y, z + 0.46, 0.13, 0.7, i);
      },
    ],
    tree: [
      null,
      (k, x, y, z, W, h, i) => { k.lawn(x, y, z, 1, 1, i); tree(k, x, y, z, 0.42, 1.25, 'round', '#f0c3d3', i, 0.35); k.box(x, y + 0.01, z, 0.7, 0.012, 0.6, '#f6dbe4', i); },   // a cherry tree, petals on the grass
      (k, x, y, z, W, h, i) => { k.lawn(x, y, z, 1, 1, i); tree(k, x, y, z, 0.36, 1.5, 'round', '#5f9f52', i, 0.35); k.bench(x + 0.24, y, z + 0.3, i); },
    ],
    meadow: [
      (k, x, y, z, W, h, i) => {                           // a plum orchard and lawn below the castle, picnic sheets on the grass
        k.lawn(x, y, z, W + 0.06, 1.1, i); path(k, x, y, z + 0.1, W + 0.06, 0.13, i, '#ddd6c6'); row(x, W, 0.5, (X, w, q) => { tree(k, X, y, z - 0.36 + (q % 2) * 0.14, 0.2, 0.75, 'round', ['#f0c3d3', '#ffffff', '#e58fae'][q % 3], i, 0.35); }); row(x, W, 1, (X, w, q) => { k.box(X - 0.12, y, z + 0.34, 0.26, 0.02, 0.2, q % 2 ? '#1f6fb8' : '#5fb3b3', i); k.box(X - 0.16, y + 0.02, z + 0.34, 0.07, 0.06, 0.07, '#b98a66', i); tree(k, X + w * 0.36, y, z + 0.36, 0.2, 1, 'round', '#5f9f52', i); });
      },
    ],
    corner: [
      (k, x, y, z) => { k.lawn(x, y, z, 1.2, 1.2); path(k, x, y, z + 0.06, 0.94, 0.7, undefined, '#ddd6c6'); for (const [q, c] of [[-0.3, '#d7483c'], [-0.12, '#eef2f4'], [0.06, '#1f6fb8']]) { k.box(x + q, y + 0.02, z - 0.1, 0.16, 0.38, 0.15, c); lit(k, x + q, y + 0.18, z - 0.02, 0.12, 0.17, 0.012, '#eef8ff'); k.box(x + q, y + 0.07, z - 0.02, 0.12, 0.05, 0.012, '#3d4a55'); } k.bench(x + 0.32, y + 0.02, z + 0.1); tree(k, x + 0.4, y, z - 0.36, 0.2, 0.95, 'round', '#6fae5a'); tree(k, x - 0.42, y, z + 0.44, 0.16, 0.7, 'round', '#f0c3d3'); },   // drink machines and a bench
      null,
      (k, x, y, z) => { k.lawn(x, y, z, 1.2, 1.2); path(k, x, y, z + 0.1, 0.9, 0.6, undefined, '#ddd6c6'); stall(k, x - 0.12, y, z, '#d7483c', undefined, 0.46, ['#c98a4a', '#e0a050', '#c98a4a']); for (const q of [-0.24, 0]) lantern(k, x + q, y + 0.26, z + 0.16, 0.09); stools(k, x + 0.32, y, z + 0.2, undefined, '#d7483c'); tree(k, x + 0.36, y, z - 0.38, 0.22, 1.05, 'round', '#5f9f52'); },
    ],
  },
  kerb: {                                                  // ginkgo and cherry trees, stone lamps, and red paper lanterns over the pavement; the canal is in front
    light: '#fff0d0',
    lamp(k, x, y, z) { k.box(x, y, z, 0.08, 0.12, 0.08, '#8fa0ab'); k.box(x, y, z, 0.035, 0.72, 0.035, '#5f7380'); for (const s of [-0.09, 0.09]) { k.box(x + s / 2, y + 0.68, z, 0.1, 0.02, 0.02, '#5f7380'); lit(k, x + s, y + 0.7, z, 0.075, 0.1, 0.075, '#fff6e0'); } },
    tree: (k, x, y, z, s = 1) => tree(k, x, y, z, 0.17 * s, (0.95 + k.rnd() * 0.15) * s, 'tall', k.pick(['#e9c34a', '#a9bf52', '#7fb565']), undefined, 0.36),
    side(k, x, y, a, b) { const n = 4, at = (q) => a + ((b - a) * q) / n; for (let q = 0; q <= n; q++) k.box(x, y, at(q), 0.03, 0.78, 0.03, '#5f7380'); for (let q = 0; q < n; q++) { k.beam([x, y + 0.76, at(q)], [x, y + 0.7, (at(q) + at(q + 1)) / 2], 0.012, '#3d4a55'); k.beam([x, y + 0.7, (at(q) + at(q + 1)) / 2], [x, y + 0.76, at(q + 1)], 0.012, '#3d4a55'); for (const t of [0.25, 0.5, 0.75]) lit(k, x, y + 0.6, at(q) + (at(q + 1) - at(q)) * t, 0.065, 0.09, 0.065, '#ff8a70'); } },
  },
  tells: {     // what each model and its other versions are, for the person who walks past
    tree: ['Ginkgo tree', null, 'A cherry tree|Petals on the grass'],
    meadow: [null, 'A plum orchard and lawn below the castle|Picnic sheets on the grass'],
    house: ['Street food shop|A food stall with an octopus on the roof, or a tiled shop with lanterns', 'A row of three old wooden houses under one long tiled roof|Flower pots at every door', 'A pencil house of three floors in grey metal|Washing on the roof terrace'],
    garden: [null, 'A rose garden|Beds in rows, white arches with roses, a path in the middle', 'A playground|Swings, a climbing hill with slides, a sand pit'],
    shop: ['Dotonbori shop|A loud shop: roof board, big sea creature, hanging signs', 'The mouth of a covered shopping street|Shops left and right, a round glass roof, a big blank clock', 'A standing bar on the corner with blocks of rooms piled on top|Red lanterns, crates outside'],
    pond: [null, 'A corner of the castle moat|High stone walls, dark water, pines and cherry trees'],
    office: ['Big sign tower|A plain slab that is mostly one giant sign, with a few window bands', 'A merchant office of the 1930s|Brown tiles, a round corner, arches below and a green copper edge', 'A very thin office|An open zigzag stair on one side, a column of small signs on the other'],
    round: ['Gate tower|A round office tower with a city expressway running through it', 'Tower flats|White balcony grids, dark glass corners, a place for helicopters on top'],
    twin: ['Floating garden|Two glass towers that carry one garden deck with a round opening', 'Two river-side offices with upright white blades|A stepped garden between them'],
    cocoon: ['Brick base tower|After Nakanoshima Festival Tower: open columns, a brick lower part with round corners, a truss floor, a tall ribbed tower', 'Blue glass held by huge white crosses|Lines of blue light along the edges'],
    sky: ['Stepped giant|Three glass blocks stepping back, a garden on each step'],
  },
  secrets: [   // stories about the city, for the person who walks there
    { kind: 'plaque', sign: 'Osaka Castle', title: 'The castle of Hideyoshi', text: 'Toyotomi Hideyoshi began the castle in 1583. Lightning burned down the main tower in 1665, and it took until 1931 before a new one stood here, made of concrete.', link: 'https://en.wikipedia.org/wiki/Osaka_Castle' },
    { kind: 'shop', sign: 'Takoyaki', title: 'Little octopus balls', text: 'A street seller called Tomekichi Endo made the first takoyaki in Osaka in 1935: round balls of batter with a piece of octopus inside.', link: 'https://en.wikipedia.org/wiki/Takoyaki' },
    { kind: 'shop', sign: 'Instant noodles', title: 'The noodles of Mr. Ando', text: 'In 1958 Momofuku Ando of Ikeda, just north of the city, sold the first instant noodles in the world. He had found out how to dry them in hot oil. Ikeda has a museum about it.', link: 'https://en.wikipedia.org/wiki/Momofuku_Ando' },
    { kind: 'gem', sign: 'Tsūtenkaku', title: 'Rub his feet', text: 'The first Tsūtenkaku, from 1912, copied both the Eiffel Tower and the Arc de Triomphe. In the tower of today sits Billiken. Rub the soles of his feet and make a wish.', link: 'https://en.wikipedia.org/wiki/Ts%C5%ABtenkaku' },
    { kind: 'gem', sign: 'Glico Man', title: '300 metres on one candy', text: 'The running man of Dōtonbori has been here since 1935. He advertises a caramel whose energy was said to be enough to run 300 metres.', link: 'https://en.wikipedia.org/wiki/Glico_Man' },
    { kind: 'lantern', sign: 'Bunraku', title: 'Three people, one puppet', text: 'The puppet theatre bunraku began in Osaka in the 17th century. Each main puppet needs three people, who move it together as if it were alive.', link: 'https://en.wikipedia.org/wiki/Bunraku' },
    { kind: 'lantern', sign: 'Tenjin Matsuri', title: 'Boats in the summer night', text: 'On 24 and 25 July a procession of boats goes along the Ōkawa river. Tenjin Matsuri is one of the three great festivals of Japan. The legend says that it began in 951.', link: 'https://en.wikipedia.org/wiki/Tenjin_Matsuri' },
    { kind: 'plaque', sign: 'Shitennō-ji', title: 'Prince Shōtoku\'s temple', text: 'Prince Shōtoku founded Shitennō-ji in 593. It is sometimes called the first Buddhist temple in Japan.', link: 'https://en.wikipedia.org/wiki/Shitenn%C5%8D-ji' },
    { kind: 'gem', sign: 'Kongō Gumi', title: 'A company from the year 578', text: 'The temple builders Kongō Gumi of Osaka started in 578. One family ran the company until 2006, for more than 1,400 years. It still builds temples today.', link: 'https://en.wikipedia.org/wiki/Kong%C5%8D_Gumi' },
    { kind: 'plaque', sign: 'Dōjima', title: 'Rice was money', text: 'In 1697 merchants of Osaka set up the Dōjima Rice Exchange. The price of rice for the whole country was made here, long before most cities had a stock market.', link: 'https://en.wikipedia.org/wiki/D%C5%8Djima_Rice_Exchange' },
    { kind: 'lantern', sign: 'Kuidaore', title: 'Eat until you drop', text: 'People in Osaka have a word for how much they love food: kuidaore, to eat until you fall over. They love to laugh as well, and the city is the home of manzai comedy.', link: 'https://en.wikipedia.org/wiki/Osaka' },
    { kind: 'gem', sign: 'Tower of the Sun', title: 'The summer of the moon rock', text: 'Expo \'70 was the first world\'s fair in Asia, and 64 million people came. They queued to see a rock from the moon. The Tower of the Sun still stands in the park.', link: 'https://en.wikipedia.org/wiki/Expo_%2770' },
  ],
  places: [{ name: 'Osaka Castle', is: 'The castle of Toyotomi Hideyoshi, the tower of today is from 1931', at: [27.8, 16.1, -8] }, { name: 'Tsutenkaku', is: 'Inside sits Billiken, rub the soles of his feet and make a wish', at: [-27.6, 17.5, 5] }, { name: 'Tempozan Ferris Wheel', is: 'A wheel of 112 metres, its lights tell the weather', at: [-28, 11.9, -9] }, { name: 'Dotonbori', is: 'Canal from 1615, today a street of food and giant bright signs', at: [1.5, 1.1, 17.1] }, { name: 'Minato Bridge', is: 'Bridge from 1974 with two decks, 983 metres long', at: [30.8, 5.8, 16.9] }],   // each gets a small pin that opens Google Maps
  landmarks({ water, sail, THREE, add, slab, std, box, block, beam, solid, rounded, beacon, canvas, rnd, pick, parkMat, onMode }) {
    const glowMat = () => new THREE.MeshBasicMaterial(), tint = (key) => { const m = glowMat(); onMode((mode, c) => m.color.set(c[key])); return m; };
    const canal = water(tint('canal'), { flow: [0.5, 0], scale: 2.6 }), led = tint('led'), wheelLed = tint('wheel');

    // Osaka Castle: moat, stone base, five green roofs, black and gold top floor
    { const X = 27.8, Z = -8, K = 1.22, V = (y) => 3.1 + (y - 3.9) * K, G = (s, u, o, y) => { const [nx, nz, ax, az] = SIDES[s]; return [X + nx * o + ax * u, y, Z + nz * o + az * u]; }, P = (s, u, o, y) => G(s, u * K, o * K, V(y)), F = (...a) => solid(...a);   // the keep is drawn at 1 and scaled by K
      const lit = (color, e) => { const m = std({ color, emissive: '#ffd9a0' }); onMode((mode) => (m.emissiveIntensity = mode === 'night' ? e : 0)); return m; }, plaster = lit(WHITE, 0.62), black = lit('#2f2a2e', 0.03);
      add(slab(9.1, 12, 2.6, 0.05), parkMat, X, 0, Z); add(slab(8.8, 9.4, 0.8, 0.03), canal, X, 0.05, Z);
      const stones = (y0, y1, a, b) => { const n = Math.round((y1 - y0) / 0.42), m = 9, R = (t) => b + (a - b) * Math.pow(1 - t, 1.7); for (let s = 0; s < 4; s++) for (let j = 0; j < n; j++) for (let k = 0; k < m; k++) { const t0 = j / n, t1 = (j + 1) / n, r0 = R(t0), r1 = R(t1), u = (k / m) * 2 - 1, v = ((k + 1) / m) * 2 - 1, Y = (t) => y0 + (y1 - y0) * t; F(G(s, u * r0, r0, Y(t0)), G(s, v * r0, r0, Y(t0)), G(s, v * r1, r1, Y(t1)), G(s, u * r1, r1, Y(t1)), pick([STONE, '#b5ac9c', '#9a9184', '#aca28f']), -1); } F(G(0, -b, b, y1), G(0, b, b, y1), G(0, b, -b, y1), G(0, -b, -b, y1), '#cfc6b2', -1); };
      stones(0.05, 0.9, 3.95, 3.75); stones(0.9, 3.1, 3.6, 2.95);
      const walls = (y, r, h, m, trim) => { add(new THREE.BoxGeometry(2 * r * K, h * K, 2 * r * K), m, X, V(y + h / 2), Z).castShadow = true; if (!trim) for (let s = 0; s < 4; s++) for (let k = -2; k <= 2; k++) if (k) { const u = k * r * 0.36, w = r * 0.09, q = (v, t) => P(s, u + v, r + 0.02, y + h * t); F(q(-w, 0.42), q(w, 0.42), q(w, 0.74), q(-w, 0.74), '#3a3438', -1); } if (trim) for (let s = 0; s < 4; s++) { const e = (u0, y0, u1, y1, t) => beam(P(s, u0, r + 0.02, y0), P(s, u1, r + 0.02, y1), t, trim); e(-r, y + h * 0.12, r, y + h * 0.12, 0.09); e(-r, y + h * 0.62, r, y + h * 0.62, 0.05); for (const q of [-1, -0.33, 0.33, 1]) e(q * r, y, q * r, y + h * 0.8, 0.07); } };
      const eaves = (y, a, b, rise) => { const U = [-1, -0.72, -0.3, 0.3, 0.72, 1], lift = (u) => 0.24 * Math.pow(Math.abs(u), 5); for (let s = 0; s < 4; s++) for (let k = 0; k < 5; k++) { const u = U[k], v = U[k + 1], p = P(s, u * a, a, y + lift(u)), q = P(s, v * a, a, y + lift(v)), dn = (e) => [e[0], e[1] - 0.12, e[2]]; F(p, q, P(s, v * b, b, y + rise), P(s, u * b, b, y + rise), PATINA, -1); F(dn(p), dn(q), q, p, '#fbf0cf', -1); F(P(s, u * b, b, y - 0.1), P(s, v * b, b, y - 0.1), dn(q), dn(p), '#e9e0cc', -1); } for (let s = 0; s < 4; s++) beam(P(s, a, a, y + 0.27), P(s, b, b, y + rise + 0.03), 0.1, '#3c8272'); };
      const gable = (s, u, o, y, w, g, deep) => { const A = P(s, u - w, o, y), B = P(s, u + w, o, y), T = P(s, u, o, y + g), a = P(s, u - w, o - deep, y), b = P(s, u + w, o - deep, y), t = P(s, u, o - deep, y + g), k = (v, h, d = 0) => P(s, u + v, o - 0.07 + d, y + h); F(B, b, t, T, PATINA, -1); F(a, A, T, t, PATINA, -1); F(k(-w * 0.9, 0), k(w * 0.9, 0), k(0, g * 0.92), k(0, g * 0.92), WHITE, -1); beam(A, T, 0.11, '#fbf0cf'); beam(B, T, 0.11, '#fbf0cf'); F(k(-w * 0.2, g * 0.42, 0.03), k(w * 0.2, g * 0.42, 0.03), k(0, g * 0.8, 0.03), k(0, g * 0.8, 0.03), GOLD, -1); beam(T, t, 0.1, '#3c8272'); };
      // floor height, wall half width, eave half width, for the five visible storeys
      walls(3.9, 2.3, 1.45, plaster); eaves(5.35, 2.95, 2.05, 0.62);
      walls(5.85, 2.05, 1.3, plaster); eaves(7.15, 2.6, 1.7, 0.65);
      walls(7.7, 1.72, 1.15, plaster); eaves(8.85, 2.25, 1.35, 0.6);
      walls(9.35, 1.38, 1.0, plaster); eaves(10.35, 1.85, 1.2, 0.45);
      for (const s of [0, 2]) { gable(s, 0, 2.7, 5.55, 1.25, 1.3, 1.3); gable(s, 0, 2.05, 9.0, 0.8, 0.85, 0.9); } for (const s of [1, 3]) { for (const u of [-1.1, 1.1]) gable(s, u, 2.7, 5.5, 0.8, 0.85, 1); gable(s, 0, 2.38, 7.35, 1.15, 1.15, 1.2); }
      box(X, V(10.72), Z, 2.9 * K, 0.1, 2.9 * K, '#2b2629'); for (let s = 0; s < 4; s++) beam(P(s, -1.42, 1.42, 11.1), P(s, 1.42, 1.42, 11.1), 0.07, GOLD); walls(10.82, 1.12, 1.25, black, GOLD);
      for (let s = 0; s < 4; s++) for (const q of [-0.66, 0.66]) box(...P(s, q, 1.15, 11.05), 0.4, 0.36, 0.4, GOLD);
      eaves(12.05, 1.85, 1.05, 0.5);
      { const y = V(12.55), r = V(13.6), a = 1.2 * K, b = 1.05 * K, c = 1.05 * K; F([X - a, y, Z + b], [X + a, y, Z + b], [X + a, r, Z], [X - a, r, Z], PATINA, -1); F([X + a, y, Z - b], [X - a, y, Z - b], [X - a, r, Z], [X + a, r, Z], PATINA, -1); for (const q of [-1, 1]) { F([X + q * c, y, Z + q * b], [X + q * c, y, Z - q * b], [X + q * c, r - 0.06, Z], [X + q * c, r - 0.06, Z], WHITE, -1); for (const p of [-1, 1]) beam([X + q * a, y, Z + p * b], [X + q * a, r, Z], 0.1, '#fbf0cf'); box(X + q * (c + 0.07), y + 0.35, Z, 0.08, 0.3, 0.3, GOLD); beam([X + q * c, r, Z], [X + q * (c + 0.2), r + 0.38, Z], 0.22, GOLD); beam([X + q * (c + 0.2), r + 0.34, Z], [X + q * (c - 0.08), r + 0.8, Z], 0.13, GOLD); } beam([X - a, r, Z], [X + a, r, Z], 0.16, '#3c8272'); }
      box(X, 0.05, Z + 4.4, 1.1, 0.35, 1.7, '#cfc6b2'); }

    // Tsutenkaku: arched legs, slim lattice shaft, wide deck and round weather light
    { const X = -27.6, Z = 5, S = '#c9d0d4', D = '#8f9aa3', r = (y) => 0.86 + 1.75 * Math.pow(Math.max(0, 1 - y / 5.2), 1.8) + 0.12 * (1 - y / 13), Q = [[-1, -1], [1, -1], [1, 1], [-1, 1]], N = 12, H = 13;
      for (let i = 0; i < N; i++) { const y0 = (i / N) * H, y1 = ((i + 1) / N) * H, a = r(y0), b = r(y1); Q.forEach(([sx, sz], k) => { const [tx, tz] = Q[(k + 1) % 4], P = (s, t, q, y) => [X + s * q, y + 0.05, Z + t * q]; beam(P(sx, sz, a, y0), P(sx, sz, b, y1), i < 4 ? 0.34 : 0.22, S); if (i > 1) beam(P(sx, sz, b, y1), P(tx, tz, b, y1), 0.12, S); if (i > 2) { beam(P(sx, sz, a, y0), P(tx, tz, b, y1), 0.09, D); beam(P(tx, tz, a, y0), P(sx, sz, b, y1), 0.09, D); } }); }
      block(X, 2.3, Z, 3.1, 1.0, 3.1, '#e9e1d2', -1); box(X, 3.3, Z, 3.3, 0.14, 3.3, RED); box(X, 0, Z, 0.9, H, 0.9, '#7f8a94');
      // a vertical neon board on the two faces you see, and light tubes on the corners
      const word = canvas(128, 768, (g) => { g.fillStyle = '#16245c'; g.fillRect(0, 0, 128, 768); g.strokeStyle = '#ffd21f'; g.lineWidth = 8; g.strokeRect(8, 8, 112, 752); g.fillStyle = '#fff'; g.font = '104px "Potta One",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; [...'コミット大阪'].forEach((c, k) => g.fillText(c, 64, 74 + k * 124)); }), neon = new THREE.MeshBasicMaterial({ map: word }), face = new THREE.PlaneGeometry(1.25, 7.5); onMode((mode) => neon.color.setScalar(mode === 'night' ? 1.35 : 0.95));
      add(face, neon, X, 8.4, Z + 1.13); add(face.clone().rotateY(Math.PI / 2), neon, X + 1.13, 8.4, Z);
      for (const [sx, sz] of Q) add(new THREE.BoxGeometry(0.13, 8.4, 0.13), led, X + sx * 1.02, 8.7, Z + sz * 1.02);
      rounded(X, 12.6, Z, 0.6, 1.95, 1.95, (t) => 0.55 + 0.45 * t, '#d9dfe2', -1, 1, 8); rounded(X, 13.2, Z, 0.8, 1.95, 1.95, () => 1, '#cfe0e6', -1, 1, 8); rounded(X, 14, Z, 0.16, 2.1, 2.1, () => 1, GOLD, -1, 1, 8); rounded(X, 14.16, Z, 0.75, 1.45, 1.45, () => 1, '#d9dfe2', -1, 1, 8); rounded(X, 14.91, Z, 0.14, 1.6, 1.6, () => 1, GOLD, -1, 1, 8);
      add(new THREE.CylinderGeometry(2.0, 2.0, 0.12, 8, 1, true).rotateY(Math.PI / 8), led, X, 13.2, Z);
      add(new THREE.CylinderGeometry(0.5, 0.62, 0.8, 16), led, X, 15.45, Z); box(X, 15.85, Z, 0.5, 0.25, 0.5, S); box(X, 16.1, Z, 0.08, 1.1, 0.08, S); beacon(X, 17.3, Z);
      // the low food streets around its feet
      for (const [x, z] of [[-31, 9.6], [-29.3, 10.2], [-25.7, 10.2], [-24.3, 9.2], [-24.4, 1.2], [-31.2, 1.4], [-31.3, 3.4], [-31.4, 6], [-24.3, 3], [-31.2, 7.8], [-29.4, -0.2], [-26, -0.2]]) { const h = 0.8 + rnd() * 0.7, c = pick([RED, '#ffd21f', '#1b6fd0', '#0b8f6a']); block(x, 0, z, 1.2, h, 1.1, pick(SHOPS), -1); awning({ solid }, x, 0.5, z + 0.55, 1.2, 0.2, 0.12, c, -1); box(x, h, z + 0.45, 1.1, 0.34, 0.1, c); for (const q of [-0.4, 0, 0.4]) lantern({ box }, x + q, 0.36, z + 0.72, 0.14, -1); }
    }

    // the Tempozan wheel, behind the tower
    { const X = -28, Z = -9, Y = 6.1, R = 5, N = 32, at = (k, r, z) => { const a = (k / N) * 6.28319; return [X + Math.cos(a) * r, Y + Math.sin(a) * r, Z + z]; };
      add(slab(8.4, 9.5, 3, 0.05), parkMat, X, 0, Z);
      for (const z of [-0.35, 0.35]) { for (let k = 0; k < N; k++) { beam(at(k, R, z), at(k + 1, R, z), 0.13, '#eef2f4'); beam(at(k, R * 0.88, z), at(k + 1, R * 0.88, z), 0.07, '#eef2f4'); beam(at(k, R * 0.88, z), at(k + (k % 2 ? 1 : -1), R, z), 0.05, '#dfe6ea'); } for (let k = 0; k < N; k += 2) beam([X, Y, Z + z * 1.6], at(k, R * 0.88, z), 0.045, '#dfe6ea'); add(new THREE.TorusGeometry(R * 0.94, 0.06, 6, 64), wheelLed, X, Y, Z + z * 1.25); }
      for (let k = 0; k < N; k += 2) { const p = at(k, R + 0.28, 0); box(p[0], p[1] - 0.24, p[2], 0.42, 0.46, 0.5, [RED, '#2f7fd0', GOLD, '#2fa36b'][(k / 2) % 4]); }
      for (const z of [-1, 1]) for (const q of [-1, 1]) beam([X + q * 2.5, 0, Z + z * 1.5], [X, Y, Z + z * 0.6], 0.3, '#eef2f4'); beam([X, Y, Z - 0.8], [X, Y, Z + 0.8], 0.6, RED); block(X, 0.05, Z, 4.6, 0.8, 2.2, '#e86a6a', -1); }

    // Dotonbori canal along the front, with promenades, a flat bridge and yellow river boats
    { add(slab(44, 1.3, 0.2, 0.03), canal, 0, 0.02, 17.05); for (const z of [16.32, 17.78]) { box(0, 0, z, 44, 0.12, 0.16, '#e9dfca'); }
      for (let k = 0; k < 44; k++) { const x = -21.5 + k, c = k % 2 ? RED : '#fff4e0'; if (k % 2 === 0) box(x, 0.1, 16.32, 0.04, 0.42, 0.04, '#5a4a48'); lantern({ box }, x + 0.25, 0.3, 16.32, 0.16, -1, c); }
      for (const [a, b] of [[-20.6, -7], [-3.4, 5.4], [20.6, 9]]) sail([[a, 17.05], [b, 17.05]], 0.5, () => { box(0, 0.06, 0, 2, 0.2, 0.62, '#ffd21f'); box(-0.1, 0.26, 0, 1.4, 0.1, 0.46, '#6b4a3c'); box(0.8, 0.26, 0, 0.24, 0.24, 0.46, '#ffffff'); }, 0);
      for (const x of [-5.2, 7.2]) { box(x, 0.3, 17.05, 1.2, 0.1, 1.9, '#d8d2c6'); for (const q of [-0.56, 0.56]) box(x + q, 0.4, 17.05, 0.07, 0.24, 1.9, '#4a7f86'); }
      const streaks = []; for (let k = 0; k < 46; k++) { const m = new THREE.MeshBasicMaterial({ color: pick(['#ff4f9a', '#ffd21f', '#ff5a3c', '#38d6e0', '#ffffff']), transparent: true, depthWrite: false }); add(new THREE.PlaneGeometry(0.12 + rnd() * 0.3, 1.15).rotateX(-Math.PI / 2), m, -21.4 + rnd() * 42.8, 0.058, 17.05); streaks.push(m); } onMode((mode) => streaks.forEach((m) => (m.opacity = mode === 'night' ? 0.55 : 0.12))); }

    // Minato Bridge: a red cantilever truss to the harbour islet
    { add(slab(15, 11, 5, 1.1), parkMat, 47, -1.2, 27); const A = [27, 14.5], B = [43, 24.5], L = Math.hypot(16, 10), C = '#d23c30', at = (t, y, s = 0) => [A[0] + 16 * t - (10 / L) * s, y, A[1] + 10 * t + (16 / L) * s], bump = (t) => Math.max(0, 1 - Math.abs(t - 0.24) / 0.2, 1 - Math.abs(t - 0.76) / 0.2), up = (t) => 2.7 + 2.9 * Math.pow(bump(t), 1.25), lo = (t) => 1.15 - 0.75 * bump(t), N = 26;
      for (const s of [-0.75, 0.75]) { for (let i = 0; i < N; i++) { const t = i / N, u = (i + 1) / N; beam(at(t, up(t), s), at(u, up(u), s), 0.2, C); beam(at(t, lo(t), s), at(u, lo(u), s), 0.2, C); beam(at(t, lo(t), s), at(t, up(t), s), 0.1, C); beam(at(i % 2 ? t : u, lo(i % 2 ? t : u), s), at(i % 2 ? u : t, up(i % 2 ? u : t), s), 0.1, C); } for (const t of [0.24, 0.76]) beam(at(t, -1.2, s), at(t, 0.6, s), 0.6, '#cfc6b2'); }
      for (let i = 0; i <= N; i += 2) beam(at(i / N, up(i / N), -0.75), at(i / N, up(i / N), 0.75), 0.1, C);
      for (const y of [1.35, 2.2]) for (const s of [-0.4, 0, 0.4]) beam(at(0, y, s), at(1, y, s), 0.34, '#8b959d'); }
  },
  trees({ rnd, quietTree, greenTree }) {
    for (let i = 0; i < 40; i++) { const a = rnd() * 6.283, x = Math.cos(a) * 4.1, z = Math.sin(a) * 5.6; if (Math.abs(z) > 4.75 && Math.abs(x) > 0.9) (rnd() < 0.6 ? quietTree : greenTree)(27.8 + x, 0.05, -8 + z, 0.7 + rnd() * 0.4); }
    for (let i = 0; i < 26; i++) { const a = rnd() * 6.283, q = 0.7 + rnd() * 0.25; (i % 2 ? quietTree : greenTree)(-28 + Math.cos(a) * 3.9 * q, 0.05, -9 + Math.sin(a) * 4.4 * q, 0.8 + rnd() * 0.5); }
    for (let i = 0; i < 26; i++) { const a = rnd() * 6.283, q = 0.35 + rnd() * 0.5; greenTree(47 + Math.cos(a) * 5.6 * q, -0.1, 27 + Math.sin(a) * 4 * q, 1 + rnd()); }
  },
  backdrop({ THREE, far, onMode }) {                        // the Ikoma hills with the city in front of them
    const shape = (pts, z, key) => {                        // a strip that fades into the haze at its foot
      const g = new THREE.BufferGeometry(), v = [], ix = []; pts.forEach(([x, y], k) => { v.push(x, y, 0, x, -1.2, 0); if (k) ix.push(2 * k - 2, 2 * k - 1, 2 * k + 1, 2 * k - 2, 2 * k + 1, 2 * k); }); g.setIndex(ix);
      g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(v.length), 3));
      const o = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide })); o.position.z = z; far.add(o);
      onMode((mode, c, low) => { const top = new THREE.Color(c[key]).lerp(low, 0.2), q = g.attributes.color; pts.forEach((_, k) => { q.setXYZ(2 * k, top.r, top.g, top.b); q.setXYZ(2 * k + 1, low.r, low.g, low.b); }); q.needsUpdate = true; });
    };
    const ridge = (h, a, b) => Array.from({ length: 241 }, (_, k) => { const x = -720 + k * 6; return [x, h * (0.62 + 0.38 * Math.exp(-Math.pow((x - 40) / 130, 2))) + Math.sin(x * a) * 3.2 + Math.sin(x * b + 1) * 1.6]; });
    shape(ridge(44, 0.021, 0.063), -540, 'hill2'); shape(ridge(29, 0.027, 0.081), -525, 'hill');
    const blocks = []; let q = 5; for (let x = -720; x < 720; x += 9) { q = (q * 37) % 101; const y = 5 + (q % 13); blocks.push([x, y], [x + 9, y]); } shape(blocks, -510, 'far');
  },
  flat: {
    look: {
      day: { sky: ['#7cc7ea', '#def0f8'], orb: '#fff4c2', hill: '#8db8ac', far: '#c3d4d2', roof: '#3f9481', keep: '#fffaf0', stone: '#a79d8c', black: '#2f2a2e', gold: '#e8ae1f', ink: '#17324a', walls: ['#d9e9f5', '#a8cce6', '#dfe6e6', '#a7cbe5', '#bcd8d8'], win: '#2c7c94', dim: '#00000012', ground: '#626668', label: '#ffffff', tower: '#6d7f8c', wheel: '#d23c30', board: '#1f2a5c', plot: '#5f96be' },
      night: { sky: ['#0e1a4c', '#5a92e0'], orb: '#e4edff', hill: '#444c6b', far: '#4d5471', roof: '#2f7d74', keep: '#f3dfc6', stone: '#5f5470', black: '#1a1626', gold: '#ffc83d', ink: '#eef4ff', walls: ['#25294f', '#363c55', '#1f3456', '#31364b', '#1c2747'], win: '#cfe6ff', dim: '#ffffff10', ground: '#14142e', label: '#eef4ff', tower: '#ff78b0', wheel: '#ffb14a', board: '#1a2468', plot: '#3f5ac8' },
    },
    back: (c, mode, G) => `<circle cx="${mode === 'day' ? 560 : 590}" cy="${mode === 'day' ? 88 : 52}" r="${mode === 'day' ? 34 : 18}" fill="${c.orb}"/><path fill="${c.hill}" d="M0 ${G}V196q90-22 180-8 110-34 230-20 130-26 230 4 100-20 200 12V${G}z"/>`,
    landmarks: (c, mode, G) => {
      const eave = (y, w, r) => `<path fill="${c.roof}" d="M${-w - 4} ${y - 3}Q${-w + 6} ${y - 4} ${-r} ${y - 15}H${r}Q${w - 6} ${y - 4} ${w + 4} ${y - 3}L${w} ${y + 1}H${-w}z"/>`, gable = (x, y, w, h) => `<path fill="${c.roof}" d="M${x - w - 3} ${y}L${x} ${y - h - 3}L${x + w + 3} ${y}z"/><path fill="${c.keep}" d="M${x - w + 3} ${y}L${x} ${y - h + 3}L${x + w - 3} ${y}z"/><circle cx="${x}" cy="${y - h * 0.4}" r="1.8" fill="${c.gold}"/>`, wall = (y, w, h, f = c.keep) => `<path fill="${f}" d="M${-w} ${y}h${2 * w}v-${h}h${-2 * w}z"/>`, slots = (y, w) => { let s = ''; for (let x = -w + 6; x < w - 4; x += 9) s += `M${x} ${y}h4v-6h-4z`; return `<path fill="${c.black}" opacity=".7" d="${s}"/>`; };
      const castle = `<g transform="translate(452 ${G})"><path fill="${c.stone}" d="M-72 0Q-58-24-52-56H52Q58-24 72 0z"/>${wall(-56, 46, 24)}${slots(-64, 46)}${eave(-77, 56, 42)}${wall(-90, 40, 18)}${slots(-97, 40)}${gable(0, -79, 24, 23)}${eave(-107, 49, 35)}${gable(-30, -108, 12, 12)}${gable(30, -108, 12, 12)}${wall(-120, 33, 15)}${slots(-124, 33)}${eave(-134, 41, 26)}${gable(0, -135, 15, 15)}${wall(-148, 24, 20, c.black)}<path stroke="${c.gold}" stroke-width="1.6" d="M-28-150H28M-22-160H22M-8-150v-14M8-150v-14"/>${eave(-167, 33, 22)}<path fill="${c.roof}" d="M-23-181L-20-196H20L23-181z"/><path fill="${c.gold}" d="M-21-195q-6-5-1-14 0 7 6 14zM21-195q6-5 1-14 0 7-6 14z"/></g>`;
      const tower = `<g transform="translate(250 ${G}) scale(.92)"><path fill="none" stroke="${c.tower}" stroke-width="3" d="M-25 0Q-10-26-9-60V-148M25 0Q10-26 9-60V-148M-14-36H14"/><path fill="none" stroke="${c.tower}" stroke-width="1.2" d="M-9-60 9-74-9-88 9-102-9-116 9-130-9-144M9-60-9-74 9-88-9-102 9-116-9-130 9-144"/><path fill="${c.board}" stroke="${c.gold}" d="M-6-140h12v74h-12z"/><path fill="${c.keep}" d="M-3-134h6v6h-6zM-3-122h6v6h-6zM-3-110h6v6h-6zM-3-98h6v6h-6zM-3-86h6v6h-6zM-3-74h6v-1h-6z"/><path fill="${c.keep}" d="M-11-148h22l8-8v-11h-38v11zM-14-170h28v-8h-28z"/><path fill="${c.gold}" d="M-21-167h42v-3h-42zM-16-178h32v-3h-32z"/><path fill="${c.tower}" d="M-5-181h10v-9h-10zM-.8-190h1.600v-12h-1.600z"/><path fill="${c.board}" opacity=".6" d="M-16-159h32v-4h-32z"/></g>`;
      let spokes = '', cabins = ''; for (let k = 0; k < 16; k++) { const a = (k / 16) * 6.283, x = Math.cos(a), y = Math.sin(a); spokes += `M0 0L${(x * 58).toFixed(1)} ${(y * 58).toFixed(1)}`; cabins += `<circle cx="${(x * 65).toFixed(1)}" cy="${(y * 65).toFixed(1)}" r="3.600" fill="${[c.wheel, c.gold, c.roof, c.keep][k % 4]}"/>`; }
      const wheel = `<g transform="translate(690 ${G - 92})"><path fill="none" stroke="${c.wheel}" stroke-width=".8" d="${spokes}"/><g fill="none" stroke="${c.wheel}"><circle r="60" stroke-width="2.6"/><circle r="52" stroke-width="1.2"/></g><path stroke="${c.keep}" stroke-width="4" d="M0 0L-30 92M0 0L30 92"/><circle r="6" fill="${c.gold}"/>${cabins}</g>`;
      return wheel + castle + tower;
    },
    line: { body: '#e9ecee', stripe: '#f0641e', glass: '#26333f' },
  },
};
