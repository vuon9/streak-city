// New York: Statue of Liberty, Empire State Building, Brooklyn Bridge, brownstones, walk-ups and yellow cabs.
import { basin, court, flats, gable, hedge, hip, lit, parasol, path, piers, podium, rock, row, sash, slabs, stall, stools, strips, tree, water, willow } from '../parts.js';
const uv = ({ rnd }, len, h) => { const u = Math.floor(rnd() * 16), v = Math.floor(rnd() * 16); return [u / 16, v / 16, (u + Math.max(1, Math.round(len / 0.17))) / 16, (v + Math.max(1, Math.round(h / 0.21))) / 16]; };
// a plain round body with a pointed roof: water tanks and lanterns
function drum(k, x, y, z, r, h, cone, col, top, i) {
  const N = 10, p = (n, R, Y) => [x + Math.cos((n / N) * 6.28319) * R, Y, z + Math.sin((n / N) * 6.28319) * R];
  for (let n = 0; n < N; n++) { k.solid(p(n + 1, r, y), p(n, r, y), p(n, r, y + h), p(n + 1, r, y + h), col, i); k.solid(p(n + 1, r * 1.12, y + h), p(n, r * 1.12, y + h), [x, y + h + cone, z], [x, y + h + cone, z], top, i); }
}
function waterTank(k, x, y, z, i) {                         // 0.56 high
  for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) k.box(x + a * 0.1, y, z + b * 0.1, 0.03, 0.16, 0.03, '#3a3330', i);
  drum(k, x, y + 0.16, z, 0.16, 0.26, 0.14, '#8a5f3c', '#5a4334', i);
}
// a round-topped vault running both ways through the tower, one tier of the crown
function vault(k, x, y, z, w, d, rise, col, i) {
  const N = 10, arc = (n, half) => { const a = (n / N) * Math.PI; return [-Math.cos(a) * half, y + Math.sin(a) * rise]; };
  for (let n = 0; n < N; n++) {
    const [x0, y0] = arc(n, w / 2), [x1, y1] = arc(n + 1, w / 2), [z0] = arc(n, d / 2), [z1] = arc(n + 1, d / 2), D = d / 2, W = w / 2;
    k.solid([x + x0, y0, z + D], [x + x1, y1, z + D], [x + x1, y1, z - D], [x + x0, y0, z - D], col, i); k.solid([x + W, y0, z + z0], [x + W, y1, z + z1], [x - W, y1, z + z1], [x - W, y0, z + z0], col, i);
    for (const s of [-1, 1]) { k.solid([x, y, z + s * D], [x + x1, y1, z + s * D], [x + x0, y0, z + s * D], [x + x0, y0, z + s * D], col, i); k.solid([x + s * W, y, z], [x + s * W, y1, z + z1], [x + s * W, y0, z + z0], [x + s * W, y0, z + z0], col, i); }
  }
  for (let n = 1; n < 6; n++) { const a = (n / 6) * Math.PI, c = Math.cos(a), s = Math.sin(a), t = 0.13; for (const q of [-1, 1]) {   // sunburst windows
    const f = (half, r, e) => [Math.cos(a + e) * half * r, y + Math.sin(a + e) * rise * r], g = (half, off, put) => k.solid(put(f(half, 0.62, -t)), put(f(half, 0.62, t)), put([c * half * 0.92, y + s * rise * 0.92]), put([c * half * 0.92, y + s * rise * 0.92]), '#ffe08a', i);
    g(w / 2, 0, ([u, v]) => [x + u, v, z + q * (d / 2 + 0.012)]); g(d / 2, 0, ([u, v]) => [x + q * (w / 2 + 0.012), v, z + u]); } }
}

