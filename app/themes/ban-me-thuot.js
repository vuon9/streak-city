// Ban Me Thuot: the Victory Monument, Ede longhouses, the coffee museum, Khai Doan pagoda, Dray Nur waterfall, the old Serepok bridge and coffee fields on red earth.
const WALLS = ['#f6ead0', '#f3d9a4', '#cfe0d2', '#f0c7a6', '#fbf6ea', '#d9e2e4', '#e8cfa0'], TIN = ['#b8432f', '#a63a2c', '#3f7f6b', '#c8573a', '#4a78a0', '#8f4030'];
const WOOD = '#8a5a38', CREAM = '#f7efdd', EARTH = '#a5563a', LEAF = '#4f8f45', DARK = '#4a3a30';
// windows on the front and back (n columns) and on both sides (m columns) of a box
function panes(k, x, y, z, w, h, d, n, m, size, col, i) {
  const pane = (a, b) => { const u = Math.floor(k.rnd() * 8) / 8, v = Math.floor(k.rnd() * 8) / 8; k.wall([a[0], y, a[1]], [b[0], y, b[1]], [b[0], y + h, b[1]], [a[0], y + h, a[1]], col, i, [u, v, u + 0.125, v + Math.max(1, Math.round(h / 0.5)) / 8]); }, s = size / 2;
  for (let q = 0; q < n; q++) { const X = x - w / 2 + (w / n) * (q + 0.5); for (const e of [-1, 1]) pane([X - e * s, z + e * (d / 2 + 0.008)], [X + e * s, z + e * (d / 2 + 0.008)]); }
  for (let q = 0; q < m; q++) for (const e of [-1, 1]) { const Z = z - d / 2 + (d / m) * (q + 0.5), X = x + e * (w / 2 + 0.008); pane([X, Z + e * s], [X, Z - e * s]); }
}
// pitched roof with the ridge along x. over < 1 pulls the ridge in (hip), over > 1 pushes it out like the roof of a longhouse
function roof(k, x, y, z, w, d, rise, over, col, i, gable = col) {
  const a = w / 2, b = d / 2, r = a * over, t = y + rise;
  k.solid([x - a, y, z + b], [x + a, y, z + b], [x + r, t, z], [x - r, t, z], col, i); k.solid([x + a, y, z - b], [x - a, y, z - b], [x - r, t, z], [x + r, t, z], col, i);
  k.solid([x + a, y, z + b], [x + a, y, z - b], [x + r, t, z], [x + r, t, z], gable, i); k.solid([x - a, y, z - b], [x - a, y, z + b], [x - r, t, z], [x - r, t, z], gable, i);
}
// a woven brocade band around a box: diamonds in white and gold on red and black
function brocade(k, x, y, z, w, h, d, i) {
  k.box(x, y, z, w + 0.05, h, d + 0.05, '#2b2226', i); k.box(x, y + h * 0.12, z, w + 0.07, h * 0.76, d + 0.07, '#b3262a', i);
  const face = (n, P) => { for (let q = 0; q < n; q++) { const c = (q + 0.5) / n, s = 0.46 / n, m = y + h / 2; for (const [f, col, e] of [[1, '#fbf3df', 0], [0.5, '#e9a92c', 0.006]]) k.glow(P(c - s * f, m, e), P(c, m - h * 0.36 * f, e), P(c + s * f, m, e), P(c, m + h * 0.36 * f, e), col, i); } };
  const a = w / 2 + 0.042, b = d / 2 + 0.042; face(Math.max(3, Math.round(w / 0.24)), (t, Y, e) => [x - a + 2 * a * t, Y, z + b + e]); face(Math.max(3, Math.round(w / 0.24)), (t, Y, e) => [x + a - 2 * a * t, Y, z - b - e]); face(4, (t, Y, e) => [x + a + e, Y, z + b - 2 * b * t]); face(4, (t, Y, e) => [x - a - e, Y, z - b + 2 * b * t]);
}
export default {
  id: 'ban-me-thuot', city: 'Ban Me Thuot', country: 'Vietnam',
  signFont: '"Paytone One",sans-serif', fontUrl: 'https://fonts.googleapis.com/css2?family=Paytone+One&display=swap', fontSample: 'JanFebMarAprMayJunJulAugSepOctNovDec Th0123456789 CÀ PHÊ RANG XAY COMMIT BÚN ĐỎ MERGE MẬT ONG CA CAO BƠ SÁP',
  streetName: (name, m) => `${name} Th${m + 1}`,           // Th is short for tháng, month
  quiet: 'Coffee bush', quietLine: 'Quiet days grow a coffee bush in white blossom.',
  modelNames: { house: 'Garden house', shop: 'Coffee house', office: 'Balcony hotel', round: 'White hotel', twin: 'Hillside flats', cocoon: 'Brocade tower', sky: 'Highland hotel' },
  // dry season sky, wild sunflower, coffee blossom, new pepper, avocado, first rain, forest, waterfall, red earth, ripe rice, coffee cherry, roasted bean
  monthColors: ['#4f9fd6', '#f2b21f', '#f3ecd8', '#5fa04a', '#b5c94c', '#5b7fb8', '#2c7a52', '#3fb0b5', '#b9532f', '#e2a94e', '#c9252f', '#6b412b'], darkText: [1, 2, 4, 9],
  look: {
    day: { top: '#3d8fd0', low: '#eaf3e8', water: '#ba6c48', paddy: '#a4b6c3', land: '#c9a583', road: '#706c6c', plot: '#e3cfb0', park: '#7fae52', sun: '#fffaf0', sunI: 2.7, hemi: 1.5, win: 0, neon: 0.85, hemiSky: '#ffffff', hemiGround: '#9aaebd', glow: '#000000', quiet: '#fdfaf0', trees: '#3b7a40', bush: '#ffffff', river: '#4f9fa0', falls: '#ffffff', upland: '#7aa652', ridge: '#5f93a8', ridge2: '#8fb8bf', stone: '#000000', stoneI: 0 },
    night: { top: '#0d1a3c', low: '#5f8794', water: '#3c404e', paddy: '#4a5570', land: '#646879', road: '#353a4c', plot: '#73788c', park: '#3d6a54', sun: '#a9bcff', sunI: 1.3, hemi: 1.3, win: 1.3, neon: 1.45, hemiSky: '#99a2e6', hemiGround: '#4a516c', glow: '#1e2231', quiet: '#d8d2e0', trees: '#33694f', bush: '#a9b0d0', river: '#34597e', falls: '#b9c6ee', upland: '#3f5c60', ridge: '#1f3358', ridge2: '#38557a', stone: '#ffb060', stoneI: 0.5 },
  },
  paint: WALLS, roofs: TIN, offices: ['#fbf6ea', '#f3dfb8', '#dfe6e4', '#efd3b4'],
  signs: [['CÀ PHÊ', '#4b2a1a', '#ffd88a'], ['RANG XAY', '#f1b12c', '#4b2a1a'], ['COMMIT', '#0f7a55', '#fff'], ['BÚN ĐỎ', '#d2352a', '#fff'], ['MERGE', '#1f6aa8', '#fff'], ['MẬT ONG', '#fff3d6', '#b5560f'], ['CA CAO', '#7a3a24', '#fff1dc'], ['BƠ SÁP', '#8fb93a', '#20391a']],
  line: { body: '#7c2f24', stripe: '#f2b233' },             // the city has no trains: a sightseeing tram in the colours of a coffee cherry
  density: 1151,                                          // people per km2, sets how crowded the pavements are
  street: { blocks: { car: 1.1, taxi: 0.3, van: 0.4, scooter: 13 }, ring: { car: 6, taxi: 1, bus: 3, van: 2 }, people: { person: 8, cone: 5 }, paint: { taxi: ['#1f9a5a', '#f4f4f0'], bus: ['#e8b32c', '#3f8f6a'], scooter: ['#b8302a', '#2a5fa0', '#eceff1', '#3a3f45', '#d98a2b'] } },
  sea: false,
  models: {
    tree(k, x, y, z, W, h, i) {                            // a coffee bush on red earth, white with blossom
      k.box(x, y, z, 0.8, 0.05, 0.8, '#a9593a', i); k.greenTree(x, y - 0.06, z, 0.95); const s = k.rnd() * 6;
      for (let q = 0; q < 6; q++) { const a = s + q * 1.047, r = q % 2 ? 0.2 : 0.25; k.quietTree(x + Math.cos(a) * r, y + (q % 2 ? 0.38 : 0.14), z + Math.sin(a) * r, 0.42 + k.rnd() * 0.12); }
    },
    house(k, x, y, z, W, h, i) {                           // a low house with a tin or tile roof, a porch and coffee in the garden
      const { box, pick, rnd } = k, col = pick(WALLS), c = pick(TIN), e = h * 0.58, d = 0.62, Z = z - 0.12, f = Z + d / 2;
      box(x, y, Z, 0.84, e, d, col, i); panes(k, x, y + e * 0.28, Z, 0.84, e * 0.5, d, 3, 2, 0.17, col, i); box(x, y + 0.01, f + 0.01, 0.17, e * 0.7, 0.02, WOOD, i);
      roof(k, x, y + e, Z, 1.02, d + 0.2, h - e, rnd() < 0.5 ? 0.62 : 1, c, i, col);
      const p = e * 0.86; k.solid([x - 0.46, p - 0.07 + y, f + 0.24], [x + 0.46, p - 0.07 + y, f + 0.24], [x + 0.46, y + p, f], [x - 0.46, y + p, f], c, i); for (const q of [-0.42, 0.42]) box(x + q, y, f + 0.21, 0.04, p - 0.07, 0.04, CREAM, i);
      for (const q of [-0.36, 0.34]) if (rnd() < 0.75) box(x + q, y, z + 0.44, 0.16, 0.14, 0.14, LEAF, i);
    },
    shop(k, x, y, z, W, h, i) {                            // a coffee house: open ground floor, wooden slats, plants on every balcony and a steep roof
      const { box, block, pick, rnd } = k, w = 0.92, d = 0.76, Z = z - 0.1, f = Z + d / 2, col = pick(WALLS), c = pick(TIN), r = Math.min(0.5, h * 0.2), H = h - r, n = Math.max(2, Math.round(H / 0.52)), s = H / n, side = rnd() < 0.5 ? -1 : 1;
      block(x, y, Z, w, H, d, col, i); box(x, y + 0.02, f, w * 0.88, s * 0.68, 0.03, '#ffcf87', i); for (const q of [-0.22, 0.2]) box(x + q, y, f + 0.02, 0.05, s * 0.7, 0.04, WOOD, i);
      k.solid([x - w / 2, y + s * 0.72, f + 0.26], [x + w / 2, y + s * 0.72, f + 0.26], [x + w / 2, y + s * 0.88, f], [x - w / 2, y + s * 0.88, f], c, i); for (const q of [-0.3, 0.05]) { box(x + q, y, f + 0.17, 0.13, 0.11, 0.1, WOOD, i); }
      for (let g = 1; g < n; g++) { const b = y + g * s; box(x, b - 0.02, f + 0.09, w, 0.05, 0.2, CREAM, i); box(x, b + 0.03, f + 0.17, w * 0.96, 0.08, 0.03, WOOD, i); if (rnd() < 0.8) box(x - side * 0.2 + rnd() * 0.1, b + 0.05, f + 0.16, 0.34, 0.11, 0.08, LEAF, i);
        for (let q = 0; q < 5; q++) box(x + side * (0.08 + q * 0.085), b + 0.05, f + 0.02, 0.035, s - 0.1, 0.03, WOOD, i); }
      roof(k, x, y + H, Z, w + 0.08, d + 0.16, r, 1, c, i, WOOD);
      if (rnd() < 0.8) { const e = Math.floor(rnd() * 8), sh = Math.min(1.6, H * 0.74), q = sh * 0.25, b = y + H - sh - 0.04, X = x + w / 2 + 0.03, zz = f + 0.21, a = x + (side < 0 ? w / 2 : -w / 2 + q); k.sign([a - q, b, zz], [a, b, zz], [a, b + sh, zz], [a - q, b + sh, zz], e, i); k.sign([X, b, f - 0.02], [X, b, f - 0.02 - q], [X, b + sh, f - 0.02 - q], [X, b + sh, f - 0.02], e, i); }
    },
    office(k, x, y, z, W, h, i) {                          // 9+: a narrow family hotel, a glass bay in the middle, balconies on both sides, a tin roof over the terrace
      const { box, pick } = k, col = pick(['#fbf6ea', '#f3dfb8', '#efd0ae', '#dfe8e2', '#f7e2a8']), c = pick(TIN), gl = pick(['#5f8fa3', '#7a5a42', '#5c8a80']), w = 0.94, d = 0.86, Z = z - 0.05, f = Z + d / 2, p = 0.5, t = 0.6, H = h - p - t, n = Math.max(2, Math.round(H / 0.5)), s = H / n;
      box(x, y, Z, w, h - t, d, col, i); box(x, y, f, w * 0.8, p - 0.12, 0.03, '#4d5a5c', i); box(x, y + p - 0.08, f + 0.12, w + 0.04, 0.08, 0.28, c, i);
      box(x, y + p, f + 0.02, 0.3, H, 0.1, gl, i); panes(k, x, y + p + 0.05, Z + 0.075, 0.6, H - 0.1, d + 0.004, 1, 0, 0.26, '#cfe2ea', i); panes(k, x, y + p, Z, w, H, d, 0, 2, 0.2, col, i);
      for (let g = 0; g < n; g++) { const b = y + p + g * s; for (const q of [-1, 1]) { box(x + q * 0.31, b + s * 0.2, f + 0.005, 0.2, s * 0.6, 0.02, g % 2 ? '#6d7f86' : '#5d6d74', i); box(x + q * 0.32, b, f + 0.08, 0.3, 0.05, 0.18, col, i); box(x + q * 0.32, b + 0.05, f + 0.155, 0.3, 0.09, 0.02, g % 3 === (q > 0 ? 1 : 0) ? LEAF : '#a9b3b2', i); } }
      const b = y + h - t; box(x, b, Z, w + 0.08, 0.07, d + 0.08, CREAM, i); for (const q of [-1, 1]) for (const e of [-1, 1]) box(x + q * 0.4, b, Z + e * 0.36, 0.05, 0.36, 0.05, CREAM, i); box(x + 0.15, b, Z - 0.1, 0.4, 0.3, 0.4, col, i); box(x - 0.22, b + 0.07, Z + 0.3, 0.3, 0.12, 0.12, LEAF, i);
      roof(k, x, b + 0.35, Z, w + 0.1, d + 0.1, t - 0.35, 0.7, c, i);
    },
    round(k, x, y, z, W, h, i) {                           // 25+: a white hotel with long balconies and a stair tower in red basalt earth tones
      const { box } = k, w = W - 0.04, d = 0.9, cw = Math.min(0.34, w * 0.32), bw = w - cw, X = x + cw / 2, C = x - w / 2 + cw / 2, p = 0.62, H = h * 0.9 - p, n = Math.max(3, Math.round(H / 0.46)), s = H / n, c = Math.max(2, Math.round(bw / 0.32));
      box(C, y, z, cw, h, d + 0.1, EARTH, i); k.glow([C - 0.05, y + p, z + d / 2 + 0.06], [C + 0.05, y + p, z + d / 2 + 0.06], [C + 0.05, y + h * 0.95, z + d / 2 + 0.06], [C - 0.05, y + h * 0.95, z + d / 2 + 0.06], '#ffd9a0', i);
      box(X, y, z, bw, p, d, '#5f5148', i); for (let q = 0; q <= c; q++) box(X - bw / 2 + 0.04 + ((bw - 0.08) / c) * q, y, z + d / 2, 0.07, p, 0.08, CREAM, i); box(X, y + p - 0.06, z + 0.03, bw + 0.02, 0.1, d + 0.12, '#ffffff', i);
      box(X, y + p, z - 0.04, bw, H, d - 0.12, '#e9ecea', i); panes(k, X, y + p, z - 0.04, bw, H, d - 0.12, c, 2, 0.22, '#ffffff', i);
      for (let g = 1; g <= n; g++) { box(X, y + p + g * s - 0.05, z + 0.02, bw + 0.03, 0.1, d + 0.06, '#ffffff', i); if (g < n) box(X, y + p + g * s + 0.05, z + d / 2 + 0.03, bw, 0.07, 0.02, '#b98a5e', i); }
      const t = y + p + H; for (let q = 0; q <= c; q++) for (const e of [-1, 1]) box(X - bw / 2 + 0.05 + ((bw - 0.1) / c) * q, t, z + e * 0.36, 0.04, h * 0.1 - 0.12, 0.04, WOOD, i); box(X, y + h - 0.12, z, bw, 0.05, d, WOOD, i); box(X, t + 0.05, z + 0.3, bw * 0.8, 0.1, 0.1, LEAF, i);
    },
    twin(k, x, y, z, W, h, i) {                            // 50+: two blocks of flats on shared shops, like the 18 storey flats at the edge of town
      const { box } = k, w = Math.min(0.45 * W, 1.6), o = W / 2 - w / 2, p = Math.min(0.9, h * 0.16), d = 0.86;
      box(x, y, z, W, p, 1.06, '#ead7b2', i); const m = Math.max(2, Math.round(W / 0.4)); for (let q = 0; q < m; q++) { const X = x - W / 2 + (W / m) * (q + 0.5); box(X, y, z + 0.53, (W / m) * 0.7, p * 0.55, 0.02, q % 3 ? '#5b6a70' : '#ffcf87', i); box(X, y + p * 0.6, z + 0.58, (W / m) * 0.86, 0.06, 0.12, TIN[q % 5], i); } box(x, y + p, z, W - 0.1, 0.05, 0.96, '#6fa552', i);
      for (const e of [-1, 1]) { const X = x + e * o, H = (e < 0 ? h : h * 0.88) - p - 0.42, Y = y + p, n = Math.max(4, Math.round(H / 0.42)), s = H / n, col = '#f6e3b6', b = Math.max(1, Math.round(w / 0.8)), u = w / b;
        box(X, Y, z, w - 0.04, H, d, col, i); panes(k, X, Y, z, w, H, d, 0, 2, 0.2, col, i);
        for (let q = 0; q < b; q++) { const c = X - w / 2 + u * (q + 0.5); box(c, Y, z + d / 2, u * 0.36, H, 0.03, '#8b5a40', i); box(c + u * 0.45, Y, z + d / 2 + 0.02, 0.05, H + 0.08, 0.1, '#c4633f', i); if (!q) box(c - u * 0.45, Y, z + d / 2 + 0.02, 0.05, H + 0.08, 0.1, '#c4633f', i);
          for (const g of [-1, 1]) { const a = c + g * u * 0.3, r = 0.07, v = Math.floor(k.rnd() * 8) / 8; k.wall([a - r, Y, z + d / 2 + 0.01], [a + r, Y, z + d / 2 + 0.01], [a + r, Y + H, z + d / 2 + 0.01], [a - r, Y + H, z + d / 2 + 0.01], col, i, [v, 0, v + 0.125, n / 8]); }
          for (let g = 0; g < n; g++) { box(c, Y + g * s, z + d / 2 + 0.05, u * 0.4, 0.13, 0.12, '#fffaf0', i); if (k.rnd() < 0.3) box(c - u * 0.08, Y + g * s + 0.13, z + d / 2 + 0.07, 0.12, 0.07, 0.06, LEAF, i); } }
        box(X, Y + H, z, w + 0.04, 0.08, d + 0.08, '#fffaf0', i); roof(k, X, Y + H + 0.08, z, w * 0.92, d * 0.9, 0.34, 0.6, '#b8432f', i); }
    },
    cocoon(k, x, y, z, W, h, i) {                          // 100+: office tower with stone fins and brocade bands between the floors (invented, after the woven patterns on new buildings in town)
      const { box } = k, w = Math.min(W, 2.8), p = Math.min(0.9, h * 0.13), d = 0.92, S = '#e9d6b4', G = '#54707a'; if (W > w) { box(x, y, z, W, p * 0.8, 1.04, S, i); panes(k, x, y + 0.08, z, W, p * 0.6, 1.04, Math.round(W / 0.4), 0, 0.26, S, i); }
      box(x, y, z, w, p, 1.02, '#6d4a3a', i); const cols = Math.max(4, Math.round(w / 0.3)); for (let q = 0; q <= cols; q++) box(x - w / 2 + 0.05 + ((w - 0.1) / cols) * q, y, z + 0.5, 0.08, p, 0.1, S, i);
      const parts = [[0.42, 1], [0.33, 0.9], [0.25, 0.76]], H = h - p - 0.62; let Y = y + p;
      for (const [f, g] of parts) { const ww = (w - 0.06) * g, dd = d * (0.5 + g / 2), hh = H * f, n = Math.max(3, Math.round(ww / 0.27)), m = 3, b = 0.34; box(x, Y, z, ww, hh, dd, G, i); panes(k, x, Y + b, z, ww, hh - b, dd, n, m, 0.17, '#c3d6da', i); brocade(k, x, Y, z, ww + 0.06, b, dd + 0.06, i);
        for (const e of [-1, 1]) { for (let q = 0; q <= n; q++) box(x + (q / n - 0.5) * ww, Y + b, z + e * dd / 2, 0.07, hh - b, 0.1, S, i); for (let q = 1; q < m; q++) box(x + e * ww / 2, Y + b, z + (q / m - 0.5) * dd, 0.1, hh - b, 0.07, S, i); } Y += hh; }
      const g = (w - 0.06) * 0.76, dd = d * 0.88; brocade(k, x, Y, z, g + 0.1, 0.3, dd + 0.1, i); box(x, Y + 0.3, z, g + 0.24, 0.08, dd + 0.22, S, i); box(x, Y + 0.38, z, g * 0.5, 0.24, dd * 0.5, '#6d4a3a', i); k.mast(x, y + h, z, 0.8, i);
    },
    sky(k, x, y, z, W, h, i) {                             // 200+: a grand hotel, bowed glass between cream shoulders, with a rooftop bar under a roof pitched like a longhouse (the roof is invented)
      const { box, wall, solid } = k, w = Math.min(W * 0.92, 2.9), p = Math.min(1.1, h * 0.14), r = Math.min(1.5, w * 0.42), bar = 0.6, H = h - p - bar - r, Y = y + p, d = 0.84, sw = w * 0.25, C = '#f5e6c6';
      box(x, y, z, W, p, 1.06, '#eddcb8', i); panes(k, x, y + p * 0.42, z, W, p * 0.45, 1.06, Math.max(3, Math.round(W / 0.36)), 3, 0.2, '#fff6e2', i); box(x, y + p, z, W + 0.02, 0.07, 1.1, '#fffaf0', i); box(x, y + p * 0.36, z + 0.56, w * 0.42, 0.07, 0.24, '#8f4030', i); for (const q of [-1, 1]) box(x + q * w * 0.18, y, z + 0.64, 0.06, p * 0.36, 0.06, CREAM, i);
      const n = Math.max(6, Math.round(H / 0.5)), s = H / n;
      for (const e of [-1, 1]) { const X = x + e * (w / 2 - sw / 2); box(X, Y, z, sw, H, d, C, i); panes(k, X, Y + 0.1, z, sw, H - 0.2, d, Math.max(1, Math.round(sw / 0.3)), 2, 0.18, C, i); box(x + e * (w / 2 - sw), Y, z + 0.02, 0.07, H + 0.12, d + 0.1, '#c9803f', i); }
      box(x, Y, z - 0.1, w - sw * 2, H, d - 0.2, '#9a8468', i);
      const N = 8, a = w / 2 - sw - 0.03, at = (q, yy) => { const t = -1 + (2 * q) / N; return [x + t * a, yy, z + 0.33 + 0.22 * (1 - t * t)]; }, u = Math.floor(k.rnd() * 4) * 2;
      for (let q = 0; q < N; q++) wall(at(q, Y), at(q + 1, Y), at(q + 1, Y + H), at(q, Y + H), '#a9cbd6', i, [(u + q) / 16, 0, (u + q + 1) / 16, (2 * n) / 16]);
      for (let g = 1; g <= n; g++) { const b = Y + g * s; for (let q = 0; q < N; q++) { const A = at(q, b - 0.07), B = at(q + 1, b - 0.07); A[2] += 0.025; B[2] += 0.025; solid(A, B, [B[0], b, B[2]], [A[0], b, A[2]], '#fffaf0', i); } }
      const t = Y + H; box(x, t, z, w + 0.1, 0.1, d + 0.2, '#fffaf0', i); box(x, t + 0.1, z, w * 0.86, bar - 0.1, d * 0.78, '#6b4a35', i);
      { const X = w * 0.41, f = z + d * 0.39 + 0.012, g = x + w * 0.43 + 0.012; for (let q = 0; q < 5; q++) { const c = x - X + (2 * X * (q + 0.5)) / 5, e = X / 6; k.glow([c - e, t + 0.14, f], [c + e, t + 0.14, f], [c + e, t + bar - 0.06, f], [c - e, t + bar - 0.06, f], '#ffc977', i); } k.glow([g, t + 0.14, z + 0.26], [g, t + 0.14, z - 0.26], [g, t + bar - 0.06, z - 0.26], [g, t + bar - 0.06, z + 0.26], '#ffc977', i); }
      const v = t + bar, q = w / 2 * 0.94, R = w / 2 + 0.14, E = d / 2 + 0.1, M = v + r * 0.72; for (const e of [-1, 1]) for (const g of [-1, 1]) solid([x + g * q, v, z + e * E], [x, v, z + e * E], [x, M, z], [x + g * R, v + r, z], '#a63a2c', i);
      for (const g of [-1, 1]) { solid([x + g * q * 0.96, v, z - E * 0.9], [x + g * q * 0.96, v, z + E * 0.9], [x + g * R * 0.97, v + r * 0.94, z], [x + g * R * 0.97, v + r * 0.94, z], '#e8c58e', i); k.beam([x, M, z], [x + g * R, v + r, z], 0.08, '#f2b233', i); for (const e of [-1, 1]) k.beam([x + g * q, v, z + e * E], [x + g * R, v + r, z], 0.07, '#f2b233', i); } k.beacon(x + R, v + r + 0.1, z);
    },
  },
  block: { size: [-40, 48, -55, 27] },
  landmarks({ THREE, add, slab, std, box, beam, beacon, solid, glow, rnd, pick, parkMat, water, onMode }) {
    add(slab(8.8, 27, 3, 0.05), parkMat, -27.9, 0, 0); add(slab(8.8, 27, 3, 0.05), parkMat, 27.9, 0, 0);
    const pave = std({ color: '#e6d6bd' }), river = water(std({}), { flow: [0.9, 0.2], scale: 1.4 }), falls = water(std({ vertexColors: true, side: THREE.DoubleSide }), { fall: 1 }), upland = std({}), bush = std({}), pale = std({ color: '#f1ece0' }), bronze = std({ color: '#8a6234', emissive: '#6a3c10' });
    onMode((mode, c) => { river.color.set(c.river); falls.color.set(c.falls); falls.emissive.set(c.falls).multiplyScalar(mode === 'night' ? 0.25 : 0.12); upland.color.set(c.upland); bush.color.set(c.bush); pale.emissive.set(c.stone); pale.emissiveIntensity = c.stoneI; bronze.emissiveIntensity = mode === 'night' ? 0.9 : 0.15; });
    const cast = (g, m, x, y, z) => { const o = add(g, m, x, y, z); o.castShadow = true; return o; };

    // Victory Monument: a crossbow with an arrow pointing at the sky, a bronze mother with two soldiers on its tip, and the tank under the bow
    { const X = -27.8, Z = 4.6, disc = (r, h, m, y) => add(new THREE.CylinderGeometry(r, r, h, 48), m, X, y + h / 2, Z);
      disc(4.35, 0.12, pave, 0.05); disc(3.95, 0.3, pale, 0.05); disc(3.7, 0.04, river, 0.33); disc(2.75, 0.62, pale, 0.05);
      for (let k = 0; k < 24; k++) { const a = (k / 24) * 6.283, p = (r, y) => [X + Math.cos(a) * r, y, Z + Math.sin(a) * r]; beam(p(3.62, 0.36), p(3.42, 1.0), 0.05, '#eaf6fa'); beam(p(3.42, 1.0), p(3.0, 0.7), 0.05, '#eaf6fa'); }
      // the bow: a flat arch, thick in the middle and thin at the feet
      const N = 32, at = (t, o) => { const a = Math.PI * t, w = 0.2 + 0.36 * Math.sin(a); return [X - Math.cos(a) * (3.75 + o * w), 0.35 + Math.pow(Math.sin(a), 0.8) * 6.3 + o * w * Math.sin(a), 0]; };
      for (let k = 0; k < N; k++) for (const s of [-1, 1]) { const q = (t, o, z) => { const p = at(t, o); return [p[0], p[1], Z - 0.55 + z]; }, t = k / N, e = (k + 1) / N; glow(q(t, -1, s * 0.34), q(t, 1, s * 0.34), q(e, 1, s * 0.34), q(e, -1, s * 0.34), '#f1e6cc'); glow(q(t, s, 0.34), q(t, s, -0.34), q(e, s, -0.34), q(e, s, 0.34), s > 0 ? '#f6ecd4' : '#cfc0a0'); }
      // the arrow: a tapering shaft with grooves and a pointed head that carries the figures
      const zz = Z - 0.55; cast(new THREE.CylinderGeometry(0.36, 0.82, 11, 4).rotateY(Math.PI / 4), pale, X, 0.6 + 5.5, zz); for (const s of [-1, 1]) for (const o of [0, 1]) beam([X + (o ? 0 : s * 0.22), 1, zz + (o ? s * 0.6 : 0.6)], [X + (o ? 0 : s * 0.1), 11.4, zz + (o ? s * 0.27 : 0.27)], 0.06, '#b9aa8d');
      cast(new THREE.CylinderGeometry(0.95, 0.3, 0.8, 4).rotateY(Math.PI / 4), pale, X, 11.7, zz); box(X, 12.1, zz, 1.45, 0.16, 1.3, '#fbf8f0');
      const man = (dx, dz, h, gun) => { const x = X + dx, z = zz + dz, y = 12.26; cast(new THREE.CylinderGeometry(0.13, 0.22, h * 0.72, 10), bronze, x, y + h * 0.36, z); cast(new THREE.SphereGeometry(0.15, 12, 10), bronze, x, y + h * 0.84, z); if (gun) { add(new THREE.CylinderGeometry(0.2, 0.2, 0.05, 14), bronze, x, y + h * 0.92, z); beam([x + gun * 0.1, y + h * 0.5, z + 0.1], [x + gun * 0.42, y + h * 1.25, z + 0.1], 0.07, '#8a6234'); beam([x, y + h * 0.65, z], [x + gun * 0.3, y + h * 0.95, z + 0.1], 0.09, '#8a6234'); } else { beam([x - 0.1, y + h * 0.62, z], [x - 0.42, y + h * 0.5, z + 0.16], 0.09, '#8a6234'); beam([x + 0.1, y + h * 0.62, z], [x + 0.42, y + h * 0.5, z + 0.16], 0.09, '#8a6234'); } };
      man(0, 0.12, 1.7, 0); man(-0.45, -0.1, 1.6, -1); man(0.45, -0.1, 1.6, 1); beacon(X, 14.7, zz);
      // relief walls, the gong and the T-54 on its ramp
      for (const s of [-1, 1]) { box(X + s * 1.75, 0.67, Z + 0.1, 0.9, 1.0, 1.9, '#efe6d2'); box(X + s * 1.75, 0.82, Z + 1.06, 0.7, 0.65, 0.05, '#8a6234'); box(X + s * 2.21, 0.82, Z + 0.1, 0.05, 0.65, 1.6, '#8a6234'); }
      solid([X - 1.1, 1.7, Z + 2.2], [X + 1.1, 1.7, Z + 2.2], [X + 1.1, 0.67, Z - 0.1], [X - 1.1, 0.67, Z - 0.1], '#e9dfca'); solid([X - 1.1, 0.67, Z + 2.2], [X + 1.1, 0.67, Z + 2.2], [X + 1.1, 1.7, Z + 2.2], [X - 1.1, 1.7, Z + 2.2], '#efe6d2'); for (const s of [-1, 1]) solid([X + s * 1.1, 0.67, Z - 0.1], [X + s * 1.1, 0.67, Z + 2.2], [X + s * 1.1, 1.7, Z + 2.2], [X + s * 1.1, 1.7, Z + 2.2], '#d8cbb1');
      const T = (x, y, z) => [X + x, 1.24 + y + z * 0.448, Z + 1.05 + z], hull = (x, y, z0, z1, w, h, c) => { for (const s of [-1, 1]) solid(T(x + s * w / 2, y, z0), T(x + s * w / 2, y, z1), T(x + s * w / 2, y + h, z1), T(x + s * w / 2, y + h, z0), c); solid(T(x - w / 2, y + h, z1), T(x + w / 2, y + h, z1), T(x + w / 2, y + h, z0), T(x - w / 2, y + h, z0), c); for (const z of [z0, z1]) solid(T(x - w / 2, y, z), T(x + w / 2, y, z), T(x + w / 2, y + h, z), T(x - w / 2, y + h, z), c); };
      for (const s of [-1, 1]) { hull(s * 0.56, 0.02, -1, 1, 0.3, 0.34, '#34382c'); hull(s * 0.56, 0.36, -1.05, 1.05, 0.34, 0.05, '#66733f'); } hull(0, 0.14, -0.95, 0.95, 0.84, 0.36, '#5d6b3a'); const c = T(0, 0.62, -0.05), g = cast(new THREE.SphereGeometry(0.46, 20, 10, 0, 6.2832, 0, 1.5708), std({ color: '#697843' }), c[0], c[1] - 0.12, c[2]); g.rotation.x = -0.42; beam(T(0, 0.72, 0.3), T(0, 0.86, 1.75), 0.11, '#59673a'); hull(0.0, 0.3, 0.94, 0.965, 0.3, 0.16, '#d8342c');
      const gong = (r, y, z, m) => add(new THREE.CylinderGeometry(r, r, 0.06, 28).rotateX(Math.PI / 2), m, X, y, z); gong(0.36, 0.55, Z + 2.76, bronze); gong(0.13, 0.55, Z + 2.8, std({ color: '#d9a548' })); }

    // Ede longhouses on stilts: the ridge is longer than the floor, so both gables lean out like the bow of a boat
    const longhouse = (X, Z, turn, L, W = 2) => { const c = Math.cos(turn), n = Math.sin(turn), P = (l, y, w) => [X + l * c + w * n, y, Z - l * n + w * c], h = L / 2, F = 0.85, e = 1.75, T = 3.7, thatch = '#a8875a', q = (a, b, d, f, col) => solid(a, b, d, f, col);
      for (let k = 0; k <= Math.round(L / 1.1); k++) for (const s of [-1, 1]) { const l = -h + 0.15 + (k * (L - 0.3)) / Math.round(L / 1.1); beam(P(l, 0.05, s * W * 0.42), P(l, F, s * W * 0.42), 0.13, '#5f4130'); }
      beam(P(-h - 0.8, F, -W * 0.3), P(h + 0.8, F, -W * 0.3), 0.16, WOOD); beam(P(-h - 0.8, F, W * 0.3), P(h + 0.8, F, W * 0.3), 0.16, WOOD); q(P(-h - 0.9, F + 0.09, W / 2), P(h + 0.9, F + 0.09, W / 2), P(h + 0.9, F + 0.09, -W / 2), P(-h - 0.9, F + 0.09, -W / 2), '#b98a58');
      for (const s of [-1, 1]) { q(P(-h, F, s * W * 0.44), P(h, F, s * W * 0.44), P(h + 0.1, e + 0.15, s * W * 0.54), P(-h - 0.1, e + 0.15, s * W * 0.54), '#9a6a40'); for (let k = 0; k < L - 1; k++) { const l = -h + 0.9 + k; glow(P(l - 0.17, F + 0.32, s * W * 0.51), P(l + 0.17, F + 0.32, s * W * 0.51), P(l + 0.17, F + 0.7, s * W * 0.55), P(l - 0.17, F + 0.7, s * W * 0.55), '#ffbf6a'); }
        q(P(-h - 0.35, e - 0.1, s * W * 0.72), P(h + 0.35, e - 0.1, s * W * 0.72), P(h + 1.25, T, 0), P(-h - 1.25, T, 0), s > 0 ? thatch : '#97784e'); for (let k = 1; k < 5; k++) { const t = k / 5; beam(P(-h - 0.35 - 0.9 * t, e - 0.08 + (T - e) * t, s * W * 0.72 * (1 - t)), P(h + 0.35 + 0.9 * t, e - 0.08 + (T - e) * t, s * W * 0.72 * (1 - t)), 0.05, '#8a6c44'); } }
      for (const s of [-1, 1]) { q(P(s * h, F, -W * 0.44), P(s * h, F, W * 0.44), P(s * (h + 0.1), e + 0.1, W * 0.54), P(s * (h + 0.1), e + 0.1, -W * 0.54), '#8a5a38'); q(P(s * (h + 0.2), e, -W * 0.62), P(s * (h + 0.2), e, W * 0.62), P(s * (h + 0.75), T - 0.3, 0), P(s * (h + 0.75), T - 0.3, 0), '#c09a66'); q(P(s * (h + 0.115), F + 0.05, -0.24), P(s * (h + 0.115), F + 0.05, 0.24), P(s * (h + 0.2), e, 0.24), P(s * (h + 0.2), e, -0.24), '#3f2a20');
        beam(P(s * (h + 1.7), 0.05, 0.2), P(s * (h + 0.85), F + 0.3, 0.2), 0.3, '#6b4630'); for (let k = 0; k < 4; k++) { const a = P(s * (h + 1.6 - k * 0.21), 0.2 + k * 0.23, 0.2); box(a[0], a[1], a[2], 0.3, 0.05, 0.3, '#a97b50'); } }
      beam(P(-h - 1.3, T + 0.03, 0), P(h + 1.3, T + 0.03, 0), 0.14, '#6b4630'); };
    longhouse(-28.2, -4.7, 0.16, 4.6); longhouse(-28.6, -9.6, 0.1, 4.4);

    // two elephants on their way past the longhouses, no riders
    const elephant = (X, Z, turn, s) => { const g = new THREE.Group(), m = std({ color: '#837d80' }), put = (geo, x, y, z, mm = m) => { const o = new THREE.Mesh(geo, mm); o.position.set(x, y, z); o.castShadow = true; g.add(o); return o; }, ball = (r) => new THREE.SphereGeometry(r, 16, 12);
      put(ball(0.62), 0, 1.15, 0).scale.set(1.35, 1, 0.92); put(ball(0.42), 0.98, 1.5, 0).scale.set(0.95, 1.08, 0.9); for (const x of [-0.5, 0.45]) for (const z of [-0.28, 0.28]) put(new THREE.CylinderGeometry(0.17, 0.19, 0.85, 10), x + z * 0.25, 0.42, z);
      for (const z of [-1, 1]) { const e = put(ball(0.34), 0.82, 1.5, z * 0.42); e.scale.set(0.75, 1.05, 0.16); e.rotation.y = z * 0.5; const t = put(new THREE.ConeGeometry(0.05, 0.42, 8), 1.4, 1.12, z * 0.17, std({ color: '#f5ecd6' })); t.rotation.z = -2.2; }
      [[1.32, 1.32, 0.17], [1.42, 1.08, 0.15], [1.46, 0.84, 0.13], [1.46, 0.62, 0.11], [1.53, 0.44, 0.1], [1.64, 0.36, 0.09]].forEach(([x, y, r]) => put(ball(r), x, y, 0)); const t = put(new THREE.CylinderGeometry(0.03, 0.04, 0.6, 6), -0.86, 1.1, 0); t.rotation.z = -0.25;
      g.position.set(X, 0.05, Z); g.rotation.y = turn; g.scale.setScalar(s); add(new THREE.BufferGeometry(), m).parent.add(g); };
    elephant(-27.4, 11.3, -0.35, 0.92); elephant(-25, 11.9, -0.2, 0.55);

    // the coffee museum: a family of curved halls, low in the middle and rising to tall glass ends, like longhouses pulled into a curve
    { const hall = (X, Z, turn, L, w, h) => { const c = Math.cos(turn), n = Math.sin(turn), M = 26, K = 10, P = (s, t, g = 1) => { const l = s * L / 2, b = w * (0.8 + 0.32 * s * s) * g, H = h * (0.66 + 0.34 * s * s) * g, a = Math.PI * t, lean = s * Math.abs(s) * 0.5 * Math.sin(a), u = l + lean, v = -Math.cos(a) * Math.pow(Math.abs(Math.cos(a)), -0.25) * b / 2 || 0; return [X + v * c + u * n, 0.05 + Math.pow(Math.sin(a), 0.82) * H, Z - v * n + u * c]; };
        for (let j = 0; j < M; j++) for (let k = 0; k < K; k++) { const s = -1 + (2 * j) / M, e = -1 + (2 * (j + 1)) / M; solid(P(s, k / K), P(s, (k + 1) / K), P(e, (k + 1) / K), P(e, k / K), j % 2 ? '#fbf7ee' : '#dfd6c6'); }
        for (const s of [-1, 1]) { for (let k = 0; k < K; k++) { const A = P(s * 0.97, k / K, 0.95), B = P(s * 0.97, (k + 1) / K, 0.95), O = [P(s * 0.97, 0)[0] / 2 + P(s * 0.97, 1)[0] / 2, 0.05, P(s * 0.97, 0)[2] / 2 + P(s * 0.97, 1)[2] / 2]; glow(O, A, B, B, k % 2 ? '#a8b7ab' : '#cdb98f'); beam(P(s, k / K), P(s, (k + 1) / K), 0.13, '#b98a5e'); }
          for (const t of [0.3, 0.42, 0.5, 0.58, 0.7]) { const a = P(s * 0.985, t, 0.95); beam([a[0], 0.05, a[2]], a, 0.06, '#8a6a4c'); } } };
      add(slab(8.2, 11.6, 2, 0.05), pave, 27.9, 0.04, -7.4); hall(30.3, -7.2, 0.22, 8.4, 2.9, 5.6); hall(27.5, -8.4, 0.04, 7.2, 2.7, 6.6); hall(25, -6.8, -0.1, 6.2, 2.1, 4.6);
      add(new THREE.CylinderGeometry(1.5, 1.5, 0.06, 32), river, 27.4, 0.1, -3); }

    // Khai Doan pagoda: the gate with three arches and roofs with raised corners
    { const X = 28.2, Z = 5.6, Y = '#f0c463', R = '#9a3f2b', L = '#fff4da', K = '#5a2f22';
      const eave = (x, y, w, d, up) => { const a = w / 2, b = d / 2, r = a * 0.55; roof({ solid }, x, y, Z, w, d, up, 0.62, R, -1); for (const s of [-1, 1]) for (const e of [-1, 1]) { beam([x + s * a * 0.96, y, Z + e * b * 0.96], [x + s * (a + 0.26), y + 0.28, Z + e * (b + 0.2)], 0.12, R); beam([x + s * a, y + 0.02, Z + e * b], [x + s * r, y + up, Z], 0.09, '#d9a03c'); } beam([x - r - 0.12, y + up, Z], [x + r + 0.12, y + up, Z], 0.14, '#d9a03c'); };
      box(X, 0.05, Z, 7, 0.2, 2.6, '#d9cbb0'); for (const [x, w, h] of [[0, 2.3, 2.5], [-2.25, 1.7, 1.8], [2.25, 1.7, 1.8]]) { box(X + x, 0.25, Z, w, h, 1.2, Y); for (const s of [-1, 1]) { box(X + x + s * (w / 2 - 0.1), 0.25, Z, 0.24, h, 1.34, L); } box(X + x, 0.25, Z + 0.61, w * 0.5, h * 0.56, 0.02, K); const g = add(new THREE.CylinderGeometry(w * 0.25, w * 0.25, 0.02, 20, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).rotateY(-Math.PI / 2), std({ color: K }), X + x, 0.25 + h * 0.56, Z + 0.61); g.receiveShadow = false; box(X + x, 0.25 + h * 0.84, Z + 0.61, w * 0.6, h * 0.1, 0.03, '#a83224'); eave(X + x, 0.25 + h, w + 0.5, 1.9, 0.6); }
      box(X, 3.2, Z, 1.5, 0.8, 0.8, Y); box(X, 3.35, Z + 0.41, 0.8, 0.42, 0.03, K); eave(X, 4, 2, 1.4, 0.65); beam([X, 4.65, Z], [X, 5.15, Z], 0.1, '#f2b233'); }

    // the country around: coffee in rows on red earth, some fields in white blossom
    { const M = new THREE.Matrix4(), list = [], C = new THREE.Color(); let f = 0;
      for (let gx = -8; gx < 8; gx++) for (let gz = -3; gz < 5; gz++) { const x0 = gx * 15 + 1, z0 = gz * 11 + 1, along = rnd() < 0.5, bloom = rnd() < 0.16, tone = pick(['#3f7a3a', '#4b8740', '#356c38', '#578f43']); f++; if (rnd() < 0.06) continue;
        for (let a = 0; a < (along ? 13 : 9); a += 1.75) for (let b = 0; b < (along ? 9 : 13); b += 0.95) { const x = x0 + (along ? a : b), z = z0 + (along ? b : a); if (Math.abs(x) < 34.6 && z > -20 && z < 19.6 || z < -34 || x > 34 && x < 48.5 && z > 10.5 && z < 26 || x > -74 && x < 21 && z < -19 || x < 8 && x > -44 && z > 19 && z < 27.5) continue; list.push([x + rnd() * 0.2, z + rnd() * 0.2, 0.8 + rnd() * 0.4, bloom && rnd() < 0.6 ? '#f7f2e4' : tone]); } }
      const o = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.62, 0), bush, list.length); list.forEach(([x, z, s, c], k) => { M.makeScale(s, s * 0.85, s).setPosition(x, -0.85, z); o.setMatrixAt(k, M); o.setColorAt(k, C.set(c)); }); o.receiveShadow = true; o.frustumCulled = false; add(new THREE.BufferGeometry(), bush).parent.add(o); }
    // rice on the low ground by the river
    { const m = std({}); onMode((mode, c) => m.color.set(c.paddy)); add(new THREE.BoxGeometry(94, 0.1, 13.6), m, -26.5, -1.15, -27.6); for (let k = 0; k < 8; k++) box(-73 + k * 13.3, -1.1, -27.6, 0.3, 0.1, 13.6, '#a98a58'); box(-26.5, -1.1, -27.6, 94, 0.1, 0.3, '#a98a58'); }
    // a farm yard with coffee cherries drying in the sun
    { const X = 41, Z = 18.4, y = -1.2; add(slab(12.6, 13, 0.6, 0.1), pave, X, y, Z); for (let a = 0; a < 3; a++) for (let b = 0; b < 2; b++) box(X - 3.9 + a * 3.9, y + 0.1, Z + 0.2 + b * 3.7, 3.3, 0.07, 3.1, ['#b3262a', '#c23a2c', '#8f3a28', '#6b3b28', '#c9302c', '#7d4a30'][a + b * 3]);
      box(X + 0.6, y + 0.1, Z - 4.2, 6.2, 1.4, 2.4, '#f3d9a4'); roof({ solid }, X + 0.6, y + 1.5, Z - 4.2, 6.9, 3.2, 1.1, 0.8, '#b8432f', -1); for (const q of [-2, 0, 2]) box(X + 0.6 + q, y + 0.1, Z - 2.98, 0.7, 0.95, 0.03, DARK);
      for (const q of [-5, -4.2]) { add(new THREE.CylinderGeometry(0.4, 0.42, 0.7, 10), std({ color: '#d9c08e' }), X + q, y + 0.45, Z - 3.4 - q * 0.1); } }

    // Dray Nur: a wide waterfall over dark basalt columns
    { const z = -50, y0 = -1.2, top = 5.6, F = [[-8, 21], [26, 46]], open = (x) => F.some(([a, b]) => x > a && x < b);
      const up = add(new THREE.BoxGeometry(800, 5.8, 460), upland, 0, 1.4, z - 231); up.receiveShadow = false; add(new THREE.BoxGeometry(800, 0.1, 13), river, 0, y0 + 0.06, z + 8); add(new THREE.BoxGeometry(57, 0.1, 16), river, 19, 4.36, z - 8);
      for (let x = -230; x < 230; x += 1.15) { const w = open(x), h = (w ? 5.2 : 5.9 + rnd() * 1.5); box(x, y0, z + (w ? -0.4 : 0.3 + rnd() * 1.1), 1.2, h, 2.4, pick(['#4a4646', '#575150', '#3f3c3f', '#615957'])); if (rnd() < 0.5) box(x + rnd(), y0, z + 2.2 + rnd() * 1.6, 1 + rnd(), 0.5 + rnd() * 1.1, 1 + rnd(), pick(['#4a4646', '#575150', '#6a6260'])); if (!w && rnd() < 0.6) box(x, y0 + h, z + 0.6, 1.2, 0.18, 2.3, '#6b9a4a'); }
      const p = [], c = [], n = [], C = new THREE.Color(); for (const [a, b] of F) for (let x = a; x < b; x += 0.42) { const o = rnd() * 0.35, bow = 1.0 + o, t = 4.15, k = pick(['#ffffff', '#e4f1f3', '#cfe5ea', '#f3fafb']); let q = [[x, t, z + 0.4], [x, t - 0.3, z + bow], [x, y0 + 0.1, z + bow + 0.7]]; for (let j = 0; j < 2; j++) { const A = q[j + 1], B = q[j]; for (const [X, Y, ZZ] of [[x, A[1], A[2]], [x + 0.44, A[1], A[2]], [x + 0.44, B[1], B[2]], [x, A[1], A[2]], [x + 0.44, B[1], B[2]], [x, B[1], B[2]]]) { p.push(X, Y, ZZ); n.push(0, 0.35, 0.94); C.set(k); c.push(C.r, C.g, C.b); } } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); add(g, falls);
      const mist = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.16, depthWrite: false }); onMode((mode) => (mist.opacity = mode === 'night' ? 0.07 : 0.2)); for (const [a, b] of F) for (let x = a + 1; x < b; x += 2.2) { const o = add(new THREE.SphereGeometry(1.7 + rnd(), 14, 10), mist, x, y0 + 0.5, z + 3 + rnd()); o.scale.y = 0.55; } }
    // the old Serepok bridge: a continuous concrete truss of four spans on three heavy piers, its top edge rising over every pier
    { const A = [4, -34.6], B = [-31, -46.4], L = Math.hypot(B[0] - A[0], B[1] - A[1]), u = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], turn = Math.atan2(-u[1], u[0]), at = (t, y, s = 0) => [A[0] + u[0] * L * t - u[1] * s, y, A[1] + u[1] * L * t + u[0] * s], D = 0.5, N = 24, C = '#dcd6c2', K = '#c2bca6', W = 1.15;
      const high = (t) => D + 1.15 + (t < 0.125 || t > 0.875 ? 0 : 2.1 * Math.pow(Math.abs(Math.cos(Math.PI * 4 * t)), 2.6)), put = (t, y, w, h, d, col) => { const o = add(new THREE.BoxGeometry(w, h, d), std({ color: col }), ...at(t, y + h / 2)); o.rotation.y = turn; o.castShadow = true; };
      put(0.5, D - 0.3, L, 0.3, 3.6, K); put(0.5, D, L, 0.04, 2, '#7d7a72'); for (const t of [0.25, 0.5, 0.75]) { put(t, -1.2, 1.3, 1.45, 3.7, K); put(t, -1.2, 1.9, 0.55, 4.5, '#8f957a'); }
      for (const s of [-1, 1]) { const w = s * W; for (let k = 0; k < N; k++) { const t = k / N, e = (k + 1) / N, up = k % 2 === 0; beam(at(t, high(t), w), at(e, high(e), w), 0.3, C); beam(at(t, D, w), at(t, high(t), w), k % 6 ? 0.17 : 0.36, C); beam(at(up ? t : e, D, w), at(up ? e : t, high(up ? e : t), w), 0.17, C); beam(at(t, D + 0.45, s * 1.75), at(e, D + 0.45, s * 1.75), 0.08, C); beam(at(t, D, s * 1.75), at(t, D + 0.45, s * 1.75), 0.08, C); } beam(at(1, D, w), at(1, high(1), w), 0.36, C); }
      for (const t of [0.25, 0.5, 0.75]) beam(at(t, high(t), -W), at(t, high(t), W), 0.3, C);
      // banks, ramps and the red earth road back to the city
      add(slab(56, 5.4, 1, 0.5), upland, -39, -1.2, -47.4); for (const [t, e] of [[0, -0.16], [1, 1.12]]) { const p = [at(t, D, -1.6), at(t, D, 1.6), at(e, -1.1, 2), at(e, -1.1, -2)]; solid(...p, '#8a6a55'); for (const [a, b] of [[p[0], p[3]], [p[1], p[2]]]) solid([a[0], -1.2, a[2]], b, a, a, '#a5563a'); }
      const e = at(-0.15, 0); solid([e[0] - 1.4, -1.04, e[2]], [e[0] + 1.6, -1.04, e[2]], [e[0] + 4.6, -1.04, -17.6], [e[0] + 1.6, -1.04, -17.6], '#a5563a'); }
  },
  trees({ rnd, quietTree, greenTree }) {
    const clear = (x, z, list) => list.every(([a, b, r, q]) => Math.abs(x - a) > r || Math.abs(z - b) > q);
    for (let i = 0; i < 130; i++) { const x = -32 + rnd() * 8.2, z = -13 + rnd() * 26; if (clear(x, z, [[-27.8, 4.6, 4.6, 4.7], [-28.3, -4.8, 4.8, 2.2], [-28.6, -9.6, 4.8, 2], [-26.4, 11.6, 2.9, 1.7]])) (rnd() < 0.25 ? quietTree : greenTree)(x, 0.05, z, 0.8 + rnd() * 0.9); }
    for (let i = 0; i < 130; i++) { const x = 23.8 + rnd() * 8.2, z = -13 + rnd() * 26; if (clear(x, z, [[27.9, -7.4, 4.3, 5.9], [28.2, 6.4, 4.1, 3]])) (rnd() < 0.25 ? quietTree : greenTree)(x, 0.05, z, 0.8 + rnd() * 0.9); }
    for (let i = 0; i < 210; i++) { const x = -120 + rnd() * 240, z = -53 - rnd() * 34; if (x > -11 && x < 49 && z > -68) continue; greenTree(x, 4.3, z, 1.8 + rnd() * 2.4); }
    for (let i = 0; i < 40; i++) { const x = -80 + rnd() * 160; if (x < -36 || x > 12) greenTree(x, -1.2, -36.5 + rnd() * 2, 1.6 + rnd() * 1.6); }
  },
  backdrop({ THREE, far, onMode }) {                       // the Chu Yang Sin range south of the city, in two blue layers bent around the city
    const layer = (key, z, f, k) => { const N = 340, g = new THREE.PlaneGeometry(1300, 1, N, 6), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), a = x / -z; p.setXYZ(i, Math.sin(a) * -z, (p.getY(i) + 0.5) * f(x) * Math.min(1, (650 - Math.abs(x)) / 120), Math.cos(a) * z); } g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(p.count * 3), 3)); const o = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false })); o.position.set(10, -4, 0); far.add(o);
      onMode((mode, c, low) => { const t = new THREE.Color(c[key]), a = g.attributes.color; for (let i = 0; i < a.count; i++) { const v = low.clone().lerp(t, Math.min(1, Math.max(0, (p.getY(i) - 8) / 40)) * k); a.setXYZ(i, v.r, v.g, v.b); } a.needsUpdate = true; }); };
    const bump = (x, c, w, h) => h * Math.exp(-Math.pow((x - c) / w, 2)), rough = (x) => 1.6 * Math.sin(x * 0.09) + 1.1 * Math.sin(x * 0.21 + 1) + 0.6 * Math.sin(x * 0.47);
    layer('ridge2', -545, (x) => 26 + bump(x, -60, 60, 14) + bump(x, 150, 70, 26) + bump(x, 260, 60, 16) + rough(x + 40), 0.8);
    layer('ridge', -520, (x) => 15 + bump(x, 28, 34, 38) + bump(x, 78, 30, 26) + bump(x, -22, 34, 20) + bump(x, 125, 40, 13) + rough(x) * 1.2, 1);
  },
  flat: {
    look: {
      day: { sky: ['#79bfe8', '#eaf3e8'], orb: '#fff4c2', far: '#a9c4a0', ink: '#1f2931', walls: ['#f3f5ef', '#cfdfe2', '#c9dbc8', '#ecbb9a', '#dbe4e4'], win: '#8a3f28', dim: '#00000012', ground: '#8f4e33', label: '#ffffff', ridge: '#6d9db0', ridge2: '#9cc3c9', rock: '#56504f', rock2: '#6b6361', fall: '#ffffff', fall2: '#cfe6ec', stone: '#fbf6ea', edge: '#b9a988', bronze: '#7d5529', tank: '#5d6b3a', thatch: '#a8875a', wood: '#6b4630', grass: '#6f9f4a', plot: '#fffaf0' },
      night: { sky: ['#0d1a3c', '#5f8794'], orb: '#e4edff', far: '#3a5570', ink: '#eef4ff', walls: ['#2e3240', '#2b2c54', '#343846', '#28314f', '#2e3039'], win: '#cfe6ff', dim: '#ffffff10', ground: '#2a1626', label: '#eef4ff', ridge: '#1f3358', ridge2: '#38557a', rock: '#2c2a40', rock2: '#3a3650', fall: '#c3d0f2', fall2: '#8e9fd0', stone: '#ffdfae', edge: '#c99a5e', bronze: '#e0a04a', tank: '#7f8d50', thatch: '#8f6f58', wood: '#4a3140', grass: '#35564f', plot: '#e1e3ee' },
    },
    back: (c, mode, G) => `<circle cx="${mode === 'day' ? 478 : 500}" cy="${mode === 'day' ? 62 : 52}" r="${mode === 'day' ? 28 : 18}" fill="${c.orb}"/><path fill="${c.ridge2}" d="M60 ${G}Q180 150 262 162T390 140 500 128 610 150 760 128 840 142V${G}z"/><path fill="${c.ridge}" d="M190 ${G}Q300 170 352 160 384 150 408 118 422 98 438 112 452 126 470 122 490 119 506 134 530 158 556 178 600 204 640 ${G}z"/>`,
    landmarks: (c, mode, G) => {
      let rock = '', fall = '', thin = ''; for (let k = 0; k < 24; k++) { const x = 590 + k * 11, w = k > 5 && k < 21 && k !== 13, y = 96 + (w ? 6 : ((k * 7) % 5) * 3 - 4); rock += `<path fill="${k % 2 ? c.rock : c.rock2}" d="M${x} ${G}V${y}h11.500V${G}z"/>`; if (w) { fall += `M${x} ${G}V${y + 2}q3-5 11.500-3V${G}z`; thin += `M${x + 3 + (k % 3)} ${y + 6 + (k % 4) * 6}V${G}M${x + 8} ${y + 14 + (k % 5) * 5}V${G}`; } }
      const man = (x, s) => `<path d="M${x - 3} -174l1.500-13h3l1.500 13z"/><circle cx="${x}" cy="-189.500" r="2.200"/>${s ? `<path d="M${x} -184l${s * 6} -13 1.200 .6 ${-s * 6} 13z"/>` : ''}`;
      let truss = '', posts = ''; const T = (k) => G - 84 - (k < 3 || k > 21 ? 0 : 20 * Math.pow(Math.abs(Math.cos((Math.PI * k) / 6)), 2.6)); for (let k = 0; k < 24; k++) { const x = 334 + k * 10.7; truss += `${k ? 'L' : 'M'}${x.toFixed(1)} ${T(k).toFixed(1)}`; posts += `M${x.toFixed(1)} ${G - 66}V${T(k).toFixed(1)}M${(x + (k % 2 ? 10.7 : 0)).toFixed(1)} ${G - 66}L${(x + (k % 2 ? 0 : 10.7)).toFixed(1)} ${T(k + (k % 2 ? 0 : 1)).toFixed(1)}`; }
      const bridge = `<path fill="${c.edge}" d="M326 ${G - 66}h266v6H326z${[1, 2, 3].map((k) => `M${334 + k * 64.2 - 5} ${G - 60}h10l3 60h-16z`).join('')}"/><path fill="none" stroke="${c.stone}" stroke-width="1.300" d="${posts}"/><path fill="none" stroke="${c.stone}" stroke-width="2.600" d="${truss}L590.800 ${G - 84}"/>`;
      return bridge + rock + `<path fill="${c.fall}" d="${fall}"/><path fill="none" stroke="${c.fall2}" stroke-width="1.600" d="${thin}"/><path fill="${c.grass}" d="M584 98q4-6 20-6h36q14 0 18 6zM729 97q8-7 18-1l4 2zM817 96q12-8 30-3v6h-30z"/>`
        + `<g transform="translate(622 90) scale(.84)"><path fill="${c.wood}" d="M-36-9h72v3h-72zM-32-7h2.500V3h-2.500zM-16-7h2.500V3h-2.500zM0-7h2.500V3H0zM14-7h2.500V3H14zM30-7h2.500V3h-2.500zM-33-18h66v10h-66z"/><path fill="${c.thatch}" d="M-39-16h78l12-21h-102z"/><path fill="${mode === 'day' ? c.stone : c.win}" d="M-24-16h5v5h-5zM-10-16h5v5h-5zM5-16h5v5H5zM19-16h5v5h-5z"/></g>`
        + `<g transform="translate(262 ${G}) scale(.94)"><path fill="${c.stone}" stroke="${c.edge}" stroke-width="1" d="M-9 0-4.500-160h9L9 0zM-4.500-160l-6-10h21l-6 10z"/><path fill="none" stroke="${c.edge}" stroke-width="1" d="M-3 0-1.500-158M3 0 1.500-158"/><path fill="${c.stone}" stroke="${c.edge}" stroke-width="1" d="M-60 0C-52-68-26-104 0-106 26-104 52-68 60 0H53C44-60 22-91 0-93-22-91-44-60-53 0z"/><path fill="${c.edge}" d="M-11-174h22v4h-22z"/><g fill="${c.bronze}">${man(0, 0)}${man(-6.5, -1)}${man(6.5, 1)}</g></g>`; },
    line: { body: '#8a3226', stripe: '#f2b233', glass: '#f6e3c0' },
  },
};
