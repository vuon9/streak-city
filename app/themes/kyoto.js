// Kyoto: To-ji pagoda, Kyoto Tower, the Golden Pavilion, the Fushimi Inari gates and the 大 fire on the eastern hills.
import { bamboo, flats, gable as pitched, hedge, hip, lit, parasol, path, piers, pine, podium, rock, row, sash, slabs, strips, tank, tree, willow } from '../parts.js';
const TILE = '#4c545b', WOOD = '#5d4231', VERMILION = '#e2492b', GOLD = '#f0b62c', BARK = '#6d5646';

// four-sided roof from a w by d eave up to a w2 by d2 top; lift turns the corners up
function eave(k, x, y, z, w, d, w2, d2, h, col, i, lift = 0) {
  const C = [[-1, 1], [1, 1], [1, -1], [-1, -1]], cuts = lift ? [0, 0.22, 0.78, 1] : [0, 1], t = 0.07;
  C.forEach((A, n) => { const B = C[(n + 1) % 4], at = (u, W, D, Y) => [x + (A[0] + (B[0] - A[0]) * u) * W / 2, Y, z + (A[1] + (B[1] - A[1]) * u) * D / 2];
    for (let j = 0; j < cuts.length - 1; j++) { const u = cuts[j], v = cuts[j + 1], Y = (q) => y + t + (q === 0 || q === 1 ? lift : 0);
      k.solid(at(u, w, d, Y(u)), at(v, w, d, Y(v)), at(v, w2, d2, y + h), at(u, w2, d2, y + h), col, i);
      k.solid(at(u, w * 0.98, d * 0.98, Y(u) - t), at(v, w * 0.98, d * 0.98, Y(v) - t), at(v, w, d, Y(v)), at(u, w, d, Y(u)), '#33302e', i); } });
}
// gabled tile roof, ridge along x
function gable(k, x, y, z, w, d, h, col, wall, i) {
  const a = w / 2, b = d / 2, r = y + h - 0.05;
  k.solid([x - a, y, z + b], [x + a, y, z + b], [x + a, r, z], [x - a, r, z], col, i); k.solid([x + a, y, z - b], [x - a, y, z - b], [x - a, r, z], [x + a, r, z], col, i);
  for (const s of [-1, 1]) k.solid([x + s * a * 0.94, y, z + s * b * 0.94], [x + s * a * 0.94, y, z - s * b * 0.94], [x + s * a * 0.94, r, z], [x + s * a * 0.94, r, z], wall, i);
  k.box(x, y + h - 0.1, z, w, 0.1, 0.1, '#3b4248', i);
}
function lantern(k, x, y, z, i, s = 1) { k.box(x, y, z, 0.1 * s, 0.17 * s, 0.1 * s, '#f0432c', i); k.box(x, y + 0.17 * s, z, 0.07 * s, 0.03 * s, 0.07 * s, '#2a2422', i); }
// a torii gate that spans w and is h tall
function torii(k, x, y, z, w, h, i = -1, p = w * 0.11) {
  const o = w * 0.36, c = VERMILION, e = w / 2, m = Math.min(p, h * 0.09);
  for (const s of [-1, 1]) { k.box(x + s * o, y, z, p, h - m, p, c, i); k.box(x + s * o, y, z, p * 1.3, h * 0.08, p * 1.3, '#2b2624', i); }
  k.box(x, y + h * 0.7, z, w * 0.88, m, p * 0.7, c, i); k.box(x, y + h - m * 2.1, z, w * 0.92, m, p, c, i);
  for (const s of [-1, 1]) k.beam([x, y + h - m * 0.75, z], [x + s * e, y + h - m * 0.45, z], m * 0.9, '#2b2624', i);
}
function finial(k, x, y, z, h, s, i = -1) { k.box(x, y, z, s, h * 0.1, s, GOLD, i); k.box(x, y, z, s * 0.22, h, s * 0.22, GOLD, i); for (let j = 0; j < 7; j++) k.box(x, y + h * (0.2 + j * 0.075), z, s * (0.95 - j * 0.07), h * 0.025, s * (0.95 - j * 0.07), GOLD, i); }
// a gilt bird in profile, wings and tail raised
function phoenix(k, x, y, z, s, i = -1) {
  const P = (a, b, c = 0) => [x + a * s, y + b * s, z + c * s], fin = (...q) => k.solid(...q.map((v) => P(...v)), GOLD, i);
  k.beam(P(0, 0), P(0, 0.32), s * 0.07, GOLD, i); k.beam(P(-0.22, 0.34), P(0.2, 0.44), s * 0.17, GOLD, i); k.beam(P(0.18, 0.42), P(0.3, 0.72), s * 0.09, GOLD, i); k.beam(P(0.27, 0.72), P(0.46, 0.7), s * 0.08, GOLD, i);
  for (const q of [-1, 1]) fin([0.14, 0.42, q * 0.06], [-0.16, 0.38, q * 0.06], [-0.42, 0.86, q * 0.4], [-0.02, 1, q * 0.4]);
  fin([-0.18, 0.4], [-0.2, 0.3], [-0.66, 0.42], [-0.72, 0.82]);
}

