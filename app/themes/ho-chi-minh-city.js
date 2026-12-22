// Ho Chi Minh City: Landmark 81, Bitexco tower, Notre-Dame Cathedral, Ben Thanh Market, Ba Son Bridge and the Saigon River.
const OFFICES = ['#a8cbd8', '#c9dde0', '#8fb8c9', '#e1ecee', '#9ccabf'];
const PASTEL = ['#f3e3b8', '#f7d27a', '#a9d8c8', '#a9d3e6', '#bcd7ea', '#fbf5e8', '#cfe0a6', '#e9a9b4'], AWNING = ['#d63b2f', '#1f7a5c', '#f0a92b', '#2a6fb5', '#e8e2d2', '#c94f86'];
function drum(kit, x, y, z, h, r, col, i) {               // steel water tank
  const p = (k, y) => { const a = (k / 8) * 6.28319; return [x + Math.cos(a) * r, y, z + Math.sin(a) * r]; };
  for (let k = 0; k < 8; k++) { kit.solid(p(k + 1, y), p(k, y), p(k, y + h), p(k + 1, y + h), col, i); kit.solid(p(k + 1, y + h), p(k, y + h), [x, y + h, z], [x, y + h, z], '#f4f7f8', i); }
}
function front(kit, x, y, z, w, h, col, i, cols) {         // windows on one face only, tube houses touch at the sides
  const u = Math.floor(kit.rnd() * 14), v = Math.floor(kit.rnd() * 16), rows = Math.max(1, Math.round(h / 0.26));
  kit.wall([x - w / 2, y, z], [x + w / 2, y, z], [x + w / 2, y + h, z], [x - w / 2, y + h, z], col, i, [u / 16, v / 16, (u + cols) / 16, (v + rows) / 16]);
}
// one column of large windows on an upright wall that runs from [x, z] a to [x, z] b, seen from outside left to right
function pane(kit, a, b, y, h, col, i) {
  const u = Math.floor(kit.rnd() * 8) / 8, v = Math.floor(kit.rnd() * 8) / 8;
  kit.wall([a[0], y, a[1]], [b[0], y, b[1]], [b[0], y + h, b[1]], [a[0], y + h, a[1]], col, i, [u, v, u + 0.125, v + Math.max(1, Math.round(h / 0.55)) / 8]);
}
// n columns on the front and m on both sides of a box
function panes(kit, x, y, z, w, h, d, n, m, size, col, i) {
  const f = z + d / 2 + 0.006, s = size / 2;
  for (let k = 0; k < n; k++) { const X = x - w / 2 + (w / n) * (k + 0.5); pane(kit, [X - s, f], [X + s, f], y, h, col, i); }
  for (let k = 0; k < m; k++) for (const e of [-1, 1]) { const Z = z - d / 2 + (d / m) * (k + 0.5), X = x + e * (w / 2 + 0.006); pane(kit, [X, Z + e * s], [X, Z - e * s], y, h, col, i); }
}
// upright ribs on all four faces of a box, n gaps on the front and m on the sides
function ribs(kit, x, y, z, w, h, d, n, m, t, col, i) {
  for (const e of [-1, 1]) { for (let k = 0; k <= n; k++) kit.box(x + (k / n - 0.5) * w, y, z + (e * d) / 2, t, h, t, col, i); for (let k = 1; k < m; k++) kit.box(x + (e * w) / 2, y, z + (k / m - 0.5) * d, t, h, t, col, i); }
}
// a block whose front right corner is round, g grows it on all sides
function corner(kit, x, y, z, w, h, d, R, g, col, i) {
  const X = x + w / 2, Z = z + d / 2, q = R + g, pts = [[X + g, z - d / 2 - g]]; for (let k = 0; k <= 8; k++) { const a = (k / 8) * 1.5708; pts.push([X - R + Math.cos(a) * q, Z - R + Math.sin(a) * q]); } pts.push([x - w / 2 - g, Z + g], [x - w / 2 - g, z - d / 2 - g]);
  pts.forEach((p, k) => { const n = pts[(k + 1) % pts.length]; kit.solid([n[0], y, n[1]], [p[0], y, p[1]], [p[0], y + h, p[1]], [n[0], y + h, n[1]], col, i); kit.solid([n[0], y + h, n[1]], [p[0], y + h, p[1]], [x, y + h, z], [x, y + h, z], col, i); });
}
function tube(kit, x, y, z, h, a, b, col, i, N = 20) {     // plain round body, radius a at the bottom and b at the top, with a lid
  const p = (k, r, y) => { const t = (k / N) * 6.28319; return [x + Math.cos(t) * r, y, z + Math.sin(t) * r]; };
  for (let k = 0; k < N; k++) { kit.solid(p(k + 1, a, y), p(k, a, y), p(k, b, y + h), p(k + 1, b, y + h), col, i); kit.solid(p(k + 1, b, y + h), p(k, b, y + h), [x, y + h, z], [x, y + h, z], col, i); }
}
export default {
  id: 'ho-chi-minh-city', city: 'Ho Chi Minh City', country: 'Vietnam',
  signFont: '"Bungee",sans-serif', fontUrl: 'https://fonts.googleapis.com/css2?family=Bungee&display=swap', fontSample: 'JanFebMarAprMayJunJulAugSepOctNovDec Th0123456789 PHỞ CÀ PHÊ BÁNH MÌ COMMIT CƠM TẤM NHÀ THUỐC MERGE HỦ TIẾU',
  streetName: (name, m) => `${name} Th${m + 1}`,           // Th is short for tháng, month
  quiet: 'Mai tree', quietLine: 'Quiet days grow a yellow mai tree.',
  modelNames: { house: 'Tube houses', shop: 'Balcony flats', office: 'Garden office', round: 'Corner hotel', twin: 'Sunscreen twins', cocoon: 'Granite bank tower', sky: 'Terrace tower' },
  // mai blossom, Tet red, mango, bougainvillea, first rain, monsoon sky, mangosteen, river jade, lotus, silt, new rice, cathedral brick
  monthColors: ['#f6c62b', '#d7342c', '#f59a2f', '#d0448f', '#3f9b4f', '#2f7fc4', '#7a5bb8', '#25b0a6', '#f29ab8', '#a86a40', '#8cc63f', '#bd4f3a'], darkText: [0, 2, 8, 10],
  look: {
    day: { top: '#3fa7dc', low: '#dff3f0', water: '#8aa68a', land: '#b0b9bf', road: '#737a80', plot: '#c6cfd6', park: '#6bb04c', sun: '#fffaf0', sunI: 2.7, hemi: 1.5, win: 0, neon: 0.8, hemiSky: '#ffffff', hemiGround: '#a2b2bd', glow: '#000000', quiet: '#fbcb2c', trees: '#3f8a45', bank: '#86a765', haze: '#a9bfc0', glass: '#a9c9dc', lines: 0 },
    night: { top: '#0a2350', low: '#4fa3bd', water: '#24506a', land: '#5f6c90', road: '#343c62', plot: '#75799d', park: '#3a7058', sun: '#a9bcff', sunI: 1.25, hemi: 1.35, win: 1.3, neon: 1.5, hemiSky: '#8fa6ea', hemiGround: '#4d5368', glow: '#212431', quiet: '#f0b43a', trees: '#3b7a50', bank: '#4d6a7c', haze: '#5d6277', glass: '#6f94c4', lines: 0.9 },
  },
  paint: PASTEL, roofs: ['#b5533c', '#5f8f86', '#8d5a44'],
  offices: OFFICES,
  signs: [['PHỞ', '#d7282a', '#fff'], ['CÀ PHÊ', '#4a2c1c', '#ffd88a'], ['BÁNH MÌ', '#ffc928', '#b3201b'], ['COMMIT', '#0f8a63', '#fff'], ['CƠM TẤM', '#fff4dc', '#c4261d'], ['THUỐC', '#17a05a', '#fff'], ['MERGE', '#1c6fc4', '#fff'], ['HỦ TIẾU', '#e4457f', '#fff']],
  line: { body: '#f3f6f8', stripe: '#1f74c9' },            // Metro Line 1
  density: 7047,                                          // people per km2, sets how crowded the pavements are
  street: { blocks: { car: 1.2, taxi: 0.5, bus: 0.3, scooter: 20 }, ring: { car: 5, taxi: 3, bus: 3 }, people: { person: 8, cone: 4 }, paint: { taxi: ['#1f9a5a', '#f4f4f0'], bus: ['#2f9a57', '#f0b429'], scooter: ['#d7342c', '#2a6fb5', '#f0a92b', '#eceff1', '#3a454d', '#1f9a7a'] } },
  models: {
    house(kit, x, y, z, W, h, i) {                         // two narrow tube houses, one a little lower
      const { box, rnd, pick } = kit, tall = rnd() < 0.5 ? -1 : 1, a = pick(PASTEL), b = pick(PASTEL.filter((c) => c !== a));
      for (const s of [-1, 1]) { const w = 0.46, X = x + s * 0.235, d = 0.84, zf = z - 0.05 + d / 2, col = s === tall ? a : b, H = s === tall ? h - 0.2 : Math.max(0.4, (h - 0.2) * (0.62 + rnd() * 0.25));
        box(X, y, z - 0.05, w, H, d, col, i); front(kit, X, y + 0.24, zf + 0.004, w * 0.96, H - 0.26, col, i, 2);
        box(X, y + 0.02, zf, w * 0.8, 0.18, 0.02, '#5b6670', i); box(X, y + 0.21, zf + 0.07, w * 0.94, 0.03, 0.16, pick(AWNING), i);
        for (let f = 0.5; f < H - 0.15; f += 0.32) { box(X, y + f, zf + 0.05, w * 0.88, 0.07, 0.1, '#f7f3ea', i); if (rnd() < 0.45) box(X + 0.08, y + f + 0.07, zf + 0.06, 0.16, 0.07, 0.07, '#4f9a4a', i); }
        if (s === tall) { drum(kit, X, y + H, z - 0.2, 0.2, 0.12, '#cfd8dc', i); box(X, y + H, z + 0.16, w, 0.08, 0.36, pick(['#b5533c', '#5f8f86', '#4a82b0']), i); } else box(X, y + H, z - 0.05, w * 0.7, 0.05, d * 0.6, '#5fa653', i); }
    },
    shop(kit, x, y, z, W, h, i) {                          // an old block of flats where every balcony is somebody's cafe
      const { box, block, rnd, pick } = kit, w = 0.96, d = 0.74, zf = z - 0.1 + d / 2, col = pick(['#e9d8ae', '#d9cdb4', '#cfd8cf', '#e6c3a4', '#f1ead8']), H = h - 0.2, n = Math.max(2, Math.round(H / 0.42)), s = H / n;
      block(x, y, z - 0.1, w, H, d, col, i); drum(kit, x - 0.25, y + H, z - 0.25, 0.2, 0.12, '#cfd8dc', i); drum(kit, x + 0.05, y + H, z - 0.25, 0.17, 0.11, '#cfd8dc', i);
      box(x, y + s * 0.82, zf + 0.09, w, 0.04, 0.22, pick(AWNING), i);
      for (let f = 1; f < n; f++) { const b = y + f * s; box(x, b, zf + 0.08, w, 0.04, 0.17, '#f4efe2', i);
        for (const q of [-1, 0, 1]) { const X = x + q * 0.32, r = rnd(); box(X, b + 0.04, zf + 0.15, 0.27, 0.09, 0.02, r < 0.35 ? '#5fa653' : r < 0.8 ? pick(AWNING) : '#f4efe2', i); if (r > 0.55) box(X, b + s * 0.76, zf + 0.08, 0.28, 0.04, 0.15, pick(AWNING), i); } }
      for (const q of [-1, 1]) box(x + q * 0.47, y, zf + 0.07, 0.03, H, 0.15, col, i);
      if (rnd() < 0.7) { const k = Math.floor(rnd() * 8), sh = Math.min(1.7, H * 0.75), q = sh * 0.25, b = y + H - sh - 0.05, X = x + w / 2 + 0.03, Z = zf + 0.19, xr = x + 0.5;
        kit.sign([xr - q, b, Z], [xr, b, Z], [xr, b + sh, Z], [xr - q, b + sh, Z], k, i); kit.sign([X, b, zf - 0.02], [X, b, zf - 0.02 - q], [X, b + sh, zf - 0.02 - q], [X, b + sh, zf - 0.02], k, i); }
    },
    office(kit, x, y, z, W, h, i) {                        // glass with planted sky terraces
      const { box, block, mast, rnd, pick } = kit, w = 0.8 + rnd() * 0.12, d = 0.8 + rnd() * 0.1, c = pick(OFFICES), n = Math.max(2, Math.round(h / 2)), p = 0.55, s = (h - p) / n;
      block(x, y, z, 1.02, p, 1.02, '#efe6d2', i);
      for (let k = 0; k < n; k++) { const q = 1 - (k / n) * 0.16, b = y + p + k * s; box(x, b, z, w * q + 0.1, 0.1, d * q + 0.1, '#5fa653', i); block(x, b + 0.1, z, w * q, s - 0.1, d * q, c, i); box(x, b, z, w * q + 0.13, 0.04, d * q + 0.13, '#f7f3ea', i); }
      if (h > 7) mast(x, y + h, z, 0.9, i);
    },
    round(kit, x, y, z, W, h, i) {                         // 25+: a cream riverside hotel with a round corner and a small dome, as on Dong Khoi street
      const { box } = kit, w = W - 0.1, d = 0.92, R = 0.4, H = h - 0.75, C = '#f4e7c6', T = '#fffaf0', G = 0.55, n = Math.max(1, Math.round((H - G) / 1.25)), s = (H - G) / n, X = x + w / 2 - R, Z = z + d / 2 - R, bays = Math.max(1, Math.round((w - R) / 0.4)), bw = (w - R) / bays, o = (R + 0.012) * 0.7071;
      corner(kit, x, y, z, w, H, d, R, 0, C, i); corner(kit, x, y + G - 0.08, z, w, 0.08, d, R, 0.07, T, i);
      for (let k = 0; k < bays; k++) { const q = x - w / 2 + bw * (k + 0.5); box(q, y, z + d / 2, 0.24, G - 0.14, 0.02, '#4d5b58', i); box(q, y + G - 0.2, z + d / 2 + 0.06, 0.32, 0.05, 0.12, '#1f7a5c', i); }
      box(x + w / 2, y, z - 0.15, 0.02, G - 0.14, 0.4, '#4d5b58', i);
      for (let f = 0; f < n; f++) { const Y = y + G + f * s; for (let k = 0; k < bays; k++) { const q = x - w / 2 + bw * (k + 0.5); pane(kit, [q - 0.13, z + d / 2 + 0.006], [q + 0.13, z + d / 2 + 0.006], Y + 0.06, s - 0.16, C, i); }
        pane(kit, [x + w / 2 + 0.006, z + 0.03], [x + w / 2 + 0.006, z - 0.23], Y + 0.06, s - 0.16, C, i); pane(kit, [X + o - 0.09, Z + o + 0.09], [X + o + 0.09, Z + o - 0.09], Y + 0.06, s - 0.16, C, i);
        corner(kit, x, Y + s - 0.09, z, w, 0.09, d, R, f === n - 1 ? 0.09 : 0.05, T, i); }
      box(x - R / 2, y + H, z - 0.1, w - R - 0.1, 0.16, d * 0.6, '#c4705a', i); if (w > 2.4) { box(x, y + H, z + d / 2 - 0.12, 0.9, 0.34, 0.16, T, i); box(x, y + H + 0.34, z + d / 2 - 0.12, 0.5, 0.12, 0.16, T, i); }
      tube(kit, X, y + H, Z, 0.16, 0.36, 0.36, T, i); for (let k = 0; k < 4; k++) { const a = (k / 4) * 1.4, b = ((k + 1) / 4) * 1.4; tube(kit, X, y + H + 0.16 + Math.sin(a) * 0.4, Z, (Math.sin(b) - Math.sin(a)) * 0.4, 0.34 * Math.cos(a), 0.34 * Math.cos(b), '#5f9c90', i, 16); } box(X, y + H + 0.54, Z, 0.05, 0.21, 0.05, '#f0b429', i);
    },
    twin(kit, x, y, z, W, h, i) {                          // 50+: Saigon modernism, white concrete with tall sun screens
      const { box, block } = kit, w = Math.min(0.46 * W, 1.5), o = W / 2 - w / 2, C = '#f6f1e4', G = '#7fa7a3', d = 0.86;
      const part = (X, Y, ww, H, dd) => { const m = Math.max(1, Math.round(H / 2.6)), t = Math.min(0.16, H * 0.1), n = Math.max(2, Math.round(ww / 0.28)); block(X, Y, z, ww - 0.12, H, dd - 0.12, G, i);
        for (let k = 0; k <= m; k++) box(X, Y + (H - t) * (k / m), z, ww, t, dd, C, i);
        ribs(kit, X, Y, z, ww - 0.07, H, dd - 0.07, n, 3, 0.07, C, i); };
      box(x, y, z, W, 0.12, 1.06, '#d9cfb8', i); part(x, y + 0.12, W - 0.1, h * 0.2, 0.98); box(x, y + 0.12 + h * 0.2, z, W, 0.08, 1.06, '#5fa653', i);
      for (const q of [-1, 1]) { const H = q < 0 ? h - 0.16 : h * 0.86; part(x + q * o, y + h * 0.2 + 0.2, w * 0.94, H - h * 0.2 - 0.2, d); box(x + q * o, y + H, z, w, 0.09, d + 0.12, '#c4513b', i); box(x + q * o, y + H + 0.09, z, w * 0.4, 0.07, d * 0.4, C, i); }
      box(x, y + h * 0.62, z, W - w, 0.2, 0.36, '#c4513b', i);
    },
    cocoon(kit, x, y, z, W, h, i) {                        // 100+: a bank tower in golden granite with metal ribs, setbacks, a lit crown and a spire
      const { box, block } = kit, w = Math.min(W, 2.7), C = '#e2c58f', L = '#f3e3bd', M = '#8d9ba3', p = Math.min(0.7, h * 0.12);
      box(x, y, z, W, 0.1, 1.06, '#cbb58c', i); if (W > w) { box(x, y + 0.1, z, W - 0.1, p * 1.3, 0.94, C, i); panes(kit, x, y + 0.2, z, W - 0.1, p, 0.94, Math.round(W / 0.45), 0, 0.26, C, i); }
      box(x, y + 0.1, z, w * 0.9, p, 0.84, '#5d5348', i); for (let k = 0; k < 6; k++) box(x + (k / 5 - 0.5) * (w - 0.1), y + 0.1, z + 0.46, 0.09, p, 0.1, L, i); box(x, y + 0.1 + p, z, w, 0.1, 1.04, L, i);
      const Y0 = y + 0.2 + p, B = h * 0.8 - 0.2 - p; let Y = Y0;
      for (const [f, k, d] of [[0.56, 0.96, 0.96], [0.27, 0.78, 0.78], [0.17, 0.58, 0.58]]) { const H = B * f, ww = w * k, n = Math.max(2, Math.round(ww / 0.36)), m = Math.round(d / 0.36); box(x, Y, z, ww, H, d, C, i); panes(kit, x, Y + 0.1, z, ww, H - 0.2, d, n, m, 0.2, C, i);
        ribs(kit, x, Y, z, ww, H + 0.14, d, n, m, 0.06, M, i); box(x, Y + H - 0.02, z, ww + 0.02, 0.08, d + 0.02, L, i); Y += H; }
      const cw = w * 0.42, ch = h * 0.08; block(x, Y, z, cw, ch, 0.42, '#fff1c9', i); for (const a of [-1, 1]) for (const b of [-1, 1]) box(x + a * cw / 2, Y, z + b * 0.21, 0.07, ch + 0.2, 0.07, L, i); box(x, Y + ch, z, cw * 0.6, 0.1, 0.26, C, i);
      tube(kit, x, Y + ch + 0.1, z, y + h - Y - ch - 0.1, 0.075, 0.015, '#c3ccd1', i, 8); kit.beacon(x, y + h + 0.08, z);
    },
    sky(kit, x, y, z, W, h, i) {                           // 200+: a riverside glass tower with rice-terrace steps at the foot and in the upper part, and a slanted top
      const { box, solid } = kit, w = Math.min(W * 0.84, 2.6), d = 0.8, G = '#4d86a6', T = '#f5f3ea', V = '#5fa653', a = x - w / 2, b = x + w / 2, c = z - d / 2, e = z + d / 2, P = Math.min(1.5, h * 0.17), rise = Math.min(h * 0.13, w * 1.73), top = h - rise;
      for (let k = 0; k < 5; k++) { const q = k / 5, s = (k % 2 ? 0.05 : -0.05) * (1 - q), pw = W + (w - W) * q - 0.1, pd = 1.02 - (1.02 - d) * q; box(x + s, y + k * P / 5, z, pw, P / 5 - 0.07, pd, '#8fb3c2', i); box(x + s, y + (k + 1) * P / 5 - 0.07, z, pw + 0.06, 0.07, pd + 0.04, k % 2 ? V : T, i); }
      box(x, y + P, z, w, top - P, d, G, i); const n = Math.max(2, Math.round(w / 0.42));
      const lo = h * 0.6, hi = h * 0.76; for (const [f, t] of [[P + 0.05, lo - 0.05], [hi + 0.05, top - 0.05]]) panes(kit, x, y + f, z, w, t - f, d, n, 2, 0.22, G, i);
      ribs(kit, x, y + P, z, w, top - P, d, n, 2, 0.045, T, i);
      const m = Math.max(3, Math.round((hi - lo) / 0.42)); for (let k = 0; k < m; k++) { const s = k % 2 ? 0.055 : -0.055, Y = y + lo + ((hi - lo) / m) * k; box(x + s, Y, z, w + 0.06, 0.13, d + 0.14, T, i); box(x + s, Y + 0.13, z, w * 0.96, 0.06, d + 0.1, V, i); }
      const t = y + top, u = y + h; box(x, t - 0.06, z, w + 0.05, 0.08, d + 0.05, T, i);
      solid([a, t, e], [b, t, e], [b, u, e], [b, u, e], G, i); solid([b, t, c], [a, t, c], [b, u, c], [b, u, c], G, i); solid([b, t, e], [b, t, c], [b, u, c], [b, u, e], G, i); solid([a, t, c], [a, t, e], [b, u, e], [b, u, c], '#a9cddd', i);
      for (const q of [c, e]) { kit.beam([a, t, q], [b, u, q], 0.08, T, i); kit.beam([b, t, q], [b, u, q], 0.08, T, i); } for (const k of [0.3, 0.55, 0.8]) for (const q of [c, e]) box(a + w * k, t, q, 0.03, rise * k, 0.04, T, i);
      kit.beacon(b, u + 0.1, z);
    },
  },
  block: { size: [-36, 48, -46, 27], land: ['left'] },
  landmarks({ sail, THREE, add, slab, std, box, block, beam, beacon, solid, wall, rnd, pick, parkMat, onMode }) {
    add(slab(8.6, 26, 3, 0.05), parkMat, -27.8, 0, 0); add(slab(8.4, 11, 3, 0.05), parkMat, 27.6, 0, -9);
    const fin = std({ color: '#eef5f8', emissive: '#8fc8ff' }), pad = std({ color: '#e9eef0', emissive: '#ffcf8a' }), bank = std({});
    onMode((mode, c) => { fin.emissiveIntensity = c.lines; pad.emissiveIntensity = c.lines * 0.4; bank.color.set(c.bank); });
    // Landmark 81: a bundle of square tubes that end at different heights, 461 m drawn as 24
    { const X = 27.6, Z = -8, S = 0.74, H = [[0, 8.8, 11.1, 7.3, 0], [10, 14.6, 17.8, 13.6, 8.2], [12.1, 18.8, 20.5, 16.9, 10.2], [9, 12.8, 15.9, 11.9, 7.5], [0, 6.9, 9.4, 6.1, 0]];
      block(X, 0.05, Z, 5.2, 0.9, 5, '#e6e0d0', -1);
      H.forEach((row, r) => row.forEach((h, c) => { if (!h) return; const x = X + (c - 2) * S, z = Z + (r - 2) * S;
        block(x, 0.05, z, S, h, S, (r + c) % 2 ? '#9fc4d8' : '#b4d2e0', -1); box(x, h + 0.05, z, S * 0.86, 0.3, S * 0.86, '#dfeaf0');
        for (const [a, b] of [[-1, 1], [1, 1], [1, -1], [-1, -1]]) add(new THREE.BoxGeometry(0.08, h + 0.45, 0.08), fin, x + a * S * 0.5, (h + 0.45) / 2, z + b * S * 0.5); }));
      add(new THREE.CylinderGeometry(0.16, 0.3, 1.5, 4), fin, X, 21.5, Z); add(new THREE.CylinderGeometry(0.03, 0.14, 2.2, 6), fin, X, 23.1, Z); beacon(X, 24.3, Z); }
    // Bitexco tower: a lotus bud with a helipad on its side at about three quarters of the height
    { const X = -29.2, Z = -4.5, H = 16, N = 24, M = 26, r = (t) => 0.74 + 0.3 * Math.sin(Math.PI * Math.min(1, t * 1.35 + 0.05)) - 0.68 * Math.pow(t, 4.6);
      const at = (k, t) => { const a = (k / N) * 6.28319, ca = Math.cos(a), sa = Math.sin(a), top = 1 - 0.13 * (0.5 - 0.5 * ca) * t; return [X + 0.75 * Math.pow(t, 3) + ca * 2.0 * r(t), 0.05 + H * t * top, Z + sa * 1.5 * r(t)]; };
      for (let j = 0; j < M; j++) for (let k = 0; k < N; k++) wall(at(k + 1, j / M), at(k, j / M), at(k, (j + 1) / M), at(k + 1, (j + 1) / M), k % 6 === 3 ? '#d6e6ee' : '#7fb0cc', -1, [k / 16, (j * 3) / 16, (k + 1) / 16, ((j + 1) * 3) / 16]);
      for (let k = 0; k < N; k++) solid(at(k + 1, 1), at(k, 1), [X + 0.75, H * 0.95, Z], [X + 0.75, H * 0.95, Z], '#dfe9ee');
      for (const k of [0, 5, 12, 19]) for (let j = 0; j < M; j++) beam(at(k, j / M), at(k, (j + 1) / M), 0.12, '#eef5f8');
      const hx = X - 1.8, hz = Z + 0.9, hy = 11.6; add(new THREE.CylinderGeometry(1.45, 1.1, 0.28, 32), pad, hx, hy, hz).castShadow = true; add(new THREE.CylinderGeometry(1.05, 1.05, 0.03, 32), std({ color: '#3f7f6a' }), hx, hy + 0.16, hz);
      for (const o of [-0.18, 0.18]) box(hx + o, hy + 0.17, hz, 0.09, 0.03, 0.6, '#ffffff'); box(hx, hy + 0.17, hz, 0.3, 0.03, 0.09, '#ffffff');
      for (const o of [-0.7, 0, 0.7]) beam([X - 0.7, hy - 1.7, Z + 0.4 + o * 0.5], [hx - 0.4, hy - 0.1, hz + o], 0.16, '#dfe9ee');
      block(X, 0.05, Z, 5, 0.8, 4, '#e6e0d0', -1); beacon(X + 0.75, H + 0.3, Z); }
    // Notre-Dame Cathedral: red brick, two bell towers with thin grey spires
    { const X = -27, Z = 6, B = '#b9583f', D = '#94402e', L = '#e8c9a8', G = '#7d8a90', K = '#3a2a2a';
      box(X, 0.05, Z - 2.2, 2.5, 1.7, 5.4, B); solid([X - 1.35, 1.75, Z + 0.5], [X - 1.35, 1.75, Z - 4.9], [X, 2.9, Z - 4.9], [X, 2.9, Z + 0.5], '#a5482f'); solid([X + 1.35, 1.75, Z - 4.9], [X + 1.35, 1.75, Z + 0.5], [X, 2.9, Z + 0.5], [X, 2.9, Z - 4.9], '#a5482f');
      box(X, 0.05, Z - 3.4, 3.9, 1.7, 1.3, B);
      for (let k = 0; k < 5; k++) for (const s of [-1, 1]) { box(X + s * 1.3, 0.05, Z - 0.1 - k * 1.05, 0.2, 1.4, 0.2, D); box(X + s * 1.26, 0.6, Z - 0.6 - k * 1.05, 0.03, 0.75, 0.32, K); }
      box(X, 0.05, Z + 0.6, 1.3, 2.7, 0.7, B); solid([X - 0.65, 2.75, Z + 0.95], [X + 0.65, 2.75, Z + 0.95], [X, 3.35, Z + 0.95], [X, 3.35, Z + 0.95], B);
      const disc = (r, z, col) => add(new THREE.CylinderGeometry(r, r, 0.04, 24).rotateX(Math.PI / 2), std({ color: col, emissive: col, emissiveIntensity: 0.25 }), X, 2.02, z); disc(0.44, Z + 0.96, L); disc(0.34, Z + 0.98, '#4b6f96');
      for (const q of [-0.42, 0, 0.42]) { box(X + q, 0.05, Z + 0.96, 0.32, 0.95, 0.05, L); box(X + q, 0.05, Z + 0.98, 0.2, 0.82, 0.06, K); }
      for (const s of [-1, 1]) { const x = X + s * 1.12, z = Z + 0.55; box(x, 0.05, z, 1, 3.7, 1, B); for (const y of [1.3, 2.6, 3.7]) box(x, y, z, 1.1, 0.09, 1.1, L);
        for (const q of [-0.2, 0.2]) { box(x + q, 2.82, z, 0.2, 0.68, 1.03, K); box(x, 2.82, z + q, 1.03, 0.68, 0.2, K); } box(x, 1.55, z, 0.24, 0.75, 1.03, K);
        const t = add(new THREE.ConeGeometry(0.6, 2.3, 4).rotateY(Math.PI / 4), std({ color: G }), x, 4.94, z); t.castShadow = true; beam([x, 6, z], [x, 6.5, z], 0.05, '#f3ead8'); beam([x - 0.13, 6.32, z], [x + 0.13, 6.32, z], 0.05, '#f3ead8'); }
      box(X, 0.05, Z + 3, 0.7, 0.4, 0.7, '#d9d2c4'); box(X, 0.45, Z + 3, 0.22, 0.75, 0.22, '#ffffff'); }
    // Ben Thanh Market: low halls and the gate with a clock on each side
    { const X = 27.4, Z = 2.6, C = '#f2dfae', R = '#b3503a', T = '#fbf4e2';
      const hall = (x, z, w, d, h, up) => { box(x, 0.05, z, w, h, d, C); box(x, 0.35, z, w + 0.02, 0.4, d + 0.02, '#8d7a5e'); const a = w / 2 + 0.15, b = d / 2 + 0.15, y = h + 0.05; solid([x - a, y, z + b], [x + a, y, z + b], [x + a - b, y + up, z], [x - a + b, y + up, z], R); solid([x + a, y, z - b], [x - a, y, z - b], [x - a + b, y + up, z], [x + a - b, y + up, z], R); solid([x + a, y, z + b], [x + a, y, z - b], [x + a - b, y + up, z], [x + a - b, y + up, z], R); solid([x - a, y, z - b], [x - a, y, z + b], [x - a + b, y + up, z], [x - a + b, y + up, z], R); };
      hall(X, Z - 0.9, 6.4, 2.8, 1, 0.9); hall(X, Z + 0.7, 6.6, 1, 0.75, 0.35);
      box(X, 0.05, Z + 1.05, 1.7, 1.5, 1.1, T); for (const q of [-0.5, 0, 0.5]) box(X + q, 0.05, Z + 1.6, 0.36, 0.9, 0.04, '#5a4a3a'); box(X, 1.55, Z + 1.05, 1.9, 0.12, 1.3, R);
      box(X, 1.67, Z + 1.05, 1.1, 1.35, 1, C); for (const q of [-1, 1]) box(X + q * 0.52, 1.67, Z + 1.05, 0.14, 1.4, 1.08, T); box(X, 3, Z + 1.05, 1.5, 0.12, 1.4, R); box(X, 3.12, Z + 1.05, 0.7, 0.3, 0.65, C); box(X, 3.42, Z + 1.05, 0.95, 0.1, 0.9, R); beam([X, 3.5, Z + 1.05], [X, 4, Z + 1.05], 0.06, T);
      const face = std({ color: '#ffffff', emissive: '#fff0c4', emissiveIntensity: 0.35 }); add(new THREE.CylinderGeometry(0.4, 0.4, 0.05, 28).rotateX(Math.PI / 2), std({ color: '#7a3a2a' }), X, 2.35, Z + 1.57); add(new THREE.CylinderGeometry(0.33, 0.33, 0.05, 28).rotateX(Math.PI / 2), face, X, 2.35, Z + 1.59); add(new THREE.CylinderGeometry(0.33, 0.33, 0.05, 28).rotateZ(Math.PI / 2), face, X + 0.6, 2.35, Z + 1.05);
      box(X, 2.35, Z + 1.63, 0.04, 0.24, 0.02, '#222'); box(X + 0.08, 2.33, Z + 1.63, 0.2, 0.04, 0.02, '#222'); }
    // the far bank of the Saigon River and Ba Son Bridge, with its pylon leaning away from the long span
    add(slab(120, 20, 3, 0.5), bank, 0, -1.2, -47);
    { const A = new THREE.Vector3(9, 0, -17), B = new THREE.Vector3(42, 0, -40), n = new THREE.Vector3(B.z - A.z, 0, A.x - B.x).normalize(), at = (t, y, s = 0) => [A.x + (B.x - A.x) * t + n.x * s, y, A.z + (B.z - A.z) * t + n.z * s], C = '#fbfaf5', P = 0.6, deck = 1.5;
      for (const s of [-0.8, 0, 0.8]) beam(at(0.05, deck, s), at(0.93, deck, s), 0.5, s ? '#dfe4e4' : '#7f8a92'); beam(at(-0.06, 0), at(0.05, deck), 0.9, '#7f8a92'); beam(at(0.93, deck), at(1.03, -0.7), 0.9, '#7f8a92'); for (const t of [0.12, 0.8]) for (const s of [-0.8, 0.8]) beam(at(t, -1.2, s), at(t, deck, s), 0.4, '#dfe4e4');
      const leg = (u, s) => at(P + 0.02 + 0.17 * Math.pow(u, 1.7), -1.2 + 14.2 * u, s * 1.35 * Math.sqrt(1 - u * u)); for (const s of [-1, 1]) for (let k = 0; k < 14; k++) beam(leg(k / 14, s), leg((k + 1) / 14, s), 0.62 - k * 0.018, C);
      for (const s of [-1, 1]) for (let k = 0; k < 13; k++) { beam(leg(0.42 + k * 0.042, s), at(P - 0.06 - k * 0.036, deck + 0.2, s * 0.85), 0.06, C); if (k % 2) beam(leg(0.42 + k * 0.042, s), at(P + 0.12 + k * 0.016, deck + 0.2, s * 0.85), 0.06, C); }
      beacon(...at(P + 0.19, 13.4)); }
    // yellow river buses
    for (const [way, v] of [[[[-70, -33], [66, -32]], 1.1], [[[60, -27], [-66, -27]], 0.9], [[[-62, 23], [40, 24]], 1.2], [[[42, 27], [-60, 26]], 1]]) sail(way, v, () => { const d = (l, y) => [l, y, 0]; beam(d(-1.5, -0.95), d(1.5, -0.95), 0.75, '#f7b71d'); beam(d(-1.1, -0.45), d(0.9, -0.45), 0.55, '#fdf6e4'); beam(d(-1.2, -0.12), d(1, -0.12), 0.2, '#f7b71d'); beam(d(1.5, -0.9), d(2, -0.8), 0.4, '#f7b71d'); });
  },
  trees({ rnd, quietTree, greenTree }) {
    for (let i = 0; i < 90; i++) { const x = -31.4 + rnd() * 7.4, z = -12.4 + rnd() * 24.6; if (x > -29.8 && x < -24.4 && z > 0 && z < 10.6 || x < -26 && z > -8 && z < -1.2) continue; (rnd() < 0.3 ? quietTree : greenTree)(x, 0.05, z, 0.9 + rnd() * 0.7); }
    for (let i = 0; i < 46; i++) { const a = rnd() * 6.283, q = 0.82 + rnd() * 0.16; (rnd() < 0.3 ? quietTree : greenTree)(27.6 + Math.cos(a) * 3.9 * q, 0.05, -9 + Math.sin(a) * 5 * q, 0.8 + rnd() * 0.6); }
    for (let i = 0; i < 150; i++) greenTree(-95 + rnd() * 190, -0.75, -60 - rnd() * 26, 1.4 + rnd() * 1.8);
  },
  backdrop({ THREE, far, rnd, onMode }) {                   // hazy towers across the river
    const m = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }), all = [], g = new THREE.Group(); g.position.set(10, -4, -520); far.add(g);
    for (let i = 0; i < 90; i++) { const x = -330 + i * 7.4 + rnd() * 4, near = Math.exp(-Math.pow((x - 20) / 90, 2)), h = 8 + rnd() * 14 + near * rnd() * 34, o = new THREE.Mesh(new THREE.BoxGeometry(5 + rnd() * 5, h, 4), m); o.position.set(x, h / 2, 0); g.add(o); o.geometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(72), 3)); all.push(o.geometry); }
    onMode((mode, c, low) => { const top = new THREE.Color(c.haze).lerp(low, 0.35);   // the feet of the towers fade into the haze
      for (const q of all) { const a = q.attributes.color; for (let k = 0; k < a.count; k++) { const v = q.attributes.position.getY(k) > 0 ? top : low; a.setXYZ(k, v.r, v.g, v.b); } a.needsUpdate = true; } });
  },
  flat: {
    look: {
      day: { sky: ['#7fcdec', '#dff3f0'], orb: '#fff4c2', far: '#b9d3cc', ink: '#17324a', walls: ['#fbf3df', '#f3cf8a', '#b5dccd', '#f0bda6', '#c3dae8'], win: '#2c7f8f', dim: '#00000012', ground: '#5f6b62', label: '#ffffff', glass: '#4f8fb3', edge: '#e6f3f8', brick: '#b9583f', spire: '#66757c', bridge: '#ffffff', plot: '#5088b0' },
      night: { sky: ['#0a2350', '#4fa3bd'], orb: '#e4edff', far: '#585d74', ink: '#eef4ff', walls: ['#20305a', '#2c2f60', '#1d3b56', '#353a4f', '#26284c'], win: '#cfe6ff', dim: '#ffffff10', ground: '#111a33', label: '#eef4ff', glass: '#5f97cf', edge: '#bfe4ff', brick: '#a84f3c', spire: '#9fb0c4', bridge: '#ffe2b8', plot: '#3d59c8' },
    },
    back: (c, mode, G) => { let cab = ''; for (let k = 0; k < 11; k++) cab += `M${(532 + k * 2.6).toFixed(1)} ${G - 78 - k * 7.4}L${504 - k * 17} ${G - 44}`; for (let k = 0; k < 6; k++) cab += `M${545 + k * 3} ${G - 98 - k * 11}L${568 + k * 9} ${G - 44}`;
      return `<circle cx="${mode === 'day' ? 440 : 470}" cy="${mode === 'day' ? 104 : 70}" r="${mode === 'day' ? 34 : 18}" fill="${c.orb}"/><g fill="none" stroke="${c.bridge}"><path stroke-width="1" opacity=".85" d="${cab}"/><path stroke-width="7" stroke-linecap="round" d="M516 ${G}Q528 ${G - 92} 568 ${G - 160}"/><path stroke-width="5" d="M300 ${G - 42}H640"/></g>`; },
    landmarks: (c, mode, G) => `<g transform="translate(262 ${G})"><path fill="${c.glass}" d="M-17 0C-26-54-22-116 8-172 21-120 24-54 17 0z"/><path fill="none" stroke="${c.edge}" stroke-width="1.4" d="M-6 0C-13-60-8-120 8-172M7 0C11-60 13-120 8-172"/><path fill="${c.spire}" d="M-42-124h38l-2 6-10 14-6-2 4-12h-20z"/></g>`
      + `<g transform="translate(608 ${G})"><path fill="${c.glass}" d="M-22 0V-88h7v-40h6v-34h5v-32h8v18h5v-36h0v36h5v42h6v52h5V0z"/><path fill="${c.edge}" d="M-3-194h6l-2.200-14L0-232l-.8 24z"/><path fill="none" stroke="${c.edge}" stroke-width="1.200" d="M-15 0V-128M-9 0V-162M-4 0V-194M4 0V-194M9 0V-176M14 0V-134M20 0V-82"/></g>`
      + '',
    line: { body: '#f3f6f8', stripe: '#1f74c9', glass: '#26333f' },
  },
};
