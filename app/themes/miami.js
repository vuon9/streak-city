// Miami: Freedom Tower, One Thousand Museum, Miami Tower, Cape Florida lighthouse, a cruise ship and South Beach.
// Seen from the ocean: the beach is in front, the bay and the Brickell skyline are behind.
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
  block: { size: [-42, 57, -35, 35.5], land: ['left'] },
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
    for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; palm(kit, 47.4 + Math.cos(a) * 5.3, -0.05, 27 + Math.sin(a) * 3.5, 1.9 + rnd() * 0.8, rnd() * TAU, -1, false); }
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
