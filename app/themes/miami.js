// Miami: Freedom Tower, One Thousand Museum, Miami Tower, Cape Florida lighthouse, a cruise ship and South Beach.
// Seen from the ocean: the beach is in front, the bay and the Brickell skyline are behind.
import { banyan, basin, court, flats, gable, hedge, hip, lit, parasol, path, pavilion, piers, podium, rock, row, sash, slabs, stall, stools, strips, tree, water } from '../parts.js';
const PAINT = ['#f9b8c4', '#b4e4d1', '#fde7a3', '#b2dcf1', '#fccfab', '#fffaf0', '#d9c8ee', '#93d9d4'], ROOFS = ['#cf6b45', '#d98056', '#b9583a'], NEON = ['#ff5fa8', '#2fd9e0', '#ffb13d', '#a77bff'], W0 = '#fffdf8', POOL = '#35c8dc';
const TAU = 6.28319, pow = (v, e) => Math.sign(v) * Math.pow(Math.abs(v), e);
// a soft-cornered floor plan: e near 1 is an oval, near 0.2 a box
const plan = (n, x, z, a, b, e) => (u, q = 0) => { const t = (u / n) * TAU; return [x + pow(Math.cos(t), e) * (a + q), z + pow(Math.sin(t), e) * (b + q)]; };
// one floor slab with a visible edge
function plate(k, n, f, q, y, h, X, Z, col, i) {
  for (let u = 0; u < n; u++) { const a = f(u + 1, q), b = f(u, q); k.solid([a[0], y, a[1]], [b[0], y, b[1]], [b[0], y + h, b[1]], [a[0], y + h, a[1]], col, i); for (const Y of [y, y + h]) k.solid([a[0], Y, a[1]], [b[0], Y, b[1]], [X, Y, Z], [X, Y, Z], col, i); }
}
// a glass skin between two floor plans, with windows that line up all the way around
function skin(k, n, f, g, y, H, per, v0, v1, col, i) {
  const c = Math.max(2, Math.round(per / 0.17 / 2) * 2) / n;
  for (let u = 0; u < n; u++) { const a = f(u + 1), b = f(u), d = g(u), e = g(u + 1); k.wall([a[0], y, a[1]], [b[0], y, b[1]], [d[0], y + H, d[1]], [e[0], y + H, e[1]], col, i, [(u * c) / 16, v0 / 16, ((u + 1) * c) / 16, v1 / 16]); }
}
// a palm. Royal: straight pale trunk with a green neck. Coconut: thin brown trunk that leans.
function palm({ beam, solid }, x, y, z, s, turn, i, royal = true) {
  const lean = royal ? 0 : 0.24 * s, X = x + Math.cos(turn) * lean, Z = z + Math.sin(turn) * lean, top = y + 0.86 * s, n = royal ? 8 : 7;
  if (royal) { beam([x, y, z], [x, y + 0.66 * s, z], 0.085 * s, '#cfc8ba', i); beam([x, y + 0.66 * s, z], [x, top, z], 0.07 * s, '#7cb84a', i); } else beam([x, y, z], [X, top, Z], 0.065 * s, '#a07c55', i);
  for (let k = 0; k < n; k++) {
    const a = turn + (k / n) * TAU, c = Math.cos(a), d = Math.sin(a), w = 0.08 * s, L = 0.24 * s, up = royal ? 0.15 : 0.09, col = k % 2 ? '#2f9152' : '#4bb065', P = (r, h, q) => [X + c * r - d * q, top + h * s, Z + d * r + c * q];
    solid(P(0, 0, -w * 0.4), P(0, 0, w * 0.4), P(L, up, w), P(L, up, -w), col, i); solid(P(L, up, -w), P(L, up, w), P(L * 1.95, up - 0.2, 0), P(L * 1.95, up - 0.2, 0), col, i);
  }
}
export default {
  id: 'miami', city: 'Miami', country: 'United States',
  signFont: '"Righteous",sans-serif', fontUrl: 'https://fonts.googleapis.com/css2?family=Righteous&display=swap', fontSample: 'JanFebMrApyulgSOctNovDec COMMIT HOTEL MERGE CAFE PUSH MANGO SALSA KEY LIME',
  quiet: 'Royal palm', quietLine: 'Quiet days grow a royal palm.',
  modelNames: { house: 'Pastel bungalow', shop: 'Art Deco hotel', office: 'Collins Avenue hotel', round: 'Bayfront condo', twin: 'Brickell twins', cocoon: 'Sail tower', sky: 'Stacked glass tower' },
  // clear winter sky, strawberry season, spring sun, bougainvillea, mango, royal poinciana, warm sea, thunderstorm, mangrove, jacaranda, key lime, flamingo
  monthColors: ['#4a9ddb', '#f59ab5', '#f8cb3c', '#b5378f', '#f79f35', '#df4030', '#12adb0', '#5560b5', '#2c8a60', '#9a7fd3', '#a9d150', '#ee5a8a'], darkText: [1, 2, 4, 10],
  look: {
    day: { top: '#1f98e6', low: '#e6f6f8', water: '#17b7c3', land: '#f4e5c4', road: '#7d868f', plot: '#e6ecf1', park: '#7cc068', sun: '#fffaf0', sunI: 2.5, hemi: 1.6, win: 0, neon: 0.9, hemiSky: '#ffffff', hemiGround: '#c0cdd7', glow: '#000000', quiet: '#4bb065', trees: '#4f9f56', far: '#7fb6cf', cloud: '#ffffff' },
    night: { top: '#150f4a', low: '#8a78f0', water: '#2b2f86', land: '#717897', road: '#343c5d', plot: '#7982a3', park: '#2f6f70', sun: '#a9bcff', sunI: 1.2, hemi: 1.3, win: 1.25, neon: 1.6, hemiSky: '#99a9e6', hemiGround: '#464f74', glow: '#191d2d', quiet: '#3a8f74', trees: '#2f7a68', far: '#38467d', cloud: '#b0bceb' },
  },
  paint: PAINT, roofs: ROOFS, offices: ['#fffaf0', '#fdeedd', '#e9f4f4', '#fff3f0', '#f3efe4'],
  signs: [['COMMIT', '#ff4f93', '#fff'], ['HOTEL', '#0fa7b4', '#fff'], ['MERGE', '#fff6e4', '#e0357c'], ['CAFE', '#6b3a2a', '#ffe3b0'], ['PUSH', '#6a4fd0', '#fff'], ['MANGO', '#ffb52e', '#8a2b10'], ['SALSA', '#e2382c', '#fff'], ['KEY LIME', '#b6e06a', '#1d5a2c']],
  line: { body: '#ffffff', stripe: '#ff5fa8' },
  density: 4744,                                          // people per km2, sets how crowded the pavements are
  street: { blocks: { car: 2.6, taxi: 0.4, bus: 0.2, scooter: 0.8, bicycle: 1.2 }, ring: { car: 9, taxi: 1, bus: 2 }, people: { person: 13 }, paint: { car: ['#ff8fb3', '#6fd3cf', '#ffffff', '#ffd35a', '#e2382c', '#7fb8e8', '#f4efe6'], taxi: ['#f7c325'], bus: ['#ffffff', '#ff8a4a'], scooter: ['#ff5fa8', '#2fbfc6', '#fff3d8'] } },
  roads: [{ w: 1.7, path: [[20.9, 10.8], [28, 14.9]] }, { w: 1.1, circle: [48, 26.5, 4.9, 3.1] }],
  beach: true,
  models: {
    tree(k, x, y, z, W, h, i) { k.lawn(x, y, z, 1, 1, i); palm(k, x + k.rnd() * 0.3 - 0.15, y, z + k.rnd() * 0.3 - 0.15, 1.1 + k.rnd() * 0.5, k.rnd() * TAU, i); },
    // a flat-roofed bungalow with sun ledges and a stepped front, or a Mediterranean one with roof tiles
    house({ box, block, solid, rnd, pick }, x, y, z, W, h, i) {
      const col = pick(PAINT), trim = pick(PAINT), w = 0.9, d = 0.76;
      if (rnd() < 0.35) { const e = h * 0.66, m = y + e, a = w / 2 + 0.05, b = d / 2 + 0.06, c = pick(ROOFS), T = y + h; block(x, y, z, w, e, d, pick(['#fff3dc', '#fde2c0', '#f9c9b0']), i);
        solid([x - a, m, z + b], [x + a, m, z + b], [x + a * 0.5, T, z], [x - a * 0.5, T, z], c, i); solid([x + a, m, z - b], [x - a, m, z - b], [x - a * 0.5, T, z], [x + a * 0.5, T, z], c, i); solid([x + a, m, z + b], [x + a, m, z - b], [x + a * 0.5, T, z], [x + a * 0.5, T, z], c, i); solid([x - a, m, z - b], [x - a, m, z + b], [x - a * 0.5, T, z], [x - a * 0.5, T, z], c, i); return; }
      const e = h * 0.8; block(x, y, z, w, e, d, col, i); box(x, y + e - 0.05, z, w + 0.05, 0.05, d + 0.05, W0, i);
      box(x, y + e, z + d / 2 - 0.05, 0.42, h * 0.1, 0.1, col, i); box(x, y + e, z + d / 2 - 0.05, 0.2, h - e, 0.12, trim, i);
      box(x, y + e * 0.58, z + 0.06, w + 0.08, 0.04, d + 0.04, trim, i); box(x, y, z + d / 2 + 0.01, 0.2, Math.min(0.34, e * 0.5), 0.04, '#5b8f99', i);
    },
    // three bays, sun ledges like eyebrows, a tall middle with the sign, and neon lines at night
    shop({ box, block, sign, glow, solid, rnd, pick }, x, y, z, W, h, i) {
      const col = pick(PAINT), trim = pick(PAINT.filter((c) => c !== col)), neon = pick(NEON), w = 0.98, d = 0.78, Z = z - 0.08, F = Z + d / 2, e = h * 0.84, p = 0.4, n = Math.max(2, Math.round((e - p) / 0.52)), s = (e - p) / n;
      box(x, y, z + 0.02, 1.04, 0.07, 1.02, '#f1e3d3', i); block(x, y, Z, w, e, d, col, i);
      box(x, y + p - 0.06, z + 0.16, w, 0.05, 0.62, trim, i); for (const q of [-0.44, 0.44]) box(x + q, y, F + 0.18, 0.04, p, 0.04, W0, i);
      for (let k = 1; k <= n; k++) { const Y = y + p + k * s - 0.09; for (const q of [-1, 1]) box(x + q * 0.35, Y, F + 0.03, 0.32, 0.045, 0.13, k === n ? trim : W0, i); box(x + w / 2 + 0.02, Y, Z, 0.09, 0.045, d, k === n ? trim : W0, i); }
      box(x, y + e, Z, w * 0.72, h * 0.07, d * 0.7, col, i); box(x, y + p, F + 0.02, 0.36, h - p, 0.13, W0, i); box(x, y + e, F - 0.16, 0.26, h - e, 0.3, W0, i);
      const f = F + 0.095, line = (X, a, b) => glow([X - 0.015, a, f], [X + 0.015, a, f], [X + 0.015, b, f], [X - 0.015, b, f], neon, i); line(x - 0.17, y + p, y + h); line(x + 0.17, y + p, y + h);
      glow([x - w / 2, y + e, F + 0.012], [x + w / 2, y + e, F + 0.012], [x + w / 2, y + e + 0.035, F + 0.012], [x - w / 2, y + e + 0.035, F + 0.012], neon, i); glow([x + w / 2 + 0.012, y + e, F], [x + w / 2 + 0.012, y + e, Z - d / 2], [x + w / 2 + 0.012, y + e + 0.035, Z - d / 2], [x + w / 2 + 0.012, y + e + 0.035, F], neon, i);
      const S = Math.min(1.2, (h - p) * 0.8), q = S * 0.115, B = y + h - S - 0.08; sign([x - q, B, f + 0.01], [x + q, B, f + 0.01], [x + q, B + S, f + 0.01], [x - q, B + S, f + 0.01], Math.floor(rnd() * 8), i);
    },
    // a 1940s beach hotel: stepped shoulders, long pilasters and a finned crown
    office({ box, block, glow, rounded, rnd, pick }, x, y, z, W, h, i) {
      const c = pick(['#fffaf0', '#fff1e2', '#f4f6f2', '#ffeceb']), t = pick(PAINT), neon = pick(NEON), p = 0.45, a = h * 0.66, b = h * 0.8, r = h * 0.93, F = z + 0.42;
      box(x, y, z, 1.06, p, 1.06, t, i); box(x, y + p, z, 1.08, 0.05, 1.08, W0, i);
      block(x, y + p, z - 0.05, 1.0, a - p, 0.8, c, i); box(x, y + a, z - 0.05, 1.03, 0.05, 0.83, t, i); block(x, y + a, z - 0.05, 0.74, b - a, 0.72, c, i); box(x, y + b, z - 0.05, 0.77, 0.05, 0.75, t, i);
      for (const q of [-0.24, 0, 0.24]) box(x + q, y + p, F - 0.05, 0.07, b - p + (q ? 0.05 : 0.14), 0.1, t, i); for (const q of [-0.24, 0.02]) box(x + 0.5, y + p, z + q - 0.05, 0.06, a - p + 0.05, 0.07, t, i);
      box(x, y + b, z - 0.05, 0.4, r - b, 0.4, c, i); for (const [u, v] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (const [g, f] of [[0.3, 0.62], [0.24, 0.98]]) box(x + u * g, y + b, z - 0.05 + v * g, u ? 0.12 : 0.05, (r - b) * f, v ? 0.12 : 0.05, t, i);
      const T = y + r - 0.12, g = 0.205; glow([x - g, T, z - 0.05 + g], [x + g, T, z - 0.05 + g], [x + g, T + 0.1, z - 0.05 + g], [x - g, T + 0.1, z - 0.05 + g], neon, i); glow([x + g, T, z - 0.05 + g], [x + g, T, z - 0.05 - g], [x + g, T + 0.1, z - 0.05 - g], [x + g, T + 0.1, z - 0.05 + g], neon, i);
      rounded(x, y + r, z - 0.05, (h - r) * 0.5, 0.15, 0.15, (q) => 1 - q * 0.4, t, i, 1, 8); box(x, y + r, z - 0.05, 0.05, h - r, 0.05, W0, i);
    },
    // 25+: a slim condo of sea-green glass with white balconies all around, bending gently as it rises
    round(k, x, y, z, W, h, i) {
      const n = W > 1.5 ? 36 : 20, base = Math.min(0.6, h * 0.12), top = h - 0.36, m = Math.max(4, Math.round((top - base) / 0.5)), s = (top - base) / m, a = W * 0.42, per = 4 * a + 1.4, vv = Math.max(1, Math.round(s / 0.21));
      const f = (j) => { const t = j / m; return plan(n, x + Math.min(0.16, W * 0.05) * Math.sin(t * 5), z, a * (0.94 + 0.05 * Math.sin(t * 8)), 0.38, 0.62); };
      k.block(x, y, z, W, base, 1.06, '#fff1e2', i); k.box(x, y + base - 0.04, z, W, 0.05, 1.08, W0, i);
      for (let j = 0; j < m; j++) { skin(k, n, f(j), f(j + 1), y + base + j * s, s, per, j * vv, (j + 1) * vv, '#8ed6d6', i); plate(k, n, f(j), 0.075, y + base + j * s, 0.07, x, z, W0, i); }
      plate(k, n, f(m), 0.075, y + base + top - base, 0.08, x, z, W0, i); k.box(x, y + top + 0.08, z + 0.1, W * 0.5, 0.02, 0.24, POOL, i); k.box(x, y + top + 0.08, z - 0.16, W * 0.45, 0.24, 0.2, '#e8f2f2', i); plate(k, n, plan(n, x, z - 0.12, W * 0.34, 0.22, 0.62), 0, y + h - 0.05, 0.05, x, z - 0.12, W0, i);
    },
    // 50+: two glass slabs with white frames and a bright stripe, on a podium with a pool and palms
    twin(k, x, y, z, W, h, i) {
      const pod = Math.min(1.4, h * 0.16), w = W > 1.5 ? Math.min(W * 0.33, 1.9) : 0.42, o = W / 2 - w / 2 - 0.03, d = 0.72, Z = z - 0.12, neon = k.pick(NEON);
      k.block(x, y, z, W, pod, 1.08, '#fdeee0', i); k.box(x, y + pod, z, W, 0.05, 1.09, W0, i);
      if (W > 1.5) { const g = W - 2 * w - 0.3; k.box(x, y + pod + 0.05, z + 0.12, g * 0.7, 0.03, 0.5, POOL, i); for (let q = 0, c = Math.max(2, Math.round(g * 1.4)); q < c; q++) palm(k, x - g / 2 + (g * q) / (c - 1), y + pod, z - 0.3, 0.75, q, i); }
      for (const q of [-1, 1]) {
        const H = (q < 0 ? h : h * 0.88) - pod, X = x + q * o, Y = y + pod, T = H - 0.4, n = Math.max(3, Math.round(T / 1.3));
        k.block(X, Y, Z, w * 0.94, T, d, q < 0 ? '#79c3e0' : '#8fd3de', i);
        for (const e of [-1, 1]) k.box(X + e * (w / 2 - 0.02), Y, Z, 0.06, T + 0.05, d + 0.08, W0, i); for (let j = 1; j <= n; j++) k.box(X, Y + (T / n) * j - 0.05, Z, w, 0.07, d + 0.1, W0, i);
        const u = X + q * w * 0.22, f = Z + d / 2 + 0.06, r = w * 0.09; k.glow([u - r, Y, f], [u + r, Y, f], [u + r, Y + T, f], [u - r, Y + T, f], neon, i);
        for (const e of [-0.36, 0.36]) k.box(X + e * w, Y + T, Z, 0.05, 0.35, d * 0.7, W0, i); k.box(X, Y + T, Z, w * 0.5, 0.22, d * 0.5, '#dfe9ea', i); k.box(X, Y + H - 0.06, Z, w, 0.06, d + 0.1, W0, i);
      }
      k.beacon(x - o, y + h + 0.1, Z);
    },
    // 100+: straight on one side and full like a sail on the other, with balconies along the curve
    cocoon(k, x, y, z, W, h, i) {
      const n = W > 1.5 ? 32 : 22, base = Math.min(0.7, h * 0.08), body = h - base, m = Math.max(8, Math.round(body / 0.5)), s = body / m, vv = Math.max(1, Math.round(s / 0.21)), L = x - W / 2 + 0.04;
      const wide = (t) => (W - 0.12) * (t < 0.35 ? 0.86 + 0.14 * Math.sin((t / 0.35) * 1.5708) : 1 - 0.78 * Math.pow((t - 0.35) / 0.65, 2.2)), deep = (t) => 0.44 * (1 - 0.35 * t * t), cx = (t) => L + wide(t) / 2, f = (j) => { const t = j / m; return plan(n, cx(t), z, wide(t) / 2, deep(t), 0.55); };
      k.block(x, y, z, W, base, 1.06, '#fff1e2', i); k.box(x, y + base - 0.04, z, W, 0.05, 1.08, W0, i);
      for (let j = 0; j < m; j++) { const Y = y + base + j * s, t = j / m; skin(k, n, f(j), f(j + 1), Y, s, 2 * W + 1.4, j * vv, (j + 1) * vv, '#6db9de', i); plate(k, n, plan(n, cx(t) + 0.02, z, wide(t) / 2, deep(t), 0.55), 0.045, Y, 0.06, cx(t), z, W0, i); }
      plate(k, n, f(m), 0.03, y + h - 0.05, 0.05, cx(1), z, W0, i);
      for (let j = 0; j < m; j++) { const a = j / m, b = (j + 1) / m, P = (t) => [L + wide(t) + 0.03, y + base + t * body, z]; k.beam(P(a), P(b), 0.1, W0, i); const A = P(a), B = P(b); k.glow([A[0] - 0.04, A[1], z + 0.06], [A[0] + 0.055, A[1], z + 0.06], [B[0] + 0.055, B[1], z + 0.06], [B[0] - 0.04, B[1], z + 0.06], '#9df3ff', i); }
      k.box(L, y + base, z, 0.09, body, 0.6, W0, i); k.beacon(L + 0.1, y + h + 0.1, z);
    },
    // 200+: the tallest one, a stack of glass boxes that sit a little out of line
    sky(k, x, y, z, W, h, i) {
      const pod = Math.min(0.8, h * 0.06), spire = Math.min(1.3, h * 0.08), N = 7, s = (h - pod - spire) / N, w = W * 0.84, d = 0.86, off = Math.min(0.2, W * 0.07), dx = [0, 0.7, -0.6, 0.9, -0.3, 0.8, -0.8], dz = [0, -0.5, 0.6, 0.2, -0.7, 0.5, -0.2];
      k.block(x, y, z, W, pod, 1.08, '#fdeee0', i); k.box(x, y + pod - 0.04, z, W, 0.05, 1.09, W0, i);
      for (let j = 0; j < N; j++) { const X = x + dx[j] * off, Z = z + dz[j] * 0.1, Y = y + pod + j * s, a = w / 2, b = d / 2; k.box(X, Y, Z, w * 0.94, 0.1, d * 0.94, '#43627c', i); k.block(X, Y + 0.1, Z, w, s - 0.1, d, j % 2 ? '#9fdcea' : '#76bfe0', i);
        for (const u of [-1, 1]) for (const v of [-1, 1]) k.box(X + u * a, Y + 0.1, Z + v * b, 0.05, s - 0.1, 0.05, W0, i); k.box(X, Y + s - 0.05, Z, w + 0.05, 0.05, d + 0.05, W0, i);
        const e = Z + b + 0.03, r = X + a + 0.03, c = NEON[j % 2 ? 1 : 0]; k.glow([X - a, Y + 0.09, e], [X + a, Y + 0.09, e], [X + a, Y + 0.17, e], [X - a, Y + 0.17, e], c, i); k.glow([r, Y + 0.09, Z + b], [r, Y + 0.09, Z - b], [r, Y + 0.17, Z - b], [r, Y + 0.17, Z + b], c, i); }
      const X = x + dx[6] * off; k.box(X, y + h - spire, z, w * 0.4, spire * 0.25, d * 0.5, '#e6f1f3', i); k.mast(X, y + h - spire * 0.75, z, spire * 0.75, i);
    },
  },
  // other versions of the models, they take turns from day to day
  more: {
    house: [
      (k, x, y, z, W, h, i) => {                           // a wooden cottage of the first settlers: raised on short posts, porch rails, a silver iron roof, bright shutters
        const f = h * 0.14, e = h * 0.56, c = k.pick(['#b4e4d1', '#fde7a3', '#b2dcf1', '#fffaf0']), s1 = k.pick(['#2f9aa0', '#ff7fa8', '#3f7fc0']), X = x - 0.04; for (const a of [-0.36, 0, 0.36]) for (const b of [-0.4, 0, 0.28]) k.box(X + a, y, z + b, 0.05, f, 0.05, '#cfc8ba', i); k.box(X, y + f, z - 0.06, 0.88, 0.04, 0.84, '#e9e2d2', i); k.box(X, y + f + 0.04, z - 0.18, 0.8, e - f, 0.56, c, i); for (let q = 1; q < 6; q++) k.box(X, y + f + (q * (e - f)) / 6, z - 0.18, 0.806, 0.008, 0.566, '#ffffff', i); for (const q of [-0.24, 0.24]) { k.box(X + q, y + f + 0.12, z + 0.105, 0.11, e * 0.4, 0.012, '#5f8f9f', i); for (const t of [-0.08, 0.08]) k.box(X + q + t, y + f + 0.12, z + 0.11, 0.04, e * 0.4, 0.016, s1, i); } k.box(X, y + f + 0.04, z + 0.105, 0.13, e * 0.6, 0.014, s1, i); for (const q of [-0.4, -0.13, 0.13, 0.4]) k.box(X + q, y + f, z + 0.33, 0.026, e - f + 0.02, 0.026, '#ffffff', i); for (const q of [-0.27, 0.27]) k.box(X + q, y + f + 0.13, z + 0.33, 0.26, 0.016, 0.02, '#ffffff', i); gable(k, X, y + e + 0.04, z - 0.18, 0.94, 0.68, h - e - 0.04, '#cfdadd', c, i); k.solid([X - 0.47, y + e - 0.05, z + 0.4], [X + 0.47, y + e - 0.05, z + 0.4], [X + 0.47, y + e + 0.07, z + 0.12], [X - 0.47, y + e + 0.07, z + 0.12], '#cfdadd', i);
        k.box(X, y, z + 0.42, 0.2, f * 0.6, 0.12, '#e9e2d2', i); k.box(x + 0.4, y, z + 0.44, 0.13, 0.13, 0.1, '#e0479a', i); palm(k, x + 0.45, y, z + 0.1, 1.05, 0.4, i, false);
      },
      (k, x, y, z, W, h, i) => {                           // a villa in the Mediterranean style: arches, barrel tiles, a small tower, bougainvillea
        const e = h * 0.56, c = k.pick(['#fccfab', '#fde7c3', '#fffaf0']); k.box(x - 0.08, y, z - 0.14, 0.8, e, 0.62, c, i); hip(k, x - 0.08, y + e, z - 0.14, 0.92, 0.76, h * 0.26, ROOFS[0], i); k.box(x + 0.22, y, z - 0.06, 0.26, h * 0.84, 0.3, c, i); hip(k, x + 0.22, y + h * 0.84, z - 0.06, 0.34, 0.38, h * 0.16, ROOFS[0], i); k.box(x + 0.22, y + h * 0.62, z + 0.095, 0.1, h * 0.14, 0.012, '#5f8f9f', i); for (const q of [-0.36, -0.16, 0.04]) { k.box(x + q, y + 0.02, z + 0.175, 0.13, e * 0.44, 0.012, '#5f8f9f', i); k.rounded(x + q, y + e * 0.44, z + 0.177, 0.065, 0.065, 0.006, (t) => Math.sqrt(Math.max(0, 1 - t * t)), '#5f8f9f', i, 3, 10); k.box(x + q, y + e * 0.68, z + 0.175, 0.09, e * 0.2, 0.012, k.rnd() < 0.4 ? '#fff0cf' : '#5f8f9f', i); } for (const [a, b] of [[-0.46, 0.18], [-0.44, 0.02]]) k.box(x + a, y, z + b, 0.1, e * 0.8, 0.12, '#e0479a', i); path(k, x, y, z + 0.36, 0.8, 0.26, i, '#efdcc4'); basin(k, x - 0.1, y + 0.01, z + 0.36, 0.11, i, 8, 0.1); palm(k, x + 0.44, y, z + 0.36, 1.25, 0.2, i);
      },
    ],
    shop: [
      (k, x, y, z, W, h, i) => {                           // a motel of the 1950s: two decks of rooms around a pool, a leaning sign tower with a star
        const n = Math.max(2, Math.round((h - 0.4) / 0.46)), H = n * 0.42, c = k.pick(['#fffaf0', '#b4e4d1', '#fccfab']); k.box(x - 0.04, y, z - 0.3, 0.96, H, 0.4, c, i); k.box(x - 0.38, y, z + 0.1, 0.28, H, 0.42, c, i); for (let f = 0; f < n; f++) { const Y = y + f * 0.42; for (const q of [-0.1, 0.12, 0.34]) { k.box(x + q, Y + 0.05, z - 0.095, 0.08, 0.27, 0.012, k.pick(['#ff8f7a', '#35b0c0', '#ffc45c']), i); k.box(x + q + 0.09, Y + 0.12, z - 0.095, 0.07, 0.16, 0.012, k.rnd() < 0.4 ? '#fff0cf' : '#5f8f9f', i); } k.box(x + 0.1, Y + 0.38, z - 0.04, 0.72, 0.04, 0.16, W0, i); if (f) { k.box(x + 0.1, Y + 0.12, z + 0.035, 0.7, 0.014, 0.014, '#35b0c0', i); for (let q = 0; q < 8; q++) k.box(x - 0.24 + q * 0.1, Y, z + 0.035, 0.012, 0.12, 0.012, '#35b0c0', i); } k.box(x - 0.38, Y + 0.12, z + 0.316, 0.16, 0.18, 0.012, k.rnd() < 0.5 ? '#fff0cf' : '#5f8f9f', i); } k.box(x - 0.04, y + H, z - 0.28, 1.04, 0.05, 0.5, W0, i); k.box(x - 0.38, y + H, z + 0.12, 0.34, 0.05, 0.5, W0, i);
        water(k, x + 0.12, y, z + 0.26, 0.42, 0.24, i); for (const s of [-0.05, 0.05]) k.beam([x + 0.42 + s, y, z + 0.42], [x + 0.34 + s, y + h, z + 0.42], 0.03, '#ffffff', i); lit(k, x + 0.37, y + h * 0.62, z + 0.44, 0.3, 0.16, 0.05, NEON[1], i); lit(k, x + 0.36, y + h * 0.78, z + 0.44, 0.2, 0.12, 0.05, NEON[0], i); for (let q = 0; q < 6; q++) k.beam([x + 0.34, y + h, z + 0.42], [x + 0.34 + Math.cos(q * 1.047) * 0.13, y + h + Math.sin(q * 1.047) * 0.13, z + 0.42], 0.022, '#ffc45c', i); palm(k, x - 0.16, y, z + 0.42, 1.1, 0.5, i, false);
      },
      (k, x, y, z, W, h, i) => {                           // a coffee window under a striped awning, a painted side wall, rooms with louvered doors above
        const g = 0.48, c = k.pick(['#93d9d4', '#fccfab', '#fde7a3']), n = Math.max(2, Math.round((h - g) / 0.5)), s = (h - g) / n; k.box(x, y, z - 0.08, 0.96, h, 0.8, c, i); for (let f = 0; f < n; f++) { const Y = y + g + f * s; for (const q of [-0.3, 0, 0.3]) { k.box(x + q, Y + 0.04, z + 0.325, 0.16, s * 0.66, 0.014, k.rnd() < 0.35 ? '#fff0cf' : '#ffffff', i); for (const t of [0.2, 0.36, 0.52]) k.box(x + q, Y + 0.04 + s * t, z + 0.335, 0.14, 0.012, 0.01, '#9fb9c0', i); } k.box(x, Y, z + 0.38, 0.92, 0.035, 0.16, W0, i); k.box(x, Y + 0.12, z + 0.455, 0.92, 0.016, 0.014, '#3f7fc0', i); for (let q = 0; q < 10; q++) k.box(x - 0.45 + q * 0.1, Y, z + 0.455, 0.012, 0.12, 0.012, '#3f7fc0', i); } lit(k, x - 0.2, y + 0.16, z + 0.325, 0.4, 0.2, 0.012, '#fff0cf', i); k.box(x - 0.2, y + 0.13, z + 0.36, 0.44, 0.03, 0.09, '#a9784e', i); for (let q = 0; q < 8; q++) { const a = x - 0.48 + q * 0.12; k.solid([a, y + 0.38, z + 0.52], [a + 0.12, y + 0.38, z + 0.52], [a + 0.12, y + 0.47, z + 0.32], [a, y + 0.47, z + 0.32], q % 2 ? '#ffffff' : '#2f9a6a', i); }
        for (const [a, f, w, H, d] of [[-0.24, 0.1, 0.24, 0.3, '#ff7fa8'], [0.0, 0.22, 0.26, 0.36, '#35b0c0'], [0.2, 0.06, 0.2, 0.26, '#ffc45c'], [-0.12, 0.5, 0.36, 0.2, '#8f7fe0']]) k.box(x + 0.485, y + f * h, z - 0.08 + a, 0.012, H * h * 0.8, w, d, i); stools(k, x + 0.28, y, z + 0.42, i, '#ff7fa8', '#ffffff'); k.box(x, y + h, z - 0.08, 1, 0.06, 0.84, W0, i);
      },
    ],
    office: [
      (k, x, y, z, W, h, i) => {                           // a beach hotel of the 1950s: a white slab with a wall of round holes, a swooping porch, blue balconies
        const n = Math.max(5, Math.round(h / 0.4)), s = h / n; flats(k, x - 0.1, y, z - 0.08, 0.76, h, 0.78, i, { wall: '#fffdf8', glass: '#76b4bf', n, rail: '#9fe0e2', out: 0.12 }); k.box(x + 0.36, y, z - 0.02, 0.24, h + 0.2, 0.82, W0, i); const m = Math.round((h - 0.5) / 0.2); for (let f = 0; f < m; f++) for (const q of [-0.06, 0.06]) k.rounded(x + 0.36 + q, y + 0.5 + f * 0.2, z + 0.392, 0.09, 0.04, 0.004, (t) => Math.sqrt(Math.max(0.04, 1 - (t * 2 - 1) ** 2)), f % 3 ? '#35b0c0' : '#fff0cf', i, 3, 9); lit(k, x - 0.1, y + 0.04, z - 0.07, 0.66, 0.26, 0.8, '#fff0cf', i); const N = 8, f = (t) => 0.3 + 0.12 * Math.cos(t * 6.283); for (let q = 0; q < N; q++) { const a = q / N, b = (q + 1) / N; k.solid([x - 0.46 + a * 0.7, y + f(a), z + 0.52], [x - 0.46 + b * 0.7, y + f(b), z + 0.52], [x - 0.46 + b * 0.7, y + f(b) + 0.03, z + 0.28], [x - 0.46 + a * 0.7, y + f(a) + 0.03, z + 0.28], W0, i); } for (const q of [-0.4, 0.18]) k.beam([x + q, y, z + 0.44], [x + q, y + 0.34, z + 0.44], 0.025, '#ffc45c', i); k.box(x - 0.1, y + h, z - 0.1, 0.4, 0.14, 0.4, '#e9f4f4', i);
      },
      (k, x, y, z, W, h, i) => {                           // an office with a planted grid: deep white frames against the sun, green spilling out of every second one
        const n = Math.max(4, Math.round((h - 0.45) / 0.5)), s = (h - 0.45) / n; podium(k, x, y, z, 1.02, 0.45, '#efe6d6', i); k.box(x, y + 0.45, z - 0.06, 0.9, h - 0.45, 0.78, '#6fa8b4', i); strips(k, x, y + 0.45, z - 0.05, 0.9, h - 0.45, 0.78, n, '#5f98a6', i); for (let q = 0; q <= 3; q++) { k.box(x + (q / 3 - 0.5) * 0.94, y + 0.45, z, 0.06, h - 0.45, 0.98, '#fffdf8', i); k.box(x, y + 0.45, z + (q / 3 - 0.5) * 0.92, 0.99, h - 0.45, 0.05, '#fffdf8', i); } for (let f = 0; f <= n; f++) { k.box(x, y + 0.45 + f * s - 0.03, z, 1, 0.06, 1, '#fffdf8', i); if (f < n) for (let q = 0; q < 3; q++) if ((q + f) % 2) { k.box(x + ((q + 0.5) / 3 - 0.5) * 0.94, y + 0.48 + f * s, z + 0.45, 0.22, 0.13, 0.1, q ? '#4fa65a' : '#6fbf6a', i); k.box(x + 0.46, y + 0.48 + f * s, z + ((q + 0.5) / 3 - 0.5) * 0.92, 0.08, 0.13, 0.2, '#4fa65a', i); } } k.lawn(x, y + h + 0.03, z, 0.86, 0.86, i); palm(k, x - 0.2, y + h, z, 0.6, 0.3, i, false); palm(k, x + 0.22, y + h, z - 0.1, 0.5, 1.4, i, false);
      },
    ],
    round: [
      (k, x, y, z, W, h, i) => row(x, W, 2, (X, w, q) => {   // 25+: a sea-side condo like the front of a ship: round glass ends, long white decks, a pool on the roof
        const H = h * (q % 2 ? 0.88 : 1) - 0.2, a = w / 2 - 0.44, n = Math.round((H - 0.5) / 0.42), s = (H - 0.5) / n, body = (Y, t, g, col) => { k.box(X, Y, z, a * 2 + 0.02, t, 0.76 + g * 2, col, i); for (const e of [-1, 1]) k.rounded(X + e * a, Y, z, t, 0.32 + g, 0.38 + g, () => 1, col, i, 1, 14); }; k.box(X, y, z, w - 0.02, 0.5, 1.04, '#fff1e2', i); lit(k, X, y + 0.1, z, w * 0.8, 0.26, 1.06, '#fff0cf', i); body(y + 0.5, H - 0.5, 0, '#6fb8c4'); for (let f = 0; f <= n; f++) { body(y + 0.46 + f * s, 0.06, 0.1, W0); if (f < n) { k.box(X, y + 0.52 + f * s, z + 0.47, a * 2, 0.09, 0.012, '#bfe8ea', i); if (k.rnd() < 0.6) lit(k, X + (k.rnd() - 0.5) * a, y + 0.54 + f * s, z + 0.385, 0.2, s * 0.6, 0.012, '#fff0cf', i); } } k.box(X, y + H + 0.03, z + 0.08, Math.max(0.3, a * 1.6), 0.02, 0.26, POOL, i); k.box(X, y + H, z - 0.2, Math.max(0.3, a * 1.4), 0.24, 0.22, W0, i); k.beacon(X, y + H + 0.3, z - 0.2);
      }),
    ],
    twin: [
      (k, x, y, z, W, h, i) => {                           // 50+: two glass towers whose floors turn a little on every level, with deep balconies, over a tropical garden
        const w = Math.min(W * 0.4, 1.15), o = W / 2 - w / 2 - 0.04; k.lawn(x, y, z, W, 1.06, i); k.box(x, y, z - 0.1, W * 0.5, 0.36, 0.6, '#fff1e2', i); for (const q of [-0.46, -0.06, 0.08, 0.46]) palm(k, x + q * W, y, z + 0.44, 0.8, q * 9, i, false); for (const s of [-1, 1]) { const X = x + s * o, H = s > 0 ? h : h * 0.9, n = Math.round(H / 0.44), u = H / n; for (let f = 0; f < n; f++) { const t = s * f * (0.7 / n), c = Math.cos(t), d = Math.sin(t), P = (a, b) => [X + a * c - b * d, z + a * d + b * c], sq = (g, e) => [P(-w * g, 0.36 * e), P(w * g, 0.36 * e), P(w * g, -0.36 * e), P(-w * g, -0.36 * e)], Y = y + f * u, A = sq(0.4, 1), B = sq(0.47, 1.2); for (let q = 0; q < 4; q++) { const [a, b] = A[q], [e, g] = A[(q + 1) % 4], m = q % 2 ? 4 : Math.max(2, Math.round((w * 0.8) / 0.17 / 2) * 2), r = Math.floor(k.rnd() * 8) * 2, [a2, b2] = B[q], [e2, g2] = B[(q + 1) % 4]; k.wall([a, Y, b], [e, Y, g], [e, Y + u, g], [a, Y + u, b], '#7fc4cc', i, [r / 16, f / 8, (r + m) / 16, (f + 1) / 8]); k.solid([a2, Y + u - 0.06, b2], [e2, Y + u - 0.06, g2], [e2, Y + u, g2], [a2, Y + u, b2], W0, i); } k.solid(...B.map(([a, b]) => [a, Y + u, b]), W0, i); k.solid(...B.map(([a, b]) => [a, Y + u - 0.06, b]), '#dfeaea', i); } k.beacon(X, y + H + 0.12, z); }
      },
    ],
    cocoon: [
      (k, x, y, z, W, h, i) => {                           // 100+: a white tower with a frame that waves up the front, balconies behind it, a tall lit porch
        const w = Math.min(W, 2.6) - 0.14, p = 0.8, H = h - p - 0.25, n = Math.round(H / 0.42), s = H / n; k.box(x, y, z, W, 0.1, 1.06, '#efe6d6', i); lit(k, x, y + 0.1, z, w * 0.8, p - 0.12, 0.7, '#fff0cf', i); row(x, w, 0.4, (X) => k.box(X, y, z + 0.4, 0.05, p, 0.05, W0, i)); k.block(x, y + p, z - 0.04, w, H, 0.78, '#79bcc8', i); for (let f = 0; f <= n; f++) k.box(x, y + p + f * s - 0.05, z, w + 0.05, 0.06, 0.92, W0, i); const m = Math.max(2, Math.round(w / 0.62)), N = 16; for (let q = 0; q <= m; q++) { const X = x + (q / m - 0.5) * w, g = (t) => [X + Math.sin(t * 9 + q * 3.14) * (w / m) * (q === 0 || q === m ? 0 : 0.26), y + p * 0.2 + (h - p * 0.2 - 0.15) * t, z + 0.49]; for (let e = 0; e < N; e++) k.beam(g(e / N), g((e + 1) / N), 0.07, '#ffffff', i); } for (const q of [-0.5, 0.5]) lit(k, x + q * w, y + p, z + 0.47, 0.04, H, 0.04, NEON[1], i); k.box(x, y + h - 0.25, z, w * 0.7, 0.25, 0.5, '#e9f4f4', i); lit(k, x, y + h - 0.2, z, w * 0.72, 0.08, 0.52, NEON[0], i); k.beacon(x, y + h + 0.1, z);
      },
    ],
    garden: [
      (k, x, y, z, W, h, i) => {                           // the domino square: tables under a tiled roof, a mosaic floor, bougainvillea
        k.lawn(x, y, z, 1.06, 1.06, i); for (let a = 0; a < 6; a++) for (let b = 0; b < 5; b++) k.box(x + (a - 2.5) * 0.15, y, z + (b - 2) * 0.15 + 0.1, 0.145, 0.025, 0.145, (a + b) % 2 ? '#fff1e2' : '#f4b8a0', i); for (const a of [-0.32, 0.32]) for (const b of [-0.16, 0.2]) k.box(x + a, y, z + b, 0.035, 0.42, 0.035, W0, i); hip(k, x, y + 0.42, z + 0.02, 0.84, 0.6, 0.2, ROOFS[0], i); for (const [a, b] of [[-0.16, 0.0], [0.16, 0.06], [0, 0.32]]) { k.box(x + a, y + 0.02, z + b, 0.13, 0.12, 0.13, '#2f9a6a', i); k.box(x + a, y + 0.14, z + b, 0.09, 0.006, 0.09, '#ffffff', i); for (const [c, d] of [[-0.11, 0], [0.11, 0], [0, 0.11]]) k.box(x + a + c, y + 0.02, z + b + d, 0.06, 0.07, 0.06, '#fffaf0', i); } for (const q of [-0.36, 0.36]) { k.box(x + q, y, z - 0.42, 0.28, 0.24, 0.14, '#4fa65a', i); k.box(x + q, y + 0.2, z - 0.4, 0.24, 0.1, 0.14, '#e0479a', i); } palm(k, x, y, z - 0.44, 1.3, 0.3, i); palm(k, x + 0.46, y, z + 0.46, 0.9, 1.3, i, false);
      },
      (k, x, y, z, W, h, i) => {                           // a tropical garden: a green water basin, big leaves, orchids, a coral stone path
        k.lawn(x, y, z, 1.06, 1.06, i); path(k, x, y, z + 0.34, 1.06, 0.2, i, '#efdcc4'); water(k, x, y, z - 0.02, 0.5, 0.26, i, '#efdcc4'); for (const [a, b] of [[-0.4, -0.06], [0.4, -0.08], [-0.18, -0.3], [0.2, -0.32]]) for (let q = 0; q < 7; q++) { const g = q * 0.9 + a * 3, c = Math.cos(g), s = Math.sin(g); k.solid([x + a, y + 0.05, z + b], [x + a + c * 0.1 - s * 0.05, y + 0.2, z + b + s * 0.1 + c * 0.05], [x + a + c * 0.2, y + 0.18, z + b + s * 0.2], [x + a + c * 0.1 + s * 0.05, y + 0.2, z + b + s * 0.1 - c * 0.05], q % 2 ? '#3f9a55' : '#6fbf6a', i); } for (const [a, b, c] of [[-0.4, 0.16, '#e0479a'], [0.42, 0.14, '#ffc45c'], [-0.06, -0.26, '#ff8f7a'], [0.06, 0.2, '#ffffff']]) k.box(x + a, y + 0.06, z + b, 0.09, 0.09, 0.09, c, i); palm(k, x - 0.4, y, z - 0.42, 1.4, 0.2, i); palm(k, x + 0.42, y, z - 0.42, 1.15, 0.9, i, false); k.greenTree(x - 0.44, y, z + 0.48, 0.4); k.bench(x + 0.2, y + 0.02, z + 0.46, i);
      },
    ],
    pond: [
      (k, x, y, z, W, h, i) => {                           // a mangrove shore: trees on arched roots, a wooden walk over the water, a white heron
        k.lawn(x, y, z, 1.1, 1.1, i); k.pond(x, y, z + 0.06, 0.5, 0.44, i); for (const [a, b, H] of [[-0.3, -0.08, 0.5], [-0.12, -0.24, 0.6], [0.32, 0.22, 0.45]]) { for (let q = 0; q < 6; q++) { const g = q * 1.05; k.beam([x + a + Math.cos(g) * 0.12, y + 0.02, z + b + Math.sin(g) * 0.12], [x + a, y + 0.2, z + b], 0.018, '#8a6a4e', i); } tree(k, x + a, y + 0.16, z + b, 0.2, H, 'round', '#4fa65a', i, 0.12); } for (let q = 0; q < 7; q++) k.box(x - 0.46 + q * 0.155, y + 0.075, z + 0.18 - Math.sin(q * 0.5) * 0.12, 0.16, 0.025, 0.15, '#b98d62', i); k.box(x + 0.06, y + 0.04, z + 0.36, 0.01, 0.13, 0.01, '#4a4f52', i); k.box(x + 0.06, y + 0.17, z + 0.36, 0.1, 0.06, 0.05, '#ffffff', i); k.box(x + 0.11, y + 0.2, z + 0.36, 0.02, 0.12, 0.02, '#ffffff', i); k.box(x + 0.14, y + 0.31, z + 0.36, 0.06, 0.018, 0.018, '#ffb13d', i); palm(k, x + 0.42, y, z - 0.4, 1.3, 0.6, i, false); palm(k, x - 0.46, y, z + 0.46, 1, 2, i, false);
      },
    ],
    tree: [
      null,
      (k, x, y, z, W, h, i) => { k.lawn(x, y, z, 1, 1, i); banyan(k, x, y, z, 0.46, 1.2, i, '#4fa65a'); k.bench(x + 0.24, y, z + 0.34, i); },
      (k, x, y, z, W, h, i) => { k.lawn(x, y, z, 1, 1, i); tree(k, x, y, z, 0.44, 0.95, 'flat', '#4fa65a', i, 0.4); tree(k, x, y + 0.1, z, 0.36, 0.92, 'flat', '#ff6a4a', i, 0.42); },   // a royal poinciana in flower
    ],
    meadow: [
      (k, x, y, z, W, h, i) => {                           // a park at the end of the beach: a path in curves, sea oats, palms, soft pink lamps
        k.lawn(x, y, z, W + 0.06, 1.1, i); const N = Math.max(5, Math.round(W / 0.3)), c = (q) => z + Math.sin(q * 0.75) * 0.2, X = (q) => x - W / 2 - 0.03 + (q / N) * (W + 0.06); for (let q = 0; q < N; q++) k.solid([X(q), y + 0.03, c(q) + 0.08], [X(q + 1), y + 0.03, c(q + 1) + 0.08], [X(q + 1), y + 0.03, c(q + 1) - 0.08], [X(q), y + 0.03, c(q) - 0.08], '#f6dcc0', i); row(x, W, 0.62, (Q, w, q) => { palm(k, Q, y, z - 0.4 + (q % 2) * 0.08, 1.5 + k.rnd() * 0.4, q * 1.7, i, q % 3 > 0); if (q % 2) { for (let e = 0; e < 9; e++) k.box(Q + (k.rnd() - 0.5) * 0.4, y, z + 0.36 + k.rnd() * 0.14, 0.016, 0.16 + k.rnd() * 0.12, 0.016, e % 3 ? '#cfd08a' : '#e9dfb4', i); } else { k.box(Q, y, z + 0.42, 0.05, 0.24, 0.05, W0, i); lit(k, Q, y + 0.24, z + 0.42, 0.08, 0.08, 0.08, '#ffd0e0', i); } });
      },
      (k, x, y, z, W, h, i) => {                           // two volleyball nets on sand, palms and parasols around
        k.box(x, y, z, W + 0.06, 0.03, 1.1, '#f9e8c4', i); row(x, W, 1.05, (X, w) => { for (const s of [-1, 1]) { k.box(X, y + 0.03, z + s * 0.28, w * 0.8, 0.006, 0.02, '#35b0c0', i); k.box(X + s * w * 0.4, y + 0.03, z, 0.02, 0.006, 0.56, '#35b0c0', i); k.box(X, y, z + s * 0.32, 0.03, 0.34, 0.03, '#ff7fa8', i); } k.box(X, y + 0.2, z, 0.012, 0.13, 0.62, '#ffffff', i); palm(k, X - w * 0.44, y, z - 0.44, 1.4, X, i, false); palm(k, X + w * 0.4, y, z - 0.46, 1.2, X + 2, i, false); parasol(k, X + w * 0.3, y + 0.03, z + 0.44, k.pick(['#ff7fa8', '#35b0c0', '#ffc45c']), i, 0.16); });
      },
    ],
    corner: [
      (k, x, y, z) => { k.lawn(x, y, z, 1.2, 1.2); path(k, x, y, z + 0.08, 0.94, 0.66, undefined, '#f6dcc0'); stall(k, x - 0.16, y, z, k.pick(['#ff7fa8', '#35b0c0']), undefined, 0.46, ['#f0932b', '#6fae5a', '#ffc45c']); parasol(k, x + 0.24, y, z + 0.14, '#ffffff', undefined, 0.2); palm(k, x + 0.4, y, z - 0.4, 1.5, 0.4, undefined); palm(k, x - 0.42, y, z - 0.4, 1.2, 1.6, undefined, false); k.box(x + 0.44, y, z + 0.42, 0.14, 0.12, 0.12, '#e0479a'); },
      null,
      (k, x, y, z) => { k.lawn(x, y, z, 1.2, 1.2); for (const [a, b, s, r] of [[-0.34, -0.26, 1.6, true], [0.08, -0.06, 1.35, false], [0.4, 0.2, 1.5, true]]) palm(k, x + a, y, z + b, s, a * 6, undefined, r); k.flowers(x - 0.24, y, z + 0.4, 0.5, 0.2); },
    ],
  },
  kerb: {                                                  // royal palms in a row, white lamps with a ring, pink and yellow flowers; the beach is in front
    light: '#ffd8e6',
    lamp(k, x, y, z) { k.box(x, y, z, 0.035, 0.9, 0.035, '#ffffff'); k.rounded(x, y + 0.84, z, 0.03, 0.13, 0.13, () => 1, '#9fe0e2', undefined, 1, 12); lit(k, x, y + 0.77, z, 0.12, 0.06, 0.12, '#fff0f4'); },
    tree(k, x, y, z, s = 1) { palm(k, x, y, z, (1.25 + k.rnd() * 0.3) * s, k.rnd() * TAU, undefined, k.rnd() < 0.7); k.box(x, y, z, 0.18, 0.06, 0.18, k.pick(['#e0479a', '#ffc45c', '#4fa65a', '#4fa65a'])); },
  },
  block: { size: [-42, 57, -35, 35.5], land: ['left'] },
  tells: {     // what each model and its other versions are, for the person who walks past
    tree: ['Royal palm', null, null, 'A royal poinciana in flower'],
    meadow: [null, 'A park at the end of the beach|A path in curves, sea oats, palms, soft pink lamps', 'Two volleyball nets on sand|Palms and parasols around'],
    house: ['Pastel bungalow|A flat-roofed bungalow with sun ledges and a stepped front, or a Mediterranean one with roof tiles', 'A wooden cottage of the first settlers|Raised on short posts, porch rails, a silver iron roof, bright shutters', 'A villa in the Mediterranean style|Arches, barrel tiles, a small tower, bougainvillea'],
    garden: [null, 'The domino square|Tables under a tiled roof, a mosaic floor, bougainvillea', 'A tropical garden|A green water basin, big leaves, orchids, a coral stone path'],
    shop: ['Art Deco hotel|Three bays, sun ledges like eyebrows, a tall middle with the sign, and neon lines at night', 'A motel of the 1950s|Two decks of rooms around a pool, a leaning sign tower with a star', 'A coffee window under a striped awning|A painted side wall, rooms with louvered doors above'],
    pond: [null, 'A mangrove shore|Trees on arched roots, a wooden walk over the water, a white heron'],
    office: ['Collins Avenue hotel|A 1940s beach hotel: stepped shoulders, long pilasters and a finned crown', 'A beach hotel of the 1950s|A white slab with a wall of round holes, a swooping porch, blue balconies', 'An office with a planted grid|Deep white frames against the sun, green spilling out of every second one'],
    round: ['Bayfront condo|A slim condo of sea-green glass with white balconies all around, bending gently as it rises', 'A sea-side condo like the front of a ship|Round glass ends, long white decks, a pool on the roof'],
    twin: ['Brickell twins|Two glass slabs with white frames and a bright stripe, on a podium with a pool and palms', 'Two glass towers whose floors turn a little on every level|With deep balconies, over a tropical garden'],
    cocoon: ['Sail tower|Straight on one side and full like a sail on the other, with balconies along the curve', 'A white tower with a frame that waves up the front|Balconies behind it, a tall lit porch'],
    sky: ['Stacked glass tower|The tallest one, a stack of glass boxes that sit a little out of line'],
  },
  secrets: [   // stories about the city, for the person who walks there
    { kind: 'plaque', sign: 'Freedom Tower', title: 'A door to a new life', text: 'The Freedom Tower was built in 1925 for a newspaper. In the 1960s people who had fled from Cuba got their papers and saw a doctor here. It looks a little like the Giralda in Seville.', link: 'https://en.wikipedia.org/wiki/Freedom_Tower_(Miami)' },
    { kind: 'gem', sign: 'Julia Tuttle', title: 'The mother of Miami', text: 'Julia Tuttle is the only woman who founded a great American city. The first train reached Miami in April 1896, and the city began that same year.', link: 'https://en.wikipedia.org/wiki/Julia_Tuttle' },
    { kind: 'gem', sign: 'Art Deco', title: 'The pastel streets', text: 'Miami Beach has the largest group of Art Deco buildings in the world. The district is protected since 1979.', link: 'https://en.wikipedia.org/wiki/Miami_Beach_Architectural_District' },
    { kind: 'shop', sign: 'Cuban sandwich', title: 'Salami or no salami?', text: 'Ham, roast pork, Swiss cheese, pickles and mustard, pressed until it is hot. In Tampa they add salami. In Miami, never.', link: 'https://en.wikipedia.org/wiki/Cuban_sandwich' },
    { kind: 'lantern', sign: 'Calle Ocho', title: 'The longest conga line', text: 'Every March the Cuban quarter dances on Calle Ocho. In 1988 nearly 120,000 people joined one conga line, the longest in the world.', link: 'https://en.wikipedia.org/wiki/Calle_Ocho_Festival' },
    { kind: 'plaque', sign: 'Miami Circle', title: 'A ring in the rock', text: 'In 1998 a ring of 24 holes was found in the rock among the towers of downtown. The Tequesta people cut it at least 1,700 years ago.', link: 'https://en.wikipedia.org/wiki/Miami_Circle' },
    { kind: 'gem', sign: 'Everglades', title: 'River of grass', text: 'West of the city lies a river 60 miles wide that hardly seems to move. The writer Marjory Stoneman Douglas called the Everglades a river of grass.', link: 'https://en.wikipedia.org/wiki/Everglades' },
    { kind: 'gem', sign: 'Stiltsville', title: 'Houses in the sea', text: 'In the 1930s people began to build houses on poles, out in the bay. In 1960 there were 27 of them. Today six are left.', link: 'https://en.wikipedia.org/wiki/Stiltsville' },
    { kind: 'plaque', sign: 'Vizcaya', title: 'A palace by the bay', text: 'James Deering had this villa with its gardens built between 1914 and 1923, when Miami was still a small and very young town.', link: 'https://en.wikipedia.org/wiki/Vizcaya_Museum_and_Gardens' },
    { kind: 'plaque', sign: 'Cape Florida', title: 'The way to freedom', text: 'Before the lighthouse stood at Cape Florida, enslaved people and Black Seminoles met boats on this beach, and escaped to the Bahamas.', link: 'https://en.wikipedia.org/wiki/Cape_Florida_Light' },
    { kind: 'shop', sign: 'Key lime pie', title: 'The pie of Florida', text: 'Small sour limes, sweet condensed milk and a crumbly crust. Key lime pie has been the official pie of Florida since 2006. Where it was invented is still argued about.', link: 'https://en.wikipedia.org/wiki/Key_lime_pie' },
    { kind: 'lantern', sign: 'Little Haiti', title: 'Once Lemon City', text: 'This quarter used to be called Lemon City. Then families from Haiti made it their own, and built a market in the colourful style of the houses at home.', link: 'https://en.wikipedia.org/wiki/Little_Haiti' },
  ],
  places: [{ name: 'Freedom Tower', is: 'Here people who had fled from Cuba got their papers in the 1960s', at: [-27.6, 15.8, -5.6] }, { name: 'One Thousand Museum', is: 'A tower by Zaha Hadid from 2019, it wears its bones on the outside', at: [-27.8, 16.7, 7] }, { name: 'Miami Tower', is: 'Tower from 1987 that changes the colour of its lights on holidays', at: [27.6, 17.7, -8.6] }, { name: 'Cape Florida Lighthouse', is: 'Lighthouse from 1825, 29 metres high', at: [46, 8.9, 26], find: 'Cape Florida Lighthouse, Key Biscayne' }, { name: 'South Beach', is: 'The part of town at the beach, full of Art Deco houses', at: [0, 1.1, 22], find: 'South Beach, Miami Beach' }],   // each gets a small pin that opens Google Maps
  landmarks(kit) {
    const { THREE, add, slab, std, box, block, beam, beacon, rounded, solid, glow, parkMat, landMat, onMode, rnd } = kit;
    const dome = (x, y, z, r, h, col, n = 16) => rounded(x, y, z, h, r, r, (t) => Math.sqrt(Math.max(0, 1 - t * t * 0.98)), col, -1, 5, n);
    // a plain round body without windows
    const paint = {}, drum = (x, y, z, h, a, b, col, squash = 1, n = 20) => { const o = add(new THREE.CylinderGeometry(b, a, h, n), paint[col] ??= std({ color: col }), x, y + h / 2, z); o.scale.z = squash; o.castShadow = true; };
    // an arched opening on the front (+z) or on the right side (+x)
    const arch = (x, y, z, w, h, side, col = '#5d6f78', put = solid) => { const r = w / 2, P = (u, v) => side ? [x, y + v, z - u] : [x + u, y + v, z], c = P(0, h - r); put(P(-r, 0), P(r, 0), P(r, h - r), P(-r, h - r), col, -1); for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI, b = ((k + 1) / 6) * Math.PI; put(c, P(Math.cos(a) * r, h - r + Math.sin(a) * r), P(Math.cos(b) * r, h - r + Math.sin(b) * r), c, col, -1); } };
    add(slab(8.4, 10, 3.6, 0.05), parkMat, -27.6, 0, -5.5); add(slab(7.6, 8.4, 3.4, 0.05), parkMat, -27.8, 0, 7); add(slab(8.4, 11, 3.6, 0.05), parkMat, 27.6, 0, -8);
    // Freedom Tower: a broad base, a slim yellow shaft, a stepped belfry and a cupola, after the Giralda in Seville
    {
      const X = -27.6, Z = -5.6, C = '#f6d58d', T = '#fff6e2', D = '#e9bd6c', ob = (x, y, z, s) => { box(x, y, z, 0.16 * s, 0.22 * s, 0.16 * s, T); rounded(x, y + 0.22 * s, z, 0.5 * s, 0.08 * s, 0.08 * s, (t) => 1 - t * 0.9, T, -1, 1, 4); };
      const ring = (y, w, h = 0.12) => box(X, y, Z, w, h, w, T);
      box(X, 0, Z, 6.6, 0.12, 5.6, '#efe2cb'); block(X, 0.1, Z, 6.2, 2.5, 5, C, -1); box(X, 0.95, Z, 6.3, 0.1, 5.1, T); box(X, 2.5, Z, 6.4, 0.16, 5.2, T); for (const u of [-3, -1.6, 1.6, 3]) for (const v of [-2.4, 2.4]) ob(X + u, 2.65, Z + v, 0.8);
      box(X, 0.1, Z + 2.5, 1.7, 2.5, 0.24, T); arch(X, 0.12, Z + 2.64, 1.1, 1.7, false, '#6a4a33'); for (const u of [-2.4, -1.5, 1.5, 2.4]) arch(X + u, 0.12, Z + 2.52, 0.55, 0.78, false); for (const v of [-1.6, -0.5, 0.6, 1.7]) arch(X + 3.12, 0.12, Z + v, 0.6, 0.78, true);
      const a = 2.5, y1 = 9; block(X, 2.6, Z, a, y1 - 2.6, a, C, -1); for (const u of [-1, 1]) for (const v of [-1, 1]) for (let q = 0; q < 16; q++) box(X + u * (a / 2 - 0.08), 2.7 + q * 0.39, Z + v * (a / 2 - 0.08), q % 2 ? 0.24 : 0.32, 0.2, q % 2 ? 0.32 : 0.24, T);
      ring(7.6, a + 0.12); ring(y1, a + 0.3, 0.2); for (const u of [-1, 0, 1]) { arch(X + u * 0.72, 7.85, Z + a / 2 + 0.03, 0.42, 0.95, false); arch(X + a / 2 + 0.03, 7.85, Z + u * 0.72, 0.42, 0.95, true); }
      for (const u of [-1, 1]) for (const v of [-1, 1]) ob(X + u * 1.25, y1 + 0.2, Z + v * 1.25, 1.25);
      box(X, y1 + 0.2, Z, 1.85, 2, 1.85, C); for (const u of [-0.45, 0.45]) { arch(X + u, y1 + 0.5, Z + 0.94, 0.5, 1.35, false, '#7a5a34'); arch(X + 0.94, y1 + 0.5, Z + u, 0.5, 1.35, true, '#7a5a34'); } ring(y1 + 2.2, 2.1, 0.16);
      for (const u of [-1, 1]) for (const v of [-1, 1]) ob(X + u * 0.92, y1 + 2.36, Z + v * 0.92, 0.95);
      for (const [r, y, h] of [[0.78, 11.36, 1.15], [0.52, 12.65, 0.9]]) { rounded(X, y, Z, h, r, r, () => 1, C, -1, 1, 8); for (let q = 0; q < 8; q++) { const t = ((q + 0.5) / 8) * TAU, u = ((q - 0.12 + 0.5) / 8) * TAU, w = ((q + 0.12 + 0.5) / 8) * TAU, R = r * 0.95; glow([X + Math.cos(w) * R, y + 0.15, Z + Math.sin(w) * R], [X + Math.cos(u) * R, y + 0.15, Z + Math.sin(u) * R], [X + Math.cos(u) * R, y + h * 0.8, Z + Math.sin(u) * R], [X + Math.cos(w) * R, y + h * 0.8, Z + Math.sin(w) * R], '#a8783a', -1); beam([X + Math.cos(t + 0.39) * r, y, Z + Math.sin(t + 0.39) * r], [X + Math.cos(t + 0.39) * r, y + h, Z + Math.sin(t + 0.39) * r], 0.1, T); } rounded(X, y + h, Z, 0.14, r + 0.13, r + 0.13, () => 1, T, -1, 1, 8); }
      dome(X, 13.69, Z, 0.5, 0.62, D); beam([X, 14.2, Z], [X, 15.5, Z], 0.07, '#8fb8a4'); box(X + 0.18, 15.1, Z, 0.42, 0.22, 0.04, '#8fb8a4');
    }
    // One Thousand Museum: dark glass inside a white skeleton that flows up from the ground
    {
      const X = -27.8, Z = 7, H = 16.4, a = 1.35, b = 1.2, bone = '#ffffff', at = (s, t) => { const g = 1.05 - 0.1 * t; return [s * g]; };
      block(X, 0.05, Z, 3.6, 0.9, 3.3, '#fdf6ea', -1); block(X, 0.9, Z, a * 2 - 0.12, H - 1.7, b * 2 - 0.12, '#5e93ad', -1); for (let y = 1.6; y < H - 1; y += 0.62) box(X, y, Z, a * 2 - 0.04, 0.05, b * 2 - 0.04, '#dfe9ec'); block(X, H - 0.8, Z, a * 1.5, 0.8, b * 1.5, '#7fb0c4', -1);
      // half width of the crossing ribs on one face, from the ground to the roof: wide feet, a knot, a long eye and a second knot
      const rib = (t) => { const p = [[0, 1.3], [0.1, 1.02], [0.3, 0.55], [0.44, 0.06], [0.58, 0.5], [0.74, 0.86], [0.9, 0.98], [1, 1]]; let k = 0; while (k < p.length - 2 && t > p[k + 1][0]) k++; const u = (t - p[k][0]) / (p[k + 1][0] - p[k][0]), e = u * u * (3 - 2 * u); return p[k][1] + (p[k + 1][1] - p[k][1]) * e; }, M = 26;
      for (let k = 0; k < M; k++) { const t = k / M, u = (k + 1) / M, y = 0.05 + t * (H - 0.4), v = 0.05 + u * (H - 0.4), w = 0.42 - 0.18 * t;
        for (const s of [-1, 1]) for (const f of [-1, 1]) { beam([X + s * rib(t) * a, y, Z + f * (b + 0.02)], [X + s * rib(u) * a, v, Z + f * (b + 0.02)], w, bone); beam([X + f * (a + 0.02), y, Z + s * rib(t) * b], [X + f * (a + 0.02), v, Z + s * rib(u) * b], w, bone); const g = (q) => 1 + 0.22 * Math.max(0, 1 - q * 6); beam([X + s * a * g(t), y, Z + f * b * g(t)], [X + s * a * g(u), v, Z + f * b * g(u)], w * 0.8, bone); } }
      box(X, H - 0.45, Z, a * 2 + 0.16, 0.16, b * 2 + 0.16, bone); beacon(X, H + 0.2, Z);
    }
    // Miami Tower: three half-round tiers, white and glass by day, lit in colour at night
    {
      const X = 27.6, Z = -8.6, turn = 0.25, glass = std({ color: '#7fb2c8' }), tiers = [[2.75, 2.4, 6, '#ff3f9f'], [2.35, 8.4, 4.8, '#9a4dff'], [1.9, 13.2, 3.7, '#17cfe6']];
      block(X, 0.05, Z, 6.6, 2.3, 5.8, '#f3ece2', -1); for (let y = 0.5; y < 2.2; y += 0.45) box(X, y, Z, 6.7, 0.1, 5.9, W0);
      for (const [r, y0, h, c] of tiers) {
        const m = std({ color: '#fbfaf6', emissive: c }), g = std({ color: '#7fb2c8', emissive: c }); onMode((mode) => { m.emissiveIntensity = mode === 'night' ? 0.85 : 0; g.emissiveIntensity = mode === 'night' ? 0.28 : 0; });
        const S = new THREE.Shape(); S.moveTo(-r, r * 0.55); S.lineTo(-r, 0); S.absarc(0, 0, r, Math.PI, TAU, false); S.lineTo(r, r * 0.55); S.closePath();
        const lay = (q, H, y, mat) => { const o = add(new THREE.ExtrudeGeometry(S, { depth: H, bevelEnabled: false, curveSegments: 40 }).rotateX(-Math.PI / 2), mat, X, y, Z); o.scale.set(q, 1, q); o.rotation.y = turn; o.castShadow = true; };
        lay(0.965, h, y0, g); const n = Math.round(h / 0.42); for (let k = 0; k < n; k++) lay(1, 0.15, y0 + (k * h) / n, m); lay(1.015, 0.4, y0 + h - 0.36, m);
      }
      box(X, 16.9, Z - 0.2, 1.7, 0.45, 1.2, '#e8eef0'); beacon(X, 17.6, Z);
    }
    // the causeway to Key Biscayne: a high road bridge on slim piers
    {
      const A = [27, 14.5], B = [43, 24.5], L = Math.hypot(16, 10), nx = -10 / L, nz = 16 / L, yy = (t) => 0.1 + 3 * Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, t))), 1.4), at = (t, s = 0, dy = 0) => [A[0] + 16 * t + nx * s, yy(t) + dy, A[1] + 10 * t + nz * s], N = 24;
      for (let k = 0; k < N; k++) { const t = k / N, u = (k + 1) / N; solid(at(t, 0.85), at(u, 0.85), at(u, -0.85), at(t, -0.85), '#7d868f', -1); solid(at(t, 0.05, 0.02), at(u, 0.05, 0.02), at(u, -0.05, 0.02), at(t, -0.05, 0.02), '#ffe08a', -1); for (const s of [-0.85, 0.85]) { beam(at(t, s, -0.02), at(u, s, -0.02), 0.26, '#f3efe6'); beam(at(t, s, 0.25), at(u, s, 0.25), 0.05, W0); } }
      for (const t of [0.14, 0.28, 0.42, 0.58, 0.72, 0.86]) for (const s of [-0.5, 0.5]) { const p = at(t, s); beam([p[0], -1.2, p[2]], [p[0], p[1] - 0.1, p[2]], 0.3, '#e9e3d6'); }
    }
    // Key Biscayne with the Cape Florida lighthouse and the keeper's brick cottage
    {
      const X = 46, Z = 26; add(slab(16, 12, 5.5, 1.1), landMat, 47, -1.2, 27); add(slab(12, 8, 3.8, 0.06), parkMat, 47.4, -0.1, 27);
      drum(X, -0.05, Z, 7.2, 1, 0.58, W0, 1, 28); for (const y of [2, 4.2]) box(X, y, Z + 0.86 - y * 0.055, 0.22, 0.42, 0.12, '#5d6f78');
      const K = '#2a2d33'; drum(X, 7.1, Z, 0.14, 0.9, 0.9, K); for (let k = 0; k < 12; k++) { const p = (q, y) => [X + Math.cos((q / 12) * TAU) * 0.86, y, Z + Math.sin((q / 12) * TAU) * 0.86]; beam(p(k, 7.2), p(k, 7.6), 0.04, K); beam(p(k, 7.6), p(k + 1, 7.6), 0.05, K); }
      const lamp = add(new THREE.CylinderGeometry(0.42, 0.42, 0.8, 14), std({ color: '#ffe9a8', emissive: '#ffd45a' }), X, 7.65, Z); onMode((mode) => (lamp.material.emissiveIntensity = mode === 'night' ? 1.2 : 0.1)); drum(X, 8.05, Z, 0.55, 0.6, 0.02, K); beacon(X, 8.8, Z);
      const hx = X + 3, hz = Z + 0.8; block(hx, -0.05, hz, 2.4, 1.1, 1.6, '#c9765a', -1); for (const s of [-1, 1]) solid([hx - 1.4, 1, hz + s * 1.15], [hx + 1.4, 1, hz + s * 1.15], [hx + 1.4, 1.9, hz], [hx - 1.4, 1.9, hz], '#8b6a55', -1); for (const u of [-1.2, 0, 1.2]) box(hx + u, -0.05, hz + 1.1, 0.07, 1.05, 0.07, W0);
    }
    // a white cruise ship in the channel behind the city
    {
      const white = std({ color: '#ffffff', emissive: '#ffd9e6' }), navy = std({ color: '#23467c' }), x0 = 0, z0 = 0; onMode((mode) => (white.emissiveIntensity = mode === 'night' ? 0.32 : 0));
kit.sail([[-120, -30], [120, -30]], 1.2, () => {
      const hull = (len, half, bow) => { const s = new THREE.Shape(); s.moveTo(-len / 2, -half); s.lineTo(len / 2 - bow, -half); s.quadraticCurveTo(len / 2 - bow * 0.3, -half * 0.75, len / 2, 0); s.quadraticCurveTo(len / 2 - bow * 0.3, half * 0.75, len / 2 - bow, half); s.lineTo(-len / 2, half); s.closePath(); return s; }, lay = (s, h, y, x, m) => { const o = add(new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 12 }).rotateX(-Math.PI / 2), m, x0 + x, y, z0); o.castShadow = true; };
      lay(hull(31, 2.3, 8), 0.8, -1.2, 0, navy); lay(hull(32, 2.5, 9), 1.7, -0.4, 0.3, white);
      for (let k = 0; k < 6; k++) { const L = 25 - k * 1.5, y = 1.3 + k * 0.72; block(x0 - 2.2 - k * 0.25, y, z0, L, 0.6, 4.2 - k * 0.12, '#dff0f6', -1); lay(hull(L + 2.4, 2.2 - k * 0.06, 3), 0.12, y + 0.6, -1.4 - k * 0.3, white); }
      for (let k = 0; k < 9; k++) drum(x0 - 12 + k * 2.3, 0.75, z0 + 2.65, 0.42, 0.56, 0.75, '#ff8a3c', 0.32);
      const T = 5.7; box(x0 + 5, T, z0, 3.4, 0.7, 4.4, '#ffffff'); box(x0 + 6.2, T + 0.25, z0, 1.1, 0.25, 4.5, '#2b4a63'); box(x0 - 1, T, z0, 5, 0.05, 2, POOL); for (const [x, c] of [[-8, '#ff5fa8'], [-10.4, '#ff5fa8']]) { drum(x0 + x, T, z0, 1.7, 0.95, 0.8, '#ffffff', 0.8); drum(x0 + x, T + 0.75, z0, 0.45, 0.93, 0.89, c, 0.8); }
      for (let k = 0; k < 15; k++) { const x = x0 - 13 + k; glow([x, T + 0.12, z0 + 2.08], [x + 0.5, T + 0.12, z0 + 2.08], [x + 0.5, T + 0.25, z0 + 2.08], [x, T + 0.25, z0 + 2.08], '#ffe3a0', -1); } beam([x0 + 5, T + 0.7, z0], [x0 + 5, T + 2.2, z0], 0.12, '#ffffff'); box(x0 + 5, T + 2.2, z0, 0.2, 0.2, 0.2, '#ff4a3d'); });
    }
    // South Beach: lifeguard towers, each in its own shape and colours, umbrellas, and sails on the water
    const ground = (x, z) => -1.2 * Math.min(1, Math.max(0, Math.max(Math.abs(x) - 32.5, Math.abs(z) - 18) + 0.4) / 5.6);
    const guard = (x, z, kind, turn = 0) => {
      const [A, B, C] = [['#ff6fa5', '#ffd84a', '#22b8bd'], ['#ffd84a', '#ff7a3c', '#5b6fe0'], ['#35c3b8', '#ff6fa5', '#fff6e4'], ['#a27be6', '#b6e05a', '#ff7a3c']][kind % 4], y = ground(x, z) - 0.05, c = Math.cos(turn), s = Math.sin(turn), P = (u, v, w) => [x + u * c + w * s, y + v, z - u * s + w * c], face = (q, col) => solid(q[0], q[1], q[2], q[3] || q[2], col, -1);
      const cube = (u, v, w, a, h, d, col) => { const X = a / 2, D = d / 2, p = (i, j, k) => P(u + i * X, v + j * h, w + k * D); face([p(-1, 0, 1), p(1, 0, 1), p(1, 1, 1), p(-1, 1, 1)], col); face([p(1, 0, 1), p(1, 0, -1), p(1, 1, -1), p(1, 1, 1)], col); face([p(1, 0, -1), p(-1, 0, -1), p(-1, 1, -1), p(1, 1, -1)], col); face([p(-1, 0, -1), p(-1, 0, 1), p(-1, 1, 1), p(-1, 1, -1)], col); face([p(-1, 1, 1), p(1, 1, 1), p(1, 1, -1), p(-1, 1, -1)], col); };
      for (const u of [-0.55, 0.55]) for (const w of [-0.45, 0.55]) beam(P(u, 0, w), P(u, 0.55, w), 0.1, '#e8c79a'); cube(0, 0.55, 0.05, 1.5, 0.08, 1.4, C); cube(0, 0.63, -0.15, 1.1, 0.7, 0.8, A); cube(0, 0.85, 0.26, 0.7, 0.3, 0.02, '#3b6675'); cube(0.56, 0.85, -0.15, 0.02, 0.3, 0.4, '#3b6675');
      for (const u of [-0.72, 0.72]) beam(P(u, 0.85, 0.72), P(u, 0.85, -0.6), 0.05, B); beam(P(-0.72, 0.85, 0.72), P(0.72, 0.85, 0.72), 0.05, B); beam(P(-0.75, 0.58, 0.3), P(-1.9, 0.02, 0.3), 0.2, C);
      if (kind % 4 === 0) { for (let k = 0; k < 8; k++) { const q = (j) => [Math.cos((j / 8) * TAU) * 0.95, Math.sin((j / 8) * TAU) * 0.8]; const [a, b] = q(k), [d, e] = q(k + 1); face([P(a, 1.33, b - 0.1), P(d, 1.33, e - 0.1), P(0, 1.85, -0.1)], k % 2 ? B : W0); } }
      else if (kind % 4 === 1) { cube(0, 1.33, -0.05, 1.5, 0.1, 1.2, B); cube(0, 1.43, -0.1, 1, 0.1, 0.8, C); cube(0, 1.53, -0.1, 0.5, 0.12, 0.4, B); beam(P(0, 1.6, -0.1), P(0, 2.05, -0.1), 0.05, W0); }
      else if (kind % 4 === 2) { for (const [a, b] of [[1, B], [-1, B]]) face([P(a * 0.85, 1.25, 0.6), P(a * 0.85, 1.25, -0.7), P(0, 1.85, -0.7), P(0, 1.85, 0.6)], b); face([P(-0.55, 1.33, 0.25), P(0.55, 1.33, 0.25), P(0, 1.75, 0.25)], C); }
      else face([P(-0.85, 1.35, 0.65), P(0.85, 1.35, 0.65), P(0.85, 1.75, -0.7), P(-0.85, 1.75, -0.7)], B);
    };
    [[-24.6, 18.6, 3], [-13, 19.2, 1], [-2.6, 19.4, 0], [7.6, 19.2, 2], [18, 19, 1]].forEach(([x, z, k]) => guard(x, z, k)); guard(32.6, 1.6, 0, 0.9); guard(33.4, 10, 3, 0.9);
    const shade = ['#ff6fa5', '#22b8bd', '#ffd84a', '#ff7a3c'], umbrella = (x, z, k) => { const y = ground(x, z); beam([x, y, z], [x, y + 0.58, z], 0.05, W0); for (let j = 0; j < 8; j++) { const p = (q) => [x + Math.cos((q / 8) * TAU) * 0.48, y + 0.46, z + Math.sin((q / 8) * TAU) * 0.48]; solid(p(j + 1), p(j), [x, y + 0.72, z], [x, y + 0.72, z], j % 2 ? W0 : shade[k % 4], -1); } for (const u of [-0.42, 0.42]) box(x + u, y, z + 0.35, 0.24, 0.1, 0.66, k % 2 ? W0 : '#bfe9ea'); };
    for (let k = 0; k < 17; k++) { const x = -22 + k * 2.7; if (![-24.6, -13, -2.6, 7.6, 18].some((q) => Math.abs(q - x) < 1.3)) umbrella(x, 18.4 + (k % 2) * 1.5, k); } for (let k = 0; k < 6; k++) umbrella(31.4 + (k % 2) * 1.6, 3.6 + k * 0.95, k);
    const sail = (X, Z, c, s = 1) => kit.sail(Z < -20 ? [[-62, Z - 8], [62, Z - 11]] : [[X + 4, Z + 14], [X + 9, Z - 34]], 1, () => { const y = -1.2, x = 0, z = 0; drum(x, y - 0.05, z, 0.4 * s, 0.82 * s, 1.1 * s, W0, 0.36); beam([x, y, z], [x, y + 3.2 * s, z], 0.06, '#d8c8ac'); solid([x + 0.06, y + 0.55 * s, z], [x + 1.15 * s, y + 0.55 * s, z], [x + 0.06, y + 3.1 * s, z], [x + 0.06, y + 3.1 * s, z], c, -1); solid([x - 0.95 * s, y + 0.5 * s, z], [x - 0.06, y + 0.5 * s, z], [x - 0.06, y + 2.7 * s, z], [x - 0.06, y + 2.7 * s, z], W0, -1); });
    [[43, 4, '#ff6fa5'], [48, -6, '#ffffff'], [41, -15, '#ffd84a'], [-30, -27, '#22b8bd'], [-22, -33, '#ffffff'], [31, -30, '#ff7a3c'], [58, 9, '#22b8bd']].forEach(([x, z, c]) => sail(x, z, c, 1.1 + rnd() * 0.3));
  },
  trees(kit) {
    const { rnd, greenTree } = kit;
    for (let i = 0; i < 54; i++) { const s = [[-27.6, -5.5, 3.95, 4.7], [-27.8, 7, 3.5, 3.9], [27.6, -8, 3.95, 5.2]][i % 3], a = (i / 54) * TAU * 3 + rnd() * 0.2, x = s[0] + pow(Math.cos(a), 0.6) * s[2] * 0.9, z = s[1] + pow(Math.sin(a), 0.6) * s[3] * 0.93; if (i % 5 === 4) greenTree(x, 0.05, z, 0.9 + rnd() * 0.4); else palm(kit, x, 0.05, z, 1.6 + rnd() * 0.6, rnd() * TAU, -1); }
    for (let i = 0; i < 9; i++) palm(kit, 30.4 + (i % 2) * 0.7, 0, 0.6 + i * 1.5, 2 + rnd() * 0.8, rnd() * 1.2 - 0.6, -1, false);
    for (const x of [-26.5, -14.2, -10.9, -4.7, -0.6, 5.6, 9.8, 15.9, 20.4]) palm(kit, x, 0, 17, 1.7 + rnd() * 0.4, rnd() * TAU, -1, false);
    for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; if (i !== 9 && i !== 10) palm(kit, 47.4 + Math.cos(a) * 6.6, -0.05, 27 + Math.sin(a) * 4.5, 1.9 + rnd() * 0.8, rnd() * TAU, -1, false); }
  },
  backdrop({ THREE, far, canvas, onMode }) {               // the Brickell skyline over the bay, under tall summer clouds
    let s = 41; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    const city = canvas(1024, 256, (g) => { g.fillStyle = '#fff'; g.fillRect(0, 246, 1024, 10); for (let x = 20; x < 1000;) { const w = 12 + r() * 20, q = Math.exp(-(((x - 420) / 230) ** 2)) + 0.45 * Math.exp(-(((x - 830) / 90) ** 2)), h = 14 + (0.35 + 0.65 * r()) * 205 * q; g.globalAlpha = 0.72 + r() * 0.28; g.beginPath(); if (r() < 0.25) { g.moveTo(x, 250); g.lineTo(x, 250 - h * 0.92); g.lineTo(x + w, 250 - h); g.lineTo(x + w, 250); } else g.roundRect(x, 250 - h, w, h + 6, [r() < 0.4 ? 6 : 1, r() < 0.3 ? 8 : 1, 0, 0]); g.fill(); if (h > 130 && r() < 0.5) g.fillRect(x + w / 2 - 1, 250 - h - 16, 2, 16); x += w + r() * 7; } });
    const lit = canvas(1024, 256, (g) => { const d = city.image.getContext('2d').getImageData(0, 0, 1024, 256).data; for (let y = 6; y < 242; y += 5) for (let x = 4; x < 1020; x += 4) if (d[(y * 1024 + x) * 4 + 3] > 150 && r() < 0.3) { g.fillStyle = r() < 0.8 ? '#ffd9a0' : '#8ff0ff'; g.fillRect(x, y, 2, 2); } });
    const puff = canvas(1024, 384, (g) => {
      g.fillStyle = '#fff'; for (const [X, S, tall] of [[330, 1, 0.8], [600, 0.75, 1], [850, 0.6, 0.6]]) for (let k = 0; k < 90; k++) { const u = r() * 2 - 1, top = tall * Math.pow(1 - u * u, 0.8) * (0.8 + 0.2 * Math.sin(u * 9 + X)), v = r() * top, q = (20 + 26 * (1 - v)) * S; g.beginPath(); g.arc(X + u * 200 * S, 330 - v * 250 * S - q * 0.4, q, 0, 7); g.fill(); g.fillRect(X + u * 200 * S - 12, 330 - v * 250 * S, 24, v * 250 * S); }
      g.globalCompositeOperation = 'source-atop'; const f = g.createLinearGradient(0, 90, 0, 345); f.addColorStop(0, '#ffffff'); f.addColorStop(0.45, '#f6f9fd'); f.addColorStop(1, '#cfdeec'); g.fillStyle = f; g.fillRect(0, 0, 1024, 384);
      g.globalCompositeOperation = 'destination-out'; const e = g.createLinearGradient(0, 270, 0, 350); e.addColorStop(0, 'rgba(0,0,0,0)'); e.addColorStop(1, 'rgba(0,0,0,1)'); g.fillStyle = e; g.fillRect(0, 270, 1024, 114);
    });
    const put = (t, w, h, x, y, z, order) => { const m = new THREE.MeshBasicMaterial({ map: t, transparent: true, fog: false, depthWrite: false }), o = new THREE.Mesh(new THREE.PlaneGeometry(w, h).translate(0, h / 2, 0), m); o.position.set(x, y, z); o.renderOrder = order; far.add(o); return m; };
    const cloud = put(puff, 360, 135, 85, 0, -560, -3), a = put(city, 215, 48, 42, -1.2, -300, -2), b = put(lit, 215, 48, 42, -1.2, -299.5, -1);
    onMode((mode, c, low) => { cloud.color.set(c.cloud); cloud.opacity = mode === 'night' ? 0.55 : 0.95; a.color.set(c.far).lerp(low, mode === 'night' ? 0.12 : 0.25); b.opacity = mode === 'night' ? 1 : 0; });
  },
  flat: {
    look: {
      day: { sky: ['#4fc0ee', '#e6f6f8'], orb: '#fff4c2', far: '#b5dbe3', back: '#8cc6d6', cloud: '#ffffff', ink: '#123a55', walls: ['#fffaf0', '#fbc3cd', '#c3e9da', '#fde9ae', '#c0e2f3'], win: '#1f93ab', dim: '#00000012', ground: '#66808c', label: '#ffffff', free: '#f3c871', trim: '#fff6e2', glass: '#6fb0c8', bone: '#ffffff', edge: '#8fb9c6', hot: '#ff5fa8', aqua: '#22b8bd', violet: '#a27be6', palm: '#2f9152', trunk: '#a98d6c', plot: '#4bb065' },
      night: { sky: ['#150f4a', '#8a78f0'], orb: '#e4edff', far: '#3e4d87', back: '#2f3c73', cloud: '#b0bceb', ink: '#eef4ff', walls: ['#2b3457', '#2e385e', '#1f2f66', '#2f3756', '#232a58'], win: '#cfe6ff', dim: '#ffffff10', ground: '#0f1630', label: '#eef4ff', free: '#ffc66b', trim: '#ffe9c4', glass: '#5a4aa0', bone: '#ffd6ea', edge: '#a05ab8', hot: '#ff4fa0', aqua: '#2fe0ea', violet: '#b06bff', palm: '#1f6a70', trunk: '#5a3f78', plot: '#2f8a7a' },
    },
    back: (c, mode, G) => { let d = `M250 ${G}`; [40, 58, 36, 74, 92, 70, 112, 84, 126, 98, 118, 76, 104, 62, 88, 50, 66, 38, 54, 30, 46, 34, 60, 42].forEach((h) => (d += `V${G - h}h20V${G - 26}h2`)); return `<circle cx="600" cy="${mode === 'day' ? 62 : 74}" r="${mode === 'day' ? 26 : 34}" fill="${c.orb}"/>${mode === 'night' ? `<path stroke="#ff6fa9" stroke-width="3" d="M560 78h80M560 88h80M560 98h80"/>` : ''}<g fill="${c.cloud}" opacity="${mode === 'day' ? 0.9 : 0.45}"><path d="M470 128q-4-16 14-17 2-20 22-17 12-20 32-6 20-4 20 14 18 0 16 15 12 0 12 11z"/><path d="M690 84q0-10 10-10 4-13 17-9 12-9 20 4 13-1 12 9 8 0 8 6z"/></g><path fill="${c.back}" opacity=".6" d="${d}V${G}z"/>`; },
    landmarks: (c, mode, G) => {
      const palm = (x, h, s = 1) => `<g transform="translate(${x} ${G})"><path fill="none" stroke="${c.trunk}" stroke-width="${2.6 * s}" d="M0 0Q${3 * s}-${h / 2} 0-${h}"/><path fill="${c.palm}" transform="translate(0 ${-h}) scale(${s})" d="M0 0Q-10-9-21 1-11-3 0 2-13 0-17 12-9 4 0 3-3 8-4 14 1 8 1 3 9 4 16 12 13 0 1 1 11-3 21 1 10-9 0 0-3-12-13-13-5-9 0 0 4-12 13-13 6-9 0 0z"/></g>`;
      let rows = ''; for (let k = 1; k < 24; k++) rows += `M-15-${12 + k * 6}h30`;
      let tower = ''; for (const [w, y, h, f] of [[34, 28, 62, c.hot], [27, 90, 46, c.violet], [20, 136, 36, c.aqua]]) { tower += `<path fill="${mode === 'day' ? c.glass : f}" opacity="${mode === 'day' ? 1 : 0.55}" d="M-${w}-${y}h${w * 2}v-${h}h-${w * 2}z"/>`; let l = ''; for (let q = 3; q < h; q += 6) l += `M-${w}-${y + q}h${w * 2}`; tower += `<path stroke="${mode === 'day' ? c.bone : f}" stroke-width="3" d="${l}"/>`; }
      return `<g transform="translate(70 ${G})"><path fill="${c.free}" d="M-42 0v-40h84v40zM-18-40v-82h36v82zM-13-122v-20h26v20zM-7-142v-12H7v12zM-5-154Q-5-162 0-163 5-162 5-154z"/><path stroke="${c.trim}" stroke-width="2.600" d="M-44-40h88M-20-122h40M-14-142h28M-8-154H8M-20-106h40"/><path stroke="${c.trim}" stroke-width="1.600" d="M0-163v-15M-19-122v-9M19-122v-9M-14-142v-7M14-142v-7M-41-40v-7M41-40v-7"/><path fill="${c.ink}" opacity=".45" d="M-8-124v-10q2.500-4 5 0v10zM3-124v-10q2.500-4 5 0v10zM-13-108v-8q2-3 4 0v8zM-2-108v-8q2-3 4 0v8zM9-108v-8q2-3 4 0v8z"/><path stroke="${c.ink}" opacity=".35" stroke-width="3" stroke-dasharray="3 5" d="M-10-46v-54M0-46v-54M10-46v-54"/></g>`
        + `<g transform="translate(168 ${G})"><path fill="${c.glass}" d="M-16 0v-164h32V0z"/><path stroke="${c.edge}" stroke-width=".8" d="${rows}"/><path fill="none" stroke="${c.bone}" stroke-width="4" d="M-22 0Q-14-40 0-74 15-108 16-166M22 0Q14-40 0-74-15-108-16-166M-20 0Q-16-20-16-166M20 0Q16-20 16-166M-17-164h34"/></g>`
        + `<g transform="translate(420 ${G})"><path fill="${c.bone}" d="M-150-22H158Q144-6 132 0H-146zM-140-22v-10H124l-8 10zM-138-34v-9H112l-8 9zM-136-45v-9H100l-8 9zM-132-56v-9H88l-8 9zM-128-67v-9H76l-8 9zM40-78v-9h26l-4 9zM-104-78l-4-24h22l2 24zM-72-78l-4-24h22l2 24z"/><path stroke="${c.hot}" stroke-width="6" d="M-107-95h22M-75-95h22"/><path stroke="${mode === 'day' ? c.edge : c.win}" stroke-width="3" stroke-dasharray="4 4" d="M-136-27H112M-134-38.500H100M-132-49.500H88M-128-60.500H76M-124-71.500H64"/><path stroke="#ff8a3c" stroke-width="5" stroke-dasharray="14 8" d="M-130-16H90"/></g>`
        + `<g transform="translate(686 ${G})"><path fill="${c.trim}" d="M-40 0v-28h80V0z"/>${tower}</g>`
        + `<g transform="translate(778 ${G})"><path fill="${c.bone}" stroke="${c.edge}" stroke-width=".8" d="M-13 0-7-104H7L13 0z"/><path fill="#2a2d33" d="M-12-104h24v-4h-24zM-7-122 0-132 7-122z"/><path class="b" fill="#ffd45a" d="M-5-122H5v14H-5z"/></g>`
        + palm(20, 70, 1) + palm(124, 96, 1.2) + palm(262, 84, 1.1) + palm(604, 92, 1.2) + palm(734, 76, 1.1) + palm(818, 88, 1.2);
    },
    line: { body: '#ffffff', stripe: '#ff5fa8', glass: '#26333f' },
  },
};
