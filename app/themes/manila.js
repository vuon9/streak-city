// Manila: Manila Cathedral, the City Hall clock tower, Rizal Monument with the great flag, Fort Santiago, Jones Bridge, the Binondo arch and the Manila Bay sunset.
import { banyan, basin, court, flats, gable, hedge, hip as hipped, lit, palm as coconut, parasol, path, pavilion, piers, podium, row, sash, slabs, stall, stools, strips, tank, tree, water } from '../parts.js';
const PASTEL = ['#f4e6c4', '#f2c9a0', '#bcd9cf', '#f0dc9a', '#e9b7a6', '#c9d6e2', '#faf3e4', '#d5dfb4'], AWNING = ['#c8352f', '#1f7f62', '#f0a92b', '#2a62a8', '#ece4d2'];
const STONE = ['#c9b391', '#d8c8ab', '#bfa783', '#efe6d2'], WOOD = ['#8a5636', '#6f4630', '#3f7a68', '#f3ead6', '#a8693f'], TILE = ['#b5482f', '#c25a38', '#9e3f2c', '#4f7f6c'];
const CONCRETE = ['#d3dadb', '#c3cdd0', '#e2e8e8', '#b6c4c8'], CAPIZ = '#f4ead0', ACCENT = ['#c9573a', '#e0a63a', '#4d8f78', '#3f6fa3', '#a5483f'];
const TAU = Math.PI * 2;

// upright body with n sides, radius a at the bottom and b at the top, with a lid
function prism(kit, x, y, z, h, a, b, n, col, i = -1, turn = 0) {
  const p = (k, r, Y) => { const t = (k / n) * TAU + turn; return [x + Math.cos(t) * r, Y, z + Math.sin(t) * r]; };
  for (let k = 0; k < n; k++) { kit.solid(p(k + 1, a, y), p(k, a, y), p(k, b, y + h), p(k + 1, b, y + h), col, i); kit.solid(p(k + 1, b, y + h), p(k, b, y + h), [x, y + h, z], [x, y + h, z], col, i); }
}
function dome(kit, x, y, z, r, h, n, col, i = -1, turn = 0, rib = col) {
  for (let j = 0; j < 6; j++) { const a = (j / 6) * 1.5, b = ((j + 1) / 6) * 1.5; prism(kit, x, y + Math.sin(a) * h, z, (Math.sin(b) - Math.sin(a)) * h, Math.cos(a) * r, Math.cos(b) * r, n, j % 2 ? col : rib, i, turn); }
}
// an arched opening on a wall facing +z, or +x with side = 1
function arch(kit, x, y, z, w, h, col, i = -1, side = 0, glow = 0) {
  const P = (u, v) => side ? [x, y + v, z - u] : [x + u, y + v, z], r = w / 2, s = h - r, f = glow ? kit.glow : kit.solid;
  f(P(-r, 0), P(r, 0), P(r, s), P(-r, s), col, i);
  for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI, b = ((k + 1) / 8) * Math.PI; f(P(Math.cos(a) * r, s + Math.sin(a) * r), P(Math.cos(b) * r, s + Math.sin(b) * r), P(0, s), P(0, s), col, i); }
}
function hip(kit, x, y, z, w, d, h, ridge, col, i = -1) {  // hipped roof, the ridge runs along x
  const a = w / 2, b = d / 2, r = ridge / 2, t = y + h, s = kit.solid;
  s([x - a, y, z + b], [x + a, y, z + b], [x + r, t, z], [x - r, t, z], col, i); s([x + a, y, z - b], [x - a, y, z - b], [x - r, t, z], [x + r, t, z], col, i);
  s([x + a, y, z + b], [x + a, y, z - b], [x + r, t, z], [x + r, t, z], col, i); s([x - a, y, z - b], [x - a, y, z + b], [x - r, t, z], [x - r, t, z], col, i);
}
function palm(kit, x, y, z, h, i = -1) {
  const lean = (kit.rnd() - 0.5) * 0.7, turn = kit.rnd() * 6, X = x + lean, T = y + h;
  kit.beam([x, y, z], [x + lean * 0.35, y + h * 0.55, z], 0.13, '#8f7355', i); kit.beam([x + lean * 0.35, y + h * 0.55, z], [X, T, z], 0.1, '#9c8060', i);
  for (let k = 0; k < 8; k++) { const a = (k / 8) * TAU + turn, c = Math.cos(a), s = Math.sin(a), L = 0.95 + kit.rnd() * 0.25, g = k % 2 ? '#4f9a48' : '#3b8240', p = (r, v, o) => [X + c * r - s * o, T + v, z + s * r + c * o];
    kit.solid(p(0, 0, 0.03), p(0, 0, -0.03), p(L * 0.55, 0.16, -0.16), p(L * 0.55, 0.16, 0.16), g, i); kit.solid(p(L * 0.55, 0.16, 0.16), p(L * 0.55, 0.16, -0.16), p(L, -0.28, 0), p(L, -0.28, 0), g, i); }
}
// a glass body with any outline: at(angle, 0..1) gives a point
function skin(kit, at, y0, y1, N, rows, col, i) {
  const u = Math.floor(kit.rnd() * 8) * 2, v = Math.max(2, Math.round((y1 - y0) / rows / 0.42) * 2);
  for (let j = 0; j < rows; j++) for (let k = 0; k < N; k++) { const a = (k / N) * TAU, b = ((k + 1) / N) * TAU, s = j / rows, t = (j + 1) / rows; kit.wall(at(b, s), at(a, s), at(a, t), at(b, t), col, i, [(u + k) / 16, (j * v) / 16, (u + k + 1) / 16, ((j + 1) * v) / 16]); }
}
const soft = (v, p) => Math.sign(v) * Math.pow(Math.abs(v), p);

