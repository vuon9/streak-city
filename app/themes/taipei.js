// Taipei: Taipei 101, Chiang Kai-shek Memorial Hall, the Grand Hotel, a Longshan style temple, the Rainbow Bridge, the gondola and the Yangmingshan volcanoes.
import { banyan, basin, court, flats, gable, hedge, hip, lit, palm, parasol, path, pavilion, piers, podium, rock, row, sash, slabs, stall, stools, strips, tank, tree, water } from '../parts.js';
const TILE = ['#e6ebea', '#cbd6d8', '#c9d3cd', '#d3e0e6', '#b9c6c4', '#a9c2cc', '#eef2f0', '#b3c0c6'], TIN = ['#3f8f6b', '#b5493a', '#3f74a6', '#7f8b90'];
const BRICK = ['#a8503a', '#b8604a', '#96452f'], STEEL = '#dfe5e6', PLANTS = ['#4f9a55', '#6bb45c', '#3f8650'];
const GOLD = '#eeb02f', RED = '#c23325', WHITE = '#fbf8f0', BLUE = '#1f5fae', JADE = '#79b8a8';

// a small coordinate frame: u goes right, v comes forward, everything turned by `turn` and scaled by `K` around X, Z
function frame({ solid, wall, glow, beam }, X, Y, Z, K = 1, turn = 0) {
  const c = Math.cos(turn), s = Math.sin(turn), P = (u, y, v) => [X + (u * c + v * s) * K, Y + y * K, Z + (v * c - u * s) * K];
  const sides = (put, u, y, v, w, h, d) => { const a = u - w / 2, b = u + w / 2, e = v + d / 2, f = v - d / 2, t = y + h; put(P(a, y, e), P(b, y, e), P(b, t, e), P(a, t, e), w, h); put(P(b, y, e), P(b, y, f), P(b, t, f), P(b, t, e), d, h); put(P(b, y, f), P(a, y, f), P(a, t, f), P(b, t, f), w, h); put(P(a, y, f), P(a, y, e), P(a, t, e), P(a, t, f), d, h); };
  const lid = (u, y, v, w, d, col) => solid(P(u - w / 2, y, v + d / 2), P(u + w / 2, y, v + d / 2), P(u + w / 2, y, v - d / 2), P(u - w / 2, y, v - d / 2), col);
  const box = (u, y, v, w, h, d, col) => { sides((p, q, r, t) => solid(p, q, r, t, col), u, y, v, w, h, d); lid(u, y + h, v, w, d, col); };
  const block = (u, y, v, w, h, d, col) => { sides((p, q, r, t, len, tall) => wall(p, q, r, t, col, -1, [0, 0, Math.max(2, Math.round((len * K) / 0.36) * 2) / 16, Math.max(2, Math.round((tall * K) / 0.42) * 2) / 16]), u, y, v, w, h, d); lid(u, y + h, v, w, d, col); };
  const face = (put, a, b, y0, y1, v, col) => put(P(a, y0, v), P(b, y0, v), P(b, y1, v), P(a, y1, v), col);
  // a tiled roof over a plan with corners [u, v]: shallow at the eaves, steep at the top, corners turned up
  const roof = (pts, y, q1, rise, lift, col, under = '#f3e3bd') => { const M = 8, J = 4, n = pts.length, at = (i, t, j) => { const a = pts[i % n], b = pts[(i + 1) % n], q = 1 - (1 - q1) * j, e = Math.pow(Math.abs(t * 2 - 1), 4) * lift * (1 - j) ** 2; return [(a[0] + (b[0] - a[0]) * t) * q, y + rise * Math.pow(j, 1.45) + e, (a[1] + (b[1] - a[1]) * t) * q]; }, dn = (p, e = 0.12) => P(p[0], p[1] - e, p[2]);
    for (let i = 0; i < n; i++) { for (let k = 0; k < M; k++) { for (let j = 0; j < J; j++) solid(P(...at(i, k / M, j / J)), P(...at(i, (k + 1) / M, j / J)), P(...at(i, (k + 1) / M, (j + 1) / J)), P(...at(i, k / M, (j + 1) / J)), k % 2 ? col[0] : col[1]);
      const p = at(i, k / M, 0), q = at(i, (k + 1) / M, 0); solid(dn(p), dn(q), P(...q), P(...p), under); solid(P(p[0] * 0.8, y - 0.1, p[2] * 0.8), P(q[0] * 0.8, y - 0.1, q[2] * 0.8), dn(q), dn(p), under); }
      for (let j = 0; j < J; j++) { const p = at(i, 0, j / J), q = at(i, 0, (j + 1) / J); beam(P(p[0], p[1] + 0.05, p[2]), P(q[0], q[1] + 0.05, q[2]), 0.13 * K, col[2]); } } };
  // a two-sided roof along u with a ridge that swings up at both ends
  const saddle = (u, y, v, a, b, rise, sag, col, ridge) => { const M = 10, J = 3, at = (k, j, s) => { const t = (k / M) * 2 - 1; return P(u + t * a, y + sag * t * t * (0.35 + 0.65 * j) + rise * Math.pow(j, 1.35), v + s * b * (1 - j)); };
    for (const s of [1, -1]) for (let k = 0; k < M; k++) { for (let j = 0; j < J; j++) { const q = [at(k, j / J, s), at(k + 1, j / J, s), at(k + 1, (j + 1) / J, s), at(k, (j + 1) / J, s)]; solid(...(s > 0 ? q : q.reverse()), k % 2 ? col[0] : col[1]); } const p = at(k, 0, s), q = at(k + 1, 0, s); beam(p, q, 0.13 * K, col[2]); }
    for (let k = 0; k < M; k++) { const p = at(k, 1, 1), q = at(k + 1, 1, 1); p[1] += 0.06 * K; q[1] += 0.06 * K; beam(p, q, 0.2 * K, ridge); }
    for (const e of [0, M]) solid(at(e, 0, e ? 1 : -1), at(e, 0, e ? -1 : 1), at(e, 1, 1), at(e, 1, 1), col[2]);
    return (t) => { const p = at(((t + 1) / 2) * M, 1, 1); return p; }; };
  return { P, box, block, lid, roof, saddle, strip: (a, b, y0, y1, v, col) => face(solid, a, b, y0, y1, v, col), lamp: (a, b, y0, y1, v, col) => face(glow, a, b, y0, y1, v, col), beam: (a, b, t, col) => beam(P(...a), P(...b), t * K, col) };
}
const rect = (a, b) => [[-a, b], [a, b], [a, -b], [-a, -b]];

