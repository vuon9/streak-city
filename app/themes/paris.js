// Paris: Eiffel Tower, Arc de Triomphe, Notre-Dame on its island, Montmartre with the Sacré-Coeur, and the Seine.
import { balconies, basin, gable, hedge, hip, lit, parasol, path, strips, tree } from '../parts.js';
const ZINC = ['#73859a', '#66788d', '#8193a6'], IRON = '#3c4450', GOLD = '#e2ae3c', PLANE = '#6f9f62', BRICK = '#a9604c', AWNING = ['#b3262e', '#1f6b52', '#24477f', '#c9782a', '#6d2a48', '#2b2f3a'];
const seineZ = (x) => 25 - 0.0035 * x * x, SEINE = 7.4;      // middle and half width of the river

/* ---------- parts shared by the building models ---------- */
function mansard(k, x, y, z, w, d, h, inset, col, i) {       // the steep zinc roof, flat on top
  const a = w / 2, b = d / 2, c = a - inset, e = b - inset, t = y + h;
  k.solid([x - a, y, z + b], [x + a, y, z + b], [x + c, t, z + e], [x - c, t, z + e], col, i); k.solid([x + a, y, z - b], [x - a, y, z - b], [x - c, t, z - e], [x + c, t, z - e], col, i);
  k.solid([x + a, y, z + b], [x + a, y, z - b], [x + c, t, z - e], [x + c, t, z + e], col, i); k.solid([x - a, y, z - b], [x - a, y, z + b], [x - c, t, z + e], [x - c, t, z - e], col, i);
  k.roof(x, t, z, c * 2, e * 2, '#a3afba', i);
}
function lathe(k, x, y, z, prof, col, i, N = 12) {           // a plain round body from [radius, height] pairs
  const at = (n, [r, h]) => { const a = (n / N) * Math.PI * 2; return [x + Math.cos(a) * r, y + h, z + Math.sin(a) * r]; };
  for (let j = 0; j < prof.length - 1; j++) for (let n = 0; n < N; n++) k.solid(at(n + 1, prof[j]), at(n, prof[j]), at(n, prof[j + 1]), at(n + 1, prof[j + 1]), col, i);
}
const domeOf = (r, h) => [0, 0.2, 0.4, 0.6, 0.8, 1].map((t) => [r * Math.sqrt(1 - t * t * 0.985), h * t]);
function haussmann(k, x, y, z, w, d, h, i, shop = true, turret = false) {    // shop floor, stone storeys, balconies, zinc roof, chimneys. Top is y + h
  const col = k.pick(theme.paint), zinc = k.pick(ZINC), chim = Math.min(0.16, h * 0.08), rh = Math.min(0.52, h * 0.2), top = h - chim - rh, g = shop ? 0.36 : 0;
  k.block(x, y + g, z, w, top - g, d, col, i);
  if (shop) {
    const c = k.pick(AWNING); k.box(x, y, z, w, g, d, col, i); k.box(x, y + 0.02, z, w * 0.9, g - 0.1, d + 0.03, c, i); k.box(x, y + 0.05, z, w * 0.74, g - 0.2, d + 0.05, '#f7dc9c', i);
    k.solid([x - w * 0.45, y + 0.25, z + d / 2 + 0.13], [x + w * 0.45, y + 0.25, z + d / 2 + 0.13], [x + w * 0.45, y + g + 0.02, z + d / 2], [x - w * 0.45, y + g + 0.02, z + d / 2], c, i);
  }
  for (let b = g + 0.42; b < top - 0.3; b += 1.68) k.box(x, y + b, z, w + 0.07, 0.05, d + 0.07, IRON, i);
  k.box(x, y + top - 0.06, z, w + 0.1, 0.09, d + 0.1, '#fbf5e8', i);
  mansard(k, x, y + top + 0.03, z, w, d, rh - 0.03, 0.13, zinc, i);
  for (const s of [-1, 1]) {
    for (const q of [-0.27, 0, 0.27]) k.box(x + q * w, y + top + 0.03, z + s * (d / 2 - 0.07), 0.13, rh * 0.62, 0.12, '#f4ecdc', i);
    k.box(x + s * (w / 2 - 0.08), y + top, z - 0.05, 0.1, rh + chim * 0.5, d * 0.5, '#e3d3b8', i);
    for (const q of [-0.2, -0.07, 0.06, 0.19]) k.box(x + s * (w / 2 - 0.08), y + h - chim * 0.5, z - 0.05 + q * d, 0.06, chim * 0.5, 0.06, '#c4633c', i);
  }
  if (shop && k.rnd() < 0.62) {                              // a blade sign on the corner
    const n = Math.floor(k.rnd() * 8), sh = Math.min(1.5, top * 0.62), q = sh / 4, b = y + top - sh - 0.12, sx = turret ? x - w / 2 + 0.05 + q : x + w / 2 - 0.05, sz = z + d / 2 + 0.05, X = x + w / 2 + 0.05, Z = turret ? z - d / 2 + 0.05 + q : z + d / 2 - 0.08;
    k.sign([sx - q, b, sz], [sx, b, sz], [sx, b + sh, sz], [sx - q, b + sh, sz], n, i); k.sign([X, b, Z], [X, b, Z - q], [X, b + sh, Z - q], [X, b + sh, Z], n, i);
  }
  return y + top;
}

function leaning(k, [a, b], [c, e], y, h, z, d, col, i) {      // a glass body whose foot spans a to b and whose top spans c to e
  const t = y + h, f = z + d / 2, g = z - d / 2, even = (v, s) => Math.max(2, Math.round(v / s / 2) * 2), uv = (len) => [0, 0, even(len, 0.17) / 16, even(h, 0.21) / 16];
  k.wall([a, y, f], [b, y, f], [e, t, f], [c, t, f], col, i, uv(b - a)); k.wall([b, y, g], [a, y, g], [c, t, g], [e, t, g], col, i, uv(b - a));
  k.wall([b, y, f], [b, y, g], [e, t, g], [e, t, f], col, i, uv(d)); k.wall([a, y, g], [a, y, f], [c, t, f], [c, t, g], col, i, uv(d)); k.roof((c + e) / 2, t, z, e - c, d, '#7f8d99', i);
}
function slope(k, x, y, z, w, d, hl, hr, col, i) {           // a slanted top, hl high on the left and hr on the right
  const a = x - w / 2, b = x + w / 2, f = z + d / 2, g = z - d / 2;
  k.solid([a, y, f], [b, y, f], [b, y + hr, f], [a, y + hl, f], col, i); k.solid([b, y, g], [a, y, g], [a, y + hl, g], [b, y + hr, g], col, i); k.solid([b, y, f], [b, y, g], [b, y + hr, g], [b, y + hr, f], col, i); k.solid([a, y, g], [a, y, f], [a, y + hl, f], [a, y + hl, g], col, i);
  k.solid([a, y + hl, f], [b, y + hr, f], [b, y + hr, g], [a, y + hl, g], '#dfe8ee', i);
}