export default {
  id: 'manila', city: 'Manila', country: 'Philippines',
  signFont: '"Bowlby One",sans-serif', fontUrl: 'https://fonts.googleapis.com/css2?family=Bowlby+One&display=swap', fontSample: 'JanFebMarAprMayJunJulAugSepOctNovDec EnePebAbrHunHulAgoSetOktNobDis KAPE PANSIT HOPIA COMMIT LUGAW BOTIKA MERGE TINAPAY',
  streetName: (name, m) => { const f = ['Ene', 'Peb', 'Mar', 'Abr', 'May', 'Hun', 'Hul', 'Ago', 'Set', 'Okt', 'Nob', 'Dis'][m]; return f === name ? name : `${name} ${f}`; },   // Filipino short months, March and May are the same
  quiet: 'Narra tree', quietLine: 'Quiet days grow a narra, the national tree.',
  modelNames: { house: 'Bahay na bato', shop: 'Escolta shop', office: 'Concrete office', round: 'Curved glass office', twin: 'Condo twins', cocoon: 'Petal balconies', sky: 'Makati bank tower' },
  // procession maroon, jade, fire tree, summer sun, May flowers, rice shoots, monsoon, typhoon dusk, first Christmas lantern, narra wood, bay, pine
  monthColors: ['#8f2f48', '#2f9e8f', '#f08a2c', '#f7c92f', '#f28fb5', '#4fa552', '#3f78c9', '#6d5fb3', '#d93a34', '#b98a55', '#1fa8b8', '#2c8a50'], darkText: [2, 3, 4],
  look: {
    day: { top: '#4aa6dd', low: '#def0f9', water: '#4a97a8', land: '#b3bcc2', road: '#70777d', plot: '#c6cfd6', park: '#74b356', sun: '#fffaf0', sunI: 2.6, hemi: 1.5, win: 0, neon: 0.8, hemiSky: '#ffffff', hemiGround: '#a8b5bf', glow: '#000000', quiet: '#f2c53a', trees: '#478f47', hill: '#7fa3ad', orb: '#fff4c2', shine: 0, flag: 0 },
    night: { top: '#14205a', low: '#7690ea', water: '#3f4766', land: '#606680', road: '#3a415c', plot: '#757c96', park: '#4a6f5c', sun: '#a9bcff', sunI: 1.35, hemi: 1.3, win: 1.3, neon: 1.5, hemiSky: '#a2aede', hemiGround: '#4c5370', glow: '#222637', quiet: '#e0a63c', trees: '#41784f', hill: '#343d5e', orb: '#e4edff', shine: 0.6, flag: 0.35 },
  },
  paint: PASTEL, roofs: TILE, offices: CONCRETE,
  signs: [['KAPE', '#5a2f1c', '#ffd98a'], ['PANSIT', '#ffcb2e', '#b3201b'], ['HOPIA', '#c8202b', '#ffe27a'], ['COMMIT', '#1f8f66', '#fff'], ['LUGAW', '#fff4dc', '#c4261d'], ['BOTIKA', '#17a05a', '#fff'], ['MERGE', '#1c5fc0', '#fff'], ['TINAPAY', '#e8762c', '#fff']],
  line: { body: '#f4f5f0', stripe: '#2f9a4f' },            // LRT Line 1
  density: 44936,                                          // people per km2, sets how crowded the pavements are
  street: { blocks: { jeepney: 1.7, car: 1.2, taxi: 0.4, bus: 0.2, tricycle: 1.6, scooter: 3 }, ring: { jeepney: 6, car: 5, bus: 2, taxi: 1 }, people: { person: 13, parasol: 1 }, paint: { jeepney: ['#d9382f', '#2a62a8', '#1f8f66', '#f07f2e', '#7a4fb0'], tricycle: ['#2a62a8', '#d9382f', '#1f8f66', '#f2c12e'], taxi: ['#f7f7f2'], bus: ['#f0b429', '#c8352f', '#2a62a8'], van: ['#f4f4f0', '#c9ced2'], scooter: ['#d7342c', '#2a62a8', '#3a454d', '#1f9a7a'], parasol: ['#f2c53a', '#e85a8a', '#3fa0c8'] } },

  roads: [{ w: 1.8, path: [[20.9, 11], [27.5, 14.8]] }, { w: 1.4, path: [[42.4, 24.2], [44.6, 23], [48, 23.4], [50.2, 25.5]] }, { w: 1.2, circle: [50.6, 27, 1.6, 1.5] }],
  ends: [[48, 26]],
  models: {
    tree(kit, x, y, z, W, h, i) {                          // narra: a wide green crown full of small golden flowers
      const { box, solid, rnd } = kit; kit.lawn(x, y, z, 1.02, 1.02, i); box(x, y, z, 0.11, 0.42, 0.11, '#7a5540', i);
      const N = 9, r = 0.42 + rnd() * 0.08, b = y + 0.36, turn = rnd() * 6, R = [[0.45, 0], [1, 0.14], [0.94, 0.34], [0.55, 0.54], [0, 0.6]], at = (k, j) => { const a = (k / N) * TAU + turn, q = r * R[j][0]; return [x + Math.cos(a) * q, b + R[j][1], z + Math.sin(a) * q]; };
      for (let j = 0; j < 4; j++) for (let k = 0; k < N; k++) solid(at(k + 1, j), at(k, j), at(k, j + 1), at(k + 1, j + 1), j ? rnd() < 0.36 ? '#f2c53a' : (k + j) % 2 ? '#5fa348' : '#549640' : '#3b7a3c', i);
      for (let k = 0; k < 5; k++) box(x + (rnd() - 0.5) * 0.9, y + 0.02, z + (rnd() - 0.5) * 0.9, 0.06, 0.012, 0.06, '#f2c53a', i);
    },
    house(kit, x, y, z, W, h, i) {                         // bahay na bato: stone below, an overhanging timber floor with sliding shell windows above
      const { box, glow, rnd, pick } = kit, s = pick(STONE), c = pick(WOOD), t = pick(TILE), g = h * 0.33, e = h * 0.7, w = 0.94, d = 0.84, trim = c === '#f3ead6' ? '#8a5636' : '#f3ead6';
      box(x, y, z, w - 0.12, g, d - 0.12, s, i); arch(kit, x - 0.16, y, z + d / 2 - 0.05, 0.24, g * 0.85, '#4a3226', i); box(x + 0.2, y + g * 0.35, z + d / 2 - 0.05, 0.17, g * 0.4, 0.03, '#4a3226', i);
      box(x, y + g, z, w, e - g, d, c, i); box(x, y + g, z, w + 0.04, 0.035, d + 0.04, trim, i); const a = y + g + (e - g) * 0.36, b = y + e - 0.03, f = z + d / 2 + 0.012, X = x + w / 2 + 0.012, v = y + g + 0.06;
      for (let k = 0; k < 3; k++) { const l = x - w / 2 + 0.05 + k * 0.287, r = l + 0.265, m = (l + r) / 2; glow([l, a, f], [r, a, f], [r, b, f], [l, b, f], CAPIZ, i); box(m, a, f, 0.018, b - a, 0.012, c, i); box(m, (a + b) / 2, f, 0.265, 0.018, 0.012, c, i); box(m, v, f - 0.005, 0.24, a - v - 0.03, 0.01, trim, i); }
      for (let k = 0; k < 2; k++) { const l = z + d / 2 - 0.06 - k * 0.37, r = l - 0.34; glow([X, a, l], [X, a, r], [X, b, r], [X, b, l], CAPIZ, i); box(X, a, (l + r) / 2, 0.012, b - a, 0.018, c, i); box(X, (a + b) / 2, (l + r) / 2, 0.012, 0.018, 0.34, c, i); }
      hip(kit, x, y + e, z, w + 0.16, d + 0.18, h - e, 0.42, t, i);
    },
    shop(kit, x, y, z, W, h, i) {                          // an art deco shop house of the Escolta: cut corner, upright mouldings and a stepped top
      const { box, block, solid, sign, rnd, pick } = kit, w = 0.94, d = 0.86, col = pick(PASTEL), T = '#fffaf0', H = h - 0.26, g = Math.min(0.42, H * 0.3), F = z + d / 2, R = x + w / 2, e = pick(AWNING);
      box(x, y, z, w - 0.08, g, d - 0.08, '#5b6468', i); for (const q of [-1, 0, 1]) box(x + q * (w / 2 - 0.05), y, F - 0.05, 0.08, g, 0.08, T, i);
      block(x, y + g, z, w, H - g, d, col, i); box(x, y + g - 0.03, F + 0.08, w * 0.94, 0.035, 0.2, e, i); box(R + 0.06, y + g - 0.03, z, 0.16, 0.035, d * 0.9, e, i);
      for (const q of [-0.5, -0.17, 0.17]) box(x + q * w * 0.94, y + g, F, 0.045, H - g + 0.1, 0.07, T, i);
      box(x, y + H, z, w + 0.05, 0.07, d + 0.05, T, i); box(x - 0.16, y + H + 0.07, F - 0.08, 0.5, 0.1, 0.12, col, i); box(x - 0.16, y + H + 0.17, F - 0.08, 0.26, 0.09, 0.12, T, i); box(x + 0.2, y + H + 0.07, z - 0.2, 0.26, 0.14, 0.26, '#8f9aa3', i);
      for (let f = g + 0.2; f < H - 0.2; f += 0.42) if (rnd() < 0.5) box(R + 0.03, y + f, z - 0.24, 0.08, 0.1, 0.14, '#e4e6e4', i);
      if (rnd() < 0.72) { const k = Math.floor(rnd() * 8), sh = Math.min(1.6, (H - g) * 0.85), q = sh / 4, b = y + H - sh - 0.04; sign([R - q, b, F + 0.05], [R, b, F + 0.05], [R, b + sh, F + 0.05], [R - q, b + sh, F + 0.05], k, i); sign([R + 0.03, b, F - 0.02], [R + 0.03, b, F - 0.02 - q], [R + 0.03, b + sh, F - 0.02 - q], [R + 0.03, b + sh, F - 0.02], k, i); }
    },
    office(kit, x, y, z, W, h, i) {                        // tropical concrete of the 1970s: deep floor bands that shade the glass, solid stair towers at the sides
      const { box, block, rnd, pick } = kit, c = pick(CONCRETE), w = 0.96, d = 0.86, g = 0.4, n = Math.max(2, Math.round((h - g - 0.3) / 0.62)), s = (h - g - 0.3) / n, upright = rnd() < 0.45;
      box(x, y, z, w * 0.7, g, d * 0.7, '#4f5c60', i); for (const a of [-1, 1]) for (const b of [-1, 1]) box(x + a * 0.36, y, z + b * 0.32, 0.12, g, 0.12, c, i);
      block(x, y + g, z, w - 0.2, h - g - 0.3, d - 0.2, '#8fb0b4', i);
      for (let k = 0; k <= n; k++) { const o = k % 2 && !upright ? 0.07 : 0; box(x, y + g + k * s - (k ? 0.12 : 0), z, w - o, k === n ? 0.3 : 0.24, d - o, c, i); }
      if (upright) for (let k = 0; k < 6; k++) for (const e of [-1, 1]) box(x + (k / 5 - 0.5) * (w - 0.08), y + g, z + e * (d / 2 - 0.05), 0.05, h - g - 0.2, 0.1, c, i);
      box(x - w / 2 + 0.06, y, z - 0.12, 0.2, h - 0.04, 0.42, c, i); box(x + 0.12, y + h - 0.16, z, 0.4, 0.16, 0.4, '#a79c88', i);
    },
    round(kit, x, y, z, W, h, i) {                         // 25+: an office tower of curved glass; one side leans in as it rises and the roof is cut at a slant
      const { box, solid } = kit, N = 20, rows = Math.max(6, Math.round(h / 0.8)), rx = W / 2 - 0.02, rz = 0.52, p = Math.min(0.6, h * 0.1), top = h * 0.88, lean = Math.min(0.34 * W, 0.62);
      const at = (a, t, o = 0) => { const c = soft(Math.cos(a), 0.62), s = soft(Math.sin(a), 0.62), in1 = lean * Math.pow(t, 1.8), X = c > 0 ? c * (rx - in1) : c * rx, slant = 1 + (h / top - 1) * Math.max(0, (rx - X) / (2 * rx)) * t * t; return [x + X + soft(c, 1) * o, y + p + (top - p) * t * slant + (t === 1 ? 0 : 0), z + s * (rz - 0.1 * t) + s * o]; };
      box(x, y, z, W, p, 1.06, '#e2d8c4', i); box(x, y + p * 0.3, z + 0.53, W * 0.8, p * 0.4, 0.03, '#4f6c78', i); skin(kit, at, y + p, y + h, N, rows, '#7fb7c9', i);
      for (let j = 0; j < rows; j += 1) for (let k = 0; k < N; k++) { const a = (k / N) * TAU, b = ((k + 1) / N) * TAU, t = j / rows, e = t + 0.1 / h; solid(at(b, t, 0.03), at(a, t, 0.03), at(a, e, 0.03), at(b, e, 0.03), '#f3f5f1', i); }
      const mid = [0, 1].map((q) => at(q * Math.PI, 1)).reduce((m, v) => m.map((o, k) => o + v[k] / 2), [0, 0, 0]);
      for (let k = 0; k < N; k++) { const a = (k / N) * TAU, b = ((k + 1) / N) * TAU; solid(at(b, 1), at(a, 1), mid, mid, '#dfe9e8', i); kit.beam(at(a, 1), at(b, 1), 0.07, '#f3f5f1', i); }
    },
    twin(kit, x, y, z, W, h, i) {                          // 50+: condominium towers on a car park, with a pool deck and a balcony for every flat
      const { box, block, solid, mast, pick } = kit, n = W > 3 ? 3 : 2, w = Math.min((W / n) * 0.82, 1.2), p = Math.min(1.5, h * 0.17), d = 0.74, c = pick(ACCENT), at = (k) => x - W / 2 + w / 2 + 0.02 + (k * (W - w - 0.04)) / (n - 1);
      box(x, y, z, W - 0.08, p, 0.98, '#6d7478', i); for (let f = 0.2; f < p; f += 0.26) box(x, y + f, z, W, 0.13, 1.06, '#efe8d8', i); box(x, y + p, z, W, 0.06, 1.06, '#6fae55', i);
      if (W > 1.5) for (let k = 0; k < n - 1; k++) { const X = (at(k) + at(k + 1)) / 2; box(X, y + p + 0.06, z + 0.3, 0.6, 0.02, 0.26, '#35b3cf', i); }
      for (let k = 0; k < n; k++) { const X = at(k), H = h - (k % 2 ? h * 0.06 : 0), b = y + p + 0.06, B = H - p - 0.06 - h * 0.05, m = Math.min(30, Math.max(4, Math.round(B / 0.44))), s = B / m;
        block(X, b, z, w * 0.94, B, d, '#f5eedf', i); box(X, b, z, w * 0.24, B + h * 0.05, d + 0.09, c, i); for (const q of [-1, 1]) box(X + q * w * 0.47, b, z, 0.05, B + 0.12, d + 0.05, c, i);
        for (let f = 0; f < m; f++) for (const q of [-1, 1]) for (const e of w > 0.7 ? [-1, 1] : [1]) box(X + q * w * 0.3, b + f * s + s * 0.1, z + e * (d / 2 + 0.05), w * 0.27, 0.12, 0.12, '#fffdf6', i);
        box(X, b + B, z, w * 0.98, 0.07, d + 0.08, '#fffdf6', i); box(X, b + B + 0.07, z, w * 0.5, h * 0.05 - 0.07, d * 0.6, '#d8cbb2', i); if (!(k % 2)) mast(X, y + H, z, 0.6, i); }
    },
    cocoon(kit, x, y, z, W, h, i) {                        // 100+: three wings around a core, deep white balconies that turn a little and grow slimmer with height
      const { box, solid, beacon } = kit, N = 24, p = Math.min(0.8, h * 0.08), rx = W / 2, m = Math.min(28, Math.round((h * 0.94 - p) / 0.56)), s = (h * 0.94 - p) / m, C = '#fbf8f0';
      const at = (k, t, Y, q) => { const a = (k / N) * TAU, r = (0.82 + 0.18 * Math.cos(3 * (a + 0.5 + t * 0.9))) * (1 - 0.2 * t * t) * q; return [x + Math.cos(a) * rx * r, Y, z + Math.sin(a) * 0.55 * r]; };
      box(x, y, z, W, p * 0.8, 1.06, '#ddd0b8', i); box(x, y + p * 0.8, z, W, p * 0.2, 1.06, '#6fae55', i);
      for (let f = 0; f < m; f++) { const t = f / m, Y = y + p + f * s, e = Y + Math.min(0.2, s * 0.36), T = Y + s; skin(kit, (a, v) => at((a / TAU) * N, t, v ? T : e, 0.84), e, T, N, 1, f % 7 === 6 ? '#6fae55' : '#8dbccb', i);
        for (let k = 0; k < N; k++) { solid(at(k + 1, t, Y, 1), at(k, t, Y, 1), at(k, t, e, 1), at(k + 1, t, e, 1), C, i); solid(at(k + 1, t, e, 1), at(k, t, e, 1), at(k, t, e, 0.8), at(k + 1, t, e, 0.8), '#e6ddca', i); if (k % 4 === 0) solid(at(k + 0.16, t, e, 0.97), at(k - 0.16, t, e, 0.97), at(k - 0.16, t, T, 0.97), at(k + 0.16, t, T, 0.97), C, i); } }
      const Y = y + p + m * s; for (let k = 0; k < N; k++) { solid(at(k + 1, 1, Y, 1.02), at(k, 1, Y, 1.02), at(k, 1, Y + h * 0.025, 1.02), at(k + 1, 1, Y + h * 0.025, 1.02), C, i); solid(at(k + 1, 1, Y + h * 0.025, 1.02), at(k, 1, Y + h * 0.025, 1.02), [x, Y + h * 0.025, z], [x, Y + h * 0.025, z], '#6fae55', i); }
      box(x, Y + h * 0.025, z, rx * 0.6, y + h - Y - h * 0.025, 0.36, C, i); beacon(x, y + h + 0.1, z);
    },
    sky(kit, x, y, z, W, h, i) {                           // 200+: a bank tower of the 1990s, pink granite shoulders stepping back from a curved blue glass front, with a lit crown
      const { box, block, glow, mast, rnd } = kit, w = Math.min(W, 2.9), G = '#e0bfa8', D = '#c49a84', B = '#4a8fbe', p = Math.min(1, h * 0.08), d = 0.84;
      box(x, y, z, W, p, 1.08, G, i); for (let k = 0; k < Math.round(W / 0.26); k++) box(x - W / 2 + 0.13 + k * 0.26, y + 0.05, z + 0.54, 0.14, p - 0.2, 0.02, '#4f4a50', i); box(x, y + p, z, W, 0.07, 1.08, '#f4e9da', i);
      for (const [q, a, b] of [[0.98, 0, 0.6], [0.78, 0.6, 0.76], [0.58, 0.76, 0.87]]) { const Y = y + p + 0.07 + (h - p) * a, H = (h - p) * (b - a), ww = w * q, dd = d * (0.55 + 0.45 * q); block(x, Y, z - 0.06, ww, H, dd, G, i); box(x, Y + H - 0.07, z - 0.06, ww + 0.05, 0.1, dd + 0.05, D, i); for (const s of [-1, 1]) box(x + s * (ww / 2 - 0.03), Y, z - 0.06, 0.08, H, dd + 0.05, D, i); }
      const r = w * 0.27, top = h * 0.9, n = 8, at = (k, Y, o = 0) => { const a = (k / n) * Math.PI; return [x + Math.cos(a) * (r + o), Y, z + 0.1 + Math.sin(a) * (0.42 + o)]; }, v = Math.max(2, Math.round((top - p) / 0.42 / 2) * 2), u = Math.floor(rnd() * 8);
      for (let k = 0; k < n; k++) { kit.wall(at(k + 1, y + p), at(k, y + p), at(k, y + top), at(k + 1, y + top), B, i, [(u + k) / 16, 0, (u + k + 1) / 16, v / 8]); kit.solid(at(k + 1, y + top), at(k, y + top), [x, y + top, z], [x, y + top, z], '#dfe9ee', i); for (let f = 0.12; f < 0.9; f += 0.13) kit.solid(at(k + 1, y + h * f, 0.02), at(k, y + h * f, 0.02), at(k, y + h * f + 0.09, 0.02), at(k + 1, y + h * f + 0.09, 0.02), '#f4e9da', i); }
      const cw = r * 0.8, Y = y + h * 0.87, H = h * 0.08; for (const [X0, Z0, X1, Z1] of [[-cw, 0.28, cw, 0.28], [cw, 0.28, cw, -0.28], [cw, -0.28, -cw, -0.28], [-cw, -0.28, -cw, 0.28]]) glow([x + X0, Y, z + Z0], [x + X1, Y, z + Z1], [x + X1, Y + H, z + Z1], [x + X0, Y + H, z + Z0], '#ffe9b8', i);
      for (const a of [-1, 0, 1]) for (const b of [-1, 1]) box(x + a * cw, Y, z + b * 0.28, 0.07, H, 0.07, D, i); hip(kit, x, Y + H, z, cw * 2 + 0.18, 0.74, h * 0.05, cw * 0.5, '#4f8f86', i); for (const q of w > 1.5 ? [-1, 1] : [0]) mast(x + q * cw * 0.25, y + h - 0.02, z, 0.9, i);
    },
  },

  // other versions of the models, they take turns from day to day
  more: {
    house: [
      (k, x, y, z, W, h, i) => {                           // a wooden chalet of the 1920s: one raised floor, a porch with crossed rails, a low iron roof
        const f = h * 0.18, e = h * 0.58, X = x - 0.04, Z = z - 0.12; k.box(X, y, Z, 0.84, f, 0.62, '#d8c8ab', i); k.box(X, y + f, Z, 0.82, e - f, 0.6, '#e9efe4', i); for (let q = 0; q < 6; q++) k.box(X, y + f + ((q + 0.5) * (e - f)) / 6, Z, 0.83, 0.01, 0.61, '#c3cfc0', i); sash(k, X, y + f, Z, 0.8, e - f, 0.6, 4, 1, CAPIZ, i, '#3f7a68'); hipped(k, X, y + e, Z, 1.04, 0.84, h * 0.34, '#5f8f7c', i); k.box(X + 0.16, y, z + 0.28, 0.42, f, 0.24, '#d8c8ab', i); for (const q of [-0.02, 0.34]) k.box(X + q, y + f, z + 0.38, 0.03, e - f - 0.06, 0.03, '#ffffff', i); gable(k, X + 0.16, y + e - 0.06, z + 0.3, 0.54, 0.36, h * 0.22, '#5f8f7c', '#e9efe4', i, true); k.beam([X, y + f, z + 0.395], [X + 0.3, y + f + 0.1, z + 0.395], 0.016, '#ffffff', i); k.beam([X, y + f + 0.1, z + 0.395], [X + 0.3, y + f, z + 0.395], 0.016, '#ffffff', i); k.box(X - 0.26, y, z + 0.4, 0.2, 0.13, 0.14, '#5f9f52', i); coconut(k, x + 0.44, y, z - 0.2, 1.05, i);
      },
      (k, x, y, z, W, h, i) => {                           // a two storey city house: a small store with a barred window, a gate, laundry and pots on the roof deck
        const c = k.pick(PASTEL), e = h * 0.88, X = x - 0.1; k.box(X, y, z - 0.08, 0.78, e, 0.8, c, i); sash(k, X, y + e * 0.5, z - 0.08, 0.74, e * 0.5, 0.8, 3, 1, '#5f7f88', i, '#ffffff'); k.box(X - 0.16, y + 0.12, z + 0.33, 0.34, e * 0.28, 0.02, '#3f4f52', i); lit(k, X - 0.16, y + 0.13, z + 0.338, 0.3, e * 0.24, 0.012, '#fff0cf', i); for (let q = 0; q < 6; q++) k.box(X - 0.31 + q * 0.06, y + 0.12, z + 0.355, 0.01, e * 0.28, 0.01, '#ffffff', i); k.solid([X - 0.36, y + e * 0.4, z + 0.48], [X + 0.04, y + e * 0.4, z + 0.48], [X + 0.04, y + e * 0.48, z + 0.32], [X - 0.36, y + e * 0.48, z + 0.32], k.pick(AWNING), i); k.box(X + 0.22, y, z + 0.33, 0.18, e * 0.38, 0.015, '#7a5236', i); for (const [q, d] of [[-0.24, '#ffffff'], [-0.1, '#8fc0de'], [0.04, '#e9a9b4'], [0.17, '#f0dc9a']]) k.box(X + q, y + e + 0.05, z, 0.1, 0.13, 0.012, d, i); for (const q of [-0.32, 0.26]) k.box(X + q, y + e, z, 0.018, 0.2, 0.018, '#8f9a9a', i); tank(k, X + 0.2, y + e, z - 0.3, 0.1, 0.18, '#3f6fa3', i);
        k.box(x + 0.4, y, z + 0.44, 0.24, 0.24, 0.02, '#1f7f62', i); tree(k, x + 0.4, y, z + 0.08, 0.15, 0.85, 'round', '#5f9f52', i); for (const b of [-0.1, -0.24]) k.box(x + 0.4, y, z + b, 0.1, 0.14, 0.1, '#6fae5a', i);
      },
    ],
    shop: [
      (k, x, y, z, W, h, i) => {                           // a neighbourhood cinema of the 1930s: stepped front, long fins, a glowing canopy
        const c = k.pick(['#f4e6c4', '#bcd9cf', '#e9d0b6']), e = h * 0.78; k.box(x, y, z - 0.1, 0.98, e, 0.8, c, i); for (const [w, H] of [[0.7, 0.86], [0.44, 0.94], [0.2, 1]]) k.box(x, y, z + 0.24, w, h * H, 0.16, c, i); for (const q of [-0.13, 0, 0.13]) k.box(x + q, y + 0.5, z + 0.33, 0.035, h - 0.55, 0.05, k.pick(['#c9573a', '#3f6fa3']), i); for (const q of [-0.4, 0.4]) for (let f = 0; f < 3; f++) k.box(x + q, y + 0.55 + (f * (e - 0.6)) / 3, z + 0.31, 0.12, (e - 0.6) / 5, 0.012, '#5f7f88', i); for (const f of [0.45, 0.72]) k.box(x, y + e * f, z - 0.1, 1.0, 0.035, 0.83, '#ffffff', i); k.box(x, y + 0.4, z + 0.42, 0.9, 0.09, 0.26, '#ffffff', i); lit(k, x, y + 0.42, z + 0.425, 0.86, 0.05, 0.27, '#ffe08a', i); lit(k, x, y + 0.05, z + 0.32, 0.6, 0.26, 0.012, '#fff0cf', i);
        const H = Math.min(1.4, h * 0.6), b = y + h * 0.35; k.sign([x + 0.36, b, z + 0.4], [x + 0.36 + H / 4, b, z + 0.4], [x + 0.36 + H / 4, b + H, z + 0.4], [x + 0.36, b + H, z + 0.4], Math.floor(k.rnd() * 8), i);
      },
      (k, x, y, z, W, h, i) => {                           // a canteen with rooms above: an open front with pots on the counter, balconies with washing
        const n = Math.max(2, Math.round((h - 0.45) / 0.48)), s = (h - 0.45) / n, c = k.pick(PASTEL); k.box(x, y, z - 0.12, 0.98, 0.45, 0.72, '#d8c8ab', i); lit(k, x, y + 0.05, z - 0.11, 0.88, 0.28, 0.73, '#fff0cf', i); k.box(x - 0.2, y, z + 0.3, 0.44, 0.16, 0.12, '#e6ebe8', i); for (const q of [-0.34, -0.24, -0.14, -0.04]) k.box(x + q, y + 0.16, z + 0.3, 0.07, 0.05, 0.07, k.pick(['#c98a4a', '#6fae5a', '#d8574a', '#aeb9bd']), i); stools(k, x + 0.26, y, z + 0.38, i, '#c8352f'); k.solid([x - 0.52, y + 0.36, z + 0.48], [x + 0.52, y + 0.36, z + 0.48], [x + 0.52, y + 0.47, z + 0.22], [x - 0.52, y + 0.47, z + 0.22], k.pick(AWNING), i);
        for (let f = 0; f < n; f++) { const Y = y + 0.45 + f * s; k.box(x, Y, z - 0.14, 0.94, s, 0.68, f % 2 ? c : '#f7efdc', i); for (const q of [-0.3, 0.02, 0.32]) k.box(x + q, Y + s * 0.2, z + 0.205, 0.18, s * 0.56, 0.012, k.rnd() < 0.35 ? '#fbeecb' : '#5f7f88', i); k.box(x, Y, z + 0.27, 0.96, 0.03, 0.18, '#ffffff', i); k.box(x, Y + 0.11, z + 0.355, 0.96, 0.02, 0.014, '#7f9aa0', i); for (let q = 0; q < 9; q++) k.box(x - 0.46 + q * 0.115, Y + 0.02, z + 0.355, 0.012, 0.1, 0.012, '#7f9aa0', i); if (k.rnd() < 0.7) for (const [q, d] of [[-0.2, '#ffffff'], [-0.08, '#8fc0de'], [0.06, '#e9a9b4']]) k.box(x + q, Y + 0.12, z + 0.33, 0.09, 0.12, 0.01, d, i); } gable(k, x, y + h - 0.02, z - 0.12, 1.04, 0.82, 0.16, k.pick(TILE), c, i);
      },
    ],
    office: [
      (k, x, y, z, W, h, i) => {                           // a public office of the American years: tall white columns on a stone foot, a flat cornice
        const g = 0.4, e = h - 0.24; k.box(x, y, z, 1.02, g, 0.98, '#cfc6b0', i); for (const q of [-0.3, 0, 0.3]) lit(k, x + q, y + 0.03, z + 0.01, 0.16, 0.28, 0.985, '#fff0cf', i); k.box(x, y + g, z - 0.05, 0.9, e - g, 0.78, '#e6e0cf', i); strips(k, x, y + g, z - 0.05, 0.9, e - g, 0.78, Math.max(3, Math.round((e - g) / 0.44)), '#6b8a92', i); for (let q = 0; q < 6; q++) k.rounded(x + (q / 5 - 0.5) * 0.88, y + g, z + 0.42, e - g, 0.05, 0.05, (t) => 1 - t * 0.15, '#fbf8ef', i, 1, 8); for (let q = 0; q < 4; q++) k.box(x + 0.47, y + g, z - 0.36 + q * 0.22, 0.05, e - g, 0.06, '#fbf8ef', i); k.box(x, y + e, z, 1.04, 0.1, 1, '#fbf8ef', i); k.box(x, y + e + 0.1, z, 0.98, 0.14, 0.94, '#e6e0cf', i);
      },
      (k, x, y, z, W, h, i) => {                           // an office of the new district: glass with coloured panels in no order, trees on a cut corner
        const n = Math.max(5, Math.round(h / 0.4)), s = h / n; podium(k, x, y, z, 1.02, 0.42, '#dfe5e4', i); k.box(x, y + 0.42, z, 0.92, h - 0.42, 0.86, '#cfe0e4', i); strips(k, x, y + 0.42, z, 0.92, h - 0.42, 0.86, n - 1, '#7fa6b2', i); for (let f = 1; f < n; f++) for (let q = 0; q < 4; q++) if (k.rnd() < 0.36) k.box(x - 0.345 + q * 0.23, y + f * s + 0.04, z + 0.44, 0.09, s * 0.92, 0.03, k.pick(ACCENT), i); for (const f of [n >> 1]) { k.box(x + 0.28, y + f * s, z + 0.28, 0.42, s * 1.6, 0.4, '#5f7f8a', i); k.box(x + 0.3, y + f * s, z + 0.32, 0.44, 0.06, 0.4, '#ffffff', i); tree(k, x + 0.36, y + f * s + 0.06, z + 0.42, 0.13, 0.5, 'round', '#5f9f52', i, 0.25); } k.lawn(x, y + h, z, 0.86, 0.8, i); k.box(x - 0.2, y + h, z - 0.16, 0.36, 0.2, 0.4, '#ffffff', i);
      },
    ],
    round: [
      (k, x, y, z, W, h, i) => row(x, W, 1.9, (X, w, q) => {   // 25+: flats of the 1990s: cream walls, blue rails, a tower of stairs with a green cap
        const H = h * (q % 2 ? 0.9 : 1) - 0.35, a = w - 0.1; podium(k, X, y, z, w - 0.02, 0.45, '#d8c8ab', i); flats(k, X, y + 0.45, z - 0.03, a, H - 0.45, 0.82, i, { wall: '#f4ead2', glass: '#74929a', rail: q % 2 ? '#4d8f78' : '#3f6fa3', balcony: 0.8, plants: 0.35, out: 0.1 }); k.box(X, y + 0.45, z + 0.4, 0.2, H - 0.1, 0.14, '#fbf8ef', i); for (let f = 0; f < 7; f++) k.box(X, y + 0.6 + (f * (H - 0.6)) / 7, z + 0.474, 0.1, 0.12, 0.006, '#74929a', i); hipped(k, X, y + H + 0.35, z + 0.34, 0.3, 0.3, 0.14, '#4d8f78', i); k.box(X, y + H, z - 0.05, a * 0.7, 0.2, 0.5, '#e6d8b8', i); for (const t of [-0.3, 0.3]) tank(k, X + t * a, y + H, z - 0.2, 0.1, 0.22, '#cfd6d8', i); k.beacon(X, y + H + 0.55, z + 0.34);
      }),
    ],
    twin: [
      (k, x, y, z, W, h, i) => {                           // 50+: two slim towers with gardens that climb up in steps, over a street of shops
        const p = 0.6, w = Math.max(0.42, W * 0.38), o = W / 2 - w / 2 - 0.02; podium(k, x, y, z, W, p, '#e6e0cf', i); k.lawn(x, y + p, z, W, 1, i); for (const s of [-1, 1]) { const X = x + s * o, H = (s > 0 ? h : h * 0.88) - p; k.block(X, y + p, z - 0.04, w, H, 0.84, s > 0 ? '#9cc0c6' : '#b6ccd0', i); k.box(X + s * w * 0.42, y + p, z - 0.04, w * 0.18, H + 0.2, 0.9, '#fbf8ef', i); const n = 6; for (let f = 0; f < n; f++) { const Y = y + p + ((f + 0.6) * H) / n; k.box(X - s * w * (0.32 - f * 0.05), Y, z + 0.4, w * 0.42, 0.06, 0.18, '#fbf8ef', i); k.box(X - s * w * (0.32 - f * 0.05), Y + 0.06, z + 0.42, w * 0.38, 0.12, 0.12, f % 2 ? '#5f9f52' : '#79b86a', i); } k.lawn(X, y + p + H, z, w * 0.8, 0.7, i); k.beacon(X + s * w * 0.42, y + p + H + 0.28, z); }
        for (const f of [0.35, 0.7]) k.box(x, y + p + (h - p) * f, z - 0.04, Math.max(0.1, W - 2 * w), 0.1, 0.36, '#fbf8ef', i);
      },
    ],
    cocoon: [
      (k, x, y, z, W, h, i) => {                           // 100+: a glass tower with round corners that narrows a little, thin bright fins, a lit crown
        const w = Math.min(W, 2.6) / 2 - 0.04, p = 0.65, N = 24, P = (q, g) => { const a = (q / N) * TAU, c = Math.cos(a), s = Math.sin(a); return [x + Math.sign(c) * Math.pow(Math.abs(c), 0.5) * w * g, z + Math.sign(s) * Math.pow(Math.abs(s), 0.5) * 0.49 * g]; }, H = h - p, g = 0.8; podium(k, x, y, z, W, p, '#dfe5e4', i); for (let q = 0; q < N; q++) { const [a, b] = P(q + 1, 1), [c, d] = P(q, 1), [e, f] = P(q, g), [m, n] = P(q + 1, g), u = Math.max(1, Math.round(Math.hypot(a - c, b - d) / 0.17)); k.wall([a, y + p, b], [c, y + p, d], [e, y + h, f], [m, y + h, n], '#86b3c2', i, [0, 0, u / 16, Math.round(H / 0.42) * 2 / 16]); if (q % 2) k.beam([c, y + p, d], [e, y + h, f], 0.035, '#f4f8f8', i); k.solid([m, y + h, n], [e, y + h, f], [x, y + h, z], [x, y + h, z], '#cfd9dc', i); const T = P(q, g * 1.01), U = P(q + 1, g * 1.01); k.glow([U[0], y + h - 0.1, U[1]], [T[0], y + h - 0.1, T[1]], [T[0], y + h + 0.16, T[1]], [U[0], y + h + 0.16, U[1]], '#bfe6ff', i); } k.mast(x, y + h, z, 0.6, i);
      },
    ],
    garden: [
      (k, x, y, z, W, h, i) => {                           // a town square: an eight-sided bandstand, palms, white benches
        k.lawn(x, y, z, 1.06, 1.06, i); path(k, x, y, z, 0.2, 1.06, i, '#e0d8c4'); path(k, x, y, z, 1.06, 0.2, i, '#e0d8c4'); prism(k, x, y, z, 0.1, 0.27, 0.27, 8, '#ece4d2', i, 0.39); for (let q = 0; q < 8; q++) { const a = q * 0.785 + 0.39; k.box(x + Math.cos(a) * 0.23, y + 0.1, z + Math.sin(a) * 0.23, 0.025, 0.28, 0.025, '#ffffff', i); } prism(k, x, y + 0.38, z, 0.2, 0.33, 0.03, 8, '#1f7f62', i, 0.39); k.box(x, y + 0.56, z, 0.03, 0.1, 0.03, '#ffffff', i); for (const a of [-1, 1]) for (const b of [-1, 1]) { coconut(k, x + a * 0.42, y, z + b * 0.42, 1 + k.rnd() * 0.2, i); k.box(x + a * 0.3, y, z + b * 0.36, 0.2, 0.06, 0.1, '#5f9f52', i); k.box(x + a * 0.3, y + 0.06, z + b * 0.36, 0.17, 0.03, 0.07, k.pick(['#e8b13a', '#e58ab0', '#ffffff']), i); }
      },
      (k, x, y, z, W, h, i) => {                           // the neighbourhood basketball court under an arched iron roof
        path(k, x, y, z, 1.06, 1.06, i, '#c9cdc4'); court(k, x, y + 0.01, z + 0.04, 0.96, 0.7, '#3f7fa3', i); const N = 7, p = (q, Z) => [x - Math.cos((q / N) * Math.PI) * 0.52, y + 0.5 + Math.sin((q / N) * Math.PI) * 0.26, Z]; for (let q = 0; q < N; q++) if (q % 3 !== 1) k.solid(p(q, z + 0.42), p(q + 1, z + 0.42), p(q + 1, z - 0.36), p(q, z - 0.36), q % 2 ? '#e6ebe8' : '#9ac0b0', i); for (const Z of [z + 0.42, z - 0.36]) { for (let q = 0; q < N; q++) k.beam(p(q, Z), p(q + 1, Z), 0.02, '#8f9a9a', i); for (const s of [-1, 1]) k.box(x + s * 0.52, y, Z, 0.035, 0.5, 0.035, '#8f9a9a', i); } for (const b of [0, 1]) k.box(x, y, z - 0.43 - b * 0.05, 0.8, 0.06 + b * 0.06, 0.05, '#c9573a', i);
      },
    ],
    pond: [
      (k, x, y, z, W, h, i) => {                           // a round walled garden: a fountain, an old stone wall with niches, dark trees
        k.lawn(x, y, z, 1.1, 1.1, i); path(k, x, y, z, 0.86, 0.86, i, '#ddd3bd'); basin(k, x, y + 0.02, z + 0.06, 0.28, i, 12, 0.34); for (let q = 0; q < 9; q++) { const a = Math.PI + (q / 8) * Math.PI, X = x + Math.cos(a) * 0.48, Z = z + 0.06 + Math.sin(a) * 0.48; k.box(X, y, Z, 0.17, 0.24, 0.12, q % 2 ? '#c9b391' : '#bfa783', i); k.box(X, y + 0.24, Z, 0.17, 0.04, 0.12, '#79a85a', i); } for (const [a, b, H] of [[-0.46, 0.4, 0.8], [0.46, 0.4, 0.9]]) coconut(k, x + a, y, z + b, H, i); for (const q of [-0.36, 0, 0.36]) tree(k, x + q, y, z - 0.48, 0.2, 1.1, 'round', q ? '#4f8a45' : '#5f9f52', i, 0.4); k.bench(x - 0.3, y + 0.02, z + 0.42, i); k.bench(x + 0.24, y + 0.02, z + 0.42, i);
      },
    ],
    tree: [
      null,
      (k, x, y, z, W, h, i) => { k.lawn(x, y, z, 1, 1, i); tree(k, x, y, z, 0.46, 1.05, 'flat', '#5f9f52', i, 0.42); tree(k, x, y + 0.12, z, 0.38, 1, 'flat', '#e2553a', i, 0.44); },   // a fire tree in flower
      (k, x, y, z, W, h, i) => { k.lawn(x, y, z, 1, 1, i); for (const [a, b, H] of [[-0.24, 0.12, 1.15], [0.2, -0.16, 1.4], [0.24, 0.28, 0.95]]) coconut(k, x + a, y, z + b, H, i, a * 0.2); },
    ],
    meadow: [
      (k, x, y, z, W, h, i) => {                           // the park by the bay: a long pool with jets, rows of palms, lawns on both sides
        k.lawn(x, y, z, W + 0.06, 1.1, i); path(k, x, y, z, W + 0.04, 0.5, i, '#e0d8c4'); water(k, x, y + 0.01, z, W * 0.86, 0.22, i); row(x, W * 0.8, 0.45, (X) => { k.box(X, y + 0.05, z, 0.018, 0.2 + k.rnd() * 0.1, 0.018, '#f2fafd', i); }); for (const b of [-0.4, 0.4]) row(x, W, 0.62, (X, w, q) => { if (q % 2) tree(k, X, y, z + b, 0.2, 0.8, 'round', '#5f9f52', i); else coconut(k, X, y, z + b, 1.15 + k.rnd() * 0.2, i); }); for (const q of [-0.3, 0.3]) k.bench(x + q * W, y + 0.02, z + 0.2, i);
      },
    ],
    corner: [
      (k, x, y, z) => { k.lawn(x, y, z, 1.2, 1.2); path(k, x, y, z + 0.08, 0.94, 0.66, undefined, '#d8cfb8'); stall(k, x - 0.18, y, z, '#1f7f62', undefined, 0.46, ['#f0c33c', '#6fae5a', '#f0c33c']); parasol(k, x + 0.24, y, z + 0.12, '#c8352f', undefined, 0.2); parasol(k, x + 0.44, y, z + 0.28, '#2a62a8', undefined, 0.18); coconut(k, x + 0.42, y, z - 0.38, 1.25); coconut(k, x - 0.42, y, z - 0.4, 1); },   // mangoes and bananas
      null,
      (k, x, y, z) => { k.lawn(x, y, z, 1.2, 1.2); banyan(k, x - 0.1, y, z - 0.1, 0.46, 1.25); k.bench(x + 0.32, y, z + 0.32); k.quietTree(x + 0.42, y, z - 0.4, 0.6); },
    ],
  },
  kerb: {                                                  // narra trees and palms, lamps with two globes, strings of little flags as at a town feast
    light: '#ffeccb', skip: [26, 24.8],
    lamp(k, x, y, z) { k.box(x, y, z, 0.08, 0.1, 0.08, '#3f5a52'); k.box(x, y, z, 0.035, 0.78, 0.035, '#3f5a52'); k.box(x, y + 0.72, z, 0.24, 0.025, 0.025, '#3f5a52'); for (const s of [-1, 1]) lit(k, x + s * 0.12, y + 0.74, z, 0.08, 0.09, 0.08, '#fff6e0'); },
    tree: (k, x, y, z, s = 1) => (k.rnd() < 0.35 ? coconut(k, x, y, z, (0.95 + k.rnd() * 0.2) * s) : tree(k, x, y, z, 0.21 * s, 0.98 * s, 'round', k.pick(['#5f9f52', '#4f8a45', '#a9b84a']), undefined, 0.42)),
    side(k, x, y, a, b) { const n = 3, at = (q) => a + ((b - a) * q) / n, C = ['#d9382f', '#f0b429', '#2a62a8', '#1f8f66', '#ffffff']; for (let q = 0; q <= n; q++) k.box(x, y, at(q), 0.03, 0.9, 0.03, '#a7aaa6'); for (let q = 0; q < n; q++) { const f = (t) => [x, y + 0.88 - Math.sin(t * Math.PI) * 0.12, at(q) + (at(q + 1) - at(q)) * t]; for (let e = 0; e < 4; e++) k.beam(f(e / 4), f((e + 1) / 4), 0.01, '#ffffff'); for (let e = 0; e < 7; e++) { const P = f((e + 0.5) / 7); k.solid([x, P[1], P[2] - 0.045], [x, P[1], P[2] + 0.045], [x, P[1] - 0.1, P[2]], [x, P[1] - 0.1, P[2]], C[(e + q) % 5]); } } },
    quay: [(k, x, y, z) => { coconut(k, x - 0.25, y, z, 1.5); coconut(k, x + 0.3, y, z, 1.25); }, (k, x, y, z) => { k.bench(x - 0.2, y, z); parasol(k, x + 0.32, y, z, '#1f7f62', undefined, 0.22); }, (k, x, y, z) => { k.bench(x + 0.2, y, z); k.flowers(x - 0.3, y, z, 0.4, 0.3); }],
  },
  block: { size: [-36, 55.5, -32, 34], land: ['left'] },
  tells: {     // what each model and its other versions are, for the person who walks past
    tree: ['Narra tree', null, 'A fire tree in flower'],
    meadow: [null, 'The park by the bay|A long pool with jets, rows of palms, lawns on both sides'],
    house: ['Bahay na bato|Stone below, an overhanging timber floor with sliding shell windows above', 'A wooden chalet of the 1920s|One raised floor, a porch with crossed rails, a low iron roof', 'A two storey city house|A small store with a barred window, a gate, laundry and pots on the roof deck'],
    garden: [null, 'A town square|An eight-sided bandstand, palms, white benches', 'The neighbourhood basketball court under an arched iron roof'],
    shop: ['Escolta shop|An art deco shop house of the Escolta: cut corner, upright mouldings and a stepped top', 'A neighbourhood cinema of the 1930s|Stepped front, long fins, a glowing canopy', 'A canteen with rooms above|An open front with pots on the counter, balconies with washing'],
    pond: [null, 'A round walled garden|A fountain, an old stone wall with niches, dark trees'],
    office: ['Concrete office|Tropical concrete of the 1970s: deep floor bands that shade the glass, solid stair towers at the sides', 'A public office of the American years|Tall white columns on a stone foot, a flat cornice', 'An office of the new district|Glass with coloured panels in no order, trees on a cut corner'],
    round: ['Curved glass office|An office tower of curved glass; one side leans in as it rises and the roof is cut at a slant', 'Flats of the 1990s|Cream walls, blue rails, a tower of stairs with a green cap'],
    twin: ['Condo twins|Condominium towers on a car park, with a pool deck and a balcony for every flat', 'Two slim towers with gardens that climb up in steps|Over a street of shops'],
    cocoon: ['Petal balconies|Three wings around a core, deep white balconies that turn a little and grow slimmer with height', 'A glass tower with round corners that narrows a little|Thin bright fins, a lit crown'],
    sky: ['Makati bank tower|A bank tower of the 1990s, pink granite shoulders stepping back from a curved blue glass front, with a lit crown'],
  },
  secrets: [   // stories about the city, for the person who walks there
    { kind: 'plaque', sign: 'Fort Santiago', title: 'The last steps of Rizal', text: 'José Rizal, the writer who wanted freedom for his country, was a prisoner here in 1896. Bronze footprints in the ground follow his last walk, from his cell to the place where he died.', link: 'https://en.wikipedia.org/wiki/Fort_Santiago' },
    { kind: 'plaque', sign: 'Last poem', title: 'Hidden in a stove', text: 'On the evening before his death, Rizal gave his family a small stove. Inside was his last poem, his goodbye to his country.', link: 'https://en.wikipedia.org/wiki/Mi_%C3%BAltimo_adi%C3%B3s' },
    { kind: 'gem', sign: 'Rizal Monument', title: 'Never alone', text: 'José Rizal lies under this monument from 1913. Marines guard him all the time, and they change every day in a small ceremony.', link: 'https://en.wikipedia.org/wiki/Rizal_Monument' },
    { kind: 'gem', sign: 'Binondo', title: 'The oldest Chinatown', text: 'Binondo was founded in 1594 for Chinese people who had become Catholic. It is called the oldest Chinatown in the world.', link: 'https://en.wikipedia.org/wiki/Binondo' },
    { kind: 'gem', sign: 'Jeepney', title: 'From war to wonder', text: 'After the Second World War many American army jeeps were left behind. People gave them a roof, long benches, bright colours and chrome, and the jeepney was born.', link: 'https://en.wikipedia.org/wiki/Jeepney' },
    { kind: 'shop', sign: 'Halo-halo', title: 'All mixed together', text: 'Ice, milk, beans, fruit and purple yam in one tall glass. Halo-halo means mixed together, and the idea goes back to the shaved ice of Japan.', link: 'https://en.wikipedia.org/wiki/Halo-halo' },
    { kind: 'plaque', sign: 'Galleon', title: 'Silk for silver', text: 'From 1565 to 1815 great ships sailed between Manila and Acapulco in Mexico. They took silk, porcelain and spices one way, and brought silver back.', link: 'https://en.wikipedia.org/wiki/Manila_galleon' },
    { kind: 'plaque', sign: 'San Agustin', title: 'The church that stayed', text: 'San Agustin, finished in 1607, is the oldest stone church in the country. It survived many earthquakes. In 1945 it was the only one of the seven churches in the old town still standing.', link: 'https://en.wikipedia.org/wiki/San_Agustin_Church_(Manila)' },
    { kind: 'gem', sign: 'People Power', title: 'Four days in February', text: 'In February 1986 more than two million people filled the avenue EDSA. They had no weapons. After four days the dictator Ferdinand Marcos left the country.', link: 'https://en.wikipedia.org/wiki/People_Power_Revolution' },
    { kind: 'lantern', sign: 'Black Nazarene', title: 'A river of people', text: 'Every 9 January the dark statue of Christ is moved through the streets of Quiapo. Millions come, and many walk barefoot.', link: 'https://en.wikipedia.org/wiki/Feast_of_the_Black_Nazarene' },
    { kind: 'shop', sign: 'Adobo', title: 'Vinegar against the heat', text: 'Meat cooked with vinegar and salt stays good in a hot country. Adobo is probably older than the Spanish name it got, and many call it the national dish.', link: 'https://en.wikipedia.org/wiki/Adobo_(Filipino_cuisine)' },
    { kind: 'plaque', sign: 'Maynilà', title: 'Named after a plant', text: 'The name comes from Maynilà, the place where many indigo or nilad plants grow. Today few cities in the world have so many people living so close together.', link: 'https://en.wikipedia.org/wiki/Manila' },
  ],
  places: [{ name: 'Manila Cathedral', is: 'First built in 1571, the church of today is from 1958', at: [-26.3, 7.4, 3.5], find: 'Manila Cathedral, Intramuros' }, { name: 'City Hall clock tower', is: 'The largest clock tower in the Philippines, from 1941', at: [-27.8, 17.5, -7.6], find: 'Manila City Hall Clock Tower' }, { name: 'Rizal Monument', is: 'José Rizal lies here, the writer who wanted freedom for his country', at: [27.4, 11.7, -6.4] }, { name: 'Fort Santiago', is: 'The old fort, José Rizal was a prisoner here in 1896', at: [28, 6.1, 4.4] }, { name: 'Jones Bridge', is: 'Bridge over the Pasig from 1921, destroyed in the war and built again', at: [35, 3.8, 19.5] }, { name: 'Binondo Arch', is: 'The gate to Binondo, called the oldest Chinatown in the world', at: [44, 4.9, 25.3], find: 'Filipino-Chinese Friendship Arch, Binondo, Manila' }],   // each gets a small pin that opens Google Maps
  landmarks(kit) {
    const { THREE, add, slab, std, box, block, beam, beacon, solid, glow, canvas, scene, parkMat, landMat, waterMat, onMode } = kit;
    add(slab(8.6, 27, 3, 0.05), parkMat, -27.8, 0, 0); add(slab(8.4, 13, 3, 0.05), parkMat, 27.6, 0, -9.5); add(slab(15, 11, 5, 1.1), parkMat, 47, -1.2, 27);
    const bronze = '#5e4a38', disc = (r, x, y, z, c, turn = 0, e = 0) => { const g = new THREE.CylinderGeometry(r, r, 0.05, 28).rotateX(Math.PI / 2).rotateY(turn), m = std({ color: c, emissive: c, emissiveIntensity: e }); add(g, m, x, y, z); return m; };

    // Manila Cathedral: three portals, a round window over the door, a bell tower beside the front and a green dome behind
    { const X = -26.3, F = 8.3, S = '#e9dcc0', L = '#f8f0de', D = '#5a3c2c', R = '#a9553c', K = '#4a4a52';
      add(slab(7.6, 4, 0.6, 0.06), landMat, X - 0.4, 0.03, F + 1.4);
      for (const s of [-1, 1]) { box(X + s * 1.75, 0.05, F - 5.6, 1.1, 2.5, 10.6, S); solid([X + s * 1.2, 3.1, F - 10.9], [X + s * 1.2, 3.1, F - 0.3], [X + s * 2.35, 2.55, F - 0.3], [X + s * 2.35, 2.55, F - 10.9], R); for (let k = 0; k < 8; k++) { box(X + s * 2.32, 0.05, F - 1 - k * 1.25, 0.12, 2.3, 0.18, L); if (s > 0) arch(kit, X + 2.31, 0.9, F - 1.6 - k * 1.25, 0.4, 1.1, K, -1, 1); } }
      box(X, 0.05, F - 5.6, 2.5, 4, 10.6, S); solid([X - 1.35, 4.05, F - 0.2], [X - 1.35, 4.05, F - 10.9], [X, 4.95, F - 10.9], [X, 4.95, F - 0.2], R); solid([X + 1.35, 4.05, F - 10.9], [X + 1.35, 4.05, F - 0.2], [X, 4.95, F - 0.2], [X, 4.95, F - 10.9], R);
      for (let k = 0; k < 6; k++) arch(kit, X + 1.27, 3.15, F - 1.4 - k * 1.1, 0.34, 0.7, K, -1, 1);
      // transept and dome
      const Z = F - 7.4; box(X, 0.05, Z, 5.4, 4, 2.5, S); solid([X - 2.7, 4.05, Z + 1.35], [X + 2.7, 4.05, Z + 1.35], [X + 2.7, 4.95, Z], [X - 2.7, 4.95, Z], R); solid([X + 2.7, 4.05, Z - 1.35], [X - 2.7, 4.05, Z - 1.35], [X - 2.7, 4.95, Z], [X + 2.7, 4.95, Z], R); solid([X + 2.7, 4.05, Z + 1.25], [X + 2.7, 4.05, Z - 1.25], [X + 2.7, 4.95, Z], [X + 2.7, 4.95, Z], S); arch(kit, X + 2.72, 1.6, Z, 0.7, 1.9, K, -1, 1);
      box(X, 4, Z, 2.9, 0.7, 2.7, S); prism(kit, X, 4.7, Z, 1.25, 1.36, 1.36, 16, L); for (let k = 0; k < 16; k++) { const a = ((k + 0.5) / 16) * TAU; box(X + Math.cos(a) * 1.33, 4.95, Z + Math.sin(a) * 1.33, 0.17, 0.75, 0.17, K); } prism(kit, X, 5.95, Z, 0.14, 1.52, 1.52, 16, S); dome(kit, X, 6.09, Z, 1.42, 1.5, 16, '#6fa590', -1, 0, '#7db49e'); prism(kit, X, 7.5, Z, 0.55, 0.26, 0.26, 8, L); dome(kit, X, 8.05, Z, 0.3, 0.3, 8, '#6fa590'); box(X, 8.35, Z, 0.07, 0.75, 0.07, '#e0b04a'); box(X, 8.75, Z, 0.4, 0.07, 0.07, '#e0b04a');
      // the front
      box(X, 0.05, F - 0.35, 2.9, 4.4, 0.7, L); solid([X - 1.55, 4.45, F], [X + 1.55, 4.45, F], [X, 5.6, F], [X, 5.6, F], L); solid([X - 1.55, 4.45, F], [X - 1.55, 4.45, F - 0.7], [X, 5.6, F - 0.7], [X, 5.6, F], S); solid([X + 1.55, 4.45, F - 0.7], [X + 1.55, 4.45, F], [X, 5.6, F], [X, 5.6, F - 0.7], S); beam([X - 1.6, 4.42, F], [X, 5.62, F], 0.12, S); beam([X + 1.6, 4.42, F], [X, 5.62, F], 0.12, S);
      for (const s of [-1, 1]) { box(X + s * 1.9, 0.05, F - 0.4, 1.0, 3.1, 0.6, L); solid([X + s * 1.4, 3.15, F - 0.1], [X + s * 2.45, 3.15, F - 0.1], [X + s * 1.4, 3.75, F - 0.1], [X + s * 1.4, 3.75, F - 0.1], L); box(X + s * 1.38, 0.05, F + 0.02, 0.16, 4.5, 0.14, S); box(X + s * 2.36, 0.05, F - 0.08, 0.14, 3.2, 0.12, S);
        arch(kit, X + s * 1.88, 0.05, F - 0.08, 0.64, 1.5, S); arch(kit, X + s * 1.88, 0.05, F - 0.06, 0.44, 1.32, D); disc(0.26, X + s * 1.88, 2.4, F - 0.1, S); disc(0.18, X + s * 1.88, 2.4, F - 0.08, '#4b6f96', 0, 0.2);
        for (const q of [0.86]) { box(X + s * q, 1.0, F + 0.05, 0.24, 0.1, 0.16, S); box(X + s * q, 1.1, F + 0.05, 0.13, 0.5, 0.1, '#d6c6a4'); } }
      arch(kit, X, 0.05, F + 0.02, 1.3, 2.25, S); arch(kit, X, 0.05, F + 0.04, 1.06, 2.08, '#d8c49c'); arch(kit, X, 0.05, F + 0.06, 0.82, 1.9, D); box(X, 0.05, F + 0.07, 0.04, 1.45, 0.02, '#c08f4a'); box(X, 2.48, F, 2.76, 0.1, 0.14, S);
      disc(0.72, X, 3.45, F + 0.02, S); const rose = disc(0.6, X, 3.45, F + 0.04, '#4b6f96', 0, 0.2); for (let k = 0; k < 8; k++) { const a = (k / 8) * TAU; beam([X, 3.45, F + 0.08], [X + Math.cos(a) * 0.6, 3.45 + Math.sin(a) * 0.6, F + 0.08], 0.05, L); } onMode((mode) => (rose.emissiveIntensity = mode === 'night' ? 1.1 : 0.2));
      for (const s of [-1, 0, 1]) box(X + s * 0.95, 4.42, F + 0.03, 0.1, 0.02, 0.06, S); box(X, 5.55, F - 0.1, 0.08, 0.8, 0.08, '#e0b04a'); box(X, 6, F - 0.1, 0.42, 0.08, 0.08, '#e0b04a');
      // bell tower
      const tx = X - 3.35, tz = F - 1.4; [[1.5, 0.05, 3], [1.42, 3.05, 2.1], [1.34, 5.15, 2.1], [1.2, 7.25, 1.6]].forEach(([w, y, h], k) => { box(tx, y, tz, w, h, w, S); box(tx, y + h - 0.12, tz, w + 0.16, 0.14, w + 0.16, L); for (const s of [-1, 1]) box(tx + s * (w / 2 - 0.08), y, tz + w / 2, 0.16, h, 0.06, L); const n = k === 0 ? [0] : [-0.25, 0.25]; for (const o of n) { arch(kit, tx + o, y + h * 0.22, tz + w / 2 + 0.02, k ? 0.32 : 0.4, h * 0.58, K, -1, 0); arch(kit, tx + w / 2 + 0.02, y + h * 0.22, tz + o, k ? 0.32 : 0.4, h * 0.58, K, -1, 1); } });
      prism(kit, tx, 8.85, tz, 0.4, 0.56, 0.56, 8, L); dome(kit, tx, 9.25, tz, 0.56, 0.6, 8, '#6fa590'); box(tx, 9.8, tz, 0.06, 0.65, 0.06, '#e0b04a'); box(tx, 10.15, tz, 0.3, 0.06, 0.06, '#e0b04a'); }

    // City Hall clock tower: a tall six-sided tower with red clock faces and a lit lantern below the dome
    { const X = -27.8, Z = -7.6, C = '#eadfc6', L = '#fbf5e6', A = '#c9973f', turn = Math.PI / 6 + 0.12, face = (k) => ((k + 0.5) / 6) * TAU + turn;
      block(X, 0.05, Z - 0.6, 7.6, 2.5, 4.4, C, -1); box(X, 2.55, Z - 0.6, 7.8, 0.16, 4.6, L); box(X, 0.05, Z + 1.75, 3, 2.9, 0.5, L); for (const q of [-1.2, -0.4, 0.4, 1.2]) box(X + q, 0.35, Z + 2.05, 0.2, 2.2, 0.16, '#fffdf4'); solid([X - 1.6, 2.95, Z + 2.1], [X + 1.6, 2.95, Z + 2.1], [X, 3.6, Z + 2.1], [X, 3.6, Z + 2.1], L);
      const ribs = (r, y, h, c, t) => { for (let k = 0; k < 6; k++) { const a = (k / 6) * TAU + turn; box(X + Math.cos(a) * r, y, Z + Math.sin(a) * r, t, h, t, c); } };
      prism(kit, X, 2.6, Z, 1.2, 1.75, 1.75, 6, C, -1, turn); prism(kit, X, 3.8, Z, 0.16, 1.85, 1.85, 6, L, -1, turn); prism(kit, X, 3.96, Z, 5.6, 1.42, 1.36, 6, C, -1, turn); ribs(1.42, 3.96, 5.6, L, 0.26);
      for (let k = 0; k < 6; k++) { const a = face(k), c = Math.cos(a), s = Math.sin(a), r = 1.24, P = (u, y) => [X + c * r - s * u, y, Z + s * r + c * u]; for (let f = 0; f < 5; f++) kit.glow(P(0.2, 4.4 + f), P(-0.2, 4.4 + f), P(-0.2, 5.05 + f), P(0.2, 5.05 + f), '#7f97a2'); }
      prism(kit, X, 9.56, Z, 0.18, 1.62, 1.62, 6, A, -1, turn); prism(kit, X, 9.74, Z, 2.2, 1.5, 1.5, 6, L, -1, turn); prism(kit, X, 11.94, Z, 0.2, 1.7, 1.7, 6, A, -1, turn);
      const lit = []; for (const k of [0, 1, 2, 3, 4, 5]) { const a = face(k), front = Math.sin(a) > 0.2; if (!front) continue; const r = 1.33, c = Math.cos(a), s = Math.sin(a), q = Math.PI / 2 - a, P = (u, v, o) => [X + c * (r + o) + s * u, 10.84 + v, Z + s * (r + o) - c * u]; disc(0.88, ...P(0, 0, 0), A, q); lit.push(disc(0.78, ...P(0, 0, 0.03), '#c22f2a', q)); for (let m = 0; m < 12; m++) { const t = (m / 12) * TAU; beam(P(Math.sin(t) * 0.58, Math.cos(t) * 0.58, 0.08), P(Math.sin(t) * 0.72, Math.cos(t) * 0.72, 0.08), 0.06, '#fff3d0'); } beam(P(0, 0, 0.09), P(0.32, 0.26, 0.09), 0.09, '#fff3d0'); beam(P(0, 0, 0.09), P(-0.3, 0.52, 0.09), 0.07, '#fff3d0'); }
      onMode((mode) => lit.forEach((m) => (m.emissiveIntensity = mode === 'night' ? 0.75 : 0)));
      prism(kit, X, 12.14, Z, 0.3, 1.3, 1.3, 6, C, -1, turn); for (let k = 0; k < 6; k++) { const p = (j, y) => { const a = (j / 6) * TAU + turn; return [X + Math.cos(a) * 0.8, y, Z + Math.sin(a) * 0.8]; }; glow(p(k + 1, 12.44), p(k, 12.44), p(k, 14), p(k + 1, 14), '#f3d79a'); } ribs(1.05, 12.44, 1.6, L, 0.2); prism(kit, X, 14, Z, 0.2, 1.3, 1.3, 6, L, -1, turn); dome(kit, X, 14.2, Z, 1.15, 1.35, 12, '#b4523c', -1, 0, '#bd5b43'); prism(kit, X, 15.5, Z, 0.5, 0.2, 0.2, 8, L); prism(kit, X, 16, Z, 1.2, 0.1, 0.02, 6, A); beacon(X, 17.3, Z); }

    // Rizal Monument: granite obelisk with three stars, bronze figures at its foot, and the great flag of Rizal Park
    { const X = 27.4, Z = -6.4, G = '#d5cfc4', M = '#e9e4d8'; add(new THREE.CylinderGeometry(3.7, 3.7, 0.12, 40), landMat, X, 0.08, Z); [[3, 0.3], [2.5, 0.3], [2, 0.35]].forEach(([r, h], k) => prism(kit, X, 0.12 + k * 0.3, Z, h, r, r, 8, k % 2 ? M : G, -1, Math.PI / 8));
      box(X, 1.05, Z, 1.8, 1.5, 1.8, M); box(X, 2.5, Z, 2, 0.16, 2, G); box(X, 2.66, Z, 1.35, 0.9, 1.35, M); const o = (y, r) => [[-r, r], [r, r], [r, -r], [-r, -r]].map(([a, b]) => [X + a, y, Z + b]), A = o(3.56, 0.56), B = o(10.6, 0.36); for (let k = 0; k < 4; k++) { const e = (k + 1) % 4; solid(A[k], A[e], B[e], B[k], G); solid(B[k], B[e], [X, 11.4, Z], [X, 11.4, Z], M); }
      const star = (x, y, z, r) => { for (let k = 0; k < 5; k++) { const p = (j, q) => { const a = (j / 10) * TAU; return [x + Math.sin(a) * q, y + Math.cos(a) * q, z]; }; solid(p(2 * k - 1, r * 0.42), p(2 * k, r), p(2 * k + 1, r * 0.42), [x, y, z + 0.06], '#f0b429'); } }; star(X, 9.9, Z + 0.42, 0.27); star(X - 0.2, 9.35, Z + 0.44, 0.24); star(X + 0.2, 9.35, Z + 0.44, 0.24);
      const ball = (x, y, z, r) => { const g = new THREE.SphereGeometry(r, 12, 10); add(g, std({ color: bronze, emissive: '#3a1f22', emissiveIntensity: 0.3 }), x, y, z).castShadow = true; };
      const man = (x, y, z, s, turn = 0) => {                 // standing in a long overcoat, one hand holding a book
        for (const e of [-1, 1]) { beam([x + e * 0.09 * s, y, z], [x + e * 0.08 * s, y + 0.5 * s, z], 0.13 * s, bronze); beam([x + e * 0.21 * s, y + 1.16 * s, z], [x + e * 0.27 * s, y + 0.85 * s, z + 0.03 * s], 0.11 * s, bronze); }
        prism(kit, x, y + 0.22 * s, z, 0.6 * s, 0.23 * s, 0.15 * s, 8, bronze, -1, turn); prism(kit, x, y + 0.8 * s, z, 0.42 * s, 0.15 * s, 0.2 * s, 8, bronze, -1, turn); prism(kit, x, y + 1.2 * s, z, 0.08 * s, 0.2 * s, 0.07 * s, 8, bronze); beam([x + 0.27 * s, y + 0.85 * s, z + 0.03 * s], [x + 0.08 * s, y + 0.95 * s, z + 0.2 * s], 0.1 * s, bronze); ball(x, y + 1.42 * s, z, 0.13 * s); };
      const sitter = (x, y, z, s, e) => { box(x - e * 0.1 * s, y, z, 0.4 * s, 0.32 * s, 0.4 * s, G); beam([x - e * 0.1 * s, y + 0.38 * s, z], [x + e * 0.3 * s, y + 0.38 * s, z], 0.24 * s, bronze); beam([x + e * 0.3 * s, y + 0.4 * s, z], [x + e * 0.33 * s, y, z], 0.18 * s, bronze); prism(kit, x - e * 0.08 * s, y + 0.34 * s, z, 0.5 * s, 0.17 * s, 0.13 * s, 8, bronze); beam([x - e * 0.05 * s, y + 0.76 * s, z + 0.12 * s], [x + e * 0.25 * s, y + 0.55 * s, z + 0.08 * s], 0.09 * s, bronze); ball(x - e * 0.05 * s, y + 0.97 * s, z, 0.12 * s); };
      box(X, 2.66, Z + 0.85, 0.8, 0.2, 0.5, G); man(X, 2.86, Z + 0.88, 1.2); box(X + 0.1, 3.95, Z + 1.14, 0.2, 0.25, 0.06, '#8a6f4e'); for (const s of [-1, 1]) { sitter(X + s * 1.22, 1.05, Z + 0.4, 1.15, s); sitter(X + s * 1.2, 1.05, Z - 0.3, 0.8, s); } box(X, 1.35, Z + 0.92, 0.9, 0.6, 0.05, '#8a6f4e');
      for (let k = 0; k < 20; k++) { const a = (k / 20) * TAU, q = ((k + 1) / 20) * TAU, p = (t, y) => [X + Math.cos(t) * 3.45, y, Z + Math.sin(t) * 3.45]; if (k === 4 || k === 5) continue; beam(p(a, 0.15), p(a, 0.6), 0.12, M); beam(p(a, 0.5), p(q, 0.5), 0.05, bronze); }
      const px = X + 1.2, pz = Z - 5, H = 21, w = 7, h = 3.5; prism(kit, px, 0.05, pz, 0.6, 1, 0.8, 8, M); prism(kit, px, 0.6, pz, H - 0.6, 0.19, 0.09, 10, '#eef1f2'); prism(kit, px, H, pz, 0.3, 0.17, 0.05, 8, '#f0b429'); beacon(px, H + 0.5, pz);
      const cloth = canvas(1024, 512, (g) => { g.fillStyle = '#0038a8'; g.fillRect(0, 0, 1024, 256); g.fillStyle = '#ce1126'; g.fillRect(0, 256, 1024, 256); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(0, 0); g.lineTo(443, 256); g.lineTo(0, 512); g.fill(); g.fillStyle = '#fcd116';
        const S = (x, y, r, t) => { g.beginPath(); for (let k = 0; k < 10; k++) { const a = (k / 10) * TAU + t, q = k % 2 ? r * 0.4 : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.fill(); }; S(48, 84, 34, Math.PI / 4); S(48, 428, 34, -Math.PI / 4); S(378, 256, 34, 0);
        g.beginPath(); g.arc(150, 256, 46, 0, TAU); g.fill(); for (let k = 0; k < 8; k++) { g.save(); g.translate(150, 256); g.rotate((k / 8) * TAU); for (const t of [-0.17, 0, 0.17]) { g.save(); g.rotate(t); g.beginPath(); g.moveTo(52, -7); g.lineTo(t ? 88 : 100, 0); g.lineTo(52, 7); g.fill(); g.restore(); } g.restore(); } });
      const fg = new THREE.PlaneGeometry(w, h, 28, 4), fp = fg.attributes.position; for (let k = 0; k < fp.count; k++) { const u = (fp.getX(k) + w / 2) / w, v = fp.getY(k); fp.setXYZ(k, -u * w * 0.97 - 0.1, v - u * u * 0.7 + Math.sin(u * 7) * 0.12, Math.sin(u * 9 + v * 0.3) * 0.42 * Math.pow(u, 0.6)); } fg.computeVertexNormals();
      const fm = std({ map: cloth, side: THREE.DoubleSide, emissive: '#fff', emissiveMap: cloth }), flag = add(fg, fm, px, H - h / 2 - 0.3, pz); flag.castShadow = true; onMode((mode, c) => (fm.emissiveIntensity = c.flag + 0.12)); }

    // Fort Santiago: the old gate of volcanic stone behind its moat
    { const X = 28, Z = 4.4, S = '#b89c78', D = '#9c8060', L = '#cdb491', K = '#3a2c24'; add(slab(8.2, 10, 1.5, 0.05), parkMat, X, 0, 6.6); add(slab(7.8, 2.2, 0.5, 0.05), waterMat, X, 0.03, Z + 2.9);
      box(X, 0.05, Z, 8, 2.7, 1.5, S); box(X, 2.5, Z, 8.15, 0.14, 1.65, L); for (let k = 0; k < 11; k++) { const x = X - 3.75 + k * 0.75; if (Math.abs(x - X) > 1.7) box(x, 2.64, Z + 0.55, 0.44, 0.36, 0.4, S); } for (const s of [-1, 1]) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) if ((r + k) % 2) box(X + s * (2.1 + k * 0.52), 0.35 + r * 0.52, Z + 0.76, 0.42, 0.22, 0.02, k % 2 ? D : L);
      for (const s of [-1, 1]) { prism(kit, X + s * 3.85, 0.05, Z + 0.5, 3, 0.62, 0.5, 8, S); prism(kit, X + s * 3.85, 3.05, Z + 0.5, 0.75, 0.5, 0.45, 8, L); dome(kit, X + s * 3.85, 3.8, Z + 0.5, 0.52, 0.5, 8, D); }
      box(X, 0.05, Z + 0.12, 3.1, 4.4, 1.6, L); box(X, 2.62, Z + 0.16, 3.4, 0.16, 1.75, D); box(X, 4.4, Z + 0.16, 3.3, 0.16, 1.75, D); solid([X - 1.65, 4.56, Z + 0.95], [X + 1.65, 4.56, Z + 0.95], [X, 5.5, Z + 0.95], [X, 5.5, Z + 0.95], L); solid([X - 1.65, 4.56, Z - 0.6], [X - 1.65, 4.56, Z + 0.95], [X, 5.5, Z + 0.95], [X, 5.5, Z - 0.6], S); solid([X + 1.65, 4.56, Z + 0.95], [X + 1.65, 4.56, Z - 0.6], [X, 5.5, Z - 0.6], [X, 5.5, Z + 0.95], S);
      const f = Z + 0.93; arch(kit, X, 0.05, f + 0.02, 1.5, 2.3, D); arch(kit, X, 0.05, f + 0.04, 1.2, 2.1, K); for (const s of [-1, 1]) for (const q of [1.02, 1.38]) { box(X + s * q, 0.05, f + 0.06, 0.2, 2.5, 0.16, '#dcc6a4'); box(X + s * q, 2.78, f + 0.06, 0.16, 1.6, 0.12, '#dcc6a4'); }
      box(X, 2.86, f, 1.62, 1.44, 0.06, D); const relief = canvas(256, 220, (g) => {   // a rider with a raised sword on a rearing horse, carved in wood
        g.fillStyle = '#6b4630'; g.fillRect(0, 0, 256, 220); g.strokeStyle = g.fillStyle = '#c4955f'; g.lineCap = g.lineJoin = 'round'; const l = (w, ...p) => { g.lineWidth = w; g.beginPath(); p.forEach((q) => g.lineTo(...q)); g.stroke(); };
        l(40, [96, 132], [146, 106]); l(24, [152, 98], [178, 62]); l(17, [178, 58], [202, 72]); l(12, [84, 146], [72, 172], [84, 200]); l(12, [104, 148], [100, 176], [112, 200]); l(10, [160, 118], [190, 116], [186, 138]); l(10, [156, 126], [180, 138], [170, 156]); l(9, [80, 124], [54, 132], [46, 168]); l(18, [122, 96], [126, 62]); l(11, [124, 98], [146, 128]); l(8, [128, 66], [98, 44]); l(5, [98, 44], [64, 18]); g.beginPath(); g.arc(128, 42, 11, 0, TAU); g.fill(); }); add(new THREE.PlaneGeometry(1.5, 1.3), std({ map: relief }), X, 3.58, f + 0.05);
      prism(kit, X, 5.4, Z + 0.7, 0.4, 0.2, 0.26, 8, '#e0b04a'); box(X, 0.06, Z + 2.6, 1.3, 0.16, 3.8, L); for (const s of [-1, 1]) for (const e of [1.4, 4.4]) { box(X + s * 0.75, 0.05, Z + e, 0.24, 0.85, 0.24, S); prism(kit, X + s * 0.75, 0.9, Z + e, 0.2, 0.13, 0.13, 8, L); } }

    // Jones Bridge with its arches, lamps and mother statues, leading to the Chinatown arch of Binondo
    { const A = new THREE.Vector3(26.6, 0, 14.3), B = new THREE.Vector3(43.4, 0, 24.8), q = B.clone().sub(A).normalize(), at = (t, y, s = 0) => { const p = A.clone().lerp(B, t); return [p.x - q.z * s, y, p.z + q.x * s]; }, C = '#efe6d2', E = '#fbf6ea', deck = (t) => 0.75 + 0.75 * Math.sin(Math.PI * t), N = 48, bulb = [];
      const low = (t) => { const k = (t * 3) % 1; return -1.2 + (deck(t) + 0.75) * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(k * 2 - 1) / 0.86, 2.4)), 0.5); };
      for (let i = 0; i < N; i++) { const t = i / N, u = (i + 1) / N; for (const s of [-1, 1]) { solid(at(t, low(t + 1e-6), s), at(u, low(u - 1e-6), s), at(u, deck(u) + 0.1, s), at(t, deck(t) + 0.1, s), C); beam(at(t, deck(t) + 0.45, s), at(u, deck(u) + 0.45, s), 0.1, E); beam(at(t, deck(t), s), at(t, deck(t) + 0.45, s), 0.08, E); } solid(at(t, deck(t), 1), at(u, deck(u), 1), at(u, deck(u), -1), at(t, deck(t), -1), '#8b9095'); solid(at(t, low(t + 1e-6), 1), at(u, low(u - 1e-6), 1), at(u, low(u - 1e-6), -1), at(t, low(t + 1e-6), -1), '#cdbf9f'); }
      for (const t of [1 / 3, 2 / 3]) for (const s of [-1.1, 1.1]) prism(kit, ...at(t, -1.2, s), deck(t) + 1.7, 0.34, 0.28, 8, E);
      for (const t of [0.12, 0.33, 0.5, 0.67, 0.88]) for (const s of [-1, 1]) { const y = deck(t) + 0.4; beam(at(t, y, s), at(t, y + 1.3, s), 0.09, '#3f5a52'); bulb.push(at(t, y + 1.42, s)); }
      for (const t of [0.02, 0.98]) for (const s of [-1.25, 1.25]) { const p = at(t, 0, s); box(p[0], -0.1, p[2], 0.75, 1.7, 0.75, E); prism(kit, p[0], 1.6, p[2], 0.75, 0.34, 0.18, 8, '#d9cdb4'); prism(kit, p[0], 2.35, p[2], 0.25, 0.12, 0.1, 8, '#d9cdb4'); }
      const lamp = std({ color: '#fff4d6', emissive: '#ffcf7a' }), globes = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.17, 1), lamp, bulb.length), m = new THREE.Matrix4(); bulb.forEach((p, i) => globes.setMatrixAt(i, m.makeTranslation(...p))); globes.frustumCulled = false; scene.add(globes); onMode((mode) => (lamp.emissiveIntensity = mode === 'night' ? 1.3 : 0));
      const T = (t, y, s) => at(t, y, s), R = '#c8322c', V = '#2f8f6b', Y = '#f0b429', o = 1.11; for (const s of [-2, -1, 1, 2]) prism(kit, ...T(o, -0.1, s), Math.abs(s) > 1 ? 2.9 : 3.8, 0.17, 0.17, 10, R);
      const roof = (s0, s1, y, h) => { for (const e of [-1, 1]) { const p = (s, Y0, k) => { const v = at(o, Y0, s); return [v[0] + q.x * k * e, Y0, v[2] + q.z * k * e]; }; solid(p(s0, y, 0.75), p(s1, y, 0.75), p(s1 - 0.3, y + h, 0), p(s0 + 0.3, y + h, 0), V); beam(p(s0, y, 0.75), p(s1, y, 0.75), 0.1, Y); } beam(at(o, y + h, s0 + 0.2), at(o, y + h, s1 - 0.2), 0.14, Y); for (const s of [s0, s1]) beam(at(o, y, s), at(o, y + 0.35, s + Math.sign(s - (s0 + s1) / 2) * 0.35), 0.12, Y); };
      beam(at(o, 2.6, -2.1), at(o, 2.6, 2.1), 0.32, '#2a62a8'); beam(at(o, 3.4, -1.1), at(o, 3.4, 1.1), 0.5, R); beam(at(o, 3.4, -0.7), at(o, 3.4, 0.7), 0.56, Y); roof(-1.4, 1.4, 3.85, 0.7); roof(-2.7, -1.15, 2.85, 0.5); roof(1.15, 2.7, 2.85, 0.5); }

    // Manila Bay: outrigger boats and small sails behind the city, and the palms of the bay walk
    for (const [x, z, s, c, sail] of [[-19, -27, 1.5, '#e8f0f2', 0], [-6, -36, 1.4, '#f0b429', 1], [9, -28, 1.6, '#3fa0c8', 0], [17, -42, 1.7, '#d9483b', 1], [-34, -40, 1.8, '#f4f1e6', 1], [34, -34, 1.5, '#f0b429', 0]]) {
      kit.sail(x > 0 ? [[-64, z], [64, z - 3]] : [[64, z - 2], [-64, z]], sail ? 1.4 : 0.9, () => { const y = -1.15, P = (u, v, w) => [u * s, y + v * s, w * s]; for (const e of [-1, 1]) { solid(P(-1.5, 0.45, 0), P(-0.9, 0, 0.1 * e), P(0.9, 0, 0.1 * e), P(1.6, 0.55, 0), c); solid(P(-1.5, 0.45, 0), P(-0.8, 0.32, 0.24 * e), P(0.8, 0.32, 0.24 * e), P(1.6, 0.55, 0), '#f7f3e8'); beam(P(-1.1, 0.06, e * 0.95), P(1.1, 0.06, e * 0.95), 0.07 * s, '#c79a5c'); } for (const u of [-0.55, 0.55]) beam(P(u, 0.36, -0.95), P(u, 0.36, 0.95), 0.05 * s, '#c79a5c'); for (const u of [-0.55, 0.55]) for (const e of [-1, 1]) beam(P(u, 0.36, e * 0.95), P(u, 0.06, e * 0.95), 0.05 * s, '#c79a5c');
      if (sail) { beam(P(0.1, 0.3, 0), P(0.1, 2.7, 0), 0.05 * s, '#8a6a4a'); solid(P(0.05, 0.6, 0), P(0.05, 2.6, 0), P(-1.1, 0.7, 0.1), P(-1.1, 0.7, 0.1), '#fbf7ec'); solid(P(0.15, 0.6, 0), P(1.1, 0.6, 0.1), P(0.15, 2.3, 0), P(0.15, 2.3, 0), '#f4ead2'); } else { solid(P(-0.6, 0.95, 0.35), P(0.5, 0.95, 0.35), P(0.5, 0.95, -0.35), P(-0.6, 0.95, -0.35), '#2f7fa6'); for (const u of [-0.55, 0.45]) for (const e of [-0.3, 0.3]) beam(P(u, 0.3, e), P(u, 0.95, e), 0.04 * s, '#f7f3e8'); } }); }
    box(0, 0, -17.35, 50, 0.24, 0.3, '#e6dcc6'); for (let k = 0; k < 17; k++) palm(kit, -24 + k * 3 + kit.rnd(), 0.02, -16.9, 2.1 + kit.rnd() * 0.8);
    for (const [x, z] of [[31, -14], [24.4, -14.6], [31.2, -3.6], [31.8, 9.4], [-31, 1], [-31.6, 11.2], [-24.2, -11.6], [-31.4, -12], [41, 29.5], [51.5, 24], [50, 29.5], [44.5, 30.6]]) palm(kit, x, 0, z, 2.2 + kit.rnd());
  },

  trees({ rnd, quietTree, greenTree }) {
    const put = (n, x0, x1, z0, z1) => { for (let i = 0; i < n; i++) (rnd() < 0.4 ? quietTree : greenTree)(x0 + rnd() * (x1 - x0), 0.05, z0 + rnd() * (z1 - z0), 0.7 + rnd() * 0.5); };
    put(12, -31.5, -24.2, -12.8, -10.6); put(7, -31.6, -30.6, -4, 5); put(4, -24.3, -23.9, -9, 0); put(10, 24, 31.4, -15.4, -12.8); put(6, 31, 31.5, -11, -2); put(7, 24.4, 31.6, 1.4, 2.8); put(6, 24.4, 26.6, 9.2, 11); put(6, 29.4, 31.6, 9.2, 11);
    for (let i = 0; i < 22; i++) { const a = rnd() * TAU, q = 0.62 + rnd() * 0.25; greenTree(47.5 + Math.cos(a) * 5.6 * q, -0.1, 27.4 + Math.sin(a) * 4 * q, 0.9 + rnd() * 0.7); }
  },

  backdrop({ THREE, far, onMode, rnd }) {                  // the Bataan mountains across the bay, the sun going down behind them and its path on the water
    const M = (o) => new THREE.MeshBasicMaterial({ fog: false, ...o }), back = M({ vertexColors: true }), front = M({ vertexColors: true }), sun = M(), shine = M({ transparent: true, depthWrite: false }), put = (g, m, x, y, z) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); far.add(o); return o; };
    const hills = [], ridge = (pts, m, z) => { const s = new THREE.Shape(), c = new THREE.SplineCurve(pts.map((p) => new THREE.Vector2(...p))).getPoints(120); s.moveTo(pts[0][0], -4); c.forEach((p) => s.lineTo(p.x, p.y)); s.lineTo(pts[pts.length - 1][0], -4); const g = new THREE.ShapeGeometry(s); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 3), 3)); put(g, m, 0, 0, z); hills.push(g); };
    ridge([[-330, 0], [-230, 9], [-150, 13], [-80, 24], [-35, 40], [-12, 36], [6, 43], [30, 30], [70, 14], [130, 9], [200, 4], [300, 0]], back, -535); ridge([[-300, 0], [-200, 5], [-110, 9], [-40, 15], [20, 13], [80, 6], [150, 5], [230, 0]], front, -525);
    const orb = put(new THREE.CircleGeometry(25, 48), sun, 92, 20, -545);
    const rays = []; for (let k = 0; k < 46; k++) { const t = Math.pow(k / 46, 1.6), z = -500 + t * 440, x = 10 + (92 - 10) * ((49 - z) / (49 + 545)), w = (5 + 17 * rnd()) * (0.35 + 0.65 * (1 - t)), g = new THREE.PlaneGeometry(w, 1.4 + 4 * (1 - t)).rotateX(-Math.PI / 2); put(g, shine, x + (rnd() - 0.5) * 9 * (1 - t * 0.5), -1.12, z); rays.push(far.children[far.children.length - 1]); }
    onMode((mode, c, low) => { hills.forEach((g, n) => { const p = g.attributes.position, q = g.attributes.color, h = new THREE.Color(c.hill), k = new THREE.Color(); for (let i = 0; i < p.count; i++) { k.copy(low).lerp(h, Math.min(0.9, Math.max(0, p.getY(i) / 14)) * (n ? 0.8 : 0.62)); q.setXYZ(i, k.r, k.g, k.b); } q.needsUpdate = true; }); sun.color.set(c.orb); shine.color.set('#ffc56a'); shine.opacity = c.shine; orb.visible = mode === 'night'; rays.forEach((r) => (r.visible = c.shine > 0)); });
  },

  flat: {
    look: {
      day: { sky: ['#6fc0e8', '#def0f9'], orb: '#fff4c2', hill: '#8fb0b8', far: '#bcd5d6', ink: '#17324a', walls: ['#e6f0f7', '#b3d1e7', '#c5dfd6', '#b0d0e6', '#b9d2e3'], win: '#2f7a94', dim: '#00000012', ground: '#5f6a70', label: '#ffffff', plot: '#74b356', stone: '#efe2c6', shade: '#c9b48e', dark: '#5a4636', dome: '#6fa590', gold: '#c9973f', leaf: '#4b8f4a' },
      night: { sky: ['#14205a', '#7690ea'], orb: '#e4edff', hill: '#3a4365', far: '#4b5478', ink: '#eef4ff', walls: ['#2a3049', '#313853', '#28305a', '#333951', '#22284a'], win: '#cfe6ff', dim: '#ffffff10', ground: '#181d32', label: '#eef4ff', plot: '#4a6f5c', stone: '#c9a9a8', shade: '#8f6f8a', dark: '#2a1a30', dome: '#6a8f92', gold: '#e0a63c', leaf: '#3f6a5c' },
    },
    back: (c, mode, G) => `<circle cx="${mode === 'day' ? 500 : 486}" cy="${mode === 'day' ? 54 : 152}" r="${mode === 'day' ? 22 : 40}" fill="${c.orb}"/><path fill="${c.hill}" d="M330 ${G}Q400 210 440 190Q474 152 492 172Q508 150 528 168Q556 196 620 208Q700 220 780 ${G}z"/>`,
    landmarks: (c, mode, G) => {
      const door = (x, w, h) => `<path fill="${c.dark}" d="M${x - w / 2} ${G}v-${h - w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0v${h - w / 2}z"/>`, star = (x, y, r) => `<path fill="#fcd116" d="M${Array.from({ length: 10 }, (_, k) => { const a = (k / 10) * TAU, q = k % 2 ? r * 0.4 : r; return `${(x + Math.sin(a) * q).toFixed(1)} ${(y - Math.cos(a) * q).toFixed(1)}`; }).join('L')}z"/>`;
      const church = `<path fill="${c.dome}" d="M104 146a26 25 0 0 1 52 0z"/><path fill="${c.stone}" d="M104 146h52v22h-52zM126 112h8v10h-8z"/><path stroke="${c.gold}" stroke-width="2" d="M130 113V98M125 103h10"/><path fill="${c.stone}" d="M82 ${G}V178h16V168l32-20 32 20v10h16V${G}zM50 ${G}V104h26V${G}z"/><path fill="${c.dome}" d="M50 104a13 14 0 0 1 26 0z"/><path stroke="${c.gold}" stroke-width="1.6" d="M63 91V80M59 84h8"/><path fill="${c.shade}" d="M48 104h30v3H48zM48 140h30v3H48zM48 176h30v3H48zM98 168h3v90h-3zM159 168h3v90h-3z"/><path fill="${c.dark}" d="M55 134v-16a3 3 0 0 1 6 0v16zM65 134v-16a3 3 0 0 1 6 0v16zM55 170v-16a3 3 0 0 1 6 0v16zM65 170v-16a3 3 0 0 1 6 0v16z"/><circle cx="130" cy="186" r="11" fill="${c.shade}"/><circle cx="130" cy="186" r="8" fill="${mode === 'day' ? '#4b6f96' : '#ffd88a'}"/>${door(130, 20, 44)}${door(90, 9, 26)}${door(170, 9, 26)}`;
      const clock = `<g transform="translate(290 ${G}) scale(.92)"><path fill="${c.stone}" d="M-15 0V-118H15V0z"/><path fill="${c.shade}" d="M-15 0V-118h5V0zM10 0V-118h5V0z"/><path fill="${c.gold}" d="M-20-122h40v4h-40zM-20-154h40v4h-40z"/><path fill="${c.stone}" d="M-17-150h34v28h-34zM-11-172h22v18h-22z"/><path fill="${mode === 'day' ? c.dark : '#ffd88a'}" d="M-8-170h4v15h-4zM-2-170h4v15h-4zM4-170h4v15h-4z"/><path fill="${c.gold}" d="M-14-172a14 15 0 0 1 28 0zM-1.200-200h2.400v16h-2.400z"/><circle cy="-136" r="12" fill="#c22f2a"/><path stroke="#fff3d0" stroke-width="2" fill="none" d="M0-136l5-4M0-136l-4-8"/></g>`;
      const flag = `<g transform="translate(704 72)"><path stroke="${mode === 'day' ? '#8b979e' : '#e8d8e4'}" stroke-width="2.6" d="M0-4V${G - 72}"/><circle cy="-6" r="2.600" fill="#f0b429"/><path fill="#0038a8" d="M0 0Q-20 6-38 1T-76 4V23Q-56 26-38 20T0 19z"/><path fill="#ce1126" d="M0 38Q-20 44-38 39T-76 42V23Q-56 26-38 20T0 19z"/><path fill="#fff" d="M0 0L-32 20 0 38z"/><circle cx="-11" cy="19.500" r="4.600" fill="#fcd116"/>${star(-4, 7, 2.6)}${star(-4, 32, 2.6)}${star(-26, 20, 2.6)}</g>`;
      const rizal = `<g transform="translate(748 ${G})"><path fill="${c.shade}" d="M-30 0v-8h60v8zM-23-8v-8h46v8z"/><path fill="${c.stone}" d="M-14-16v-26h28v26zM-8-42L-5-138 0-148 5-138 8-42z"/><path fill="${c.dark}" d="M-4-42v-17a4 5 0 0 1 8 0v17zM-24-16v-13a4 4 0 0 1 8 0v13zM16-16v-13a4 4 0 0 1 8 0v13z"/>${star(0, -128, 3.4)}${star(-2.500, -119, 3)}${star(2.500, -119, 3)}</g>`;
      return church + clock + flag + rizal;
    },
    line: { body: '#f4f5f0', stripe: '#2f9a4f', glass: '#26333f' },
  },
};
