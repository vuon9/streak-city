// Ban Me Thuot: the Victory Monument, Ede longhouses, the coffee museum, Khai Doan pagoda, Dray Nur waterfall, the old Serepok bridge, two old volcanoes and coffee fields on red earth.
import { basin, flats, gable, hedge, hip, lit, parasol, path, pavilion, piers, pine, podium, rock, row, sash, slabs, stall, stools, strips, tank, tree, water } from '../parts.js';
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
// an old volcano: a cone cut off at the top, with a crater whose rim is lowest at the angle `gap`. paint(inner, s, light) gives a colour, s runs from the feet to the rim, or from the rim to the floor of the crater
function volcano(THREE, R, H, rim, deep, gap) {
  const N = 72, M = 26, g = new THREE.PlaneGeometry(1, 1, N, M), p = g.attributes.position, at = [];
  for (let i = 0; i < p.count; i++) { const k = i % (N + 1), j = Math.floor(i / (N + 1)), a = (k / N) * 6.28319, inner = j > 15, s = inner ? (j - 15) / (M - 15) : j / 15, low = Math.exp(-Math.pow(Math.atan2(Math.sin(a - gap), Math.cos(a - gap)) / 0.5, 2)), top = H * (1 - 0.3 * low + 0.05 * Math.sin(a * 3 + 1) + 0.025 * Math.sin(a * 7)), gully = 1 + 0.035 * Math.sin(a * 11) * Math.sin(s * 3.14) + 0.05 * Math.sin(a * 2 + 2) * (1 - s);
    const r = inner ? rim * (1 - s) : (R - (R - rim) * s) * gully, y = inner ? top + (H - deep - top) * Math.pow(Math.sin(s * 1.5708), 0.8) : top * Math.pow(s, 1.35); p.setXYZ(i, Math.sin(a) * r, y, Math.cos(a) * r); at.push([inner, s]); }
  g.computeVertexNormals(); const n = g.attributes.normal; for (let j = 0; j <= M; j++) { const a = j * (N + 1), b = a + N; n.setXYZ(b, n.getX(a), n.getY(a), n.getZ(a)); }
  g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(p.count * 3), 3));
  return { g, paint(fn) { const c = g.attributes.color; at.forEach(([inner, s], i) => { const v = fn(inner, s, Math.max(0, n.getX(i) * 0.6 + n.getY(i) * 0.5 + n.getZ(i) * 0.62)); c.setXYZ(i, v.r, v.g, v.b); }); c.needsUpdate = true; } };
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
    day: { top: '#3d8fd0', low: '#eaf3e8', water: '#ba6c48', paddy: '#a4b6c3', land: '#c9a583', road: '#706c6c', plot: '#e3cfb0', park: '#7fae52', sun: '#fffaf0', sunI: 2.7, hemi: 1.5, win: 0, neon: 0.85, hemiSky: '#ffffff', hemiGround: '#9aaebd', glow: '#000000', quiet: '#fdfaf0', trees: '#3b7a40', bush: '#ffffff', river: '#4f9fa0', falls: '#ffffff', upland: '#7aa652', ridge: '#5f93a8', ridge2: '#8fb8bf', cone: '#6fa673', crater: '#a86a55', stone: '#000000', stoneI: 0 },
    night: { top: '#0d1a3c', low: '#5f8794', water: '#3c404e', paddy: '#4a5570', land: '#646879', road: '#353a4c', plot: '#73788c', park: '#3d6a54', sun: '#a9bcff', sunI: 1.3, hemi: 1.3, win: 1.3, neon: 1.45, hemiSky: '#99a2e6', hemiGround: '#4a516c', glow: '#1e2231', quiet: '#d8d2e0', trees: '#33694f', bush: '#a9b0d0', river: '#34597e', falls: '#b9c6ee', upland: '#3f5c60', ridge: '#1f3358', ridge2: '#38557a', cone: '#2f5a5c', crater: '#4d3f52', stone: '#ffb060', stoneI: 0.5 },
  },
  paint: WALLS, roofs: TIN, offices: ['#fbf6ea', '#f3dfb8', '#dfe6e4', '#efd3b4'],
  signs: [['CÀ PHÊ', '#4b2a1a', '#ffd88a'], ['RANG XAY', '#f1b12c', '#4b2a1a'], ['COMMIT', '#0f7a55', '#fff'], ['BÚN ĐỎ', '#d2352a', '#fff'], ['MERGE', '#1f6aa8', '#fff'], ['MẬT ONG', '#fff3d6', '#b5560f'], ['CA CAO', '#7a3a24', '#fff1dc'], ['BƠ SÁP', '#8fb93a', '#20391a']],
  // no `line`: the city has no trains, so scooters, buses and cars use the loop
  density: 1151,                                          // people per km2, sets how crowded the pavements are
  street: { blocks: { car: 1.1, taxi: 0.3, van: 0.4, scooter: 13 }, ring: { car: 6, taxi: 1, bus: 3, van: 2 }, loop: { car: 8, taxi: 3, bus: 4, van: 4, scooter: 26 }, people: { person: 8, cone: 5 }, paint: { taxi: ['#1f9a5a', '#f4f4f0'], bus: ['#e8b32c', '#3f8f6a'], scooter: ['#b8302a', '#2a5fa0', '#eceff1', '#3a3f45', '#d98a2b'] } },
  roads: [{ w: 2.2, path: [[11.9, -20], [12.8, -16]] }, { w: 1.8, path: [[-30.9, -46.4, 0.45], [-35, -46.9], [-40.1, -46.7]] }],
  ends: [[7, -50], [39, -47], [26, -47], [-14, -41], [6, -47], [12, -19]],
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
  // other versions of the models, they take turns from day to day
  more: {
    house: [
      (k, x, y, z, W, h, i) => {                           // a small longhouse on stilts: bamboo walls, a roof that leans out, a carved wooden stair
        const f = h * 0.26, e = h * 0.56; for (const a of [-0.4, -0.13, 0.13, 0.4]) for (const b of [-0.18, 0.18]) k.box(x + a, y, z - 0.1 + b, 0.045, f, 0.045, WOOD, i); k.box(x, y + f, z - 0.1, 0.96, 0.04, 0.5, '#9a6a44', i); k.box(x, y + f, z - 0.1, 0.84, e - f, 0.42, '#c79a62', i); for (const q of [-0.26, 0, 0.26]) k.box(x + q, y + f + 0.07, z + 0.115, 0.1, 0.1, 0.012, DARK, i); gable(k, x, y + e, z - 0.1, 1.06, 0.66, h * 0.46, '#a98a5c', '#8a6a44', i);
        k.beam([x + 0.44, y, z + 0.42], [x + 0.44, y + f, z + 0.12], 0.07, WOOD, i); k.box(x - 0.24, y, z + 0.4, 0.5, 0.05, 0.16, EARTH, i); for (const q of [-0.4, -0.24, -0.08]) tree(k, x + q, y, z + 0.4, 0.09, 0.3, 'round', LEAF, i, 0.1);
      },
      (k, x, y, z, W, h, i) => {                           // a new garden house: white walls, a blue tin roof, a terrace and avocado trees
        const e = h * 0.6, X = x - 0.12; k.box(X, y, z - 0.14, 0.76, e, 0.62, '#fbf6ea', i); k.box(X + 0.12, y, z + 0.22, 0.5, e * 0.52, 0.16, '#e3cfa6', i); k.box(X + 0.12, y + e * 0.52, z + 0.24, 0.54, 0.03, 0.24, '#ffffff', i); for (const q of [-0.1, 0.1, 0.32]) k.box(X + q, y + e * 0.55, z + 0.35, 0.02, 0.09, 0.02, '#7f9aa0', i); k.box(X + 0.12, y + e * 0.55 + 0.09, z + 0.35, 0.5, 0.015, 0.02, '#7f9aa0', i); sash(k, X, y, z - 0.14, 0.74, e, 0.62, 3, 2, '#5b7a86', i); hip(k, X, y + e, z - 0.14, 0.94, 0.8, h * 0.36, '#4a7ba6', i);
        tree(k, x + 0.4, y, z - 0.2, 0.18, 0.95, 'tall', '#4f8a45', i); tree(k, x + 0.4, y, z + 0.28, 0.15, 0.7, 'tall', '#5f9a50', i); hedge(k, x - 0.3, y, z + 0.44, 0.4, 0.08, i);
      },
    ],
    shop: [
      (k, x, y, z, W, h, i) => {                           // a roastery: dark wood and glass, sacks at the door, a steel chimney
        const e = h * 0.74, X = x - 0.04; k.box(X, y, z - 0.1, 0.96, e, 0.8, '#6f4a34', i); for (let q = 0; q < 9; q++) k.box(X + (q / 8 - 0.5) * 0.92, y + 0.5, z + 0.3, 0.03, e - 0.5, 0.04, '#9a6a44', i); lit(k, X, y + 0.06, z - 0.1, 0.84, 0.34, 0.82, '#ffe3ae', i); k.box(X, y + 0.44, z + 0.34, 1, 0.05, 0.2, '#3a3030', i); gable(k, X, y + e, z - 0.1, 1.04, 0.92, h - e, '#4a5a60', '#6f4a34', i, true); lit(k, X, y + e + 0.06, z + 0.32, 0.14, 0.18, 0.02, '#ffe3ae', i);
        tank(k, x + 0.4, y + e, z - 0.3, 0.05, h - e + 0.2, '#c3ccd1', i); for (const [a, b] of [[-0.4, 0.42], [-0.28, 0.44], [-0.34, 0.36]]) k.box(x + a, y, z + b, 0.11, 0.13, 0.1, '#cbb182', i); stools(k, x + 0.28, y, z + 0.4, i, '#4a78a0', '#9a6a44');
      },
      (k, x, y, z, W, h, i) => {                           // a family shop: tiled front in two colours, flower pots on the balconies, a tin roof
        const c = k.pick(['#cfe3dc', '#f3d9a4', '#d9e2ec']), n = Math.max(3, Math.round(h / 0.6)), s = (h - 0.14) / n; for (const [q, w, H, d] of [[-0.18, 0.64, h - 0.14, c], [0.34, 0.36, h * 0.55, '#fbf6ea']]) { k.box(x + q, y, z - 0.08, w, H, 0.8, d, i); gable(k, x + q, y + H, z - 0.08, w + 0.06, 0.88, 0.16, k.pick(TIN), d, i); } lit(k, x - 0.18, y + 0.05, z - 0.07, 0.5, s * 0.62, 0.81, '#ffe9b8', i);
        for (let f = 1; f < n; f++) { const Y = y + f * s; k.box(x - 0.18, Y, z + 0.4, 0.64, 0.04, 0.2, '#ffffff', i); k.box(x - 0.18, Y + 0.05, z + 0.33, 0.4, s * 0.6, 0.01, '#5b7a86', i); for (let q = 0; q < 6; q++) k.box(x - 0.45 + q * 0.108, Y + 0.04, z + 0.49, 0.016, 0.11, 0.016, '#7f9aa0', i); k.box(x - 0.18, Y + 0.15, z + 0.49, 0.62, 0.015, 0.02, '#7f9aa0', i); for (const q of [-0.36, -0.12, 0.04]) if (k.rnd() < 0.7) k.box(x + q, Y + 0.04, z + 0.45, 0.09, 0.13, 0.07, k.pick([LEAF, '#6f9ad8', '#d987b0']), i); } parasol(k, x + 0.34, y, z + 0.42, '#3f7f6b', i, 0.15);
      },
    ],
    office: [
      (k, x, y, z, W, h, i) => {                           // a provincial office: cream columns over the full height, a deep porch, a red tiled roof
        const e = h - 0.42; k.box(x, y, z - 0.04, 0.96, e, 0.8, CREAM, i); strips(k, x, y + 0.4, z - 0.04, 0.9, e - 0.4, 0.8, Math.max(3, Math.round(e / 0.45)), '#6f8f98', i); piers(k, x, y, z - 0.04, 1, e, 0.84, 5, '#ffffff', i, 0.07); k.box(x, y + e, z - 0.04, 1.08, 0.06, 0.98, '#ffffff', i); hip(k, x, y + e + 0.06, z - 0.04, 1.14, 1.04, 0.36, '#b04a36', i); k.box(x, y, z + 0.44, 0.56, 0.42, 0.16, '#fbf6ea', i); lit(k, x, y + 0.04, z + 0.45, 0.4, 0.28, 0.16, '#ffe9b8', i);
      },
      (k, x, y, z, W, h, i) => {                           // a guest house of brick lattice with plants in the gaps, water tanks on the roof
        const n = Math.max(4, Math.round(h / 0.42)), s = h / n; k.box(x, y, z - 0.05, 0.94, h, 0.82, '#e8dcc6', i); strips(k, x - 0.24, y, z - 0.03, 0.44, h, 0.84, n, '#6b8790', i); for (let f = 1; f < n; f++) { for (let q = 0; q < 4; q++) for (let g = 0; g < 2; g++) if ((q + g + f) % 2) k.box(x + 0.11 + q * 0.105, y + f * s + g * s * 0.46 + 0.02, z + 0.38, 0.09, s * 0.34, 0.06, '#b2634a', i); k.box(x, y + f * s - 0.02, z - 0.02, 1, 0.05, 0.92, '#fbf6ea', i); if (k.rnd() < 0.6) k.box(x - 0.24, y + f * s + 0.03, z + 0.43, 0.34, 0.1, 0.06, LEAF, i); }
        lit(k, x, y + 0.06, z - 0.03, 0.8, s * 0.6, 0.84, '#ffe9b8', i); for (const q of [-0.2, 0.06]) tank(k, x + q, y + h, z - 0.2, 0.1, 0.2, '#dfe6ea', i); k.box(x + 0.3, y + h, z - 0.1, 0.28, 0.22, 0.4, '#e8dcc6', i);
      },
    ],
    round: [
      (k, x, y, z, W, h, i) => row(x, W, 1.9, (X, w, q) => {   // 25+: a clinic or school block from the sixties style: a white grid of sun screens in front of deep shade
        const H = h * (q % 2 ? 0.88 : 1) - 0.1, a = w - 0.08, n = Math.round((H - 0.5) / 0.42), m = Math.max(3, Math.round(a / 0.24)); k.box(X, y, z, w - 0.02, 0.5, 0.9, '#b9785a', i); lit(k, X, y + 0.1, z, a * 0.7, 0.26, 0.92, '#ffe9b8', i); k.box(X, y + 0.5, z - 0.06, a, H - 0.5, 0.78, '#cfc3ac', i); strips(k, X, y + 0.5, z - 0.05, a, H - 0.5, 0.78, n, '#5f7f8a', i); for (let c = 0; c <= m; c++) k.box(X + (c / m - 0.5) * a, y + 0.5, z + 0.41, 0.035, H - 0.5, 0.16, '#fbf6ea', i); for (let f = 0; f <= n; f++) k.box(X, y + 0.5 + (f * (H - 0.5)) / n - 0.02, z + 0.41, a + 0.03, 0.04, 0.17, '#fbf6ea', i);
        k.box(X + a / 2 - 0.12, y + 0.5, z, 0.26, H - 0.3, 0.94, '#b9785a', i); k.lawn(X, y + H, z - 0.05, a * 0.8, 0.6, i); k.beacon(X + a / 2 - 0.12, y + H + 0.24, z);
      }),
    ],
    twin: [
      (k, x, y, z, W, h, i) => {                           // 50+: two towers with screens of wooden slats, joined by a garden bridge
        const p = 0.6, w = Math.min(W * 0.4, 1.3), o = W / 2 - w / 2 - 0.03; podium(k, x, y, z, W, p, '#e8dcc6', i); for (const s of [-1, 1]) { const X = x + s * o, H = (s > 0 ? h : h * 0.86) - p; k.block(X, y + p, z, w, H, 0.86, '#a9c3c6', i); const m = Math.max(2, Math.round(w / 0.22)); for (let q = 0; q < m; q++) k.box(X + (q / (m - 1) - 0.5) * w * 0.62 - s * w * 0.14, y + p, z + 0.45, 0.045, H * (0.7 + 0.25 * ((q * 5) % 4) / 3), 0.05, '#a9784e', i); k.box(X + s * w * 0.4, y + p, z, w * 0.2, H + 0.16, 0.92, '#f4ecd8', i); k.lawn(X, y + p + H, z, w * 0.7, 0.6, i); pavilion(k, X - s * w * 0.1, y + p + H, z, 0.36, 0.36, 0.34, '#a8483a', '#9a6a44', i); k.beacon(X + s * w * 0.4, y + p + H + 0.22, z); }
        const Y = y + p + (h - p) * 0.62, b = Math.max(0.2, W - w * 2); k.box(x, Y, z, b, 0.12, 0.5, '#f4ecd8', i); k.box(x, Y + 0.12, z, b, 0.12, 0.4, LEAF, i);
      },
    ],
    cocoon: [
      (k, x, y, z, W, h, i) => {                           // 100+: a tower on a foot of dark basalt, a green gap with trees up the whole front
        const w = Math.min(W, 2.6) - 0.08, p = 0.9, H = h - p - 0.4, g = w * 0.22, a = (w - g) / 2; k.box(x, y, z, W, p, 1.04, '#5d5f63', i); lit(k, x, y + 0.12, z, W * 0.86, 0.3, 1.06, '#ffe3ae', i); k.box(x, y + p - 0.05, z, W + 0.03, 0.05, 1.07, '#c9b79a', i); for (const s of [-1, 1]) { const X = x + s * (g + a) / 2, t = s > 0 ? 0 : 0.7; k.block(X, y + p, z, a, H - t, 0.9, '#8fb3bb', i); slabs(k, X, y + p, z, a, H - t, 0.9, Math.round((H - t) / 0.8), '#f4ecd8', i, 0.09, 0.07); k.box(X, y + p + H - t, z, a * 0.7, 0.3, 0.6, '#d8c6a4', i); }
        k.box(x, y + p, z - 0.12, g, H - 0.2, 0.6, '#4f6f78', i); const n = Math.round(H / 0.75); for (let f = 0; f < n; f++) { const Y = y + p + (f * (H - 0.4)) / n; k.box(x, Y, z + 0.2, g, 0.05, 0.42, '#f4ecd8', i); for (const q of g > 0.4 ? [-0.25, 0.25] : [0]) tree(k, x + q * g, Y + 0.05, z + 0.28, Math.min(0.13, g * 0.4), 0.42, 'round', f % 2 ? LEAF : '#6aa552', i, 0.2); } k.mast(x + (g + a) / 2, y + p + H + 0.3, z, 0.5, i);
      },
    ],
    garden: [
      (k, x, y, z, W, h, i) => {                           // a yard where coffee dries in the sun: trays of beans, red, brown and green
        path(k, x, y, z, 1.06, 1.06, i, '#c98a68'); for (let b = 0; b < 3; b++) for (let a = 0; a < 3; a++) { const X = x + (a - 1) * 0.33, Z = z + (b - 1) * 0.3 + 0.06; k.box(X, y + 0.02, Z, 0.27, 0.045, 0.22, '#b58a5a', i); k.box(X, y + 0.05, Z, 0.23, 0.02, 0.18, ['#a83a32', '#7a4a34', '#8fa35a', '#c9a66a'][(a * 2 + b) % 4], i); } for (const q of [-0.42, 0, 0.42]) tree(k, x + q, y, z - 0.45, 0.13, 0.4, 'round', LEAF, i, 0.1); for (const q of [0.38, 0.48]) k.box(x + q, y + 0.02, z + 0.46, 0.09, 0.12, 0.1, '#cbb182', i);
      },
      (k, x, y, z, W, h, i) => {                           // a village meeting place: a tall festival pole, a ring of stones, wooden benches
        k.lawn(x, y, z, 1.06, 1.06, i); k.rounded(x, y, z + 0.04, 0.03, 0.36, 0.36, () => 1, '#c98a68', i, 1, 12); k.box(x, y, z + 0.04, 0.035, 1.05, 0.035, WOOD, i); for (const [f, c] of [[0.5, '#b8432f'], [0.62, '#f1c84a'], [0.74, '#2f5f8a'], [0.86, '#fbf6ea']]) k.box(x, y + f, z + 0.04, 0.09, 0.07, 0.09, c, i); k.beam([x - 0.18, y + 0.98, z + 0.04], [x + 0.18, y + 1.08, z + 0.04], 0.022, '#c79a62', i); for (let q = 0; q < 8; q++) rock(k, x + Math.cos(q * 0.785) * 0.42, y, z + 0.04 + Math.sin(q * 0.785) * 0.42, 0.06, i); tree(k, x - 0.42, y, z - 0.42, 0.2, 1.1, 'round', '#4a8442', i); tree(k, x + 0.44, y, z - 0.42, 0.16, 0.9, 'round', LEAF, i);
      },
    ],
    pond: [
      (k, x, y, z, W, h, i) => {                           // a corner of Lak lake country: reeds, a wooden deck and pines
        k.lawn(x, y, z, 1.1, 1.1, i); k.pond(x, y, z + 0.1, 0.48, 0.38, i); k.box(x + 0.22, y + 0.07, z + 0.12, 0.5, 0.025, 0.16, '#a9784e', i); for (const q of [0.02, 0.2]) for (const b of [0.05, 0.19]) k.box(x + q, y, z + b, 0.02, 0.09, 0.02, WOOD, i); for (let q = 0; q < 12; q++) k.box(x - 0.4 + k.rnd() * 0.28, y + 0.03, z + 0.12 + k.rnd() * 0.3, 0.015, 0.16 + k.rnd() * 0.12, 0.015, '#7fa050', i);
        for (const [a, b, H] of [[-0.4, -0.36, 1.35], [-0.12, -0.42, 1.1], [0.36, -0.38, 1.5]]) tree(k, x + a, y, z + b, 0.2, H, 'cone', '#3f7a5a', i, 0.3); rock(k, x + 0.44, y, z + 0.44, 0.09, i, '#6a6d70');
      },
    ],
    tree: [
      null,
      (k, x, y, z, W, h, i) => { k.lawn(x, y, z, 1, 1, i); tree(k, x, y, z, 0.3, 2 + k.rnd() * 0.3, 'tall', '#4a8442', i, 0.5); k.bench(x + 0.22, y, z + 0.28, i); },   // one of the old, very tall trees of the city
      (k, x, y, z, W, h, i) => { k.lawn(x, y, z, 1, 1, i); for (const a of [-0.28, 0, 0.28]) for (const b of [-0.22, 0.2]) { tree(k, x + a, y, z + b, 0.085, 0.62 + k.rnd() * 0.1, 'tall', '#4f8f45', i, 0.05); } },   // pepper vines on their poles
    ],
    meadow: [
      (k, x, y, z, W, h, i) => {                           // a grove of very tall trees over a walk of red earth
        k.lawn(x, y, z, W + 0.06, 1.1, i); path(k, x, y, z + 0.06, W, 0.18, i, '#c07a58'); row(x, W, 0.62, (X, w, q) => { tree(k, X, y, z - 0.32 + (q % 2) * 0.06, 0.23, 1.7 + k.rnd() * 0.5, 'tall', q % 3 ? '#4a8442' : '#6aa552', i, 0.5); if (q % 2) k.bench(X, y, z + 0.24, i); else k.flowers(X, y, z + 0.36, w * 0.8, 0.14, i); });
      },
      (k, x, y, z, W, h, i) => {                           // rows of coffee under shade trees
        k.box(x, y, z, W + 0.06, 0.03, 1.1, EARTH, i); for (let b = 0; b < 3; b++) row(x, W, 0.34, (X, w, q) => tree(k, X, y, z - 0.32 + b * 0.32, 0.13, 0.36, 'round', (q + b) % 4 ? LEAF : '#eef2e6', i, 0.1)); for (const q of [-0.36, 0, 0.36]) tree(k, x + q * W, y, z - 0.46, 0.2, 1.3, 'round', '#6aa552', i, 0.5);
      },
    ],
    corner: [
      (k, x, y, z) => { k.lawn(x, y, z, 1.2, 1.2); path(k, x, y, z + 0.1, 0.9, 0.6, undefined, '#c98a68'); stall(k, x - 0.14, y, z + 0.02, '#3f7f6b', undefined, 0.5, ['#5f8a3f', '#8fae4a', '#e0b03a']); for (const q of [0.24, 0.38]) k.box(x + q, y + 0.02, z + 0.18, 0.12, 0.1, 0.12, '#b58a5a'); tree(k, x + 0.38, y, z - 0.36, 0.22, 1.5, 'tall', '#4a8442', undefined, 0.45); },   // avocados and durians
      null,
      (k, x, y, z) => { k.box(x, y, z, 1.2, 0.03, 1.2, EARTH); for (let b = 0; b < 3; b++) for (let a = 0; a < 3; a++) tree(k, x + (a - 1) * 0.37, y, z + (b - 1) * 0.37, 0.14, 0.38, 'round', (a + b) % 3 ? LEAF : '#eef2e6', undefined, 0.1); },
    ],
  },
  kerb: {                                                  // the tall old trees of the city and plain lamps, no quay because the city lies inland
    light: '#ffe9c4', birds: '#fbf6ea',
    lamp(k, x, y, z) { k.box(x, y, z, 0.035, 0.95, 0.035, '#8fa0a6'); k.beam([x, y + 0.92, z], [x, y + 1, z + 0.14], 0.03, '#8fa0a6'); lit(k, x, y + 0.97, z + 0.16, 0.07, 0.03, 0.1, '#fff3d6'); k.box(x, y + 0.6, z, 0.14, 0.16, 0.02, k.pick(['#b8432f', '#2f5f8a', '#d9a03a'])); },
    tree: (k, x, y, z, s = 1) => tree(k, x, y, z, 0.19 * s, (1.2 + k.rnd() * 0.35) * s, 'tall', k.pick(['#4a8442', '#5a9449']), undefined, 0.48),
  },
  terrain: [['waves', 1], ['hill', 9, -2, 11, 3.5]],
  block: { size: [-40, 48, -55, 27] },
  tells: {     // what each model and its other versions are, for the person who walks past
    tree: ['Coffee bush', null, 'One of the old|Very tall trees of the city', 'Pepper vines on their poles'],
    meadow: [null, 'A grove of very tall trees over a walk of red earth', 'Rows of coffee under shade trees'],
    house: ['Garden house|A low house with a tin or tile roof, a porch and coffee in the garden', 'A small longhouse on stilts|Bamboo walls, a roof that leans out, a carved wooden stair', 'A new garden house|White walls, a blue tin roof, a terrace and avocado trees'],
    garden: [null, 'A yard where coffee dries in the sun|Trays of beans, red, brown and green', 'A village meeting place|A tall festival pole, a ring of stones, wooden benches'],
    shop: ['Coffee house|Open ground floor, wooden slats, plants on every balcony and a steep roof', 'A roastery|Dark wood and glass, sacks at the door, a steel chimney', 'A family shop|Tiled front in two colours, flower pots on the balconies, a tin roof'],
    pond: [null, 'A corner of Lak lake country|Reeds, a wooden deck and pines'],
    office: ['Balcony hotel|A narrow family hotel, a glass bay in the middle, balconies on both sides, a tin roof over the terrace', 'A provincial office|Cream columns over the full height, a deep porch, a red tiled roof', 'A guest house of brick lattice with plants in the gaps|Water tanks on the roof'],
    round: ['White hotel|A white hotel with long balconies and a stair tower in red basalt earth tones', 'A clinic or school block from the sixties style|A white grid of sun screens in front of deep shade'],
    twin: ['Hillside flats|Two blocks of flats on shared shops, like the 18 storey flats at the edge of town', 'Two towers with screens of wooden slats|Joined by a garden bridge'],
    cocoon: ['Brocade tower|Office tower with stone fins and brocade bands between the floors, like woven cloth', 'A tower on a foot of dark basalt|A green gap with trees up the whole front'],
    sky: ['Highland hotel|A grand hotel, bowed glass between cream shoulders, with a rooftop bar under a roof pitched like a longhouse'],
  },
  secrets: [                                                 // stories about the city, for the person who walks there
    { kind: 'gem', sign: 'Volcanoes', title: 'The land of volcanoes', text: 'South of the city, in Đắk Nông, old volcanoes such as Nâm Kar, Nâm Gle and Nâm Blang still show their craters. Nâm Blang was last active about 200,000 years ago. UNESCO made this land a Global Geopark in 2020.', link: 'https://old.daknong.gov.vn/web/dak-nong-english/67/-/view_content/85350290-the-most-stunning-volcanos-in-dak-nong-unesco-global-geopark.html' },
    { kind: 'gem', sign: 'Lava cave', title: 'A tunnel made by lava', text: 'Lava left long tunnels in the rock near the Krông Nô river. One of them, cave C7, is 1,066 metres long, the longest lava cave in Southeast Asia.', link: 'https://e.vnexpress.net/news/travel/places/vietnam-s-well-kept-secret-southeast-asia-s-largest-volcanic-caves-3896756.html' },
    { kind: 'shop', sign: 'Red earth', title: 'Coffee on volcanic soil', text: 'The red earth of Đắk Lắk is basalt, left by volcanoes, and coffee loves it. Since 2005 the name Buôn Ma Thuột coffee is protected by law in Vietnam.', link: 'https://en.vietnamplus.vn/geographical-indication-benefits-dak-lak-coffee-producers/62045.vnp' },
    { kind: 'plaque', sign: 'Ama Thuột', title: 'The village of a father', text: 'The name of the city comes from the Ê Đê language: the village of Ama Thuột, the head of a village that stood here in the late 19th century.', link: 'https://en.wikipedia.org/wiki/Bu%C3%B4n_Ma_Thu%E1%BB%99t' },
    { kind: 'lantern', sign: 'Longhouse', title: 'A house that grows', text: 'When a daughter of an Ê Đê family married, the longhouse became one room longer. The house belongs to the line of the mothers, and a moon is carved into its stairs.', link: 'https://vov5.vov.gov.vn/colorful-vietnam-vietnams-54-ethnic-groups/traditional-long-house-of-the-ede-1169244.vov5' },
    { kind: 'lantern', sign: 'Gongs', title: 'A god behind every gong', text: 'People of the Central Highlands say that a god or goddess hides behind every gong, and the older the gong, the stronger the god. UNESCO honoured this culture in 2005.', link: 'https://ich.unesco.org/en/RL/space-of-gong-culture-00120' },
    { kind: 'lantern', sign: 'Đam San', title: 'The man who loved the sun', text: 'In the great epic of the Ê Đê, the hero Đam San rides out to marry the goddess of the sun. Singers can take many days and nights to tell a story like this.', link: 'https://en.wikipedia.org/wiki/Dam_San' },
    { kind: 'plaque', sign: 'Elephant King', title: 'The king of the elephants', text: 'Y Thu K\'nul from Buôn Đôn is said to have caught and tamed more than 400 wild elephants. The king of Thailand gave him the title Khunjunop, king of the elephants.', link: 'https://vietnamnet.vn/en/the-elephant-king-of-vietnam-and-his-gift-to-thailand-s-monarchy-2422728.html' },
    { kind: 'gem', sign: 'Free to walk', title: 'No more rides', text: 'On 10 February 2023 the elephants of a tourist centre in Buôn Đôn carried visitors for the last time. Now people come to see them without riding.', link: 'https://en.vietnamplus.vn/buon-don-district-ends-elephant-rides-post248166.vnp' },
    { kind: 'gem', sign: 'Coffee Museum', title: 'A longhouse for coffee', text: 'The World Coffee Museum opened in 2018. Its curved buildings take their shape from the longhouses of the highlands, and hold more than 11,000 things about coffee.', link: 'https://en.wikipedia.org/wiki/The_World_Coffee_Museum' },
    { kind: 'plaque', sign: 'Khải Đoan', title: 'The last royal pagoda', text: 'In 1953 Khải Đoan was the last pagoda in Vietnam to get a royal title from the Nguyễn dynasty. It mixes the houses of the highlands with the royal style of Huế.', link: 'https://en.vietnamplus.vn/dak-lak-pagoda-blending-central-highlands-and-royal-court-architecture-post338514.vnp' },
    { kind: 'lantern', sign: 'Dray Nur', title: 'Two rivers in love', text: 'A legend tells of two lovers whose families were enemies. They died in the Sêrêpôk river, and a god split it in two: the female river with the Dray Nur falls, and the male river with Dray Sap.', link: 'https://en.vietnamplus.vn/dray-nur-dray-sap-waterfalls-post188491.vnp' },
  ],
  places: [{ name: 'Victory Monument', is: 'A tank below a great crossbow, in memory of the battle for the city in 1975', at: [-27.8, 14.6, 4.6], find: 'Tượng đài Chiến thắng, Ngã Sáu, Buôn Ma Thuột' }, { name: 'Ede longhouses, Ako Dhong', is: 'Houses of the Ede people, one room longer for every daughter who marries', at: [-28.6, 4.6, -9.6], find: 'Buôn Ako Dhong, Buôn Ma Thuột' }, { name: 'World Coffee Museum', is: 'Shaped like the longhouses, with more than 11,000 things about coffee', at: [27.5, 7.2, -8.4], find: 'Bảo tàng Thế giới Cà phê, Buôn Ma Thuột' }, { name: 'Khai Doan Pagoda', is: 'From the 1950s, a mix of highland house and the royal style of Hue', at: [28.2, 5.5, 5.6], find: 'Chùa Sắc tứ Khải Đoan, Buôn Ma Thuột' }, { name: 'Dray Nur Waterfall', is: 'The falls of the female river, in a legend of two lovers', at: [6, 4.5, -50], find: 'Thác Dray Nur, Đắk Lắk' }, { name: 'Chu B’luk Volcano', is: 'An old volcano of 593 metres, its lava left long caves', at: [-35, 3.9, 22.5], find: 'Núi lửa Chư B’Luk, Krông Nô' }, { name: 'Cu H’lam Hill', is: 'A hill with a sacred old forest, protected by the Ede people', at: [30, 10, -396], far: true, find: 'Đồi Cư H’Lăm, Cư M’gar, Đắk Lắk' }],   // each gets a small pin that opens Google Maps
  landmarks({ THREE, add, slab, std, box, beam, beacon, solid, glow, rnd, pick, parkMat, water, onMode, onRoad }) {
    add(slab(8.8, 27, 3, 0.05), parkMat, -27.9, 0, 0); add(slab(8.8, 27, 3, 0.05), parkMat, 27.9, 0, 0);
    const pave = std({ color: '#e6d6bd' }), river = water(std({}), { flow: [0.9, 0.2], scale: 1.4 }), falls = water(std({ vertexColors: true, side: THREE.DoubleSide }), { fall: 1 }), upland = std({}), bush = std({}), pale = std({ color: '#f1ece0' }), bronze = std({ color: '#8a6234', emissive: '#6a3c10' });
    onMode((mode, c) => { river.color.set(c.river); falls.color.set(c.falls); falls.emissive.set(c.falls).multiplyScalar(mode === 'night' ? 0.25 : 0.12); upland.color.set(c.upland); bush.color.set(c.bush); pale.emissive.set(c.stone); pale.emissiveIntensity = c.stoneI; bronze.emissiveIntensity = mode === 'night' ? 0.9 : 0.15; });
    const cast = (g, m, x, y, z) => { const o = add(g, m, x, y, z); o.castShadow = true; return o; };

    // Victory Monument: a crossbow with an arrow pointing at the sky, a bronze mother with two soldiers on its tip, and the tank in front of the bow
    { const X = -27.8, Z = 4.6, disc = (r, h, m, y) => add(new THREE.CylinderGeometry(r, r, h, 48), m, X, y + h / 2, Z);
      disc(4.35, 0.12, pave, 0.05); disc(3.95, 0.3, pale, 0.05); disc(3.7, 0.04, river, 0.33); disc(2.75, 0.62, pale, 0.05);
      for (let k = 0; k < 24; k++) { if (k > 3 && k < 9) continue; const a = (k / 24) * 6.283, p = (r, y) => [X + Math.cos(a) * r, y, Z + Math.sin(a) * r]; beam(p(3.62, 0.36), p(3.42, 1.0), 0.05, '#eaf6fa'); beam(p(3.42, 1.0), p(3.0, 0.7), 0.05, '#eaf6fa'); }
      // the bow: a flat arch, thick in the middle and thin at the feet
      const N = 32, at = (t, o) => { const a = Math.PI * t, w = 0.2 + 0.36 * Math.sin(a); return [X - Math.cos(a) * (3.75 + o * w), 0.35 + Math.pow(Math.sin(a), 0.8) * 6.3 + o * w * Math.sin(a), 0]; };
      for (let k = 0; k < N; k++) for (const s of [-1, 1]) { const q = (t, o, z) => { const p = at(t, o); return [p[0], p[1], Z - 0.55 + z]; }, t = k / N, e = (k + 1) / N; glow(q(t, -1, s * 0.34), q(t, 1, s * 0.34), q(e, 1, s * 0.34), q(e, -1, s * 0.34), '#f1e6cc'); glow(q(t, s, 0.34), q(t, s, -0.34), q(e, s, -0.34), q(e, s, 0.34), s > 0 ? '#f6ecd4' : '#cfc0a0'); }
      // the arrow: a tapering shaft with grooves and a pointed head that carries the figures
      const zz = Z - 0.55; cast(new THREE.CylinderGeometry(0.36, 0.82, 11, 4).rotateY(Math.PI / 4), pale, X, 0.6 + 5.5, zz); for (const s of [-1, 1]) for (const o of [0, 1]) beam([X + (o ? 0 : s * 0.22), 1, zz + (o ? s * 0.6 : 0.6)], [X + (o ? 0 : s * 0.1), 11.4, zz + (o ? s * 0.27 : 0.27)], 0.06, '#b9aa8d');
      cast(new THREE.CylinderGeometry(0.95, 0.3, 0.8, 4).rotateY(Math.PI / 4), pale, X, 11.7, zz); box(X, 12.1, zz, 1.45, 0.16, 1.3, '#fbf8f0');
      const man = (dx, dz, h, gun) => { const x = X + dx, z = zz + dz, y = 12.26; cast(new THREE.CylinderGeometry(0.13, 0.22, h * 0.72, 10), bronze, x, y + h * 0.36, z); cast(new THREE.SphereGeometry(0.15, 12, 10), bronze, x, y + h * 0.84, z); if (gun) { add(new THREE.CylinderGeometry(0.2, 0.2, 0.05, 14), bronze, x, y + h * 0.92, z); beam([x + gun * 0.1, y + h * 0.5, z + 0.1], [x + gun * 0.42, y + h * 1.25, z + 0.1], 0.07, '#8a6234'); beam([x, y + h * 0.65, z], [x + gun * 0.3, y + h * 0.95, z + 0.1], 0.09, '#8a6234'); } else { beam([x - 0.1, y + h * 0.62, z], [x - 0.42, y + h * 0.5, z + 0.16], 0.09, '#8a6234'); beam([x + 0.1, y + h * 0.62, z], [x + 0.42, y + h * 0.5, z + 0.16], 0.09, '#8a6234'); } };
      man(0, 0.12, 1.7, 0); man(-0.45, -0.1, 1.6, -1); man(0.45, -0.1, 1.6, 1); beacon(X, 14.7, zz);
      // relief walls behind, and in front of them the T-54 number 980 on a high ramp with the gong, large enough to be seen from far away
      for (const s of [-1, 1]) { box(X + s * 2, 0.67, Z - 0.55, 0.9, 1.0, 1.6, '#efe6d2'); box(X + s * 2, 0.82, Z + 0.26, 0.7, 0.65, 0.05, '#8a6234'); box(X + s * 2.46, 0.82, Z - 0.55, 0.05, 0.65, 1.3, '#8a6234'); }
      const lo = 1.15, hi = 2.25, z0 = Z + 0.45, z1 = Z + 4.25, W = 1.3, ramp = (k, y, z) => [X + k * W, y, z]; box(X, 0.05, Z + 2.35, 3.5, 0.64, 4.3, '#f1ece0'); solid(ramp(-1, hi, z1), ramp(1, hi, z1), ramp(1, lo, z0), ramp(-1, lo, z0), '#e9dfca'); solid(ramp(-1, 0.1, z1), ramp(1, 0.1, z1), ramp(1, hi, z1), ramp(-1, hi, z1), '#efe6d2'); solid(ramp(1, 0.1, z0), ramp(-1, 0.1, z0), ramp(-1, lo, z0), ramp(1, lo, z0), '#d8cbb1'); for (const s of [-1, 1]) solid(ramp(s, 0.1, z0), ramp(s, 0.1, z1), ramp(s, hi, z1), ramp(s, lo, z0), '#d8cbb1');
      const gong = (r, z, m) => add(new THREE.CylinderGeometry(r, r, 0.08, 32).rotateX(Math.PI / 2), m, X, 1.25, z); gong(0.72, z1 + 0.04, bronze); gong(0.24, z1 + 0.1, std({ color: '#d9a548' }));
      // the tank, x to its left, y up, z to the front, tilted like the ramp
      const S = 1.72, tilt = Math.atan2(hi - lo, z1 - z0), co = Math.cos(tilt), si = Math.sin(tilt), T = (x, y, z) => [X + x * S, (lo + hi) / 2 + (y * co + z * si) * S, (z0 + z1) / 2 + (z * co - y * si) * S];
      const plate = (l, r, c) => l.forEach(([z, y], k) => { const [z2, y2] = l[(k + 1) % l.length]; solid(T(-r, y, z), T(r, y, z), T(r, y2, z2), T(-r, y2, z2), c); });   // a band around an outline of [z, y]
      const track = [[-1.12, 0.26], [-0.92, 0.01], [0.86, 0.01], [1.14, 0.26], [1.02, 0.4], [-1.02, 0.4]], body = [[-1.04, 0.2], [0.94, 0.14], [1.14, 0.3], [0.62, 0.56], [-1.04, 0.54]];
      for (const s of [-1, 1]) {
        const at = (o) => ([z, y]) => T(s * o, y, z), face = (l, o, c) => { const q = l.map(at(o)); solid(q[0], q[1], q[4], q[5] ?? q[4], c); solid(q[1], q[2], q[3], q[4], c); };
        track.forEach(([z, y], k) => { const [z2, y2] = track[(k + 1) % 6]; solid(T(s * 0.42, y, z), T(s * 0.72, y, z), T(s * 0.72, y2, z2), T(s * 0.42, y2, z2), '#33372b'); }); face(track, 0.72, '#33372b');
        const wheel = (z, y, r, c) => { for (let k = 0; k < 6; k++) { const p = (q) => T(s * 0.735, y + Math.sin(q * 0.5236) * r, z + Math.cos(q * 0.5236) * r); solid(p(k * 2), p(k * 2 + 1), p(k * 2 + 2), T(s * 0.735, y, z), c); } };
        for (const z of [-0.72, -0.4, -0.08, 0.24, 0.68]) { wheel(z, 0.17, 0.145, '#7d8b52'); } wheel(-0.98, 0.25, 0.09, '#7d8b52'); wheel(1, 0.26, 0.09, '#7d8b52');   // the T-54 has a gap behind its first wheel
        solid(T(s * 0.4, 0.43, -1.12), T(s * 0.77, 0.43, -1.12), T(s * 0.77, 0.43, 1.16), T(s * 0.4, 0.43, 1.16), '#77864a'); solid(T(s * 0.77, 0.37, -1.12), T(s * 0.77, 0.37, 1.16), T(s * 0.77, 0.43, 1.16), T(s * 0.77, 0.43, -1.12), '#5d6b3a'); for (const z of [-0.8, -0.25]) { const b = [[z, 0.43], [z + 0.44, 0.43], [z + 0.44, 0.55], [z, 0.55]]; b.forEach(([a, y], k) => { const [a2, y2] = b[(k + 1) % 4]; solid(T(s * 0.5, y, a), T(s * 0.74, y, a), T(s * 0.74, y2, a2), T(s * 0.5, y2, a2), '#66733f'); }); solid(T(s * 0.74, 0.43, z), T(s * 0.74, 0.43, z + 0.44), T(s * 0.74, 0.55, z + 0.44), T(s * 0.74, 0.55, z), '#66733f'); }
      }
      plate(body, 0.46, '#66753f');
      // the round turret with its number, the hatch and the long gun
      const dome = (a, t, r = 1) => T(Math.sin(a) * 0.56 * r * Math.cos(t), 0.52 + Math.sin(t) * 0.42 * r, 0.02 + Math.cos(a) * 0.62 * r * Math.cos(t)); for (let j = 0; j < 5; j++) for (let k = 0; k < 20; k++) { const a = k * 0.31416, b = a + 0.31416, t = j * 0.31416, u = t + 0.31416; solid(dome(a, t), dome(b, t), dome(b, u), dome(a, u), ['#5f6d3a', '#6b7a43', '#76864b', '#7f8f52', '#87975a'][j]); }
      beam(T(0.2, 0.88, -0.12), T(0.2, 0.99, -0.12), 0.34, '#5d6b3a'); beam(T(0, 0.7, 0.5), T(0, 0.74, 0.86), 0.24, '#5d6b3a'); beam(T(0, 0.72, 0.7), T(0, 0.9, 2.1), 0.15, '#66753f'); beam(T(0, 0.878, 1.93), T(0, 0.905, 2.14), 0.21, '#4d5930');
      const LINES = { 9: [[0, 1, 1, 1], [0, 0.5, 1, 0.5], [0, 0, 1, 0], [0, 0.5, 0, 1], [1, 0, 1, 1]], 8: [[0, 1, 1, 1], [0, 0.5, 1, 0.5], [0, 0, 1, 0], [0, 0, 0, 1], [1, 0, 1, 1]], 0: [[0, 1, 1, 1], [0, 0, 1, 0], [0, 0, 0, 1], [1, 0, 1, 1]] };
      for (const s of [-1, 1]) [9, 8, 0].forEach((d, k) => LINES[d].forEach(([a, b, c, e]) => { const g = 0.13, p = (u, v) => dome(s * 1.5708 + (k - 1) * 0.42 - 0.13 + u * 0.26, 0.2 + v * 0.5, 1.03), f = a === c ? [p(a - g, b - g / 2), p(a + g, b - g / 2), p(a + g, e + g / 2), p(a - g, e + g / 2)] : [p(a - g, b - g / 2), p(c + g, b - g / 2), p(c + g, b + g / 2), p(a - g, b + g / 2)]; solid(...f, '#ffffff'); })); }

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
      const whole = list.filter(([x, z]) => x > -39.2 && x < 47.2 && z < 26.2), o = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.62, 0), bush, whole.length); whole.forEach(([x, z, s, c], k) => { M.makeScale(s, s * 0.85, s).setPosition(x, -0.85, z); o.setMatrixAt(k, M); o.setColorAt(k, C.set(c)); }); o.receiveShadow = true; o.frustumCulled = false; add(new THREE.BufferGeometry(), bush).parent.add(o); }
    // rice on the low ground by the river
    { const m = std({}); onMode((mode, c) => m.color.set(c.paddy)); add(new THREE.BoxGeometry(94, 0.1, 13.6), m, -26.5, -1.15, -27.6); for (let k = 0; k < 8; k++) box(-73 + k * 13.3, -1.1, -27.6, 0.3, 0.1, 13.6, '#a98a58'); box(-26.5, -1.1, -27.6, 94, 0.1, 0.3, '#a98a58'); }
    // a farm yard with coffee cherries drying in the sun
    { const X = 41, Z = 18.4, y = -1.2; add(slab(12.6, 13, 0.6, 0.1), pave, X, y, Z); for (let a = 0; a < 3; a++) for (let b = 0; b < 2; b++) box(X - 3.9 + a * 3.9, y + 0.1, Z + 0.2 + b * 3.7, 3.3, 0.07, 3.1, ['#b3262a', '#c23a2c', '#8f3a28', '#6b3b28', '#c9302c', '#7d4a30'][a + b * 3]);
      box(X + 0.6, y + 0.1, Z - 4.2, 6.2, 1.4, 2.4, '#f3d9a4'); roof({ solid }, X + 0.6, y + 1.5, Z - 4.2, 6.9, 3.2, 1.1, 0.8, '#b8432f', -1); for (const q of [-2, 0, 2]) box(X + 0.6 + q, y + 0.1, Z - 2.98, 0.7, 0.95, 0.03, DARK);
      for (const q of [-5, -4.2]) { add(new THREE.CylinderGeometry(0.4, 0.42, 0.7, 10), std({ color: '#d9c08e' }), X + q, y + 0.45, Z - 3.4 - q * 0.1); } }

    // Dray Nur: a wide waterfall over dark basalt columns
    { const z = -50, y0 = -1.2, top = 5.6, F = [[-8, 21], [26, 46]], open = (x) => F.some(([a, b]) => x > a && x < b);
      const up = add(new THREE.BoxGeometry(800, 5.8, 460), upland, 0, 1.4, z - 231); up.receiveShadow = false; up.userData.land = true; add(new THREE.BoxGeometry(800, 0.1, 13), river, 0, y0 + 0.06, z + 8); add(new THREE.BoxGeometry(57, 0.1, 16), river, 19, 4.36, z - 8).userData.land = true;
      const col = (x, y, Z, w, ...r) => x - w / 2 > -40 && x + w / 2 < 48 && box(x, y, Z, w, ...r);   // whole columns only, none cut open at the edge
      for (let x = -230; x < 230; x += 1.15) { const w = open(x), h = (w ? 5.2 : 5.9 + rnd() * 1.5); col(x, y0, z + (w ? -0.4 : 0.3 + rnd() * 1.1), 1.2, h, 2.4, pick(['#4a4646', '#575150', '#3f3c3f', '#615957'])); if (rnd() < 0.5) { const r = [x + rnd(), y0, z + 2.2 + rnd() * 1.6, 1 + rnd(), 0.5 + rnd() * 1.1, 1 + rnd(), pick(['#4a4646', '#575150', '#6a6260'])]; if (!onRoad(r[0], r[2], 1)) col(...r); } if (!w && rnd() < 0.6) col(x, y0 + h, z + 0.6, 1.2, 0.18, 2.3, '#6b9a4a'); }
      const p = [], c = [], n = [], C = new THREE.Color(); for (const [a, b] of F) for (let x = a; x < b; x += 0.42) { const o = rnd() * 0.35, bow = 1.0 + o, t = 4.15, k = pick(['#ffffff', '#e4f1f3', '#cfe5ea', '#f3fafb']); let q = [[x, t, z + 0.4], [x, t - 0.3, z + bow], [x, y0 + 0.1, z + bow + 0.7]]; for (let j = 0; j < 2; j++) { const A = q[j + 1], B = q[j]; for (const [X, Y, ZZ] of [[x, A[1], A[2]], [x + 0.44, A[1], A[2]], [x + 0.44, B[1], B[2]], [x, A[1], A[2]], [x + 0.44, B[1], B[2]], [x, B[1], B[2]]]) { p.push(X, Y, ZZ); n.push(0, 0.35, 0.94); C.set(k); c.push(C.r, C.g, C.b); } } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); add(g, falls);
      const mist = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.16, depthWrite: false }); onMode((mode) => (mist.opacity = mode === 'night' ? 0.07 : 0.2)); for (const [a, b] of F) for (let x = a + 1; x < b; x += 2.2) { const o = add(new THREE.SphereGeometry(1.7 + rnd(), 14, 10), mist, x, y0 + 0.5, z + 3 + rnd()); o.scale.y = 0.55; } }
    // the old Serepok bridge: a continuous concrete truss of four spans on three heavy piers, its top edge rising over every pier
    { const A = [4, -34.6], B = [-31, -46.4], L = Math.hypot(B[0] - A[0], B[1] - A[1]), u = [(B[0] - A[0]) / L, (B[1] - A[1]) / L], turn = Math.atan2(-u[1], u[0]), at = (t, y, s = 0) => [A[0] + u[0] * L * t - u[1] * s, y, A[1] + u[1] * L * t + u[0] * s], D = 0.5, N = 24, C = '#dcd6c2', K = '#c2bca6', W = 1.15;
      const high = (t) => D + 1.15 + (t < 0.125 || t > 0.875 ? 0 : 2.1 * Math.pow(Math.abs(Math.cos(Math.PI * 4 * t)), 2.6)), put = (t, y, w, h, d, col) => { const o = add(new THREE.BoxGeometry(w, h, d), std({ color: col }), ...at(t, y + h / 2)); o.rotation.y = turn; o.castShadow = true; };
      put(0.5, D - 0.3, L, 0.3, 3.6, K); put(0.5, D, L, 0.04, 2, '#7d7a72'); for (const t of [0.25, 0.5, 0.75]) { put(t, -1.2, 1.3, 1.45, 3.7, K); put(t, -1.2, 1.9, 0.55, 4.5, '#8f957a'); }
      for (const s of [-1, 1]) { const w = s * W; for (let k = 0; k < N; k++) { const t = k / N, e = (k + 1) / N, up = k % 2 === 0; beam(at(t, high(t), w), at(e, high(e), w), 0.3, C); beam(at(t, D, w), at(t, high(t), w), k % 6 ? 0.17 : 0.36, C); beam(at(up ? t : e, D, w), at(up ? e : t, high(up ? e : t), w), 0.17, C); beam(at(t, D + 0.45, s * 1.75), at(e, D + 0.45, s * 1.75), 0.08, C); beam(at(t, D, s * 1.75), at(t, D + 0.45, s * 1.75), 0.08, C); } beam(at(1, D, w), at(1, high(1), w), 0.36, C); }
      for (const t of [0.25, 0.5, 0.75]) beam(at(t, high(t), -W), at(t, high(t), W), 0.3, C);
      // banks, a ramp and the red earth road back to the city
      add(slab(56, 5.4, 1, 0.5), upland, -39, -1.2, -47.4); { const t = 0, e = -0.16, p = [at(t, D, -1.6), at(t, D, 1.6), at(e, -1.1, 2), at(e, -1.1, -2)]; solid(...p, '#8a6a55'); for (const [a, b] of [[p[0], p[3]], [p[1], p[2]]]) solid([a[0], -1.2, a[2]], b, a, a, '#a5563a'); }
      const e = at(-0.15, 0); solid([e[0] - 1.4, -1.04, e[2]], [e[0] + 1.6, -1.04, e[2]], [e[0] + 4.6, -1.04, -17.6], [e[0] + 1.6, -1.04, -17.6], '#a5563a'); }
    // Chu B'luk, the volcano of Krong No: red earth in the crater, wild sunflowers on the slopes, and at its foot the mouth of a lava cave
    { const X = -35, Z = 22.5, y0 = -1.2, v = volcano(THREE, 4.1, 4.4, 1.75, 1.9, 0.75), C = (h) => new THREE.Color(h), g1 = C('#4c8a45'), g2 = C('#7fae52'), red = C('#a8492f'), dark = C('#6d3527');
      v.paint((inner, s) => (inner ? red.clone().lerp(s > 0.8 ? g2 : dark, s > 0.8 ? 0.9 : s * 0.8) : g2.clone().lerp(g1, Math.min(1, s * 1.6)).lerp(red, Math.max(0, s - 0.88) * 7))); cast(v.g, std({ vertexColors: true, side: THREE.DoubleSide }), X, y0, Z);
      const on = (a, s) => [X + Math.sin(a) * (4.1 - 2.35 * s), y0 + 4.4 * Math.pow(s, 1.35), Z + Math.cos(a) * (4.1 - 2.35 * s)];
      for (let k = 0; k < 90; k++) { const a = rnd() * 6.283, s = 0.12 + rnd() * 0.62; if (Math.abs(a - 0.75) < 0.55) continue; const [x, y, z] = on(a, s), q = 0.12 + rnd() * 0.12; box(x, y - 0.04, z, q, q, q, rnd() < 0.55 ? '#f2c22e' : '#3b7a40'); }
      for (let k = 0; k < 16; k++) { const a = 0.75 + (rnd() - 0.5) * 1.1, [x, y, z] = on(a, rnd() * 0.3); box(x, y - 0.1, z, 0.25 + rnd() * 0.3, 0.2 + rnd() * 0.25, 0.25 + rnd() * 0.3, pick(['#4a4646', '#575150', '#3f3c3f'])); }
      const c = Math.cos(0.75), n = Math.sin(0.75), P = (u, y, d) => [X + n * d + c * u, y0 + y, Z + c * d - n * u], arch = 9; for (let k = 0; k < arch; k++) { const a = (k / arch) * 3.1416, b = ((k + 1) / arch) * 3.1416, q = (t, r, d) => P(Math.cos(t) * r, Math.sin(t) * r * 0.95, d); beam(q(a, 0.78, 3.85), q(b, 0.78, 3.85), 0.34, k % 2 ? '#4a4646' : '#615957'); solid(q(a, 0.7, 3.82), q(b, 0.7, 3.82), P(0, 0, 3.82), P(0, 0, 3.82), '#1d1a1e'); glow(q(a, 0.4, 3.84), q(b, 0.4, 3.84), P(0, 0, 3.84), P(0, 0, 3.84), '#8a4a26'); } }
  },
  trees({ rnd, quietTree, greenTree }) {
    const clear = (x, z, list) => list.every(([a, b, r, q]) => Math.abs(x - a) > r || Math.abs(z - b) > q);
    for (let i = 0; i < 130; i++) { const x = -32 + rnd() * 8.2, z = -13 + rnd() * 26; if (clear(x, z, [[-27.8, 4.6, 4.6, 4.7], [-28.3, -4.8, 4.8, 2.2], [-28.6, -9.6, 4.8, 2], [-26.4, 11.6, 2.9, 1.7]])) (rnd() < 0.25 ? quietTree : greenTree)(x, 0.05, z, 0.8 + rnd() * 0.9); }
    for (let i = 0; i < 130; i++) { const x = 23.8 + rnd() * 8.2, z = -13 + rnd() * 26; if (clear(x, z, [[27.9, -7.4, 4.3, 5.9], [28.2, 6.4, 4.1, 3]])) (rnd() < 0.25 ? quietTree : greenTree)(x, 0.05, z, 0.8 + rnd() * 0.9); }
    for (let i = 0; i < 210; i++) { const x = -120 + rnd() * 240, z = -53 - rnd() * 34; if (x > -11 && x < 49 && z > -68) continue; greenTree(x, 4.3, z, 1.8 + rnd() * 2.4); }
    for (let i = 0; i < 40; i++) { const x = -80 + rnd() * 160; if (x < -36 || x > 12) greenTree(x, -1.2, -36.5 + rnd() * 2, 1.6 + rnd() * 1.6); }
  },
  backdrop({ THREE, far, onMode }) {                       // the Chu Yang Sin range south of the city, in two blue layers bent around the city, and two old volcanoes in front of it
    const layer = (key, z, f, k) => { const N = 340, g = new THREE.PlaneGeometry(1300, 1, N, 6), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), a = x / -z; p.setXYZ(i, Math.sin(a) * -z, (p.getY(i) + 0.5) * f(x) * Math.min(1, (650 - Math.abs(x)) / 120), Math.cos(a) * z); } g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(p.count * 3), 3)); const o = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false })); o.position.set(10, -4, 0); far.add(o);
      onMode((mode, c, low) => { const t = new THREE.Color(c[key]), a = g.attributes.color; for (let i = 0; i < a.count; i++) { const v = low.clone().lerp(t, Math.min(1, Math.max(0, (p.getY(i) - 8) / 40)) * k); a.setXYZ(i, v.r, v.g, v.b); } a.needsUpdate = true; }); };
    const bump = (x, c, w, h) => h * Math.exp(-Math.pow((x - c) / w, 2)), rough = (x) => 1.6 * Math.sin(x * 0.09) + 1.1 * Math.sin(x * 0.21 + 1) + 0.6 * Math.sin(x * 0.47);
    layer('ridge2', -545, (x) => 26 + bump(x, -60, 60, 14) + bump(x, 150, 70, 26) + bump(x, 260, 60, 16) + rough(x + 40), 0.8);
    layer('ridge', -520, (x) => 15 + bump(x, 28, 34, 38) + bump(x, 78, 30, 26) + bump(x, -22, 34, 20) + bump(x, 125, 40, 13) + rough(x) * 1.2, 1);
    // Cu H'lam with its sacred forest, also inside the crater, and a smaller cone of red earth beside it. They lean a little towards the city, so that the craters show
    for (const [x, y, z, R, H, rim, pit] of [[30, -26, -400, 58, 34, 17, 'cone'], [-118, -20, -430, 44, 23, 12, 'crater']]) { const v = volcano(THREE, R, H, rim, H * 0.42, 0.1), o = new THREE.Mesh(v.g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, fog: false })); o.position.set(x, y, z); o.rotation.x = 0.3; far.add(o);
      onMode((mode, c, low) => { const green = new THREE.Color(c.cone), deep = new THREE.Color(c[pit]); v.paint((inner, s, light) => (inner ? deep.clone().multiplyScalar(0.95 - s * 0.5 + light * 0.1) : low.clone().lerp(green.clone().multiplyScalar(0.62 + light * 0.5), Math.min(1, Math.max(0, s - 0.12) * 1.7)))); }); }
  },
  flat: {
    look: {
      day: { sky: ['#79bfe8', '#eaf3e8'], orb: '#fff4c2', far: '#a9c4a0', ink: '#1f2931', walls: ['#f3f5ef', '#cfdfe2', '#c9dbc8', '#ecbb9a', '#dbe4e4'], win: '#8a3f28', dim: '#00000012', ground: '#8f4e33', label: '#ffffff', ridge: '#6d9db0', ridge2: '#9cc3c9', cone: '#6fa673', crater: '#a8563c', rock: '#56504f', rock2: '#6b6361', fall: '#ffffff', fall2: '#cfe6ec', stone: '#fbf6ea', edge: '#b9a988', bronze: '#7d5529', tank: '#5d6b3a', thatch: '#a8875a', wood: '#6b4630', grass: '#6f9f4a', plot: '#fffaf0' },
      night: { sky: ['#0d1a3c', '#5f8794'], orb: '#e4edff', far: '#3a5570', ink: '#eef4ff', walls: ['#2e3240', '#2b2c54', '#343846', '#28314f', '#2e3039'], win: '#cfe6ff', dim: '#ffffff10', ground: '#2a1626', label: '#eef4ff', ridge: '#1f3358', ridge2: '#38557a', cone: '#2f5a5c', crater: '#7a4a48', rock: '#2c2a40', rock2: '#3a3650', fall: '#c3d0f2', fall2: '#8e9fd0', stone: '#ffdfae', edge: '#c99a5e', bronze: '#e0a04a', tank: '#7f8d50', thatch: '#8f6f58', wood: '#4a3140', grass: '#35564f', plot: '#e1e3ee' },
    },
    back: (c, mode, G) => `<circle cx="${mode === 'day' ? 478 : 500}" cy="${mode === 'day' ? 62 : 52}" r="${mode === 'day' ? 28 : 18}" fill="${c.orb}"/><path fill="${c.ridge2}" d="M60 ${G}Q180 150 262 162T390 140 500 128 610 150 760 128 840 142V${G}z"/><path fill="${c.ridge}" d="M190 ${G}Q300 170 352 160 384 150 408 118 422 98 438 112 452 126 470 122 490 119 506 134 530 158 556 178 600 204 640 ${G}z"/><path fill="${c.cone}" d="M24 ${G}Q84 206 103 141q12-5 26 1 13-6 27 0Q176 206 236 ${G}z"/><path fill="${c.crater}" d="M103 141q12-5 26 1 13-6 27 0-9 15-27 16-18-1-26-17z"/>`,
    landmarks: (c, mode, G) => {
      let rock = '', fall = '', thin = ''; for (let k = 0; k < 24; k++) { const x = 590 + k * 11, w = k > 5 && k < 21 && k !== 13, y = 96 + (w ? 6 : ((k * 7) % 5) * 3 - 4); rock += `<path fill="${k % 2 ? c.rock : c.rock2}" d="M${x} ${G}V${y}h11.500V${G}z"/>`; if (w) { fall += `M${x} ${G}V${y + 2}q3-5 11.500-3V${G}z`; thin += `M${x + 3 + (k % 3)} ${y + 6 + (k % 4) * 6}V${G}M${x + 8} ${y + 14 + (k % 5) * 5}V${G}`; } }
      const man = (x, s) => `<path d="M${x - 3} -174l1.500-13h3l1.500 13z"/><circle cx="${x}" cy="-189.500" r="2.200"/>${s ? `<path d="M${x} -184l${s * 6} -13 1.200 .6 ${-s * 6} 13z"/>` : ''}`;
      let truss = '', posts = ''; const T = (k) => G - 84 - (k < 3 || k > 21 ? 0 : 20 * Math.pow(Math.abs(Math.cos((Math.PI * k) / 6)), 2.6)); for (let k = 0; k < 24; k++) { const x = 334 + k * 10.7; truss += `${k ? 'L' : 'M'}${x.toFixed(1)} ${T(k).toFixed(1)}`; posts += `M${x.toFixed(1)} ${G - 66}V${T(k).toFixed(1)}M${(x + (k % 2 ? 10.7 : 0)).toFixed(1)} ${G - 66}L${(x + (k % 2 ? 0 : 10.7)).toFixed(1)} ${T(k + (k % 2 ? 0 : 1)).toFixed(1)}`; }
      const bridge = `<path fill="${c.edge}" d="M326 ${G - 66}h266v6H326z${[1, 2, 3].map((k) => `M${334 + k * 64.2 - 5} ${G - 60}h10l3 60h-16z`).join('')}"/><path fill="none" stroke="${c.stone}" stroke-width="1.300" d="${posts}"/><path fill="none" stroke="${c.stone}" stroke-width="2.600" d="${truss}L590.800 ${G - 84}"/>`;
      return bridge + rock + `<path fill="${c.fall}" d="${fall}"/><path fill="none" stroke="${c.fall2}" stroke-width="1.600" d="${thin}"/><path fill="${c.grass}" d="M584 98q4-6 20-6h36q14 0 18 6zM729 97q8-7 18-1l4 2zM817 96q12-8 30-3v6h-30z"/>`
        + `<g transform="translate(622 90) scale(.84)"><path fill="${c.wood}" d="M-36-9h72v3h-72zM-32-7h2.500V3h-2.500zM-16-7h2.500V3h-2.500zM0-7h2.500V3H0zM14-7h2.500V3H14zM30-7h2.500V3h-2.500zM-33-18h66v10h-66z"/><path fill="${c.thatch}" d="M-39-16h78l12-21h-102z"/><path fill="${mode === 'day' ? c.stone : c.win}" d="M-24-16h5v5h-5zM-10-16h5v5h-5zM5-16h5v5H5zM19-16h5v5h-5z"/></g>`
        + `<g transform="translate(262 ${G}) scale(.94)"><path fill="${c.stone}" stroke="${c.edge}" stroke-width="1" d="M-9 0-4.500-160h9L9 0zM-4.500-160l-6-10h21l-6 10z"/><path fill="none" stroke="${c.edge}" stroke-width="1" d="M-3 0-1.500-158M3 0 1.500-158"/><path fill="${c.stone}" stroke="${c.edge}" stroke-width="1" d="M-60 0C-52-68-26-104 0-106 26-104 52-68 60 0H53C44-60 22-91 0-93-22-91-44-60-53 0z"/><path fill="${c.edge}" d="M-11-174h22v4h-22z"/><path fill="${c.edge}" d="M-33 0V-44L33-32V0z"/><g transform="translate(0 -39) rotate(10.300)"><path fill="${c.rock}" d="M-29-7l5 7h47l6-7-3-4h-52z"/><path fill="${c.tank}" d="M-33-10h64v-3l-5-3h-50l-9 4zM-13-15q1-12 14-12t14 12zM3-29h7v4H3zM-12-23l-34 1v3.500l34 1z"/><g fill="${c.tank}" stroke="${c.edge}" stroke-width=".8">${[-20, -8, 1, 10, 19].map((x) => `<circle cx="${x}" cy="-4.800" r="3.600"/>`).join('')}</g></g><g fill="${c.bronze}">${man(0, 0)}${man(-6.5, -1)}${man(6.5, 1)}</g></g>`; },
  },
};
