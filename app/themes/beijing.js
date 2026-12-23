// Beijing: Temple of Heaven, CITIC Tower, the CCTV building, the White Dagoba, the palace, the Bird's Nest and the Great Wall.
import { basin, court, flats, gable as pitched, hedge, hip, lit, parasol, path, piers, pine, podium, rock, row, sash, slabs, stall, stools, strips, tank, tree, willow } from '../parts.js';
const TAU = 6.28319, GREY = '#6c7479', RED = '#b3322a', MARBLE = '#f3f0e8', YELLOW = '#e3a52f', JADE = '#2f7f62';
const PALACE = [0.62, [-1, -13], [48.6, 35]];              // the palace and its hill, drawn at 0.62 of the size on the right of the city, so all of it stands on the block and nothing hides it
const NUM = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二'];

// four-sided roof from a w by d eave up to a w2 by d2 top; lift turns the corners up
function eave(k, x, y, z, w, d, w2, d2, h, col, i, lift = 0) {
  const C = [[-1, 1], [1, 1], [1, -1], [-1, -1]], cuts = lift ? [0, 0.2, 0.8, 1] : [0, 1], t = Math.min(0.08, h * 0.2);
  C.forEach((A, n) => { const B = C[(n + 1) % 4], at = (u, W, D, Y) => [x + (A[0] + (B[0] - A[0]) * u) * W / 2, Y, z + (A[1] + (B[1] - A[1]) * u) * D / 2];
    for (let j = 0; j < cuts.length - 1; j++) { const u = cuts[j], v = cuts[j + 1], Y = (q) => y + t + (q === 0 || q === 1 ? lift : 0);
      k.solid(at(u, w, d, Y(u)), at(v, w, d, Y(v)), at(v, w2, d2, y + h), at(u, w2, d2, y + h), col, i);
      k.solid(at(u, w * 0.97, d * 0.97, Y(u) - t), at(v, w * 0.97, d * 0.97, Y(v) - t), at(v, w, d, Y(v)), at(u, w, d, Y(u)), '#2f5d58', i); } });
}
// gabled tile roof with its ridge along x, the ridge ends turned up
function gable(k, x, y, z, w, d, h, col, wall, i) {
  const a = w / 2, b = d / 2, r = y + h * 0.88;
  k.solid([x - a, y, z + b], [x + a, y, z + b], [x + a, r, z], [x - a, r, z], col, i); k.solid([x + a, y, z - b], [x - a, y, z - b], [x - a, r, z], [x + a, r, z], col, i);
  for (const s of [-1, 1]) { k.solid([x + s * a * 0.92, y, z + s * b * 0.92], [x + s * a * 0.92, y, z - s * b * 0.92], [x + s * a * 0.92, r, z], [x + s * a * 0.92, r, z], wall, i); k.box(x + s * a * 0.95, r - 0.02, z, w * 0.07, h * 0.12 + 0.02, 0.07, '#4a5055', i); }
  k.box(x, r - 0.02, z, w, h * 0.06 + 0.02, 0.06, '#4a5055', i);
}
// a round band from radius a at y0 to radius b at y1, in two alternating colours
function band(k, x, z, y0, y1, a, b, col, col2 = col, N = 48, i = -1) {
  const p = (n, r, y) => [x + Math.cos((n / N) * TAU) * r, y, z + Math.sin((n / N) * TAU) * r];
  for (let n = 0; n < N; n++) k.solid(p(n + 1, a, y0), p(n, a, y0), p(n, b, y1), p(n + 1, b, y1), n % 2 ? col : col2, i);
}
// a hall on red columns below one or two glazed roofs
function hall(k, x, y, z, w, d, h, col, tiers = 2, i = -1) {
  const n = Math.max(3, Math.round(w / 1.1)), e = Math.min(w, d) * 0.22, f = z + d / 2;
  k.box(x, y, z, w * 0.94, h, d * 0.86, '#9c2f27', i); k.box(x, y + h * 0.78, z, w, h * 0.22, d * 0.96, '#2f6f86', i);
  for (let j = 0; j <= n; j++) k.box(x - w / 2 + (w / n) * j, y, f, 0.2, h * 0.8, 0.2, '#c43c2e', i);
  for (let j = 0; j < n; j++) { const X = x - w / 2 + (w / n) * (j + 0.5), a = (w / n) * 0.3, Z = z + d * 0.43 + 0.03; k.glow([X - a, y, Z], [X + a, y, Z], [X + a, y + h * 0.7, Z], [X - a, y + h * 0.7, Z], '#d08a3c', i); }
  let Y = y + h, W = w, D = d;
  if (tiers > 1) { eave(k, x, Y, z, W + e * 2, D + e * 2, W * 0.88, D * 0.84, h * 0.34, col, i, h * 0.07); Y += h * 0.32; k.box(x, Y, z, W * 0.86, h * 0.3, D * 0.8, '#2f6f86', i); Y += h * 0.28; W *= 0.88; D *= 0.84; }
  eave(k, x, Y, z, W + e * 2, D + e * 2, W * 0.72, 0.12, h * 0.75, col, i, h * 0.08); k.box(x, Y + h * 0.72, z, W * 0.74, h * 0.1, 0.22, col, i);
  for (const s of [-1, 1]) k.box(x + s * W * 0.37, Y + h * 0.74, z, 0.22, h * 0.2, 0.26, col, i);
}
// eight-sided plan with cut corners: point a (0 to 7) at half sizes rx and rz
const cut = (a, rx, rz, c = 0.72) => { const [u, v] = [[1, c], [c, 1], [-c, 1], [-1, c], [-1, -c], [-c, -1], [c, -1], [1, -c]][((a % 8) + 8) % 8]; return [u * rx, v * rz]; };

