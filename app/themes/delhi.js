// Delhi: India Gate on Kartavya Path, Qutub Minar, the Lotus Temple, Humayun's Tomb, the Red Fort, Jama Masjid, Jantar Mantar and Lodhi Garden.
import { balconies, banyan, hedge, lit, path, piers, podium, rock, row, slabs, stall, stools, strips, tree, willow } from '../parts.js';
const { abs, cos, floor, hypot, max, min, PI, pow, round, sign, sin } = Math, both = [-1, 1], each = (n, draw) => { for (let q = 0; q < n; q++) draw(q); }, four = (draw) => { for (const a of both) for (const b of both) draw(a, b); };
const TAU = 6.28319, RED = '#b3523b', DEEP = '#9a4331', WHITE = '#f4f1e9', SNOW = '#ffffff', CLAY = '#c9785e', ROSE = '#d08a6c', BLUE = '#2a78c4', PALE = '#ead9ba', POOL = '#4d97b5', PATH = '#d8cdb8', PANE = '#7ea6ba', GLASS = '#5f8ea6', LEAF = ['#5b9a4e', '#6fae58', '#4c8a4e'], Y0 = -1.14;
const HINDI = ['जन', 'फर', 'मार्च', 'अप्रै', 'मई', 'जून', 'जुल', 'अग', 'सित', 'अक्टू', 'नव', 'दिस'];

// one side of a building: dir 0 looks to +z, 1 to +x, 2 to -z, 3 to -x. P(u, v, o): u to the right, v up, o out of the wall
const face = (x, y, z, dir, off = 0) => (u, v, o = 0) => { const q = off + o; return dir === 0 ? [x + u, y + v, z + q] : dir === 1 ? [x + q, y + v, z - u] : dir === 2 ? [x - u, y + v, z - q] : [x - q, y + v, z + u]; };
const panel = (draw, P, u, v, w, h, col, i, o = 0.012) => draw(P(u - w / 2, v, o), P(u + w / 2, v, o), P(u + w / 2, v + h, o), P(u - w / 2, v + h, o), col, i);
// height of an arch at s (-1 to 1): pointed as in Mughal work, or round
const curve = (s, w, rise) => (rise ? rise * (0.55 * Math.sqrt(max(0, 1 - s * s)) + 0.45 * (1 - abs(s))) : (w / 2) * Math.sqrt(max(0, 1 - s * s)));
// a filled arch: a niche, a door or a window
function arch(draw, P, u, v, w, h, col, i, o = 0.012, pointed = true, N = w > 0.7 ? 8 : 6) {
  const rise = pointed ? min(h * 0.45, w * 0.62) : 0, up = h - (rise || w / 2);
  each(N, (j) => { const a = -1 + (2 * j) / N, b = -1 + (2 * (j + 1)) / N; draw(P(u + (a * w) / 2, v, o), P(u + (b * w) / 2, v, o), P(u + (b * w) / 2, v + up + curve(b, w, rise), o), P(u + (a * w) / 2, v + up + curve(a, w, rise), o), col, i); });
}
const niche = (k, P, u, v, w, h, i, col = GLASS) => { arch(k.solid, P, u, v, w, h, '#fbf7ec', i, 0.01); arch(k.glow, P, u, v + h * 0.03, w * 0.7, h * 0.85, col, i, 0.02); };   // a window in a white arch
const shrub = (k, x, y, z, i, h = 0.16) => k.box(x, y, z, 0.13, h * (1 + k.rnd()), 0.12, k.pick(LEAF), i);
const oval = (x, z, rx, rz, p, q, n = 20) => Array.from({ length: n }, (_, j) => { const u = cos((j / n) * TAU), v = sin((j / n) * TAU); return [x + sign(u) * pow(abs(u), p) * rx, z + sign(v) * pow(abs(v), q) * rz]; });
// a round band from radius a at y0 to radius b at y1, in two alternating colours; q squeezes it into an ellipse
function band(k, x, z, y0, y1, a, b, col, col2, N = 24, i = -1, q = 1) {
  const p = (n, r, y) => [x + cos((n / N) * TAU) * r, y, z + sin((n / N) * TAU) * r * q];
  each(N, (n) => k.solid(p(n + 1, a, y0), p(n, a, y0), p(n, b, y1), p(n + 1, b, y1), n % 2 ? col : col2 || col, i));
}
// an Indian dome that swells a little above its foot, with a finial
const SWELL = [[0.92, 0], [1, 0.14], [1.02, 0.3], [0.95, 0.5], [0.78, 0.7], [0.52, 0.86], [0.24, 0.96], [0.06, 1.05]];
function dome(k, x, y, z, r, h, col, i = -1, N = 16, col2 = col, tip = '#d9aa3f') {
  each(SWELL.length - 1, (j) => band(k, x, z, y + h * SWELL[j][1], y + h * SWELL[j + 1][1], r * SWELL[j][0], r * SWELL[j + 1][0], col, col2, N, i));
  const t = min(0.1, r * 0.16); for (const [a, b, c, d] of [[1.02, 1.07, 0.5, 1], [1.07, 1.12, 1, 0.3], [1.12, 1.16, 0.3, 0.65], [1.16, 1.34, 0.65, 0.06]]) band(k, x, z, y + h * a, y + h * b, t * c, t * d, tip, 0, r > 0.3 ? 8 : 4, i);
}
// a chhatri: a small dome on four posts with a wide eave
function chhatri(k, x, y, z, s, col, top, i = -1, N = 10) {
  k.box(x, y, z, s, s * 0.1, s, col, i); four((a, b) => k.box(x + a * s * 0.38, y + s * 0.1, z + b * s * 0.38, s * 0.12, s * 0.6, s * 0.12, col, i));
  k.box(x, y + s * 0.7, z, s * 1.22, s * 0.08, s * 1.22, col, i); k.box(x, y + s * 0.78, z, s * 0.86, s * 0.08, s * 0.86, col, i); dome(k, x, y + s * 0.86, z, s * 0.42, s * 0.5, top, i, N);
}
// a tower over any outline, its points going around with a growing angle; glass has windows
function prism(k, pts, y0, y1, col, i, glass) {
  const n = pts.length, c = pts.reduce((a, p) => [a[0] + p[0] / n, a[1] + p[1] / n], [0, 0]); let u = 0;
  pts.forEach((p, j) => { const r = pts[(j + 1) % n], A = [r[0], y0, r[1]], B = [p[0], y0, p[1]], C = [p[0], y1, p[1]], D = [r[0], y1, r[1]], l = hypot(r[0] - p[0], r[1] - p[1]) / 0.17;
    glass ? k.wall(A, B, C, D, col, i, [(u + l) / 16, 0, u / 16, max(1, round((y1 - y0) / 0.21)) / 16]) : k.solid(A, B, C, D, col, i); u += l; k.solid(D, C, [c[0], y1, c[1]], [c[0], y1, c[1]], glass ? '#8b98a0' : col, i); });
}
const grow = (pts, x, z, e) => pts.map(([a, b]) => { const d = hypot(a - x, b - z) || 1; return [a + ((a - x) / d) * e, b + ((b - z) / d) * e]; });
// the black or white water tank on every roof
const tank = (k, x, y, z, i, s = 1) => { const c = k.pick(['#2b3138', '#e9edef', '#2b3138']); for (const a of both) k.box(x + a * 0.05 * s, y, z, 0.02, 0.04 * s, 0.12 * s, '#8a8f92', i); band(k, x, z, y + 0.04 * s, y + 0.15 * s, 0.075 * s, 0.075 * s, c, 0, 8, i); band(k, x, z, y + 0.15 * s, y + 0.18 * s, 0.075 * s, 0.02, c, 0, 8, i); };
const royalPalm = (k, x, y, z, s, i = -1) => { k.beam([x, y, z], [x, y + s, z], 0.07 * s, '#c9c3b4', i); k.beam([x, y + s, z], [x, y + s * 1.14, z], 0.055 * s, '#7faa5c', i); each(8, (j) => { const a = (j / 8) * TAU, c = cos(a), t = sin(a), p = (r, h, o) => [x + c * r * s - t * o * s, y + h * s, z + t * r * s + c * o * s]; k.solid(p(0, 1.12, 0.02), p(0, 1.12, -0.02), p(0.26, 1.24, -0.06), p(0.26, 1.24, 0.06), '#55894a', i); k.solid(p(0.26, 1.24, 0.06), p(0.26, 1.24, -0.06), p(0.5, 1.02, 0), p(0.5, 1.02, 0), '#4a7c43', i); }); };
// beds of roses, marigolds and dahlias
function bed(k, x, y, z, w, d, i) { k.box(x, y, z, w, 0.045, d, '#5d9a4b', i); const c = k.pick(['#e35d86', '#f2a02c', '#ffffff', '#a86fd0', '#d8403a']); for (let j = 0, n = round(w * d * 120); j < n; j++) k.box(x + (k.rnd() - 0.5) * (w - 0.04), y + 0.045, z + (k.rnd() - 0.5) * (d - 0.04), 0.045, 0.03 + k.rnd() * 0.03, 0.045, j % 5 ? c : '#fff3c4', i); }
// amaltas, the golden shower tree: a leafy crown with long yellow chains hanging from it
function amaltas(k, x, y, z, s, i) {
  k.box(x, y, z, 0.06 * s, 0.42 * s, 0.06 * s, '#7a6250', i); k.quietTree(x, y + 0.16 * s, z, 0.92 * s); k.greenTree(x - 0.2 * s, y + 0.3 * s, z - 0.14 * s, 0.56 * s); k.greenTree(x + 0.18 * s, y + 0.36 * s, z - 0.1 * s, 0.46 * s);
  each(11, (j) => { const a = (j / 11) * TAU + k.rnd() * 0.3, r = (0.17 + k.rnd() * 0.14) * s, l = (0.2 + k.rnd() * 0.12) * s; k.box(x + cos(a) * r, y + 0.5 * s - l, z + sin(a) * r, 0.05 * s, l, 0.05 * s, j % 3 ? '#f0ca3a' : '#f9e27a', i); });
}

