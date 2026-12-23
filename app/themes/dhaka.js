// Dhaka: the National Parliament House in its lake, Ahsan Manzil on the Buriganga, Lalbagh Fort with the tomb of Bibi Pari, Curzon Hall, the Star Mosque and a Hatirjheel bridge.
import { tank as barrel, banyan, court, hedge, lathe, lit, palm, parasol, path, piers, podium, row, slabs, stall, stools, tree } from '../parts.js';
const { abs, cos, floor, hypot, max, min, PI, pow, round, sin } = Math, both = [-1, 1], each = (n, draw) => { for (let q = 0; q < n; q++) draw(q); }, four = (draw) => { for (const a of both) for (const b of both) draw(a, b); };
const BRICK = ['#a94f3a', '#b85c43', '#9c4636', '#c06a4c'], LIME = ['#a9d3cc', '#f1e3bd', '#efc4b4', '#bcd6e4', '#e9d08e', '#cfe0c4', '#f3efe4'], TRIM = '#f4f1e8', TIN = ['#8fb0bd', '#a9bcc2', '#6f9bb0', '#9a6a55'];
const TAU = 6.28319, LEAF = '#4f9a4c', SHUTTER = ['#2f7565', '#3a6f96', '#4a7d4a', '#2c5a78'], SHOP = ['#1f7f86', '#2a62a8', '#d8432f', '#2f8f58', '#f0b52c'], CONCRETE = ['#d6dad6', '#c7cfd0', '#e2ded2', '#cfd8dc'], RIBBON = ['#d8342f', '#1f8a5a', '#2a6fc0', '#f0b52c'];

// one wall of a building: u to the right, y up, o outward. f: 0 front, 1 right, 2 back, 3 left
function side(kit, x, z, f, i = -1) {
  const [nx, nz] = [[0, 1], [1, 0], [0, -1], [-1, 0]][f], at = (u, y, o) => [x + nx * o + nz * u, y, z + nz * o - nx * u];
  const arch = (u, y, o, w, h, col, point = 0, n = 6) => { const put = col.at ? (...p) => kit.solid(...p, col, i) : col, r = min(w / 2 * (point ? 1.35 : 1), h * 0.7), top = (t) => y + h - r + r * (point ? pow(1 - pow(abs(t), 1.5), 0.75) : Math.sqrt(max(0, 1 - t * t))); each(n, (k) => { const a = -1 + (2 * k) / n, b = -1 + (2 * (k + 1)) / n; put(at(u + a * w / 2, y, o), at(u + b * w / 2, y, o), at(u + b * w / 2, top(b), o), at(u + a * w / 2, top(a), o)); }); };
  return { at, arch, nook: (u, y, o, w, h, w2, h2, a, b, point, n) => { arch(u, y, o + 0.012, w, h, a, point, n); arch(u, y, o + 0.024, w2, h2, b, point, n); },
    box: (u, y, o, w, h, d, col) => { const [X, , Z] = at(u, 0, o); kit.box(X, y, Z, f % 2 ? d : w, h, f % 2 ? w : d, col, i); } };
}
// a body turned around its middle through [height, radius] points
function turned(kit, x, y, z, prof, col, i = -1, N = 20, sx = 1, sz = 1) {
  const p = (k, [h, r]) => { const t = ((k + 0.5) / N) * TAU; return [x + cos(t) * r * sx, y + h, z + sin(t) * r * sz]; };
  for (let j = 0; j + 1 < prof.length; j++) each(N, (k) => kit.solid(p(k + 1, prof[j]), p(k, prof[j]), p(k, prof[j + 1]), p(k + 1, prof[j + 1]), Array.isArray(col) ? col[j % col.length] : col, i));
}
const bulb = (r, h) => [[0, r * 0.93], [h * 0.14, r], [h * 0.32, r * 0.99], [h * 0.52, r * 0.84], [h * 0.7, r * 0.58], [h * 0.85, r * 0.28], [h, 0]];
const tank = (kit, x, y, z, i, s = 1) => barrel(kit, x, y, z, 0.09 * s, 0.15 * s, '#3b4650', i);
// a krishnachura, low and wide
function flame(kit, x, y, z, s, i) {
  const { rnd, beam } = kit, a = rnd() * TAU, t = 0.42 * s; beam([x, y, z], [x, y + t, z], 0.07 * s, '#7b6654', i); kit.greenTree(x, y + 0.14 * s, z, 0.62 * s); kit.quietTree(x, y + 0.36 * s, z, 0.66 * s);
  each(3, (k) => { const b = a + k * 2.094, r = 0.27 * s, X = x + cos(b) * r, Z = z + sin(b) * r, q = 0.52 * s; beam([x, y + t * 0.7, z], [X, y + t + 0.12 * s, Z], 0.035 * s, '#7b6654', i); kit.quietTree(X, y + (0.33 + (k % 2) * 0.05) * s, Z, q); });
}
function plants(kit, x, y, z, w, d, i) { const n = max(2, round((w + d) * 5)); each(n, (k) => { const s = 0.06 + kit.rnd() * 0.07; kit.box(x + (kit.rnd() - 0.5) * (w - s), y, z + (kit.rnd() - 0.5) * (d - s), s, s * 1.3, s, kit.rnd() < 0.75 ? LEAF : '#7ab65a', i); }); }

// 9 and more: a slim red brick block of flats with white floors, caged balconies and a roof garden
function brickFlats(k, x, y, z, h, i) {
  const { box, pick, rnd } = k, C = pick(BRICK), t = min(0.42, h * 0.12), g = min(0.42, h * 0.14), H = h - t - g, n = max(3, round(H / 0.42)), s = H / n, e = rnd() < 0.5 ? -1 : 1, Y = y + g, B = Y + H;
  four((a, b) => box(x + a * 0.36, y, z + b * 0.34, 0.12, g, 0.12, TRIM, i)); box(x, y, z, 0.64, g, 0.6, '#8d979c', i);   // cars park between the columns
  k.block(x, Y, z, 0.82, H, 0.78, C, i); slabs(k, x, Y, z, 0.82, H, 0.78, n, TRIM, i, 0.045, 0.05); box(x, Y, z + 0.4, 0.07, H + 0.08, 0.07, TRIM, i);
  for (const f of [0, 1, 2, 3]) { const q = side(k, x, z, f, i), u = (f % 3 ? -e : e) * 0.22; each(n, (j) => { const v = Y + j * s; q.box(u, v, 0.45, 0.36, 0.045, 0.14, TRIM); q.box(u, v + 0.045, 0.51, 0.36, s * 0.26, 0.02, C); if ((j + f) % 3) for (const b of [-1, 0, 1]) q.box(u + b * 0.13, v + s * 0.3, 0.51, 0.014, s * 0.62, 0.014, '#e9ece8'); else q.box(u, v + s * 0.3, 0.51, 0.28, 0.07, 0.05, LEAF); }); }
  box(x - e * 0.2, B, z - 0.15, 0.32, t, 0.34, C, i); box(x - e * 0.2, y + h - 0.04, z - 0.15, 0.38, 0.04, 0.4, TRIM, i); tank(k, x + e * 0.24, B, z - 0.22, i); plants(k, x + e * 0.1, B, z + 0.2, 0.54, 0.26, i);
}
// new flats of Gulshan and Dhanmondi: white decks that slide in and out, wooden screens and hanging green
function gardenFlats(k, x, y, z, h, i) {
  const { box, pick, rnd } = k, g = 0.42, H = h - g - 0.3, n = max(3, round(H / 0.46)), s = H / n, S = pick(['#b98a5c', '#8a6a52', '#9fb0ae']), e = rnd() < 0.5 ? -1 : 1, B = y + g + H;
  box(x, y, z, 0.7, g, 0.64, '#7f9ba6', i); four((a, b) => box(x + a * 0.38, y, z + b * 0.36, 0.08, g, 0.08, '#c9cfcc', i)); k.block(x, y + g, z, 0.72, H, 0.66, '#dfe5e4', i);
  each(n + 1, (j) => { const Y = y + g + j * s, X = x + e * (j % 3 - 1) * 0.055; box(X, Y - 0.03, z, 0.9, 0.07, 0.96, TRIM, i); if (j < n) for (const b of both) { box(X, Y + 0.04, z + b * 0.46, 0.77, s * 0.2, 0.02, '#9fc4cd', i); box(x + e * ((j * 7) % 3 - 1) * 0.26, Y + 0.04, z + b * 0.45, 0.19, s - 0.07, 0.03, S, i); if (j % 2) box(X - e * 0.3, Y - 0.05, z + b * 0.485, 0.24, 0.16, 0.05, LEAF, i); } });
  box(x + e * 0.36, y + g, z - 0.06, 0.16, H + 0.24, 0.5, S, i); plants(k, x - e * 0.08, B + 0.04, z, 0.62, 0.66, i); box(x - e * 0.05, B, z - 0.1, 0.4, 0.24, 0.3, '#9fc4cd', i); box(x - e * 0.05, B + 0.24, z - 0.1, 0.66, 0.05, 0.46, TRIM, i);
}
// an office of Motijheel, a deep concrete grid that keeps the sun off the glass
function gridOffice(k, x, y, z, h, i) {
  const { box, pick } = k, C = pick(CONCRETE), g = 0.5, H = h - g - 0.36, B = y + g + H; box(x, y, z, 0.8, g, 0.76, '#6f8d9a', i); piers(k, x, y, z, 0.86, g, 0.88, 4, C, i, 0.06); box(x, y + g - 0.03, z, 1.02, 0.08, 0.98, C, i);
  k.block(x, y + g, z, 0.74, H, 0.7, '#8fb0bc', i); slabs(k, x, y + g, z, 0.84, H, 0.8, max(3, round(H / 0.4)), C, i); piers(k, x, y + g, z, 0.7, H + 0.1, 0.8, 5, C, i, 0.035);
  box(x - 0.25, y + g, z, 0.2, H + 0.36, 0.94, pick(['#2f7f8a', '#3f6fa0', '#a94f3a']), i); box(x + 0.12, B, z, 0.42, 0.24, 0.48, C, i); box(x + 0.12, B + 0.24, z, 0.5, 0.05, 0.56, TRIM, i); if (h > 6) k.mast(x + 0.2, y + h, z, 0.7, i);
}
// a boat with a bamboo hood. at(l, y, s): along, up, across
function nouka(kit, at, k, L = 1.9) {
  const half = (l) => 0.36 * pow(max(0, 1 - pow(abs(l) / L, 2.4)), 0.7) + 0.03, up = (l) => -0.86 + 0.75 * pow(abs(l) / L, 3), low = (l) => -1.3 + 1.05 * pow(abs(l) / L, 3.4), N = 10, c = RIBBON[k % 4];
  each(N, (q) => { const a = -L + (2 * L * q) / N, b = -L + (2 * L * (q + 1)) / N; for (const s of both) { kit.solid(at(a, low(a), s * half(a) * 0.5), at(b, low(b), s * half(b) * 0.5), at(b, up(b) - 0.1, s * half(b)), at(a, up(a) - 0.1, s * half(a)), '#5b4030'); kit.solid(at(a, up(a) - 0.1, s * half(a)), at(b, up(b) - 0.1, s * half(b)), at(b, up(b), s * half(b)), at(a, up(a), s * half(a)), abs(q - 4.5) > 3 ? c : '#7b5a40'); } kit.solid(at(a, up(a) - 0.09, -half(a)), at(b, up(b) - 0.09, -half(b)), at(b, up(b) - 0.09, half(b)), at(a, up(a) - 0.09, half(a)), '#a47c55'); });
  if (k % 3 !== 2) each(6, (q) => { const a = (q / 6) * 3.14159, b = ((q + 1) / 6) * 3.14159, p = (l, t) => at(l, -0.92 + sin(t) * 0.62, cos(t) * 0.36); kit.solid(p(-0.75, a), p(0.55, a), p(0.55, b), p(-0.75, b), q % 2 ? '#c9a468' : '#b98f55'); for (const l of [-0.75, 0.52]) kit.solid(p(l, a), p(l + 0.05, a), p(l + 0.05, b), p(l, b), c); });
  kit.beam(at(-1.25, -0.55, 0.2), at(-2.3, -1.2, 0.75), 0.05, '#8a6a4a');
}
// a river launch with three open decks. put: a box along, up and across the ship
function launch(kit, at, put, k) {
  const c = ['#1f6fb0', '#c23a30', '#1f8a68'][k % 3], W = '#f7f8f5';
  put(-0.4, -1.3, 0, 7, 0.55, 1.7, c); put(-0.4, -0.75, 0, 7.05, 0.14, 1.76, W);
  for (const s of both) { kit.solid(at(3.1, -1.3, s * 0.85), at(4.3, -1.25, 0), at(4.7, -0.45, 0), at(3.1, -0.75, s * 0.85), c); kit.solid(at(3.1, -0.75, s * 0.88), at(4.7, -0.45, 0), at(4.75, -0.25, 0), at(3.1, -0.6, s * 0.88), W); } kit.solid(at(3.1, -0.62, -0.86), at(4.7, -0.35, 0), at(4.7, -0.35, 0), at(3.1, -0.62, 0.86), '#9fb3ad');
  each(3, (d) => { const y = -0.61 + d * 0.62, len = 6.6 - d * 0.7, x = -0.5 - d * 0.1; put(x, y, 0, len - 0.5, 0.56, 1.1, '#e3eaea', true); put(x, y + 0.55, 0, len, 0.07, 1.72, W); put(x, y + 0.5, 0, len + 0.04, 0.05, 1.76, d === 1 ? c : '#d5dfe0'); for (const s of both) { put(x, y + 0.2, s * 0.82, len - 0.1, 0.035, 0.03, c); each(9, (q) => put(x + (q / 8 - 0.5) * (len - 0.15), y, s * 0.82, 0.05, 0.55, 0.05, W)); } });
  put(1.9, 1.25, 0, 0.9, 0.5, 1, W, true); put(1.9, 1.75, 0, 1.1, 0.06, 1.2, c); put(-2.2, 1.25, 0, 0.55, 0.7, 0.5, c); put(-2.2, 1.72, 0, 0.58, 0.12, 0.53, W); put(1.5, 1.8, 0, 0.05, 0.8, 0.05, '#d8dde0');
}

// a tall shop sign that hangs over the pavement
const hang = (kit, x, y, z, h, i, X, Z, t) => { const k = abs(round(x * 7 + z * 3)) % 8, sh = min(1.5, t * 0.62), q = sh * 0.25, b = y + t - sh - 0.06; kit.sign([X - q / 2, b, Z], [X + q / 2, b, Z], [X + q / 2, b + sh, Z], [X - q / 2, b + sh, Z], k, i); kit.box(X, b, Z - 0.03, q + 0.02, sh, 0.04, '#4a5358', i); };
// two whole words on a sign: a list, not a string, so the letters of a word stay joined
const board = (a, b) => ['', '•', a, b, '•', ''];