const beijing = {
  id: 'beijing', city: 'Beijing', country: 'China',
  signFont: '"ZCOOL QingKe HuangYou",sans-serif', fontUrl: 'https://fonts.googleapis.com/css2?family=ZCOOL+QingKe+HuangYou&display=swap', fontSample: 'JanFebMarAprMayJunJulAugSepOctNovDec一二三四五六七八九十月提交合并推送烤鸭饺子包子茶馆书店',
  streetName: (name, m) => `${name} ${NUM[m]}月`,
  quiet: 'Lilac tree', quietLine: 'Quiet days grow a lilac tree.',
  modelNames: { tree: 'Lilac tree', house: 'Courtyard house', shop: 'Brick walk-up', office: 'Tower block', round: 'Curved offices', twin: 'Linked flats', cocoon: 'Big-roof hotel', sky: 'Business tower' },
  // ice, lanterns, magnolia, lilac, willow, lotus, palace lake, jade, chrysanthemum, red leaves, persimmon, grey brick
  monthColors: ['#7db4dc', '#d2352b', '#f3b8cc', '#8e6cc9', '#79b84a', '#df5f98', '#1f7fb8', '#17a58c', '#f4bf2a', '#a92a3a', '#ee8a2c', '#56647e'], darkText: [2, 8],
  look: {
    day: { top: '#4a98d3', low: '#e4edf5', water: '#94a0a9', land: '#b0b7bc', road: '#6c6f73', plot: '#ccd2d7', park: '#86a65c', sun: '#fffaf0', sunI: 2.6, hemi: 1.5, win: 0, neon: 0.95, hemiSky: '#ffffff', hemiGround: '#abb7c0', glow: '#000000', quiet: '#b79be3', trees: '#4f7f55', lake: '#6aa7b4', near: '#64906b', far: '#93b2b6', wall: '#e9d9b4' },
    night: { top: '#101f46', low: '#7d9acb', water: '#454862', land: '#63687d', road: '#37365a', plot: '#787e94', park: '#40665a', sun: '#a9bcff', sunI: 1.25, hemi: 1.32, win: 1.3, neon: 1.4, hemiSky: '#98a0e4', hemiGround: '#4a4f66', glow: '#1c2031', quiet: '#a784dc', trees: '#44745e', lake: '#38557c', near: '#2a2d54', far: '#4d536c', wall: '#ffc46b' },
  },
  paint: ['#a4a7a3', '#8f9491', '#b3b2aa', '#9a9c9b'], roofs: [GREY, '#5d656b', '#787e81'],
  offices: ['#e4e6e2', '#cdd6da', '#d9b49a', '#dfe4e4', '#c3d0d8'],
  // roast duck, dumplings, teahouse, commit, buns, merge, bookshop, push
  signs: [['烤鸭', '#c8281f', '#ffe08a'], ['饺子', '#f6c22b', '#8f1f1a'], ['茶馆', '#1f6b4f', '#fff'], ['提交', '#1f5fae', '#fff'], ['包子', '#fff4e0', '#c8281f'], ['合并', '#7a3f98', '#fff'], ['书店', '#23344f', '#fff'], ['推送', '#e2662a', '#fff']],
  line: { body: '#eef0f0', stripe: '#c8322b' },             // a white metro train with a red stripe
  density: 5220,                                          // people per km2, sets how crowded the pavements are
  street: { blocks: { car: 1.6, taxi: 1, bus: 0.4, bicycle: 6, scooter: 1.5 }, ring: { car: 7, taxi: 3, bus: 4 }, people: { person: 15, parasol: 1 }, paint: { taxi: ['#e8b52f', '#3f8f5f', '#2f66a8'], bus: ['#c8322b', '#3f8f6f', '#f2f2ee'], bicycle: ['#2f6db5', '#f1c12f', '#3f9a6b', '#f4f1e8', '#d9483b'] } },
  roads: [{ w: 3, path: [[48.5, 33], [48.5, 37.1]], paint: '#d9ccb0' }],
  ends: [[28, -6]],
  sea: false,

  models: {
    house(k, x, y, z, W, h, i) {                            // courtyard house: grey brick, red door, a wall with a gate around a small yard
      const w = 0.98, brick = k.pick(beijing.paint), tile = k.pick(beijing.roofs), side = k.rnd() < 0.5 ? 1 : -1, g = h * 0.58, Z = z - 0.2, f = Z + 0.26, v = h * 0.42;
      k.box(x, y, Z, w * 0.92, g, 0.5, brick, i); k.box(x, y + g - h * 0.09, Z + 0.02, w * 0.94, h * 0.09, 0.52, '#2f7386', i);
      for (const q of [-1.5, -0.5, 0.5, 1.5]) k.box(x + q * w * 0.29, y, f + 0.03, 0.045, g, 0.045, '#b83a2c', i);
      for (const q of [-1, 0, 1]) { const X = x + q * w * 0.29, a = 0.1; k.glow([X - a, y + g * 0.12, f], [X + a, y + g * 0.12, f], [X + a, y + g * 0.76, f], [X - a, y + g * 0.76, f], q ? '#e8d3a2' : '#a8402e', i); }
      gable(k, x, y + g, Z, w * 1.04, 0.74, h - g, tile, brick, i);
      k.box(x - side * 0.39, y, z + 0.24, 0.18, v, 0.42, brick, i); k.solid([x - side * 0.52, y + v * 1.35, z + 0.03], [x - side * 0.52, y + v * 1.35, z + 0.47], [x - side * 0.26, y + v * 0.95, z + 0.47], [x - side * 0.26, y + v * 0.95, z + 0.03], tile, i);
      k.box(x, y, z + 0.49, w, h * 0.27, 0.06, brick, i); k.box(x, y + h * 0.27, z + 0.49, w + 0.03, h * 0.05, 0.12, tile, i);
      const X = x + side * 0.24; k.box(X, y, z + 0.47, 0.28, v * 0.9, 0.12, '#7d8280', i); k.box(X, y, z + 0.532, 0.17, v * 0.68, 0.015, '#c8332a', i); gable(k, X, y + v * 0.9, z + 0.47, 0.36, 0.22, h * 0.17, tile, brick, i);
      k.box(x + side * 0.05, y, z + 0.24, 0.03, h * 0.3, 0.03, '#6b4a35', i); k.box(x + side * 0.05, y + h * 0.26, z + 0.24, 0.2, h * 0.2, 0.18, '#6f9a4a', i);
    },
    shop(k, x, y, z, W, h, i) {                             // brick walk-up of the 1960s to 1980s: glazed-in balconies, a shop on the ground floor
      const w = 0.92 + k.rnd() * 0.1, d = 0.8, f = z + d / 2, col = k.pick(['#b5644c', '#a8553f', '#c07a5a', '#d8c6a4', '#a9a9a0', '#c98f6c']), g = 0.44, n = Math.max(2, Math.round((h - g) / 0.52)), s = (h - g - 0.08) / n, e = k.pick(['#c8281f', '#1f6b4f', '#23344f', '#c8281f']);
      k.box(x, y, z, w, g, d, '#6f6a64', i); k.glow([x - w * 0.42, y + 0.04, f + 0.01], [x + w * 0.42, y + 0.04, f + 0.01], [x + w * 0.42, y + 0.28, f + 0.01], [x - w * 0.42, y + 0.28, f + 0.01], '#e9c98a', i); k.box(x, y + 0.3, f + 0.03, w, 0.14, 0.08, e, i); k.box(x, y + 0.35, f + 0.075, w * 0.5, 0.045, 0.01, '#ffe08a', i);
      k.block(x, y + g, z, w, h - g - 0.08, d, col, i); k.box(x, y + h - 0.08, z, w + 0.07, 0.08, d + 0.07, '#d9d2c2', i);
      for (let j = 0; j < n; j++) { const Y = y + g + j * s; for (const q of [-0.3, 0.08]) { k.box(x + q * w, Y + 0.06, f + 0.06, 0.27, s * 0.4, 0.13, '#ece7da', i); k.box(x + q * w, Y + 0.06 + s * 0.4, f + 0.055, 0.25, s * 0.38, 0.11, '#7898a8', i); } if (k.rnd() < 0.6) k.box(x + w / 2 + 0.04, Y + 0.12, z - 0.1 + k.rnd() * 0.2, 0.08, 0.1, 0.14, '#eef0ee', i); }
      if (k.rnd() < 0.65) { const q = Math.floor(k.rnd() * 8), H = Math.min(1.1, (h - g) * 0.7), b = y + g + 0.08, u = H * 0.26, X = x + w / 2 + 0.03, V = f + 0.15; k.sign([X - u, b, V], [X, b, V], [X, b + H, V], [X - u, b + H, V], q, i); k.sign([X, b, V], [X, b, V - u], [X, b + H, V - u], [X, b + H, V], q, i); }
    },
    office(k, x, y, z, W, h, i) {                           // tower block of the 1980s and 1990s: cross plan, coloured bands, a small tiled hat on some
      const col = k.pick(beijing.offices), trim = k.pick(['#b86a4c', '#a9786a', '#7f97a3', '#c08a4a']), hat = k.rnd() < 0.45, top = hat ? 0.75 : 0.45, B = h - top, n = Math.max(2, Math.round(B / 2.2));
      k.box(x, y, z, 1.06, 0.4, 1.06, '#a9a297', i); k.block(x, y + 0.4, z, 1.02, B - 0.4, 0.56, col, i); k.block(x, y + 0.4, z, 0.56, B - 0.4, 1.02, col, i);
      for (const q of [-1, 1]) { k.box(x + q * 0.5, y + 0.4, z, 0.05, B - 0.36, 0.16, trim, i); k.box(x, y + 0.4, z + q * 0.5, 0.16, B - 0.36, 0.05, trim, i); }
      for (let j = 1; j <= n; j++) { const Y = y + 0.4 + ((B - 0.4) / n) * j - 0.08; k.box(x, Y, z, 1.06, 0.09, 0.6, '#f3eee2', i); k.box(x, Y, z, 0.6, 0.09, 1.06, '#f3eee2', i); }
      k.block(x, y + B, z, 0.46, top * (hat ? 0.4 : 0.75), 0.46, col, i);
      if (hat) { eave(k, x, y + B + top * 0.36, z, 0.86, 0.86, 0.26, 0.05, top * 0.6, k.pick([JADE, GREY, '#a8563c']), i, 0.05); k.box(x, y + h - 0.07, z, 0.3, 0.07, 0.08, '#4a5055', i); }
      else { for (const a of [-1, 1]) for (const b of [-1, 1]) k.box(x + a * 0.25, y + B, z + b * 0.25, 0.05, top - 0.07, 0.05, '#f3eee2', i); k.box(x, y + h - 0.07, z, 0.62, 0.07, 0.62, trim, i); }
    },
    round(k, x, y, z, W, h, i) {                            // 25+: smooth offices with white bands that close in at the top; a family of them for a streak
      const c = Math.max(1, Math.round(W / 1.75)), w = W / c, shape = (t) => Math.pow(1 - 0.9 * Math.pow(t, 3), 0.55);
      for (let q = 0; q < c; q++) {
        const X = x - W / 2 + w * (q + 0.5), H = h * [1, 0.8, 0.66][(q + (c > 2 ? 2 : 0)) % 3], rx = w * 0.48, rz = 0.5, n = Math.max(6, Math.round(H / 0.44));
        k.rounded(X, y, z, H - 0.03, rx * 0.95, rz * 0.95, shape, '#7fa3b6', i, n, 20);
        for (let j = 0; j < n; j++) { const t = j / n, u = t + 0.4 / n; for (let a = 0; a < 20; a++) { const p = (e, v) => { const r = (e / 20) * TAU, s = shape(v); return [X + Math.cos(r) * rx * s * 1.03, y + H * v, z + Math.sin(r) * rz * s * 1.03]; }; k.solid(p(a + 1, t), p(a, t), p(a, u), p(a + 1, u), '#f2f3f1', i); } }
        k.rounded(X, y + H - 0.05, z, 0.05, rx * shape(1), rz * shape(1), () => 1, '#cfd6d8', i);
      }
      if (c > 1) k.box(x, y, z, W * 0.8, 0.5, 0.5, '#dfe4e4', i);
    },
    twin(k, x, y, z, W, h, i) {                             // 50+: flats behind a square grid with coloured window frames, joined high up by glass bridges
      const w = Math.min(0.41 * W, 1.5), o = W / 2 - w / 2, d = 0.88, gap = 2 * o - w, C = ['#d8402f', '#f0b52c', '#2f79c0', '#2f9a72', '#e4762c', '#7b57b0'], wall = '#c6cac8';
      k.box(x, y, z, W, 0.3, 1.04, '#8f9696', i);
      for (const q of [-1, 1]) {
        const X = x + q * o, H = q < 0 ? h : h * 0.86, n = Math.round(H / 0.42), s = (H - 0.42) / n, m = Math.max(2, Math.round(w / 0.24)), t = 4;
        k.box(X, y + 0.3, z, w, H - 0.3, d, wall, i); k.box(X + q * w * 0.12, y + H, z, w * 0.4, 0.12, d * 0.4, '#8f9696', i);
        for (let j = 0; j < n; j++) { const b = y + 0.36 + j * s, a = s * 0.76;
          for (let u = 0; u < m; u++) { const l = X - w / 2 + (w / m) * (u + 0.15), r = l + (w / m) * 0.7, Z = z + d / 2 + 0.012, c = k.pick(C); k.glow([l, b, Z], [r, b, Z], [r, b + a, Z], [l, b + a, Z], c, i); k.solid([l + 0.04, b, Z + 0.006], [r, b, Z + 0.006], [r, b + a - 0.05, Z + 0.006], [l + 0.04, b + a - 0.05, Z + 0.006], '#4b6475', i); }
          for (const e of [-1, 1]) for (let u = 0; u < t; u++) { const l = z + d / 2 - (d / t) * (u + 0.15), r = l - (d / t) * 0.7, V = X + e * (w / 2 + 0.012), c = k.pick(C); k.glow([V, b, l], [V, b, r], [V, b + a, r], [V, b + a, l], c, i); k.solid([V + e * 0.006, b, l - 0.04], [V + e * 0.006, b, r], [V + e * 0.006, b + a - 0.05, r], [V + e * 0.006, b + a - 0.05, l - 0.04], '#4b6475', i); } }
      }
      for (const [a, b, e] of [[0.6, 0.66, 0.16], [0.79, 0.74, -0.16]]) { const l = x - gap / 2 - 0.02, r = x + gap / 2 + 0.02; k.beam([l, y + h * a, z + e], [r, y + h * b, z + e], 0.34, '#a9cad8', i); for (const v of [-0.17, 0.17]) k.beam([l, y + h * a + v, z + e + 0.17], [r, y + h * b + v, z + e + 0.17], 0.05, '#5f6b72', i); }
    },
    cocoon(k, x, y, z, W, h, i) {                           // 100+: a stone hotel of the 1990s with a green glazed roof on top
      const wide = W > 1.5, w = wide ? W * 0.46 : 0.94, d = 0.9, R = wide ? Math.min(2.2, Math.max(0.9, h * 0.15)) : Math.min(1.35, Math.max(0.8, h * 0.12)), stone = '#eadfc8', pier = '#cbb491';
      const part = (X, w, H, r) => { const B = H - r, n = Math.max(2, Math.round(w / 0.3)), e = 0.09;
        k.block(X, y + 0.6, z, w, B - 0.6, d, stone, i); for (let j = 0; j <= n; j++) for (const s of [-1, 1]) k.box(X - w / 2 + (w / n) * j, y + 0.6, z + s * d / 2, 0.06, B - 0.6, 0.06, pier, i); for (const s of [-1, 1]) for (const u of [-0.17, 0.17]) k.box(X + s * w / 2, y + 0.6, z + u, 0.05, B - 0.6, 0.06, pier, i);
        for (const t of [0.4, 0.93]) k.box(X, y + 0.6 + (B - 0.6) * t, z, w + 0.07, 0.12, d + 0.07, pier, i);
        k.box(X, y + B, z, w + e, 0.06, d + e, '#f6f1e4', i); const pw = w * 0.84, pd = d * 0.72, c = r * 0.27, m = Math.max(3, Math.round(pw / 0.24));
        k.box(X, y + B, z, pw * 0.92, c, pd * 0.9, '#d9a860', i); for (let j = 0; j <= m; j++) for (const s of [-1, 1]) k.box(X - pw / 2 + (pw / m) * j, y + B, z + s * pd / 2, 0.05, c, 0.05, RED, i);
        if (!wide) { eave(k, X, y + B + c, z, 1.1, 1.1, pw * 0.56, 0.08, r - c - 0.04, JADE, i, 0.07); k.box(X, y + H - 0.07, z, pw * 0.6, 0.07, 0.1, '#e3b23c', i); return; }
        eave(k, X, y + B + c, z, w * 1.16, 1.08, pw * 0.8, pd * 0.72, r * 0.25, JADE, i, 0.06); k.box(X, y + B + c + r * 0.22, z, pw * 0.76, r * 0.14, pd * 0.66, '#2f6f86', i);
        eave(k, X, y + B + c + r * 0.34, z, pw * 1.0, pd * 1.12, pw * 0.5, 0.06, r * 0.36, JADE, i, 0.05); k.box(X, y + H - 0.07, z, pw * 0.54, 0.07, 0.09, '#e3b23c', i); };
      k.box(x, y, z, W, 0.6, 1.06, '#d5c5a6', i); k.glow([x - W * 0.42, y + 0.08, z + 0.536], [x + W * 0.42, y + 0.08, z + 0.536], [x + W * 0.42, y + 0.42, z + 0.536], [x - W * 0.42, y + 0.42, z + 0.536], '#c79a58', i);
      part(x, w, h, R); if (wide) for (const s of [-1, 1]) part(x + s * W * 0.355, W * 0.25, h * 0.7, R * 0.72);
    },
    sky(k, x, y, z, W, h, i) {                              // 200+: a business district high-rise, straight glass sides that lean in, silver fins, an open lit top
      const rx = W / 2 - 0.02, rz = 0.54, base = 0.7, R = 14, top = 0.93, q = (t) => 1 - 0.26 * t - (t > 0.36 ? 0.035 : 0) - (t > 0.68 ? 0.035 : 0), at = (a, t, e = 1) => { const [u, v] = cut(a, rx * q(t) * e, rz * q(t) * e, 0.74); return [x + u, y + base + (h - base) * t, z + v]; };
      const mid = (p, r, f) => p.map((v, j) => v + (r[j] - v) * f);
      k.block(x, y, z, W, base, 1.08, '#cfd3d2', i); k.box(x, y + base, z, W, 0.06, 1.08, '#eef0ee', i);
      for (let j = 0; j < R; j++) { const t = (j / R) * top, e = ((j + 1) / R) * top - 1e-4, H = (h - base) * (e - t); for (let a = 0; a < 8; a++) { const p = at(a, t), r = at(a + 1, t), len = Math.max(1, Math.round(Math.hypot(p[0] - r[0], p[2] - r[2]) / 0.17)), v = Math.round(H / 0.21); k.wall(r, p, at(a, e), at(a + 1, e), a % 2 ? '#a5c5d5' : '#8db2c6', i, [a / 16, (j * v) / 16, (a + len) / 16, ((j + 1) * v) / 16]); } }
      for (let a = 0; a < 8; a++) { const len = Math.hypot(at(a, 0)[0] - at(a + 1, 0)[0], at(a, 0)[2] - at(a + 1, 0)[2]), n = Math.max(1, Math.round(len / 0.3)); for (let f = 0; f < n; f++) for (const [t, e] of [[0, 0.36], [0.361, 0.68], [0.681, 1]]) k.beam(mid(at(a, t, 1.01), at(a + 1, t, 1.01), f / n), mid(at(a, e, 1.01), at(a + 1, e, 1.01), f / n), f ? 0.04 : 0.07, '#eef3f5', i);
        k.glow(at(a + 1, top, 0.98), at(a, top, 0.98), at(a, 0.985, 0.98), at(a + 1, 0.985, 0.98), '#f2d9a0', i); }
      for (const t of [0.36, 0.68, top]) for (let a = 0; a < 8; a++) k.beam(at(a, t, 1.01), at(a + 1, t, 1.01), 0.09, '#eef3f5', i);
      for (let a = 0; a < 8; a++) k.solid(at(a + 1, top + 0.01), at(a, top + 0.01), [x, y + base + (h - base) * (top + 0.01), z], [x, y + base + (h - base) * (top + 0.01), z], '#7f97a6', i);
      k.beacon(x, y + h + 0.1, z);
    },
  },

  // other versions of the models, they take turns from day to day
  more: {
    house: [
      (k, x, y, z, W, h, i) => {                           // a lane house with a roof terrace: grey brick, a red door, a pigeon loft, a persimmon tree over the wall
        const e = h * 0.56, X = x - 0.14, Z = z - 0.14; k.box(X, y, Z, 0.72, e, 0.6, '#8f9694', i); for (let f = 1; f < 5; f++) k.box(X, y + (f * e) / 5, Z, 0.725, 0.008, 0.605, '#7a8180', i); k.box(X - 0.16, y, Z + 0.305, 0.16, e * 0.7, 0.02, RED, i); k.box(X - 0.16, y + e * 0.72, Z + 0.33, 0.24, 0.035, 0.08, GREY, i); lit(k, X + 0.16, y + e * 0.3, Z + 0.302, 0.22, e * 0.36, 0.012, '#ffe9b8', i); for (const t of [-0.055, 0.055]) k.box(X + 0.16 + t, y + e * 0.3, Z + 0.312, 0.014, e * 0.36, 0.01, RED, i); eave(k, X - 0.12, y + e, Z, 0.58, 0.76, 0.5, 0.05, h * 0.3, GREY, i); k.box(X + 0.27, y + e, Z, 0.28, 0.03, 0.6, '#a9afac', i); for (const b of [-0.26, 0, 0.26]) k.box(X + 0.4, y + e, Z + b, 0.02, 0.13, 0.02, '#6b5243', i); k.box(X + 0.4, y + e + 0.12, Z, 0.02, 0.02, 0.56, '#6b5243', i); k.box(X + 0.26, y + e + 0.03, Z - 0.18, 0.18, 0.15, 0.15, '#a9784e', i); k.box(X + 0.26, y + e + 0.18, Z - 0.18, 0.2, 0.02, 0.17, '#4f7f9a', i);
        k.box(x, y, z + 0.44, 1, 0.22, 0.06, '#8f9694', i); k.box(x, y + 0.22, z + 0.44, 1.02, 0.03, 0.11, GREY, i); tree(k, x + 0.38, y, z + 0.16, 0.19, 0.85, 'round', '#6f9a4a', i, 0.4); for (const [a, b, c] of [[0.24, 0.6, 0.22], [0.5, 0.52, 0.2], [0.38, 0.5, 0.33]]) k.box(x + a, y + b, z + c, 0.05, 0.05, 0.05, '#e8853a', i);
      },
      (k, x, y, z, W, h, i) => {                           // two wings around a yard with a grape arbour and a fish bowl
        const e = h * 0.5; for (const [a, b, w, d] of [[-0.02, -0.34, 0.96, 0.32], [-0.36, 0.12, 0.28, 0.56]]) { k.box(x + a, y, z + b, w, e, d, '#9aa09c', i); eave(k, x + a, y + e, z + b, w + 0.12, d + 0.14, w > d ? w * 0.9 : 0.04, w > d ? 0.04 : d * 0.9, h * 0.28, GREY, i); } for (const q of [-0.1, 0.12, 0.34]) { k.box(x + q, y + 0.04, z - 0.172, 0.17, e * 0.76, 0.012, RED, i); lit(k, x + q, y + e * 0.36, z - 0.166, 0.12, e * 0.34, 0.012, '#ffe9b8', i); } k.box(x + 0.14, y, z + 0.14, 0.7, 0.02, 0.56, '#c3c7c2', i); for (const a of [0, 0.36]) for (const b of [0.02, 0.3]) k.box(x + a, y, z + b, 0.025, 0.36, 0.025, '#7a5a40', i); k.box(x + 0.18, y + 0.36, z + 0.16, 0.48, 0.05, 0.4, '#6fa552', i); stools(k, x + 0.18, y + 0.02, z + 0.14, i, '#a9afac', '#b9beb9'); k.rounded(x + 0.4, y, z + 0.36, 0.1, 0.075, 0.075, (t) => 0.75 + t * 0.25, '#4f7f9a', i, 2, 10); k.box(x + 0.1, y, z + 0.47, 0.84, 0.2, 0.05, '#8f9694', i); k.box(x - 0.36, y, z + 0.45, 0.14, 0.26, 0.05, RED, i);
      },
    ],
    shop: [
      (k, x, y, z, W, h, i) => {                           // an old trading house: red posts, green and blue painted beams, carved windows, a tiled roof, tall banners
        const e = h * 0.76, n = Math.max(2, Math.round(e / 0.62)), s = e / n; k.box(x, y, z - 0.1, 0.94, e, 0.7, '#8f9694', i); for (let f = 0; f < n; f++) { const Y = y + f * s; lit(k, x, Y + s * 0.12, z + 0.25, 0.84, s * 0.56, 0.02, '#ffe9b8', i); for (let q = 0; q < 8; q++) k.box(x - 0.42 + q * 0.12, Y + s * 0.1, z + 0.266, 0.02, s * 0.6, 0.015, RED, i); k.box(x, Y + s * 0.42, z + 0.27, 0.84, 0.018, 0.012, RED, i); k.box(x, Y + s * 0.74, z + 0.28, 0.96, s * 0.18, 0.05, JADE, i); for (const q of [-0.36, -0.12, 0.12, 0.36]) k.box(x + q, Y + s * 0.77, z + 0.31, 0.13, s * 0.11, 0.006, q * q > 0.05 ? '#2f5fa0' : YELLOW, i); if (f) k.box(x, Y, z + 0.34, 0.98, 0.06, 0.16, RED, i); } for (const q of [-0.46, -0.16, 0.16, 0.46]) k.box(x + q, y, z + 0.36, 0.045, e, 0.045, RED, i); k.box(x, y + s * 0.8, z + 0.39, 0.4, 0.13, 0.03, '#2a2422', i); k.box(x, y + s * 0.8 + 0.035, z + 0.41, 0.28, 0.06, 0.006, YELLOW, i);
        eave(k, x, y + e, z - 0.02, 1.12, 1.02, 0.8, 0.05, h - e, GREY, i, 0.05);
      },
      (k, x, y, z, W, h, i) => {                           // a red brick block of the 1950s: a hipped roof, white window frames, a tall stair window, a noodle shop below
        const e = h - 0.3, n = Math.max(3, Math.round(e / 0.5)); k.box(x, y, z - 0.06, 0.98, e, 0.78, '#a85f4a', i); k.box(x, y, z - 0.06, 1.0, 0.1, 0.8, '#b9beb9', i); sash(k, x, y + 0.42, z - 0.06, 0.94, e - 0.46, 0.78, 5, n - 1, '#5b7682', i, '#f3f0e8'); k.box(x, y, z + 0.32, 0.2, e + 0.08, 0.06, '#a85f4a', i); lit(k, x, y + 0.45, z + 0.355, 0.09, e - 0.6, 0.008, '#dfeef4', i); k.box(x, y + e - 0.04, z - 0.06, 1.06, 0.06, 0.88, '#f3f0e8', i); hip(k, x, y + e + 0.02, z - 0.06, 1.1, 0.92, 0.3, '#7a4a40', i); for (const q of [-0.3, 0.3]) k.box(x + q, y + e + 0.12, z - 0.12, 0.09, 0.24, 0.09, '#a85f4a', i); lit(k, x - 0.3, y + 0.08, z + 0.335, 0.3, 0.24, 0.012, '#ffe9b8', i); k.box(x - 0.3, y + 0.33, z + 0.4, 0.38, 0.05, 0.14, k.pick(['#2f7f62', '#2f5fa0']), i); for (const q of [-0.4, -0.2]) k.box(x + q, y + 0.16, z + 0.46, 0.06, 0.09, 0.06, '#e2412f', i); tree(k, x + 0.36, y, z + 0.44, 0.13, 0.6, 'round', '#6f9a4a', i);
      },
    ],
    office: [
      (k, x, y, z, W, h, i) => {                           // a ministry of the 1950s: a heavy grey stone foot, brick-coloured walls, a small green pavilion on the roof
        const g = 0.5, e = h - 0.5; k.box(x, y, z, 1.02, g, 0.96, '#aeb2ab', i); k.box(x, y + g, z, 0.94, e - g, 0.86, '#c0a58c', i); sash(k, x, y + g, z, 0.92, e - g, 0.86, 5, Math.max(3, Math.round((e - g) / 0.44)), '#56707c', i, '#e6dfd0'); for (const q of [-0.45, 0.45]) k.box(x + q, y + g, z, 0.08, e - g, 0.92, '#d6cdb8', i); k.box(x, y + e, z, 1.04, 0.09, 0.98, JADE, i); k.box(x, y + e - 0.07, z, 1, 0.07, 0.94, '#e6dfd0', i); for (const q of [-0.3, 0, 0.3]) lit(k, x + q, y + 0.04, z, 0.15, 0.34, 0.975, '#ffe9b8', i); k.box(x, y + e + 0.09, z, 0.42, 0.16, 0.4, RED, i); eave(k, x, y + e + 0.22, z, 0.62, 0.6, 0.05, 0.05, 0.3, JADE, i, 0.05); k.box(x, y + e + 0.5, z, 0.05, 0.07, 0.05, YELLOW, i);
      },
      (k, x, y, z, W, h, i) => {                           // a block of the 1980s: white tiles, blue glass, glazed balconies in stacks, solar heaters on the roof
        const n = Math.max(5, Math.round(h / 0.4)), s = h / n; k.box(x, y, z - 0.06, 0.96, h, 0.76, '#e9ecea', i); strips(k, x, y, z - 0.06, 0.96, h, 0.76, n, '#7296b0', i); for (const q of [-0.28, 0.28]) for (let f = 1; f < n; f++) { k.box(x + q, y + f * s, z + 0.38, 0.34, s * 0.36, 0.16, k.pick(['#cfd8d4', '#dfe0d6', '#b9cbd6']), i); k.box(x + q, y + f * s + s * 0.36, z + 0.38, 0.32, s * 0.52, 0.14, k.rnd() < 0.3 ? '#dfeef4' : '#6f94aa', i); for (const t of [-0.16, 0, 0.16]) k.box(x + q + t, y + f * s + s * 0.36, z + 0.455, 0.014, s * 0.52, 0.01, '#f3f5f3', i); } k.box(x, y, z + 0.34, 0.12, h, 0.1, '#e9ecea', i); lit(k, x, y + 0.05, z - 0.05, 0.86, s * 0.6, 0.78, '#ffe9b8', i); for (const q of [-0.3, 0, 0.3]) { k.solid([x + q - 0.1, y + h, z + 0.12], [x + q + 0.1, y + h, z + 0.12], [x + q + 0.1, y + h + 0.13, z - 0.04], [x + q - 0.1, y + h + 0.13, z - 0.04], '#2f4f7a', i); k.box(x + q, y + h + 0.1, z - 0.07, 0.22, 0.06, 0.06, '#dfe6ea', i); }
      },
    ],
    round: [
      (k, x, y, z, W, h, i) => row(x, W, 1.9, (X, w, q) => {   // 25+: homes of the 2000s: warm stone below, white above, bay windows, an open frame on the roof
        const H = h * (q % 2 ? 0.9 : 1) - 0.4, a = w - 0.12, m = H * 0.4, n = Math.round(H / 0.4), s = H / n; k.box(X, y, z, a, H, 0.84, '#eef0ec', i); k.box(X, y, z, a + 0.03, m, 0.87, '#b99a84', i); strips(k, X, y, z, a + 0.035, H, 0.875, n, '#6f93a4', i); for (const t of [-0.3, 0.3]) { k.box(X + t * a, y + 0.4, z + 0.42, a * 0.26, H - 0.5, 0.13, '#f6f7f4', i); for (let f = 1; f < n - 1; f++) k.box(X + t * a, y + f * s + s * 0.3, z + 0.49, a * 0.2, s * 0.5, 0.005, k.rnd() < 0.3 ? '#dfeef4' : '#6f93a4', i); } for (const t of [-0.5, 0, 0.5]) k.box(X + t * a, y, z + 0.02, 0.08, H + 0.36, 0.9, '#f6f7f4', i); k.box(X, y + H + 0.34, z + 0.02, a + 0.1, 0.05, 0.94, '#f6f7f4', i); lit(k, X, y + 0.06, z, a * 0.8, 0.22, 0.9, '#ffe9b8', i); k.beacon(X, y + H + 0.45, z);
      }),
    ],
    twin: [
      (k, x, y, z, W, h, i) => {                           // 50+: a pair of silver offices with rounded corners, white lines around every floor, a sunken garden between
        const w = Math.min(W * 0.42, 1.4), o = W / 2 - w / 2 - 0.01; k.box(x, y, z, W, 0.12, 1.04, '#cfd4d1', i); hedge(k, x, y + 0.12, z + 0.2, Math.max(0.1, W - 2 * w - 0.1), 0.3, i, 0.12); for (const s of [-1, 1]) { const X = x + s * o, H = s > 0 ? h : h * 0.9, n = Math.round(H / 0.4), u = H / n, a = w / 2 - 0.16; const body = (Y, t, g, col) => { k.box(X, Y, z, a * 2, t, 0.84 + g * 2, col, i); for (const e of [-1, 1]) k.rounded(X + e * a, Y, z, t, 0.14 + g, 0.42 + g, () => 1, col, i, 1, 14); }; body(y + 0.1, H - 0.1, 0, '#8fb0be'); for (let f = 1; f <= n; f++) { body(y + f * u - 0.07, 0.1, 0.03, '#f6f7f6'); if (f < n) for (const t of [-0.3, 0, 0.3]) if (k.rnd() < 0.35) lit(k, X + t * w, y + f * u + 0.05, z + 0.42, w * 0.2, u * 0.55, 0.01, '#dff0ff', i); } k.rounded(X, y + H, z, 0.2, w * 0.3, 0.28, () => 1, '#cfd8dc', i, 1, 14); lit(k, X, y + 0.14, z, w * 0.6, 0.24, 0.87, '#ffe9b8', i); k.beacon(X, y + H + 0.3, z); }
      },
    ],
    cocoon: [
      (k, x, y, z, W, h, i) => {                           // 100+: a stone and glass tower with a lantern of light on top, its corners notched like a carved seal
        const w = Math.min(W, 2.5) - 0.08, p = 0.8, H = h - p - 0.9; podium(k, x, y, z, W, p, '#cfc8b8', i); k.block(x, y + p, z, w, H, 0.76, '#8aa7b3', i); k.block(x, y + p, z, w - 0.22, H, 0.98, '#8aa7b3', i); for (const [a, b] of [[w / 2 - 0.05, 0.36], [w / 2 - 0.15, 0.47]]) for (const s of [-1, 1]) for (const t of [-1, 1]) k.box(x + s * a, y + p, z + t * b, 0.08, H + 0.1, 0.08, '#d9d2c2', i); row(x, w - 0.36, 0.34, (X) => k.box(X, y + p, z, 0.045, H, 1.03, '#d9d2c2', i)); for (const t of [0.33, 0.66, 1]) k.box(x, y + p + H * t - 0.05, z, w + 0.05, 0.1, 1.05, '#d9d2c2', i); const Y = y + p + H; lit(k, x, Y + 0.05, z, w * 0.6, 0.6, 0.6, '#ffdf9a', i); row(x, w * 0.62, 0.2, (X) => k.box(X, Y, z, 0.03, 0.68, 0.64, '#d9d2c2', i)); for (const q of [-0.18, 0, 0.18]) k.box(x, Y, z + q, w * 0.62, 0.68, 0.03, '#d9d2c2', i); eave(k, x, Y + 0.66, z, w * 0.74, 0.8, w * 0.24, 0.2, 0.2, '#5f7f88', i); k.beacon(x, y + h + 0.05, z);
      },
    ],
    garden: [
      (k, x, y, z, W, h, i) => {                           // the exercise corner of a housing yard: blue and yellow machines, two table tennis tables
        k.lawn(x, y, z, 1.06, 1.06, i); k.box(x, y, z + 0.06, 0.96, 0.025, 0.78, '#c98a78', i); for (const [a, b] of [[-0.22, 0.24], [0.24, 0.24]]) { k.box(x + a, y + 0.13, z + b, 0.36, 0.025, 0.2, '#2f6f9a', i); k.box(x + a, y + 0.155, z + b, 0.012, 0.045, 0.22, '#ffffff', i); for (const t of [-0.12, 0.12]) k.box(x + a + t, y + 0.02, z + b, 0.03, 0.11, 0.14, '#8f9a9a', i); } for (const [a, c] of [[-0.36, YELLOW], [-0.12, '#2f6fb0'], [0.14, YELLOW]]) { k.box(x + a, y, z - 0.14, 0.03, 0.36, 0.03, '#2f6fb0', i); k.box(x + a, y + 0.32, z - 0.14, 0.18, 0.025, 0.025, c, i); k.beam([x + a - 0.08, y + 0.33, z - 0.14], [x + a - 0.08, y + 0.08, z - 0.06], 0.02, c, i); k.beam([x + a + 0.08, y + 0.33, z - 0.14], [x + a + 0.08, y + 0.08, z - 0.22], 0.02, c, i); } k.rounded(x + 0.38, y + 0.12, z - 0.14, 0.02, 0.12, 0.12, () => 1, YELLOW, i, 1, 12); k.box(x + 0.38, y, z - 0.14, 0.03, 0.14, 0.03, '#2f6fb0', i); for (const q of [-0.4, 0, 0.42]) tree(k, x + q, y, z - 0.43, 0.2, 1.05, 'round', q ? '#6f9a4a' : '#5f8f4a', i, 0.42);
      },
      (k, x, y, z, W, h, i) => {                           // a scholar's garden: a round moon gate, tall odd stones, peonies, bamboo
        k.lawn(x, y, z, 1.06, 1.06, i); path(k, x, y, z + 0.18, 0.86, 0.6, i, '#cfd2cc'); for (const s of [-1, 1]) { k.box(x + s * 0.37, y, z - 0.26, 0.32, 0.44, 0.06, '#f0eee6', i); } const N = 12, p = (q, r) => [x + Math.cos((q / N) * TAU) * r, y + 0.22 + Math.sin((q / N) * TAU) * r, z - 0.26]; for (let q = 0; q < N; q++) if (p(q + 0.5, 0.2)[1] > y + 0.03) k.beam(p(q, 0.2), p(q + 1, 0.2), 0.07, '#8f9694', i); k.box(x, y + 0.44, z - 0.26, 0.42, 0.06, 0.06, '#f0eee6', i); eave(k, x, y + 0.48, z - 0.26, 1.08, 0.18, 1.04, 0.02, 0.07, GREY, i); for (const [a, b, H] of [[-0.3, 0.06, 0.42], [-0.2, 0.12, 0.26], [0.34, 0, 0.34]]) { rock(k, x + a, y, z + b, H * 0.32, i, '#a9b3b2'); k.rounded(x + a + 0.02, y + 0.03, z + b, H, H * 0.24, H * 0.18, (t) => 0.6 + 0.4 * Math.sin(t * 9), '#b9c2c0', i, 5, 7); } for (const [a, b, c] of [[-0.34, 0.36, '#e58ab0'], [-0.18, 0.42, '#ffffff'], [0.2, 0.34, '#d9477a'], [0.36, 0.4, '#e58ab0']]) { k.box(x + a, y, z + b, 0.14, 0.09, 0.12, '#5f8f4a', i); k.box(x + a, y + 0.09, z + b, 0.09, 0.05, 0.09, c, i); } k.quietTree(x + 0.42, y, z - 0.42, 0.7);
      },
    ],
    pond: [
      (k, x, y, z, W, h, i) => {                           // the lake quarter: willows, lotus, a marble edge, a small pavilion with a tiled roof
        k.lawn(x, y, z, 1.1, 1.1, i); k.pond(x - 0.02, y, z + 0.1, 0.48, 0.38, i); for (let q = 0; q < 6; q++) { k.box(x - 0.4 + q * 0.16, y, z + 0.49, 0.03, 0.13, 0.03, MARBLE, i); if (q < 5) k.box(x - 0.32 + q * 0.16, y + 0.03, z + 0.49, 0.13, 0.06, 0.018, MARBLE, i); } const X = x + 0.24, Z = z - 0.24; k.box(X, y, Z, 0.36, 0.07, 0.34, MARBLE, i); for (const a of [-0.13, 0.13]) for (const b of [-0.12, 0.12]) k.box(X + a, y + 0.07, Z + b, 0.03, 0.26, 0.03, RED, i); k.box(X, y + 0.29, Z, 0.32, 0.05, 0.3, JADE, i); eave(k, X, y + 0.32, Z, 0.5, 0.48, 0.04, 0.04, 0.24, YELLOW, i, 0.05); for (const [a, b, f] of [[-0.26, 0.06, 1], [-0.12, 0.26, 0], [0.16, 0.28, 1], [0.3, 0.12, 0]]) { k.box(x + a, y + 0.045, z + b, 0.12, 0.014, 0.11, '#5f9f5a', i); if (f) k.box(x + a, y + 0.06, z + b, 0.05, 0.07, 0.05, '#ee9dbb', i); } willow(k, x - 0.36, y, z - 0.34, 0.27, 1.2, i); willow(k, x + 0.48, y, z + 0.36, 0.14, 0.8, i);
      },
    ],
    tree: [
      null,
      (k, x, y, z, W, h, i) => { k.lawn(x, y, z, 1, 1, i); tree(k, x, y, z, 0.38, 1.45, 'round', '#6f9a4a', i, 0.42); for (let q = 0; q < 8; q++) k.box(x + Math.cos(q * 0.785) * 0.2, y, z + Math.sin(q * 0.785) * 0.2, 0.15, 0.07, 0.15, '#a9afac', i); },   // a scholar tree with a round bench
      (k, x, y, z, W, h, i) => { k.lawn(x, y, z, 1, 1, i); tree(k, x, y, z, 0.28, 1.6, 'tall', '#d9b83f', i, 0.32); },   // a ginkgo in autumn
    ],
    meadow: [
      (k, x, y, z, W, h, i) => {                           // a temple park: rows of old cypress trees and a long painted gallery
        k.lawn(x, y, z, W + 0.06, 1.1, i); path(k, x, y, z + 0.26, W + 0.06, 0.18, i, '#c3c7c2'); const L = W * 0.92; k.box(x, y, z - 0.08, L, 0.05, 0.26, '#b9beb9', i); row(x, L, 0.24, (X) => { for (const b of [-0.1, 0.1]) k.box(X, y + 0.05, z - 0.08 + b, 0.025, 0.26, 0.025, '#2f7f62', i); }); for (const b of [-0.1, 0.1]) k.box(x, y + 0.27, z - 0.08 + b, L, 0.05, 0.03, '#2f5fa0', i); pitched(k, x, y + 0.31, z - 0.08, L + 0.08, 0.38, 0.13, GREY, RED, i); row(x, W, 0.5, (X, w, q) => { tree(k, X, y, z - 0.42, 0.17, 1.15 + k.rnd() * 0.3, 'cone', q % 2 ? '#4a7a55' : '#5a8a5a', i, 0.2); if (q % 2) tree(k, X, y, z + 0.44, 0.13, 0.75, 'round', '#6f9a4a', i); else k.flowers(X, y, z + 0.45, w * 0.7, 0.12, i); });
      },
    ],
    corner: [
      (k, x, y, z) => { k.lawn(x, y, z, 1.2, 1.2); path(k, x, y, z + 0.1, 0.9, 0.66, undefined, '#c3c7c2'); tree(k, x - 0.1, y, z - 0.24, 0.42, 1.4, 'round', '#6f9a4a', undefined, 0.45); stools(k, x - 0.16, y + 0.02, z + 0.2, undefined, '#a9784e', '#b9beb9'); stools(k, x + 0.24, y + 0.02, z + 0.26, undefined, '#a9784e', '#b9beb9'); for (const [a, b] of [[-0.3, -0.06], [0.1, -0.02]]) { k.box(x + a, y + 0.42, z + b, 0.008, 0.12, 0.008, '#6b5243'); k.rounded(x + a, y + 0.3, z + b, 0.12, 0.05, 0.05, (t) => Math.sqrt(1 - t * t * 0.9), '#b08a52', undefined, 3, 8); } },   // bird cages hung in the shade, stone tables for a board game
      null,
      (k, x, y, z) => { k.lawn(x, y, z, 1.2, 1.2); path(k, x, y, z + 0.1, 0.86, 0.6, undefined, '#c3c7c2'); stall(k, x - 0.14, y, z, '#2f5fa0', undefined, 0.46, ['#c8322b', '#e8853a', '#c8322b']); k.quietTree(x + 0.38, y, z - 0.36, 0.95); willow(k, x - 0.42, y, z - 0.4, 0.16, 0.9); },
    ],
  },
  kerb: {                                                  // scholar trees in long rows, lamps with a cluster of white globes, a low white and grey rail
    light: '#ffeccb',
    lamp(k, x, y, z) { k.box(x, y, z, 0.08, 0.12, 0.08, '#cfd2cc'); k.box(x, y, z, 0.035, 0.86, 0.035, '#cfd2cc'); lit(k, x, y + 0.86, z, 0.08, 0.09, 0.08, '#fff6e0'); for (const [a, b] of [[0.1, 0], [-0.1, 0], [0, 0.1], [0, -0.1]]) lit(k, x + a, y + 0.74, z + b, 0.07, 0.08, 0.07, '#fff6e0'); k.box(x, y + 0.72, z, 0.22, 0.02, 0.02, '#cfd2cc'); k.box(x, y + 0.72, z, 0.02, 0.02, 0.22, '#cfd2cc'); },
    tree: (k, x, y, z, s = 1) => tree(k, x, y, z, 0.2 * s, (1 + k.rnd() * 0.15) * s, 'round', k.pick(['#6f9a4a', '#5f8f4a', '#86a852']), undefined, 0.42),
    side(k, x, y, a, b) { const n = 12; k.box(x, y + 0.13, (a + b) / 2, 0.02, 0.02, b - a, '#f3f5f3'); k.box(x, y + 0.05, (a + b) / 2, 0.02, 0.02, b - a, '#f3f5f3'); for (let q = 0; q <= n; q++) k.box(x, y, a + ((b - a) * q) / n, 0.03, 0.17, 0.03, '#f3f5f3'); },
    quay: [(k, x, y, z) => { willow(k, x - 0.2, y, z, 0.28, 1.2); k.bench(x + 0.32, y, z); }, (k, x, y, z) => { rock(k, x - 0.15, y, z, 0.17, undefined, '#a9b3b2'); pine(k, x + 0.25, y, z, 0.9); }, (k, x, y, z) => { k.flowers(x, y, z, 0.8, 0.34); }],
  },
  block: { size: [-37, 63, -34, 37] },
  tells: {     // what each model and its other versions are, for the person who walks past
    tree: ['Lilac tree', null, 'A scholar tree with a round bench', 'A ginkgo in autumn'],
    meadow: [null, 'A temple park|Rows of old cypress trees and a long painted gallery'],
    house: ['Courtyard house|Grey brick, red door, a wall with a gate around a small yard', 'A lane house with a roof terrace|Grey brick, a red door, a pigeon loft, a persimmon tree over the wall', 'Two wings around a yard with a grape arbour and a fish bowl'],
    garden: [null, 'The exercise corner of a housing yard|Blue and yellow machines, two table tennis tables', 'A scholar\'s garden|A round moon gate, tall odd stones, peonies, bamboo'],
    shop: ['Brick walk-up|Glazed-in balconies, a shop on the ground floor', 'An old trading house|Red posts, green and blue painted beams, carved windows, a tiled roof, tall banners', 'A red brick block of the 1950s|A hipped roof, white window frames, a tall stair window, a noodle shop below'],
    pond: [null, 'The lake quarter|Willows, lotus, a marble edge, a small pavilion with a tiled roof'],
    office: ['Tower block|Cross plan, coloured bands, a small tiled hat on some', 'A ministry of the 1950s|A heavy grey stone foot, brick-coloured walls, a small green pavilion on the roof', 'A block of the 1980s|White tiles, blue glass, glazed balconies in stacks, solar heaters on the roof'],
    round: ['Curved offices|Smooth offices with white bands that close in at the top', 'Homes of the 2000s|Warm stone below, white above, bay windows, an open frame on the roof'],
    twin: ['Linked flats|Flats behind a square grid with coloured window frames, joined high up by glass bridges', 'A pair of silver offices with rounded corners|White lines around every floor, a sunken garden between'],
    cocoon: ['Big-roof hotel|A stone hotel of the 1990s with a green glazed roof on top', 'A stone and glass tower with a lantern of light on top|Its corners notched like a carved seal'],
    sky: ['Business tower|A business district high-rise, straight glass sides that lean in, silver fins, an open lit top'],
  },
  secrets: [   // stories about the city, for the person who walks there
    { kind: 'plaque', sign: 'Forbidden City', title: 'Not quite 10,000 rooms', text: 'People say that the Forbidden City has 9,999 rooms. When it was counted there were 8,886. More than a million people worked on it from 1406 to 1420, and 24 emperors lived there.', link: 'https://en.wikipedia.org/wiki/Forbidden_City' },
    { kind: 'lantern', sign: 'Temple of Heaven', title: 'Not one nail', text: 'The emperor came to the round hall to pray for a good harvest. It is all wood, without a single nail. At the Echo Wall nearby, a voice travels a long way around the circle.', link: 'https://en.wikipedia.org/wiki/Temple_of_Heaven' },
    { kind: 'shop', sign: 'Peking duck', title: 'A duck since 1416', text: 'Peking duck has been made here since the days of the emperors. The first restaurant for it, Bianyifang, opened in 1416. The crisp skin comes first, with sugar and sweet sauce.', link: 'https://en.wikipedia.org/wiki/Peking_duck' },
    { kind: 'gem', sign: 'Hutong', title: '40 centimetres wide', text: 'The old lanes of Beijing are called hutong, a word from Mongolian that means water well. The narrowest, Qianshi Hutong, is only 40 centimetres wide.', link: 'https://en.wikipedia.org/wiki/Hutong' },
    { kind: 'lantern', sign: 'Peking opera', title: 'Read the face', text: 'In 1790 four groups of actors came to Beijing for the emperor\'s 80th birthday, and Peking opera grew from that. A red face is loyal, a white face is up to no good.', link: 'https://en.wikipedia.org/wiki/Peking_opera' },
    { kind: 'plaque', sign: 'Great Wall', title: 'Held together by rice', text: 'Builders mixed sticky rice into the mortar of the Great Wall. All parts together are 21,196 kilometres long. And no, you can hardly see it from space.', link: 'https://en.wikipedia.org/wiki/Great_Wall_of_China' },
    { kind: 'plaque', sign: 'Peking Man', title: 'The bones that vanished', text: 'Southwest of Beijing, people found the bones of humans who lived hundreds of thousands of years ago. In 1941 the bones were packed for America, and nobody has seen them since.', link: 'https://en.wikipedia.org/wiki/Peking_Man' },
    { kind: 'gem', sign: 'Bird\'s Nest', title: 'Two Olympic Games', text: 'The steel beams of the stadium look like twigs, but the idea came from Chinese pottery. It opened the summer games of 2008 and the winter games of 2022.', link: 'https://en.wikipedia.org/wiki/Beijing_National_Stadium' },
    { kind: 'plaque', sign: 'Summer Palace', title: 'A lake and a hill made by hand', text: 'People dug the whole lake of the Summer Palace, and made a hill from the earth. The Long Corridor beside it is 728 metres long and full of painted stories.', link: 'https://en.wikipedia.org/wiki/Summer_Palace' },
    { kind: 'plaque', sign: 'Observatory', title: 'Watching the sky since 1442', text: 'Beside a busy road stands an observatory from 1442, with great bronze instruments on its roof. Jesuits from Europe later worked here with Chinese star watchers.', link: 'https://en.wikipedia.org/wiki/Beijing_Ancient_Observatory' },
    { kind: 'shop', sign: 'Tanghulu', title: 'Fruit in glass', text: 'Red hawthorn fruits on a stick, in a hard coat of sugar. A legend says that a doctor first gave them to a sick lady at court, about 800 years ago.', link: 'https://en.wikipedia.org/wiki/Tanghulu' },
    { kind: 'gem', sign: '798', title: 'Art in the factory', text: 'In the 1950s engineers from East Germany helped to build this factory for the army. When the machines stopped, artists moved in. Now the halls of 798 are full of galleries.', link: 'https://en.wikipedia.org/wiki/798_Art_Zone' },
  ],
  places: [{ name: 'Temple of Heaven', is: 'A round hall of wood where the emperor prayed for a good harvest', at: [-27.6, 9.6, 5] }, { name: 'White Dagoba, Beihai Park', is: 'White tower from 1651, 40 metres tall, built for a visit of the Dalai Lama', at: [-27.8, 8, -8.6], find: 'White Dagoba, Beihai Park, Beijing' }, { name: 'CITIC Tower', is: '528 metres high, shaped like a zun, a wine vessel of old China', at: [27, 24.2, -25] }, { name: 'CCTV Headquarters', is: 'The home of a TV station, bent into a loop, people call it the big shorts', at: [27.8, 11.3, -6] }, { name: 'Forbidden City', is: 'The palace of 24 emperors, built from 1406 to 1420', at: [48.6, 4.9, 28.8], find: 'Forbidden City, Beijing' }, { name: 'Bird\'s Nest', is: 'The stadium of the summer games of 2008, its steel beams look like twigs', at: [-8, 3.5, 27.6], find: 'National Stadium (Bird\'s Nest), Beijing' }, { name: 'Great Wall', is: 'Wall over the mountains, all its parts together are 21,196 kilometres long', at: [10.3, 45, -516], far: true, find: 'Great Wall of China, Badaling' }],   // each gets a small pin that opens Google Maps
  landmarks(k) {
    const { THREE, add, slab, box, block, beam, beacon, solid, wall, glow, rnd, pick, parkMat, onMode, scene } = k, lake = k.water(new THREE.MeshBasicMaterial(), { scale: 1.6 }); onMode((mode, c) => lake.color.set(c.lake));
    add(slab(9.2, 11, 3.6, 0.05), parkMat, -27.6, 0, 5); add(slab(12, 12, 4, 0.08), parkMat, 27, -1.2, -25);
    // the old buildings are lit from below in the evening
    const lamps = [[-24.6, 4, 10.6, 16], [-31, 3, 10, 12], [-26.4, 5.5, -3.6, 12], [48.6, 4, 27, 24], [-8, 3, 27, 16]].map(([x, y, z, r]) => { const o = new THREE.PointLight('#ffb870', 0, r, 1); o.position.set(x, y, z); scene.add(o); return o; }); onMode((mode) => lamps.forEach((o) => (o.intensity = mode === 'night' ? 11 : 0)));

    // Temple of Heaven, the Hall of Prayer for Good Harvests: three marble terraces and three blue roofs
    { const X = -27.6, Z = 5, B = '#24569c', B2 = '#3069b3', G = '#e8b437', step = [[4.55, 0.05], [3.95, 0.55], [3.35, 1.05]];
      for (const [r, y] of step) { band(k, X, Z, y, y + 0.5, r, r, MARBLE, '#e2ddd0', 40); band(k, X, Z, y + 0.5, y + 0.5, r, 0, '#e9e4d8'); band(k, X, Z, y + 0.5, y + 0.72, r - 0.05, r - 0.05, '#ffffff', '#d8d2c4', 56); band(k, X, Z, y + 0.72, y + 0.72, r, r - 0.12, '#ffffff'); }
      for (const [a, s] of [[0, 1], [0, -1], [1, 1], [1, -1]]) for (let j = 0; j < 9; j++) { const r = 5.05 - j * 0.22, h = 0.17 * (j + 1); a ? box(X + s * r, 0.05, Z, 0.24, h, 1.3, '#efebe1') : box(X, 0.05, Z + s * r, 1.3, h, 0.24, '#efebe1'); }
      const y0 = 1.55, ring = (r, y, y1, n) => { band(k, X, Z, y, y1, r, r, '#a8342a', '#963026', n * 2); for (let j = 0; j < n; j++) { const a = ((j + 0.5) / n) * TAU, c = Math.cos(a), s = Math.sin(a); beam([X + c * (r + 0.05), y, Z + s * (r + 0.05)], [X + c * (r + 0.05), y1, Z + s * (r + 0.05)], 0.17, '#c8402f'); } };
      const roof = (r, y, r2, y2, n) => { const f = (t) => [r + (r2 - r) * t, y + (y2 - y) * Math.pow(t, 1.45)]; for (let j = 0; j < 7; j++) { const [a, b] = f(j / 7), [c, d] = f((j + 1) / 7); band(k, X, Z, b, d, a, c, B, B2, n); } band(k, X, Z, y - 0.1, y, r - 0.02, r, G, '#1c4684', n); band(k, X, Z, y - 0.1, y + 0.05, r - 0.05, r * 0.7, '#2b6b66', '#356f8f', n); };
      const paint = (r, y, y1) => { band(k, X, Z, y, y1, r, r, '#2d6fa0', '#2f8570', 24); band(k, X, Z, y1 - 0.06, y1, r + 0.02, r + 0.02, G); };
      ring(2.25, y0, y0 + 1.45, 12); for (let j = 0; j < 12; j++) { const a = (j / 12) * TAU, b = 0.19, p = (e, y) => [X + Math.cos(a + e) * 2.29, y, Z + Math.sin(a + e) * 2.29]; glow(p(b, y0 + 0.12), p(-b, y0 + 0.12), p(-b, y0 + 1.25), p(b, y0 + 1.25), '#c97f3a', -1); }
      paint(2.34, y0 + 1.4, y0 + 1.85); roof(3.3, y0 + 1.75, 1.9, y0 + 2.75, 72);
      ring(1.85, y0 + 2.7, y0 + 2.95, 12); paint(1.92, y0 + 2.9, y0 + 3.35); roof(2.65, y0 + 3.25, 1.4, y0 + 4.2, 60);
      ring(1.35, y0 + 4.15, y0 + 4.35, 12); paint(1.42, y0 + 4.3, y0 + 4.75); roof(2.05, y0 + 4.65, 0.2, y0 + 6.75, 48);
      for (const [a, b, r, s] of [[6.7, 6.85, 0.34, 0.34], [6.85, 7.0, 0.2, 0.2], [7.0, 7.2, 0.2, 0.36], [7.2, 7.45, 0.36, 0.3], [7.45, 7.75, 0.3, 0.02]]) band(k, X, Z, y0 + a, y0 + b, r, s, G, '#f6cf62', 16); }

    // the White Dagoba on its hill in Beihai park
    { const X = -27.8, Z = -8.6, W = '#f7f4ec', H = 2.9, hill = add(new THREE.SphereGeometry(1, 28, 14, 0, TAU, 0, 1.571), parkMat, X, 0, Z); hill.scale.set(4.4, H, 5.4); hill.castShadow = true;
      box(X, H - 0.6, Z, 2.9, 0.8, 2.9, '#a8a9a4'); box(X, H + 0.2, Z, 2.5, 0.3, 2.5, W); box(X, H + 0.5, Z, 2.0, 0.3, 2.0, W);
      const p = [[0.95, 0.8], [1.0, 0.95], [0.92, 1.05], [1.08, 1.5], [1.18, 1.95], [1.12, 2.3], [0.85, 2.55], [0.42, 2.65], [0.42, 2.85], [0.34, 2.9], [0.17, 4.1]]; for (let j = 0; j < p.length - 1; j++) band(k, X, Z, H + p[j][1], H + p[j + 1][1], p[j][0], p[j + 1][0], W, W, 28);
      for (let j = 0; j < 7; j++) band(k, X, Z, H + 2.95 + j * 0.165, H + 3.02 + j * 0.165, 0.37 - j * 0.027, 0.36 - j * 0.027, '#cfc6b2', '#cfc6b2', 16);
      band(k, X, Z, H + 4.1, H + 4.2, 0.46, 0.46, '#c9973a', '#a87a2c', 20); band(k, X, Z, H + 4.2, H + 4.35, 0.46, 0.1, '#c9973a', '#dcae4e', 20); band(k, X, Z, H + 4.35, H + 4.75, 0.13, 0.02, YELLOW, YELLOW, 10);
      box(X, H + 1.3, Z + 1.0, 0.56, 0.78, 0.26, '#c8392c'); box(X, H + 1.38, Z + 1.13, 0.36, 0.58, 0.02, YELLOW);
      box(X, 0.05, Z + 4.1, 2.3, 0.95, 1.5, '#dcd6c8'); hall(k, X, 1.0, Z + 4.1, 1.9, 1.0, 0.75, YELLOW, 1); for (let j = 0; j < 8; j++) box(X, 0.05, Z + 6 - j * 0.16, 0.7, 0.12 * (j + 1), 0.17, '#dcd6c8');
      for (let j = 0; j < 44; j++) { const a = rnd() * TAU, q = 0.55 + rnd() * 0.42, dx = Math.cos(a) * q, dz = Math.sin(a) * q; if (Math.abs(dx * 4.4) < 1.3 && dz > 0) continue; k.greenTree(X + dx * 4.4, H * Math.sqrt(1 - q * q) - 0.12, Z + dz * 5.4, 0.8 + rnd() * 0.6); } }

    // CITIC Tower, shaped like a zun wine vessel: 528 m high, 78 m wide at the foot, 54 m at the waist, 69 m at the top
    { const X = 27, Z = -25, Y0 = -1.12, H = 25, N = 32, R = 26, half = (t) => (t < 0.62 ? 1.27 + 0.57 * Math.pow((0.62 - t) / 0.62, 1.7) : 1.27 + 0.36 * Math.pow((t - 0.62) / 0.38, 1.6)), ring = [], at = (a, t, e = 1) => { const [u, v] = ring[a % N]; return [X + u * half(t) * e, Y0 + H * t, Z + v * half(t) * e]; };
      { const c = 0.68, r = 1 - c, side = 5; for (let q = 0; q < 4; q++) for (let j = 0; j < 8; j++) { const e = j < side ? 0 : ((j - side + 1) / 4) * TAU / 4, u = j < side ? 1 : c + r * Math.cos(e), v = j < side ? -c + (2 * c * j) / (side - 1) : c + r * Math.sin(e), a = (q * TAU) / 4, C = Math.round(Math.cos(a)), S = Math.round(Math.sin(a)); ring.push([u * C - v * S, u * S + v * C]); } }   // a square with round corners, eight points on each side
      box(X, Y0, Z, 5.4, 0.3, 5.4, '#c9c5ba'); const top = 0.955;
      for (let j = 0; j < R; j++) { const t = (j / R) * top, e = ((j + 1) / R) * top; for (let a = 0; a < N; a++) wall(at(a + 1, t), at(a, t), at(a, e), at(a + 1, e), j < 2 ? '#c5d3da' : '#86a9bf', -1, [(a * 2) / 16, (j * 4) / 16, (a * 2 + 2) / 16, (j * 4 + 4) / 16]); }
      for (let a = 0; a < N; a += 1) { for (let j = 0; j < R; j++) beam(at(a, j / R, 1.012), at(a, (j + 1) / R, 1.012), a % 2 ? 0.045 : 0.085, '#e4ebee'); glow(at(a + 1, top, 0.985), at(a, top, 0.985), at(a, 1, 0.985), at(a + 1, 1, 0.985), '#ffd98c', -1); solid(at(a + 1, top), at(a, top), [X, H * top + Y0, Z], [X, H * top + Y0, Z], '#6f8794', -1); }
      beacon(X, H + Y0 + 0.2, Z); }

    // the CCTV building: two leaning towers joined by an L at the foot and an overhanging L at the top, 234 m high
    { const X = 27.8, Z = -6, E = 3.7, lean = 0.105, w = 2.35, foot = 2.1, under = 7.9, roofY = (x, z) => 11.1 - 1.3 * ((x + z) / 6 + 1) / 2;
      const L = (y) => -E + lean * y, Rr = (y) => E - lean * y, a0 = L, a1 = (y) => L(y) + w, b0 = (y) => Rr(y) - w, b1 = Rr;   // the same four planes run through both directions
      const face = (P, n, m, lines) => { const g = P(0, 0), h = P(1, 0), v = P(0, 1), du = Math.max(2, Math.round(Math.hypot(h[0] - g[0], h[2] - g[2]) / 0.2)), dv = Math.max(2, Math.round((v[1] - g[1]) / 0.2)); wall(P(0, 0), P(1, 0), P(1, 1), P(0, 1), '#92a5b1', -1, [0, 0, du / 16, dv / 16]);
        if (lines) for (let q = 0; q < n; q++) for (let r = 0; r < m; r++) { const at = (u, s) => P(u / n, s / m); (q + r) % 2 ? beam(at(q, r), at(q + 1, r + 1), 0.075, '#4c5b66') : beam(at(q + 1, r), at(q, r + 1), 0.075, '#4c5b66'); } };
      const cell = 0.85, hex = (x0, x1, z0, z1, lo, hi, show) => {      // x0..z1 are functions of the height, hi may be a function of the place
        const top = (fx, fz) => { if (typeof hi === 'number') return hi; let y = 10; for (let q = 0; q < 4; q++) y = hi(fx(y), fz(y)); return y; }, C = (fx, fz, t) => { const e = top(fx, fz), y = lo + (e - lo) * t; return [X + fx(y), y, Z + fz(y)]; };
        const S = (p, q) => (u, t) => { const A = C(...p, t), B = C(...q, t); return A.map((v, j) => v + (B[j] - v) * u); }, put = (p, q, on) => { const P = S(p, q), g = P(0, 0), h = P(1, 0); face(P, Math.max(1, Math.round(Math.hypot(h[0] - g[0], h[2] - g[2]) / cell)), Math.max(1, Math.round((P(0, 1)[1] - lo) / cell)), on); };
        if (show.includes('f')) put([x0, z1], [x1, z1], true); if (show.includes('r')) put([x1, z1], [x1, z0], true); if (show.includes('b')) put([x1, z0], [x0, z0], true); if (show.includes('l')) put([x0, z0], [x0, z1], true);
        solid(C(x0, z1, 1), C(x1, z1, 1), C(x1, z0, 1), C(x0, z0, 1), '#7c8b95', -1); solid(C(x0, z0, 0), C(x1, z0, 0), C(x1, z1, 0), C(x0, z1, 0), '#566570', -1); };
      box(X, 0.03, Z, 8.2, 0.05, 8.6, '#d3cec2');
      hex(a0, a1, a0, a1, 0.05, roofY, 'frbl'); hex(b0, b1, b0, b1, 0.05, roofY, 'frbl');                       // the two towers
      hex(a1, b1, a0, a1, 0.05, foot, 'frb'); hex(b0, b1, a1, b0, 0.05, foot, 'rl');                             // the foot, behind and to the right
      hex(a0, a1, a1, b1, under, roofY, 'frbl'); hex(a1, b0, b0, b1, under, roofY, 'fb');                         // the overhang, toward the viewer
      beacon(X + L(11) + 1.1, 11.15, Z + L(11) + 1.1); }

    // the palace: a moat, red walls with corner towers, the gate and three halls on marble, and a green hill behind
    k.resize(...PALACE, () => { const X = -1, Z = -43, y = -1.2, w = 34, d = 40, f = Z + d / 2; add(slab(w + 7, d + 7, 0.5, 0.06), lake, X, y, Z); add(slab(w + 2.4, d + 2.4, 0.3, 0.12), new THREE.MeshLambertMaterial({ color: '#cdc3ad' }), X, y, Z);
      for (const s of [-1, 1]) { box(X, y, Z + s * d / 2, w, 1.8, 1, RED); box(X, y + 1.8, Z + s * d / 2, w + 0.3, 0.25, 1.4, YELLOW); box(X + s * w / 2, y, Z, 1, 1.8, d, RED); box(X + s * w / 2, y + 1.8, Z, 1.4, 0.25, d + 0.3, YELLOW); for (const e of [-1, 1]) { box(X + s * w / 2, y, Z + e * d / 2, 2.6, 2, 2.6, '#a59c8b'); hall(k, X + s * w / 2, y + 2, Z + e * d / 2, 2, 2, 1.1, YELLOW); } }
      box(X, y, f, 15, 3.2, 3.4, RED); for (const s of [-1, 1]) { box(X + s * 6.3, y, f + 3.6, 2.6, 3.2, 6, RED); hall(k, X + s * 6.3, y + 3.2, f + 5.4, 2, 2, 1.1, YELLOW); hall(k, X + s * 6.3, y + 3.2, f + 0.4, 2, 2, 1.1, YELLOW); } hall(k, X, y + 3.2, f, 8.4, 2.8, 2, YELLOW); for (const s of [-1, 0, 1]) box(X + s * 1.6, y, f + 1.71, 0.8, 1.7, 0.06, '#3a2320');
      box(X, y, f + 5.5, 5, 0.12, 9, '#dcd5c5');
      for (const [z, s] of [[Z + 6, 1], [Z - 3, 0.7], [Z - 10, 0.85]]) { for (let j = 0; j < 3; j++) box(X, y + j * 0.5, z, 13 * s - j * 1.3, 0.5, 7 * s - j, j % 2 ? '#e8e3d6' : MARBLE); hall(k, X, y + 1.5, z, 8.6 * s, 3.6 * s, 2.1 * s, YELLOW); }
      for (const s of [-1, 1]) for (let j = 0; j < 6; j++) { hall(k, X + s * 12.5, y, Z + 14 - j * 5.6, 3.6, 2.2, 0.9, YELLOW, 1); if (j > 2) hall(k, X + s * 7.8, y, Z + 14 - j * 5.6, 2.6, 2, 0.8, YELLOW, 1); }
      const hill = add(new THREE.SphereGeometry(1, 28, 14, 0, TAU, 0, 1.571), parkMat, X, y, Z - 34); hill.scale.set(17, 7, 8); hall(k, X, y + 6.7, Z - 34, 3, 3, 1.4, YELLOW); for (const s of [-1, 1]) hall(k, X + s * 8, y + 5.6, Z - 34, 1.8, 1.8, 1, JADE); });

    // the Bird's Nest stadium: steel twigs around a red bowl
    { const X = -8, Z = 27.6, y = -1.15, P = (a, t) => { const r = t < 0.72 ? 0.88 + 0.12 * Math.sin((t / 0.72) * 1.7) : 1 - 0.42 * ((t - 0.72) / 0.28), h = (3 + 0.55 * Math.cos(2 * a)) * Math.min(1, t / 0.72) + (t > 0.72 ? 0.2 * Math.sin(((t - 0.72) / 0.28) * 3.14) : 0); return [X + Math.cos(a) * 7.8 * r, y + h, Z + Math.sin(a) * 6.8 * r]; };
      add(slab(19, 17, 8, 0.05), new THREE.MeshLambertMaterial({ color: '#cfc8ba' }), X, y - 0.05, Z); add(slab(6.6, 4.6, 1.8, 0.1), parkMat, X, y, Z);
      const N = 40; for (let j = 0; j < N; j++) { const a = (j / N) * TAU, b = ((j + 1) / N) * TAU, q = (e, r, h) => [X + Math.cos(e) * 7.8 * r, y + h * (1 + 0.18 * Math.cos(2 * e)), Z + Math.sin(e) * 6.8 * r]; solid(q(b, 0.84, 0), q(a, 0.84, 0), q(a, 0.9, 2.7), q(b, 0.9, 2.7), '#c23a2c', -1); solid(q(a, 0.5, 0.15), q(b, 0.5, 0.15), q(b, 0.88, 2.6), q(a, 0.88, 2.6), j % 2 ? '#c94434' : '#d9695a', -1); }
      for (let j = 0; j < 84; j++) { const a = (j / 84) * TAU + rnd() * 0.05, s = (rnd() < 0.5 ? -1 : 1) * (0.12 + rnd() * 0.6), t = [0, 0.24, 0.48, 0.72, 0.86, 1]; for (let q = 0; q < 5; q++) beam(P(a + s * t[q], t[q]), P(a + s * t[q + 1], t[q + 1]), 0.17, j % 3 ? '#d5d9da' : '#b9c0c3'); }
      for (let j = 0; j < 48; j++) for (const t of [0.72, 1]) beam(P((j / 48) * TAU, t), P(((j + 1) / 48) * TAU, t), 0.2, '#dfe3e3'); }

    // hutong roofs all around, taller flats further out
    for (let j = 0; j < 560; j++) { const a = rnd() * TAU, r = 0.75 + rnd() * 1.1, x = Math.round((Math.cos(a) * 40 * r) / 3) * 3, z = Math.round((Math.sin(a) * 25 * r) / 2.6) * 2.6; if (!k.inside(x, z, 2.2) || (x > 18 && z < -17 && x < 36) || (x > 33 && z > -14) || (x > -20 && x < 4 && z > 12)) continue; if (Math.abs(x) < 35 && Math.abs(z) < 20) continue;
      if (r > 1.7 && rnd() < 0.2) { block(x, -1.2, z, 1.6 + rnd() * 1.6, 2 + rnd() * 3.5, 1.3, pick(['#e6d8bf', '#d9b49a', '#d5d8d4', '#c98f6c']), -1); continue; }
      const g = pick(['#a4a7a3', '#8f9491', '#b3b2aa']); box(x, -1.2, z, 2.3, 0.6, 1.1, g); gable(k, x, -0.6, z, 2.6, 1.5, 0.55, pick([GREY, '#5d656b', '#787e81']), g, -1); }
  },
  trees({ rnd, quietTree, greenTree, resize }) {
    for (let i = 0; i < 44; i++) { const a = rnd() * TAU, x = Math.cos(a) * 4.35, z = Math.sin(a) * 5.2; if (Math.hypot(x, z) > 4.75) (i % 4 ? greenTree : quietTree)(-27.6 + x, 0.05, 5 + z, 0.8 + rnd() * 0.5); }
    for (let i = 0; i < 26; i++) { const a = rnd() * TAU, q = 0.84 + rnd() * 0.14; (i % 2 ? quietTree : greenTree)(27 + Math.cos(a) * 5.4 * q, -1.12, -25 + Math.sin(a) * 5.4 * q, 0.9 + rnd() * 0.5); }
    for (let i = 0; i < 60; i++) { const a = rnd() * TAU, q = 0.45 + rnd() * 0.5; resize(...PALACE, () => greenTree(-1 + Math.cos(a) * 17 * q, -1.2 + 7 * Math.sqrt(1 - q * q) - 0.2, -77 + Math.sin(a) * 8 * q, 1.8 + rnd())); }
    for (let i = 0; i < 230; i++) { const a = rnd() * TAU, r = 1.08 + rnd() * 1.6, x = Math.cos(a) * 41 * r, z = Math.sin(a) * 26 * r; if ((x > 20 && x < 34 && z < -17) || (x > 34 && z > -13) || (x > -19 && x < 3 && z > 13) || (Math.abs(x) < 34 && Math.abs(z) < 19)) continue; (rnd() < 0.22 ? quietTree : greenTree)(x, -1.2, z, 1.1 + rnd()); }
  },
  backdrop({ THREE, far, onMode }) {                        // the northern hills with the Great Wall along the ridge
    const g = new THREE.Group(), N = 720, rings = []; far.add(g);
    const bump = (a, c, w) => Math.exp(-(((a - c) / w) ** 2)), south = (a) => 0.3 + 0.7 * Math.min(1, (1 + Math.cos(a)) * 0.9);
    const back = (a) => (30 + 8 * Math.sin(a * 7 + 1) + 5 * Math.sin(a * 19) + 2 * Math.sin(a * 47)) * south(a) + 26 * bump(a, 0.33, 0.13), near = (a) => (15 + 4 * Math.sin(a * 9 + 2) + 2 * Math.sin(a * 23)) * south(a) + 34 * bump(a, 0.02, 0.075) + 22 * bump(a, 0.17, 0.05) + 12 * bump(a, 0.29, 0.05) + 6 * bump(a, -0.13, 0.05) + 1.6 * Math.sin(a * 61) + 0.8 * Math.sin(a * 143);
    for (const [R, key, f] of [[600, 'far', back], [520, 'near', near]]) {
      const p = [], ix = []; for (let j = 0; j <= N; j++) { const a = (j / N) * TAU - TAU / 2, h = f(a); for (const y of [-1.5, h * 0.6, h]) p.push(Math.sin(a) * R, y, -Math.cos(a) * R); if (j < N) for (const q of [0, 1]) { const b = j * 3 + q; ix.push(b, b + 3, b + 4, b, b + 4, b + 1); } }
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(p.length), 3)); geo.setIndex(ix);
      g.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide }))); rings.push([geo, key]); }
    const light = new THREE.MeshBasicMaterial({ fog: false, side: THREE.DoubleSide }), dark = new THREE.MeshBasicMaterial({ fog: false, side: THREE.DoubleSide }), R = 516, sheet = (quads, m, r) => { const p = []; for (const q of quads) for (const j of [0, 1, 2, 0, 2, 3]) p.push(Math.sin(q[j][0]) * r, q[j][1], -Math.cos(q[j][0]) * r); const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.add(new THREE.Mesh(geo, m)); };
    // the wall follows the ridge; a second arm winds down the front of the highest hill
    const wall = [], shade = [], run = (at, n, s) => { for (let j = 0; j < n; j++) { const [a, y] = at(j / n), [b, v] = at((j + 1) / n); wall.push([[a, y - 1.6 * s], [b, v - 1.6 * s], [b, v + 1.1 * s], [a, y + 1.1 * s]]); shade.push([[a, y - 1.6 * s], [b, v - 1.6 * s], [b, v - 0.5 * s], [a, y - 0.5 * s]]); if (j % 2) wall.push([[a, y + 1 * s], [b, v + 1 * s], [b, v + 1.8 * s], [a, y + 1.8 * s]]); } };
    const tower = (a, y, s) => { const w = 0.0062 * s, h = 6.4 * s; wall.push([[a - w, y - 2], [a + w, y - 2], [a + w, y + h], [a - w, y + h]]); for (const q of [-0.9, -0.3, 0.3, 0.9]) wall.push([[a + q * w - w * 0.17, y + h], [a + q * w + w * 0.17, y + h], [a + q * w + w * 0.17, y + h + 1.1 * s], [a + q * w - w * 0.17, y + h + 1.1 * s]]); for (const q of [-0.5, 0, 0.5]) shade.push([[a + q * w - w * 0.13, y + h * 0.5], [a + q * w + w * 0.13, y + h * 0.5], [a + q * w + w * 0.13, y + h * 0.76], [a + q * w - w * 0.13, y + h * 0.76]]); };
    const ridge = (t) => { const a = -0.2 + t * 0.72; return [a, near(a)]; }, arm = (t) => [0.022 + 0.032 * Math.sin(t * 7.5) * (0.35 + t), near(0.02) - 1 - t * 31]; run(ridge, 210, 1); run(arm, 70, 1.15);
    for (const a of [-0.15, -0.085, 0.02, 0.095, 0.17, 0.235, 0.295, 0.37, 0.45]) tower(a, near(a), 1); for (const t of [0.24, 0.6]) tower(...arm(t), 0.95);
    sheet(wall, light, R); sheet(shade, dark, R - 0.6);
    onMode((mode, c, low) => { light.color.set(c.wall); dark.color.set(c.wall).lerp(new THREE.Color(c.near), 0.5);
      for (const [geo, key] of rings) { const a = geo.attributes.color, top = new THREE.Color(c[key]); for (let j = 0; j < a.count; j++) { const q = low.clone().lerp(top, [0, 0.8, 1][j % 3]); a.setXYZ(j, q.r, q.g, q.b); } a.needsUpdate = true; } });
  },

  // the flat README picture, 840 wide, ground line at y = G
  flat: {
    look: {
      day: { sky: ['#86c6e4', '#e4edf5'], orb: '#fff4c2', near: '#7aa67f', back: '#a9c6c0', stones: '#f3e6c4', far: '#bcc2c7', ink: '#17324a', walls: ['#d6e3ec', '#c9cdca', '#7aa0bb', '#a9c2d3', '#b4bcbb'], win: '#3f6f8c', dim: '#00000012', ground: '#65635f', label: '#ffffff', blue: '#2a5fa8', marble: '#ffffff', edge: '#cfc8b8', red: '#b8382b', gold: '#e5ae2f', glass: '#7ea5bd', rib: '#e3edf1', steel: '#5b6f7d', net: '#b9c9d2', plot: '#b79be3' },
      night: { sky: ['#101f46', '#7d9acb'], orb: '#e4edff', near: '#2a2d54', back: '#505670', stones: '#ffc46b', far: '#464c64', ink: '#eef4ff', walls: ['#35394a', '#2a2a4c', '#333744', '#2b3654', '#333748'], win: '#cfe6ff', dim: '#ffffff10', ground: '#17162e', label: '#eef4ff', blue: '#3f74c8', marble: '#f3dfc4', edge: '#b59a8c', red: '#d2503a', gold: '#ffcf5a', glass: '#4c6f9c', rib: '#a9c8e6', steel: '#56668c', net: '#9fb2d2', plot: '#8d9bd3' },
    },
    back(c, mode, G) {
      const y = (x) => 172 - 74 * Math.exp(-(((x - 462) / 62) ** 2)) - 52 * Math.exp(-(((x - 600) / 40) ** 2)) - 34 * Math.exp(-(((x - 330) / 46) ** 2)) + 5 * Math.sin(x / 19) + 3 * Math.sin(x / 8), pts = []; for (let x = 0; x <= 840; x += 7) pts.push([x, +y(x).toFixed(1)]);
      const line = pts.map((p) => p.join(' ')).join('L'), T = [203, 336, 399, 462, 518, 560, 602, 658, 735, 800].map((x) => { const h = +(y(x) - 13).toFixed(1); return `M${x - 6} ${h + 17}v-17h-1v-4h3v2h2v-2h4v2h2v-2h3v4h-1v17z`; }).join('');
      return `<circle cx="545" cy="56" r="${mode === 'day' ? 24 : 17}" fill="${c.orb}"/><path fill="${c.back}" d="M0 ${G}V158Q90 118 180 146T380 128 560 122 700 104 840 128V${G}z"/><path fill="${c.near}" d="M${line}V${G}H0z"/><path fill="none" stroke="${c.stones}" stroke-width="4" d="M${line}"/><path fill="none" stroke="${c.stones}" stroke-width="2.500" stroke-dasharray="3 3" d="M${pts.map((p) => `${p[0]} ${(p[1] - 3).toFixed(1)}`).join('L')}"/><path fill="${c.stones}" d="${T}"/>`;
    },
    landmarks(c, mode, G) {
      const roof = (y, w, t, h) => `<path fill="${c.blue}" d="M${-w} ${y}Q${-t - 6} ${y - h * 0.45} ${-t} ${y - h}H${t}Q${t + 6} ${y - h * 0.45} ${w} ${y}z"/><path fill="${c.gold}" d="M${-w} ${y}h${2 * w}v2.500h${-2 * w}z"/>`, body = (y, w, h) => `<path fill="${c.red}" d="M${-w} ${y}v${-h}h${2 * w}v${h}z"/><path fill="${c.blue}" opacity=".7" d="M${-w} ${y - h}h${2 * w}v5h${-2 * w}z"/>`;
      let bars = ''; for (let x = -34; x <= 34; x += 11.3) bars += `M${x.toFixed(1)}-30v-28`; let posts = ''; for (const [w, y] of [[76, -10], [66, -20], [56, -30]]) for (let x = -w + 3; x < w; x += 8) posts += `M${x} ${y}v-4`;
      const temple = `<path fill="${c.marble}" d="M-76 0v-10H76V0zM-66-10v-10H66v10zM-56-20v-10H56v10z"/><path stroke="${c.edge}" stroke-width="1" d="M-76-10H76M-66-20H66M-56-30H56"/><path stroke="${c.marble}" stroke-width="2" d="${posts}"/>${body(-30, 38, 32)}<path stroke="${c.gold}" stroke-width="1.500" opacity=".8" d="${bars}"/>${roof(-60, 58, 32, 20)}${body(-79, 31, 10)}${roof(-88, 46, 24, 18)}${body(-105, 23, 9)}${roof(-113, 35, 3, 36)}<path fill="${c.gold}" d="M-5-148h10l-2-4h-6zM-4-152Q-7-159 0-166 7-159 4-152z"/>`;
      let ribs = ''; for (const q of [-0.66, -0.33, 0, 0.33, 0.66]) ribs += `M${(27 * q).toFixed(1)} 0C${(22 * q).toFixed(1)}-55 ${(17 * q).toFixed(1)}-120 ${(24 * q).toFixed(1)}-200`;
      const zun = `<path fill="${c.glass}" d="M-27 0C-22-55-17-120-24-200H24C17-120 22-55 27 0z"/><path fill="none" stroke="${c.rib}" stroke-width="1.400" d="${ribs}"/><path fill="${c.gold}" d="M-23.300-192-24-200H24L23.300-192z"/><circle class="b" cy="-203" r="1.500" fill="#ff4a3d"/>`;
      const loop = `<path fill="${c.steel}" fill-rule="evenodd" d="M-52 0-36-156 44-136 56 0zM-26-24-18-78 22-74 30-24z"/><path fill="none" stroke="${c.net}" stroke-width="1.300" d="M-51-8-27-34-47-58-20-84-41-106-14-128-37-146M-28-6-49-32-25-56-44-84-16-108-38-130-14-150M31-6 54-26 28-48 50-70 24-92 46-112 20-130M53-6 30-28 52-48 26-70 48-90 22-112 44-132M-18-80 4-106-14-128 8-144M22-78 4-106 20-130 2-146"/>`;
      return `<g transform="translate(262 ${G})">${temple}</g><g transform="translate(628 ${G})">${zun}</g><g transform="translate(728 ${G})">${loop}</g>`;
    },
    line: { body: '#eef0f0', stripe: '#c8322b', glass: '#26333f' },
  },
};
export default beijing;
