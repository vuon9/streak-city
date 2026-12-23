// Hong Kong: Two IFC, the ICC, Bank of China Tower, the HSBC building, the Convention Centre, the Peak Tower and its tram, the Clock Tower and Star Ferry, the Observation Wheel, Man Mo Temple, the Blue House, Tsing Ma Bridge, the Big Buddha and Lion Rock.
import { bamboo, banyan as banyanTree, court, gable, hedge, hip, lathe, lit, palm, parasol, path, pavilion, podium, rock, row, slabs, stall, stools, tank, tree, water as pool } from '../parts.js';
const { max, min, sin, cos, round, abs, hypot } = Math, LR = [-1, 1], TAU = 6.28319, WHITE = '#f4f6f4', STONE = '#cfd3cf', STEEL = '#dfe6e8', ROOM = '#a9c6d8', LAMP = '#d8ecf6', LEAF = ['#3f8a4c', '#4f9a55', '#357a45', '#62a65a'];
const TONG = ['#dfe8dc', '#efe3c2', '#c9dfe3', '#efd0c6', '#d8d6ea', '#f2efe4', '#bcd8cc'], MOSAIC = ['#e9dfd2', '#d5e2e2', '#ecd7d0', '#d3dde9', '#e1e6d3', '#f0ead8'], ESTATE = ['#f0b3a4', '#f4d595', '#bcdfae', '#a4d6dc', '#b1c3ea', '#dbb6dc'];
const GLASS = ['#7fa9c0', '#8fb8c4', '#6f98b4', '#9cc0c8'], RAIL = ['#3f8f7a', '#4a86a8', '#e8edec', '#7a9aa8'], CLOTH = ['#2f8f6a', '#c8402f', '#3f7fb8'];

// a lit pane on the front (s 1) or the back (s -1), and one on the right or left side
const pane = (k, x, y, z, w, h, col, i, s = 1) => k.glow([x - s * w / 2, y, z], [x + s * w / 2, y, z], [x + s * w / 2, y + h, z], [x - s * w / 2, y + h, z], col, i);
const side = (k, x, y, z, w, h, col, i, s = 1) => k.glow([x, y, z + s * w / 2], [x, y, z - s * w / 2], [x, y + h, z - s * w / 2], [x, y + h, z + s * w / 2], col, i);
// plans: lists of [x, z], from the front left corner to the right. rect has cut corners, turned swings a plan around a point
const rect = (x, z, w, d, c = 0) => { const a = w / 2, b = d / 2; return c ? [[x - a + c, z + b], [x + a - c, z + b], [x + a, z + b - c], [x + a, z - b + c], [x + a - c, z - b], [x - a + c, z - b], [x - a, z - b + c], [x - a, z + b - c]] : [[x - a, z + b], [x + a, z + b], [x + a, z - b], [x - a, z - b]]; };
const turned = (p, [x, z], a) => p.map(([u, v]) => [x + (u - x) * cos(a) + (v - z) * sin(a), z + (v - z) * cos(a) - (u - x) * sin(a)]);
const spin = (a, b, s) => turned([[a, b]], [0, 0], s * 1.5708)[0];   // one point, s quarters further
const grown = (p, q) => { const n = p.length, x = p.reduce((s, e) => s + e[0], 0) / n, z = p.reduce((s, e) => s + e[1], 0) / n; return p.map(([u, v]) => { const l = hypot(u - x, v - z) || 1; return [u + ((u - x) / l) * q, v + ((v - z) / l) * q]; }); };
// a body on a plan; glass: with windows; to: the plan at the top; open: without a lid
function prism(k, p, y, h, col, i, { glass = false, to = p, open = false, top = col } = {}) {
  const n = p.length, c = [0, y + h, 0]; to.forEach(([a, b]) => { c[0] += a / n; c[2] += b / n; });
  p.forEach(([a, b], j) => { const [d, e] = p[(j + 1) % n], [f, g] = to[(j + 1) % n], [m, o] = to[j], q = [[a, y, b], [d, y, e], [f, y + h, g], [m, y + h, o]];
    if (glass) k.wall(...q, col, i, [0, 0, max(2, round(hypot(a - d, b - e) / 0.36) * 2) / 16, max(2, round(h / 0.42) * 2) / 16]); else k.solid(...q, col, i);
    if (!open) k.solid(q[3], q[2], c, c, top, i); });
}
const glaze = (k, p, y, h, col, i, o) => prism(k, p, y, h, col, i, { ...o, glass: true });   // the same with windows
// a bar that shines at night
function tube(k, a, b, t, col = '#e4f2f8', i) {
  const d = [0, 1, 2].map((n) => b[n] - a[n]), up = abs(d[1]) > 0.95 * hypot(...d) ? [1, 0, 0] : [0, 1, 0], X = (p, q) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]], unit = (v) => { const l = hypot(...v) || 1; return v.map((n) => (n / l) * t * 0.7); }, s = unit(X(d, up)), e = unit(X(d, s)), at = (p, v, m) => p.map((n, j) => n + v[j] * m);
  for (const [u, v, m, n] of [[s, e, 1, 1], [e, s, 1, -1], [s, e, -1, -1], [e, s, -1, 1]]) k.glow(at(a, u, m), at(a, v, n), at(b, v, n), at(b, u, m), col, i);
}
// a neon board that sticks out over the street, its words read from the left and the right
function neon(k, x, y, z, h, i, n = Math.floor(k.rnd() * 8)) {
  const q = h * 0.25; k.box(x, y - 0.02, z + q / 2, 0.035, h + 0.04, q + 0.03, '#46545c', i); k.box(x, y + h * 0.8, z, 0.02, 0.02, 0.1, '#7d8a90', i);
  k.sign([x + 0.022, y, z + q], [x + 0.022, y, z], [x + 0.022, y + h, z], [x + 0.022, y + h, z + q], n, i); k.sign([x - 0.022, y, z], [x - 0.022, y, z + q], [x - 0.022, y + h, z + q], [x - 0.022, y + h, z], n, i);
}
const near = (k, x, y, z, i) => (a, b, c, w, h, d, col) => k.box(x + a, y + b, z + c, w, h, d, col, i);   // boxes measured from the middle of the plot
const cooler = (k, x, y, z, i) => k.box(x, y, z, 0.1, 0.07, 0.07, '#eef2f1', i);   // the air conditioner under a window
// one tong lau: a shop behind columns, floors with open verandahs, a flat roof
function tong(k, x, y, z, w, h, d, n, i, { col = k.pick(TONG), rail = k.pick(RAIL), trim = WHITE, sides = true, shop = k.pick(['#f2e6c0', '#d9ecf0', '#e6f0dc']) } = {}) {
  const v = 0.2, g = h / (n + 0.9) * 1.05, s = (h - g - 0.06) / n, f = z + d / 2, b = f - v;
  k.box(x, y, z - v / 2, w, h - 0.06, d - v, col, i); pane(k, x, y + 0.02, b + 0.01, w * 0.86, g * 0.78, shop, i);
  for (const q of LR) k.box(x + q * (w / 2 - 0.03), y, f - 0.03, 0.055, h, 0.055, col, i);
  for (let j = 0; j < n; j++) { const Y = y + g + j * s; k.box(x, Y - 0.03, f - v / 2, w, 0.045, v, trim, i); k.box(x, Y + 0.015, f - 0.02, w - 0.09, s * 0.34, 0.02, rail, i);
    for (const q of [-0.24, 0.24]) { pane(k, x + q * w, Y + s * 0.12, b + 0.01, w * 0.3, s * 0.7, ROOM, i); if (sides) for (const e of LR) side(k, x + e * (w / 2 + 0.008), Y + s * 0.25, z - v / 2 + q * d * 0.8, 0.13, s * 0.48, '#8fb0c0', i, e); } }
  k.box(x, y + h - 0.09, f - v / 2, w + 0.02, 0.09, v + 0.02, trim, i); k.box(x, y + h - 0.06, z - v / 2, w, 0.05, d - v, col, i);
}
// the orchid tree: a low crown full of purple flowers
function bauhinia(k, x, y, z, i, s = 1) {
  k.beam([x, y, z], [x + 0.03 * s, y + 0.5 * s, z], 0.07 * s, '#8a7a6c', i);
  for (const [a, b, c, q] of [[0, 0.24, 0, 0.84], [-0.2, 0.2, 0.06, 0.6], [0.2, 0.24, -0.02, 0.62]]) k.greenTree(x + a * s, y + b * s, z + c * s, q * s);
  for (const [a, b, c, q] of [[-0.14, 0.44, 0.1, 0.4], [0.15, 0.5, 0.06, 0.42], [0.02, 0.3, 0.22, 0.36], [0.3, 0.3, 0.08, 0.3]]) k.quietTree(x + a * s, y + b * s, z + c * s, q * s);
  for (let j = 0; j < 4; j++) { const a = k.rnd() * TAU, r = (0.16 + k.rnd() * 0.22) * s; k.box(x + cos(a) * r, y + 0.015, z + sin(a) * r, 0.04, 0.012, 0.04, '#d07ab4', i); }
}
// a tiled temple roof with raised ends and a ridge of small pottery figures
function temple(k, x, y, z, w, d, h, i) {
  gable(k, x, y, z, w, d, h, '#3f8468', '#98a2a2', i); k.box(x, y + h - 0.03, z, w, 0.13, 0.09, '#e8e2ce', i); const n = round(w / 0.2);
  for (let j = 0; j < n; j++) k.box(x + ((j + 0.5) / n - 0.5) * w * 0.94, y + h + 0.1, z, 0.12, 0.07 + 0.05 * (j % 3), 0.07, ['#4a9a86', '#d2a44a', '#4a78b0'][j % 3], i);
  for (const s of LR) { k.box(x + s * w * 0.49, y + h, z, 0.1, 0.32, 0.12, '#4a9a86', i); for (const e of LR) k.beam([x + s * w * 0.49, y + 0.02, z + e * d / 2], [x + s * w * 0.49, y + h + 0.03, z], 0.09, '#5f6e6c', i); }
}