const kyoto = {
  id: 'kyoto', city: 'Kyoto', country: 'Japan',
  signFont: '"Potta One",sans-serif', fontUrl: 'https://fonts.googleapis.com/css2?family=Potta+One&display=swap', fontSample: 'JanFebMarAprMayJunJulAugSepOctNovDec月抹茶京菓子豆腐湯葉着物旅館扇子団子漬物',
  streetName: (name, m) => `${name} ${m + 1}月`,
  quiet: 'Maple tree', quietLine: 'Quiet days grow a maple tree.',
  modelNames: { house: 'Machiya house', shop: 'Teahouse', office: 'Timber tower', round: 'Brick bank', twin: 'Lattice hotel', cocoon: 'Station block', sky: 'Terrace flats' },
  // snow, plum, rape blossom, cherry, new leaves, iris, river terraces, 大 fire, harvest moon, matcha, maple, ink
  monthColors: ['#7fb0d6', '#b83f78', '#f2c33a', '#f3a3bd', '#7dbb4c', '#6a62c4', '#18a0a8', '#ef7a2e', '#d3b26c', '#5c7f3a', '#b8232f', '#4a5a78'], darkText: [2, 3, 8],
  look: {
    day: { top: '#5fa9cf', low: '#e6f1ec', water: '#a5b581', land: '#a8b2b9', road: '#77736e', plot: '#cbd4da', park: '#86a558', sun: '#fffaf0', sunI: 2.6, hemi: 1.5, win: 0, neon: 0.95, hemiSky: '#ffffff', hemiGround: '#a5b4be', glow: '#000000', quiet: '#dd4a2c', trees: '#4c7a48', river: '#5fa3b0', near: '#5d8a68', far: '#93b3b4', fire: '#eef0c4' },
    night: { top: '#101a3c', low: '#6c88b8', water: '#3a4a52', land: '#5c606e', road: '#37354f', plot: '#727686', park: '#41604f', sun: '#a9bcff', sunI: 1.25, hemi: 1.3, win: 1.3, neon: 1.35, hemiSky: '#95a0e0', hemiGround: '#4a4f66', glow: '#1e2232', quiet: '#e2502f', trees: '#42705a', river: '#35506f', near: '#262c50', far: '#494f68', fire: '#ffb347' },
  },
  paint: ['#efe6d2', '#e3d3b0', '#d6bc92', '#f4eee0', '#cda77c', '#dccdb4'], roofs: ['#4c545b', '#5b636a', '#3f474e'],
  offices: ['#a87d58', '#8f674a', '#c39a6d', '#d8c39c', '#77553f'],
  // eight shop signs: word, background, ink
  signs: [['抹茶', '#4f7a35', '#fff'], ['京菓子', '#f7efdc', '#a3262c'], ['豆腐', '#fbf8ef', '#26221f'], ['湯葉', '#23416b', '#fff'], ['着物', '#7c3f7d', '#fff'], ['旅館', '#2b2624', '#f3d48a'], ['扇子', '#c8352b', '#fff'], ['漬物', '#e3b23c', '#2b2624']],
  line: { body: '#5b2f4d', stripe: '#e9d9b4' },           // a small plum-coloured tram, like those to Arashiyama
  density: 4966,                                          // people per km2, sets how crowded the pavements are
  street: { left: true, blocks: { car: 1, taxi: 0.6, bus: 0.5, bicycle: 2, rickshaw: 1 }, ring: { car: 5, taxi: 2, bus: 4 }, people: { person: 8, parasol: 5 }, paint: { taxi: ['#23262b', '#f2f2ee'], bus: ['#cfe0b8'], rickshaw: ['#8f1f28', '#23262b'], parasol: ['#c8352b', '#7c3f7d', '#e58aa8', '#23416b', '#e3b23c'] } },
  roads: [{ w: 2, path: [[21, 17.6, 0.42], [20.2, 13.9]] }, { w: 2, path: [[21, 31, 0.42], [21, 33.1]] }],
  ends: [[27, 3]],
  sea: false,

  models: {
    house(k, x, y, z, W, h, i) {                           // machiya: lattice front, low plaster upper floor, two tile roofs
      const w = 0.86 + k.rnd() * 0.12, d = 0.92, g = h * 0.42, u = h * 0.24, plaster = k.pick(kyoto.paint), tile = k.pick(kyoto.roofs), wood = k.pick(['#6b4a35', '#54392a', '#7d5a3e']);
      k.block(x, y, z, w, g, d * 0.84, wood, i); for (let s = -3; s <= 3; s++) if (s !== 2) k.box(x + s * w * 0.13, y, z + d * 0.43, 0.035, g, 0.03, '#3d2a20', i);
      k.box(x + w * 0.27, y + g * 0.45, z + d * 0.45, w * 0.22, g * 0.5, 0.02, k.pick(['#2f4a78', '#a3262c', '#f2ead8', '#5c7f3a']), i);
      eave(k, x, y + g, z, w * 1.06, d * 1.08, w * 1.0, d * 0.7, h * 0.1, tile, i);
      k.box(x, y + g + h * 0.06, z, w * 0.96, u, d * 0.7, plaster, i); for (const s of [-1, 0, 1]) k.box(x + s * w * 0.27, y + g + h * 0.15, z + d * 0.355, w * 0.17, h * 0.09, 0.02, '#3d2a20', i);
      gable(k, x, y + g + h * 0.06 + u, z, w * 1.06, d * 0.98, h - g - h * 0.06 - u, tile, plaster, i);
    },
    shop(k, x, y, z, W, h, i) {                            // teahouse: wooden floors with balconies, lanterns and a hanging sign
      const w = 0.84 + k.rnd() * 0.08, d = 0.8, top = 0.42, n = Math.max(2, Math.round((h - top) / 0.82)), s = (h - top) / n, tile = k.pick(kyoto.roofs), wood = k.pick(['#7a5439', '#94683f', '#643f2d']), plaster = k.pick(kyoto.paint);
      for (let f = 0; f < n; f++) { const Y = y + f * s; k.block(x, Y, z, w, s, d, f % 2 ? plaster : wood, i); for (const q of [-1, 1]) k.box(x + q * w * 0.49, Y, z + d * 0.49, 0.06, s, 0.06, '#3d2a20', i);
        if (f) { eave(k, x, Y - 0.02, z, w * 1.16, d * 1.26, w * 0.98, d * 0.98, 0.14, tile, i); k.box(x, Y + 0.24, z + d * 0.56, w * 1.02, 0.035, 0.03, '#3d2a20', i); } }
      gable(k, x, y + h - top, z, w * 1.18, d * 1.28, top, tile, plaster, i);
      for (const q of [-1, 0]) lantern(k, x + q * w * 0.4, y + s - 0.24, z + d * 0.6, i);
      k.box(x - w * 0.18, y + s * 0.36, z + d * 0.52, w * 0.42, s * 0.3, 0.02, k.pick(['#2f4a78', '#a3262c', '#5c7f3a']), i);
      { const e = Math.floor(k.rnd() * 8), H = Math.min(1.3, h * 0.55), b = y + h - top - H - 0.12, q = H * 0.25, X = x + w / 2 + 0.03, Z = z + d * 0.66;
        k.sign([X - q, b, Z], [X, b, Z], [X, b + H, Z], [X - q, b + H, Z], e, i); k.sign([X, b, Z], [X, b, Z - q], [X, b + H, Z - q], [X, b + H, Z], e, i); }
    },
    office(k, x, y, z, W, h, i) {                          // timber tower: posts all the way up, a tile skirt every few floors
      const w = 0.66 + k.rnd() * 0.08, c = k.pick(kyoto.offices), tile = k.pick(kyoto.roofs), top = 0.8, n = Math.max(2, Math.round((h - top) / 2.4)), s = (h - top) / n;
      for (let f = 0; f < n; f++) { const Y = y + f * s, q = 1 - f * 0.035; k.block(x, Y, z, w * q, s, w * q, c, i); for (const a of [-1, 1]) for (const b of [-1, 1]) k.box(x + a * w * q * 0.49, Y, z + b * w * q * 0.49, 0.09, s, 0.09, '#4a3325', i);
        if (f) eave(k, x, Y - 0.05, z, w * q * 1.45, w * q * 1.45, w * q, w * q, 0.22, tile, i); }
      const q = 1 - n * 0.035; eave(k, x, y + h - top, z, w * q * 1.5, w * q * 1.5, w * 0.4, 0.05, top - 0.06, tile, i, 0.07); k.box(x, y + h - 0.12, z, w * 0.46, 0.12, 0.1, '#3b4248', i);
    },
    round(k, x, y, z, W, h, i) {                           // 25+: red brick bank, stone bands, slate mansard roof, like the old banks on Sanjo street
      const w = W - 0.16, d = 0.88, R = Math.min(1.25, h * 0.2), B = h - R, brick = '#a65140', stone = '#e6dcc8', slate = '#525c66', n = Math.max(3, Math.round(B / 1.05)), s = (B - 0.4) / n, m = Math.max(1, Math.round(W / 1.2)), f = z + d / 2;
      k.box(x, y, z, W - 0.06, 0.4, d + 0.12, '#cfc6b4', i); k.block(x, y + 0.4, z, w, B - 0.4, d, brick, i);
      for (let j = 1; j <= n; j++) k.box(x, y + 0.4 + j * s - 0.07, z, w + (j === n ? 0.14 : 0.05), j === n ? 0.12 : 0.07, d + (j === n ? 0.14 : 0.05), stone, i);
      for (const a of [-1, 1]) for (const b of [-1, 1]) k.box(x + a * (w / 2 - 0.05), y + 0.4, z + b * (d / 2 - 0.05), 0.15, B - 0.4, 0.15, stone, i);
      for (let j = 0; j < m; j++) { const X = x - w / 2 + (w / m) * (j + 0.5); k.box(X, y, f + 0.05, 0.3, 0.62, 0.06, stone, i); k.glow([X - 0.1, y, f + 0.09], [X + 0.1, y, f + 0.09], [X + 0.1, y + 0.5, f + 0.09], [X - 0.1, y + 0.5, f + 0.09], '#8a5a34', i); }
      const top = y + B + 0.05, e = R * 0.72; eave(k, x, top, z, w + 0.04, d + 0.04, w - 0.3, d - 0.34, e, slate, i); k.box(x, top + e, z, w - 0.28, 0.05, d - 0.32, stone, i); k.box(x, top + e, z, w * 0.5, h - B - 0.05 - e, 0.05, '#3b4248', i);
      for (let j = 0; j < m; j++) { const X = x - w / 2 + (w / m) * (j + 0.5), H = e * 0.62; k.box(X, top + 0.08, z + d * 0.36, 0.26, H, 0.18, stone, i); k.box(X, top + 0.14, z + d * 0.36 + 0.09, 0.14, H * 0.7, 0.02, '#39444d', i); k.box(X, top + 0.08 + H, z + d * 0.36, 0.32, 0.05, 0.24, slate, i); }
    },
    twin(k, x, y, z, W, h, i) {                            // 50+: hotel of two wings behind timber lattice, a glass hall between them
      const w = Math.min(0.42 * W, 1.6), d = 0.84, o = W / 2 - w / 2 - 0.05, ink = '#34322f', tile = '#69727a', gap = 2 * o - w;
      k.block(x, y, z - 0.08, gap + 0.04, h * 0.8, 0.56, '#a9bcc0', i); k.box(x, y + h * 0.8, z - 0.08, gap + 0.04, 0.07, 0.66, ink, i); k.box(x, y + 0.5, z + 0.1, gap + 0.06, 0.07, 0.96, ink, i);
      for (const q of [-1, 1]) { const X = x + q * o, H = q < 0 ? h : h * 0.9, R = Math.min(0.55, h * 0.1), B = H - R, n = Math.max(2, Math.round(B / 1.7)), s = (B - 0.5) / n, m = Math.max(3, Math.round(w / 0.15)), t = Math.max(3, Math.round(d / 0.17));
        k.box(X, y, z, w, 0.5, d, ink, i); k.glow([X - w * 0.3, y + 0.06, z + d / 2 + 0.01], [X + w * 0.3, y + 0.06, z + d / 2 + 0.01], [X + w * 0.3, y + 0.36, z + d / 2 + 0.01], [X - w * 0.3, y + 0.36, z + d / 2 + 0.01], '#d9a860', i);
        k.block(X, y + 0.5, z, w, B - 0.5, d, '#d8c8aa', i);
        for (let j = 0; j <= m; j++) for (const b of [-1, 1]) k.box(X - w / 2 + (w / m) * j, y + 0.5, z + b * (d / 2 + 0.03), 0.035, B - 0.5, 0.06, '#94683f', i);
        for (let j = 0; j <= t; j++) k.box(X + q * (w / 2 + 0.02), y + 0.5, z - d / 2 + (d / t) * j, 0.05, B - 0.5, 0.035, '#94683f', i);
        for (let j = 1; j < n; j++) k.box(X, y + 0.5 + j * s, z, w + 0.06, 0.07, d + 0.14, ink, i);
        eave(k, X, y + B - 0.04, z, w + 0.1, 1.08, w * 0.7, 0.06, R, tile, i); k.box(X, y + H - 0.07, z, w * 0.74, 0.07, 0.09, '#3b4248', i); }
    },
    cocoon(k, x, y, z, W, h, i) {                          // 100+: glass and steel cubes with a terrace of steps, after the station quarter
      const a = W * 0.56, b = W - a, X = x - W / 2 + a / 2, Y = y + 0.6, d = 0.9, steel = '#dde2e2', n = Math.max(3, Math.round((h - 0.6) / 1.5)), s = (h - 0.7) / n, m = Math.max(2, Math.round(a / 0.42));
      k.box(x, y, z, W, 0.6, 1.04, '#5a6066', i); k.glow([x - W * 0.42, y + 0.1, z + 0.525], [x + W * 0.42, y + 0.1, z + 0.525], [x + W * 0.42, y + 0.45, z + 0.525], [x - W * 0.42, y + 0.45, z + 0.525], '#b9c6c4', i);
      k.block(X, Y, z, a - 0.06, h - 0.7, d, '#7f9fae', i);
      for (let j = 0; j <= n; j++) k.box(X, Y + j * s, z, a, 0.1, d + 0.06, steel, i);
      for (let j = 0; j <= m; j++) for (const q of [-1, 1]) k.box(X - a / 2 + 0.03 + ((a - 0.06) / m) * j, Y, z + q * (d / 2 + 0.01), 0.05, h - 0.7, 0.05, steel, i);
      for (const q of [-1, 0, 1]) k.box(X - a / 2 + 0.01, Y, z + q * d * 0.32, 0.05, h - 0.7, 0.05, steel, i);
      // the lower wing climbs to the main block in five wide steps
      const N = 5, T = h - 0.6, gap = Math.min(0.16 * T, 1.4), fall = Math.min(0.075 * T, b * 0.24); for (let j = 0; j < N; j++) { const w = b / N, H = T - gap - j * fall, V = x - W / 2 + a + w * (j + 0.5); k.block(V, Y, z, w, H, 0.98, '#b3ada1', i); k.box(V, Y + H, z, w, 0.07, 1.02, steel, i); }
      const p = [x - W / 2 + a, Y + T - gap * 0.3], q = [x + W / 2, Y + T - gap * 0.45 - 4 * fall]; for (const e of [-0.42, 0.42]) { k.beam([p[0], p[1], z + e], [q[0], q[1], z + e], 0.07, steel, i); k.beam([q[0] - 0.03, q[1], z + e], [q[0] - 0.03, Y + T - gap - 4 * fall, z + e], 0.06, steel, i); }
      k.solid([p[0], p[1], z + 0.45], [q[0], q[1], z + 0.45], [q[0], q[1], z - 0.45], [p[0], p[1], z - 0.45], '#9db4bd', i);
      for (const f of [0.28, 0.5]) k.box(x + a / 2, Y + T * f, z, b + 0.02, 0.1, 1.04, '#5a6066', i);
    },
    sky(k, x, y, z, W, h, i) {                             // 200+: apartments stepping back floor by floor, silver tile roofs and roof gardens
      const n = 5, tile = '#69727a', R = Math.min(0.9, h * 0.1), part = [0.3, 0.22, 0.19, 0.16, 0.13], cut = W * (W > 1.5 ? 0.115 : 0.08); let Y = y, w = W - 0.1, X = x;
      for (let f = 0; f < n; f++) { const H = (h - R) * part[f], d = 0.98 - f * 0.05, wall = f % 2 ? '#d3c8b6' : '#ece5d6', c = Math.max(1, Math.round(H / 0.8)), l = X - w / 2;
        k.block(X, Y, z, w, H, d, wall, i); if (!f) k.box(x, y, z, W, 0.35, 1.04, '#4a4540', i);
        for (let j = 1; j <= c; j++) { const V = Y + (H / c) * j - 0.09; k.box(X, V, z + d / 2 + 0.02, w * 0.96, 0.05, 0.07, '#5d4a3b', i); }
        for (const q of [0, 0.5, 1]) k.box(l + 0.04 + (w - 0.08) * q, Y, z + d / 2 + 0.02, 0.07, H, 0.07, '#5d4a3b', i);
        Y += H; if (f === n - 1) break;
        const nw = w - cut, r = X + w / 2; k.box(r - cut / 2, Y, z, cut, 0.12, d, '#6f9a55', i);                        // the garden on the step
        k.solid([l - 0.04, Y - 0.1, z + 0.54], [r + 0.04, Y - 0.1, z + 0.54], [r + 0.04, Y + 0.16, z + d / 2 - 0.05], [l - 0.04, Y + 0.16, z + d / 2 - 0.05], tile, i);
        k.solid([r + 0.05, Y - 0.1, z + 0.54], [r + 0.05, Y - 0.1, z - d / 2], [r - 0.1, Y + 0.16, z - d / 2], [r - 0.1, Y + 0.16, z + d / 2 - 0.05], tile, i);
        w = nw; X = l + nw / 2; }
      gable(k, X, Y, z, w + 0.12, 1.02, R, tile, '#d9cdb6', i);
    },
  },

  // other versions of the models, they take turns from day to day
  more: {
    house: [
      (k, x, y, z, W, h, i) => {                           // a quiet garden house: earth walls, paper windows, a wide low roof, a bamboo fence and a pine
        const e = h * 0.5, X = x - 0.1, Z = z - 0.14; k.box(X, y, Z, 0.72, e, 0.56, '#d3b98a', i); for (const q of [-0.36, -0.12, 0.12, 0.36]) k.box(X + q, y, Z + 0.285, 0.03, e, 0.02, WOOD, i); for (const q of [-0.24, 0, 0.24]) lit(k, X + q, y + 0.06, Z + 0.28, 0.17, e * 0.62, 0.015, '#f7f1de', i); k.box(X, y + 0.05, Z + 0.34, 0.74, 0.025, 0.12, WOOD, i); eave(k, X, y + e, Z, 1, 0.84, 0.44, 0.06, h * 0.36, TILE, i);
        for (let q = 0; q < 9; q++) k.box(x - 0.46 + q * 0.1, y, z + 0.47, 0.075, 0.17, 0.025, '#a89a5e', i); pine(k, x + 0.4, y, z + 0.2, 0.75, i); for (const [a, b] of [[-0.2, 0.32], [0, 0.36], [0.18, 0.32]]) k.box(x + a, y, z + b, 0.1, 0.02, 0.07, '#8d9697', i);
      },
      (k, x, y, z, W, h, i) => {                           // a new narrow house in quiet brown: upright slats, one long eave, a maple in a slit of garden
        const w = 0.64, X = x - 0.16; k.box(X, y, z - 0.04, w, h - 0.06, 0.88, '#8b7564', i); eave(k, X, y + h - 0.08, z - 0.04, w + 0.14, 1.04, w * 0.5, 0.3, 0.16, TILE, i); for (let q = 0; q < 8; q++) k.box(X - 0.18 + q * 0.055, y + h * 0.42, z + 0.41, 0.02, h * 0.44, 0.03, '#5d4231', i); lit(k, X, y + h * 0.44, z + 0.402, 0.42, h * 0.4, 0.004, '#f7dfae', i); eave(k, X, y + h * 0.36, z + 0.32, w + 0.06, 0.34, w, 0.12, 0.07, TILE, i); k.box(X + 0.12, y, z + 0.405, 0.26, h * 0.3, 0.015, '#4a3a30', i); k.box(X - 0.17, y, z + 0.44, 0.2, 0.09, 0.07, '#6f8f58', i);
        k.box(x + 0.32, y, z - 0.04, 0.34, 0.02, 0.9, '#7f9a58', i); k.quietTree(x + 0.32, y, z + 0.14, 0.62); rock(k, x + 0.36, y, z + 0.38, 0.06, i);
      },
    ],
    shop: [
      (k, x, y, z, W, h, i) => {                           // an old storehouse: thick white walls over black boards, small shutters, a heavy tiled roof
        const e = h * 0.76, X = x - 0.06; k.box(X, y, z - 0.08, 0.84, e, 0.8, '#f6f3ea', i); k.box(X, y, z - 0.08, 0.87, e * 0.34, 0.83, '#3c4248', i); for (let q = 0; q < 7; q++) k.box(X + (q / 6 - 0.5) * 0.84, y, z - 0.08, 0.018, e * 0.34, 0.85, '#dfe0da', i); for (const q of [-0.2, 0.2]) { k.box(X + q, y + e * 0.56, z + 0.325, 0.15, 0.22, 0.02, '#3c4248', i); for (const t of [-0.11, 0.11]) k.box(X + q + t, y + e * 0.55, z + 0.34, 0.07, 0.24, 0.05, '#f6f3ea', i); }
        k.box(X, y + e - 0.07, z - 0.08, 0.94, 0.07, 0.9, '#e6e2d4', i); pitched(k, X, y + e, z - 0.08, 1.06, 1.04, h - e, TILE, '#f6f3ea', i, true); lit(k, X, y + 0.02, z + 0.34, 0.26, 0.32, 0.02, '#f7dfae', i); k.box(X, y + 0.34, z + 0.4, 0.44, 0.04, 0.14, TILE, i); k.box(X, y + 0.22, z + 0.37, 0.3, 0.12, 0.012, k.pick(['#2f4f7a', '#7a2f4f', '#4f6a4a']), i); bamboo(k, x + 0.44, y, z + 0.3, 0.1, 0.3, 3, 0.9, i);
      },
      (k, x, y, z, W, h, i) => {                           // a public bath: a curved gable over the door, blue curtain, a tall chimney
        const e = Math.min(0.75, h * 0.42), Z = z - 0.12; k.box(x - 0.02, y, Z, 0.98, e, 0.74, '#efe6d2', i); for (let q = 0; q <= 5; q++) k.box(x - 0.02 + (q / 5 - 0.5) * 0.96, y, Z + 0.375, 0.03, e, 0.02, WOOD, i); lit(k, x - 0.02, y + e * 0.55, Z + 0.372, 0.86, e * 0.3, 0.01, '#fbeecb', i); eave(k, x - 0.02, y + e, Z, 1.08, 0.94, 0.6, 0.1, 0.34, TILE, i); k.box(x - 0.02, y + e + 0.2, Z - 0.1, 0.4, 0.2, 0.3, '#efe6d2', i); eave(k, x - 0.02, y + e + 0.36, Z - 0.1, 0.52, 0.42, 0.34, 0.05, 0.12, TILE, i);
        const N = 8, f = (t) => 0.13 * (0.5 + 0.5 * Math.cos(t * 3.1416)) - 0.02; for (let n = 0; n < N; n++) { const a = -1 + (2 * n) / N, b = -1 + (2 * (n + 1)) / N; k.solid([x + a * 0.34, y + 0.4 + f(a), z + 0.52], [x + b * 0.34, y + 0.4 + f(b), z + 0.52], [x + b * 0.34, y + 0.44 + f(b), z + 0.2], [x + a * 0.34, y + 0.44 + f(a), z + 0.2], TILE, i); } for (const q of [-0.24, 0.24]) k.box(x + q, y, z + 0.46, 0.04, 0.4, 0.04, WOOD, i); k.box(x, y + 0.2, z + 0.44, 0.4, 0.17, 0.012, '#2f5fa0', i);
        tank(k, x + 0.32, y, Z - 0.24, 0.07, h - 0.05, '#b98a72', i); k.box(x + 0.32, y + h - 0.2, Z - 0.24, 0.17, 0.05, 0.17, '#e9e2d4', i);
      },
    ],
    office: [
      (k, x, y, z, W, h, i) => {                           // flats as the city rules ask: brown tiles, deep eaves, balconies behind slats
        const n = Math.max(4, Math.round((h - 0.2) / 0.42)), H = h - 0.2, s = H / n; flats(k, x, y, z - 0.04, 0.94, H, 0.8, i, { wall: k.pick(['#a58a72', '#97806e', '#b39a80']), glass: '#5f7078', n, rail: '#6b5242', out: 0.12 }); for (const q of [-0.2, 0.28]) k.box(x + q, y + s, z + 0.45, 0.16, H - s, 0.03, '#8a6a4e', i); for (const f of [1, n]) eave(k, x, y + f * s - 0.03, z - 0.02, 1.1, 1.04, 0.9, 0.8, 0.13, TILE, i); lit(k, x, y + 0.04, z - 0.03, 0.8, s * 0.6, 0.81, '#f7dfae', i);
      },
      (k, x, y, z, W, h, i) => {                           // an inn of wood and paper windows: every floor with its own eave, a garden on the top floor
        const n = Math.max(3, Math.round((h - 0.35) / 0.62)), s = (h - 0.35) / n; for (let f = 0; f < n; f++) { const w = 0.94 - f * 0.05, d = 0.84 - f * 0.04, Y = y + f * s; k.box(x, Y, z - 0.04, w, s, d, f ? '#e6d8b8' : '#6b4d3a', i); lit(k, x, Y + s * 0.24, z - 0.04, w * 0.9, s * 0.42, d + 0.012, '#f7ecd0', i); const m = 9; for (let q = 0; q <= m; q++) k.box(x + (q / m - 0.5) * w * 0.92, Y + s * 0.18, z - 0.04, 0.022, s * 0.56, d + 0.03, WOOD, i); k.box(x, Y + s * 0.14, z - 0.02, w + 0.04, 0.03, d + 0.1, WOOD, i); eave(k, x, Y + s - 0.07, z - 0.02, w + 0.2, d + 0.24, w * 0.86, d * 0.86, 0.14, TILE, i); } eave(k, x, y + h - 0.32, z - 0.04, 0.94, 0.9, 0.5, 0.08, 0.32, TILE, i); lantern(k, x + 0.4, y + 0.2, z + 0.46, i);
      },
    ],
    round: [
      (k, x, y, z, W, h, i) => row(x, W, 2, (X, w, q) => {   // 25+: a school of the 1930s: scratched brick, tall round-headed windows, a clock tower with a copper roof
        const H = h * 0.8, a = w - 0.06, c = '#b07a5a'; k.box(X, y, z, a, H, 0.88, c, i); k.box(X, y, z, a + 0.04, 0.34, 0.94, '#cfc6b4', i); const n = Math.max(3, Math.round(a / 0.26)), m = Math.max(3, Math.round((H - 0.4) / 0.55)); sash(k, X, y + 0.36, z, a, H - 0.42, 0.88, n, m, '#56707a', i, '#d9cfba'); for (let f = 1; f < m; f++) k.box(X, y + 0.36 + (f * (H - 0.42)) / m, z, a + 0.03, 0.035, 0.92, '#d9cfba', i); k.box(X, y + H - 0.05, z, a + 0.08, 0.07, 0.98, '#d9cfba', i); eave(k, X, y + H, z, a + 0.06, 0.94, a * 0.6, 0.2, 0.26, '#5f8f82', i);
        const T = X + a * 0.2, e = h - H + 0.1; k.box(T, y, z + 0.2, 0.4, h - 0.1, 0.56, c, i); for (const s of [-0.17, 0.17]) k.box(T + s, y, z + 0.47, 0.05, h - 0.1, 0.05, '#d9cfba', i); k.rounded(T, y + h - 0.44, z + 0.485, 0.002, 0.1, 0.1, () => 1, '#fbf7ea', i, 1, 12); lit(k, T, y + h - 0.44, z + 0.485, 0.17, 0.17, 0.012, '#fff6dc', i); k.box(T, y + h - 0.1, z + 0.2, 0.46, 0.05, 0.62, '#d9cfba', i); eave(k, T, y + h - 0.07, z + 0.2, 0.46, 0.62, 0.06, 0.06, 0.4, '#5f8f82', i); k.box(T, y, z + 0.49, 0.18, 0.28, 0.03, '#4a3a30', i);
      }),
    ],
    twin: [
      (k, x, y, z, W, h, i) => {                           // 50+: two blocks of a research campus: a frame of timber and grey glass, stairs in a glass hall between them
        const w = Math.max(0.4, W * 0.4), o = W / 2 - w / 2 - 0.01, g = W - 2 * w; k.block(x, y, z - 0.12, g + 0.02, h * 0.82, 0.5, '#b7c9cc', i); for (let f = 1; f < 8; f++) k.beam([x - g / 2, y + (h * 0.8 * f) / 8, z + 0.15], [x + g / 2, y + (h * 0.8 * (f + 0.6)) / 8, z + 0.15], 0.04, '#6b5242', i);
        for (const s of [-1, 1]) { const X = x + s * o, H = s > 0 ? h - 0.2 : h * 0.88, n = Math.max(2, Math.round(w / 0.3)); k.block(X, y, z, w, H, 0.86, '#93a3a8', i); piers(k, X, y, z, w, H, 0.86, n, '#a07850', i, 0.05); slabs(k, X, y, z, w, H, 0.86, Math.round(H / 0.9), '#6b5242', i, 0.07, 0.1); eave(k, X, y + H, z, w + 0.24, 1.1, w * 0.7, 0.6, 0.16, TILE, i); k.box(X, y, z, w + 0.02, 0.36, 0.9, '#cfc6b4', i); lit(k, X, y + 0.05, z, w * 0.8, 0.22, 0.92, '#f7dfae', i); } k.mast(x + o, y + h - 0.05, z, 0.3, i);
      },
    ],
    cocoon: [
      (k, x, y, z, W, h, i) => {                           // 100+: a big hotel that hides its height: stone foot, three set-back parts, each with its own tiled eave
        const w = Math.min(W, 2.7), P = [[1, 0.34], [0.86, 0.36], [0.7, 0.3]], H = h - 0.5; let Y = y; P.forEach(([t, q], f) => { const a = w * t, d = 1.02 * (1 - f * 0.1), e = H * q; k.block(x, Y, z, a, e, d, ['#b9a68e', '#c9b89e', '#d9cbb2'][f], i); piers(k, x, Y, z, a, e, d, Math.max(3, Math.round(a / 0.34)), '#7a5a44', i, 0.04); if (!f) { k.box(x, Y, z, a + 0.03, 0.5, d + 0.05, '#7d8486', i); lit(k, x, Y + 0.1, z, a * 0.84, 0.28, d + 0.07, '#f7dfae', i); } Y += e; eave(k, x, Y - 0.03, z, a + 0.24, d + 0.2, a * 0.8, d * 0.74, 0.18, TILE, i); if (f < 2) for (const s of [-0.46, -0.3, 0.3, 0.46]) k.box(x + s * a, Y + 0.05, z + d * 0.42, 0.13, 0.12, 0.12, '#6f8f58', i); }); eave(k, x, Y + 0.1, z, w * 0.56, 0.76, w * 0.24, 0.1, 0.36, TILE, i); k.box(x, Y - 0.02, z, w * 0.46, 0.2, 0.6, '#e6d8b8', i); k.beacon(x, y + h, z);
      },
    ],
    garden: [
      (k, x, y, z, W, h, i) => {                           // a dry garden: raked sand like water, stones in moss, an earth wall behind
        k.box(x, y, z + 0.04, 1.04, 0.03, 0.96, '#e6e2d6', i); for (let q = 0; q < 9; q++) k.box(x, y + 0.03, z - 0.36 + q * 0.1, 1, 0.006, 0.02, '#cfcabc', i); for (const [a, b, r] of [[-0.26, -0.08, 0.13], [0.2, 0.16, 0.1], [0.3, -0.2, 0.08]]) { k.rounded(x + a, y + 0.02, z + b, 0.03, r + 0.12, r + 0.09, () => 1, '#d9d4c6', i, 1, 14); k.rounded(x + a, y + 0.04, z + b, 0.025, r + 0.05, r + 0.03, () => 1, '#6f8f4a', i, 1, 12); rock(k, x + a, y + 0.05, z + b, r, i, '#6f787a'); rock(k, x + a + r * 0.9, y + 0.05, z + b + 0.03, r * 0.5, i, '#828b8c'); }
        k.box(x, y, z - 0.48, 1.04, 0.24, 0.06, '#c9a878', i); eave(k, x, y + 0.23, z - 0.48, 1.08, 0.18, 1.04, 0.02, 0.07, TILE, i); k.quietTree(x + 0.4, y, z - 0.42, 0.7);
      },
      (k, x, y, z, W, h, i) => {                           // a bamboo grove with a path between low fences
        k.box(x, y, z, 1.06, 0.02, 1.06, '#7f9a58', i); path(k, x, y, z, 0.26, 1.06, i, '#d9cfb6'); bamboo(k, x - 0.36, y, z, 0.28, 0.92, 9, 1.5, i); bamboo(k, x + 0.36, y, z, 0.28, 0.92, 9, 1.5, i); for (const s of [-0.17, 0.17]) for (let q = 0; q < 8; q++) k.box(x + s, y, z - 0.45 + q * 0.13, 0.02, 0.16, 0.1, '#b0a066', i);
      },
    ],
    pond: [
      (k, x, y, z, W, h, i) => {                           // a stroll garden: a pond with an arched stone bridge, a lantern, a pine and clipped bushes
        k.lawn(x, y, z, 1.1, 1.1, i); k.pond(x, y, z + 0.04, 0.46, 0.32, i); const A = (t) => [x - 0.34 + t * 0.68, y + 0.05 + Math.sin(t * 3.1416) * 0.14]; for (let q = 0; q < 7; q++) { const [a, b] = A(q / 7), [c, d] = A((q + 1) / 7); for (const [e, t] of [[0, 0]]) k.beam([a, b, z + 0.14], [c, d, z + 0.14], 0.07, '#c3c6c0', i); } for (const [a, b, r] of [[-0.42, 0.34, 0.13], [-0.26, 0.42, 0.1], [0.4, 0.4, 0.14], [0.14, -0.38, 0.12]]) k.rounded(x + a, y, z + b, r * 1.2, r, r, (t) => Math.sqrt(1 - t * t * 0.92), '#5f8f4a', i, 3, 9);
        pine(k, x - 0.34, y, z - 0.36, 1, i); k.quietTree(x + 0.42, y, z - 0.34, 0.8); k.box(x + 0.22, y, z - 0.32, 0.035, 0.18, 0.035, '#a9afae', i); lit(k, x + 0.22, y + 0.18, z - 0.32, 0.07, 0.06, 0.07, '#f7dfae', i); eave(k, x + 0.22, y + 0.2, z - 0.32, 0.16, 0.16, 0.03, 0.03, 0.07, '#8d9697', i); for (const [a, b] of [[-0.16, 0.02], [0.1, -0.08], [0.24, 0]]) rock(k, x + a, y, z + b, 0.05, i);
      },
    ],
    tree: [
      null,
      (k, x, y, z, W, h, i) => { k.box(x, y, z, 1, 0.03, 1, '#86a05a', i); pine(k, x, y, z, 1.35, i); for (const [a, b, r] of [[0.3, 0.26, 0.09], [0.38, 0.14, 0.06]]) rock(k, x + a, y + 0.03, z + b, r, i); },
      (k, x, y, z, W, h, i) => { k.lawn(x, y, z, 1, 1, i); willow(k, x, y, z, 0.4, 1.4, i, '#f0c3d3'); },   // a weeping cherry
    ],
    meadow: [
      (k, x, y, z, W, h, i) => {                           // the river bank: water with stepping stones, one of them a turtle, cherry trees and benches
        k.lawn(x, y, z, W + 0.06, 1.1, i); const a = W / 2 + 0.03, t = y + 0.03; k.pool([x - a, t, z + 0.32], [x + a, t, z + 0.32], [x + a, t, z - 0.14], [x - a, t, z - 0.14], '#ffffff', i); k.box(x, y, z + 0.35, W + 0.06, 0.05, 0.06, '#c3c6c0', i); k.box(x, y, z - 0.17, W + 0.06, 0.05, 0.06, '#c3c6c0', i); for (let q = 0; q < 5; q++) k.box(x - W * 0.12 + (q % 2) * 0.06, y, z - 0.08 + q * 0.09, 0.13, 0.065, 0.06, '#aab0ae', i); k.rounded(x + W * 0.14, y + 0.02, z + 0.1, 0.09, 0.12, 0.09, (q) => Math.sqrt(1 - q * q * 0.9), '#8d9697', i, 2, 8); k.box(x + W * 0.14 + 0.13, y + 0.02, z + 0.1, 0.06, 0.05, 0.05, '#8d9697', i);
        row(x, W, 0.75, (X, w, q) => { if (q % 3 === 2) willow(k, X, y, z - 0.38, 0.22, 1, i, '#9ab86a'); else tree(k, X, y, z - 0.38, 0.26, 0.95, 'round', q % 3 ? '#f0c3d3' : '#7fa850', i, 0.35); if (q % 2) k.bench(X - 0.3, y, z - 0.3, i); }); path(k, x, y, z + 0.46, W + 0.06, 0.12, i, '#d9cfb6');
      },
    ],
    corner: [
      (k, x, y, z) => { k.box(x, y, z, 1.2, 0.02, 1.2, '#86a05a'); path(k, x, y, z + 0.2, 0.2, 0.8, undefined, '#d9cfb6'); k.box(x, y, z - 0.12, 0.34, 0.12, 0.3, '#aab0ae'); k.box(x, y + 0.12, z - 0.14, 0.26, 0.24, 0.2, '#8a6a4e'); lit(k, x, y + 0.14, z - 0.06, 0.18, 0.17, 0.06, '#f7dfae'); k.box(x, y + 0.14, z - 0.02, 0.06, 0.12, 0.04, '#aab0ae'); k.box(x, y + 0.17, z + 0.004, 0.06, 0.04, 0.01, '#c8352b'); eave(k, x, y + 0.35, z - 0.12, 0.44, 0.4, 0.2, 0.04, 0.14, TILE); for (const s of [-0.26, 0.26]) k.box(x + s, y, z + 0.06, 0.05, 0.16, 0.05, '#aab0ae'); bamboo(k, x + 0.42, y, z - 0.3, 0.2, 0.4, 5, 1.3); k.quietTree(x - 0.4, y, z - 0.34, 0.9); },   // a street shrine for a small stone saint
      null,
      (k, x, y, z) => { k.box(x, y, z, 1.2, 0.02, 1.2, '#7f9a58'); bamboo(k, x, y, z - 0.1, 0.9, 0.7, 14, 1.45); },
    ],
  },
  kerb: {                                                  // willows, maples and pines, low wooden lamps with paper windows
    light: '#ffe2b0', skip: [21, 19.7],
    lamp(k, x, y, z) { k.box(x, y, z, 0.05, 0.34, 0.05, WOOD); k.box(x, y + 0.34, z, 0.13, 0.02, 0.13, WOOD); lit(k, x, y + 0.36, z, 0.1, 0.17, 0.1, '#fdebc4'); eave(k, x, y + 0.52, z, 0.2, 0.2, 0.04, 0.04, 0.08, TILE); },
    tree(k, x, y, z, s = 1) { const r = k.rnd(); if (r < 0.3) willow(k, x, y, z, 0.18 * s, 0.95 * s, undefined, '#9ab86a'); else if (r < 0.55) k.quietTree(x, y, z, 0.75 * s); else if (r < 0.7) tree(k, x, y, z, 0.2 * s, 0.8 * s, 'round', '#f0c3d3', undefined, 0.35); else tree(k, x, y, z, 0.17 * s, 0.85 * s, 'round', '#6d9a4a', undefined, 0.4); },
    quay: [(k, x, y, z) => { k.bench(x - 0.2, y, z); parasol(k, x + 0.3, y, z, '#c8352b', undefined, 0.22); }, (k, x, y, z) => { for (const [a, r] of [[-0.35, 0.14], [0, 0.18], [0.35, 0.12]]) k.rounded(x + a, y, z, r * 1.2, r, r, (t) => Math.sqrt(1 - t * t * 0.92), '#5f8f4a', undefined, 3, 9); }, (k, x, y, z) => bamboo(k, x, y, z, 0.9, 0.4, 9, 1.2)],
  },
  terrain: [['hill', -12, -7, 12, 6], ['hill', 13, -7, 10, 4.5]],
  block: { size: [-37, 37, -21, 33] },
  tells: {     // what each model and its other versions are, for the person who walks past
    tree: ['Maple tree', null, null, 'A weeping cherry'],
    meadow: [null, 'The river bank|Water with stepping stones, one of them a turtle, cherry trees and benches'],
    house: ['Machiya house|Lattice front, low plaster upper floor, two tile roofs', 'A quiet garden house|Earth walls, paper windows, a wide low roof, a bamboo fence and a pine', 'A new narrow house in quiet brown|Upright slats, one long eave, a maple in a slit of garden'],
    garden: [null, 'A dry garden|Raked sand like water, stones in moss, an earth wall behind', 'A bamboo grove with a path between low fences'],
    shop: ['Teahouse|Wooden floors with balconies, lanterns and a hanging sign', 'An old storehouse|Thick white walls over black boards, small shutters, a heavy tiled roof', 'A public bath|A curved gable over the door, blue curtain, a tall chimney'],
    pond: [null, 'A stroll garden|A pond with an arched stone bridge, a lantern, a pine and clipped bushes'],
    office: ['Timber tower|Posts all the way up, a tile skirt every few floors', 'Flats as the city rules ask|Brown tiles, deep eaves, balconies behind slats', 'An inn of wood and paper windows|Every floor with its own eave, a garden on the top floor'],
    round: ['Brick bank|Red brick bank, stone bands, slate mansard roof, like the old banks on Sanjo street', 'A school of the 1930s|Scratched brick, tall round-headed windows, a clock tower with a copper roof'],
    twin: ['Lattice hotel|Hotel of two wings behind timber lattice, a glass hall between them', 'Two blocks of a research campus|A frame of timber and grey glass, stairs in a glass hall between them'],
    cocoon: ['Station block|Glass and steel cubes with a terrace of steps, after the station quarter', 'A big hotel that hides its height|Stone foot, three set-back parts, each with its own tiled eave'],
    sky: ['Terrace flats|Apartments stepping back floor by floor, silver tile roofs and roof gardens'],
  },
  secrets: [   // stories about the city, for the person who walks there
    { kind: 'plaque', sign: 'Kinkaku-ji', title: 'The golden house that burned', text: 'In 1950 a young monk set the Golden Pavilion on fire, and it burned to the ground. The one that stands today is from 1955. Its two upper floors are covered in pure gold leaf.', link: 'https://en.wikipedia.org/wiki/Kinkaku-ji' },
    { kind: 'lantern', sign: 'Fushimi Inari', title: 'Ten thousand gates', text: 'About 10,000 orange gates stand at Fushimi Inari, each one given by a Japanese business. The stone foxes you meet are the messengers of Inari, who looks after rice and trade.', link: 'https://en.wikipedia.org/wiki/Fushimi_Inari-taisha' },
    { kind: 'lantern', sign: 'Gion Matsuri', title: 'A festival older than most cities', text: 'In 869, during a plague, prayers were ordered in Kyoto. That was the start of Gion Matsuri, which now fills all of July. On the 17th, people pull giant floats through the streets with ropes.', link: 'https://en.wikipedia.org/wiki/Gion_Matsuri' },
    { kind: 'lantern', sign: 'Daimonji', title: 'Fires on the mountains', text: 'On 16 August five giant fires burn on the mountains around Kyoto. They light the way home for the spirits of the family. The most famous one has the shape of 大, which means large.', link: 'https://en.wikipedia.org/wiki/Gozan_no_Okuribi' },
    { kind: 'gem', sign: 'Tō-ji', title: 'The tallest wooden tower', text: 'The pagoda of Tō-ji is 54.8 metres high, the tallest wooden tower in Japan. The temple was founded in 796, and there is a flea market on the 21st of each month.', link: 'https://en.wikipedia.org/wiki/T%C5%8D-ji' },
    { kind: 'gem', sign: 'Kiyomizu-dera', title: 'To jump off the stage', text: 'There is not one nail in the great wooden stage of Kiyomizu-dera, 13 metres up. In Japan, to jump off the stage at Kiyomizu means to dare something big.', link: 'https://en.wikipedia.org/wiki/Kiyomizu-dera' },
    { kind: 'plaque', sign: 'Heian-kyō', title: 'A thousand years a capital', text: 'Kyoto became the seat of the emperor in 794, and stayed the capital until 1868. The name itself means capital city.', link: 'https://en.wikipedia.org/wiki/Kyoto' },
    { kind: 'plaque', sign: 'Nijō Castle', title: 'The floor that sings', text: 'Walk through the halls of Nijō Castle, the Kyoto home of the Tokugawa shōguns, and the floor chirps like a bird under your feet. The castle was completed in 1626.', link: 'https://en.wikipedia.org/wiki/Nij%C5%8D_Castle' },
    { kind: 'lantern', sign: 'Geiko', title: 'People of art', text: 'The word geisha means a person of art. In Kyoto they are called geiko, and those who still learn dance and music are maiko. The first geisha, before 1751, were men.', link: 'https://en.wikipedia.org/wiki/Geisha' },
    { kind: 'gem', sign: 'Genji', title: 'A novel by a lady at court', text: 'Murasaki Shikibu, a lady at the court in Kyoto, wrote The Tale of Genji early in the 11th century. Many call it the first novel in the world.', link: 'https://en.wikipedia.org/wiki/The_Tale_of_Genji' },
    { kind: 'shop', sign: 'Nishiki Market', title: 'The kitchen of Kyoto', text: 'People call Nishiki Market the kitchen of Kyoto. About 130 shops stand along 400 metres, and fish was sold here as early as 782.', link: 'https://en.wikipedia.org/wiki/Nishiki_Market' },
    { kind: 'gem', sign: 'Ryōan-ji', title: 'The stone you cannot see', text: 'Fifteen stones lie in the garden of Ryōan-ji. Sit down on the veranda and count them: at least one is always hidden behind another.', link: 'https://en.wikipedia.org/wiki/Ry%C5%8Dan-ji' },
  ],
  places: [{ name: 'Kyoto Tower', is: 'White tower from 1964, 131 metres high, made to look like a candle', at: [27.6, 21.9, -8] }, { name: 'To-ji Temple', is: 'Founded in 796, with the tallest wooden tower in Japan, 54.8 metres', at: [-27.6, 15.9, 4.5] }, { name: 'Kinkaku-ji', is: 'The Golden Pavilion, its two upper floors are covered in gold leaf', at: [26.7, 6.1, 2.6] }, { name: 'Fushimi Inari Shrine', is: 'About 10,000 orange gates lead up the hill of the god of rice and trade', at: [-27.8, 5.1, -8.5], find: 'Fushimi Inari Taisha, Kyoto' }, { name: 'Togetsukyo Bridge', is: 'Bridge in Arashiyama, known for cherry blossoms and autumn leaves', at: [21, 1.7, 24.5] }],   // each gets a small pin that opens Google Maps
  landmarks(k) {
    const { THREE, add, slab, std, box, block, beam, beacon, parkMat, onMode, rnd } = k, river = k.water(new THREE.MeshBasicMaterial(), { flow: [1.1, 0], scale: 1.6 });
    add(slab(8.4, 11.5, 3.6, 0.05), parkMat, -27.6, 0, 4.5); add(slab(8.6, 11, 3, 0.05), parkMat, 27.6, 0, 5); onMode((mode, c) => river.color.set(c.river));
    // temples are lit from below in the evening
    const lamps = [[-25.2, 3, 10], [-29.6, 2, 9.6], [26.7, 1.6, 7.4], [-27.8, 3, -0.4]].map((q) => { const o = new THREE.PointLight('#ffb066', 0, 13, 1); o.position.set(...q); k.scene.add(o); return o; }); onMode((mode) => lamps.forEach((o) => (o.intensity = mode === 'night' ? 9 : 0)));
    // To-ji: five roofs, about a quarter of the height is the finial
    { const X = -27.6, Z = 4.5, s = 2.15; box(X, 0.05, Z, 5, 0.35, 5, '#b9b2a2');
      for (let f = 0; f < 5; f++) { const q = 1 - f * 0.065, Y = 0.4 + f * s, w = 2.7 * q; box(X, Y, Z, w, s, w, WOOD);
        for (const a of [-1, 1]) for (const e of [-1, 0, 1]) { box(X + e * w * 0.31, Y + 0.35, Z + a * w * 0.5, w * 0.2, s * 0.36, 0.06, e ? '#f1e8d6' : '#8a3b27'); box(X + a * w * 0.5, Y + 0.35, Z + e * w * 0.31, 0.06, s * 0.36, w * 0.2, e ? '#f1e8d6' : '#8a3b27'); }
        if (f) box(X, Y + 0.22, Z, w + 0.7, 0.08, w + 0.7, '#7d5a3e'); box(X, Y + s - 0.72, Z, w + 0.8, 0.2, w + 0.8, '#7d5a3e');
        const l = f === 4; eave(k, X, Y + s - 0.5, Z, 5 * q, 5 * q, l ? 0.2 : w, l ? 0.2 : w, l ? 1.3 : 0.75, TILE, -1, 0.24); }
      finial(k, X, 0.4 + 5 * s + 0.7, Z, 3.7, 0.75); }
    // Kyoto Tower: 31 m building, white candle, deck at 100 m, tip at 131 m
    const white = std({ color: '#f7f5f0', emissive: '#ffe8d6' }), red = std({ color: '#e8472c', emissive: '#e8472c' }), glass = std({ color: '#3a4c5c', emissive: '#ffd58a' });
    onMode((mode) => { const n = mode === 'night'; white.emissiveIntensity = n ? 0.42 : 0.14; red.emissiveIntensity = n ? 0.5 : 0; glass.emissiveIntensity = n ? 1 : 0; });
    { const X = 27.6, Z = -8, turned = (m, ...p) => { const o = add(new THREE.LatheGeometry(p.reverse().map((v) => new THREE.Vector2(...v)), 36), m, X, 0, Z); o.castShadow = true; };
      block(X, 0, Z, 6.6, 4.4, 5.2, '#e9e4d8', -1); box(X, 4.4, Z, 6.8, 0.18, 5.4, '#cfc8b8'); box(X, 1, Z, 6.75, 0.16, 5.35, '#c8b79a');
      turned(white, [0, 5.5], [2.1, 5.5], [2.2, 5.3], [2.2, 5.15], [1.9, 5.1], [1.9, 4.5]); turned(glass, [2.05, 5.1], [2.05, 4.6]);
      turned(white, [0.62, 15.6], [0.5, 14.5], [0.47, 11], [0.55, 8], [0.75, 6.2], [1.05, 5.4]);
      turned(white, [1.35, 16.3], [1.25, 16], [0.62, 15.5]); turned(glass, [1.42, 16.75], [1.38, 16.3]); turned(red, [0.95, 17.25], [1.55, 17], [1.55, 16.75], [1.42, 16.7]);
      turned(white, [0.72, 17.9], [0.85, 17.75], [0.8, 17.2]); turned(red, [0.4, 18.3], [0.75, 18.1], [0.72, 17.85]); turned(white, [0.2, 19.6], [0.32, 19.4], [0.36, 18.2]); turned(red, [0, 21.6], [0.09, 21.5], [0.14, 19.5]); beacon(X, 21.7, Z); }
    // Golden Pavilion on its mirror pond: plain wood and plaster below, two gold floors above
    { add(slab(7.4, 9.4, 2.4, 0.07), river, 27.7, 0, 5.4); const X = 26.7, Z = 2.6, P = '#f1e8d6', D = '#4a3325', post = (w, d, y, h, c, n = 4) => { for (let q = 0; q <= n; q++) for (const s of [-1, 1]) { const u = q / n - 0.5; box(X + u * w, y, Z + s * d / 2, 0.09, h, 0.09, c); box(X + s * w / 2, y, Z + u * d, 0.09, h, 0.09, c); } };
      box(X, 0, Z, 4.5, 0.3, 3.9, '#a39a88'); box(X, 0.3, Z, 3.1, 1.15, 2.5, P); box(X, 0.3, Z + 0.02, 3.12, 0.5, 2.5, '#8d6243'); post(3.8, 3.2, 0.3, 1.15, D);
      box(X, 1.4, Z, 4.3, 0.12, 3.7, D); post(4.2, 3.6, 1.5, 0.3, GOLD, 6); box(X, 1.8, Z, 4.25, 0.05, 3.65, GOLD); block(X, 1.52, Z, 3.2, 1.1, 2.6, GOLD, -1); post(3.8, 3.2, 1.5, 1.1, GOLD);
      eave(k, X, 2.6, Z, 5, 4.4, 2.4, 2.2, 0.75, BARK, -1, 0.22);
      box(X, 3.15, Z, 2.8, 0.1, 2.6, GOLD); post(2.7, 2.5, 3.2, 0.25, GOLD, 5); block(X, 3.2, Z, 2.1, 0.95, 1.95, GOLD, -1); eave(k, X, 4.1, Z, 3.5, 3.3, 0.15, 0.15, 0.9, BARK, -1, 0.2); phoenix(k, X, 4.95, Z, 0.85);
      for (const [a, b, s] of [[25.2, 7.6, 0.5], [29.6, 8.3, 0.7], [27.6, 9.2, 0.35]]) { box(a, 0.05, b, s, 0.14, s * 0.7, '#8f897c'); k.greenTree(a, 0.12, b, s * 1.1); } }
    // Fushimi Inari: a wooded hill with a path of gates to the top
    { const X = -27.8, Z = -8.5, top = 3.2, hill = add(new THREE.SphereGeometry(1, 28, 14, 0, 6.284, 0, 1.571), parkMat, X, 0, Z); hill.scale.set(4.3, top, 6); hill.castShadow = true;
      const at = (t) => { const x = Math.sin(t * 5) * 0.9, z = 5.6 - t * 5.4; return [X + x, top * Math.sqrt(Math.max(0, 1 - (x / 4.3) ** 2 - (z / 6) ** 2)), Z + z]; };
      for (let j = 0; j < 17; j++) { const [x, y, z] = at(j / 16); torii(k, x, y - 0.1, z, 1.35, 1.5); } torii(k, X, 0, Z + 6.6, 3.1, 3.2);
      const [x, y, z] = at(1.12); block(x, y - 0.2, z, 1.5, 1, 1.1, '#d8452c', -1); eave(k, x, y + 0.8, z, 2.3, 1.9, 1, 0.1, 0.8, TILE, -1, 0.12);
      for (let j = 0; j < 46; j++) { const a = rnd() * 6.283, q = 0.42 + rnd() * 0.55, dx = Math.cos(a) * 4.1 * q, dz = Math.sin(a) * 5.7 * q; if (Math.abs(dx) < 1.7 && dz > -1) continue; (j % 3 ? k.greenTree : k.quietTree)(X + dx, top * Math.sqrt(Math.max(0, 1 - (dx / 4.3) ** 2 - (dz / 6) ** 2)) - 0.1, Z + dz, 1 + rnd() * 0.7); } }
    // the river in front, with a long low timber bridge as at Arashiyama
    { add(new THREE.PlaneGeometry(400, 9).rotateX(-Math.PI / 2), river, 0, -1.12, 25); for (const z of [20.3, 29.7]) box(0, -1.2, z, 400, 0.3, 0.5, '#a39a88');
      const X = 21, H = (z) => 0.05 + 0.55 * Math.sin((Math.PI * (z - 17)) / 15); for (let j = 0; j < 15; j++) { const z = 17 + j; for (const s of [-0.75, 0, 0.75]) beam([X + s, H(z), z], [X + s, H(z + 1), z + 1], 0.78, '#8b8378'); for (const s of [-1.15, 1.15]) { beam([X + s, H(z) + 0.75, z], [X + s, H(z + 1) + 0.75, z + 1], 0.12, '#8a5a3c'); beam([X + s, H(z), z], [X + s, H(z) + 0.75, z], 0.1, '#8a5a3c'); if (z > 20 && z < 30) beam([X + s * 0.8, -1.2, z], [X + s * 0.8, H(z), z], 0.16, '#6b4a35'); } } }
    // low town around the centre
    for (let j = 0; j < 230; j++) { const a = rnd() * 6.283, r = 1.12 + rnd() * 1.5, x = Math.cos(a) * 42 * r, z = Math.sin(a) * 27 * r, w = 1.6 + rnd() * 1.6; if (!k.inside(x, z, 2) || (z > 17 && z < 32) || (x < 4 && z < -17 && z > -40)) continue; box(x, -1.2, z, w, 0.6, 1.5, k.pick(['#e3d3b0', '#cda77c', '#7a5439'])); gable(k, x, -0.6, z, w * 1.1, 1.9, 0.6, k.pick(['#4c545b', '#5b636a']), '#e3d3b0', -1); }
  },
  trees({ rnd, quietTree, greenTree }) {
    for (let i = 0; i < 34; i++) { const a = rnd() * 6.283, q = 0.86 + rnd() * 0.14; (i % 3 ? quietTree : greenTree)(-27.6 + Math.cos(a) * 3.9 * q, 0.05, 4.5 + Math.sin(a) * 5.3 * q, 0.9 + rnd() * 0.6); }
    for (let i = 0; i < 22; i++) { const t = rnd(); (i % 2 ? quietTree : greenTree)(i % 3 ? 31.5 : 24.4 + t * 6.5, 0.05, i % 3 ? 0.4 + t * 9 : 0.1, 0.9 + rnd() * 0.6); }
    for (let i = 0; i < 90; i++) { const x = -60 + rnd() * 120; if (Math.abs(x - 21) > 2.4) (rnd() < 0.5 ? quietTree : greenTree)(x, -1.2, 31 + rnd() * 3, 1 + rnd() * 0.9); }
    for (let i = 0; i < 110; i++) { const a = rnd() * 6.283, r = 1.1 + rnd() * 1.3, z = Math.sin(a) * 27 * r; const x = Math.cos(a) * 42 * r, s = 1.1 + rnd(); if (z < 17 && !(x < 4 && z < -17 && z > -40)) greenTree(x, -1.2, z, s); }
  },
  backdrop({ THREE, far, onMode, canvas }) {               // hills on three sides, and 大 burning on the eastern one
    const g = new THREE.Group(), N = 360, rings = []; far.add(g);
    const bump = (a, c, w) => Math.exp(-(((a - c) / w) ** 2)), south = (a) => 0.35 + 0.65 * Math.min(1, (1 + Math.cos(a)) * 0.9);
    for (const [R, key, f] of [[600, 'far', (a) => (34 + 9 * Math.sin(a * 7 + 1) + 5 * Math.sin(a * 17) + 1.6 * Math.sin(a * 53)) * south(a) + 26 * bump(a, 0.34, 0.12)], [520, 'near', (a) => (17 + 6 * Math.sin(a * 9 + 2) + 3 * Math.sin(a * 23) + 1.1 * Math.sin(a * 71)) * south(a) + 36 * bump(a, 0.03, 0.085) + 14 * bump(a, -0.06, 0.06) + 17 * bump(a, 0.14, 0.07)]]) {
      const p = [], ix = []; for (let j = 0; j <= N; j++) { const a = (j / N) * 6.28319 - 3.14159, h = f(a); for (const y of [-1.5, h * 0.6, h]) p.push(Math.sin(a) * R, y, -Math.cos(a) * R); if (j < N) for (const q of [0, 1]) { const b = j * 3 + q; ix.push(b, b + 3, b + 4, b, b + 4, b + 1); } }
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(p.length), 3)); geo.setIndex(ix);
      g.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide }))); rings.push([geo, key]); }
    const strokes = [[[52, 104], [204, 92]], [[132, 30], [128, 110], [96, 170], [34, 226]], [[130, 100], [160, 160], [222, 220]]];
    const sheet = (fire) => canvas(256, 256, (c) => { c.lineCap = c.lineJoin = 'round';
      if (!fire) { c.strokeStyle = '#fff'; c.lineWidth = 15; for (const s of strokes) { c.beginPath(); s.forEach((q, j) => (j ? c.lineTo(...q) : c.moveTo(...q))); c.stroke(); } return; }
      for (const s of strokes) for (let j = 0; j < s.length - 1; j++) { const [a, b] = [s[j], s[j + 1]], n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 13); for (let q = 0; q <= n; q++) { const x = a[0] + ((b[0] - a[0]) * q) / n, y = a[1] + ((b[1] - a[1]) * q) / n, r = c.createRadialGradient(x, y, 0, x, y, 17); r.addColorStop(0, '#fff6cf'); r.addColorStop(0.35, '#ffb03a'); r.addColorStop(1, 'rgba(255,90,20,0)'); c.fillStyle = r; c.fillRect(x - 17, y - 17, 34, 34); } } });
    const maps = { day: sheet(false), night: sheet(true) }, mat = new THREE.MeshBasicMaterial({ transparent: true, fog: false, map: maps.day, depthWrite: false }), dai = new THREE.Mesh(new THREE.PlaneGeometry(46, 38), mat); dai.position.set(14, 33, -506); g.add(dai);
    onMode((mode, c, low) => { mat.map = maps[mode]; mat.color.set(mode === 'day' ? c.fire : '#ffffff');
      for (const [geo, key] of rings) { const a = geo.attributes.color, top = new THREE.Color(c[key]); for (let j = 0; j < a.count; j++) { const q = low.clone().lerp(top, [0, 0.8, 1][j % 3]); a.setXYZ(j, q.r, q.g, q.b); } a.needsUpdate = true; } });
  },

  // the flat README picture, 840 wide, ground line at y = G
  flat: {
    look: {
      day: { sky: ['#8cc9e0', '#e6f1ec'], orb: '#fff4c2', near: '#6f9c78', back: '#a3c2bd', fire: '#f6f3cf', far: '#c5cdb4', ink: '#17324a', walls: ['#eef0ea', '#c3cfd0', '#b98a60', '#dde4df', '#a7b7b8'], win: '#5d4231', dim: '#00000012', ground: '#5d6266', label: '#ffffff', wood: '#6b4a35', tile: '#4c545b', plaster: '#f1e8d6', gold: '#e0a21c', tower: '#fbf8f2', edge: '#b9b2a6', red: '#e2492b', plot: '#588cb1' },
      night: { sky: ['#101a3c', '#6c88b8'], orb: '#e4edff', near: '#262c50', back: '#4e546c', fire: '#ffb347', far: '#464b62', ink: '#eef4ff', walls: ['#2e313a', '#2a2946', '#333643', '#35394a', '#363841'], win: '#cfe6ff', dim: '#ffffff10', ground: '#17162c', label: '#eef4ff', wood: '#5a3b35', tile: '#20264a', plaster: '#f0cfa0', gold: '#ffc84a', tower: '#ffe9d2', edge: '#c99a80', red: '#ff6a3d', plot: '#3d59c7' },
    },
    back: (c, mode, G) => `${mode === 'day' ? `<circle cx="556" cy="62" r="24" fill="${c.orb}"/>` : `<circle cx="556" cy="50" r="17" fill="${c.orb}"/>`}<path fill="${c.back}" d="M0 ${G}V176Q70 142 140 158T300 146 440 150 600 136Q720 120 840 138V${G}z"/><path fill="${c.near}" d="M0 ${G}V206Q90 178 170 194T330 170Q410 78 462 74T590 168Q700 150 840 186V${G}z"/><g fill="none" stroke="${c.fire}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"${mode === 'day' ? '' : ' stroke-dasharray=".1 5.200"'}><path d="M441 104 485 101"/><path d="M464 85Q465 110 456 119T436 133"/><path d="M464 103Q472 121 490 132"/></g>`,
    landmarks(c, mode, G) {
      let p = '', t = ''; for (let f = 0; f < 5; f++) { const y = -8 - f * 24, w = 17 - f * 1.1, e = 34 - f * 2.4; p += `<path fill="${c.wood}" d="M${-w} ${y}h${2 * w}v-24h${-2 * w}z"/><path fill="${c.plaster}" d="M${-w + 3} ${y - 4}h8v-9h-8zM${w - 11} ${y - 4}h8v-9h-8z"/>`; t += `<path fill="${c.tile}" d="M${-e} ${y - 20}Q${-w - 3} ${y - 20} ${f < 4 ? -w + 2 : -2} ${y - (f < 4 ? 28 : 34)}H${f < 4 ? w - 2 : 2}Q${w + 3} ${y - 20} ${e} ${y - 20}L${e - 3} ${y - 16}H${-e + 3}z"/>`; }
      const rings = [0, 1, 2, 3, 4, 5].map((j) => `M${-5 + j * 0.5} ${-144 - j * 4}h${10 - j}`).join('');
      return `<g transform="translate(262 ${G})"><path fill="${c.edge}" d="M-28 0h56v-8h-56z"/>${p}${t}<path stroke="${c.gold}" stroke-width="2" d="M0-136V-178${rings}"/></g>` +
        `<g transform="translate(640 ${G})" fill="${c.tower}"><path d="M-34 0V-46H34V0z"/><path d="M-20-46v-8h40v8zM-9-54Q-5-80-5-150L-7-162H7L5-150Q5-80 9-54zM-14-168-7-160H7L14-168zM-8-181h16v7H-8zM-3-190h6v-14h-6z"/><path fill="${c.edge}" d="M1-54Q1-80 1-162H7L5-150Q5-80 9-54zM-34-46h68v3h-68z"/><path fill="${c.wood}" d="M-14-172h28v4h-28zM-20-52h40v3h-40z"/><path fill="${c.red}" d="M-16-176-10-179H10L16-176V-172H-16zM-7-186-3-190H3L7-186V-181H-7zM-1.500-204h3l-1-20h-1z"/><circle class="b" cy="-225" r="1.500" fill="#ff4a3d"/></g>`;
    },
    line: { body: '#5b2f4d', stripe: '#e9d9b4', glass: '#f3e6c8' },
  },
};
export default kyoto;