export default {
  id: 'new-york', city: 'New York', country: 'United States',
  signFont: '"Bungee",sans-serif', fontUrl: 'https://fonts.googleapis.com/css2?family=Bungee&display=swap', fontSample: 'JanFebMarAprMayJunJulAugSepOctNovDec AVE COMMIT DINER PIZZA BAGELS MERGE JAZZ DELI PUSH',
  streetName: (name) => `${name} Ave`,
  quiet: 'Street pear tree', quietLine: 'Quiet days grow a pear tree in white blossom.',
  modelNames: { tree: 'Street pear tree', house: 'Brownstone', shop: 'Walk-up', office: 'Setback tower', round: 'Flatiron', twin: 'Twin-top flats', cocoon: 'Art Deco crown', sky: 'Glass supertall' },
  // snow, valentine, parade green, blossom, lilac, sunset, harbour, heatwave, cab, foliage, brownstone, holiday pine
  monthColors: ['#6ea6d8', '#b52f55', '#2f9a57', '#f4bcd6', '#8c68c8', '#f4b63a', '#2f5fb8', '#ee6a55', '#f7cb15', '#dd6423', '#8a4b35', '#1d6b50'], darkText: [3, 5, 8],
  look: {
    day: { top: '#4b93d1', low: '#e6eff8', water: '#5b8ea8', land: '#afb1b2', road: '#565b62', plot: '#bfc4c8', park: '#86a860', sun: '#fffaf0', sunI: 2.6, hemi: 1.5, win: 0, neon: 0.85, hemiSky: '#ffffff', hemiGround: '#aab3ba', glow: '#000000', quiet: '#eef3ee', trees: '#5d8a4c', copper: '#78b8a2', shine: '#000000', flame: '#f2b632', far: '#7f9db4' },
    night: { top: '#0f1a40', low: '#6c99d2', water: '#24375f', land: '#59628a', road: '#2d3557', plot: '#6b7299', park: '#3c6a5b', sun: '#a9bcff', sunI: 1.2, hemi: 1.35, win: 1.3, neon: 1.5, hemiSky: '#93a8ea', hemiGround: '#484c5d', glow: '#1e202a', quiet: '#b9c6e6', trees: '#3f7a5c', copper: '#7cc9b0', shine: '#1f5a4c', flame: '#ffd76a', far: '#3d3f6b' },
  },
  paint: ['#b0654d', '#c5735a', '#cf8a70', '#dab093', '#e6d5ba', '#9c5a48', '#bd8a70', '#efe6d6'], roofs: ['#4a4038', '#5b3a30', '#3d4a45'],
  offices: ['#dacdb6', '#cdc1ab', '#bcb5a9', '#e3d9c7', '#b08a72'],
  signs: [['COMMIT', '#c8202f', '#fff'], ['DINER', '#0f7f8c', '#fff'], ['PIZZA', '#fff3dc', '#c8202f'], ['BAGELS', '#f6c514', '#1d2436'], ['MERGE', '#1f7a4a', '#fff'], ['JAZZ', '#2a1f5c', '#ffd54a'], ['DELI', '#e8622a', '#fff'], ['PUSH', '#1d4fa8', '#fff']],
  line: { body: '#d5dade', stripe: '#2d62b8' },             // a silver subway train
  density: 11314,                                          // people per km2, sets how crowded the pavements are
  street: { blocks: { car: 1.2, taxi: 3, van: 0.6, bus: 0.3, bicycle: 1 }, ring: { car: 5, taxi: 8, bus: 3 }, people: { person: 18 }, paint: { taxi: ['#f7c325', '#f7c325', '#f2b91a'], bus: ['#e9f0f4', '#2f66a8'] } },
  roads: [{ w: 2, path: [[-7, -18], [-9.6, -16.9], [-10.6, -14]] }, { w: 1.8, path: [[37.6, -33.3], [41.8, -33.2]] }, { w: 1.4, circle: [43.6, -33, 2, 1.5] }],
  ends: [[42, -33], [17, -26], [-8, -18]],
  models: {
    house(k, x, y, z, W, h, i) {                            // brownstone: joined to its neighbours, with a stoop and a cornice
      const col = k.pick(['#b0654d', '#c5735a', '#9c5a48', '#bd8a70', '#cf8a70', '#dab093']), d = 0.76, Z = z - 0.12, f = Z + d / 2, c = '#74503f';
      k.block(x, y, Z, 1.06, h - 0.1, d, col, i); k.box(x, y + h - 0.1, Z + 0.03, 1.1, 0.1, d + 0.08, c, i); k.box(x, y + h, Z, 0.94, 0.015, d - 0.08, '#a39a8f', i);
      for (let s = 0; s < 3; s++) k.box(x - 0.26, y, f + 0.05 + s * 0.09, 0.3, 0.24 - s * 0.08, 0.1, '#b08d78', i);
      k.box(x - 0.26, y + 0.24, f + 0.01, 0.2, 0.32, 0.03, '#2d2320', i); k.box(x - 0.26, y + 0.56, f + 0.03, 0.28, 0.05, 0.08, c, i);
    },
    shop(k, x, y, z, W, h, i) {                             // walk-up: shop front, fire escape, water tank
      const col = k.pick(['#b0654d', '#c5735a', '#cf8a70', '#dab093', '#e6d5ba', '#9c5a48', '#efe6d6']), w = 0.96 + k.rnd() * 0.1, d = 0.86, tank = k.rnd() < 0.55 ? 0.56 : 0, H = h - tank, f = z + d / 2, iron = '#2b2f33', aw = k.pick(['#c8202f', '#1f7a4a', '#1d4fa8', '#e0a81c']);
      k.box(x, y, z, w, 0.42, d, '#3b3431', i); k.box(x - 0.1, y + 0.08, f, w * 0.62, 0.24, 0.02, '#ffe3a3', i);
      k.solid([x - w / 2, y + 0.34, f + 0.17], [x + w / 2, y + 0.34, f + 0.17], [x + w / 2, y + 0.5, f], [x - w / 2, y + 0.5, f], aw, i);
      k.block(x, y + 0.42, z, w, H - 0.5, d, col, i); k.box(x, y + H - 0.08, z + 0.02, w + 0.06, 0.08, d + 0.08, '#7d5747', i); k.box(x, y + H, z, w - 0.1, 0.015, d - 0.1, '#a39a8f', i);
      if (tank) waterTank(k, x - 0.2, y + H, z - 0.15, i);
      const step = 0.63, n = Math.floor((H - 0.75) / step), X = x - 0.17, a = 0.21;
      for (let s = 0; s < n; s++) { const Y = y + 0.72 + s * step; k.box(X, Y, f + 0.07, a * 2 + 0.06, 0.03, 0.14, iron, i); k.box(X, Y + 0.15, f + 0.135, a * 2 + 0.06, 0.02, 0.015, iron, i); if (s < n - 1) { const q = s % 2 ? 1 : -1; k.beam([X - q * a, Y, f + 0.1], [X + q * a, Y + step, f + 0.1], 0.035, iron, i); } }
      if (k.rnd() < 0.7) { const s = Math.floor(k.rnd() * 8), sh = Math.min(1.5, (H - 0.6) * 0.8), q = sh * 0.25, b = y + H - sh - 0.12, r = x + w / 2 - 0.03; k.sign([r - q, b, f + 0.03], [r, b, f + 0.03], [r, b + sh, f + 0.03], [r - q, b + sh, f + 0.03], s, i); const S = x + w / 2 + 0.03, Z = f - 0.1; k.sign([S, b, Z], [S, b, Z - q], [S, b + sh, Z - q], [S, b + sh, Z], s, i); }
    },
    office(k, x, y, z, W, h, i) {                           // setback tower, stepped like a wedding cake
      const c = k.pick(['#dacdb6', '#cdc1ab', '#bcb5a9', '#e3d9c7', '#b08a72', '#c5735a']), trim = '#efe6d4', top = k.rnd() < 0.5;
      let Y = y; [[1.06, 0.3], [0.88, 0.3], [0.68, 0.22], [0.48, top ? 0.1 : 0.18]].forEach(([w, q]) => { k.block(x, Y, z, w, h * q - 0.05, w, c, i); Y += h * q - 0.05; k.box(x, Y, z, w + 0.03, 0.05, w + 0.03, trim, i); Y += 0.05; });
      if (top) drum(k, x, Y, z, 0.2, h * 0.02, h * 0.06, trim, '#5fa38d', i); if (h > 9) k.mast(x, y + h, z, 0.8, i);
    },
    round(k, x, y, z, W, h, i) {                            // 25+: a wedge like the Flatiron, or a stepped slab when it spans a streak
      if (W > 1.5) { const n = Math.round(W / k.CELL), w = W / n; for (let j = 0; j < n; j++) { const t = h * (1 - 0.2 * Math.abs(j - (n >> 1))), X = x - W / 2 + w * (j + 0.5), d = 1.0 - 0.1 * Math.abs(j - (n >> 1)); k.block(X, y, z, w, t - 0.1, d, '#d8ccb6', i); k.box(X, y + t - 0.1, z, w, 0.1, d + 0.04, '#efe6d4', i); for (const q of [-0.3, 0, 0.3]) k.box(X + q * w, y, z + d / 2 + 0.01, 0.06, t, 0.04, '#efe6d4', i); } return; }
      const ring = (g) => [[x - 0.5 * g, z - 0.52 * g], [x - 0.09 * g, z + 0.46 * g], [x, z + 0.53 * g], [x + 0.09 * g, z + 0.46 * g], [x + 0.5 * g, z - 0.52 * g]];
      const body = (a, b, g, col, win) => { const P = ring(g); P.forEach((p, j) => { const q = P[(j + 1) % 5], len = Math.hypot(q[0] - p[0], q[1] - p[1]); (win ? k.wall : k.solid)([p[0], a, p[1]], [q[0], a, q[1]], [q[0], b, q[1]], [p[0], b, p[1]], col, i, win ? uv(k, len, b - a) : undefined); if (j) k.solid([P[0][0], b, P[0][1]], [p[0], b, p[1]], [q[0], b, q[1]], [q[0], b, q[1]], col, i); }); };
      body(y, y + h * 0.16, 1, '#cdbfa6', true); body(y + h * 0.16, y + h * 0.18, 1.05, '#efe6d4'); body(y + h * 0.18, y + h * 0.84, 0.97, '#dccfb8', true); body(y + h * 0.84, y + h * 0.86, 1.03, '#efe6d4'); body(y + h * 0.86, y + h - 0.2, 0.97, '#cdbfa6', true); body(y + h - 0.2, y + h, 1.08, '#efe6d4');
    },
    twin(k, x, y, z, W, h, i) {                             // 50+: a park-side apartment house with two temple tops
      const c = '#dccbab', trim = '#f1e8d6', w = Math.min(0.42 * W, 1.05), o = W / 2 - w / 2 - 0.02, p = h * 0.44;
      k.block(x, y, z, W, p - 0.08, 1.06, c, i); k.box(x, y + p - 0.08, z, W + 0.03, 0.08, 1.08, trim, i);
      for (const q of [-1, 1]) { const X = x + q * o, r = w * 0.34; let Y = y + p; for (const [g, t] of [[0.94, 0.3], [0.76, 0.1]]) { k.block(X, Y, z, w * g, h * t - 0.06, 0.86 * g, c, i); Y += h * t - 0.06; k.box(X, Y, z, w * g + 0.05, 0.06, 0.86 * g + 0.05, trim, i); Y += 0.06; }
        drum(k, X, Y, z, r * 0.7, h * 0.07, 0, trim, trim, i); for (let a = 0; a < 8; a++) k.box(X + Math.cos(a * 0.785) * r, Y, z + Math.sin(a * 0.785) * r, 0.05, h * 0.07, 0.05, trim, i);
        drum(k, X, Y + h * 0.07, z, r * 1.1, 0.06, h * 0.09 - 0.06, trim, '#5fa38d', i); k.beacon(X, y + h + 0.05, z); }
    },
    cocoon(k, x, y, z, W, h, i) {                           // 100+: brick shaft, steel crown with sunburst windows, needle
      const c = '#d9d6cf', dark = '#8d8a88', w = Math.min(W * 0.8, 1.5), d = 0.9; let Y = y;
      for (const [g, e, t] of [[W, 1.08, 0.14], [w * 1.12, 1.0, 0.12], [w, d, 0.38]]) { k.block(x, Y, z, g, h * t - 0.06, e, c, i); Y += h * t - 0.06; k.box(x, Y, z, g + 0.03, 0.06, e + 0.03, dark, i); Y += 0.06; }
      for (const a of [-1, 1]) for (const b of [-1, 1]) { k.box(x + a * w * 0.46, y + h * 0.26, z + b * d * 0.46, 0.1, h * 0.38, 0.1, '#f2efe8', i); k.beam([x + a * w * 0.48, Y - 0.1, z + b * d * 0.48], [x + a * (w * 0.48 + 0.2), Y + 0.06, z + b * (d * 0.48 + 0.2)], 0.07, '#e9eef2', i); }
      for (let j = 0; j < 5; j++) { const g = 1 - j * 0.17; vault(k, x, Y + h * 0.036 * j, z, w * g, d * g, h * (0.1 - j * 0.004), j % 2 ? '#d3dfe8' : '#f6fafc', i); }
      const n = Y + h * 0.2; k.beam([x, n, z], [x, y + h * 0.92, z], 0.13, '#e4eaee', i); k.beam([x, y + h * 0.9, z], [x, y + h, z], 0.06, '#e4eaee', i); k.beacon(x, y + h + 0.08, z);
    },
    sky(k, x, y, z, W, h, i) {                              // 200+: a glass tower whose corners fold into eight tall triangles
      const w = Math.min(W, 2.3) / 2, d = 0.53, base = h * 0.09, H = h * 0.73, y0 = y + base, R = 16; if (W > 2.3) k.block(x, y, z, W, base * 0.7, 1.06, '#c9d3da', i);
      k.block(x, y, z, w * 2, base, d * 2, '#dfe6ea', i);
      const C = [[-w, d], [w, d], [w, -d], [-w, -d]], M = [[0, d], [w, 0], [0, -d], [-w, 0]], mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], P = ([a, b], t) => [x + a, y0 + H * t, z + b];
      const face = (l0, l1, r0, r1, col) => { const u = Math.floor(k.rnd() * 16); for (let j = 0; j < R; j++) { const s = Math.max(j / R, 0.002), t = Math.min((j + 1) / R, 0.998), a = mix(l0, l1, s), b = mix(r0, r1, s), c = mix(r0, r1, t), e = mix(l0, l1, t), n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.17)), v = Math.max(1, Math.round(H / R / 0.21)); k.wall(P(a, s), P(b, s), P(c, t), P(e, t), col, i, [u / 16, (j * v) / 16, (u + n) / 16, ((j + 1) * v) / 16]); } };
      for (let j = 0; j < 4; j++) { const n = (j + 1) % 4; face(C[j], M[j], C[n], M[j], '#cfe6f3'); face(C[n], M[j], C[n], M[n], '#79a9cc'); }
      k.solid(P(M[0], 1), P(M[1], 1), P(M[2], 1), P(M[3], 1), '#dfe6ea', i); const T = y0 + H; drum(k, x, T, z, 0.36, h * 0.02, 0, '#eef2f4', '#eef2f4', i);
      k.beam([x, T, z], [x, y + h * 0.95, z], 0.13, '#eef2f4', i); k.beam([x, T, z], [x, y + h, z], 0.06, '#eef2f4', i); k.beacon(x, y + h + 0.08, z);
    },
  },
  // other versions of the models, they take turns from day to day
  more: {
    house: [
      (k, x, y, z, W, h, i) => {                           // two narrow brick houses of the 1830s: white door frames, shutters, chimneys, small dormers, an iron fence
        const e = h * 0.74; for (const [q, c] of [[-0.26, '#a8503f'], [0.26, '#b9654f']]) { k.box(x + q, y, z - 0.08, 0.5, e, 0.78, c, i); gable(k, x + q, y + e, z - 0.08, 0.52, 0.82, h - e, '#4f565c', c, i); k.box(x + q + 0.2, y + e, z - 0.16, 0.08, h - e + 0.1, 0.16, c, i); for (const f of [0.1, 0.5]) for (const t of f < 0.3 ? [0.08] : [-0.11, 0.11]) { k.box(x + q + t, y + e * f + 0.06, z + 0.315, 0.1, e * 0.27, 0.012, k.rnd() < 0.35 ? '#ffe9b8' : '#56707c', i); for (const s of [-0.07, 0.07]) k.box(x + q + t + s, y + e * f + 0.06, z + 0.32, 0.035, e * 0.27, 0.016, '#2f4f44', i); } k.box(x + q - 0.12, y, z + 0.32, 0.17, e * 0.46, 0.03, '#f4f1e6', i); k.box(x + q - 0.12, y + 0.04, z + 0.34, 0.1, e * 0.32, 0.012, k.pick(['#2c5a86', '#7a2f35', '#2f4f44']), i); k.box(x + q - 0.12, y, z + 0.38, 0.16, 0.05, 0.12, '#c9c2b2', i); k.box(x + q, y + e + 0.03, z + 0.2, 0.13, 0.13, 0.14, '#f4f1e6', i); }
        for (let q = 0; q < 11; q++) k.box(x - 0.5 + q * 0.1, y, z + 0.49, 0.014, 0.12, 0.014, '#2c3234', i); k.box(x, y + 0.1, z + 0.49, 1, 0.014, 0.014, '#2c3234', i); hedge(k, x + 0.08, y, z + 0.43, 0.2, 0.07, i);
      },
      (k, x, y, z, W, h, i) => {                           // a wooden house of the outer boroughs: pale boards, a front porch, a pointed roof, a back yard tree
        const e = h * 0.6, X = x - 0.1, c = k.pick(['#dfe8ea', '#cfdcc9', '#f0e6cc', '#c3d3de']); k.box(X, y, z - 0.14, 0.7, e, 0.66, c, i); for (let f = 1; f < 7; f++) k.box(X, y + (f * e) / 7, z - 0.14, 0.706, 0.008, 0.666, '#aebcc0', i); gable(k, X, y + e, z - 0.14, 0.84, 0.76, h - e, '#5f6a72', c, i, true); sash(k, X, y + e * 0.44, z - 0.14, 0.66, e * 0.56, 0.66, 2, 1, '#56707c', i, '#ffffff'); lit(k, X, y + e + 0.05, z + 0.215, 0.12, 0.13, 0.012, '#ffe9b8', i); k.box(X, y, z + 0.32, 0.74, 0.05, 0.26, '#cfd2cc', i); for (const q of [-0.33, 0, 0.33]) k.box(X + q, y + 0.05, z + 0.42, 0.035, e * 0.4, 0.035, '#ffffff', i); k.solid([X - 0.4, y + e * 0.44, z + 0.47], [X + 0.4, y + e * 0.44, z + 0.47], [X + 0.4, y + e * 0.56, z + 0.18], [X - 0.4, y + e * 0.56, z + 0.18], '#5f6a72', i); k.box(X - 0.12, y + 0.05, z + 0.195, 0.12, e * 0.34, 0.012, '#2c5a86', i); k.lawn(x + 0.4, y, z, 0.24, 1, i); tree(k, x + 0.4, y, z - 0.1, 0.2, 0.95, 'round', '#6f9a4a', i);
      },
    ],
    shop: [
      (k, x, y, z, W, h, i) => {                           // a cast iron loft: rows of columns and tall windows, a heavy cornice, an iron stair down the front
        const c = k.pick(['#e9e4d6', '#cfd8d6', '#dccfba']), n = Math.max(3, Math.round(h / 0.56)), H = h - 0.12, s = H / n; k.box(x, y, z - 0.06, 0.96, H, 0.84, c, i); for (let f = 0; f < n; f++) { const Y = y + f * s; k.box(x, Y + s * 0.14, z - 0.05, 0.88, s * 0.68, 0.84, '#56707c', i); for (let q = 0; q < 4; q++) if (k.rnd() < 0.35) lit(k, x - 0.33 + q * 0.22, Y + s * 0.16, z + 0.372, 0.15, s * 0.62, 0.008, '#ffe9b8', i); for (let q = 0; q <= 4; q++) k.rounded(x - 0.44 + q * 0.22, Y, z + 0.385, s, 0.026, 0.026, () => 1, c, i, 1, 6); k.box(x, Y + s - 0.06, z - 0.04, 1.0, 0.06, 0.92, c, i); } k.box(x, y + H, z - 0.04, 1.06, 0.12, 0.98, c, i); for (let q = 0; q < 7; q++) k.box(x - 0.45 + q * 0.15, y + H - 0.06, z + 0.43, 0.05, 0.1, 0.06, c, i);
        for (let f = 1; f < n; f++) { const Y = y + f * s; k.box(x + 0.22, Y, z + 0.46, 0.42, 0.018, 0.12, '#2c3234', i); k.box(x + 0.22, Y + 0.12, z + 0.515, 0.42, 0.014, 0.012, '#2c3234', i); if (f < n - 1) k.beam([x + 0.04 + (f % 2) * 0.36, Y, z + 0.47], [x + 0.4 - (f % 2) * 0.36, Y + s, z + 0.47], 0.028, '#2c3234', i); } waterTank(k, x - 0.24, y + h, z - 0.2, i);
      },
      (k, x, y, z, W, h, i) => {                           // the corner store: flowers and fruit under a long awning, brick flats with bay windows above
        const g = 0.46, c = k.pick(['#c5735a', '#b0654d', '#cf9a78']), n = Math.max(2, Math.round((h - g) / 0.5)), s = (h - g) / n; k.box(x, y, z - 0.08, 0.96, h, 0.8, c, i); lit(k, x, y + 0.05, z - 0.07, 0.86, 0.28, 0.82, '#fff0cf', i); sash(k, x, y + g, z - 0.08, 0.94, h - g, 0.8, 4, n, '#56707c', i, '#e6d5ba'); k.box(x - 0.24, y + g, z + 0.36, 0.26, h - g - 0.1, 0.12, '#e6d5ba', i); for (let f = 0; f < n; f++) k.box(x - 0.24, y + g + f * s + s * 0.28, z + 0.424, 0.2, s * 0.48, 0.006, k.rnd() < 0.4 ? '#ffe9b8' : '#56707c', i); k.box(x, y + h, z - 0.08, 1.02, 0.08, 0.86, '#6b4a3a', i); const a = k.pick(['#2f6b52', '#2d62b8', '#b8322b']); k.solid([x - 0.5, y + 0.33, z + 0.5], [x + 0.5, y + 0.33, z + 0.5], [x + 0.5, y + 0.46, z + 0.3], [x - 0.5, y + 0.46, z + 0.3], a, i); k.box(x, y + 0.27, z + 0.5, 1, 0.06, 0.012, '#ffffff', i); ['#e58ab0', '#f2c84a', '#ffffff', '#d8574a', '#6fae5a'].forEach((d, q) => { k.box(x - 0.4 + q * 0.2, y, z + 0.42, 0.16, 0.1, 0.13, '#a9784e', i); k.box(x - 0.4 + q * 0.2, y + 0.1, z + 0.42, 0.15, 0.06, 0.12, d, i); });
      },
    ],
    office: [
      (k, x, y, z, W, h, i) => {                           // white brick flats of the 1960s: long balconies, corner windows, a canopy over the door
        const n = Math.max(5, Math.round(h / 0.4)), s = h / n; k.box(x, y, z - 0.04, 0.96, h, 0.84, '#eceae2', i); strips(k, x, y, z - 0.04, 0.96, h, 0.84, n, '#6f8b98', i); for (const q of [-0.16, 0.16]) k.box(x + q, y, z - 0.04, 0.14, h, 0.88, '#eceae2', i); for (let f = 1; f < n; f++) { k.box(x + 0.36, y + f * s - 0.02, z + 0.42, 0.26, 0.03, 0.16, '#ffffff', i); k.box(x + 0.36, y + f * s, z + 0.495, 0.26, 0.11, 0.012, '#9fb9c4', i); k.box(x - 0.36, y + f * s - 0.02, z + 0.42, 0.26, 0.03, 0.16, '#ffffff', i); k.box(x - 0.36, y + f * s, z + 0.495, 0.26, 0.11, 0.012, '#9fb9c4', i); if (k.rnd() < 0.3) k.box(x + 0.36, y + f * s + 0.02, z + 0.44, 0.12, 0.12, 0.07, '#6f9a4a', i); } lit(k, x, y + 0.04, z - 0.03, 0.5, 0.3, 0.86, '#ffe9b8', i); k.box(x, y + 0.3, z + 0.48, 0.2, 0.05, 0.18, '#2f5a7a', i); k.box(x + 0.1, y + h, z - 0.1, 0.42, 0.24, 0.4, '#dcd8cc', i); waterTank(k, x - 0.26, y + h, z - 0.18, i);
      },
      (k, x, y, z, W, h, i) => {                           // an old printing house: brown brick, very large windows, a roof garden with string lights and a water tank
        const n = Math.max(4, Math.round(h / 0.5)), s = h / n, c = k.pick(['#8f5a48', '#a06a50', '#7f6a60']); k.box(x, y, z, 0.96, h, 0.9, c, i); for (let f = 0; f < n; f++) { for (const q of [-0.31, 0, 0.31]) { k.box(x + q, y + f * s + s * 0.18, z, 0.25, s * 0.62, 0.915, '#5f7c8a', i); if (k.rnd() < 0.35) lit(k, x + q, y + f * s + s * 0.18, z + 0.455, 0.25, s * 0.62, 0.012, '#ffe9b8', i); k.box(x + q, y + f * s + s * 0.18, z, 0.016, s * 0.62, 0.935, '#3a4448', i); k.box(x + q, y + f * s + s * 0.48, z, 0.25, 0.016, 0.935, '#3a4448', i); } for (const b of [-0.27, 0, 0.27]) k.box(x, y + f * s + s * 0.18, z + b, 0.975, s * 0.62, 0.2, '#5f7c8a', i); } k.box(x, y + h, z, 1, 0.07, 0.94, '#5b4438', i); k.lawn(x + 0.14, y + h + 0.06, z + 0.1, 0.6, 0.6, i); for (const [a, b] of [[-0.12, 0.38], [0.4, 0.38], [0.4, -0.14]]) k.box(x + a, y + h, z + b, 0.02, 0.32, 0.02, '#3a4448', i); for (let q = 0; q < 5; q++) lit(k, x - 0.06 + q * 0.1, y + h + 0.26, z + 0.38, 0.03, 0.03, 0.03, '#ffe9b8', i); k.greenTree(x + 0.2, y + h, z, 0.4); waterTank(k, x - 0.24, y + h + 0.06, z - 0.22, i);
      },
    ],
    round: [
      (k, x, y, z, W, h, i) => row(x, W, 2, (X, w, q) => {   // 25+: a grand apartment house of the 1920s: limestone foot, warm brick, terraces near the top, chimneys and a tank house
        const H = h * (q % 2 ? 0.92 : 1), a = w - 0.05, b = 0.62, e = H * 0.78; k.box(X, y, z, a, b, 1, '#ddd6c4', i); for (const t of [-0.3, 0.3]) lit(k, X + t * a, y + 0.08, z, a * 0.18, 0.32, 1.012, '#ffe9b8', i); k.block(X, y + b, z, a - 0.04, e - b, 0.94, '#c08a6c', i); k.block(X, y + e, z - 0.05, a * 0.76, (H - e) * 0.6, 0.76, '#c08a6c', i); k.box(X + a * 0.1, y + e + (H - e) * 0.6, z - 0.08, a * 0.36, (H - e) * 0.4 - 0.05, 0.46, '#b57e60', i); for (const [Y, ww, d] of [[y + b, a, 1], [y + e * 0.8, a, 1], [y + e, a + 0.03, 1.02], [y + e + (H - e) * 0.6, a * 0.8, 0.82]]) k.box(X, Y - 0.04, z - (ww < a ? 0.05 : 0), ww, 0.07, d, '#ddd6c4', i); for (const t of [-0.44, 0.44]) { k.box(X + t * a, y + e, z + 0.36, 0.09, 0.14, 0.2, '#6f9a4a', i); k.box(X + t * (a - 0.06), y + b, z, 0.09, e - b, 0.98, '#ddd6c4', i); } for (const t of [-0.22, 0.32]) k.box(X + t * a, y + e, z - 0.3, 0.1, (H - e) * 0.95, 0.1, '#a8705a', i); k.box(X, y + 0.36, z + 0.54, 0.22, 0.05, 0.14, '#2f5a4a', i); k.beacon(X + a * 0.1, y + H + 0.05, z);
      }),
    ],
    twin: [
      (k, x, y, z, W, h, i) => {                           // 50+: two riverside glass blocks that lean apart as they rise, joined by a bridge with a pool
        const w = Math.max(0.4, W * 0.36), o = W / 2 - w / 2 - 0.12, t = 0.12; podium(k, x, y, z, W, 0.6, '#cfd6d8', i); for (const s of [-1, 1]) { const H = (s > 0 ? h : h * 0.86) - 0.6, n = 5, u = H / n; for (let f = 0; f < n; f++) { const X = x + s * (o + (t * (f % 2 ? 1 : 0.2)) * (W > 1.5 ? 1 : 0.4)), Y = y + 0.6 + f * u; k.block(X, Y, z, w, u - 0.05, 0.9, f % 2 ? '#8fb4c4' : '#7ea6ba', i); piers(k, X, Y, z, w, u - 0.05, 0.9, Math.max(1, Math.round(w / 0.3)), '#c98a5a', i, 0.03); k.box(X, Y + u - 0.06, z, w + 0.06, 0.07, 0.96, '#dfe5e6', i); } k.box(x + s * o, y + 0.6 + H, z, w * 0.6, 0.2, 0.5, '#aebcc2', i); k.beacon(x + s * o, y + 0.6 + H + 0.3, z); }
        const Y = y + 0.6 + (h * 0.86 - 0.6) * 0.6; k.box(x, Y, z, W - 2 * w + 0.1, 0.24, 0.5, '#dfe5e6', i); lit(k, x, Y + 0.06, z, W - 2 * w + 0.1, 0.12, 0.52, '#bfe6ff', i); k.box(x, Y + 0.24, z, W - 2 * w - 0.02, 0.02, 0.36, '#57b7d2', i);
      },
    ],
    cocoon: [
      (k, x, y, z, W, h, i) => {                           // 100+: a dark steel and glass office of the 1950s on open columns, over a square with a pool and trees
        const w = Math.min(W, 2.6) - 0.14, g = 0.62; path(k, x, y, z, W, 1.08, i, '#cfd2cc'); for (const s of [-1, 1]) if (W > 1.5) { water(k, x + s * (W / 2 - 0.2), y + 0.02, z + 0.3, 0.26, 0.3, i); tree(k, x + s * (W / 2 - 0.14), y, z - 0.36, 0.12, 0.7, 'round', '#6f9a4a', i); } row(x, w, 0.42, (X) => { for (const b of [-0.38, 0.38]) k.box(X, y, z + b, 0.06, g, 0.06, '#3f4a50', i); }); lit(k, x, y + 0.03, z, w * 0.7, g - 0.06, 0.5, '#ffe9b8', i); k.block(x, y + g, z, w, h - g - 0.5, 0.88, '#5d7480', i); row(x, w, 0.17, (X) => k.box(X, y + g, z, 0.022, h - g - 0.5, 0.94, '#38434a', i)); for (let q = 0; q < 5; q++) k.box(x, y + g, z + (q / 4 - 0.5) * 0.8, w + 0.05, h - g - 0.5, 0.022, '#38434a', i); for (const q of [0, 0.5, 1]) k.box(x, y + g + (h - g - 0.5) * q - 0.05, z, w + 0.06, 0.12, 0.95, '#38434a', i); k.box(x, y + h - 0.45, z, w * 0.8, 0.45, 0.66, '#4a5860', i); for (const q of [-0.3, -0.1, 0.1, 0.3]) k.beacon(x + q * w * 0.9, y + h + 0.02, z);
      },
    ],
    garden: [
      (k, x, y, z, W, h, i) => {                           // a community garden on an empty lot: raised beds, a painted wall, a shed, a bench
        k.lawn(x, y, z, 1.06, 1.06, i); path(k, x, y, z + 0.12, 0.2, 0.8, i, '#d9cdb4'); k.box(x, y, z - 0.48, 1.04, 0.6, 0.06, '#b9654f', i); for (const [a, b, w, H, c] of [[-0.34, 0.06, 0.3, 0.3, '#2d62b8'], [-0.1, 0.12, 0.24, 0.36, '#5fb3c9'], [0.12, 0.05, 0.26, 0.26, '#f2c84a'], [0.34, 0.14, 0.24, 0.34, '#e58ab0'], [0.02, 0.3, 0.3, 0.2, '#ffffff']]) k.box(x + a, y + b, z - 0.445, w, H, 0.012, c, i); for (const s of [-1, 1]) for (let b = 0; b < 3; b++) { k.box(x + s * 0.32, y, z - 0.18 + b * 0.24, 0.34, 0.09, 0.15, '#a9784e', i); for (let q = 0; q < 4; q++) k.box(x + s * 0.32 - 0.12 + q * 0.08, y + 0.09, z - 0.18 + b * 0.24, 0.06, 0.05 + k.rnd() * 0.09, 0.09, k.pick(['#6f9a4a', '#86b050', '#5f8f4a', '#d8574a']), i); } k.box(x + 0.38, y, z - 0.36, 0.2, 0.26, 0.16, '#5f8fa0', i); gable(k, x + 0.38, y + 0.26, z - 0.36, 0.26, 0.22, 0.1, '#4f565c', '#5f8fa0', i); tree(k, x - 0.4, y, z + 0.46, 0.15, 0.75, 'round', '#6f9a4a', i); k.box(x + 0.1, y, z + 0.5, 0.7, 0.1, 0.012, '#8f9a9a', i);
      },
      (k, x, y, z, W, h, i) => {                           // a street basketball court behind a high fence
        path(k, x, y, z, 1.06, 1.06, i, '#b9beb9'); court(k, x, y + 0.01, z, 0.92, 0.74, k.pick(['#3f7fa3', '#4f8f6b', '#6a78b0']), i); for (const s of [-1, 1]) { for (let q = 0; q <= 4; q++) k.box(x - 0.5 + q * 0.25, y, z + s * 0.46, 0.02, 0.42, 0.02, '#8f9a9a', i); for (const f of [0.14, 0.28, 0.41]) k.box(x, y + f, z + s * 0.46, 1, 0.01, 0.01, '#aebcc0', i); for (const f of [0.14, 0.28, 0.41]) k.box(x + s * 0.5, y + f, z, 0.01, 0.01, 0.92, '#aebcc0', i); } k.bench(x - 0.2, y + 0.02, z - 0.41, i); k.bench(x + 0.2, y + 0.02, z - 0.41, i);
      },
    ],
    pond: [
      (k, x, y, z, W, h, i) => {                           // the big park: a lake between rocks, a low white bow bridge, elms and willows
        k.lawn(x, y, z, 1.1, 1.1, i); k.pond(x, y, z + 0.06, 0.5, 0.34, i); const N = 8, p = (t) => [x - 0.42 + t * 0.84, y + 0.05 + Math.sin(t * 3.1416) * 0.17]; for (let q = 0; q < N; q++) { const [a, b] = p(q / N), [c, d] = p((q + 1) / N); k.solid([a, b, z + 0.02], [c, d, z + 0.02], [c, d, z - 0.12], [a, b, z - 0.12], '#cfc6b4', i); for (const Z of [z + 0.02, z - 0.12]) { k.beam([a, b, Z], [c, d, Z], 0.035, '#f4f1e6', i); k.beam([a, b + 0.09, Z], [c, d + 0.09, Z], 0.018, '#f4f1e6', i); k.box(a, b, Z, 0.014, 0.09, 0.014, '#f4f1e6', i); } } for (const [a, b, r] of [[-0.42, 0.3, 0.13], [-0.28, 0.4, 0.09], [0.44, 0.34, 0.11]]) rock(k, x + a, y, z + b, r, i, '#8f8f88'); tree(k, x - 0.34, y, z - 0.4, 0.26, 1.25, 'round', '#5f8f4a', i, 0.38); tree(k, x + 0.08, y, z - 0.44, 0.22, 1.05, 'round', '#86a852', i, 0.38); willow(k, x + 0.42, y, z - 0.34, 0.18, 0.95, i); k.bench(x + 0.1, y, z + 0.46, i);
      },
    ],
    tree: [
      null,
      (k, x, y, z, W, h, i) => { k.lawn(x, y, z, 1, 1, i); tree(k, x, y, z, 0.38, 1.5, 'round', '#6f9a4a', i, 0.4); k.bench(x + 0.24, y, z + 0.3, i); },   // a plane tree
      (k, x, y, z, W, h, i) => { k.lawn(x, y, z, 1, 1, i); tree(k, x - 0.18, y, z - 0.12, 0.22, 1.2, 'tall', '#e0b93f', i, 0.32); tree(k, x + 0.22, y, z + 0.16, 0.2, 1.05, 'round', '#d9824a', i, 0.35); },   // autumn leaves
    ],
    meadow: [
      (k, x, y, z, W, h, i) => {                           // a ball field in the park: a sandy diamond with white bases, a small stand, tall elms
        k.lawn(x, y, z, W + 0.06, 1.1, i); const c = x - W * 0.12, q = 0.32, Z = z + 0.06; k.solid([c, y + 0.028, Z + q], [c + q, y + 0.028, Z], [c, y + 0.028, Z - q], [c - q, y + 0.028, Z], '#cf9f72', i); k.solid([c, y + 0.032, Z + q * 0.6], [c + q * 0.6, y + 0.032, Z], [c, y + 0.032, Z - q * 0.6], [c - q * 0.6, y + 0.032, Z], '#7fb050', i); for (const [a, b] of [[0, q * 0.86], [q * 0.86, 0], [0, -q * 0.86], [-q * 0.86, 0]]) k.box(c + a, y + 0.03, Z + b, 0.05, 0.014, 0.05, '#ffffff', i); k.rounded(c, y + 0.03, Z, 0.012, 0.05, 0.05, () => 1, '#cf9f72', i, 1, 10); for (const b of [0, 1, 2]) k.box(x + W * 0.32, y, z + 0.1 + b * 0.06, 0.5, 0.05 + b * 0.05, 0.06, '#8fa9b8', i); row(x, W, 0.72, (X, w, n) => { tree(k, X, y, z - 0.42, 0.26, 1.2 + k.rnd() * 0.25, 'round', n % 3 ? '#6f9a4a' : '#86a852', i, 0.38); if (n % 2) k.quietTree(X, y, z + 0.44, 0.6); });
      },
    ],
    corner: [
      (k, x, y, z) => { k.lawn(x, y, z, 1.2, 1.2); path(k, x, y, z + 0.08, 0.94, 0.7, undefined, '#cfd2cc'); k.box(x - 0.22, y + 0.06, z + 0.02, 0.3, 0.17, 0.17, '#dfe5e6'); k.box(x - 0.22, y + 0.12, z + 0.11, 0.24, 0.07, 0.012, '#2d62b8'); for (const s of [-0.09, 0.09]) k.box(x - 0.22 + s, y + 0.02, z + 0.1, 0.06, 0.06, 0.02, '#2c3234'); parasol(k, x - 0.22, y + 0.18, z, '#2d62b8', undefined, 0.26); for (const [a, c] of [[0.16, '#2f6b52'], [0.42, '#2f6b52']]) { parasol(k, x + a, y + 0.02, z + 0.2, c, undefined, 0.13); } tree(k, x + 0.32, y, z - 0.36, 0.3, 1.35, 'round', '#6f9a4a', undefined, 0.4); tree(k, x - 0.38, y, z - 0.42, 0.2, 1, 'tall', '#e0b93f', undefined, 0.35); },   // a food cart and small tables
      null,
      (k, x, y, z) => { k.lawn(x, y, z, 1.2, 1.2); path(k, x, y, z + 0.08, 0.9, 0.7, undefined, '#b9a48c'); k.box(x, y, z - 0.38, 0.9, 0.62, 0.1, '#7f8a8c'); for (let q = 0; q < 9; q++) k.box(x - 0.36 + q * 0.09, y + 0.05, z - 0.32, 0.05, 0.56, 0.02, q % 3 ? '#cfe8f2' : '#ffffff'); water(k, x, y + 0.01, z - 0.24, 0.84, 0.12); for (const q of [-0.32, 0.02, 0.36]) tree(k, x + q, y, z + 0.18, 0.17, 1, 'round', '#86a852', undefined, 0.5); for (const q of [-0.16, 0.2]) stools(k, x + q, y + 0.02, z + 0.2, undefined, '#f4f1e6', '#f4f1e6'); },   // a pocket park with a wall of falling water
    ],
  },
  kerb: {                                                  // plane, ginkgo and pear trees, old black iron lamps, hydrants
    light: '#ffe7bd', skip: [],
    lamp(k, x, y, z) { k.box(x, y, z, 0.075, 0.13, 0.075, '#2f3a3c'); k.box(x, y, z, 0.03, 1, 0.03, '#2f3a3c'); const P = [[0, 1], [0.05, 1.08], [0.13, 1.09], [0.17, 1.02]]; for (let q = 0; q < 3; q++) k.beam([x, y + P[q][1], z + P[q][0]], [x, y + P[q + 1][1], z + P[q + 1][0]], 0.022, '#2f3a3c'); lit(k, x, y + 0.92, z + 0.17, 0.08, 0.1, 0.08, '#fff3d6'); },
    tree(k, x, y, z, s = 1) { const r = k.rnd(); k.box(x, y, z, 0.2, 0.03, 0.2, '#6b5a4a'); if (r < 0.2) k.quietTree(x, y, z, 0.75 * s); else tree(k, x, y, z, 0.18 * s, (1 + k.rnd() * 0.2) * s, r < 0.4 ? 'tall' : 'round', r < 0.4 ? '#e0b93f' : k.pick(['#6f9a4a', '#86a852', '#5f8f4a']), undefined, 0.42); },
    side(k, x, y, a, b, m) { for (const [t, c] of [[0.2, m % 2 ? '#d0352c' : '#e6b93a'], [0.72, '#2d62b8']]) { const Z = a + (b - a) * t; if (t < 0.5) { k.box(x, y, Z, 0.06, 0.15, 0.06, c); k.box(x, y + 0.09, Z, 0.11, 0.035, 0.035, c); k.box(x, y + 0.15, Z, 0.04, 0.03, 0.04, c); } else { k.box(x, y, Z, 0.11, 0.17, 0.11, c); k.box(x, y + 0.17, Z, 0.09, 0.04, 0.1, c); } } },
    quay: [(k, x, y, z) => { k.bench(x - 0.25, y, z); k.bench(x + 0.25, y, z); }, (k, x, y, z) => { k.flowers(x - 0.2, y, z, 0.5, 0.34); tree(k, x + 0.35, y, z, 0.22, 1.1, 'round', '#86a852'); }, (k, x, y, z) => { parasol(k, x - 0.2, y, z, '#2d62b8', undefined, 0.22); parasol(k, x + 0.28, y, z + 0.05, '#f4f1e6', undefined, 0.22); }],
  },
  block: { size: [-42, 50, -43, 27], land: [] },
  tells: {     // what each model and its other versions are, for the person who walks past
    tree: ['Street pear tree', null, 'A plane tree', 'Autumn leaves'],
    meadow: [null, 'A ball field in the park|A sandy diamond with white bases, a small stand, tall elms'],
    house: ['Brownstone|Joined to its neighbours, with a stoop and a cornice', 'Two narrow brick houses of the 1830s|White door frames, shutters, chimneys, small dormers, an iron fence', 'A wooden house of the outer boroughs|Pale boards, a front porch, a pointed roof, a back yard tree'],
    garden: [null, 'A community garden on an empty lot|Raised beds, a painted wall, a shed, a bench', 'A street basketball court behind a high fence'],
    shop: ['Walk-up|Shop front, fire escape, water tank', 'A cast iron loft|Rows of columns and tall windows, a heavy cornice, an iron stair down the front', 'The corner store|Flowers and fruit under a long awning, brick flats with bay windows above'],
    pond: [null, 'The big park|A lake between rocks, a low white bow bridge, elms and willows'],
    office: ['Setback tower|Setback tower, stepped like a wedding cake', 'White brick flats of the 1960s|Long balconies, corner windows, a canopy over the door', 'An old printing house|Brown brick, very large windows, a roof garden with string lights and a water tank'],
    round: ['Flatiron|A wedge like the Flatiron Building', 'A grand apartment house of the 1920s|Limestone foot, warm brick, terraces near the top, chimneys and a tank house'],
    twin: ['Twin-top flats|A park-side apartment house with two temple tops', 'Two riverside glass blocks that lean apart as they rise|Joined by a bridge with a pool'],
    cocoon: ['Art Deco crown|Brick shaft, steel crown with sunburst windows, needle', 'A dark steel and glass office of the 1950s on open columns|Over a square with a pool and trees'],
    sky: ['Glass supertall|A glass tower whose corners fold into eight tall triangles'],
  },
  secrets: [   // stories about the city, for the person who walks there
    { kind: 'gem', sign: 'Lady Liberty', title: 'Built with small change', text: 'The statue was a present from France and came in 214 crates. New York had no money for the base, until 120,000 people sent in what they had, mostly less than a dollar each.', link: 'https://en.wikipedia.org/wiki/Statue_of_Liberty' },
    { kind: 'gem', sign: 'Brooklyn Bridge', title: 'The woman who finished it', text: 'When the chief engineer fell ill, his wife Emily Roebling took over much of his work. The bridge opened on 24 May 1883. A year later 21 elephants walked across it.', link: 'https://en.wikipedia.org/wiki/Brooklyn_Bridge' },
    { kind: 'plaque', sign: 'Empire State', title: '410 days', text: 'The Empire State Building was finished in 410 days, in 1931. Airships were meant to tie up at its tip, but the wind up there was too strong.', link: 'https://en.wikipedia.org/wiki/Empire_State_Building' },
    { kind: 'shop', sign: 'Pizza', title: 'Fold it', text: 'A New York slice is soft enough to fold in half and eat on the street. Many people swear that the secret is the tap water of the city.', link: 'https://en.wikipedia.org/wiki/New_York-style_pizza' },
    { kind: 'plaque', sign: 'Central Park', title: 'Nothing here is wild', text: 'Every lake and hill path in Central Park was planned, after a design that won a contest in 1858. A village of mostly Black families, Seneca Village, was torn down for it.', link: 'https://en.wikipedia.org/wiki/Central_Park' },
    { kind: 'gem', sign: 'Subway', title: 'The trains that never sleep', text: 'The subway opened on 27 October 1904. No other metro in the world has more stations, and trains run all day and all night.', link: 'https://en.wikipedia.org/wiki/New_York_City_Subway' },
    { kind: 'plaque', sign: 'Ellis Island', title: 'Twelve million new starts', text: 'From 1892 to 1954 about 12 million people came to America through Ellis Island. The first was Annie Moore from Ireland, 17 years old.', link: 'https://en.wikipedia.org/wiki/Ellis_Island' },
    { kind: 'gem', sign: 'Hip-hop', title: 'A party in the Bronx', text: 'On 11 August 1973 Cindy Campbell gave a party in her house in the Bronx, and her brother DJ Kool Herc played the records. It is remembered as the birthday of hip-hop.', link: 'https://en.wikipedia.org/wiki/Hip-hop' },
    { kind: 'gem', sign: 'Stonewall', title: 'The night people stood up', text: 'On 28 June 1969 guests of the Stonewall Inn fought back when the police came. A year later people marched to remember it: the first Pride.', link: 'https://en.wikipedia.org/wiki/Stonewall_riots' },
    { kind: 'gem', sign: 'High Line', title: 'A garden on the rails', text: 'Goods trains once ran above these streets. The old line was about to be torn down when Joshua David and Robert Hammond started a group to save it. Since 2009 it is a park.', link: 'https://en.wikipedia.org/wiki/High_Line' },
    { kind: 'shop', sign: 'Bagel', title: 'First boiled, then baked', text: 'Jewish families from Poland brought the bagel to New York. It is boiled before it is baked, which makes it chewy. For decades one union of bakers made nearly all of them.', link: 'https://en.wikipedia.org/wiki/Bagel' },
    { kind: 'lantern', sign: 'Harlem', title: 'The sound of Harlem', text: 'In the 1920s Harlem was full of new music, books and art by Black Americans. Langston Hughes wrote here, and Duke Ellington played.', link: 'https://en.wikipedia.org/wiki/Harlem_Renaissance' },
  ],
  places: [{ name: 'Statue of Liberty', is: 'A gift from France from 1886, with its base 93 metres high', at: [-27.6, 16.4, 5] }, { name: 'Empire State Building', is: '102 floors from 1931, for almost 40 years the tallest in the world', at: [27.8, 25.1, -8] }, { name: 'Brooklyn Bridge', is: 'Bridge from 1883, for 20 years the longest of its kind', at: [5.2, 10.9, -21.8] }],   // each gets a small pin that opens Google Maps
  landmarks({ sail, THREE, add, slab, std, scene, box, block, beam, beacon, rnd, parkMat, onMode }) {
    add(slab(8.4, 12, 3.6, 0.05), parkMat, -27.6, 0, 5); add(slab(9, 11, 3, 0.05), parkMat, 27.8, 0, -8); add(slab(15, 13, 5, 1.1), parkMat, 41.5, -1.2, -35.5);
    // Statue of Liberty
    { const copper = std({}), gold = new THREE.MeshBasicMaterial({}), stone = std({ color: '#cbbda3', flatShading: true }), dark = std({ color: '#8d8069' }), G = new THREE.Group(); G.position.set(-27.6, 0.05, 5); G.rotation.y = 0.5; scene.add(G);
      onMode((mode, c) => { copper.color.set(c.copper); copper.emissive.set(c.shine); gold.color.set(c.flame); });
      const put = (g, m, x, y, z) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; G.add(o); return o; }, V = (p) => new THREE.Vector3(...p);
      const limb = (a, b, ra, rb, m = copper) => { const A = V(a), B = V(b), D = B.clone().sub(A), o = put(new THREE.CylinderGeometry(rb, ra, D.length(), 14), m, ...A.clone().add(B).multiplyScalar(0.5).toArray()); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.normalize()); return o; };
      const star = new THREE.Shape(); for (let k = 0; k < 22; k++) { const a = (k / 22) * 6.28319, r = k % 2 ? 2.75 : 3.7; star[k ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } put(new THREE.ExtrudeGeometry(star, { depth: 0.7, bevelEnabled: false }).rotateX(-Math.PI / 2), stone, 0, 0, 0);
      const pier = (y, h, a, b, m = stone) => put(new THREE.CylinderGeometry(b * 0.7071, a * 0.7071, h, 4, 1).rotateY(Math.PI / 4), m, 0, y + h / 2, 0);
      pier(0.7, 0.5, 3.7, 3.4); pier(1.2, 2.3, 2.9, 2.5); pier(3.5, 0.18, 2.8, 2.8); pier(3.68, 0.9, 2.1, 2.1, dark); for (const s of [-1, 1]) for (const t of [-1, -0.34, 0.34, 1]) { put(new THREE.BoxGeometry(0.24, 0.9, 0.24), stone, t * 1.05, 4.13, s * 1.05); put(new THREE.BoxGeometry(0.24, 0.9, 0.24), stone, s * 1.05, 4.13, t * 1.05); } pier(4.58, 0.22, 2.8, 2.8); pier(4.8, 0.4, 2.3, 2.2);
      const F = 5.2, prof = [[1.12, 0], [1.16, 0.3], [1.06, 1.6], [0.98, 3], [0.9, 4.3], [0.86, 5.2], [0.84, 5.8], [0.66, 6.35], [0.3, 6.65], [0.24, 7]].map((p) => new THREE.Vector2(...p));
      const robe = new THREE.LatheGeometry(new THREE.SplineCurve(prof).getPoints(40), 96), rp = robe.attributes.position; for (let i = 0; i < rp.count; i++) { const x = rp.getX(i), y = rp.getY(i), z = rp.getZ(i), a = Math.atan2(x, z), k = 1 + 0.085 * Math.max(0, 1 - y / 6.2) * Math.sin(a * 13 + y * 0.5) + 0.03 * Math.max(0, 1 - y / 6.6) * Math.sin(a * 29); rp.setXYZ(i, x * k, y, z * k * 0.82); } robe.computeVertexNormals(); put(robe, copper, 0, F, 0);
      for (let k = 0; k < 5; k++) put(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0.72, 6.2 - k * 0.14, 0.1], [0.45, 5.7 - k * 0.3, 0.72], [-0.15, 4.7 - k * 0.34, 0.86], [-0.75, 3.9 - k * 0.36, 0.55], [-0.98, 3.6 - k * 0.36, 0]].map(V)), 20, 0.085, 6), copper, 0, F, 0);
      put(new THREE.SphereGeometry(0.44, 20, 16).scale(0.92, 1.22, 1), copper, 0, F + 7.3, 0.04); put(new THREE.SphereGeometry(0.3, 12, 10), copper, 0, F + 7.2, -0.36); put(new THREE.ConeGeometry(0.08, 0.26, 6), copper, 0, F + 7.28, 0.48);
      put(new THREE.CylinderGeometry(0.54, 0.47, 0.24, 20), copper, 0, F + 7.62, 0.02); for (let k = -3; k <= 3; k++) { const a = k * 0.42, s = [Math.sin(a), Math.cos(a) * 0.92, 0.28]; limb([s[0] * 0.42, F + 7.55 + s[1] * 0.28, s[2] * 0.6], [s[0] * 1.3, F + 7.55 + s[1] * 1.15, s[2] * 1.5], 0.085, 0.015); }
      limb([-0.6, F + 6.05, 0], [-0.98, F + 7.5, 0.12], 0.4, 0.29); limb([-0.96, F + 7.4, 0.12], [-1.1, F + 8.9, 0.2], 0.25, 0.15); put(new THREE.SphereGeometry(0.2, 10, 8), copper, -1.1, F + 8.95, 0.2);
      limb([-1.1, F + 8.6, 0.2], [-1.12, F + 9.5, 0.2], 0.08, 0.2); put(new THREE.CylinderGeometry(0.38, 0.3, 0.14, 16), copper, -1.12, F + 9.55, 0.2); put(new THREE.CylinderGeometry(0.2, 0.22, 0.25, 12), copper, -1.12, F + 9.72, 0.2); put(new THREE.SphereGeometry(0.3, 12, 10).scale(1, 0.9, 1), gold, -1.12, F + 10.02, 0.2); put(new THREE.ConeGeometry(0.24, 0.7, 10), gold, -1.12, F + 10.5, 0.2);
      limb([0.62, F + 6, 0], [1.02, F + 4.9, 0.25], 0.36, 0.3); limb([1.02, F + 4.9, 0.25], [0.72, F + 4.75, 0.95], 0.27, 0.17); const t = put(new THREE.BoxGeometry(0.85, 1.45, 0.18), copper, 0.86, F + 5.35, 0.78); t.rotation.set(-0.22, 0.45, 0.16); }
    // Empire State Building
    { const X = 27.8, Z = -8, L = '#dcd2be', T = '#f0e9da', S = '#aeb8c0', tier = (y, w, h, d) => { block(X, y, Z, w, h, d, L, -1); box(X, y + h - 0.06, Z, w + 0.06, 0.1, d + 0.06, T); };
      tier(0.05, 7.2, 1.35, 3.6); tier(1.4, 5.6, 2.6, 3.1); tier(4, 4.8, 1.3, 2.8); tier(5.3, 4.2, 1.1, 2.6); tier(6.4, 3.5, 10, 2.35); tier(16.4, 2.9, 1.1, 2.0); tier(17.5, 2.3, 0.7, 1.7);
      for (const s of [-1, 1]) { block(X + s * 1.2, 6.4, Z, 0.95, 9.2, 2.65, L, -1); for (const x of [-1.6, -0.8, -0.45, 0, 0.45, 0.8, 1.6]) box(X + x, 6.4, Z + s * (Math.abs(x) > 0.7 ? 1.33 : 1.18), 0.1, Math.abs(x) > 0.7 ? 9.2 : 10, 0.06, T); for (const z of [-0.8, -0.27, 0.27, 0.8]) box(X + s * 1.76, 6.4, Z + z, 0.06, 9.6, 0.1, T); }
      const crown = std({ color: '#cfd8de' }), cyl = (a, b, h, y) => { add(new THREE.CylinderGeometry(a, b, h, 16), crown, X, y + h / 2, Z).castShadow = true; }; onMode((mode) => crown.emissive.set(mode === 'night' ? '#8a93c8' : '#000'));
      box(X, 18.2, Z, 1.3, 0.5, 1.2, S); cyl(0.42, 0.5, 2.0, 18.7); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) beam([X + a * 0.62, 18.6, Z + b * 0.62], [X + a * 0.4, 20.5, Z + b * 0.4], 0.2, S); cyl(0.5, 0.5, 0.25, 20.7); cyl(0.12, 0.42, 0.65, 20.95); cyl(0.05, 0.12, 3.2, 21.6); beacon(X, 24.9, Z); }
    // Brooklyn Bridge, from the back of the island to the far shore
    { const A = new THREE.Vector3(-8, 0, -17), B = new THREE.Vector3(37.5, 0, -33.5), u = B.clone().sub(A).normalize(), at = (t, y, s = 0) => { const p = A.clone().lerp(B, t); return [p.x - u.z * s, y, p.z + u.x * s]; }, T = [0.29, 0.618], top = 10.6, deck = 3.6, St = '#b89f82', C = '#6d6258';
      const cab = (t) => t < T[0] ? 3.7 + (top - 3.7) * Math.pow((t - 0.11) / (T[0] - 0.11), 1.5) : t > T[1] ? 3.7 + (top - 3.7) * Math.pow((0.97 - t) / (0.97 - T[1]), 1.5) : 4.2 + (top - 4.2) * Math.pow((t - (T[0] + T[1]) / 2) / ((T[1] - T[0]) / 2), 2);
      for (const t of T) { for (const s of [-1.5, 0, 1.5]) beam(at(t, -1.2, s), at(t, top, s), 0.85, St); beam(at(t, -1.2, -2), at(t, -1.2 + 0.01, 2), 1.6, St); for (const s of [-0.75, 0.75]) { for (const q of [-1, 1]) beam(at(t, 7.4, s + q * 0.42), at(t, 8.7, s), 0.5, St); } for (const [y, w] of [[2.9, 2], [9.1, 2], [9.8, 2], [10.5, 2.25]]) beam(at(t, y, -w), at(t, y, w), y > 10 ? 0.5 : 0.8, St); }
      for (const s of [-1.5, 1.5]) { for (let i = 0; i < 60; i++) { const t = 0.11 + (i / 60) * 0.86, v = t + 0.86 / 60; beam(at(t, cab(t), s), at(v, cab(v), s), 0.16, C); if (i % 2) beam(at(t, deck, s), at(t, cab(t), s), 0.05, C); } for (const t of T) for (let j = 1; j < 7; j++) for (const q of [-1, 1]) beam(at(t, top - 0.2, s), at(t + q * j * 0.018, deck, s), 0.045, C); beam(at(0.11, deck, s), at(0.97, deck, s), 0.35, '#8a7a68'); }
      for (const s of [-1, -0.35, 0.35, 1]) beam(at(0.11, deck, s), at(0.97, deck, s), 0.62, '#9b8d7c'); for (const [a, b] of [[0.11, -0.02], [0.97, 1.02]]) for (const s of [-1, 0, 1]) beam(at(a, deck, s), at(b, 0, s), 0.9, St); }
    for (let i = 0; i < 16; i++) block(37.2 + (i % 5) * 2.2, -0.1, -36 - Math.floor(i / 5) * 1.75, 1.5, 1.2 + rnd() * 3, 1.5, ['#c5735a', '#dab093', '#e6d5ba'][i % 3], -1);
    // harbour ferries
    for (const way of [[[-64, 25], [64, 26]], [[-46, -40], [-54, 30]]]) sail(way, 1.6, () => { const x = 0, z = 0, O = '#e8762c'; box(x, -1.2, z, 7, 0.9, 2, O); box(x, -0.3, z, 6, 0.55, 1.8, O); box(x, 0.25, z, 5.2, 0.5, 1.6, '#f2ead8'); box(x, 0.75, z, 4.4, 0.35, 1.3, O); box(x, 1.1, z, 0.6, 0.7, 0.6, '#2b3a48'); for (const y of [-0.1, 0.42]) box(x, y, z, 5.4, 0.18, 1.84, '#2b3a48'); });
  },
  trees({ rnd, quietTree, greenTree }) {
    for (let i = 0; i < 64; i++) { const left = i % 2, a = rnd() * 6.283, q = left ? 0.8 + rnd() * 0.17 : 0.88 + rnd() * 0.1; (rnd() < 0.6 ? quietTree : greenTree)((left ? -27.6 : 27.8) + Math.cos(a) * 4 * q * (left ? 1 : 1.04), 0.05, (left ? 5 : -8) + Math.sin(a) * (left ? 5.7 : 4.9) * q, 0.8 + rnd() * 0.6); }
    for (let i = 0; i < 24; i++) greenTree(60 + rnd() * 12, -0.1, -46.8 + rnd() * 0.8 - (i % 2) * 10.4, 1 + rnd());
  },
  backdrop({ THREE, far, rnd, onMode }) {                   // the far shore: a hazy line of towers
    const at = [], paint = [];
    for (let i = 0; i < 300; i++) {
      const back = i % 2, a = -1.2 + (i / 300) * 2.1, hill = Math.exp(-(((a - 0.1) / 0.17) ** 2)), h = 5 + rnd() * 8 + hill * (8 + rnd() * 36) * (back ? 1 : 0.7), w = 2.5 + rnd() * 3, R = back ? 590 : 580, cx = 10 + Math.sin(a) * R, cz = 51 - Math.cos(a) * R, ux = Math.cos(a) * w, uz = Math.sin(a) * w;
      for (const [s, y] of [[-1, 0], [1, 0], [1, 1], [-1, 0], [1, 1], [-1, 1]]) { at.push(cx + s * ux, y ? h : -3, cz + s * uz); paint.push([y ? h : 0, back]); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(at.length), 3)); far.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide })));
    onMode((mode, c, low) => { const f = new THREE.Color(c.far), col = g.attributes.color; paint.forEach(([h, back], i) => { const k = f.clone().lerp(low, h ? Math.max(back ? 0.5 : 0.3, 0.85 - h / 40) : 1); col.setXYZ(i, k.r, k.g, k.b); }); col.needsUpdate = true; });
  },
  flat: {
    look: {
      day: { sky: ['#86c0ea', '#e6eff8'], orb: '#fff4c2', bridge: '#b08e6e', cable: '#8c7258', far: '#b8cddb', ink: '#17324a', walls: ['#a85e48', '#e0d3bb', '#c99d80', '#8f5240', '#cfd6da'], win: '#fff1c4', dim: '#00000016', ground: '#565f6a', label: '#ffffff', copper: '#4f9f8a', shade: '#3c8272', stone: '#a5957c', tower: '#8796a3', trim: '#dfe6ea', flame: '#f0a81c', plot: '#6092b5' },
      night: { sky: ['#0f1a40', '#6c99d2'], orb: '#e4edff', bridge: '#54436a', cable: '#787e96', far: '#484f6c', ink: '#eef4ff', walls: ['#2c3143', '#363a4b', '#22304f', '#343846', '#1d2946'], win: '#cfe6ff', dim: '#ffffff10', ground: '#12162e', label: '#eef4ff', copper: '#62b8a0', shade: '#3f8877', stone: '#6d6283', tower: '#8b93c4', trim: '#d5daf5', flame: '#ffd76a', plot: '#475bab' },
    },
    back: (c, mode, G) => { const Y = G - 128, tower = (x) => `<path fill="${c.bridge}" fill-rule="evenodd" d="M${x - 19} ${G}V${Y}h38V${G}zM${x - 13} ${G - 58}V${Y + 34}q1-12 5-17 4 5 5 17V${G - 58}zM${x + 3} ${G - 58}V${Y + 34}q1-12 5-17 4 5 5 17V${G - 58}zM${x - 13} ${G}v-46h10v46zM${x + 3} ${G}v-46h10v46z"/><path fill="${c.bridge}" d="M${x - 22} ${Y - 5}h44v7h-44z"/>`; let s = '';
      for (let i = 1; i < 16; i++) { const t = i / 8 - 1, x = 462 + t * 88; s += `M${x} ${G - 52}V${(G - 62 - 64 * t * t).toFixed(1)}`; } for (const x of [374, 550]) for (let j = 1; j < 6; j++) s += `M${x} ${Y}L${x - j * 13} ${G - 52}M${x} ${Y}L${x + j * 13} ${G - 52}`;
      return `${mode === 'day' ? `<circle cx="500" cy="72" r="30" fill="${c.orb}"/>` : `<circle cx="500" cy="52" r="18" fill="${c.orb}"/>`}<g fill="none" stroke="${c.cable}"><path stroke-width=".8" d="${s}"/><path stroke-width="2.4" d="M250 ${G - 54}Q340 ${G - 70} 374 ${Y}Q462 ${G + 4} 550 ${Y}Q584 ${G - 70} 674 ${G - 54}"/></g>${tower(374)}${tower(550)}<path fill="${c.cable}" d="M230 ${G - 54}h464v6h-464z"/>`; },
    landmarks: (c, mode, G) => `<g transform="translate(262 ${G})scale(1.14)"><path fill="${c.stone}" d="M-27 0l3-12h48l3 12zM-17-12l3-34h28l3 34zM-18-46h36v-5h-36zM-13-51h26v-7h-26z"/><path fill="${c.copper}" d="M-13-58Q-10-84-11-103q0-9 6-11l-1-3h12l-1 3q7 2 7 11Q13-84 14-58z"/><path fill="none" stroke="${c.shade}" stroke-width="1.300" d="M-8-59q3-22 1-34M-2-59q2-20 0-28M5-59q1-18-1-24M10-59q-1-14-2-20M9-108Q0-92-10-86"/><path fill="${c.copper}" d="M-11-101l-7-37 5-2 8 28zM-19-138h7v-3h-7zM-6-124a6 7.500 0 1 0 12 0 6 7.500 0 1 0-12 0z"/><path stroke="${c.copper}" stroke-width="1.700" stroke-linecap="round" d="M-5-128l-8-3M-4-130l-6-7M-2-132l-3-9M0-132v-10M2-132l3-9M4-130l6-7M5-128l8-3"/><path fill="${c.shade}" d="M8-107l9 3-4 17-9-3z"/><path fill="${c.flame}" d="M-15.500-155q6 8 3 14h-6q-3-6 3-14z"/></g>`
      + `<g transform="translate(640 ${G})"><path fill="${c.tower}" d="M-27 0v-16h5v-22h4v-13h3V-150h3v-11h4v-8h4v-6h2l1.500-17h3L4-175h2v6h4v8h4v11h3v99h3v13h4V-16h5V0zM-1-190h2v-32h-2z"/><path stroke="${c.trim}" stroke-width="1.200" opacity=".75" d="M-9 0V-150M-5 0V-160M0 0V-168M5 0V-160M9 0V-150"/><path fill="${c.trim}" d="M-4-177h8v3h-8zM-3-190h6v2h-6z"/><circle class="b" cy="-222" r="1.800" fill="#ff4a3d"/></g>`,
    line: { body: '#d5dade', stripe: '#2d62b8', glass: '#26333f' },
  },
};
