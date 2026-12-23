// Tokyo: Tokyo Tower, Skytree, Rainbow Bridge and Mount Fuji.
import { balconies, gable, hedge, hip, lit, parasol, path, pine, strips, tank, tree } from '../parts.js';
const PAINT = ['#e9eef1', '#d8dde0', '#a9bccb', '#b7c6cf', '#cfe0e4', '#a9b4bd', '#94a9c4', '#f4f7f8'];
const INK = '#23262b', GINKGO = '#7fb565', TILE = ['#8a6f63', '#a3aeb6', '#7d8b96', '#c9c2b6'];
const theme = {
  id: 'tokyo', city: 'Tokyo', country: 'Japan',
  signFont: '"Dela Gothic One",sans-serif', fontUrl: 'https://fonts.googleapis.com/css2?family=Dela+Gothic+One&display=swap', fontSample: 'Jan月コミットラーメンマージカラオケプッシュ居酒屋寿司薬局',
  streetName: (name, m) => `${name} ${m + 1}月`,
  quiet: 'Cherry tree', quietLine: 'Quiet days grow a cherry tree.',
  modelNames: { shop: 'Sign building', office: 'Capsule tower', round: 'Ginza showroom', twin: 'Twin city hall', sky: 'Hills tower' },
  // ice, plum, cherry, new leaves, wisteria, hydrangea, sea, sunflower, pampas grass, persimmon, maple, pine
  monthColors: ['#6fb1e8', '#b8437f', '#f59ebd', '#8ac24a', '#8a66cc', '#3a74c9', '#1fb3ad', '#f7c22b', '#c99a5b', '#f07f2e', '#cf3527', '#2b8a58'], darkText: [2, 3, 7],
  look: {
    day: { top: '#4fa9d8', low: '#e2eefa', water: '#4d9cb8', land: '#b9bfba', road: '#6f7a82', plot: '#caced1', park: '#7fb069', sun: '#fffaf0', sunI: 2.6, hemi: 1.5, win: 0, neon: 0.75, fuji: '#7d9dc6', snow: '#ffffff', hemiSky: '#ffffff', hemiGround: '#adb8bf', glow: '#000000', quiet: '#f8bccd', trees: '#4f8a5b' },
    night: { top: '#141a48', low: '#7b8fe6', water: '#3a4261', land: '#6a7291', road: '#3d3a68', plot: '#7b82a1', park: '#3f6d62', sun: '#a9bcff', sunI: 1.3, hemi: 1.35, win: 1.25, neon: 1.5, fuji: '#485279', snow: '#bcc2d9', hemiSky: '#a3afe0', hemiGround: '#444b69', glow: '#1f2437', quiet: '#e58fb4', trees: '#4f8a5b' },
  },
  paint: PAINT, roofs: ['#4b5f78', '#7a4a42', '#3f5a56'],
  offices: ['#b7c6cf', '#d8dde0', '#a9b4bd', '#e6edf1', '#9fb6c6'],
  // eight shop signs: word, background, ink
  signs: [['コミット', '#e6332a', '#fff'], ['ラーメン', '#ffd21f', '#c4161c'], ['マージ', '#0b8f6a', '#fff'], ['カラオケ', '#e0408f', '#fff'], ['プッシュ', '#1b6fd0', '#fff'], ['居酒屋', '#fff4e0', '#c4161c'], ['寿司', '#1c2f6b', '#fff'], ['薬局', '#19a35b', '#fff']],
  line: { body: '#eef1f3', stripe: '#86c61f' },           // Yamanote line
  density: 15700,                                          // people per km2, sets how crowded the pavements are
  street: { left: true, blocks: { car: 2, taxi: 1.2, van: 0.4, bus: 0.3, bicycle: 1 }, ring: { car: 7, taxi: 3, bus: 3 }, people: { person: 16 }, paint: { taxi: ['#1f2a44', '#f4c430', '#2f7d4f'], bus: ['#8fc7a5', '#f2f2ee'] } },
  roads: [{ w: 1.4, path: [[27, 14.5, 1.11], [20.9, 10.7]] }, { w: 1.2, path: [[43, 24.5, 1.11], [46.3, 26.6]] }, { w: 1.2, circle: [48.6, 28.2, 3, 2.2] }],
  models: {
  shop(k, x, y, z, W, h, i) {                              // a thin building where every floor hangs out its own sign
    const w = 0.84, d = 0.8, col = k.pick(PAINT), n = Math.max(1, Math.floor(h / 1.15)), s = h / n, X = x + w / 2, Z = z + d / 2;
    k.box(x, y, z, w, h, d, col, i);
    for (let f = 0.42; f < h - 0.1; f += 0.42) { k.box(x - 0.12, y + f - 0.2, Z, w * 0.56, 0.2, 0.02, '#5f7888', i); k.box(X, y + f - 0.2, z - 0.05, 0.02, 0.2, d * 0.6, '#5f7888', i); }
    for (let f = 0; f < n; f++) { const e = Math.floor(k.rnd() * 8), H = s * 0.86, q = Math.min(0.26, H * 0.25), b = y + f * s + s * 0.07; k.sign([X - q - 0.02, b, Z + 0.03], [X - 0.02, b, Z + 0.03], [X - 0.02, b + H, Z + 0.03], [X - q - 0.02, b + H, Z + 0.03], e, i); k.sign([X + 0.03, b, Z - 0.04], [X + 0.03, b, Z - 0.04 - q], [X + 0.03, b + H, Z - 0.04 - q], [X + 0.03, b + H, Z - 0.04], e, i); }
    k.box(x - 0.18, y + h, z - 0.15, 0.3, 0.16, 0.3, '#8f9aa3', i);
  },
  office(k, x, y, z, W, h, i) {                            // stacked capsules, one round window each, after the Nakagin tower
    const s = 0.46, rows = Math.max(3, Math.round(h / s)), H = h / rows, ring = (px, py, pz, r, side, col) => { const c = side ? [px, py, pz] : [px, py, pz], P = (a) => side ? [px, py + Math.sin(a) * r, pz - Math.cos(a) * r] : [px + Math.cos(a) * r, py + Math.sin(a) * r, pz]; for (let a = 0; a < 10; a++) k.solid(P((a / 10) * 6.28319), P(((a + 1) / 10) * 6.28319), c, c, col, i); };
    k.box(x, y, z, 0.5, h + 0.35, 0.5, '#8b8f92', i);
    for (let f = 0; f < rows; f++) for (const a of [-1, 1]) for (const b of [-1, 1]) { if (f === rows - 1 && k.rnd() < 0.45) continue; const o = 0.24 + k.rnd() * 0.07, cx = x + a * o, cz = z + b * o, Y = y + f * H, c = k.pick(['#e9e6dd', '#dedbd0', '#f1efe8']); k.box(cx, Y + 0.02, cz, 0.45, H - 0.04, 0.45, c, i);
      if (b > 0) { ring(cx, Y + H / 2, cz + 0.23, 0.145, 0, '#b9b5a8'); ring(cx, Y + H / 2, cz + 0.234, 0.115, 0, k.rnd() < 0.3 ? '#f7c66a' : '#3d5666'); } if (a > 0) { ring(cx + 0.23, Y + H / 2, cz, 0.145, 1, '#b9b5a8'); ring(cx + 0.234, Y + H / 2, cz, 0.115, 1, '#3d5666'); } }
  },
  round(k, x, y, z, W, h, i) {                             // 25+: a round glass showroom with white floors and a sign drum on the roof, after San-ai in Ginza
    const c = Math.max(1, Math.round(W / 1.2)), w = W / c;
    for (let q = 0; q < c; q++) {
      const X = x - W / 2 + w * (q + 0.5), H = h * (1 - 0.15 * Math.abs(q - (c >> 1))), b = H * 0.8, n = Math.max(3, Math.round(b / 0.42)), f = b / n;
      k.box(X - 0.1, y, z - 0.36, 0.5, H * 0.86, 0.34, '#e8e6e0', i);
      k.rounded(X, y, z, b, 0.45, 0.45, () => 1, '#8fbccf', i);
      for (let j = 0; j <= n; j++) k.rounded(X, y + j * f - (j ? 0.05 : 0), z, 0.1, 0.5, 0.5, () => 1, '#f6f5f0', i);
      k.rounded(X, y + b + 0.05, z, H * 0.05, 0.2, 0.2, () => 1, '#8f9aa3', i);
      const at = (a, Y) => [X + Math.cos(a) * 0.44, Y, z + Math.sin(a) * 0.44], y0 = y + b + H * 0.05, y1 = y + H * 0.97;
      for (let a = 0; a < 18; a++) k.glow(at(((a + 1) / 18) * 6.28319, y0), at((a / 18) * 6.28319, y0), at((a / 18) * 6.28319, y1), at(((a + 1) / 18) * 6.28319, y1), '#e5533d', i);
      k.rounded(X, y1, z, H * 0.03, 0.46, 0.46, () => 1, '#f6f5f0', i);
    }
  },
  twin(k, x, y, z, W, h, i) {                              // 50+: the metropolitan government building, granite with dark window strips
    const w = Math.min(0.46 * W, 1.15), o = W / 2 - w / 2, d = 0.86, S = '#d9d3c6', G = '#5d6d79', slab = (X, Y, ww, H, dd) => { k.box(X, Y, z, ww, H, dd, S, i); const n = Math.max(2, Math.round(ww / 0.22)); for (let q = 0; q < n; q++) { const u = X - ww / 2 + (ww / n) * (q + 0.5); k.box(u, Y + 0.12, z, (ww / n) * 0.45, H - 0.24, dd + 0.03, G, i); } for (const q of [-0.25, 0.25]) k.box(X, Y + 0.12, z + q * dd, ww + 0.03, H - 0.24, dd * 0.2, G, i); };
    slab(x, y, W, h * 0.5, d + 0.12);
    for (const q of [-1, 1]) { slab(x + q * o, y + h * 0.5, w * 0.94, h * 0.3, d); slab(x + q * o, y + h * 0.8, w * 0.62, h * 0.14, d * 0.66); k.box(x + q * o, y + h * 0.94, z, w * 0.3, h * 0.03, d * 0.3, G, i); k.mast(x + q * o, y + h * 0.97, z, h * 0.06 + 0.3, i); }
  },
  sky(k, x, y, z, W, h, i) {                               // 200+: soft-cornered glass that swells a little and closes in four petals, after the Mori JP Tower
    const N = 28, R = 16, rx = W / 2 - 0.02, rz = 0.55, shape = (t) => t < 0.35 ? 0.92 + 0.08 * Math.sin((t / 0.35) * 1.5708) : 1 - 0.42 * Math.pow((t - 0.35) / 0.65, 2.4);
    const round = (v) => Math.sign(v) * Math.pow(Math.abs(v), 0.5), at = (a, t, q = 1) => { const r = (a / N) * 6.28319 + 0.1122; return [x + round(Math.cos(r)) * rx * shape(t) * q, y + 0.7 + (h - 0.7) * t, z + round(Math.sin(r)) * rz * shape(t) * q]; };
    k.block(x, y, z, W, 0.7, 1.1, '#e2dccf', i); k.box(x, y + 0.7, z, W, 0.08, 1.1, '#5fae6b', i);
    const top = 0.9, u = Math.floor(k.rnd() * 4) * 4, v = Math.max(4, Math.round((h * top) / R / 0.21 / 4) * 4);
    for (let j = 0; j < R; j++) for (let a = 0; a < N; a++) { const t = (j / R) * top, e = ((j + 1) / R) * top; k.wall(at(a + 1, t), at(a, t), at(a, e), at(a + 1, e), '#9cc3d8', i, [(u + a) / 16, (j * v) / 16, (u + a + 1) / 16, ((j + 1) * v) / 16]); }
    k.rounded(x, y + 0.7 + (h - 0.7) * top - 0.05, z, 0.05, rx * shape(top) * 0.98, rz * shape(top) * 0.98, () => 1, '#7f97a6', i);
    for (let a = 0; a < N; a++) { const m = Math.abs((a + 0.5) % 7 - 3.5) / 3.5, e = top + 0.1 * (1 - m * m); k.solid(at(a + 1, top), at(a, top), at(a, e), at(a + 1, e), '#d7e8f0', i); k.solid(at(a, top, 0.96), at(a + 1, top, 0.96), at(a + 1, e, 0.96), at(a, e, 0.96), '#b4cddb', i); }
    for (const a of [0, 7, 14, 21]) for (let j = 0; j < R; j++) k.beam(at(a, (j / R) * top, 1.01), at(a, ((j + 1) / R) * top, 1.01), 0.07, '#f3f7f9', i);
    k.beacon(x, y + h + 0.1, z);
  },
  },
  more: {
  house: [
    (k, x, y, z, W, h, i) => {                             // a narrow new house: garage below, white cube above
      const w = 0.62 + k.rnd() * 0.12, X = x + 0.1, g = h * 0.3; k.box(X, y, z - 0.05, w, g, 0.8, '#4a555f', i); k.box(X - w * 0.18, y, z + 0.36, w * 0.5, g * 0.85, 0.02, '#9aa6af', i); k.box(X, y + g, z, w + 0.06, h - g, 0.9, k.pick(['#f6f8f8', '#dde4e8', '#c8d3da']), i);
      k.box(X - w * 0.2, y + g + (h - g) * 0.35, z + 0.455, w * 0.34, (h - g) * 0.4, 0.02, '#6f93a8', i); k.box(X + w / 2 + 0.035, y + g + (h - g) * 0.3, z + 0.1, 0.02, (h - g) * 0.36, 0.34, '#6f93a8', i); for (let n = 0; n < 4; n++) k.box(X + w * (0.12 + n * 0.09), y + g, z + 0.46, 0.025, h - g, 0.03, '#a98a68', i);
      k.greenTree(x - 0.4, y, z + 0.3, 0.55); hedge(k, x - 0.38, y, z - 0.2, 0.12, 0.6, i);
    },
    (k, x, y, z, W, h, i) => {                             // an old wooden house with a tiled roof and pot plants at the door
      const e = h * 0.34, c = '#55606b', wood = k.pick(['#8b7462', '#776658', '#9a8570']); k.box(x, y, z, 0.88, e, 0.78, wood, i); hip(k, x, y + e, z, 1.02, 0.94, h * 0.14, c, i); k.box(x, y + e, z - 0.04, 0.72, h * 0.34, 0.6, '#ece5d6', i); gable(k, x, y + h * 0.68, z - 0.04, 0.88, 0.8, h * 0.32, c, '#ece5d6', i);
      k.box(x - 0.16, y + 0.02, z + 0.39, 0.4, e * 0.8, 0.02, '#e9e4d4', i); for (const q of [-0.32, -0.16, 0]) k.box(x + q, y + 0.02, z + 0.4, 0.015, e * 0.8, 0.02, '#4d4038', i); k.box(x, y + e + h * 0.14, z + 0.265, 0.44, h * 0.14, 0.02, '#6f8794', i);
      for (const q of [0.18, 0.28, 0.38]) { k.box(x + q, y, z + 0.47, 0.07, 0.06, 0.07, '#7f8f9a', i); k.box(x + q, y + 0.06, z + 0.47, 0.08, 0.07, 0.08, '#5b9a50', i); }
    },
  ],
  shop: [
    (k, x, y, z, W, h, i) => {                             // a corner shop that never closes, with flats above
      const g = 0.4, zf = z + 0.42, n = Math.max(2, Math.round((h - g) / 0.42)); k.box(x, y, z, 1.02, g, 0.86, '#f2f5f6', i); lit(k, x, y + 0.05, z + 0.01, 0.92, g - 0.17, 0.88, '#dcefff', i); lit(k, x, y + g - 0.1, z + 0.02, 1.04, 0.07, 0.88, k.pick(['#1fa38a', '#2f7fd0', '#4aa35a']), i);
      k.block(x, y + g, z - 0.06, 0.92, h - g, 0.7, k.pick(TILE), i); balconies(k, x, y + g, z - 0.06, 0.92, h - g, 0.7, n, i, { side: false, plants: 0.4 }); tank(k, x + 0.24, y + h, z - 0.2, 0.1, 0.16, '#d5dde2', i); k.box(x - 0.42, y, zf + 0.06, 0.1, 0.2, 0.09, '#d8453a', i); k.box(x - 0.3, y, zf + 0.06, 0.1, 0.2, 0.09, '#3f7fc4', i);
    },
    (k, x, y, z, W, h, i) => {                             // a tiled pencil building with an open stair and a noren curtain
      const w = 0.56, X = x - 0.17, col = k.pick(TILE), n = Math.max(3, Math.round(h / 0.42)), s = h / n; k.box(X, y, z, w, h, 0.9, col, i); strips(k, X, y + s, z, w - 0.1, h - s, 0.9, n - 1, '#5f7f92', i); k.box(X, y + s * 0.62, z + 0.46, w * 0.8, 0.12, 0.02, '#2b4a86', i); k.box(X, y, z + 0.455, w * 0.7, s * 0.6, 0.02, '#dfe9ee', i);
      const S = x + 0.27; for (let f = 0; f < n; f++) { k.box(S, y + f * s + s * 0.9, z, 0.3, 0.03, 0.76, '#b7c2c9', i); const a = f % 2 ? 0.32 : -0.32; k.beam([S, y + f * s, z + a], [S, y + (f + 1) * s, z - a], 0.06, '#8d9aa3', i); } for (const q of [-0.36, 0.36]) k.box(S + 0.13, y, z + q, 0.03, h, 0.03, '#8d9aa3', i);
      tank(k, X, y + h, z - 0.2, 0.13, 0.2, '#d5dde2', i); const e = Math.floor(k.rnd() * 8), H = Math.min(1.5, h * 0.6), b = y + h - H - 0.05; k.sign([X + 0.06, b, z + 0.5], [X + 0.06 + H / 4, b, z + 0.5], [X + 0.06 + H / 4, b + H, z + 0.5], [X + 0.06, b + H, z + 0.5], e, i);
    },
  ],
  office: [
    (k, x, y, z, W, h, i) => {                             // a block of flats, a balcony on every floor and bedding out to air
      const n = Math.max(4, Math.round(h / 0.4)), s = h / n, col = k.pick(['#e8ecee', '#d9cfc2', '#c3cdd4', '#b9a99a']); k.box(x, y, z - 0.06, 0.98, h, 0.8, col, i); strips(k, x, y + s, z - 0.06, 0.9, h - s, 0.8, n - 1, '#6d8b9d', i); balconies(k, x, y, z - 0.06, 0.98, h, 0.8, n, i, { rail: '#f4f7f8', out: 0.12, side: false, plants: 0.25 });
      for (const q of [-0.49, 0, 0.49]) k.box(x + q, y, z + 0.39, 0.04, h, 0.12, col, i); for (let f = 1; f < n; f++) if (k.rnd() < 0.3) k.box(x + (k.rnd() < 0.5 ? -0.25 : 0.25), y + f * s + 0.03, z + 0.475, 0.2, 0.16, 0.02, k.pick(['#9cc4e6', '#ffffff', '#f1c3d2']), i);
      k.box(x + 0.2, y + h, z - 0.2, 0.4, 0.24, 0.36, col, i); tank(k, x - 0.25, y + h, z - 0.2, 0.13, 0.2, '#d5dde2', i);
    },
    (k, x, y, z, W, h, i) => {                             // a glass office with a green roof and a screen over the door
      const p = 0.62, c = k.pick(['#8fb9d0', '#7fa8c4', '#a9cbd6']), n = Math.max(3, Math.round((h - p) / 0.5)); k.box(x, y, z, 1.04, p, 1.04, '#dfe5e8', i); lit(k, x, y + 0.06, z, 0.92, 0.26, 1.06, '#d5e9ff', i); k.block(x, y + p, z, 0.94, h - p, 0.94, c, i);
      for (let f = 0; f <= n; f++) k.box(x, y + p + ((h - p - 0.05) * f) / n, z, 1, 0.05, 1, '#eef3f5', i); for (const q of [-0.31, 0, 0.31]) k.box(x + q, y + p, z + 0.48, 0.04, h - p, 0.05, '#eef3f5', i);
      k.lawn(x, y + h, z, 0.96, 0.96, i); k.box(x - 0.2, y + h, z - 0.2, 0.42, 0.26, 0.4, '#aab7c0', i); k.greenTree(x + 0.26, y + h, z + 0.22, 0.45); k.greenTree(x - 0.02, y + h, z + 0.3, 0.38);
    },
  ],
  round: [
    (k, x, y, z, W, h, i) => {                             // 25+: a tower of flats by the bay, balconies on the corners and a helicopter deck
      const c = Math.max(1, Math.round(W / 1.7)), w = W / c;
      for (let q = 0; q < c; q++) { const X = x - W / 2 + w * (q + 0.5), H = h * (1 - 0.1 * (q % 2)) - 0.3, ww = Math.min(w - 0.12, 1.3), n = Math.round(H / 0.36), s = H / n; k.box(X, y, z, w - 0.02, 0.5, 1.06, '#cfd8dd', i); k.block(X, y, z, ww * 0.8, H, 0.78, '#a9c4d3', i);
        for (let f = 2; f <= n; f++) for (const a of [-1, 1]) for (const b of [-1, 1]) k.box(X + a * ww * 0.36, y + f * s - 0.06, z + b * 0.32, ww * 0.3, 0.13, 0.3, '#f3f6f7', i);
        for (const a of [-1, 1]) for (const b of [-1, 1]) k.box(X + a * ww * 0.4, y, z + b * 0.38, 0.08, H, 0.08, '#dfe6ea', i); k.box(X, y + H, z, ww * 0.6, 0.2, 0.56, '#8d9ca7', i); k.box(X, y + H + 0.2, z, ww * 0.86, 0.06, 0.8, '#4f8f7c', i); for (const a of [-0.1, 0.1]) k.box(X + a, y + H + 0.26, z, 0.04, 0.015, 0.36, '#ffffff', i); k.box(X, y + H + 0.26, z, 0.16, 0.015, 0.04, '#ffffff', i); k.beacon(X + ww * 0.4, y + H + 0.35, z + 0.38); }
    },
  ],
  twin: [
    (k, x, y, z, W, h, i) => {                             // 50+: two glass towers over a station mall with a roof garden
      const p = Math.min(1.5, h * 0.2), w = Math.min(W * 0.4, 1.3), o = W / 2 - w / 2 - 0.05; k.box(x, y, z, W, p, 1.08, '#e4e9ec', i); for (const f of [0.18, 0.62]) lit(k, x, y + p * f, z, W - 0.12, p * 0.22, 1.1, '#cfe6ff', i); k.lawn(x, y + p, z, W, 1.08, i);
      for (const [s, H, c] of [[-1, h, '#86b3cd'], [1, h * 0.82, '#b9d3de']]) { const X = x + s * o, d = 0.8; k.block(X, y + p, z - 0.08, w, H - p, d, c, i); for (const q of [-1, 1]) k.box(X + (q * w) / 2, y + p, z - 0.08, 0.06, H - p + 0.3, d + 0.06, '#f1f5f7', i); for (let f = 1; f < 4; f++) k.box(X, y + p + ((H - p) * f) / 4, z - 0.08, w + 0.04, 0.16, d + 0.05, '#5d7c90', i); k.beacon(X, y + H + 0.35, z); }
      for (const q of [-0.1, 0.12]) k.greenTree(x + q * W, y + p, z + 0.36, 0.5);
    },
  ],
  cocoon: [
    (k, x, y, z, W, h, i) => {                             // 100+: a Marunouchi office: a stone street front of the old height, and a stepped glass tower above
      const p = Math.min(2.2, h * 0.22), S = '#d8cdb8', w = Math.min(W * 0.86, 2.5), n = Math.max(3, Math.round(W / 0.36)); k.block(x, y, z, W, p, 1.08, S, i); for (let q = 0; q <= n; q++) k.box(x - W / 2 + (W / n) * q, y, z, 0.07, p, 1.12, '#ebe3d2', i); for (const f of [0.28, 1]) k.box(x, y + p * f - 0.08, z, W + 0.05, 0.1, 1.14, '#f2ecdf', i);
      let Y = y + p; for (const [f, a, c] of [[0.5, 1, '#8db4c9'], [0.32, 0.84, '#9fc3d4'], [0.18, 0.66, '#b7d3df']]) { const H = (h - p) * f, ww = w * a, d = 0.9 * a, m = Math.max(2, Math.round(ww / 0.26)); k.block(x, Y, z - 0.04, ww, H, d, c, i); for (let q = 0; q <= m; q++) k.box(x - ww / 2 + (ww / m) * q, Y, z - 0.04, 0.03, H + 0.12, d + 0.05, '#eaf0f3', i); k.box(x, Y + H - 0.04, z - 0.04, ww + 0.05, 0.08, d + 0.08, '#eaf0f3', i); Y += H; }
      lit(k, x, y + h, z - 0.04, w * 0.5, 0.1, 0.5, '#bfe0ff', i); k.beacon(x, y + h + 0.3, z);
    },
  ],
  garden: [
    (k, x, y, z, W, h, i) => {                             // a pocket playground: a slide, swings and a sandpit
      k.lawn(x, y, z, 1.06, 1.06, i); path(k, x, y, z, 0.86, 0.82, i, '#d8d3c4'); const B = '#3f8fd0', Y = '#f2c53a'; k.box(x - 0.24, y + 0.26, z - 0.16, 0.16, 0.03, 0.16, B, i); for (const a of [-1, 1]) for (const b of [-1, 1]) k.box(x - 0.24 + a * 0.07, y, z - 0.16 + b * 0.07, 0.02, 0.4, 0.02, B, i);
      k.solid([x - 0.17, y + 0.28, z - 0.1], [x - 0.17, y + 0.28, z - 0.22], [x + 0.14, y + 0.04, z - 0.22], [x + 0.14, y + 0.04, z - 0.1], Y, i); for (const q of [-0.2, 0.2]) { k.beam([x + q, y, z + 0.1], [x + q, y + 0.32, z + 0.17], 0.02, B, i); k.beam([x + q, y, z + 0.24], [x + q, y + 0.32, z + 0.17], 0.02, B, i); } k.beam([x - 0.2, y + 0.32, z + 0.17], [x + 0.2, y + 0.32, z + 0.17], 0.02, B, i); for (const q of [-0.09, 0.09]) k.box(x + q, y + 0.09, z + 0.17, 0.09, 0.02, 0.05, '#d8453a', i);
      k.box(x + 0.28, y + 0.025, z - 0.24, 0.26, 0.03, 0.26, '#efe2bd', i); k.bench(x - 0.3, y + 0.02, z + 0.36, i); k.quietTree(x + 0.42, y, z + 0.4, 0.8); k.greenTree(x - 0.44, y, z - 0.44, 0.7); k.greenTree(x + 0.44, y, z - 0.46, 0.6);
    },
    (k, x, y, z, W, h, i) => {                             // a small neighbourhood shrine under big trees
      const R = '#d2452f', S = '#b9c0c0'; k.lawn(x, y, z, 1.06, 1.06, i); path(k, x, y, z + 0.16, 0.2, 0.72, i, '#ccd2d2'); for (const q of [-0.16, 0.16]) k.box(x + q, y, z + 0.36, 0.045, 0.42, 0.045, R, i); k.box(x, y + 0.31, z + 0.36, 0.4, 0.04, 0.04, R, i); k.box(x, y + 0.41, z + 0.36, 0.5, 0.05, 0.06, '#3a3f47', i);
      k.box(x, y, z - 0.26, 0.5, 0.08, 0.42, S, i); k.box(x, y + 0.08, z - 0.26, 0.36, 0.22, 0.3, '#a5876a', i); k.box(x, y + 0.1, z - 0.105, 0.16, 0.16, 0.02, '#f0ead8', i); gable(k, x, y + 0.3, z - 0.24, 0.56, 0.54, 0.24, '#5d7f7a', '#a5876a', i);
      for (const q of [-0.26, 0.26]) { k.box(x + q, y, z + 0.08, 0.05, 0.14, 0.05, S, i); lit(k, x + q, y + 0.14, z + 0.08, 0.07, 0.06, 0.07, '#ffe9b8', i); k.box(x + q, y + 0.2, z + 0.08, 0.11, 0.03, 0.11, S, i); } k.greenTree(x - 0.42, y, z - 0.32, 1.1); k.greenTree(x + 0.42, y, z - 0.36, 1.3); k.quietTree(x + 0.42, y, z + 0.3, 0.6);
    },
  ],
  pond: [
    (k, x, y, z, W, h, i) => {                             // a Japanese garden: a pond, an arched bridge, a stone lantern and pines
      k.lawn(x, y, z, 1.1, 1.1, i); k.pond(x, y, z + 0.08, 0.44, 0.27, i); const at = (t, s) => [x - 0.3 + 0.6 * t, y + 0.05 + 0.17 * Math.sin(t * Math.PI), z + 0.1 + s]; for (let n = 0; n < 7; n++) { const a = n / 7, b = (n + 1) / 7; k.solid(at(a, 0.07), at(b, 0.07), at(b, -0.07), at(a, -0.07), '#c2503c', i); for (const s of [-0.07, 0.07]) k.beam([at(a, s)[0], at(a, s)[1] + 0.08, at(a, s)[2]], [at(b, s)[0], at(b, s)[1] + 0.08, at(b, s)[2]], 0.02, '#c2503c', i); }
      k.box(x + 0.36, y, z + 0.4, 0.05, 0.12, 0.05, '#a9b2b2', i); lit(k, x + 0.36, y + 0.12, z + 0.4, 0.08, 0.06, 0.08, '#ffe9b8', i); k.box(x + 0.36, y + 0.18, z + 0.4, 0.14, 0.04, 0.14, '#a9b2b2', i); for (const [a, b, r] of [[-0.42, 0.34, 0.1], [-0.28, 0.42, 0.07], [0.12, 0.42, 0.08]]) k.rounded(x + a, y, z + b, r * 0.8, r, r, (t) => Math.sqrt(1 - t * 0.9), '#9fa9ab', i, 2, 6);
      pine(k, x - 0.36, y, z - 0.3, 0.72, i); pine(k, x + 0.32, y, z - 0.36, 0.95, i); k.quietTree(x - 0.02, y, z - 0.42, 0.8);
    },
  ],
  tree: [null, (k, x, y, z, W, h, i) => { k.lawn(x, y, z, 1, 1, i); tree(k, x - 0.12, y, z, 0.27, 1.05 + k.rnd() * 0.3, 'tall', GINKGO, i, 0.25); k.bench(x + 0.24, y, z + 0.24, i); }],
  meadow: [
    (k, x, y, z, W, h, i) => {                             // a sports ground behind a net, or a small one with only trees around it
      k.lawn(x, y, z, W + 0.06, 1.1, i); const w = W - 0.5, G = '#c9d2d4'; k.box(x, y, z, w, 0.022, 0.8, '#5f9f6c', i); for (const q of [-1, 0, 1]) k.box(x + (q * (w - 0.08)) / 2, y + 0.022, z, 0.02, 0.006, 0.7, '#ffffff', i); for (const q of [-1, 1]) { k.box(x, y + 0.022, z + q * 0.35, w - 0.06, 0.006, 0.02, '#ffffff', i); const X = x + q * (w / 2 - 0.05); for (const e of [-0.12, 0.12]) k.box(X, y, z + e, 0.02, 0.17, 0.02, '#ffffff', i); k.box(X, y + 0.17, z, 0.02, 0.02, 0.26, '#ffffff', i); }
      const n = Math.max(2, Math.round(w / 0.45)); for (let q = 0; q <= n; q++) k.box(x - w / 2 + (w * q) / n, y, z - 0.45, 0.02, 0.5, 0.02, G, i); for (const e of [0.16, 0.33, 0.5]) k.box(x, y + e, z - 0.45, w, 0.012, 0.012, G, i); for (const q of [-1, 1]) for (const e of [-0.36, 0.05, 0.4]) (e ? k.greenTree : k.quietTree)(x + q * (W / 2 - 0.08), y, z + e, 0.7 + k.rnd() * 0.3);
    },
  ],
  corner: [
    (k, x, y, z) => { k.lawn(x, y, z, 1.2, 1.2); path(k, x, y, z, 0.7, 0.5); ['#d8453a', '#f2f5f6', '#3f7fc4'].forEach((c, n) => { k.box(x - 0.18 + n * 0.17, y, z - 0.12, 0.15, 0.32, 0.13, c); lit(k, x - 0.18 + n * 0.17, y + 0.14, z - 0.05, 0.11, 0.14, 0.01, '#dff0ff'); }); tree(k, x + 0.42, y, z - 0.3, 0.24, 1.1, 'tall', GINKGO); k.bench(x - 0.1, y + 0.02, z + 0.2); },
    null, null,
  ],
  },
  kerb: {                                                  // grey poles with their wires, ginkgo trees
    light: '#cfe2ff', skip: [],
    lamp(k, x, y, z) { k.box(x, y, z, 0.035, 0.95, 0.035, '#8f9ba4'); k.box(x, y + 0.95, z, 0.16, 0.025, 0.16, '#8f9ba4'); lit(k, x, y + 0.915, z, 0.12, 0.035, 0.12, '#dcecff'); },
    tree: (k, x, y, z, s = 1) => tree(k, x, y, z, 0.17 * s, (0.8 + k.rnd() * 0.2) * s, 'tall', GINKGO),
    side(k, x, y, a, b) { const C = '#9aa3a6', n = 3, at = (q) => a + ((b - a) * q) / n; for (let q = 0; q <= n; q++) { k.box(x, y, at(q), 0.05, 1.75, 0.05, C); k.box(x, y + 1.55, at(q), 0.34, 0.03, 0.03, C); k.box(x, y + 1.35, at(q), 0.24, 0.03, 0.03, C); if (q % 2) k.box(x + 0.07, y + 1.08, at(q), 0.11, 0.2, 0.11, '#b9c3c7'); }
      for (let q = 0; q < n; q++) for (const [d, h] of [[-0.15, 1.58], [0.15, 1.58], [-0.1, 1.38], [0.1, 1.38]]) { const m = (at(q) + at(q + 1)) / 2; k.beam([x + d, y + h, at(q)], [x + d, y + h - 0.09, m], 0.012, '#454d55'); k.beam([x + d, y + h - 0.09, m], [x + d, y + h, at(q + 1)], 0.012, '#454d55'); } },
    quay: [(k, x, y, z) => { k.bench(x, y, z); }, (k, x, y, z) => parasol(k, x, y, z, '#5fa8d8', undefined, 0.24), (k, x, y, z) => { hedge(k, x, y, z, 0.9, 0.24); k.quietTree(x, y, z, 1); }],
  },
  tells: {     // what each model and its other versions are, for the person who walks past
    tree: ['Cherry tree'],
    meadow: [null, 'A sports ground behind a net|Or a small one with only trees around it'],
    house: ['House', 'A narrow new house|Garage below, white cube above', 'An old wooden house with a tiled roof and pot plants at the door'],
    garden: [null, 'A pocket playground|A slide, swings and a sandpit', 'A small neighbourhood shrine under big trees'],
    shop: ['Sign building|A thin building where every floor hangs out its own sign', 'A corner shop that never closes|With flats above', 'A tiled pencil building with an open stair and a noren curtain'],
    pond: [null, 'A Japanese garden|A pond, an arched bridge, a stone lantern and pines'],
    office: ['Capsule tower|Stacked capsules, one round window each, after the Nakagin tower', 'A block of flats|A balcony on every floor and bedding out to air', 'A glass office with a green roof and a screen over the door'],
    round: ['Ginza showroom|A round glass showroom with white floors and a sign drum on the roof, after San-ai in Ginza', 'A tower of flats by the bay|Balconies on the corners and a helicopter deck'],
    twin: ['Twin city hall|The metropolitan government building, granite with dark window strips', 'Two glass towers over a station mall with a roof garden'],
    cocoon: ['Cocoon', 'A Marunouchi office|A stone street front of the old height, and a stepped glass tower above'],
    sky: ['Hills tower|Soft-cornered glass that swells a little and closes in four petals, after the Mori JP Tower'],
  },
  secrets: [                                                 // stories about the city, for the person who walks there
    { kind: 'plaque', sign: 'Edo', title: 'A city with a new name', text: 'For centuries this city was called Edo, and early in the 18th century more than a million people lived here. In 1868 it became Tōkyō, the eastern capital.', link: 'https://en.wikipedia.org/wiki/Tokyo' },
    { kind: 'lantern', sign: 'Sensō-ji', title: 'Found in a fishing net', text: 'The legend says that in 628 two brothers who were fishing in the Sumida River found a statue of Kannon. Sensō-ji, the oldest temple in Tokyo, was built for it.', link: 'https://en.wikipedia.org/wiki/Sens%C5%8D-ji' },
    { kind: 'gem', sign: 'Hachikō', title: 'The dog who waited', text: 'After his owner died in 1925, Hachikō kept going to Shibuya Station to wait for him, for more than nine years. His statue is where friends meet today.', link: 'https://en.wikipedia.org/wiki/Hachik%C5%8D' },
    { kind: 'plaque', sign: 'Tokyo Tower', title: 'A tower made of tanks', text: 'About a third of the steel in Tokyo Tower came from American tanks damaged in the Korean War. It opened in 1958, and its orange and white are for the safety of aircraft.', link: 'https://en.wikipedia.org/wiki/Tokyo_Tower' },
    { kind: 'gem', sign: 'Skytree', title: 'A number you can say', text: 'Skytree is 634 metres tall for a reason: 6, 3 and 4 can be read as mu, sa, shi. Musashi is the old name of the land around Tokyo.', link: 'https://en.wikipedia.org/wiki/Tokyo_Skytree' },
    { kind: 'gem', sign: 'Meiji Shrine', title: 'A forest given by everyone', text: 'The forest around Meiji Shrine was planted by people. About 120,000 trees of 365 kinds were given from all over Japan.', link: 'https://en.wikipedia.org/wiki/Meiji_Shrine' },
    { kind: 'shop', sign: 'Nigiri sushi', title: 'Fast food of old Edo', text: 'Sushi as the world knows it, fish on a small ball of rice, became popular in Edo in the 1820s and 1830s. It was fast food for people of the town.', link: 'https://en.wikipedia.org/wiki/Sushi' },
    { kind: 'gem', sign: 'Yamanote Line', title: 'Once around the city', text: 'The green trains of the Yamanote Line go around the heart of Tokyo: 34.5 kilometres and 30 stations. The circle was closed in 1925.', link: 'https://en.wikipedia.org/wiki/Yamanote_Line' },
    { kind: 'plaque', sign: 'Jinbōchō', title: 'The town of books', text: 'After a big fire in 1913, a teacher called Shigeo Iwanami opened a bookshop here. Today Jinbōchō is the centre of used books in Tokyo.', link: 'https://en.wikipedia.org/wiki/Jinb%C5%8Dch%C5%8D,_Tokyo' },
    { kind: 'lantern', sign: 'Sanja Matsuri', title: 'A hundred shrines on shoulders', text: 'On the third weekend of May, people carry about a hundred portable shrines through Asakusa. The festival honours the three founders of Sensō-ji.', link: 'https://en.wikipedia.org/wiki/Sanja_Matsuri' },
    { kind: 'gem', sign: 'Kokugikan', title: 'The hall of sumo', text: 'Three of the great sumo tournaments of the year are fought at the Kokugikan in Ryōgoku, in January, May and September. More than 11,000 people can watch.', link: 'https://en.wikipedia.org/wiki/Ry%C5%8Dgoku_Kokugikan' },
    { kind: 'lantern', sign: 'Tamaya! Kagiya!', title: 'What to shout at fireworks', text: 'When fireworks open over the Sumida River in summer, people call out "Tamaya!" and "Kagiya!".', link: 'https://en.wikipedia.org/wiki/Sumidagawa_Fireworks_Festival' },
  ],
  places: [{ name: 'Tokyo Tower', is: 'Radio and TV tower from 1958, 333 metres high', at: [-27.6, 14.8, 5] }, { name: 'Tokyo Skytree', is: 'TV tower with a view, 634 metres high', at: [27.6, 25.8, -8] }, { name: 'Rainbow Bridge', is: 'Bridge over the bay from 1993, lit in red, white and green at night', at: [30.8, 6.2, 16.9] }, { name: 'Mount Fuji', is: 'The holy volcano, 3,776 metres high and about 100 kilometres away', at: [10, 47, -520], far: true, find: 'Mount Fuji' }],   // each gets a small pin that opens Google Maps
  landmarks({ THREE, add, slab, std, box, block, beam, beacon, parkMat, onMode }) {
    add(slab(15, 11, 5, 1.1), parkMat, 47, -1.2, 27); add(slab(8.4, 12, 3.6, 0.05), parkMat, -27.6, 0, 5); add(slab(8.4, 11, 3.6, 0.05), parkMat, 27.6, 0, -8);
    // Tokyo Tower
    { const O = '#f0512a', Wt = '#fbf7f0', X = -27.6, Z = 5, r = (y) => 2.7 * Math.pow(1 - y / 15.5, 2.3) + 0.16, N = 11;
      for (let i = 0; i < N; i++) { const y0 = (i / N) * 11.6, y1 = ((i + 1) / N) * 11.6, a = r(y0), b = r(y1), c = i % 4 === 3 ? Wt : O, q = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
        q.forEach(([sx, sz], k) => { const [tx, tz] = q[(k + 1) % 4], P = (s, t, rr, y) => [X + s * rr, y + 0.05, Z + t * rr]; beam(P(sx, sz, a, y0), P(sx, sz, b, y1), 0.24, c); beam(P(sx, sz, b, y1), P(tx, tz, b, y1), 0.12, c); if (i) { beam(P(sx, sz, a, y0), P(tx, tz, b, y1), 0.08, c); beam(P(tx, tz, a, y0), P(sx, sz, b, y1), 0.08, c); } }); }
      block(X, 5.1, Z, 2.3, 0.8, 2.3, Wt, -1); block(X, 9.4, Z, 0.95, 0.5, 0.95, Wt, -1); box(X, 11.6, Z, 0.22, 1.2, 0.22, Wt); box(X, 12.8, Z, 0.13, 1.7, 0.13, O); beacon(X, 14.6, Z); block(X, 0.05, Z, 2.4, 0.8, 2.4, '#e4cfa4', -1); }
    // Skytree
    const ghost = std({ color: '#dfe8f2', emissive: '#7f6bff' }); onMode((mode) => (ghost.emissiveIntensity = mode === 'night' ? 0.55 : 0));
    { const X = 27.6, Z = -8, cyl = (a, b, h, y, s = 20) => { const o = add(new THREE.CylinderGeometry(a, b, h, s), ghost, X, y + h / 2, Z); o.castShadow = true; };
      cyl(0.55, 0.8, 15.2, 0); for (let k = 0; k < 12; k++) { const p = (t, y, R) => [X + Math.cos(t) * R, y, Z + Math.sin(t) * R], t = (k / 12) * Math.PI * 2; for (let j = 0; j < 7; j++) { const R0 = 1.75 - j * 0.135, R1 = R0 - 0.135; beam(p(t + j * 0.26, j * 2.15, R0), p(t + (j + 1) * 0.26, (j + 1) * 2.15, R1), 0.09, '#eef3f8'); beam(p(t - j * 0.26, j * 2.15, R0), p(t - (j + 1) * 0.26, (j + 1) * 2.15, R1), 0.09, '#eef3f8'); } }
      cyl(1.75, 1.0, 1.2, 14.6, 28); cyl(1.45, 1.75, 0.35, 15.8, 28); cyl(0.45, 0.6, 3.2, 16); cyl(1.05, 0.65, 0.9, 18.6, 28); cyl(0.2, 0.26, 3.4, 19.5); cyl(0.07, 0.1, 2.6, 22.9); beacon(X, 25.6, Z); }
    // Rainbow Bridge, from the main island to the green islet
    { const A = new THREE.Vector3(27, 0, 14.5), B = new THREE.Vector3(43, 0, 24.5), at = (t, y, s = 0) => { const p = A.clone().lerp(B, t), n = new THREE.Vector3(-(B.z - A.z), 0, B.x - A.x).normalize(); return [p.x + n.x * s, y, p.z + n.z * s]; }, C = '#f3f5f7', cab = (t) => { const T = [0.24, 0.76]; if (t < T[0]) return 1.6 + 4.2 * Math.pow(t / T[0], 1.5); if (t > T[1]) return 1.6 + 4.2 * Math.pow((1 - t) / (1 - T[1]), 1.5); return 1.9 + 3.9 * Math.pow((t - 0.5) / 0.26, 2); };
      for (const s of [-0.7, 0.7]) { for (const t of [0.24, 0.76]) beam(at(t, -1.2, s), at(t, 5.9, s), 0.36, C); for (let i = 0; i < 26; i++) { const t = i / 26, u = (i + 1) / 26; beam(at(t, cab(t), s), at(u, cab(u), s), 0.11, C); beam(at(t, 1.3, s), at(t, cab(t), s), 0.045, C); } }
      for (const t of [0.24, 0.76]) for (const y of [3.4, 5.6]) beam(at(t, y, -0.7), at(t, y, 0.7), 0.26, C);
      beam(at(0, 1.05, -0.45), at(1, 1.05, -0.45), 0.3, '#c9d0d6'); beam(at(0, 1.05, 0.45), at(1, 1.05, 0.45), 0.3, '#c9d0d6'); for (const s of [-0.2, 0, 0.2]) beam(at(0, 1.05, s), at(1, 1.05, s), 0.3, '#8b959d'); }
  },
  trees(kit) {
    const { rnd, quietTree, greenTree, lawn } = kit;
    lawn(27.8, 0.01, 4.4, 7, 11.4); for (const [x, z] of [[26, 1.6], [29.6, 5.2]]) kit.resize(2.6, [0, 0], [x, z], () => { const [garden] = theme.more.pond; garden(kit, 0, -0.72, 0, 1.06, 0, undefined); });   // a big garden at the foot of the bridge
    for (let i = 0; i < 70; i++) { const s = i % 2 ? [-27.6, 5, 3.9, 5.6] : [27.6, -8, 3.9, 5], a = rnd() * 6.283, q = 0.62 + rnd() * 0.33; (rnd() < 0.55 ? quietTree : greenTree)(s[0] + Math.cos(a) * s[2] * q, 0.05, s[1] + Math.sin(a) * s[3] * q, 0.9 + rnd() * 0.7); }
    for (let i = 0; i < 26; i++) { const a = rnd() * 6.283, q = 0.35 + rnd() * 0.5; greenTree(47 + Math.cos(a) * 5.6 * q, -0.1, 27 + Math.sin(a) * 4 * q, 1 + rnd()); }
  },
  backdrop({ THREE, far, onMode }) {                        // Mount Fuji
    const prof = [[92, 0], [66, 7], [46, 17], [30, 29], [19, 40], [11, 49], [8, 51], [0, 49.5]].map((p) => new THREE.Vector2(...p));
    const fg = new THREE.LatheGeometry(new THREE.SplineCurve(prof).getPoints(60), 72), fuji = new THREE.Mesh(fg, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false })); fuji.position.set(10, -4, -520); fuji.scale.setScalar(1.35); far.add(fuji); fg.setAttribute('color', new THREE.BufferAttribute(new Float32Array(fg.attributes.position.count * 3), 3));
    onMode((mode, c, low) => { const C = (h) => new THREE.Color(h);
        const fc = fg.attributes.color, fp = fg.attributes.position, f = C(c.fuji), s = C(c.snow); for (let i = 0; i < fc.count; i++) { const y = fp.getY(i), a = Math.atan2(fp.getX(i), fp.getZ(i)), edge = 34 + Math.sin(a * 9) * 3 + Math.sin(a * 23) * 2; const k = y > edge ? s : f.clone().lerp(low, Math.pow(1 - y / 52, 1.6)); fc.setXYZ(i, k.r, k.g, k.b); } fc.needsUpdate = true;
    });
  },
  // the flat README picture, 840 wide, ground line at y = G
  flat: {
    look: {
    day: { sky: ['#8fd0e6', '#e2eefa'], orb: '#fff4c2', fuji: '#7f9fc4', snow: '#ffffff', far: '#b9cfdc', ink: '#17324a', walls: ['#e8eef2', '#d9dfe4', '#bfd3e2', '#c4d3dc', '#b8d3e6'], win: '#2f7fa6', dim: '#00000012', ground: '#5d6b78', label: '#ffffff', tower: '#e8532b', tree: '#5d7f9c', plot: '#7fae6a' },
    night: { sky: ['#141a48', '#7b8fe6'], orb: '#e4edff', fuji: '#40496c', snow: '#b7bdd4', far: '#4f5777', ink: '#eef4ff', walls: ['#2a2a4c', '#33305a', '#243352', '#32374c', '#1f2b46'], win: '#cfe6ff', dim: '#ffffff10', ground: '#15142c', label: '#eef4ff', tower: '#ff7a3d', tree: '#acb7e3', plot: '#3c6a5a' },
  },
    back: (c, mode, G) => `${mode === 'day' ? `<circle cx="452" cy="92" r="40" fill="${c.orb}"/>` : `<circle cx="520" cy="58" r="20" fill="${c.orb}"/>`}<path fill="${c.fuji}" d="M250 ${G}Q400 200 432 118q20-7 40 0Q504 200 654 ${G}z"/><path fill="${c.snow}" d="M432 118q20-7 40 0 9 24 21 43l-13-8-9 14-12-15-11 15-9-13-20 10q8-20 13-46z"/>`,
    landmarks: (c, mode, G) => `<g transform="translate(262 ${G})" fill="none" stroke="${c.tower}" stroke-width="2.4"><path d="M-25 0Q-7-52-3-142M25 0Q7-52 3-142M-17-24H17M-11-48H11M-7-76H7M-20-12 11-48M20-12-11-48M-11-48 5-92M11-48-5-92"/><path stroke="#fff" d="M-3-142V-158M3-142V-158"/><path d="M0-158V-182"/><path fill="${c.snow}" stroke="none" d="M-13-62h26v7h-26zM-6-124h12v6h-12z"/></g>` + `<g transform="translate(640 ${G})" fill="${c.tree}"><path d="M-12 0-5-150H5L12 0zM-10-150h20l-3 11h-14zM-3-150v-32h6v32zM-7-182H7l-2 8H-5zM-1.300-182V-232h2.600V-182z"/><path stroke="${c.snow}" stroke-width=".8" opacity=".6" fill="none" d="M-10-24 8-60M10-24-8-60M-8-60 6-100M8-60-6-100M-6-100 5-138M6-100-5-138"/></g>`,
    line: { body: '#e8ecef', stripe: '#7bb928', glass: '#26333f' },
  },
};
export default theme;