const delhi = {
  id: 'delhi', city: 'Delhi', country: 'India',
  signFont: '"Baloo 2",sans-serif', fontUrl: 'https://fonts.googleapis.com/css2?family=Baloo+2:wght@800&display=swap', fontSample: 'JanFebMarAprMayJunJulAugSepOctNovDec जन फर मार्च अप्रै मई जून जुल अग सित अक्टू नव दिस चाय मिठाई साड़ी कमिट किताब मर्ज दवा पुश',
  streetName: (name, m) => `${name} ${HINDI[m]}`,
  quiet: 'Amaltas tree', quietLine: 'Quiet days grow an amaltas, the golden shower tree.',
  modelNames: { tree: 'Amaltas tree', meadow: 'Cricket park', garden: 'Charbagh garden', pond: 'Stepped tank', house: 'Haveli and bungalow', shop: 'Bazaar and colonnade', office: 'Offices and flats', round: 'Tiered round offices', twin: 'Curved twin offices', cocoon: 'Jaali tower', sky: 'Garden high-rise' },
  // winter fog, roses, silk cotton, jacaranda, amaltas, gulmohar, monsoon, neem, clear sky, Diwali night, bougainvillea, sandstone
  monthColors: ['#8db4d6', '#e2608c', '#c93a34', '#8f6cc8', '#f1c731', '#ea7434', '#1b918f', '#5aa648', '#3c8bd2', '#4652a8', '#c256a0', '#a85c48'], darkText: [0, 4],
  look: {
    day: { top: '#4f98cf', low: '#e8eef2', water: '#9ab583', land: '#b9c0c2', road: '#6b6f73', plot: '#ced5d8', park: '#7dae5b', sun: '#fff9ec', sunI: 2.6, hemi: 1.5, win: 0, neon: 0.95, hemiSky: '#ffffff', hemiGround: '#b2bfb8', glow: '#000000', quiet: '#f0ca3a', trees: '#47804e', lake: '#5fa3b8', ground: '#93b377', ridge: '#7fa488', haze: '#a9c0cc', stone: '#c9a78c', shade: '#96897f' },
    night: { top: '#0f2148', low: '#7696c8', water: '#35514b', land: '#5f677d', road: '#343559', plot: '#747d94', park: '#3d6a58', sun: '#a9bcff', sunI: 1.25, hemi: 1.3, win: 1.3, neon: 1.4, hemiSky: '#98a0e4', hemiGround: '#46506a', glow: '#1a2032', quiet: '#c9a94e', trees: '#3a6f5a', lake: '#335f8c', ground: '#47725f', ridge: '#2b3a5c', haze: '#47577f', stone: '#efbd7c', shade: '#6d5a6e' },
  },
  paint: ['#f1ead9', '#a9d3d4', '#e9c9b4', '#c7d9e6', '#e7dcb4', '#b9d6bd'], roofs: ['#b3523b', '#c9c2b2', '#8f9a9c'], offices: ['#d6d3ca', '#c5cfd3', '#e2dccb'],
  // tea, sweets, saris, commit, books, merge, medicine, push: one syllable below the other
  signs: [[['चा', 'य'], '#1f6b4f', '#ffffff'], [['मि', 'ठा', 'ई'], '#f3c22b', '#8f1f3a'], [['सा', 'ड़ी'], '#b8336f', '#ffffff'], [['क', 'मि', 'ट'], '#1f5fae', '#ffffff'], [['कि', 'ता', 'ब'], '#f4f7f8', '#1d4f86'], [['म', 'र्ज'], '#6d49a6', '#ffffff'], [['द', 'वा'], '#1a8a8c', '#ffffff'], [['पु', 'श'], '#c8372f', '#ffffff']],
  line: { body: '#dfe5e8', stripe: '#1f62b8', sky: 'deck' },               // the steel metro train of the Blue Line
  density: 11300,                                         // people per km2
  street: { left: true, blocks: { car: 1.6, taxi: 0.6, bus: 0.4, tuktuk: 2, scooter: 3.5, cyclo: 0.5, bicycle: 1 }, ring: { car: 6, taxi: 2, bus: 4, tuktuk: 5 }, people: { person: 14, parasol: 1 }, paint: { tuktuk: ['#2f8f4e', '#2f8f4e', '#37994f', '#e8bd22'], taxi: ['#f4f4f0', '#24282d', '#e8bd22'], bus: ['#2f8f4e', '#c8322b', '#2a78c4'], cyclo: ['#2a78c4', '#c8322b', '#2f8f4e'], car: ['#f4f4f0', '#f4f4f0', '#b9c0c6', '#2d3440', '#8f2f2f', '#2f66a8'], scooter: ['#23282e', '#c8372d', '#2f66a8', '#8a9299'] } },
  roads: [{ w: 1.5, path: [[3, -18.8], [3, -14]] }, { w: 1.4, path: [[48, 13.2], [37.4, 13.2], [36.9, 10], [36.9, 1], [35, -1], [21, -1]] }],
  sea: false,

  models: {
    house(k, x, y, z, W, h, i) {                            // haveli of Old Delhi: painted plaster, a carved arch and a jharokha bay
      const { box } = k, c = k.pick(['#f1e6cf', '#a5d2d3', '#e8c3ac', '#bcd3e6', '#e6d9a8', '#b5d4b8']), B = h * 0.86, f = z + 0.44, P = face(x, y, f, 0), J = face(x, y, f + 0.11, 0), g = B * 0.5, trim = '#fbf7ec';
      box(x, y, z, 1, B, 0.88, c, i); for (const v of [g, B - h * 0.03]) box(x, y + v, z, 1.07, h * 0.05, 0.95, trim, i);
      panel(k.solid, P, 0, 0, 0.36, g * 0.96, RED, i, 0.01); arch(k.glow, P, 0, 0, 0.24, g * 0.8, '#7a5238', i, 0.02);
      for (const s of both) { niche(k, P, s * 0.34, g * 0.16, 0.2, g * 0.72, i); niche(k, P, s * 0.36, g + h * 0.08, 0.18, B * 0.36, i); const S = face(x, y, z, s > 0 ? 1 : 3, 0.5); for (const u of [-0.24, 0.02, 0.28]) arch(k.glow, S, u, g + h * 0.1, 0.13, B * 0.3, GLASS, i, 0.012); box(x, y + B, z + s * 0.42, 1, h * 0.1, 0.04, trim, i); box(x + s * 0.48, y + B, z, 0.04, h * 0.1, 0.88, trim, i); }
      box(x, y + g + h * 0.03, f + 0.05, 0.34, B * 0.34, 0.12, trim, i); for (const s of [-1, 0, 1]) arch(k.glow, J, s * 0.105, g + h * 0.09, 0.075, B * 0.23, '#79a9bf', i, 0.008); box(x, y + g + B * 0.38, f + 0.05, 0.44, h * 0.03, 0.2, RED, i); dome(k, x, y + g + B * 0.4, f + 0.04, 0.12, h * 0.09, trim, i, 8);
      box(x + 0.24, y + B, z - 0.2, 0.3, h * 0.13, 0.28, c, i); box(x + 0.24, y + h - 0.02, z - 0.2, 0.36, 0.02, 0.34, trim, i);
    },
    shop(k, x, y, z, W, h, i) {                             // bazaar house of Chandni Chowk: an open shop, iron balconies, a tall sign
      const { box, rnd, pick } = k, w = 0.96, f = z + 0.43, g = 0.46, n = max(1, round((h - g - 0.14) / 0.5)), s = (h - g - 0.14) / n, P = face(x, y, f, 0), aw = pick([BLUE, '#1a8a8c', '#c8372f', '#2f8f4e', '#7a4fb0']);
      box(x, y, z, w, g, 0.86, '#cfc7b8', i); panel(k.glow, P, 0, 0.03, w * 0.86, g * 0.62, '#f0d08c', i); each(7, (j) => box(x - 0.36 + j * 0.12, y + 0.02, f + 0.05, 0.1, 0.07 + rnd() * 0.07, 0.09, pick(['#e2608c', '#2f9a94', '#f3a62c', '#5b7fd0', '#e8e2d2', '#7bb04f']), i));
      each(6, (j) => { const a = x - 0.48 + 0.16 * j, b = a + 0.16; k.solid([a, y + g * 0.72, f + 0.2], [b, y + g * 0.72, f + 0.2], [b, y + g * 0.94, f], [a, y + g * 0.94, f], j % 2 ? '#f6f4ee' : aw, i); });
      each(n, (j) => { const v = g + s * j; box(x, y + v, z, w, s, 0.86, pick(['#efe5cf', '#a9d3d4', '#e6bda6', '#c2d6e8', '#e8dcae', '#d9d6cf']), i); box(x, y + v, z + 0.04, 1.01, 0.05, 0.98, '#f7f3e8', i);
        for (const u of [-0.31, 0, 0.31]) niche(k, P, u, v + 0.07, 0.21, s * 0.74, i, u ? '#6d9bb0' : '#3f7f86'); box(x, y + v + s * 0.36, f + 0.1, w, 0.02, 0.02, '#3b5f6b', i); each(9, (q) => box(x - 0.44 + q * 0.11, y + v + 0.04, f + 0.1, 0.012, s * 0.33, 0.012, '#3b5f6b', i));
        for (const q of both) for (const u of [-0.22, 0.2]) panel(k.glow, face(x, y, z, q > 0 ? 1 : 3, 0.48), u, v + s * 0.28, 0.16, s * 0.44, PANE, i); });
      box(x, y + h - 0.14, z + 0.02, 1.03, 0.05, 0.96, '#f7f3e8', i); tank(k, x - 0.1, y + h - 0.1, z - 0.2, i, 1.2);
      const H = min(0.95, (h - g) * 0.72), u = H * 0.26, b = y + g + 0.1, X = x + 0.52, V = f + 0.13, q = floor(rnd() * 8); k.sign([X - u, b, V], [X, b, V], [X, b + H, V], [X - u, b + H, V], q, i); k.sign([X, b, V], [X, b, V - u], [X, b + H, V - u], [X, b + H, V], q, i); box(X - u / 2, b, V - 0.03, u, H, 0.04, '#59636a', i);
    },
    office(k, x, y, z, W, h, i) {                           // flats of a housing society: two wings with balconies and arched tops
      const { box, rnd } = k, c = k.pick(['#f0e7d4', '#e9ddd0', '#dfe6e8', '#f3ead0']), c2 = k.pick(['#b8604a', '#c27a56', '#5f8f9c', '#a9543f']), B = h - 0.5, n = max(4, round(B / 0.42)), s = B / n; path(k, x, y, z, 1.06, 1.04, i, '#c5c9c6');
      box(x, y, z, 0.3, B + 0.3, 0.66, c2, i); for (const a of both) { const X = x + a * 0.33; for (const u of [0.1, 0.4, 0.7]) panel(k.glow, face(x, y, z, a + 1, 0.33), 0, B * u, 0.12, B * 0.22, '#bcdcea', i);
        k.block(X, y, z, 0.38, B, 0.84, c, i); box(X + a * 0.05, y, z, 0.3, B + 0.02, 0.36, c2, i);
        each(n, (j) => { for (const b of both) { const v = y + s * j + 0.08; box(X, v, z + b * 0.47, 0.34, 0.035, 0.12, SNOW, i); box(X, v + 0.035, z + b * 0.52, 0.34, s * 0.32, 0.02, (j + (a > 0)) % 2 ? c2 : '#f7f3ea', i); if (rnd() < 0.25) box(X - 0.05, v + s * 0.36, z + b * 0.525, 0.12, 0.09, 0.012, k.pick(['#3f8fd0', '#e2608c', '#f3c22b', SNOW]), i); } });
        box(X, y + B, z, 0.42, 0.06, 0.92, SNOW, i); for (const b of both) arch(k.solid, face(X, y + B + 0.06, z, 0, b * 0.4), 0, 0, 0.34, 0.24, c2, i, 0, false); tank(k, X, y + B + 0.06, z - 0.1, i, 1.3); }
      box(x, y + B + 0.3, z, 0.4, 0.05, 0.76, SNOW, i); box(x, y + B + 0.35, z, 0.22, 0.15, 0.3, c, i);
    },
    round(k, x, y, z, W, h, i) {                            // 25+: round offices of Barakhamba Road, drums of buff sandstone that step back
      const dark = '#c4694f', N = 20; row(x, W, 1.75, (X, w, q, c) => { const H = h * [1, 0.8, 0.66][(q + (c > 2 ? 2 : 0)) % 3], rx = w / 2 - 0.01, e = 0.53 / rx, ring = (a, b, r, R, c1, c2 = c1) => band(k, X, z, a, b, r, R, c1, c2, N, i, e); let Y = y;
        [[1, 0.36], [0.86, 0.27], [0.7, 0.2], [0.52, 0.12]].forEach(([r, t], m) => { const R = rx * r, T = H * t, n = max(2, round(T / 0.42)), s = T / n; k.rounded(X, Y, z, T, R * 0.93, R * 0.93 * e, () => 1, '#86aabd', i, n, N);
          each(n, (j) => { const a = Y + s * j; ring(a, a + s * 0.42, R, R, j ? '#dfc9a4' : dark, j ? '#d6bd94' : '#b85f47'); ring(a + s * 0.42, a + s * 0.42, R, R * 0.92, '#efe2c8'); });
          each(10, (j) => { const a = ((j + 0.5) / 10) * TAU, u = X + cos(a) * R * 0.985, v = z + sin(a) * R * e * 0.985; k.beam([u, Y, v], [u, Y + T + 0.08, v], 0.055, PALE, i); if (m < 3) k.box(X + (u - X) * 0.94, Y + T, z + (v - z) * 0.94, 0.09, 0.14, 0.09, j % 3 ? LEAF[0] : '#d560a0', i); });
          Y += T; ring(Y, Y + 0.09, R, R, '#f3e8d0'); ring(Y + 0.01, Y + 0.01, R, 0, '#b9b3a4'); });
        k.rounded(X, Y, z, y + H - Y, rx * 0.3, rx * 0.3 * e, () => 1, '#cfdde3', i); ring(y + H - 0.06, y + H, rx * 0.4, rx * 0.4, dark); ring(y + H, y + H, rx * 0.4, 0, dark); if (!q) k.mast(X, y + H, z, 0.9, i); });
    },
    twin(k, x, y, z, W, h, i) {                             // 50+: two curved office slabs back to back on one round podium
      const { box } = k, w = min(0.42 * W, 1.6), gap = max(0.1, W - 2 * w), pod = min(1.5, h * 0.16), white = '#f3f3ee', foot = oval(x, z, W * 0.5, 0.54, 0.7, 0.7, 24), P = (e, cx, sx) => { const l = []; each(13, (j) => { const a = (j / 12 - 0.5) * TAU / 2; l.push([cx + sx * cos(a) * (w - 0.02) * e, z + sin(a) * 0.52 * e]); }); return sx > 0 ? l : l.reverse(); };
      prism(k, grow(foot, x, z, -0.04), y, y + pod, '#9ebccb', i, true); each(4, (j) => { const a = y + (pod / 3) * j - (j ? 0.1 : 0); prism(k, foot, a, a + 0.1, j ? '#f1efe8' : '#b85f47', i); });
      for (const s of both) { const X = x + s * (gap / 2), H = s < 0 ? h : h * 0.88, n = round((H - pod - 0.7) / 0.44), t = (H - pod - 0.7) / n, out = P(1, X, s), Y = y + pod, B = Y + n * t;
        prism(k, P(0.94, X, s), Y, B, '#7fa6bd', i, true); each(n + 1, (j) => prism(k, out, Y + t * j, Y + t * (j + 0.3), white, i));
        box(X + s * 0.05, Y, z, 0.16, H - pod - 0.12, 0.34, '#c98a70', i); for (const b of both) box(X + s * 0.03, Y, z + b * 0.46, 0.09, B - Y + 0.3, 0.1, '#c98a70', i);
        prism(k, P(0.72, X, s), B, B + 0.5, '#a9c9d8', i, true);
        box(X + s * 0.05, y + H - 0.13, z, 0.22, 0.13, 0.42, white, i); k.beacon(X + s * 0.05, y + H + 0.1, z); }
      for (const t of [0.42, 0.66]) { box(x, y + h * t, z, gap + 0.06, 0.24, 0.3, '#a9d3e4', i); for (const v of [0, 0.22]) box(x, y + h * t + v, z, gap + 0.08, 0.04, 0.34, white, i); }
    },
    cocoon(k, x, y, z, W, h, i) {                           // 100+: a bowed glass tower between two sandstone walls, with stone lattice (jaali) and garden floors
      const { box, beam } = k, g = min(0.9, h * 0.12), top = min(1.1, h * 0.12), B = h - top, wide = W / 2 - 0.12, trim = '#f3e8d6', c = '#f0dcc2', zf = (u, e = 0) => 0.47 + e - 0.17 * u * u, lens = (e) => [-1, 1].flatMap((s) => Array.from({ length: 11 }, (_, j) => { const u = s * (j / 5 - 1); return [x + u * wide, z - s * zf(u, e)]; }));
      box(x, y, z, W, g * 0.9, 1.04, '#cf9a7e', i); for (const a of [0, 2]) row(0, W * 0.92, 0.36, (u, w) => arch(k.glow, face(x, y, z, a, 0.522), u, 0.02, w * 0.74, g * 0.7, '#d8e6e6', i)); box(x, y + g * 0.9, z, W + 0.02, g * 0.1, 1.07, trim, i);
      const cuts = [g, B * 0.4, B * 0.72, B]; each(3, (m) => { const a = y + cuts[m] + (m ? 0.52 : 0), b = y + cuts[m + 1]; prism(k, lens(0), a, b, m === 1 ? '#8fbccf' : '#7fb0c8', i, true); for (const v of [a, b]) prism(k, lens(0.035), v - 0.05, v + 0.05, trim, i);
        if (m) { prism(k, lens(-0.16), a - 0.52, a, '#5f7f8c', i); for (const s of both) row(0, wide * 1.8, 0.33, (u) => shrub(k, x + u, a - 0.47, z + s * (zf(u / wide) - 0.08), i)); }
        const C = W > 1.5 ? round(wide / 0.17) : 3, R = max(1, round((b - a) / 0.62)), d = [[0, 0.5], [0.5, 1], [1, 0.5], [0.5, 0]];    // the lattice: diamonds with a star in the middle
        for (const s of both) each(C, (q) => { each(R, (r) => { if (m !== 1 || (q + r) % 2 === 0) { const at = (u, v) => { const t = -1 + (2 * (q + u)) / C; return [x + t * wide, a + ((b - a) / R) * (r + v), z + s * zf(t, 0.045)]; }; d.forEach((p, n) => beam(at(...p), at(...d[(n + 1) % 4]), 0.04, c, i)); if (s > 0) for (const v of [0.25, 0.75]) beam(at(0.25, v), at(0.75, 1 - v), 0.028, c, i); } }); }); });
      for (const s of both) { const X = x + s * (W / 2 - 0.08); box(X, y + g, z, 0.15, h - g - 0.12, 0.8, '#c67f66', i); slabs(k, X, y + g, z, 0.15, h - g, 0.8, 7, trim, i, 0.05, 0.03); for (const u of [-0.16, 0.16]) panel(k.glow, face(X, y, z, s > 0 ? 1 : 3, 0.075), u, g + 0.2, 0.06, h - g - 0.7, '#cfe6f0', i); }
      box(x, y + h - 0.12, z, W + 0.04, 0.12, 1.02, trim, i); row(x, W * 0.9, 0.26, (X) => box(X, y + B, z, 0.04, top - 0.1, 0.5, trim, i)); k.beacon(x, y + h + 0.15, z);
    },
    sky(k, x, y, z, W, h, i) {                              // 200+: the new high-rise homes: three joined towers, garden floors and a lit lantern
      const { box, beam } = k, base = 0.8, white = '#f5f6f4'; k.block(x, y, z, W, base, 1.06, '#d9dedf', i); box(x, y + base, z, W + 0.02, 0.07, 1.08, white, i); for (const s of both) box(x + s * W * 0.4, y + base + 0.07, z + 0.42, W * 0.16, 0.14, 0.14, LEAF[0], i);
      for (const [o, r, rz, t] of [[-0.33, 0.165, 0.4, 0.78], [0.33, 0.165, 0.4, 0.62], [0, 0.23, 0.53, 1]]) { const X = x + o * W, R = r * W, H = h * t, crown = t === 1 ? h * 0.1 : 0.5, B = y + H - crown, Y0 = y + base, n = round((B - Y0) / 0.44), s = (B - Y0) / n, out = oval(X, z, R, rz, 0.55, 0.8), every = max(6, round(n / (t === 1 ? 4 : 3)));
        prism(k, grow(out, X, z, -0.055), Y0, B, t === 1 ? '#7ba7be' : '#8fb6c8', i, true);
        each(n + 1, (j) => { const Y = Y0 + s * j, park = j && j % every === 0 && j < n - 2; prism(k, out, Y - 0.03, Y + (park ? 0.12 : 0.07), white, i); if (park) { prism(k, grow(out, X, z, -0.03), Y + 0.12, Y + s, '#4f7f8c', i); grow(out, X, z, -0.06).forEach(([u, v], q) => { if (q % 2) shrub(k, u, Y + 0.12, v, i); }); } else if (j < n) for (const q of [4, 5, 14, 15]) { const [a, b] = [out[q], out[(q + 1) % 20]]; k.solid([b[0], Y + 0.07, b[1]], [a[0], Y + 0.07, a[1]], [a[0], Y + 0.2, a[1]], [b[0], Y + 0.2, b[1]], '#a9cfdc', i); } });
        four((a, b) => { box(X + a * R * 0.99, Y0, z + b * rz * 0.32, 0.05, B + 0.1 - Y0, 0.05, '#c98a70', i); });
        if (t < 1) { prism(k, out, B, B + 0.12, white, i); hedge(k, X, B + 0.12, z, R * 1.4, rz * 1.3, i, 0.16); box(X, B + 0.12, z, R * 0.5, 0.36, rz * 0.6, white, i); }
        else { const inn = grow(out, X, z, -0.1), hi = B + crown * 0.8; inn.forEach(([u, v], q) => { const b = inn[(q + 1) % 20], [a, c] = out[q]; k.glow([b[0], B, b[1]], [u, B, v], [u, hi, v], [b[0], hi, b[1]], '#d3e8f0', i); beam([a, B, c], [X + (a - X) * 0.86, y + H - (q % 10 > 4 ? 0 : crown * 0.12), z + (c - z) * 0.86], 0.05, white, i); }); prism(k, inn, hi, hi + 0.08, white, i); k.mast(X, hi, z, crown * 0.2 + 1.2, i); } }
    },
    garden(k, x, y, z, W, h, i) {                           // charbagh: four beds between water channels, cypresses at the corners
      const { box } = k; k.lawn(x, y, z, 1.08, 1.08, i); for (const [d, v, c] of [[0.24, 0.03, CLAY], [0.09, 0.036, POOL]]) { box(x, y, z, 1.08, v, d, c, i); box(x, y, z, d, v, 1.08, c, i); }
      box(x, y, z, 0.42, 0.05, 0.42, '#e9dcc4', i); band(k, x, z, y + 0.056, y + 0.056, 0.17, 0, POOL, 0, 8, i); box(x, y + 0.05, z, 0.05, 0.07, 0.05, '#f7f2e6', i); band(k, x, z, y + 0.11, y + 0.13, 0.02, 0.08, '#f7f2e6', 0, 8, i); box(x, y + 0.13, z, 0.02, 0.1, 0.02, '#d5edf5', i);
      four((a, b) => { bed(k, x + a * 0.33, y, z + b * 0.33, 0.3, 0.3, i); tree(k, x + a * 0.46, y, z + b * 0.46, 0.07, 0.6, 'tall', '#3f7a4c', i, 0.06); });
    },
    pond(k, x, y, z, W, h, i) {                             // the old stone tanks such as Hauz Khas: steps down to the water and a chhatri on the bank
      const { box, rnd } = k, X = x + 0.08, Z = z + 0.14; k.lawn(x, y, z, 1.1, 1.1, i); [[0.86, 0.09], [0.76, 0.06], [0.66, 0.03]].forEach(([s, v], j) => { const c = ['#d8a184', '#c98d70', '#b97a60'][j]; for (const a of both) { box(X, y, Z + a * (s * 0.4 - 0.025), s, v, 0.05, c, i); box(X + a * (s / 2 - 0.025), y, Z, 0.05, v, s * 0.8, c, i); } }); box(X, y, Z, 0.58, 0.022, 0.45, POOL, i);
      each(4, (j) => { const a = X - 0.2 + rnd() * 0.4, b = Z - 0.14 + rnd() * 0.28; box(a, y + 0.022, b, 0.08, 0.006, 0.07, '#6fae58', i); if (j % 2) box(a, y + 0.03, b, 0.03, 0.03, 0.03, '#f3b6cf', i); });
      box(x + 0.28, y, z - 0.38, 0.36, 0.08, 0.28, '#c98d70', i); chhatri(k, x + 0.28, y + 0.08, z - 0.38, 0.28, k.pick([RED, '#d8b48c']), k.pick([WHITE, '#d8b48c']), i); k.greenTree(x - 0.28, y, z - 0.36, min(1.9, 0.9 + h * 0.26)); k.greenTree(x - 0.44, y, z - 0.02, 0.9); k.quietTree(x, y, z - 0.46, 0.8);
    },
    meadow(k, x, y, z, W, h, i) {                           // quiet days in a row: amaltas along a red path, and cricket from three days on
      const { box } = k, n = round((W + 0.14) / 1.2), a = x - W / 2; k.lawn(x, y, z, W + 0.06, 1.1, i); path(k, x, y, z + 0.4, W + 0.04, 0.13, i, CLAY); each(n * 2, (j) => { const X = a + (W * (j + 0.5)) / (n * 2); if (j % 2) bed(k, X, y, z + 0.52, 0.34, 0.07, i); else { box(X, y, z + 0.5, 0.03, 0.34, 0.03, '#4d5a62', i); lit(k, X, y + 0.34, z + 0.5, 0.07, 0.06, 0.07, '#e6f1f6', i); } });
      each(n, (j) => { const X = a + (W * (j + 0.5)) / n, far = n > 2 && abs(X - x) < W * 0.32; amaltas(k, X + (far ? 0 : 0.14), y, z - (far ? 0.4 : 0.14), far ? 0.75 : 1, i); k.greenTree(X - 0.42, y, z - 0.42, 0.8 + k.rnd() * 0.6); if (!far) k.greenTree(X + 0.46, y, z - 0.46, 0.6 + k.rnd() * 0.4); });
      if (n > 2) { const Z = z + 0.04; band(k, x, Z, y + 0.018, y + 0.018, 0.88, 0, SNOW, 0, 22, i, 0.33); band(k, x, Z, y + 0.022, y + 0.022, 0.86, 0, '#94c468', '#8cbd62', 22, i, 0.32); box(x, y, Z, 0.66, 0.026, 0.12, '#dcc79c', i); for (const s of [-0.28, 0.28]) box(x + s, y + 0.02, Z, 0.014, 0.12, 0.07, '#fff8e6', i); }
    },
    tree(k, x, y, z, W, h, i) { k.lawn(x, y, z, 1, 1, i); amaltas(k, x + k.rnd() * 0.2 - 0.1, y, z + k.rnd() * 0.2 - 0.1, 0.95 + k.rnd() * 0.35, i); },
  },
  more: {
    house: [
      (k, x, y, z, W, h, i) => {                            // white garden bungalow of New Delhi: a deep verandah on round columns
        const { box } = k, Z = z - 0.2, f = z + 0.08, B = h * 0.74, P = face(x, y, f, 0), t = '#e6e3da'; k.lawn(x, y, z, 1.06, 1.06, i); box(x, y, Z, 0.98, 0.04, 0.92, '#d3d6d4', i); box(x, y, Z, 0.94, B, 0.56, WHITE, i); for (const s of [-1.5, -0.5, 0.5, 1.5]) { arch(k.glow, P, s * 0.22, 0.05, 0.13, B * 0.74, '#5d8a79', i, 0.012, false); band(k, x + s * 0.27, f + 0.15, y, y + B * 0.86, 0.032, 0.028, SNOW, '#f1efe8', 8, i); }
        box(x, y + B * 0.86, Z + 0.06, 1, B * 0.14, 0.76, SNOW, i); box(x, y + B, Z + 0.06, 1.05, h * 0.04, 0.82, t, i); box(x - 0.08, y + B + h * 0.04, Z - 0.04, 0.6, h * 0.16, 0.36, WHITE, i); box(x - 0.08, y + h * 0.95, Z - 0.04, 0.66, h * 0.05, 0.42, t, i); box(x + 0.35, y + B, Z - 0.1, 0.09, h * 0.22, 0.09, t, i);
        for (const s of both) { hedge(k, x + s * 0.33, y, z + 0.49, 0.38, 0.07, i, 0.13); bed(k, x + s * 0.3, y, z + 0.36, 0.3, 0.09, i); } path(k, x, y, z + 0.38, 0.16, 0.3, i, '#c7694c');
      },
      (k, x, y, z, W, h, i) => {                            // small family house: an outside stair, and washing on the terrace
        const { box } = k, c = k.pick(delhi.paint), c2 = k.pick(['#c9664c', '#f4efe2', '#6fa3b0', '#f4efe2']), t = '#f7f4ec', B = h * 0.48, s = k.rnd() < 0.5 ? 1 : -1, X = x - s * 0.14, P = face(x, y, z + 0.4, 0), Q = face(X, y, z + 0.22, 0);
        box(x, y, z, 0.94, B, 0.8, c, i); box(x, y + B, z, 0.98, h * 0.035, 0.84, t, i); box(X, y + B, z - 0.08, 0.64, h * 0.38, 0.6, c2, i); box(X, y + h * 0.86, z - 0.06, 0.72, h * 0.04, 0.7, t, i); box(x - s * 0.05, y + B * 0.82, z + 0.45, 0.32, 0.03, 0.14, c2, i);
        for (const [p, u, v, w, H, col] of [[P, -s * 0.05, 0.02, 0.17, B * 0.76, '#3f7f86'], [P, s * 0.28, B * 0.3, 0.2, B * 0.42, PANE], [P, -s * 0.31, B * 0.3, 0.17, B * 0.42, PANE], [Q, -0.15, B + h * 0.07, 0.16, h * 0.2, PANE], [Q, 0.14, B + h * 0.035, 0.14, h * 0.27, '#3f7f86']]) panel(k.glow, p, u, v, w, H, col, i);
        k.beam([x + s * 0.5, y + 0.02, z + 0.36], [x + s * 0.5, y + B, z - 0.3], 0.09, '#d9d3c6', i); for (const a of both) box(x + s * 0.34, y + B, z + a * 0.3, 0.015, h * 0.3, 0.015, '#6b7176', i); for (const [q, u] of [['#e2608c', -0.18], ['#3f8fd0', -0.02], ['#f3c22b', 0.14]]) box(x + s * 0.34, y + B + h * 0.12, z + u, 0.012, h * 0.16, 0.12, q, i);
        tank(k, x - s * 0.3, y + h * 0.9 - 0.08, z - 0.2, i); box(x, y + h * 0.9, z - 0.2, 0.2, h * 0.1, 0.2, c2, i);
      },
    ],
    shop: [
      (k, x, y, z, W, h, i) => {                            // Connaught Place: white arcades of tall columns with offices above
        const { box } = k, w = SNOW, Z = z - 0.12, f = z + 0.23, g = min(0.62, h * 0.36), g2 = min(0.46, h * 0.26), P = face(x, y, f, 0), e = z + 0.42, T = y + h - 0.16, a = y + g + g2 + 0.08, r = T - a; box(x, y, Z, 1.04, h - 0.16, 0.7, '#efeee8', i); box(x, y, z + 0.02, 1.06, 0.04, 1.02, '#cfd3d3', i);
        for (const u of [-0.34, 0, 0.34]) { panel(k.glow, P, u, 0.05, 0.28, g * 0.66, k.pick(['#9fc6d8', '#e9d3a0', '#8fb7cc']), i); panel(k.solid, P, u, g * 0.76, 0.28, g * 0.13, k.pick(['#1f6b4f', '#1f5fae', '#b8336f', '#c8372f']), i); panel(k.glow, P, u, g + 0.08, 0.17, g2 * 0.66, PANE, i); }
        box(x, y + g, e - 0.09, 1.06, 0.07, 0.3, w, i); each(5, (j) => { const X = x - 0.48 + j * 0.24; band(k, X, e, y + 0.04, y + g, 0.04, 0.034, w, '#eceae2', 8, i); box(X, y + g + 0.07, e, 0.05, g2 - 0.07, 0.05, w, i); }); box(x, y + g + 0.12, e, 1, 0.03, 0.03, w, i);
        box(x, a - 0.08, z + 0.02, 1.08, 0.08, 1.02, w, i); if (r > 0.25) { k.block(x, a, Z, 1, r, 0.72, '#f3f1ea', i); for (const u of [-0.48, 0, 0.48]) box(x + u, a, f + 0.02, 0.07, r, 0.05, w, i); }
        box(x, T, Z, 1.09, 0.06, 0.79, w, i); box(x, T + 0.06, f, 1.03, 0.1, 0.05, w, i); tank(k, x + 0.25, T + 0.06, Z - 0.15, i);
      },
      (k, x, y, z, W, h, i) => {                            // builder floors of South Delhi: parking below, one flat on each floor
        const { box, rnd } = k, Z = z - 0.08, f = z + 0.33, g = 0.34, n = max(2, round((h - g - 0.22) / 0.46)), s = (h - g - 0.22) / n, t = y + h - 0.22, c = k.pick(['#eceae4', '#d5d9db', '#cfc6b6', '#f4f2ec']), c2 = k.pick(['#8d5a42', '#59646c', '#b3523b', '#b59a72']), q = rnd() < 0.5 ? 1 : -1, P = face(x, y, f, 0), X = x - q * 0.09;
        box(x, y, Z - 0.22, 0.49, g, 0.34, '#a9aeb0', i); for (const a of [-0.44, 0, 0.44]) box(x + a, y, Z, 0.07, g, 0.78, '#c9cccc', i); box(x, y, z + 0.5, 1.04, 0.13, 0.04, c2, i); box(x, y + g, Z, 0.98, n * s, 0.82, c, i); box(x + q * 0.4, y + g, f + 0.02, 0.17, n * s + 0.2, 0.09, c2, i);
        each(n, (j) => { const v = g + s * j; box(X, y + v, f + 0.08, 0.8, 0.05, 0.24, SNOW, i); panel(k.glow, P, X - x - 0.17, v + 0.06, 0.34, s * 0.7, '#6f9db4', i); panel(k.glow, P, X - x + 0.21, v + 0.06, 0.24, s * 0.7, '#a7c7d6', i); box(X, y + v + 0.05, f + 0.19, 0.78, s * 0.3, 0.02, '#a9cfdc', i); shrub(k, X + (rnd() - 0.5) * 0.66, y + v + 0.05, f + 0.14, i, 0.09);
          for (const a of [1, 3]) for (const r of [-0.24, 0.1]) panel(k.glow, face(x, y, Z, a, 0.49), r, v + s * 0.3, 0.17, s * 0.42, PANE, i); });
        box(x, t, Z, 1.04, 0.05, 0.88, SNOW, i); box(x - q * 0.2, t + 0.05, Z - 0.18, 0.34, 0.17, 0.3, c, i); tank(k, x + q * 0.2, t + 0.04, Z - 0.2, i, 0.9); hedge(k, x + q * 0.1, t + 0.05, f - 0.08, 0.4, 0.1, i);
      },
    ],
    office: [
      (k, x, y, z, W, h, i) => {                            // government and bank offices of the 1970s: raw concrete with deep sun shades
        const { box } = k, c = k.pick(['#cfccc3', '#d9d2c2', '#c3cacb']), g = 0.5, H = h - 0.92, B = y + g + H, m = k.pick([4, 5]); box(x, y, z, 0.6, g, 0.6, '#8c979c', i); for (const a of both) { for (const b of both) box(x + a * 0.42, y, z + b * 0.42, 0.12, g, 0.12, c, i); box(x + a * 0.2, B, z - 0.1, 0.09, 0.25, 0.5, c, i); } path(k, x, y, z, 1.02, 1.02, i, '#b9bfc0');
        k.block(x, y + g, z, 0.86, H, 0.86, '#a4bccb', i); slabs(k, x, y + g, z, 0.96, H, 0.96, max(4, round(H / 0.36)), c, i, 0.07); box(x, y + g - 0.03, z, 1.04, 0.07, 1.04, c, i); piers(k, x, y + g, z, 0.92, H, 0.96, m, c, i);
        box(x, B + 0.23, z - 0.1, 0.74, 0.19, 0.62, c, i); box(x, B, z + 0.3, 0.3, 0.14, 0.24, '#97a3a8', i);
      },
      (k, x, y, z, W, h, i) => {                            // Nehru Place and Jasola: blue glass held by corner piers of pink sandstone, a stepped top
        const { box } = k, c = k.pick(['#c98a70', '#d8c1a0', '#c3ccd1', '#b96f58']), glass = k.pick(['#8db9cf', '#7fa9c2', '#9cc7cf']), g = 0.52, T = h * 0.16, H = h - T - g, q = k.rnd() < 0.5 ? 1 : -1, X = x + q * 0.12; podium(k, x, y, z, 1.06, g, c, i, '#cfe4ee', 1.04); k.block(x, y + g, z, 0.88, H, 0.88, glass, i);
        for (const a of both) { for (const b of both) box(x + a * 0.4, y + g, z + b * 0.4, 0.2, H + (a === q ? T * 0.5 : 0.06), 0.2, c, i); for (const u of [-0.1, 0.1]) { box(x + u, y + g, z + a * 0.45, 0.025, H, 0.04, '#eef3f5', i); box(x + a * 0.45, y + g, z + u, 0.04, H, 0.025, '#eef3f5', i); } }
        slabs(k, x, y + g, z, 0.89, H, 0.89, max(1, round(h / 3)), c, i, 0.1); k.block(X, y + h - T, z, 0.6, T - 0.06, 0.62, glass, i); box(X, y + h - 0.08, z, 0.72, 0.08, 0.74, '#f2efe8', i); if (h > 8) k.mast(X, y + h, z, 0.6, i);
      },
    ],
    round: [(k, x, y, z, W, h, i) => {                      // 25+: two wings of red sandstone with a glass hall between them under one great white pergola
      const { box } = k, n = max(1, round(W / 2)), w = W / n; row(x, W, 2, (X, _, e) => { const H = h * (e % 2 ? 0.84 : 1), T = H - 0.34, a = w * 0.37; box(X, y, z, w - 0.02, 0.06, 1.06, '#d8cdb8', i); box(X, y + 0.1, z, w * 0.4, T * 0.86, 0.62, '#86b3c8', i); strips(k, X, y + 0.1, z, w * 0.4, T * 0.86, 0.62, round(T / 0.5), '#5f93ad', i);
        for (const s of both) { const U = X + s * w * 0.32, S = T * (s > 0 ? 0.94 : 0.8); box(U, y, z, w * 0.3, S, 0.9, s > 0 ? '#c4694f' : '#b85f47', i); for (let f = 1, m = round(S / 0.42); f < m; f++) { const Y = (f * S) / m; for (const d of [0, 2]) panel(k.glow, face(U, y, z, d, 0.45), 0, Y, w * 0.24, 0.15, '#9cc3d4', i); panel(k.glow, face(U, y, z, s > 0 ? 1 : 3, w * 0.15), 0, Y, 0.6, 0.15, '#9cc3d4', i); if (f % 6 === 3) { box(U, y + Y - 0.02, z, w * 0.31, 0.06, 1, '#efe2c8', i); box(U, y + Y + 0.04, z + 0.44, w * 0.26, 0.1, 0.07, LEAF[1], i); } } hedge(k, U, y + S, z, w * 0.26, 0.8, i); }
        for (const s of both) for (const v of [-0.4, 0.4]) box(X + s * a, y + T * 0.8, z + v, 0.05, H - T * 0.8 - 0.1, 0.05, '#f3f3ee', i); for (const v of [-0.46, 0, 0.46]) box(X, y + H - 0.1, z + v, w - 0.06, 0.1, 0.06, '#f3f3ee', i); row(X, w - 0.1, 0.17, (u) => box(u, y + H - 0.07, z, 0.04, 0.07, 1.02, '#f3f3ee', i)); k.beacon(X, y + H + 0.15, z); });
    }],
    twin: [(k, x, y, z, W, h, i) => {                       // 50+: a housing society of Dwarka: cream towers with round tops, a pool and palms between them
      const { box } = k, n = W > 3 ? 3 : 2, w = min((W / n) * 0.84, 1.3), p = min(0.7, h * 0.1), c = k.pick(['#f1e8d6', '#e9ecea', '#f0dfcf']), c2 = k.pick(['#b8604a', '#5f8f9c', '#c27a56']); podium(k, x, y, z, W, p, '#e2d8c6', i, '#dfeaf0'); k.lawn(x, y + p, z, W, 1.04, i);
      each(n, (q) => { const X = x + (W - w) * (q / (n - 1) - 0.5), H = h * [1, 0.88, 0.95][q], T = H - p - 0.62, m = round(T / 0.42), Y = y + p; k.block(X, Y, z - 0.04, w, T, 0.8, c, i); box(X, Y, z - 0.04, w * 0.24, T + 0.4, 0.88, c2, i); panel(k.glow, face(X, Y, z, 0, 0.4), 0, 0.3, w * 0.08, T - 0.3, '#cfe4ee', i);
        for (const s of both) { balconies(k, X + s * w * 0.32, Y, z - 0.04, w * 0.28, T, 0.8, m, i, { rail: s > 0 ? SNOW : '#cfe0e4', out: 0.13, side: false, plants: 0.12 }); box(X + s * w * 0.5, Y, z - 0.04, 0.05, T, 0.3, c2, i); box(X + s * w * 0.32, Y + T, z - 0.04, w * 0.38, 0.06, 0.92, SNOW, i); for (const d of [0, 2]) arch(k.solid, face(X + s * w * 0.32, Y + T + 0.06, z - 0.04, d, 0.36), 0, 0, w * 0.32, 0.3, c2, i, 0, false); tank(k, X + s * w * 0.32, Y + T + 0.06, z - 0.1, i, 1.4); }
        box(X, Y + T + 0.4, z - 0.04, w * 0.34, 0.05, 0.96, SNOW, i); chhatri(k, X, Y + T + 0.45, z, min(0.2, w * 0.3), '#f4eee0', c2, i, 8); k.beacon(X, y + H + 0.2, z); if (q && W > 1.5) { const M = X - (W - w) / (n - 1) / 2; box(M, Y, z + 0.3, 0.34, 0.03, 0.24, '#57b7d2', i); royalPalm(k, M, Y, z + 0.06, 0.6, i); } });
    }],
    cocoon: [(k, x, y, z, W, h, i) => {                      // 100+: a new glass office of Gurugram: three boxes that slide over each other
      const { box } = k, g = min(0.8, h * 0.08), w = W - 0.2, U = [[0, 0.34, 1, 0], [0.34, 0.68, 0.84, 1], [0.68, 0.97, 0.7, -1]]; podium(k, x, y, z, W, g, '#d8c1a0', i, '#dfeaf0'); hedge(k, x, y + g, z + 0.47, W * 0.9, 0.08, i);
      U.forEach(([a, b, q, s], f) => { const Y = y + g + (h - g) * a, H = (h - g) * (b - a) - 0.24, u = w * q, X = x + s * (w - u) * 0.3, d = 0.94 - f * 0.1, m = max(3, round(u / 0.2)); box(X, Y, z, u * 0.86, 0.24, d * 0.8, '#54707e', i); k.block(X, Y + 0.24, z, u, H, d, ['#7fb0c8', '#93c0cd', '#a6cbd8'][f], i); piers(k, X, Y + 0.24, z, u - 0.05, H, d, m, f === 1 ? '#c4694f' : '#e8eef0', i, 0.035); for (const v of [Y + 0.2, Y + 0.2 + H]) box(X, v, z, u + 0.1, 0.07, d + 0.1, '#f5f2ea', i);
        if (f) for (const v of [-0.3, 0, 0.3]) row(X - s * u * 0.55, w * 0.06, 0.2, (n) => shrub(k, n, Y + 0.02, z + v, i, 0.1)); slabs(k, X, Y + 0.24, z, u, H, d, max(2, round(H / 1.6)), '#f5f2ea', i, 0.05, 0.06); });
      const X = x - w * 0.09, T = y + h - (h - g) * 0.03; lit(k, X, T, z, w * 0.5, 0.3, 0.5, '#cfe6f0', i); box(X, T + 0.3, z, w * 0.62, 0.05, 0.66, '#f5f2ea', i); k.mast(X, T + 0.35, z, 0.9, i);
    }],
    garden: [(k, x, y, z, W, h, i) => {                     // the park of a housing colony: swings, a slide, a hedge and a neem tree
      const { box, beam } = k, blue = BLUE, Z = z + 0.1; k.lawn(x, y, z, 1.08, 1.08, i); path(k, x + 0.08, y, Z, 0.8, 0.56, i, '#d9c9a6'); for (const u of [-0.3, 0.1]) for (const v of [-0.08, 0.08]) beam([x + u, y, Z + v], [x + u, y + 0.34, Z], 0.025, blue, i); box(x - 0.1, y + 0.33, Z, 0.44, 0.025, 0.025, blue, i);
      for (const u of [-0.2, 0]) { box(x + u, y + 0.1, Z, 0.012, 0.24, 0.012, '#8a9299', i); box(x + u, y + 0.09, Z, 0.08, 0.015, 0.05, '#c8372f', i); }
      box(x + 0.4, y, z - 0.06, 0.1, 0.24, 0.1, '#f3c22b', i); k.solid([x + 0.36, y + 0.03, z + 0.34], [x + 0.44, y + 0.03, z + 0.34], [x + 0.44, y + 0.24, z - 0.02], [x + 0.36, y + 0.24, z - 0.02], '#e2608c', i); hedge(k, x, y, z - 0.5, 1.04, 0.06, i, 0.12); hedge(k, x - 0.5, y, z, 0.06, 1.04, i, 0.12); k.greenTree(x - 0.28, y, z - 0.28, 1.35); k.greenTree(x + 0.2, y, z - 0.38, 0.9); bed(k, x - 0.36, y, z + 0.42, 0.24, 0.12, i);
    }],
    pond: [(k, x, y, z, W, h, i) => {                       // a lake in a deer park: reeds and rocks, an arched bridge and willows
      k.lawn(x, y, z, 1.1, 1.1, i); k.pond(x, y, z + 0.12, 0.45, 0.32, i); for (let j = -3; j < 4; j++) { const v = y + 0.17 - j * j * 0.013; k.box(x + 0.14, v, z + 0.12 + j * 0.115, 0.18, 0.025, 0.12, '#c3ae90', i); for (const s of [-0.09, 0.09]) k.box(x + 0.14 + s, v, z + 0.12 + j * 0.115, 0.015, 0.1, 0.12, '#a89478', i); }
      rock(k, x - 0.42, y, z + 0.36, 0.07, i); rock(k, x + 0.44, y, z + 0.4, 0.06, i); each(7, (j) => k.box(x - 0.4 + j * 0.035, y, z - 0.06 - j * 0.02, 0.014, 0.16 + (j % 3) * 0.05, 0.014, '#7fa05a', i)); willow(k, x - 0.34, y, z - 0.34, 0.24, 1, i); willow(k, x + 0.4, y, z - 0.38, 0.2, 0.85, i, '#7aa862'); k.greenTree(x + 0.04, y, z - 0.46, 0.8);
    }],
    tree: [null, (k, x, y, z, W, h, i) => { k.lawn(x, y, z, 1, 1, i); band(k, x, z, y, y + 0.1, 0.3, 0.3, CLAY, '#b96a52', 10, i); band(k, x, z, y + 0.1, y + 0.1, 0.3, 0, '#d8c7ad', 0, 10, i); banyan(k, x, y + 0.1, z, 0.44, 1.05 + k.rnd() * 0.3, i, '#558f49'); }],   // an old pipal tree on its round brick seat
    meadow: [(k, x, y, z, W, h, i) => {                     // a plant nursery under flame trees, with a tea stall
      const n = round((W + 0.14) / 1.2); k.lawn(x, y, z, W + 0.06, 1.1, i); path(k, x, y, z + 0.06, W, 0.14, i, '#d9c9a6'); row(x, W * 0.9, 0.15, (X, w, q) => { for (const b of [0.24, 0.38]) if (q % 8 < 6) { k.box(X, y, z + b, 0.08, 0.06, 0.08, '#b0654a', i); k.box(X, y + 0.06, z + b, 0.1, 0.05 + k.rnd() * 0.06, 0.1, k.pick([...LEAF, '#e35d86', '#f2a02c', SNOW]), i); } });
      each(n, (j) => { const X = x + ((j + 0.5) / n - 0.5) * W; j % 2 ? tree(k, X, y, z - 0.28, 0.42, 1.15, 'flat', '#e2603c', i, 0.5) : k.greenTree(X, y, z - 0.28, 1.4); k.greenTree(X + 0.44, y, z - 0.42, 0.6); k.bench(X - 0.36, y, z - 0.08, i); }); stall(k, x + W / 2 - 0.3, y, z + 0.32, BLUE, i, 0.34);
    }],
    corner: [
      (k, x, y, z) => { k.lawn(x, y, z, 1.2, 1.2); path(k, x, y, z + 0.1, 0.9, 0.66); stall(k, x - 0.16, y + 0.02, z, k.pick([BLUE, '#1a8a8c', '#c8372f'])); stools(k, x + 0.26, y + 0.02, z + 0.16); stools(k, x - 0.1, y + 0.02, z + 0.32, undefined, '#c8372f'); k.greenTree(x + 0.36, y, z - 0.36, 1.2); },   // a chai stall under a neem
      null,
      (k, x, y, z) => { k.lawn(x, y, z, 1.2, 1.2); k.box(x, y, z - 0.1, 0.46, 0.4, 0.34, '#f4f6f6'); k.box(x, y + 0.1, z - 0.1, 0.48, 0.07, 0.36, '#2a6fc0'); lit(k, x, y + 0.2, z - 0.1, 0.36, 0.13, 0.36, '#dff0fa'); k.box(x, y + 0.4, z - 0.04, 0.58, 0.04, 0.56, '#2a6fc0'); hedge(k, x + 0.42, y, z - 0.1, 0.16, 0.5); amaltas(k, x - 0.38, y, z + 0.3, 0.7); },   // a milk booth
    ],
  },
  kerb: {                                                   // neem and jamun along the avenues, amaltas in flower, black kites in the sky
    light: '#ffe9c4', birds: '#4a4f55',
    lamp(k, x, y, z) { k.box(x, y, z, 0.07, 0.1, 0.07, '#2f5a4c'); k.box(x, y + 0.1, z, 0.035, 0.78, 0.035, '#2f5a4c'); k.box(x, y + 0.84, z, 0.28, 0.025, 0.025, '#2f5a4c'); for (const s of [-0.12, 0.12]) lit(k, x + s, y + 0.86, z, 0.07, 0.1, 0.07, '#fff0cf'); },
    tree(k, x, y, z, s = 1) { const r = k.rnd(); if (r < 0.16) k.quietTree(x, y, z, 0.8 * s); else tree(k, x, y, z, 0.2 * s, (0.9 + r * 0.4) * s, 'round', r < 0.28 ? '#e2603c' : r < 0.65 ? '#4a7f45' : '#5f9850', undefined, 0.42); },
  },
  terrain: [['waves', 2], ['ridge', [-13, -9], [-9, 8], 9, 1.8]],
  block: { size: [-37, 62, -34, 37] },
  tells: {     // what each model and its other versions are, for the person who walks past
    tree: ['Amaltas tree', null, 'An old pipal tree on its round brick seat'],
    meadow: ['Amaltas trees along a red path|With yellow flowers, and room for cricket', 'A plant nursery under flame trees|With a tea stall'],
    house: ['Haveli and bungalow|Painted plaster, a carved arch and a jharokha bay', 'White garden bungalow of New Delhi|A deep verandah on round columns', 'Small family house|An outside stair, and washing on the terrace'],
    garden: ['Charbagh|Four beds between water channels, cypresses at the corners', 'The park of a housing colony|Swings, a slide, a hedge and a neem tree'],
    shop: ['Bazaar and colonnade|An open shop, iron balconies, a tall sign', 'Connaught Place|White arcades of tall columns with offices above', 'Builder floors of South Delhi|Parking below, one flat on each floor'],
    pond: ['The old stone tanks such as Hauz Khas|Steps down to the water and a chhatri on the bank', 'A lake in a deer park|Reeds and rocks, an arched bridge and willows'],
    office: ['Offices and flats|Flats of a housing society: two wings with balconies and arched tops', 'Government and bank offices of the 1970s|Raw concrete with deep sun shades', 'Nehru Place and Jasola|Blue glass held by corner piers of pink sandstone, a stepped top'],
    round: ['Tiered round offices|Round offices of Barakhamba Road, drums of buff sandstone that step back', 'Two wings of red sandstone with a glass hall between them under one great white pergola'],
    twin: ['Curved twin offices|Two curved office slabs back to back on one round podium', 'A housing society of Dwarka|Cream towers with round tops, a pool and palms between them'],
    cocoon: ['Jaali tower|A bowed glass tower between two sandstone walls, with stone lattice (jaali) and garden floors', 'A new glass office of Gurugram|Three boxes that slide over each other'],
    sky: ['Garden high-rise|The new high-rise homes: three joined towers, garden floors and a lit lantern'],
  },
  secrets: [   // stories about the city, for the person who walks there
    { kind: 'plaque', sign: 'Red Fort', title: 'The throne that was taken', text: 'Shah Jahan had the Red Fort built from 1639. A Persian king took its Peacock Throne away in 1739. In August 1947 the flag of free India went up over the gate.', link: 'https://en.wikipedia.org/wiki/Red_Fort' },
    { kind: 'gem', sign: 'Iron Pillar', title: '1,600 years and hardly any rust', text: 'This pillar of iron is about 1,600 years old, weighs six tons, and hardly rusts. The phosphorus in the iron made a thin skin that protects it.', link: 'https://en.wikipedia.org/wiki/Iron_pillar_of_Delhi' },
    { kind: 'gem', sign: 'Lotus Temple', title: 'A flower for everyone', text: '27 petals covered in marble make up the Lotus Temple. It belongs to the Baháʼí faith, but people of every religion are welcome inside.', link: 'https://en.wikipedia.org/wiki/Lotus_Temple' },
    { kind: 'plaque', sign: 'Humayun\'s Tomb', title: 'Before the Taj Mahal', text: 'Bega Begum had this tomb built for her husband, the emperor Humayun. It was the first great garden tomb of India, and it showed the way to the Taj Mahal.', link: 'https://en.wikipedia.org/wiki/Humayun%27s_Tomb' },
    { kind: 'plaque', sign: 'Qutb Minar', title: 'A tower of brick', text: 'The Qutb Minar was begun in 1199 and is 73 metres high. It is called the tallest brick minaret in the world.', link: 'https://en.wikipedia.org/wiki/Qutb_Minar' },
    { kind: 'lantern', sign: 'Bangla Sahib', title: 'Water from the well', text: 'Guru Har Krishan lived in this house in the 17th century. Sikhs from all over the world take water from its well home with them.', link: 'https://en.wikipedia.org/wiki/Gurdwara_Bangla_Sahib' },
    { kind: 'plaque', sign: 'Chandni Chowk', title: 'The street of moonlight', text: 'Princess Jahanara, a daughter of the emperor, planned this market in 1650. Water ran down the middle, and the moon shone in it. That is what the name means.', link: 'https://en.wikipedia.org/wiki/Chandni_Chowk' },
    { kind: 'gem', sign: 'Jantar Mantar', title: 'A sundial like a house', text: 'In 1724 Maharaja Jai Singh built 13 instruments of stone to read the sky. One of them is a giant sundial.', link: 'https://en.wikipedia.org/wiki/Jantar_Mantar,_New_Delhi' },
    { kind: 'shop', sign: 'Butter chicken', title: 'Saved by the sauce', text: 'In the 1950s the Moti Mahal restaurant made it famous. It is said that the cooks put leftover tandoori chicken into tomato sauce with butter, so that nothing was wasted.', link: 'https://en.wikipedia.org/wiki/Butter_chicken' },
    { kind: 'gem', sign: 'Delhi Metro', title: 'A clean ride', text: 'The first line of the metro opened in December 2002. The United Nations named it the first railway in the world to earn carbon credits for the dirty air it saves.', link: 'https://en.wikipedia.org/wiki/Delhi_Metro' },
    { kind: 'lantern', sign: 'Nizamuddin', title: 'Songs in the night', text: 'People sing at the grave of the saint Nizamuddin every evening. Thursdays are the fullest. The poet Amir Khusrau, who loved his master, lies next to him.', link: 'https://en.wikipedia.org/wiki/Nizamuddin_Dargah' },
    { kind: 'plaque', sign: 'India Gate', title: '13,313 names', text: 'India Gate remembers more than 74,000 soldiers of the Indian Army who died from 1914 to 1921. 13,313 names are cut into its stone.', link: 'https://en.wikipedia.org/wiki/India_Gate' },
  ],
  places: [{ name: 'India Gate', is: 'An arch for more than 74,000 soldiers who died from 1914 to 1921', at: [48, 7.7, 6] }, { name: 'Red Fort', is: 'The fort of Shah Jahan, where the flag of free India went up in 1947', at: [48, 6, -24.1] }, { name: "Humayun's Tomb", is: 'The first great garden tomb of India, it showed the way to the Taj Mahal', at: [14, 6.2, 27.6] }, { name: 'Lotus Temple', is: 'A house of prayer like a flower, open to people of every religion', at: [-16.6, 4, 27.8] }, { name: 'Jama Masjid', is: 'Great mosque of Shah Jahan from 1656, with room for 25,000 people', at: [-29.7, 9, 3] }, { name: 'Qutub Minar', is: 'Tower of brick, begun in 1199, 73 metres high', at: [27.8, 17.3, -9.6] }, { name: 'Lodhi Garden', is: 'A park around the tombs of kings from the 15th and 16th century', at: [27.8, 5.2, 5.4] }],
  landmarks(k) {
    const { THREE, add, slab, std, box, block, beam, solid, glow, rnd, pick, parkMat, onMode, scene } = k, Y = -1.14, lake = k.water(new THREE.MeshBasicMaterial(), { scale: 1.8 }), grass = std({}); onMode((mode, c) => { lake.color.set(c.lake); grass.color.set(c.ground); });
    add(slab(130, 100, 6, 0.06), grass, 12, -1.2, 0);
    const path = std({ color: PATH }), red = std({ color: '#c08a70' }), tar = std({ color: '#8b9094' });
    // the old stones are lit from below in the evening
    const lamps = [[50.5, 1.5, 14, 13], [48, 3, -19, 15], [16, 2, 36, 15], [-16, 1, 35.5, 15], [-24.6, 4, 3, 14], [31, 4, -4, 15]].map(([x, y, z, r], j) => { const o = new THREE.PointLight(j === 3 ? '#cfe2ff' : '#ffc27c', 0, r, 1); o.position.set(x, y, z); scene.add(o); return o; }); onMode((mode) => lamps.forEach((o) => (o.intensity = mode === 'night' ? 15 : 0)));
    const lamp = (x, z) => { box(x, Y, z, 0.07, 1.1, 0.07, '#46525a'); box(x, Y + 1.08, z, 0.42, 0.04, 0.16, '#46525a'); for (const s of both) lit(k, x + s * 0.13, Y + 1.12, z, 0.14, 0.16, 0.14, '#f3f7fa'); };

    // Kartavya Path: the road to India Gate, red gravel walks and two canals with rowing boats
    { const X = 48; add(slab(19, 70, 1, 0.05), parkMat, X, Y - 0.03, 20); add(slab(2.6, 40, 0.1, 0.04), tar, X, Y, 32.5); for (const s of both) { add(slab(1.1, 60, 0.1, 0.045), red, X + s * 3, Y, 16.5); add(slab(2.2, 27, 0.2, 0.05), path, X + s * 6.2, Y, 21); add(slab(1.8, 26.6, 0.1, 0.03), lake, X + s * 6.2, Y + 0.04, 21); for (let z = 13; z < 36; z += 3.2) lamp(X + s * 1.75, z); k.sail([[X + s * 6.2, 32], [X + s * 6.2, 9.5]], 0.5, () => { box(0, -1.08, 0, 1, 0.14, 0.42, '#3f86b8'); box(0.55, -1.02, 0, 0.18, 0.12, 0.26, '#3f86b8'); box(0, -0.95, 0, 0.12, 0.03, 0.4, '#e9eef0'); box(-0.3, -0.95, 0, 0.12, 0.03, 0.4, '#e9eef0'); }, -1.19); }
      add(slab(10.4, 11, 4, 0.05), path, X, Y, 6); add(slab(8.4, 9, 3, 0.05), red, X, Y + 0.02, 6); }

    // India Gate: 42 m high, the arch is 9 by 21 m
    { const X = 48, Z = 6, C = '#e0c89f', C2 = '#cfb48a', y = Y + 0.07, w = 5.6, d = 3, aw = 1.9, ah = 4.3, top = 5.3, N = 12, side = 1.0, sh = 3.1;
      box(X, y, Z, w + 1.6, 0.14, d + 1.5, '#c9a183'); box(X, y + 0.14, Z, w + 0.9, 0.14, d + 0.8, '#c58f74'); const F = y + 0.28;
      // the arch: a wall with a round hole on both long sides, its vault between them
      for (const q of [0, 2]) { const P = face(X, F, Z, q, d / 2), put = (a, c, e, f, col = C) => solid(P(a, c), P(e, c), P(e, f), P(a, f), col); put(-w / 2, 0, -aw / 2, top); put(aw / 2, 0, w / 2, top);
        each(N, (j) => { const a = -cos((j / N) * PI), e = -cos(((j + 1) / N) * PI), v = (t) => ah - aw / 2 + curve(t, aw); solid(P((a * aw) / 2, v(a)), P((e * aw) / 2, v(e)), P((e * aw) / 2, top), P((a * aw) / 2, top), C); if (q === 0) solid(P((a * aw) / 2, v(a)), P((a * aw) / 2, v(a), -d), P((e * aw) / 2, v(e), -d), P((e * aw) / 2, v(e)), j % 2 ? C2 : '#d6bd93');
          beam(P((a * aw) / 2 * 1.08, ah - aw / 2 + curve(a, aw) * 1.08, 0.02), P((e * aw) / 2 * 1.08, ah - aw / 2 + curve(e, aw) * 1.08, 0.02), 0.1, '#eedcb8'); });
        for (const a of both) { box(...P(a * (w / 2 - 0.42), 0), 0.62, top, 0.1, '#e6cfa8'); box(...P(a * (aw / 2 + 0.13), ah - aw / 2 - 0.08), 0.36, 0.13, 0.12, '#eedcb8'); } box(...P(0, ah - 0.02), 0.24, 0.42, 0.18, '#eedcb8'); }
      for (const a of both) { solid([X + (a * aw) / 2, F, Z + d / 2], [X + (a * aw) / 2, F, Z - d / 2], [X + (a * aw) / 2, F + ah - aw / 2, Z - d / 2], [X + (a * aw) / 2, F + ah - aw / 2, Z + d / 2], C2);
        const P = face(X, F, Z, a > 0 ? 1 : 3, w / 2); solid(P(-d / 2, 0), P(d / 2, 0), P(d / 2, top), P(-d / 2, top), C); arch(solid, P, 0, 0, side + 0.24, sh + 0.12, '#eedcb8', -1, 0.012, false); arch(solid, P, 0, 0, side, sh, '#8d7655', -1, 0.024, false); box(...P(0, 0, 0.02), 0.12, 1.5, side, C2); panel(solid, P, 0, 0, 0.42, 1.1, '#6b5a48', -1, 0.09); }
      const T = F + top;
      box(X, T, Z, w + 0.2, 0.16, d + 0.2, '#eedcb8'); box(X, T + 0.16, Z, w + 0.5, 0.2, d + 0.5, '#e6cfa8'); box(X, T + 0.36, Z, w + 0.3, 0.12, d + 0.3, C2); box(X, T + 0.48, Z, w - 0.2, 1.15, d - 0.2, C); box(X, T + 1.63, Z, w + 0.05, 0.14, d + 0.05, '#eedcb8'); box(X, T + 1.77, Z, w - 0.9, 0.34, d - 0.6, C); box(X, T + 2.11, Z, w - 2, 0.3, d - 0.95, '#d6bd93'); box(X, T + 2.41, Z, 2.2, 0.22, 1.5, C); band(k, X, Z, T + 2.63, T + 2.88, 0.5, 0.78, '#e6cfa8', C2, 20); band(k, X, Z, T + 2.86, T + 2.94, 0.78, 0, '#cbb185', 0, 20);
      // INDIA, cut in the stone on both long sides
      for (const q of [0, 2]) { const P = face(X, T + 0.78, Z, q, (d - 0.2) / 2 + 0.01), L = { I: [[0.5, 0, 0.5, 1]], N: [[0, 0, 0, 1], [0, 1, 1, 0], [1, 0, 1, 1]], D: [[0, 0, 0, 1], [0, 1, 0.7, 0.9], [0.7, 0.9, 1, 0.5], [1, 0.5, 0.7, 0.1], [0.7, 0.1, 0, 0]], A: [[0, 0, 0.5, 1], [0.5, 1, 1, 0], [0.22, 0.38, 0.78, 0.38]] }; [...'INDIA'].forEach((l, j) => L[l].forEach(([a, c, e, f]) => beam(P((j - 2) * 0.72 - 0.21 + a * 0.42, c * 0.58), P((j - 2) * 0.72 - 0.21 + e * 0.42, f * 0.58), 0.075, '#7d6446'))); }
      four((a, c) => { box(X + a * 4.1, y, Z + c * 3.6, 0.3, 0.5, 0.3, '#c9a183'); });
      // the stone canopy behind the gate, 22 m high
      const cz = -7; add(slab(5, 5, 2, 0.08), path, X, Y, cz); box(X, Y + 0.08, cz, 3, 0.3, 3, '#c58f74'); four((a, c) => { box(X + a * 0.85, Y + 0.38, cz + c * 0.85, 0.4, 0.3, 0.4, C2); band(k, X + a * 0.85, cz + c * 0.85, Y + 0.68, Y + 2.5, 0.16, 0.14, C, '#e6cfa8', 12); box(X + a * 0.85, Y + 2.5, cz + c * 0.85, 0.42, 0.16, 0.42, '#e6cfa8'); });
      box(X, Y + 2.66, cz, 2.3, 0.3, 2.3, C); box(X, Y + 2.96, cz, 2.7, 0.1, 2.7, '#e6cfa8'); box(X, Y + 3.06, cz, 1.7, 0.25, 1.7, C); dome(k, X, Y + 3.31, cz, 0.72, 0.8, C, -1, 16, C2); }

    // the Red Fort with its Lahori Gate: walls 18 m and a gate 33 m high, seven small white domes
    { const X = 48, Z = -25, y = Y, W = 25, H = 3.5; for (const s of both) { box(X + s * (W / 4 + 1.2), y, Z, W / 2 - 2.4, H, 0.9, RED); box(X + s * W / 2, y, Z - 4.1, 0.9, H, 7.4, RED); box(X + s * (W / 4 + 1.2), y, Z + 0.12, W / 2 - 2.4, 0.6, 0.9, DEEP); box(X + s * (W / 4 + 1.2), y + H * 0.7, Z + 0.06, W / 2 - 2.4, 0.09, 0.9, ROSE); }
      each(62, (j) => { const x = X - W / 2 + 0.2 + j * 0.403; if (abs(x - X) > 3) arch(solid, face(x, y + H, Z, 0, 0.44), 0, 0, 0.27, 0.34, RED, -1, 0, true, 4); }); for (const s of both) each(17, (j) => arch(solid, face(X + s * (W / 2 + 0.44), y + H, Z - 0.6 - j * 0.42, 1), 0, 0, 0.27, 0.34, RED, -1, 0, true, 4));
      const tower = (x, z, r, h, c) => { band(k, x, z, y, y + 0.6, r + 0.08, r + 0.08, DEEP, 0, 8); band(k, x, z, y + 0.6, y + h, r, r * 0.95, RED, '#bb5b43', 8); band(k, x, z, y + h * 0.66, y + h * 0.7, r + 0.05, r + 0.05, ROSE, 0, 8); band(k, x, z, y + h, y + h + 0.12, r + 0.12, r + 0.12, ROSE, 0, 8); band(k, x, z, y + h + 0.12, y + h + 0.12, r + 0.12, 0, CLAY, 0, 8); chhatri(k, x, y + h + 0.12, z, c, CLAY, WHITE); };
      for (const s of both) { tower(X + s * 7.4, Z + 0.3, 0.75, 3.7, 0.9); tower(X + s * W / 2, Z, 0.95, 3.9, 1.1); tower(X + s * 2.9, Z + 0.7, 1.05, 5.1, 1.35); }
      box(X, y, Z + 0.2, 4.6, 4.8, 2.2, '#b85a42'); const P = face(X, y, Z, 0, 1.3); panel(solid, P, 0, 0.05, 2.9, 4.4, ROSE, -1, 0.01); panel(solid, P, 0, 0.05, 2.7, 4.25, RED, -1, 0.02); arch(solid, P, 0, 0, 2.1, 3.6, WHITE, -1, 0.03); arch(solid, P, 0, 0, 1.9, 3.45, '#7d3527', -1, 0.045); arch(solid, P, 0, 0, 1.1, 1.9, '#3a2a28', -1, 0.06); for (const s of both) for (const v of [0.5, 2.6]) arch(solid, P, s * 1.75, v, 0.5, 1.5, '#8a3b2b', -1, 0.03);
      box(X, y + 4.8, Z + 0.7, 4.7, 0.12, 1.3, ROSE); each(7, (j) => { const x = X - 1.62 + j * 0.54; for (const a of both) box(x + a * 0.21, y + 4.92, Z + 0.9, 0.07, 0.55, 0.4, CLAY); box(x, y + 5.4, Z + 0.9, 0.52, 0.1, 0.5, '#e8d2bd'); dome(k, x, y + 5.5, Z + 0.9, 0.21, 0.3, WHITE, -1, 8); }); for (const s of both) { box(X + s * 2, y + 4.8, Z + 0.95, 0.16, 1.3, 0.16, ROSE); dome(k, X + s * 2, y + 6.1, Z + 0.95, 0.12, 0.2, WHITE, -1, 6); }
      add(slab(3, 9, 0.2, 0.05), red, X, Y, Z + 5); for (const [x, z, w, d] of [[43, -30, 5, 1.8], [53, -30.6, 4, 1.8], [48, -31.4, 2.6, 2]]) { box(x, y, z, w, 0.3, d, '#d8b9a2'); each(w / 0.5 + 1, (j) => { for (const s of both) box(x - w / 2 + 0.1 + j * 0.49, y + 0.3, z + s * (d / 2 - 0.1), 0.12, 0.9, 0.12, WHITE); }); box(x, y + 1.2, z, w + 0.4, 0.14, d + 0.4, WHITE); box(x, y + 1.34, z, w - 0.1, 0.2, d - 0.1, '#efe6d6'); for (const a of both) chhatri(k, x + a * (w / 2 - 0.35), y + 1.5, z, 0.5, WHITE, WHITE, -1, 8); } }

    // Humayun's Tomb: a terrace of arches 91 m wide, a white dome 47 m high, and a garden in four parts
    { const X = 14, Z = 27.6, p = 6.1, y = Y + 0.05, T = 1.1; add(slab(22, 17.6, 1, 0.05), parkMat, X, Y - 0.01, Z + 0.1); for (const s of both) { add(slab(5, 1.5, 0.1, 0.05), red, X + s * 8.5, Y + 0.02, Z); add(slab(4.8, 0.4, 0.1, 0.05), lake, X + s * 8.5, Y + 0.04, Z); add(slab(1.5, 2.6, 0.1, 0.05), red, X, Y + 0.02, Z + s * 7.4); add(slab(0.4, 2.4, 0.1, 0.05), lake, X, Y + 0.04, Z + s * 7.4); }
      box(X, y, Z, p * 2 + 0.5, 0.12, p * 2 + 0.5, '#d8b9a2'); box(X, y + 0.12, Z, p * 2, T - 0.12, p * 2, RED); box(X, y + T, Z, p * 2 + 0.12, 0.06, p * 2 + 0.12, WHITE); box(X, y + T + 0.06, Z, p * 2 - 0.1, 0.01, p * 2 - 0.1, '#c98d74');
      each(4, (q) => { const P = face(X, y, Z, q, p); each(17, (j) => { const u = (j - 8) * 0.7; arch(solid, P, u, 0.12, 0.56, 0.86, WHITE, -1, 0.012); arch(solid, P, u, 0.12, 0.44, 0.76, j === 8 ? '#3a2a28' : '#7d3527', -1, 0.024); }); each(40, (j) => { const a = P((j - 19.5) * 0.3, T + 0.06, -0.08); box(a[0], a[1], a[2], 0.1, 0.12, 0.1, ROSE); }); });
      const B = y + T + 0.07, h = 2.3, r = 3.15, c = 0.66, O = [[1, c], [c, 1], [-c, 1], [-1, c], [-1, -c], [-c, -1], [c, -1], [1, -c]].map(([a, b]) => [X + a * r, Z + b * r]); prism(k, grow(O, X, Z, 0.15), B, B + 0.14, WHITE); prism(k, O, B, B + h, RED); prism(k, grow(O, X, Z, 0.08), B + h, B + h + 0.12, WHITE); prism(k, grow(O, X, Z, -0.02), B + h + 0.12, B + h + 0.3, CLAY);
      const bay = (P, u, w) => { for (const v of [0.18, 1.24]) { panel(solid, P, u, v, w, 0.94, WHITE, -1, 0.012); panel(solid, P, u, v + 0.05, w - 0.1, 0.84, RED, -1, 0.022); arch(solid, P, u, v + 0.05, w - 0.2, 0.74, WHITE, -1, 0.032); arch(solid, P, u, v + 0.05, w - 0.3, 0.66, '#7d3527', -1, 0.042); } };
      each(4, (q) => { const P = face(X, B, Z, q, r), S = (u, v, o = 0) => P(u, v, o + 0.16); for (const s of both) bay(P, s * 1.55, 0.86); box(...P(0, 0, 0), q % 2 ? 0.32 : 2.1, h + 0.5, q % 2 ? 2.1 : 0.32, RED); panel(solid, S, 0, 0.1, 1.96, h + 0.3, WHITE); panel(solid, S, 0, 0.1, 1.8, h + 0.2, RED, -1, 0.022); arch(solid, S, 0, 0.1, 1.44, 2.12, WHITE, -1, 0.034); arch(solid, S, 0, 0.1, 1.28, 2.0, '#8a3b2b', -1, 0.046); panel(solid, S, 0, 0.1, 1.0, 0.06, WHITE, -1, 0.05); arch(solid, S, 0, 0.16, 0.56, 0.9, '#e6d9c4', -1, 0.058); arch(solid, S, 0, 0.16, 0.42, 0.76, '#4a2c28', -1, 0.07);
        for (const s of both) { const a = S(s * 0.98, 0); box(a[0], B, a[2], 0.13, h + 0.9, 0.13, ROSE); dome(k, a[0], B + h + 0.9, a[2], 0.09, 0.16, WHITE, -1, 6); }
        const e = [[1, c, c, 1], [c, -1, 1, -c], [-1, -c, -c, -1], [-c, 1, -1, c]][q], m = [X + ((e[0] + e[2]) / 2) * r, Z + ((e[1] + e[3]) / 2) * r], n = [sign(e[0] + e[2]) * 0.7071, sign(e[1] + e[3]) * 0.7071]; bay((u, v, o = 0) => [m[0] + n[0] * o + n[1] * u, B + v, m[1] + n[1] * o - n[0] * u], 0, 0.96); });
      const R = B + h + 0.3; four((a, b) => chhatri(k, X + a * 1.95, R, Z + b * 1.95, 0.92, CLAY, WHITE)); band(k, X, Z, R, R + 0.85, 1.42, 1.42, RED, WHITE, 24); band(k, X, Z, R + 0.72, R + 0.88, 1.5, 1.5, WHITE, 0, 24); dome(k, X, R + 0.86, Z, 1.52, 1.85, '#f8f6f0', -1, 28, '#eceae4'); }

    // the Lotus Temple: 27 marble petals in three rings of nine, 70 m wide, with nine pools around it
    { const X = -16.6, Z = 27.8, y = Y + 0.5, C = '#fbfbf8', pools = [], rims = [], spot = (a, r, h) => [X + cos(a) * r, h, Z + sin(a) * r];
      each(9, (j) => { const a = (j / 9) * TAU + TAU / 4 + TAU / 18; for (const [list, e] of [[pools, 0], [rims, 0.16]]) { const s = new THREE.Shape(), c = cos(a), t = sin(a); each(29, (q) => { const b = (q / 28) * TAU, u = 6.15 + (1.45 + e) * cos(b), v = (1.62 + e) * sin(b) * (1 + 0.16 * cos(b)); s[q ? 'lineTo' : 'moveTo'](c * u - t * v, -(t * u + c * v)); }); list.push(s); }
        const b = a - TAU / 18, w = 0.075; solid(spot(b + w * 1.1, 4.2, Y + 0.03), spot(b - w * 1.1, 4.2, Y + 0.03), spot(b - w * 0.6, 7.9, Y + 0.03), spot(b + w * 0.6, 7.9, Y + 0.03), CLAY); each(4, (q) => solid(spot(b + 0.16, 4.5 - q * 0.14, y - 0.36 + q * 0.12), spot(b - 0.16, 4.5 - q * 0.14, y - 0.36 + q * 0.12), spot(b - 0.16, 4.36 - q * 0.14, y - 0.24 + q * 0.12), spot(b + 0.16, 4.36 - q * 0.14, y - 0.24 + q * 0.12), '#d99a80')); });
      add(new THREE.CircleGeometry(8.3, 48).rotateX(-PI / 2), parkMat, X, Y + 0.015, Z); add(new THREE.ShapeGeometry(rims).rotateX(-PI / 2), std({ color: '#efe9dd' }), X, Y + 0.04, Z); add(new THREE.ShapeGeometry(pools).rotateX(-PI / 2), lake, X, Y + 0.06, Z);
      band(k, X, Z, Y, y, 4.3, 4.0, CLAY, '#c06f56', 36); band(k, X, Z, y, y, 4.0, 0, '#eee8dc', 0, 36); band(k, X, Z, y, y + 2.4, 2.0, 1.75, '#7fa3b2', '#92b4c1', 36); band(k, X, Z, y + 2.4, y + 3.2, 1.75, 0.6, '#7fa3b2', '#92b4c1', 18); band(k, X, Z, y, y + 0.55, 2.9, 2.6, '#6f93a3', '#7fa3b2', 36);
      const petal = (a, wide, power, prof, cup, M) => { const S = 6, c = cos(a), t = sin(a), at = (s, u) => { const [r, h] = prof(u), w = wide * pow(1 - pow(u, power), 1.05), q = r - cup * w * s * s; return [X + c * q - t * s * w, y + h, Z + t * q + c * s * w]; };
        each(M, (m) => { each(S, (s) => { const u = m / M, v = (m + 1) / M, e = -1 + (2 * s) / S, f = -1 + (2 * (s + 1)) / S; solid(at(f, u), at(e, u), at(e, v), at(f, v), s === 2 || s === 3 ? C : '#f1f2f1'); }); }); for (const e of both) each(M, (m) => beam(at(e, m / M), at(e, (m + 1) / M), 0.05, '#c3ced4')); };
      each(9, (j) => { const a = (j / 9) * TAU + TAU / 4, b = a + TAU / 18;
        petal(a, 0.98, 2.0, (t) => [2.0 + 0.36 * sin(t * 2.6) - 1.35 * pow(t, 2.4), 4.3 * pow(t, 0.86)], 0.42, 10); petal(b, 1.22, 1.9, (t) => [2.85 + 0.62 * sin(t * 2.7) - 0.6 * t * t, 2.85 * pow(t, 0.9)], 0.4, 9); petal(a, 1.12, 1.9, (t) => [3.0 + 1.4 * pow(t, 1.3), 1.15 * sin(t * 1.5)], 0.34, 7); }); }

    // Jama Masjid: a red prayer hall 61 m long, three white domes, two striped minarets of 40 m
    { const Z = 3, xf = -27.4, y = 0.05, T = 0.6, L = 13.4; box(-28, y, Z, 8.2, T, 17, '#b96a52'); box(-28, y + T, Z, 8.3, 0.06, 17.1, '#e2c4b0'); each(4, (j) => box(-23.8 + j * 0.14, y, Z, 0.16, T - j * 0.15, 4 - j * 0.1, ROSE)); add(slab(1.4, 1.8, 0.1, 0.05), lake, -25.4, y + T + 0.06, Z); for (const s of both) { box(-25.8, y + T, Z + s * 8.2, 3.4, 1.0, 0.5, RED); each(4, (j) => arch(solid, face(-27 + j * 0.8, y + T, Z + s * 8.2, s > 0 ? 2 : 0, 0.25), 0, 0, 0.56, 0.82, WHITE)); }
      const B = y + T, h = 2.9, P = face(xf, B, Z, 1); box(xf - 2.1, B, Z, 4.2, h, L, RED); box(xf - 2.1, B + h, Z, 4.36, 0.14, L + 0.16, WHITE); each(34, (j) => box(xf - 0.05, B + h + 0.14, Z - L / 2 + 0.2 + j * 0.394, 0.1, 0.2, 0.2, ROSE));
      for (const s of both) each(5, (j) => { const u = s * (2.25 + j * 0.98); panel(solid, P, u, 0, 0.88, 2.25, WHITE); arch(solid, P, u, 0, 0.78, 2.06, RED, -1, 0.022); arch(glow, P, u, 0, 0.62, 1.86, '#8a5a44', -1, 0.034); panel(solid, P, u, 2.4, 0.8, 0.28, WHITE); });
      box(xf - 0.1, B, Z, 0.7, 4.3, 3.2, RED); { const S = face(xf, B, Z, 1, 0.25); panel(solid, S, 0, 0, 3.0, 4.15, WHITE); panel(solid, S, 0, 0, 2.8, 4.02, RED, -1, 0.022); arch(solid, S, 0, 0, 2.3, 3.75, WHITE, -1, 0.034); arch(solid, S, 0, 0, 2.05, 3.55, '#9a4a36', -1, 0.046); arch(glow, S, 0, 0, 1.0, 1.9, '#c08a5c', -1, 0.06); } for (const s of both) { box(xf + 0.15, B, Z + s * 1.62, 0.22, 4.7, 0.22, ROSE); dome(k, xf + 0.15, B + 4.7, Z + s * 1.62, 0.16, 0.28, WHITE, -1, 8); }
      const back = face(xf - 4.2, B, Z, 3); each(9, (j) => arch(solid, back, (j - 4) * 1.4, 0.3, 0.8, 1.8, '#d9b3a0'));
      for (const [o, r, H, D] of [[0, 1.62, 2.9, 1.25], [-4.1, 1.32, 2.4, 0.7], [4.1, 1.32, 2.4, 0.7]]) { const x = xf - 2.3, b = B + h + 0.14; band(k, x, Z + o, b, b + D, r * 0.9, r * 0.9, WHITE, '#d98f74', 24); band(k, x, Z + o, b + D - 0.12, b + D, r * 0.98, r * 0.98, WHITE, 0, 24); dome(k, x, b + D, Z + o, r, H, '#fbfaf6', -1, 24, '#f3f1ea');
        each(12, (q) => { const a = (q / 12) * TAU, c = cos(a), t = sin(a); each(6, (m) => beam([x + c * r * SWELL[m][0] * 1.005, b + D + H * SWELL[m][1], Z + o + t * r * SWELL[m][0] * 1.005], [x + c * r * SWELL[m + 1][0] * 1.005, b + D + H * SWELL[m + 1][1], Z + o + t * r * SWELL[m + 1][0] * 1.005], 0.035, '#5c6066')); }); }
      for (const s of both) { const z = Z + s * (L / 2 + 0.35), x = xf - 0.1; let v = B; for (const [r, H] of [[0.46, 2.9], [0.41, 2.6], [0.37, 2.1]]) { band(k, x, z, v, v + H, r, r * 0.95, WHITE, '#b8553e', 16); v += H; band(k, x, z, v, v + 0.1, r, r + 0.17, ROSE, CLAY, 16); band(k, x, z, v + 0.1, v + 0.24, r + 0.17, r + 0.17, WHITE, '#efe2d4', 16); band(k, x, z, v + 0.12, v + 0.12, r + 0.17, 0, '#d8b9a2', 0, 16); v += 0.12; } chhatri(k, x, v, z, 0.66, WHITE, WHITE); } }

    // Qutub Minar: five storeys, 72.5 m high, ribs below and white marble bands above
    { const X = 27.8, Z = -9.6, N = 96; let y = 0.1; add(slab(8.4, 15, 2.5, 0.06), parkMat, X, 0, -10); add(new THREE.CylinderGeometry(2.6, 2.7, 0.2, 24), path, X, 0.12, Z); y = 0.22;
      const rib = (n, type) => { const q = n % 4, f = floor(n / 4) % 2, round = type === 'round' || (type === 'both' && f); return type === 'plain' ? 0 : [0, round ? 0.8 : 0.5, 1, round ? 0.8 : 0.5][q] * 0.085; }, ring = (y0, y1, a, b, type, col) => { const p = (n, r, h) => { const t = (n / N) * TAU, e = r * (0.94 + rib(n % N, type)); return [X + cos(t) * e, h, Z + sin(t) * e]; }; for (let n = 0; n < N; n += type === 'plain' ? 4 : 1) { const m = n + (type === 'plain' ? 4 : 1); solid(p(m, a, y0), p(n, a, y0), p(n, b, y1), p(m, b, y1), col); } };
      for (const [H, a, b, type, C, C2] of [[6.78, 1.68, 1.2, 'both', '#bd7558', '#cf9474'], [3.63, 1.12, 0.93, 'round', '#b55c43', '#c67d60'], [2.93, 0.87, 0.72, 'wedge', '#b55c43', '#c67d60'], [1.8, 0.67, 0.56, 'plain', '#efe9dc', '#bd6b52'], [1.6, 0.51, 0.36, 'plain', '#efe9dc', '#bd6b52']]) { const n = max(5, round(H / 0.42)), at = (t) => a + (b - a) * t; each(n, (j) => { const t = j / n, u = (j + 1) / n; ring(y + H * t, y + H * u, at(t), at(u), type, type === 'plain' ? (j % 3 === 1 ? C2 : C) : (j % 4 === 2 ? C2 : j % 2 ? C : '#ba6f53')); });
        y += H; const w = b * 0.98; band(k, X, Z, y - 0.34, y - 0.04, w, w + 0.26, '#c98d70', '#a8644a', 32); band(k, X, Z, y - 0.04, y + 0.16, w + 0.26, w + 0.26, '#dcb296', '#cf9f84', 32); band(k, X, Z, y, y, w + 0.26, 0, '#b98a72', 0, 32); }
      arch(solid, face(X, 0.22, Z, 0, 1.62), 0, 0, 0.5, 1.1, '#4a2f28', -1, 0.06);
      // beside it the Alai Darwaza, the arches of the old screen and the iron pillar
      { const x = X, z = -4.6, P = [0, 1, 2, 3].map((q) => face(x, 0.4, z, q, 1.3)); box(x, 0.06, z, 3.2, 0.34, 3.2, '#c98d70'); box(x, 0.4, z, 2.6, 1.9, 2.6, RED); box(x, 2.3, z, 2.7, 0.12, 2.7, WHITE); for (const p of P) { arch(solid, p, 0, 0, 1.05, 1.6, WHITE); arch(solid, p, 0, 0, 0.84, 1.44, '#5a2f28', -1, 0.024); for (const s of both) for (const v of [0.2, 1.05]) { panel(solid, p, s * 0.95, v, 0.46, 0.66, WHITE); arch(solid, p, s * 0.95, v + 0.06, 0.32, 0.5, '#8a3b2b', -1, 0.024); } } dome(k, x, 2.4, z, 1.05, 0.95, '#d8c2a6', -1, 20, '#cdb698'); }
      for (const [u, w, h] of [[-2.5, 0.9, 2.2], [0, 1.4, 3.2], [2.5, 0.9, 2.2]]) { const P = face(X + u, 0.05, -14.6, 0, 0.25), n = 8, H = h + 0.5, e = w / 2 + 0.36, rise = min(h * 0.45, w * 0.62); for (const s of [0.25, -0.25]) { const Q = face(X + u, 0.05, -14.6, 0, s); for (const a of both) solid(Q(a * w / 2, 0), Q(a * e, 0), Q(a * e, H), Q(a * w / 2, H), '#b9775c'); each(n, (j) => { const a = -1 + (2 * j) / n, b = -1 + (2 * (j + 1)) / n, v = (t) => h - rise + curve(t, w, rise); solid(Q((a * w) / 2, v(a)), Q((b * w) / 2, v(b)), Q((b * w) / 2, H), Q((a * w) / 2, H), '#b9775c'); if (s > 0) solid(P((a * w) / 2, v(a)), P((b * w) / 2, v(b)), P((b * w) / 2, v(b), -0.5), P((a * w) / 2, v(a), -0.5), '#94583f'); }); }
        for (const a of both) for (const g of [w / 2, e]) solid(P(a * g, 0), P(a * g, 0, -0.5), P(a * g, g === e ? H : h - rise, -0.5), P(a * g, g === e ? H : h - rise), '#a5644a'); solid(P(-e, H), P(e, H), P(e, H, -0.5), P(-e, H, -0.5), '#c98d70'); }
      band(k, X - 2.7, -12.2, 0.06, 1.7, 0.09, 0.07, '#3d4248', '#4a5057', 10); band(k, X - 2.7, -12.2, 1.7, 1.95, 0.07, 0.15, '#4a5057', '#3d4248', 10); }

    // Lodhi Garden: a domed tomb of grey stone, palms, and a lake with an old bridge
    { const X = 27.8, z = 5.4; add(slab(8.4, 14.6, 2.5, 0.06), parkMat, X, 0, 8.4); box(X, 0.06, z, 4, 0.2, 4, '#c9b79c'); box(X, 0.26, z, 3.2, 2.3, 3.2, '#a89478'); box(X, 1.4, z, 3.28, 0.09, 3.28, '#c9b79c'); box(X, 2.56, z, 3.34, 0.12, 3.34, '#c9b79c'); each(4, (q) => { const P = face(X, 0.26, z, q, 1.6); panel(solid, P, 0, 0, 1.3, 2.15, '#b8a386', -1, 0.05); arch(solid, P, 0, 0, 0.94, 1.7, '#5d86a3', -1, 0.062); arch(solid, P, 0, 0, 0.8, 1.58, '#5f5140', -1, 0.074); for (const s of both) for (const v of [0.24, 1.3]) for (const u of [0.86, 1.28]) arch(solid, P, s * u, v, 0.28, 0.62, '#78674f'); each(9, (j) => { const a = P((j - 4) * 0.38, 2.42, -0.04); box(a[0], a[1], a[2], 0.2, 0.18, 0.2, '#b8a386'); }); for (const s of both) { const a = P(s * 1.5, 2.42, -0.1); if (s > 0) { box(a[0], a[1], a[2], 0.16, 0.6, 0.16, '#c9b79c'); dome(k, a[0], a[1] + 0.6, a[2], 0.11, 0.2, '#c9b79c', -1, 6); } } });
      band(k, X, z, 2.68, 3.2, 1.28, 1.24, '#b8a386', '#a89478', 16); dome(k, X, 3.2, z, 1.3, 1.35, '#9c8c76', -1, 24, '#94846f', '#c9b79c');
      const lz = 12.8; { const s = new THREE.Shape(); each(33, (q) => { const a = (q / 32) * TAU; s[q ? 'lineTo' : 'moveTo'](cos(a) * 3.5 * (1 + 0.1 * sin(a * 3)), sin(a) * 1.7); }); add(new THREE.ShapeGeometry(s).rotateX(-PI / 2), lake, X, 0.09, lz); } each(9, (j) => { const a = (j - 4) / 4.5, y = 0.62 - a * a * 0.42; box(X - 0.6, y, lz + a * 2.2, 0.8, 0.14, 0.5, '#c3ae90'); for (const s of both) box(X - 0.6 + s * 0.4, y + 0.14, lz + a * 2.2, 0.08, 0.16, 0.5, '#b19c7e'); if (j % 2 === 0) box(X - 0.6, 0.05, lz + a * 2.2, 0.7, y, 0.16, '#a89478'); });
      for (const [x, q, s] of [[24.7, 2.6, 2.4], [24.9, 8.4, 2.2], [30.9, 2.4, 2.5], [31, 8.6, 2.3], [30.8, 14.8, 2], [25, 15, 2.1]]) royalPalm(k, x, 0.05, q, s); }

    // Jantar Mantar, the red observatory of 1724: the great sundial and one of its round instruments
    { const X = -28, y = 0.06, C = '#c1543f', H = 3, z0 = -9.2, z1 = -14; add(slab(8, 8.4, 2, 0.06), parkMat, X, 0, -12.2); for (const s of both) { const x = X + 1.3 + s * 0.42; solid([x, y, z0], [x, y, z1], [x, y + H, z1], [x, y + H, z1], C); beam([x, y + 0.03, z0], [x, y + H, z1], 0.15, '#f1ddcf'); each(9, (j) => { const a = (j / 10) * 1.571, b = ((j + 1) / 10) * 1.571, p = (t, r) => [X + 1.3 + s * (0.42 + sin(t) * r), y + 1.75 - cos(t) * r]; for (const z of [-12.3, -11.4]) { const [ax, ay] = p(a, 1.65), [bx, by] = p(b, 1.65); solid([ax, y, z], [bx, y, z], [bx, by, z], [ax, ay, z], C); } const [ax, ay] = p(a, 1.65), [bx, by] = p(b, 1.65); solid([ax, ay, -11.4], [bx, by, -11.4], [bx, by, -12.3], [ax, ay, -12.3], '#f1ddcf'); if (j === 8) solid([bx, y, -11.4], [bx, y, -12.3], [bx, by, -12.3], [bx, by, -11.4], C); }); }
      each(14, (j) => { const t = j / 14; box(X + 1.3, y, z0 + (z1 - z0) * (t + 0.036), 0.76, H * (t + 0.05), 0.35, j % 2 ? '#cf7f69' : '#d99a86'); }); box(X + 1.3, y, z1, 0.98, H, 0.1, C); band(k, X + 1.3, z1 + 0.2, y + H, y + H + 0.4, 0.3, 0.3, C, '#cf7f69', 12); band(k, X + 1.3, z1 + 0.2, y + H + 0.4, y + H + 0.4, 0.3, 0, '#f1ddcf', 0, 12);
      const cx = X - 2.1, cz = -11.8; band(k, cx, cz, y, y + 1.5, 1.25, 1.25, C, '#c95f49', 24); band(k, cx, cz, y + 1.5, y + 1.5, 1.25, 1.05, '#f1ddcf', 0, 24); band(k, cx, cz, y + 0.3, y + 1.5, 1.05, 1.05, '#d99a86', '#cf7f69', 24); band(k, cx, cz, y + 0.7, y + 0.7, 1.05, 0, '#e7cfc0', '#dcbcaa', 24); band(k, cx, cz, y + 0.6, y + 1.6, 0.1, 0.1, '#f1ddcf', 0, 8); each(8, (j) => { const a = ((j + 0.5) / 8) * TAU, n = [cos(a), sin(a)]; arch(solid, (u, v, o = 0) => [cx + n[0] * (1.27 + o) - n[1] * -u, y + v, cz + n[1] * (1.27 + o) - n[0] * u], 0, 0.12, 0.4, 0.95, '#6b2f27', -1, 0.012); }); }

    // Connaught Place: the white ring of colonnades around Central Park
    { const X = 3, Z = -23, y = Y, N = 56; add(new THREE.CircleGeometry(4.9, 48).rotateX(-PI / 2), tar, X, Y + 0.03, Z); add(new THREE.CircleGeometry(2.7, 40).rotateX(-PI / 2), parkMat, X, Y + 0.05, Z); const at = (n, r, h) => [X + cos((n / N) * TAU) * r, y + h, Z + sin((n / N) * TAU) * r];
      const side = (n, m, r, a, b, col, draw = solid) => draw(at(n, r, a), at(m, r, a), at(m, r, b), at(n, r, b), col), H = 1.25;
      each(N, (n) => { if (n % 8) { side(n, n + 1, 3.75, 0, H, '#dfe3e2'); side(n, n + 0.8, 3.74, 0.1, 0.42, '#b9d3df', glow); side(n + 1, n, 4.6, 0, H, '#eeece4'); for (const v of [0.12, 0.72]) side(n + 0.78, n + 0.22, 4.615, v, v + 0.36, '#8fb1c2', glow); side(n + 1, n, 4.64, 0.55, 0.64, SNOW); solid(at(n + 1, 4.6, H), at(n, 4.6, H), at(n, 3.5, H), at(n + 1, 3.5, H), '#f7f5ee'); for (const [a, b] of [[H - 0.12, H], [0.6, 0.7]]) side(n, n + 1, 3.5, a, b, SNOW); for (const e of [0.2, 0.7]) { const [a, , b] = at(n + e, 3.54, 0); box(a, y, b, 0.08, H - 0.1, 0.08, SNOW); } if (n % 8 % 6 === 1) { const m = n % 8 === 1 ? n : n + 1; solid(at(m, 4.6, 0), at(m, 3.75, 0), at(m, 3.75, H), at(m, 4.6, H), '#eeece4'); } } });
      band(k, X, Z, y + 0.05, y + 0.2, 0.7, 0.7, '#e2c4b0', '#d8b9a2', 20); band(k, X, Z, y + 0.18, y + 0.18, 0.62, 0, POOL, 0, 20); }

    // the Yamuna behind the city, with wooden boats
    add(slab(96, 30, 7, 0.05), std({ color: '#cbbf9f' }), -17, Y - 0.02, -43.6); add(slab(95, 29, 7, 0.05), lake, -17, Y, -43.8);
    for (const [a, b, z, c] of [[-34, 14, -31, '#3f86b8'], [18, -20, -32.3, '#2f9a94'], [-10, 24, -30.6, '#b8604a']]) k.sail([[a, z], [b, z]], 0.6, () => { box(0, -1.12, 0, 1.7, 0.22, 0.6, c); for (const s of both) solid([s * 0.85, -1.12, 0.3], [s * 1.35, -0.8, 0], [s * 0.85, -0.9, -0.3], [s * 0.85, -0.9, 0.3], c); box(0, -0.9, 0, 1.6, 0.03, 0.5, '#e9dcc0'); for (const s of both) for (const u of [-0.4, 0.4]) box(u, -0.9, s * 0.24, 0.04, 0.5, 0.04, '#7b5b44'); box(0, -0.4, 0, 1.05, 0.04, 0.64, '#f4f1e9'); });

    // flat-roofed houses with water tanks, and a few taller flats
    for (let gx = -35; gx < 61; gx += 2.5) for (let gz = -27.6; gz < 36; gz += 2.3) { if (rnd() < 0.42 || !delhi.free(gx, gz, 1.2) || !k.inside(gx, gz, 1.8)) continue;
      const c = pick(['#efe6d3', '#e8d2c0', '#d5e0e6', '#f2efe6', '#cfe0d6', '#d9a98f']), w = 1.5 + rnd() * 0.5, d = 1.4 + rnd() * 0.4, h = rnd() < 0.09 ? 3 + rnd() * 1.6 : 0.7 + rnd() * 1.2; if (h > 2.5) block(gx, Y, gz, w, h, d, c); else { box(gx, Y, gz, w, h, d, c); each(4, (q) => { const P = face(gx, Y, gz, q, (q % 2 ? w : d) / 2); for (let v = 0.22; v < h - 0.3; v += 0.62) for (const u of [-0.42, 0.05, 0.45]) if (rnd() < 0.8) panel(glow, P, u, v, 0.24, 0.3, '#86aabd'); }); } box(gx, Y + h, gz, w + 0.1, 0.07, d + 0.1, '#f7f4ec'); box(gx + 0.3, Y + h, gz - 0.2, 0.6, 0.34, 0.5, c); tank(k, gx - 0.4, Y + h + 0.06, gz + 0.1, -1, 1.7); }
    // the weekly street market: rows of stalls under bright cloths
    each(3, (a) => { each(7, (j) => { const x = 28.6 + a * 2.9, z = 21 + j * 1.15, c = pick([BLUE, '#1a8a8c', '#e2608c', '#f3c22b', '#7a4fb0', '#2f9e58']); k.resize(2.2, [x, z], [x, z], () => stall(k, x, Y, z, c, undefined, 0.5)); }); });
  },
  // free ground around the city: outside the blocks, the landmarks, the path and the river
  free: (x, z, m = 0) => !(abs(x) < 33 + m && abs(z) < 18.6 + m) && !(x > 37.5 - m && x < 58.5 + m && z > -21 - m) && !(x > 34 - m && z < -16 + m) && z > -28 + m * 0.6 && hypot(x + 16.6, z - 27.8) > 8.4 + m && !(x > 2.8 - m && x < 25.2 + m && z > 18.5 - m) && hypot(x - 3, z + 23) > 5 + m && !(x > 27.4 - m && x < 36 + m && z > 20 - m && z < 28.6 + m),
  trees(k) {
    const { rnd, quietTree, greenTree } = k, any = (x, y, z, s) => (rnd() < 0.2 ? quietTree : greenTree)(x, y, z, s);
    for (const s of both) for (let z = -13; z < 36; z += 2.1) { if (z > 10) greenTree(48 + s * 4.4, Y0, z, 1.35 + rnd() * 0.3); any(48 + s * 8.4, Y0, z + 1, 1.5 + rnd() * 0.5); }   // rows of trees along Kartavya Path
    each(40, (i) => { const a = rnd() * TAU; any(48 + cos(a) * (6.6 + rnd() * 2), Y0, -6 + sin(a) * 5, 1.1 + rnd() * 0.5); });
    for (const s of both) each(9, (j) => { greenTree(14 + s * (7 + rnd() * 3.6), Y0, 21 + j * 1.75, 1 + rnd() * 0.5); });
    each(26, (i) => { const a = (i / 26) * TAU; if (i % 3) greenTree(-16.6 + cos(a) * 8.05, Y0, 27.8 + sin(a) * 8.05, 0.8 + rnd() * 0.3); });
    for (const [z0, z1] of [[-16.4, -2.6], [1.8, 15.4]]) each(26, (i) => { const s = rnd() < 0.5 ? -1 : 1; any(27.8 + s * (3.1 + rnd() * 0.8), 0.05, z0 + rnd() * (z1 - z0), 0.8 + rnd() * 0.6); });
    each(16, (i) => any(-31.6 + (i % 2) * 7.3, 0.05, -15.8 + i * 0.52, 0.8 + rnd() * 0.4)); each(9, (i) => any(-31 + i * 0.85, 0.05, 14.4 + rnd() * 1.4, 0.9 + rnd() * 0.5));
    each(14, (i) => { const a = (i / 14) * TAU; greenTree(3 + cos(a) * 2, Y0, -23 + sin(a) * 2, 0.8 + rnd() * 0.3); });
    each(16, (i) => greenTree(38 + rnd() * 20, Y0, -28 - rnd() * 4.5, 1 + rnd() * 0.5));
    each(900, (i) => { const x = -36.4 + rnd() * 98, z = -28 + rnd() * 64.4; if (delhi.free(x, z, 0.4)) any(x, Y0, z, 0.9 + rnd() * 0.9); });
  },
  backdrop({ THREE, far, onMode }) {                        // the green Ridge, hazy towers, and Raisina Hill
    const g = new THREE.Group(), N = 480, rings = []; far.add(g); const bump = (a, c, w) => Math.exp(-(((a - c) / w) ** 2));
    const back = (a) => 16 + 4 * sin(a * 5 + 1) + 2 * sin(a * 17) + sin(a * 41), near = (a) => 9 + 2.4 * sin(a * 7 + 2) + 1.3 * sin(a * 29) + 0.8 * sin(a * 83) + 7 * bump(a, -0.06, 0.2);
    const ring = (R, key, f, z = 0) => { const p = [], ix = []; each(N + 1, (j) => { const a = (j / N) * TAU - TAU / 2, h = f(a); for (const y of [-4, h * 0.5, h]) p.push(sin(a) * R, y, -cos(a) * R); if (j < N) for (const q of [0, 1]) { const b = j * 3 + q; ix.push(b, b + 3, b + 4, b, b + 4, b + 1); } });
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(p.length), 3)); geo.setIndex(ix); g.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide }))); rings.push([geo, key]); };
    ring(600, 'haze', back); ring(505, 'ridge', near);
    const S = 0.74, flat = (R, list, size = 1) => { const m = new THREE.MeshBasicMaterial({ fog: false, side: THREE.DoubleSide }), p = []; for (const q of list) for (const j of [0, 1, 2, 0, 2, 3]) p.push(-28 + (q[j][0] + 28) * size, 13 + (q[j][1] - 13) * size, -R); const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); const o = new THREE.Mesh(geo, m); g.add(o); return m; };
    const rect = (x, y, w, h) => [[x - w / 2, y], [x + w / 2, y], [x + w / 2, y + h], [x - w / 2, y + h]], bowl = (x, y, r, h, n = 14) => Array.from({ length: n }, (_, j) => { const a = (j / n) * 1.571, b = ((j + 1) / n) * 1.571; return [[x - r * cos(a), y + h * sin(a)], [x + r * cos(a), y + h * sin(a)], [x + r * cos(b), y + h * sin(b)], [x - r * cos(b), y + h * sin(b)]]; });
    // towers of Barakhamba Road and Nehru Place far off
    const city = []; for (const [c, n, w] of [[-245, 15, 105], [190, 13, 95], [-450, 8, 90], [420, 9, 90]]) each(n, (j) => { const x = c + ((j * 7) % n) / n * w * 2 - w, h = 18 + ((j * 37) % 23) + (j % 5 === 0 ? 10 : 0); city.push(rect(x, 0, 7 + ((j * 5) % 7), h)); if (j % 3 === 0) city.push(rect(x, h, 3, 4)); }); const towers = flat(560, city);
    const X = -28, y = 19, lit = [rect(X, y, 176, 15), rect(X, y + 15, 60, 6), rect(X, y + 21, 34, 9), rect(X, y + 30, 27, 5), ...bowl(X, y + 35, 13.5, 15), rect(X, y + 49, 1.4, 7)], dark = [], wing = []; for (const s of both) { lit.push(rect(X + s * 82, y, 22, 18), rect(X + s * 23, y + 21, 5, 6), ...bowl(X + s * 23, y + 27, 3.4, 3.6, 6)); wing.push(rect(X + s * 128, y - 7, 70, 15), rect(X + s * 128, y + 8, 14, 7), ...bowl(X + s * 128, y + 15, 7, 8), rect(X + s * 98, y - 7, 8, 28), ...bowl(X + s * 98, y + 21, 4, 5, 6)); }
    each(34, (j) => { const x = X - 72 + j * 4.36; dark.push(rect(x, y + 2.5, 2, 9.5)); }); each(7, (j) => dark.push(rect(X - 12 + j * 4, y + 31, 1.5, 3))); dark.push(rect(X, y + 20.4, 60, 1), rect(X, y + 12.8, 178, 0.9)); const dim = []; for (const s of both) each(14, (j) => dim.push(rect(X + s * 128 - 31 + j * 4.75, y - 4, 1.9, 8)));
    const m1 = flat(518, lit, S), m2 = flat(517, dark, S), m3 = flat(516, wing, S), m4 = flat(515, dim, S);
    onMode((mode, c, low) => { const K = (h, t) => low.clone().lerp(new THREE.Color(h), t); towers.color.copy(K(c.haze, 0.95)); m1.color.copy(K(c.stone, 0.72)); m2.color.copy(K(c.shade, 0.75)); m3.color.copy(K(c.stone, 0.82)); m4.color.copy(K(c.shade, 0.82));
      for (const [geo, key] of rings) { const a = geo.attributes.color, top = new THREE.Color(c[key]); each(a.count, (j) => { const q = low.clone().lerp(top, [0, 0.62, 0.9][j % 3]); a.setXYZ(j, q.r, q.g, q.b); }); a.needsUpdate = true; } });
  },

  // the flat README picture, 840 wide, ground line at y = G
  flat: {
    look: {
      day: { sky: ['#8cc8e6', '#e8eef2'], orb: '#fff3c4', near: '#86ad7f', back: '#b4cbcb', hill: '#d9c4b0', shade: '#bda592', far: '#c0cacb', ink: '#17324a', walls: ['#d8e4ea', '#cdd2cf', '#83a9bf', '#aecbd3', '#b9c0c0'], win: '#41718d', dim: '#00000012', ground: '#65696a', label: SNOW, red: '#b3523b', deep: '#80382a', rose: '#d08a6c', white: '#f8f6f0', line: '#c9c4b8', sand: '#dcc59c', dark: '#b2966c', petal: '#fbfcfb', fold: '#d3dde2', plot: '#f0ca3a' },
      night: { sky: ['#0f2148', '#7696c8'], orb: '#e4edff', near: '#26385a', back: '#3f5079', hill: '#8c7a80', shade: '#5c5670', far: '#434f6c', ink: '#eef4ff', walls: ['#343a50', '#28304e', '#30384c', '#2a3a58', '#333a4e'], win: '#cfe6ff', dim: '#ffffff10', ground: '#17182f', label: '#eef4ff', red: '#b85a45', deep: '#5e2c34', rose: '#dc9a74', white: '#f7ead2', line: '#b9a698', sand: '#edcf98', dark: '#a27e58', petal: '#e9f1ff', fold: '#a5b9dc', plot: '#d0b25a' },
    },
    back(c, mode, G) {
      const x = 428, b = 124; let cols = ''; for (let q = -78; q <= 78; q += 7) cols += `M${x + q} ${b + 4}v11`;
      let t = ''; for (const [a, h, w] of [[20, 30, 14], [40, 44, 12], [58, 34, 16], [690, 40, 13], [708, 58, 14], [728, 46, 16], [752, 66, 12], [770, 40, 18], [796, 52, 13], [818, 34, 16]]) t += `M${a} ${G}V${168 - h}h${w}V${G}z`;
      return `<circle cx="566" cy="42" r="${mode === 'day' ? 21 : 15}" fill="${c.orb}"/><path fill="${c.back}" d="${t}M0 ${G}V160Q120 134 240 154T480 142 700 152 840 146V${G}z"/><path fill="${c.hill}" d="M${x - 88} 150v-26h58v-7h12v-10h6v-6q12-18 24 0v6h6v10h12v7h58v26z"/><path stroke="${c.shade}" stroke-width="2.500" d="${cols}M${x - 88} ${b}h176"/><path fill="${c.near}" d="M0 ${G}V176Q80 158 170 168T400 142 560 158 720 170 840 162V${G}z"/>`;
    },
    landmarks(c, mode, G) {
      const at = (x, s) => `<g transform="translate(${x} ${G})">${s}</g>`, niche = (x, y, w, h, f) => `<path fill="${f}" d="M${x - w / 2} ${y}v${-h * 0.62}Q${x - w / 2} ${y - h * 0.86} ${x} ${y - h}Q${x + w / 2} ${y - h * 0.86} ${x + w / 2} ${y - h * 0.62}V${y}z"/>`;
      const onion = (x, y, r, h, f) => `<path fill="${f}" d="M${x - r * 0.9} ${y}C${x - r * 1.3} ${y - h * 0.5} ${x - r * 0.6} ${y - h * 0.82} ${x} ${y - h}C${x + r * 0.6} ${y - h * 0.82} ${x + r * 1.3} ${y - h * 0.5} ${x + r * 0.9} ${y}z"/><path stroke="${c.dark}" stroke-width="1.500" d="M${x} ${y - h}v${-h * 0.2}"/>`;
      const kiosk = (x, y, s, f = c.white) => `<path fill="${c.rose}" d="M${x - s} ${y}v${-s * 1.3}h${s * 0.4}v${s * 1.3}zM${x + s} ${y}v${-s * 1.3}h${-s * 0.4}v${s * 1.3}zM${x - s * 1.3} ${y - s * 1.3}h${s * 2.6}v${-s * 0.3}h${-s * 2.6}z"/>${onion(x, y - s * 1.6, s * 0.8, s * 1.1, f)}`;
      // Humayun's Tomb
      let row = ''; for (let q = -5; q <= 5; q++) row += niche(q * 15, -1, 10, 20, c.deep); let bays = ''; for (const s of both) for (const x of [32, 47]) for (const y of [-30, -54]) bays += niche(s * x, y, 9, 19, c.white) + niche(s * x, y, 6, 15, c.deep);
      const tomb = `<path fill="${c.red}" d="M-88 0v-26H88V0zM-55-26v-54H55v54z"/><path fill="${c.white}" d="M-90-26h180v-3h-180zM-57-79h114v-3.500h-114z"/>${row}${bays}<path fill="${c.red}" stroke="${c.white}" stroke-width="2" d="M-20-29v-59h40v59z"/>${niche(0, -29, 29, 51, c.white)}${niche(0, -29, 24, 46, c.deep)}${kiosk(-41, -83, 8)}${kiosk(41, -83, 8)}<path fill="${c.rose}" d="M-23-88h46v-14h-46z"/><path fill="${c.white}" d="M-25-102h50v-3h-50z"/>${onion(0, -105, 26, 42, c.white)}`;
      // the Lotus Temple
      const leaf = (x, y, w, h, l, f) => `<path fill="${f}" stroke="${c.fold}" stroke-width="1.500" d="M${x - w} ${y}C${x - w * 1.15} ${y - h * 0.55} ${x + l - w * 0.45} ${y - h * 0.85} ${x + l} ${y - h}C${x + l + w * 0.45} ${y - h * 0.85} ${x + w * 1.15} ${y - h * 0.55} ${x + w} ${y}z"/>`;
      const lotus = `${leaf(-26, -10, 21, 116, 12, c.petal)}${leaf(26, -10, 21, 116, -12, c.petal)}${leaf(0, -10, 24, 124, 0, c.petal)}${leaf(-52, -10, 22, 78, 6, c.petal)}${leaf(52, -10, 22, 78, -6, c.petal)}${leaf(-20, -10, 22, 86, 2, c.petal)}${leaf(20, -10, 22, 86, -2, c.petal)}${leaf(-66, -10, 18, 34, -14, c.petal)}${leaf(66, -10, 18, 34, 14, c.petal)}${leaf(0, -10, 24, 40, 0, c.petal)}<path fill="${c.rose}" d="M-86 0v-10H86V0z"/>`;
      // India Gate
      const gate = `<path fill="${c.sand}" fill-rule="evenodd" d="M-50 0v-104H50V0zM-18 0v-62a18 18 0 0 1 36 0V0z"/><path fill="${c.dark}" d="M-18 0v-62a18 18 0 0 1 6-13V0zM-54-104h108v-6h-108zM-49-134h98v-3h-98zM-54 0v-5h36v5zM18 0v-5h36v5z"/><path fill="${c.sand}" d="M-57-110h114v-4h-114zM-47-114h94v-20h-94zM-38-137h76v-7h-76zM-26-144h52v-6h-52zM-14-150h28l4-6h-36z"/><path fill="none" stroke="${c.dark}" stroke-width="2" d="M-22-62a22 22 0 0 1 44 0M-42-4v-98M42-4v-98M-27-128v8M-18-120v-8l7 8v-8M-4-120v-8q8 0 8 4t-8 4M11-128v8M18-120l4-8 4 8"/>`;
      // Qutub Minar
      let m = '', y = 0; for (const [h, a, b, f, g] of [[82, 20, 14.5, c.red, c.rose], [44, 13.2, 11, c.red, c.rose], [35, 10, 8.4, c.red, c.rose], [22, 7.6, 6.4, c.white, c.red], [18, 5.7, 4.2, c.white, c.red]]) { m += `<path fill="${f}" d="M${-a} ${-y}L${-b} ${-y - h}H${b}L${a} ${-y}z"/>`; let r = ''; if (f === c.red) for (const q of [-0.72, -0.36, 0, 0.36, 0.72]) r += `M${(a * q).toFixed(1)} ${-y}L${(b * q).toFixed(1)} ${-y - h}`; else r = `M${-a} ${-y - h * 0.4}h${2 * a}M${-b} ${-y - h * 0.75}h${2 * b}`; m += `<path stroke="${g}" stroke-width="1.800" d="${r}"/>`; y += h; m += `<path fill="${c.rose}" d="M${-b} ${-y + 5}l-3.500-6h${2 * b + 7}l-3.500 6z"/>`; }
      // Jama Masjid
      let bay = ''; for (const s of both) for (const x of [28, 42]) bay += niche(s * x, 0, 11, 38, c.white) + niche(s * x, 0, 8, 33, c.deep); let pole = ''; for (const s of both) pole += `<path fill="${c.white}" d="M${s * 61 - 5} 0l1-120h8l1 120z"/><path stroke="${c.red}" stroke-width="2" d="M${s * 61 - 2.2} 0v-118M${s * 61 + 2.2} 0v-118"/><path fill="${c.rose}" d="M${s * 61 - 8}-44h16v-4h-16zM${s * 61 - 8}-84h16v-4h-16zM${s * 61 - 8}-120h16v-4h-16z"/>${kiosk(s * 61, -124, 5)}`;
      const mosque = `${pole}<path fill="${c.red}" d="M-55 0v-56H55V0z"/><path fill="${c.white}" d="M-56-56h112v-3h-112z"/><path fill="${c.rose}" d="M-14-59h28v-26h-28zM-47-59h24v-9h-24zM23-59h24v-9h-24z"/>${onion(0, -85, 17, 38, c.white)}${onion(-35, -68, 14, 32, c.white)}${onion(35, -68, 14, 32, c.white)}<path stroke="${c.shade}" stroke-width="1" d="M0-85v-37M-7-85q-3-18 4-31M7-85q3-18-4-31M-35-68v-31M35-68v-31"/>${bay}<path fill="${c.red}" stroke="${c.white}" stroke-width="2" d="M-19 0v-72h38V0z"/>${niche(0, 0, 28, 62, c.white)}${niche(0, 0, 23, 56, c.deep)}`;
      return at(112, tomb) + at(300, lotus) + at(520, gate) + at(622, m) + at(735, mosque);
    },
    line: { body: '#dfe5e8', stripe: '#1f62b8', glass: '#26333f' },
  },
};
export default delhi;
