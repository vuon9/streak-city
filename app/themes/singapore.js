// Singapore: Marina Bay Sands, Supertree Grove, Singapore Flyer, ArtScience Museum, Esplanade and Helix Bridge.
import { basin, court, flats, gable, hedge, hip, lit, palm, parasol, path, pavilion, piers, podium, rock, row, sash, slabs, stall, stools, strips, tank, tree, water } from '../parts.js';
const HDB = ['#e4572e', '#1f9e94', '#f2b134', '#3d7fc4', '#7cb342', '#d9577f'];
const SHOPHOUSE = ['#f4c95d', '#7cc4b8', '#f0a39a', '#8fb8de', '#f6efe0', '#c7b2dc', '#a8cf8e', '#ee9b6a'], HOUSE_ROOFS = ['#c8603c', '#b5532f', '#a8482f'];
const OFFICE = ['#a9cfd8', '#c8dde0', '#8fbccb', '#dfe9e6', '#9ec7c0'];
const LEAF = ['#4d9a4b', '#5fae55', '#3f8a4a'];

export default {
  id: 'singapore', city: 'Singapore', country: 'Singapore',
  signFont: '"Bungee","ZCOOL QingKe HuangYou",sans-serif', fontUrl: 'https://fonts.googleapis.com/css2?family=Bungee&family=ZCOOL+QingKe+HuangYou&display=swap', fontSample: 'JanKOPI咖啡鸡饭茶',
  quiet: 'Rain tree', quietLine: 'Quiet days grow a rain tree.',
  modelNames: { house: 'Shophouse', shop: 'Housing block', office: 'Glass tower', round: 'Garden tower', twin: 'Sky bridge flats', cocoon: 'Vine tower', sky: 'Sky garden tower' },
  // monsoon rain, lunar new year red, trumpet tree, new leaves, yellow flame, orchid, sea, national day red, mooncake, lantern, deep monsoon, evergreen
  monthColors: ['#5b9bd0', '#d8352f', '#f39cc0', '#7fbf4d', '#f6c431', '#9a55b8', '#17a6a1', '#e5484d', '#c08a4a', '#f28a30', '#3b62b5', '#23875a'], darkText: [2, 3, 4, 9],
  look: {
    day: { top: '#2f9be0', low: '#e3f6f3', water: '#35a7a5', land: '#c3c8b8', road: '#66757a', plot: '#cdd3d7', park: '#6fb35a', sun: '#fffaf0', sunI: 2.6, hemi: 1.55, win: 0, neon: 0.8, hemiSky: '#ffffff', hemiGround: '#bccbb0', glow: '#000000', quiet: '#d9438f', trees: '#3f8f4f', hill: '#7fb5a4', hull: '#a4574a', deck: '#5f8296', steel: '#000000', frond: '#000000' },
    night: { top: '#0a1f4a', low: '#4aaab8', water: '#1f4a70', land: '#52688c', road: '#2c3a5c', plot: '#6c7ba0', park: '#2f7566', sun: '#a9bcff', sunI: 1.15, hemi: 1.3, win: 1.3, neon: 1.5, hemiSky: '#8fa9ea', hemiGround: '#494f65', glow: '#1e202a', quiet: '#d9559f', trees: '#3f8f6b', hill: '#585d72', hull: '#4d3a5c', deck: '#484e63', steel: '#3f6dff', frond: '#b32fe0' },
  },
  paint: SHOPHOUSE, roofs: HOUSE_ROOFS, offices: OFFICE,
  signs: [['KOPI', '#8a3d1f', '#fff4d6'], ['鸡饭', '#fff4e0', '#d02a1e'], ['LAKSA', '#f28a1e', '#fff'], ['咖啡', '#176b5b', '#fff'], ['SATAY', '#d02a1e', '#ffe27a'], ['MERGE', '#1b6fd0', '#fff'], ['COMMIT', '#23875a', '#fff'], ['PUSH', '#ffd21f', '#8a1c1c']],
  line: { body: '#f2f4f5', stripe: '#d42e2a', sky: 'deck' },
  density: 11575,                                          // people per km2, sets how crowded the pavements are
  street: { left: true, blocks: { car: 2, taxi: 1, tallbus: 0.7, bicycle: 0.5 }, ring: { car: 6, taxi: 3, tallbus: 4 }, people: { person: 14, parasol: 1 }, paint: { taxi: ['#2f66c8', '#f4c430', '#f4f4f0'], tallbus: ['#8fc43f', '#c8372d'], parasol: ['#f4f4f0', '#e85a8a', '#2fa7a0'] } },

  roads: [{ w: 0.8, path: [[27, 14.5, 1.25], [20.9, 10.7]] }, { w: 0.8, path: [[43, 24.5, 1.25], [46.3, 26.6]], steep: 0.19 }, { w: 0.8, circle: [48.6, 28.2, 3, 2.2] }],
  // other versions of the models, they take turns from day to day
  more: {
    house: [
      (k, x, y, z, W, h, i) => {                           // a black-and-white bungalow on low arches: dark frames, striped blinds, a wide tiled roof, a big lawn
        const g = h * 0.16, e = h * 0.56, Z = z - 0.12; k.box(x, y, Z, 0.9, g, 0.66, '#f4f4ee', i); for (const q of [-0.3, -0.1, 0.1, 0.3]) k.box(x + q, y, Z + 0.332, 0.11, g * 0.8, 0.01, '#4a5254', i); k.box(x, y + g, Z, 0.8, e - g, 0.56, '#fbfbf6', i); for (const q of [-0.42, -0.21, 0, 0.21, 0.42]) { k.box(x + q, y + g, Z + 0.32, 0.03, e - g, 0.03, '#2c3234', i); } for (const q of [-0.315, -0.105, 0.105, 0.315]) for (let t = 0; t < 4; t++) k.box(x + q, y + e - 0.05 - t * 0.035, Z + 0.325, 0.17, 0.02, 0.012, t % 2 ? '#fbfbf6' : '#2c3234', i); k.box(x, y + g + 0.08, Z + 0.33, 0.86, 0.02, 0.02, '#2c3234', i); hip(k, x, y + e, Z, 1.06, 0.86, h * 0.44, '#a8553c', i);
        k.lawn(x, y + 0.005, z + 0.4, 1.04, 0.24, i); palm(k, x + 0.42, y, z + 0.38, 0.8, i, 0.03); hedge(k, x - 0.16, y, z + 0.48, 0.66, 0.07, i); tree(k, x - 0.42, y, z + 0.36, 0.14, 0.6, 'flat', LEAF[1], i);
      },
      (k, x, y, z, W, h, i) => {                           // a new terrace house: grey stone, wooden slats, a green roof garden, a small pool
        const X = x - 0.12; k.box(X, y, z - 0.12, 0.76, h * 0.42, 0.72, '#cfd5d3', i); k.box(X + 0.08, y + h * 0.42, z - 0.04, 0.72, h * 0.5, 0.66, '#f6f7f4', i); for (let q = 0; q < 9; q++) k.box(X - 0.2 + q * 0.05, y + h * 0.46, z + 0.3, 0.022, h * 0.4, 0.03, '#a8784e', i); lit(k, X + 0.3, y + h * 0.5, z + 0.295, 0.2, h * 0.3, 0.012, '#fff0cf', i); lit(k, X, y + 0.05, z + 0.24, 0.6, h * 0.26, 0.012, '#fff0cf', i); k.box(X + 0.08, y + h * 0.92, z - 0.04, 0.76, 0.05, 0.7, '#ffffff', i); k.box(X + 0.08, y + h * 0.95, z - 0.1, 0.6, 0.08, 0.5, LEAF[1], i); k.box(X - 0.3, y + h * 0.42, z + 0.05, 0.14, 0.1, 0.34, LEAF[0], i);
        water(k, x - 0.14, y, z + 0.42, 0.5, 0.12, i); tree(k, x + 0.42, y, z + 0.22, 0.16, 0.85, 'round', LEAF[2], i);
      },
    ],
    shop: [
      (k, x, y, z, W, h, i) => {                           // flats of the 1930s: white, round ends, long lines, a shaded walk below, a spiral stair behind
        const n = Math.max(3, Math.round(h / 0.52)), s = h / n, a = 0.3; for (const [b, H, col] of [[0, h, '#f7f6ef']]) { k.box(x, y + b, z, a * 2, H, 0.8, col, i); for (const e of [-1, 1]) k.rounded(x + e * a, y + b, z, H, 0.2, 0.4, () => 1, col, i, 1, 14); } for (let f = 0; f < n; f++) { const Y = y + f * s; k.box(x, Y + s * 0.3, z, a * 2, s * 0.44, 0.815, '#5f8088', i); for (const e of [-1, 1]) k.rounded(x + e * a, Y + s * 0.3, z, s * 0.44, 0.206, 0.407, () => 1, '#5f8088', i, 1, 14); if (f) { k.box(x, Y - 0.02, z + 0.42, 0.9, 0.05, 0.12, f % 2 ? '#c9594a' : '#f7f6ef', i); } if (k.rnd() < 0.6) lit(k, x + (k.rnd() - 0.5) * 0.36, Y + s * 0.32, z + 0.405, 0.14, s * 0.4, 0.012, '#fff0cf', i); }
        k.box(x, y + h, z, 0.72, 0.05, 0.74, '#e9e6d9', i); k.rounded(x + 0.34, y, z - 0.36, h + 0.14, 0.09, 0.09, () => 1, '#dfe4e0', i, 1, 10); for (const q of [-0.36, -0.12, 0.12, 0.36]) k.box(x + q, y, z + 0.46, 0.04, s, 0.04, '#f7f6ef', i); k.box(x, y + h, z + 0.36, 0.012, 0.24, 0.012, '#8fa0a6', i);
      },
      (k, x, y, z, W, h, i) => {                           // a food hall: stalls under a big airy roof with a raised middle, round tables, homes above the back
        const e = 0.62; k.box(x, y, z, 1.02, 0.03, 0.98, '#cfd5d3', i); for (const a of [-0.46, 0.46]) for (const b of [-0.42, 0, 0.42]) k.box(x + a, y, z + b, 0.04, e, 0.04, '#e4572e', i); for (const [q, c] of [[-0.3, '#f2b134'], [0, '#1f9e94'], [0.3, '#3d7fc4']]) { k.box(x + q, y, z - 0.12, 0.28, 0.32, 0.16, '#eef1ee', i); lit(k, x + q, y + 0.32, z - 0.05, 0.27, 0.1, 0.04, '#fff6dc', i); k.box(x + q, y + 0.42, z - 0.12, 0.28, 0.05, 0.17, c, i); } for (const [a, b] of [[-0.3, 0.2], [0, 0.3], [0.3, 0.18]]) stools(k, x + a, y + 0.03, z + b, i, '#e4572e', '#f4f4ee');
        k.solid([x - 0.54, y + e, z + 0.52], [x + 0.54, y + e, z + 0.52], [x + 0.54, y + e + 0.18, z + 0.06], [x - 0.54, y + e + 0.18, z + 0.06], '#dfe6e4', i); const H = h - e; k.box(x, y + e, z - 0.24, 1, H, 0.5, '#f4f2ea', i); strips(k, x, y + e, z - 0.24, 1, H, 0.5, Math.max(2, Math.round(H / 0.42)), '#6f8d94', i); for (let f = 1; f < Math.round(H / 0.42); f++) k.box(x, y + e + f * 0.42, z + 0.03, 1, 0.09, 0.06, k.pick(HDB), i); k.lawn(x, y + h, z - 0.24, 0.9, 0.44, i);
      },
    ],
    office: [
      (k, x, y, z, W, h, i) => {                           // a round block of homes: windows all around, one bold band of colour, washing on poles
        const c = k.pick(HDB), n = Math.max(5, Math.round(h / 0.38)), s = h / n; k.rounded(x, y, z, h, 0.45, 0.45, () => 1, '#f4f2ea', i, 1, 16); for (let f = 1; f < n; f++) { k.rounded(x, y + f * s + s * 0.34, z, s * 0.4, 0.457, 0.457, () => 1, '#6f8d94', i, 1, 16); for (let q = 0; q < 6; q++) if (k.rnd() < 0.3) { const a = q * 0.52; lit(k, x + Math.cos(a) * 0.43, y + f * s + s * 0.36, z + Math.sin(a) * 0.43, 0.1, s * 0.34, 0.1, '#fff0cf', i); } } for (let q = 0; q < 8; q++) { const a = q * 0.785 + 0.39; k.box(x + Math.cos(a) * 0.46, y, z + Math.sin(a) * 0.46, 0.07, h, 0.07, q % 2 ? c : '#f4f2ea', i); }
        for (let f = 2; f < n; f += 2) if (k.rnd() < 0.6) { k.beam([x + 0.2, y + f * s, z + 0.42], [x + 0.3, y + f * s, z + 0.66], 0.012, '#8fa0a6', i); for (const [t, d] of [[0.3, '#8fc0de'], [0.6, '#ffffff'], [0.9, '#e9a9b4']]) k.box(x + 0.2 + t * 0.1, y + f * s - 0.11, z + 0.42 + t * 0.24, 0.012, 0.1, 0.05, d, i); } k.rounded(x, y + h, z, 0.05, 0.49, 0.49, () => 1, '#ffffff', i, 1, 16); k.box(x, y + h + 0.05, z, 0.3, 0.2, 0.3, c, i);
      },
      (k, x, y, z, W, h, i) => {                           // a green office: planted terraces that climb around the corner of a glass box
        const n = Math.max(4, Math.round(h / 0.46)), s = h / n; podium(k, x, y, z, 1.02, 0.4, '#dfe6e4', i); for (let f = 1; f < n; f++) { const Y = y + f * s, t = f % 3; k.block(x - 0.04, Y, z - 0.04, 0.82, s * 0.8, 0.78, k.pick(OFFICE), i); k.box(x, Y + s * 0.8, z, 0.98, s * 0.2, 0.96, '#fbfbf8', i); k.box(x + [-0.26, 0.05, 0.3][t], Y - 0.01, z + 0.42, 0.42, 0.13, 0.1, LEAF[t], i); k.box(x + 0.43, Y - 0.01, z + [0.2, -0.2, 0][t], 0.1, 0.13, 0.42, LEAF[(t + 1) % 3], i); if (f % 2) tree(k, x + [-0.3, 0.1, 0.38][t], Y, z + 0.41, 0.08, 0.32, 'round', LEAF[1], i, 0.3); } k.lawn(x, y + h, z, 0.94, 0.9, i); k.greenTree(x - 0.2, y + h, z, 0.5); k.greenTree(x + 0.2, y + h, z - 0.15, 0.4);
      },
    ],
    round: [
      (k, x, y, z, W, h, i) => {                           // 25+: long blocks of homes stacked crosswise, with gardens on every roof they leave free
        const n = Math.max(3, Math.round(h / 0.95)), s = (h - 0.3) / n, l = Math.min(1, 0.72 + 0.4 / W); k.lawn(x, y, z, W, 1.06, i); for (let f = 0; f < n; f++) { const t = f % 2 ? 1 : -1, w = W * l * 0.8, X = x + t * (W - w) / 2, Y = y + f * s; k.block(X, Y + 0.08, z + t * 0.08, w, s - 0.14, 0.82, f % 3 ? '#dfe8e6' : '#c9dcdf', i); k.box(X, Y, z + t * 0.08, w + 0.04, 0.08, 0.88, '#ffffff', i); k.box(X, Y + s - 0.07, z + t * 0.08, w + 0.04, 0.07, 0.88, '#ffffff', i); k.box(x - t * (W * 0.5 - 0.1), Y, z, 0.12, s, 0.5, '#aebfc2', i); k.box(X - t * (w / 2 + W * 0.08), Y, z + 0.1, W * 0.14, 0.05, 0.6, LEAF[f % 3], i); tree(k, X - t * (w / 2 + W * 0.07), Y, z + 0.28, 0.1, 0.42, 'round', LEAF[(f + 1) % 3], i, 0.25); } const Y = y + n * s; k.lawn(x, Y + 0.02, z, W * 0.8, 0.8, i); for (const q of [-0.25, 0.1, 0.3]) k.greenTree(x + q * W, Y, z, 0.45); k.beacon(x, Y + 0.4, z);
      },
    ],
    twin: [
      (k, x, y, z, W, h, i) => {                           // 50+: two rounded towers of white rings, with green valleys of plants between the rings
        const w = Math.min(W * 0.44, 1.5), o = W / 2 - w / 2; k.lawn(x, y, z, W, 1.06, i); for (const s of [-1, 1]) { const X = x + s * o, H = s > 0 ? h : h * 0.84, n = Math.round(H / 0.42), u = H / n; k.rounded(X, y, z, H, w * 0.43, 0.42, () => 1, '#8fc0c6', i, 1, 18); for (let f = 1; f <= n; f++) { k.rounded(X, y + f * u - 0.08, z, 0.09, w * 0.5, 0.5, () => 1, '#fbfbf8', i, 1, 18); if (f % 3 === 0 && f < n) k.rounded(X, y + f * u, z, 0.14, w * 0.47, 0.47, (t) => 1 - t * 0.1, LEAF[f % 2], i, 1, 14); } for (let q = 0; q < 5; q++) { const a = 0.3 + q * 0.55, f = 1 + ((q * 3) % n); lit(k, X + Math.cos(a) * w * 0.42, y + f * u + 0.03, z + Math.sin(a) * 0.41, 0.1, u * 0.6, 0.06, '#fff0cf', i); } k.rounded(X, y + H, z, 0.16, w * 0.3, 0.3, () => 1, '#dfe8e6', i, 1, 12); k.greenTree(X, y + H + 0.1, z + 0.2, 0.4); k.beacon(X, y + H + 0.25, z); }
      },
    ],
    cocoon: [
      (k, x, y, z, W, h, i) => {                           // 100+: a finance tower in silver glass, the corners cut away towards the top like a crystal
        const w = Math.min(W, 2.6) - 0.06, a = w / 2, b = 0.49, p = y + 0.6, t = y + h - 0.1, c = Math.min(0.42, w * 0.34); podium(k, x, y, z, W, 0.6, '#dfe6e4', i); const A = (sx, sz) => [x + sx * a, p, z + sz * b], T = (sx, sz) => [x + sx * a, t, z + sz * b], U = (sx, sz) => [x + sx * (a - c), t, z + sz * b], V = (sx, sz) => [x + sx * a, t, z + sz * (b - c)], n = (H) => Math.round(H / 0.42) * 2 / 16, uv = (len) => [0, 0, Math.max(2, Math.round(len / 0.36) * 2) / 16, n(t - p)]; k.wall(A(-1, 1), A(1, 1), U(1, 1), T(-1, 1), '#a9cfd8', i, uv(w)); k.wall(A(1, 1), A(1, -1), T(1, -1), V(1, 1), '#c8dde0', i, uv(0.98)); k.wall(A(1, -1), A(-1, -1), U(-1, -1), T(1, -1), '#a9cfd8', i, uv(w)); k.wall(A(-1, -1), A(-1, 1), T(-1, 1), V(-1, -1), '#c8dde0', i, uv(0.98)); for (const s of [1, -1]) k.solid(A(s, s), V(s, s), U(s, s), U(s, s), '#eef6f7', i);
        k.solid(T(-1, 1), U(1, 1), V(1, 1), T(1, -1), '#dfe8ea', i); k.solid(T(-1, 1), T(1, -1), U(-1, -1), V(-1, -1), '#dfe8ea', i); for (const s of [1, -1]) { k.beam(A(s, s), U(s, s), 0.035, '#ffffff', i); k.beam(A(s, s), V(s, s), 0.035, '#ffffff', i); } lit(k, x - a, p, z + b, 0.045, t - p, 0.045, '#bfe6ff', i); k.box(x, t, z, w * 0.4, 0.22, 0.4, '#c8dde0', i); k.lawn(x, t + 0.01, z, w * 0.3, 0.3, i); k.beacon(x, t + 0.3, z);
      },
    ],
    garden: [
      (k, x, y, z, W, h, i) => {                           // an orchid garden: arches covered with yellow flowers, beds in white and violet
        k.lawn(x, y, z, 1.06, 1.06, i); path(k, x, y, z, 0.24, 1.06, i, '#e6ddcf'); for (const b of [-0.32, -0.04, 0.24]) { const p = (t) => [x - Math.cos(t * 3.1416) * 0.18, y + 0.24 + Math.sin(t * 3.1416) * 0.18, z + b]; for (const s of [-0.18, 0.18]) k.box(x + s, y, z + b, 0.045, 0.24, 0.045, '#6fae5a', i); for (let q = 0; q < 6; q++) k.beam(p(q / 6), p((q + 1) / 6), 0.06, q % 2 ? '#f6cf3f' : '#e9b92f', i); } for (const s of [-1, 1]) for (let b = 0; b < 4; b++) { k.box(x + s * 0.36, y, z - 0.38 + b * 0.25, 0.28, 0.07, 0.15, '#4d9a4b', i); for (let q = 0; q < 4; q++) k.box(x + s * 0.36 - 0.1 + q * 0.065, y + 0.07, z - 0.38 + b * 0.25, 0.045, 0.07 + (q % 2) * 0.03, 0.045, ['#b58ae0', '#ffffff', '#e07fc0', '#c9a5f0'][b], i); } palm(k, x - 0.46, y, z - 0.46, 0.9, i); palm(k, x + 0.46, y, z - 0.46, 0.9, i);
      },
      (k, x, y, z, W, h, i) => {                           // a playground between the blocks: a climbing net, a rain shelter, soft ground in two blues
        k.lawn(x, y, z, 1.06, 1.06, i); k.rounded(x - 0.1, y, z + 0.08, 0.025, 0.4, 0.38, () => 1, '#5fb3c9', i, 1, 16); k.rounded(x - 0.1, y + 0.01, z + 0.08, 0.022, 0.24, 0.22, () => 1, '#a9dbe3', i, 1, 14); k.box(x - 0.1, y, z + 0.08, 0.03, 0.62, 0.03, '#e4572e', i); for (let q = 0; q < 8; q++) { const a = q * 0.785, P = (r, H) => [x - 0.1 + Math.cos(a) * r, y + H, z + 0.08 + Math.sin(a) * r], Q = (r, H) => [x - 0.1 + Math.cos(a + 0.785) * r, y + H, z + 0.08 + Math.sin(a + 0.785) * r]; k.beam(P(0, 0.6), P(0.26, 0.03), 0.012, '#f2b134', i); for (const [r, H] of [[0.09, 0.4], [0.18, 0.2]]) k.beam(P(r, H), Q(r, H), 0.01, '#f2b134', i); } pavilion(k, x + 0.36, y, z - 0.32, 0.28, 0.28, 0.4, '#1f9e94', '#f4f4ee', i); k.bench(x + 0.36, y + 0.05, z - 0.3, i); tree(k, x - 0.4, y, z - 0.4, 0.24, 0.95, 'flat', LEAF[0], i); hedge(k, x + 0.2, y, z + 0.48, 0.5, 0.08, i);
      },
    ],
    pond: [
      (k, x, y, z, W, h, i) => {                           // giant water lilies, a boardwalk just above the water, tall grass
        k.lawn(x, y, z, 1.1, 1.1, i); k.pond(x, y, z + 0.06, 0.49, 0.42, i); for (const [a, b, r] of [[-0.24, 0.16, 0.12], [0.02, 0.28, 0.1], [0.26, 0.16, 0.13], [-0.06, 0.06, 0.09]]) { k.rounded(x + a, y + 0.035, z + b, 0.03, r, r, (t) => 0.92 + t * 0.08, '#6fae5a', i, 1, 12); k.box(x + a + r * 1.15, y + 0.05, z + b, 0.05, 0.05, 0.05, '#f3b5cc', i); } for (let q = 0; q < 5; q++) k.box(x - 0.44 + q * 0.22, y + 0.06, z - 0.14 - (q % 2) * 0.05, 0.23, 0.03, 0.15, '#a8784e', i); for (let q = 0; q < 12; q++) k.box(x - 0.44 + k.rnd() * 0.3, y, z + 0.38 + k.rnd() * 0.12, 0.016, 0.18 + k.rnd() * 0.12, 0.016, '#8fb84f', i); tree(k, x - 0.36, y, z - 0.42, 0.28, 1, 'flat', LEAF[0], i); palm(k, x + 0.38, y, z - 0.42, 1.05, i); palm(k, x + 0.48, y, z - 0.3, 0.8, i);
      },
    ],
    tree: [
      null,
      (k, x, y, z, W, h, i) => {                           // a travellers' palm, one flat fan of long leaves
        k.lawn(x, y, z, 1, 1, i); k.box(x, y, z, 0.09, 0.4, 0.09, '#9a8874', i); for (let q = 0; q < 11; q++) { const a = 0.35 + (q / 10) * 2.44, c = Math.cos(a), s = Math.sin(a), P = (r, w, e) => [x + c * r - s * w, y + 0.36 + s * r + c * w, z + e]; k.solid(P(0, -0.012, 0), P(0, 0.012, 0), P(0.34, 0.02, 0.01), P(0.34, -0.02, 0.01), '#a9c070', i); k.solid(P(0.32, -0.05, 0.01), P(0.32, 0.05, 0.01), P(0.8, 0.03, 0.05), P(0.8, -0.03, 0.05), q % 2 ? '#5fae55' : '#4d9a4b', i); }
      },
      (k, x, y, z, W, h, i) => { k.lawn(x, y, z, 1, 1, i); tree(k, x, y, z, 0.3, 1.6, 'round', '#3f8a4a', i, 0.42); k.bench(x + 0.24, y, z + 0.28, i); },
    ],
    meadow: [
      (k, x, y, z, W, h, i) => {                           // a river without concrete: rocks and grass along a stream, stepping stones, wide rain trees
        k.lawn(x, y, z, W + 0.06, 1.1, i); const N = Math.max(4, Math.round(W / 0.4)), c = (q) => z + 0.1 + Math.sin(q * 0.9) * 0.1, X = (q) => x - W / 2 - 0.03 + (q / N) * (W + 0.06), t = y + 0.03; for (let q = 0; q < N; q++) { k.pool([X(q), t, c(q) + 0.14], [X(q + 1), t, c(q + 1) + 0.14], [X(q + 1), t, c(q + 1) - 0.14], [X(q), t, c(q) - 0.14], '#ffffff', i); for (const s of [-1, 1]) if (k.rnd() < 0.8) rock(k, X(q + 0.5), y, c(q + 0.5) + s * 0.17, 0.05 + k.rnd() * 0.05, i, k.pick(['#a9b0ac', '#8d9697', '#c3c6bd'])); if (k.rnd() < 0.6) for (let e = 0; e < 4; e++) k.box(X(q) + k.rnd() * 0.2, y, c(q) + 0.24, 0.016, 0.14 + k.rnd() * 0.1, 0.016, '#8fb84f', i); }
        for (let q = 0; q < 4; q++) k.box(x + (q % 2) * 0.03, y + 0.02, c(N / 2) - 0.12 + q * 0.08, 0.12, 0.05, 0.055, '#c3c6bd', i); row(x, W, 1.05, (Q, w, q) => { tree(k, Q, y, z - 0.36, 0.42, 1.05 + k.rnd() * 0.2, 'flat', LEAF[q % 3], i, 0.42); k.bench(Q + 0.3, y, z - 0.24, i); }); path(k, x, y, z + 0.47, W + 0.06, 0.13, i, '#d9a08a');
      },
    ],
    corner: [
      (k, x, y, z) => { k.lawn(x, y, z, 1.2, 1.2); path(k, x, y, z + 0.06, 0.9, 0.7); for (let a = 0; a < 3; a++) for (let b = 0; b < 2; b++) { k.box(x - 0.28 + a * 0.28, y + 0.02, z - 0.06 + b * 0.28, 0.2, 0.1, 0.18, '#a8784e'); k.box(x - 0.28 + a * 0.28, y + 0.12, z - 0.06 + b * 0.28, 0.17, 0.06 + ((a + b) % 3) * 0.04, 0.15, LEAF[(a + b) % 3]); if ((a + b) % 2) k.box(x - 0.28 + a * 0.28, y + 0.2, z - 0.06 + b * 0.28, 0.05, 0.05, 0.05, '#e4572e'); } tree(k, x + 0.4, y, z - 0.4, 0.28, 1, 'flat', LEAF[0]); palm(k, x - 0.42, y, z - 0.4, 0.95); },   // a neighbours' vegetable garden
      null,
      (k, x, y, z) => { k.lawn(x, y, z, 1.2, 1.2); tree(k, x, y, z - 0.06, 0.5, 1.2, 'flat', LEAF[1], undefined, 0.42); k.bench(x + 0.3, y, z + 0.34); k.flowers(x - 0.3, y, z + 0.42, 0.4, 0.18); },
    ],
  },
  kerb: {                                                  // rain trees that shade the whole street, pink bougainvillea, slim silver lamps
    light: '#eef4ff', skip: [26, 24.8],
    lamp(k, x, y, z) { k.box(x, y, z, 0.03, 1, 0.03, '#cfd8dc'); k.beam([x, y + 0.97, z], [x, y + 1.02, z + 0.16], 0.025, '#cfd8dc'); lit(k, x, y + 0.99, z + 0.16, 0.06, 0.025, 0.12, '#f4faff'); },
    tree(k, x, y, z, s = 1) { if (k.rnd() < 0.3) palm(k, x, y, z, 0.95 * s); else tree(k, x, y, z, 0.27 * s, (0.98 + k.rnd() * 0.12) * s, 'flat', k.pick(LEAF), undefined, 0.5); },
    side(k, x, y, a, b) { for (let q = 0; q < 5; q++) { const Z = a + ((b - a) * (q + 0.5)) / 5; k.box(x, y, Z, 0.13, 0.08, 0.36, '#dfe6e4'); k.box(x, y + 0.08, Z, 0.13, 0.08, 0.34, '#4d9a4b'); for (const t of [-0.1, 0.02, 0.12]) k.box(x + t * 0.2, y + 0.15, Z + t, 0.06, 0.05, 0.06, k.pick(['#d9479a', '#e87ab8', '#ffffff'])); } },
    quay: [(k, x, y, z) => { palm(k, x - 0.25, y, z, 1.4); palm(k, x + 0.3, y, z, 1.2); }, (k, x, y, z) => { k.bench(x - 0.2, y, z); k.flowers(x + 0.35, y, z, 0.4, 0.3); }, (k, x, y, z) => pavilion(k, x, y, z, 0.6, 0.5, 0.5, '#dfe6e4', '#8fa0a6')],
  },
  terrain: [['hill', -3, -4, 12, 4], ['hill', 12, 5, 9, 3]],
  block: { size: [-36, 55.5, -33, 34], land: ['left'] },
  tells: {     // what each model and its other versions are, for the person who walks past
    tree: ['Rain tree', null, 'A travellers\' palm|One flat fan of long leaves'],
    meadow: [null, 'A river without concrete|Rocks and grass along a stream, stepping stones, wide rain trees'],
    house: ['Shophouse|Two shophouses side by side, with a shaded walkway in front', 'A black-and-white bungalow on low arches|Dark frames, striped blinds, a wide tiled roof, a big lawn', 'A new terrace house|Grey stone, wooden slats, a green roof garden, a small pool'],
    garden: [null, 'An orchid garden|Arches covered with yellow flowers, beds in white and violet', 'A playground between the blocks|A climbing net, a rain shelter, soft ground in two blues'],
    shop: ['Housing block|Public housing block: open ground floor, long corridors, a bold colour', 'Flats of the 1930s|White, round ends, long lines, a shaded walk below, a spiral stair behind', 'A food hall|Stalls under a big airy roof with a raised middle, round tables, homes above the back'],
    pond: [null, 'Giant water lilies|A boardwalk just above the water, tall grass'],
    office: ['Glass tower|Glass tower with planted gaps', 'A round block of homes|Windows all around, one bold band of colour, washing on poles', 'A green office|Planted terraces that climb around the corner of a glass box'],
    round: ['Garden tower|Curved garden terraces', 'Long blocks of homes stacked crosswise|With gardens on every roof they leave free'],
    twin: ['Sky bridge flats|Tall flats joined by two garden bridges', 'Two rounded towers of white rings|With green valleys of plants between the rings'],
    cocoon: ['Vine tower|A red mesh tower with climbing plants and three open sky gardens', 'A finance tower in silver glass|The corners cut away towards the top like a crystal'],
    sky: ['Sky garden tower|A pinstriped high-rise whose fins part to show a hanging garden'],
  },
  secrets: [   // stories about the city, for the person who walks there
    { kind: 'plaque', sign: 'Temasek', title: 'Half fish, half lion', text: 'The Merlion has the body of a fish, because Singapore was once a fishing village called Temasek. The lion\'s head is for its later name, Singapura. The statue from 1972 is 8.6 metres tall.', link: 'https://en.wikipedia.org/wiki/Merlion' },
    { kind: 'shop', sign: 'Hawker centre', title: 'Dinner for everyone', text: 'In a hawker centre you eat the food of many peoples under one roof. UNESCO put this culture on its heritage list in 2020. In 2016 two food stalls even got a Michelin star.', link: 'https://en.wikipedia.org/wiki/Hawker_centre' },
    { kind: 'shop', sign: 'Singapore Sling', title: 'A drink from the Long Bar', text: 'The Singapore Sling is said to come from Ngiam Tong Boon, who worked behind the Long Bar of Raffles Hotel before 1915. People still argue about the true story.', link: 'https://en.wikipedia.org/wiki/Singapore_Sling' },
    { kind: 'gem', sign: 'Botanic Gardens', title: 'A garden for the world', text: 'The Botanic Gardens, founded in 1859, are the only tropical garden on the UNESCO World Heritage List. Orchids there are named after guests of the country.', link: 'https://en.wikipedia.org/wiki/Singapore_Botanic_Gardens' },
    { kind: 'shop', sign: 'Chicken rice', title: 'The dish from Hainan', text: 'People from the island of Hainan brought this dish along and changed it here. The secret is the rice: it is cooked in the stock of the chicken.', link: 'https://en.wikipedia.org/wiki/Hainanese_chicken_rice' },
    { kind: 'gem', sign: 'Singlish', title: 'Can lah!', text: 'Singlish mixes English with Malay, Hokkien, Cantonese and Tamil. The government asks people to speak standard English, but the small word lah has been in the Oxford English Dictionary since 2000.', link: 'https://en.wikipedia.org/wiki/Singlish' },
    { kind: 'gem', sign: 'Bukit Timah', title: 'A rainforest in the city', text: 'About 15 kilometres from the towers stands one of the last old rainforests of Singapore. Its hill is the highest in the country, at about 165 metres.', link: 'https://en.wikipedia.org/wiki/Bukit_Timah_Nature_Reserve' },
    { kind: 'gem', sign: 'Supertrees', title: 'Trees that catch the sun', text: 'The Supertrees are gardens that grow upwards, 25 to 50 metres high, with solar cells on top. The Flower Dome beside them is the largest glass greenhouse in the world.', link: 'https://en.wikipedia.org/wiki/Gardens_by_the_Bay' },
    { kind: 'plaque', sign: 'Singapura', title: 'A small island that grows', text: 'The name comes from Sanskrit and means lion city. Singapore has been independent since 9 August 1965, has four official languages, and has made its land much bigger by filling in the sea.', link: 'https://en.wikipedia.org/wiki/Singapore' },
    { kind: 'lantern', sign: 'Sri Mariamman', title: 'Walking on fire', text: 'The oldest Hindu temple of Singapore, founded in 1827, stands in the middle of Chinatown. Once a year, before Deepavali, people walk over hot coals there.', link: 'https://en.wikipedia.org/wiki/Sri_Mariamman_Temple,_Singapore' },
    { kind: 'shop', sign: 'Kaya toast', title: 'Breakfast from the ships', text: 'Toast with butter and sweet coconut jam, soft eggs and a strong coffee: that is breakfast here. Cooks from Hainan are believed to have made it first on British ships.', link: 'https://en.wikipedia.org/wiki/Kaya_toast' },
    { kind: 'lantern', sign: 'Chingay', title: 'A parade instead of firecrackers', text: 'In 1972 firecrackers were forbidden because of fires. To cheer people up at the Lunar New Year, a parade went through the streets in 1973. Chingay has come back ever since.', link: 'https://en.wikipedia.org/wiki/Chingay_Parade' },
  ],
  places: [{ name: 'Marina Bay Sands', is: 'Three towers of 55 floors, with one long pool on top', at: [30.2, 14.6, -23] }, { name: 'ArtScience Museum', is: 'A museum like a lotus, its roof catches the rain', at: [28.2, 5.1, -9.2] }, { name: 'Esplanade', is: 'Theatre from 2002 under spiky shells, people call it the big durian', at: [28.2, 3.2, 9.2], find: 'Esplanade - Theatres on the Bay, Singapore' }, { name: 'Supertree Grove', is: 'Gardens that grow upwards, 25 to 50 metres high', at: [-27.4, 14.4, 5.2] }, { name: 'Singapore Flyer', is: 'A wheel of 165 metres, the tallest in the world until 2014', at: [-27.2, 15.5, -9.5] }, { name: 'Helix Bridge', is: 'A bridge for walkers from 2010, twisted like DNA', at: [35, 3.2, 19.5] }],   // each gets a small pin that opens Google Maps
  landmarks({ THREE, add, slab, std, box, block, beam, beacon, solid, wall, greenTree, scene, parkMat, landMat, waterMat, onMode }) {
    // thin steel drawn as one instanced mesh, so it can glow at night
    const struts = (list, mat, t) => {
      const o = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat, list.length), d = new THREE.Object3D();
      list.forEach(([a, b], i) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b); d.position.copy(A).lerp(B, 0.5); d.lookAt(B); d.scale.set(t, t, A.distanceTo(B) + t * 0.5); d.updateMatrix(); o.setMatrixAt(i, d.matrix); });
      o.castShadow = true; o.frustumCulled = false; scene.add(o);
    };
    const chain = (n, at) => Array.from({ length: n }, (_, i) => [at(i / n), at((i + 1) / n)]);
    const steel = std({ color: '#f1f4f6' }), frond = std({ color: '#b0608f' }), bark = std({ color: '#ffffff', vertexColors: true });
    onMode((mode, c) => { steel.emissive.set(c.steel); steel.emissiveIntensity = 0.55; frond.emissive.set(c.frond); frond.emissiveIntensity = 0.75; bark.emissive.set(c.frond); bark.emissiveIntensity = 0.12; });

    add(slab(30, 17, 5, 1.19), landMat, 32, -1.2, -23); add(slab(27, 13.5, 4, 0.05), parkMat, 32, 0, -23.5);
    add(slab(8.4, 12.4, 3.6, 0.05), parkMat, -27.6, 0, 5); add(slab(8.4, 7.5, 3, 0.05), parkMat, -27.6, 0, -9); add(slab(8, 14, 3, 0.05), parkMat, 28, 0, 5.5);
    add(slab(15, 11, 5, 1.1), parkMat, 47, -1.2, 27);

    // Marina Bay Sands: three towers on splayed legs under one long roof garden, with the overhang on the left as seen from the bay
    { const C = [30.2, -23], K = 0.82, U = [0.985 * K, -0.17 * K], P = (u, y, v) => [C[0] + u * U[0] - v * U[1], y, C[1] + u * U[1] + v * U[0]], H = 12.6, N = 10, glass = '#cfe1e6', conc = '#e9e6dc';
      const front = (t) => 0.95 + 0.9 * Math.pow(1 - Math.min(1, t / 0.75), 2), back = (t) => -0.95 - 2.5 * Math.pow(1 - Math.min(1, t / 0.75), 1.8);
      for (const c of [-6.5, 0, 6.5]) for (let j = 0; j < N; j++) {
        const t0 = j / N, t1 = (j + 1) / N, y0 = 0.05 + t0 * H, y1 = 0.05 + t1 * H, a = c - 2.15, b = c + 2.15, uv = [0, (j * 6) / 16, 20 / 16, ((j + 1) * 6) / 16];
        const legs = [[front(t0), Math.max(front(t0) - 0.95, 0), front(t1), Math.max(front(t1) - 0.95, 0)], [Math.min(back(t0) + 0.95, 0), back(t0), Math.min(back(t1) + 0.95, 0), back(t1)]];
        for (const [f0, k0, f1, k1] of legs) {
          wall(P(a, y0, f0), P(b, y0, f0), P(b, y1, f1), P(a, y1, f1), glass, -1, uv); wall(P(b, y0, k0), P(a, y0, k0), P(a, y1, k1), P(b, y1, k1), glass, -1, uv);
          solid(P(a, y0, k0), P(a, y0, f0), P(a, y1, f1), P(a, y1, k1), conc); solid(P(b, y0, f0), P(b, y0, k0), P(b, y1, k1), P(b, y1, f1), conc);
        }
      }
      // the roof garden: a long hull, pointed at both ends
      const L0 = -13, L1 = 9.6, S = 26, half = (s) => 1.75 * Math.pow(Math.sin(Math.PI * (0.06 + 0.88 * s)), 0.55), bow = (s) => 0.9 * (4 * (s - 0.5) ** 2) - 0.3, st = (s, k, y) => P(L0 + (L1 - L0) * s, H + y, bow(s) + k * half(s));
      for (let i = 0; i < S; i++) { const s = i / S, e = (i + 1) / S;
        solid(st(s, 1, 0.75), st(e, 1, 0.75), st(e, 1, 1.15), st(s, 1, 1.15), '#f7f8f6'); solid(st(s, 0.55, 0.05), st(e, 0.55, 0.05), st(e, 1, 0.75), st(s, 1, 0.75), '#c9d3d6');
        solid(st(e, -1, 0.75), st(s, -1, 0.75), st(s, -1, 1.15), st(e, -1, 1.15), '#f7f8f6'); solid(st(e, -0.55, 0.05), st(s, -0.55, 0.05), st(s, -1, 0.75), st(e, -1, 0.75), '#c9d3d6');
        solid(st(s, -0.55, 0.05), st(e, -0.55, 0.05), st(e, 0.55, 0.05), st(s, 0.55, 0.05), '#aebbc0'); solid(st(s, 1, 1.1), st(e, 1, 1.1), st(e, -1, 1.1), st(s, -1, 1.1), '#d8cfb4');
        if (i > 8 && i < 20) solid(st(s, -0.1, 1.16), st(e, -0.1, 1.16), st(e, -0.8, 1.16), st(s, -0.8, 1.16), '#33b6d8');
        if (i > 3 && i < 24 && i % 2) greenTree(...st(s, 0.45, 1.1), 0.75); }
      for (const s of [0.36, 0.62, 0.84]) { const p = st(s, 0, 1.1); block(p[0], p[1], p[2], 1.3, 0.55, 0.9, '#f1efe6', -1); }
      beacon(...st(0.02, 0, 1.4)); beacon(...st(0.98, 0, 1.4));
      // low curved roofs between the towers and the water
      for (const [u, w, h] of [[-7, 5.6, 1.9], [0, 5.6, 2.3], [7, 5.6, 1.9]]) for (let k = 0; k < 8; k++) { const q = (n) => { const a = (n / 8) * Math.PI * 0.62; return [4.9 - 2.6 * (1 - Math.cos(a)) / 1.4, h * Math.sin(a)]; }, [v0, y0] = q(k), [v1, y1] = q(k + 1), a = u - w / 2, b = u + w / 2;
        solid(P(a, y0, v0), P(b, y0, v0), P(b, y1, v1), P(a, y1, v1), k % 2 ? '#dfe6e6' : '#b8cbd0'); solid(P(a, y0, v0), P(a, y1, v1), P(a, 0, v1), P(a, 0, v0), conc); solid(P(b, y0, v0), P(b, 0, v0), P(b, 0, v1), P(b, y1, v1), conc); }
    }

    // ArtScience Museum: ten white fingers opening like a lotus over a round pond
    { const X = 28.2, Z = -9.2; add(new THREE.CylinderGeometry(3.9, 3.9, 0.08, 40), waterMat, X, 0.05, Z);
      box(X, 0, Z, 1.5, 0.7, 1.5, '#dfe3e2');
      for (let k = 0; k < 10; k++) { const a = (k / 10) * 6.283 + 0.2, big = 0.5 + 0.5 * Math.cos(a + 0.9), L = 2.1 + big * 1.3, h = 1.5 + big * 2.5, M = 7;
        const at = (t, s, dip) => { const r = 0.3 + L * Math.pow(t, 0.75), w = (0.24 + 0.8 * Math.pow(Math.sin(Math.PI * (0.06 + 0.72 * t)), 0.9)) * s; return [X + Math.cos(a) * r - Math.sin(a) * w, 0.35 + h * Math.pow(t, 1.7) + (dip ? 0 : 0.35 + 0.25 * t), Z + Math.sin(a) * r + Math.cos(a) * w]; };
        for (let j = 0; j < M; j++) { const t = j / M, e = (j + 1) / M; for (const s of [-1, 1]) solid(at(t, 0, 1), at(e, 0, 1), at(e, s, 0), at(t, s, 0), '#fbfaf5'); solid(at(t, -1, 0), at(e, -1, 0), at(e, 1, 0), at(t, 1, 0), '#e6e9e6'); }
        solid(at(1, 0, 1), at(1, 1, 0), at(1, -1, 0), at(1, -1, 0), '#b4ccd4'); } }

    // Esplanade: two spiky domes
    for (const [X, Z, rx, rz, h] of [[28.2, 9.2, 3.1, 2.5, 2.5], [28, 3.4, 2.7, 2.3, 2.1]]) { const R = 7, K = 22, at = (k, j, o = 1) => { const a = (k / K) * 6.283, b = (j / R) * 1.571; return [X + Math.cos(a) * Math.cos(b) * rx * o, 0.35 + Math.sin(b) * h * o, Z + Math.sin(a) * Math.cos(b) * rz * o]; };
      block(X, 0, Z, rx * 1.5, 0.5, rz * 1.5, '#efe8d8', -1);
      for (let j = 0; j < R; j++) for (let k = 0; k < K; k++) { const a = at(k + 1, j), b = at(k, j), c = at(k, j + 1), d = at(k + 1, j + 1), tip = at(k + 0.5, j + 0.15, 1.13); solid(a, b, c, d, '#8f9a8a'); if (j < R - 1) { solid(c, d, tip, tip, '#d9c48f'); solid(b, c, tip, tip, '#bfa873'); solid(d, a, tip, tip, '#e6d5a6'); } } }

    // Supertrees
    { const wires = [], grove = [[-27.4, 5.2, 14, 2.9], [-29.7, 1.6, 10.6, 2.2], [-25.6, 9, 10.6, 2.2], [-29.9, 7.6, 8.2, 1.8], [-25.2, 1.2, 7.4, 1.7], [-28.8, 10.3, 6.2, 1.5]], tones = ['#4f8f4a', '#8d4a78', '#6aa556', '#b0587f', '#3f7f4c'].map((c) => new THREE.Color(c));
      for (const [X, Z, H, R] of grove) { const w = 0.16 + R * 0.1, prof = Array.from({ length: 12 }, (_, i) => new THREE.Vector2(w * (1.35 - 0.6 * (i / 11)), (H * 0.8 * i) / 11)), g = new THREE.LatheGeometry(prof, 14).toNonIndexed(), n = g.attributes.position.count, col = new Float32Array(n * 3);
        for (let f = 0; f < n; f += 6) for (let v = 0; v < 6; v++) tones[(((f / 6) % 14) * 3 + (((f / 6) / 14 | 0) * ((f / 6) % 3))) % 5].toArray(col, (f + v) * 3);
        g.setAttribute('color', new THREE.BufferAttribute(col, 3)); add(g, bark, X, 0.05, Z).castShadow = true;
        const N = 20, at = (k, t) => { const a = (k / N) * 6.283, r = w * 0.85 + (R - w) * Math.pow(t, 2.1); return [X + Math.cos(a) * r, H * (0.5 + 0.5 * Math.pow(t, 0.72)), Z + Math.sin(a) * r]; };
        for (let k = 0; k < N; k++) { wires.push(...chain(6, (t) => at(k, t))); for (const [t, e] of [[0.72, 0.88], [0.88, 1]]) { wires.push([at(k, t), at(k + 1, e)]); } for (const t of [0.72, 0.88, 1]) wires.push([at(k, t), at(k + 1, t)]); }
        add(new THREE.CylinderGeometry(R * 0.42, w * 0.7, H * 0.1, 18), std({ color: '#e8e2d2' }), X, H * 0.85, Z); }
      struts(wires, frond, 0.1);
      // the walkway bends past the tallest tree
      const walk = (t, o = 0) => { const a = [-29.7, 1.6], b = [-25.6, 9], c = [-23.6, 3.9], q = (i) => (1 - t) ** 2 * a[i] + 2 * t * (1 - t) * c[i] + t * t * b[i]; return [q(0) + o, 5.6, q(1)]; };
      for (const [a, b] of chain(14, walk)) beam(a, b, 0.3, '#f2b134'); for (const o of [-0.2, 0.2]) for (const [a, b] of chain(14, (t) => { const p = walk(t, o); p[1] += 0.4; return p; })) beam(a, b, 0.06, '#f7e3a8'); }

    // Singapore Flyer
    { const C = new THREE.Vector3(-27.2, 8.1, -9.5), n = new THREE.Vector3(0.48, 0, 0.88), u = new THREE.Vector3(0.88, 0, -0.48), R = 6.5, K = 28, at = (k, r, s = 0) => { const a = (k / K) * 6.283; return C.clone().addScaledVector(u, Math.cos(a) * r).addScaledVector(n, s).add(new THREE.Vector3(0, Math.sin(a) * r, 0)).toArray(); };
      const rim = [], spokes = []; for (let k = 0; k < K; k++) { for (const s of [-0.28, 0.28]) { rim.push([at(k, R, s), at(k + 1, R, s)]); spokes.push([at(k, 0.3, s * 2), at(k, R, s)]); } rim.push([at(k, R - 0.45), at(k + 1, R - 0.45)], [at(k, R, -0.28), at(k, R, 0.28)], [at(k, R, 0.28), at(k + 1, R - 0.45)]); }
      struts(rim, steel, 0.12); struts(spokes, steel, 0.035);
      const pod = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.2, 0.5, 4, 10), std({ color: '#cfe6ee', emissive: '#ffd9a0' }), K), d = new THREE.Object3D(); onMode((mode) => (pod.material.emissiveIntensity = mode === 'night' ? 0.8 : 0));
      for (let k = 0; k < K; k++) { d.position.set(...at(k, R + 0.38)); d.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n); d.updateMatrix(); pod.setMatrixAt(k, d.matrix); } pod.frustumCulled = false; scene.add(pod);
      const foot = (a, s) => C.clone().addScaledVector(u, a).addScaledVector(n, s).setY(0).toArray(), hub = (s) => C.clone().addScaledVector(n, s).toArray();
      for (const s of [-1, 1]) for (const a of [-2.4, 2.4]) beam(foot(a, s * 1.7), hub(s * 0.9), 0.36, '#e6eaec'); beam(hub(-1.1), hub(1.1), 0.7, '#cfd6da');
      block(C.x, 0, C.z, 4.6, 0.95, 3, '#dfe6e6', -1); box(C.x, 0.95, C.z, 4.8, 0.1, 3.2, '#5fae55'); }

    // Helix Bridge, from the main island to the green islet
    { const A = new THREE.Vector3(27, 1.1, 14.5), B = new THREE.Vector3(43, 1.1, 24.5), D = B.clone().sub(A).normalize(), S = new THREE.Vector3(-D.z, 0, D.x), at = (t, a, r) => A.clone().lerp(B, t).addScaledVector(S, Math.cos(a) * r).add(new THREE.Vector3(0, 0.5 + Math.sin(a) * r, 0)).toArray(), lines = [];
      for (const p of [0, 3.1416]) { lines.push(...chain(110, (t) => at(t, t * 44 + p, 1.25)), ...chain(110, (t) => at(t, -t * 44 + p, 1.05))); } struts(lines, steel, 0.09);
      beam(A.toArray(), B.toArray(), 0.5, '#8b959d');
      for (const t of [0.2, 0.4, 0.6, 0.8]) { const p = A.clone().lerp(B, t); for (const s of [-0.5, 0.5]) beam([p.x + s, -1.2, p.z], [p.x, 0.9, p.z], 0.16, '#cfd6da'); } }
  },

  trees({ rnd, quietTree, greenTree }) {
    const ring = (n, X, Z, rx, rz, q0, q1, share) => { for (let i = 0; i < n; i++) { const a = rnd() * 6.283, q = q0 + rnd() * (q1 - q0); (rnd() < share ? quietTree : greenTree)(X + Math.cos(a) * rx * q, 0.05, Z + Math.sin(a) * rz * q, 0.7 + rnd() * 0.6); } };
    ring(34, -27.6, 5, 3.9, 5.8, 0.75, 0.98, 0.35); ring(20, -27.6, -9, 3.9, 3.4, 0.75, 0.98, 0.3); ring(24, 28, 6, 3.8, 6.6, 0.9, 1, 0.35); ring(40, 32, -23, 12.8, 6, 0.82, 0.98, 0.25);
    for (let i = 0; i < 26; i++) { const a = rnd() * 6.283, q = 0.35 + rnd() * 0.5; greenTree(47 + Math.cos(a) * 5.6 * q, -0.1, 27 + Math.sin(a) * 4 * q, 1 + rnd()); }
  },

  backdrop({ THREE, far, bob, onMode }) {                        // ships at anchor in the strait and low green islands
    const M = () => new THREE.MeshBasicMaterial({ fog: false }), hill = M(), hull = M(), deck = M(), put = (g, m, x, y, z, to = far) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); to.add(o); };
    for (const [x, w, h] of [[-190, 80, 9], [-95, 60, 6], [40, 75, 8], [135, 60, 12], [230, 90, 8]]) { const g = new THREE.SphereGeometry(1, 28, 10, 0, 6.283, 0, 1.571); g.scale(w, h, 12); put(g, hill, x, -3, -520); }
    for (const [x, z, s] of [[-105, -300, 1], [-40, -340, 0.9], [22, -290, 1.1], [75, -330, 1], [130, -280, 1]]) {
      const ship = new THREE.Group(); ship.position.set(x, 0, z); far.add(ship); bob(ship, 14); const b = new THREE.Shape(); b.moveTo(-13 * s, 0); b.lineTo(12 * s, 0); b.lineTo(15 * s, 3 * s); b.lineTo(-14 * s, 3 * s); put(new THREE.ShapeGeometry(b), hull, 0, -1.2, 0, ship);
      put(new THREE.PlaneGeometry(3.4 * s, 5 * s), deck, -10 * s, -1.2 + 5.4 * s, 0, ship); for (let k = 0; k < 5; k++) put(new THREE.PlaneGeometry(3 * s, (1.4 + ((k * 7) % 3) * 0.8) * s), k % 2 ? hull : deck, -5.500 * s + k * 3.300 * s, -1.2 + (3.7 + ((k * 7) % 3) * 0.4) * s, 0, ship); }
    onMode((mode, c, low) => { hill.color.set(c.hill).lerp(low, 0.35); hull.color.set(c.hull).lerp(low, 0.25); deck.color.set(c.deck).lerp(low, 0.25); });
  },

  models: {
    tree({ lawn, box, solid, rnd, pick }, x, y, z, W, h, i) {    // rain tree: a wide, flat umbrella
      lawn(x, y, z, 1.02, 1.02, i); box(x, y, z, 0.1, 0.5, 0.1, '#6b4a3c', i);
      const N = 9, r = 0.44 + rnd() * 0.1, b = y + 0.42 + rnd() * 0.12, c = pick(LEAF), turn = rnd() * 6, at = (k, q, t) => { const a = (k / N) * 6.283 + turn; return [x + Math.cos(a) * r * q, b + t, z + Math.sin(a) * r * q]; };
      for (let k = 0; k < N; k++) { solid(at(k + 1, 0.3, -0.06), at(k, 0.3, -0.06), at(k, 1, 0.08), at(k + 1, 1, 0.08), '#2f6b3c', i); solid(at(k + 1, 1, 0.08), at(k, 1, 0.08), at(k, 0.86, 0.24), at(k + 1, 0.86, 0.24), c, i); solid(at(k + 1, 0.86, 0.24), at(k, 0.86, 0.24), [x, b + 0.36, z], [x, b + 0.36, z], k % 3 ? c : '#86c464', i); }
    },
    house({ block, box, solid, rnd, pick }, x, y, z, W, h, i) {   // two shophouses side by side, with a shaded walkway in front
      const w = 0.49, d = 0.9, e = h * 0.7, g = Math.min(0.26, e * 0.36), c = pick(HOUSE_ROOFS);
      for (const s of [-1, 1]) { const X = x + s * w / 2, col = pick(SHOPHOUSE);
        box(X, y, z - 0.06, w, g, d - 0.12, '#5a4438', i); for (const q of [-1, 1]) box(X + q * (w / 2 - 0.03), y, z + d / 2 - 0.05, 0.06, g, 0.08, '#fffaf0', i);
        block(X, y + g, z, w - 0.01, e - g, d, col, i); box(X, y + g - 0.02, z + d / 2 + 0.01, w, 0.05, 0.05, '#fffaf0', i); box(X, y + e - 0.03, z, w, 0.05, d + 0.04, '#fffaf0', i); }
      const a = w + 0.01, m = y + e + 0.02, r = y + h - 0.02, f = d / 2 + 0.05;
      solid([x - a, m, z + f], [x + a, m, z + f], [x + a, r, z], [x - a, r, z], c, i); solid([x + a, m, z - f], [x - a, m, z - f], [x - a, r, z], [x + a, r, z], c, i);
      solid([x + a, m, z + f], [x + a, m, z - f], [x + a, r, z], [x + a, r, z], '#f6efe0', i); solid([x - a, m, z - f], [x - a, m, z + f], [x - a, r, z], [x - a, r, z], '#f6efe0', i);
      for (const s of [-1, 0, 1]) { const X = x + s * w; for (const q of [-1, 1]) solid([X - 0.025, m, z + q * f], [X + 0.025, m, z + q * f], [X + 0.025, r + 0.05, z], [X - 0.025, r + 0.05, z], '#fffaf0', i); }
    },
    shop({ block, box, sign, rnd, pick }, x, y, z, W, h, i) {     // public housing block: open ground floor, long corridors, a bold colour
      const w = 0.98, d = 0.66 + rnd() * 0.14, g = 0.26, c = pick(HDB), col = pick(['#f6f3ea', '#efe9dc', '#e6ecec']), top = h - 0.14, F = z + d / 2;
      box(x, y, z, w - 0.2, g, d - 0.3, '#7f8a8c', i); for (const q of [-1, -0.33, 0.33, 1]) for (const s of [-1, 1]) box(x + q * (w / 2 - 0.04), y, z + s * (d / 2 - 0.04), 0.07, g, 0.07, '#fffaf0', i);
      block(x, y + g, z, w, top - g, d, col, i); box(x - w / 2 + 0.11, y + g, z, 0.23, top - g + 0.1, d + 0.06, c, i);
      for (let k = 0; y + g + k * 0.42 < y + top - 0.1; k++) box(x + 0.11, y + g + k * 0.42, F + 0.02, w - 0.24, 0.09, 0.07, k % 3 === 2 ? c : '#fffdf6', i);
      box(x, y + top, z, w + 0.04, 0.06, d + 0.06, '#d8d4c8', i); box(x + 0.2, y + top + 0.06, z, 0.34, 0.08, 0.34, c, i);
      if (rnd() < 0.6) { const k = Math.floor(rnd() * 8), sh = Math.min(1.4, (top - g) * 0.8), q = sh / 4, X = x + w / 2 - 0.05, b = y + top - sh - 0.08; sign([X - q, b, F + 0.07], [X, b, F + 0.07], [X, b + sh, F + 0.07], [X - q, b + sh, F + 0.07], k, i); const R = x + w / 2 + 0.03; sign([R, b, F - 0.1], [R, b, F - 0.1 - q], [R, b + sh, F - 0.1 - q], [R, b + sh, F - 0.1], k, i); }
    },
    office({ block, box, mast, rnd, pick }, x, y, z, W, h, i) {   // glass tower with planted gaps
      const c = pick(OFFICE), w = 0.8 + rnd() * 0.14, n = h > 8 ? 3 : 2, p = 0.5, step = (h - p) / n, s = rnd() < 0.5 ? 1 : -1;
      block(x, y, z, 1.02, p, 1.0, '#e6e1d2', i);
      for (let k = 0; k < n; k++) { const b = y + p + k * step, q = 0.3, ww = w * (1 - k * 0.09), X = x + s * (w - ww) / 2; box(X, b, z, ww * 0.72, q, ww * 0.72, '#6d7f86', i); box(X, b, z, ww, 0.12, ww, pick(LEAF), i); block(X, b + q, z, ww, step - q, ww, c, i); box(X + s * ww * 0.36, b + q, z + ww / 2, ww * 0.12, step - q, 0.05, '#ffffff', i); }
      if (h > 9) mast(x, y + h, z, 0.7, i);
    },
    round({ block, box, rounded, pick }, x, y, z, W, h, i) {      // 25+: curved garden terraces; a streak makes a terraced slab
      const N = Math.max(5, Math.round(h / 1.7)), rx = W * 0.47, step = (h - 0.5) / N; block(x, y, z, W, 0.5, 1.04, '#e6e1d2', i);
      for (let k = 0; k < N; k++) { const q = 1 - 0.05 * (k % 2), b = y + 0.5 + k * step, X = x + (W > 1.5 ? (k % 2 ? 0.1 : -0.1) : 0); rounded(X, b, z, step - 0.2, rx * 0.93 * q, 0.44, () => 1, k % 2 ? '#dfe9e6' : '#a9d2d6', i); rounded(X, b + step - 0.2, z, 0.2, rx * q + 0.03, 0.52, () => 1, '#57a653', i); }
    },
    twin({ block, box, mast, pick }, x, y, z, W, h, i) {          // 50+: tall flats joined by two garden bridges
      const n = W > 3 ? 4 : W > 1.5 ? 3 : 2, w = Math.min((W / n) * 0.74, 1.05), c = pick(HDB), at = (k) => x - W / 2 + w / 2 + (k * (W - w)) / (n - 1), d = W > 1.5 ? 0.9 : 0.76, top = h * 0.97;
      box(x, y, z, W, 0.3, 1.04, '#d9d2c2', i); box(x, y + 0.3, z, W, 0.06, 1.04, '#5fae55', i);
      for (let k = 0; k < n; k++) { const X = at(k); block(X, y + 0.36, z, w, top - 0.36, d, k % 2 ? '#e6ecec' : '#f8f4e8', i); box(X - w * 0.36, y + 0.36, z, w * 0.2, top - 0.36, d + 0.06, c, i); box(X, y + top, z, w * 0.6, h * 0.03, d * 0.6, '#8b95a0', i); mast(X, y + h, z, 0.6, i); }
      for (const t of [0.5, 0.93]) { box(x, y + h * t, z, W, 0.26, d + 0.12, '#fffdf6', i); box(x, y + h * t + 0.26, z, W - 0.05, 0.14, d + 0.02, '#4fa04c', i); }
    },
    cocoon({ block, box, rounded, solid, beacon }, x, y, z, W, h, i) {   // 100+: a red mesh tower with climbing plants and three open sky gardens
      const rx = Math.min(W * 0.5, 1.9), rz = 0.54, N = 4, step = (h - 0.7) / N, K = 18; block(x, y, z, W, 0.7, 1.04, '#e6e1d2', i);
      for (let k = 0; k < N; k++) { const b = y + 0.7 + k * step, H = step - 0.55, last = k === N - 1, at = rounded(x, b, z, last ? step - 0.25 : H, rx, rz, () => 1, k % 2 ? '#cf7a62' : '#bd614b', i);
        for (let v = 0; v < K; v++) { const t = 0.2 + 0.75 * Math.abs(Math.sin(v * 2.4 + k * 1.7)), g = (q, s) => { const p = at(v + q, s); return [x + (p[0] - x) * 1.04, p[1], z + (p[2] - z) * 1.04]; }; if (v % 3) solid(g(0.9, 0), g(0.1, 0), g(0.3, t), g(0.7, t), v % 2 ? '#4fa04c' : '#6dbb58', i); }
        if (!last) { rounded(x, b + H, z, 0.12, rx * 1.06, rz * 1.04, () => 1, '#57a653', i); box(x, b + H + 0.12, z, rx * 1.1, 0.43, rz * 1.1, '#7a4238', i); } }
      rounded(x, y + h - 0.25, z, 0.25, rx * 1.05, rz * 1.04, () => 1, '#fff3e0', i); beacon(x, y + h + 0.1, z);
    },
    sky({ block, box, solid, beacon, rnd, pick }, x, y, z, W, h, i) {   // 200+: a pinstriped high-rise whose fins part to show a hanging garden
      const D = 1.0, w = W - 0.08, g0 = 0.33, g1 = 0.45, base = Math.min(0.7, h * 0.07), top = h * 0.95, fin = '#f7f6f0', glass = '#86aebb';
      box(x, y, z, w * 0.6, base, D * 0.6, '#6d7f86', i); block(x, y + base, z, w - 0.08, h * g0 - base, D - 0.08, glass, i);
      box(x, y + h * g0, z, w - 0.04, 0.1, D - 0.04, '#5fae55', i); box(x, y + h * g0, z, w * 0.82, h * (g1 - g0), D * 0.8, '#3f7a48', i); box(x, y + h * 0.39, z, w - 0.2, 0.08, D - 0.2, '#6dbb58', i);
      block(x, y + h * g1, z, w - 0.08, top - h * g1, D - 0.08, glass, i); box(x, y + top, z, w - 0.1, 0.12, D - 0.1, '#5fae55', i);
      const bush = (X, b, Z) => box(X, b, Z, 0.16 + rnd() * 0.1, 0.16 + rnd() * 0.16, 0.16 + rnd() * 0.08, pick(LEAF), i);
      for (const f of [g0, 0.39, 0.955]) for (let X = -w / 2 + 0.16; X < w / 2 - 0.1; X += 0.2) for (const s of [-1, 1]) bush(x + X, y + h * f + 0.08, z + s * (D / 2 - 0.12));
      // each fin runs the full height and bends aside around the garden and the entrance
      const T = [0, 0.05, 0.1, 0.28, 0.32, 0.36, 0.42, 0.46, 0.5, 1], face = (len, put) => { const n = Math.max(5, Math.round(len / 0.2)), eyes = Math.max(1, Math.round(len / 2.4)), cell = len / eyes;
        for (let k = 0; k <= n; k++) { const u = (k / n - 0.5) * len, e = Math.min(eyes - 1, Math.floor((k / n) * eyes)), c = (e + 0.5) * cell - len / 2, q = (u - c) / (cell / 2), at = (t) => { const o = t < 0.1 ? 1 - t / 0.1 : t > 0.28 && t < 0.5 ? Math.sin((Math.PI * (t - 0.28)) / 0.22) : 0; return u + Math.sign(q || 1) * (1 - Math.abs(q)) * o * cell * 0.36; };
          for (let j = 0; j < T.length - 1; j++) put(at(T[j]), y + T[j] * h, at(T[j + 1]), y + T[j + 1] * h); } }, r = 0.028;
      for (const s of [-1, 1]) {
        face(w, (a, b, c, d) => solid([x + a - r, b, z + s * D / 2], [x + a + r, b, z + s * D / 2], [x + c + r, d, z + s * D / 2], [x + c - r, d, z + s * D / 2], fin, i));
        face(D, (a, b, c, d) => solid([x + s * w / 2, b, z + a - r], [x + s * w / 2, b, z + a + r], [x + s * w / 2, d, z + c + r], [x + s * w / 2, d, z + c - r], fin, i));
      }
      beacon(x, y + h + 0.1, z);
    },
  },

  flat: {
    look: {
      day: { sky: ['#5fb9ea', '#e3f6f3'], orb: '#fff4c2', far: '#b5dcd6', ink: '#0f3550', walls: ['#fbf6ea', '#f7d9a0', '#bfe0d8', '#f4c4b8', '#cfdff0'], win: '#2a7f8c', dim: '#00000012', ground: '#4f6b6d', label: '#ffffff', plot: '#4f9a4b', wheel: '#ffffff', trunk: '#5f9450', frond: '#b04d8c', mbs: '#f7fafa', mbs2: '#8fb4c0', leaf: '#3f8f4f' },
      night: { sky: ['#0a1f4a', '#4aaab8'], orb: '#e4edff', far: '#52507c', ink: '#eef4ff', walls: ['#1b2b52', '#23345f', '#1a3a55', '#2c2c5a', '#162647'], win: '#cfe6ff', dim: '#ffffff10', ground: '#0c1733', label: '#eef4ff', plot: '#3c8a68', wheel: '#7fb4ff', trunk: '#6b4aa0', frond: '#ff6fd0', mbs: '#b9c8ec', mbs2: '#5a6fa8', leaf: '#4fae86' },
    },
    back: (c, mode, G) => {                                 // sun or moon, and the Flyer
      const X = 128, Y = 168, R = 74, P = (k, r) => `${(X + Math.cos(k / 28 * 6.2832) * r).toFixed(1)} ${(Y + Math.sin(k / 28 * 6.2832) * r).toFixed(1)}`; let s = '', d = ''; for (let k = 0; k < 28; k++) { s += `M${X} ${Y}L${P(k, R)}`; d += `M${P(k, R + 4)}h.01`; }
      return `<circle cx="445" cy="${mode === 'day' ? 62 : 52}" r="${mode === 'day' ? 26 : 18}" fill="${c.orb}"/><g fill="none" stroke="${c.wheel}" stroke-linecap="round"><path stroke-width=".6" opacity=".8" d="${s}"/><circle cx="${X}" cy="${Y}" r="${R}" stroke-width="2.6"/><circle cx="${X}" cy="${Y}" r="${R - 6}" stroke-width="1"/><path stroke-width="5.5" d="${d}"/><path stroke-width="4" d="M${X - 26} ${G}L${X} ${Y}L${X + 26} ${G}"/></g>`;
    },
    landmarks: (c, mode, G) => {
      const tree = (x, h, r) => { let s = ''; const n = 7; for (let k = 0; k <= n; k++) { const q = (k / n) * 2 - 1; s += `M${x + q * 3} ${G - h * 0.55}Q${(x + q * 4).toFixed(1)} ${(G - h * 0.88).toFixed(1)} ${(x + q * r).toFixed(1)} ${G - h}`; } return `<path fill="${c.trunk}" d="M${x - 6} ${G}L${x - 3} ${G - h * 0.9}h6L${x + 6} ${G}z"/><path fill="none" stroke="${c.frond}" stroke-width="1.8" d="${s}M${x - r} ${G - h}H${x + r}M${(x - r * 0.62).toFixed(1)} ${G - h + 5}H${(x + r * 0.62).toFixed(1)}"/>`; };
      let m = ''; for (const x of [548, 604, 660]) { m += `<path fill="${c.mbs}" d="M${x - 18} ${G}V112h36V${G}z"/><path stroke="${c.mbs2}" stroke-width="1.6" d="M${x - 11} 116V${G}M${x - 4} 116V${G}M${x + 4} 116V${G}M${x + 11} 116V${G}"/>`; }
      let t = ''; for (let k = 0; k < 13; k++) t += `<circle cx="${520 + k * 13}" cy="${95 - (k % 3)}" r="4" fill="${c.leaf}"/>`;
      return `${tree(268, 124, 30)}${tree(312, 158, 36)}${tree(356, 118, 28)}<path fill="none" stroke="#f2b134" stroke-width="2.6" d="M268 ${G - 72}Q312 ${G - 64} 356 ${G - 72}"/>${m}${t}<path fill="${c.mbs}" d="M484 97Q590 104 690 97L680 110Q590 117 512 111z"/><path fill="${c.mbs2}" d="M512 111Q590 117 680 110l-3 3Q590 120 524 114z"/>`;
    },
    line: { body: '#f2f4f5', stripe: '#d42e2a', glass: '#26333f' },
  },
};
