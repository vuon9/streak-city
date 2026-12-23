// Shanghai: the four towers of Lujiazui, the Bund, Waibaidu Bridge, Broadway Mansions, Yu Garden teahouse, Wukang Mansion, Longhua Pagoda.
import { bamboo, court, gable, hedge, lathe, lit, path, piers, podium, stall, stools, tree } from '../parts.js';
const SQ = [[-1, 1], [1, 1], [1, -1], [-1, -1]], TAU = 6.28319, TILE = '#4f575e', TERRA = '#a5503a', STONE = '#dcd6c6', COPPER = '#4f9a84', LEAF = ['#6fa24e', '#7fb058', '#5c9148'];
const BRICK = ['#a9563f', '#b8694f', '#8b9297', '#9d5f49', '#7f888e'], RENDER = ['#efe6d0', '#e6d5b4', '#d9dfdc', '#f3efe4', '#cbd8d6'], GLASS = '#4d6472', LIT = '#c9dfe8', WHITE = '#f4f5f2', CREAM = '#eee8da', PALE = '#e2dccc';
const roofFor = (k, c) => (c[1] < '9' ? TILE : k.pick([TERRA, TERRA, TILE]));   // grey roofs on grey bricks
const lerp = (p, q, t) => p.map((v, j) => v + (q[j] - v) * t);

// a round band from radius a at y0 to radius b at y1, in two alternating colours; put chooses solid or glow
function band(k, x, z, y0, y1, a, b, col, col2, N = 24, i = -1, put = k.solid) {
  const p = (n, r, y) => [x + Math.cos((n / N) * TAU) * r, y, z + Math.sin((n / N) * TAU) * r];
  for (let n = 0; n < N; n++) put(p(n + 1, a, y0), p(n, a, y0), p(n, b, y1), p(n + 1, b, y1), (n % 2 && col2) || col, i);
}
// a ball of glass facets that shines at night
function ball(k, x, y, z, r, cols, N = 24, R = 14) {
  const p = (n, j) => { const a = (n / N) * TAU, b = (j / R - 0.5) * Math.PI; return [x + Math.cos(a) * Math.cos(b) * r, y + Math.sin(b) * r, z + Math.sin(a) * Math.cos(b) * r]; };
  for (let j = 0; j < R; j++) for (let n = 0; n < N; n++) k.glow(p(n + 1, j), p(n, j), p(n, j + 1), p(n + 1, j + 1), cols[(n + j * 2) % cols.length], -1);
}
// a tiled roof on N sides, hollow in the middle of its slope, corners turned up; from w by d at the eaves to w2 by d2 at the top
function tier(k, x, y, z, N, [w, d], [w2, d2], h, lift, col, i = -1) {
  const C = (n) => (N === 4 ? [[0.5, 0.5], [0.5, -0.5], [-0.5, -0.5], [-0.5, 0.5]][n % 4] : [Math.cos((n / N) * TAU) / 2, Math.sin((n / N) * TAU) / 2]), S = [[0, 0], [0.42, 0.24], [1, 1]], U = [0, 0.18, 0.5, 0.82, 1];
  const at = (n, u, [t, v]) => { const [a, b] = lerp(C(n), C(n + 1), u), W = w + (w2 - w) * t, D = d + (d2 - d) * t; return [x + a * W, y + h * v + lift * (1 - t) ** 2 * Math.abs(2 * u - 1) ** 3, z + b * D]; };
  for (let n = 0; n < N; n++) for (let q = 0; q < 4; q++) { for (let s = 0; s < 2; s++) k.solid(at(n, U[q], S[s]), at(n, U[q + 1], S[s]), at(n, U[q + 1], S[s + 1]), at(n, U[q], S[s + 1]), col, i); const g = (u) => { const p = at(n, u, S[0]); return [x + (p[0] - x) * 0.86, p[1] - h * 0.1, z + (p[2] - z) * 0.86]; }; k.solid(g(U[q]), g(U[q + 1]), at(n, U[q + 1], S[0]), at(n, U[q], S[0]), '#6d4a3a', i); }
}
// windows on the four sides of a box: n across, m up, q deep
function panes(k, x, y, z, w, h, d, n, m, q, col, i = -1, put = k.solid, fw = 0.5, fh = 0.6) {
  for (const [c, L, D, P] of [[n, w, d, (a, b, v) => [x + a, v, z + b]], [q, d, w, (a, b, v) => [x + b, v, z - a]]]) for (const s of [-1, 1]) for (let j = 0; j < c * m; j++) {
    const u = L / c, e = s * u * ((j % c) + 0.5 - c / 2), f = (s * u * fw) / 2, o = s * (D / 2 + 0.012), a = y + (h / m) * (Math.floor(j / c) + (1 - fh) / 2), b = a + (h / m) * fh; put(P(e - f, o, a), P(e + f, o, a), P(e + f, o, b), P(e - f, o, b), col, i); }
}
// upright ribs on the four sides of a box
function ribs(k, x, y, z, w, h, d, n, q, t, col, i = -1) {
  for (const s of [-1, 1]) { for (let j = 0; j <= n; j++) k.box(x - w / 2 + (w / n) * j, y, z + (s * d) / 2, t, h, t, col, i); for (let j = 1; j < q; j++) k.box(x + (s * w) / 2, y, z - d / 2 + (d / q) * j, t, h, t, col, i); }
}
// a small lane tree with a pale trunk
const plane = (k, x, y, z, s) => { k.box(x, y, z, 0.09 * s, 0.5 * s, 0.09 * s, '#c9c4ac'); k.greenTree(x, y + 0.12 * s, z, s); };
// a garden rock from Lake Tai: a few thin leaning stones
const rock = (k, x, y, z, s, i) => { for (const [a, b, h] of [[0, 0, 1], [0.16, 0.06, 0.66], [-0.14, 0.09, 0.5]]) k.beam([x + a * s, y, z + b * s], [x + a * s * 1.3 + 0.05 * s, y + h * s * 0.55, z + b * s], 0.15 * s, h > 0.6 ? '#aab0b0' : '#949b9d', i); };
// a white magnolia: bare forked branches full of wide open flowers
function magnolia(k, x, y, z, s, i) {
  const { beam, solid, rnd } = k, top = [x, y + 0.34 * s, z], c = rnd() < 0.25 ? ['#e9b3cf', '#f3d3e2'] : ['#ffffff', '#f3ecf0'];
  beam([x, y, z], top, 0.07 * s, '#7c7068', i);
  for (let b = 0; b < 6; b++) { const a = (b / 6) * TAU + rnd() * 0.5, r = (0.2 + rnd() * 0.18) * s, e = [x + Math.cos(a) * r, y + (0.62 + rnd() * 0.36) * s, z + Math.sin(a) * r]; beam(top, e, 0.035 * s, '#7c7068', i);
    for (const [t, q] of [[1, 0.14], [0.55, 0.1], [0.7, 0.11], [0.86, 0.12]]) { const o = lerp(top, e, t), g = q * s, X = o[0] + (rnd() - 0.5) * 0.12 * s, Z = o[2] + (rnd() - 0.5) * 0.12 * s, f = [X, o[1], Z]; for (let n = 0; n < 5; n++) { const u = (n * TAU) / 5 + a, P = (v, r, h) => [X + Math.cos(v) * g * r, o[1] + g * h, Z + Math.sin(v) * g * r]; solid(f, P(u + 0.55, 0.75, 0.2), P(u, 1.15, 0.42), P(u - 0.55, 0.75, 0.2), c[n % 2], i); } } }
}
// a street of joined lane houses: brick walls, a stone gate and a roof window for each house
function terrace(k, x, z, n, col, roof, y = -0.03) {
  const u = 0.95, w = n * u; k.box(x, y, z, w, 0.95, 1, col); k.box(x, y + 0.5, z + 0.01, w + 0.02, 0.07, 1.02, '#d9cdb8'); gable(k, x, y + 0.95, z, w + 0.1, 1.2, 0.5, roof, col); k.box(x, y, z + 0.82, w, 0.42, 0.07, col);
  for (let j = 0; j < n; j++) { const X = x - w / 2 + u * (j + 0.5); k.box(X, y, z + 0.84, 0.32, 0.55, 0.1, STONE); k.box(X, y, z + 0.9, 0.18, 0.4, 0.02, '#23282c'); face(k, X, y + 0.62, z + 0.52, 0.4, 0.23, '#a9b9b8'); if (j % 2 === 0) { k.box(X, y + 1.08, z + 0.27, 0.3, 0.24, 0.26, STONE); k.box(X, y + 1.32, z + 0.25, 0.38, 0.05, 0.34, roof); } }
  for (let j = 0; j <= n; j += 2) k.box(x - w / 2 + u * j, y + 0.95, z, 0.09, 0.62, 0.3, col);
}
// a lit window or door that looks to the front, its foot in the middle at x
const face = (k, x, y, z, w, h, col, i) => k.glow([x - w / 2, y, z], [x + w / 2, y, z], [x + w / 2, y + h, z], [x - w / 2, y + h, z], col, i);
// a big plane tree of the avenues, its trunk pale and spotted
const street = (k, x, y, z, r, h, i) => { k.box(x, y, z, 0.07, h * 0.45, 0.07, '#cdc8b0', i); tree(k, x, y, z, r, h, 'round', k.pick(LEAF), i, 0.42); };
// a low bed of roses
const roses = (k, x, y, z, w, d, n, i) => { hedge(k, x, y, z, w, d, i); const c = k.pick(['#e0607f', '#f3b8c8', '#f5efe6', '#c94a62']); for (let j = 0; j < n; j++) k.box(x + (k.rnd() - 0.5) * (w - 0.05), y + 0.09, z + (k.rnd() - 0.5) * (d - 0.05), 0.055, 0.045, 0.055, j % 4 ? c : '#ffffff', i); };
// round hotel towers with fins, under a turning restaurant or cut at a slant
function drumTower(k, x, y, z, W, h, i, slant) {
  const c = Math.max(1, Math.round(W / 1.5)), w = W / c, N = 24, b = y + 0.45; podium(k, x, y, z, W, 0.45, '#d9d4c6', i, '#f0d9a0'); if (h > 9) k.beacon(x - W / 2 + w * 0.5, y + h + 0.08, z);
  for (let q = 0; q < c; q++) { const X = x - W / 2 + w * (q + 0.5), T = h * [1, 0.78, 0.9, 0.7][q % 4] - 0.45, rx = Math.min(w * 0.47, 0.72), cut = slant ? 0.86 : 0.88, v = Math.max(2, Math.round((T * cut) / 0.42) * 2), mid = [X, b + T * cut * 0.98, z];
    const at = (n, t, e = 1) => { const a = (n / N) * TAU, f = slant ? e * (1 + 0.07 * Math.cos(a * 4)) : e; return [X + Math.cos(a) * rx * f, b + T * t * (slant ? cut + 0.07 + 0.07 * Math.cos(a - 0.9) : cut), z + Math.sin(a) * 0.48 * f]; };
    for (let n = 0; n < N; n++) { k.wall(at(n + 1, 0), at(n, 0), at(n, 1), at(n + 1, 1), n % 2 ? '#a9c6d2' : '#9dbdcb', i, [n / 16, 0, (n + 1) / 16, v / 16]); k.solid(at(n + 1, 0.99), at(n, 0.99), mid, mid, '#8ea2ab', i); if (n % 2 === 0) k.beam(at(n, 0, 1.03), at(n, 1.01, 1.03), 0.045, WHITE, i); k.beam(at(n, 1, 1.03), at(n + 1, 1, 1.03), 0.07, WHITE, i); for (let j = 1; j * 1.5 < T * cut - 0.5; j++) { const t = (j * 1.5) / (T * cut); k.beam(at(n, t, 1.02), at(n + 1, t, 1.02), 0.05, WHITE, i); } }
    if (slant) { k.box(X, mid[1], z, 0.26, T * (1 - cut * 0.98), 0.26, '#c9d3d7', i); continue; }
    const Y = b + T * cut, H = T * (1 - cut), R = Math.min(rx, 0.48); band(k, X, z, Y, Y + H * 0.25, R * 0.8, R * 1.1, '#dfe4e5', 0, N, i); band(k, X, z, Y + H * 0.25, Y + H * 0.6, R * 1.1, R * 1.1, '#f0d9a0', '#a9c6d2', N, i, k.glow); band(k, X, z, Y + H * 0.6, Y + H * 0.85, R * 1.12, R * 0.3, '#7f97a4', '#8ea5b0', N, i); k.box(X, Y + H * 0.8, z, 0.12, H * 0.2, 0.12, WHITE, i); }
}

