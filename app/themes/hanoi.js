// Hanoi: Turtle Tower and the red bridge on the lake, Flag Tower, Temple of Literature pavilion, Long Bien Bridge, One Pillar Pagoda, West Lake pagoda and the Ba Vi mountains.
import { banyan, basin, flats, gable, hedge, hip, lit, parasol, path, piers, podium, rock, row, sash, slabs, stall, stools, strips, tree, willow } from '../parts.js';

const CAGE = ['#8fa7a0', '#b4673f', '#7f95ab', '#c9b27a', '#a9aaa0', '#6f9a7c'], TIN = ['#a4553c', '#6f8ea6', '#9aa3a3', '#c98a4a'];
const HOUSE = ['#f0c352', '#e8b04a', '#f3e6c4', '#a9cdb6', '#e9a27c', '#9fc3d4', '#f6f1e2', '#e6c9a0'], SIDE = ['#d8cdb6', '#cfc4b0', '#e2d9c4', '#c9beab'], ROOF = ['#b4492f', '#9c3f2c', '#8a4a38'], DOOR = ['#2f5d4a', '#3a4a52', '#5b3a28', '#2c5670'], AWNING = ['#c8372a', '#2d7f5a', '#2f6fb0', '#e2a52c'], FLAT = ['#f0dfb4', '#e6c9a0', '#d8dcd6', '#efe6d2', '#d9b08c'], BAY = ['#fbf6e8', '#c98a62', '#b9c9b4', '#e8b04a'];

// a tiled roof whose eaves curve up at the corners: w by d at the eaves, tw by td at the top
function tiled(solid, x, y, z, w, d, h, tw, td, lift, col, i = -1) {
  const N = 6, P = (s, t, a, b, v, up) => [x + s * a, y + v + up * Math.pow(Math.max(Math.abs(s), Math.abs(t)) * Math.min(Math.abs(s), Math.abs(t)), 3), z + t * b];
  for (const [ux, uz, nx, nz] of [[1, 0, 0, 1], [0, -1, 1, 0], [-1, 0, 0, -1], [0, 1, -1, 0]]) for (let k = 0; k < N; k++) {
    const a = -1 + (2 * k) / N, b = -1 + (2 * (k + 1)) / N, at = (q, W, D, v, up) => P(ux * q + nx, uz * q + nz, W / 2, D / 2, v, up), mw = tw + (w - tw) * 0.42, md = td + (d - td) * 0.42;
    solid(at(a, w, d, 0, lift), at(b, w, d, 0, lift), at(b, mw, md, h * 0.42, lift * 0.3), at(a, mw, md, h * 0.42, lift * 0.3), col, i);
    solid(at(a, mw, md, h * 0.42, lift * 0.3), at(b, mw, md, h * 0.42, lift * 0.3), at(b, tw, td, h, 0), at(a, tw, td, h, 0), col, i);
  }
  solid([x - tw / 2, y + h, z + td / 2], [x + tw / 2, y + h, z + td / 2], [x + tw / 2, y + h, z - td / 2], [x - tw / 2, y + h, z - td / 2], col, i);
}