export default {
  id: 'dhaka', city: 'Dhaka', country: 'Bangladesh',
  signFont: '"Baloo Da 2",sans-serif', fontUrl: 'https://fonts.googleapis.com/css2?family=Baloo+Da+2:wght@700&display=swap', fontSample: 'JanFebMarAprMayJunJulAugSepOctNovDec COMMIT MERGE PUSH • চা ঘর বই ফল জুস ফুল দই পান জানু ফেব মার্চ এপ্রি মে জুন জুলাই আগ সেপ অক্টো নভে ডিসে',
  streetName: (name, m) => `${name} ${['জানু', 'ফেব', 'মার্চ', 'এপ্রি', 'মে', 'জুন', 'জুলাই', 'আগ', 'সেপ', 'অক্টো', 'নভে', 'ডিসে'][m]}`,
  quiet: 'Krishnachura tree', quietLine: 'Quiet days grow a krishnachura, the flame tree.',
  modelNames: { house: 'Family house', garden: 'Neighbourhood green', shop: 'Bazaar building', pond: 'Water lily pond', office: 'Brick flats', round: 'Curved bank office', twin: 'Skybridge offices', cocoon: 'Terrace tower', sky: 'City centre tower' },
  // winter mist, palash, new leaves, Boishakh red, sonalu, jarul, monsoon, water lily, autumn sky, kash grass, new rice, winter river
  monthColors: ['#7fa6bd', '#ee7f2c', '#3f9152', '#d6322f', '#f3c72f', '#9563c6', '#2b8f9b', '#e578a6', '#54ace4', '#bcd59c', '#bd8a3c', '#3f63aa'], darkText: [4, 9],
  look: {
    day: { top: '#4fa3d6', low: '#e2f0ee', water: '#7fa39b', land: '#adb8bd', road: '#74797d', plot: '#c2ccd0', park: '#69a94c', sun: '#fffaf0', sunI: 2.7, hemi: 1.5, win: 0, neon: 0.8, hemiSky: '#ffffff', hemiGround: '#9fb3ba', glow: '#000000', quiet: '#ea4630', trees: '#34824a', lake: '#4f9fa6', arch: '#4b5558', warm: '#5a4642', bank: '#86ad5c', haze: '#93b3c0', cloud: '#ffffff', shade: '#a9c6da', bridge: '#f3f6f6' },
    night: { top: '#0f2350', low: '#5a9db8', water: '#33496a', land: '#666f8a', road: '#3a4159', plot: '#767d96', park: '#38694f', sun: '#a9bcff', sunI: 1.3, hemi: 1.35, win: 1.3, neon: 1.5, hemiSky: '#a0a8e2', hemiGround: '#4a526e', glow: '#1a2234', quiet: '#d8503e', trees: '#357350', lake: '#2b5f80', arch: '#ffdf9a', warm: '#ffc876', bank: '#486258', haze: '#4b5878', cloud: '#7d93b8', shade: '#40587f', bridge: '#8fd4ff' },
  },
  paint: LIME, roofs: ['#8fb0bd', '#a94f3a', '#6f9bb0'], offices: CONCRETE,
  // tea house, commit, book house, yogurt and betel leaf, merge, flower shop, fruit and juice, push
  signs: [[board('চা', 'ঘর'), '#d8322c', '#fff'], ['COMMIT', '#0f7a55', '#fff'], [board('বই', 'ঘর'), '#1f5fae', '#ffe26a'], [board('দই', 'পান'), '#ffd02e', '#a81f22'], ['MERGE', '#7a4fb0', '#fff'], [board('ফুল', 'ঘর'), '#f7f4ea', '#1b7f5a'], [board('ফল', 'জুস'), '#1f8f8a', '#fff'], ['PUSH', '#e8559a', '#fff']],
  line: { body: '#e6ecee', stripe: '#0b8a50' },            // MRT Line 6, steel trains with a green band
  density: 33600,                                         // people per km2, sets how crowded the pavements are
  street: { left: true, blocks: { car: 1.6, taxi: 0.3, bus: 0.6, cyclo: 9, tuktuk: 3.2, scooter: 2, van: 0.4 }, ring: { car: 5, bus: 4, tallbus: 2, tuktuk: 4 }, people: { person: 14, parasol: 1 }, paint: { cyclo: ['#d8342f', '#1f8a5a', '#2a6fc0', '#e8559a', '#f0b52c'], tuktuk: ['#2f8f4f', '#28804a', '#379a58'], taxi: ['#f3c21c', '#f3c21c'], bus: ['#c9302c', '#2a7fc0', '#2f9a62', '#eef0ea'], tallbus: ['#c9302c'], scooter: ['#d7342c', '#2a6fb5', '#3a454d', '#eceff1', '#1f8a7a'] } },
  roads: [{ w: 1.7, path: [[-11.6, -18.2], [-14.6, -16.7], [-15.6, -14]] }, { w: 1.4, path: [[21.4, -30.5], [23.1, -31.8], [23.3, -34.1]] }],
  block: { size: [-36, 57.6, -34, 33], land: ['left', 'right'] },
  tells: {     // what each model and its other versions are, for the person who walks past
    tree: ['Krishnachura tree', null, 'The old banyan of Ramna Park on its brick stage'],
    meadow: ['A maidan|An open field with a cricket pitch and krishnachura trees around it', 'A walk in Suhrawardy Udyan under purple jarul and golden sonalu trees'],
    house: ['Family house|A small brick house with a room and pots on the roof', 'A tin-roofed house with a veranda', 'An old plastered house with arches'],
    garden: ['A badminton court under lamps', 'A tea stall under a big tree', 'A plant nursery with clay pots'],
    shop: ['Bazaar building|Two old town houses with shutters and iron balconies', 'A concrete bazaar building with steel rods left on the roof for the next floor'],
    pond: ['A village style pukur with brick steps and water lilies', 'Dhanmondi lake|A brick walk, a footbridge and paddle boats'],
    office: ['Brick flats'],
    round: ['Curved bank office|A bank office with a bowed front and a lift tower behind', 'A corner office of Banani|Brick bands around pale floors and a round glass stair tower on the corner'],
    twin: ['Skybridge offices|Two glass offices of Tejgaon with sliding sun shades and bridges high between them', 'New flats of Mirpur and Bashundhara|Brick towers with green balconies around a garden on one base'],
    cocoon: ['Terrace tower|A green office tower: five glass lifts, each turned a little from the last, with a terrace between them', 'A new tower of Tejgaon|White frames that move left and right of a brick spine, with a garden on every step'],
    sky: ['City centre tower|The tallest offices of Motijheel: a bowed glass front between two stone slabs'],
  },
  secrets: [   // stories about the city, for the person who walks there
    { kind: 'gem', sign: 'Parliament', title: 'A house made of light', text: 'The architect Louis Kahn let the sunlight in through great circles and triangles. Water lies around the building on three sides. It was finished in 1982.', link: 'https://en.wikipedia.org/wiki/Jatiya_Sangsad_Bhaban' },
    { kind: 'gem', sign: 'Rickshaw art', title: 'Paintings on three wheels', text: 'Since the 1950s artists have painted film stars, animals and dreams on the rickshaws. UNESCO put the rickshaws of Dhaka and their paintings on its heritage list in 2023.', link: 'https://en.wikipedia.org/wiki/Rickshaw_art_in_Bangladesh' },
    { kind: 'plaque', sign: 'Lalbagh Fort', title: 'The fort that was never finished', text: 'Work began in 1678. Then Pari Bibi, the daughter of the governor, died, and he thought that the fort brought bad luck. He stopped the work. She is buried inside.', link: 'https://en.wikipedia.org/wiki/Lalbagh_Fort' },
    { kind: 'plaque', sign: 'Ahsan Manzil', title: 'The pink palace', text: 'The Nawabs of Dhaka lived in this pink palace. In 1888 a tornado tore it badly, and it was built up again.', link: 'https://en.wikipedia.org/wiki/Ahsan_Manzil' },
    { kind: 'lantern', sign: 'Pohela Boishakh', title: 'Dawn under the banyan tree', text: 'On 14 April the Bengali new year begins at dawn with songs under a tree in Ramna Park. Students of art lead a parade with giant masks, on the UNESCO list since 2016.', link: 'https://en.wikipedia.org/wiki/Pohela_Boishakh' },
    { kind: 'plaque', sign: 'Star Mosque', title: 'Stars of broken plates', text: 'Blue stars cover the mosque, made from small pieces of broken china. Between the doors you can find Mount Fuji.', link: 'https://en.wikipedia.org/wiki/Star_Mosque' },
    { kind: 'shop', sign: 'Bakarkhani', title: 'The bread of two lovers', text: 'A hard, crisp bread that old Dhaka is proud of. The legend says that it carries the names of Aga Bakar, a general, and Khani Begum, the dancer he loved and lost.', link: 'https://en.wikipedia.org/wiki/Bakarkhani' },
    { kind: 'plaque', sign: 'Curzon Hall', title: 'Students for their language', text: 'In 1948 the state wanted Urdu, not Bengali. Students protested in this hall. The fight for their language later led to a country of their own.', link: 'https://en.wikipedia.org/wiki/Curzon_Hall' },
    { kind: 'plaque', sign: '21 February', title: 'They died for a language', text: 'On 21 February 1952 people in Dhaka marched for the right to use Bengali. Police shot at them, and five died. Since 1999 the whole world marks this day as Mother Language Day.', link: 'https://en.wikipedia.org/wiki/International_Mother_Language_Day' },
    { kind: 'gem', sign: 'Jamdani', title: 'Flowers woven by hand', text: 'Near Dhaka, weavers put every flower into the fine cotton by hand, with small bamboo sticks. UNESCO put jamdani on its heritage list in 2013.', link: 'https://en.wikipedia.org/wiki/Jamdani' },
    { kind: 'lantern', sign: 'Shakrain', title: 'War of the kites', text: 'In the middle of January the roofs of old Dhaka are full of people with kites, who try to cut each other\'s strings. At night fireworks take over the sky.', link: 'https://en.wikipedia.org/wiki/Shakrain' },
    { kind: 'gem', sign: 'Muhammad Yunus', title: '27 dollars', text: 'In 1976 Muhammad Yunus lent 27 dollars of his own to 42 women in a village. From that idea grew the Grameen Bank, and the Nobel Peace Prize of 2006.', link: 'https://en.wikipedia.org/wiki/Muhammad_Yunus' },
  ],
  places: [{ name: 'National Parliament House', is: 'The parliament by Louis Kahn, where light falls through circles and triangles', at: [45.6, 9.4, -6], find: 'Jatiya Sangsad Bhaban, Dhaka' }, { name: 'Ahsan Manzil', is: 'The pink palace of the Nawabs of Dhaka', at: [45.5, 8.2, 11.2] }, { name: 'Lalbagh Fort', is: 'A fort begun in 1678 and never finished', at: [-28.1, 6.1, 2.4] }, { name: 'Curzon Hall', is: 'University hall, in 1948 students stood up for the Bengali language here', at: [27.6, 6.5, -7.4] }, { name: 'Star Mosque', is: 'Small mosque covered in blue stars made of broken china', at: [27.3, 4.7, 7.6], find: 'Star Mosque (Tara Masjid), Dhaka' }, { name: 'Hatirjheel', is: 'The Lake of the Elephant, open to everybody since 2013', at: [5, 5.6, -24.4] }, { name: 'Sadarghat', is: 'The river harbour, hundreds of boats leave here for the south', at: [3.6, 3, 24.8], find: 'Sadarghat Launch Terminal, Dhaka' }],
  landmarks(kit) {
    const turn = (...a) => turned(kit, ...a), face = (...a) => side(kit, ...a);
    const { THREE, add, slab, std, box, block, beam, beacon, solid, glow, rnd, greenTree, quietTree, parkMat, onMode, inside } = kit;
    const lake = kit.water(std({}), { scale: 2 }), cool = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), warm = cool.clone(), bank = std({}), white = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide, emissive: '#4aa8ff' });
    onMode((mode, c) => { lake.color.set(c.lake); cool.color.set(c.arch); warm.color.set(c.warm); bank.color.set(c.bank); white.color.set(c.bridge); white.emissiveIntensity = mode === 'night' ? 0.55 : 0; });
    // openings are dark by day and lit at night; all of one colour are one mesh
    const mesh = (m) => { const p = []; return { put: (a, b, c, d) => p.push(...a, ...b, ...c, ...a, ...c, ...d), done: () => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); add(g, m); } }; }, dark = mesh(warm), slot = mesh(cool), ribs = mesh(white);

    // National Parliament House: eight concrete blocks around a taller octagon, with white marble lines
    { const X = 45.6, Z = -6, C = '#a7acaa', C2 = '#999f9e', M = '#f2f4f2', H = 6.2, y = 0;
      add(slab(23.6, 22.4, 3, 0.06), std({ color: '#b9654c' }), X, -0.05, Z); add(slab(22.9, 21.7, 2.8, 0.05), lake, X, 0.02, Z);
      // a free-standing outer wall with holes. ang turns it, out is the distance from the middle
      const screen = (cx, cz, ang, out, w, h, holes) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h); s.lineTo(-w / 2, h); s.closePath(); const spans = [];
        for (const [kind, u, v, a, b] of holes) { const q = new THREE.Shape(); if (kind === 'o') { q.absarc(u, v, a, 0, PI * 2); spans.push((t) => (abs(t - v) < a ? [u - Math.sqrt(a * a - (t - v) ** 2), u + Math.sqrt(a * a - (t - v) ** 2)] : 0)); } else if (kind === 'v') { q.moveTo(u - a, v); q.lineTo(u + a, v); q.lineTo(u, v + b); q.closePath(); spans.push((t) => (t > v && t < v + b ? [u - a * (1 - (t - v) / b), u + a * (1 - (t - v) / b)] : 0)); } else { q.moveTo(u - a, v); q.lineTo(u + a, v); q.lineTo(u + a, v + b); q.lineTo(u - a, v + b); q.closePath(); spans.push((t) => (t > v && t < v + b ? [u - a, u + a] : 0)); } s.holes.push(q); }
        const o = add(new THREE.ExtrudeGeometry(s, { depth: 0.3, bevelEnabled: false, curveSegments: 24 }).translate(0, 0, out).rotateY(ang), std({ color: C }), cx, y, cz); o.castShadow = true;
        const c = cos(ang), n = sin(ang), P = (u, v, d) => [cx + u * c + d * n, y + v, cz - u * n + d * c], line = (a, b, v) => b - a > 0.05 && solid(P(a, v, out + 0.31), P(b, v, out + 0.31), P(b, v + 0.05, out + 0.31), P(a, v + 0.05, out + 0.31), M);
        for (let v = 0.6; v < h; v += 0.62) { let from = -w / 2; for (const [a, b] of spans.map((f) => f(v)).filter(Boolean).sort((p, q) => p[0] - q[0])) { line(from, a, v); from = b; } line(from, w / 2, v); }
        solid(P(-w / 2, h + 0.01, out), P(w / 2, h + 0.01, out), P(w / 2, h + 0.01, out + 0.3), P(-w / 2, h + 0.01, out + 0.3), M); slot.put(P(-w * 0.46, 0.1, out - 0.06), P(w * 0.46, 0.1, out - 0.06), P(w * 0.46, h * 0.95, out - 0.06), P(-w * 0.46, h * 0.95, out - 0.06)); };
      const prism = (cx, cz, ang, w, d, h, col) => { const c = cos(ang), n = sin(ang), P = (u, v, q) => [cx + u * c + q * n, y + v, cz - u * n + q * c], E = [[-w / 2, d / 2], [w / 2, d / 2], [w / 2, -d / 2], [-w / 2, -d / 2]]; each(4, (k) => { const [a, b] = [E[k], E[(k + 1) % 4]]; solid(P(a[0], 0, a[1]), P(b[0], 0, b[1]), P(b[0], h, b[1]), P(a[0], h, a[1]), col); }); solid(...E.map(([a, b]) => P(a, h, b)), '#c3c8c6'); };
      const drum = (cx, cz, r, h, N, col = C, gap = 0.62) => { turn(cx, y, cz, [[0, r], [h, r], [h, 0]], [col, '#c3c8c6'], -1, N); for (let v = 0.6; v < h; v += gap) turn(cx, y + v, cz, [[0, r + 0.02], [0.05, r + 0.02]], M, -1, N); turn(cx, y + h - 0.02, cz, [[0, r + 0.03], [0.1, r + 0.03], [0.1, r - 0.14]], M, -1, N); };
      // the assembly hall in the middle
      drum(X, Z, 4.5, 8.1, 16, C2); each(8, (k) => { const a = (k / 8) * TAU, c = cos(a), n = sin(a), P = (u, v, d) => [X + c * d - n * u, y + v, Z + n * d + c * u]; slot.put(P(-0.85, 6.7, 4.52), P(0.85, 6.7, 4.52), P(0.85, 7.7, 4.52), P(-0.85, 7.7, 4.52)); }); turn(X, y + 8.15, Z, [[0, 3.7], [0.35, 3.7], [0.75, 1.7], [0.75, 0]], ['#d5dad8', '#c3c8c6', '#dfe3e1'], -1, 8);
      // four office blocks on the diagonals
      each(4, (k) => { const a = PI / 4 + (k * PI) / 2, cx = X + sin(a) * 5.7, cz = Z + cos(a) * 5.7; prism(cx, cz, a, 3.5, 4, H - 0.15, C2); screen(cx, cz, a, 2.15, 4.3, H, [['o', 0, 3.7, 1.45], ['r', 0, 0.5, 0.9, 1.1]]);
        screen(cx, cz, a + PI / 2, 1.85, 4.3, H, [['v', 0.1, 1.5, 1.5, 3.2]]); screen(cx, cz, a - PI / 2, 1.85, 4.3, H, [['v', -0.1, 1.5, 1.5, 3.2]]); });
      // the prayer hall on the south, turned a little toward Mecca, then the north entrance and two rounded blocks
      const hall = (cx, cz, ang, s, h) => { prism(cx, cz, ang, s, s, h - 0.25, C); each(4, (k) => { const a = ang + PI / 4 + (k * PI) / 2; drum(cx + sin(a) * s * 0.7, cz + cos(a) * s * 0.7, 0.86, h, 18); }); };
      hall(X, Z + 7.2, 0.14, 2.7, 5.9); { const c = cos(0.14), n = sin(0.14), P = (u, v) => [X + u * c + 1.37 * n, y + v, Z + 7.2 - u * n + 1.37 * c]; slot.put(P(-0.34, 0.9), P(0.34, 0.9), P(0.34, 4.9), P(-0.34, 4.9)); }
      prism(X, Z - 6.6, 0, 4.2, 3.6, 5.9, C); screen(X, Z - 6.6, PI, 1.9, 4.4, H, [['v', 0, 0.6, 1.5, 2.4], ['o', 0, 4.6, 0.9]]);
      for (const e of both) { prism(X + e * 6.4, Z, 0, 3.4, 2.9, 5.8, C); for (const s of both) drum(X + e * 7.7, Z + s * 1.15, 1.0, 5.9, 18); slot.put([X + e * 8.12, y + 0.8, Z + 0.24], [X + e * 8.12, y + 0.8, Z - 0.24], [X + e * 8.12, y + 5.2, Z - 0.24], [X + e * 8.12, y + 5.2, Z + 0.24]); }
      each(4, (k) => box(X, 0, Z + 9.9 + k * 0.42, 8.4 + k * 0.5, 0.5 - k * 0.11, 0.42, k % 2 ? '#b9654c' : '#c4755a')); for (const e of both) each(7, (k) => greenTree(X + e * (5.4 + k * 1), 0, Z + 11.35, 0.9 + rnd() * 0.4)); }

    // Ahsan Manzil, the pink palace
    { const X = 45.5, Z = 11.2, P = '#e2858a', P2 = '#d06f78', W = '#fbeeea', L = 16.4, D = 3.7, f1 = 1.3, f2 = 1.45, b = 0.22, top = b + f1 + f2; box(X, -0.03, Z, L + 0.7, b + 0.03, D + 0.7, '#cdb3a8'); box(X, b, Z, L, f1 + f2, D, P);
      for (const f of [0, 1, 2, 3]) { const s = face(X, Z, f), len = f % 2 ? D : L, o = (f % 2 ? L : D) / 2, n = f % 2 ? 3 : 15; for (let k = 0; k <= n; k++) { const u = (k / n - 0.5) * (len - 0.1); s.box(u, b, o, 0.13, f1 + f2 + 0.2, 0.14, W); if (k === n) break; const m = u + (len - 0.1) / n / 2, w = len / n - 0.34; for (const [y, h] of [[b, f1 - 0.28], [b + f1 + 0.14, f2 - 0.42]]) { s.nook(m, y, o, w + 0.14, h + 0.08, w, h, W, dark.put, 0, 8); } s.box(m, b + f1 + 0.12, o + 0.05, w + 0.1, 0.24, 0.05, W); }
        s.box(0, b + f1 - 0.03, o, len + 0.14, 0.12, 0.2, W); s.box(0, top - 0.02, o, len + 0.2, 0.13, 0.26, W); s.box(0, top + 0.1, o, len, 0.24, 0.1, P2); s.box(0, top + 0.34, o, len + 0.06, 0.06, 0.16, W); }
      box(X, top, Z, L, 0.04, D, '#d9c5bc'); for (const u of [-1, -0.36, 0.36, 1]) for (const v of both) turn(X + u * (L / 2 - 0.02), top + 0.1, Z + v * (D / 2), [[0, 0.2], [0.75, 0.2], [0.78, 0.27], [0.86, 0.27], [1, 0.17], [1.2, 0]], [P, W, W, P2, P2], -1, 8);
      const s = face(X, Z, 0); for (const [zz, dd] of [[D / 2 + 0.35, 0.9]]) { s.box(0, b, zz, 4.4, f1 + f2 + 0.3, dd, P); s.box(0, top + 0.26, zz, 4.6, 0.12, dd + 0.16, W); s.box(0, top + 0.38, zz, 2.7, 0.42, dd * 0.7, P); s.box(0, top + 0.8, zz, 2.9, 0.09, dd * 0.8, W); for (const u of [-1.35, 0, 1.35]) { s.nook(u, b + f1 + 0.1, zz + dd / 2, 1.08, 1.3, 0.9, 1.2, W, dark.put, 0, 10); } for (const u of [-2.1, -0.68, 0.68, 2.1]) s.box(u, b, zz + dd / 2, 0.16, f1 + f2 + 0.3, 0.12, W); }
      each(9, (k) => { const z0 = Z + D / 2 + 0.95 + k * 0.27, h = (b + f1 - 0.06) * (1 - k / 9); box(X, -0.03, z0, 2.5 + k * 0.17, h, 0.27, k % 2 ? '#f0d9d2' : '#e4c6be'); for (const e of both) box(X + e * (1.35 + k * 0.085), -0.03, z0, 0.17, h + 0.26, 0.27, P); });
      // the dome, in the shape of a lotus bud
      box(X, top, Z, 3.3, 0.75, 3.3, P); box(X, top + 0.75, Z, 3.5, 0.1, 3.5, W); turn(X, top + 0.85, Z, [[0, 1.55], [0.95, 1.5], [0.95, 1.68], [1.07, 1.68], [1.07, 1.45]], [P, W, W, W], -1, 8);
      each(8, (k) => { const a = (k / 8) * TAU, c = cos(a), n = sin(a), q = (u, v) => [X + c * 1.45 - n * u, top + 0.95 + v, Z + n * 1.45 + c * u]; dark.put(q(-0.27, 0), q(0.27, 0), q(0.27, 0.45), q(-0.27, 0.45)); dark.put(q(-0.27, 0.45), q(0.27, 0.45), q(0.13, 0.66), q(-0.13, 0.66)); });
      turn(X, top + 1.92, Z, bulb(1.5, 2.2), P2, -1, 24); each(8, (k) => { const a = ((k + 0.5) / 8) * TAU, pr = bulb(1.52, 2.2); each(6, (j) => { const g = ([h, r]) => [X + cos(a) * r, top + 1.92 + h, Z + sin(a) * r]; beam(g(pr[j]), g(pr[j + 1]), 0.08, W); }); }); turn(X, top + 4.02, Z, [[0, 0.12], [0.12, 0.2], [0.24, 0.1], [0.34, 0.14], [0.85, 0]], '#e9c25a', -1, 10);
      box(X, -0.02, Z + 5.9, 2.4, 0.04, 2.6, '#e6d8c6'); for (const e of both) { kit.lawn(X + e * 5, -0.02, Z + 4.4, 6.6, 3.4); each(5, (k) => palm(kit, X + e * (2.6 + k * 1.45), -0.03, Z + 6.2, 1.7 + rnd() * 0.5)); box(X + e * 5, 0, Z + 4.6, 5.4, 0.12, 0.3, '#e8657f'); box(X + e * 5, 0, Z + 5.1, 5.4, 0.1, 0.3, '#f3c84a'); }
      each(6, (k) => box(X, -1.2, 18 + k * 0.42, 9 - k * 0.1, 1.05 - k * 0.2, 0.44, k % 2 ? '#c9b9aa' : '#d9cbbd')); }   // the steps down to the river

    // Lalbagh Fort on the left
    { const X = -28.1, S = '#e3cba6', S2 = '#cfb08a', R = '#c08066', T = '#efe0c4', K = '#9c7440'; add(slab(8, 31, 1.6, 0.05), parkMat, X, 0, -0.4);
      box(X, 0.05, 0.2, 1.7, 0.05, 21.6, '#d8c6aa'); add(slab(0.95, 21.2, 0.2, 0.06), lake, X, 0.06, 0.2); for (const z of [9, 7.4, -2.2]) turn(X, 0.1, z, [[0, 0.16], [0.22, 0.1], [0.24, 0.02], [0.6, 0.015]], ['#efe6d2', '#efe6d2', '#dff3fa'], -1, 8);
      const dome = (x, y, z, r, h, col, n = 16) => { turn(x, y, z, bulb(r, h), col, -1, n); turn(x, y + h - 0.05, z, [[0, r * 0.14], [r * 0.2, r * 0.16], [r * 0.3, 0.02], [r * 0.7, 0]], '#d8b25a', -1, 6); };
      const kiosk = (x, y, z, r, col) => { each(8, (k) => { const a = ((k + 0.5) / 8) * TAU; box(x + cos(a) * r, y, z + sin(a) * r, 0.07, 0.5, 0.07, T); }); turn(x, y + 0.5, z, [[0, r * 1.35], [0.07, r * 1.35], [0.1, r]], T, -1, 8); dome(x, y + 0.58, z, r * 0.98, r * 1.5, col, 8); };
      // the tomb, under a dark copper dome
      { const z = 2.4, w = 5.2, h = 2.1; box(X, 0.05, z, 6.6, 0.3, 6.6, '#d8c6aa'); box(X, 0.35, z, w, h, w, S); for (const f of [0, 1, 2, 3]) { const s = face(X, z, f), o = w / 2; s.box(0, 0.35, o, 1.9, h + 0.35, 0.2, T); s.nook(0, 0.35, o + 0.1, 1.25, 1.95, 0.8, 1.45, S2, dark.put, 1, 10); for (const u of [-1.6, 1.6]) { s.nook(u, 0.45, o, 0.86, 1.4, 0.56, 1.1, T, dark.put, 1, 8); s.box(u, 1.98, o, 0.95, 0.3, 0.05, S2); } s.box(0, 0.35 + h, o, w + 0.12, 0.1, 0.22, T); for (let k = -8; k <= 8; k++) if (abs(k) > 2) s.box(k * 0.29, 0.45 + h, o, 0.17, 0.2, 0.09, S2); }
        four((a, b) => { const x = X + a * w / 2, q = z + b * w / 2; turn(x, 0.05, q, [[0, 0.52], [0.3, 0.52], [0.3, 0.42], [1.4, 0.42], [1.4, 0.48], [1.5, 0.48], [1.5, 0.42], [2.75, 0.42], [2.75, 0.52], [2.85, 0.52], [2.85, 0]], S, -1, 8); kiosk(x, 2.9, q, 0.36, K); });
        turn(X, 0.35 + h, z, [[0, 1.45], [0.4, 1.45], [0.4, 1.55], [0.5, 1.55]], [T, S2, S2], -1, 8); turn(X, 0.85 + h, z, [[0, 1.42], [0.35, 1.46], [0.8, 1.3], [1.25, 0.95], [1.6, 0.5], [1.8, 0.14], [1.8, 0]], K, -1, 8); turn(X, 2.6 + h, z, [[0, 0.1], [0.12, 0.2], [0.25, 0.08], [0.36, 0.13], [0.9, 0]], '#d8b25a', -1, 8); }
      // the south gate
      { const z = 12.8, s = face(X, z, 0), b = face(X, z, 2); box(X, 0.05, z, 4.6, 2.9, 1.9, R); box(X, 2.95, z, 3, 0.75, 1.7, R); for (const e of both) box(X + e * 3.1, 0.05, z - 0.2, 1.7, 1.4, 0.7, R); for (const e of both) box(X + e * 3.1, 1.45, z - 0.2, 1.74, 0.1, 0.8, T);
        for (const q of [s, b]) { q.box(0, 0.05, 0.96, 2.4, 3.3, 0.14, '#cf9478'); q.nook(0, 0.05, 1.023, 1.7, 2.9, 1.45, 2.65, T, '#a9654f', 1, 12); q.arch(0, 0.05, 1.055, 0.85, 1.4, dark.put, 1, 8); for (const u of [-1.72, 1.72]) for (const y of [0.35, 1.3, 2.15]) { q.nook(u, y, 0.95, 0.72, 0.72, 0.5, 0.56, T, dark.put, 1, 6); } for (const u of [-0.42, 0, 0.42]) q.arch(u, 1.75, 1.056, 0.24, 0.42, dark.put, 1, 6); q.box(0, 2.95, 0.9, 4.75, 0.1, 0.24, T); q.box(0, 3.7, 0.8, 3.1, 0.1, 0.24, T); }
        for (const u of [-1.35, 1.35]) for (const v of [-0.95, 0.95]) { turn(X + u, 0.05, z + v, [[0, 0.17], [4.3, 0.13], [4.3, 0.2], [4.4, 0.2]], [R, T, T], -1, 8); kiosk(X + u, 4.4, z + v, 0.14, T); } for (const e of both) for (const v of [-0.95, 0.95]) { turn(X + e * 2.3, 0.05, z + v, [[0, 0.24], [3.1, 0.2], [3.1, 0.3], [3.2, 0.3], [3.2, 0]], [R, T, T, T], -1, 8); dome(X + e * 2.3, 3.2, z + v, 0.24, 0.5, T, 8); } }
      // the audience hall, with a curved Bengali roof
      { const z = -5.4, W = 5.6, D = 2.6; box(X, 0.05, z, W + 0.5, 0.2, D + 0.5, '#d8c6aa'); box(X, 0.25, z, W, 2.5, D, '#d79f82'); for (const f of [0, 1, 2, 3]) { const s = face(X, z, f), n = f % 2 ? 2 : 5, L = f % 2 ? D : W, o = (f % 2 ? W : D) / 2; each(n, (k) => { for (const [y, h] of [[0.3, 0.95], [1.6, 0.85]]) { const u = ((k + 0.5) / n - 0.5) * L; s.nook(u, y, o, L / n * 0.78, h + 0.1, L / n * 0.56, h, T, dark.put, 1, 6); } }); s.box(0, 1.42, o, L + 0.1, 0.08, 0.24, T); s.box(0, 2.72, o, L + 0.12, 0.1, 0.3, T); }
        each(10, (k) => { const p = (t, s, r) => [X + t * 1.7, 2.82 + 0.55 * (1 - t * t) + r, z + s], a = -1 + k / 5, b = a + 0.2; for (const s of both) solid(p(a, s * 1.1, -0.1), p(b, s * 1.1, -0.1), p(b, 0, 0.4), p(a, 0, 0.4), '#b46a52'); for (const s of [-1.1, 1.1]) solid([X + a * 1.7, 2.75, z + s], [X + b * 1.7, 2.75, z + s], p(b, s, -0.1), p(a, s, -0.1), T); }); for (const e of both) kiosk(X + e * 2.3, 2.82, z, 0.32, T); }
      // the three-domed mosque, its doors facing east
      { const z = -11.6, W = 6.4, D = 2.9; box(X, 0.05, z, D + 1.2, 0.2, W + 0.8, '#d8c6aa'); box(X, 0.25, z, D, 1.9, W, '#d79f82'); for (const f of [1, 3]) { const s = face(X, z, f), o = D / 2; s.box(0, 0.25, o, 1.9, 2.2, 0.16, '#cf9478'); for (const [u, w, h, k] of [[0, 1.2, 1.8, 0.092], [-2, 1.05, 1.35, 0.012], [2, 1.05, 1.35, 0.012]]) { s.nook(u, 0.25, o + k, w, h, w * 0.7, h * 0.8, T, dark.put, 1, 8); } s.box(0, 2.1, o, W + 0.1, 0.1, 0.24, T); } for (const f of [0, 2]) face(X, z, f).box(0, 2.1, W / 2, D + 0.1, 0.1, 0.24, T);
        for (const [q, r] of [[0, 1], [-2.05, 0.8], [2.05, 0.8]]) { turn(X, 2.15, z + q, [[0, r * 1.05], [0.32, r * 1.05], [0.32, r * 0.9]], [S2, T], -1, 12); dome(X, 2.45, z + q, r, r * 1.25, T, 20); } four((a, b) => { turn(X + a * D / 2, 0.05, z + b * W / 2, [[0, 0.28], [2.5, 0.24], [2.5, 0.33], [2.6, 0.33]], ['#d79f82', T, T], -1, 8); kiosk(X + a * D / 2, 2.65, z + b * W / 2, 0.2, T); }); } }

    // Curzon Hall: red brick with cream lines
    { const X = 27.6, Z = -7.4, R = '#a8422f', R2 = '#8f3627', T = '#f0dcc0', s = face(X, Z, 1), k0 = face(X, Z, 3), L = 14.6; add(slab(8, 16.6, 1.6, 0.05), parkMat, X + 0.5, 0, Z);
      const kiosk = (u, y, o, r) => { const [x, , z] = s.at(u, 0, o); box(x, y, z, r * 2.5, 0.1, r * 2.5, T); four((a, b) => box(x + a * r, y + 0.1, z + b * r, r * 0.3, r * 1.5, r * 0.3, R)); box(x, y + 0.1 + r * 1.5, z, r * 2.9, 0.07, r * 2.9, T); turn(x, y + 0.17 + r * 1.5, z, bulb(r * 1.02, r * 1.5), '#e6ddd0', -1, 14); turn(x, y + 0.1 + r * 3, z, [[0, 0.05], [0.3, 0]], '#d8b25a', -1, 5); };
      s.box(0, 0.05, 0, L + 0.4, 0.22, 4.6, '#cdb79c'); s.box(0, 0.27, 0, L, 2.7, 3.2, R); for (const e of both) s.box(e * (L / 2 - 1.1), 0.27, 0, 2.3, 2.9, 4.2, R);
      for (const [f, q] of [[1, s], [3, k0]]) { for (const e of both) each(4, (k) => { const u = e * (2.45 + k * 0.86); for (const [y, h] of [[0.3, 1.05], [1.7, 0.95]]) { q.nook(u, y, 1.6, 0.74, h + 0.1, 0.56, h, T, dark.put, 1, 8); } q.box(u + 0.43 * e, 0.27, 1.62, 0.12, 2.7, 0.1, R2); });
        for (const e of both) for (const du of [-0.55, 0.55]) for (const [y, h] of [[0.4, 1.0], [1.75, 1.0]]) { const u = e * (L / 2 - 1.1) + du; q.nook(u, y, 2.1, 0.72, h + 0.1, 0.52, h, T, dark.put, 1, 8); }
        q.box(0, 1.5, 1.6, L - 4.4, 0.1, 0.3, T); q.box(0, 2.92, 1.7, L - 4.4, 0.08, 0.5, T); q.box(0, 3, 1.6, L - 4.4, 0.24, 0.1, R2); for (const e of both) { q.box(e * (L / 2 - 1.1), 1.55, 2.1, 2.4, 0.1, 0.2, T); q.box(e * (L / 2 - 1.1), 3.12, 2.1, 2.6, 0.08, 0.5, T); } }
      for (const f of [0, 2]) { const q = face(X, Z, f); for (const du of [-1.3, 0, 1.3]) for (const [y, h] of [[0.4, 1.0], [1.75, 1.0]]) { q.nook(du, y, L / 2 + 0.05, 0.8, h + 0.1, 0.58, h, T, dark.put, 1, 8); } q.box(0, 1.55, L / 2 + 0.06, 4.2, 0.1, 0.16, T); q.box(0, 3.12, L / 2, 4.5, 0.08, 0.4, T); }
      s.box(0, 0.27, 0, 3.7, 4.1, 4.9, R); for (const q of [s, k0]) { q.box(0, 0.27, 2.47, 2.3, 3.9, 0.16, R2); q.nook(0, 0.27, 2.55, 1.85, 3.3, 1.5, 2.95, T, '#7d3024', 1, 12); q.arch(0, 0.27, 2.582, 0.86, 1.5, dark.put, 1, 8); for (const u of [-0.42, 0, 0.42]) q.arch(u, 2, 2.583, 0.3, 0.6, dark.put, 1, 6); for (const u of [-1.5, 1.5]) for (const y of [0.5, 1.8, 3]) { q.nook(u, y, 2.45, 0.46, 0.95, 0.32, 0.8, T, dark.put, 1, 6); } } s.box(0, 4.37, 0, 4.2, 0.09, 5.4, T); s.box(0, 4.46, 0, 3.6, 0.3, 4.8, R2); s.box(0, 4.76, 0, 3.7, 0.06, 4.9, T);
      four((u, o) => { kiosk(u * 1.55, 4.8, o * 2.1, 0.34); kiosk(u * (L / 2 - 1.95), 3.2, o * 1.75, 0.27); kiosk(u * (L / 2 - 0.3), 3.2, o * 1.75, 0.27); }); }

    // the Star Mosque: white marble with blue stars
    { const X = 27.3, Z = 7.6, W = '#fbfcfb', B = '#2f74c8', B2 = '#5fa6e0', L = 9.2, D = 3.1, s = face(X, Z, 1), star = (at, r, col) => { const p = (k) => { const a = PI / 2 + (k * PI) / 5, q = k % 2 ? r * 0.46 : r * 1.12; return at(cos(a) * q, sin(a) * q); }; for (let k = 0; k < 10; k += 2) solid(at(0, 0), p(k - 1), p(k), p(k + 1), col); };
      add(slab(8, 12, 1.6, 0.05), parkMat, X + 0.6, 0, Z); s.box(0, 0.05, 0.9, L + 1.4, 0.16, D + 3, '#e6ecee'); s.box(0, 0.21, 0, L, 2, D, W);
      for (const f of [0, 1, 2, 3]) { const q = face(X, Z, f), n = f % 2 ? 5 : 2, len = f % 2 ? L : D, o = (f % 2 ? D : L) / 2; each(n, (k) => { const u = ((k + 0.5) / n - 0.5) * len; q.nook(u, 0.21, o, len / n * 0.76, 1.45, len / n * 0.68, 1.36, B2, W, 1, 10); q.arch(u, 0.21, o + 0.036, len / n * 0.52, 1.18, dark.put, 1, 10); }); each(n + 1, (k) => { const u = (k / n - 0.5) * (len - 0.16); q.box(u, 0.21, o, 0.13, 2.1, 0.1, W); star((a, b) => q.at(u + a, 1.35 + b, o + 0.062), 0.1, B); star((a, b) => q.at(u + a, 0.8 + b, o + 0.062), 0.08, B2); });
        q.box(0, 2.18, o, len + 0.12, 0.07, 0.24, B2); q.box(0, 2.25, o, len + 0.06, 0.26, 0.1, W); each(round(len / 0.42), (k) => star((a, b) => q.at((k + 0.5) * 0.42 - len / 2 + a, 1.94 + b, o + 0.02), 0.1, k % 2 ? B : B2)); each(round(len / 0.3), (k) => q.box((k + 0.5) * 0.3 - len / 2, 2.5, o, 0.15, 0.12, 0.08, W)); }
      s.box(0, 2.2, D / 2, 1.9, 0.62, 0.14, W); s.box(0, 2.82, D / 2, 2, 0.07, 0.2, B2); star((a, b) => s.at(a, 2.5 + b, D / 2 + 0.075), 0.22, B);
      for (const [u, r] of [[0, 0.98], [-1.86, 0.74], [1.86, 0.74], [-3.5, 0.74], [3.5, 0.74]]) { const [x, , z] = s.at(u, 0, 0), y = 2.24, h = r * 1.35, pr = bulb(r, h); turn(x, y, z, [[0, r * 1.06], [0.3, r * 1.06], [0.3, r * 0.92]], [W, B2], -1, 24); turn(x, y + 0.3, z, pr, W, -1, 28);
        each(4, (j) => { const n = [11, 10, 8, 5][j], [ha, ra] = pr[j + 1], [hb, rb] = pr[j + 2], hm = (ha + hb) / 2, rm = (ra + rb) / 2, l = hypot(hb - ha, rb - ra), uy = (hb - ha) / l, ur = (rb - ra) / l; each(n, (k) => { const t = ((k + (j % 2) / 2) / n) * TAU, c = cos(t), q = sin(t); star((a, b) => [x + c * (rm + ur * b + uy * 0.035) - q * a, y + 0.3 + hm + uy * b - ur * 0.035, z + q * (rm + ur * b + uy * 0.035) + c * a], r * 0.13, (k + j) % 3 ? B : B2); }); }); turn(x, y + 0.27 + h, z, [[0, 0.06], [0.1, 0.12], [0.2, 0.05], [0.5, 0]], '#e6c05a', -1, 8); }
      four((u, o) => { const [x, , z] = s.at(u * L / 2, 0, o * D / 2); turn(x, 0.05, z, [[0, 0.24], [2.6, 0.21], [2.6, 0.3], [2.7, 0.3]], [W, B2, B2], -1, 8); turn(x, 2.7, z, bulb(0.24, 0.45), W, -1, 12); turn(x, 3.1, z, [[0, 0.04], [0.25, 0]], '#e6c05a', -1, 5); });
      const fx = X + 3.05; for (const [r, y, m] of [[1.18, 0.26, 0], [1, 0.3, 1]]) { const p = (k) => { const a = (k * PI) / 5, q = k % 2 ? r * 0.48 : r; return [fx + cos(a) * q, y, Z + sin(a) * q]; }; each(10, (k) => { if (m) glow(p(k + 1), p(k), [fx, y, Z], [fx, y, Z], '#4fb4dc'); else { solid(p(k + 1), p(k), [fx, y, Z], [fx, y, Z], W); const [a, b] = [p(k), p(k + 1)]; solid([a[0], 0.2, a[2]], [b[0], 0.2, b[2]], b, a, B); } }); } turn(fx, 0.3, Z, [[0, 0.12], [0.3, 0.05], [0.7, 0.02]], [W, '#dff3fa'], -1, 8); }

    // Hatirjheel behind the city: a road bridge under white arches, lit blue at night
    { add(slab(100, 9, 2, 0.8), bank, 10, -1.2, -35.4); const A = [-13, -17.6], B = [23, -31.2], l = hypot(B[0] - A[0], B[1] - A[1]), nx = -(B[1] - A[1]) / l, nz = (B[0] - A[0]) / l, at = (t, y, s = 0) => [A[0] + (B[0] - A[0]) * t + nx * s, y, A[1] + (B[1] - A[1]) * t + nz * s], lift = (t) => 0.1 + 1.5 * sin(PI * t) - 0.35 * t, N = 24;
      each(N, (k) => { const a = k / N, b = (k + 1) / N; for (const s of [-1.05, 1.05]) { beam(at(a, lift(a), s), at(b, lift(b), s), 0.34, '#dfe6e8'); beam(at(a, lift(a) + 0.42, s), at(b, lift(b) + 0.42, s), 0.07, '#b9c6cc'); } solid(at(a, lift(a) + 0.12, 1), at(b, lift(b) + 0.12, 1), at(b, lift(b) + 0.12, -1), at(a, lift(a) + 0.12, -1), '#6d757c'); });
      each(3, (m) => { const u = (q) => 0.1 + (m + q) * 0.8 / 3, rise = [2.6, 3.6, 2.6][m]; for (const s of [-1.15, 1.15]) each(14, (k) => { const a = k / 14, b = (k + 1) / 14, y = (q) => lift(u(q)) + 4 * rise * q * (1 - q), p = at(u(a), y(a), s), r = at(u(b), y(b), s), W = 0.13; ribs.put([p[0], p[1] - W, p[2]], [r[0], r[1] - W, r[2]], [r[0], r[1] + W, r[2]], [p[0], p[1] + W, p[2]]); ribs.put([p[0] - nx * W, p[1], p[2] - nz * W], [r[0] - nx * W, r[1], r[2] - nz * W], [r[0] + nx * W, r[1], r[2] + nz * W], [p[0] + nx * W, p[1], p[2] + nz * W]); if (k) beam(at(u(a), lift(u(a)), s), p, 0.04, '#e6eef0'); }); });
      for (const t of [0.1, 0.367, 0.633, 0.9]) for (const s of [-0.8, 0.8]) beam(at(t, -1.2, s), at(t, lift(t), s), 0.5, '#c9d2d4');
      for (let k = 0; k < 46; k++) { const x = -33.9 + k * 1.98, z = -32.6 + (k % 2) * 0.3, w = 1.5 + rnd() * 0.45, h = 1.8 + rnd() * 3.2 + (k % 7 === 3 ? 1.6 : 0), c = k % 4 === 1 ? BRICK[k % 3] : k % 3 ? CONCRETE[k % 4] : LIME[k % 7]; if (abs(x - 23) < 1.9 || !inside(x, z, 1.1)) continue; block(x, -0.4, z, w, h, 1.3, c); for (let q = 1; q * 0.8 < h; q++) box(x, -0.4 + q * 0.8, z, w + 0.08, 0.06, 1.38, TRIM); box(x + w * 0.2, h - 0.4, z, w * 0.4, 0.4, 0.6, c); tank(kit, x - w * 0.25, h - 0.4, z, -1, 1.6); }
      each(40, (k) => greenTree(-34 + k * 2.3, -0.4, -31.35 + rnd() * 0.2, 0.6 + rnd() * 0.5)); }

    // Sadarghat: floating jetties with launches side by side
    for (const x of [-17, -7.5, 2, 11.5]) { box(x, -1.2, 19.9, 8.6, 0.42, 1.5, '#7f8f96'); box(x, -0.78, 19.9, 8.7, 0.06, 1.6, '#c9bfa8'); solid([x - 0.5, 0, 17.95], [x + 0.5, 0, 17.95], [x + 0.5, -0.7, 19.3], [x - 0.5, -0.7, 19.3], '#a08a6c'); for (const e of [-3.9, 3.9]) { box(x + e, -0.72, 20.5, 0.12, 0.5, 0.12, '#f0b52c'); box(x + e, -1.2, 19, 0.2, 1.3, 0.2, '#5f6a70'); } }
    [-19, -16.8, 3.6, 5.8, 13].forEach((x, k) => launch(kit, (l, y, s) => [x - s, y, 24.8 + l], (l, y, s, a, h, d, c, w) => (w ? block : box)(x - s, y, 24.8 + l, d, h, a, c, -1), k));
    [[[-32, 31.6], [26, 31.6], 1.6], [[52, 27.2], [22, 29.8], 1.3]].forEach(([a, b, v], k) => kit.sail([a, b], v, () => launch(kit, (l, y, s) => [l, y, s], (l, y, s, w, h, d, c, q) => (q ? block : box)(l, y, s, w, h, d, c, -1), k + 1)));
    [[-9, 23], [-5.5, 27.6], [18.5, 22], [22.5, 25], [33, 23.4], [46, 30.6], [28, 28.4], [-1.5, 24]].forEach(([x, z], k) => { const a = (k % 2 ? 2.7 : 0.3) + k * 0.12, c = cos(a) * 4, n = sin(a) * 2; kit.sail([[x - c, z + n], [x + c, z - n]], 0.45, () => nouka(kit, (l, y, s) => [l * 0.92, y, s * 1.1], k)); });
    kit.sail([[-30, -23], [-6, -26]], 1.1, () => { box(0, -1.25, 0, 2.6, 0.4, 0.8, '#f2f5f5'); box(0, -0.86, 0, 2.3, 0.1, 0.84, '#e8772e'); for (const l of [-1, -0.3, 0.4, 1]) for (const s of [-0.35, 0.35]) box(l, -0.8, s, 0.04, 0.5, 0.04, '#dfe6e8'); box(0, -0.32, 0, 2.4, 0.07, 0.9, '#2a8f9a'); });
    // a river island with white kash grass
    { const X = 53.2, Z = 25.4; add(slab(7, 6, 2.6, 0.7), bank, X - 0.4, -1.2, Z + 0.6); each(90, (k) => { const a = rnd() * TAU, r = Math.sqrt(rnd()) * 2.5, x = X - 0.4 + cos(a) * r, z = Z + 0.6 + sin(a) * r * 0.85, h = 0.45 + rnd() * 0.4, t = rnd() * 0.16; beam([x, -0.5, z], [x + t, -0.5 + h, z], 0.03, '#8fae62'); beam([x + t, -0.5 + h, z], [x + t * 1.9, -0.2 + h, z], 0.075, '#f7f5ee'); }); palm(kit, X + 1, -0.5, Z - 0.6, 2.6); palm(kit, X + 0.3, -0.5, Z - 1, 2.1); }
    [dark, slot, ribs].forEach((q) => q.done());
  },
  trees(kit) {
    const { rnd, quietTree, greenTree } = kit, any = (x, z, s) => (rnd() < 0.2 ? quietTree : greenTree)(x, 0, z, s);
    each(24, (k) => { const z = -14.6 + k * 1.24; for (const x of [-31.5, -24.7]) if (z < 11) any(x + rnd() * 0.3, z, 0.7 + rnd() * 0.4); });
    each(8, (k) => palm(kit, -29.9 + (k % 2) * 3.6, 0.05, 6.6 + floor(k / 2) * 1.1, 1.3 + rnd() * 0.4));
    each(30, (k) => { any(34.8 + k * 0.78, -17.4 + rnd() * 0.3, 0.9 + rnd() * 0.6); if (k < 22) greenTree(33.1 + rnd() * 0.4, 0, -16.5 + k * 1.02, 0.7 + rnd() * 0.5); });
    each(9, (k) => { any(34 + rnd() * 1.8, 8 + rnd() * 9, 1 + rnd() * 0.6); any(55.4 + rnd() * 1.8, 8 + rnd() * 9, 1 + rnd() * 0.6); });
    each(11, (k) => greenTree(37 + k * 1.75, 0, 8.4, 0.8 + rnd() * 0.3));
    each(7, (k) => { any(24.9 + k * 1.1, 14.6 + rnd() * 1.2, 0.8 + rnd() * 0.4); any(-34.8 + rnd() * 1.4, -16 + k * 5, 0.9 + rnd() * 0.5); });
    for (const x of [24.3, 32]) each(4, (k) => any(x, 1.4 + (k % 2) * 0.8 + (k > 1 ? 11.6 : 0), 0.7));
  },
  backdrop({ THREE, far, rnd, onMode }) {                   // the flat delta: a long hazy skyline under tall monsoon clouds
    const m = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }), all = [], g = new THREE.Group(); g.position.set(10, -4, -520); far.add(g);
    const part = (geo, x, y, key, z = 0) => { geo.translate(x, y, z); geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(geo.attributes.position.count * 3), 3)); const o = new THREE.Mesh(geo, m); g.add(o); all.push([geo, key]); };
    for (const [cx, cy, s] of [[-150, 44, 0.8], [30, 46, 1.1], [120, 40, 1], [215, 46, 0.75]]) each(20, (k) => { const a = rnd() * TAU, q = Math.sqrt(rnd()), r = (7 + rnd() * 9) * s; part(new THREE.CircleGeometry(r, 26), cx + cos(a) * q * 38 * s, cy + abs(sin(a)) * q * 30 * s * (1 - abs(cos(a)) * 0.4), 'cloud', -30 + k * 0.2); });
    each(130, (k) => { const x = -330 + k * 5.2 + rnd() * 3, near = Math.exp(-pow((x - 70) / 70, 2)) + 0.6 * Math.exp(-pow((x + 90) / 40, 2)), h = 17 + rnd() * 10 + near * rnd() * 26, w = 3.5 + rnd() * 5; part(new THREE.PlaneGeometry(w, h), x, h / 2, 'haze'); if (rnd() < 0.3) part(new THREE.PlaneGeometry(w * 0.4, 3), x, h + 1.5, 'haze'); });
    for (const [x, w, h] of [[62, 9, 60], [71, 5, 53], [92, 8, 50], [40, 7, 47]]) part(new THREE.PlaneGeometry(w, h), x, h / 2, 'haze', 0.5); part(new THREE.PlaneGeometry(0.8, 9), 62, 64, 'haze');
    onMode((mode, c, low) => { const k = new THREE.Color(), shade = new THREE.Color(c.shade), up = (y, a, b) => min(1, max(0, (y - a) / (b - a))); for (const [q, key] of all) { const a = q.attributes.color, to = new THREE.Color(c[key]); each(a.count, (j) => { const y = q.attributes.position.getY(j); if (key === 'cloud') k.copy(low).lerp(shade, up(y, 26, 44)).lerp(to, up(y, 42, 72)); else k.copy(low).lerp(to, up(y, 8, 40)); a.setXYZ(j, k.r, k.g, k.b); }); a.needsUpdate = true; } });
  },
  models: {
    // a small brick house with a room and pots on the roof
    house(kit, x, y, z, W, h, i) {
      const { box, pick } = kit, f = side(kit, x, z, 0, i);
      const c = pick(BRICK), H = h * 0.68, w = 0.9, d = 0.84; kit.block(x, y, z, w, H, d, c, i); f.box(0.02, y, d / 2, 0.16, H * 0.6, 0.03, pick(SHUTTER)); box(x, y + H * 0.8, z + 0.03, w + 0.08, 0.035, d + 0.1, TRIM, i); box(x, y + H, z, w + 0.03, 0.04, d + 0.03, TRIM, i); for (const [a, q, m, n] of [[0, d / 2, w, 0.03], [0, -d / 2, w, 0.03], [w / 2, 0, 0.03, d], [-w / 2, 0, 0.03, d]]) box(x + a, y + H, z + q, m, 0.1, n, c, i);
        box(x - 0.2, y + H, z - 0.16, 0.36, h - H - 0.03, 0.36, c, i); box(x - 0.2, y + h - 0.035, z - 0.16, 0.44, 0.035, 0.44, TRIM, i); tank(kit, x + 0.24, y + H + 0.03, z - 0.22, i, 0.8); plants(kit, x + 0.1, y + H + 0.03, z + 0.24, 0.6, 0.24, i);
    },
    // two old town houses with shutters and iron balconies
    shop(kit, x, y, z, W, h, i) {
      const { box, pick, rnd } = kit;
      const g = rnd() < 0.5 ? -1 : 1; for (const [u, w, t] of [[-0.23 * g, 0.54, h], [0.28 * g, 0.44, h * (0.62 + rnd() * 0.18)]]) { const X = x + u, d = 0.84, H = t - 0.2, n = max(2, round(H / 0.5)), s = H / n, c = pick(LIME), sh = pick(SHUTTER), zf = d / 2; box(X, y, z, w, H, d, c, i);
          for (const f of [0, 2]) { const q = side(kit, X, z, f, i); q.arch(0, y, zf + 0.01, w * 0.62, s * 0.84, f ? sh : '#5f7078', 0, 6); for (let k = 1; k < n; k++) { const Y = y + k * s; for (const e of w > 0.5 ? [-0.13, 0.13] : [0]) { q.arch(e, Y + 0.05, zf + 0.008, 0.21, s * 0.76, TRIM, 0, 6); q.arch(e, Y + 0.05, zf + 0.016, 0.15, s * 0.68, (k + (e > 0)) % 3 ? sh : '#56707c', 0, 6); } if (!f && k % 2) { q.box(0, Y, zf + 0.07, w * 0.94, 0.03, 0.15, TRIM); q.box(0, Y + 0.17, zf + 0.135, w * 0.94, 0.02, 0.02, '#2f3f44'); for (let b = -4; b <= 4; b++) q.box(b * w * 0.11, Y, zf + 0.135, 0.012, 0.18, 0.012, '#2f3f44'); } } }
          for (let k = 1; k <= n; k++) box(X, y + k * s - 0.025, z, w + 0.03, 0.045, d + 0.05, TRIM, i); const top = side(kit, X, z, 0, i); top.box(0, y + H, zf, w, 0.09, 0.05, c); top.arch(0, y + H + 0.02, zf + 0.03, w * 0.56, 0.18, TRIM, 0, 8); box(X, y + H, z - 0.2, w * 0.6, 0.2, 0.3, c, i); for (const f of [1, 3]) for (let k = 1; k < n; k++) for (const u of [-0.2, 0.2]) side(kit, X, z, f, i).box(u, y + (k + 0.25) * s, w / 2, 0.15, s * 0.5, 0.02, '#56707c'); }
        if (rnd() < 0.7) hang(kit, x, y, z, h, i, x + 0.02 * g, z + 0.58, h * 0.9);
    },
    office(kit, x, y, z, W, h, i) { brickFlats(kit, x, y, z, h, i); },
    // 25+: a bank office with a bowed front and a lift tower behind
    round(k, x, y, z, W, h, i) {
      const { box } = k, C = '#e4e7e2', p = min(0.75, h * 0.15), t = min(0.9, h * 0.13), H = h - p - t, rx = W * 0.47, rz = 0.45, n = max(4, round(H / 0.44)), N = W > 1.5 ? 24 : 16, Y = y + p, T = Y + H, A = '#2f7f8a', X = x + rx * 0.55, ring = (v, prof, col) => turned(k, x, v, z, prof, col, i, N, rx, rz), rib = (v, H, w) => { for (let q = 0; q < N; q += 2) { const a = ((q + 0.5) / N) * TAU; box(x + cos(a) * rx * 1.02, v, z + sin(a) * rz * 1.04, w, H, w, C, i); } };
      ring(y, [[0, 0.86], [p * 0.72, 0.86]], '#5f8796'); rib(y, p, 0.07); ring(y + p * 0.72, [[0, 0.9], [0, 1.1], [p * 0.28, 1.1], [p * 0.28, 0.9]], C); k.rounded(x, Y, z, H, rx * 0.95, rz * 0.94, () => 1, '#9cc3cf', i, max(1, round(H / 2)), N);
      for (let q = 1; q <= n; q++) ring(Y + (q * H) / n - 0.03, [[0, 0.94], [0, 1.05], [0.045, 1.05], [0.045, 0.94]], q % 4 ? C : '#c3d0d2'); rib(Y, H + 0.16, 0.045); box(X, y, z - 0.18, min(0.42, W * 0.3), h - 0.02, 0.62, A, i); box(X, y + h - 0.06, z - 0.18, min(0.5, W * 0.36), 0.06, 0.7, TRIM, i);
      ring(T, [[0, 0.98], [0.14, 0.98], [0.14, 0.9], [0.05, 0.9], [0.05, 0]], C); turned(k, x - rx * 0.2, T, z, [[0, 0.62], [t * 0.62, 0.62], [t * 0.62, 0.72], [t * 0.75, 0.72], [t * 0.75, 0]], [C, A, A, C], i, N, rx, rz); plants(k, x - rx * 0.2, T + t * 0.75, z, rx * 0.7, rz * 0.7, i);
    },
    // 50+: two glass offices of Tejgaon with sliding sun shades and bridges high between them
    twin(k, x, y, z, W, h, i) {
      const { box, beam } = k, w = min(0.43 * W, 1.55), o = W / 2 - w / 2 - 0.01, p = min(1.1, h * 0.14), Y = y + p, gap = 2 * o - w + 0.1;
      box(x, y, z, W - 0.1, p * 0.55, 0.96, '#6f94a2', i); row(x, W, 0.26, (X) => { for (const e of both) box(X, y, z + e * 0.49, 0.04, p * 0.55, 0.05, TRIM, i); }); box(x, y + p * 0.55, z, W, p * 0.45, 1.04, '#a94f3a', i); slabs(k, x, y + p * 0.55, z, W, p * 0.45, 1.04, 3, '#d9a78f', i, 0.05, 0.015); plants(k, x, Y, z + 0.44, W - 0.1, 0.16, i); plants(k, x, Y, z, max(0.12, W - 2 * w), 0.8, i);
      for (const e of both) { const X = x + e * o, t = h * (e < 0 ? 0.93 : 0.84), H = t - p, n = max(4, round(H / 0.42)), s = H / n, l = w * 0.62, T = y + t; k.block(X, Y, z, w - 0.1, H, 0.68, '#a9ced9', i); slabs(k, X, Y, z, w - 0.1, H, 0.68, n, '#dfe8ea', i, 0.035, 0.05);
        for (let j = 1; j < n; j++) for (const f of both) box(X - w / 2 + l / 2 + (((j * 5 + (e > 0 ? 2 : 0)) % 4) / 4) * (w - l), Y + j * s - 0.02, z + f * 0.41, l, 0.055, 0.12, TRIM, i); box(X + e * (w / 2 - 0.05), Y, z - 0.1, 0.12, H + 0.3, 0.48, e < 0 ? '#a94f3a' : '#c9d2d2', i);
        // the tops lean toward each other
        const hi = T + (h - t) * (e < 0 ? 1 : 0.9), lo = T + 0.12, at = (u, b) => [X + (u - 0.5) * w, e < 0 ? hi + (lo - hi) * u : lo + (hi - lo) * u, z + b * 0.39]; for (const b of both) { for (const u of [0, 1]) { const q = at(u, b); beam([q[0], T, q[2]], q, 0.06, TRIM, i); } beam(at(0, b), at(1, b), 0.07, TRIM, i); } each(6, (j) => beam(at(j / 5, -1), at(j / 5, 1), 0.045, TRIM, i)); box(X, T, z, w * 0.96, 0.05, 0.78, TRIM, i); plants(k, X, T + 0.05, z, w * 0.8, 0.55, i); }
      for (const t of [0.42, 0.66]) { const V = y + h * t; box(x, V, z, gap, 0.34, 0.34, '#6fb6cc', i); for (const v of [0, 0.29]) box(x, V + v, z, gap, 0.05, 0.4, TRIM, i); plants(k, x, V + 0.34, z, gap, 0.3, i); } k.beacon(x - o, y + h + 0.12, z);
    },
    // 100+: a green office tower: five glass lifts, each turned a little from the last, with a terrace between them
    cocoon(k, x, y, z, W, h, i) {
      const { box, solid, beam, rnd } = k, w = min(W, 2.6), p = min(0.85, h * 0.1), top = min(1.1, h * 0.12), gap = 0.26, s = (h - p - top) / 5, grey = '#cfd9d6', T = y + h - top;
      box(x, y, z, W, p, 1.02, '#c8cfcc', i); row(x, W, 0.22, (X) => { for (const e of both) box(X, y + 0.05, z + e * 0.52, 0.1, p * 0.72, 0.03, '#5f8796', i); }); box(x, y + p, z, W + 0.04, 0.06, 1.06, TRIM, i); if (W > w + 0.2) for (const e of both) plants(k, x + e * (W + w) / 4, y + p + 0.05, z, (W - w) / 2 - 0.1, 0.8, i);
      // eight corners of a floor: a and b are how much is cut at the two diagonals
      const ring = (sx, a, b, Y) => { const X = (w / 2) * sx, Z = 0.5 * sx; return [[X, Z - a], [X - a * 1.5, Z], [-X + b * 1.5, Z], [-X, Z - b], [-X, -Z + a], [-X + a * 1.5, -Z], [X - b * 1.5, -Z], [X, -Z + b]].map(([u, v]) => [x + u, Y, z + v]); }, all = (draw) => { each(8, (q) => draw(q, (q + 1) % 8)); };
      each(5, (j) => { const Y = y + p + j * s, t = j % 2, sx = 0.98 - j * 0.045, lo = ring(sx, t ? 0.06 : 0.3, t ? 0.3 : 0.06, Y + gap), hi = ring(sx - 0.03, t ? 0.24 : 0.1, t ? 0.1 : 0.24, Y + s), A = [x, Y + s, z], B = [x, Y + gap, z], m = () => floor(rnd() * 8) / 8, C = w * sx;
        box(x, Y, z, C * 0.7, gap, 0.68 * sx, '#5f7f88', i); for (const e of both) row(x, C * 0.72, 0.16, (X) => box(X, Y + 0.02, z + e * 0.41 * sx, 0.12, 0.09 + rnd() * 0.12, 0.11, k.pick([LEAF, '#7ab65a']), i));
        all((q, r) => { const u = m(), v = m(); k.wall(lo[r], lo[q], hi[q], hi[r], ['#7fb4c4', '#93c4cc', '#78a9bf'][(q + j) % 3], i, [u, v, u + max(1, round(hypot(lo[r][0] - lo[q][0], lo[r][2] - lo[q][2]) / 0.26)) / 8, v + max(1, round((s - gap) / 0.42)) / 8]); beam(lo[q], hi[q], 0.035, TRIM, i); beam(lo[q], lo[r], 0.06, TRIM, i); beam(hi[q], hi[r], 0.05, TRIM, i); solid(hi[r], hi[q], A, A, grey, i); solid(lo[q], lo[r], B, B, grey, i); }); });
      const a = ring(0.72, 0.1, 0.1, T), b = ring(0.72, 0.1, 0.1, y + h), c = ring(0.72, 0.1, 0.1, T + top * 0.55); all((q, r) => { beam(a[q], b[q], 0.05, TRIM, i); beam(b[q], b[r], 0.07, TRIM, i); beam(c[q], c[r], 0.04, TRIM, i); }); box(x, T, z, w * 0.42, top * 0.62, 0.46, '#8fbccb', i); plants(k, x, T, z, w * 0.62, 0.62, i); k.beacon(x, y + h + 0.1, z);
    },
    // 200+: the tallest offices of Motijheel: a bowed glass front between two stone slabs
    sky(k, x, y, z, W, h, i) {
      const { box } = k, w = min(W, 3), p = h * 0.17, S = '#dfe3df', S2 = '#b7c6ca', body = h * 0.86, Y = y + p + 0.08, H = body - p, rx = w * 0.27, cut = [0, 0.36, 0.68, 1], ring = (v, prof, col) => turned(k, x, v, z + 0.02, prof, col, i, 20, rx, 0.5);
      box(x, y, z, W - 0.06, p, 0.98, '#5d6d76', i); slabs(k, x, y + 0.2, z, W, p - 0.2, 1.05, round(p / 0.19), S, i, 0.08, 0); row(x, W, 0.5, (X) => { for (const e of both) box(X, y, z + e * 0.5, 0.07, p, 0.09, S2, i); }); box(x, y + p, z, W + 0.02, 0.08, 1.07, TRIM, i); plants(k, x, Y, z + 0.44, W - 0.1, 0.12, i);
      // the two slabs, the left one taller
      for (const [e, t] of [[-1, 0.9], [1, 0.76]]) { const sw = w * 0.3, X = x + e * w * 0.35, H = body * t - p, Z = z - 0.05, T = Y + H; k.block(X, Y, Z, sw, H, 0.72, S, i); row(X, sw, 0.27, (u) => { for (const f of both) box(u, Y, Z + f * 0.36, 0.04, H + 0.1, 0.07, TRIM, i); }); slabs(k, X, Y, Z, sw, H, 0.72, round(H / 1.4), S2, i, 0.06, 0.06); box(X, T, Z, sw + 0.05, 0.08, 0.8, TRIM, i); plants(k, X, T + 0.08, z, sw * 0.8, 0.6, i); box(X, T + 0.08, z - 0.2, sw * 0.5, 0.36, 0.34, S2, i); }
      // the glass middle in three lifts with open garden floors
      each(3, (j) => { const a = Y + H * cut[j] + (j ? 0.32 : 0), b = Y + H * cut[j + 1], c = b - a; k.rounded(x, a, z + 0.02, c, rx, 0.5, () => 1, '#6fa9c4', i, max(1, round(c / 2)), 20); for (let q = 1; q * 0.42 < c; q++) ring(a + q * 0.42, [[0, 1], [0, 1.035], [0.035, 1.035]], '#d6e7ec'); for (const v of [a, b - 0.07]) ring(v, [[0, 0], [0, 1.07], [0.08, 1.07], [0.08, 0]], TRIM); if (j) { box(x, a - 0.32, z, rx * 1.1, 0.32, 0.5, '#7d939a', i); plants(k, x, a - 0.27, z, rx * 1.5, 0.84, i); } });
      // the crown: three rings that grow smaller, then the mast
      let T = Y + H; const m = (h - T + y) * 0.15; each(3, (j) => { const q = 0.86 - j * 0.2; ring(T, [[0, q * 0.86], [m - 0.06, q * 0.86], [m - 0.06, q], [m, q], [m, 0]], ['#8fc0d2', TRIM]); T += m; }); box(x, T, z, 0.09, y + h - T, 0.09, '#dfe6e8', i); k.beacon(x, y + h + 0.1, z);
    },
    // a badminton court under lamps
    garden(kit, x, y, z, W, h, i) {
      const { box } = kit; kit.lawn(x, y, z, 1.1, 1.1, i);
      court(kit, x, y, z, 0.6, 0.94, '#3f8f8f', i, false); box(x, y + 0.13, z, 0.6, 0.1, 0.006, '#f4f8f8', i);
      for (const e of both) { box(x + e * 0.3, y, z, 0.02, 0.24, 0.02, '#e9eef0', i); box(x + e * 0.42, y, z + e * 0.3, 0.02, 0.66, 0.02, '#8d979d', i); lit(kit, x + e * 0.38, y + 0.64, z + e * 0.3, 0.12, 0.04, 0.07, '#f4fbff', i); kit.greenTree(x + e * 0.42, y, z - e * 0.4, 0.7 + kit.rnd() * 0.3); }
    },
    // a village style pukur with brick steps and water lilies
    pond(kit, x, y, z, W, h, i) {
      const { box, lawn, glow, solid, rnd, greenTree } = kit, e = rnd() < 0.5 ? -1 : 1, a = 0.4, b = 0.31, Z = z - 0.05, c = '#4f9fa6'; lawn(x, y, z, 1.1, 1.1, i); box(x, y, Z, a * 2 + 0.12, 0.03, b * 2 + 0.12, '#c9b48c', i); solid([x - a, y + 0.035, Z + b], [x + a, y + 0.035, Z + b], [x + a, y + 0.035, Z - b], [x - a, y + 0.035, Z - b], c, i); solid([x - a * 0.6, y + 0.037, Z + b * 0.5], [x + a * 0.8, y + 0.037, Z + b * 0.6], [x + a * 0.7, y + 0.037, Z + b * 0.44], [x - a * 0.5, y + 0.037, Z + b * 0.38], '#7cc0c4', i);
      each(4, (k) => box(x, y, Z + b + 0.015 + k * 0.055, 0.36, 0.035 + k * 0.03, 0.055, k % 2 ? '#b85c43' : '#c97a5c', i)); for (const g of both) { box(x + g * 0.23, y, Z + b + 0.1, 0.07, 0.2, 0.24, '#e8dcc8', i); box(x + g * 0.23, y + 0.2, Z + b + 0.1, 0.09, 0.025, 0.27, '#b85c43', i); }
      each(9, (k) => { const X = x + (rnd() - 0.5) * 0.68, q = Z - b * 0.85 + rnd() * b * 1.2, r = 0.05; turned(kit, X, y + 0.04, q, [[0, r], [0.004, 0]], k % 2 ? '#4f9a4c' : '#6bb05a', i, 7); if (k % 2 === 0) { const w = k % 4 ? '#f29ac0' : '#fff'; box(X, y + 0.045, q, 0.05, 0.03, 0.05, w, i); box(X, y + 0.075, q, 0.022, 0.018, 0.022, '#f3d04a', i); } });
      const s = min(1.7, 0.7 + h * 0.24); palm(kit, x - e * 0.47, y, z - 0.42, s, i); palm(kit, x - e * 0.28, y, z - 0.47, s * 0.8, i); palm(kit, x + e * 0.49, y, z - 0.2, s * 0.88, i); greenTree(x + e * 0.43, y, z + 0.42, 0.8 + rnd() * 0.3); greenTree(x - e * 0.45, y, z + 0.44, 0.6 + rnd() * 0.3);
    },
    tree(kit, x, y, z, W, h, i) { kit.lawn(x, y, z, 1, 1, i); flame(kit, x + kit.rnd() * 0.2 - 0.1, y, z + kit.rnd() * 0.2 - 0.1, 1 + kit.rnd() * 0.3, i); },
    // quiet days in a row: a maidan with a cricket pitch, and one krishnachura for each day around it
    meadow(kit, x, y, z, W, h, i) {
      const { box, lawn, rnd, greenTree } = kit, n = max(2, round((W + 0.14) / 1.2)); lawn(x, y, z, W + 0.06, 1.1, i); const p = min(1.1, W * 0.36), dots = round(W * 9);
      each(dots, (k) => { const a = (k / dots) * TAU; box(x + cos(a) * W * 0.43, y + 0.016, z + 0.1 + sin(a) * 0.36, 0.045, 0.008, 0.03, '#fff', i); }); box(x, y + 0.016, z + 0.1, p, 0.014, 0.17, '#d2b98a', i);
      for (const e of both) { box(x + e * p * 0.4, y + 0.03, z + 0.1, 0.012, 0.006, 0.16, '#fff', i); for (const q of [-0.03, 0, 0.03]) box(x + e * p * 0.45, y + 0.03, z + 0.1 + q, 0.013, 0.13, 0.013, '#f3e6c4', i); box(x + e * p * 0.45, y + 0.16, z + 0.1, 0.014, 0.01, 0.075, '#f3e6c4', i); }
      each(n, (k) => { const X = x + ((k + 0.5) / n - 0.5) * W; flame(kit, X + (rnd() - 0.5) * 0.2, y, z - 0.32, 0.85 + rnd() * 0.3, i); greenTree(X + 0.5 * (k + 1 < n ? 1 : 0.7), y, z - 0.44, 0.55 + rnd() * 0.4); if (k % 2) greenTree(X, y, z + 0.5, 0.4 + rnd() * 0.2); });
      box(x - W / 2 + 0.22, y, z + 0.47, 0.3, 0.09, 0.07, '#9a6a44', i);
    },
  },
  more: {
    house: [
      // a tin-roofed house with a veranda
      (kit, x, y, z, W, h, i) => {
        const { box, solid, pick } = kit, f = side(kit, x, z, 0, i), b = side(kit, x, z, 2, i);
        const c = pick(LIME), t = pick(TIN), e = h * 0.56, w = 0.96, d = 0.62, R = 0.47, sh = pick(SHUTTER); box(x, y, z, 1.02, 0.05, 1, '#c9b79a', i); box(x, y, z - 0.08, w, e, d, c, i);
        for (const g of both) { solid([x + g * w / 2, y + e, z - 0.08 + d / 2], [x + g * w / 2, y + e, z - 0.08 - d / 2], [x + g * w / 2, y + h - 0.03, z - 0.08], [x + g * w / 2, y + h - 0.03, z - 0.08], c, i); each(9, (k) => { const u = x - 0.54 + k * 0.12, q = k % 2 ? t : '#c5d2d6', zf = z - 0.08 + g * R; solid([u, y + e * 0.93, zf], [u + 0.12, y + e * 0.93, zf], [u + 0.12, y + h, z - 0.08], [u, y + h, z - 0.08], q, i); }); }
        solid([x - 0.52, y + e * 0.72, z + 0.5], [x + 0.52, y + e * 0.72, z + 0.5], [x + 0.52, y + e * 0.94, z + 0.22], [x - 0.52, y + e * 0.94, z + 0.22], t, i); for (const u of [-0.48, -0.16, 0.16, 0.48]) box(x + u, y, z + 0.46, 0.03, e * 0.74, 0.03, TRIM, i); box(x, y, z + 0.235, 0.15, e * 0.66, 0.02, sh, i); for (const u of [-0.3, 0.3]) { f.box(u, y + e * 0.28, 0.235, 0.17, e * 0.36, 0.02, sh); b.box(u, y + e * 0.28, 0.396, 0.17, e * 0.36, 0.02, sh); }
      },
      // an old plastered house with arches
      (kit, x, y, z, W, h, i) => {
        const { box, pick } = kit, f = side(kit, x, z, 0, i), b = side(kit, x, z, 2, i);
        const c = pick(LIME), H = h - 0.13, w = 0.98, d = 0.8, zf = d / 2; box(x, y, z, w, H, d, c, i); for (const s of [f, b]) { for (const u of [-0.32, 0, 0.32]) { s.nook(u, y + 0.04, zf, 0.25, H * 0.72, 0.18, H * 0.64, TRIM, u ? '#4f6f78' : pick(SHUTTER), 0, 6); } for (const u of [-0.48, -0.16, 0.16, 0.48]) s.box(u, y, zf, 0.05, H, 0.05, TRIM); s.arch(0, y + H + 0.03, zf - 0.02, 0.4, 0.1, TRIM, 0, 6); }
      for (const q of [1, 3]) for (const u of [-0.2, 0.2]) side(kit, x, z, q, i).box(u, y + H * 0.3, w / 2, 0.16, H * 0.4, 0.02, '#4f6f78'); box(x, y + H, z, w + 0.08, 0.05, d + 0.08, TRIM, i); each(8, (k) => { for (const s of [f, b]) s.box((k - 3.5) * 0.13, y + H + 0.05, zf, 0.04, 0.08, 0.04, TRIM); });
      },
    ],
    // a concrete bazaar building with steel rods left on the roof for the next floor
    shop: [(kit, x, y, z, W, h, i) => {
      const { box, pick, rnd } = kit;
      const c = pick(CONCRETE.concat(LIME.slice(0, 5))), w = 0.96, d = 0.8, H = h - 0.26, n = max(2, round(H / 0.48)), s = H / n, Z = z - 0.05, zf = d / 2, f = side(kit, x, Z, 0, i); kit.block(x, y, Z, w, H, d, c, i);
        for (const u of [-0.32, 0, 0.32]) { f.box(u, y, zf, 0.27, s * 0.66, 0.02, '#8b979d'); for (let k = 1; k < 4; k++) f.box(u, y + k * s * 0.16, zf + 0.012, 0.27, 0.012, 0.012, '#6b777d'); f.box(u, y + s * 0.7, zf + 0.05, 0.31, s * 0.22, 0.05, pick(SHOP)); }
        for (let k = 1; k <= n; k++) { const Y = y + k * s; box(x, Y - 0.03, Z + 0.03, w + 0.04, 0.05, d + 0.12, TRIM, i); if (k === n) break; for (const u of [-0.24, 0.24]) { if (rnd() < 0.7) for (let b = -3; b <= 3; b++) f.box(u + b * 0.065, Y, zf + 0.08, 0.013, s * 0.55, 0.013, '#5b6a70'); else f.box(u, Y + 0.02, zf + 0.085, 0.4, 0.13, 0.02, pick(LIME)); if (rnd() < 0.4) f.box(u + 0.05, Y + 0.02, zf + 0.09, 0.22, 0.11, 0.05, LEAF); } }
        for (const a of [-0.38, 0, 0.38]) for (const b of [-0.3, 0.3]) { box(x + a, y + H, Z + b, 0.09, 0.12, 0.09, c, i); for (const q of [-0.025, 0.025]) box(x + a + q, y + H + 0.1, Z + b + q, 0.012, 0.16, 0.012, '#7a4a3a', i); } tank(kit, x + 0.18, y + H, Z, i); hang(kit, x, y, z, h, i, x + 0.36, z + 0.49, h * 0.95);
    }],
    office: [
      (kit, x, y, z, W, h, i) => gardenFlats(kit, x, y, z, h, i),
      (kit, x, y, z, W, h, i) => gridOffice(kit, x, y, z, h, i),
    ],
    // 25+: a corner office of Banani: brick bands around pale floors and a round glass stair tower on the corner
    round: [(k, x, y, z, W, h, i) => {
      const { box } = k, p = min(0.6, h * 0.12), H = (h - p) * 0.86, w = W - 0.06, Z = z - 0.05, Y = y + p, e = k.rnd() < 0.5 ? 1 : -1, r = min(0.4, w * 0.3), X = x + e * (w / 2 - r), V = z + 0.18, T = h - p - 0.3, n = round(H / 0.86); podium(k, x, y, z, W, p, '#cfd8dc', i, '#d5e8ee', 1);
      k.block(x, Y, Z, w, H, 0.86, '#e2ded2', i); slabs(k, x, Y, Z, w, H, 0.86, n, k.pick(BRICK), i, 0.17, 0.06); four((a, b) => box(x + a * (w / 2 - 0.05), Y, Z + b * 0.4, 0.14, H + 0.14, 0.14, TRIM, i));
      k.rounded(X, Y, V, T, r * 0.95, r * 0.95, () => 1, '#8fbccb', i, round(T / 2), 14); each(n, (q) => turned(k, X, Y + (q * T) / n, V, [[0, r * 0.94], [0, r * 1.05], [0.06, r * 1.05], [0.06, r * 0.94]], TRIM, i, 14));
      turned(k, X, Y + T, V, [[0, r * 0.9], [0.06, r * 1.2], [0.14, r * 1.2], [0.14, r * 0.5], [0.3, r * 0.5], [0.3, 0]], [TRIM, '#2f7f8a', TRIM], i, 14); k.beacon(X, y + h + 0.12, V);
      box(x - e * w * 0.16, Y + H, z - 0.2, w * 0.4, 0.34, 0.4, '#cfd8dc', i); tank(k, x - e * w * 0.16, Y + H + 0.34, z - 0.2, i, 1.4); plants(k, x - e * w * 0.16, Y + H, z + 0.2, w * 0.6, 0.3, i);
    }],
    // 50+: new flats of Mirpur and Bashundhara: brick towers with green balconies around a garden on one base
    twin: [(k, x, y, z, W, h, i) => {
      const { box } = k, n = W > 3 ? 3 : 2, w = min((W / n) * 0.8, 1.25), p = min(0.7, h * 0.1), Y = y + p; podium(k, x, y, z, W, p, '#e2ded2', i, '#dfeaf0'); hedge(k, x, Y, z, W - 0.1, 0.9, i, 0.07);
      each(n, (q) => { const X = x + (W - w) * (q / (n - 1) - 0.5), C = BRICK[q % 2], H = h * [1, 0.86, 0.94][q] - p - 0.5, m = round(H / 0.42), Z = z + (q % 2 ? 0.06 : -0.06);
        k.block(X, Y, Z, w, H, 0.72, C, i); slabs(k, X, Y, Z, w, H, 0.72, round(m / 2), TRIM, i, 0.05, 0.04); for (const f of both) { box(X, Y, Z + f * 0.4, 0.07, H + 0.3, 0.12, TRIM, i); for (const s of both) { const U = X + s * w * 0.3; for (let v = 1; v < m; v++) { const a = Y + (v * H) / m; box(U, a, Z + f * 0.43, w * 0.36, 0.12, 0.16, v % 2 ? TRIM : '#d9b39c', i); if ((v * 3 + q + s) % 4 === 0) box(U, a + 0.1, Z + f * 0.47, w * 0.3, 0.1, 0.1, LEAF, i); } } }
        box(X, Y + H, Z, w + 0.1, 0.07, 0.86, TRIM, i); plants(k, X, Y + H + 0.07, Z, w * 0.9, 0.7, i); box(X, Y + H, Z, w * 0.4, 0.44, 0.4, C, i); box(X, Y + H + 0.44, Z, w * 0.62, 0.06, 0.6, TRIM, i); tank(k, X + w * 0.36, Y + H + 0.07, Z - 0.2, i, 1.4); k.beacon(X, y + p + H + 0.6, Z); });
    }],
    // 100+: a new tower of Tejgaon: white frames that move left and right of a brick spine, with a garden on every step
    cocoon: [(k, x, y, z, W, h, i) => {
      const { box } = k, w = min(W - 0.12, 2.4), g = min(0.8, h * 0.08), B = h - g - 0.7, n = max(5, round(h / 2.8)), s = B / n, u = w * 0.68; podium(k, x, y, z, W, g, '#a94f3a', i, '#dfeef2'); k.block(x, y + g, z, w, B, 0.74, '#7fa9bb', i); box(x, y + g, z, w + 0.08, B + 0.5, 0.18, '#a94f3a', i);
      each(n, (q) => { const e = q % 2 ? 1 : -1, X = x + e * w * 0.17, Y = y + g + q * s; k.block(X, Y + 0.1, z, u, s - 0.3, 0.96, q % 3 ? '#a9cdd6' : '#93bccb', i); for (const v of [0.04, s - 0.22]) box(X, Y + v, z, u + 0.08, 0.07, 1.06, TRIM, i); four((a, b) => box(X + a * u * 0.5, Y + 0.1, z + b * 0.48, 0.08, s - 0.3, 0.08, TRIM, i)); box(X, Y + 0.1, z, 0.05, s - 0.3, 1.03, TRIM, i); hedge(k, X, Y + s - 0.15, z, u * 0.96, 0.96, i, 0.12); for (const b of both) box(X - e * w * 0.26, Y + s - 0.1, z + b * 0.42, 0.14, 0.24, 0.12, '#7ab65a', i); });
      const T = y + g + B; lit(k, x, T, z, w * 0.5, 0.42, 0.5, '#cfe6f0', i); for (const v of [-0.3, 0, 0.3]) box(x, T + 0.48, z + v, w * 0.8, 0.05, 0.05, TRIM, i); row(x, w * 0.8, 0.3, (X) => box(X, T + 0.42, z, 0.05, 0.06, 0.8, TRIM, i)); k.mast(x, T + 0.5, z, 0.9, i);
    }],
    garden: [
      // a tea stall under a big tree
      (k, x, y, z, W, h, i) => { k.lawn(x, y, z, 1.1, 1.1, i); k.box(x - 0.24, y, z - 0.22, 0.42, 0.07, 0.42, '#c98a6a', i); k.greenTree(x - 0.24, y, z - 0.22, 1.7); path(k, x + 0.12, y, z + 0.24, 0.8, 0.5, i, '#d9b98a'); stall(k, x + 0.22, y + 0.02, z + 0.12, k.pick(RIBBON), i, 0.46, ['#c9762c', '#d9b98a', '#c9d2d6']); k.bench(x + 0.2, y + 0.02, z + 0.44, i); stools(k, x - 0.2, y + 0.02, z + 0.3, i, '#d8432f'); },
      // a plant nursery with clay pots
      (k, x, y, z, W, h, i) => {
        const { box } = k; k.lawn(x, y, z, 1.1, 1.1, i); path(k, x, y, z, 0.12, 1.08, i, '#c98a6a'); for (const e of both) each(4, (q) => { const Z = z - 0.4 + q * 0.27, c = k.pick(['#f3a52c', '#e8559a', '#f6f3e6', '#7f6fd0', '#ea4630']); box(x + e * 0.3, y, Z, 0.42, 0.04, 0.16, '#8a6a4c', i); row(x + e * 0.3, 0.42, 0.085, (X) => { box(X, y + 0.04, Z, 0.055, 0.05, 0.055, '#b8644a', i); box(X, y + 0.09, Z, 0.08, 0.07, 0.08, LEAF, i); box(X, y + 0.16, Z, 0.06, 0.035, 0.06, c, i); }); }); k.greenTree(x + 0.45, y, z + 0.46, 0.6); palm(k, x - 0.48, y, z - 0.5, 1.2, i);
      },
    ],
    // Dhanmondi lake: a brick walk, a footbridge and paddle boats
    pond: [(k, x, y, z, W, h, i) => {
      k.lawn(x, y, z, 1.1, 1.1, i); path(k, x, y, z + 0.46, 1.08, 0.12, i, '#c4755a'); k.pond(x, y, z + 0.02, 0.5, 0.34, i); for (let q = -3; q < 4; q++) { const v = y + 0.19 - q * q * 0.014, Z = z + 0.02 + q * 0.12; k.box(x - 0.2, v, Z, 0.17, 0.03, 0.125, '#c4755a', i); for (const s of [-0.085, 0.085]) k.box(x - 0.2 + s, v, Z, 0.018, 0.11, 0.125, TRIM, i); }
      for (const [a, b, c] of [[0.12, 0.1, '#f0b52c'], [0.28, -0.08, '#2a6fc0']]) { k.box(x + a, y + 0.03, z + b, 0.15, 0.05, 0.08, c, i); k.box(x + a, y + 0.16, z + b, 0.12, 0.015, 0.1, TRIM, i); k.box(x + a, y + 0.07, z + b, 0.015, 0.1, 0.015, TRIM, i); } k.bench(x + 0.2, y, z + 0.4, i); k.greenTree(x - 0.42, y, z - 0.42, 1.2 + h * 0.1); k.greenTree(x + 0.1, y, z - 0.45, 0.9); tree(k, x + 0.42, y, z - 0.4, 0.22, 1, 'round', '#9a6cc8', i); palm(k, x - 0.46, y, z + 0.34, 1.1, i, 0.1);
    }],
    // the old banyan of Ramna Park on its brick stage
    tree: [null, (k, x, y, z, W, h, i) => { k.lawn(x, y, z, 1, 1, i); for (const [r, v] of [[0.42, 0], [0.34, 0.05]]) lathe(k, x, y + v, z, [[r, 0], [r, 0.05], [0, 0.05]], v ? '#d9a78f' : '#b9654c', i, 10); banyan(k, x, y + 0.1, z, 0.46, 1 + k.rnd() * 0.3, i, '#3f8a4a'); }],
    // quiet days in a row: a walk in Suhrawardy Udyan under purple jarul and golden sonalu trees
    meadow: [(k, x, y, z, W, h, i) => {
      const n = max(2, round((W + 0.14) / 1.2)); k.lawn(x, y, z, W + 0.06, 1.1, i); path(k, x, y, z + 0.12, W, 0.2, i, '#c98a6a'); row(x, W, 0.6, (X, w, q) => { k.box(X, y, z + 0.36, w * 0.7, 0.05, 0.12, LEAF, i); k.box(X, y + 0.05, z + 0.36, w * 0.62, 0.05, 0.08, ['#e8559a', '#f3c72f', '#f7f4ea'][q % 3], i); if (q % 2) k.bench(X, y, z - 0.04, i); });
      each(n, (q) => { const X = x + ((q + 0.5) / n - 0.5) * W; tree(k, X - 0.12, y, z - 0.3, 0.36, 1.15 + k.rnd() * 0.3, 'flat', ['#9a6cc8', '#f0c93a'][q % 2], i, 0.42); k.greenTree(X + 0.4, y, z - 0.42, 0.7 + k.rnd() * 0.4); });
    }],
    corner: [
      // a tong, the tea stall of every street, with bananas and stools
      (k, x, y, z) => { k.lawn(x, y, z, 1.2, 1.2); path(k, x, y, z + 0.08, 0.86, 0.7, -1, '#c98a6a'); k.box(x - 0.1, y + 0.1, z - 0.1, 0.4, 0.16, 0.3, k.pick(RIBBON)); k.box(x - 0.1, y + 0.26, z - 0.22, 0.4, 0.26, 0.05, '#8a6a4a'); for (const a of [-0.28, 0.08]) k.box(x + a, y, z + 0.02, 0.025, 0.54, 0.025, '#6b4f38'); lit(k, x - 0.1, y + 0.46, z - 0.06, 0.16, 0.03, 0.04, '#fff1cf'); k.solid([x - 0.36, y + 0.5, z + 0.16], [x + 0.16, y + 0.5, z + 0.16], [x + 0.16, y + 0.6, z - 0.3], [x - 0.36, y + 0.6, z - 0.3], TIN[1]); for (const a of [-0.22, 0]) k.box(x + a, y + 0.34, z + 0.06, 0.05, 0.12, 0.05, '#f0c93a'); stools(k, x + 0.28, y + 0.02, z + 0.14, -1, '#d8432f'); stools(k, x - 0.14, y + 0.02, z + 0.3, -1, '#2a6fc0'); k.greenTree(x + 0.38, y, z - 0.36, 1.2); },
      null,
      // a fruit seller under a big umbrella
      (k, x, y, z) => { k.lawn(x, y, z, 1.2, 1.2); stall(k, x, y, z + 0.1, k.pick(SHOP), -1, 0.5, ['#f0b52c', '#4f9a4c', '#d8432f', '#e8a24a']); parasol(k, x + 0.4, y, z + 0.2, k.pick(RIBBON), -1, 0.2); palm(k, x - 0.4, y, z - 0.36, 1.5); k.greenTree(x + 0.3, y, z - 0.36, 0.9); },
    ],
  },
  kerb: {                                                   // green city lamps, crows, and the fruit, tea and jute of the river bank
    light: '#fff0d2', birds: '#2f363b', skip: [-17, -7.5, 2, 11.5],
    lamp(k, x, y, z) { k.box(x, y, z, 0.075, 0.12, 0.075, '#1f6b52'); k.box(x, y + 0.12, z, 0.035, 0.84, 0.035, '#1f6b52'); for (const s of both) { k.beam([x, y + 0.84, z], [x + s * 0.17, y + 1, z], 0.025, '#1f6b52'); lit(k, x + s * 0.17, y + 0.93, z, 0.1, 0.04, 0.07, '#fff0d2'); } },
    tree(k, x, y, z, s = 1) { const r = k.rnd(); if (r < 0.1) k.quietTree(x, y, z, 0.85 * s); else if (r < 0.35) tree(k, x, y, z, 0.13 * s, 1.2 * s, 'cone', '#3f8a4a', -1, 0.12); else tree(k, x, y, z, 0.22 * s, (0.8 + r * 0.3) * s, 'round', r < 0.7 ? '#4f8f45' : '#66a24f', -1, 0.4); },
    quay: [
      (k, x, y, z) => { stall(k, x - 0.2, y, z, k.pick(SHOP), -1, 0.5, ['#f0b52c', '#4f9a4c', '#d8432f']); stools(k, x + 0.3, y, z, -1, '#d8432f'); for (const [a, c] of [[-0.62, '#d9b98a'], [0.56, '#c9a468']]) k.box(x + a, y, z, 0.18, 0.16, 0.18, c); },
      (k, x, y, z) => { k.bench(x - 0.25, y, z); parasol(k, x + 0.2, y, z, k.pick(RIBBON), -1, 0.22); for (const a of [-0.64, 0.6]) palm(k, x + a, y, z, 1.5 + a * 0.3); },
      (k, x, y, z) => { each(5, (q) => k.box(x - 0.4 + (q % 3) * 0.2 + (q > 2) * 0.1, y + (q > 2) * 0.14, z, 0.18, 0.14, 0.2, q % 2 ? '#c9a468' : '#e0cda4')); flame(k, x + 0.5, y, z, 0.8, -1); },
    ],
  },
  flat: {
    look: {
      day: { sky: ['#79bfe6', '#e2f0ee'], orb: '#fff4c2', far: '#bccfd0', cloud: '#ffffff', ink: '#16334a', walls: ['#c4705a', '#f0e6cc', '#b9d6d2', '#d9b39c', '#cfdbe0'], win: '#2f6f80', dim: '#00000012', ground: '#5c7a7c', label: '#ffffff', plot: '#6aa84e', wall: '#a7aeae', wall2: '#929a9b', line: '#f4f6f5', hole: '#4b5558', pink: '#dd7c84', pink2: '#c9636f', trim: '#fdf0ec', sand: '#dcc29a', copper: '#94703f', brick: '#a8422f' },
      night: { sky: ['#0f2350', '#5a9db8'], orb: '#e4edff', far: '#475472', cloud: '#5f76a0', ink: '#eef4ff', walls: ['#3a2c48', '#333a55', '#223a58', '#363c54', '#2b2a4e'], win: '#cfe6ff', dim: '#ffffff10', ground: '#16243a', label: '#eef4ff', plot: '#3f7a5c', wall: '#7f8aa0', wall2: '#69748c', line: '#c9d6e6', hole: '#ffdf9a', pink: '#c06a86', pink2: '#a5526f', trim: '#f6cfc8', sand: '#c29a72', copper: '#a87c3f', brick: '#8a3a40' },
    },
    // sun and clouds, then the parliament in the middle
    back: (c, mode, G) => { const cloud = (x, y, s, o) => `<path fill="${c.cloud}" opacity="${o}" transform="translate(${x} ${y}) scale(${s})" d="M0 0q-22 0-22-14t18-15q4-20 26-20t28 18q22-4 28 12 18 1 18 10t-14 9z"/>`, rows = (x, w, y, n) => { let d = ''; for (let k = 1; k < n; k++) d += `M${x} ${y - k * 11}h${w}`; return d; };
      return `<circle cx="${mode === 'day' ? 590 : 594}" cy="${mode === 'day' ? 62 : 48}" r="${mode === 'day' ? 28 : 17}" fill="${c.orb}"/>${cloud(80, 150, 1.2, 0.55)}${cloud(330, 120, 1, 0.6)}${cloud(720, 118, 1.1, 0.6)}
<g transform="translate(462 ${G})"><path fill="${c.wall2}" d="M-58 0v-166h116V0z"/><path stroke="${c.line}" stroke-width="1.6" d="${rows(-58, 116, 0, 15)}"/><path fill="${c.line}" d="M-60-169h120v4H-60zM-44-169l10-8h68l10 8z"/><path fill="${c.hole}" d="M-46-158h18v12h-18zM-20-158h40v12h-40zM28-158h18v12h-18z"/>
<path fill="${c.wall}" d="M-122 0v-130h70V0zM52 0v-130h70V0z"/><path stroke="${c.line}" stroke-width="1.6" d="${rows(-122, 70, 0, 12)}${rows(52, 70, 0, 12)}"/><path fill="${c.line}" d="M-123-132h72v3h-72zM51-132h72v3h-72z"/><path fill="${c.hole}" d="M-109-92a22 22 0 1 0 44 0a22 22 0 1 0-44 0M87-122l25 50h-50zM-104-10h34v-34h-34zM70-10h34v-34h-34z"/>
<path fill="${c.wall}" d="M-36 0v-122h72V0z"/><path fill="${c.wall2}" d="M-40 0v-126h24V0zM16 0v-126h24V0z"/><path stroke="${c.line}" stroke-width="1.6" d="${rows(-40, 24, 0, 12)}${rows(16, 24, 0, 12)}"/><path fill="${c.line}" d="M-41-128h26v3h-26zM15-128h26v3h-26z"/><path fill="${c.hole}" d="M-5-14h10v-92h-10z"/></g>`; },
    // the tomb of Bibi Pari on the left, Ahsan Manzil on the right
    landmarks: (c, mode, G) => { const a = (x, y, w, h) => `M${x - w / 2} ${y}v${-(h - w / 2)}a${w / 2} ${w / 2} 0 0 1 ${w} 0v${h - w / 2}z`, o = (x, y, w, h) => `M${x - w / 2} ${y}v${-h * 0.62}q0-${h * 0.22} ${w / 2}-${h * 0.38}q${w / 2} ${h * 0.16} ${w / 2} ${h * 0.38}v${h * 0.62}z`; let g = '', p = ''; for (let k = -5; k <= 5; k++) if (abs(k) > 1) g += a(k * 17, -30, 11, 32) + a(k * 17, -74, 11, 34); for (const x of [-15, 0, 15]) g += a(x, -74, 11, 38); for (let k = -5; k <= 6; k++) p += `M${k * 17 - 8.5}-28v-96`;
      const kiosk = (x) => `<path fill="${c.sand}" d="M${x - 9} 0v-112h18V0z"/><path fill="${c.trim}" d="M${x - 11}-114h22v4h-22zM${x - 8}-130h2.500v16h-2.500zM${x - 1.2}-130h2.500v16h-2.500zM${x + 5.5}-130h2.500v16h-2.500zM${x - 11}-133h22v4h-22z"/><path fill="${c.copper}" d="M${x - 8}-133q-2-9 8-17 10 8 8 17z"/>`;
      return `<g transform="translate(196 ${G})"><path fill="${c.sand}" d="M-68 0v-98H68V0z"/><path fill="${c.trim}" d="M-24 0v-108h48V0zM-70-101H70v4H-70z"/><path fill="${c.hole}" d="${o(0, 0, 30, 88)}${o(-43, -8, 20, 52)}${o(43, -8, 20, 52)}"/><path fill="${c.trim}" d="M-36-101v-14h72v14z"/><path fill="${c.copper}" d="M-34-115q-5-22 10-34 12-9 24-20 12 11 24 20 15 12 10 34z"/><path stroke="${c.sand}" stroke-width="1.2" opacity=".6" fill="none" d="M-12-115q-4-34 12-54q16 20 12 54"/><path fill="#e0b850" d="M-1.500-168h3v-14h-3z"/>${kiosk(-70)}${kiosk(70)}</g>
<g transform="translate(702 ${G})"><path fill="${c.pink}" d="M-96 0v-128H96V0zM-30-128v-14h60v14z"/><path stroke="${c.trim}" stroke-width="2" d="${p}"/><path fill="${c.trim}" d="M-99-68H99v4H-99zM-99-122H99v4H-99zM-99-131H99v4H-99zM-33-145h66v4h-66zM-98-28H98v28H-98z" /><path fill="${c.hole}" d="${g}"/><path fill="${c.pink}" d="M-22-145v-18h44v18z"/><path fill="${c.hole}" d="${a(-12, -147, 7, 12)}${a(0, -147, 7, 12)}${a(12, -147, 7, 12)}"/><path fill="${c.trim}" d="M-25-166h50v4h-50z"/><path fill="${c.pink2}" d="M-22-166q-6-16 6-26 9-7 16-14 7 7 16 14 12 10 6 26z"/><path fill="none" stroke="${c.trim}" stroke-width="1.200" d="M-9-166q-3-24 9-40q12 16 9 40"/><path fill="#e0b850" d="M-1-205h2v-7h-2z"/><path fill="${c.pink2}" d="M-34 0l12-68h44L34 0z"/><path stroke="${c.trim}" stroke-width="2" d="M-32-12h64M-30-24h60M-28-36h56M-26-48h52M-24-60h48"/></g>`; },
    line: { body: '#e6ecee', stripe: '#0b8a50', glass: '#26333f' },
  },
};