const theme = {
  id: 'paris', city: 'Paris', country: 'France',
  signFont: '"Righteous",sans-serif', fontUrl: 'https://fonts.googleapis.com/css2?family=Righteous&display=swap', fontSample: 'JanFebMarAprMayJunJulAugSepOctNovDec 0123456789erCAFÉPAINCOMMITLIVRESMERGEFLEURSPUSHTABAC',
  streetName: (name, m) => `${name} ${m ? `${m + 1}e` : '1er'}`,   // the first twelve arrondissements
  quiet: 'Chestnut tree', quietLine: 'Quiet days grow a chestnut tree in white blossom.',
  modelNames: { house: 'Town house', shop: 'Corner shop', office: 'Grand boulevard', round: 'Cloud towers', twin: 'Leaning towers', cocoon: 'Glass palace', sky: 'Business tower' },
  // frost, violets, daffodils, blossom, chestnut leaves, roses, Bastille Day, wheat, grapes, autumn leaves, mist, fir
  monthColors: ['#6f97c4', '#8d62b0', '#f2c53d', '#f3a3bf', '#5fae5b', '#d9486e', '#2f55a4', '#e3b565', '#7b2d4f', '#e07b39', '#8a8f98', '#1f7a5c'], darkText: [2, 3, 7],
  look: {
    day: { top: '#6ea4d8', low: '#e7eef8', water: '#aeb5ba', land: '#c2c5c8', road: '#6f7783', plot: '#cfd4d8', park: '#83ad62', sun: '#fffaf0', sunI: 2.5, hemi: 1.5, win: 0, neon: 0.85, hemiSky: '#ffffff', hemiGround: '#abb8c2', glow: '#000000', quiet: '#edf1e6', trees: '#4f8450', seine: '#6c9da0', iron: '#8a6544', ironGlow: 0, stone: '#f1e6d0', stoneGlow: 0, wall: '#e2d9c4', slate: '#a7b0b5', cityGlow: 0, hill: '#8fae83', white: '#ffffff', haze: 0.16 },
    night: { top: '#151f50', low: '#93a4de', water: '#4a4f64', land: '#6b7188', road: '#393a5e', plot: '#7c8198', park: '#3f6a58', sun: '#a9bcff', sunI: 1.25, hemi: 1.3, win: 1.25, neon: 1.4, hemiSky: '#a3a0e6', hemiGround: '#454b62', glow: '#222533', quiet: '#b7c3df', trees: '#467a5a', seine: '#3b4a86', iron: '#c98a3c', ironGlow: 0.5, stone: '#f1dcb8', stoneGlow: 0.32, wall: '#857a9c', slate: '#5a5a84', cityGlow: 0.14, hill: '#4f5670', white: '#ffeed2', haze: 0.2 },
  },
  paint: ['#f3e8d2', '#eadcc0', '#f7efe0', '#e6d3b3', '#efe0cc', '#dfd2bb', '#f1dcc6'], roofs: ZINC,
  offices: ['#f3e8d2', '#eadcc0', '#e6d3b3', '#f7efe0'],
  signs: [['CAFÉ', '#1f6b52', '#fff4dc'], ['PAIN', '#f3c64a', '#4a2a18'], ['COMMIT', '#b3262e', '#fff4dc'], ['LIVRES', '#24477f', '#fff4dc'], ['MERGE', '#fff4dc', '#b3262e'], ['FLEURS', '#d65a86', '#fff'], ['PUSH', '#2b2f3a', '#f3c64a'], ['TABAC', '#c23b22', '#fff']],
  line: { body: '#f4f3ec', stripe: '#3aa991', sky: 'deck' },             // white and jade metro
  density: 20755,                                          // people per km2, sets how crowded the pavements are
  street: { blocks: { car: 2, taxi: 0.6, van: 0.4, bus: 0.4, bicycle: 4 }, ring: { car: 7, taxi: 2, bus: 4 }, people: { person: 15 }, paint: { taxi: ['#23262b', '#b9c0c6'], bus: ['#9fd8c4', '#f4f4f0'] } },
  roads: [{ w: 1.5, path: [[-27.7, 18.4], [-26.4, 15.2], [-21, 12.6]] }, { w: 1.5, path: [[2, 18.3], [2, 14]] }, { w: 1.5, path: [[32, 15.6], [27, 15.7], [21, 12.4]] }, { w: 1.5, path: [[-29, 30], [-29.4, 34.1]] }, { w: 1.5, path: [[49, 25.2], [51.1, 29]] }],
  ends: [[2, 17], [-27, 17], [31, 16]],
  sea: false,

  models: {
    house(k, x, y, z, W, h, i) {
      const w = 0.78 + k.rnd() * 0.16, d = 0.78 + k.rnd() * 0.14, col = k.pick(theme.paint), e = h * 0.56, r = h * 0.36;
      k.block(x, y, z, w, e, d, col, i); k.box(x, y + e - 0.02, z, w + 0.08, 0.05, d + 0.08, '#fbf5e8', i); mansard(k, x, y + e + 0.03, z, w, d, r - 0.03, 0.15, k.pick(ZINC), i);
      for (const q of [-0.24, 0.24]) k.box(x + q * w, y + e + 0.03, z + d / 2 - 0.08, 0.15, r * 0.6, 0.12, '#f4ecdc', i);
      k.box(x + w * 0.34, y + e, z - 0.12, 0.12, h - e - 0.05, 0.3, '#e3d3b8', i); for (const q of [-0.08, 0.08]) k.box(x + w * 0.34, y + h - 0.05, z - 0.12 + q, 0.07, 0.05, 0.07, '#c4633c', i);
      k.box(x - w * 0.2, y, z + d / 2, 0.15, 0.26, 0.03, k.pick(AWNING), i);
    },
    shop(k, x, y, z, W, h, i) { haussmann(k, x, y, z, 0.86 + k.rnd() * 0.12, 0.84 + k.rnd() * 0.12, h, i); },
    office(k, x, y, z, W, h, i) {                           // a tall corner building with a round turret
      const dome = 0.62, top = haussmann(k, x - 0.04, y, z - 0.04, 0.92, 0.92, h - 0.3, i, true, true) - y, X = x + 0.36, Z = z + 0.36, r = 0.2;
      k.rounded(X, y, Z, top + 0.12, r, r, () => 1, '#f7efe0', i, 1, 12); lathe(k, X, y + top + 0.12, Z, [[r + 0.05, 0], [r + 0.05, 0.05], ...domeOf(r, dome - 0.18).map(([a, b]) => [a, b + 0.05])], k.pick(ZINC), i);
      k.box(X, y + top + dome, Z, 0.05, h - top - dome, 0.05, GOLD, i);
    },
    round(k, x, y, z, W, h, i) {                            // the cloud towers of Nanterre: joined round towers with a mosaic of clouds, a cluster when it spans a streak
      const tower = (X, t) => { const n = Math.max(3, Math.round(t / 0.42)), off = k.rnd() * 9;
        [[-0.23, 0.16, 0.27], [0.23, 0.2, 0.26], [0.2, -0.22, 0.27], [-0.22, -0.2, 0.26]].forEach(([a, c, r], q) => {
          const at = (m, j) => [X + a + Math.cos((m * Math.PI) / 6) * r, y + (t * j) / n, z + c + Math.sin((m * Math.PI) / 6) * r];
          for (let j = 0; j < n; j++) for (let m = 0; m < 12; m++) { const u = Math.floor(m / 2) * 1.05 + q * 1.9 + off, v = j * 0.62, cloud = Math.sin(u + v * 0.55) + Math.sin(v * 1.25 - u * 0.7 + 2), f = j / n;
            k.wall(at(m + 1, j), at(m, j), at(m, j + 1), at(m + 1, j + 1), cloud > 0.75 ? '#f6f2e8' : cloud > 0.15 ? '#c3dde6' : f < 0.2 ? '#8fb48a' : f < 0.55 ? '#7db0cd' : '#5f97bd', i, [m / 16, (j * 2) / 16, (m + 1) / 16, (j * 2 + 2) / 16]); }
          for (let m = 0; m < 12; m++) k.solid(at(m + 1, n), at(m, n), [X + a, y + t, z + c], [X + a, y + t, z + c], '#d9dedf', i);
        }); };
      if (W < 1.5) return tower(x, h);
      const n = Math.round(W / k.CELL), w = W / n; k.box(x, y, z, W, 0.12, 1.06, '#d9d2c4', i); for (let q = 0; q < n; q++) tower(x - W / 2 + w * (q + 0.5), h * (1 - 0.22 * Math.abs(q - (n >> 1))));
    },
    twin(k, x, y, z, W, h, i) {                             // the leaning office pair by the ring road: one tall, one short, tilting apart
      const p = Math.min(0.5, h * 0.09), w = Math.min(W * 0.38, 1.7), s = Math.min(W * 0.14, 0.55), H = h - p;
      k.block(x, y, z, W, p, 1.06, '#cfd6da', i);
      for (const [q, t, z0, c1, c2] of [[-1, H, -0.06, '#8fa9bb', '#a9bfcc'], [1, H * 0.68, 0.06, '#6f8ca3', '#8aa4b6']]) {
        const out = x + q * (W / 2 - w / 2), at = (v) => [out - q * v - w / 2, out - q * v + w / 2], m = t * 0.42, d = 0.86;   // foot near the middle, waist a little further in, top at the edge
        leaning(k, at(s * 0.7), at(s), y + p, m, z + z0, d, c1, i); k.box(out - q * s, y + p + m, z + z0, w * 0.98, 0.07, d + 0.03, '#e6ecef', i);
        leaning(k, at(s), at(0), y + p + m, t - m - (q > 0 ? 0.3 : 0), z + z0, d, c2, i);
        if (q > 0) slope(k, out, y + p + t - 0.3, z + z0, w, d, 0.04, 0.3, '#b9654a', i);
      }
    },
    cocoon(k, x, y, z, W, h, i) {                           // iron and glass, like the great exhibition halls
      const G = '#5b9a84', rx = Math.min(W * 0.5, 1.5), rz = 0.54, b = 0.9, H = h - b - 0.7, shape = (t) => (t < 0.62 ? 1 : Math.sqrt(Math.max(0.012, 1 - Math.pow((t - 0.62) / 0.38, 2))));
      k.block(x, y, z, W > 1.5 ? W : 1.06, b, 1.06, '#eadcc0', i); k.box(x, y + b - 0.08, z, (W > 1.5 ? W : 1.06) + 0.04, 0.1, 1.1, '#fbf5e8', i);
      const at = k.rounded(x, y + b, z, H, rx * 0.93, rz * 0.93, shape, '#c3e2e3', i, 16, 18), out = (n, t) => { const q = at(n, t); return [x + (q[0] - x) * 1.05, q[1], z + (q[2] - z) * 1.05]; };
      for (let n = 0; n < 18; n += 3) for (let j = 0; j < 16; j++) k.beam(out(n, j / 16), out(n, (j + 1) / 16), 0.075, G, i);
      for (const t of [0.15, 0.31, 0.47, 0.62]) for (let n = 0; n < 18; n++) { k.beam(out(n, t), out(n + 1, t), 0.13, GOLD, i); if (n % 2 === 0) { k.beam(out(n, t - 0.05), out(n + 1, t - 0.005), 0.06, G, i); k.beam(out(n + 1, t - 0.005), out(n + 2, t - 0.05), 0.06, G, i); } }
      k.box(x, y + b + H, z, 0.3, 0.22, 0.3, GOLD, i); k.box(x, y + b + H + 0.2, z, 0.07, 0.5, 0.07, GOLD, i);
    },
    sky(k, x, y, z, W, h, i) {                              // a business district high-rise: three glass wings of different heights, slanted tops, folded facade
      const w = Math.max(W, 1.06), top = h * 0.93, G = '#e3ebef';
      k.block(x, y, z, w, 0.5, 1.06, '#cfd6da', i);
      for (const [q, a, d, t, hl, hr, c] of [[-0.31, 0.38, 0.8, 0.84, 0.02, 0.07, '#7ea3bd'], [0.31, 0.38, 0.86, 0.7, 0.06, 0.02, '#91b3c7'], [0, 0.44, 1.02, 0.92, 0.08, 0.03, '#648fae']]) {
        const X = x + q * w, b = w * a, e = top * t, f = d / 2 + 0.015, n = Math.max(3, Math.round(e / 2.6)); k.block(X, y + 0.5, z, b, e - 0.5, d, c, i); slope(k, X, y + e, z, b, d, top * hl, top * hr, c, i);
        for (let j = 0; j < n; j++) { const y0 = y + 0.5 + ((e - 0.5) * j) / n, y1 = y + 0.5 + ((e - 0.5) * (j + 1)) / n, m = j % 2 ? 1 : -1; for (const v of [-1, 1]) k.beam([X + m * b * 0.48, y0, z + v * f], [X - m * b * 0.48, y1, z + v * f], 0.05, G, i); }
        for (const v of [-1, 1]) k.box(X + v * b * 0.49, y + 0.5, z + d / 2, 0.04, e - 0.5, 0.04, G, i);
      }
      k.mast(x - w * 0.12, y + top * 0.98, z, h - top * 0.98, i);
    },
  },

  terrain: [['hill', 8, -6, 12, 6], ['hill', -9, 6, 10, 3.5]],
  block: { size: [-40, 51, -24, 34] },
  more: {
  house: [
    (k, x, y, z, W, h, i) => {                             // a village house of Montmartre: pastel walls, shutters and ivy
      const c = k.pick(['#e8d5cf', '#dfe6e4', '#f1e7cf', '#cfdbe2']), s = k.pick(['#5f8f9f', '#6f9a7c', '#5a76a0']), e = h * 0.58; k.box(x, y, z, 0.86, e, 0.7, c, i); gable(k, x, y + e, z, 0.96, 0.84, h * 0.36, '#6d7887', c, i); k.box(x + 0.26, y + e, z - 0.1, 0.12, h * 0.42, 0.14, '#e3d3b8', i);
      for (const q of [-0.26, 0.02]) { k.box(x + q, y + e * 0.52, z + 0.355, 0.11, e * 0.32, 0.01, '#5d7686', i); for (const t of [-0.085, 0.085]) k.box(x + q + t, y + e * 0.5, z + 0.36, 0.05, e * 0.36, 0.015, s, i); } k.box(x - 0.12, y, z + 0.355, 0.13, e * 0.4, 0.02, s, i); k.box(x + 0.32, y, z + 0.36, 0.2, e, 0.03, '#5b9553', i); k.box(x + 0.44, y, z + 0.1, 0.03, e * 0.8, 0.5, '#5b9553', i); hedge(k, x - 0.36, y, z + 0.44, 0.22, 0.08, i);
    },
    (k, x, y, z, W, h, i) => {                             // a private mansion of the Marais: a gate, a court and a slate roof
      const c = '#eee2c8', e = h * 0.56; k.block(x, y, z - 0.24, 0.98, e, 0.42, c, i); mansard(k, x, y + e, z - 0.24, 0.98, 0.42, h * 0.38, 0.12, '#5f7086', i); for (const q of [-0.26, 0, 0.26]) k.box(x + q, y + e, z - 0.05, 0.12, h * 0.24, 0.08, '#f6eedd', i); for (const q of [-1, 1]) { k.block(x + q * 0.41, y, z + 0.1, 0.18, e * 0.62, 0.36, c, i); k.box(x + q * 0.41, y + e * 0.62, z + 0.1, 0.2, 0.04, 0.38, '#5f7086', i); }
      path(k, x, y, z + 0.14, 0.62, 0.34, i, '#ddd3bd'); for (const q of [-0.32, 0.32]) k.box(x + q, y, z + 0.44, 0.36, 0.2, 0.05, c, i); k.box(x, y, z + 0.44, 0.26, 0.17, 0.03, '#2f5f58', i); k.box(x, y + 0.24, z + 0.44, 0.36, 0.05, 0.07, '#f6eedd', i); for (const q of [-0.2, 0.2]) tree(k, x + q, y + 0.02, z + 0.12, 0.06, 0.24, 'round', '#4d8550', i, 0.45);
    },
  ],
  shop: [
    (k, x, y, z, W, h, i) => {                             // a cafe on the ground floor, with tables outside
      const c = k.pick(['#2f6f62', '#2c4f80', '#8f2f3a']), g = 0.38; k.box(x, y, z - 0.1, 0.94, g, 0.78, c, i); lit(k, x, y + 0.07, z - 0.09, 0.8, 0.19, 0.8, '#ffe3ad', i); haussmann(k, x, y + g, z - 0.1, 0.94, 0.78, h - g, i, false);
      k.solid([x - 0.5, y + 0.25, z + 0.52], [x + 0.5, y + 0.25, z + 0.52], [x + 0.47, y + g, z + 0.29], [x - 0.47, y + g, z + 0.29], c, i); for (const q of [-0.36, 0, 0.36]) { k.box(x + q, y, z + 0.42, 0.09, 0.1, 0.09, '#f4f6f6', i); for (const t of [-0.09, 0.09]) k.box(x + q + t, y, z + 0.42, 0.05, 0.07, 0.06, '#b98a5a', i); }
    },
    (k, x, y, z, W, h, i) => {                             // two narrow old houses that lean on each other, a bookshop below
      for (const [s, H] of [[-1, h], [1, h * 0.8]]) { const X = x + s * 0.25, c = k.pick(['#efe4d0', '#e3dccb', '#f4ecdf', '#dcd8cc']), e = H * 0.82, n = Math.max(2, Math.round((e - 0.36) / 0.42)); k.box(X, y, z, 0.49, e, 0.84, c, i); k.box(X, y, z + 0.425, 0.42, 0.28, 0.02, k.pick(['#2f6f62', '#24477f', '#5b3f63']), i); lit(k, X, y + 0.05, z + 0.43, 0.3, 0.15, 0.03, '#ffe3ad', i);
        for (let f = 0; f < n; f++) for (const q of [-0.12, 0.12]) { const Y = y + 0.42 + (f * (e - 0.42)) / n; k.box(X + q, Y, z + 0.425, 0.1, 0.24, 0.02, '#5d7686', i); if (k.rnd() < 0.35) lit(k, X + q, Y + 0.02, z + 0.43, 0.08, 0.2, 0.02, '#c9bfa0', i); for (const t of [-0.075, 0.075]) k.box(X + q + t, Y, z + 0.43, 0.035, 0.24, 0.02, '#f7f4ea', i); }
        gable(k, X, y + e, z, 0.52, 0.9, H * 0.16, '#6d7887', c, i, s < 0); k.box(X + 0.14, y + e, z - 0.24, 0.12, H * 0.2, 0.2, '#e3d3b8', i); }
    },
  ],
  office: [
    (k, x, y, z, W, h, i) => {                             // red brick flats of the 1930s with white bands and bow windows
      const n = Math.max(4, Math.round((h - 0.4) / 0.42)), s = (h - 0.4) / n; k.box(x, y, z - 0.05, 0.98, 0.42, 0.88, '#e9e0cf', i); k.box(x, y + 0.4, z - 0.05, 0.94, h - 0.4, 0.84, BRICK, i); strips(k, x, y + 0.4, z - 0.05, 0.8, h - 0.4, 0.84, n, '#7e9199', i); for (const q of [-0.4, -0.13, 0.13, 0.4]) k.box(x + q, y + 0.4, z + 0.375, 0.13, h - 0.4, 0.05, BRICK, i);
      for (const q of [-1, 1]) { k.box(x + q * 0.27, y + 0.4, z + 0.42, 0.24, (n - 1.2) * s, 0.13, '#f2ecdf', i); for (let f = 0; f < n - 1.2; f++) k.box(x + q * 0.27, y + 0.48 + f * s, z + 0.43, 0.18, s * 0.46, 0.13, '#7e9199', i); } for (const f of [0, n - 1, n]) k.box(x, y + 0.36 + f * s, z - 0.05, 1, 0.06, 0.9, '#f2ecdf', i); k.box(x, y + h, z - 0.1, 0.5, 0.14, 0.4, BRICK, i);
    },
    (k, x, y, z, W, h, i) => {                             // artists' studios: tall panes, a stepped white front and roof terraces
      const C = '#f4f4ee', n = Math.max(3, Math.round(h / 0.62)); for (const [w, d, f, t] of [[1, 0.96, 0, 0.7], [0.84, 0.78, 0.7, 0.88], [0.62, 0.58, 0.88, 1]]) { const a = Math.round(n * f), b = Math.max(a + 1, Math.round(n * t)), s = h / n, zz = z - (0.96 - d) / 2; if (a >= n) continue; const B = Math.min(b, n); k.box(x, y + a * s, zz, w, (B - a) * s, d, C, i); strips(k, x, y + a * s, zz, w - 0.14, (B - a) * s, d, B - a, '#7ba0b3', i); for (const q of [-0.25, 0, 0.25]) k.box(x + q * w, y + a * s, zz + d / 2, 0.03, (B - a) * s, 0.05, C, i); k.box(x, y + B * s - 0.03, zz, w + 0.05, 0.06, d + 0.05, C, i); if (t < 1) k.box(x, y + B * s + 0.03, zz + d / 2 - 0.05, w * 0.8, 0.09, 0.09, '#5b9553', i); }
    },
    (k, x, y, z, W, h, i) => {                             // around 1900: soft stone curves, green iron balconies and a rounded roof
      const c = '#efe3c9', g = 0.42, rh = Math.min(0.5, h * 0.16), t = h - rh, n = Math.max(2, Math.round((t - g) / 0.55)), s = (t - g) / n; k.box(x, y, z - 0.05, 0.98, g, 0.86, '#d9ccb2', i); k.box(x, y, z + 0.385, 0.3, g * 0.8, 0.02, '#3f7a6a', i); k.block(x, y + g, z - 0.05, 0.94, t - g, 0.84, c, i);
      for (const q of [-0.26, 0.26]) { k.rounded(x + q, y + g, z + 0.36, t - g, 0.17, 0.13, () => 1, c, i, 1, 10); lathe(k, x + q, y + t, z + 0.36, domeOf(0.18, 0.26), '#6d8a86', i); } for (let f = 0; f <= n; f++) { k.box(x, y + g + f * s - 0.04, z + 0.4, 0.98, 0.06, 0.05, '#f8f1e1', i); if (f && f < n) k.box(x, y + g + f * s, z + 0.43, 0.24, 0.1, 0.1, '#3f7a6a', i); } mansard(k, x, y + t, z - 0.05, 0.96, 0.84, rh, 0.2, k.pick(ZINC), i);
    },
  ],
  round: [
    (k, x, y, z, W, h, i) => {                             // 25+: a white 1970s tower by the river, long balconies and coloured blinds
      const c = Math.max(1, Math.round(W / 1.8)), w = W / c; for (let q = 0; q < c; q++) { const X = x - W / 2 + w * (q + 0.5), H = h * (1 - 0.13 * (q % 2)), ww = w - 0.12, n = Math.round((H - 0.5) / 0.36); k.box(X, y, z, ww * 0.7, 0.5, 0.6, '#8d98a2', i); k.box(X, y + 0.5, z, ww, H - 0.5, 0.86, '#dfe5e8', i); strips(k, X, y + 0.5, z, ww * 0.92, H - 0.5, 0.86, n, '#6d8799', i); balconies(k, X, y + 0.5, z, ww, H - 0.5, 0.86, n, i, { rail: q % 2 ? '#c9d6de' : '#f7f8f6', out: 0.09, side: false, plants: 0.2 });
        for (const a of [-0.5, 0.5]) k.box(X + a * ww, y + 0.5, z, 0.08, H - 0.4, 0.94, '#f7f8f6', i); k.box(X, y + H, z, ww * 0.5, 0.26, 0.4, '#8d98a2', i); k.beacon(X, y + H + 0.4, z); }
    },
  ],
  twin: [
    (k, x, y, z, W, h, i) => {                             // 50+: office twins with stone frames, joined by a glass garden
      const w = Math.min(W * 0.4, 1.35), o = W / 2 - w / 2, p = Math.min(1.1, h * 0.16); k.box(x, y, z, W, p, 1.06, '#e9dfca', i); lit(k, x, y + 0.1, z, W * 0.94, p * 0.5, 1.08, '#ffe9c0', i); k.lawn(x, y + p, z, W, 1.06, i); k.block(x, y + p, z, W - w, h * 0.3, 0.6, '#a9d0d6', i);
      for (const s of [-1, 1]) { const X = x + s * o, H = s < 0 ? h : h * 0.88, m = Math.max(3, Math.round(w / 0.24)), n = Math.max(3, Math.round((H - p) / 1.2)); k.block(X, y + p, z, w - 0.06, H - p, 0.84, '#8fb0c4', i); for (let q = 0; q <= m; q++) for (const e of [-1, 1]) k.box(X + (q / m - 0.5) * (w - 0.04), y + p, z + e * 0.43, 0.05, H - p, 0.05, '#efe6d3', i); for (let f = 0; f <= n; f++) k.box(X, y + p + ((H - p - 0.09) * f) / n, z, w, 0.09, 0.92, '#efe6d3', i); k.beacon(X, y + H + 0.2, z); }
    },
  ],
  cocoon: [
    (k, x, y, z, W, h, i) => {                             // 100+: a garden tower, white terraces that turn a little and carry real trees
      const w = Math.min(W, 2.6), n = Math.max(6, Math.round(h / 0.95)), s = h / n; if (W > w) k.block(x, y, z, W, 0.7, 1, '#e9dfca', i); k.block(x, y, z, w * 0.74, h, 0.72, '#9fc0cf', i);
      for (let f = 1; f <= n; f++) { const a = Math.sin(f * 1.1) * 0.07 * w, t = 1 - 0.22 * (f / n); k.box(x + a, y + f * s - 0.1, z, w * 0.92 * t, 0.1, 1.04 * t + 0.02, '#f7f6f0', i); if (f === n) continue; for (const q of [-0.34, 0.02, 0.36]) if (k.rnd() < 0.8) tree(k, x + a + q * w * t, y + f * s, z + 0.4 * t, 0.12, 0.5 + k.rnd() * 0.2, 'round', k.pick(['#5b9553', '#6fa566', '#4a8656']), i, 0.2); k.box(x + a, y + f * s, z + 0.5 * t, w * 0.8 * t, 0.07, 0.05, '#6fa566', i); }
      k.beacon(x, y + h + 0.2, z);
    },
  ],
  garden: [
    (k, x, y, z, W, h, i) => {                             // a French parterre: clipped hedges, an urn and coloured beds
      path(k, x, y, z, 1.06, 1.06, i, '#e6ddc8'); for (const a of [-1, 1]) for (const b of [-1, 1]) { const X = x + a * 0.29, Z = z + b * 0.29; hedge(k, X, y, Z, 0.4, 0.4, i, 0.08); k.flowers(X, y + 0.05, Z, 0.3, 0.3, i); tree(k, x + a * 0.45, y, z + b * 0.45, 0.07, 0.42, 'cone', '#3f7a4e', i, 0.05); }
      lathe(k, x, y, z, [[0.09, 0], [0.09, 0.1], [0.035, 0.14], [0.09, 0.26], [0.11, 0.3], [0, 0.3]], '#f4f1e6', i, 8); k.box(x, y + 0.3, z, 0.12, 0.06, 0.12, '#6fa566', i);
    },
    (k, x, y, z, W, h, i) => {                             // a neighbourhood square with a merry-go-round
      const R = 0.25, G = '#e2ae3c'; path(k, x, y, z, 1.06, 1.06, i, '#e6ddc8'); lathe(k, x, y, z, [[R, 0], [R, 0.05], [0, 0.05]], '#f3efe4', i, 12); k.box(x, y, z, 0.1, 0.36, 0.1, '#5a86b8', i); for (let n = 0; n < 6; n++) { const a = n * 1.0472, X = x + Math.cos(a) * 0.19, Z = z + Math.sin(a) * 0.19; k.box(X, y + 0.05, Z, 0.015, 0.3, 0.015, G, i); k.box(X, y + 0.13 + (n % 2) * 0.05, Z, 0.09, 0.05, 0.035, n % 2 ? '#ffffff' : '#9fc3dc', i); }
      lathe(k, x, y + 0.35, z, [[R + 0.03, 0], [R + 0.03, 0.05], [0, 0.2]], '#3f78b0', i, 12); lathe(k, x, y + 0.36, z, [[R + 0.035, 0], [R + 0.035, 0.03]], G, i, 12); k.box(x, y + 0.54, z, 0.03, 0.08, 0.03, G, i); for (const a of [-0.42, 0.42]) for (const b of [-0.42, 0.42]) k.quietTree(x + a, y, z + b, 0.62); k.bench(x, y + 0.02, z + 0.44, i);
    },
  ],
  pond: [
    (k, x, y, z, W, h, i) => {                             // a round basin with a fountain, green chairs and clipped trees
      path(k, x, y, z, 1.1, 1.1, i, '#e6ddc8'); basin(k, x, y + 0.02, z, 0.3, i, 8, 0.36); for (const a of [-1, 1]) { hedge(k, x, y, z + a * 0.5, 0.6, 0.08, i); for (const b of [-1, 1]) tree(k, x + a * 0.44, y, z + b * 0.42, 0.13, 0.85, 'box', PLANE, i, 0.5); } for (const [a, b] of [[-0.4, 0.06], [0.4, -0.08], [0.36, 0.14], [-0.16, 0.4], [0.18, 0.38]]) { k.box(x + a, y + 0.05, z + b, 0.06, 0.015, 0.06, '#4f8a62', i); k.box(x + a, y + 0.05, z + b - 0.03, 0.06, 0.08, 0.01, '#4f8a62', i); }
    },
    (k, x, y, z, W, h, i) => {                             // a bandstand under the chestnut trees
      k.lawn(x, y, z, 1.1, 1.1, i); const P = '#dfe8e6', Z = z + 0.04; path(k, x, y, z + 0.1, 0.24, 0.9, i, '#e6ddc8'); lathe(k, x, y, Z, [[0.3, 0], [0.3, 0.1], [0, 0.1]], '#e4dac6', i, 8); for (let n = 0; n < 8; n++) { const a = (n + 0.5) * 0.7854; k.box(x + Math.cos(a) * 0.26, y + 0.1, Z + Math.sin(a) * 0.26, 0.025, 0.34, 0.025, '#3f7a6a', i); } lathe(k, x, y + 0.43, Z, [[0.34, 0], [0.32, 0.05], [0.12, 0.16], [0.08, 0.24], [0, 0.32]], '#7f97a6', i, 8); lathe(k, x, y + 0.42, Z, [[0.345, 0], [0.345, 0.04]], P, i, 8);
      for (const [a, b, s] of [[-0.42, -0.34, 1.3], [0.42, -0.36, 1.2], [-0.44, 0.38, 0.8]]) k.quietTree(x + a, y, z + b, s); k.greenTree(x + 0.45, y, z + 0.36, 0.8); k.bench(x - 0.1, y, z + 0.48, i);
    },
  ],
  tree: [null, (k, x, y, z, W, h, i) => { k.lawn(x, y, z, 1, 1, i); path(k, x, y, z, 0.24, 1, i, '#e6ddc8'); for (const q of [-0.28, 0.28]) tree(k, x + q, y, z - 0.1, 0.17, 0.95, 'box', PLANE, i, 0.42); k.bench(x, y + 0.02, z + 0.2, i); }],
  meadow: [
    (k, x, y, z, W, h, i) => {                             // an avenue of clipped trees with a basin at the middle, as in the big royal gardens
      k.lawn(x, y, z, W + 0.06, 1.1, i); path(k, x, y, z, W, 0.36, i, '#e6ddc8'); const n = Math.round(W / 0.55); for (let q = 0; q < n; q++) { const X = x + ((q + 0.5) / n - 0.5) * W; for (const s of [-1, 1]) if (Math.abs(X - x) > 0.4 || W < 2) tree(k, X, y, z + s * 0.34, 0.15, 0.9, 'box', PLANE, i, 0.45); } if (W > 2) basin(k, x, y + 0.02, z, 0.32, i, 10, 0.4); for (const s of [-1, 1]) hedge(k, x + s * W * 0.27, y, z + 0.5, W * 0.36, 0.07, i);
    },
  ],
  corner: [
    (k, x, y, z) => { k.lawn(x, y, z, 1.2, 1.2); path(k, x, y, z, 0.8, 0.8, undefined, '#ddd6c6'); lathe(k, x - 0.16, y, z, [[0.13, 0], [0.13, 0.06], [0.11, 0.08], [0.11, 0.48], [0.16, 0.5], [0.14, 0.56], [0.05, 0.68], [0, 0.76]], '#2f6552', undefined, 10); lathe(k, x - 0.16, y + 0.13, z, [[0.117, 0], [0.117, 0.3]], '#a9cbe2', undefined, 10); k.bench(x + 0.2, y + 0.02, z + 0.1); k.quietTree(x + 0.44, y, z - 0.42, 0.9); },   // a poster column
    (k, x, y, z) => { k.lawn(x, y, z, 1.2, 1.2); path(k, x, y, z, 0.9, 0.7, undefined, '#ddd6c6'); k.box(x, y, z - 0.1, 0.46, 0.34, 0.3, '#2f6552'); lit(k, x, y + 0.13, z - 0.09, 0.36, 0.14, 0.31, '#ffe9c0'); k.box(x, y + 0.34, z - 0.06, 0.56, 0.05, 0.42, '#2f6552'); lathe(k, x, y + 0.39, z - 0.1, domeOf(0.17, 0.18), '#3f7a6a'); for (const q of [-0.2, 0, 0.2]) k.box(x + q, y, z + 0.13, 0.14, 0.09, 0.08, k.pick(['#c9566a', '#5a86b8', '#f2f2ec'])); k.greenTree(x - 0.44, y, z + 0.4, 0.8); },   // a newspaper kiosk
    null,
  ],
  },
  kerb: {                                                  // green iron lamps with a warm light, plane trees
    light: '#ffe6bd', skip: [2],
    lamp(k, x, y, z) { k.box(x, y, z, 0.07, 0.1, 0.07, '#2f5a4d'); k.box(x, y + 0.1, z, 0.03, 0.62, 0.03, '#2f5a4d'); lit(k, x, y + 0.72, z, 0.09, 0.1, 0.09, '#ffe9bd'); k.box(x, y + 0.82, z, 0.12, 0.03, 0.12, '#2f5a4d'); },
    tree: (k, x, y, z, s = 1) => tree(k, x, y, z, 0.18 * s, (0.85 + k.rnd() * 0.15) * s, 'round', PLANE, undefined, 0.45),
    quay: [(k, x, y, z) => { for (const [q, c] of [[-0.28, '#c9566a'], [0, '#5a86b8'], [0.28, '#e9dcae']]) { k.box(x + q, y, z, 0.24, 0.16, 0.16, '#2f6552'); k.box(x + q, y + 0.16, z, 0.2, 0.05, 0.1, c); k.box(x + q, y + 0.2, z - 0.08, 0.24, 0.12, 0.02, '#2f6552'); } }, (k, x, y, z) => k.bench(x, y, z), (k, x, y, z) => parasol(k, x, y, z, '#f4f1e6', undefined, 0.24)],
  },
  tells: {     // what each model and its other versions are, for the person who walks past
    tree: ['Chestnut tree'],
    meadow: [null, 'An avenue of clipped trees with a basin at the middle|As in the big royal gardens'],
    house: ['Town house', 'A village house of Montmartre|Pastel walls, shutters and ivy', 'A private mansion of the Marais|A gate, a court and a slate roof'],
    garden: [null, 'A French parterre|Clipped hedges, an urn and coloured beds', 'A neighbourhood square with a merry-go-round'],
    shop: ['Corner shop', 'A cafe on the ground floor|With tables outside', 'Two narrow old houses that lean on each other|A bookshop below'],
    pond: [null, 'A round basin with a fountain|Green chairs and clipped trees', 'A bandstand under the chestnut trees'],
    office: ['Grand boulevard|A tall corner building with a round turret', 'Red brick flats of the 1930s with white bands and bow windows', 'Artists\' studios|Tall panes, a stepped white front and roof terraces', 'Around 1900|Soft stone curves, green iron balconies and a rounded roof'],
    round: ['Cloud towers|Joined round towers with a mosaic of clouds', 'A white 1970s tower by the river|Long balconies and coloured blinds'],
    twin: ['Leaning towers|One tall, one short, tilting apart', 'Office twins with stone frames|Joined by a glass garden'],
    cocoon: ['Glass palace|Iron and glass, like the great exhibition halls', 'A garden tower|White terraces that turn a little and carry real trees'],
    sky: ['Business tower|Three glass wings of different heights, slanted tops, folded facade'],
  },
  secrets: [                                                 // stories about the city, for the person who walks there
    { kind: 'plaque', sign: 'Eiffel Tower', title: 'Useless and monstrous', text: 'That is what a group of famous artists called the Eiffel Tower in 1887. It was meant to come down in 1909, but it was too useful as a radio mast.', link: 'https://en.wikipedia.org/wiki/Eiffel_Tower' },
    { kind: 'shop', sign: 'Baguette', title: 'Four things and a lot of skill', text: 'Flour, water, yeast and salt: that is how a traditional baguette starts. In 2022 UNESCO put the craft and culture of the baguette on its heritage list.', link: 'https://en.wikipedia.org/wiki/Baguette' },
    { kind: 'gem', sign: 'Bouquinistes', title: 'Books by the river', text: 'People have sold old books by the Seine since the early 17th century. Their green boxes stand along more than three kilometres of the river.', link: 'https://en.wikipedia.org/wiki/Bouquinistes' },
    { kind: 'gem', sign: 'Wallace fountain', title: 'Water for everyone', text: 'After the siege of Paris, clean water was expensive. So Richard Wallace, from Britain, paid for these green fountains from 1872 on, with free water for all.', link: 'https://en.wikipedia.org/wiki/Wallace_fountain' },
    { kind: 'plaque', sign: 'Catacombs', title: 'The city below', text: 'Under the streets lie old stone quarries with the remains of more than six million people. The sign at the door says: Stop! The empire of Death lies here.', link: 'https://en.wikipedia.org/wiki/Catacombs_of_Paris' },
    { kind: 'gem', sign: 'Métropolitain', title: 'Gates like plants', text: 'Hector Guimard gave the Métro its green iron entrances between 1900 and 1913. 86 of them are still there, and all are protected.', link: 'https://en.wikipedia.org/wiki/Paris_M%C3%A9tro_entrances_by_Hector_Guimard' },
    { kind: 'plaque', sign: 'Pont Neuf', title: 'The new bridge is the oldest', text: 'Pont Neuf means new bridge, but it is the oldest one over the Seine in Paris, finished in 1607. 381 stone faces look out from its sides, and no two are the same.', link: 'https://en.wikipedia.org/wiki/Pont_Neuf' },
    { kind: 'gem', sign: 'Cinema', title: 'The first night at the movies', text: 'On 28 December 1895 the Lumière brothers showed ten short films in a Paris café. It was their first screening for people who had bought a ticket.', link: 'https://en.wikipedia.org/wiki/Auguste_and_Louis_Lumi%C3%A8re' },
    { kind: 'plaque', sign: 'First flight', title: 'Two men in a balloon', text: 'On 21 November 1783 two men flew over Paris in a balloon of the Montgolfier brothers, the first free flight by people. After 25 minutes they landed at the Butte-aux-Cailles.', link: 'https://en.wikipedia.org/wiki/Montgolfier_brothers' },
    { kind: 'lantern', sign: 'Notre-Dame', title: 'Saved by a novel', text: 'Notre-Dame was falling apart when Victor Hugo wrote his novel about it in 1831, and it was repaired. After the fire of 2019 it opened again in December 2024.', link: 'https://en.wikipedia.org/wiki/Notre-Dame_de_Paris' },
    { kind: 'plaque', sign: 'Louvre', title: 'A castle with paintings', text: 'The Louvre began as a fortress to protect Paris. On 10 August 1793 it opened as a museum, with 537 paintings.', link: 'https://en.wikipedia.org/wiki/Louvre' },
    { kind: 'lantern', sign: 'Zinc roofs', title: 'The grey roofs of Paris', text: 'Nearly 80 per cent of the roofs of Paris are covered in zinc. The skills of the people who make them are on the UNESCO heritage list since 2024.', link: 'https://ich.unesco.org/en/RL/skills-of-parisian-zinc-roofers-and-ornamentalists-02105' },
  ],
  places: [{ name: 'Eiffel Tower', is: 'Iron tower from 1889, 330 metres high', at: [27.9, 22.8, -8] }, { name: 'Arc de Triomphe', is: 'Ordered by Napoleon, finished in 1836, with the grave of an unknown soldier', at: [-27.6, 7.7, 4.6] }, { name: 'Notre-Dame', is: 'The cathedral on the island in the Seine, open again since 2024', at: [42.6, 7.5, 18.6], find: 'Notre-Dame de Paris' }, { name: 'Sacré-Cœur', is: 'White church on the hill of Montmartre, the rain keeps its stone white', at: [8.5, 32, -330], far: true, find: 'Sacré-Cœur, Montmartre, Paris' }],   // each gets a small pin that opens Google Maps
  landmarks(kit) {
    const { THREE, add, slab, std, box, parkMat, scene, onMode, rnd } = kit, up = new THREE.Vector3(0, 1, 0), M = new THREE.Matrix4();
    const iron = std({}), stone = std({}), seine = kit.water(new THREE.MeshBasicMaterial({}), { flow: [0.9, 0], scale: 1.4 }), dark = std({ color: '#6b6170' }), slate = std({}), walls = std({}), gold = std({ color: GOLD });
    onMode((mode, c) => { iron.color.set(c.iron); iron.emissive.set('#ff9d2e'); iron.emissiveIntensity = c.ironGlow; stone.color.set(c.stone); stone.emissive.set('#ffb65e'); stone.emissiveIntensity = c.stoneGlow; seine.color.set(c.seine); slate.color.set(c.slate); walls.color.set(c.wall); walls.emissive.set('#ffb469'); walls.emissiveIntensity = c.cityGlow; });
    const many = (geo, mat, list, shadow = true) => { const o = new THREE.InstancedMesh(geo, mat, list.length); list.forEach((m, n) => o.setMatrixAt(n, m)); o.castShadow = o.receiveShadow = shadow; o.frustumCulled = false; scene.add(o); return o; };
    const cube = new THREE.BoxGeometry(1, 1, 1), at = (x, y, z, w, h, d, turn = 0) => new THREE.Matrix4().compose(new THREE.Vector3(x, y + h / 2, z), new THREE.Quaternion().setFromAxisAngle(up, turn), new THREE.Vector3(w, h, d));

    // Eiffel Tower. Measures in metres: 330 high, 125 wide at the foot, floors at 57, 115 and 276
    { const X = 27.95, Z = -8, S = 22.5 / 330, bars = [];
      const bar = (a, b, t) => { const A = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(A), l = d.length(); bars.push(new THREE.Matrix4().compose(A.clone().addScaledVector(d, 0.5).multiplyScalar(S).add(new THREE.Vector3(X, 0.05, Z)), new THREE.Quaternion().setFromUnitVectors(up, d.normalize()), new THREE.Vector3(t, l * S + t * 0.5, t))); };
      const prof = [[0, 62.5, 37], [20, 51.5, 29], [40, 42.5, 23], [57, 35.5, 18], [76, 29, 13.5], [96, 23.8, 10], [115, 19.6, 7.5], [135, 16, 4.5], [155, 13.2, 2], [175, 11, 0], [195, 9.4, 0], [215, 8, 0], [235, 6.8, 0], [255, 5.8, 0], [276, 5, 0]];   // height, outer and inner edge of a leg
      const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
      for (let j = 0; j < prof.length - 1; j++) { const [y0, o0, n0] = prof[j], [y1, o1, n1] = prof[j + 1], big = j < 7 ? 0.17 : 0.13, thin = j < 7 ? 0.075 : 0.06;
        for (const [sx, sz] of corners) { const lo = [[o0, o0], [n0, o0], [n0, n0], [o0, n0]].map(([a, b]) => [a * sx, y0, b * sz]), hi = [[o1, o1], [n1, o1], [n1, n1], [o1, n1]].map(([a, b]) => [a * sx, y1, b * sz]);
          for (let q = 0; q < 4; q++) { const r = (q + 1) % 4; if (q !== 2 || n0) bar(lo[q], hi[q], q === 0 ? big : big * 0.8); if (n0 || q === 0 || q === 3) { bar(lo[q], hi[r], thin); bar(lo[r], hi[q], thin); bar(hi[q], hi[r], thin); } } } }
      for (let q = 0; q < 4; q++) { const turn = ([a, y, b]) => [[a, y, b], [b, y, -a], [-a, y, -b], [-b, y, a]][q];   // the arches under the first floor
        for (const [r, t] of [[37, 0.15], [33.5, 0.1]]) for (let n = 0; n < 14; n++) { const p = (v) => { const a = (v / 14) * Math.PI, h = 12 + Math.sin(a) * (r + 3); return turn([Math.cos(a) * r * 0.97, h, 54 - h * 0.36]); }; bar(p(n), p(n + 1), t); } }
      many(cube, iron, bars);
      const deck = [[54, 5, 76], [59, 2.4, 80], [63, 5, 62], [112, 4, 43], [116, 2, 46], [119, 4.5, 34], [273, 3, 14], [276, 5.5, 18], [282, 5, 12]].map(([y, h, w]) => at(X, 0.05 + y * S, Z, w * S, h * S, w * S)); many(cube, iron, deck);
      const cap = add(new THREE.SphereGeometry(0.36, 12, 8, 0, 6.3, 0, 1.57), iron, X, 287 * S, Z); cap.castShadow = true; many(cube, iron, [at(X, 290 * S, Z, 0.2, 18 * S, 0.2), at(X, 306 * S, Z, 0.09, 24 * S, 0.09)]); kit.beacon(X, 330.5 * S, Z);
      for (const [a, b] of corners) box(X + a * 49.7 * S, 0, Z + b * 49.7 * S, 2.0, 0.22, 2.0, '#d9ccb2'); }

    // Arc de Triomphe on its star of avenues: 45 wide, 50 high, 22 deep
    { const g = new THREE.Group(), S = 0.158; g.position.set(-27.6, 0.12, 4.6); g.rotation.y = 0.3; scene.add(g);
      const put = (geo, mat, x, y, z) => { const o = new THREE.Mesh(geo, mat); o.position.set(x * S, y * S, z * S); o.castShadow = o.receiveShadow = true; g.add(o); return o; }, cub = (mat, x, y, z, w, h, d) => put(new THREE.BoxGeometry(w * S, h * S, d * S), mat, x, y + h / 2, z);
      const arch = (w, h, W, H, d) => { const s = new THREE.Shape(), r = w / 2; s.moveTo(-W / 2, 0); s.lineTo(-r, 0); s.lineTo(-r, h - r); s.absarc(0, h - r, r, Math.PI, 0, true); s.lineTo(r, 0); s.lineTo(W / 2, 0); s.lineTo(W / 2, H); s.lineTo(-W / 2, H); s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 14 }).scale(S, S, S); };
      const door = (w, h) => { const s = new THREE.Shape(), r = w / 2; s.moveTo(-r, 0); s.lineTo(-r, h - r); s.absarc(0, h - r, r, Math.PI, 0, true); s.lineTo(r, 0); s.closePath(); return new THREE.ShapeGeometry(s, 12).scale(S, S, S); }, soft = std({}); dark.side = THREE.DoubleSide; onMode((mode, c) => { soft.color.set(c.stone).multiplyScalar(0.84); soft.emissive.set('#ffb65e'); soft.emissiveIntensity = c.stoneGlow * 0.6; });
      put(arch(14.8, 29.4, 43, 38, 20.5), stone, 0, 0, -10.25); for (const s of [-1, 1]) { const o = put(door(8.4, 18.7), dark, s * 21.7, 0, 0); o.rotation.y = Math.PI / 2; }
      cub(stone, 0, 36.2, 0, 47.5, 2, 25); cub(soft, 0, 38.2, 0, 43.5, 3, 21); cub(stone, 0, 41.2, 0, 44, 6.6, 21.4); cub(stone, 0, 47.4, 0, 46, 1.6, 23.4);
      for (const f of [-1, 1]) { for (const s of [-1, 1]) { cub(stone, s * 14.6, 0, f * 10.6, 13.6, 5, 2.4); cub(soft, s * 14.6, 5, f * 10.8, 7.5, 11, 2.2); cub(soft, s * 14.6, 16, f * 10.6, 4.5, 3.5, 1.8); cub(soft, s * 14.6, 23.6, f * 10.4, 9.6, 5.4, 0.8); cub(stone, s * 14.6, 20.6, f * 10.4, 14, 1.2, 1.4); } cub(soft, 0, 31.8, f * 10.4, 43.4, 3.4, 0.6); for (let n = -4; n <= 4; n++) cub(soft, n * 4.7, 42.2, f * 10.9, 2.3, 4, 0.5); }
      add(slab(9, 13.4, 4, 0.05), parkMat, -27.6, 0, 4.6); add(new THREE.CylinderGeometry(3.7, 3.7, 0.07, 40), std({ color: '#c9bfae' }), -27.6, 0.08, 4.6);
      for (let n = 0; n < 6; n++) { const o = add(new THREE.BoxGeometry(9 / Math.max(Math.abs(Math.cos(n * Math.PI / 6 + 0.3)), 0.7), 0.03, 0.5), std({ color: '#c9bfae' }), -27.6, 0.06, 4.6); o.rotation.y = n * Math.PI / 6 + 0.3; } }
    add(slab(9.4, 14.6, 3.4, 0.05), parkMat, 27.9, 0, -5.6); box(27.9, 0.05, -5.6, 1.5, 0.02, 14, '#d9ccb2');

    // the Seine
    { const p = [], idx = []; for (let n = 0; n <= 120; n++) { const x = -240 + n * 4, s = -0.007 * x, l = Math.hypot(1, s); for (const q of [-1, 1]) p.push(x - (q * SEINE * s) / l, 0, seineZ(x) + (q * SEINE) / l); if (n) idx.push(2 * n - 2, 2 * n - 1, 2 * n, 2 * n - 1, 2 * n + 1, 2 * n); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(idx); add(g, seine, 0, -1.12, 0); }
    // stone bridges
    const bridge = (x0, z0, x1, z1, arches, y1 = 0) => { const L = Math.hypot(x1 - x0, z1 - z0), s = new THREE.Shape(), a = L / arches; s.moveTo(0, -1.2); for (let n = 0; n < arches; n++) { s.lineTo(n * a + 0.3, -1.2); s.absellipse((n + 0.5) * a, -1.2, a / 2 - 0.3, Math.min(0.86, 1.08 + (y1 * (n + 1)) / arches), Math.PI, 0, true); } s.lineTo(L, -1.2); s.lineTo(L, y1); s.lineTo(0, 0); s.closePath();
      const o = add(new THREE.ExtrudeGeometry(s, { depth: 1.7, bevelEnabled: false, curveSegments: 10 }).translate(0, 0, -0.85), stone, x0, 0.05, z0); o.rotation.y = -Math.atan2(z1 - z0, x1 - x0); o.castShadow = true;
      for (let n = 1; n < arches; n++) for (const q of [-0.75, 0.75]) { const t = n / arches, X = x0 + (x1 - x0) * t - ((z1 - z0) / L) * q, Z = z0 + (z1 - z0) * t + ((x1 - x0) / L) * q; box(X, 0, Z, 0.07, 0.62, 0.07, '#4a5a52'); box(X, 0.62, Z, 0.17, 0.17, 0.17, '#ffe2a0'); } };
    bridge(2, 17.8, 2, 34, 5, -0.6); bridge(-27, 16.4, -29, 31, 5, -0.6); bridge(31.6, 15.6, 35.8, 18, 2); bridge(46, 20, 50, 27, 3, -0.6);
    // Notre-Dame on its island in the river
    { const X = 42.6, Z = seineZ(42.6), g = new THREE.Group(), S = 0.075, turn = 0.29; const pad = add(slab(16, 7.6, 3.6, 1.2), parkMat, X, -1.2, Z); pad.rotation.y = turn; g.position.set(X, 0, Z); g.rotation.y = turn; scene.add(g);
      const put = (mat, geo, x, y, z) => { const o = new THREE.Mesh(geo, mat); o.position.set(x * S, y * S, z * S); o.castShadow = o.receiveShadow = true; g.add(o); return o; }, cub = (mat, x, y, z, w, h, d) => put(mat, new THREE.BoxGeometry(w * S, h * S, d * S), x, y + h / 2, z);
      const gable = (x, z, l, w, y, h, side) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.closePath(); const o = put(slate, new THREE.ExtrudeGeometry(s, { depth: l, bevelEnabled: false }).translate(0, 0, -l / 2).scale(S, S, S), x, y, z); if (!side) o.rotation.y = Math.PI / 2; };
      cub(stone, -58, 0, 0, 14, 43, 41); for (const s of [-1, 1]) { cub(stone, -58, 43, s * 13.5, 13, 26, 13); cub(dark, -58, 47, s * 13.5, 13.4, 17, 2.4); cub(dark, -58, 47, s * 13.5 + 3.6, 13.4, 17, 2.4); cub(dark, -58, 47, s * 13.5 - 3.6, 13.4, 17, 2.4); cub(dark, -65.1, 0, s * 13.5, 0.6, 10, 6); }
      cub(dark, -65.1, 0, 0, 0.6, 12, 7); put(dark, new THREE.CylinderGeometry(5 * S, 5 * S, 0.8 * S, 20).rotateZ(Math.PI / 2), -65.2, 28, 0);
      cub(stone, 0, 0, 0, 104, 20, 38); cub(stone, 0, 20, 0, 104, 13, 14); put(stone, new THREE.CylinderGeometry(19 * S, 19 * S, 20 * S, 20), 50, 10, 0); put(stone, new THREE.CylinderGeometry(7 * S, 7 * S, 33 * S, 16), 52, 16.5, 0); gable(0, 0, 104, 15, 33, 11); cub(stone, 6, 0, 0, 14, 33, 48); gable(6, 0, 48, 14, 33, 11, true);
      for (let n = 0; n < 9; n++) { const x = -44 + n * 11.5; if (Math.abs(x - 6) > 8) for (const s of [-1, 1]) { cub(stone, x, 0, s * 21.5, 2, 25, 3); const o = cub(stone, x, 22, s * 14, 1.6, 1.8, 17); o.rotation.x = s * 0.45; } }
      put(slate, new THREE.ConeGeometry(3 * S, 52 * S, 8), 6, 70, 0); }

    // low roofs of the city all around, and boats on the river
    { const base = [], tops = [], mans = new THREE.CylinderGeometry(0.56, 0.707, 1, 4, 1).rotateY(Math.PI / 4);
      for (let gx = -40; gx <= 40; gx++) for (let gz = -58; gz <= 13; gz++) { const x = gx * 4.6, z = gz * 4.2, q = rnd(), w = 3.3 + rnd() * 0.3, d = 2.9 + rnd() * 0.3, h = 0.75 + rnd() * 0.55; if ((Math.abs(x) < 36 && Math.abs(z) < 21) || gx % 7 === 0 || q < 0.04 || [[0.9, 27.6], [-0.7, -18], [0.35, -70]].some(([m, b]) => Math.abs(z - m * x - b) < 3.2 * Math.hypot(1, m))) continue; if (Math.abs(z - seineZ(x)) < (SEINE + 2.4) * Math.hypot(1, 0.007 * x)) continue; // a house at the edge of the block ends there, with a wall
        const [l, r, b, f] = theme.block.size.map((v, n) => v + (n % 2 ? -0.1 : 0.1)), x0 = Math.max(l, x - w / 2), x1 = Math.min(r, x + w / 2), z0 = Math.max(b, z - d / 2), z1 = Math.min(f, z + d / 2); if (x1 - x0 < 1 || z1 - z0 < 1) continue;
        for (const [to, y, tall] of [[base, -1.2, h], [tops, -1.2 + h, 0.42]]) to.push(at((x0 + x1) / 2, y, (z0 + z1) / 2, x1 - x0, tall, z1 - z0)); }
      many(cube, walls, base, false); many(mans, slate, tops, false); }
    for (const [d, a, b] of [[-2.8, -70, 34], [-4.6, 33, -70], [-1.2, -66, 33]]) kit.sail((t) => { const x = a + (b - a) * t; return [x, seineZ(x) + d]; }, 1.3, () => { kit.box(0, -1.1, 0, 4.6, 0.3, 1, '#f7f5ee'); kit.box(0, -0.8, 0, 3.6, 0.26, 0.78, '#3d5b70'); kit.box(0, -0.54, 0, 3.8, 0.07, 0.9, '#f7f5ee'); });
  },
  trees(kit) {
    const { rnd, quietTree, greenTree } = kit;
    kit.lawn(27.9, 0.01, 9.2, 7.4, 11); kit.resize(3.4, [0, 0], [27.9, 6.8], () => theme.more.pond[0](kit, 0, -0.84, 0, 1.06, 0)); kit.resize(3.4, [0, 0], [27.9, 11.4], () => theme.more.garden[0](kit, 0, -0.84, 0, 1.06, 0));   // a formal garden between the tower and the river
    for (let n = 0; n < 12; n++) { const a = (n + 0.5) * Math.PI / 6 + 0.3; for (const r of [4.15, 5.1]) { const x = Math.cos(a) * r, z = Math.sin(a) * r * 1.12; if (Math.abs(x) < 4.2) (n % 2 ? quietTree : greenTree)(-27.6 + x, 0.05, 4.6 + z, 0.85 + rnd() * 0.3); } }
    for (let n = 0; n < 11; n++) for (const s of [-1, 1]) { const z = -12.3 + n * 1.35; for (const q of [1.15, 3.7]) if (z > -2.6) (n % 2 ? quietTree : greenTree)(27.9 + s * q, 0.05, z, 0.85 + rnd() * 0.3); }
    for (let n = 0; n < 16; n++) { const t = (n % 8) / 7 - 0.5, s = n < 8 ? -1 : 1, x = t * 13, z = s * 2.9 * (Math.abs(t) > 0.4 ? 0.7 : 1); (rnd() < 0.4 ? quietTree : greenTree)(42.6 + x * 0.958 + z * 0.286, 0, seineZ(42.6) - x * 0.286 + z * 0.958, 0.8 + rnd() * 0.4); }
  },
  backdrop({ THREE, far, std, onMode, rnd }) {               // Montmartre and the Sacré-Coeur
    const g = new THREE.Group(); g.position.set(8.5, -13, -330); g.scale.setScalar(0.68); far.add(g);
    const flat = () => std({ fog: false }), hill = new THREE.MeshBasicMaterial({ fog: false, vertexColors: true }), white = flat(), shade = flat(), homes = flat(), roofs = flat(), put = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); g.add(o); return o; };
    const hg = new THREE.LatheGeometry(new THREE.SplineCurve([[150, 0], [104, 6], [66, 19], [40, 29], [24, 32], [0.1, 32]].map((p) => new THREE.Vector2(...p))).getPoints(40), 48), N = 170; hg.setAttribute('color', new THREE.BufferAttribute(new Float32Array(hg.attributes.position.count * 3), 3)); put(hg, hill, 0, 0, 0);
    const cube = new THREE.BoxGeometry(1, 1, 1), wallsOf = new THREE.InstancedMesh(cube, homes, N), roofsOf = new THREE.InstancedMesh(cube, roofs, N), M = new THREE.Matrix4(), ys = []; g.add(wallsOf, roofsOf);
    for (let n = 0; n < N; n++) { const a = -1.5 + rnd() * 3, r = 36 + rnd() * 50, y = r < 66 ? 29 - (r - 40) * 0.385 : 19 - (r - 66) * 0.34, x = Math.sin(a) * r, z = Math.cos(a) * r, w = 5 + rnd() * 4, h = 5 + rnd() * 4; ys.push(y); wallsOf.setMatrixAt(n, M.makeScale(w, h, 5).setPosition(x, y + h / 2 - 1.5, z)); roofsOf.setMatrixAt(n, M.makeScale(w, 1.6, 4.2).setPosition(x, y + h - 0.7, z)); }
    onMode((mode, c, low) => {
      const e = mode === 'night' ? 0.25 : 0.1, C = (h) => new THREE.Color(h), fade = (y) => Math.min(1, c.haze + Math.pow(Math.max(0, 1 - y / 27), 1.1)), set = (m, h, k) => { m.color.set(h).lerp(low, k); m.emissive.set(h).multiplyScalar(e); };
      set(white, c.white, c.haze * 0.5); set(shade, mode === 'night' ? '#a88a9c' : '#b9c0cc', c.haze); for (const m of [homes, roofs]) m.emissive.copy(low).multiplyScalar(e);
      for (let n = 0; n < N; n++) { wallsOf.setColorAt(n, C(c.wall).lerp(low, fade(ys[n]))); roofsOf.setColorAt(n, C(c.slate).lerp(low, fade(ys[n]))); } wallsOf.instanceColor.needsUpdate = roofsOf.instanceColor.needsUpdate = true;
      const q = hg.attributes.color, p = hg.attributes.position; for (let n = 0; n < q.count; n++) { const k = C(c.hill).lerp(low, fade(p.getY(n))); q.setXYZ(n, k.r, k.g, k.b); } q.needsUpdate = true;
    });
    const egg = (r, h) => new THREE.LatheGeometry([...Array(13)].map((_, n) => new THREE.Vector2(r * Math.sqrt(Math.max(0, 1 - Math.pow(n / 12, 2.3))) + 0.01, (h * n) / 12)), 24), Y = 31;
    put(new THREE.BoxGeometry(44, 17, 34), white, 0, Y + 8.5, 0); put(new THREE.BoxGeometry(22, 14, 8), white, 0, Y + 7, 20); for (const x of [-6.6, 0, 6.6]) { put(new THREE.BoxGeometry(4, 8, 1), shade, x, Y + 4, 24); put(new THREE.CylinderGeometry(2, 2, 1, 16).rotateX(Math.PI / 2), shade, x, Y + 8, 24); }
    put(new THREE.CylinderGeometry(10.5, 10.5, 14, 24), white, 0, Y + 24, 0); for (let n = 0; n < 9; n++) { const a = -1.5 + n * 0.375; put(new THREE.BoxGeometry(1.6, 8, 1.6), shade, Math.sin(a) * 10.3, Y + 24.5, Math.cos(a) * 10.3); }
    put(egg(10.8, 23), white, 0, Y + 31, 0); put(new THREE.CylinderGeometry(2.2, 2.2, 5, 12), shade, 0, Y + 56, 0); put(egg(2.6, 6), white, 0, Y + 58, 0);
    for (const [x, z] of [[-16, 12], [16, 12], [-16, -12], [16, -12]]) { put(new THREE.CylinderGeometry(5, 5, 9, 18), white, x, Y + 20, z); for (const d of [-0.7, 0, 0.7]) put(new THREE.BoxGeometry(1.2, 5, 1), shade, x + Math.sin(d) * 5, Y + 20.5, z + Math.cos(d) * 5); put(egg(5.2, 12), white, x, Y + 24.5, z); put(egg(1.2, 4), white, x, Y + 36, z); }
    put(new THREE.BoxGeometry(9, 56, 9), white, 9, Y + 28, -24); put(egg(4.6, 11), white, 9, Y + 56, -24);
  },

  flat: {
    look: {
    day: { sky: ['#9cc6e6', '#e7eef8'], orb: '#fff4c2', hill: '#a9c39a', white: '#ffffff', shade: '#c3ccd6', far: '#c9cdd3', ink: '#22324a', walls: ['#f5ead6', '#eadbbf', '#fbf4e6', '#e0cba8', '#efdccb'], win: '#5d7f9e', dim: '#00000012', ground: '#5f6b7a', label: '#ffffff', tower: '#8a6040', arc: '#d9c5a0', arcDark: '#a98f6b', plot: '#6897b9' },
    night: { sky: ['#151f50', '#93a4de'], orb: '#e4edff', hill: '#4f5673', white: '#ffe9cf', shade: '#a9849a', far: '#545b78', ink: '#eef4ff', walls: ['#2b2b4d', '#363c52', '#262f52', '#32374b', '#212a48'], win: '#cfe6ff', dim: '#ffffff10', ground: '#16152e', label: '#eef4ff', tower: '#ffb84d', arc: '#c79a66', arcDark: '#6d4a63', plot: '#586fcb' },
  },
    back(c, mode, G) {
      const dome = (x, y, r, h) => `M${x - r} ${y}q0-${h * 0.75} ${r}-${h}q${r} ${h * 0.25} ${r} ${h}z`;
      return `<circle cx="${mode === 'day' ? 720 : 590}" cy="${mode === 'day' ? 84 : 54}" r="${mode === 'day' ? 30 : 18}" fill="${c.orb}"/><path fill="${c.hill}" d="M250 ${G}Q370 214 412 154q12-10 42-10t42 10Q540 214 668 ${G}z"/>`
        + `<g fill="${c.white}"><path d="M470 146V74h11v72z"/><path d="${dome(475.5, 75, 6, 13)}"/><path d="M424 146v-22h60v22zM441 125v-20h26v20z"/><path d="${dome(454, 106, 14.5, 32)}M452 76h4v-11h-4zM428 125v-12h13v12zM467 125v-12h13v12z"/><path d="${dome(434.5, 114, 7, 16)}${dome(473.5, 114, 7, 16)}"/></g>`
        + `<path fill="${c.shade}" d="M443 146v-9a3 3 0 0 1 6 0v9zM451 146v-9a3 3 0 0 1 6 0v9zM459 146v-9a3 3 0 0 1 6 0v9zM444 121v-10h3v10zM450 121v-10h3v10zM456 121v-10h3v10zM462 121v-10h3v10zM431 123v-7h2v7zM436 123v-7h2v7zM470 123v-7h2v7zM475 123v-7h2v7z"/>`;
    },
    landmarks(c, mode, G) {
      const P = [[0, 40, 24], [19, 31, 17], [36, 23, 11.5], [55, 17.5, 8], [73, 12.6, 4.8], [95, 9, 1.5], [118, 6.6, 0], [145, 4.700, 0], [176, 3.2, 0]], f = (v) => +v.toFixed(1); let leg = '', web = '';
      for (const s of [-1, 1]) { leg += `M${P.map(([y, o]) => `${f(s * o)} ${-y}`).join('L')}M${P.filter((p, n) => n < 7).map(([y, , n]) => `${f(s * n)} ${-y}`).join('L')}`; for (let n = 0; n < P.length - 1; n++) { const [a, o, i] = P[n], [b, u, j] = P[n + 1], I = n > 5 ? -o : i, J = n > 5 ? -u : j; web += `M${f(s * o)} ${-a}L${f(s * J)} ${-b}M${f(s * I)} ${-a}L${f(s * u)} ${-b}`; } }
      return `<g transform="translate(262 ${G})"><path fill="${c.arc}" d="M-50 0V-92h-3v-5h3v-15h-2v-5H52v5h-2v15h3v5h-3V0H17v-51a17 17 0 0 0-34 0V0z"/><path fill="${c.arcDark}" d="M-43-14v-30h18v30zM25-14v-30h18v30zM-43-60v-14h18v14zM25-60v-14h18v14zM-50-87H50v3H-50zM-42-108h8v8h-8zM-27-108h8v8h-8zM-12-108h8v8h-8zM4-108h8v8H4zM19-108h8v8h-8zM34-108h8v8h-8z"/></g>`
        + `<g transform="translate(654 ${G})" fill="none" stroke="${c.tower}" stroke-width="2.600"><path d="${leg}"/><path stroke-width="1" d="${web}"/><path stroke-width="2" d="M-25-8A25 27 0 0 1 25-8"/><path fill="${c.tower}" stroke="none" d="M-25-40h50v7h-50zM-14-77h28v6h-28zM-5-181H5v7H-5zM-3-187H3v6H-3zM-.8-206H.8v20H-.8z"/></g>`;
    },
    line: { body: '#f4f3ec', stripe: '#3aa991', glass: '#26333f' },
  },
};
export default theme;