export default {
  id: 'hanoi', city: 'Hanoi', country: 'Vietnam',
  signFont: '"Bungee",sans-serif', fontUrl: 'https://fonts.googleapis.com/css2?family=Bungee&display=swap', fontSample: 'JanTh12COMMITPHỞMERGEBÚNCHẢPUSHCÀPHÊBIAHƠICỐM',
  streetName: (name, m) => `${name} T${m + 1}`,           // T1 is short for "tháng 1", as on Vietnamese calendars
  quiet: 'Milk flower tree', quietLine: 'Quiet days grow a milk flower tree.',
  modelNames: { house: 'Old Quarter house', shop: 'Tube house', office: 'Apartment block', round: 'Old housing block', twin: 'Twin offices', cocoon: 'Sky garden tower', sky: '72-floor tower' },
  // peach blossom, kumquat, red silk cotton, Easter lily, crape myrtle, lotus, West Lake, longan, young rice, golden leaves, persimmon, winter mist
  monthColors: ['#ee6f9d', '#f39a2b', '#cc3a2c', '#c6d99a', '#8d5cc4', '#e0559f', '#2f9ec0', '#a87545', '#7db043', '#e8b930', '#d9552b', '#5f7fa6'], darkText: [1, 3, 9],
  look: {
    day: { top: '#6fb3cc', low: '#e2efee', water: '#a98f83', land: '#adb6bc', road: '#77777a', plot: '#c3cdd4', park: '#82ab58', sun: '#fffaf0', sunI: 2.6, hemi: 1.5, win: 0, neon: 0.8, hemiSky: '#ffffff', hemiGround: '#a3b3bf', glow: '#000000', quiet: '#f3f0cf', trees: '#3f7f4c', lake: '#4d9a85', arch: '#4a4338', ridge: '#7fa3b5', ridge2: '#9dbcc6', bank: '#93b266' },
    night: { top: '#13244a', low: '#6b9fae', water: '#444b66', land: '#686d84', road: '#3e435a', plot: '#787e98', park: '#3f6d58', sun: '#a9bcff', sunI: 1.3, hemi: 1.35, win: 1.25, neon: 1.5, hemiSky: '#a2add9', hemiGround: '#484e66', glow: '#131a34', quiet: '#d9d3bd', trees: '#3f7a56', lake: '#2c5a72', arch: '#ffc766', ridge: '#444d6f', ridge2: '#585f7c', bank: '#4b5f5c' },
  },
  paint: HOUSE, roofs: ROOF,
  offices: FLAT,
  signs: [['COMMIT', '#d8281e', '#ffe14a'], ['PHỞ', '#ffd21f', '#c4161c'], ['MERGE', '#0d7f5c', '#fff'], ['BÚN CHẢ', '#c4161c', '#fff'], ['PUSH', '#1b5fc0', '#fff'], ['CÀ PHÊ', '#5a3420', '#ffe9c0'], ['BIA HƠI', '#fff4d8', '#0d5fa8'], ['CỐM', '#4f9a3a', '#fff']],
  line: { body: '#eef2ee', stripe: '#1f9a4d' },
  density: 4538,                                          // people per km2, sets how crowded the pavements are
  street: { blocks: { car: 1, taxi: 0.5, bus: 0.3, scooter: 15, cyclo: 1.2, bicycle: 1 }, ring: { car: 5, taxi: 2, bus: 3 }, people: { person: 8, cone: 5 }, paint: { taxi: ['#1f9a5a', '#f4f4f0'], bus: ['#d8402f', '#f0b429'], cyclo: ['#c8352b', '#2a6fb5'], scooter: ['#d7342c', '#2a6fb5', '#f0a92b', '#eceff1', '#3a454d', '#1f9a7a'] } },
  // other versions of the models, they take turns from day to day
  more: {
    house: [
      (k, x, y, z, W, h, i) => {                           // a French villa in ochre yellow, green shutters, a steep roof with a dormer
        const e = h * 0.56, X = x - 0.08, Z = z - 0.12; k.box(X, y, Z, 0.78, e, 0.6, '#e9bd55', i); k.box(X, y + e * 0.48, Z, 0.82, 0.03, 0.64, '#fbf3dc', i); hip(k, X, y + e, Z, 0.94, 0.76, h * 0.46, '#8f4634', i); gable(k, X, y + e, Z + 0.24, 0.26, 0.22, h * 0.3, '#8f4634', '#e9bd55', i, true);
        for (const f of [0.08, 0.56]) for (const q of [-0.25, 0, 0.25]) { k.box(X + q, y + e * f, Z + 0.305, 0.08, e * 0.34, 0.01, '#4d646b', i); for (const t of [-0.065, 0.065]) k.box(X + q + t, y + e * f, Z + 0.31, 0.045, e * 0.34, 0.015, '#2f6b52', i); }
        for (const q of [-0.34, 0.34]) k.box(x + q, y, z + 0.47, 0.34, 0.13, 0.05, '#e9bd55', i); tree(k, x + 0.42, y, z + 0.2, 0.17, 0.95, 'round', '#4f8c4a', i); hedge(k, x - 0.3, y, z + 0.36, 0.3, 0.1, i);
      },
      (k, x, y, z, W, h, i) => {                           // a new house behind a screen of bricks laid with gaps, a small garden on every step
        const X = x - 0.14, n = 5, m = Math.round(h / 0.1); k.box(X, y, z - 0.08, 0.68, h, 0.78, '#e6ddd2', i); for (let b = 2; b < m; b++) for (let a = 0; a < n; a++) if ((a + b) % 2) k.box(X + ((a + 0.5) / n - 0.5) * 0.64, y + (b * h) / m, z + 0.33, 0.1, 0.06, 0.05, '#b4664d', i);
        k.box(X, y, z + 0.32, 0.4, 0.17, 0.04, '#3b4d54', i); k.box(X, y + h, z - 0.08, 0.7, 0.04, 0.8, '#b4664d', i); k.box(X, y + h + 0.04, z - 0.08, 0.5, 0.09, 0.56, '#5f9f52', i); k.box(x + 0.34, y, z - 0.2, 0.28, h * 0.5, 0.52, '#c98f70', i); k.box(x + 0.34, y + h * 0.5, z - 0.2, 0.26, 0.1, 0.5, '#5f9f52', i); tree(k, x + 0.36, y, z + 0.3, 0.15, 0.8, 'round', '#5f9f52', i);
      },
    ],
    shop: [
      (k, x, y, z, W, h, i) => {                           // a corner house with a beer place below: yellow walls, a long awning, low stools on the pavement
        const c = k.pick(['#ecc25c', '#e7b257', '#cfe0cf']), Z = z - 0.14; k.box(x, y, Z, 0.98, h - 0.12, 0.72, c, i); k.box(x, y + h - 0.12, Z, 1.02, 0.07, 0.76, '#fbf3dc', i); k.box(x, y + h - 0.05, Z, 0.9, 0.05, 0.6, '#a5523c', i); const n = Math.max(2, Math.round((h - 0.5) / 0.55)); sash(k, x, y + 0.45, Z, 0.94, h - 0.6, 0.72, 4, n, '#46656a', i, '#2f6b52');
        for (let f = 1; f < n; f++) k.box(x, y + 0.45 + (f * (h - 0.6)) / n, Z, 1.01, 0.03, 0.75, '#fbf3dc', i); lit(k, x, y + 0.05, Z, 0.84, 0.26, 0.74, '#ffe9b8', i); k.solid([x - 0.5, y + 0.3, z + 0.44], [x + 0.5, y + 0.3, z + 0.44], [x + 0.5, y + 0.42, z + 0.22], [x - 0.5, y + 0.42, z + 0.22], k.pick(['#2f7d5c', '#2f6fa8']), i); for (const q of [-0.32, 0, 0.32]) stools(k, x + q, y, z + 0.36, i, k.pick(['#3f8fc0', '#d7483c']));
      },
      (k, x, y, z, W, h, i) => {                           // two old shops of the silk street: wooden fronts, lanterns, tiled roofs of two heights
        for (const [q, H, c] of [[-0.26, h, '#cfe0d2'], [0.27, h * 0.8, '#f1dba0']]) { const e = H * 0.82; k.box(x + q, y, z - 0.06, 0.5, e, 0.86, c, i); gable(k, x + q, y + e, z - 0.06, 0.52, 0.96, H - e, '#a34c39', c, i); lit(k, x + q, y + 0.05, z - 0.055, 0.4, 0.28, 0.87, '#ffe9b8', i); k.box(x + q, y + 0.38, z + 0.42, 0.5, 0.05, 0.14, '#7a4a32', i); const n = Math.max(1, Math.round((e - 0.45) / 0.5)), s = (e - 0.45) / n;
          for (let f = 0; f < n; f++) { const Y = y + 0.48 + f * s; k.box(x + q, Y, z + 0.38, 0.36, s * 0.62, 0.02, '#6b4a35', i); for (const t of [-0.09, 0.09]) k.box(x + q + t, Y + 0.02, z + 0.39, 0.12, s * 0.5, 0.02, k.rnd() < 0.4 ? '#f3dfa8' : '#48636a', i); k.box(x + q, Y - 0.02, z + 0.42, 0.44, 0.09, 0.06, '#8a5a3c', i); } for (const t of [-0.15, 0.15]) lit(k, x + q + t, y + 0.27, z + 0.45, 0.065, 0.09, 0.065, k.pick(['#e2513f', '#f0b43c', '#4f8fd0']), i); }
      },
    ],
    office: [
      (k, x, y, z, W, h, i) => {                           // an office of the 1920s: yellow walls, deep window bays with small roofs, a tiled roof in two steps
        const g = 0.42, e = h * 0.8, c = '#eac265'; k.box(x, y, z, 1.02, g, 0.98, '#d9d2bf', i); k.box(x, y + g, z, 0.92, e - g, 0.86, c, i); const n = Math.max(3, Math.round((e - g) / 0.46)); sash(k, x, y + g, z, 0.9, e - g, 0.86, 4, n, '#4b6a72', i, '#fbf3dc'); for (const q of [-0.46, 0, 0.46]) k.box(x + q, y, z, 0.07, e, 0.94, '#fbf3dc', i);
        for (let f = 1; f < n; f += 2) k.box(x, y + g + (f * (e - g)) / n - 0.03, z, 0.96, 0.05, 0.98, '#9c4a38', i); hip(k, x, y + e, z, 1.12, 1.06, (h - e) * 0.55, '#9c4a38', i); k.box(x, y + e, z, 0.5, (h - e) * 0.62, 0.46, c, i); hip(k, x, y + e + (h - e) * 0.62, z, 0.66, 0.62, (h - e) * 0.38, '#9c4a38', i); k.box(x, y, z + 0.5, 0.24, 0.3, 0.03, '#3d5a52', i);
      },
      (k, x, y, z, W, h, i) => {                           // a slim hotel of the Old Quarter: flower boxes on every floor, a cafe with a pergola on the roof
        const w = 0.66, X = x - 0.14, n = Math.max(5, Math.round(h / 0.4)), s = h / n; flats(k, X, y, z - 0.06, w, h, 0.82, i, { wall: k.pick(['#f3efe2', '#e7d8b4', '#dfe8e6']), glass: '#6b8a94', n, rail: '#46565c', plants: 0.55, out: 0.1 }); for (const q of [-0.3, 0.3]) k.box(X + q, y, z - 0.06, 0.07, h, 0.9, '#fbf8ee', i);
        lit(k, X, y + 0.05, z - 0.05, w * 0.8, s * 0.7, 0.84, '#ffe9b8', i); for (const a of [-0.26, 0.26]) for (const b of [-0.3, 0.2]) k.box(X + a, y + h, z + b, 0.03, 0.26, 0.03, '#7a5a40', i); k.box(X, y + h + 0.26, z - 0.05, 0.62, 0.03, 0.62, '#5f9f52', i); lit(k, X, y + h + 0.2, z - 0.05, 0.4, 0.03, 0.4, '#ffe0a0', i); k.box(x + 0.35, y, z - 0.1, 0.3, h * 0.45, 0.72, k.pick(['#e9bd55', '#a9cdb6']), i); k.box(x + 0.35, y + h * 0.45, z - 0.1, 0.32, 0.05, 0.76, '#a34c39', i);
      },
    ],
    round: [
      (k, x, y, z, W, h, i) => row(x, W, 1.9, (X, w, q) => {   // 25+: flats of a new district: cream walls, brown bays, a big arch on top
        const H = h * (q % 2 ? 0.9 : 1) - 0.4, a = w - 0.1; podium(k, X, y, z, w - 0.02, 0.5, '#e3dccb', i); flats(k, X, y + 0.5, z - 0.03, a, H - 0.5, 0.84, i, { wall: '#f2e8d2', glass: '#7f97a0', rail: '#f8f3e6', balcony: 0.34, plants: 0.3 }); for (const t of [-0.5, 0.5]) k.box(X + t * (a - 0.16), y + 0.5, z - 0.03, 0.18, H - 0.3, 0.92, '#a3664c', i);
        const N = 8, r = a / 2 - 0.05; for (let n = 0; n < N; n++) { const p = (m) => [X - Math.cos((m / N) * 3.1416) * r, y + H + Math.sin((m / N) * 3.1416) * 0.36, z]; k.beam(p(n), p(n + 1), 0.09, '#fbf8ee', i); } k.box(X, y + H, z - 0.1, a * 0.4, 0.2, 0.5, '#d9cdb2', i); k.beacon(X, y + H + 0.44, z);
      }),
    ],
    twin: [
      (k, x, y, z, W, h, i) => {                           // 50+: two towers in a classic dress on one shopping base: stone corners, cornices and slate mansard roofs
        const p = Math.min(0.9, h * 0.14), w = Math.min(W * 0.4, 1.35), o = W / 2 - w / 2 - 0.03; podium(k, x, y, z, W, p, '#e7dcc4', i); k.lawn(x, y + p, z, W * 0.96, 1, i); for (const q of [-0.12, 0.12]) tree(k, x + q * W, y + p, z + 0.3, 0.13, 0.5, 'round', '#5f9f52', i);
        for (const s of [-1, 1]) { const X = x + s * o, H = h - p - 0.55; k.block(X, y + p, z, w, H, 0.86, '#ecdcb6', i); piers(k, X, y + p, z, w, H, 0.86, Math.max(1, Math.round(w / 0.42)), '#f7efdb', i, 0.06); slabs(k, X, y + p, z, w, H, 0.86, 4, '#fbf6e8', i, 0.07, 0.14); const r = [[w / 2, 0.45], [w * 0.36, 0.3]], Y = y + p + H; for (const [a, b, c, d] of [[-1, 1, 1, 1], [1, 1, 1, -1], [1, -1, -1, -1], [-1, -1, -1, 1]]) k.solid([X + a * r[0][0], Y, z + b * r[0][1]], [X + c * r[0][0], Y, z + d * r[0][1]], [X + c * r[1][0], Y + 0.42, z + d * r[1][1]], [X + a * r[1][0], Y + 0.42, z + b * r[1][1]], '#5d7484', i); k.box(X, Y + 0.38, z, w * 0.72, 0.05, 0.6, '#fbf6e8', i); lit(k, X, Y + 0.08, z, w * 0.4, 0.18, 0.88, '#ffe9b8', i); k.mast(X, Y + 0.42, z, 0.4, i); }
      },
    ],
    cocoon: [
      (k, x, y, z, W, h, i) => {                           // 100+: blue glass with a net of white slanting lines, the top cut like a ramp towards the lake
        const w = Math.min(W, 2.7) - 0.1, d = 0.92, a = w / 2, b = d / 2, p = 0.6, t = 0.9, n = Math.max(3, Math.round((h - p) / 1.3)); podium(k, x, y, z, W, p, '#e2e8e8', i); k.block(x, y + p, z, w, h - p - t, d, '#6fa5bf', i); const Y = y + h - t; k.solid([x - a, Y, z + b], [x + a, Y, z + b], [x + a, Y + t, z + b], [x + a, Y + t, z + b], '#6fa5bf', i); k.solid([x + a, Y, z - b], [x - a, Y, z - b], [x - a, Y, z - b], [x + a, Y + t, z - b], '#6fa5bf', i); k.solid([x + a, Y, z + b], [x + a, Y, z - b], [x + a, Y + t, z - b], [x + a, Y + t, z + b], '#5f97b2', i); k.solid([x - a, Y, z + b], [x + a, Y + t, z + b], [x + a, Y + t, z - b], [x - a, Y, z - b], '#8fc0d2', i);
        const s = (h - p - t) / n; for (let f = 0; f < n; f++) for (const e of [-1, 1]) { const A = y + p + f * s; k.beam([x - a, A + (e > 0 ? 0 : s), z + b + 0.01], [x + a, A + (e > 0 ? s : 0), z + b + 0.01], 0.05, '#f7fafa', i); k.beam([x + a + 0.01, A + (e > 0 ? 0 : s), z + b], [x + a + 0.01, A + (e > 0 ? s : 0), z - b], 0.05, '#f7fafa', i); } for (const q of [-a, a]) lit(k, x + q, y + p, z + b, 0.05, h - p - (q < 0 ? t : 0), 0.05, '#bfe6ff', i); k.beacon(x + a, y + h + 0.05, z);
      },
    ],
    garden: [
      (k, x, y, z, W, h, i) => {                           // a tea stall under an old banyan, low stools all around
        k.lawn(x, y, z, 1.06, 1.06, i); path(k, x + 0.06, y, z + 0.16, 0.86, 0.6, i, '#cfcfc6'); banyan(k, x - 0.16, y, z - 0.2, 0.46, 1.35, i); k.box(x + 0.26, y + 0.02, z - 0.06, 0.26, 0.13, 0.14, '#8a5a3c', i); for (const q of [-0.07, 0.01, 0.08]) k.box(x + 0.26 + q, y + 0.15, z - 0.06, 0.04, 0.06, 0.04, k.pick(['#cfe3ea', '#7fa86a', '#c98a4a']), i); for (const [a, b] of [[-0.26, 0.2], [0.06, 0.32], [0.36, 0.26]]) stools(k, x + a, y + 0.02, z + b, i);
      },
      (k, x, y, z, W, h, i) => {                           // a small French garden: a fountain in the middle, four beds and benches
        path(k, x, y, z, 1.06, 1.06, i, '#ddd8c8'); basin(k, x, y, z, 0.24, i, 8, 0.34); for (const a of [-1, 1]) for (const b of [-1, 1]) { k.lawn(x + a * 0.37, y + 0.015, z + b * 0.37, 0.3, 0.3, i); k.flowers(x + a * 0.33, y + 0.02, z + b * 0.33, 0.18, 0.18, i); tree(k, x + a * 0.44, y, z + b * 0.44, 0.13, 0.75, 'round', '#4f8c4a', i); } for (const a of [-0.41, 0.41]) k.bench(x + a, y + 0.02, z, i);
      },
    ],
    pond: [
      (k, x, y, z, W, h, i) => {                           // the corner of a lake: lotus leaves and flowers, willows, a stone edge
        k.lawn(x, y, z, 1.1, 1.1, i); k.pond(x + 0.04, y, z + 0.08, 0.48, 0.4, i); for (const [a, b, f] of [[-0.26, 0.06, 1], [-0.14, 0.28, 0], [0.12, 0.3, 1], [0.28, 0.14, 0], [0.2, -0.1, 1], [-0.08, -0.12, 0], [0.02, 0.1, 1]]) { k.box(x + a, y + 0.05, z + b, 0.13, 0.015, 0.12, '#5fa65f', i); if (f) { k.box(x + a, y + 0.06, z + b, 0.012, 0.08, 0.012, '#5fa65f', i); k.box(x + a, y + 0.13, z + b, 0.055, 0.05, 0.055, '#ee9dbb', i); } }
        willow(k, x - 0.36, y, z - 0.32, 0.26, 1.15, i); willow(k, x + 0.38, y, z - 0.38, 0.2, 0.9, i); k.bench(x, y, z - 0.42, i); k.greenTree(x + 0.46, y, z + 0.46, 0.4);
      },
    ],
    tree: [
      null,
      (k, x, y, z, W, h, i) => { k.lawn(x, y, z, 1, 1, i); tree(k, x, y, z, 0.32, 1.6 + k.rnd() * 0.3, 'round', '#417a45', i, 0.42); k.bench(x + 0.24, y, z + 0.28, i); },   // a dracontomelon, the shade tree of the old streets
      (k, x, y, z, W, h, i) => { k.lawn(x, y, z, 1, 1, i); banyan(k, x, y, z, 0.44, 1.25, i); },
    ],
    meadow: [
      (k, x, y, z, W, h, i) => {                           // a park by the lake: a round walk, willows, stone tables for chess
        k.lawn(x, y, z, W + 0.06, 1.1, i); path(k, x, y, z + 0.18, W, 0.14, i); k.pond(x - W * 0.2, y, z - 0.18, W * 0.24, 0.22, i); willow(k, x - W * 0.42, y, z - 0.32, 0.24, 1.1, i); willow(k, x + W * 0.02, y, z - 0.36, 0.26, 1.2, i);
        for (const q of [0.18, 0.3]) stools(k, x + q * W, y, z - 0.1, i, '#b9c0bd', '#d5dad6'); row(x, W, 0.8, (X, w, q) => { tree(k, X, y, z + 0.42, 0.15, 0.85, 'round', q % 2 ? '#4f8c4a' : '#5f9f52', i); }); for (const q of [0.14, 0.4]) tree(k, x + q * W, y, z - 0.38, 0.28, 1.4, 'round', '#417a45', i, 0.42); k.bench(x - W * 0.2, y, z + 0.06, i);
      },
    ],
    corner: [
      (k, x, y, z) => { k.lawn(x, y, z, 1.2, 1.2); path(k, x, y, z + 0.08, 0.9, 0.62, undefined, '#cfcfc6'); stall(k, x - 0.18, y, z, '#2f7d5c', undefined, 0.44, ['#ee9dbb', '#f4f4ee', '#f2c84a']); for (const [a, c] of [[0.14, '#ee9dbb'], [0.26, '#ffffff'], [0.38, '#9a7fe0']]) { k.box(x + a, y + 0.02, z + 0.2, 0.09, 0.09, 0.09, '#b58a5a'); k.box(x + a, y + 0.11, z + 0.2, 0.12, 0.07, 0.12, c); } tree(k, x + 0.4, y, z - 0.34, 0.26, 1.35, 'round', '#417a45', undefined, 0.42); },   // a flower seller
      null,
      (k, x, y, z) => { k.lawn(x, y, z, 1.2, 1.2); banyan(k, x, y, z - 0.08, 0.5, 1.35); stools(k, x + 0.32, y, z + 0.36, undefined, '#3f8fc0'); stools(k, x - 0.3, y, z + 0.4, undefined, '#3f8fc0'); },
    ],
  },
  kerb: {                                                  // shade trees with white painted trunks, old iron lamps, wires and a loudspeaker on the poles
    light: '#ffe9c4', skip: [],
    lamp(k, x, y, z) { k.box(x, y, z, 0.07, 0.1, 0.07, '#3d5a52'); k.box(x, y, z, 0.03, 0.8, 0.03, '#3d5a52'); k.box(x, y + 0.7, z, 0.26, 0.025, 0.025, '#3d5a52'); for (const q of [-0.12, 0, 0.12]) lit(k, x + q, y + (q ? 0.72 : 0.8), z, 0.07, 0.08, 0.07, '#fff3d6'); },
    tree(k, x, y, z, s = 1) { k.box(x, y, z, 0.07, 0.2 * s, 0.07, '#f4f4ee'); tree(k, x, y, z, 0.2 * s, (1 + k.rnd() * 0.2) * s, 'round', k.pick(['#417a45', '#4f8c4a']), undefined, 0.48); },
    side(k, x, y, a, b) { const at = (q) => a + ((b - a) * q) / 2; for (let q = 0; q <= 2; q++) { k.box(x, y, at(q), 0.05, 1.3, 0.05, '#a7aaa6'); k.box(x, y + 1.12, at(q), 0.18, 0.04, 0.04, '#a7aaa6'); } k.box(x + 0.06, y + 1.2, at(1), 0.12, 0.09, 0.09, '#8fa0a6'); for (let q = 0; q < 2; q++) for (const [d, h] of [[-0.06, 1.16], [0.06, 1.12]]) { const m = (at(q) + at(q + 1)) / 2; k.beam([x + d, y + h, at(q)], [x + d, y + h - 0.12, m], 0.022, '#3f474d'); k.beam([x + d, y + h - 0.12, m], [x + d, y + h, at(q + 1)], 0.022, '#3f474d'); } },
    quay: [(k, x, y, z) => { willow(k, x - 0.25, y, z, 0.3, 1.3); k.bench(x + 0.3, y, z); }, (k, x, y, z) => { parasol(k, x - 0.15, y, z, '#2f7d5c', undefined, 0.22); stools(k, x + 0.32, y, z); }, (k, x, y, z) => { k.flowers(x, y, z, 0.9, 0.34); }],
  },
  block: { size: [-36, 52, -42, 31.5], land: ['left'] },
  tells: {     // what each model and its other versions are, for the person who walks past
    tree: ['Milk flower tree', null, 'A dracontomelon|The shade tree of the old streets'],
    meadow: [null, 'A park by the lake|A round walk, willows, stone tables for chess'],
    house: ['Old Quarter house|Two old one-storey houses side by side, tiled roofs sloping to the street', 'A French villa in ochre yellow|Green shutters, a steep roof with a dormer', 'A new house behind a screen of bricks laid with gaps|A small garden on every step'],
    garden: [null, 'A tea stall under an old banyan|Low stools all around', 'A small French garden|A fountain in the middle, four beds and benches'],
    shop: ['Tube house|Narrow, deep and tall, painted front, blank side walls, balconies, a room and a water tank on the roof', 'A corner house with a beer place below|Yellow walls, a long awning, low stools on the pavement', 'Two old shops of the silk street|Wooden fronts, lanterns, tiled roofs of two heights'],
    pond: [null, 'The corner of a lake|Lotus leaves and flowers, willows, a stone edge'],
    office: ['Apartment block|Shops at the foot, balcony bays up the front and sides, a tiled mansard roof', 'An office of the 1920s|Yellow walls, deep window bays with small roofs, a tiled roof in two steps', 'A slim hotel of the Old Quarter|Flower boxes on every floor, a cafe with a pergola on the roof'],
    round: ['Old housing block|A collective housing block (khu tap the): faded walls, a stair column, iron balcony cages that grew over the front, water tanks on the roof', 'Flats of a new district|Cream walls, brown bays, a big arch on top'],
    twin: ['Twin offices|A six-floor shopping base, 15 office floors above, bowed glass fronts between stone edges', 'Two towers in a classic dress on one shopping base|Stone corners, cornices and slate mansard roofs'],
    cocoon: ['Sky garden tower|The 65-floor tower on Lieu Giai street: two tapering glass halves with a full-height slit of sky gardens between them', 'Blue glass with a net of white slanting lines|The top cut like a ramp towards the lake'],
    sky: ['72-floor tower|On Pham Hung road, blue glass in tall slabs of different heights'],
  },
  secrets: [   // stories about the city, for the person who walks there
    { kind: 'lantern', sign: 'Hoàn Kiếm', title: 'The sword of the turtle', text: 'The legend says that Lê Lợi won back his country with a magic sword, and then gave it back to the golden turtle in this lake. Hoàn Kiếm means returned sword.', link: 'https://en.wikipedia.org/wiki/Ho%C3%A0n_Ki%E1%BA%BFm_Lake' },
    { kind: 'plaque', sign: 'Văn Miếu', title: 'The names on the turtles', text: 'The Temple of Literature was built in 1070, and the first national university of Vietnam opened there in 1076. 82 stones on the backs of turtles still carry the names of those who passed the great exam.', link: 'https://en.wikipedia.org/wiki/Temple_of_Literature,_Hanoi' },
    { kind: 'lantern', sign: 'One Pillar Pagoda', title: 'The dream of an emperor', text: 'An emperor without a son dreamed of Quan Âm on a lotus flower, holding out a baby boy. When his son was born he built this pagoda in 1049, like a lotus on one stem.', link: 'https://en.wikipedia.org/wiki/One_Pillar_Pagoda' },
    { kind: 'gem', sign: 'Long Biên', title: 'The bridge that was bombed', text: 'Long Biên Bridge was built from 1899 to 1902 by a company from Paris. In the war it was bombed many times, and people repaired it again.', link: 'https://en.wikipedia.org/wiki/Long_Bi%C3%AAn_Bridge' },
    { kind: 'shop', sign: 'Phở', title: 'A kitchen on two shoulders', text: 'Phở as we know it began in the north between 1900 and 1907. The first sellers carried the whole kitchen through the streets on a pole over the shoulder.', link: 'https://en.wikipedia.org/wiki/Pho' },
    { kind: 'lantern', sign: 'Water puppets', title: 'A stage of water', text: 'When the rice fields of the Red River were flooded, farmers let puppets dance on the water. That was in the 11th century. The players still stand waist-deep behind a screen.', link: 'https://en.wikipedia.org/wiki/Water_puppetry' },
    { kind: 'plaque', sign: 'Thăng Long', title: 'The rising dragon', text: 'In 1010 emperor Lý Thái Tổ said that he had seen a dragon rise from the Red River. So he called his new capital Thăng Long, the rising dragon. The name Hà Nội is from 1831.', link: 'https://en.wikipedia.org/wiki/Hanoi' },
    { kind: 'gem', sign: 'Ceramic wall', title: 'A street of broken tiles', text: 'For its 1,000th birthday in 2010 Hanoi got a wall of ceramic pictures along the road by the river. It was the idea of a journalist, Nguyễn Thu Thủy, and it set a world record.', link: 'https://en.wikipedia.org/wiki/Hanoi_Ceramic_Mosaic_Mural' },
    { kind: 'plaque', sign: 'Trấn Quốc', title: 'A tree from India', text: 'Trấn Quốc on West Lake is the oldest pagoda in Hanoi, from the 6th century. Its tree grew from a branch of the tree at Bodh Gaya in India, a present from 1959.', link: 'https://en.wikipedia.org/wiki/Tr%E1%BA%A5n_Qu%E1%BB%91c_Pagoda' },
    { kind: 'plaque', sign: 'Opera House', title: 'August 1945', text: 'The Opera House opened in 1911, a smaller sister of the one in Paris. On 19 August 1945 a great crowd met on this square, and the August Revolution began.', link: 'https://en.wikipedia.org/wiki/Hanoi_Opera_House' },
    { kind: 'shop', sign: 'Egg coffee', title: 'When there was no milk', text: 'In the 1940s milk was hard to find in Hanoi. So Nguyễn Giảng beat egg yolk with sugar until it was like cream, and put it on the coffee. His family\'s café still serves it.', link: 'https://en.wikipedia.org/wiki/Egg_coffee' },
    { kind: 'shop', sign: 'Bún chả', title: 'Dinner with a president', text: 'Bún chả is grilled pork with white noodles, herbs and a sweet and sour sauce, and it comes from Hanoi. In May 2016 Barack Obama ate it here with the cook Anthony Bourdain.', link: 'https://en.wikipedia.org/wiki/Bun_cha' },
  ],
  places: [{ name: 'Turtle Tower', is: 'On a small island in Hoan Kiem Lake, where the golden turtle of the legend lived', at: [-27.9, 10.4, 1.4], find: 'Turtle Tower, Hoan Kiem Lake, Hanoi' }, { name: 'The Huc Bridge', is: 'Red wooden bridge to Ngoc Son Temple, its name means morning sunlight', at: [-27.1, 2.1, 9] }, { name: 'One Pillar Pagoda', is: 'Built like a lotus on one stem, after the dream of an emperor in 1049', at: [-28, 6, -10.6] }, { name: 'Hanoi Flag Tower', is: 'Part of the old citadel, from the early 19th century, 33 metres high', at: [27.8, 18.5, -8.4], find: 'Hanoi Flag Tower' }, { name: 'Temple of Literature', is: 'The first national university of Vietnam opened here in 1076', at: [26.7, 6.8, 5] }, { name: 'Long Bien Bridge', is: 'Railway bridge over the Red River from 1902, bombed and repaired many times', at: [-18.5, 10.9, -38] }, { name: 'Tran Quoc Pagoda', is: 'The oldest pagoda in Hanoi, from the 6th century, on West Lake', at: [44, 9.9, 25] }],   // each gets a small pin that opens Google Maps
  landmarks(kit) {
    const { THREE, add, slab, std, box, beam, beacon, solid, rounded, parkMat, onMode } = kit;
    const lake = kit.water(std({}), { scale: 2 }), arch = new THREE.MeshBasicMaterial({}), roof = (...a) => tiled(solid, ...a);
    onMode((mode, c) => { lake.color.set(c.lake); arch.color.set(c.arch); });
    // openings that light up at night; face: 0 front, 1 right, 2 back, 3 left
    const hole = (shape, x, y, z, face) => add(new THREE.ShapeGeometry(shape, 10).rotateY((face * Math.PI) / 2), arch, x, y, z);
    const pane = hole, gate = (w, h) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h * 0.55); s.quadraticCurveTo(w / 2, h * 0.85, 0, h); s.quadraticCurveTo(-w / 2, h * 0.85, -w / 2, h * 0.55); return s; };
    const disc = (r) => { const s = new THREE.Shape(); s.absarc(0, 0, r, 0, Math.PI * 2); return s; };
    const gates = (x, y, z, w, d, n, m, gw, gh) => { for (const f of [0, 2]) for (let k = 0; k < n; k++) hole(gate(gw, gh), x + ((k + 0.5) / n - 0.5) * w * 0.94, y, z + (f ? -1 : 1) * (d / 2 + 0.02), f); for (const f of [1, 3]) for (let k = 0; k < m; k++) hole(gate(gw, gh), x + (f === 1 ? 1 : -1) * (w / 2 + 0.02), y, z + ((k + 0.5) / m - 0.5) * d * 0.9, f); };

    // Turtle Tower on its islet in Hoan Kiem Lake
    add(slab(9, 17.4, 4, 0.05), parkMat, -27.9, 0, 3.5); add(slab(7.9, 16, 3.6, 0.04), lake, -27.9, 0.04, 3.5);
    { const X = -27.9, Z = 1.4, S = '#d9cda9', D = '#8d846a', R = '#6d6656';
      add(slab(7.2, 5.8, 2.6, 0.3), parkMat, X, 0.02, Z); box(X, 0.3, Z, 6.2, 0.45, 4.6, D);
      box(X, 0.75, Z, 5.5, 2.5, 3.95, S); gates(X, 0.75, Z, 5.5, 3.95, 3, 2, 1.1, 1.95); roof(X, 3.2, Z, 6.1, 4.55, 0.5, 4.4, 3.4, 0.3, R);
      box(X, 3.6, Z, 4.2, 2.1, 3.2, S); gates(X, 3.75, Z, 4.2, 3.2, 3, 2, 0.8, 1.5); roof(X, 5.65, Z, 4.8, 3.75, 0.45, 2.9, 2.1, 0.28, R);
      box(X, 6.0, Z, 2.7, 1.5, 1.85, S); for (const f of [0, 2]) hole(disc(0.36), X, 6.8, Z + (f ? -0.95 : 0.95), f); roof(X, 7.45, Z, 3.2, 2.4, 0.4, 1.9, 1.75, 0.25, R);
      box(X, 7.8, Z, 1.65, 0.95, 1.6, S); for (const f of [0, 1, 2, 3]) hole(gate(0.55, 0.62), X + [0, 0.85, 0, -0.85][f], 7.92, Z + [0.82, 0, -0.82, 0][f], f); roof(X, 8.7, Z, 2.45, 2.4, 0.95, 0.3, 0.3, 0.45, R); box(X, 9.6, Z, 0.2, 0.5, 0.2, D); }
    // The Huc bridge, the red wooden bridge
    { const A = [-23.9, 9], n = 12, red = '#d8301f', P = (t, y, s) => [A[0] - t * 6.4, y + 0.2 + 0.95 * Math.sin(Math.PI * Math.min(1, t)), A[1] + s];
      for (let k = 0; k < n; k++) { const t = k / n, u = (k + 1) / n; beam(P(t, 0, 0), P(u, 0, 0), 0.16, '#b8261a'); for (const s of [-0.5, 0.5]) { beam(P(t, 0, s), P(u, 0, s), 0.2, red); beam(P(t, 0.62, s), P(u, 0.62, s), 0.13, red); beam(P(t, 0, s), P(t, 0.68, s), 0.12, red); beam(P(t, 0, s), [P(t, 0, s)[0], 0, P(t, 0, s)[2]], 0.14, '#a3221a'); } solid(P(t, 0.05, 0.5), P(t, 0.05, -0.5), P(u, 0.05, -0.5), P(u, 0.05, 0.5), '#c9402c'); }
      add(slab(2.2, 2.6, 0.9, 0.22), parkMat, -30.7, 0.02, 9); box(-30.7, 0.2, 9, 1.3, 0.9, 1.3, '#efd9a4'); roof(-30.7, 1.05, 9, 2, 2, 0.8, 0.5, 0.2, 0.3, '#a8452e'); }
    // One Pillar Pagoda in its lotus pond
    { const X = -28, Z = -10.6; add(slab(8, 8, 3, 0.05), parkMat, X, 0, Z); add(slab(6, 6, 0.4, 0.05), lake, X, 0.04, Z); for (const s of [-1, 1]) { box(X + s * 3.05, 0.05, Z, 0.16, 0.5, 6.2, '#c8bda0'); box(X, 0.05, Z + s * 3.05, 6.2, 0.5, 0.16, '#c8bda0'); }
      rounded(X, 0, Z, 2.4, 0.62, 0.62, () => 1, '#b9b09a', -1); for (let k = 0; k < 4; k++) { const a = (k + 0.5) * (Math.PI / 2); beam([X + Math.cos(a) * 0.5, 1.2, Z + Math.sin(a) * 0.5], [X + Math.cos(a) * 1.9, 2.45, Z + Math.sin(a) * 1.9], 0.2, '#7c3b26'); }
      box(X, 2.4, Z, 3.3, 0.22, 3.3, '#7c3b26'); box(X, 2.6, Z, 2.4, 1.5, 2.4, '#a8422c'); hole(gate(1, 1.2), X, 2.7, Z + 1.22, 0); roof(X, 4, Z, 4.1, 4.1, 1.7, 1.6, 0.16, 0.6, '#8f4a35'); }
    // Flag Tower: three square tiers, an eight-sided shaft, a lantern and the flag
    { const X = 27.8, Z = -8.4, B = '#b9785a', B2 = '#a96a4e', T = '#d8c3a2'; add(slab(8.9, 10, 1.5, 0.05), parkMat, X, 0, Z);
      let y = 0.05; for (const [w, h] of [[8, 1.1], [5.5, 1.3], [3.7, 1.8]]) { box(X, y, Z, w, h, w, B); box(X, y + h, Z, w + 0.18, 0.14, w + 0.18, T); y += h + 0.12; if (w > 5.6) { for (const s of [-1, 1]) for (const [a, b, c, d] of [[X, Z + s * 3.95, w, 0.12], [X + s * 3.95, Z, 0.12, w]]) box(a, y, b, c, 0.28, d, B2); } }
      for (const f of [0, 1, 2, 3]) { const s = [[0, 1], [1, 0], [0, -1], [-1, 0]][f]; hole(gate(0.95, 0.95), X + s[0] * 2.77, 1.3, Z + s[1] * 2.77, f); hole(gate(0.7, 1.2), X + s[0] * 1.87, 2.75, Z + s[1] * 1.87, f); }
      const ring = (r, v, k) => { const a = ((k + 0.5) / 8) * Math.PI * 2; return [X + Math.cos(a) * r, v, Z + Math.sin(a) * r]; }, shaft = (r0, r1, a, b, col) => { for (let k = 0; k < 8; k++) solid(ring(r0, a, k + 1), ring(r0, a, k), ring(r1, b, k), ring(r1, b, k + 1), col); };
      shaft(1.3, 0.98, y, y + 7, B); for (const t of [0.02, 0.5, 0.97]) { const r = 1.34 - t * 0.32; shaft(r + 0.04, r + 0.04, y + t * 7, y + t * 7 + 0.16, T); }
      for (let k = 0; k < 6; k++) for (const f of [0, 1, 3]) { const r = (1.3 - ((k + 0.6) / 6.6) * 0.32) * 0.924 + 0.04; hole(disc(0.13), X + [0, r, 0, -r][f], y + 0.7 + k * 1.05, Z + [r, 0, -r, 0][f], f); }
      y += 7; shaft(1.35, 1.35, y, y + 0.22, T); solid(ring(1.35, y + 0.22, 7), ring(1.35, y + 0.22, 5), ring(1.35, y + 0.22, 3), ring(1.35, y + 0.22, 1), T); shaft(0.88, 0.86, y + 0.2, y + 1.6, B); for (const f of [0, 1, 3]) hole(gate(0.42, 0.95), X + [0, 0.84, 0, -0.84][f], y + 0.4, Z + [0.84, 0, 0, 0][f], f); shaft(1.08, 0.3, y + 1.6, y + 2.1, '#8b4a38'); y += 2;
      box(X, y, Z, 0.13, 4.6, 0.13, '#e8e4da'); beacon(X, y + 4.75, Z);
      // the national flag, waving, with the star on both sides
      const L = 4.2, H = 2.8, y0 = y + 1.7, wave = (u) => Math.sin(u * 5.2) * 0.22 * u, F = (u, v, o = 0) => [X - 0.07 - u * L, y0 + v * H - u * 0.25, Z + wave(u) + o], flag = [];
      const cloth = new THREE.MeshLambertMaterial({ color: '#e0231a', emissive: '#e0231a', side: THREE.DoubleSide }), gold = new THREE.MeshBasicMaterial({ color: '#ffdf2b', side: THREE.DoubleSide }); onMode((mode) => (cloth.emissiveIntensity = mode === 'night' ? 0.45 : 0.12));
      const surf = (tri, m) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(tri.flat(), 3)); g.computeVertexNormals(); add(g, m); };
      for (let k = 0; k < 14; k++) { const a = k / 14, b = (k + 1) / 14; flag.push(F(a, 0), F(b, 0), F(b, 1), F(a, 0), F(b, 1), F(a, 1)); } surf(flag, cloth);
      for (const o of [-0.05, 0.05]) { const s = [], q = (k) => { const a = Math.PI / 2 + (k * Math.PI) / 5, r = k % 2 ? 0.33 : 0.86; return F(0.5 + (Math.cos(a) * r) / L, 0.5 + (Math.sin(a) * r) / H, o); }; for (let k = 0; k < 10; k++) s.push(F(0.5, 0.5, o), q(k), q(k + 1)); surf(s, gold); } }
    // Khue Van Cac, the pavilion of the Temple of Literature: four white pillars, a red upper room with round sun windows
    { const X = 0, Z = 0, S = 0.78, CX = 26.7, CZ = 5, at0 = ([x, y, z]) => [CX + x * S, 0.05 + y * S, CZ + z * S],
        box = (x, y, z, w, h, d, c) => kit.box(...at0([x, y, z]), w * S, h * S, d * S, c), beam = (p, q, t, c) => kit.beam(at0(p), at0(q), t * S, c), roof = (x, y, z, ...a) => tiled(solid, ...at0([x, y, z]), ...a.map((v) => (typeof v === 'number' ? v * S : v))), hole = (r, x, y, z, f) => pane(disc(r * S), ...at0([x, y, z]), f), red = '#b5281c', tile = '#a84a32'; add(slab(7.2, 8.4, 2, 0.05), parkMat, 27.4, 0, CZ); box(X, 0.05, Z, 5.6, 0.3, 5.6, '#b98a68'); box(X, 0.35, Z, 4.9, 0.2, 4.9, '#c9a07c');
      for (const a of [-1, 1]) for (const b of [-1, 1]) { box(X + a * 1.55, 0.55, Z + b * 1.55, 0.85, 2.9, 0.85, '#efe6d2'); box(X + a * 1.55, 3.2, Z + b * 1.55, 1, 0.2, 1, '#d8c9a8'); }
      box(X, 3.4, Z, 4.1, 0.3, 4.1, red); for (const s of [-1, 1]) { box(X + s * 2, 3.7, Z, 0.08, 0.42, 4.05, '#d9402c'); box(X, 3.7, Z + s * 2, 4.05, 0.42, 0.08, '#d9402c'); } box(X, 3.7, Z, 2.9, 2.15, 2.9, red);
      for (const f of [0, 1, 2, 3]) { const [nx, nz] = [[0, 1], [1, 0], [0, -1], [-1, 0]][f], at = (r, a, o) => [X + nx * o + nz * Math.cos(a) * r, 4.95 + Math.sin(a) * r, Z + nz * o - nx * Math.cos(a) * r]; hole(0.82, X + nx * 1.48, 4.95, Z + nz * 1.48, f); for (let k = 0; k < 16; k++) { const a = (k / 16) * Math.PI * 2, b = ((k + 1) / 16) * Math.PI * 2; beam(at(0.84, a, 1.52), at(0.84, b, 1.52), 0.12, '#f0b429'); if (k % 2 === 0) beam(at(0.26, a, 1.53), at(0.8, a, 1.53), 0.07, red); beam(at(0.26, a, 1.53), at(0.26, b, 1.53), 0.09, red); } }
      roof(X, 5.7, Z, 4.9, 4.9, 0.75, 2.7, 2.7, 0.5, tile); box(X, 6.4, Z, 2.4, 0.5, 2.4, red); roof(X, 6.8, Z, 3.7, 3.7, 1.15, 1.7, 0.16, 0.5, tile); box(X, 7.9, Z, 1.9, 0.16, 0.2, '#e6d3a8'); for (const s of [-1, 1]) box(X + s * 0.9, 7.95, Z, 0.16, 0.34, 0.2, '#e6d3a8'); }
    // Long Bien Bridge over the Red River, behind the city: pairs of steel peaks on stone piers
    { const Z = -38, C = '#a8705c', top = (u) => { const p = (a) => Math.max(0, 1 - Math.abs(u - a) / 8.5); return 1.7 + 6 * Math.pow(Math.max(p(9), p(25)), 1.45); }, y = 2.7;
      for (let m = -1; m < 1; m++) for (let k = 0; k < 16; k++) { const x0 = 6.5 + m * 34 + k * 2.125, x1 = x0 + 2.125, a = y + top(k * 2.125), b = y + top((k + 1) * 2.125); for (const s of [-1, 1]) { const z = Z + s; beam([x0, y, z], [x1, y, z], 0.28, C); beam([x0, a, z], [x1, b, z], 0.24, C); beam([x0, y, z], [x0, a, z], 0.12, C); beam(k % 2 ? [x0, y, z] : [x0, a, z], k % 2 ? [x1, b, z] : [x1, y, z], 0.12, C); } beam([x0, a, Z - 1], [x0, a, Z + 1], 0.12, C); }
      for (let m = -1; m < 1; m++) for (const u of [9, 25]) { const x = 6.5 + m * 34 + u; box(x, -1.2, Z, 1.5, 3.7, 3.4, '#d2c3a4'); for (const s of [-1, 1]) beam([x, y, Z + s], [x, y + top(u) + 0.2, Z + s], 0.42, C); }
      for (const s of [-1, 1]) beam([6.5 + s * 33.9, y + top(0), Z - 1], [6.5 + s * 33.9, y + top(0), Z + 1], 0.24, C); box(6.5, y - 0.15, Z, 68, 0.2, 2.4, '#6f625a');
      for (const [x, w] of [[-31.7, 8.6], [46.3, 11.4]]) { add(slab(w, 7.4, 1.6, 2.4), parkMat, x, -1.2, Z); box(x, 1.2, Z, w, 1.4, 3, '#d2c3a4'); box(x, 2.6, Z, w, 0.12, 2.4, '#6f625a'); } }   // the banks where it lands, up to the edge of the block
    // the far bank of the river
    { const bank = std({}); onMode((mode, c) => bank.color.set(c.bank)); add(slab(620, 60, 14, 0.7), bank, 0, -1.2, -88); }
    // the red brick stupa of Tran Quoc Pagoda on an islet, front right
    { const X = 44, Z = 25; add(slab(13, 10, 4.5, 1.1), parkMat, X, -1.2, Z); box(X, -0.1, Z, 4, 0.4, 4, '#cbb893'); let y = 0.3; for (let k = 0; k < 11; k++) { const r = 1.3 - k * 0.075; rounded(X, y, Z, 0.62, r, r, () => 1, '#b5452f', -1, 1, 6); rounded(X, y + 0.6, Z, 0.16, r + 0.28, r + 0.28, (t) => 1 - t * 0.35, '#d9805a', -1, 1, 6); y += 0.74; } rounded(X, y, Z, 1.2, 0.4, 0.4, (t) => 1 - t * 0.8, '#f0e2c0', -1, 1, 6); }
  },
  trees({ rnd, quietTree, greenTree }) {
    const row = (x, z, a, b, n, s) => { for (let k = 0; k < n; k++) { const t = (k / n) * 6.283 + rnd() * 0.2; (rnd() < 0.35 ? quietTree : greenTree)(x + Math.sign(Math.cos(t)) * a * Math.pow(Math.abs(Math.cos(t)), 0.6), 0.05, z + Math.sign(Math.sin(t)) * b * Math.pow(Math.abs(Math.sin(t)), 0.6), s + rnd() * 0.5); } };
    row(-27.9, 3.5, 4.1, 8.3, 30, 0.8); row(-28, -10.6, 3.6, 3.6, 16, 0.8); row(28, -8, 4.25, 4.75, 18, 0.7); row(27.4, 5, 3.2, 3.8, 16, 0.7);
    for (const [x, z] of [[-31, 0], [-24.9, 0.2], [-30.7, 3.6]]) greenTree(x, 0.3, z, 0.9);
    row(44, 25, 5.4, 4, 18, 1); for (let k = 0; k < 90; k++) greenTree(-130 + rnd() * 260, -0.5, -62 - rnd() * 22, 2.4 + rnd() * 2.4);
  },
  backdrop({ THREE, far, onMode }) {                       // the Ba Vi mountains, three peaks in the haze
    const ridge = (pts, z, key) => { const s = new THREE.Shape(); s.moveTo(pts[0][0], -6); s.splineThru(pts.slice(1).map((p) => new THREE.Vector2(...p))); s.lineTo(pts[pts.length - 1][0], -6);
      const g = new THREE.ShapeGeometry(s, 90), p = g.attributes.position; g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(p.count * 3), 3));
      const o = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false })); o.position.set(10, -4, z); far.add(o);
      onMode((mode, c, low) => { const a = g.attributes.color, f = new THREE.Color(c[key]); for (let i = 0; i < a.count; i++) { const k = f.clone().lerp(low, p.getY(i) < 4 ? 1 : Math.pow(1 - Math.min(1, p.getY(i) / 66), 1.5)); a.setXYZ(i, k.r, k.g, k.b); } a.needsUpdate = true; }); };
    ridge([[-190, 0], [-150, 8], [-95, 24], [-50, 30], [10, 26], [70, 38], [120, 24], [170, 10], [200, 0]], -535, 'ridge2');
    ridge([[-120, 0], [-92, 9], [-60, 27], [-40, 47], [-28, 41], [-14, 50], [2, 67], [16, 52], [27, 47], [40, 56], [58, 34], [88, 13], [124, 0]], -520, 'ridge');
  },
  models: {
    // two old one-storey houses side by side, tiled roofs sloping to the street
    house({ box, block, solid, pick, rnd }, x, y, z, W, h, i) {
      for (const s of [-1, 1]) { const w = 0.49, X = x + s * 0.25, r = s < 0 ? h : h * (0.8 + rnd() * 0.1), e = r * 0.52, d = 0.47, m = 0.5, col = pick(HOUSE), c = pick(ROOF);
        block(X, y, z, w, e, d * 2, col, i); box(X, y, z + d, w * 0.42, e * 0.66, 0.02, pick(DOOR), i); box(X, y + e * 0.72, z + d + 0.05, w * 0.92, 0.035, 0.16, pick(AWNING), i);
        const a = w / 2, t = y + r, q = y + e - 0.02; solid([X - a, q, z + m + 0.03], [X + a, q, z + m + 0.03], [X + a, t, z], [X - a, t, z], c, i); solid([X + a, q, z - m], [X - a, q, z - m], [X - a, t, z], [X + a, t, z], c, i);
        solid([X + a, q, z + m], [X + a, q, z - m], [X + a, t, z], [X + a, t, z], col, i); solid([X - a, q, z - m], [X - a, q, z + m], [X - a, t, z], [X - a, t, z], col, i); }
    },
    // tube houses: narrow, deep and tall, painted front, blank side walls, balconies, a room and a water tank on the roof
    shop({ box, wall, solid, sign, pick, rnd }, x, y, z, W, h, i) {
      const tube = (X, w, t, main) => { const d = 0.98, col = pick(HOUSE), side = pick(SIDE), top = main ? 0.5 : 0.36, b = t - top, n = Math.max(2, Math.round(b / 0.46)), f = b / n, Z = z + d / 2, u = Math.floor(rnd() * 16), v = Math.floor(rnd() * 16);
        box(X, y, z, w, b, d, side, i); wall([X - w / 2, y, Z + 0.01], [X + w / 2, y, Z + 0.01], [X + w / 2, y + b, Z + 0.01], [X - w / 2, y + b, Z + 0.01], col, i, [u / 16, v / 16, (u + (main ? 3 : 2)) / 16, (v + n) / 16]);
        box(X, y, Z + 0.01, w * 0.8, f * 0.62, 0.02, pick(DOOR), i); box(X, y + f * 0.74, Z + 0.08, w, 0.04, 0.18, pick(AWNING), i);
        for (let k = 1; k < n; k++) { box(X, y + k * f, Z + 0.05, w, 0.035, 0.11, '#f7f1e2', i); box(X, y + k * f + 0.12, Z + 0.095, w * 0.94, 0.02, 0.02, '#3d4a44', i); }
        box(X, y + b, Z - 0.02, w, 0.09, 0.05, '#f7f1e2', i);
        const rw = w * 0.96, zb = z - d / 2, zf = z + 0.12, lo = y + b + top * 0.62, hi = y + t, c = pick(ROOF); box(X, y + b, (zb + zf) / 2, rw * 0.94, top * 0.62, zf - zb, col, i);
        solid([X - rw / 2, lo, zf + 0.07], [X + rw / 2, lo, zf + 0.07], [X + rw / 2, hi, zb], [X - rw / 2, hi, zb], c, i); for (const s of [-1, 1]) solid([X + s * rw / 2, lo, zf], [X + s * rw / 2, lo, zb], [X + s * rw / 2, hi, zb], [X + s * rw / 2, hi, zb], col, i); solid([X + rw / 2, lo, zb], [X - rw / 2, lo, zb], [X - rw / 2, hi, zb], [X + rw / 2, hi, zb], side, i);
        if (rnd() < 0.7) box(X - w * 0.18, y + b, z + 0.27, 0.17, 0.2, 0.17, '#dfe7ea', i); };
      const s = rnd() < 0.5 ? -1 : 1; tube(x - s * 0.21, 0.6, h, true); tube(x + s * 0.32, 0.42, h * (0.55 + rnd() * 0.25), false);
      if (rnd() < 0.72) { const k = Math.floor(rnd() * 8), sh = Math.min(1.35, h * 0.55), q = sh * 0.25, X = x - s * 0.21 + s * 0.3, Z = z + 0.6, b = y + h - 0.55 - sh; sign([X - q / 2, b, Z], [X + q / 2, b, Z], [X + q / 2, b + sh, Z], [X - q / 2, b + sh, Z], k, i); box(X, b, Z - 0.035, q, sh, 0.06, '#4a3a30', i); }
    },
    // apartment block: shops at the foot, balcony bays up the front and sides, a tiled mansard roof
    office({ box, block, solid, mast, pick, rnd }, x, y, z, W, h, i) {
      const c = pick(FLAT), trim = '#f8f2e2', p = 0.7, cr = Math.min(0.9, h * 0.1), b = h - p - cr, w = 0.82, green = pick(BAY); block(x, y, z, 1.02, p, 1.02, pick(HOUSE), i); box(x, y + p, z, 1.06, 0.06, 1.06, trim, i); block(x, y + p, z, w, b, w, c, i);
      for (const s of [-0.25, 0.25]) { block(x + s, y + p, z + w / 2, 0.22, b * 0.96, 0.16, green, i); block(x + s, y + p, z - w / 2, 0.22, b * 0.96, 0.16, green, i); block(x + w / 2, y + p, z + s, 0.16, b * 0.96, 0.22, green, i); block(x - w / 2, y + p, z + s, 0.16, b * 0.96, 0.22, green, i); }
      for (let k = 1; k * 1.7 < b - 0.4; k++) box(x, y + p + k * 1.7, z, w + 0.06, 0.06, w + 0.06, trim, i);
      box(x, y + h - cr, z, w + 0.18, 0.08, w + 0.18, trim, i); tiled(solid, x, y + h - cr + 0.08, z, w + 0.1, w + 0.1, cr - 0.08, 0.4, 0.4, 0, pick(ROOF), i); if (h > 7) mast(x, y + h, z, 0.9, i);
    },
    // 25+: a collective housing block (khu tap the): faded walls, a stair column, iron balcony cages that grew over the front, water tanks on the roof
    round({ box, solid, glow, pick, rnd }, x, y, z, W, h, i) {
      const wall = pick(['#e3c27a', '#dcb872', '#d9c9a0']), top = Math.min(0.55, h * 0.13), b = h - top, n = Math.max(4, Math.round(b / 0.62)), f = b / n, d = 0.66, stair = 0.2, bays = Math.max(2, Math.round((W - stair) / 0.42)), bw = (W - stair) / bays, x0 = x - W / 2 + stair;
      box(x, y, z, W, b, d, wall, i); box(x, y + b, z, W + 0.04, 0.07, d + 0.06, '#b9ab8c', i);
      for (let k = 0; k < n; k++) { const v = y + k * f; box(x, v - 0.02, z, W + 0.02, 0.04, d + 0.05, '#c9b98f', i);
        for (const s of [-1, 1]) for (let q = 0; q < 3; q++) box(x - W / 2 + stair / 2, v + f * (0.2 + q * 0.24), z + s * (d / 2 + 0.005), stair * 0.62, f * 0.12, 0.02, '#6d6250', i);
        for (const s of [-1, 1]) for (let q = 0; q < bays; q++) { const X = x0 + bw * (q + 0.5), out = k && rnd() < 0.8 ? 0.09 + rnd() * 0.11 : 0.01, F = z + s * (d / 2 + out), w = bw * 0.88, lit = rnd() < 0.38;
          if (out > 0.05) { box(X, v + 0.03, z + s * (d / 2 + out / 2), w, f * 0.3, out, pick(CAGE), i); box(X, v + f * 0.86, z + s * (d / 2 + out / 2), w + 0.03, 0.035, out + 0.05, pick(TIN), i); }
          const lo = v + f * 0.34, hi = v + f * 0.86, e = w / 2 - 0.02, face = [[X - s * e, lo, F], [X + s * e, lo, F], [X + s * e, hi, F], [X - s * e, hi, F]]; (lit ? glow : solid)(...face, lit ? '#eec579' : '#59604f', i);
          if (out > 0.05) { for (const g of [-1, 1]) solid([X + g * e, lo, z + s * d / 2], [X + g * e, lo, F], [X + g * e, hi, F], [X + g * e, hi, z + s * d / 2], '#6f7464', i); for (let g = -1; g <= 1; g++) box(X + g * e * 0.5, lo, F + s * 0.012, 0.018, hi - lo, 0.018, '#d9d6c8', i); } } }
      const c = Math.max(1, Math.round(W / 1.1)); for (let q = 0; q < c; q++) { const X = x + ((q + 0.5) / c - 0.5) * W; box(X + 0.2, y + b, z, 0.44, top * 0.7, 0.5, wall, i); box(X + 0.2, y + b + top * 0.7, z, 0.54, top * 0.3, 0.6, '#b4492f', i); for (const g of [-0.12, 0.14]) { box(X - 0.24, y + b + 0.07, z + g, 0.2, top * 0.6, 0.19, '#dfe7ea', i); box(X - 0.24, y + b + 0.07 + top * 0.6, z + g, 0.1, 0.05, 0.1, '#aab4b8', i); } }
    },
    // 50+: the twin office towers on Ba Trieu street: a six-floor shopping base, 15 office floors above, bowed glass fronts between stone edges
    twin({ box, block, rounded, glow }, x, y, z, W, h, i) {
      const S = '#e2d5b9', C = '#c4b494', G = '#7fb0b8', w = Math.min(0.44 * W, 1.3), o = W / 2 - w / 2, p = h * 0.27, t = h * 0.63, m = Math.max(2, Math.round(W / 0.5));
      box(x, y, z, W, p, 1, S, i); box(x, y + p - 0.02, z, W + 0.04, 0.1, 1.04, C, i);
      for (const s of [-1, 1]) for (let q = 0; q < m; q++) { const X = x + ((q + 0.5) / m - 0.5) * W, e = (W / m) * 0.38, F = z + s * 0.506; glow([X - s * e, y + 0.06, F], [X + s * e, y + 0.06, F], [X + s * e, y + p * 0.36, F], [X - s * e, y + p * 0.36, F], '#e9bf70', i); box(X, y + p * 0.5, z + s * 0.5, e * 2, p * 0.34, 0.02, '#6d98a3', i); }
      for (const g of [-1, 1]) { const X = x + g * o, v = y + p + 0.08; block(X, v, z, w * 0.9, t, 0.66, S, i); rounded(X, v, z, t * 0.97, w * 0.34, 0.47, () => 1, G, i, Math.max(1, Math.round(t / 2.5)), 20);
        for (const a of [-1, 1]) for (const b of [-1, 1]) box(X + a * w * 0.4, v, z + b * 0.33, w * 0.16, t + 0.12, 0.1, C, i);
        for (let k = 1; k * 1.25 < t - 0.3; k++) rounded(X, v + k * 1.25, z, 0.06, w * 0.35, 0.485, () => 1, '#f3ecd9', i, 1, 20);
        const u = v + t, r = y + h - u; box(X, u, z, w * 0.96, 0.09, 0.76, C, i); box(X, u + 0.09, z, w * 0.62, r * 0.55, 0.5, S, i); box(X, u + 0.09 + r * 0.55, z, w * 0.7, 0.07, 0.56, C, i); box(X, u + 0.1, z, w * 0.3, r - 0.1, 0.26, '#8f9aa3', i); }
    },
    // 100+: the 65-floor tower on Lieu Giai street: two tapering glass halves with a full-height slit of sky gardens between them
    cocoon({ box, block, wall, solid, glow, beacon, rnd }, x, y, z, W, h, i) {
      const p = Math.min(1.1, h * 0.12), H = h - p, gap = Math.min(0.16 + W * 0.05, 0.4), half = W / 2, T = 0.74, d0 = 0.47, d1 = 0.35, G = '#a9c9d2', F = '#f1f4f0', rows = Math.max(2, Math.round(H / 0.42) * 2), n = Math.max(3, Math.round((half - gap / 2) / 0.17));
      block(x, y, z, W, p, 1.06, '#dcd3c0', i); box(x, y + p - 0.04, z, W + 0.03, 0.07, 1.08, F, i);
      for (const g of [-1, 1]) { const at = (q, t, b, up = 0) => { const k = 1 - (1 - T) * t, dd = d0 + (d1 - d0) * t; return [x + g * (gap / 2 + (half * k - gap / 2) * q), y + p + H * (g < 0 ? 1 : 0.95) * t + up, z + b * dd]; }, U = () => { const u = Math.floor(rnd() * 8) * 2, v = Math.floor(rnd() * 8) * 2; return [u / 16, v / 16, (u + Math.max(2, Math.round(n / 2) * 2)) / 16, (v + rows) / 16]; };
        const face = (a, b) => g > 0 ? [a, b] : [b, a];
        { const [l, r] = face(0, 1); wall(at(l, 0, 1), at(r, 0, 1), at(r, 1, 1), at(l, 1, 1), G, i, U()); wall(at(r, 0, -1), at(l, 0, -1), at(l, 1, -1), at(r, 1, -1), G, i, U()); }
        for (const q of [0, 1]) { const s = (q ? 1 : -1) * g; wall(at(q, 0, s), at(q, 0, -s), at(q, 1, -s), at(q, 1, s), G, i, U()); }
        solid(at(0, 1, 1), at(1, 1, 1), at(1, 1, -1), at(0, 1, -1), '#d5dfe0', i);
        // bold vertical lines, closer together toward the top like the folds of a dress
        for (let k = 0; k <= n; k++) for (const b of [-1, 1]) { const q = k / n, e = 0.02, A = at(q, 0, b), B = at(q, 1, b), Z = b * 0.022; solid([A[0] - b * e, A[1], A[2] + Z], [A[0] + b * e, A[1], A[2] + Z], [B[0] + b * e, B[1] + 0.06, B[2] + Z], [B[0] - b * e, B[1] + 0.06, B[2] + Z], F, i); } }
      box(x, y + p, z, gap + 0.02, H * 0.93, 0.5, '#5b8791', i); const m = Math.max(3, Math.round(H / 1.5));
      for (let k = 0; k < m; k++) { const v = y + p + ((k + 0.12) / m) * H * 0.93, dd = d0 + (d1 - d0) * (k / m) - 0.03; box(x, v, z, gap, 0.07, dd * 2, F, i); box(x, v + 0.07, z, gap * 0.9, 0.15, dd * 1.9, '#5c9a55', i); for (const b of [-1, 1]) glow([x - b * gap * 0.4, v + 0.24, z + b * 0.262], [x + b * gap * 0.4, v + 0.24, z + b * 0.262], [x + b * gap * 0.4, v + (H / m) * 0.7, z + b * 0.262], [x - b * gap * 0.4, v + (H / m) * 0.7, z + b * 0.262], '#e6cf96', i); }
      beacon(x - half * T * 0.5, y + h + 0.12, z);
    },
    // 200+: the 72-floor tower on Pham Hung road, blue glass in tall slabs of different heights; a streak adds its two 48-floor apartment towers
    sky({ box, block, solid, glow, beacon }, x, y, z, W, h, i) {
      const B = '#5f93b8', L = '#86b4cf', E = '#eef3f4', p = Math.min(1.2, h * 0.09), wide = W > 1.5, w = wide ? Math.min(1.5, W * 0.4) : W * 0.94, roof = h * 0.94;
      box(x, y, z, W, p, 1.06, '#d8d6cc', i); for (const s of [-1, 1]) { const e = W / 2 - 0.08, F = z + s * 0.536; glow([x - s * e, y + p * 0.2, F], [x + s * e, y + p * 0.2, F], [x + s * e, y + p * 0.6, F], [x - s * e, y + p * 0.6, F], '#dcb873', i); }
      // the middle slab is the tallest, the outer slabs stop lower, each with a sloping top
      const slab = (X, sw, t, d, col, rise) => { const a = X - sw / 2, b = X + sw / 2, c = z - d / 2, e = z + d / 2, v = y + t, hi = [v + 0.08 + Math.max(0, -rise), v + 0.08 + Math.max(0, rise)]; block(X, y + p, z, sw, t - p, d, col, i);
        solid([a, v, e], [b, v, e], [b, hi[1], e], [a, hi[0], e], E, i); solid([b, v, c], [a, v, c], [a, hi[0], c], [b, hi[1], c], E, i); solid([b, v, e], [b, v, c], [b, hi[1], c], [b, hi[1], e], E, i); solid([a, v, c], [a, v, e], [a, hi[0], e], [a, hi[0], c], E, i); solid([a, hi[0], e], [b, hi[1], e], [b, hi[1], c], [a, hi[0], c], '#c3d3da', i);
        for (const q of [a, b]) for (const s of [c, e]) box(q, y + p, s, 0.05, t - p, 0.05, E, i); };
      slab(x - w * 0.33, w * 0.34, h * 0.8, 0.8, L, h * 0.05); slab(x + w * 0.33, w * 0.34, h * 0.72, 0.8, L, -h * 0.05); slab(x, w * 0.36, h * 0.89, 0.96, B, h * 0.05);
      for (const t of [0.34, 0.6]) box(x, y + h * t, z, w * 1.02, 0.1, 0.98, E, i);
      box(x + w * 0.1, y + roof - 0.1, z, 0.07, h - roof + 0.1, 0.07, '#d8dde0', i); beacon(x + w * 0.1, y + h + 0.08, z);
      if (wide) for (const g of [-1, 1]) { const aw = Math.min(1.25, (W - w) / 2 - 0.12), X = x + g * (W / 2 - aw / 2), t = h * 0.6; block(X, y + p, z, aw * 0.9, t - p, 0.74, '#e6dfcf', i); block(X, y + p, z, aw * 0.4, t - p, 0.92, '#cdd9da', i); for (const s of [-1, 1]) box(X + s * aw * 0.44, y + p, z, aw * 0.1, t - p + 0.12, 0.8, '#bfa98a', i); box(X, y + t, z, aw * 0.5, 0.24, 0.5, '#d8d6cc', i); box(X, y + t + 0.24, z, aw * 0.72, 0.07, 0.72, '#5f8f78', i); }
    },
  },
  flat: {
    look: {
      day: { sky: ['#8cc8d6', '#e2efee'], orb: '#fff4c2', ridge: '#8fb0b8', far: '#c3d0c0', ink: '#16323f', walls: ['#f3cf6a', '#f6ead0', '#e9ab84', '#b4d3c0', '#efdcae'], win: '#3f6f7c', dim: '#00000012', ground: '#8a5a48', label: '#ffffff', tree: '#c8d5de', plot: '#7fa656', stone: '#e3d6b0', roof: '#6d6656', hole: '#4a4338', brick: '#b06a4c', trim: '#e6d3b0', flag: '#dd241b', steel: '#8b5140', bank: '#8fae66' },
      night: { sky: ['#13244a', '#6b9fae'], orb: '#e4edff', ridge: '#454c6a', far: '#4d5470', ink: '#eef4ff', walls: ['#333746', '#2b2c4e', '#323542', '#26394c', '#33315a'], win: '#cfe6ff', dim: '#ffffff10', ground: '#1c202e', label: '#eef4ff', tree: '#c0c4d6', plot: '#3c6a50', stone: '#b99a78', roof: '#86666c', hole: '#ffcb6e', brick: '#9a4f42', trim: '#d9a988', flag: '#f03a2c', steel: '#3a2440', bank: '#3a4f4c' },
    },
    // low sun, Ba Vi, and Turtle Tower on its mound in the middle
    back: (c, mode, G) => { const g = (x, y, w, h) => `M${x - w / 2} ${y}v-${h * 0.55}q0-${h * 0.3} ${w / 2}-${h * 0.45}q${w / 2} ${h * 0.15} ${w / 2} ${h * 0.45}v${h * 0.55}z`, eave = (y, w, t, h) => `M-${w / 2} ${y - 4}q5 3 11 3L-${t / 2} ${y - h}H${t / 2}L${w / 2 - 11} ${y - 1}q6 0 11-3l-3 6H-${w / 2 - 3}z`;
      return `<circle cx="${mode === 'day' ? 548 : 560}" cy="${mode === 'day' ? 84 : 56}" r="${mode === 'day' ? 34 : 19}" fill="${c.orb}"/><path fill="${c.ridge}" d="M250 ${G}Q330 206 372 176q14-10 26-2q24-26 42-34q20 6 36 30q16-10 34 6Q570 214 690 ${G}z"/>
<g transform="translate(440 ${G})"><path fill="${c.bank}" d="M-120 0Q-84-48-60-52H60Q84-48 120 0z"/><g fill="${c.stone}"><path d="M-46-52v-44h92v44zM-35-98v-36h70v36zM-22-136v-24h44v24zM-13-162v-15h26v15z"/></g><g fill="${c.roof}"><path d="M-52-52h104v5H-52z${eave(-95, 104, 72, 9)}${eave(-134, 82, 46, 8)}${eave(-160, 56, 28, 7)}${eave(-175, 42, 5, 15)}M-1.500-189h3v-9h-3z"/></g><path fill="${c.hole}" d="${g(-29, -52, 18, 34)}${g(0, -52, 18, 34)}${g(29, -52, 18, 34)}${g(-22, -104, 13, 24)}${g(0, -104, 13, 24)}${g(22, -104, 13, 24)}${g(0, -165, 8, 9)}M-6-148a6 6 0 1 0 12 0a6 6 0 1 0-12 0"/></g>`; },
    landmarks: (c, mode, G) => { let t = ''; const y0 = G - 44, top = (u) => 12 + 62 * Math.pow(Math.max(0, 1 - Math.abs(u - 34) / 32, 1 - Math.abs(u - 98) / 32), 1.4);   // Long Bien Bridge, left
      for (let m = 0; m < 2; m++) for (let k = 0; k < 12; k++) { const a = 60 + m * 132 + k * 11, u = k * 11, p = (y0 - top(u)).toFixed(1), q = (y0 - top(u + 11)).toFixed(1); t += `M${a} ${y0}V${p}L${a + 11} ${q}M${a} ${k % 2 ? y0 : p}L${a + 11} ${k % 2 ? q : y0}`; }
      const piers = [94, 158, 226, 290].map((x) => `M${x - 5} ${G}l1-${G - y0}h8l1 ${G - y0}z`).join('');
      return `<path fill="${c.trim}" d="${piers}"/><path fill="none" stroke="${c.steel}" stroke-width="1.800" d="${t}M20 ${y0}H336"/>
<g transform="translate(596 ${G})"><path fill="${c.brick}" d="M-46 0v-22h92V0zM-32-24v-24h64v24zM-21-50v-28h42v28zM-12-80l3-74H9l3 74zM-8-158v-14H8v14z"/><path fill="${c.trim}" d="M-48-24h96v3h-96zM-34-50h68v3h-68zM-23-80h46v3h-46zM-13-158h26v4h-26zM-11-172L0-180 11-172zM-.800-180v-52h1.600v52z"/><path fill="${c.hole}" d="M-5-24v-10q5-9 10 0v10zM-4-50v-12q4-8 8 0v12zM-1.500-96h3v4h-3zM-1.500-112h3v4h-3zM-1.500-128h3v4h-3zM-1.500-144h3v4h-3z"/><path fill="${c.flag}" d="M1-232q14-6 27 0t27 0v35q-14 6-27 0t-27 0z"/><path fill="#ffdf2b" d="M28-225l2.600 7.500h8l-6.400 4.800 2.400 7.700-6.600-4.700-6.600 4.700 2.400-7.700-6.400-4.800h8z"/></g>`; },
    line: { body: '#eef2ee', stripe: '#1f9a4d', glass: '#26333f' },
  },
};