export default {
  id: 'hong-kong', city: 'Hong Kong', country: 'Hong Kong',
  signFont: '"Chiron GoRound TC",sans-serif', fontUrl: 'https://fonts.googleapis.com/css2?family=Chiron+GoRound+TC:wght@900&display=swap', fontSample: 'JanFebMarAprMayJunJulAugSepOctNovDec0123456789月奶茶點心提交雲吞麵合併涼茶推送茶餐廳',
  streetName: (name, m) => `${name} ${m + 1}月`,
  quiet: 'Orchid tree', quietLine: 'Quiet days grow an orchid tree, the flower of the city.',
  modelNames: { tree: 'Orchid tree', house: 'Tong lau', shop: 'Corner tong lau', garden: 'Estate playground', pond: 'Lotus pond', office: 'Pencil tower', round: 'Cross-shaped flats', twin: 'Harbour flats', cocoon: 'Dragon gate flats', sky: 'Stepped supertall' },
  // peach blossom, lucky red, spring mist, kapok, banyan, dragon boats, mango, harbour, lanterns, night market, orchid tree, winter sea
  monthColors: ['#ee8fb2', '#d63a30', '#93c8de', '#ea7044', '#3f9a62', '#2f7fc2', '#f2c53a', '#17a2a0', '#f0913e', '#6a5bb8', '#b8489a', '#3d5f93'], darkText: [0, 2, 6],
  look: {
    day: { top: '#3f9fd4', low: '#e2f0f2', water: '#3f98a6', land: '#bcc4c6', road: '#666d73', plot: '#cbd4d7', park: '#6aa85a', sun: '#fffaf0', sunI: 2.6, hemi: 1.5, win: 0, neon: 0.95, hemiSky: '#ffffff', hemiGround: '#a8bcb8', glow: '#000000', quiet: '#b9609e', trees: '#3a8048', hill: '#ffffff', far1: '#6f9f92', far2: '#a4c4c6', haze: '#a9c2cc', wheel: '#000000' },
    night: { top: '#0b1a44', low: '#5f86c8', water: '#1d4672', land: '#5c6a88', road: '#2f3856', plot: '#6b7a9e', park: '#33695c', sun: '#a9bfff', sunI: 1.15, hemi: 1.3, win: 1.4, neon: 1.6, hemiSky: '#94a8ea', hemiGround: '#434f6e', glow: '#17213e', quiet: '#b0549c', trees: '#34705c', hill: '#8aa0c4', far1: '#263d60', far2: '#3f5a88', haze: '#50709f', wheel: '#6f8cff' },
  },
  paint: TONG, roofs: ['#7f8f94', '#6f8086', '#8fa0a2'], offices: MOSAIC,
  // milk tea, dim sum, commit, wonton noodles, merge, herbal tea, push, tea restaurant
  signs: [['奶茶', '#c8382c', '#fff3d0'], ['點心', '#f6f1df', '#c23227'], ['提交', '#1f5fb4', '#fff'], ['雲吞麵', '#e8b92e', '#a3221b'], ['合併', '#5a4aa6', '#fff'], ['涼茶', '#1f6b52', '#f0e2a0'], ['推送', '#0f8fae', '#fff'], ['茶餐廳', '#e4568e', '#fff']],
  density: 26000,   // people per km2 on built-up land, sets how crowded the pavements are
  // the loop is the tramway: double-deckers, most of them green, on the rails drawn in landmarks
  street: { left: true, blocks: { car: 1.6, taxi: 1.8, van: 0.7, tallbus: 0.7 }, ring: { car: 5, taxi: 5, van: 2, tallbus: 3 }, loop: { tallbus: 11 }, people: { person: 14, parasol: 1.5 }, paint: { taxi: ['#d0342c', '#d0342c', '#d0342c', '#3f9a5f'], tallbus: ['#1f7a50', '#1f7a50', '#2a8a5c', '#c8382e', '#f0d24a'], van: ['#f3ecd2'], bus: ['#c8382e'], scooter: ['#d0342c'], parasol: ['#f4f4f0', '#5f9fd0', '#e87aa4'] } },

  roads: [{ w: 1.2, path: [[31.8, -23.4, 1.33], [30.8, -21], [30.4, -17.6], [28, -16.9], [20, -15.5]] }, { w: 1.1, path: [[49, -23.4, 1.33], [51, -21.8], [53, -20.8]] }, { w: 1.2, circle: [54.4, -20.8, 1.4, 1] }],
  models: {
    house(k, x, y, z, W, h, i) {   // two narrow tong lau side by side, one a little lower
      const a = k.rnd() < 0.5 ? 1 : 0.88; tong(k, x - 0.26, y, z, 0.51, h * a, 0.96, 2, i); tong(k, x + 0.26, y, z, 0.51, h * (a < 1 ? 1 : 0.9), 0.96, 2, i); tank(k, x - 0.3, y + h * a - 0.03, z - 0.25, 0.06, 0.09, '#dfe7ea', i); k.box(x + 0.3, y + h * 0.86, z - 0.2, 0.2, 0.12, 0.2, '#b9c6c8', i);
    },
    shop(k, x, y, z, W, h, i) {   // the corner tong lau of the 1950s: a round corner, long bands of window, neon boards
      const r = 0.36, X = x - 0.02, Z = z - 0.04, p = [[X - 0.48, Z + 0.46]]; for (let j = 0; j <= 6; j++) { const a = 1.57 - (j / 6) * 1.57; p.push([X + 0.48 - r + cos(a) * r, Z + 0.46 - r + sin(a) * r]); } p.push([X + 0.48, Z - 0.46], [X - 0.48, Z - 0.46]);
      const g = 0.4, top = h - 0.16, n = max(2, round((top - g) / 0.36)), s = (top - g) / n, c = k.pick(TONG), out = grown(p, 0.09), band = grown(p, 0.012);
      prism(k, grown(p, -0.09), y, g, '#7f8d90', i, { open: true }); glaze(k, grown(p, -0.075), y + 0.03, g * 0.62, '#dfe9e2', i, { open: true }); prism(k, p, y + g, top - g, c, i, { top: '#c3c9c4' });
      for (let j = 0; j < n; j++) { const Y = y + g + j * s; glaze(k, band, Y + s * 0.34, s * 0.46, k.rnd() < 0.5 ? '#86a6b4' : '#9cbccb', i, { open: true }); prism(k, out, Y - 0.02, 0.05, WHITE, i); if (k.rnd() < 0.7) cooler(k, X - 0.3 + k.rnd() * 0.4, Y + s * 0.12, Z + 0.49, i); if (k.rnd() < 0.5) k.box(X + 0.5, Y + s * 0.12, Z - 0.3 + k.rnd() * 0.3, 0.07, 0.07, 0.1, '#eef2f1', i); }
      prism(k, grown(p, 0.03), y + top - 0.02, 0.12, WHITE, i, { top: '#c3c9c4' }); k.box(X - 0.2, y + top + 0.08, Z - 0.2, 0.42, h - top - 0.08, 0.36, k.pick(['#9fb4b4', '#7fa89c', '#a8b6c0']), i);
      const H = min(1.15, (h - g) * 0.62); neon(k, X - 0.3, y + g + 0.12, Z + 0.47, H, i); if (h > 1.9) neon(k, X + 0.06, y + g + 0.5, Z + 0.47, H * 0.75, i); k.box(X + 0.1, y + g - 0.09, Z + 0.55, 0.5, 0.05, 0.12, k.pick(CLOTH), i);
    },
    office(k, x, y, z, W, h, i) {   // the pencil tower: one flat on each floor, bay windows, pale mosaic tiles
      const put = near(k, x, y, z, i); const g = 0.55, B = h * 0.93, H = B - g, w = 0.66, d = 0.74, n = max(4, round(H / 0.34)), c = k.pick(MOSAIC), t = k.pick(['#7f9fae', '#a88f88', '#8fa898', '#8f98b8']), F = z + d / 2;
      podium(k, x, y, z, 1.0, g, '#d9dedb', i, k.pick(['#fff0cf', LAMP])); put(-0.42, g, 0.3, 0.12, 0.12, 0.3, LEAF[1]);
      k.block(x, y + g, z, w, H, d, c, i); put(0, g, 0, 0.14, H + 0.02, d + 0.02, t);
      for (const a of LR) { k.box(x + a * 0.2, y + g, F + 0.03, 0.22, H - 0.12, 0.1, '#8db0c0', i); put(a * (w / 2 + 0.03), g, -0.02, 0.08, H - 0.12, 0.3, '#8db0c0'); slabs(k, x + a * 0.2, y + g, F + 0.03, 0.2, H - 0.12, 0.08, n, WHITE, i, 0.09, 0.05); slabs(k, x + a * (w / 2 + 0.03), y + g, z - 0.02, 0.06, H - 0.12, 0.28, n, WHITE, i, 0.09, 0.05); }
      for (let j = 0; j < n; j++) for (const a of LR) if (k.rnd() < 0.3) pane(k, x + a * 0.2, y + g + (j + 0.1) * (H - 0.12) / n, F + 0.085, 0.18, 0.18, ROOM, i);
      if (k.rnd() < 0.16) { const f = F + 0.16, e = min(2.4, H * 0.6); for (let a = 0; a < 6; a++) k.beam([x - 0.4 + a * 0.16, y + g, f], [x - 0.4 + a * 0.16, y + g + e, f], 0.018, '#b99a5c', i); for (let Y = 0.2; Y < e; Y += 0.24) k.box(x, y + g + Y, f, 0.84, 0.018, 0.018, '#b99a5c', i); k.box(x + 0.2, y + g, f - 0.015, 0.42, e * 0.7, 0.008, '#5fae8c', i); }   // bamboo scaffolding with a green net
      put(0, B, 0, w + 0.06, 0.06, d + 0.08, WHITE); for (const a of LR) put(a * 0.26, B, 0, 0.07, h - B, d * 0.8, t); put(0, h - 0.06, 0, w, 0.06, 0.3, t); put(0, B, -0.12, 0.26, 0.2, 0.3, c); if (k.rnd() < 0.5) neon(k, x + 0.3, y + g + 0.15, F + 0.02, 0.8, i);
    },
    round(k, x, y, z, W, h, i) {   // 25+: private flats on a cross-shaped plan, a podium garden
      const p = 0.55; podium(k, x, y, z, W, p, '#d5dcda', i); k.lawn(x, y + p + 0.01, z, W - 0.08, 1, i); const a0 = k.pick([0, 1, 2]);
      row(x, W, 1.25, (X, u, q, m) => {
        const w = min(u - 0.06, 1.1), H = h * (m > 1 ? [1, 0.86, 0.93][q % 3] : 1), B = H * 0.94, T = B - p, n = round(T / 0.4), c = ['#f3efe4', '#e6ecec', '#f1e5df'][a0], t = ['#9fb8a8', '#7f9fb8', '#c0908a'][a0];
        k.box(X, y + p, z, w * 0.66, T, 0.66, '#7d99a6', i); k.block(X, y + p, z, w, T, 0.38, c, i); k.block(X, y + p, z, 0.38, T, 1.04, c, i);
        for (const s of LR) { k.box(X + s * w * 0.5, y + p, z, 0.03, T + 0.1, 0.14, t, i); k.box(X, y + p, z + s * 0.52, 0.14, T + 0.1, 0.03, t, i); for (const e of LR) { const b = [X + s * (w * 0.33 - 0.02), z + e * 0.31]; k.box(b[0], y + p, b[1], 0.14, T - 0.1, 0.14, '#a5c2ce', i); slabs(k, b[0], y + p, b[1], 0.13, T - 0.1, 0.13, n, WHITE, i, 0.1, 0.05); } }
        k.box(X, y + B, z, w + 0.03, 0.06, 0.41, WHITE, i); k.box(X, y + B, z, 0.41, 0.06, 1.07, WHITE, i); for (const s of LR) for (const e of LR) k.box(X + s * 0.17, y + B, z + e * 0.17, 0.05, H - B, 0.05, t, i); k.box(X, y + H - 0.07, z, 0.5, 0.07, 0.5, t, i); lit(k, X, y + B + 0.05, z, 0.26, (H - B) * 0.6, 0.26, LAMP, i);
      });
      for (let q = 0; q < W * 3; q++) k.greenTree(x + (k.rnd() - 0.5) * (W - 0.2), y + p - 0.04, z + (q % 2 ? 0.43 : -0.43), 0.32);
    },
    twin(k, x, y, z, W, h, i) {   // 50+: two harbour towers with round glass corners, joined by a sky garden
      const p = 0.7, w = min(W * 0.41, 1.5), o = W / 2 - w / 2 - 0.02; podium(k, x, y, z, W, p, '#cdd8da', i, LAMP); k.lawn(x, y + p + 0.01, z, W - 0.06, 1, i); k.box(x, y + p + 0.02, z + 0.25, max(0.2, W - 2 * w - 0.2), 0.03, 0.4, '#5fc0d4', i);
      for (const s of LR) { const X = x + s * o, H = h * (s > 0 ? 0.88 : 1), T = H - p - 0.35, n = round(T / 0.4), c = min(0.16, w * 0.3), P = rect(X, z, w, 0.86, c), b = grown(P, 0.07);
        glaze(k, P, y + p, T, s > 0 ? '#8fb6c8' : '#7fa9be', i); for (let f = 1; f <= n; f++) { prism(k, f % 5 ? b : grown(P, 0.11), y + p + (f * T) / n - 0.1, 0.08, WHITE, i); if (f % 5 === 0) k.box(X, y + p + (f * T) / n - 0.02, z + 0.47, w * 0.6, 0.08, 0.07, LEAF[f % 4], i); }
        k.box(X, y + p, z, w + 0.1, T + 0.12, 0.16, '#e6eceb', i); prism(k, grown(P, -0.08), y + p + T, 0.3, LAMP, i, { open: true }); lit(k, X, y + p + T + 0.02, z, w * 0.66, 0.24, 0.55, LAMP, i); k.box(X, y + H - 0.06, z, w * 0.92, 0.06, 0.8, WHITE, i); }
      const Y = y + p + (h * 0.88 - p) * 0.62, g = 2 * o - w + 0.1; k.box(x, Y, z, g, 0.12, 0.5, WHITE, i); k.box(x, Y + 0.12, z, g, 0.06, 0.44, LEAF[1], i); k.greenTree(x, Y + 0.06, z, 0.4);
    },
    cocoon(k, x, y, z, W, h, i) {   // 100+: a waving slab of flats, its opening is left for the dragon from the hills
      const p = 0.5, H = h - p - 0.2, g = max(0.17, W * 0.15), n = max(6, round(H / 0.4)), f0 = round(n * 0.34), f1 = round(n * 0.62), Z = (u) => z + 0.33 + 0.1 * cos((u / max(W, 1.9)) * TAU * max(1, round(W / 1.9))), s = H / n;
      podium(k, x, y, z, W, p, '#d9ded8', i); const plan = (a, b, o = 0) => { const m = max(2, round((b - a) / 0.2)), q = []; for (let j = 0; j <= m; j++) { const u = a + ((b - a) * j) / m; q.push([x + u, Z(u) + o]); } return [...q, [x + b, z - 0.42 - o], [x + a, z - 0.42 - o]]; }, e = W / 2 - 0.03;
      for (const [a, b, u, v] of [[-e, e, 0, f0], [-e, -g, f0, f1], [g, e, f0, f1], [-e, e, f1, n]]) { glaze(k, plan(a, b), y + p + u * s, (v - u) * s, '#a9ccd6', i, { top: '#dfe6e2' }); for (let f = u; f < v; f++) prism(k, plan(a, b, 0.08), y + p + f * s, 0.13, f % 6 === 5 ? '#a9d4c4' : WHITE, i); }
      const Y = y + p + f0 * s; k.lawn(x, Y + 0.02, z, g * 2, 0.7, i); k.greenTree(x, Y, z + 0.1, 0.6); for (const q of LR) tube(k, [x + q * g, Y, Z(q * g) + 0.1], [x + q * g, y + p + f1 * s, Z(q * g) + 0.1], 0.03, LAMP, i);
      prism(k, plan(-e, e, 0.05), y + p + H, 0.09, WHITE, i, { top: '#cdd6d2' }); row(x, W, 0.9, (X) => k.box(X, y + p + H, z - 0.1, 0.34, 0.2, 0.34, '#b9c8cc', i)); k.beacon(x, y + h + 0.1, z);
    },
    sky(k, x, y, z, W, h, i) {   // 200+: four glass shafts that stop one after another, a garden on every step
      const p = 0.6, a = W / 4 - 0.01, D = 0.26, E = [[-1, 1, 0.66], [1, 1, 0.8], [1, -1, 0.9], [-1, -1, 0.96]]; podium(k, x, y, z, W, p, '#cfd9dc', i, LAMP);
      E.forEach(([s, e, t], j) => { const X = x + s * a, Z = z + e * D, T = h * t - p, c = 0.07, P = rect(X, Z, a * 2 - 0.02, D * 2 - 0.02, c); glaze(k, P, y + p, T, ['#8fb8c8', '#a9ccd4', '#7ca6bc', '#92b6cc'][j], i);
        const m = max(2, round((a * 2) / 0.24)); for (let q = 0; q <= m; q++) k.box(X + (q / m - 0.5) * (a * 2 - 0.1), y + p, Z + e * (D - 0.005), 0.03, T + 0.12, 0.05, WHITE, i); for (const q of [-0.15, 0.02, 0.17]) k.box(X + s * (a - 0.005), y + p, Z + q, 0.05, T + 0.12, 0.03, WHITE, i);
        tube(k, [X + s * (a - 0.03), y + p, Z + e * (D - 0.03)], [X + s * (a - 0.03), y + p + T + 0.14, Z + e * (D - 0.03)], 0.035, LAMP, i); for (const v of [0.33, 0.66]) k.box(X, y + p + T * v, Z, a * 2 + 0.03, 0.12, D * 2 + 0.03, '#5d7f8e', i);
        if (j < 3) { k.lawn(X, y + p + T + 0.02, Z, a * 1.8, D * 1.8, i); for (const q of [-0.4, 0.4]) k.greenTree(X + q * a, y + p + T, Z, 0.42); } else for (let q = 0; q < 3; q++) lit(k, X, y + p + T + 0.03 + q * 0.11, Z, a * (1.7 - q * 0.4), 0.09, D * (1.7 - q * 0.4), LAMP, i); });
      k.mast(x - a, y + h * 0.96, z - D, h * 0.04, i);
    },
    garden(k, x, y, z, W, h, i) {   // the ball court of an estate in bright paint, a slide, a banyan
      const put = near(k, x, y, z, i); k.lawn(x, y, z, 1.06, 1.06, i); court(k, x - 0.1, y, z + 0.18, 0.78, 0.52, k.pick(['#4f9fc8', '#8f7fc8', '#e08a9c']), i); put(-0.1, 0.026, 0.18, 0.2, 0.004, 0.4, '#f4d070');
      for (const [a, b, c] of [[0.3, -0.3, '#f0b840'], [0.42, -0.3, '#3f9fa8']]) put(a, 0, b, 0.03, 0.34, 0.14, c); put(0.36, 0.2, -0.3, 0.16, 0.025, 0.16, '#3f9fa8'); k.beam([x + 0.36, y + 0.22, z - 0.22], [x + 0.36, y + 0.02, z - 0.02], 0.07, '#e0604a', i); hip(k, x + 0.36, y + 0.34, z - 0.3, 0.24, 0.24, 0.1, '#5fae8c', i);
      banyanTree(k, x - 0.26, y, z - 0.32, 0.3, 0.85, i, LEAF[0]); k.bench(x + 0.08, y, z - 0.2, i); hedge(k, x, y, z + 0.5, 1.02, 0.06, i); tree(k, x + 0.42, y, z + 0.34, 0.14, 0.7, 'round', LEAF[2], i);
    },
    pond(k, x, y, z, W, h, i) {   // a lotus pond with a timber pavilion, a red bridge and rocks
      k.lawn(x, y, z, 1.1, 1.1, i); k.pond(x - 0.04, y, z + 0.1, 0.46, 0.34, i); pavilion(k, x + 0.2, y + 0.03, z - 0.3, 0.34, 0.32, 0.55, '#5a6f74', '#8a6a4c', i); hip(k, x + 0.2, y + 0.56, z - 0.3, 0.26, 0.24, 0.13, '#4a5f64', i);
      const B = (t) => [x - 0.5 + t * 0.62, y + 0.06 + sin(t * 3.1416) * 0.13, z + 0.16]; for (let j = 0; j < 6; j++) { const a = B(j / 6), b = B((j + 1) / 6); k.solid([a[0], a[1], a[2] + 0.07], [b[0], b[1], b[2] + 0.07], [b[0], b[1], b[2] - 0.07], [a[0], a[1], a[2] - 0.07], '#c4553f', i); for (const e of [-0.07, 0.07]) k.beam([a[0], a[1] + 0.09, a[2] + e], [b[0], b[1] + 0.09, b[2] + e], 0.022, '#c4553f', i); }
      for (let j = 0; j < 7; j++) { const X = x + 0.1 + k.rnd() * 0.26, Z = z + 0.02 + k.rnd() * 0.3; k.box(X, y + 0.05, Z, 0.09, 0.012, 0.08, '#6aa860', i); if (j % 2) k.box(X, y + 0.062, Z, 0.035, 0.05, 0.035, '#f0b0cc', i); }
      for (const [a, b, r] of [[-0.42, -0.1, 0.09], [-0.3, -0.2, 0.06], [0.44, 0.34, 0.08]]) rock(k, x + a, y, z + b, r, i); tree(k, x - 0.34, y, z - 0.38, 0.24, 1.05, 'round', LEAF[0], i); bamboo(k, x + 0.46, y, z - 0.1, 0.12, 0.4, 5, 0.75, i); bauhinia(k, x - 0.38, y, z + 0.44, i, 0.6);
    },
    tree(k, x, y, z, W, h, i) { k.lawn(x, y, z, 1, 1, i); bauhinia(k, x + k.rnd() * 0.2 - 0.1, y, z + k.rnd() * 0.2 - 0.1, i, 1.1 + k.rnd() * 0.3); if (k.rnd() < 0.4) k.bench(x + 0.28, y, z + 0.34, i); },
    meadow(k, x, y, z, W, h, i) {   // a trail through the country park: stone steps, a brook, orchid trees
      k.lawn(x, y, z, W + 0.06, 1.1, i); const N = max(5, round(W / 0.3)), X = (q) => x - W / 2 + (q / N) * W, c = (q) => z + 0.18 + sin(q * 0.8) * 0.1; for (let q = 0; q < N; q++) { k.box(X(q + 0.5), y, c(q), W / N * 0.86, 0.03, 0.14, q % 2 ? '#d5d6cc' : '#c6c9c0', i); k.pool([X(q), y + 0.03, c(q) + 0.33], [X(q + 1), y + 0.03, c(q + 1) + 0.33], [X(q + 1), y + 0.03, c(q + 1) + 0.22], [X(q), y + 0.03, c(q) + 0.22], '#ffffff', i); if (k.rnd() < 0.5) rock(k, X(q + 0.5), y, c(q) + 0.2, 0.04 + k.rnd() * 0.04, i); }
      row(x, W, 1.1, (Q, w, q) => { if (q % 3 === 1) banyanTree(k, Q, y, z - 0.28, 0.36, 0.95, i, LEAF[2]); else bauhinia(k, Q, y, z - 0.22, i, 1.05); k.greenTree(Q + w * 0.45, y, z - 0.42, 0.7); if (q % 2) { k.box(Q + 0.3, y, z + 0.02, 0.05, 0.28, 0.05, '#7a5c44', i); k.box(Q + 0.3, y + 0.18, z + 0.03, 0.12, 0.08, 0.05, '#f0e0a8', i); } });
    },
  },

  // other versions of the models, they take turns from day to day
  more: {
    house: [
      (k, x, y, z, W, h, i) => {   // a village house of the New Territories: three tiled floors, a roof terrace, a walled yard
        const Z = z - 0.12, H = h * 0.88, s = H / 3, c = k.pick(['#f2efe6', '#efd9d0', '#dbe6ea', '#e6ecd8']), t = k.pick(['#b0604a', '#4a7f9a', '#4f8f78']); k.box(x, y, Z, 0.78, H, 0.64, c, i);
        for (let f = 0; f < 3; f++) { const Y = y + f * s; if (f) { k.box(x, Y - 0.02, Z + 0.38, 0.8, 0.035, 0.14, WHITE, i); k.box(x, Y + 0.015, Z + 0.44, 0.78, s * 0.28, 0.015, '#9fb8c0', i); } for (const q of [-0.2, 0.2]) { pane(k, x + q, Y + s * 0.18, Z + 0.33, 0.24, s * 0.6, ROOM, i); side(k, x + 0.4, Y + s * 0.3, Z + q * 0.8, 0.16, s * 0.42, '#8fb0c0', i); } }
        k.box(x, y + H, Z, 0.84, 0.035, 0.7, t, i); for (const q of [-0.3, 0.3]) k.box(x + q, y + H, Z - 0.1, 0.025, h - H, 0.025, STEEL, i); k.box(x, y + h - 0.02, Z - 0.1, 0.7, 0.02, 0.4, t, i); for (const a of [-0.32, 0.32]) k.box(x + a, y, z + 0.49, 0.38, 0.13, 0.04, c, i); palm(k, x + 0.44, y, z + 0.34, 0.42, i, 0.03, '#6fb35a'); k.box(x - 0.36, y, z + 0.38, 0.22, 0.08, 0.1, LEAF[1], i);
      },
      (k, x, y, z, W, h, i) => {   // a stilt house of Tai O over the water, with a small boat
        const put = near(k, x, y, z, i); const g = h * 0.3, e = h * 0.68, c = k.pick(['#c3d0d4', '#8fb8b0', '#9db8d0', '#dfe4e2']); pool(k, x, y, z, 1, 1, i, '#a9b0a8'); for (const a of [-0.4, 0, 0.4]) for (const b of [-0.4, -0.05, 0.36]) put(a, 0, b, 0.035, g, 0.035, '#7d6a58'); put(0, g, -0.02, 0.92, 0.035, 0.88, '#a88a68');
        put(-0.08, g, -0.14, 0.68, e - g, 0.56, c); gable(k, x - 0.08, y + e, z - 0.14, 0.8, 0.72, h - e, k.pick(['#8fa4ac', '#b9736a', '#6f98a4']), c, i); pane(k, x - 0.2, y + g + 0.08, z + 0.15, 0.16, 0.14, ROOM, i); pane(k, x + 0.08, y + g + 0.03, z + 0.15, 0.13, 0.22, '#5f8a94', i);
        put(0.36, g, -0.2, 0.16, 0.14, 0.16, '#4f8fb8'); k.beam([x - 0.2, y + 0.09, z + 0.44], [x + 0.2, y + 0.09, z + 0.44], 0.09, '#4a90a8', i);
      },
    ],
    shop: [
      (k, x, y, z, W, h, i) => {   // a big composite building of the 1960s: every family closed its balcony in its own way
        const put = near(k, x, y, z, i); const g = 0.42, n = max(2, round((h - g) / 0.34)), s = (h - g) / n, d = 0.8, F = z + d / 2; put(0, 0, 0, 1.02, g, 0.92, '#8d999b'); pane(k, x, y + 0.03, z + 0.465, 0.94, g * 0.6, '#f2e6c0', i); put(0, g, 0, 1, h - g, d, '#cfd2ca'); put(0, g - 0.04, 0.02, 1.06, 0.05, 1.0, k.pick(CLOTH));
        for (let f = 0; f < n; f++) for (let q = 0; q < 4; q++) { const X = x + (q - 1.5) * 0.25, Y = y + g + f * s, a = k.rnd(); k.box(X, Y + 0.02, F + 0.05, 0.225, s * 0.42, 0.1, a < 0.6 ? k.pick(TONG) : '#e3e6e0', i); if (a < 0.7) { k.box(X, Y + s * 0.42, F + 0.04, 0.215, s * 0.42, 0.08, '#6f8d9c', i); pane(k, X, Y + s * 0.46, F + 0.083, 0.19, s * 0.34, ROOM, i); } if (a > 0.45) cooler(k, X + 0.05, Y + 0.03, F + 0.12, i); }
        for (let f = 0; f < n; f++) for (const q of [-0.22, 0.05, 0.28]) side(k, x + 0.506, y + g + (f + 0.35) * s, z + q, 0.13, s * 0.42, '#8fb0c0', i); put(-0.3, h, -0.15, 0.3, 0.14, 0.4, '#9fb4b4'); neon(k, x + 0.42, y + g + 0.1, F + 0.08, min(1, (h - g) * 0.7), i);
      },
      (k, x, y, z, W, h, i) => {   // the market street: a tall old tong lau with stalls and red lamps in front
        const n = max(3, round(h / 0.42)), c = k.pick(TONG); tong(k, x, y, z - 0.14, 0.98, h * 0.93, 0.76, n, i, { col: c, trim: '#e9ebe4' }); const Y = y + h * 0.93, F = z + 0.235; k.box(x, Y - 0.02, F - 0.02, 0.98, 0.05, 0.05, c, i); k.solid([x - 0.26, Y, F], [x + 0.26, Y, F], [x + 0.1, y + h, F], [x - 0.1, y + h, F], WHITE, i); k.box(x, y, F - 0.03, 0.05, h * 0.9, 0.055, c, i);
        for (const q of [-0.27, 0.27]) { stall(k, x + q, y, z + 0.42, k.pick(CLOTH), i, 0.44, q > 0 ? ['#6fae5a', '#e6904a', '#d8574a'] : ['#f0c8d4', '#7fb85a', '#c9dfe6']); lit(k, x + q, y + 0.27, z + 0.44, 0.07, 0.05, 0.07, '#e0412e', i); } neon(k, x - 0.42, y + h * 0.4, F, min(1, h * 0.4), i);
      },
    ],
    office: [
      (k, x, y, z, W, h, i) => {   // public housing in the soft colours of the rainbow, open corridors, a tank on the roof
        const put = near(k, x, y, z, i); const g = 0.32, H = h - g - 0.16, w = 1.02, d = 0.56, n = max(4, round(H / 0.33)), s = H / n, F = z + d / 2; for (const a of [-0.45, -0.15, 0.15, 0.45]) put(a, 0, 0, 0.06, g, d * 0.9, '#dfe3de'); lit(k, x, y, z - 0.05, 0.5, g * 0.8, 0.3, LAMP, i); put(0, g, 0, w, H, d, '#f3f0e8');
        for (let q = 0; q < 6; q++) put((q - 2.5) * (w / 6), g, 0, w / 6 - 0.012, H, d + 0.04, ESTATE[q]);
        for (let f = 0; f < n; f++) { const Y = y + g + f * s; k.box(x, Y + s * 0.38, z, w - 0.03, s * 0.4, d + 0.055, '#6f8b98', i); k.box(x, Y - 0.015, z, w + 0.03, 0.035, d + 0.12, WHITE, i); for (let q = 0; q < 6; q++) if (k.rnd() < 0.36) pane(k, x + (q - 2.5) * (w / 6), Y + s * 0.4, F + 0.032, 0.11, s * 0.34, ROOM, i); }
        put(w / 2 - 0.08, g, -0.04, 0.22, H + 0.16, d * 0.6, '#e9ebe6'); put(0, h - 0.16, 0, w + 0.03, 0.06, d + 0.1, WHITE); tank(k, x - 0.25, y + h - 0.1, z, 0.12, 0.1, '#a9c4cc', i); k.lawn(x, y, z + 0.42, 1.04, 0.2, i); tree(k, x - 0.36, y, z + 0.44, 0.12, 0.55, 'round', LEAF[0], i); hedge(k, x + 0.12, y, z + 0.46, 0.6, 0.07, i);
      },
      (k, x, y, z, W, h, i) => {   // an office of the 1980s in mirror glass with cut corners
        const p = 0.6, H = h - p - 0.3, c = k.pick(GLASS), P = rect(x, z, 0.92, 0.92, 0.2), m = max(2, round(H / 1.1)); podium(k, x, y, z, 1.04, p, '#c3d0d4', i, LAMP); glaze(k, P, y + p, H, c, i);
        for (let q = 1; q <= m; q++) prism(k, grown(P, 0.02), y + p + (q * H) / m - 0.07, 0.07, q % 2 ? '#dfe8ea' : '#54707e', i); for (const j of [1, 2]) tube(k, [P[j][0], y + p, P[j][1]], [P[j][0], y + p + H, P[j][1]], 0.035, LAMP, i); for (const q of [-0.13, 0.13]) { k.box(x + q, y + p, z, 0.03, H, 0.96, WHITE, i); k.box(x, y + p, z + q, 0.96, H, 0.03, WHITE, i); }
        glaze(k, grown(P, -0.1), y + p + H, 0.3, '#b9d2dc', i, { top: '#8fa4ac' }); k.box(x + 0.1, y + h, z, 0.2, 0.1, 0.3, '#8fa4ac', i); if (h > 7) k.mast(x - 0.15, y + h, z, 0.7, i);
      },
    ],
    round: [
      (k, x, y, z, W, h, i) => {   // 25+: public housing with three wings like a Y
        k.lawn(x, y, z, W, 1.08, i); const c0 = Math.floor(k.rnd() * 6); row(x, W, 1.2, (X, u, q, m) => {
          const H = h * (m > 1 ? [0.92, 1, 0.84][q % 3] : 1), T = H - 0.2, n = round(T / 0.36), a = ESTATE[(c0 + q) % 6], b = ESTATE[(c0 + q + 2) % 6], e = q % 2 ? 3.1416 : 0, o = [X, z + (q % 2 ? 0.1 : -0.1)];
          for (let j = 0; j < 3; j++) { const t = e + (j * TAU) / 3, L = 0.58, R = (w, u0, u1) => turned([[o[0] - w / 2, o[1] + u1], [o[0] + w / 2, o[1] + u1], [o[0] + w / 2, o[1] + u0], [o[0] - w / 2, o[1] + u0]], o, t), l = j ? 0.62 : L; glaze(k, R(0.36, 0, l), y, T, '#f3f1ea', i); prism(k, R(0.13, l - 0.1, l + 0.03), y, T + 0.08, j % 2 ? a : b, i); for (let f = 1; f < n; f++) prism(k, R(0.41, 0.16, l - 0.04), y + (f * T) / n, 0.045, f % 4 ? WHITE : a, i, { open: true }); }
          prism(k, turned(rect(o[0], o[1], 0.36, 0.36), o, 0.785), y, T + 0.2, '#dfe5e4', i); lit(k, o[0], y + T + 0.06, o[1], 0.4, 0.08, 0.1, LAMP, i); });
        for (let q = 0; q < W * 2.4; q++) k.greenTree(x + (k.rnd() - 0.5) * (W - 0.2), y, z + 0.46, 0.45 + k.rnd() * 0.2);
      },
    ],
    twin: [
      (k, x, y, z, W, h, i) => {   // 50+: an estate of the 1970s: two square towers around open wells
        const w = min(W * 0.47, 1.5), o = W / 2 - w / 2, c = Math.floor(k.rnd() * 6); k.lawn(x, y, z, W, 1.08, i); for (const s of LR) { const X = x + s * o, H = h * (s < 0 ? 1 : 0.84), n = round(H / 0.4), u = H / n, a = ESTATE[(c + (s > 0 ? 3 : 0)) % 6], m = max(2, round(w / 0.24)); k.box(X, y, z, w - 0.06, H - 0.1, 0.94, '#7f98a4', i); for (let q = 0; q <= m; q++) k.box(X + (q / m - 0.5) * (w - 0.04), y, z, 0.045, H - 0.06, 1.0, '#eeece4', i); for (const q of [-0.3, 0, 0.3]) k.box(X, y, z + q, w, H - 0.06, 0.05, '#eeece4', i);
          for (let f = 0; f <= n; f++) k.box(X, y + f * u - 0.02 + (f ? 0 : 0.02), z, w + 0.03, f === n ? 0.05 : 0.12, 1.05, f % 5 === 2 ? a : f === n ? '#cfd6d2' : '#f8f6f0', i); for (let q = 0; q < n * 1.4; q++) { const Y = y + (Math.floor(k.rnd() * n) + 0.35) * u; if (q % 3) pane(k, X + ((Math.floor(k.rnd() * m) + 0.5) / m - 0.5) * (w - 0.04), Y, z + 0.476, w / m * 0.7, u * 0.5, ROOM, i); else side(k, X + w / 2 - 0.022, Y, z + k.pick([-0.15, 0.15]), 0.2, u * 0.5, ROOM, i); }
          k.box(X, y + H, z, w * 0.42, 0.08, 0.4, '#3f5660', i); k.box(X - w * 0.2, y + H, z - 0.2, 0.2, 0.22, 0.24, a, i); }
        k.box(x, y, z + 0.1, max(0.1, W - 2 * w + 0.2), 0.9, 0.5, '#dfe3de', i);
      },
    ],
    cocoon: [
      (k, x, y, z, W, h, i) => {   // 100+: a glass tower folded like paper
        const p = 0.65, H = h - p - 0.35, m = max(4, round(H / 1.5)), a = W / 2 - 0.02, b = 0.52; podium(k, x, y, z, W, p, '#c6d3d7', i, LAMP);
        const ring = (j) => { const c = [0.05, 0.3][j % 2], e = min(c, a * 0.6), s = 1 - 0.14 * (j / m); return rect(x, z, a * 2 * s, b * 2 * s, e * s); }; for (let j = 0; j < m; j++) { const Y = y + p + (j * H) / m; glaze(k, ring(j), Y, H / m, GLASS[(j * 3) % 4], i, { to: ring(j + 1), open: j < m - 1 }); const A = ring(j), B = ring(j + 1); A.forEach(([u, v], q) => tube(k, [u, Y, v], [B[q][0], Y + H / m, B[q][1]], 0.028, '#e4f3fa', i)); prism(k, grown(B, 0.02), Y + H / m - 0.05, 0.05, WHITE, i, { open: true }); }
        const T = ring(m), Y = y + p + H; T.forEach(([u, v], q) => { const [c, d] = T[(q + 1) % 8]; k.glow([u, Y, v], [c, Y, d], [c, Y + 0.28, d], [u, Y + 0.28, v], LAMP, i); }); prism(k, grown(T, 0.02), Y + 0.28, 0.07, WHITE, i, { top: '#a9bcc4' }); k.beacon(x, y + h + 0.1, z);
      },
    ],
    garden: [
      (k, x, y, z, W, h, i) => {   // a sitting-out area between the houses: chess tables under a banyan
        const put = near(k, x, y, z, i); k.lawn(x, y, z, 1.06, 1.06, i); put(0, 0, 0.1, 0.92, 0.025, 0.72, '#dfcfc4'); for (const a of [-0.3, 0, 0.3]) put(a, 0.025, 0.1, 0.012, 0.003, 0.72, '#c3b0a4'); banyanTree(k, x + 0.2, y, z - 0.24, 0.42, 1, i, LEAF[0]); for (const [a, b] of [[-0.24, 0.26], [0.2, 0.28]]) { k.rounded(x + a, y + 0.02, z + b, 0.13, 0.1, 0.1, () => 1, '#eef0ea', i, 1, 8); stools(k, x + a, y + 0.02, z + b, i, '#a9b8b4', '#a9b8b4'); }
        tree(k, x - 0.32, y, z - 0.36, 0.17, 0.85, 'round', LEAF[1], i);
      },
    ],
    pond: [
      (k, x, y, z, W, h, i) => {   // a stream in the hills: a small fall between rocks
        k.lawn(x, y, z, 1.1, 1.1, i); for (const [w, t, c] of [[0.9, 0.14, '#8d9a96'], [0.66, 0.3, '#9ba6a0'], [0.4, 0.46, '#86938f']]) k.box(x + 0.02, y, z - 0.5 + 0.16 * (1 + (0.46 - t) * 3) / 2, w, t, 0.16 * (1 + (0.46 - t) * 3), c, i); const f = (a, Y, Z, H) => k.pool([x + a - 0.07, y + Y, z + Z], [x + a + 0.07, y + Y, z + Z], [x + a + 0.07, y + Y + H, z + Z - 0.01], [x + a - 0.07, y + Y + H, z + Z - 0.01], '#ffffff', i); f(0.02, 0.3, -0.33, 0.17); f(0.02, 0.14, -0.25, 0.17); f(0.02, 0.02, -0.17, 0.13);
        k.pond(x, y, z + 0.12, 0.34, 0.24, i); for (let j = 0; j < 9; j++) { const a = j * 0.7 + 0.4; rock(k, x + cos(a) * 0.4, y, z + 0.12 + sin(a) * 0.31, 0.05 + (j % 3) * 0.025, i, ['#a9b0ac', '#8d9697', '#c3c6bd'][j % 3]); } for (const [a, b, r, t] of [[-0.4, -0.36, 0.24, 1.2], [0.42, -0.3, 0.22, 1.05], [-0.42, 0.36, 0.16, 0.75]]) tree(k, x + a, y, z + b, r, t, 'round', k.pick(LEAF), i); path(k, x + 0.42, y, z + 0.3, 0.16, 0.5, i, '#cfd0c4'); k.bench(x + 0.28, y, z + 0.47, i);
      },
    ],
    tree: [
      (k, x, y, z, W, h, i) => {   // a banyan that grows on an old stone wall, its roots over the stones
        k.lawn(x, y, z, 1, 1, i); k.box(x, y, z - 0.16, 0.92, 0.36, 0.3, '#9aa39e', i); for (let j = 0; j < 9; j++) k.box(x - 0.4 + (j % 5) * 0.2 + (j > 4 ? 0.1 : 0), y + (j > 4 ? 0.2 : 0.04), z - 0.005, 0.15, 0.11, 0.02, j % 2 ? '#b3bab2' : '#87918d', i); banyanTree(k, x, y + 0.36, z - 0.16, 0.44, 0.95, i, LEAF[0]); for (const [a, b] of [[-0.2, -0.3], [-0.08, -0.04], [0.06, 0.1], [0.2, 0.34]]) k.beam([x + a * 0.5, y + 0.4, z - 0.02], [x + b, y, z + 0.03], 0.035, '#7a6350', i); k.bench(x + 0.24, y, z + 0.28, i);
      },
    ],
    meadow: [
      (k, x, y, z, W, h, i) => {   // a harbour promenade: a red running track, a boardwalk, trees in planters
        k.lawn(x, y, z, W + 0.06, 1.1, i); k.box(x, y, z + 0.3, W + 0.06, 0.028, 0.2, '#c0705e', i); k.box(x, y, z + 0.3, W + 0.06, 0.031, 0.012, WHITE, i); k.box(x, y, z + 0.47, W + 0.06, 0.035, 0.12, '#c2a684', i); row(x, W, 1.15, (Q, w, q) => { k.rounded(Q, y, z - 0.2, 0.05, 0.4, 0.28, () => 1, '#dfe3dc', i, 1, 14); k.rounded(Q, y + 0.03, z - 0.2, 0.05, 0.36, 0.24, () => 1, '#7ab565', i, 1, 14); if (q % 3 !== 1) bauhinia(k, Q, y + 0.06, z - 0.2, i); else { palm(k, Q - 0.14, y, z - 0.24, 1.3, i); palm(k, Q + 0.14, y, z - 0.16, 1.05, i); } k.bench(Q, y, z + 0.13, i); });
      },
    ],
    corner: [
      (k, x, y, z) => { k.lawn(x, y, z, 1.2, 1.2); k.box(x, y, z, 0.96, 0.025, 0.96, '#c9cfcd'); k.box(x - 0.12, y, z - 0.26, 0.56, 0.42, 0.26, '#2f8560'); lit(k, x - 0.12, y + 0.18, z - 0.13, 0.48, 0.16, 0.02, '#fff0cf'); k.solid([x - 0.5, y + 0.4, z + 0.12], [x + 0.28, y + 0.4, z + 0.12], [x + 0.28, y + 0.52, z - 0.4], [x - 0.5, y + 0.52, z - 0.4], '#3f9a70'); for (const [a, b] of [[-0.26, 0.24], [0.1, 0.3], [0.38, 0.04]]) stools(k, x + a, y + 0.025, z + b, undefined, '#c8402f', '#e9ece8'); tree(k, x + 0.42, y, z - 0.4, 0.2, 0.95, 'round', LEAF[0]); },   // a dai pai dong, the green street kitchen
      null,
    ],
  },
  kerb: {   // slim silver lamps, railings and neon boards, banyans and orchid trees, black kites in the sky
    light: '#e2efff', skip: [26.3], birds: '#4a423c',
    lamp(k, x, y, z) { k.box(x, y, z, 0.035, 1.05, 0.035, '#a9b8be'); k.beam([x, y + 1.02, z], [x, y + 1.08, z + 0.2], 0.026, '#a9b8be'); lit(k, x, y + 1.05, z + 0.22, 0.06, 0.03, 0.14, '#f2f9ff'); },
    tree(k, x, y, z, s = 1) { if (k.rnd() < 0.3) bauhinia(k, x, y, z, undefined, 0.8 * s); else tree(k, x, y, z, 0.24 * s, (0.9 + k.rnd() * 0.2) * s, 'round', k.pick(LEAF), undefined, 0.42); },
    side(k, x, y, a, b, m) { k.box(x, y + 0.19, (a + b) / 2, 0.018, 0.018, b - a, '#8fa8a4'); k.box(x, y + 0.1, (a + b) / 2, 0.014, 0.014, b - a, '#8fa8a4'); for (let z = a; z < b + 0.1; z += 0.5) k.box(x, y, z, 0.018, 0.2, 0.018, '#8fa8a4'); for (const t of [0.3, 0.72]) { const z = a + (b - a) * t; k.box(x, y, z, 0.035, 1.55, 0.035, '#7d8a90'); neon(k, x, y + 0.72, z, 0.8, undefined, (m + (t > 0.5 ? 3 : 0)) % 8); } },
    quay: [(k, x, y, z) => { k.bench(x - 0.25, y, z); k.flowers(x + 0.3, y, z, 0.4, 0.3); }, (k, x, y, z) => { parasol(k, x - 0.2, y, z, WHITE); parasol(k, x + 0.25, y, z, '#4f9fc0'); }, (k, x, y, z) => pavilion(k, x, y, z, 0.6, 0.5, 0.55, '#4a7f86', '#dfe6e4')],
  },
  terrain: [['hill', -10, -4, 10, 4], ['hill', 13, -4, 10, 5]],
  block: { size: [-37, 60, -38, 36] },
  tells: {     // what each model and its other versions are, for the person who walks past
    tree: ['Orchid tree', 'A banyan that grows on an old stone wall|Its roots over the stones'],
    meadow: ['A trail through the country park|Stone steps, a brook, orchid trees', 'A harbour promenade|A red running track, a boardwalk, trees in planters'],
    house: ['Tong lau|Two narrow tong lau side by side, one a little lower', 'A village house of the New Territories|Three tiled floors, a roof terrace, a walled yard', 'A stilt house of Tai O over the water|With a small boat'],
    garden: ['The ball court of an estate in bright paint|A slide, a banyan', 'A sitting-out area between the houses|Chess tables under a banyan'],
    shop: ['Corner tong lau|A round corner, long bands of window, neon boards', 'A big composite building of the 1960s|Every family closed its balcony in its own way', 'The market street|A tall old tong lau with stalls and red lamps in front'],
    pond: ['A lotus pond with a timber pavilion|A red bridge and rocks', 'A stream in the hills|A small fall between rocks'],
    office: ['Pencil tower|One flat on each floor, bay windows, pale mosaic tiles', 'Public housing in the soft colours of the rainbow|Open corridors, a tank on the roof', 'An office of the 1980s in mirror glass with cut corners'],
    round: ['Cross-shaped flats|Private flats on a cross-shaped plan, a podium garden', 'Public housing with three wings like a Y'],
    twin: ['Harbour flats|Two harbour towers with round glass corners, joined by a sky garden', 'An estate of the 1970s|Two square towers around open wells'],
    cocoon: ['Dragon gate flats|A waving slab of flats, its opening is left for the dragon from the hills', 'A glass tower folded like paper'],
    sky: ['Stepped supertall|Four glass shafts that stop one after another, a garden on every step'],
  },
  secrets: [   // stories about the city, for the person who walks there
    { kind: 'gem', sign: 'Star Ferry', title: 'Ships named after stars', text: 'The green and white ferries have crossed the harbour since 1888. When the fare went up in 1966, one man stopped eating in protest, and his arrest led to riots.', link: 'https://en.wikipedia.org/wiki/Star_Ferry' },
    { kind: 'shop', sign: 'Milk tea', title: 'Tea in a silk stocking', text: 'The cotton bag for the tea turns brown and looks like a silk stocking. Strong tea, creamy milk from the can: the city drinks about 2.5 million cups of it a day.', link: 'https://en.wikipedia.org/wiki/Hong_Kong-style_milk_tea' },
    { kind: 'gem', sign: 'Peak Tram', title: 'Seats for the governor', text: 'The tram has climbed the Peak since 1888. Until 1949 the first two seats were kept free for the governor.', link: 'https://en.wikipedia.org/wiki/Peak_Tram' },
    { kind: 'gem', sign: 'Ding ding', title: 'Two rings of the bell', text: 'The trams have run since 1904, and people call them ding ding, after their bell. No other city runs so many trams with two floors.', link: 'https://en.wikipedia.org/wiki/Hong_Kong_Tramways' },
    { kind: 'plaque', sign: 'Walled City', title: '33,000 people, no law', text: 'In 1987 about 33,000 people lived here on less than three hectares, in more than 300 houses that leaned on each other. No government really ruled it. Today it is a quiet park.', link: 'https://en.wikipedia.org/wiki/Kowloon_Walled_City' },
    { kind: 'gem', sign: 'Bruce Lee', title: 'First the cha-cha', text: 'Before he was a star of kung fu, Bruce Lee won the cha-cha championship of Hong Kong in 1958. He was born in San Francisco, but he grew up here.', link: 'https://en.wikipedia.org/wiki/Bruce_Lee' },
    { kind: 'lantern', sign: 'Cheung Chau', title: 'A tower of buns', text: 'On the island of Cheung Chau people race up a tower covered with buns. Legend says that the festival began when a plague ended. Children in costume seem to float over the crowd.', link: 'https://en.wikipedia.org/wiki/Cheung_Chau_Bun_Festival' },
    { kind: 'plaque', sign: 'Stephen and Stitt', title: 'A lion with scars', text: 'Two bronze lions guard the HSBC bank. Their names are Stephen and Stitt. Stephen still has the marks of the battle of 1941.', link: 'https://en.wikipedia.org/wiki/HSBC_Building_(Hong_Kong)' },
    { kind: 'lantern', sign: 'Wong Tai Sin', title: 'Shake until one falls', text: 'Make a wish and shake the bamboo cup until one stick falls out. Its number tells your fortune. At New Year people hurry to be the first with their incense.', link: 'https://en.wikipedia.org/wiki/Wong_Tai_Sin_Temple_(Hong_Kong)' },
    { kind: 'gem', sign: 'The Escalator', title: 'Down for work, up for home', text: 'More than 800 metres of moving stairs lead through the steep city. Until ten in the morning they run down, then they turn around and run up until midnight.', link: 'https://en.wikipedia.org/wiki/Central%E2%80%93Mid-Levels_escalator' },
    { kind: 'gem', sign: 'Lion Rock', title: 'The spirit of the rock', text: 'The rock looks like a lion lying down. After a TV series from the 1970s, people speak of the Lion Rock spirit: work hard, stand together, and never give up.', link: 'https://en.wikipedia.org/wiki/Lion_Rock' },
    { kind: 'plaque', sign: 'Clock Tower', title: 'All that is left', text: 'The tower from 1915 once belonged to the great railway station of Kowloon. The station is gone, but the clock still stands by the harbour.', link: 'https://en.wikipedia.org/wiki/Tsim_Sha_Tsui_Clock_Tower' },
  ],
  places: [
    { name: 'Peak Tower', is: 'A tower like a wok on the Peak, 396 metres above the sea', at: [1, 14, -25] }, { name: 'Bank of China Tower', is: 'Tower by I. M. Pei from 1990, some people see a knife in it', at: [-28.4, 18.2, -5.4] }, { name: 'International Commerce Centre', is: 'The tallest building in Hong Kong, 484 metres', at: [-29.4, 23.6, 28.4], find: 'sky100 Hong Kong Observation Deck' }, { name: 'Convention and Exhibition Centre', is: 'Its roof spreads like a bird, Hong Kong went back to China here in 1997', at: [43.2, 4.6, -1], find: 'Hong Kong Convention and Exhibition Centre' },
    { name: 'Clock Tower', is: 'All that is left of the old railway station, from 1915', at: [44.4, 7.4, 27.6], find: 'Former Kowloon-Canton Railway Clock Tower' }, { name: 'Tian Tan Buddha', is: 'Buddha of bronze from 1993, 34 metres high, 268 steps lead up', at: [54, 9, -27.6] }, { name: 'Man Mo Temple', is: 'Temple from 1847 for two gods, one of the pen and one of the sword', at: [-28.4, 3, -12.8], find: 'Man Mo Temple, Hollywood Road, Hong Kong' }],
  landmarks(k) {
    const { THREE, add, slab, std, box, block, beam, solid, wall, glow, beacon, rnd, pick, greenTree, parkMat, landMat, onMode, scene } = k;
    const green = std({ vertexColors: true }); onMode((mode, c) => green.color.set(c.hill));
    // land as a net of points whose height follows f(x, z); colours go from deep green to light grass
    const land = ([x0, x1, z0, z1], step, f) => { const nx = round((x1 - x0) / step), nz = round((z1 - z0) / step), pos = [], col = [], C = ['#4f8f4c', '#5f9f55', '#437f47', '#74ad60'].map((c) => new THREE.Color(c)), at = (a, b) => { const x = x0 + ((x1 - x0) * a) / nx, z = z0 + ((z1 - z0) * b) / nz; return [x, f(x, z), z]; };
      for (let a = 0; a < nx; a++) for (let b = 0; b < nz; b++) { const [p, q, r, s] = [at(a, b), at(a, b + 1), at(a + 1, b + 1), at(a + 1, b)]; for (const t of (a + b) % 2 ? [[p, q, r], [p, r, s]] : [[p, q, s], [q, r, s]]) { if (max(t[0][1], t[1][1], t[2][1]) < 0.02) continue; const c = C[(a * 7 + b * 5 + (t[1] === q ? 1 : 2)) % 4]; for (const v of t) { pos.push(...v); col.push(c.r, c.g, c.b); } } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); add(g, green).castShadow = true; };
    add(slab(8.4, 33, 2, 0.04), parkMat, -28.3, 0, 0.6); add(slab(8, 33, 2, 0.04), parkMat, 28.2, 0, 0.6);

    // tram rails
    for (const o of [3.87, 4.13]) { const q = Array.from({ length: 32 }, (_, n) => { const c = n >> 3, a = (c + (n % 8) / 7) * 1.5708; return [[18.7, -18.7, -18.7, 18.7][c] + cos(a) * o, 0.05, (c < 2 ? 11.7 : -11.7) + sin(a) * o]; }); q.forEach((p, n) => beam(p, q[(n + 1) % 32], 0.035, '#aeb8bd')); }

    // Two IFC and its smaller sister: slim shafts that step in near the top, a crown of claws
    const ifc = (X, Z, w, H) => { const T = [[0, 0.5, 1], [0.5, 0.7, 0.94], [0.7, 0.83, 0.86], [0.83, 0.915, 0.76], [0.915, 0.955, 0.64]], plan = (q, e = 0) => rect(X, Z, w * q + e, w * q + e, w * q * 0.17);
      for (const [a, b, q] of T) { const y = 0.05 + a * H, h = (b - a) * H; glaze(k, plan(q), y, h, '#9dbccd', -1, { top: '#cfd9dc' }); for (let j = -3; j <= 3; j++) for (const s of LR) { const u = j * w * q * 0.105; box(X + u, y, Z + s * w * q / 2, 0.055, h + 0.14, 0.09, WHITE); box(X + s * w * q / 2, y, Z + u, 0.09, h + 0.14, 0.055, WHITE); } prism(k, plan(q, 0.1), y + h - 0.06, 0.1, WHITE, -1, { top: '#cfd9dc' }); }
      const y = 0.05 + 0.955 * H, r = w * 0.31, h = 0.047 * H; for (let s = 0; s < 4; s++) for (let j = -3; j <= 3; j++) { const u = (j / 3) * r * 0.86, p = (o, v) => { const [a, b] = spin(u * (1 - v * 0.12), o, s); return [X + a, y + v * h, Z + b]; }; tube(k, p(r, -0.4), p(r * 0.98, 0.45), 0.06); tube(k, p(r * 0.98, 0.45), p(r * 0.74, 1 - abs(j) * 0.05), 0.055); }
      lit(k, X, y, Z, w * 0.42, h * 0.5, w * 0.42, LAMP); beacon(X, y + h + 0.15, Z); };
    block(-28.4, 0.04, 10.2, 7, 1.2, 9.6, '#cddade'); box(-28.4, 1.24, 10.2, 7.15, 0.08, 9.75, WHITE); box(-28.4, 1.3, 10.2, 6.6, 0.05, 9.2, '#7fb070'); ifc(-28.8, 12.2, 3.15, 19.4); ifc(-27.6, 7.4, 2.3, 10.2);
    for (const [a, b] of [[-31, 8.6], [-25.7, 10.4], [-25.6, 13.6]]) greenTree(a, 1.32, b, 0.9);

    // the HSBC building: three slabs of different height hung from steel masts, an open square below
    { const X = -28.4, Z = 1, H = 8.6, w = 3.7, D = 0.86, S = '#8f9ca3', L = '#b9c4c8', G = '#6f8c9c', zones = [0.25, 0.455, 0.636, 0.795, 0.93]; box(X, 0.03, Z + 0.2, 7, 0.06, 4.6, '#d3d8d6');
      for (const [o, t] of [[1, 0.8], [0, 1], [-1, 0.64]]) { const z = Z + o * D, T = H * t; block(X, 0.75, z, w - 0.5, T - 0.75, D - 0.08, G, -1); for (let y = 0.95; y < T; y += 0.29) box(X, y, z, w - 0.42, 0.05, D - 0.02, L); for (const s of LR) block(X + s * (w / 2 + 0.05), 0.4, z, 0.42, T * 0.94, D * 0.62, '#a9b6bb');
        box(X, T, z, w - 0.6, 0.12, D - 0.1, S); for (const m of LR) for (const e of LR) for (const q of [-0.13, 0.13]) box(X + m * 1 + q, 0.06, z + e * D * 0.4, 0.085, T + 0.35, 0.085, S); }
      for (const [z, t] of [[Z + D * 1.5, 0.8], [Z - D * 1.5, 0.64]]) for (const v of zones) if (v <= t) { const y = v * H, f = z + Math.sign(z - Z) * 0.05, e = 0.34; for (const m of LR) { for (const u of [X, X + m * (w / 2 - 0.08)]) tube(k, [X + m, y + e, f], [u, y - 0.1, f], 0.12, '#c3d3da'); for (const q of [-0.13, 0.13]) box(X + m + q, 0.06, f, 0.1, min(t * H + 0.4, 9), 0.1, L); } beam([X - w / 2 + 0.1, y - 0.1, f], [X + w / 2 - 0.1, y - 0.1, f], 0.09, L); }
      for (const s of LR) { box(X + s * 0.9, H, Z, 0.12, 0.7, 0.12, S); beam([X + s * 0.4, H + 0.6, Z], [X + s * 1.7, H + 0.78, Z], 0.09, S); } beam([X, H, Z], [X, H + 0.95, Z], 0.06, STEEL); lit(k, X, 0.55, Z, w * 0.7, 0.18, 2.3, '#e9f4fa'); }

    // Bank of China Tower: a square cut by its diagonals into four shafts of glass, each one stops at another height
    { const X = -28.4, Z = -5.4, a = 1.36, y0 = 0.75, M = 2.42, C = [X, Z], Q = [[X - a, Z + a], [X + a, Z + a], [X + a, Z - a], [X - a, Z - a]], top = [2, 3, 5, 4], at = ([x, z], m) => [x, y0 + m * M, z], glass = ['#7fa6bd', '#9cc0d0', '#7299b2', '#8bb0c4'], L = '#f2f8fa', uv = (w, h) => [0, 0, round(w / 0.34) * 2 / 16, round(h / 0.4) * 2 / 16];
      box(X, 0.03, Z, 5.4, 0.1, 4.6, '#d3d8d6'); block(X, 0.1, Z, 3.1, 0.7, 3.1, '#c3c8c4'); box(X, 0.76, Z, 3.2, 0.06, 3.2, '#e2e5e1');
      const line = (p, m, q, n, t = 0.075) => tube(k, at(p, m), at(q, n), t, L, -1), out = (p) => [X + (p[0] - X) * 1.012, Z + (p[1] - Z) * 1.012];
      Q.forEach((A, j) => { const B = Q[(j + 1) % 4], h = top[j], g = top[(j + 1) % 4]; wall(at(A, 0), at(B, 0), at(B, h), at(A, h), glass[j], -1, uv(2 * a, h * M)); solid(at(A, h), at(B, h), at(C, h + 1), at(C, h + 1), '#b9d6e2'); line(A, h, C, h + 1); line(B, h, C, h + 1); line(out(A), h, out(B), h);
        for (let m = 0; m < h; m++) { line(out(A), m, out(B), m + 1); line(out(B), m, out(A), m + 1); }
        const lo = min(h, g), hi = max(h, g); for (let m = lo; m < hi; m++) { if (h > g) wall(at(B, m), at(C, m + 1), at(C, m + 2), at(B, m + 1), glass[j], -1, uv(a * 1.4, M)); else wall(at(C, m + 1), at(B, m), at(B, m + 1), at(C, m + 2), glass[(j + 1) % 4], -1, uv(a * 1.4, M)); line(B, m, C, m + 2, 0.06); } line(out(B), 0, out(B), hi); });
      line(C, 3, C, 6); for (const s of LR) { const x = X + s * 0.3; beam([x, y0 + 5.7 * M, Z - 0.32], [x, y0 + 6 * M + 1.5, Z - 0.32], 0.08, STEEL); beam([x, y0 + 6 * M + 1.5, Z - 0.32], [x, y0 + 6 * M + 2.5, Z - 0.32], 0.045, STEEL); beacon(x, y0 + 6 * M + 2.6, Z - 0.32); } for (const u of [-3, 3]) greenTree(X + u, 0.05, Z + 1.6, 1.1); }

    // Man Mo Temple: grey brick and granite under green tiles
    { const X = -28.4, Z = -12.8; box(X, 0.03, Z, 7, 0.12, 5.6, STONE); for (const [u, v, w, d, h, r] of [[-0.8, 1.2, 3.4, 1.7, 1.35, 0.7], [-0.8, -1.3, 3.4, 2, 1.55, 0.8], [2.1, 0.9, 1.9, 1.6, 1.2, 0.55]]) { box(X + u, 0.15, Z + v, w, h, d * 0.84, '#93a0a2'); box(X + u, 0.15, Z + v, w + 0.03, 0.22, d * 0.86, STONE); temple(k, X + u, 0.15 + h, Z + v, w + 0.2, d + 0.25, r, -1); const f = Z + v + d * 0.42; pane(k, X + u, 0.17, f + 0.02, w * 0.24, h * 0.78, '#a8392c'); box(X + u, 0.15 + h * 0.8, f + 0.02, w * 0.4, 0.13, 0.05, '#2f5a4c'); for (const s of LR) { box(X + u + s * w * 0.2, 0.15, f + 0.12, 0.1, h, 0.1, STONE); pane(k, X + u + s * w * 0.35, 0.55, f + 0.02, w * 0.12, h * 0.3, '#d8b474'); } }
      box(X - 0.8, 0.15, Z - 0.05, 2.6, 1.1, 0.9, '#93a0a2'); gable(k, X - 0.8, 1.25, Z - 0.05, 0.9, 2.6, 0.5, '#4a8a70', '#93a0a2', -1, true); lathe(k, X - 0.8, 0.15, Z + 2.5, [[0.16, 0], [0.09, 0.12], [0.2, 0.2], [0.2, 0.34], [0.1, 0.36]], '#a88a4c', -1, 10); for (const u of [-3.3, 3.4]) banyanTree(k, X + u, 0.05, Z + 2, 0.75, 1.7, -1, LEAF[0]); }

    // the Peak: steep green hills, the Peak Tower in the gap and flats that climb the lower slopes
    const bump = (x, c, w) => Math.exp(-(((x - c) / w) ** 2)), gap = [1, -25, 9.3], ground = (x, z) => { const c = (z + 27.6) / 9.4, s = max(0, 1 - c * c) ** 1.25, e = max(0, min(1, (31.4 - x) / 5, (x + 36.2) / 5)), y = (13 * bump(x, -12, 8) + 8.5 * bump(x, 1, 6.5) + 11 * bump(x, 12.5, 6.5) + 7 * bump(x, 23.5, 5.5) + 6 * bump(x, -26.5, 6) + 0.6 * sin(x * 0.9 + z * 0.6) + 0.45 * sin(x * 0.43 - z * 1.1)) * s * e, d = hypot((x - gap[0]) / 3.4, (z - gap[1]) / 1.9), m = max(0, min(1, (1.7 - d) / 0.7)); return max(0, y + (gap[2] - y) * m); };
    land([-36.6, 31.6, -37.4, -18], 1.05, ground);
    { const [X, Z, Y] = gap, G = '#d9e1e3', y0 = Y + 2.1, a = 3.1, N = 14; for (const [w, h, d, y] of [[3.4, 0.7, 2.4, 0], [3, 0.7, 2.1, 0.7]]) { block(X, Y - 0.6 + (y ? 0.6 + y : 0), Z, w, y ? h : h + 0.6, d, '#a9c6d0'); box(X, Y + y + h - 0.05, Z, w + 0.14, 0.09, d + 0.14, WHITE); } for (const s of LR) box(X + s * 1.15, Y, Z, 0.5, 2.75, 1.5, G); block(X, Y + 1.4, Z, 1.1, 1, 1.2, '#8fb0be');
      const low = (u) => y0 + 1.15 * u * u, high = (u) => y0 + 1.3 + 0.12 * u * u, hz = (u) => 1.05 - 0.22 * u * u; for (let j = 0; j < N; j++) { const u = -1 + (2 * j) / N, v = u + 2 / N, p = (t, y, s) => [X + t * a, y, Z + s * hz(t)]; for (const s of [1, -1]) { const [A, B] = s > 0 ? [u, v] : [v, u], m = (t) => low(t) + (high(t) - low(t)) * 0.52, n = (t) => low(t) + (high(t) - low(t)) * 0.84; solid(p(A, low(A), s), p(B, low(B), s), p(B, m(B), s), p(A, m(A), s), G); glow(p(A, m(A), s), p(B, m(B), s), p(B, n(B), s), p(A, n(A), s), '#8fc0d4'); solid(p(A, n(A), s), p(B, n(B), s), p(B, high(B), s), p(A, high(A), s), G); }
        solid(p(u, low(u), -1), p(v, low(v), -1), p(v, low(v), 1), p(u, low(u), 1), '#b9c6ca'); solid(p(u, high(u), 1), p(v, high(v), 1), p(v, high(v), -1), p(u, high(u), -1), '#c9d2d0'); for (const s of LR) tube(k, p(u, high(u) + 0.1, s), p(v, high(v) + 0.1, s), 0.035); } box(X, high(0), Z, 1.6, 0.35, 0.8, G); }
    { const at = (t) => { const x = -6.6 + 6.4 * t, z = -18.4 - 5.5 * t; return [x, max(0.1, ground(x, z)) + 0.28, z]; }, n = 14; for (let j = 0; j < n; j++) { const p = at(j / n), q = at((j + 1) / n); beam(p, q, 0.34, '#b9c2c0'); for (const s of [-0.1, 0.1]) beam([p[0] + s, p[1] + 0.18, p[2]], [q[0] + s, q[1] + 0.18, q[2]], 0.035, '#5f6a6e'); }   // the Peak Tram on its steep track
      const p = at(0.5), q = at(0.66), up = (v, o) => [v[0], v[1] + o, v[2]]; beam(up(p, 0.46), up(q, 0.46), 0.46, '#1f6b48'); beam(up(p, 0.56), up(q, 0.56), 0.475, '#cfe3e6'); beam(up(p, 0.72), up(q, 0.72), 0.44, '#1f6b48'); block(-7, 0, -18.3, 1.8, 0.8, 1.2, '#dfe5e2'); box(-7, 0.8, -18.3, 1.95, 0.08, 1.35, '#3f8468'); }
    const slim = (x, y, z, w, d, h) => { const c = pick(MOSAIC), t = pick(['#8fa9b6', '#b09a90', '#93a898', '#c3ccc8']), b = y > 0 ? 2.4 : 0; block(x, y - b, z, w, h + b, d, c); box(x, y - b, z, w * 0.3, h + b + 0.2, d + 0.06, t); for (const s of LR) box(x + s * w * 0.36, y - b, z, 0.1, h + b - 0.04, d + 0.1, WHITE); box(x, y + h, z, w + 0.08, 0.07, d + 0.08, WHITE); box(x, y + h, z, w * 0.5, 0.3, d * 0.5, t); };
    const homes = []; for (let r = 0; r < 2; r++) for (let j = 0; j < 27; j++) { const x = -32.6 + j * 2.35 + r * 1.1, z = -18.9 - r * 1.75 - rnd() * 0.4; if (x > 29.5 || rnd() < 0.14 || (x > -8.6 && x < -2.2)) continue; const h = (2.2 + rnd() * 3.2) * (abs(x - 1) < 6 ? 0.62 : 1); slim(x, ground(x, z), z, 0.75 + rnd() * 0.4, 0.75 + rnd() * 0.3, h); homes.push([x, z]); }
    k.wild = { ground, homes };   // for the trees

    // old streets on the left edge
    for (let j = 0; j < 18; j++) { const z = -15.4 + j * 1.86, h = 1.1 + rnd() * 1.5; if (rnd() < 0.12) continue; if (j % 3) tong(k, -34.7, 0, z, 1.5, h, 1.5, max(2, round(h / 0.42)), -1); else slim(-34.7, 0, z, 1.1, 1.1, h + 1.6); }

    // the Blue House and its neighbours in Wan Chai
    { const X = 28.2, Z = -11.6; box(X, 0.03, Z, 7, 0.07, 4.4, '#cfd5d3'); const o = { trim: WHITE, rail: '#e6eef0' }; for (let j = 0; j < 4; j++) tong(k, X - 1.8 + j * 1.05, 0.08, Z, 1.04, 2.5, 2, 3, -1, { ...o, col: '#3f86c4', sides: j === 0 || j === 3 }); tong(k, X + 2.55, 0.08, Z, 1.05, 2.1, 1.9, 3, -1, { ...o, col: '#e6c050' }); tong(k, X - 2.95, 0.08, Z - 0.1, 1.05, 1.9, 1.8, 2, -1, { ...o, col: '#e0905c' }); box(X - 0.2, 2.56, Z - 0.3, 3.6, 0.1, 1, '#a9b8bc'); }

    // a park with a football pitch
    { const X = 28.2, Z = -3.6; court(k, X, 0.05, Z, 5.4, 3.4, '#5f9f86', -1, false); for (const s of LR) { for (const e of [-0.4, 0.4]) box(X + s * 2.55, 0.05, Z + e, 0.05, 0.42, 0.05, WHITE); box(X + s * 2.55, 0.45, Z, 0.05, 0.05, 0.85, WHITE); } }

    // the Observation Wheel at the harbour
    { const C = new THREE.Vector3(28.2, 4.35, 8.4), n = new THREE.Vector3(0.5, 0, 0.866), u = new THREE.Vector3(0.866, 0, -0.5), R = 3.55, K = 28, at = (j, r, s = 0) => { const a = (j / K) * TAU; return C.clone().addScaledVector(u, cos(a) * r).addScaledVector(n, s).add(new THREE.Vector3(0, sin(a) * r, 0)); }, steel = std({ color: WHITE }); onMode((mode, c) => { steel.emissive.set(c.wheel); steel.emissiveIntensity = 0.7; });
      const L = [], S = (list, t) => { const o = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), steel, list.length), d = new THREE.Object3D(); list.forEach(([a, b], j) => { d.position.copy(a).lerp(b, 0.5); d.lookAt(b); d.scale.set(t, t, a.distanceTo(b) + t * 0.5); d.updateMatrix(); o.setMatrixAt(j, d.matrix); }); o.castShadow = true; o.frustumCulled = false; scene.add(o); }, W = [];
      for (let j = 0; j < K; j++) { for (const s of [-0.2, 0.2]) { L.push([at(j, R, s), at(j + 1, R, s)], [at(j, R - 0.32, s * 0.6), at(j + 1, R - 0.32, s * 0.6)]); W.push([at(j, 0.2, s * 2), at(j, R - 0.3, s * 0.6)]); } L.push([at(j, R, -0.2), at(j, R, 0.2)]); } S(L, 0.075); S(W, 0.03);
      const pod = new THREE.InstancedMesh(new THREE.SphereGeometry(0.17, 8, 6), std({ color: '#cfe4ee', emissive: '#bfe0ff' }), K), M = new THREE.Matrix4(); onMode((mode) => (pod.material.emissiveIntensity = mode === 'night' ? 0.75 : 0)); for (let j = 0; j < K; j++) pod.setMatrixAt(j, M.makeTranslation(...at(j, R + 0.22).toArray())); pod.frustumCulled = false; scene.add(pod);
      const p = (a, s, y) => C.clone().addScaledVector(u, a).addScaledVector(n, s).setY(y).toArray(); for (const s of LR) for (const a of [-1.7, 1.7]) beam(p(a, s * 1.05, 0.05), p(0, s * 0.45, C.y), 0.22, '#eef2f3'); beam(p(0, -0.6, C.y), p(0, 0.6, C.y), 0.42, '#dfe6e8'); box(C.x, 0.03, C.z, 6.4, 0.08, 5.6, '#d5dad8'); for (const [a, b, c] of [[-2.6, 2.3, '#4f9fc0'], [2.5, 2.2, '#5fae8c']]) { box(C.x + a, 0.1, C.z + b, 0.9, 0.5, 0.6, WHITE); hip(k, C.x + a, 0.6, C.z + b, 1.15, 0.85, 0.3, c, -1); } }

    // the Convention Centre on its own island: three silver roofs, spread like the wings of a sea bird
    { const X = 43, Z = -1.4, th = 0.42, cs = cos(th), sn = sin(th), P = (u, y, v) => [X + u * cs + v * sn, y, Z - u * sn + v * cs]; add(slab(16.5, 13.6, 5, 1.16), landMat, X, -1.2, Z); add(slab(15.6, 12.7, 4.6, 0.04), parkMat, X, -0.04, Z); const deck = add(slab(13.2, 9.8, 3, 0.05), std({ color: '#cdd5d5' }), X, 0, Z); deck.rotation.y = th * 0.6;
      const roof = (hw, y0, droop, zf, zb, sweep, arch) => { const N = 18, M = 5, f = (s) => zf - sweep * abs(s) ** 1.7, b = (s) => zb + sweep * 0.12 * s * s, at = (s, t, o = 0) => P(s * hw, y0 - droop * abs(s) ** 1.5 + arch * sin(3.1416 * (0.08 + 0.8 * t)) * (1 - 0.45 * abs(s)) - o, b(s) + (f(s) - b(s)) * t);
        for (let j = 0; j < N; j++) { const s = -1 + (2 * j) / N, e = s + 2 / N; for (let m = 0; m < M; m++) { const t = m / M, v = (m + 1) / M; solid(at(s, v), at(e, v), at(e, t), at(s, t), j % 2 ? '#e6ecee' : '#d9e2e5'); solid(at(s, t, 0.12), at(e, t, 0.12), at(e, v, 0.12), at(s, v, 0.12), '#aebcc2'); } solid(at(s, 1, 0.12), at(e, 1, 0.12), at(e, 1), at(s, 1), WHITE); solid(at(e, 0, 0.12), at(s, 0, 0.12), at(s, 0), at(e, 0), WHITE); }
        return (s, base) => { const g = at(s, 0.9, 0.12); return [[g[0], base, g[2]], g]; }; };
      const glassy = (edge, base, S) => { for (let j = 0; j < 14; j++) { const [a, b] = edge((-1 + j / 7) * S, base), [c, d] = edge((-1 + (j + 1) / 7) * S, base); wall(a, c, d, b, '#8fbccb', -1, [0, 0, 4 / 16, 4 / 16]); tube(k, a, b, 0.045); } };
      const bulk = (hw, y, h, z0, z1) => { const q = [P(-hw, y, z1), P(hw, y, z1), P(hw, y, z0), P(-hw, y, z0)]; glaze(k, q.map((v) => [v[0], v[2]]), y, h, '#a9c4ce', -1); };
      bulk(4.3, 0.05, 1.15, -3.5, 0.4); bulk(3, 1.2, 0.85, -3.1, 0.7); bulk(1.6, 2, 0.8, -2.6, 0.9);
      glassy(roof(6.3, 1.95, 0.85, 3.5, -4.1, 3.4, 0.35), 0.05, 0.8); glassy(roof(4.5, 2.75, 0.7, 3.9, -3.6, 3, 0.4), 1.9, 0.72); glassy(roof(2.5, 3.5, 0.45, 4.5, -3, 2.6, 0.5), 2.6, 0.7); }

    // West Kowloon: the ICC, tall and tapering, with cut corners and glass that flares out at its feet
    { const X = -29.4, Z = 28.4, H = 22.7, w = 3.5; add(slab(14.6, 13.4, 4, 1.14), parkMat, -29.2, -1.2, 28.6); box(X, -0.03, Z, 7, 0.08, 7, '#d3d8d6');
      const half = (t) => (w / 2) * (1 - 0.16 * t + 0.34 * max(0, 1 - t / 0.07) ** 2.2), n = 0.62, T = [0, 0.012, 0.03, 0.055, 0.085, 0.29, 0.5, 0.71, 0.92, 0.965, 1];
      const on = (s, u, r, t) => { const [a, b] = spin(u, r, s); return [X + a, 0.05 + t * H, Z + b]; }, p = (s, u, t, o = 0) => on(s, u * w * 0.5 * (1 - 0.16 * t), half(t) + o, t), c = (s, t) => { const r = w * 0.42 * (1 - 0.16 * t); return on(s, r, r, t); };
      for (let s = 0; s < 4; s++) { const skin = (f, g, t, v, n, col) => wall(f(t), g(t), g(v), f(v), col, -1, [0, 0, n / 16, (max(1, round(((v - t) * H) / 0.4)) * 2) / 16]);
        for (let j = 0; j < T.length - 1; j++) skin((t) => p(s, -n, t), (t) => p(s, n, t), T[j], T[j + 1], 12, s % 2 ? '#a5c3d0' : '#95b7c8');
        skin((t) => p(s, n, t, -0.05), (t) => p(s, -n, t, -0.05), 0.955, 1, 12, '#7d9fb2');   // at the top the glass stands free, so it has a back
        for (const [t, v] of [...T.slice(0, 9), 0.955].slice(1).map((v, j) => [T[j], v])) { skin((q) => p(s, n, q), (q) => c(s, q), t, v, 2, '#7d9fb2'); skin((q) => c(s, q), (q) => p(s + 1, -n, q), t, v, 2, '#7d9fb2'); }
        for (const e of [-n, n]) for (let j = 3; j < T.length - 1; j++) tube(k, p(s, e, T[j], 0.02), p(s, e, T[j + 1], 0.02), 0.05); for (const t of [0.085, 0.29, 0.5, 0.71, 0.92]) beam(p(s, -n, t, 0.02), p(s, n, t, 0.02), 0.13, '#dfe8ea'); tube(k, p(s, -n, 1), p(s, n, 1), 0.07); for (let j = -2; j <= 2; j++) beam(p(s, j * 0.24, 0.085, 0.01), p(s, j * 0.24, 1, 0.01), 0.04, '#d3e0e5'); }
      box(X, 0.05 + H * 0.93, Z, w * 0.72, H * 0.03, w * 0.72, '#8fa4ae'); lit(k, X, 0.05 + H * 0.962, Z, w * 0.5, 0.2, w * 0.5, LAMP); beacon(X, H + 0.3, Z);
      for (const [x, z, h] of [[-34.4, 25.4, 6.4], [-34.6, 28, 7.4], [-34.4, 30.8, 6]]) slim(x, 0, z, 1.4, 1.5, h); }

    // Tsim Sha Tsui: the brick Clock Tower with its pool and palms, the Space Museum and the ferry pier
    { const X = 44.4, Z = 27.6, B = '#a9513f', S = '#e2dccd', D = '#c9c3b4'; add(slab(17, 12.6, 4, 1.14), parkMat, 48.6, -1.2, 28); add(slab(14.6, 9.6, 2.4, 0.05), std({ color: '#d6d4cc' }), 48, -0.05, 28);
      box(X, 0, Z, 2, 0.16, 2, D); box(X, 0.16, Z, 1.5, 0.5, 1.5, S); box(X, 0.66, Z, 1.24, 2.5, 1.24, B); for (const a of LR) for (const b of LR) for (let j = 0; j < 7; j++) box(X + a * 0.58, 0.68 + j * 0.36, Z + b * 0.58, 0.15, 0.2, 0.15, S);   // corner stones
      for (let s = 0; s < 4; s++) { const q = (u, y, o) => { const [a, b] = spin(u, o, s); return [X + a, y, Z + b]; }, face = (u, w, y, h, o, c, lamp) => (lamp ? glow : solid)(q(u - w / 2, y, o), q(u + w / 2, y, o), q(u + w / 2, y + h, o), q(u - w / 2, y + h, o), c, -1); face(0, 0.34, 0.2, 0.75, 0.76, '#6a5148'); for (const y of [1.2, 2.1]) { face(0, 0.36, y, 0.62, 0.63, S); face(0, 0.2, y + 0.07, 0.48, 0.636, '#8fa9b4', true); }
        for (let j = 0; j < 12; j++) { const a = (j / 12) * TAU, b = ((j + 1) / 12) * TAU, r = 0.36; solid(q(cos(a) * r, 3.66 + sin(a) * r, 0.665), q(cos(b) * r, 3.66 + sin(b) * r, 0.665), q(0, 3.66, 0.665), q(0, 3.66, 0.665), '#4a4440'); glow(q(cos(a) * 0.3, 3.66 + sin(a) * 0.3, 0.672), q(cos(b) * 0.3, 3.66 + sin(b) * 0.3, 0.672), q(0, 3.66, 0.672), q(0, 3.66, 0.672), '#f6f4ea'); } beam(q(0, 3.66, 0.685), q(0, 3.88, 0.685), 0.03, '#3a3634'); beam(q(0, 3.66, 0.685), q(0.15, 3.72, 0.685), 0.035, '#3a3634'); }
      box(X, 3.14, Z, 1.42, 0.1, 1.42, S); box(X, 3.24, Z, 1.28, 0.86, 1.28, B); box(X, 4.1, Z, 1.5, 0.14, 1.5, S); const oct = (r, a) => rect(X, Z, r * 2, r * 2, r * 0.58); prism(k, oct(0.62), 4.24, 0.24, S); prism(k, oct(0.38), 4.48, 0.86, B); for (let j = 0; j < 8; j++) { const a = ((j + 0.5) / 8) * TAU; box(X + cos(a) * 0.52, 4.48, Z + sin(a) * 0.52, 0.11, 0.86, 0.11, S); } prism(k, oct(0.64), 5.34, 0.12, S); lathe(k, X, 5.46, Z, [[0.54, 0], [0.5, 0.22], [0.36, 0.42], [0.15, 0.54], [0.12, 0.6], [0.12, 0.76], [0, 0.88]], D, -1, 12); box(X, 6.3, Z, 0.035, 0.95, 0.035, '#8d9a9e');
      pool(k, 47.8, 0, Z, 4.2, 0.9, -1, '#c9c3b4'); for (let j = 0; j < 5; j++) for (const s of LR) palm(k, 46 + j * 0.95, 0, Z + s * 0.85, 1.7, -1);
      lathe(k, 52.6, 0, 27.4, [[2, 0], [2, 0.5], [1.94, 0.9], [1.66, 1.45], [1.15, 1.9], [0.55, 2.14], [0, 2.2]], '#f1f3f0', -1, 24); lathe(k, 52.6, 0, 27.4, [[2.12, 0], [2.12, 0.34], [2, 0.34]], '#dcd8cc', -1, 24);
      // the ferry pier: two decks on piles, white above and green below
      const px = 40.6, pz = 23; for (let j = 0; j < 5; j++) for (const s of [-0.7, 0.7]) box(px - 3.4 + j * 1.5, -1.2, pz + s, 0.16, 1.2, 0.16, '#8d9a9c'); box(px, -0.15, pz, 7.6, 0.16, 1.9, '#c3cbca'); for (const [y, h, c] of [[0, 0.62, '#4f9a80'], [0.68, 0.6, '#f2f5f1']]) { box(px, y, pz, 7, 0.24, 1.4, c); for (const s of LR) pane(k, px, y + 0.26, pz + s * 0.6, 6.8, h - 0.3, LAMP, -1, s); for (let j = 0; j <= 9; j++) for (const s of LR) box(px - 3.4 + j * 0.755, y, pz + s * 0.68, 0.08, h, 0.08, WHITE); box(px, y + h, pz, 7.4, 0.08, 1.7, WHITE); } gable(k, px, 1.36, pz, 7.4, 1.8, 0.4, '#3f8468', WHITE, -1); box(43.4, -0.02, 24, 1.6, 0.05, 2, '#d6d4cc'); }

    // Lantau: a green island with the Big Buddha on its hill, at the end of a long flight of steps
    const isle = (x, z) => { const d = hypot((x - 53.4) / 6.2, (z + 27.8) / 8.4), t = max(0, min(1, (1.5 - hypot(x - 54, z + 27.6)) / 0.7)), y = d < 1 ? -0.2 + (6.1 * bump(x, 54, 3.3) * bump(z, -28, 4) + 2.4 * bump(x, 52, 2.4) * bump(z, -33, 2.4) + 0.3 * sin(x * 1.3 + z)) * min(1, (1 - d) * 3) : 0; return d < 1 ? max(-0.06, y + (5.3 - y) * t) : 0; };
    { add(slab(12.6, 16.8, 5.6, 1.1), parkMat, 53.4, -1.2, -27.8); land([47.4, 59.6, -35.8, -19.6], 0.9, isle); const X = 54, Z = -27.6, Y = 5.3, B = '#77846a', B2 = '#6a775f';
      for (const [r, h, y] of [[1.35, 0.2, 0], [1.08, 0.2, 0.2], [0.82, 0.2, 0.4]]) { k.rounded(X, Y + y - 0.05, Z, h, r, r, () => 1, '#e6e6de', -1, 1, 20); k.rounded(X, Y + y + h - 0.08, Z, 0.05, r + 0.05, r + 0.05, () => 1, WHITE, -1, 1, 20); } const y = Y + 0.56; lathe(k, X, y, Z, [[0.34, 0], [0.56, 0.1], [0.6, 0.22], [0.46, 0.22]], B2, -1, 14);   // the altar and the lotus
      const body = (yy, prof, rx, rz, c, dz = 0) => prof.slice(0, -1).forEach(([r, h], j) => { const [q, g] = prof[j + 1], N = 14, p = (n, e, v) => [X + cos((n / N) * TAU) * e * rx, yy + v, Z + dz + sin((n / N) * TAU) * e * rz]; for (let n = 0; n < N; n++) solid(p(n + 1, r, h), p(n, r, h), p(n, q, g), p(n + 1, q, g), c); });
      body(y + 0.2, [[0.9, 0], [1, 0.1], [0.92, 0.2], [0.6, 0.3], [0, 0.32]], 0.56, 0.42, B, 0.06); body(y + 0.34, [[0.8, 0], [0.84, 0.2], [1, 0.46], [0.9, 0.58], [0.4, 0.68], [0, 0.7]], 0.36, 0.25, B); body(y + 0.98, [[0.5, 0], [0.8, 0.06], [1, 0.18], [0.94, 0.3], [0.6, 0.4], [0.42, 0.42], [0.4, 0.48], [0, 0.54]], 0.17, 0.17, B, 0.02);
      for (const s of LR) beam([X + s * 0.33, y + 0.8, Z], [X + s * 0.38, y + 0.45, Z + 0.14], 0.15, B); beam([X + 0.38, y + 0.45, Z + 0.14], [X + 0.2, y + 0.4, Z + 0.34], 0.12, B); beam([X - 0.38, y + 0.45, Z + 0.14], [X - 0.24, y + 0.72, Z + 0.32], 0.11, B);
      for (let j = 0; j < 16; j++) { const z = Z + 1.3 + j * 0.42; if (z < -20.4) box(X, isle(X, z) - 0.4, z, 0.8, 0.5, 0.44, j % 2 ? '#e2e2d8' : '#d3d5cc'); } }

    // Tsing Ma Bridge: two pairs of slender legs, two cables, a deck with a road above and trains inside
    { const Z = -23.4, x0 = 31, x1 = 49.6, A = 35.6, B = 45.6, yd = 1.75, T = 6.1, C = '#dfe5e5', deck = (x) => yd - 0.35 * ((x - 40.6) / 9) ** 2, e = 0.62; const n = 24; for (let j = 0; j < n; j++) { const a = x0 + ((x1 - x0) * j) / n, b = x0 + ((x1 - x0) * (j + 1)) / n, p = (x, y, z) => [x, deck(x) + y, Z + z]; solid(p(a, 0, e), p(b, 0, e), p(b, 0, -e), p(a, 0, -e), '#737d84'); solid(p(a, -0.34, -e * 0.7), p(b, -0.34, -e * 0.7), p(b, -0.34, e * 0.7), p(a, -0.34, e * 0.7), '#a9b6bb'); for (const s of LR) { solid(p(a, -0.17, s * (e + 0.14)), p(b, -0.17, s * (e + 0.14)), p(b, 0.02, s * e), p(a, 0.02, s * e), WHITE); solid(p(a, -0.34, s * e * 0.7), p(b, -0.34, s * e * 0.7), p(b, -0.17, s * (e + 0.14)), p(a, -0.17, s * (e + 0.14)), '#b9c5c9'); } if (j % 2) tube(k, p(a, 0.06, e), p(b, 0.06, e), 0.03, '#f2f9ff'); }
      for (const x of [A, B]) { box(x, -1.2, Z, 1.2, 0.5, 2.6, '#b9c0bf'); for (const s of LR) beam([x, -1.2, Z + s * 0.98], [x, T, Z + s * 0.72], 0.34, C); for (const t of [0.34, 0.56, 0.78, 0.97]) { const y = -1.2 + (T + 1.2) * t; box(x, y - 0.13, Z, 0.3, 0.26, 1.7, C); } beacon(x, T + 0.2, Z); }
      const cable = (x) => { if (x < A) { const t = (x - x0) / (A - x0); return 1.3 + (T - 1.3) * (0.72 * t + 0.28 * t * t); } if (x > B) { const t = (x1 - x) / (x1 - B); return 1.3 + (T - 1.3) * (0.72 * t + 0.28 * t * t); } const t = (x - 40.6) / 5; return 2.05 + (T - 2.05) * t * t; }; for (const s of LR) { for (let j = 0; j < 36; j++) { const a = x0 + ((x1 - x0) * j) / 36, b = x0 + ((x1 - x0) * (j + 1)) / 36; tube(k, [a, cable(a), Z + s * 0.72], [b, cable(b), Z + s * 0.72], 0.06); if (j % 2 && cable(a) > deck(a) + 0.2) beam([a, cable(a), Z + s * 0.72], [a, deck(a), Z + s * 0.68], 0.026, C); } } for (const x of [x0 + 0.1, x1 + 0.1]) box(x, -0.2, Z, 1.3, 1.6, 1.9, '#c3cac8'); for (const x of [33.2, 47.7]) for (const s of [-0.5, 0.5]) box(x, -1.2, Z + s, 0.24, 1.2 + deck(x) - 0.3, 0.24, C); }

    // boats: Star Ferries, and a junk with red sails
    const hull = (l, w, q, y, h, c, top = 1.06) => { const p = (s) => [[-l * q, w], [l * q, w], [l, 0], [l * q, -w], [-l * q, -w], [-l, 0]].map(([a, b]) => [a * s, b * s]); prism(k, p(1), y, h, c, -1, { to: p(top) }); };
    const starFerry = () => { hull(2.1, 0.58, 0.62, -1.35, 0.42, '#1f7350'); hull(2.05, 0.56, 0.62, -0.93, 0.34, '#2a8a62'); for (const s of LR) pane(k, 0, -0.84, s * 0.605, 2.4, 0.2, LAMP, -1, s); hull(2.14, 0.62, 0.62, -0.58, 0.05, WHITE, 1); hull(1.8, 0.5, 0.64, -0.53, 0.38, WHITE, 1); for (const s of LR) { pane(k, 0, -0.42, s * 0.51, 2.2, 0.2, '#cfe6ee', -1, s); lit(k, s * 1.25, -0.1, 0, 0.42, 0.24, 0.5, LAMP); box(s * 1.25, 0.14, 0, 0.5, 0.04, 0.6, WHITE); } hull(1.95, 0.6, 0.64, -0.15, 0.05, WHITE, 1); k.rounded(0, -0.1, 0, 0.42, 0.15, 0.13, () => 1, '#2a8a62', -1, 1, 10); };
    k.sail([[36.6, 22.4], [10, 20.4]], 0.85, starFerry); k.sail([[-12, 22.6], [30, 25.6]], 0.8, starFerry);
    k.sail([[33, 33], [-17, 31.4]], 0.55, () => { const W = '#7a4a34', p = (s) => [[-1.7 * s, 0.46 * s], [0.9, 0.5 * s], [2, 0], [0.9, -0.5 * s], [-1.7 * s, -0.46 * s]]; prism(k, p(0.86), -1.4, 0.55, W, -1, { to: p(1.04), top: '#b08a62' }); box(-1.35, -0.85, 0, 0.8, 0.34, 0.86, W); box(-1.35, -0.51, 0, 0.9, 0.05, 0.96, '#b08a62');
      for (const [x, h, s] of [[-1.15, 1.7, 0.72], [0.05, 2.5, 1.05], [1.2, 1.7, 0.68]]) { box(x, -0.9, 0, 0.07, h + 0.35, 0.07, '#6b4632'); const N = 6, f = (t) => [x - 0.42 * s * (1 - 0.3 * t), x + s * (0.72 + 0.2 * sin(t * 2.6) - 0.62 * t * t)], Y = (t, e = 0) => -0.62 + h * (t * 0.96) + e * 0.12 * h * (1 - t); for (let j = 0; j < N; j++) { const t = j / N, v = (j + 1) / N, [a, b] = f(t), [c, d] = f(v); solid([a, Y(t, 1), 0.09], [b, Y(t), 0.09], [d, Y(v), 0.09], [c, Y(v, 1), 0.09], j % 2 ? '#b83a2e' : '#a93228'); beam([a, Y(t, 1), 0.09], [b, Y(t), 0.09], 0.035, '#7d2a22'); } } });
    k.sail([[56, 15.4], [37, 12.6]], 0.9, starFerry);
  },
  trees(k) {
    const { rnd, greenTree, quietTree, wild: { ground, homes } } = k, plant = (x, y, z, s) => (rnd() < 0.05 ? quietTree : greenTree)(x, y, z, s);
    for (let j = 0; j < 330; j++) { const x = -35 + rnd() * 65, z = -18.6 - rnd() * 18, y = ground(x, z); if (y < 0.1 || hypot((x - 1) / 3.6, (z + 25) / 2.3) < 1 || homes.some(([a, b]) => hypot(a - x, b - z) < 0.95) || (z > -24.4 && abs(x + 6.6 - (-18.4 - z) * 1.164) < 1)) continue; plant(x, y - 0.25, z, 0.9 + rnd() * 0.9); }
    for (let j = 0; j < 13; j++) for (const s of LR) { const z = -15 + j * 2.5; plant(28.2 + s * 3.65, 0.05, z, 0.8 + rnd() * 0.4); if (s > 0 && (z < 5 || z > 15.4)) plant(-28.4 + 3.75, 0.05, z, 0.8 + rnd() * 0.3); } for (let j = 0; j < 10; j++) banyanTree(k, 25.2 + j * 0.68, 0.05, -8.3 + (j % 2) * 0.5, 0.6, 1.3, undefined, LEAF[j % 4]);
    for (let j = 0; j < 9; j++) bauhinia(k, 25 + j * 0.8, 0.05, 13.6 + (j % 2) * 0.8, undefined, 1.3);
    for (let j = 0; j < 44; j++) { const a = (j / 44) * TAU, c = cos(a), s = sin(a), f = (v, r) => Math.sign(v) * abs(v) ** 0.6 * r; plant(-29.2 + f(c, 6.5), -0.06, 28.6 + f(s, 5.9), 0.8 + rnd() * 0.5); if (!(c < -0.2 && s < 0)) plant(48.6 + f(c, 7.8), -0.06, 28 + f(s, 5.6), 0.8 + rnd() * 0.5); if (c > -0.7 && (s < -0.5 || c > 0.6)) plant(43 + f(c, 7.4), 0, -1.4 + f(s, 5.9), 0.7 + rnd() * 0.4); }
    for (let j = 0; j < 60; j++) { const a = rnd() * TAU, r = 0.3 + rnd() * 0.62, x = 53.4 + cos(a) * 6 * r, z = -27.8 + sin(a) * 8 * r; if (hypot(x - 54, z + 27.6) < 2 || (abs(x - 54) < 0.9 && z > -27)) continue; const d = 6.1 * Math.exp(-(((x - 54) / 3.3) ** 2) - ((z + 28) / 4) ** 2); plant(x, max(-0.1, d * min(1, (1 - r) * 3) - 0.45), z, 0.9 + rnd() * 0.6); }
  },
  backdrop({ THREE, far, onMode }) {   // Lion Rock over the haze of Kowloon
    const sheet = (pts, z, key, clear) => { const v = []; pts.slice(1).forEach((q, j) => { const p = pts[j]; for (const [x, y] of [p, [p[0], -6], [q[0], -6], p, [q[0], -6], q]) v.push(x, y, 0); }); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(v.length, 3)); const o = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false })); o.position.set(10, -4, z); far.add(o);
      onMode((mode, c, low) => { const a = g.attributes.color, f = new THREE.Color(c[key]); for (let i = 0; i < a.count; i++) { const q = f.clone().lerp(low, v[i * 3 + 1] < -5 ? 1 : clear); a.setXYZ(i, q.r, q.g, q.b); } a.needsUpdate = true; }); };
    const bell = (x, l) => l.reduce((s, [c, h, w]) => s + h * Math.exp(-(((x - c) / w) ** 2)), 0) + 1.2 * sin(x / 8) + 0.8 * sin(x / 3.3), line = (a, b, l, cut = []) => { const p = []; for (let x = a; x <= b; x += 4) { const e = min(1, (x - a) / 50, (b - x) / 50); if (cut.length && x > cut[0][0] && x < cut.at(-1)[0]) { if (!p.done) { p.push(...cut); p.done = true; } continue; } p.push([x, max(0, bell(x, l) * e)]); } return p; };
    sheet(line(-270, 330, [[-170, 24, 50], [-70, 32, 45], [100, 44, 45], [190, 50, 50]]), -540, 'far2', 0.2);
    const lion = [[-40, 23], [-33, 27], [-27, 30], [-23.5, 34], [-22.5, 41], [-23.5, 45], [-21, 50], [-16, 54], [-10, 55], [-5, 53], [-2, 48.5], [3, 46.5], [9, 48], [17, 48.5], [25, 47], [32, 43.5], [37, 38], [44, 34], [51, 28]].map(([x, y]) => [x + 22, y * 0.95]);   // the head looks left
    sheet(line(-240, 320, [[-110, 16, 40], [-40, 23, 34], [40, 22, 40], [80, 24, 34], [150, 30, 40]], lion), -528, 'far1', 0.05);
    const roofs = []; for (let j = 0, x = -250; x < 330; j++) { const w = 4 + ((j * 37) % 5), h = 5 + ((j * 53) % 12) + (j % 7 === 3 ? 6 : 0); roofs.push([x, h], [x + w, h], [x + w, 3], [x + w + 2, 3]); x += w + 2; } sheet(roofs, -516, 'haze', 0.35);
  },

  // the flat README picture, 840 wide, ground line at y = G
  flat: {
    look: {
      day: { sky: ['#6db8e0', '#e2f0f2'], orb: '#fff4c2', hill: '#7fae94', hill2: '#abcbc6', peak: '#6aa468', far: '#b5cbd2', ink: '#12344a', walls: ['#dbe8ea', '#ecd9d2', '#bcd4de', '#e4e8d6', '#c9d2e6'], win: '#33708c', dim: '#00000012', ground: '#3f8696', label: '#ffffff', plot: '#c0529c', glass: '#86b0c6', glass2: '#a3c6d4', dark: '#6f8fa2', line: '#f6fafa', steel: '#8f9ca3', brick: '#a9513f', stone: '#e2dccd', white: '#f2f5f3', tram: '#1f6b48', bridge: WHITE },
      night: { sky: ['#0b1a44', '#5f86c8'], orb: '#e4edff', hill: '#27426a', hill2: '#3d598c', peak: '#2c5a5c', far: '#3a5080', ink: '#eef4ff', walls: ['#22335c', '#33335f', '#1e3e62', '#2c3658', '#2b3a6c'], win: '#cfe8ff', dim: '#ffffff10', ground: '#122a50', label: '#eef4ff', plot: '#c25aa4', glass: '#3a69a0', glass2: '#4a80b0', dark: '#2c4c7c', line: '#d9f0ff', steel: '#7f90b4', brick: '#a8584c', stone: '#d8cfc0', white: '#c9d6ea', tram: '#3f9a74', bridge: '#cfe0f6' },
    },
    back(c, mode, G) {   // the sun or the moon, Lion Rock and the hills
      const y = (x, l) => 206 - l.reduce((s, [a, h, w]) => s + h * Math.exp(-(((x - a) / w) ** 2)), 0) + 2 * sin(x / 13), path = (l) => { let p = `M0 ${G}`; for (let x = 0; x <= 840; x += 10) p += `L${x} ${y(x, l).toFixed(1)}`; return `${p}V${G}z`; };
      return `<circle cx="610" cy="${mode === 'day' ? 76 : 70}" r="${mode === 'day' ? 22 : 15}" fill="${c.orb}"/><path fill="${c.hill2}" d="${path([[60, 46, 80], [260, 60, 90], [480, 58, 80], [640, 60, 60], [840, 66, 60]])}"/><path fill="${c.hill}" d="M600 ${G}Q650 190 690 172L704 166 710 156 709 148 714 139 724 133 735 132 743 137 748 144 758 147 772 144 788 146 800 152 808 162 822 170 840 176V${G}z"/>`;
    },
    landmarks(c, mode, G) {
      const at = (x, s, e = '') => `<g transform="translate(${x} ${G})${e}">${s}</g>`, lamp = (y) => `<circle class="b" cy="${y}" r="1.5" fill="#ff4a3d"/>`;
      // the Peak with its tower and the tram
      const peak = `<path fill="${c.peak}" d="M-130 0Q-92-24-70-66-54-96-34-100H34Q56-98 74-70 98-24 150 0z"/><path stroke="${c.white}" stroke-width="3" d="M-92-24L-26-100"/><path stroke="${c.tram}" stroke-width="7" d="M-66-56L-54-70"/><path fill="${c.glass2}" d="M-24-98v-13h48v13zM-20-112v-10h40v10z"/><path fill="${c.white}" d="M-17-122v-14h7v14zM10-122v-14h7v14zM-26-113h52v3h-52zM-44-149Q-26-129 0-128 26-129 44-149 20-146 0-146-20-146-44-149z"/><path stroke="${c.dark}" stroke-width="2.5" fill="none" d="M-31-142Q0-137 31-142"/>`;
      // the Clock Tower
      const clock = `<path fill="${c.stone}" d="M-13 0v-14h26V0zM-11.5-86h23v4h-23zM-13-108h26v4h-26zM-10-114h20v6h-20zM-9-136h18v3H-9zM-9-114v-20h2.500v20zM6.5-114v-20H9v20zM-8-136Q-8-147 0-150 8-147 8-136zM-1.5-157h3v8h-3z"/><path fill="${c.brick}" d="M-10-14v-68h20v68zM-11-86v-18h22v18zM-5-114v-19H5v19z"/><path stroke="${c.steel}" d="M0-156v-14"/><circle cy="-95" r="7" fill="${c.white}"/><path stroke="${c.ink}" stroke-width="1.300" d="M0-95v-5M0-95l3.5-1.5" /><path fill="${c.stone}" d="M-3-32h6v14h-6zM-3-54h6v14h-6zM-3-75h6v14h-6z"/>`;
      // Two IFC
      const ifc = `<path fill="${c.glass2}" d="M-14 0v-98h1v-38h2v-24h2.500v-16h2.500v-8h12v8h2.500v16h2.500v24h2v38h1V0z"/><path stroke="${c.line}" stroke-width="1.100" fill="none" d="M-9 0v-160M-4.5 0v-176M0 0v-184M4.5 0v-176M9 0v-160M-6-183q-.5-7 2-9M-2-184v-9M2-184v-9M6-183q.5-7-2-9M-14-98h28M-13-136h26M-11-160h22"/>${lamp(-196)}`;
      // Bank of China Tower: four shafts, squares with crosses
      const q = 27, w = 13.5, X = (y, n = 1) => { let s = ''; for (let j = 0; j < n; j++) s += `M${-w}-${y + j * q}l${2 * w}-${q}M${w}-${y + j * q}l${-2 * w}-${q}`; return s; }; const boc = `<path fill="${c.glass}" d="M${-w} 0v-${6 + 2 * q}L0-${6 + 3 * q} ${w}-${6 + 2 * q}V0z"/><path fill="${c.dark}" d="M${-w}-${6 + 2 * q}L0-${6 + 3 * q}V-${6 + 6 * q}L${-w}-${6 + 5 * q}z"/><path fill="${c.glass2}" d="M${w}-${6 + 2 * q}L0-${6 + 3 * q}V-${6 + 4 * q}L${w}-${6 + 3 * q}z"/><path fill="${c.stone}" d="M-15 0v-6h30v6z"/><path stroke="${c.line}" stroke-width="1.5" fill="none" d="${X(6, 2)}M${-w}-6v-${5 * q}L0-${6 + 6 * q}V-${6 + 3 * q}L${-w}-${6 + 2 * q}h${2 * w}L0-${6 + 3 * q}M${w}-6v-${3 * q}L0-${6 + 4 * q}M${-w}-${6 + 2 * q}L0-${6 + 4 * q}M${-w}-${6 + 3 * q}L0-${6 + 5 * q}M${-w}-${6 + 4 * q}L0-${6 + 6 * q}M0-${6 + 3 * q}L${-w}-${6 + 3 * q}M${w}-${6 + 2 * q}L0-${6 + 4 * q}"/><path stroke="${c.line}" stroke-width="1.200" d="M-6-${6 + 5.5 * q}v-26M-1-${6 + 6 * q}v-14"/>${`<circle class="b" cx="-6" cy="-${32 + 5.5 * q}" r="1.5" fill="#ff4a3d"/>`}`;
      // the ICC
      const icc = `<path fill="${c.glass}" d="M-20 0Q-16.5-4-16-14L-13.5-178H13.500L16-14Q16.5-4 20 0z"/><path fill="${c.dark}" d="M-16-14L-13.5-172h3L-12-14zM16-14L13.5-172h-3L12-14z"/><path stroke="${c.line}" stroke-width="1.100" fill="none" d="M-12-12L-10.5-178M12-12L10.5-178M-6-12L-5-176M0-12V-176M6-12L5-176M-15.5-46h31M-15-88h30M-14.5-130h29M-13.700-166h27.400"/>${lamp(-181)}`;
      // Tsing Ma Bridge
      let hang = ''; const sag = (t) => -112 + 72 * (1 - (2 * t - 1) ** 2); for (let j = 1; j < 14; j++) hang += `M${(-62 + (124 * j) / 14).toFixed(1)} ${sag(j / 14).toFixed(1)}V-34`; const ma = `<path fill="${c.bridge}" d="M-104-37H104v6H-104zM-65 0v-114h6V0zM59 0v-114h6V0z"/><path fill="none" stroke="${c.bridge}" stroke-width="1.800" d="M-104-36L-62-112Q0 32 62-112L104-36" /><path stroke="${c.bridge}" stroke-width=".7" d="${hang}"/>`;
      return `${at(150, peak)}${at(286, clock)}${at(370, icc)}${at(462, ifc)}${at(534, boc)}${at(714, ma)}`;
    },
    line: { body: '#e6ebee', stripe: '#c8322c', glass: '#26333f' },   // the metro: silver with a red band
  },
};