export default {
  id: 'taipei', city: 'Taipei', country: 'Taiwan',
  signFont: '"Chiron GoRound TC",sans-serif', fontUrl: 'https://fonts.googleapis.com/css2?family=Chiron+GoRound+TC:wght@900&display=swap', fontSample: 'JanFebMarAprMayJunJulAugSepOctNovDec0123456789月珍珠奶茶牛肉麵小籠包夜市豆花推送合併滷味',
  streetName: (name, m) => `${name} ${m + 1}月`,
  quiet: 'Azalea', quietLine: 'Quiet days grow an azalea.',
  modelNames: { tree: 'Azalea', house: 'Tin roof flats', shop: 'Arcade shop', office: 'Crown flats', round: 'Rose tower', twin: 'Mirror twins', cocoon: 'Twisting garden tower', sky: 'Folded glass tower' },
  // mountain cherry, lantern festival, azalea, calla lily, hydrangea, dragon boat, mango ice, night market, moon festival, silvergrass, high mountain tea, new year fireworks
  monthColors: ['#ee8bb0', '#d8352f', '#bf3594', '#93c353', '#4f7fd6', '#12a594', '#f28a2e', '#6b55c0', '#f3c62f', '#c9a877', '#2f8f5b', '#e0513f'], darkText: [0, 3, 8, 9],
  look: {
    day: { top: '#4aa3dc', low: '#e6f4ec', water: '#a3bf86', land: '#bcc0c2', road: '#6b757a', plot: '#cbd0d4', park: '#6cab58', sun: '#fffaf0', sunI: 2.6, hemi: 1.5, win: 0, neon: 0.8, hemiSky: '#ffffff', hemiGround: '#acb5bb', glow: '#000000', quiet: '#dc3f98', trees: '#3f8650', near: '#4f8f62', far: '#86b3a4', river: '#4b9fae', suburb: '#ffffff' },
    night: { top: '#0f244e', low: '#5aa9ba', water: '#454f74', land: '#5f6890', road: '#31385f', plot: '#757da2', park: '#35705f', sun: '#a9bcff', sunI: 1.2, hemi: 1.35, win: 1.25, neon: 1.5, hemiSky: '#9aa6ea', hemiGround: '#4a4f66', glow: '#21232e', quiet: '#e0559f', trees: '#3f7f62', near: '#2f4668', far: '#585f7c', river: '#2a3f78', suburb: '#7f83b0' },
  },
  paint: TILE, roofs: TIN, offices: ['#dde5e8', '#bfcdd4', '#c5cfca', '#cadbe2', '#eaf0ee'],
  // bubble tea, beef noodles, soup dumplings, night market, tofu pudding, push, merge, braised snacks
  signs: [['珍珠奶茶', '#8a4b2a', '#ffeccb'], ['牛肉麵', '#ffd21f', '#c4161c'], ['小籠包', '#fff4e0', '#c4161c'], ['夜市', '#d8352f', '#ffe27a'], ['豆花', '#e0509a', '#fff'], ['推送', '#1b6fd0', '#fff'], ['合併', '#12805f', '#fff'], ['滷味', '#2b2f6b', '#ffd21f']],
  line: { body: '#f1f3f4', stripe: '#0b6fb8', sky: 'deck' },
  density: 9048,                                          // people per km2, sets how crowded the pavements are
  street: { blocks: { car: 2, taxi: 1.2, bus: 0.4, scooter: 6, bicycle: 1 }, ring: { car: 6, taxi: 4, bus: 3, scooter: 2 }, people: { person: 15, parasol: 1.5 }, paint: { taxi: ['#f7c21f'], bus: ['#3f8fd0', '#f2f2ee', '#58b06a'], scooter: ['#f2f2ee', '#2d3440', '#4fb3a5', '#d9483b', '#8fc0dd'], bicycle: ['#f7b51f'], parasol: ['#e85a8a', '#4f7fd6', '#f4f4f0'] } },
  roads: [{ w: 1.3, path: [[27.2, 15.6], [25.6, 13.5], [21, 12.4]], paint: '#e8d9bf' }, { w: 1.1, path: [[43, 24.4], [45.5, 26.5], [49, 27], [50.5, 28.5]], paint: '#e8d9bf' }],
  sea: false,

  models: {
    tree({ lawn, box, solid, rnd, pick }, x, y, z, W, h, i) {    // a wide azalea bush, more flowers than leaves
      lawn(x, y, z, 1.02, 1.02, i);
      const dome = (X, Z, r, H, c) => { const N = 8, R = 3, at = (k, j) => { const a = (k / N) * 6.283 + X, b = (j / R) * 1.571; return [X + Math.cos(a) * Math.cos(b) * r, y + 0.02 + Math.sin(b) * H, Z + Math.sin(a) * Math.cos(b) * r]; }; for (let j = 0; j < R; j++) for (let k = 0; k < N; k++) solid(at(k + 1, j), at(k, j), at(k, j + 1), at(k + 1, j + 1), (k + j) % 4 === 3 ? pick(PLANTS) : c, i); };
      const c = pick(['#d93f98', '#e868ae', '#c42f86', '#f7d9ea']); dome(x - 0.16, z + 0.08, 0.3, 0.42 + rnd() * 0.1, c); dome(x + 0.2, z - 0.1, 0.27, 0.5 + rnd() * 0.1, c); dome(x + 0.14, z + 0.24, 0.2, 0.3, pick(['#e868ae', '#d93f98']));
    },
    house({ block, box, solid, rnd, pick }, x, y, z, W, h, i) {   // a tiled walk-up with window cages and a tin room on the roof
      const w = 0.9 + rnd() * 0.08, d = 0.84, t = Math.min(0.42, h * 0.32), b = h - t, col = pick(TILE), c = pick(TIN), f = z + d / 2, g = Math.min(0.24, b * 0.35), s = rnd() < 0.5 ? 1 : -1;
      box(x, y, z - 0.06, w - 0.04, g, d - 0.14, '#6d6a66', i); for (const q of [-1, 0, 1]) box(x + q * (w / 2 - 0.04), y, f - 0.05, 0.07, g, 0.08, col, i); block(x, y + g, z, w, b - g, d, col, i); box(x, y + b, z, w + 0.03, 0.05, d + 0.03, '#a9a69c', i);
      for (let F = y + g + 0.1; F + 0.2 < y + b; F += 0.32) for (const q of [-0.25, 0.25]) if (rnd() < 0.62) { box(x + q * w, F, f + 0.045, w * 0.34, 0.19, 0.09, STEEL, i); box(x + q * w, F + 0.19, f + 0.06, w * 0.38, 0.03, 0.14, pick(TIN), i); }
      const X = x - s * w * 0.12, a = w * 0.36, e = d * 0.42, m = y + b + t * 0.6, r = y + h; block(X, y + b, z, a * 1.85, t * 0.6, e * 1.8, '#dfe0d8', i);
      solid([X - a, m, z + e], [X + a, m, z + e], [X + a, r, z - e * 0.2], [X - a, r, z - e * 0.2], c, i); solid([X + a, m, z - e], [X - a, m, z - e], [X - a, r, z - e * 0.2], [X + a, r, z - e * 0.2], c, i); for (const q of [-1, 1]) solid([X + q * a, m, z + q * e], [X + q * a, m, z - q * e], [X + q * a, r, z - e * 0.2], [X + q * a, r, z - e * 0.2], c, i);
      if (h > 0.8) box(x + s * w * 0.38, y + b, z - 0.15, 0.17, t * 0.75, 0.17, '#eef2f3', i);
    },
    shop({ block, box, solid, sign, rnd, pick }, x, y, z, W, h, i) {   // an arcade street house: red brick with a carved gable, or tiles covered in signs
      const w = 0.92, d = 0.86, f = z + d / 2, g = 0.36, old = rnd() < 0.36, col = old ? pick(BRICK) : pick(TILE), top = h - (old ? 0.34 : 0.26), k = Math.floor(rnd() * 8), X = x + w / 2;
      box(x, y, z - 0.1, w - 0.04, g, d - 0.22, '#5f5650', i);
      for (const q of [-1, 0, 1]) box(x + q * (w / 2 - 0.05), y, f - 0.05, 0.09, g, 0.09, old ? '#f3e8d2' : col, i);
      block(x, y + g, z, w, top - g, d, col, i); box(x, y + g - 0.02, f + 0.02, w + 0.02, 0.1, 0.05, old ? '#f3e8d2' : pick(['#d8352f', '#1b6fd0', '#12805f', '#f7c21f']), i);
      if (old) { for (let F = y + g + 0.75; F < y + top; F += 0.75) box(x, F, z, w + 0.05, 0.06, d + 0.05, '#f3e8d2', i); box(x, y + top, z, w + 0.06, 0.08, d + 0.06, '#f3e8d2', i);
        const b = y + top + 0.08, P = [[-0.46, 0], [0.46, 0], [0.46, 0.1], [0.24, 0.12], [0.14, 0.26], [-0.14, 0.26], [-0.24, 0.12], [-0.46, 0.1]]; for (const [a, c, e] of [[0, 1, 2], [0, 2, 7], [7, 2, 3], [7, 3, 6], [6, 3, 4], [6, 4, 5]]) { const q = [a, c, e, e].map((n) => [x + P[n][0], b + P[n][1], f]); solid(...q, '#f3e8d2', i); } box(x, b + 0.08, f + 0.01, 0.14, 0.1, 0.03, col, i); box(x, b, f - 0.05, 0.28, 0.26, 0.08, '#e6d8bd', i); }
      else { box(x, y + top, z, w + 0.03, 0.05, d + 0.03, '#a9a69c', i); box(x - 0.14, y + top + 0.05, z - 0.1, 0.56, 0.16, 0.5, '#dfe0d8', i); box(x - 0.14, y + top + 0.21, z - 0.1, 0.64, 0.05, 0.58, pick(TIN), i); box(x + 0.32, y + top + 0.05, z - 0.2, 0.16, 0.18, 0.16, '#eef2f3', i);
        for (let F = y + g + 0.24; F < y + top - 0.25; F += 0.42) { box(x - w * 0.24, F, f + 0.04, w * 0.36, 0.2, 0.08, STEEL, i); if (rnd() < 0.5) box(X + 0.05, F, z - 0.22, 0.1, 0.13, 0.18, '#f4f5f3', i); } }
      // signs stick out over the street, one above the other
      const n = Math.max(1, Math.floor((top - g) / 1.25)), s = (top - g - 0.1) / n; for (let j = 0; j < n; j++) { const H = Math.min(1.35, s * 0.88), q = H / 4, b = y + g + 0.12 + j * s, e = (k + j * 3) % 8, l = x + w * 0.4 - q; sign([l, b, f + 0.05], [l + q, b, f + 0.05], [l + q, b + H, f + 0.05], [l, b + H, f + 0.05], e, i); sign([X + 0.04, b, f - 0.05], [X + 0.04, b, f - 0.05 - q], [X + 0.04, b + H, f - 0.05 - q], [X + 0.04, b + H, f - 0.05], (e + 1) % 8, i); }
    },
    office({ block, box, beam, beacon, rnd, pick }, x, y, z, W, h, i) {   // flats with balcony stacks and the open crown frame of Taipei roofs
      const c = pick(['#dde5e8', '#bfcdd4', '#c5cfca', '#cadbe2', '#eaf0ee']), t = pick(['#8a5f48', '#6d7f86', '#a8745a', '#5f7f78']), w = 0.94, d = 0.84, crown = Math.min(1.1, h * 0.13), top = y + h - crown, f = z + d / 2, p = 0.5;
      block(x, y, z, 1.04, p, 1.02, '#cfc4b0', i); box(x, y + p, z, 1.06, 0.05, 1.04, t, i); block(x, y + p, z, w * 0.94, h - crown - p, d * 0.94, c, i);
      for (const q of [-1, 1]) { box(x + q * w * 0.47, y + p, f - 0.09, 0.07, h - crown - p + 0.1, 0.16, t, i); box(x + q * w * 0.47, y + p, z - d / 2 + 0.09, 0.07, h - crown - p + 0.1, 0.16, t, i); } box(x, y + p, f - 0.03, 0.12, h - crown - p, 0.08, t, i);
      for (let F = y + p + 0.36; F < top - 0.2; F += 0.46) { for (const q of [-0.25, 0.25]) box(x + q * w, F, f + 0.02, w * 0.33, 0.13, 0.12, '#fffaf0', i); if (rnd() < 0.3) box(x + (rnd() < 0.5 ? -1 : 1) * 0.25 * w, F + 0.13, f + 0.03, w * 0.26, 0.08, 0.09, pick(PLANTS), i); box(x + w * 0.47, F, z, 0.07, 0.13, d * 0.4, '#fffaf0', i); }
      box(x, top, z, w + 0.04, 0.07, d + 0.04, '#fffaf0', i); block(x, top + 0.07, z - 0.05, w * 0.46, crown * 0.55, d * 0.46, c, i);
      const a = w / 2 - 0.05, b = d / 2 - 0.05, r = y + h - 0.05; for (const q of [-1, 1]) for (const s of [-1, 1]) box(x + q * a, top, z + s * b, 0.09, crown - 0.09, 0.09, c, i); for (const s of [-1, 1]) { box(x, r - 0.05, z + s * b, w, 0.1, 0.1, t, i); box(x + s * a, r - 0.05, z, 0.1, 0.1, d, t, i); } box(x, r - 0.05, z, 0.08, 0.08, d, t, i);
      if (h > 9) beacon(x, y + h + 0.05, z);
    },
    round({ block, box, solid, mast }, x, y, z, W, h, i) {   // 25+: a rose coloured nineties tower with a shop base, cut corners and a pyramid on top
      const n = Math.max(1, Math.round(W / 1.2)), w = W / n, R = '#cf9a8e', D = '#a8685f', L = '#ecd2c6';
      block(x, y, z, W, h * 0.12, 1.06, L, i); box(x, y + h * 0.12, z, W + 0.03, 0.09, 1.09, D, i);
      for (let q = 0; q < n; q++) { const X = x - W / 2 + w * (q + 0.5), H = h * (1 - 0.13 * Math.abs(q - (n >> 1))), b = y + h * 0.12, m = y + H * 0.68, t = y + H * 0.84, a = 0.45, a2 = 0.35;
        block(X, b, z, a * 1.62, m - b, a * 2, R, i); block(X, b, z, a * 2, m - b, a * 1.62, R, i); box(X, m, z, a * 1.9, 0.08, a * 1.9, L, i); block(X, m, z, a2 * 1.6, t - m, a2 * 2, R, i); block(X, m, z, a2 * 2, t - m, a2 * 1.6, R, i); box(X, t, z, a2 * 2.1, 0.08, a2 * 2.1, L, i);
        for (const s of [-1, 1]) for (const o of [-0.13, 0.13]) { box(X + o, b, z + s * a, 0.05, m - b + 0.1, 0.05, L, i); box(X + s * a, b, z + o, 0.05, m - b + 0.1, 0.05, L, i); }
        const e = a2 * 0.98, y0 = t + 0.08, y1 = y + H * 0.975, C = [[-e, e], [e, e], [e, -e], [-e, -e]]; C.forEach(([u, v], k) => { const [r, s] = C[(k + 1) % 4]; solid([X + u, y0, z + v], [X + r, y0, z + s], [X, y1, z], [X, y1, z], k % 2 ? '#b87a70' : D, i); }); mast(X, y1 - 0.1, z, H * 0.025 + 0.3, i); }
    },
    twin({ block, box, beam, beacon }, x, y, z, W, h, i) {   // 50+: green mirror glass in a white grid, two heights of crown, one shared mall
      const w = Math.min(0.43 * W, 1.35), o = W / 2 - w / 2, d = 0.88, p = h * 0.13, G = '#7fb5a6', G2 = '#5d9488', S = '#f3f1e8';
      block(x, y, z, W, p, 1.06, '#d8d3c4', i); box(x, y + p, z, W + 0.02, 0.09, 1.08, S, i); if (W > 2.2) for (let u = -W / 2 + w + 0.2; u < W / 2 - w; u += 0.42) box(x + u, y + p + 0.09, z + 0.25, 0.24, 0.18, 0.24, '#4f9a55', i);
      for (const q of [-1, 1]) { const X = x + q * o, H = h * (q > 0 ? 1 : 0.86), t = y + H * 0.9, b = y + p + 0.09; block(X, b, z, w - 0.06, t - b, d - 0.06, G, i); const n = Math.max(2, Math.round(w / 0.3));
        for (let k = 0; k <= n; k++) box(X - w / 2 + (w * k) / n, b, z, k % n ? 0.035 : 0.08, t - b, d + (k % n ? 0 : 0.03), k % n ? G2 : S, i); for (let k = 1; k < 5; k++) box(X, b + ((t - b) * k) / 5, z, w + 0.03, 0.08, d + 0.03, S, i);
        // stepped crown
        box(X, t, z, w + 0.05, 0.1, d + 0.05, S, i); block(X, t + 0.1, z, w * 0.72, H * 0.05, d * 0.72, G, i); box(X, t + 0.1 + H * 0.05, z, w * 0.78, 0.07, d * 0.78, S, i); const e = y + H; for (const s of [-1, 1]) for (const r of [-1, 1]) beam([X + s * w * 0.34, t + 0.1 + H * 0.05, z + r * d * 0.34], [X, e, z], 0.07, S, i); beacon(X, e + 0.08, z); }
      box(x, y + h * 0.48, z, W - 2 * w + 0.1, 0.32, 0.36, G2, i); box(x, y + h * 0.48 + 0.32, z, W - 2 * w + 0.1, 0.06, 0.42, S, i);
    },
    cocoon({ box, solid, rounded, beacon, pick, rnd }, x, y, z, W, h, i) {   // 100+: every floor turns a little, with trees on the balcony ends
      const n = Math.max(1, Math.round(W / 1.3)), w = W / n; box(x, y, z, W, 0.3, 1.06, '#cfc8b8', i); box(x, y + 0.3, z, W - 0.06, 0.06, 1.0, '#6bb45c', i);
      for (let q = 0; q < n; q++) { const X = x - W / 2 + w * (q + 0.5), H = h * (1 - 0.14 * Math.abs(q - (n >> 1))), F = Math.max(9, Math.round(H / 0.52)), s = (H - 0.66) / F, y0 = y + 0.36, L = 0.54, B = 0.2;
        rounded(X, y0, z, H - 0.45, 0.19, 0.19, () => 1, '#e9e3d6', i);
        for (let f = 0; f < F; f++) { const a = 0.35 + (f / (F - 1)) * 1.6, c = Math.cos(a), e = Math.sin(a), b = y0 + f * s, at = (u, v, Y) => [X + u * c - v * e, Y, z + u * e + v * c], pl = (l, k, Y0, Y1, col) => { const C = [[-l, k * 0.62], [-l * 0.45, k], [l * 0.45, k], [l, k * 0.62], [l, -k * 0.62], [l * 0.45, -k], [-l * 0.45, -k], [-l, -k * 0.62]]; C.forEach(([u, v], j) => { const [u1, v1] = C[(j + 1) % 8]; solid(at(u, v, Y0), at(u1, v1, Y0), at(u1, v1, Y1), at(u, v, Y1), col, i); solid(at(u, v, Y1), at(u1, v1, Y1), [X, Y1, z], [X, Y1, z], col, i); }); };
          pl(L * 0.84, B * 0.86, b, b + s * 0.72, f % 2 ? '#7d9aa0' : '#90abb0'); pl(L, B, b + s * 0.72, b + s, '#fbf7ee');
          for (const t of [-1, 1]) for (const v of [-0.07, 0.07]) if (rnd() < 0.85) { const p = at(t * L * 0.86, v, b + s); if (f < F - 1) box(p[0], p[1], p[2], 0.15, s * (0.35 + rnd() * 0.3), 0.15, pick(PLANTS), i); } }
        box(X, y0 + H - 0.5, z, 0.3, 0.14, 0.3, '#fbf7ee', i); beacon(X, y + H + 0.1, z); }
    },
    sky({ block, box, solid, wall, beam, beacon, rnd }, x, y, z, W, h, i) {   // 200+: two glass halves that lean together like folded hands, over a low garden hall
      const D = 0.54, R = 14, base = Math.min(0.8, h * 0.07), b0 = y + base, H = h - base, a = W / 2 - 0.03, gap = Math.min(0.1, W * 0.06), G = '#a5cdd2', lean = (t) => 1 - 0.1 * t - 0.42 * Math.pow(Math.max(0, (t - 0.5) / 0.5), 1.7), slim = (t) => 1 - 0.38 * Math.pow(Math.max(0, (t - 0.4) / 0.6), 1.5);
      block(x, y, z, W, base, 1.08, '#e4dfd0', i); box(x, b0, z, W, 0.07, 1.08, '#5fae5b', i);
      for (const s of [-1, 1]) { const T = s > 0 ? 1 : 0.94, X = (t, o) => x + s * (o ? a * lean(t * T) : gap * (1 - 0.6 * t)), Y = (t) => b0 + H * T * t, Zf = (t, o) => D * slim(t * T) * (o ? 0.8 : 1), u = Math.floor(rnd() * 4) * 4, cu = Math.max(2, Math.round(a / 0.36) * 2), v = Math.max(2, Math.round((H * T) / R / 0.42) * 2);
        for (let j = 0; j < R; j++) { const t = j / R, e = (j + 1) / R, uv = (n) => [u / 16, (j * v) / 16, (u + n) / 16, ((j + 1) * v) / 16], q = (p0, p1, n, c) => { const f = [[...p0(t)], [...p1(t)], [...p1(e)], [...p0(e)]]; wall(...(s > 0 ? f : [f[1], f[0], f[3], f[2]]), c, i, uv(n)); };
          const fi = (k) => [X(k, 0), Y(k), z + Zf(k, 0)], fo = (k) => [X(k, 1), Y(k), z + Zf(k, 1)], bi = (k) => [X(k, 0), Y(k), z - Zf(k, 0)], bo = (k) => [X(k, 1), Y(k), z - Zf(k, 1)];
          q(fi, fo, cu, G); q(fo, bo, 6, '#8fbcc4'); q(bo, bi, cu, G); q(bi, fi, 6, '#5f8f99');
          for (const p of [fi, fo, bo]) beam(p(t), p(e), 0.055, '#ffffff', i); if (W > 1.8) { const m = (k) => { const A = fi(k), B = fo(k); return [(A[0] + B[0]) / 2, A[1], (A[2] + B[2]) / 2 + 0.01]; }; beam(m(t), m(e), 0.05, '#ffffff', i); } }
        const P = (o, f) => [X(1, o), Y(1), z + f * Zf(1, o)], c = [P(0, 1), P(1, 1), P(1, -1), P(0, -1)]; solid(...(s > 0 ? c : c.reverse()), '#eef4f3', i); beacon(X(1, 0), Y(1) + 0.08, z); }
      box(x, b0, z, gap * 1.6, H * 0.86, 0.5, '#4f7f8a', i);
    },
  },

  // other versions of the models, they take turns from day to day
  more: {
    house: [
      (k, x, y, z, W, h, i) => {                           // a wooden house from the Japanese years: dark boards, a grey tiled roof, a garden wall and an old palm
        const e = h * 0.5, X = x - 0.08, Z = z - 0.14; k.box(X, y, Z, 0.78, 0.07, 0.6, '#a9afae', i); k.box(X, y + 0.07, Z, 0.76, e - 0.07, 0.58, '#6b5240', i); for (let f = 0; f < 4; f++) k.box(X, y + 0.1 + f * (e - 0.12) / 4, Z, 0.775, 0.012, 0.595, '#8a6d56', i); lit(k, X + 0.1, y + 0.13, Z + 0.295, 0.42, e * 0.5, 0.012, '#f7ecd0', i); for (const q of [-0.04, 0.1, 0.24]) k.box(X + q, y + 0.13, Z + 0.305, 0.015, e * 0.5, 0.01, '#5d4231', i); hip(k, X, y + e, Z, 1, 0.84, h * 0.42, '#5b666d', i); gable(k, X - 0.22, y + e, Z + 0.3, 0.34, 0.3, h * 0.22, '#5b666d', '#8a6d56', i, true);
        for (const q of [-0.3, 0.26]) k.box(x + q, y, z + 0.47, 0.44, 0.16, 0.05, '#c9c4b4', i); palm(k, x + 0.42, y, z + 0.22, 1.15, i); k.quietTree(x - 0.36, y, z + 0.34, 0.45);
      },
      (k, x, y, z, W, h, i) => {                           // a narrow house of four floors in small green tiles, a planted balcony on each, a tin room on the roof
        const w = 0.62, X = x - 0.18, n = Math.max(2, Math.round(h / 0.36)), s = h / n; k.box(X, y, z - 0.06, w, h, 0.84, k.pick(['#b9d3c6', '#cfdfe2', '#dfe3d4']), i); for (let f = 0; f < n; f++) { const Y = y + f * s; if (f) { k.box(X, Y, z + 0.4, w, 0.1, 0.12, '#f4f6f4', i); k.box(X - 0.05, Y + 0.1, z + 0.41, w * 0.7, 0.07, 0.09, k.pick(PLANTS), i); } k.box(X, Y + s * 0.3, z + 0.365, w * 0.7, s * 0.5, 0.015, f && k.rnd() < 0.4 ? '#f7ecd0' : '#56707a', i); } k.box(X, y + h, z - 0.2, w * 0.9, 0.18, 0.5, '#dfe5e6', i); gable(k, X, y + h + 0.18, z - 0.2, w, 0.58, 0.1, k.pick(TIN), '#dfe5e6', i);
        k.lawn(x + 0.32, y, z, 0.38, 0.94, i); tree(k, x + 0.33, y, z - 0.16, 0.16, 0.8, 'round', PLANTS[0], i); for (const b of [0.1, 0.24, 0.38]) k.box(x + 0.32, y, z + b, 0.1, 0.1 + b * 0.1, 0.09, k.pick(PLANTS), i);
      },
    ],
    shop: [
      (k, x, y, z, W, h, i) => {                           // an evening market: stalls with bright cloth roofs in front of a tiled house full of signs
        const Z = z - 0.2, c = k.pick(TILE), n = Math.max(3, Math.round(h / 0.5)), s = h / n; k.box(x, y, Z, 0.98, h, 0.6, c, i); strips(k, x, y + s, Z, 0.98, h - s, 0.6, n - 1, '#6f8790', i); lit(k, x, y + 0.04, Z, 0.88, s * 0.7, 0.61, '#fff0cf', i); for (let f = 1; f < n; f++) for (const q of [-0.3, 0.08]) { k.box(x + q, y + f * s + 0.04, Z + 0.34, 0.3, s * 0.62, 0.08, '#aeb9bd', i); for (let t = 0; t < 4; t++) k.box(x + q - 0.12 + t * 0.08, y + f * s + 0.04, Z + 0.385, 0.012, s * 0.62, 0.012, '#7f8c92', i); }
        for (const [q, col] of [[-0.3, '#c23325'], [0.08, '#1f5fae'], [0.42, '#2f8f6b']]) stall(k, x + q * 0.92, y, z + 0.32, col, i, 0.3, [k.pick(['#e6c04a', '#d8574a']), k.pick(['#6fae5a', '#f0a050'])]); const H = Math.min(1.4, h * 0.6), b = y + h - H - 0.05; k.sign([x + 0.36, b, Z + 0.33], [x + 0.36 + H / 4, b, Z + 0.33], [x + 0.36 + H / 4, b + H, Z + 0.33], [x + 0.36, b + H, Z + 0.33], Math.floor(k.rnd() * 8), i); tank(k, x - 0.2, y + h, Z - 0.1, 0.1, 0.2, STEEL, i);
      },
      (k, x, y, z, W, h, i) => {                           // a corner shop of the 1930s: a round corner, long lines around it, a porch over the pavement, a small flag tower
        const N = 7, r = 0.42, w = 0.92, d = 0.82, c = k.pick(['#e6dcc6', '#cfd9d2', '#e2c9b0']), P = [[-w / 2, d / 2], [w / 2 - r, d / 2]]; for (let q = 1; q <= N; q++) { const a = (q / N) * 1.5708; P.push([w / 2 - r + Math.sin(a) * r, d / 2 - r + Math.cos(a) * r]); } P.push([w / 2, -d / 2], [-w / 2, -d / 2]); const M = P.length, ring = (Y, H, g, col, f = k.solid) => P.forEach((A, m) => { const B = P[(m + 1) % M]; f([x + A[0] * g, Y, z + A[1] * g], [x + B[0] * g, Y, z + B[1] * g], [x + B[0] * g, Y + H, z + B[1] * g], [x + A[0] * g, Y + H, z + A[1] * g], col, i); }), top = (Y, g, col) => P.forEach((A, m) => { const B = P[(m + 1) % M]; k.solid([x + A[0] * g, Y, z + A[1] * g], [x + B[0] * g, Y, z + B[1] * g], [x, Y, z], [x, Y, z], col, i); });
        ring(y, h - 0.1, 1, c); top(y + h - 0.1, 1.05, '#b9bdb4'); ring(y + 0.05, 0.28, 1.01, '#fff0cf', k.glow); const n = Math.max(2, Math.round((h - 0.5) / 0.48)), s = (h - 0.5) / n; for (let f = 0; f < n; f++) { const Y = y + 0.45 + f * s; ring(Y + s * 0.2, s * 0.45, 1.01, '#5f7a82'); ring(Y - 0.02, 0.05, 1.05, '#fbf8f0'); } ring(y + h - 0.14, 0.12, 1.06, '#fbf8f0'); for (const [a, b] of [[-0.42, 0.47], [-0.05, 0.49], [0.4, 0.36]]) k.box(x + a, y, z + b, 0.05, 0.42, 0.05, '#fbf8f0', i); k.box(x + 0.18, y + h - 0.05, z + 0.14, 0.22, 0.24, 0.22, c, i); k.box(x + 0.18, y + h + 0.19, z + 0.14, 0.27, 0.04, 0.27, '#fbf8f0', i); k.box(x + 0.18, y + h + 0.2, z + 0.14, 0.02, 0.3, 0.02, STEEL, i);
      },
    ],
    office: [
      (k, x, y, z, W, h, i) => {                           // a block of flats of the 1980s: brown tiles, bay windows, a round stair at the side
        const n = Math.max(5, Math.round(h / 0.42)), s = h / n, c = k.pick(['#b38a72', '#a89a8c', '#c0a08a']); k.box(x - 0.06, y, z - 0.06, 0.84, h, 0.8, c, i); strips(k, x - 0.06, y, z - 0.06, 0.84, h, 0.8, n, '#62808a', i); k.box(x - 0.06, y, z - 0.06, 0.12, h, 0.86, c, i); for (let f = 1; f < n; f++) for (const q of [-0.3, 0.18]) { k.box(x + q, y + f * s, z + 0.39, 0.28, s * 0.74, 0.12, '#e9eeee', i); k.box(x + q, y + f * s + s * 0.2, z + 0.455, 0.22, s * 0.42, 0.005, k.rnd() < 0.35 ? '#fbeecb' : '#5f7f8a', i); if (k.rnd() < 0.35) k.box(x + q, y + f * s + s * 0.74, z + 0.4, 0.24, 0.07, 0.08, k.pick(PLANTS), i); }
        k.rounded(x + 0.4, y, z - 0.08, h + 0.2, 0.13, 0.2, () => 1, '#e4e2da', i, 1, 10); lit(k, x - 0.06, y + 0.05, z - 0.05, 0.74, s * 0.6, 0.82, '#fff0cf', i); for (const q of [-0.3, 0.02]) tank(k, x + q, y + h, z - 0.2, 0.1, 0.2, STEEL, i);
      },
      (k, x, y, z, W, h, i) => {                           // an office in bronze glass and polished stone, plant boxes on the setbacks
        const e = h * 0.66; k.box(x, y, z, 1, 0.46, 0.96, '#6f625c', i); lit(k, x, y + 0.07, z, 0.86, 0.28, 0.98, '#fff0cf', i); k.block(x, y + 0.46, z, 0.94, e - 0.46, 0.88, '#a38c78', i); k.block(x - 0.1, y + e, z - 0.06, 0.7, h - e, 0.7, '#a38c78', i); for (const [X, Y, w, H, d, Z] of [[x, y + 0.46, 0.94, e - 0.46, 0.88, z], [x - 0.1, y + e, 0.7, h - e, 0.7, z - 0.06]]) { piers(k, X, Y, Z, w, H, d, 3, '#cfc3b6', i, 0.05); k.box(X, Y + H - 0.05, Z, w + 0.06, 0.07, d + 0.06, '#cfc3b6', i); } for (const [a, b, w, d] of [[0.36, 0, 0.16, 0.7], [-0.1, 0.36, 0.6, 0.12]]) k.box(x + a, y + e, z + b, w, 0.12, d, PLANTS[0], i); k.box(x - 0.1, y + h, z - 0.06, 0.3, 0.16, 0.3, '#8a7a6e', i); k.mast(x - 0.1, y + h + 0.16, z - 0.06, 0.3, i);
      },
    ],
    round: [
      (k, x, y, z, W, h, i) => row(x, W, 1.9, (X, w, q) => {   // 25+: flats with a garden for every home: white floors, full of trees, wooden screens
        const H = h * (q % 2 ? 0.88 : 1) - 0.2, a = w - 0.14, n = Math.round((H - 0.4) / 0.52), s = (H - 0.4) / n; k.box(X, y, z, w - 0.02, 0.4, 0.98, '#cfd3cc', i); lit(k, X, y + 0.08, z, a * 0.8, 0.22, 1, '#fff0cf', i); k.block(X, y + 0.4, z - 0.08, a * 0.88, H - 0.4, 0.68, '#8fb0b6', i); for (let f = 0; f <= n; f++) { const Y = y + 0.4 + f * s, t = f % 2 ? 1 : -1; k.box(X, Y - 0.05, z, a + 0.04, 0.09, 0.96, '#fbfbf8', i); if (f < n) { k.box(X + t * a * 0.26, Y + 0.04, z + 0.4, a * 0.42, 0.12, 0.12, k.pick(PLANTS), i); k.box(X + t * a * 0.3, Y + 0.04, z + 0.36, 0.13, s * 0.62, 0.13, k.pick(PLANTS), i); k.box(X - t * a * 0.24, Y, z + 0.3, a * 0.3, s, 0.03, '#a9825e', i); } } k.lawn(X, y + H + 0.04, z, a, 0.9, i); k.greenTree(X - a * 0.2, y + H + 0.04, z, 0.4); k.box(X + a * 0.2, y + H, z - 0.1, a * 0.3, 0.22, 0.4, '#e4e8e6', i); k.beacon(X + a * 0.2, y + H + 0.3, z);
      }),
    ],
    twin: [
      (k, x, y, z, W, h, i) => {                           // 50+: two stone offices with a tall gate between them and a hall of light on top
        const w = Math.max(0.4, W * 0.36), o = W / 2 - w / 2 - 0.01, g = W - 2 * w, H = h - 0.5; for (const s of [-1, 1]) { const X = x + s * o; k.block(X, y, z, w, H, 0.94, '#c0958a', i); const m = Math.max(1, Math.round(w / 0.36)); piers(k, X, y, z, w, H, 0.94, m, '#ddc4b8', i, 0.06); k.box(X, y, z, w + 0.02, 0.5, 1, '#8a6a62', i); lit(k, X, y + 0.08, z, w * 0.84, 0.3, 1.02, '#fff0cf', i); for (const t of [0.4, 0.8]) k.box(X, y + H * t, z, w + 0.05, 0.1, 1.02, '#ddc4b8', i); k.box(X, y + H, z, w * 0.7, 0.3, 0.7, '#ddc4b8', i); k.beacon(X, y + H + 0.4, z); }
        k.block(x, y + H * 0.42, z - 0.08, g + 0.02, H * 0.52, 0.6, '#9fc0c6', i); k.box(x, y + H * 0.4, z - 0.08, g + 0.04, 0.08, 0.66, '#ddc4b8', i); lit(k, x, y + H * 0.94, z - 0.08, g, 0.12, 0.6, '#bfe6ff', i); k.box(x, y, z, g, 0.03, 0.9, '#d9d4c8', i); tree(k, x, y, z + 0.3, Math.min(0.16, g * 0.4), 0.6, 'round', PLANTS[0], i);
      },
    ],
    cocoon: [
      (k, x, y, z, W, h, i) => {                           // 100+: grand flats behind a deep stone frame, each opening two floors high, planted at the edge
        const w = Math.min(W, 2.7) - 0.08, p = 0.7, n = Math.max(4, Math.round((h - p) / 0.85)), s = (h - p - 0.2) / n, m = Math.max(2, Math.round(w / 0.55)); podium(k, x, y, z, W, p, '#cfc3b0', i); k.block(x, y + p, z - 0.05, w - 0.1, h - p - 0.2, 0.78, '#7f9ca6', i); for (let q = 0; q <= m; q++) k.box(x + (q / m - 0.5) * w, y + p, z, 0.09, h - p - 0.2, 1, '#e6dccb', i); for (let f = 0; f <= n; f++) { const Y = y + p + f * s; k.box(x, Y - 0.05, z, w + 0.09, 0.09, 1, '#e6dccb', i); if (f < n) for (let q = 0; q < m; q++) if ((q + f) % 3 !== 1) k.box(x + ((q + 0.5) / m - 0.5) * w, Y + 0.04, z + 0.42, (w / m) * 0.62, 0.11, 0.1, PLANTS[(q + f) % 3], i); }
        k.box(x, y + h - 0.2, z - 0.05, w * 0.6, 0.3, 0.6, '#cfc3b0', i); lit(k, x, y + h - 0.12, z - 0.05, w * 0.62, 0.1, 0.62, '#ffe9b8', i); k.beacon(x, y + h + 0.2, z);
      },
    ],
    garden: [
      (k, x, y, z, W, h, i) => {                           // a neighbourhood corner: a small shrine with an orange roof under a banyan, stone stools and incense
        k.lawn(x, y, z, 1.06, 1.06, i); path(k, x + 0.08, y, z + 0.14, 0.8, 0.7, i, '#cfd3cc'); banyan(k, x - 0.26, y, z - 0.22, 0.36, 1.2, i); k.box(x + 0.24, y, z - 0.16, 0.4, 0.06, 0.34, '#b9bdb4', i); k.box(x + 0.24, y + 0.06, z - 0.18, 0.32, 0.28, 0.24, RED, i); lit(k, x + 0.24, y + 0.1, z - 0.055, 0.16, 0.18, 0.012, '#ffd98a', i); gable(k, x + 0.24, y + 0.34, z - 0.18, 0.46, 0.4, 0.15, '#e08a3a', RED, i); for (const s of [-1, 1]) k.beam([x + 0.24 + s * 0.14, y + 0.48, z - 0.18], [x + 0.24 + s * 0.26, y + 0.55, z - 0.18], 0.035, JADE, i); k.box(x + 0.24, y + 0.02, z + 0.1, 0.11, 0.12, 0.09, GOLD, i); stools(k, x - 0.14, y + 0.02, z + 0.3, i, '#b9bdb4', '#c9cdc4');
      },
      (k, x, y, z, W, h, i) => {                           // a small park with exercise machines, a slide and an elephant-grey hill
        k.lawn(x, y, z, 1.06, 1.06, i); k.box(x, y, z + 0.1, 0.92, 0.025, 0.66, '#a9c6b8', i); for (const [a, c] of [[-0.36, '#1f5fae'], [-0.16, GOLD]]) { k.box(x + a, y, z + 0.24, 0.03, 0.34, 0.03, c, i); k.box(x + a, y + 0.3, z + 0.24, 0.16, 0.025, 0.025, c, i); k.box(x + a, y + 0.06, z + 0.24, 0.1, 0.02, 0.14, '#8b979d', i); k.rounded(x + a, y + 0.34, z + 0.24, 0.02, 0.06, 0.06, () => 1, c, i, 1, 10); } k.box(x + 0.22, y, z - 0.02, 0.16, 0.3, 0.16, '#e4e8e6', i); hip(k, x + 0.22, y + 0.46, z - 0.02, 0.24, 0.24, 0.12, '#1f5fae', i); for (const [a, b] of [[-0.07, -0.07], [0.07, -0.07], [-0.07, 0.07], [0.07, 0.07]]) k.box(x + 0.22 + a, y + 0.3, z - 0.02 + b, 0.018, 0.17, 0.018, '#c23325', i); k.beam([x + 0.22, y + 0.3, z + 0.06], [x + 0.22, y + 0.03, z + 0.36], 0.09, GOLD, i); for (const [a, r] of [[-0.4, 0.2], [0, 0.17], [0.42, 0.2]]) tree(k, x + a, y, z - 0.4, r, 1, 'round', k.pick(PLANTS), i); k.quietTree(x + 0.44, y, z + 0.46, 0.4);
      },
    ],
    pond: [
      (k, x, y, z, W, h, i) => {                           // a city park pond: a wild island for egrets, a winding path, an open pavilion
        k.lawn(x, y, z, 1.1, 1.1, i); k.pond(x - 0.04, y, z + 0.1, 0.46, 0.38, i); k.rounded(x - 0.06, y + 0.02, z + 0.06, 0.05, 0.2, 0.15, (t) => 1 - t * 0.3, '#5f9f52', i, 1, 12); tree(k, x - 0.1, y + 0.05, z + 0.04, 0.17, 0.7, 'round', PLANTS[2], i, 0.3); tree(k, x + 0.04, y + 0.05, z + 0.1, 0.12, 0.5, 'round', PLANTS[1], i, 0.3); for (const [a, b] of [[0.12, 0.26], [-0.28, 0.28], [0.22, 0.06]]) { k.box(x + a, y + 0.04, z + b, 0.012, 0.09, 0.012, '#4a4f52', i); k.box(x + a, y + 0.12, z + b, 0.09, 0.05, 0.05, '#ffffff', i); k.box(x + a + 0.05, y + 0.15, z + b, 0.02, 0.09, 0.02, '#ffffff', i); } pavilion(k, x + 0.32, y, z - 0.34, 0.34, 0.3, 0.42, '#3f8f6b', RED, i); palm(k, x - 0.42, y, z - 0.38, 1.1, i); k.quietTree(x - 0.44, y, z + 0.46, 0.5);
      },
    ],
    tree: [
      null,
      (k, x, y, z, W, h, i) => { k.lawn(x, y, z, 1, 1, i); banyan(k, x, y, z, 0.44, 1.25, i); k.bench(x + 0.24, y, z + 0.34, i); },
      (k, x, y, z, W, h, i) => { k.lawn(x, y, z, 1, 1, i); tree(k, x, y, z, 0.38, 1.35, 'round', PLANTS[2], i, 0.4); },   // a camphor tree
    ],
    meadow: [
      (k, x, y, z, W, h, i) => {                           // a riverside field: a basketball court, a cycle path with a white line, silver grass
        k.lawn(x, y, z, W + 0.06, 1.1, i); court(k, x - W * 0.2, y, z - 0.14, Math.min(0.95, W * 0.46), 0.56, '#4f8fb0', i); k.box(x, y, z + 0.36, W + 0.06, 0.022, 0.18, '#7f9aa3', i); row(x, W, 0.3, (X) => k.box(X, y + 0.022, z + 0.36, 0.14, 0.004, 0.012, '#ffffff', i)); for (let q = 0; q < W * 9; q++) k.box(x + W * 0.1 + k.rnd() * W * 0.38, y, z - 0.42 + k.rnd() * 0.22, 0.02, 0.2 + k.rnd() * 0.16, 0.02, q % 3 ? '#c9cba0' : '#e6e2cc', i); for (const q of [0.14, 0.4]) tree(k, x + q * W, y, z + 0.06, 0.24, 1.05, 'round', PLANTS[0], i); k.bench(x + W * 0.27, y, z + 0.18, i);
      },
      (k, x, y, z, W, h, i) => {                           // rows of azaleas under tall royal palms, as on the avenue of the university
        k.lawn(x, y, z, W + 0.06, 1.1, i); path(k, x, y, z, W + 0.06, 0.24, i, '#cfd3cc'); for (const b of [-0.34, 0.34]) row(x, W, 0.7, (X, w) => { palm(k, X, y, z + b, 1.5, i); for (const a of [-0.28, 0, 0.28]) k.rounded(X + a * w, y, z + b * 1.22, 0.13, 0.11, 0.09, (t) => Math.sqrt(1 - t * t * 0.9), k.pick(['#e58ab0', '#f6c9da', '#5f9f52', '#d9679a']), i, 2, 7); });
      },
    ],
    corner: [
      (k, x, y, z) => { k.lawn(x, y, z, 1.2, 1.2); path(k, x, y, z + 0.08, 0.94, 0.66, undefined, '#cfd3cc'); stall(k, x - 0.16, y, z, '#2f8f6b', undefined, 0.5, ['#f0b43c', '#d8574a', '#8fbf5a', '#f2d06a']); parasol(k, x + 0.28, y, z + 0.16, '#1f5fae', undefined, 0.2); banyan(k, x + 0.34, y, z - 0.36, 0.26, 1); },   // a fruit seller
      null,
      (k, x, y, z) => { k.lawn(x, y, z, 1.2, 1.2); banyan(k, x - 0.06, y, z - 0.06, 0.48, 1.35); stools(k, x + 0.36, y, z + 0.34, undefined, '#b9bdb4', '#c9cdc4'); k.quietTree(x - 0.42, y, z + 0.42, 0.5); },
    ],
  },
  kerb: {                                                  // camphor trees with azaleas below, simple green lamps, plants in front of every house
    light: '#eef4ff', skip: [24.8, 23.2],
    lamp(k, x, y, z) { k.box(x, y, z, 0.035, 0.95, 0.035, '#5f8a7a'); for (const s of [-1, 1]) { k.beam([x, y + 0.9, z], [x, y + 0.98, z + s * 0.12], 0.025, '#5f8a7a'); lit(k, x, y + 0.95, z + s * 0.14, 0.07, 0.03, 0.09, '#f4faff'); } },
    tree(k, x, y, z, s = 1) { tree(k, x, y, z, 0.2 * s, (0.95 + k.rnd() * 0.15) * s, 'round', k.pick(PLANTS), undefined, 0.42); k.box(x, y, z, 0.18, 0.07, 0.16, k.pick(['#e58ab0', '#f6c9da', '#5f9f52'])); },
    quay: [(k, x, y, z) => { k.bench(x - 0.2, y, z); k.quietTree(x + 0.35, y, z, 0.6); }, (k, x, y, z) => palm(k, x, y, z, 1.6), (k, x, y, z) => pavilion(k, x, y, z, 0.5, 0.44, 0.5, '#3f8f6b', RED)],
  },
  terrain: [['hill', 10, -7, 12, 6.5], ['hill', -10, -7, 10, 4]],
  block: { size: [-53, 56, -46, 34.5] },
  tells: {     // what each model and its other versions are, for the person who walks past
    tree: ['Azalea', null, null, 'A camphor tree'],
    meadow: [null, 'A riverside field|A basketball court, a cycle path with a white line, silver grass', 'Rows of azaleas under tall royal palms|As on the avenue of the university'],
    house: ['Tin roof flats|A tiled walk-up with window cages and a tin room on the roof', 'A wooden house from the Japanese years|Dark boards, a grey tiled roof, a garden wall and an old palm', 'A narrow house of four floors in small green tiles|A planted balcony on each, a tin room on the roof'],
    garden: [null, 'A neighbourhood corner|A small shrine with an orange roof under a banyan, stone stools and incense', 'A small park with exercise machines|A slide and an elephant-grey hill'],
    shop: ['Arcade shop|Red brick with a carved gable, or tiles covered in signs', 'An evening market|Stalls with bright cloth roofs in front of a tiled house full of signs', 'A corner shop of the 1930s|A round corner, long lines around it, a porch over the pavement, a small flag tower'],
    pond: [null, 'A city park pond|A wild island for egrets, a winding path, an open pavilion'],
    office: ['Crown flats|Flats with balcony stacks and the open crown frame of Taipei roofs', 'A block of flats of the 1980s|Brown tiles, bay windows, a round stair at the side', 'An office in bronze glass and polished stone|Plant boxes on the setbacks'],
    round: ['Rose tower|A rose coloured nineties tower with a shop base, cut corners and a pyramid on top', 'Flats with a garden for every home|White floors, full of trees, wooden screens'],
    twin: ['Mirror twins|Green mirror glass in a white grid, two heights of crown, one shared mall', 'Two stone offices with a tall gate between them and a hall of light on top'],
    cocoon: ['Twisting garden tower|Every floor turns a little, with trees on the balcony ends', 'Grand flats behind a deep stone frame|Each opening two floors high, planted at the edge'],
    sky: ['Folded glass tower|Two glass halves that lean together like folded hands, over a low garden hall'],
  },
  secrets: [   // stories about the city, for the person who walks there
    { kind: 'gem', sign: 'Taipei 101', title: 'A ball of 660 tons', text: 'High up in Taipei 101 hangs a steel ball that weighs 660 tons. It swings against the wind and keeps the tower calm. From 2004 the tower was the tallest in the world, until the Burj Khalifa.', link: 'https://en.wikipedia.org/wiki/Taipei_101' },
    { kind: 'shop', sign: 'Bubble tea', title: 'Who had the idea?', text: 'Tea with chewy balls comes from Taiwan, from the 1980s. Two tea houses both say that they invented it. They even went to court, and the judge chose neither.', link: 'https://en.wikipedia.org/wiki/Bubble_tea' },
    { kind: 'gem', sign: 'Palace Museum', title: 'The cabbage of jade', text: 'Nearly 700,000 treasures of the emperors are in the National Palace Museum. One that everyone loves is a cabbage carved from jade, with two insects hiding in its leaves.', link: 'https://en.wikipedia.org/wiki/National_Palace_Museum' },
    { kind: 'lantern', sign: 'Longshan Temple', title: 'Looking for love', text: 'Settlers from Fujian built Longshan Temple in 1738. Many who come today are looking for love, and ask Yue Lao, the god who brings two people together.', link: 'https://en.wikipedia.org/wiki/Lungshan_Temple_of_Manka' },
    { kind: 'shop', sign: 'Beef noodles', title: 'A soup from far away', text: 'Soldiers from Sichuan who came to Taiwan missed the food of home. They cooked beef in a dark, spicy soup, and it became a favourite of the whole island.', link: 'https://en.wikipedia.org/wiki/Beef_noodle_soup' },
    { kind: 'plaque', sign: 'Grand Hotel', title: 'A slide under the hill', text: 'Two secret tunnels, each 180 metres long, lead out of the Grand Hotel in case of an air raid. One of them has a slide. The hotel with its many dragons is from 1973.', link: 'https://en.wikipedia.org/wiki/Grand_Hotel_(Taipei)' },
    { kind: 'shop', sign: 'Shilin', title: 'The market of the night', text: 'Shilin is often called the largest night market in Taiwan. It grew around a market from 1913. Try an oyster omelette, or stinky tofu if you dare.', link: 'https://en.wikipedia.org/wiki/Shilin_Night_Market' },
    { kind: 'lantern', sign: 'Beitou', title: 'The witch and the hot water', text: 'The name Beitou comes from a word of the Ketagalan people that means witch. Hot water comes out of the ground here, in one of the largest groups of hot springs in the world.', link: 'https://en.wikipedia.org/wiki/Beitou_District' },
    { kind: 'lantern', sign: 'Pingxi', title: 'Wishes that fly', text: 'At the Lantern Festival people go to the hills of Pingxi, write a wish on a paper lantern, and let it rise into the night sky.', link: 'https://en.wikipedia.org/wiki/Pingxi_District' },
    { kind: 'plaque', sign: 'Dadaocheng', title: 'Tea for the world', text: 'In the 19th century this quarter by the river sold tea to the world. Dihua Street, the oldest street of Taipei, is still where people shop before the Lunar New Year.', link: 'https://en.wikipedia.org/wiki/Dadaocheng' },
    { kind: 'plaque', sign: 'Ketagalan', title: 'A city on a lake bed', text: 'Taipei lies on the bottom of a lake that dried up long ago. The Ketagalan people lived here before the city came.', link: 'https://en.wikipedia.org/wiki/Taipei' },
    { kind: 'lantern', sign: 'Garbage truck', title: 'Beethoven takes out the rubbish', text: 'When Für Elise sounds in the street, it is not an ice cream van. It is the garbage truck. People come out with their bags, five days a week, and chat with the neighbours.', link: 'https://www.taipeitimes.com/News/feat/archives/2025/07/29/2003841083' },
  ],
  places: [{ name: 'Taipei 101', is: 'From 2004 the tallest in the world, a ball of 660 tons keeps it calm', at: [27.7, 24.7, -8.4] }, { name: 'Chiang Kai-shek Memorial Hall', is: 'White hall from 1980 with a blue roof, 76 metres high', at: [-27.7, 10.9, 3] }, { name: 'Longshan Temple', is: 'Temple from 1738, where people ask a god for love', at: [-27.6, 5.3, -10.9] }, { name: 'Grand Hotel', is: 'Hotel from 1973 full of dragons, with two secret tunnels', at: [-39.4, 15.6, -36.5] }, { name: 'Rainbow Bridge', is: 'A red bridge for walkers over the Keelung River, from 2007', at: [35, 5.8, 19.8], find: 'Rainbow Bridge, Songshan, Taipei' }, { name: 'Maokong Gondola', is: 'A cable car from the zoo up into the hills, four kilometres long', at: [3, 16.6, -30] }],   // each gets a small pin that opens Google Maps
  landmarks(kit) {
    const { THREE, add, slab, std, box, block, beam, solid, wall, glow, rounded, beacon, greenTree, quietTree, rnd, pick, parkMat, landMat, scene, onMode } = kit;
    add(slab(8.6, 13, 3, 0.05), landMat, -27.7, 0, 5.4); add(slab(8.4, 7.4, 2, 0.05), parkMat, -27.6, 0, -9); add(slab(8.6, 13, 3, 0.05), parkMat, 27.7, 0, -7); add(slab(7.6, 9, 3, 0.05), parkMat, 27.6, 0, 6.5); add(slab(15, 11, 5, 1.1), parkMat, 47, -1.2, 27);

    // Taipei 101: a tapering base, eight flared segments with cut corners, a slim top and a spire
    { const X = 27.7, Z = -8.4, GLASS = '#8ccbb9', LINE = '#d3e4da', K = 1.12;
      const plan = (r) => { const a = r, b = r * 0.86, c = r * 0.72, q = [[c, a], [c, b], [b, b], [b, c], [a, c]], p = []; for (let s = 0; s < 4; s++) for (const [u, v] of q) { const m = [[u, v], [v, -u], [-u, -v], [-v, u]][s]; p.push([X + m[0] * K, Z + m[1] * K]); } return p; };
      const ring = (y0, r0, y1, r1, c, lit = true) => { const A = plan(r0), B = plan(r1); A.forEach(([u, v], k) => { const j = (k + 1) % A.length, len = Math.hypot(A[j][0] - u, A[j][1] - v), q = [[u, y0, v], [A[j][0], y0, A[j][1]], [B[j][0], y1, B[j][1]], [B[k][0], y1, B[k][1]]]; if (lit) wall(...q, c, -1, [0, 0, Math.max(2, Math.round(len / 0.38) * 2) / 16, Math.max(2, Math.round((y1 - y0) / 0.42) * 2) / 16]); else solid(...q, c); }); };
      const lid = (y, r, c) => { const A = plan(r); A.forEach(([u, v], k) => { const [e, f] = A[(k + 1) % A.length]; solid([u, y, v], [e, y, f], [X, y, Z], [X, y, Z], c); }); };
      const four = (fn) => { for (let s = 0; s < 4; s++) { const [nx, nz] = [[0, 1], [1, 0], [0, -1], [-1, 0]][s]; fn((u, o, y) => [X + (nx * o + nz * u) * K, y, Z + (nz * o - nx * u) * K]); } };
      ring(0.05, 2.12, 5.5, 1.44, GLASS); for (const t of [0.25, 0.5, 0.75]) { const r = 2.12 - 0.68 * t; ring(0.05 + 5.45 * t, r + 0.03, 0.17 + 5.45 * t, r + 0.02, LINE, false); } ring(5.5, 1.56, 5.75, 1.56, LINE, false); lid(5.75, 1.56, LINE);
      four((P) => { for (const e of [-1, 1]) beam(P(e * 1.5, 2.1, 0.1), P(e * 1.02, 1.43, 5.5), 0.14, LINE); const N = 16, at = (k, r) => P(Math.cos((k / N) * 6.283) * r, 1.72, 5.2 + Math.sin((k / N) * 6.283) * r * K); for (let k = 0; k < N; k++) { solid(at(k, 0.24), at(k + 1, 0.24), at(k + 1, 0.56), at(k, 0.56), '#e3c56b'); solid(P(0, 1.71, 5.2), at(k, 0.24), at(k + 1, 0.24), at(k + 1, 0.24), '#4f8578'); } });
      const y0 = 5.75, S = 1.66;
      for (let k = 0; k < 8; k++) { const b = y0 + k * S, t = b + S - 0.16; ring(b, 1.38, t, 1.64, GLASS); ring(t, 1.7, b + S - 0.04, 1.7, LINE, false); lid(b + S - 0.04, 1.7, '#a9cabd');
        four((P) => { for (const u of [-0.75, -0.25, 0.25, 0.75]) beam(P(u * 1.06, 1.4, b), P(u * 1.22, 1.66, t), 0.05, LINE); glow(P(-1.14, 1.72, t), P(1.14, 1.72, t), P(1.14, 1.72, t + 0.14), P(-1.14, 1.72, t + 0.14), '#fff0a0', -1); beam(P(-0.26, 1.74, t - 0.02), P(0, 1.78, t - 0.3), 0.1, '#eef5ef'); beam(P(0.26, 1.74, t - 0.02), P(0, 1.78, t - 0.3), 0.1, '#eef5ef'); }); }
      const u = y0 + 8 * S; ring(u, 1.0, u + 0.7, 1.0, GLASS); lid(u + 0.7, 1.0, LINE); ring(u + 0.7, 0.62, u + 2.0, 0.76, GLASS); ring(u + 2.0, 0.84, u + 2.12, 0.84, LINE, false); lid(u + 2.12, 0.84, LINE); ring(u + 2.12, 0.42, u + 2.7, 0.5, GLASS); lid(u + 2.7, 0.5, LINE);
      for (const [o, h, r] of [[2.7, 0.5, 0.36], [3.2, 1.3, 0.2], [4.5, 0.9, 0.11]]) rounded(X, u + o, Z, h, r, r, (t) => 1 - 0.3 * t, '#dcebe3', -1, 1, 10); beacon(X, u + 5.5, Z);
      // the low shopping hall beside it
      block(27.5, 0.05, -2.7, 6.2, 1.5, 3, '#b9c9be', -1); box(27.5, 1.55, -2.7, 6.4, 0.12, 3.2, LINE); for (let k = 0; k < 8; k++) { const a = (k / 8) * 3.1416, e = ((k + 1) / 8) * 3.1416, q = (g, x) => [x, 1.67 + Math.sin(g) * 0.75, -2.7 + Math.cos(g) * 1.05]; solid(q(a, 25.2), q(a, 29.8), q(e, 29.8), q(e, 25.2), k % 2 ? '#8fc4b8' : '#a7d3c8'); solid(q(a, 29.8), [29.8, 1.67, -2.7], q(e, 29.8), q(e, 29.8), LINE); } }

    // Memorial hall: three white terraces, a long stair, white walls and a blue eight-sided double roof
    { const f = frame(kit, -27.7, 0.05, 3.4, 1.0), C = ['#2468bd', '#1b58a6', '#174a8e'], oct = (r) => Array.from({ length: 8 }, (_, k) => { const a = ((5 - 2 * k) / 8) * Math.PI; return [Math.cos(a) * r, Math.sin(a) * r]; });
      f.box(0, 0, 0, 8.1, 0.7, 7.4, '#f1eee6'); f.box(0, 0.7, -0.15, 6.9, 0.7, 6.3, '#f7f4ec'); f.box(0, 1.4, -0.3, 5.8, 0.6, 5.3, WHITE);
      for (const [w, d, y, v] of [[8.1, 7.4, 0.7, 0], [6.9, 6.3, 1.4, -0.15], [5.8, 5.3, 2.0, -0.3]]) for (const s of [-1, 1]) { f.beam([s * w / 2, y + 0.16, v + d / 2], [s * w / 2, y + 0.16, v - d / 2], 0.1, '#ffffff'); for (const q of [-1, 1]) f.beam([s * w / 2, y + 0.16, v + d / 2], [s * 1.35, y + 0.16, v + d / 2], 0.1, '#ffffff'); }
      for (let k = 0; k < 14; k++) for (const s of [-1, 1]) f.box(s * 0.78, 0, 5.1 - k * 0.2, 0.86, 0.143 * (k + 1), 0.21, k % 2 ? '#ddd9cd' : '#efece2'); solid(f.P(-0.33, 0.05, 5.25), f.P(0.33, 0.05, 5.25), f.P(0.33, 2.08, 2.35), f.P(-0.33, 2.08, 2.35), '#ffffff'); for (const s of [-1, 1]) f.box(s * 2.2, 0, 4.4, 1.7, 0.16, 1.1, '#c8372d');
      const V = -0.4; { const g = frame(kit, -27.7, 0.05, 3.4 + V, 1.0), W = 2.35;   // battered walls with a tall doorway
        const T = 2.22, y0 = 2, y1 = 4.75; for (let s = 0; s < 4; s++) { const r = (u, o, y) => { const m = [[u, o], [o, -u], [-u, -o], [-o, u]][s]; return g.P(m[0], y, m[1]); }; solid(r(-W, W, y0), r(W, W, y0), r(T, T, y1), r(-T, T, y1), WHITE); for (const q of [-1, 1]) { solid(r(q * W - 0.24, W + 0.08, y0), r(q * W + 0.08, W + 0.08, y0), r(q * T + 0.04, T + 0.06, y1), r(q * T - 0.24, T + 0.06, y1), '#e9e5d9'); } const o = (y) => W + 0.02 - ((y - y0) / 2.75) * 0.13;
          if (s < 2) { const d = [[-0.62, 2], [0.62, 2], [0.62, 3.6], [0.4, 4.05], [0, 4.25], [-0.4, 4.05], [-0.62, 3.6]].map(([u, y]) => r(u, o(y) + 0.02, y)); solid(d[0], d[1], d[2], d[6], '#5a4a3c'); solid(d[6], d[2], d[3], d[5], '#5a4a3c'); solid(d[5], d[3], d[4], d[4], '#5a4a3c'); const e = [[-0.3, 2.1], [0.3, 2.1], [0.3, 3.6], [-0.3, 3.6]].map(([u, y]) => r(u, o(y) + 0.05, y)); glow(...e, '#ffcf7a', -1); } }
        g.box(0, 4.65, 0, 4.66, 0.22, 4.66, '#d9b45a'); g.roof(oct(3.75), 4.9, 0.56, 1.1, 0.46, C); const w = oct(2.05); w.forEach(([u, v], k) => { const [p, q] = w[(k + 1) % 8]; solid(g.P(u, 5.9, v), g.P(p, 5.9, q), g.P(p, 6.95, q), g.P(u, 6.95, v), k % 2 ? WHITE : '#efe9da'); solid(g.P(u * 1.02, 6.7, v * 1.02), g.P(p * 1.02, 6.7, q * 1.02), g.P(p * 1.02, 6.95, q * 1.02), g.P(u * 1.02, 6.95, v * 1.02), '#c8372d'); });
        g.roof(oct(3.0), 7.0, 0.1, 2.5, 0.4, C); rounded(...g.P(0, 9.45, 0), 0.35, 0.3, 0.3, () => 1, GOLD, -1, 1, 8); rounded(...g.P(0, 9.8, 0), 0.7, 0.24, 0.24, (t) => Math.sin(Math.PI * (0.18 + 0.8 * t)), GOLD, -1, 4, 10); }
      // the white gate at the front of the square, five openings under blue roofs
      const g = frame(kit, -26.6, 0.05, 13.4, 0.72); for (const [u, h] of [[-3.6, 1.7], [-2.2, 2.1], [-0.85, 2.7], [0.85, 2.7], [2.2, 2.1], [3.6, 1.7]]) { g.box(u, 0, 0, 0.4, h, 0.5, WHITE); g.box(u, 0, 0, 0.52, 0.3, 0.8, '#e3dfd3'); }
      for (const [u, w, h] of [[-2.9, 1.8, 1.7], [2.9, 1.8, 1.7], [-1.52, 1.75, 2.1], [1.52, 1.75, 2.1], [0, 2.1, 2.7]]) { g.box(u, h - 0.35, 0, w, 0.6, 0.36, WHITE); g.strip(u - w * 0.3, u + w * 0.3, h - 0.22, h + 0.1, 0.19, '#8fa9cc'); g.saddle(u, h + 0.25, 0, w * 0.6, 0.5, 0.4, 0.16, C, '#174a8e'); } }

    // Grand Hotel on its hill: red columns, balconies and a golden double roof
    { const X = -39.4, Z = -36.5, hill = new THREE.CylinderGeometry(0.66, 1, 1, 30, 1); hill.scale(13, 4.4, 9); add(hill, parkMat, X, 1.0, Z);
      const f = frame(kit, X, 3.2, Z, 1.14, 0.42), C = [GOLD, '#e09f22', '#c4801a'], w = 11.4, d = 4.2, n = 12;
      f.box(0, 0, 0, w + 2, 0.5, d + 2, '#ece4d2'); f.box(0, 0.5, 0, w + 1, 1.0, d + 1, RED); f.box(0, 1.5, 0, w + 1.3, 0.14, d + 1.3, C[1]); f.block(0, 1.5, 0, w - 0.6, 5.0, d - 0.6, '#efd9b0');
      for (let k = 0; k <= n; k++) for (const s of [-1, 1]) f.box(-w / 2 + (w * k) / n, 1.5, (s * d) / 2, 0.22, 5.0, 0.22, RED); for (let k = 1; k < 4; k++) for (const s of [-1, 1]) f.box((s * w) / 2, 1.5, -d / 2 + (d * k) / 4, 0.22, 5.0, 0.22, RED);
      for (let k = 1; k < 7; k++) { const y = 1.5 + k * 0.72; for (const s of [-1, 1]) f.box(0, y, s * (d / 2 - 0.08), w, 0.13, 0.12, k % 2 ? '#fff1d6' : '#d9ab4a'); for (const s of [-1, 1]) f.box(s * (w / 2 - 0.08), y, 0, 0.12, 0.13, d, '#fff1d6'); }
      f.box(0, 6.3, 0, w + 0.3, 0.3, d + 0.3, '#2f7d74'); f.roof(rect(w / 2 + 1.0, d / 2 + 1.0), 6.75, 0.84, 0.75, 0.42, C); f.box(0, 7.3, 0, w * 0.88, 0.7, d * 0.74, RED); f.box(0, 7.75, 0, w * 0.9, 0.18, d * 0.78, '#2f7d74');
      f.roof(rect(w / 2 + 0.7, d / 2 + 0.6), 8.05, 0.72, 0.85, 0.42, C); f.saddle(0, 8.85, 0, w * 0.44, 2.0, 1.6, 0.0, C, C[2]); for (const s of [-1, 1]) f.beam([s * w * 0.42, 10.4, 0], [s * w * 0.38, 11.1, 0], 0.32, C[1]);
      f.box(0, 0.5, d / 2 + 1.4, 3.2, 1.0, 1.8, RED); { const g = frame(kit, ...f.P(0, 0, d / 2 + 1.6), 1.14, 0.42); g.roof(rect(2.2, 1.4), 1.6, 0.3, 0.7, 0.3, C); }
      for (let k = 0; k < 54; k++) { const a = rnd() * 6.283, r = 0.74 + rnd() * 0.22; greenTree(X + Math.cos(a) * 13 * r, 3.0 - ((r - 0.66) / 0.34) * 4.2, Z + Math.sin(a) * 9 * r, 1.4 + rnd() * 1.1); } }

    // Temple: swallowtail roofs, orange tiles, carved dragons and red lanterns
    { const C = ['#d9702c', '#c95f22', '#2f8f7a'], hall = (Z, w, d, h, two) => { const f = frame(kit, -27.6, 0.05, Z); f.box(0, 0, 0, w + 0.5, 0.25, d + 0.6, '#cfc8b8'); f.box(0, 0.25, -0.1, w - 0.4, h, d - 0.5, '#8a3326'); const n = 6; for (let k = 0; k <= n; k++) f.box(-w / 2 + 0.15 + ((w - 0.3) * k) / n, 0.25, d / 2 - 0.1, 0.17, h, 0.17, k % 2 ? '#8f9a94' : RED); f.box(0, h + 0.05, 0, w, 0.24, d, '#2f7d74');
          for (let k = 0; k < n; k++) f.lamp(-w / 2 + 0.36 + ((w - 0.3) * k) / n, -w / 2 + 0.9 + ((w - 0.3) * k) / n, 0.35, h * 0.75, d / 2 - 0.33, '#ffb35a');
          const top = (y, a, b, r) => { const at = f.saddle(0, y, 0, a, b, r, 0.55, C, '#3aa08a'); for (const s of [-1, 1]) { const e = at(s); beam(e, [e[0] + s * 0.5, e[1] + 0.42, e[2]], 0.13, '#d8352f'); beam(e, [e[0] + s * 0.34, e[1] + 0.58, e[2]], 0.09, GOLD); const p = [0.62, 0.48, 0.34, 0.2].map((t, k) => { const q = at(s * t); return [q[0], q[1] + [0.2, 0.46, 0.24, 0.5][k], q[2]]; }); p.slice(1).forEach((q, k) => beam(p[k], q, 0.17, ['#3f9ad0', '#3fae6b', GOLD][k])); } const m = at(0); box(m[0], m[1], m[2], 0.26, 0.5, 0.2, '#d8352f'); box(m[0], m[1] + 0.5, m[2], 0.14, 0.24, 0.14, GOLD); };
          if (two) { f.saddle(0, h + 0.3, 0, w / 2 + 0.5, d / 2 + 0.55, 1.0, 0.45, C, '#3aa08a'); f.box(0, h + 0.7, 0, w * 0.72, 0.75, d * 0.5, '#8a3326'); top(h + 1.35, w * 0.44, d * 0.46, 0.95); } else { for (const s of [-1, 1]) f.saddle(s * w * 0.36, h + 0.28, 0, w * 0.2, d / 2 + 0.35, 0.75, 0.3, C, '#3aa08a'); top(h + 0.6, w * 0.3, d / 2 + 0.45, 1.0); }
          for (const s of [-1.6, -0.55, 0.55, 1.6]) { const p = f.P(s, h - 0.22, d / 2 + 0.2); box(...p, 0.26, 0.32, 0.26, '#e2382c'); } };
      hall(-7.4, 7, 1.9, 1.3, false); hall(-10.9, 6, 2.4, 1.9, true); }

    // the river, a loop around the north and east of the city, and the red Rainbow Bridge over it
    { const mat = kit.water(new THREE.MeshBasicMaterial(), { flow: [1, 0.1], scale: 1.6 }); onMode((mode, c) => mat.color.set(c.river)); const flow = new THREE.CatmullRomCurve3([[-330, -70], [-150, -64], [-70, -63], [-20, -57], [30, -48], [62, -28], [66, 0], [55, 14], [38, 20.6], [18, 23.5], [-10, 25], [-60, 27], [-170, 40]].map(([x, z]) => new THREE.Vector3(x, 0, z))).getSpacedPoints(240), pos = [];
      const edge = flow.map((p, k) => { const a = flow[Math.max(0, k - 1)], b = flow[Math.min(240, k + 1)], n = new THREE.Vector3(b.z - a.z, 0, a.x - b.x).normalize(), w = 7 - 3.6 * Math.min(1, Math.max(0, (p.z + 25) / 40)); return [[p.x + n.x * w, -1.14, p.z + n.z * w], [p.x - n.x * w, -1.14, p.z - n.z * w]]; });
      for (let k = 0; k < 240; k++) { const [a, b] = edge[k], [c, d] = edge[k + 1]; pos.push(...a, ...b, ...d, ...a, ...d, ...c); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); mat.side = THREE.DoubleSide; add(g, mat);
      const at = (t, y, s = 0) => { const X = 27 + 16 * t, Zc = 14.8 + 10 * t + Math.sin(t * 6.283) * 1.5, tz = 10 + Math.cos(t * 6.283) * 9.4, l = Math.hypot(16, tz); return [X - (tz / l) * s, y, Zc + (16 / l) * s]; }, N = 30, deck = (t) => 0.1 + 1.5 * Math.sin(Math.PI * t), arch = (t) => 0.1 + 5.2 * Math.sin(Math.PI * t), R = '#d63a2c';
      for (let k = 0; k < N; k++) { const a = k / N, b = (k + 1) / N; solid(at(a, deck(a), 0.75), at(b, deck(b), 0.75), at(b, deck(b), -0.75), at(a, deck(a), -0.75), '#e9dcc4'); for (const s of [-0.78, 0.78]) { beam(at(a, deck(a) - 0.08, s), at(b, deck(b) - 0.08, s), 0.24, R); beam(at(a, deck(a) + 0.4, s), at(b, deck(b) + 0.4, s), 0.06, '#f6d9c4'); } beam(at(a, arch(a), 0), at(b, arch(b), 0), 0.34, R); if (k > 2 && k < N - 2 && k % 2) for (const s of [-0.78, 0.78]) beam(at(a, arch(a), 0), at(a, deck(a), s), 0.05, '#f0b9a8'); } }

    // the gondola: from the hill behind the city up to the mountains
    { const A = [17, -25], B = [-14, -36]; for (const [X, Z, w, h, d] of [[A[0] + 5, A[1] - 2, 9, 5.6, 6.5], [B[0] - 1, B[1] - 0.5, 10, 9.5, 8]]) { const hill = new THREE.SphereGeometry(1, 26, 10, 0, 6.283, 0, 1.571); hill.scale(w, h, d); add(hill, parkMat, X, -1.2, Z); for (let k = 0; k < 40; k++) { const a = rnd() * 6.283, r = 0.3 + 0.62 * Math.sqrt(rnd()); greenTree(X + Math.cos(a) * w * r, h * Math.sqrt(1 - r * r) - 1.4, Z + Math.sin(a) * d * r, 1.2 + rnd()); } }
      const top = [[0, 11], [0.45, 16], [1, 14.5]], P = (t, s = 0) => { let k = 0; while (k < 1 && t > top[k + 1][0]) k++; const [t0, y0] = top[k], [t1, y1] = top[k + 1], q = (t - t0) / (t1 - t0); return [A[0] + (B[0] - A[0]) * t + s, y0 + (y1 - y0) * q - 1.2 * 4 * q * (1 - q), A[1] + (B[1] - A[1]) * t]; };
      for (const [t] of top) { const [x, y, z] = P(t); beam([x, -1.2, z], [x, y + 0.3, z], 0.34, '#e4e8e6'); beam([x - 1.5, y, z], [x + 1.5, y, z], 0.34, '#c5cdca'); }
      for (const s of [-1.3, 1.3]) { for (let k = 0; k < 40; k++) beam(P(k / 40, s), P((k + 1) / 40, s), 0.09, '#7f8b90'); for (let k = 0; k < 4; k++) { const [x, y, z] = P(0.09 + k * 0.24 + (s > 0 ? 0.1 : 0), s), q = 1; beam([x, y, z], [x, y - 0.9 * q, z], 0.08, '#5f6b70'); box(x, y - 2.0 * q, z, 1.1 * q, 1.1 * q, 1.1 * q, k % 3 ? '#fbfaf5' : '#f29ac0'); box(x, y - 1.6 * q, z, 1.13 * q, 0.5 * q, 1.13 * q, '#4f7480'); } } }

    // low districts across the river, all the way to the mountains
    { const S = std({}), list = []; onMode((mode, c) => S.color.set(c.suburb)); for (let k = 0; k < 760; k++) { const x = -240 + rnd() * 480, z = -74 - rnd() * 180, h = 1.4 + Math.pow(rnd(), 4) * 7; list.push([x, h, z, 2.4 + rnd() * 3, 2.4 + rnd() * 2]); }
      const o = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), S, list.length), M = new THREE.Matrix4(); list.forEach(([x, h, z, w, d], k) => { M.makeScale(w, h, d).setPosition(x, h / 2 - 1.2, z); o.setMatrixAt(k, M); o.setColorAt(k, new THREE.Color(pick(['#e6e0d0', '#d3d2c6', '#ded8c8', '#dcd0c0', '#c6cfcb', '#b9cdbf', '#d3bfb2']))); }); o.frustumCulled = false; scene.add(o); }
  },

  trees({ rnd, quietTree, greenTree }) {
    for (let k = 0; k < 16; k++) { const s = k % 2 ? 1 : -1, z = -0.4 + (k >> 1) * 1.5; greenTree(-27.7 + s * 4.15, 0.05, z, 0.8 + rnd() * 0.3); } for (const s of [-1, 1]) for (let k = 0; k < 4; k++) quietTree(-27.7 + s * (1.5 + k * 0.62), 0.05, 9.6, 0.5);
    for (let k = 0; k < 34; k++) { const a = rnd() * 6.283; (rnd() < 0.3 ? quietTree : greenTree)(27.7 + Math.cos(a) * 3.9, 0.05, -7 + Math.sin(a) * 6.1, 0.7 + rnd() * 0.6); }
    for (let k = 0; k < 40; k++) { const a = rnd() * 6.283, q = Math.sqrt(rnd()) * 0.92; (rnd() < 0.35 ? quietTree : greenTree)(27.6 + Math.cos(a) * 3.5 * q, 0.05, 6.5 + Math.sin(a) * 4.2 * q, 0.7 + rnd() * 0.7); }
    for (let k = 0; k < 12; k++) greenTree(-31.4 + (k % 2) * 7.7, 0.05, -12.2 + (k >> 1) * 1.2, 0.7 + rnd() * 0.3);
    for (let k = 0; k < 30; k++) { const a = rnd() * 6.283, q = 0.45 + rnd() * 0.45; (rnd() < 0.3 ? quietTree : greenTree)(47.8 + Math.cos(a) * 5.8 * q, -0.1, 27.3 + Math.sin(a) * 4.2 * q, 1 + rnd()); }
    for (let k = 0; k < 110; k++) greenTree(-190 + rnd() * 380, -1.2, -73 - rnd() * 60, 2 + rnd() * 2.4);
  },

  backdrop({ THREE, far, onMode }) {                        // the green volcanoes around the basin
    const N = 360, rings = [], bump = (a, c, w) => Math.exp(-(((a - c) / w) ** 2)), south = (a) => 0.35 + 0.65 * Math.min(1, (1 + Math.cos(a)) * 0.9);
    for (const [R, key, f] of [[600, 'far', (a) => (20 + 6 * Math.sin(a * 8 + 2) + 3 * Math.sin(a * 19) + 1.3 * Math.sin(a * 47)) * south(a) + 26 * bump(a, -0.2, 0.13) + 22 * bump(a, 0.3, 0.1)], [520, 'near', (a) => (9 + 4 * Math.sin(a * 9 + 1) + 2 * Math.sin(a * 23) + Math.sin(a * 61)) * south(a) + 44 * bump(a, 0.03, 0.07) + 24 * bump(a, 0.105, 0.045) + 25 * bump(a, -0.08, 0.06) + 13 * bump(a, 0.2, 0.05)]]) {
      const p = [], ix = []; for (let j = 0; j <= N; j++) { const a = (j / N) * 6.28319 - 3.14159, h = f(a); for (const y of [-1.5, h * 0.55, h]) p.push(Math.sin(a) * R, y, -Math.cos(a) * R); if (j < N) for (const q of [0, 1]) { const b = j * 3 + q; ix.push(b, b + 3, b + 4, b, b + 4, b + 1); } }
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(p.length), 3)); geo.setIndex(ix);
      far.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide }))); rings.push([geo, key]); }
    onMode((mode, c, low) => { for (const [geo, key] of rings) { const a = geo.attributes.color, top = new THREE.Color(c[key]); for (let j = 0; j < a.count; j++) { const q = low.clone().lerp(top, [0.05, 0.65, 1][j % 3]); a.setXYZ(j, q.r, q.g, q.b); } a.needsUpdate = true; } });
  },

  flat: {
    look: {
      day: { sky: ['#6db9e6', '#e6f4ec'], orb: '#fff4c2', hill: '#5f9f78', hill2: '#9cc4ae', far: '#c3d6cc', ink: '#123a44', walls: ['#e2ebf1', '#bfd2df', '#cfded6', '#bed2e1', '#bfd3d6'], win: '#2b7f86', dim: '#00000012', ground: '#56696b', label: '#ffffff', plot: '#6c97b5', glass: '#4f9d8c', line: '#dff0e6', white: '#fffdf6', blue: '#1f5fae', red: '#c23325', gold: '#eba92a' },
      night: { sky: ['#0f244e', '#5aa9ba'], orb: '#e4edff', hill: '#2f4668', hill2: '#565d7a', far: '#535a74', ink: '#eef4ff', walls: ['#20305a', '#2c3363', '#1c3a58', '#373d57', '#1a2a4e'], win: '#cfe6ff', dim: '#ffffff10', ground: '#111936', label: '#eef4ff', plot: '#667acb', glass: '#3f9a8c', line: '#ffe79a', white: '#d9dcf0', blue: '#3a78d0', red: '#d0483a', gold: '#ffbe45' },
    },
    back: (c, mode, G) => `<circle cx="540" cy="${mode === 'day' ? 56 : 48}" r="${mode === 'day' ? 26 : 17}" fill="${c.orb}"/><path fill="${c.hill2}" d="M0 ${G}V178q60-30 130-8 70-46 150-14 70-22 130 10 90-40 180-6 90-34 250 10V${G}z"/><path fill="${c.hill}" d="M150 ${G}V206q60-12 110-26 50-58 84-62 24-4 48 28 24 12 40 0 24-10 48 22 50 30 110 36 60-8 250 14V${G}z"/>`,
    landmarks: (c, mode, G) => {
      let seg = '', trim = ''; for (let k = 0; k < 8; k++) { const y = 200 - k * 15.4; seg += `M-13.500 ${y}L-17 ${(y - 14).toFixed(1)}H17L13.500 ${y}z`; trim += `M-18 ${(y - 14.4).toFixed(1)}H18`; }
      const tower = `<g transform="translate(655 0)"><path fill="${c.glass}" d="M-25 ${G}L-15 203H15L25 ${G}z${seg}M-10 77V69H10V77zM-6 69L-8 56H8L6 69zM-4 56V50H4V56z"/><path stroke="${c.line}" stroke-width="1.8" fill="none" d="${trim}M-17 202H17M-9 56H9M-22 240H22M-19 222H19"/><path stroke="${c.line}" stroke-width=".7" opacity=".7" d="M-5 200V78M5 200V78M-8 ${G}L-5 204M8 ${G}L5 204"/><path stroke="${c.line}" stroke-width="2.200" d="M0 50V32"/><path stroke="${c.line}" stroke-width="1" d="M0 34V18"/><circle cy="209" r="4" fill="none" stroke="${c.gold}" stroke-width="2"/></g>`;
      const hall = `<g transform="translate(222 ${G})"><path fill="${c.white}" d="M-58 0V-12H58V0zM-50-12V-23H50V-12zM-42-23V-33H42V-23zM-29-33L-27-76H27L29-33zM-23-88h46v-14h-46z"/><path fill="${c.blue}" d="M-46-78l-3-4Q-32-86-23-93H23Q32-86 49-82l-3 4zM-37-103l-3-4Q-14-114-4-136H4Q14-114 40-107l-3 4z"/><path fill="${c.gold}" d="M-4-136q-5-7 4-15 9 8 4 15z"/><path fill="${c.hill}" opacity=".55" d="M-12 0L-8-33H8L12 0z"/><path fill="${c.red}" d="M-8-33V-56Q0-66 8-56V-33z"/></g>`;
      let cols = ''; for (let k = 0; k <= 10; k++) cols += `M${-46 + k * 9.2} -20V-62`; const hotel = `<g transform="translate(438 ${G - 34})"><path fill="${c.hill}" d="M-104 34Q-70-6-54-6H54Q70-6 104 34z"/><path fill="${c.white}" d="M-49-64h98v46h-98z"/><path stroke="${c.red}" stroke-width="3" d="${cols}"/><path fill="${c.red}" d="M-55-20h110v14H-55zM-42-82h84v9h-84z"/><path fill="${c.gold}" d="M-60-62l-3-4Q-50-67-42-74H42Q50-67 63-66l-3 4zM-53-80l-3-4Q-42-86-36-94L-32-106H32L36-94Q42-86 56-84l-3 4zM-59-20h118v-3H-59z"/><path stroke="${c.white}" stroke-width="1.2" d="M-46-32H46M-46-42H46M-46-52H46"/></g>`;
      return hotel + hall + tower;
    },
    line: { body: '#f1f3f4', stripe: '#0b6fb8', glass: '#26333f' },
  },
};