const shanghai = {
  id: 'shanghai', city: 'Shanghai', country: 'China',
  signFont: '"ZCOOL XiaoWei",serif', fontUrl: 'https://fonts.googleapis.com/css2?family=ZCOOL+XiaoWei&display=swap', fontSample: 'JanFebMarAprMayJunJulAugSepOctNovDec0123456789月生煎小笼咖啡提交旗袍合并馄饨推送',
  streetName: (name, m) => `${name} ${m + 1}月`,
  quiet: 'White magnolia', quietLine: 'Quiet days grow a white magnolia, the city flower.',
  modelNames: { tree: 'White magnolia', meadow: 'Riverside greenway', house: 'Lane house', garden: 'Pocket garden', shop: 'Street with shops', pond: 'Lotus garden', office: 'Apartment tower', round: 'Round hotel', twin: 'Mall with two towers', cocoon: 'Lantern tower', sky: 'Sky garden tower' },
  // wintersweet, lanterns, magnolia, peach blossom, plane trees, plum rain, lotus, river, osmanthus, copper roofs, golden plane leaves, winter evening
  monthColors: ['#efc94a', '#c93238', '#e9dfe8', '#e8789f', '#6fae4c', '#5a86c4', '#d5589a', '#149a9f', '#f2b035', '#3d8a72', '#c98436', '#4c5a90'], darkText: [0, 2, 8],
  look: {
    day: { top: '#58a6d8', low: '#e6eff3', water: '#6b9aa6', land: '#b9c2c7', road: '#6a7076', plot: '#cbd4d8', park: '#83ad5f', sun: '#fffaf2', sunI: 2.6, hemi: 1.5, win: 0, neon: 0.9, hemiSky: '#ffffff', hemiGround: '#a6b6c0', glow: '#000000', quiet: '#f7f3f5', trees: '#5d9150', lake: '#5a9c94', haze: '#9db8c9', haze2: '#bdd0db', steel: '#7f9eb3' },
    night: { top: '#121a4a', low: '#8a83cf', water: '#2f3f74', land: '#5f6588', road: '#34345f', plot: '#777d9f', park: '#3a6a64', sun: '#a9b8ff', sunI: 1.25, hemi: 1.3, win: 1.35, neon: 1.5, hemiSky: '#9da0ea', hemiGround: '#474c6c', glow: '#1c1e3a', quiet: '#cfc8e6', trees: '#3f7560', lake: '#2c5c78', haze: '#3b3f7a', haze2: '#5a5aa0', steel: '#aebcf5' },
  },
  paint: RENDER, roofs: [TILE, TERRA], offices: ['#c8d6dc', '#dfe5e6', '#b9ccd6'],
  // pan-fried buns, soup dumplings, coffee, commit, qipao, merge, wonton, push
  signs: [['生煎', '#c9302c', '#ffe9a8'], ['小笼', '#f4f1e6', '#1f5f56'], ['咖啡', '#5a3a2a', '#f7e3c2'], ['提交', '#1f63b5', '#fff'], ['旗袍', '#8a2454', '#ffd9e6'], ['合并', '#167a6c', '#fff'], ['馄饨', '#f1bd3c', '#7c1f1a'], ['推送', '#4b3f94', '#fff']],
  line: { body: '#eef1f2', stripe: '#7fc035' },             // a silver metro train with the light green stripe of line 2
  density: 3920,                                            // people per km2, sets how crowded the pavements are
  street: { blocks: { car: 1.8, taxi: 1.4, bus: 0.4, scooter: 5, bicycle: 3 }, ring: { car: 7, taxi: 4, bus: 3 }, people: { person: 14, parasol: 2 }, paint: { taxi: ['#4fb3c4', '#2a62b0', '#f3f3ee', '#7fb53c', '#e8b832'], bus: ['#2f7fb8', '#f2f2ee', '#3f9a6b'], bicycle: ['#5fb8e0', '#f1c12f', '#3f9a6b', '#f4f1e8'], scooter: ['#2a6fb5', '#f0b32b', '#eceff1', '#3a454d', '#d9483b'] } },

  roads: [{ w: 1.4, path: [[35.2, -17.6], [34.6, -16.2], [31, -16.8], [24, -16.8], [18.5, -14]] }, { w: 1.4, path: [[35.2, -26.5], [34.9, -28.7], [31, -29.4], [29.7, -32], [29.7, -38.1]] }],
  ends: [[30, 10], [-18, 28], [10, 25]],
  models: {
    house(k, x, y, z, W, h, i) {                            // shikumen: a brick lane house behind a wall with a stone gate and black doors
      const c = k.pick(BRICK), r = roofFor(k, c), e = h * 0.64, Z = z - 0.17, f = Z + 0.322, g = h * 0.4, m = y + e + (h - e) * 0.18, u = h - e;
      k.box(x, y, Z, 0.98, e, 0.62, c, i); for (const v of [0.45, 0.9]) k.box(x, y + e * v, Z, 1, h * 0.045, 0.64, STONE, i); gable(k, x, y + e, Z, 1.04, 0.76, u, r, c, i); for (const q of [-0.29, 0, 0.29]) face(k, x + q, y + e * 0.56, f, 0.17, e * 0.29, LIT, i); for (const q of [-0.49, 0.49]) k.box(x + q, y + e, Z, 0.07, u * 1.02, 0.2, c, i);
      k.box(x + 0.2, m, Z + 0.2, 0.26, u * 0.5, 0.2, STONE, i); face(k, x + 0.2, m + u * 0.1, f, 0.18, u * 0.28, LIT, i); k.box(x + 0.2, m + u * 0.5, Z + 0.19, 0.33, 0.03, 0.26, r, i);
      k.box(x, y, z + 0.47, 0.98, g, 0.06, c, i); k.box(x, y + g, z + 0.47, 1, 0.03, 0.09, r, i); for (const s of [-1, 1]) k.box(x + s * 0.46, y, z + 0.3, 0.06, g, 0.34, c, i);
      k.box(x, y, z + 0.48, 0.38, g * 1.16, 0.1, STONE, i); k.box(x, y, z + 0.535, 0.22, g * 0.86, 0.012, '#20262a', i); const t = y + g * 1.16; k.solid([x - 0.21, t, z + 0.53], [x + 0.21, t, z + 0.53], [x, t + g * 0.34, z + 0.5], [x, t + g * 0.34, z + 0.5], '#e8e2d3', i);
    },
    shop(k, x, y, z, W, h, i) {                             // brick houses above shops, tall shutters, an awning, a plane tree at the kerb
      const g = 0.46, c = k.pick(['#b06048', '#c4775a', '#9a5a48', '#e8dcc2', '#8f979b']), T = '#f0e8d6', n = Math.max(1, Math.round((h - g - 0.5) / 0.5)), e = h - 0.36, s = (e - g) / n, f = z + 0.3, H = Math.min(1, (e - g) * 0.7), u = H * 0.26, b = y + g + 0.08, X = x + 0.5, Z = f + 0.12, q = Math.floor(k.rnd() * 8);
      k.box(x, y, z - 0.12, 1, e, 0.84, c, i); face(k, x, y + 0.05, f + 0.012, 0.88, 0.26, '#e6cf9a', i); k.box(x, y + 0.34, f + 0.06, 1.02, 0.05, 0.2, k.pick(['#2f7f6b', '#2d5f96', '#a8343a', '#40505a']), i); k.box(x, y + 0.4, f + 0.01, 1.02, 0.07, 0.04, T, i);
      for (let j = 0; j < n; j++) { const Y = y + g + j * s; for (const v of [-0.32, 0, 0.32]) { k.box(x + v, Y + s * 0.16, f, 0.2, s * 0.64, 0.05, T, i); face(k, x + v, Y + s * 0.2, f + 0.03, 0.13, s * 0.55, '#a8c4cf', i); } for (const v of [-0.33, 0.09]) k.box(x, Y + s * 0.2, z + v, 1.02, s * 0.6, 0.1, GLASS, i); k.box(x, Y + s * 0.95, z - 0.12, 1.02, 0.035, 0.87, T, i); }
      gable(k, x, y + e, z - 0.12, 1.06, 0.94, 0.36, k.pick([TERRA, TILE]), c, i); for (const v of [-0.25, 0.25]) { k.box(x + v, y + e + 0.07, z + 0.14, 0.22, 0.17, 0.24, T, i); k.box(x + v, y + e + 0.24, z + 0.12, 0.28, 0.03, 0.3, TILE, i); }
      if (k.rnd() < 0.7) { k.sign([X - u, b, Z], [X, b, Z], [X, b + H, Z], [X - u, b + H, Z], q, i); k.sign([X, b, Z], [X, b, Z - u], [X, b + H, Z - u], [X, b + H, Z], q, i); } plane(k, x - 0.38, y, z + 0.44, 0.75);
    },
    office(k, x, y, z, W, h, i) {                           // flats around the year 2000: cross plan, bay windows with ledges, stone foot, an arched crown
      const c = k.pick(['#f0dcc6', '#e9c9b4', '#efe9da', '#d9e0df', '#e8d49f']), low = k.pick(['#a87b64', '#8f8a80']), T = '#fbf8ee', cr = Math.min(0.7, h * 0.12), e = h - cr, n = Math.max(2, Math.round(e / 0.46)), s = e / n, g = Math.min(0.9, h * 0.12);
      k.block(x, y, z, 0.6, e, 1, c, i); k.block(x, y, z, 1, e, 0.6, c, i); k.box(x, y, z, 1.04, g, 0.7, low, i); k.box(x, y, z, 0.7, g, 1.04, low, i); k.box(x, y, z, 0.92, e * 0.97, 0.92, c, i);
      for (let j = 1; j < n; j++) { const Y = y + j * s; k.box(x, Y, z, 0.36, s * 0.3, 1.09, T, i); k.box(x, Y, z, 1.09, s * 0.3, 0.36, T, i); if (j % 3 === 0) { k.box(x, Y, z, 1.05, 0.04, 0.64, T, i); k.box(x, Y, z, 0.64, 0.04, 1.05, T, i); } }
      k.box(x, y + e, z, 0.66, 0.06, 1.04, T, i); k.box(x, y + e, z, 1.04, 0.06, 0.66, T, i); k.box(x, y + e, z, 0.42, cr * 0.5, 0.42, c, i);
      for (const q of [-1, 1]) { const A = (v) => [x + (v - 0.5) * 0.8, y + e + Math.sin(v * Math.PI) * (cr - 0.04), z + q * 0.3]; for (let j = 0; j < 6; j++) k.beam(A(j / 6), A((j + 1) / 6), 0.07, T, i); k.box(x, y + e, z + q * 0.3, 0.05, cr - 0.02, 0.05, T, i); }
    },
    round: (...a) => drumTower(...a, false),                // 25+: round hotel towers with fins under a turning restaurant
    twin(k, x, y, z, W, h, i) {                             // 50+: two office towers on a shopping mall, glass crowns that curve up toward each other
      const p = Math.min(1.3, h * 0.2), w = Math.min(0.4 * W, 1.45), o = W / 2 - w / 2 - 0.02, d = 0.86, S = '#e6dfd0', gap = 2 * o - w * 0.94; podium(k, x, y, z, W, p, S, i, '#ecd39c'); panes(k, x, y + p * 0.62, z, W, p * 0.3, 1.08, Math.round(W / 0.3), 1, 4, '#8fb0bd', i, k.solid, 0.8, 0.7);
      for (const s of [-1, 1]) { k.greenTree(x, y + p, z + s * 0.36, 0.5); const X = x + s * o, H = s < 0 ? h : h * 0.93, e = H * 0.84, cr = H - e, y0 = y + p, B = e - p;
        k.block(X, y0, z, w * 0.94, B, d, '#8db3c4', i); piers(k, X, y0, z, w * 0.94, B, d - 0.04, Math.max(3, Math.round(w / 0.2)), WHITE, i, 0.03); for (const a of [-1, 1]) k.box(X + a * w * 0.44, y0, z, w * 0.12, B, d + 0.05, S, i); for (const t of [0.36, 0.7]) k.box(X, y0 + B * t, z, w, 0.16, d + 0.06, S, i);
        const A = (u, b, r = 1) => [X - s * (u - 0.5) * w * 0.94, y + e + cr * (0.12 + 0.88 * Math.sin((u * Math.PI) / 2) ** 0.8) * r, z + b * d * 0.5]; for (let j = 0; j < 8; j++) { const u = j / 8, v = (j + 1) / 8; for (const b of [-1, 1]) { k.glow(A(u, b, 0), A(v, b, 0), A(v, b), A(u, b), j % 2 ? '#bfe0ea' : '#a5cddb', i); k.beam(A(u, b, 0), A(u, b), 0.035, WHITE, i); k.beam(A(u, b), A(v, b), 0.07, WHITE, i); } k.solid(A(u, 1), A(v, 1), A(v, -1), A(u, -1), '#dfe9ec', i); }
        k.glow(A(1, 1, 0), A(1, -1, 0), A(1, -1), A(1, 1), '#a5cddb', i); for (const b of [-1, 1]) k.beam(A(1, b, 0), A(1, b), 0.07, WHITE, i); }
      for (const t of [0.46, 0.5]) k.box(x, y + h * t, z, gap + 0.04, 0.07, 0.34, WHITE, i); k.box(x, y + h * 0.46, z, gap + 0.04, h * 0.04, 0.26, '#6f9db0', i); k.beacon(x - o + w * 0.4, y + h + 0.08, z);
    },
    cocoon(k, x, y, z, W, h, i) {                           // 100+: stone and glass tower with a bowed front, shoulders, and a tall glass lantern that glows at night
      const wide = W > 1.5, w = wide ? Math.min(W * 0.5, 1.7) : 0.98, S = '#dfd3bb', D = '#c7b797', p = Math.min(0.9, h * 0.13), y0 = y + p, N = 16; podium(k, x, y, z, W, p, D, i, '#ecd9a8');
      if (wide) for (const s of [-1, 1]) { const u = (W - w) / 2, X = x + s * (w / 2 + u / 2), H = h * (s < 0 ? 0.52 : 0.62); k.block(X, y0, z, u - 0.04, H - p, 0.78, S, i); piers(k, X, y0, z, u - 0.06, H - p + 0.12, 0.76, 4, D, i); k.box(X, y + H, z, u * 0.8, 0.1, 0.6, '#6fa24e', i); k.greenTree(X, y + H, z, 0.5); }
      for (const [v, r] of [[0.6, 1], [0.76, 0.84], [0.86, 0.68]]) { const H = h * v, a = w * r, d = 0.8 * r; k.block(x, y0, z, a, H - p, d, S, i); for (const [s, b] of SQ) k.box(x + s * a * 0.46, y0, z + b * d * 0.46, a * 0.12, H - p + 0.18, 0.12, D, i); k.box(x, y + H, z, a * 0.96, 0.05, d * 0.96, WHITE, i); }
      k.rounded(x, y0, z, h * 0.8 - p, w * 0.31, 0.5, () => 1, '#86aebf', i, Math.max(2, Math.round(h / 2)), N); for (let j = 1; j * 0.95 < h * 0.8 - p; j++) k.rounded(x, y0 + j * 0.95, z, 0.05, w * 0.32, 0.515, () => 1, WHITE, i, 1, N);
      const Y = y + h * 0.86, H = h * 0.14, P = (n, t) => { const a = (n / N) * TAU, q = 1 - 0.12 * t; return [x + Math.cos(a) * w * 0.25 * q, Y + H * t, z + Math.sin(a) * 0.25 * q]; }, c = [x, Y + H * 0.92, z];
      for (let n = 0; n < N; n++) { k.glow(P(n + 1, 0), P(n, 0), P(n, 0.94), P(n + 1, 0.94), n % 2 ? '#d8ecf0' : '#bfe0e8', i); if (n % 2) k.beam(P(n, 0), P(n, 1), 0.04, WHITE, i); k.solid(P(n + 1, 0.92), P(n, 0.92), c, c, '#eaf3f4', i); for (const t of [0.32, 0.64, 0.95]) k.beam(P(n, t), P(n + 1, t), 0.035, WHITE, i); } k.beacon(x, y + h + 0.1, z);
    },
    sky(k, x, y, z, W, h, i) {                              // 200+: a soft-cornered glass tower in five stacked parts, trees in the gaps between them, two tall blades at the top
      const body = h * 0.88, b0 = 0.5, rx = W / 2 - 0.03, rz = 0.52, c = 0.3, m = Math.max(2, Math.round((rx - c) * 9)), st = (body - b0) / 5, gap = Math.min(0.42, st * 0.24), v = Math.max(2, Math.round((st - gap) / 0.42) * 2), top = y + body - gap;
      const plan = SQ.flatMap(([a, b], q) => { const X = -a * (rx - c), Z = b * (rz - c), o = Array.from({ length: 5 }, (_, j) => { const t = ((q + j / 4) * TAU) / 4; return [X + Math.cos(t) * c, Z + Math.sin(t) * c]; }), n = q % 2 ? 2 : m; for (let j = 1; j < n; j++) o.push([q % 2 ? o[4][0] : X - (2 * X * j) / n, q % 2 ? Z - (2 * Z * j) / n : o[4][1]]); return o; }), at = (n, r, Y) => { const [a, b] = plan[n % plan.length]; return [x + a * r, Y, z + b * r]; };
      podium(k, x, y, z, W, b0, '#d8dcda', i, '#d9e6ea');
      for (let q = 0; q < 5; q++) { const r0 = 1 - 0.085 * q, r1 = r0 - 0.06, lo = y + b0 + q * st, hi = lo + st - gap, T = [x, hi, z];
        plan.forEach((_, n) => { const e = n + 1, g = r1 * 0.62; k.wall(at(e, r0, lo), at(n, r0, lo), at(n, r1, hi), at(e, r1, hi), n % 5 < 1 ? '#c4d9e0' : '#94bccb', i, [n / 16, 0, e / 16, v / 16]); if (n % 2) k.beam(at(n, r0 * 1.015, lo), at(n, r1 * 1.015, hi), 0.035, WHITE, i); for (const [r, Y] of [[r1, hi], [r0, lo]]) k.beam(at(n, r * 1.01, Y), at(e, r * 1.01, Y), 0.06, WHITE, i); k.solid(at(e, r1, hi), at(n, r1, hi), T, T, '#7fae5c', i); k.glow(at(e, g, hi), at(n, g, hi), at(n, g, hi + gap), at(e, g, hi + gap), '#a8d3cf', i); });
        if (q < 4) for (const n of [2, m + 6, m + 8, 2 * m + 12]) { const [X, , V] = at(n, r1 * 0.8, 0); k.greenTree(X, hi, V, Math.min(0.42, gap)); } }
      for (const s of [-1, 1]) for (let j = 0; j < 8; j++) { const V = z + s * 0.2, P = (n, t = n / 8) => [x + (t - 0.5) * rx * 1.05, y + (s < 0 ? h : h * 0.95) - (h - body) * 0.75 * (2 * t - 1) ** 2, V], a = P(j), b = P(j + 1), lo = [a[0], top, V]; k.glow(lo, [b[0], top, V], b, a, j % 2 ? '#cfe6ea' : '#b3d5de', i); k.beam(a, b, 0.07, WHITE, i); k.beam(lo, a, 0.03, WHITE, i); }
      k.beacon(x, y + h + 0.1, z - 0.2);
    },
    tree(k, x, y, z, W, h, i) { k.lawn(x, y, z, 1.02, 1.02, i); magnolia(k, x, y, z, 0.95 + k.rnd() * 0.25, i); if (k.rnd() < 0.5) k.box(x + 0.32, y, z + 0.34, 0.24, 0.1, 0.2, k.pick(LEAF), i); for (let q = 0; q < 5; q++) k.box(x + (k.rnd() - 0.5) * 0.8, y + 0.018, z + (k.rnd() - 0.5) * 0.8, 0.05, 0.012, 0.05, '#ffffff', i); },
    garden(k, x, y, z, W, h, i) {                           // a corner of a Jiangnan garden: white wall, moon gate, lake stones, bamboo
      const Z = z - 0.3, r = 0.19, H = 0.56, w = '#f5f5f0', P = (n, q) => { const a = (n / 16) * TAU; return [x + Math.cos(a) * q, y + 0.25 + Math.sin(a) * q, Z + 0.035]; }, sq = (n) => { const a = (n / 16) * TAU, c = Math.cos(a), s = Math.sin(a), m = 0.22 / Math.max(Math.abs(c), Math.abs(s)); return [x + c * m, y + Math.max(0, 0.25 + s * m), Z + 0.032]; };
      k.lawn(x, y, z, 1.06, 1.06, i); for (const s of [-1, 1]) k.box(x + s * 0.35, y, Z, 0.34, H, 0.06, w, i); k.box(x, y + 0.46, Z, 0.38, H - 0.46, 0.06, w, i); k.box(x, y + H, Z, 1.08, 0.05, 0.13, TILE, i); for (let n = 0; n < 16; n++) { k.solid(P(n, r), P(n + 1, r), sq(n + 1), sq(n), w, i); k.beam(P(n, r), P(n + 1, r), 0.03, '#7c868b', i); }
      rock(k, x - 0.3, y, z + 0.08, 0.75, i); bamboo(k, x + 0.36, y, z - 0.05, 0.24, 0.26, 6, 0.75, i); for (let n = 0; n < 5; n++) k.box(x + Math.sin(n) * 0.06, y, z - 0.14 + n * 0.15, 0.17, 0.03, 0.11, '#c9cdc8', i); roses(k, x + 0.32, y, z + 0.36, 0.34, 0.22, 7, i);
    },
    pond(k, x, y, z, W, h, i) {                             // a lotus pond with a bridge of right angles and a six-sided pavilion
      k.lawn(x, y, z, 1.1, 1.1, i); k.pond(x, y, z + 0.1, 0.46, 0.34, i); const P = [[-0.5, 0.42], [-0.2, 0.42], [-0.2, 0.2], [0.04, 0.2], [0.04, 0], [0.26, 0], [0.26, -0.16]], X = x + 0.26, Z = z - 0.31, t = Math.min(1.7, 0.8 + h * 0.25); for (let n = 0; n < 6; n++) { const [a, b] = P[n], [c, d] = P[n + 1]; k.box(x + (a + c) / 2, y + 0.08, z + (b + d) / 2, Math.abs(a - c) + 0.09, 0.025, Math.abs(b - d) + 0.09, '#d9dad2', i); k.box(x + a, y, z + b, 0.03, 0.17, 0.03, '#b94a3a', i); }
      k.box(X, y, Z, 0.36, 0.06, 0.32, '#c9cdc6', i); for (let n = 0; n < 6; n++) k.box(X + Math.cos((n * TAU) / 6) * 0.15, y + 0.06, Z + Math.sin((n * TAU) / 6) * 0.15, 0.025, 0.3, 0.025, '#a8402f', i); tier(k, X, y + 0.35, Z, 6, [0.56, 0.56], [0.03, 0.03], 0.24, 0.07, TILE, i); k.box(X, y + 0.57, Z, 0.035, 0.08, 0.035, '#8d9599', i);
      for (let n = 0; n < 9; n++) { const a = k.rnd() * TAU, r = 0.35 + k.rnd() * 0.5, u = x + Math.cos(a) * 0.42 * r, v = z + 0.1 + Math.sin(a) * 0.3 * r; k.box(u, y + 0.05, v, 0.1, 0.012, 0.09, '#5c9f58', i); if (n % 3 === 0) k.box(u, y + 0.06, v, 0.05, 0.06, 0.05, '#ef9dbd', i); } k.greenTree(x - 0.3, y, z - 0.36, t); k.greenTree(x - 0.02, y, z - 0.45, t * 0.75); rock(k, x + 0.44, y, z + 0.38, 0.5, i);
    },
    meadow(k, x, y, z, W, h, i) {                           // quiet days in a row: the riverside greenway with a running path, silver grass, magnolias and a pond
      const n = Math.round((W + 0.14) / 1.2), a = x - W / 2, m = n * 7, go = (t) => z + 0.06 + Math.sin(t * Math.PI * n * 0.7) * 0.2; k.lawn(x, y, z, W + 0.06, 1.1, i); if (n > 2) k.pond(x + 0.2, y, z + (go(0.5) > z + 0.06 ? -0.3 : 0.38), 0.44, 0.15, i);
      for (const [o, w, c, up] of [[0, 0.075, '#c8705f', 0.03], [0.13, 0.045, '#d9dedd', 0.028]]) for (let q = 0; q < m; q++) { const P = (e, s) => [a + (W * e) / m, y + up, go(e / m) + o + s * w]; k.solid(P(q, 1), P(q + 1, 1), P(q + 1, -1), P(q, -1), c, i); }
      for (let q = 0; q < n; q++) { const t = (q + 0.5) / n, X = a + W * t, Z = go(t) - 0.17; if (n < 3 || Math.abs(X - x) > 0.5) magnolia(k, X, y, z + (go(t) > z + 0.06 ? -0.32 : 0.32), 0.8 + k.rnd() * 0.2, i); k.greenTree(X + 0.42, y, z - 0.42, 0.7 + k.rnd() * 0.6);
        for (let g = 0; g < 5; g++) { const u = X - 0.5 + k.rnd() * 0.3, v = z + 0.4 + k.rnd() * 0.1, H = 0.16 + k.rnd() * 0.12; k.box(u, y, v, 0.03, H, 0.03, '#a9b873', i); k.box(u + 0.02, y + H, v, 0.045, 0.09, 0.04, '#f1ead9', i); } k.box(X + 0.2, y, Z, 0.02, 0.34, 0.02, '#4a555c', i); k.box(X + 0.2, y + 0.34, Z, 0.09, 0.03, 0.05, '#eef4f6', i); if (q % 2) k.bench(X - 0.2, y, Z, i); }
    },
  },
  more: {
    house: [
      (k, x, y, z, W, h, i) => {                            // garden villa of the old French quarter: cream walls, steep red roof with a cross gable, a hedge
        const c = k.pick(['#f2ead6', '#e8d9b8', '#efe3cf']), e = h * 0.5, s = k.rnd() < 0.5 ? 1 : -1, X = x + s * 0.18, V = x - s * 0.2, r = k.pick([TERRA, '#8d4a38', '#5b7270']), f = z + 0.31;
        k.box(x, y, z - 0.12, 0.8, e, 0.6, c, i); gable(k, x, y + e, z - 0.12, 0.92, 0.8, h * 0.44, r, c, i); k.box(X, y, z + 0.08, 0.36, e, 0.46, c, i); gable(k, X, y + e * 0.95, z + 0.12, 0.48, 0.46, h * 0.9 - e * 0.95, r, c, i, true); for (const q of [-0.09, 0, 0.09]) k.box(X + q, y + e, z + 0.335, 0.02, h * (q ? 0.16 : 0.32), 0.015, '#7a5038', i);
        for (const [u, Z] of [[X, f + 0.01], [V, z + 0.192]]) face(k, u, y + e * 0.52, Z, 0.2, e * 0.32, LIT, i); k.box(V, y, z + 0.19, 0.14, e * 0.42, 0.02, '#3f6f63', i); k.box(x - s * 0.28, y + e, z - 0.25, 0.1, h - e, 0.1, '#a85a44', i);
        for (const [a, b, w, d] of [[-0.3, 0.47, 0.42, 0.08], [0.32, 0.47, 0.38, 0.08], [0.49, 0.1, 0.07, 0.7], [-0.49, 0.1, 0.07, 0.7]]) hedge(k, x + a, y, z + b, w, d, i, 0.13); k.greenTree(x - s * 0.34, y, z + 0.3, 0.5);
      },
      (k, x, y, z, W, h, i) => {                            // new lane houses of the 1930s: a pair with rounded balconies and small front gardens
        const c = k.pick(['#cdb894', '#d8cbb0', '#c5a98a']), e = h * 0.78; for (const s of [-1, 1]) { const X = x + s * 0.245; k.box(X, y, z - 0.12, 0.48, e, 0.64, c, i); for (const v of [0.08, 0.55]) face(k, X, y + e * v + 0.03, z + 0.212, 0.3, e * 0.28, LIT, i); k.rounded(X, y + e * 0.44, z + 0.2, e * 0.12, 0.2, 0.13, () => 1, '#f2ecdc', i, 1, 12); k.box(X, y, z + 0.47, 0.46, h * 0.16, 0.04, '#4d5b58', i); k.box(X, y, z + 0.36, 0.3, 0.09, 0.12, k.pick(LEAF), i); }
        gable(k, x, y + e, z - 0.12, 1.02, 0.76, h - e, k.pick([TERRA, TILE]), c, i); k.box(x, y + e, z - 0.12, 0.08, h - e + 0.02, 0.3, c, i); k.box(x, y, z + 0.33, 0.04, h * 0.26, 0.3, c, i);
      },
    ],
    shop: [
      (k, x, y, z, W, h, i) => {                            // workers' village walk-up: pastel walls, glazed balconies, washing on poles in front of the windows
        const c = k.pick(['#f0dfc0', '#e9c3b0', '#d5e0dc', '#f1ecdf', '#c9d8e2']), T = '#f6f2e6', n = Math.max(2, Math.round((h - 0.24) / 0.5)), e = h - 0.24, s = e / n, d = 0.72, Z = z - 0.08, f = Z + d / 2, P = '#d7dcdc';
        k.box(x, y, Z, 1, e, d, c, i); k.box(x, y, Z, 1.02, s * 0.9, d + 0.02, '#b98d74', i); k.box(x, y + e, Z, 1.08, 0.06, d + 0.1, T, i); k.box(x, y + e + 0.06, Z, 0.36, 0.18, 0.4, c, i); panes(k, x, y, Z, 1.02, e, d + 0.03, 4, n, 2, GLASS, i, k.solid, 0.5, 0.5); k.box(x, y, f + 0.03, 0.16, 0.34, 0.06, '#5d6b70', i);
        for (let j = 1; j < n; j++) { const Y = y + j * s; for (const q of [-0.26, 0.26]) { const X = x + q, b = Y + s * 0.34; k.box(X, Y + 0.02, f + 0.07, 0.34, s * 0.38, 0.14, T, i); face(k, X, Y + 0.02 + s * 0.38, f + 0.13, 0.32, s * 0.42, '#9db9c6', i); k.box(X, Y + s * 0.82, f + 0.07, 0.36, 0.03, 0.17, '#8fa3ad', i);
          if (k.rnd() < 0.55) { for (const v of [-0.13, 0.13]) k.box(X + v, b, f + 0.27, 0.014, 0.014, 0.24, P, i); k.box(X, b, f + 0.37, 0.34, 0.014, 0.014, P, i); for (const v of [-0.1, 0, 0.1]) if (k.rnd() < 0.8) k.box(X + v, b - 0.13, f + 0.37, 0.075, 0.13, 0.012, k.pick(['#f7f7f4', '#5f9fd0', '#e58aa0', '#f1cf5a', '#7fb8a4']), i); } }
          if (k.rnd() < 0.6) k.box(x + 0.54, Y + s * 0.3, z - 0.2 + k.rnd() * 0.2, 0.08, 0.11, 0.15, '#eef0ee', i); }
      },
      (k, x, y, z, W, h, i) => {                            // streamlined corner house of the 1930s: round front, white bands, a tall fin with a sign
        const c = k.pick(['#d9c6a2', '#b9836a', '#cfd6d4', '#e4d9c3']), n = Math.max(2, Math.round((h - 0.2) / 0.48)), e = h - 0.2, s = e / n, H = Math.min(1.1, (h - s) * 0.62), u = H * 0.13, b = y + h - H - 0.06, Z = z + 0.545;
        k.box(x, y, z - 0.24, 1.02, e, 0.54, c, i); panes(k, x, y, z - 0.24, 1.02, e, 0.54, 3, n, 2, GLASS, i, k.solid, 0.6, 0.42); lathe(k, x, y, z, [[0.5, 0], [0.5, e], [0, e]], c, i, 20);
        for (let j = 0; j < n; j++) { const Y = y + j * s; band(k, x, z, Y + s * 0.3, Y + s * 0.74, 0.506, 0.506, j ? '#8fb0bd' : '#e6cf9a', j ? '#a5c3cd' : '#efdcae', 20, i, k.glow); lathe(k, x, Y + s * 0.84, z, [[0.5, 0], [0.54, 0], [0.54, 0.06], [0.5, 0.06]], WHITE, i, 20); k.box(x, Y + s * 0.84, z - 0.25, 1.06, 0.06, 0.56, WHITE, i); }
        k.box(x, y + s, z + 0.47, 0.09, h - s, 0.13, WHITE, i); k.box(x, y + e, z - 0.2, 0.5, 0.12, 0.36, c, i); k.sign([x - u, b, Z], [x + u, b, Z], [x + u, b + H, Z], [x - u, b + H, Z], Math.floor(k.rnd() * 8), i);
      },
    ],
    office: [
      (k, x, y, z, W, h, i) => {                            // art deco flats: brown brick, pale ribs, shoulders that step back to a crown
        const c = k.pick(['#9a6750', '#a87a5c', '#7f5b4c', '#c2a17c', '#b3856c']), r = k.pick(['#efe4cb', '#e2d2b4']), p = 0.42, q = h * 0.93; for (const [w, v] of [[1.02, 0.66], [0.84, 0.84], [0.6, 0.93]]) { k.block(x, y, z, w, h * v, w, c, i); piers(k, x, y + p, z, w - 0.03, h * v - p + 0.09, w - 0.03, 4, r, i, 0.055); k.box(x, y + h * v, z, w * 0.96, 0.05, w * 0.96, r, i); }
        k.box(x, y, z, 1.06, p, 1.06, '#d3c5a9', i); k.box(x, y, z + 0.532, 0.3, p * 0.8, 0.02, '#38484f', i); k.box(x, y + q, z, 0.34, h * 0.045, 0.34, c, i); piers(k, x, y + q, z, 0.3, h * 0.055, 0.3, 2, r, i); k.box(x, y + q, z, 0.1, h - q, 0.1, r, i);
      },
      (k, x, y, z, W, h, i) => {                            // office slab: blue glass between two stone walls, white fins, a planted roof
        const g = k.pick(['#8fb4c6', '#9dbfc9', '#7fa6bb']), S = k.pick(['#e2e5e2', '#d2d8da', '#dccfb9']), p = Math.min(0.6, h * 0.2), e = h * 0.95; podium(k, x, y, z, 1.06, p, '#d9dcd8', i, '#c9dfe8'); k.block(x, y + p, z, 0.8, e - p, 0.8, g, i); for (const s of [-1, 1]) k.box(x + s * 0.44, y + p, z, 0.12, h - p - (s > 0 ? h * 0.04 : 0), 0.9, S, i);
        for (let j = 0; j < 5; j++) k.box(x - 0.3 + j * 0.15, y + p, z, 0.03, e - p + 0.08, 0.91, WHITE, i); for (let j = 1; j * 1.6 < e - p; j++) k.box(x, y + p + j * 1.6, z, 0.8, 0.06, 0.9, S, i); k.box(x, y + e, z, 0.7, 0.1, 0.7, '#6fa24e', i); k.greenTree(x - 0.1, y + e, z + 0.12, 0.42);
      },
    ],
    round: [(...a) => drumTower(...a, true)],               // the same years, but cut off at a slant with an open lattice
    twin: [
      (k, x, y, z, W, h, i) => {                            // 50+: riverside flats: glass towers with round balconies like the bow of a ship, a garden between them
        const n = Math.max(2, Math.round(W / 1.6)), w = Math.min(W / n - 0.1, 1.15), st = (W - w) / (n - 1); k.box(x, y, z, W, 0.3, 1.08, '#d9d4c6', i); k.box(x, y + 0.3, z, W - 0.04, 0.04, 1.04, '#6fa24e', i);
        for (let q = 0; q < n; q++) { const X = x - W / 2 + w / 2 + st * q, y0 = y + 0.3, H = h * [1, 0.88, 0.95, 0.8][q % 4] - 0.3, e = H - 0.6, m = Math.max(4, Math.round(e / 0.38)), t = y0 + e; k.block(X, y0, z - 0.14, w, e, 0.72, '#a9c8d4', i); k.rounded(X, y0, z + 0.16, e, w * 0.34, 0.32, () => 1, '#86b0c2', i, Math.ceil(e / 2), 12);
          for (let j = 1; j <= m; j++) { const Y = y0 + (e * j) / m - 0.05; k.box(X, Y, z - 0.14, w + 0.06, 0.05, 0.78, WHITE, i); k.rounded(X, Y, z + 0.16, j % 6 ? 0.06 : 0.14, w * 0.43, 0.37, () => 1, j % 6 ? WHITE : '#dfe7e8', i, 1, 12); } k.box(X, y0, z - 0.14, w * 0.2, e, 0.8, '#dcd3c0', i);
          k.box(X, t, z - 0.14, w * 0.62, 0.26, 0.5, '#c9d6da', i); lit(k, X, t + 0.26, z - 0.14, w * 0.66, 0.05, 0.54, '#e6f2f4', i); for (const s of [-0.48, 0.2]) { const A = (v) => [X + (v - 0.5) * w * 0.96, t + Math.sin((v * Math.PI) / 1.6) * 0.57, z + s]; for (let j = 0; j < 6; j++) k.beam(A(j / 6), A((j + 1) / 6), 0.06, WHITE, i); k.box(X + w * 0.48, t, z + s, 0.05, 0.53, 0.05, WHITE, i); }
          if (q) for (const v of [-0.34, 0.3]) k.greenTree(X - st / 2, y + 0.3, z + v, 0.5); }
      },
    ],
    cocoon: [
      (k, x, y, z, W, h, i) => {                            // 100+: an office tower held by a white steel frame with great crosses, a planted floor between them and a lit crown
        const c = Math.max(1, Math.round(W / 2)), w = W / c; podium(k, x, y, z, W, 0.7, '#d5d9d6', i, '#d9e6ea');
        for (let q = 0; q < c; q++) { const X = x - W / 2 + w * (q + 0.5), a = w / 2 - 0.07, H = h * [1, 0.8, 0.9][q % 3] - 1.3, y0 = y + 0.7, n = Math.max(2, Math.round(H / (a > 0.7 ? 2 : 1.6))), s = H / n, r = (j) => 1 - 0.26 * (j / n) ** 2, R = (j, Y = y0 + j * s) => SQ.map(([u, v]) => [X + u * a * r(j), Y, z + v * 0.48 * r(j)]), T = R(n), top = R(n, y0 + H + 0.6), f = r(n);
          for (let j = 0; j < n; j++) { const A = R(j), B = R(j + 1); for (let m = 0; m < 4; m++) { const v = (m + 1) % 4; k.wall(A[m], A[v], B[v], B[m], m % 2 ? '#86aebf' : '#9cc0ce', i, [0, 0, Math.max(2, Math.round((m % 2 ? 0.5 : a) * r(j) * 5.9) * 2) / 16, (Math.round(s / 0.42) * 2) / 16]); for (const [p, o, t] of [[A[m], B[v], 0.055], [A[v], B[m], 0.055], [A[m], A[v], 0.07], [A[m], B[m], 0.09]]) k.beam(p, o, t, WHITE, i); }
            if (j) { k.box(X, y0 + j * s, z, a * 2 * r(j) + 0.03, 0.2, 0.96 * r(j) + 0.03, '#5f8d93', i); k.box(X, y0 + j * s, z, a * 2 * r(j) + 0.06, 0.08, 0.96 * r(j) + 0.06, '#6fa24e', i); } }
          k.box(X, T[0][1], z, a * 2 * f, 0.06, 0.96 * f, '#c9d3d7', i); lit(k, X, T[0][1] + 0.06, z, a * 1.4 * f, 0.36, 0.62 * f, '#d8ecf0', i); for (let m = 0; m < 4; m++) { k.beam(T[m], top[m], 0.08, WHITE, i); k.beam(top[m], top[(m + 1) % 4], 0.07, WHITE, i); } k.beacon(...top[1]); }
      },
    ],
    garden: [
      (k, x, y, z, W, h, i) => {                            // a rose garden under a plane tree
        k.lawn(x, y, z, 1.06, 1.06, i); for (const s of [-1, 1]) roses(k, x + s * 0.33, y, z + 0.2, 0.3, 0.5, 14, i); path(k, x, y, z + 0.1, 0.2, 0.86, i, '#d7c7ae'); k.bench(x, y + 0.01, z - 0.12, i); plane(k, x - 0.28, y, z - 0.33, 1.25); k.greenTree(x + 0.34, y, z - 0.36, 0.7);
      },
    ],
    pond: [
      (k, x, y, z, W, h, i) => {                            // a neighbourhood sports corner: blue court, red running path, plane trees
        k.lawn(x, y, z, 1.1, 1.1, i); path(k, x + 0.06, y, z + 0.08, 0.94, 0.86, i, '#c9705c'); court(k, x + 0.06, y + 0.02, z + 0.08, 0.76, 0.68, '#3f86b8', i); for (const s of [-1, 1]) k.box(x + 0.06 + s * 0.27, y + 0.046, z + 0.08, 0.16, 0.005, 0.2, '#5aa2cf', i);
        for (const [a, b, s] of [[-0.42, -0.44, 1.3], [-0.05, -0.46, 1.1], [0.36, -0.45, 1.35], [-0.47, 0.05, 0.8]]) plane(k, x + a, y, z + b, s); k.bench(x + 0.1, y, z + 0.49, i);
      },
    ],
    tree: [(k, x, y, z, W, h, i) => { k.lawn(x, y, z, 1.02, 1.02, i); street(k, x - 0.06, y, z - 0.06, 0.36, 1.3 + k.rnd() * 0.2, i); k.bench(x + 0.2, y, z + 0.34, i); }],   // an old plane tree with its pale bark, and a bench
    meadow: [
      (k, x, y, z, W, h, i) => {                            // the square of the neighbourhood: paving for the evening dance, stone tables for chess, tai chi lawn and plane trees
        const n = Math.round((W + 0.14) / 1.2); k.lawn(x, y, z, W + 0.06, 1.1, i); path(k, x, y, z + 0.06, W - 0.3, 0.52, i, '#d3d6d2'); for (let q = 0; q < n * 3; q++) k.box(x - W / 2 + 0.3 + (q * (W - 0.6)) / (n * 3 - 1), y + 0.025, z + 0.06, 0.13, 0.004, 0.46, q % 2 ? '#b98c80' : '#aab7bb', i);
        for (let q = 0; q < n; q++) { const X = x - W / 2 + (W * (q + 0.5)) / n; street(k, X - 0.25, y, z - 0.38, 0.26, 1.1 + k.rnd() * 0.2, i); magnolia(k, X + 0.3, y, z - 0.38, 0.75, i); roses(k, X, y, z + 0.44, 0.6, 0.12, 9, i); if (q % 2) k.bench(X, y + 0.02, z - 0.12, i); else stools(k, X + 0.1, y + 0.03, z + 0.06, i, '#c4c9c6', '#aeb5b2'); }
      },
    ],
    corner: [
      (k, x, y, z) => { k.lawn(x, y, z, 1.2, 1.2); path(k, x, y, z + 0.06, 0.9, 0.64); stall(k, x - 0.12, y + 0.02, z - 0.06, k.pick(['#2f7fb8', '#3f9a72', '#c8433a']), undefined, 0.52, ['#e9d9b4', '#f6f2e6', '#e9d9b4']); for (const q of [0, 1]) lathe(k, x - 0.28 + q * 0.32, y + 0.22, z - 0.04, [[0.07, 0], [0.07, 0.09], [0, 0.11]], '#c9a26a', undefined, 8); for (const q of [-0.2, 0.22]) stools(k, x + q, y + 0.02, z + 0.24); street(k, x + 0.42, y, z - 0.38, 0.26, 1.15); },   // a breakfast stall with bamboo steamers
      null, null,
      (k, x, y, z) => { k.lawn(x, y, z, 1.2, 1.2); bamboo(k, x - 0.2, y, z - 0.3, 0.6, 0.2, 7, 0.8); rock(k, x + 0.28, y, z - 0.1, 0.6); roses(k, x + 0.1, y, z + 0.3, 0.6, 0.18, 9); },
      null,
    ],
  },
  kerb: {                                                  // plane trees with pale trunks over every street, old lamps with two globes, rows of shared bicycles
    light: '#ffedcd', skip: [],
    lamp(k, x, y, z) { k.box(x, y, z, 0.07, 0.12, 0.07, '#3d4a50'); k.box(x, y, z, 0.03, 0.92, 0.03, '#3d4a50'); k.box(x, y + 0.86, z, 0.26, 0.025, 0.025, '#3d4a50'); for (const q of [-0.12, 0.12]) lit(k, x + q, y + 0.885, z, 0.085, 0.09, 0.085, '#fff4d9'); },
    tree: (k, x, y, z, s = 1) => street(k, x, y, z, 0.23 * s, (1.02 + k.rnd() * 0.18) * s),
    side(k, x, y, a, b, m) { const Z = a + (b - a) * (m % 2 ? 0.26 : 0.72); for (let q = -3; q <= 3; q++) { const V = Z + q * 0.11, c = m % 3 ? '#4fb0dc' : '#f0c431'; for (const e of [-0.055, 0.055]) k.box(x + e, y + 0.01, V, 0.07, 0.07, 0.014, '#3a454d'); k.beam([x - 0.05, y + 0.06, V], [x + 0.05, y + 0.13, V], 0.02, c); k.box(x + 0.06, y + 0.12, V, 0.03, 0.05, 0.06, c); } hedge(k, x, y, a + (b - a) * (m % 2 ? 0.74 : 0.24), 0.12, 0.7); },
  },
  tells: {     // what each model and its other versions are, for the person who walks past
    tree: ['White magnolia', 'An old plane tree with its pale bark|And a bench'],
    meadow: ['The riverside greenway with a running path|Silver grass, magnolias and a pond', 'The square of the neighbourhood|Paving for the evening dance, stone tables for chess, tai chi lawn and plane trees'],
    house: ['Lane house|Shikumen: a brick lane house behind a wall with a stone gate and black doors', 'Garden villa of the old French quarter|Cream walls, steep red roof with a cross gable, a hedge', 'New lane houses of the 1930s|A pair with rounded balconies and small front gardens'],
    garden: ['A corner of a Jiangnan garden|White wall, moon gate, lake stones, bamboo', 'A rose garden under a plane tree'],
    shop: ['Street with shops|Brick houses above shops, tall shutters, an awning, a plane tree at the kerb', 'Workers\' village walk-up|Pastel walls, glazed balconies, washing on poles in front of the windows', 'Streamlined corner house of the 1930s|Round front, white bands, a tall fin with a sign'],
    pond: ['A lotus pond with a bridge of right angles and a six-sided pavilion', 'A neighbourhood sports corner|Blue court, red running path, plane trees'],
    office: ['Apartment tower|Flats around the year 2000: cross plan, bay windows with ledges, stone foot, an arched crown', 'Art deco flats|Brown brick, pale ribs, shoulders that step back to a crown', 'Office slab|Blue glass between two stone walls, white fins, a planted roof'],
    round: ['Round hotel|Round hotel towers with fins under a turning restaurant', 'An office tower with a slanted top|Cut off at an angle, with an open lattice'],
    twin: ['Mall with two towers|Two office towers on a shopping mall, glass crowns that curve up toward each other', 'Riverside flats|Glass towers with round balconies like the bow of a ship, a garden between them'],
    cocoon: ['Lantern tower|Stone and glass tower with a bowed front, shoulders, and a tall glass lantern that glows at night', 'An office tower held by a white steel frame with great crosses|A planted floor between them and a lit crown'],
    sky: ['Sky garden tower|A soft-cornered glass tower in five stacked parts, trees in the gaps between them, two tall blades at the top'],
  },
  secrets: [   // stories about the city, for the person who walks there
    { kind: 'gem', sign: 'The Bund', title: '52 houses in a row', text: '52 grand buildings stand along the river, no two in the same style. The clock of the Customs House was made in England, after Big Ben. The word bund came from India and means embankment.', link: 'https://en.wikipedia.org/wiki/The_Bund' },
    { kind: 'shop', sign: 'Xiaolongbao', title: 'How does the soup get in?', text: 'Cooks wrap cold, solid broth into the dumpling with the meat. In the steam it melts into soup. The Shanghai kind comes from Nanxiang, once a village outside the city. Bite carefully!', link: 'https://en.wikipedia.org/wiki/Xiaolongbao' },
    { kind: 'plaque', sign: 'Shikumen', title: 'Houses with stone gates', text: 'From the 1860s on, Shanghai built houses with a stone gate that mixed Chinese courtyards with rows of houses like in Europe. At one time more than half of the city lived in them.', link: 'https://en.wikipedia.org/wiki/Shikumen' },
    { kind: 'gem', sign: 'Maglev', title: 'The train that floats', text: 'The train to Pudong airport does not touch its track: magnets carry it. It was the first fast one of its kind for everyday travel, and it covers 30 kilometres in about eight minutes.', link: 'https://en.wikipedia.org/wiki/Shanghai_maglev_train' },
    { kind: 'plaque', sign: 'Hongkou', title: 'A door that stayed open', text: 'When few countries let Jewish refugees in, people could land in Shanghai without a visa. About 20,000 of them lived through the war in the poor quarter of Hongkou.', link: 'https://en.wikipedia.org/wiki/Shanghai_Ghetto' },
    { kind: 'plaque', sign: 'Yu Garden', title: 'A present for a father', text: 'Pan Yunduan began this garden in 1559 so that his father could enjoy his old age. It was finished only in 1577. Look for the walls with a dragon on top.', link: 'https://en.wikipedia.org/wiki/Yu_Garden' },
    { kind: 'gem', sign: 'Shanghai Tower', title: 'A twist against the wind', text: 'Shanghai Tower is the tallest building in China, at 632 metres. It turns by 120 degrees on its way up, which takes away about a quarter of the force of the wind.', link: 'https://en.wikipedia.org/wiki/Shanghai_Tower' },
    { kind: 'lantern', sign: 'Qipao', title: 'The dress of Shanghai', text: 'The qipao grew out of the long robes of the Manchu. In the 1920s the women of Shanghai made it modern, and then all of China wanted one.', link: 'https://en.wikipedia.org/wiki/Cheongsam' },
    { kind: 'plaque', sign: 'On the sea', title: 'From fishing to the world', text: 'Shanghai means on the sea. It was once a town of fishermen and traders. Today its container port is the busiest in the world.', link: 'https://en.wikipedia.org/wiki/Shanghai' },
    { kind: 'gem', sign: 'Lu Xun', title: 'The doctor who chose words', text: 'Lu Xun gave up his studies of medicine, because he thought that writing could help his country more. He lived in Shanghai from 1927 until he died in 1936.', link: 'https://en.wikipedia.org/wiki/Lu_Xun' },
    { kind: 'lantern', sign: 'Longhua', title: 'Peach blossom and an old bell', text: 'Longhua Temple goes back to the year 242. Its fair takes place when the peach trees are in flower. On New Year\'s Eve people come to hear the bell from 1382.', link: 'https://en.wikipedia.org/wiki/Longhua_Temple' },
    { kind: 'lantern', sign: 'The Paramount', title: 'Shanghai dances', text: 'The Paramount opened in 1933 as the largest and most famous ballroom of the city, in the best Art Deco style.', link: 'https://en.wikipedia.org/wiki/Paramount_(Shanghai)' },
  ],
  places: [
    { name: 'Oriental Pearl Tower', is: 'TV tower from the 1990s, 468 metres, with great balls like pearls', at: [49.8, 22.4, -17] }, { name: 'Shanghai Tower', is: 'The tallest building in China, 632 metres, it turns on its way up', at: [61, 26.3, -21.5] }, { name: 'Jin Mao Tower', is: 'Like a pagoda, with 88 floors, because eight brings luck', at: [55, 15.9, -14.6] },
    { name: 'The Bund', is: '52 grand buildings along the river, no two in the same style', at: [27.5, 10.1, 0.6] }, { name: 'Yu Garden', is: 'A garden from the 16th century, made by a son for his father', at: [-8, 3.7, 27.3] }, { name: 'Wukang Mansion', is: 'A house from 1924 like the bow of a ship, by László Hudec', at: [-27.9, 5.2, 3.6] }, { name: 'Longhua Temple', is: 'Temple that goes back to the year 242, its bell rings in the new year', at: [-27.8, 9.1, -8.2] },
  ],

  block: { size: [-37, 64, -38, 37], land: ['left', 'front'] },
  landmarks(k) {
    const { THREE, add, slab, box, block, beam, beacon, solid, wall, glow, rnd, pick, parkMat, landMat, onMode, scene, sail, inside } = k, lake = k.water(new THREE.MeshBasicMaterial(), { scale: 2.4 }), paving = new THREE.MeshLambertMaterial({ color: '#cfd3cf' }); onMode((mode, c) => lake.color.set(c.lake));
    // warm floodlights on the old stone buildings in the evening, as on the real Bund
    const lamps = [[33, 2.5, 9, 15], [33, 3, -1, 15], [33, 3, -10, 13], [-9, 3.5, 32, 14], [-24, 4, 14, 12]].map(([x, y, z, r]) => { const o = new THREE.PointLight('#ffbe78', 0, r, 1); o.position.set(x, y, z); scene.add(o); return o; }); onMode((mode) => lamps.forEach((o) => (o.intensity = mode === 'night' ? 12 : 0)));

    // the land around the rivers: Hongkou behind Suzhou Creek, Huangpu Park at its mouth, Lujiazui on the right
    add(slab(100, 40, 5, 1.17), parkMat, -9, -1.2, -45); add(slab(9.5, 14, 3, 1.15), parkMat, 33.5, -1.2, -11.6); add(slab(60, 90, 8, 1.15), parkMat, 75, -1.2, 19); add(slab(58, 88, 7, 0.03), landMat, 75.4, -0.06, 19.4); add(slab(17, 26, 5, 0.03), parkMat, 55.5, -0.04, -12); add(slab(15, 28, 5, 0.03), parkMat, 55, -0.04, 20);

    // Oriental Pearl Tower, 468 m: three slanting legs, three columns, two great spheres, five small ones, the space module and the antenna
    { const X = 49.8, Z = -17, s = 0.0475, Y0 = -0.03, P = ['#c2477c', '#d9709b', '#a93a6c', '#e3a0ba', '#c95a8a'], C = '#d5dadd', Y = (m) => Y0 + m * s, at = (a, r, y) => [X + Math.cos(a) * r, y, Z + Math.sin(a) * r];
      band(k, X, Z, Y0, Y0 + 0.35, 3.7, 3.7, '#c3cacd', '#b5bdc1', 32); band(k, X, Z, Y0 + 0.35, Y0 + 0.35, 3.7, 0, '#dde2e2', 0, 32); band(k, X, Z, Y0 + 0.35, Y0 + 0.95, 1.7, 1.45, '#a9cbd8', '#c2dbe3', 24, -1, glow);
      for (let n = 0; n < 3; n++) { const a = (n * TAU) / 3 + 0.5, b = a + TAU / 6, [cx, , cz] = at(a, 0.42, 0); band(k, cx, cz, Y0, Y(287), 0.25, 0.25, C, '#c6cdd1', 12); beam(at(b, 3.05, Y0 + 0.3), at(b, 0.5, Y(100)), 0.36, C); const f = at(b, 3.05, Y0 + 0.75); ball(k, ...f, 0.4, P, 14, 8); }
      const ringed = (m, r) => { ball(k, X, Y(m), Z, r, P, 30, 16); for (const [t, w] of [[-0.12, 0.1], [0.14, 0.1]]) { const q = Math.sqrt(1 - t * t) * r + 0.03; band(k, X, Z, Y(m) + t * r - 0.05, Y(m) + t * r + 0.05, q, q, '#eef2f4', '#dfe6ea', 30); } };
      ringed(93, 1.5); ringed(272, 1.32); for (let n = 0; n < 5; n++) ball(k, X, Y(136 + n * 24), Z, 0.6, P, 16, 10);
      band(k, X, Z, Y(293), Y(334), 0.42, 0.3, C, '#c0c8cc', 16); band(k, X, Z, Y(306), Y(309), 0.62, 0.62, '#eef2f4', 0, 16); ball(k, X, Y(342), Z, 0.44, P, 18, 10);
      for (const [a, b, r] of [[350, 372, 0.17], [372, 410, 0.12], [410, 440, 0.08], [440, 468, 0.04]]) band(k, X, Z, Y(a), Y(b), r, r * 0.9, '#e4e8ea', '#cfd6da', 8); beacon(X, Y(470), Z); }

    // Shanghai Tower, 632 m: a rounded triangle with one notch that turns 120 degrees on its way up and shrinks to 55 percent
    { const X = 61, Z = -21.5, H = 26, Y0 = -0.03, N = 45, R = 54, cut = 0.95, r = (n) => { const a = (n / N) * TAU, e = Math.min(Math.abs(n - 3), Math.abs(n - 3 - N)); return 1.86 * (1 + 0.09 * Math.cos(3 * a)) * (e < 1 ? 0.88 : 1); };
      const at = (n, t, e = 1) => { const m = ((n % N) + N) % N, a = (m / N) * TAU - t * 2.0944 + 1.2, q = r(m) * (1 - 0.45 * t ** 0.9) * e; return [X + Math.cos(a) * q, Y0 + H * t, Z + Math.sin(a) * q]; }, tip = (n) => cut + 0.05 * (1 - ((((n - 3) % N) + N) % N) / N);
      for (let j = 0; j < R; j++) { const t = (j / R) * cut, u = ((j + 1) / R) * cut, belt = j % 6 === 5; for (let n = 0; n < N; n++) { const c = n === 2 || n === 3 ? '#6f93a6' : n % 3 ? '#a9cbd9' : '#bcd8e2'; belt ? solid(at(n + 1, t), at(n, t), at(n, u), at(n + 1, u), '#d9e6ea', -1) : wall(at(n + 1, t), at(n, t), at(n, u), at(n + 1, u), c, -1, [n / 16, (j * 2) / 16, (n + 1) / 16, (j * 2 + 2) / 16]); } }
      for (let n = 0; n < N; n++) { const A = (m, e) => { const p = at(m, cut + 0.02, e); return [p[0], Y0 + H * (m === n + 1 && n === 2 ? cut : tip(m)), p[2]]; }; glow(at(n + 1, cut), at(n, cut), A(n, 1), A(n + 1, 1), n % 2 ? '#d5e9ef' : '#bfdbe5', -1); solid(at(n + 1, cut), at(n, cut), [X, Y0 + H * cut, Z], [X, Y0 + H * cut, Z], '#7f99a6', -1); }
      for (const n of [2, 4]) for (let j = 0; j < R; j++) beam(at(n, (j / R) * cut, 1.01), at(n, ((j + 1) / R) * cut, 1.01), 0.07, '#eef4f6'); box(X, Y0, Z, 4.6, 0.25, 4.4, '#cdd2d2'); beacon(X, Y0 + H + 0.2, Z); }

    // Shanghai World Financial Center, 492 m: a square prism cut by two curves down to a thin blade, with the opening at the top
    { const X = 59.2, Z = -15.6, H = 20.4, Y0 = -0.03, D = 1.8, U = [0.93, -0.37], P = (u, v, t) => [X + U[0] * u - U[1] * v, Y0 + H * t, Z + U[1] * u + U[0] * v], c = (t) => D * (1 - 0.86 * t ** 1.5), hex = (t) => { const q = c(t), e = D - q; return [[D, 0], [e, q], [-e, q], [-D, 0], [-e, -q], [e, -q]]; }, R = 26, lo = 0.885, hi = 0.957;
      for (let j = 0; j < R; j++) { const t = (j / R) * lo, u = ((j + 1) / R) * lo, a = hex(t), b = hex(u); for (let n = 0; n < 6; n++) { const m = (n + 1) % 6, w = Math.hypot(a[n][0] - a[m][0], a[n][1] - a[m][1]), q = Math.max(1, Math.round(w / 0.19)); if (w < 0.01 && Math.hypot(b[n][0] - b[m][0], b[n][1] - b[m][1]) < 0.01) continue; wall(P(...a[m], t), P(...a[n], t), P(...b[n], u), P(...b[m], u), n % 3 === 1 ? '#a8c4d4' : '#8fb0c4', -1, [0, (j * 4) / 16, q / 16, (j * 4 + 4) / 16]); if (n % 3 !== 1 || t > 0.02) beam(P(...a[n], t), P(...b[n], u), 0.05, '#e6eef2'); } }
      const slot = (t) => D * (0.4 + (0.2 * (t - lo)) / (hi - lo)), T = [lo, hi, 1], F = '#8fb0c4', Q = (t, s) => { const q = c(t); return [[slot(t) * s, q], [D * s, 0], [slot(t) * s, -q]].map((p) => P(...p, t)); };
      for (const s of [-1, 1]) { const A = Q(lo, s), B = Q(hi, s); for (let n = 0; n < 3; n++) solid(A[n], A[(n + 1) % 3], B[(n + 1) % 3], B[n], n === 2 ? '#dfeaf0' : F, -1); }
      { const h0 = hex(hi), h1 = hex(1); for (let n = 0; n < 6; n++) { const m = (n + 1) % 6; solid(P(...h0[m], hi), P(...h0[n], hi), P(...h1[n], 1), P(...h1[m], 1), F, -1); } for (const [a, t] of [[h1, 1], [h0, hi], [hex(lo), lo]]) { solid(P(...a[0], t), P(...a[1], t), P(...a[2], t), P(...a[3], t), '#cfdde4', -1); solid(P(...a[3], t), P(...a[4], t), P(...a[5], t), P(...a[0], t), '#cfdde4', -1); } }
      for (const v of [-1, 1]) { const g = (t, u) => P(u, v * (c(t) + 0.02), t), e = [g(lo, -slot(lo)), g(lo, slot(lo)), g(hi, slot(hi)), g(hi, -slot(hi))]; for (let n = 0; n < 4; n++) beam(e[n], e[(n + 1) % 4], 0.09, '#f3f8fa'); } box(X, Y0, Z, 4, 0.3, 3.8, '#c9cdcc'); beacon(...P(D * 0.8, 0, 1.01)); beacon(...P(-D * 0.8, 0, 1.01)); }

    // Jin Mao Tower, 420 m: a steel pagoda whose steps grow shorter toward the top
    { const X = 55, Z = -14.6, S = '#c9cfca', F = '#e9ece6'; let y = -0.03, w = 2.45; box(X, y, Z, 3.6, 0.5, 3.4, '#b9b3a6'); const hs = [2.95, 2.45, 2.1, 1.75, 1.45, 1.15, 0.85, 0.6, 0.42, 0.3];
      hs.forEach((h, j) => { const a = w * 0.72, n = Math.max(3, 7 - (j >> 1)); block(X, y, Z, w * 0.94, h, a, S, -1); block(X, y, Z, a, h, w * 0.94, S, -1); block(X, y, Z, w * 0.83, h, w * 0.83, '#b6bfbd', -1); for (const s of [-1, 1]) for (let q = 0; q <= n; q++) { const o = (q / n - 0.5) * a; box(X + o, y, Z + s * w * 0.475, 0.045, h, 0.05, F); box(X + s * w * 0.475, y, Z + o, 0.05, h, 0.045, F); }
        const e = Math.min(0.2, h * 0.3), T = y + h; for (const [p, q] of [[w, a * 1.04], [a * 1.04, w]]) { const c = (f, Y) => SQ.map(([u, v]) => [X + (u * p * f) / 2, Y, Z + (v * q * f) / 2]), A = c(0.96, T - e), B = c(1.05, T); for (let n = 0; n < 4; n++) glow(A[n], A[(n + 1) % 4], B[(n + 1) % 4], B[n], '#e6e2cf', -1); solid(...B, '#aeb6b2', -1); }
        y = T; w *= [0.955, 0.95, 0.94, 0.93, 0.91, 0.87, 0.8, 0.74, 0.66, 1][j]; });
      for (let n = 0; n < 4; n++) { const a = (n + 0.5) * (TAU / 4); beam([X + Math.cos(a) * 0.42, y - 0.3, Z + Math.sin(a) * 0.42], [X, y + 0.9, Z], 0.08, F); } box(X, y, Z, 0.12, 1.7, 0.12, F); beacon(X, y + 1.8, Z); }

    // other glass towers of Lujiazui, kept lower than the four famous ones
    for (const [x, z, w, h, d, c, t] of [[62, -8, 1.9, 5.4, 1.8, '#9fbccb', 0], [57.4, -7.6, 1.8, 3.8, 1.8, '#c3d0d3', 1], [52.6, -6.6, 2.2, 2.8, 1.6, '#8fb3bd', 2], [61.8, -2.2, 1.8, 4, 2, '#b7c9d1', 1], [57, -1.8, 1.8, 3.2, 1.8, '#a5bfc6', 0], [62, 4.4, 1.8, 3, 1.8, '#d5dad6', 2], [56, -22.6, 1.8, 5.4, 1.5, '#b3c8cf', 1]]) { block(x, -0.03, z, w, h, d, c, -1); ribs(k, x, 0, z, w, h, d, 5, 4, 0.05, WHITE); box(x, 0, z, w + 0.6, 0.5, d + 0.6, '#d5d9d6'); if (t === 0) { block(x, h, z, w * 0.66, 0.9, d * 0.66, c, -1); box(x, h + 0.9, z, 0.08, 0.9, 0.08, WHITE); } if (t === 1) { const p = (a, b, e = 0) => [x + (a * w) / 2, h + e, z + (b * d) / 2], F = p(1, 1), G = p(-1, 1), A = p(1, -1, 1.2), B = p(-1, -1, 1.2); solid(G, F, A, B, '#c5dde5', -1); solid(F, p(1, -1), A, A, c, -1); solid(p(-1, -1), G, B, B, c, -1); solid(p(1, -1), p(-1, -1), B, A, c, -1); } if (t === 2) box(x, h, z, w * 0.8, 0.1, d * 0.8, '#6fa24e'); }

    // The Bund. Its fronts look east over the river: FX is the front line, u runs along the street, o stands out from it
    const FX = 29, D = 4.6, B = (Z) => { const f = (u, y, w, h, o, d, c) => box(FX + o - d / 2, y, Z - u, d, h, w, c); f.x = FX - D / 2; f.z = Z; return f; };
    const bank = (Z, w, h, c, n, m) => { const f = B(Z); f(0, 0, w, h, 0, D, c); f(0, 0, w + 0.06, h * 0.2, 0.05, D + 0.1, '#c9c1ae'); panes(k, f.x, 0.1, Z, D, h - 0.3, w, 7, m, n, GLASS); for (const v of [0.2, 0.8]) f(0, h * v, w + 0.12, 0.09, 0.09, D + 0.18, CREAM); f(0, h, w + 0.16, 0.14, 0.11, D + 0.22, CREAM); return f; };
    const post = (f, u, y, h, r, o, c = '#efe9db') => { band(k, FX + o, f.z - u, y, y + h, r, r * 0.86, c, '#ddd5c4', 10); f(u, y + h, r * 2.9, 0.09, o + r * 1.45, r * 2.9, c); f(u, y, r * 2.7, 0.08, o + r * 1.35, r * 2.7, c); };
    // HSBC Building: low and wide, six columns, a pediment, and the dome on its drum
    { const Z = 7.4, f = bank(Z, 8, 3.5, STONE, 13, 5); f(0, 0, 3.4, 3.9, 0.22, 2.4, PALE); for (const u of [-1, 0, 1]) { f(u, 0, 0.62, 0.72, 0.24, 0.2, '#3d464a'); f(u, 0.72, 0.34, 0.14, 0.24, 0.2, '#3d464a'); } f(0, 1.05, 3.5, 0.12, 0.5, 0.6, CREAM);
      for (const u of [-1.4, -1.06, -0.36, 0.36, 1.06, 1.4]) post(f, u, 1.17, 1.75, 0.12, 0.38); for (const u of [-0.71, 0, 0.71]) f(u, 1.3, 0.36, 1.4, 0.235, 0.1, GLASS); f(0, 3.0, 3.6, 0.26, 0.56, 0.8, CREAM);
      const p = (u, y, o) => [FX + o, y, Z - u]; f(0, 3.9, 3.5, 0.1, 0.3, 2.6, CREAM); solid(p(-1.75, 4, 0.3), p(1.75, 4, 0.3), p(0, 4.62, 0.3), p(0, 4.62, 0.3), '#e8e2d3', -1); for (const s of [-1, 1]) solid(p(s * 1.75, 4, 0.34), p(s * 1.75, 4, -1.6), p(0, 4.64, -1.6), p(0, 4.64, 0.34), '#c9c4b6', -1);
      const x = FX - 1.7; band(k, x, Z, 3.5, 4.75, 1.32, 1.32, PALE, '#d6cfbd', 24); for (let n = 0; n < 12; n++) { const a = (n / 12) * TAU; beam([x + Math.cos(a) * 1.4, 4.0, Z + Math.sin(a) * 1.4], [x + Math.cos(a) * 1.4, 4.7, Z + Math.sin(a) * 1.4], 0.13, '#f1ece0'); } band(k, x, Z, 4.72, 4.88, 1.5, 1.5, CREAM, 0, 24); band(k, x, Z, 4.88, 4.88, 1.5, 1, CREAM, 0, 24);
      for (let j = 0; j < 7; j++) { const q = (e) => [Math.cos((e / 7) * 1.42) * 1.28, 4.88 + Math.sin((e / 7) * 1.42) * 1.25], [a, y0] = q(j), [b, y1] = q(j + 1); band(k, x, Z, y0, y1, a, b, '#cfc9ba', '#bfb9aa', 24); } band(k, x, Z, 6.1, 6.4, 0.24, 0.2, '#e8e2d3', '#c9c3b4', 10); band(k, x, Z, 6.4, 6.62, 0.27, 0.02, '#a9a495', 0, 10); }
    // Customs House: columns at the door, eight storeys, and the clock tower stepping up to 90 m
    { const Z = 0.6, f = bank(Z, 4.7, 5, '#d5cfc0', 7, 8); for (const u of [-1.05, -0.35, 0.35, 1.05]) post(f, u, 0, 0.95, 0.13, 0.3); f(0, 1.04, 2.9, 0.22, 0.52, 0.6, CREAM); for (const u of [-2.1, -1.4, -0.7, 0, 0.7, 1.4, 2.1]) f(u, 1.3, 0.13, 2.7, 0.12, 0.14, '#eae4d6');
      const x = FX - 1.45; const part = (y, w, h, c) => { box(x, y, Z, w, h, w, c); box(x, y + h, Z, w + 0.14, 0.1, w + 0.14, CREAM); }; part(5, 2.7, 0.9, '#d9d3c4'); part(6, 2.1, 0.6, '#ddd7c8'); part(6.7, 1.75, 1.45, PALE); part(8.25, 1.3, 0.35, '#d9d3c4'); part(8.7, 0.8, 0.32, '#ddd7c8'); box(x, 9.1, Z, 0.07, 0.8, 0.07, '#d5dadd');
      panes(k, x, 5.1, Z, 2.7, 0.7, 2.7, 5, 1, 5, GLASS); panes(k, x, 6.05, Z, 2.1, 0.5, 2.1, 5, 1, 5, GLASS); for (const [a, b] of SQ) box(x + a * 0.8, 6.7, Z + b * 0.8, 0.24, 1.75, 0.24, '#eae4d6');
      for (let s = 0; s < 4; s++) { const a = (s * TAU) / 4, c = Math.round(Math.cos(a)), q = Math.round(Math.sin(a)), P = (u, v, o) => [x + c * (0.875 + o) - q * u, 7.45 + v, Z + q * (0.875 + o) + c * u]; for (let n = 0; n < 24; n++) { const e = (m, r, o) => P(Math.sin((m / 24) * TAU) * r, Math.cos((m / 24) * TAU) * r, o); glow(e(n, 0.56, 0.02), e(n + 1, 0.56, 0.02), P(0, 0, 0.02), P(0, 0, 0.02), '#fbf6e4', -1); solid(e(n, 0.56, 0.03), e(n + 1, 0.56, 0.03), e(n + 1, 0.63, 0.03), e(n, 0.63, 0.03), '#4d5459', -1); if (n % 2 === 0) beam(e(n, 0.45, 0.03), e(n, 0.52, 0.03), 0.035, '#30383d'); } beam(P(0, 0, 0.05), P(0, 0.42, 0.05), 0.045, '#262d31'); beam(P(0, 0, 0.05), P(-0.24, 0.14, 0.05), 0.06, '#262d31'); } }
    // Peace Hotel: a narrow front, long upright lines and the steep green copper pyramid
    { const Z = -9.6, f = bank(Z, 3.7, 4.8, '#c9c2b0', 5, 9); for (let j = 0; j < 6; j++) f(-1.75 + j * 0.7, 0.95, 0.13, 3.95, 0.07, 0.1, '#e8e2d2'); const x = FX - 1.6; box(x, 4.8, Z, 2.9, 0.65, 2.9, '#cfc8b6'); panes(k, x, 4.85, Z, 2.9, 0.55, 2.9, 5, 1, 5, GLASS); ribs(k, x, 4.8, Z, 2.9, 0.85, 2.9, 5, 5, 0.12, '#e8e2d2'); box(x, 5.45, Z, 2.4, 0.35, 2.4, '#d6cfbd');
      const q = (w, y) => SQ.map(([a, b]) => [x + (a * w) / 2, y, Z + (b * w) / 2]), H = [[2.3, 5.8], [0.5, 7.55], [0.5, 7.7], [0.1, 8.05]]; for (let j = 0; j < 3; j++) { const a = q(...H[j]), b = q(...H[j + 1]); for (let n = 0; n < 4; n++) solid(a[n], a[(n + 1) % 4], b[(n + 1) % 4], b[n], n % 2 ? COPPER : '#5aa58e', -1); } for (let n = 0; n < 4; n++) { const a = q(2.32, 5.8), b = q(0.52, 7.55); beam(a[n], b[n], 0.07, '#7fc0aa'); for (const t of [0.33, 0.66]) beam(lerp(a[n], a[(n + 1) % 4], t), lerp(b[n], b[(n + 1) % 4], t), 0.035, '#3f8570'); } box(x, 8, Z, 0.05, 0.6, 0.05, '#d5dadd'); }
    // their neighbours: a white and red brick hotel, plain stone banks, one with a small corner turret
    { const f = bank(-6.2, 2.7, 3, '#efe9dc', 5, 5); for (let j = 1; j < 5; j++) { const y = 0.1 + j * 0.54; f(0, y, 2.74, 0.1, 0.02, D + 0.04, '#b05a44'); } for (const u of [-0.95, 0.95]) f(u, 3.1, 0.5, 0.45, 0, 0.5, '#b05a44'); bank(-3.3, 2.7, 3.7, '#cfc9ba', 4, 6); bank(-13.2, 2.9, 5.4, '#c4c6bf', 5, 9); tier(k, FX - D / 2, 5.5, -13.2, 4, [D + 0.7, 3.6], [D * 0.5, 0.5], 0.75, 0.12, '#4c7f86');
      const g = bank(13.4, 3.4, 3.6, '#d9d2c1', 5, 6), x = FX - 0.7, z = 14.3; band(k, x, z, 3.7, 4.6, 0.55, 0.55, PALE, '#c9c2b0', 12); band(k, x, z, 4.6, 5.15, 0.66, 0.06, '#8e9791', '#7f8984', 12); g(0.4, 3.7, 1.8, 0.3, -0.6, 2.6, '#cfc8b6'); }
    // the promenade over the water: a raised walk, rail, lamps, trees and two landing stages
    { const x = 31.55; box(x, -0.4, 10, 1.7, 0.75, 45, '#c5c9c6'); box(x, 0.35, 10, 1.72, 0.05, 45.04, '#dfe2de'); box(x + 0.8, 0.4, 10, 0.06, 0.2, 45, '#eef0ec'); box(30.3, 0.01, 10, 0.75, 0.03, 45, '#6a7076'); for (let z = -11; z < 32; z += 2.4) { box(x + 0.5, 0.4, z, 0.06, 0.8, 0.06, '#3d4a50'); for (const s of [-1, 1]) { lit(k, x + 0.5 + s * 0.15, 1.16, z, 0.14, 0.13, 0.14, '#fff0c8', -1); } roses(k, x - 0.45, 0.4, z + 1.2, 0.5, 1.1, 6); }
      for (const z of [4, 21]) { beam([32.3, 0.3, z], [34, -0.85, z], 0.3, '#dfe5e6'); box(34.4, -1.2, z, 1.2, 0.3, 4.4, '#8c989d'); box(34.4, -0.9, z, 0.9, 0.55, 2.6, '#eef1f0'); box(34.4, -0.35, z, 1.2, 0.08, 3.2, '#2f6f9f'); } }

    // Waibaidu Bridge over Suzhou Creek: two camelback spans of silver-grey steel
    { const X = 35.2, z0 = -17.4, L = 4.7, S = '#b7c1c7', n = 8, y = 0.2, top = (u) => 0.62 + 1.15 * Math.sin(Math.PI * Math.min(1, Math.max(0, u))) ** 0.75; box(X, y - 0.22, z0 - L, 2.5, 0.2, L * 2 + 1.6, '#8d989e'); box(X, y - 0.02, z0 - L, 1.7, 0.03, L * 2 + 1.6, '#5f686e');
      for (const s of [-1, 1]) { const x = X + s * 0.95; for (let m = 0; m < 2; m++) for (let j = 0; j < n; j++) { const a = j / n, b = (j + 1) / n, Z = (u) => z0 - L * (m + u), A = [x, y + (j ? top(a) : 0), Z(a)], C = [x, y + (j < n - 1 ? top(b) : 0), Z(b)]; beam(A, C, 0.15, S); beam([x, y, Z(a)], [x, y, Z(b)], 0.13, S); if (j) beam([x, y, Z(a)], A, 0.08, S); if (j && j < n - 1) beam(j < n / 2 ? A : [x, y, Z(a)], j < n / 2 ? [x, y, Z(b)] : C, 0.07, S); if (s < 0 && j > 1 && j < n - 1) beam([X - 0.95, A[1], Z(a)], [X + 0.95, A[1], Z(a)], 0.08, S); }
        box(X + s * 1.22, y, z0 - L, 0.05, 0.2, L * 2 + 1.4, '#e4e9eb'); } for (const m of [0, 1, 2]) box(X, -1.2, z0 - L * m, 2.6, 1.2, 0.7, '#c4beb0'); }
    // Broadway Mansions beside it: brown brick, wings that step down on both sides
    { const X = 35, Z = -32, c = '#94664f', t = '#cdb393'; for (const [w, h, d] of [[6.8, 3.9, 2.2], [5.2, 5.6, 2.6], [3.4, 7, 3], [1.9, 7.8, 2.4]]) { box(X, -0.03, Z, w, h, d, c); panes(k, X, 0.3, Z, w, h - 0.6, d, Math.round(w / 0.42), Math.round(h / 0.42), Math.round(d / 0.45), '#94a09f', -1, glow, 0.45, 0.5); box(X, h - 0.03, Z, w + 0.08, 0.14, d + 0.08, t); ribs(k, X, h - 0.5, Z, w, 0.62, d, Math.round(w / 0.5), 4, 0.09, t); } box(X, 0, Z, 7, 0.5, 3.2, '#b9ab93'); }

    // Yu Garden's Huxinting teahouse in its pond, with the bridge of nine turns, the market halls and a white garden wall
    { const X = -9, Z = 27.6, Y = -0.03, R = '#8c3228', G = '#59422f', red = '#a83a2c'; add(slab(23, 15.4, 2, 0.05), paving, X, Y, Z); add(slab(16.4, 11.2, 3, 0.05), lake, X + 1, Y + 0.05, Z + 0.4); const w = Y + 0.12;
      const room = (x, z, N, s, h0) => { let y = w + 0.35; for (const [r, h, e] of [[1, h0, 1.5], [0.8, h0 * 0.85, 1.34]]) { const q = s * r; if (N === 4) box(x, y, z, q * 1.25, h, q, R); else band(k, x, z, y, y + h, q / 2, q / 2, R, R, N); for (let n = 0; n < (N === 4 ? 10 : N); n++) { const t = (n / N) * TAU, [a, b] = N === 4 ? [((n % 5) / 4 - 0.5) * q * 1.27, (n < 5 ? 0.51 : -0.51) * q] : [Math.cos(t) * q * 0.52, Math.sin(t) * q * 0.52]; box(x + a, y, z + b, 0.09, h, 0.09, '#5f241d'); } if (N === 4) panes(k, x, y + h * 0.12, z, q * 1.25, h * 0.7, q, 4, 1, 3, '#e2bd7c', -1, glow, 0.7, 0.9); else band(k, x, z, y + h * 0.25, y + h * 0.8, q / 2 + 0.01, q / 2 + 0.01, '#e2bd7c', '#c99a5a', N * 2, -1, glow);
          const last = r < 1, k4 = N === 4 ? 1.22 : 1; tier(k, x, y + h - 0.04, z, N, [q * e * k4, q * e], last ? (N === 4 ? [q * 0.75, 0.08] : [0.05, 0.05]) : [q * 0.86 * k4, q * 0.86], last ? h0 * 1.0 : h0 * 0.42, s * 0.17, TILE); y += h + (last ? h0 : h0 * 0.36); } if (N === 4) { box(x, y - 0.12, z, s * 0.66, 0.12, 0.12, '#3d4449'); } else { band(k, x, z, y - 0.12, y + 0.16, 0.1, 0.03, '#3d4449', 0, 8); } };
      box(X + 1, Y, Z - 0.2, 5.6, 0.45, 2.9, '#b9b6aa'); for (const s of [-1, 1]) { box(X + 1, w + 0.33, Z - 0.2 + s * 1.4, 5.6, 0.22, 0.07, red); box(X + 1 + s * 2.78, w + 0.33, Z - 0.2, 0.07, 0.22, 2.8, red); } room(X + 1, Z - 0.3, 4, 2.2, 0.95); room(X - 0.95, Z + 0.1, 6, 1.5, 0.8); room(X + 2.95, Z + 0.1, 6, 1.5, 0.8);
      const P = [[1, 7.2], [1, 5.6], [-1.6, 5.6], [-1.6, 4.4], [1.6, 4.4], [1.6, 3.3], [-0.6, 3.3], [-0.6, 2.2], [1, 2.2], [1, 1.1]], go = (p) => { const seg = p.slice(1).map((q, n) => [Math.min(p[n][0], q[0]) - 0.27, Math.max(p[n][0], q[0]) + 0.27, Math.min(p[n][1], q[1]) - 0.27, Math.max(p[n][1], q[1]) + 0.27]); seg.forEach(([a, b, c, d], n) => { box(X + (a + b) / 2, w + 0.12 + n * 0.0015, Z + (c + d) / 2, b - a, 0.12, d - c, '#d8d6cb'); box(X + a + 0.27, Y, Z + c + 0.27, 0.3, 0.2, 0.3, '#a9a79c');
        // rail on every outer edge, open where the next piece begins and at both ends of the bridge
        const long = b - a > d - c, inn = (x, z) => seg.some(([e, f, g, h], m) => m !== n && x > e + 0.02 && x < f - 0.02 && z > g + 0.02 && z < h - 0.02); for (const [A, C, end] of [[[a, d], [b, d], !long], [[a, c], [b, c], !long], [[a, c], [a, d], long], [[b, c], [b, d], long]]) { const len = Math.hypot(C[0] - A[0], C[1] - A[1]), m = Math.max(1, Math.round(len / 0.27)); if (end && [p[0], p[p.length - 1]].some(([x, z]) => Math.hypot((A[0] + C[0]) / 2 - x, (A[1] + C[1]) / 2 - z) < 0.3)) continue;
          for (let q = 0; q < m; q++) { const f = lerp(A, C, q / m), g = lerp(A, C, (q + 1) / m), o = lerp(f, g, 0.5); if (inn(...o)) continue; for (const e of [0.27, 0.42]) beam([X + f[0], w + e + 0.06, Z + f[1]], [X + g[0], w + e + 0.06, Z + g[1]], 0.05, '#efeee6'); if (q % 2 === 0) box(X + f[0], w + 0.2, Z + f[1], 0.07, 0.34, 0.07, '#f6f5ee'); } } }); }; go(P); go([[3.7, 0], [5.4, 0], [5.4, -1.6], [7, -1.6], [7, -0.2], [9.8, -0.2]]);
      for (const [x, z, s, h] of [[X - 9.4, Z - 3.6, 2.5, 1.15], [X - 9.4, Z + 0.5, 2.1, 0.95], [X - 9.4, Z + 4.4, 2.5, 1.05]]) room(x, z, 4, s, h);
      for (let n = 0; n < 16; n++) { const t = (n - 7.5) * 1.05, y = 0.78 + 0.16 * Math.sin(n * 1.2), v = 0.78 + 0.16 * Math.sin((n + 1) * 1.2), x = X + 2 + t; box(x, Y, Z - 6.5, 1.05, Math.min(y, v), 0.16, '#f3f3ee'); beam([x - 0.53, y, Z - 6.5], [x + 0.53, v, Z - 6.5], 0.24, TILE); } for (const [a, b, s] of [[-5.6, -4.4, 2], [-4.4, -4.9, 1.5], [7.4, -4.6, 2.2], [6.3, -4.9, 1.4], [9.6, 4.6, 1.8]]) rock(k, X + a, Y + 0.05, Z + b, s, -1);
      for (let n = 0; n < 46; n++) { const a = rnd() * TAU, x = X + 1 + Math.cos(a) * (5.2 + rnd() * 2.2), z = Z + 0.4 + Math.sin(a) * (3.4 + rnd() * 1.6); if (Math.abs(x - X) < 2.5 && z > Z + 1.4) continue; if (x > X + 3.4 && Math.abs(z - Z + 0.8) < 1.3) continue; box(x, w, z, 0.42, 0.03, 0.36, pick(['#5c9f58', '#6fae5e'])); if (n % 3 === 0) box(x, w + 0.03, z, 0.15, 0.16, 0.15, '#ef9dbd'); } }

    // Wukang Mansion: a brick ship on a street corner, its rounded bow to the front, stone below and at the top
    { const X = -27.9, Z = 6.6, Y = 0, T = [[0.07, '#cfc5b0'], [0.95, '#cfc5b0'], [3.7, '#a9624a'], [4.5, '#d3c9b5']], out = [[-3.1, -5], [-3.1, -2.4]]; for (let n = 0; n <= 8; n++) { const a = Math.PI - (n / 8) * Math.PI; out.push([1.1 + Math.cos(a) * 1.05, 4.3 + Math.sin(a) * 1.05]); } out.push([3.1, -2.4], [3.1, -5]);
      const p = (n, y, e = 0) => { const [a, b] = out[n % out.length], l = Math.hypot(a, b + 1) || 1; return [X + a + (a / l) * e, y, Z + b + ((b + 1) / l) * e]; }, all = out.length, shell = (y0, y1, c, e = 0) => { for (let n = 0; n < all; n++) solid(p(n, y0, e), p(n + 1, y0, e), p(n + 1, y1, e), p(n, y1, e), c, -1); }, lid = (y, e, c) => { for (let n = 0; n < all; n++) solid(p(n, y, e), p(n + 1, y, e), [X, y, Z - 1.5], [X, y, Z - 1.5], c, -1); };
      add(slab(8.6, 12.8, 2, 0.04), paving, X + 0.2, 0, Z); let y = T[0][0]; for (const [h, c] of T.slice(1)) { shell(y, h, c); y = h; } lid(4.5, 0, '#9c8f7c'); for (const [v, e] of [[0.92, 0.2], [3.66, 0.24], [4.42, 0.12]]) { shell(v, v + 0.1, '#e9e1cf', e); lid(v + 0.1, e, '#e9e1cf'); if (v < 4) for (let n = 0; n < all; n++) beam(p(n, v + 0.3, e), p(n + 1, v + 0.3, e), 0.05, '#e9e1cf'); }
      for (let n = 0; n < all; n++) { const A = p(n, 0, 0.02), C = p(n + 1, 0, 0.02), m = Math.max(1, Math.round(Math.hypot(A[0] - C[0], A[2] - C[2]) / 0.55)); for (let q = 0; q < m; q++) for (let j = 0; j < 8; j++) { const a = lerp(A, C, (q + 0.25) / m), b = lerp(A, C, (q + 0.75) / m), v = j < 7 ? 0.14 + j * 0.545 + (j > 1 ? 0.05 : 0) : 4.02, t = v + (j ? (j < 7 ? 0.33 : 0.3) : 0.56); glow([a[0], v, a[2]], [b[0], v, b[2]], [b[0], t, b[2]], [a[0], t, a[2]], j ? '#8d9a99' : '#4c5557', -1); } } box(X, 4.5, Z - 3, 1.6, 0.5, 1.4, '#a9624a'); box(X + 1, 4.5, Z + 1.4, 0.7, 0.35, 0.7, '#cfc5b0'); }

    // Longhua Pagoda: seven storeys on eight sides, wooden galleries and upturned eaves
    { const X = -27.8, Z = -8.2; add(slab(8.4, 10, 2.4, 0.05), parkMat, X, 0, Z); add(slab(5, 5, 1.6, 0.08), paving, X, 0, Z); band(k, X, Z, 0.05, 0.5, 1.75, 1.7, '#c4c0b4', '#b7b3a7', 8); band(k, X, Z, 0.5, 0.5, 1.7, 0, '#d3cfc3', 0, 8); let y = 0.5; for (let j = 0; j < 7; j++) { const r = 1.18 - j * 0.085, h = 0.98 - j * 0.035, e = r + 0.52; band(k, X, Z, y, y + h * 0.72, r, r, '#e3cda0', '#d9c08e', 8); for (let n = 0; n < 8; n++) { const a = (n / 8) * TAU, c = Math.cos(a), s = Math.sin(a), b = a + TAU / 16, q = r * 0.93; box(X + c * r, y, Z + s * r, 0.11, h * 0.72, 0.11, '#7d3427'); if ((n + j) % 2 === 0) { const g = (o, v) => [X + Math.cos(b) * q - Math.sin(b) * o, y + v, Z + Math.sin(b) * q + Math.cos(b) * o]; glow(g(0.14, 0.04), g(-0.14, 0.04), g(-0.14, h * 0.5), g(0.14, h * 0.5), '#c08a4a', -1); } if (j) { const g = (m, v) => [X + Math.cos((m / 8) * TAU) * (r + 0.24), y + v, Z + Math.sin((m / 8) * TAU) * (r + 0.24)]; for (const v of [0.03, 0.22]) beam(g(n, v), g(n + 1, v), 0.05, '#9a4231'); beam(g(n, 0), g(n, 0.26), 0.06, '#9a4231'); } }
        if (j) { band(k, X, Z, y - 0.03, y - 0.03, r + 0.28, 0, '#9a6a4a', 0, 8); } tier(k, X, y + h * 0.7, Z, 8, [e * 2, e * 2], j < 6 ? [r * 2, r * 2] : [0.14, 0.14], j < 6 ? h * 0.3 : 0.85, 0.16, TILE); y += h; }
      y += 0.45; band(k, X, Z, y, y + 1.7, 0.07, 0.04, '#8a7a55', 0, 8); for (let j = 0; j < 6; j++) band(k, X, Z, y + 0.15 + j * 0.2, y + 0.23 + j * 0.2, 0.25 - j * 0.028, 0.25 - j * 0.028, '#b29a5e', 0, 10); band(k, X, Z, y + 1.5, y + 1.8, 0.12, 0.02, '#c9ab5e', 0, 8); }

    // lanes of brick houses all around, some flats behind the creek
    const row = (x, z, n) => { if (inside(x, z, 1) && inside(x - n * 0.5 - 0.3, z - 1, 0.2) && inside(x + n * 0.5 + 0.3, z + 1.3, 0.2)) { const c = pick(BRICK); terrace(k, x, z, n, c, roofFor(k, c)); } };
    for (const z of [21, 24.4, 27.8, 31.2, 34.4]) { row(-29.6 + (z % 2 ? 0 : 0.6), z, 5); row(-34.4, z, 3); for (const x of [6.8, 12.8, 21, 26.4]) if (!(x > 16 && z > 25 && z < 33)) row(x, z, x < 20 ? 5 : 4); }
    for (let z = -15; z < 18; z += 3) row(-34.9, z, 3);
    for (const z of [-27.6, -31, -34.4]) for (let x = -33; x < 28; x += 6.4) { if ((x * 7 + z * 3) % 5 < 1.6 && z < -28) { const h = 3 + rnd() * 3.4, c = pick(['#efe3cf', '#e6cdb8', '#d5dee0', '#b98a70']); block(x, -0.03, z, 1.6, h, 1.4, c, -1); block(x + 2.6, -0.03, z, 1.6, h * 0.86, 1.4, c, -1); for (const o of [0, 2.6]) box(x + o, (o ? h * 0.86 : h) - 0.03, z, 0.8, 0.35, 0.7, '#f4efe2'); } else row(x + 1, z, 5); }
    // a pocket park with two villas of the old French quarter
    { const X = 21.5, Z = 29.2; add(slab(12, 6.6, 2, 0.04), landMat, X, -0.05, Z); add(slab(11, 5.6, 2, 0.05), parkMat, X, -0.04, Z); for (const a of [-3.4, 3.3]) k.resize(2.4, [0, 0], [X + a, Z - 0.4], () => shanghai.more.house[0](k, 0, -0.7, 0, 1, 0.95, -1)); k.pond(X, 0.02, Z + 0.9, 1.1, 0.7); }
    // the lake and houses of Lujiazui
    k.pond(53.8, -0.01, 13.5, 2.2, 1.5); for (const [x, z, n] of [[52, 21, 4], [58, 21, 4], [52, 27, 4], [58, 27, 4], [60.6, 32.5, 3], [54, 32.5, 4]]) row(x, z, n);

    // boats: the cross-river ferry, a lit sightseeing boat, long barges and a small creek boat
    const hull = (L, w, h, c) => { box(-0.3, -1.25, 0, L, h, w, c); const a = L / 2 - 0.3, y = -1.25, t = y + h; for (const s of [-1, 1]) solid([a, y, (s * w) / 2], [a + w * 0.8, y, 0], [a + w * 0.9, t + 0.06, 0], [a, t, (s * w) / 2], c, -1); solid([a, t, w / 2], [a + w * 0.9, t + 0.06, 0], [a, t, -w / 2], [a, t, -w / 2], '#cfd5d6', -1); }, lights = (y, L, w, c) => { for (const s of [-1, 1]) { const a = -L / 2 - 0.3, b = L / 2 - 0.3, q = (s * w) / 2; glow([a, y, q], [b, y, q], [b, y + 0.2, q], [a, y + 0.2, q], c, -1); } };
    const ferry = () => { hull(3.4, 1.3, 0.4, '#2f78a8'); box(-0.3, -0.85, 0, 3, 0.45, 1.15, '#f3f5f3'); lights(-0.75, 2.8, 1.17, '#a9cbd8'); box(-0.3, -0.4, 0, 2.6, 0.06, 1.25, '#e4e8e8'); box(-0.5, -0.34, 0, 1.9, 0.38, 0.95, '#f3f5f3'); lights(-0.27, 1.8, 0.97, '#a9cbd8'); box(0.8, -0.34, 0, 0.5, 0.45, 0.8, '#2f78a8'); }, barge = (c) => () => { hull(5.4, 1.3, 0.32, '#55616a'); for (let j = 0; j < 4; j++) box(-1.3 + j * 0.95, -0.93, 0, 0.88, 0.42, 1, c[j % c.length]); box(-2.5, -0.93, 0, 0.7, 0.75, 1, '#eef0ee'); box(-2.5, -0.5, 0, 0.72, 0.16, 1.02, GLASS); };
    const cruise = () => { hull(4.4, 1.4, 0.42, '#f2f4f4'); for (const [y, L] of [[-0.83, 3.9], [-0.42, 3.2], [-0.01, 2.2]]) { box(-0.3, y, 0, L, 0.38, 1.2 - (y + 0.83) * 0.3, '#f4f5f3'); lights(y + 0.08, L * 0.94, 1.22 - (y + 0.83) * 0.3, y > -0.5 ? '#e7c3dc' : '#f0d9a0'); } box(-0.6, 0.37, 0, 0.5, 0.35, 0.5, '#c2477c'); };
    sail([[36.8, 34], [36.8, -2]], 0.8, barge(['#c9b98f', '#c2ab7c'])); sail([[40.6, -22], [40.6, 34]], 0.9, cruise); sail([[38.7, 30], [38.7, -6]], 0.7, ferry); sail([[42.8, 34], [42.8, 6]], 0.6, barge(['#4f8fb0', '#a9c0c8', '#5f9a84', '#c9d2d4'])); sail([[-34, -21.5], [30, -21.5]], 0.6, ferry); sail([[61, -31.5], [44, -31.5]], 0.6, barge(['#a9c0c8', '#4f8fb0']));
  },
  trees(k) {
    const { rnd, quietTree, greenTree, inside } = k, free = (x, z) => !(x > -21 && x < 4 && z > 19 && z < 36);
    for (let x = -36; x < 30; x += 1.75) if (Math.abs(x + 8.5) > 12.5 || x > 4) { plane(k, x, -0.03, 19.1, 1.5 + rnd() * 0.5); }
    for (let x = -36; x < 31; x += 2.1) { for (const [z, ok] of [[22.9, 1], [26.3, x < 14 || x > 28], [33, 1]]) { const r = 1.2 + rnd() * 0.4; if (ok && free(x, z)) plane(k, x, -0.03, z, r); } plane(k, x, -0.03, -25.8, 1.1 + rnd() * 0.5); greenTree(x, -0.03, -36.4, 1.4 + rnd() * 0.5); }
    const s = (v) => Math.sign(v) * Math.sqrt(Math.abs(v)); for (let n = 0; n < 44; n++) { const a = rnd() * TAU, x = Math.cos(a), z = Math.sin(a); (n % 3 ? greenTree : quietTree)(-9 + s(x) * 10.6, 0, 27.6 + s(z) * 7, 0.9 + rnd() * 0.7); }
    for (let n = 0; n < 34; n++) { const a = rnd() * TAU, x = s(Math.cos(a)) * 3.7, z = s(Math.sin(a)) * 4.4; (n % 2 ? quietTree : greenTree)(-27.8 + x, 0.05, -8.2 + z, 0.9 + rnd() * 0.5); }
    for (let z = -3; z < 13; z += 1.7) for (const s of [-1, 1]) plane(k, -27.8 + s * 3.85, 0.04, z + 1.6, 1.1 + rnd() * 0.3);
    for (let n = 0; n < 16; n++) greenTree(30.4 + rnd() * 7, -0.04, -15.8 + rnd() * 4.4, 1 + rnd() * 0.6);                          // Huangpu Park
    for (let n = 0; n < 30; n++) { const t = n / 30; (n % 4 ? greenTree : quietTree)(16.4 + 10.4 * t, 0, n % 2 ? 26.7 : 31.7, 1.1 + rnd() * 0.6); }
    for (let z = -16; z < 36; z += 1.5) { (rnd() < 0.3 ? quietTree : greenTree)(46.3, -0.05, z, 1.1 + rnd() * 0.5); greenTree(48.2 + rnd() * 0.8, -0.05, Math.max(z, -13), 0.9 + rnd() * 0.6); }
    for (let n = 0; n < 90; n++) { const x = 48 + rnd() * 15.5, z = -25 + rnd() * 60; if (!inside(x, z, 0.8) || (z < -1 && [[49.8, -17, 4.2], [61, -21.5, 3], [59.2, -15.6, 2.8], [55, -14.6, 2.4], [56, -22.6, 1.8]].some(([a, b, r]) => Math.hypot(x - a, z - b) < r)) || Math.hypot(x - 53.8, (z - 13.5) * 1.3) < 3 || (z > 19.4 && Math.min(...[21, 27, 32.5].map((q) => Math.abs(z - q))) < 1.7) || (x > 55.4 && z > -9.4 && z < 6) || (x > 50.8 && x < 54.4 && z > -8.2 && z < -5)) continue; (rnd() < 0.2 ? quietTree : greenTree)(x, -0.05, z, 1 + rnd() * 0.8); }
  },
  backdrop({ THREE, far, onMode, rnd }) {                  // a hazy skyline without end, and the cable bridge over the Huangpu
    const sheet = (z, key, fade, draw) => { const p = []; draw((x0, y0, x1, y1, x2, y2, x3, y3) => p.push(x0, y0, 0, x1, y1, 0, x2, y2, 0, x0, y0, 0, x2, y2, 0, x3, y3, 0)); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(p.length), 3)); const o = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide })); o.position.z = z; far.add(o);
      onMode((mode, c, low) => { const a = g.attributes.color, q = g.attributes.position, top = new THREE.Color(c[key]); for (let j = 0; j < a.count; j++) { const t = low.clone().lerp(top, Math.min(1, Math.max(0, (q.getY(j) + 2) / fade))); a.setXYZ(j, t.r, t.g, t.b); } a.needsUpdate = true; }); };
    const rect = (q, x, w, y0, y1) => q(x - w / 2, y0, x + w / 2, y0, x + w / 2, y1, x - w / 2, y1), hump = (x) => 1 + 1.1 * Math.exp(-(((x - 60) / 70) ** 2)) + 0.7 * Math.exp(-(((x + 190) / 60) ** 2)) + 0.5 * Math.exp(-(((x - 290) / 50) ** 2));
    const town = (step, lo, hi) => (q) => { for (let x = -760; x < 760; x += step * (0.7 + rnd() * 0.6)) { const w = step * (0.7 + rnd() * 0.7), h = (lo + rnd() * hi) * hump(x), t = rnd(); rect(q, x, w, -5, h); if (t < 0.25) rect(q, x, w * 0.55, h, h * 1.14); else if (t < 0.4) { rect(q, x, w * 0.6, h, h * 1.1); rect(q, x, 0.7, h, h * 1.4); } else if (t < 0.55) q(x - w / 2, h, x + w / 2, h, x + w / 2, h * 1.16, x + w / 2, h * 1.16); else if (t < 0.65) q(x - w / 2, h, x + w / 2, h, x, h * 1.25, x, h * 1.25); } };
    sheet(-560, 'haze2', 24, town(8, 14, 16)); sheet(-540, 'haze', 26, town(11, 7, 14));
    sheet(-515, 'steel', 12, (q) => { const Y = 17, A = -62, B = 78, H = 62, line = (x0, y0, x1, y1, t) => { const l = Math.hypot(x1 - x0, y1 - y0), a = (-(y1 - y0) / l) * t, b = ((x1 - x0) / l) * t; q(x0 - a, y0 - b, x1 - a, y1 - b, x1 + a, y1 + b, x0 + a, y0 + b); }; rect(q, 8, 330, Y - 1.1, Y + 0.9); for (let x = -150; x < 172; x += 14) if (x < A - 8 || x > B + 8) rect(q, x, 1.6, -5, Y);
      for (const X of [A, B]) { line(X - 6, -5, X - 7.5, Y, 1.1); line(X + 6, -5, X + 7.5, Y, 1.1); line(X - 7.5, Y, X, H * 0.72, 0.95); line(X + 7.5, Y, X, H * 0.72, 0.95); line(X, H * 0.7, X, H, 1.5); for (let n = 1; n < 12; n++) for (const s of [-1, 1]) line(X, H * 0.7 + n * 1.5, X + s * n * 5.8, Y, 0.17); } });
  },

  // the flat README picture, 840 wide, ground line at y = G
  flat: {
    look: {
      day: { sky: ['#84c4e6', '#e6eff3'], orb: '#fff4c2', haze: '#b4cbd8', far: '#c3d2da', ink: '#143349', walls: ['#d5e2ea', '#cfd8d8', '#8fb2c4', '#c9a08a', '#b5c9d2'], win: '#3a6883', dim: '#00000012', ground: '#4f6c7a', label: '#ffffff', plot: '#f2eef4', pearl: '#c4517f', pearl2: '#e08fb0', col: '#e4e9ec', glass: '#93bccd', rib: '#eaf4f7', blue: '#7ea6bd', silver: '#a3aeae', stone: '#e6dfce', edge: '#b8ae98', pane: '#75838a', copper: '#4f9a84', clock: '#ffffff' },
      night: { sky: ['#121a4a', '#8a83cf'], orb: '#e4edff', haze: '#4b4d8f', far: '#40437c', ink: '#f0f3ff', walls: ['#2c2f55', '#25305c', '#343459', '#3b3150', '#25395a'], win: '#cfe6ff', dim: '#ffffff10', ground: '#151a3e', label: '#eef4ff', plot: '#b9b2e0', pearl: '#e0508f', pearl2: '#ff9cc4', col: '#b9bfe8', glass: '#4f7fb5', rib: '#b9dcf5', blue: '#4068a8', silver: '#c9b98f', stone: '#e8bd7c', edge: '#a87f56', pane: '#6a4f4c', copper: '#4fc09c', clock: '#fff3c4' },
    },
    back(c, mode, G) {
      let d = `M0 ${G}`; for (let i = 0; i < 43; i++) d += `V${G - 66 - ((i * 53) % 13) * 4 - (i > 20 && i < 34 ? 14 : 0)}h20`; const fan = [306, 402].map((x) => { let s = ''; for (let n = 1; n < 7; n++) for (const q of [-1, 1]) s += `M${x} ${98 + n * 4}L${x + q * (52 - n * 7)} 178`; return s; }).join('');
      return `<circle cx="772" cy="84" r="${mode === 'day' ? 23 : 17}" fill="${c.orb}"/><path fill="${c.haze}" d="${d}V${G}z"/><path fill="none" stroke="${c.col}" stroke-width=".8" d="${fan}"/><path fill="none" stroke="${c.col}" stroke-width="3" d="M306 88V122L297 178 300 258M306 122L315 178 312 258M402 88V122L393 178 396 258M402 122L411 178 408 258M236 178H470"/>`;
    },
    landmarks(c, mode, G) {
      const f = (v) => v.toFixed(1), grid = (x, y, w, h, n, m) => { let s = ''; for (let a = 0; a < n; a++) for (let b = 0; b < m; b++) s += `M${f(x + (w / n) * (a + 0.28))} ${f(y + (h / m) * (b + 0.22))}h${f((w / n) * 0.44)}v${f((h / m) * 0.56)}h-${f((w / n) * 0.44)}z`; return `<path fill="${c.pane}" d="${s}"/>`; };
      const hsbc = `<path fill="${c.stone}" d="M-62 0V-92H62V0zM-26-92v-8L0-112 26-100v8zM-20-104v-22h40v22zM-22-126Q-20-152 0-154 20-152 22-126zM-3-154v-9h6v9z"/><path stroke="${c.edge}" stroke-width="1.5" fill="none" d="M-64-92H64M-28-100H28M-23-126H23M-14-128Q-12-146 0-153 12-146 14-128M-15-105v-20M-5-105v-20M5-105v-20M15-105v-20"/>${grid(-60, -90, 34, 86, 4, 5)}${grid(26, -90, 34, 86, 4, 5)}<path stroke="${c.edge}" stroke-width="2.5" d="M-22-90v60M-14-90v60M-5-90v60M5-90v60M14-90v60M22-90v60"/>`;
      const customs = `<path fill="${c.stone}" d="M-30 0V-112H30V0zM-20-112v-14h40v14zM-15-126v-36h30v36zM-10-162v-8h20v8zM-5-170v-7H5v7z"/><path stroke="${c.edge}" stroke-width="1.5" d="M-32-112h64M-22-126h44M-17-162h34"/>${grid(-28, -110, 56, 104, 6, 8)}<circle cy="-145" r="11" fill="${c.clock}" stroke="${c.edge}" stroke-width="1.5"/><path stroke="#2b3338" stroke-width="1.6" d="M0-145v-8M0-145l5 3"/><path stroke="${c.col}" d="M0-177v-10"/>`;
      const peace = `<path fill="${c.stone}" d="M-22 0V-108H22V0zM-17-108v-13h34v13z"/>${grid(-21, -106, 42, 100, 5, 9)}<path stroke="${c.edge}" stroke-width="1.5" d="M-24-108h48M-19-121h38"/><path fill="${c.copper}" d="M-15-121-3.5-157h7L15-121zM-3.5-159 0-168 3.5-159z"/><path stroke="${c.col}" stroke-width=".7" opacity=".6" d="M-7-121-1.5-157M7-121 1.5-157"/>`;
      const orb = (y, r) => `<circle cy="${y}" r="${r}" fill="${c.pearl}"/><path fill="${c.pearl2}" d="${[-0.16, 0.1].map((t) => `M${f(-r * 0.98)} ${y + r * t}h${f(r * 1.96)}v${f(r * 0.12)}h-${f(r * 1.96)}z`).join('')}"/><circle cx="${-r * 0.35}" cy="${y - r * 0.45}" r="${r * 0.22}" fill="${c.pearl2}"/>`;
      const pearl = `<path fill="none" stroke="${c.col}" stroke-width="4.5" d="M-27 0-4-48M27 0 4-48"/><path fill="${c.col}" d="M-6.5 0V-138h3.500V0zM-1.8 0V-138h3.600V0zM3 0V-138h3.500V0zM-3-138h6v-26h-6zM-1.5-166h3l-.8-50h-1.400z"/>${[-68, -79, -90, -101, -112].map((y) => `<circle cy="${y}" r="4.6" fill="${c.pearl}"/>`).join('')}${orb(-45, 17)}${orb(-131, 15)}${orb(-165, 5)}<circle class="b" cy="-216" r="1.5" fill="#ff4a3d"/>`;
      let turn = ''; for (let j = 1; j < 9; j++) { const y = -j * 25.5, w = 21 - j * 1.05; turn += `M${-w} ${y}Q0 ${y + 4} ${w} ${y}`; }
      const tower = `<path fill="${c.glass}" d="M-22 0C-21-80-16-160-12-226L11-238C13-160 20-80 22 0z"/><path fill="none" stroke="${c.rib}" stroke-width="1" opacity=".7" d="${turn}"/><path fill="none" stroke="${c.rib}" stroke-width="2.2" d="M14 0C10-50-14-100-13-150-12-190 2-210 11-238"/>`;
      const opener = `<path fill="${c.blue}" fill-rule="evenodd" d="M-19 0-15-184H15L19 0zM-8-164-11-179H11L8-164z"/><path stroke="${c.rib}" stroke-width="1.2" fill="none" d="M-7 0-3-162M7 0 3-162M-8-164-11-179H11L8-164z"/>`;
      let steps = '', trim = '', y = 0, w = 18; for (const h of [31, 26, 22, 18, 14, 10, 7, 5]) { steps += `M${-w} ${y}v-${h}h${2 * w}v${h}z`; y -= h; trim += `M${-w - 1.5} ${y}h${2 * w + 3}`; w -= 1.9; } const mao = `<path fill="${c.silver}" d="${steps}M-3 ${y}L0 ${y - 22} 3 ${y}z"/><path stroke="${c.rib}" stroke-width="1.6" d="${trim}"/><path stroke="${c.pane}" stroke-width=".8" opacity=".5" d="M-9 0V-79M-3 0V-128M3 0V-128M9 0V-79"/>`;
      const put = (x, s) => `<g transform="translate(${x} ${G})">${s}</g>`; return put(86, hsbc) + put(180, customs) + put(240, peace) + put(500, pearl) + put(588, tower) + put(700, opener) + put(648, mao);
    },
    line: { body: '#eef1f2', stripe: '#7fc035', glass: '#26333f' },
  },
};
export default shanghai;
