// Da Nang: Dragon Bridge, Lady Buddha, Administrative Center, Tran Thi Ly Bridge, Marble Mountains and Son Tra.
// Seen from the south, as on a map: the city is on the left (west), the beach and Son Tra are on the right (east).
import { basin, flats, gable, hedge, hip, lit, palm as coconut, parasol, path, pavilion, piers, podium, rock, row, sash, slabs, stall, strips, tree, water } from '../parts.js';
const PAINT = ['#fbf8f0', '#d9ecc4', '#a9dcd9', '#b5cdee', '#ffffff', '#c5e3ee', '#8fcfd8', '#e9f0ea'], ROOFS = ['#d9583b', '#2d7fb0', '#c8452f', '#2f9a8f'], OFFICES = ['#ffffff', '#e8f3f5', '#e2eef2', '#d3ebee', '#f2f8fa'];
// a smooth surface from f(u, v), both 0 to 1
function surface(THREE, nu, nv, f) {
  const p = [], uv = [], id = [], g = new THREE.BufferGeometry();
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { p.push(...f(i / nu, j / nv)); uv.push(i / nu, j / nv); }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + nu + 1; id.push(a, a + 1, b + 1, a, b + 1, b); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(id); g.computeVertexNormals(); return g;
}
// joins all still meshes of a group into one mesh per material, so that the detail stays fast to draw
function bake(THREE, group, skip) {
  group.updateMatrixWorld(true); const inv = group.matrixWorld.clone().invert(), sets = new Map(), old = [];
  group.traverse((o) => { if (!o.isMesh || o.parent === skip) return; old.push(o); if (!sets.has(o.material)) sets.set(o.material, { p: [], n: [], u: [], id: [] }); const S = sets.get(o.material), g = o.geometry.clone().applyMatrix4(inv.clone().multiply(o.matrixWorld)), at = S.p.length / 3, c = g.attributes.position.count; for (const [k, a] of [['p', 'position'], ['n', 'normal'], ['u', 'uv']]) for (const v of g.attributes[a].array) S[k].push(v); if (g.index) for (const v of g.index.array) S.id.push(at + v); else for (let j = 0; j < c; j++) S.id.push(at + j); });
  old.forEach((o) => o.removeFromParent());
  for (const [m, S] of sets) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(S.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(S.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(S.u, 2)); g.setIndex(S.id); const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = true; group.add(o); }
}
// smooth interpolation through rows of numbers
function along(rows, t) { const n = rows.length - 1, i = Math.min(n - 1, Math.floor(t * n)), f = t * n - i, r = (k) => rows[Math.max(0, Math.min(n, k))]; return rows[0].map((_, c) => { const [a, b, d, e] = [r(i - 1)[c], r(i)[c], r(i + 1)[c], r(i + 2)[c]]; return 0.5 * (2 * b + (d - a) * f + (2 * a - 5 * b + 4 * d - e) * f * f + (3 * b - a - 3 * d + e) * f * f * f); }); }
// a tube with a changing radius; rows are [x, y, z, radius]
function limb(THREE, rows, sides = 10, steps = 28) {
  const c = new THREE.CatmullRomCurve3(rows.map((r) => new THREE.Vector3(r[0], r[1], r[2]))), F = c.computeFrenetFrames(steps, false), P = F.normals.map((_, j) => c.getPoint(j / steps));
  return surface(THREE, sides, steps, (u, v) => { const j = Math.round(v * steps), a = u * 6.28319, r = Math.max(0.001, along(rows, v)[3]), n = F.normals[j], b = F.binormals[j], q = P[j]; return [q.x + (n.x * Math.cos(a) + b.x * Math.sin(a)) * r, q.y + (n.y * Math.cos(a) + b.y * Math.sin(a)) * r, q.z + (n.z * Math.cos(a) + b.z * Math.sin(a)) * r]; });
}
// one cupped lotus petal, standing at the origin and leaning out along +z
const petal = (THREE, w, h, lean, cup) => surface(THREE, 8, 10, (u, v) => { const q = (u - 0.5) * 2, half = w * Math.pow(Math.sin(Math.PI * (0.16 + 0.84 * v)), 0.75) * 0.5; return [q * half, h * v - h * 0.06 * q * q, lean * Math.sin(v * 1.9) - cup * q * q * half]; });
// a flat flame that sweeps back, for the mane and beard
function flame(THREE, len, w, bend, depth = 0.1) {
  const s = new THREE.Shape(); s.moveTo(0, -w / 2); s.bezierCurveTo(len * 0.35, -w * 0.75, len * 0.6, bend * 0.2 - w * 0.35, len, bend); s.bezierCurveTo(len * 0.62, bend * 0.45 + w * 0.25, len * 0.45, w * 0.75, 0, w / 2);
  return new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 2, curveSegments: 10 }).translate(0, 0, -depth / 2);
}
function palm({ beam, solid }, x, y, z, s, turn, i) {
  const lean = 0.16 * s, X = x + Math.cos(turn) * lean, Z = z + Math.sin(turn) * lean, top = y + 0.82 * s;
  beam([x, y, z], [X, top, Z], 0.075 * s, '#94714f', i);
  for (let k = 0; k < 7; k++) {
    const a = turn + (k / 7) * 6.283, c = Math.cos(a), d = Math.sin(a), w = 0.085 * s, L = 0.27 * s, c1 = k % 2 ? '#3f9a4c' : '#5cb653';
    const P = (r, h, q) => [X + c * r - d * q, top + h * s, Z + d * r + c * q];
    solid(P(0, 0, -w * 0.4), P(0, 0, w * 0.4), P(L, 0.1, w), P(L, 0.1, -w), c1, i); solid(P(L, 0.1, -w), P(L, 0.1, w), P(L * 1.95, -0.13, 0), P(L * 1.95, -0.13, 0), c1, i);
  }
}
const HEAD = [   // the dragon's head from back to front: [colour, plate], traced from the real bridge, with its heart-shaped eye
  ['deep', 'M51.9 14.3C44.1 17.6 39.2 19.6 32.3 27.4C26.5 31.8 19.6 34.3 12.7 38.4C17.6 29.4 24.5 21.6 31.4 17.6L36.3 12.7Z'],
  ['lo', 'M54.4 -27.4C54.9 -33.3 51.9 -40.2 44.1 -46.1C44.9 -42.1 44.1 -40 42.1 -38.4C40.2 -42.1 36.3 -45.1 30.4 -47C32.3 -43.1 31.9 -40.2 30.4 -37.8C36.3 -35.3 44.1 -32.3 48 -26.5Z'],
  ['mid', 'M52.9 -29.4C51.9 -38.2 44.1 -42.1 35.3 -38C28.4 -37.8 21.6 -40 17.6 -43.3C12.7 -41.2 10.3 -38.2 9.6 -35.1C13.7 -35.9 17.6 -35.5 20.6 -34.5L15.7 -31.8C18.6 -30.8 20.6 -30.6 22.5 -30.4C15.7 -29 9.6 -29.2 4.1 -29.6C3.4 -34.5 -1 -37 -5.9 -36.7C-11.8 -36.1 -15.5 -31.8 -14.7 -26.9C-13.9 -21.4 -7.8 -19.8 -2.9 -20.8C6.9 -22.7 17.6 -25.7 26.9 -25.3L46.1 -13.7Z'],
  ['hi', 'M36.3 -21.6L25.3 -22.2C13.7 -20.4 2 -20.4 -10.8 -17.1C2 -14.1 10.8 -12.9 17.6 -13.5C24.5 -14.5 30.4 -16.7 36.3 -17.4Z'],
  ['mid', 'M40.2 -17.6C30.4 -16.7 24.5 -12.3 15.7 -12.5C7.8 -12.9 2 -12.5 -3.9 -9.6C5.9 -7.6 11.8 -4.9 18.6 -4.9C26.5 -5.5 31.4 -8.3 40.2 -8.8Z'],
  ['hi', 'M44.1 -9.8C32.3 -8.8 24.5 -3.7 14.7 -3.7C7.8 -4.3 -1 -4.5 -7.8 0C3.9 3.5 10.8 6.5 17.6 6.3C26.5 5.7 34.3 2 44.1 1Z'],
  ['mid', 'M69.6 9.4C64.7 12.7 62.7 16.7 62.5 21.6C58.8 18.6 57.8 15.7 58 13.3Z'],
  ['mid', 'M59.3 13.7C52.9 17.6 50.5 22.5 49.5 28.4C45.6 23.5 44.9 18.6 46.1 13.9Z'],
  ['mid', 'M71 8.8C59.8 15.2 48 15.5 35.8 14.3C29.4 20.2 20.6 24.5 9.8 25.1C16.7 18.6 22.5 11.8 31.4 7.4L44.1 -13.7L67.6 -4.9Z'],
  ['mouth', 'M93.1 -17.4C83.3 -16.7 70.6 -15.1 63.7 -11.8C64.7 -6.9 69.6 -2.9 75.5 -2.9C82.3 -2.4 88.2 -2.9 92.1 -4.9C86.2 -6.9 86.2 -12.7 93.1 -17.4Z'],
  ['hi', 'M97 -20.4C99.6 -25.1 96.8 -29.6 91.7 -29.4C90.4 -32.1 85.8 -32.5 83.7 -29.8C79.8 -28 75.9 -28 70.6 -30.4L63.1 -28C65.7 -22.9 66.6 -17.6 64.5 -11C67.8 -13.1 70.6 -13.7 73.3 -13.5L75.5 -9.6L77.6 -14.1C79.8 -14.9 81.7 -15.3 83.5 -15.3L85.5 -11.6L87.4 -16.1C91.5 -16.3 95.5 -17.2 97 -20.4Z'],
  ['hi', 'M97.2 -7.6C96.2 -9.6 94.1 -10.2 91.7 -9.6C90.7 -6.9 88.2 -5.5 84.3 -5.7C76.4 -5.9 69.6 -7.3 65.7 -11.6C63.1 -14.9 57.8 -16.7 47 -18.2L39 -16.7L32.7 -8.4L45.1 -5.3L47.2 6.3L54.3 2.4L59.2 13.3L66.1 3.7L72.5 11.2L77.4 3.1L82.1 7.6L85.5 0L90 2.7L90.7 -2.4L95.6 -1.8Z'],
  ['hi', 'M65.7 -11.6C68.4 -19.6 66.1 -28.4 58.6 -30.4L52.9 -30.4C48 -29.4 44.6 -26 45.6 -20.4C40.2 -25 31.4 -28.4 23.8 -22C29.9 -19.8 35.3 -17.6 39 -16.5C50 -18.1 58.8 -16.7 65.7 -11.6Z'],
  ['mid', 'M64.5 -11.8C69.6 -20.6 68 -27.4 62.5 -29.4L66.6 -34.3C59.8 -33.3 54.9 -32.3 50 -28.6C48 -26.9 47.4 -25.1 48 -22.9C51.9 -25.9 56.8 -26.1 60.6 -24.3C63.5 -22.5 64.5 -18.6 63.1 -13.7Z'],
  ['deep', 'M52.5 -21.2C52.5 -18.4 54.3 -17.1 56.4 -17.1C58.6 -17.1 60.4 -18.4 60.4 -21.2C60.4 -23.9 58.6 -25.3 56.4 -25.3C54.3 -25.3 52.5 -23.9 52.5 -21.2Z'],
  ['eye', 'M56.8 -17.6C59.6 -19.8 60.2 -21.6 59.2 -23.1C58.2 -24.1 57 -23.9 56.4 -22.9C55.7 -24.1 54.3 -24.1 53.7 -23.1C53.1 -21.2 54.5 -19.6 56.8 -17.6Z'],
  ['lo', 'M94.7 -22.1C93.7 -24.7 90.7 -25.3 88 -23.9C89.4 -21.8 92.1 -20.8 94.7 -22.1Z'],
];
const TAIL = [   // the tail: flames that curl back
  ['lo', 'M8 2C-10 0-24-12-44-8-38-15-32-17-26-17-36-25-46-25-56-20-46-38-16-34 4-8z'],
  ['mid', 'M10 0C-2-12-6-32-24-40-34-44-42-42-48-36-46-54-32-62-16-54 4-44 12-24 14 0z'],
  ['mid', 'M8 0C20-18 26-40 20-58 16-70 8-76-2-78 14-86 32-76 37-58 42-36 32-12 16 4z'],
  ['hi', 'M8 0C10-20 10-44-4-58-12-66-22-67-32-62-28-80-12-86 4-75 24-60 24-26 16 0z'],
];
export default {
  id: 'da-nang', city: 'Da Nang', country: 'Vietnam',
  signFont: '"Bungee",sans-serif', fontUrl: 'https://fonts.googleapis.com/css2?family=Bungee&display=swap', fontSample: 'Jan Th1 COMMIT MÌ QUẢNG MERGE HẢI SẢN PUSH CÀ PHÊ KEM BƠ BÁNH XÈO',
  streetName: (name, m) => `${name} Th${m + 1}`,           // Th1 is short for Tháng 1, month 1
  quiet: 'Coconut palm', quietLine: 'Quiet days grow a coconut palm.',
  modelNames: { house: 'Seaside house', shop: 'Mini hotel', office: 'Beach resort', round: 'Garden hotel', twin: 'Riverside twins', cocoon: 'Coral balconies', sky: 'Sky bar tower' },
  // drizzle, Tet apricot, young rice, bougainvillea, flame tree, sea, fireworks festival, hot sand, Son Tra forest, lantern, rain, winter waves
  monthColors: ['#5b8fc7', '#f6c42e', '#58b368', '#f08bb0', '#e2452f', '#12a5b5', '#c63d96', '#f5a53a', '#2f7d55', '#d9743a', '#4a5fa8', '#1fb59a'], darkText: [1, 3, 7],
  look: {
    day: { top: '#2f9fe0', low: '#e6f5f0', water: '#27a9b8', land: '#ecd9ab', road: '#73838c', plot: '#d8e2ea', park: '#7cb65c', sun: '#fffaf0', sunI: 2.6, hemi: 1.55, win: 0, neon: 0.85, hill: '#4f9468', hemiSky: '#ffffff', hemiGround: '#abbbc8', glow: '#000000', quiet: '#6fbf58', trees: '#3f8a4d' },
    night: { top: '#0b1740', low: '#6a94dc', water: '#143a6a', land: '#6b7187', road: '#2f3a5e', plot: '#7a7f96', park: '#33695c', sun: '#a9bcff', sunI: 1.25, hemi: 1.3, win: 1.25, neon: 1.5, hill: '#22406a', hemiSky: '#8fa6ee', hemiGround: '#494f66', glow: '#1c1e28', quiet: '#4f9a6a', trees: '#3a7a58' },
  },
  paint: PAINT, roofs: ROOFS, offices: OFFICES,
  // commit, Quang noodles, merge, seafood, push, coffee, avocado ice cream, sizzling pancake
  signs: [['COMMIT', '#e6332a', '#fff'], ['MÌ QUẢNG', '#ffd21f', '#b3261a'], ['MERGE', '#0b8f6a', '#fff'], ['HẢI SẢN', '#0f7fc0', '#fff'], ['PUSH', '#e0408f', '#fff'], ['CÀ PHÊ', '#5a3420', '#ffe6b8'], ['KEM BƠ', '#b9dc5a', '#234d1c'], ['BÁNH XÈO', '#f47b20', '#fff']],
  density: 3312,                                          // people per km2, sets how crowded the pavements are
  // no `line`: the city has no metro, so cars and scooters use the loop
  street: { blocks: { car: 1.4, taxi: 0.6, bus: 0.2, scooter: 9, bicycle: 1 }, ring: { car: 6, taxi: 2, bus: 2 }, loop: { car: 12, taxi: 5, bus: 4, scooter: 22 }, people: { person: 8, cone: 3 }, paint: { taxi: ['#1f9a5a', '#f4c430'], bus: ['#35a7c4', '#f4f4f0'], scooter: ['#d7342c', '#2a6fb5', '#f0a92b', '#eceff1', '#25b0a6'] } },
  roads: [{ w: 1.4, path: [[27, 14.5, 1.11], [22.8, 11.9]] }, { w: 1.2, path: [[43, 24.5, 1.11], [43.8, 25.6], [44.7, 27.6], [46, 29.2]] }, { w: 1.2, circle: [47.4, 29.8, 1.6, 1.2] }, { w: 2.9, path: [[-30.9, -30.6, 0.885], [-37.1, -31.24, 0.885]] }, { w: 2.9, path: [[48.3, -22.42, 0.885], [55.6, -21.67, 0.885]] }],
  beach: true,
  models: {
    tree(kit, x, y, z, W, h, i) { kit.lawn(x, y, z, 1, 1, i); palm(kit, x + kit.rnd() * 0.3 - 0.15, y, z + kit.rnd() * 0.3 - 0.15, 0.95 + kit.rnd() * 0.45, kit.rnd() * 6.283, i); },
    // a low house with a bright sheet-metal awning, a roof terrace and a steel water tank
    house({ box, block, solid, rnd, pick }, x, y, z, W, h, i) {
      const col = pick(PAINT), c = pick(ROOFS), w = 0.88, t = h * 0.66, side = rnd() < 0.5 ? -1 : 1, m = y + t;
      block(x, y, z - 0.08, w, t, 0.8, col, i); box(x + side * 0.2, m, z - 0.2, 0.42, h - t - 0.08, 0.5, col, i);
      const X = x + side * 0.2, R = m + h - t; solid([X - 0.28, R - 0.12, z + 0.12], [X + 0.28, R - 0.12, z + 0.12], [X + 0.28, R, z - 0.5], [X - 0.28, R, z - 0.5], c, i);
      solid([x - 0.5, m - 0.16, z + 0.54], [x + 0.5, m - 0.16, z + 0.54], [x + 0.5, m + 0.03, z + 0.3], [x - 0.5, m + 0.03, z + 0.3], c, i);
      box(x - side * 0.24, m, z - 0.25, 0.16, 0.08, 0.3, '#8f9aa3', i); box(x - side * 0.24, m + 0.08, z - 0.25, 0.2, 0.17, 0.36, '#e3e9ec', i);
    },
    // a narrow hotel with a balcony on every floor, a painted side wall and a sun roof on top
    shop({ box, block, sign, rnd, pick }, x, y, z, W, h, i) {
      const col = pick(PAINT), rail = pick(['#12a5b5', '#f3b233', '#e8694a', '#3b8fc9']), w = 0.76 + rnd() * 0.16, b = h - 0.34, n = Math.max(2, Math.round(b / 0.52)), s = b / n, f = z + 0.32;
      block(x, y, z - 0.08, w, b, 0.8, col, i);
      for (let k = 1; k <= n; k++) { box(x - 0.1, y + k * s - 0.05, f + 0.1, w - 0.2, 0.05, 0.2, '#ffffff', i); if (k < n) box(x - 0.1, y + k * s, f + 0.18, w - 0.2, 0.13, 0.03, rail, i); }
      for (const q of [-1, 1]) box(x + q * w * 0.36, y + b, z + 0.1, 0.05, 0.28, 0.05, '#ffffff', i); box(x, y + b, z - 0.3, w * 0.8, 0.28, 0.3, col, i); box(x, y + h - 0.06, z - 0.08, w, 0.06, 0.8, rail, i);
      const S = Math.min(1.7, b * 0.72), q = Math.min(0.32, S * 0.24), X = x + w / 2, B = y + b - S, Z = f + 0.24, k = Math.floor(rnd() * 8);
      if (rnd() < 0.75) { sign([X - q, B, Z], [X, B, Z], [X, B + S, Z], [X - q, B + S, Z], k, i); sign([X + 0.02, B, Z], [X + 0.02, B, Z - q], [X + 0.02, B + S, Z - q], [X + 0.02, B + S, Z], k, i); }
    },
    // a white seafront slab with long balconies that step back, and a pool deck on the roof
    office({ box, block, mast, rnd, pick }, x, y, z, W, h, i) {
      const c = pick(OFFICES), w = 0.94, p = 0.62, n = Math.max(6, Math.round((h - p) / 0.52)), s = (h - p - 0.3) / n, wave = rnd() * 6.283;
      block(x, y, z, 1.04, p, 1.04, pick(PAINT), i); block(x, y + p, z - 0.06, w * 0.88, h - p - 0.3, 0.76, c, i);
      for (let k = 1; k <= n; k++) box(x + Math.sin(wave + k * 0.5) * 0.05, y + p + k * s - 0.06, z, w, 0.07, 0.94, '#ffffff', i);
      const t = y + h - 0.3; box(x + 0.12, t, z + 0.2, 0.56, 0.05, 0.36, '#2cc3d6', i); box(x - 0.1, t, z - 0.22, 0.5, 0.3, 0.32, c, i);
      if (h > 7) mast(x - 0.1, y + h, z - 0.22, 0.7, i);
    },
    // The big towers follow real Da Nang high-rises, not the landmarks.
    // 25+: a slim concrete beach hotel with a green strip up its front and planted terraces
    round({ box, block, solid, rnd }, x, y, z, W, h, i) {
      const C = '#e3ddd0', L = '#f7f4ec', G = ['#4f9a4c', '#6bb257', '#3d8445'], w = W * 0.88, d = 0.76, base = Math.min(0.6, h * 0.12), top = h - 0.34, n = Math.max(1, Math.round(W / 1.7)), floors = Math.max(3, Math.round((top - base) / 0.62)), s = (top - base) / floors;
      block(x, y, z, W, base, 1.02, '#b9a88f', i); box(x, y + base, z, W, 0.05, 1.02, L, i); block(x, y + base, z - 0.06, w, top - base, d, C, i);
      const strips = Array.from({ length: n }, (_, k) => x - w / 2 + (w / n) * (k + 0.68)), f = z - 0.06 + d / 2;
      for (const X of strips) box(X, y + base, f + 0.01, 0.3, top - base, 0.06, '#8d8778', i);
      for (let k = 0; k < floors; k++) { const Y = y + base + k * s; for (const X of strips) { box(X, Y, f + 0.07, 0.36, 0.07, 0.16, L, i); box(X + (rnd() - 0.5) * 0.05, Y + 0.07, f + 0.07, 0.28 + rnd() * 0.08, s * (0.45 + rnd() * 0.3), 0.13, G[Math.floor(rnd() * 3)], i); }
        if (k % 3 === 2) { const q = k % 2 ? 1 : -1, X = x + q * (w / 2 + 0.01); box(X, Y, z, 0.2, 0.1, 0.98, L, i); for (const e of [-0.3, 0, 0.3]) box(X + q * 0.02, Y + 0.1, z + e, 0.15, 0.16 + rnd() * 0.16, 0.2, G[Math.floor(rnd() * 3)], i); } }
      box(x, y + top, z - 0.06, w + 0.06, 0.07, d + 0.06, L, i); box(x + w * 0.1, y + top + 0.07, z + 0.12, w * 0.6, 0.02, 0.26, '#2cc3d6', i); box(x, y + h - 0.06, z - 0.26, w * 0.7, 0.06, 0.36, L, i); for (const q of [-1, 1]) box(x + q * w * 0.31, y + top + 0.07, z - 0.26, 0.06, 0.24, 0.3, L, i);
    },
    // 50+: a pair of curved glass slabs on a shopping podium by the river, one taller than the other
    twin(k, x, y, z, W, h, i) {
      const pod = Math.min(1.3, h * 0.15), w = W > 1.5 ? Math.min(W * 0.36, 1.7) : 0.46, gap = W / 2 - w / 2 - 0.03, F = 8, V = 14;
      k.block(x, y, z, W, pod, 1.06, '#efe6d6', i); k.box(x, y + pod, z, W, 0.06, 1.08, '#ffffff', i); const T = Math.min(0.3, pod * 0.45); k.glow([x - W * 0.47, y + 0.04, z + 0.535], [x + W * 0.47, y + 0.04, z + 0.535], [x + W * 0.47, y + 0.04 + T, z + 0.535], [x - W * 0.47, y + 0.04 + T, z + 0.535], '#ffd694', i);
      for (const q of [-1, 1]) {
        const H = (q < 0 ? h : h * 0.86) - pod, cells = Math.max(4, Math.round(w / 0.17 / 2) * 2), vv = Math.max(4, Math.round(H / 0.21 / 2) * 2), mid = (t) => x + q * (gap - Math.min((W > 1.5 ? 0.09 : 0.03) * W, H * 0.04) * Math.sin(Math.PI * t));
        const P = (u, t, side) => { const r = w * (1 - 0.1 * t), e = u * 2 - 1, lift = t * (H - 0.35 * w * (0.5 + 0.5 * e * q) * t); return [mid(t) + e * r / 2, y + pod + lift, z + (side > 0 ? 0.24 + 0.2 * (1 - e * e) : -0.34)]; };
        for (let b = 0; b < V; b++) { const t0 = b / V, t1 = (b + 1) / V; for (let a = 0; a < F; a++) { const u0 = a / F, u1 = (a + 1) / F, uv = [(u0 * cells) / 16, (t0 * vv) / 16, (u1 * cells) / 16, (t1 * vv) / 16]; k.wall(P(u0, t0, 1), P(u1, t0, 1), P(u1, t1, 1), P(u0, t1, 1), '#86c3d6', i, uv); }
          k.wall(P(1, t0, 0), P(0, t0, 0), P(0, t1, 0), P(1, t1, 0), '#86c3d6', i, [0, (t0 * vv) / 16, cells / 16, (t1 * vv) / 16]);
          k.solid(P(1, t0, 1), P(1, t0, 0), P(1, t1, 0), P(1, t1, 1), '#f6f8f8', i); k.solid(P(0, t0, 0), P(0, t0, 1), P(0, t1, 1), P(0, t1, 0), '#f6f8f8', i);
          for (const u of [0, 1]) { const a = P(u, t0, 1), c = P(u, t1, 1); k.glow([a[0] - 0.03, a[1], a[2] + 0.02], [a[0] + 0.03, a[1], a[2] + 0.02], [c[0] + 0.03, c[1], c[2] + 0.02], [c[0] - 0.03, c[1], c[2] + 0.02], '#dff6ff', i); } }
        const floors = Math.max(3, Math.round(H / 1.25)); for (let b = 1; b <= floors; b++) for (let a = 0; a < F; a++) { const A = P(a / F, b / floors, 1), B = P((a + 1) / F, b / floors, 1); k.beam([A[0], A[1], A[2] + 0.01], [B[0], B[1], B[2] + 0.01], 0.07, '#ffffff', i); }
        for (let a = 0; a < F; a++) k.solid(P(a / F, 1, 1), P((a + 1) / F, 1, 1), P((a + 1) / F, 1, 0), P(a / F, 1, 0), '#dfe8ea', i);
      }
      k.beacon(x - gap + w * 0.38, y + h + 0.05, z - 0.05);
    },
    // 100+: a seafront apartment tower with wavy white balconies like coral, bronze shutters and a roof pool
    cocoon(k, x, y, z, W, h, i) {
      const a = W * 0.45, b = 0.41, N = W > 1.5 ? 40 : 24, base = Math.min(0.7, h * 0.1), top = h - 0.45, n = Math.max(5, Math.round((top - base) / 0.5)), s = (top - base) / n, m = Math.max(2, Math.round(W * 1.6));
      const at = (u, j, g, Y) => { const t = (u / N) * 6.28319, X = Math.cos(t), Z = Math.sign(Math.sin(t)) * Math.sqrt(1 - Math.pow(Math.abs(X), 5)), r = (1 + 0.24 * Math.sin(X * m * 1.5 + j * 0.42) * Math.abs(Z)) * (1 - 0.12 * Math.pow(j / n, 2)); return [x + X * a * g * (1 - 0.1 * Math.pow(j / n, 2) + 0.045 * Math.sin(j * 0.42 + 1)), Y, z + Z * b * g * r]; };
      k.block(x, y, z, W, base, 1.06, '#efe3cf', i); k.box(x, y + base - 0.05, z, W, 0.06, 1.08, '#7fb85e', i);
      const cells = Math.max(1, Math.round((2 * W + 1.6) / 0.17 / N));
      for (let j = 0; j <= n; j++) { const Y = y + base + j * s, H = 0.15;
        for (let u = 0; u < N; u++) { k.solid(at(u + 1, j, 1, Y), at(u, j, 1, Y), at(u, j, 1, Y + H), at(u + 1, j, 1, Y + H), '#ffffff', i); k.solid(at(u + 1, j, 1, Y + H), at(u, j, 1, Y + H), [x, Y + H, z], [x, Y + H, z], j === n ? '#f1ece0' : '#e9e4d8', i); k.solid(at(u, j, 1, Y), at(u + 1, j, 1, Y), [x, Y, z], [x, Y, z], '#d5d0c4', i);
          if (j < n) { const shut = Math.sin(u * 1.9 + j * 0.8) > 0.72; if (shut) k.solid(at(u + 1, j, 0.96, Y + H), at(u, j, 0.96, Y + H), at(u, j, 0.96, Y + s), at(u + 1, j, 0.96, Y + s), '#c48f55', i); else { const lit = (u * 7 + j * 5) % 11 === 0; k[lit ? 'glow' : 'solid'](at(u + 1, j, 0.86, Y + H), at(u, j, 0.86, Y + H), at(u, j, 0.86, Y + s), at(u + 1, j, 0.86, Y + s), lit ? '#ffe2ab' : '#8fb9c4', i); } } } }
      const R = y + top + 0.15; k.box(x + W * 0.08, R, z + 0.14, W * 0.45, 0.03, 0.24, '#2cc3d6', i); k.box(x - W * 0.08, R, z - 0.14, W * 0.42, 0.24, 0.24, '#ffffff', i); k.box(x - W * 0.08, y + h - 0.06, z - 0.1, W * 0.5, 0.06, 0.36, '#c48f55', i);
    },
    // 200+: the tallest one, sea-blue glass in three steps with sky gardens, light lines and a sky bar at the top
    sky(k, x, y, z, W, h, i) {
      const N = 20, crown = h * 0.07, spire = Math.min(1.1, h * 0.09), body = h - crown - spire, pod = Math.min(0.7, h * 0.07), G = ['#4f9a4c', '#6bb257'];
      const ring = (X, a, b) => (u) => { const t = (u / N) * 6.28319, c = Math.cos(t), q = Math.sin(t), e = 0.42; return [X + Math.sign(c) * Math.pow(Math.abs(c), e) * a, z + Math.sign(q) * Math.pow(Math.abs(q), e) * b]; };
      const drum = (f, y0, H, col, how, cells = 0, vv = 0) => { for (let u = 0; u < N; u++) { const [ax, az] = f(u + 1), [bx, bz] = f(u), q = [[ax, y0, az], [bx, y0, bz], [bx, y0 + H, bz], [ax, y0 + H, az]]; how === 'wall' ? k.wall(...q, col, i, [(u * cells) / 16, 0, ((u + 1) * cells) / 16, vv / 16]) : k[how](...q, col, i); } };
      const lid = (f, X, Y, col) => { for (let u = 0; u < N; u++) { const [ax, az] = f(u + 1), [bx, bz] = f(u); k.solid([ax, Y, az], [bx, Y, bz], [X, Y, z], [X, Y, z], col, i); } };
      k.block(x, y, z, W, pod, 1.08, '#efe6d6', i); k.box(x, y + pod, z, W, 0.05, 1.08, '#ffffff', i);
      let Y = y + pod + 0.05, X = x, a = W * 0.46;
      [[0.46, 0], [0.32, -1], [0.22, 1]].forEach(([part, side], j) => {
        const H = (body - pod - 0.05) * part, A = a * (j ? 0.84 : 1), b = 0.48 - j * 0.055; X += side * (a - A) * 0.8; const f = ring(X, A, b), per = 4 * (A + b), cells = Math.max(1, Math.round(per / N / 0.17));
        drum(f, Y, H, j === 1 ? '#4b9fc0' : '#3a8cb3', 'wall', cells, Math.max(2, Math.round(H / 0.21 / 2) * 2));
        const fins = Math.max(3, Math.round(A * 2 / 0.42)); for (let q = 0; q <= fins; q++) { const fx = X - A * 0.88 + (A * 1.76 * q) / fins; k.box(fx, Y, z, 0.045, H, b * 2 + 0.05, '#f4f8f9', i); if (q % 2 === 0) k.glow([fx - 0.022, Y, z + b + 0.032], [fx + 0.022, Y, z + b + 0.032], [fx + 0.022, Y + H, z + b + 0.032], [fx - 0.022, Y + H, z + b + 0.032], j === 1 ? '#bff3ff' : '#ffffff', i); }
        const o = ring(X, A + 0.03, b + 0.03); drum(o, Y + H, 0.09, '#ffffff', 'solid'); lid(o, X, Y + H + 0.09, j < 2 ? '#8cc063' : '#eef2f3');
        if (j < 2) for (let q = 0, c = Math.max(3, Math.round(W * 3)); q < c; q++) k.box(X - A * 0.85 + (A * 1.7 * q) / (c - 1), Y + H + 0.09, z + b * 0.86, 0.16, 0.14 + (q % 3) * 0.05, 0.12, G[q % 2], i);
        Y += H; a = A;
      });
      const c = ring(X, a * 0.8, 0.29), r = ring(X, a * 0.95, 0.36); drum(c, Y + 0.09, crown - 0.15, '#ffd694', 'glow'); drum(r, y + h - spire - 0.08, 0.08, '#ffffff', 'solid'); lid(r, X, y + h - spire, '#ffffff'); k.mast(X, y + h - spire, z, spire, i);
    },
  },
  // other versions of the models, they take turns from day to day
  more: {
    house: [
      (k, x, y, z, W, h, i) => {                           // a fisher's house: pale blue walls, a tin roof, a round basket boat and nets in the yard
        const e = h * 0.58, X = x - 0.1; k.box(X, y, z - 0.16, 0.78, e, 0.58, '#bfe0ea', i); k.box(X, y, z + 0.18, 0.78, 0.05, 0.16, '#e9e6da', i); for (const q of [-0.34, 0, 0.34]) k.box(X + q, y, z + 0.24, 0.03, e * 0.8, 0.03, '#ffffff', i); k.solid([X - 0.43, y + e * 0.76, z + 0.3], [X + 0.43, y + e * 0.76, z + 0.3], [X + 0.43, y + e, z + 0.12], [X - 0.43, y + e, z + 0.12], '#d9583b', i); sash(k, X, y, z - 0.16, 0.74, e, 0.58, 3, 1, '#4f7f92', i, '#ffffff'); gable(k, X, y + e, z - 0.16, 0.88, 0.7, h * 0.38, '#d9583b', '#bfe0ea', i);
        k.rounded(x + 0.36, y, z + 0.32, 0.1, 0.15, 0.15, (t) => 0.7 + t * 0.3, '#9a7448', i, 2, 12); k.box(x + 0.36, y + 0.08, z + 0.32, 0.2, 0.01, 0.2, '#4a3a2c', i); coconut(k, x + 0.42, y, z - 0.3, 1.05, i, -0.06); for (const q of [0.02, 0.18]) k.box(x + q - 0.36, y, z + 0.44, 0.02, 0.26, 0.02, '#8a6a4a', i); k.box(x - 0.26, y + 0.1, z + 0.44, 0.16, 0.15, 0.01, '#5fa8b8', i);
      },
      (k, x, y, z, W, h, i) => {                           // a new white villa: two shifted boxes, a wall of pierced blocks, a small pool
        const e = h * 0.46; k.box(x - 0.14, y, z - 0.2, 0.74, e, 0.56, '#f7f8f5', i); k.box(x + 0.06, y + e, z - 0.12, 0.82, h - e - 0.04, 0.6, '#ffffff', i); k.box(x + 0.06, y + h - 0.04, z - 0.12, 0.88, 0.04, 0.68, '#dfe6e6', i); k.box(x + 0.24, y + e + 0.05, z + 0.185, 0.38, h * 0.34, 0.012, '#6fb2c8', i); for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) if ((a + b) % 2) k.box(x - 0.28 + a * 0.08, y + e + 0.06 + b * 0.085, z + 0.19, 0.07, 0.07, 0.02, '#a9ccd2', i); lit(k, x - 0.14, y + 0.05, z - 0.2, 0.6, e * 0.7, 0.57, '#fff0cf', i);
        water(k, x - 0.1, y, z + 0.34, 0.52, 0.2, i); coconut(k, x + 0.42, y, z + 0.34, 0.8, i, 0.02); hedge(k, x - 0.46, y, z + 0.1, 0.07, 0.6, i);
      },
    ],
    shop: [
      (k, x, y, z, W, h, i) => {                           // a seafood restaurant: an open hall with a tiled roof, tanks in front, a terrace above
        const e = 0.55, n = Math.max(1, Math.round((h - e - 0.4) / 0.5)), s = (h - e - 0.34) / n; for (const a of [-0.46, 0, 0.46]) k.box(x + a, y, z + 0.34, 0.05, e, 0.05, '#ffffff', i); k.box(x, y, z - 0.2, 0.98, e, 0.6, '#d9ecc4', i); lit(k, x, y + 0.08, z - 0.18, 0.86, 0.32, 0.6, '#fff0cf', i); k.box(x, y + e, z - 0.02, 1.04, 0.05, 0.98, '#ffffff', i);
        for (let f = 0; f < n; f++) { const Y = y + e + 0.05 + f * s; k.box(x, Y, z - 0.16, 0.92, s, 0.6, '#c5e3ee', i); k.box(x, Y + s * 0.25, z + 0.145, 0.8, s * 0.5, 0.02, '#5f94a8', i); k.box(x, Y + 0.02, z + 0.42, 0.98, 0.1, 0.02, '#8fcfd8', i); if (f) k.box(x, Y - 0.03, z + 0.24, 0.98, 0.04, 0.4, '#ffffff', i); } hip(k, x, y + h - 0.34, z - 0.06, 1.08, 0.96, 0.34, '#d9583b', i);
        for (const q of [-0.3, -0.08]) { k.box(x + q, y, z + 0.44, 0.19, 0.08, 0.13, '#8fa0a6', i); k.box(x + q, y + 0.08, z + 0.44, 0.18, 0.1, 0.12, '#6fc3d8', i); } parasol(k, x + 0.28, y, z + 0.44, '#2d7fb0', i, 0.14);
      },
      (k, x, y, z, W, h, i) => {                           // a surf cafe in a narrow house: round balconies, a mural of waves, a deck on the roof
        const w = 0.64, X = x - 0.17, n = Math.max(3, Math.round(h / 0.55)), s = h / n; k.box(X, y, z - 0.06, w, h, 0.8, '#fbf8f0', i); for (let f = 1; f < n; f++) { k.box(X, y + f * s + 0.04, z + 0.345, w * 0.7, s * 0.6, 0.012, '#5f94a8', i); k.rounded(X, y + f * s - 0.03, z + 0.34, 0.13, w * 0.46, 0.17, () => 1, f % 2 ? '#8fcfd8' : '#ffffff', i, 1, 12); } lit(k, X, y + 0.05, z - 0.05, w * 0.84, s * 0.62, 0.81, '#fff0cf', i); const m = 6; for (let f = 0; f < m; f++) k.box(X + w / 2 + 0.008, y + (h * f) / m, z - 0.06 + Math.sin(f * 1.2) * 0.08, 0.012, h / m, 0.4, ['#2d7fb0', '#5fb3cc', '#a9dcd9'][f % 3], i);
        for (const a of [-0.28, 0.28]) for (const b of [-0.4, 0.28]) k.box(X + a, y + h, z + b, 0.025, 0.24, 0.025, '#a9784e', i); k.box(X, y + h + 0.24, z - 0.06, 0.66, 0.025, 0.76, '#c9a878', i); for (const [q, c] of [[0.24, '#ffd35c'], [0.32, '#5fb3cc'], [0.4, '#f08a7a']]) k.rounded(x + q, y, z + 0.4, 0.44, 0.035, 0.012, (t) => Math.sqrt(Math.max(0.05, 1 - (t * 2 - 1) ** 2)), c, i, 4, 8); coconut(k, x + 0.36, y, z - 0.2, 1.1, i, 0.05);
      },
    ],
    office: [
      (k, x, y, z, W, h, i) => {                           // a hotel near the beach: bays of blue glass that step left and right, a pool on the roof
        const n = Math.max(4, Math.round(h / 0.4)), s = h / n; k.box(x, y, z - 0.08, 0.96, h - 0.1, 0.76, '#f2f8fa', i); strips(k, x, y, z - 0.08, 0.96, h - 0.1, 0.76, n, '#7fb3c6', i); for (let f = 1; f < n; f++) { const t = f % 2 ? -0.18 : 0.18; k.box(x + t, y + f * s, z + 0.38, 0.56, s * 0.86, 0.2, '#5fa8c4', i); k.box(x + t, y + f * s - 0.02, z + 0.39, 0.6, 0.045, 0.24, '#ffffff', i); k.box(x - t * 1.7, y + f * s, z + 0.4, 0.32, 0.09, 0.16, '#d3ebee', i); } podium(k, x, y, z, 1.04, 0.42, '#e2eef2', i); water(k, x + 0.1, y + h - 0.1, z - 0.04, 0.6, 0.3, i); k.box(x - 0.34, y + h - 0.1, z - 0.2, 0.24, 0.26, 0.4, '#ffffff', i); parasol(k, x + 0.3, y + h - 0.1, z - 0.3, '#ffffff', i, 0.13);
      },
      (k, x, y, z, W, h, i) => {                           // holiday flats: slim white frames, plants hanging down, wooden doors
        const n = Math.max(4, Math.round(h / 0.4)); flats(k, x, y, z - 0.06, 0.92, h, 0.8, i, { wall: '#e8f3f0', glass: '#83aab4', n, rail: '#cfe6e8', out: 0.14, plants: 0 }); const s = h / n; for (let q = 0; q <= 3; q++) k.box(x + (q / 3 - 0.5) * 0.92, y, z + 0.4, 0.04, h + 0.06, 0.18, '#ffffff', i); for (let f = 1; f < n; f++) for (const q of [-0.31, 0, 0.31]) { const r = k.rnd(); if (r < 0.5) k.box(x + q, y + f * s - 0.02, z + 0.485, 0.2, 0.14, 0.05, r < 0.25 ? '#5b9a50' : '#7fb565', i); else if (r > 0.8) k.box(x + q, y + f * s + 0.02, z + 0.35, 0.12, s * 0.7, 0.01, '#a9784e', i); } k.box(x, y + h, z - 0.06, 0.5, 0.18, 0.4, '#ffffff', i); k.lawn(x, y + h + 0.01, z - 0.06, 0.9, 0.78, i);
      },
    ],
    round: [
      (k, x, y, z, W, h, i) => row(x, W, 2, (X, w, q) => {   // 25+: a beach hotel in terraces: every few floors step back, with palms and plunge pools on the steps
        const n = 4, s = (h - 0.45) / n; podium(k, X, y, z, w - 0.02, 0.45, '#f4f1e6', i); for (let f = 0; f < n; f++) { const a = (w - 0.12) * (1 - f * 0.17), X2 = X - (w - 0.12 - a) / 2, Y = y + 0.45 + f * s, m = Math.max(2, Math.round(s / 0.38)); k.box(X2, Y, z - 0.04, a, s, 0.84, '#ffffff', i); strips(k, X2, Y, z - 0.04, a, s, 0.84, m, '#6fa8bd', i); slabs(k, X2, Y, z - 0.02, a, s, 0.92, m, '#fdfdfb', i, 0.04, 0.05); if (f) { coconut(k, X2 + a / 2 + (w - 0.12) * 0.08, Y, z + 0.2, 0.55, i); water(k, X2 + a / 2 + (w - 0.12) * 0.08, Y, z - 0.15, (w - 0.12) * 0.1, 0.3, i); } }
        k.box(X - w * 0.24, y + h, z - 0.04, w * 0.3, 0.12, 0.5, '#dfeaec', i); k.beacon(X - w * 0.24, y + h + 0.16, z);
      }),
    ],
    twin: [
      (k, x, y, z, W, h, i) => {                           // 50+: two slim towers of sea glass, their tops cut like sails that face each other
        const p = 0.65, w = Math.min(W * 0.36, 1.2), o = W / 2 - w / 2 - 0.05, t = 1; podium(k, x, y, z, W, p, '#f2f8fa', i); water(k, x, y + p, z + 0.2, Math.max(0.2, W - 2 * w - 0.3), 0.3, i);
        for (const s of [-1, 1]) { const X = x + s * o, H = (s > 0 ? h : h * 0.92) - p - t, Y = y + p + H, a = w / 2, b = 0.42, lo = X - s * a, hi = X + s * a; k.block(X, y + p, z, w, H, 0.84, s > 0 ? '#7fbccb' : '#8fc6cf', i); for (const e of [1, -1]) k.solid([lo, Y, z + e * b], [hi, Y, z + e * b], [hi, Y + t, z + e * b], [hi, Y + t, z + e * b], '#e9f5f6', i); k.solid([hi, Y, z + b], [hi, Y, z - b], [hi, Y + t, z - b], [hi, Y + t, z + b], '#e9f5f6', i); k.solid([lo, Y, z + b], [hi, Y + t, z + b], [hi, Y + t, z - b], [lo, Y, z - b], '#a9d8dd', i); k.box(hi, y + p, z, 0.06, H + t, 0.9, '#ffffff', i); lit(k, hi, y + p, z + 0.44, 0.07, H + t, 0.04, '#9be8ff', i); slabs(k, X, y + p, z, w, H, 0.84, 5, '#ffffff', i, 0.05, 0.05); k.beacon(hi, Y + t + 0.05, z); }
      },
    ],
    cocoon: [
      (k, x, y, z, W, h, i) => {                           // 100+: a white hotel tower: fins from top to bottom, two open floors with palms
        const w = Math.min(W, 2.7) - 0.1, p = 0.7, N = 3, g = 0.42, s = (h - p - 0.2) / N; podium(k, x, y, z, W, p, '#ffffff', i); for (let f = 0; f < N; f++) { const Y = y + p + f * s, H = s - (f < N - 1 ? g : 0); k.block(x, Y, z, w, H, 0.86, '#86bfd0', i); piers(k, x, Y, z, w, H, 0.86, Math.max(4, Math.round(w / 0.32)), '#ffffff', i, 0.045); k.box(x, Y + H - 0.04, z, w + 0.1, 0.07, 0.98, '#ffffff', i); if (f < N - 1) { k.box(x, Y + H, z, w * 0.5, g, 0.4, '#d3ebee', i); for (const q of [-0.38, -0.2, 0.2, 0.38]) coconut(k, x + q * w, Y + H, z + 0.28, 0.28, i); lit(k, x, Y + H + 0.02, z, w * 0.52, 0.1, 0.42, '#fff0cf', i); k.box(x, Y + s - 0.06, z, w + 0.06, 0.07, 0.94, '#ffffff', i); } }
        k.box(x, y + h - 0.2, z, w * 0.6, 0.3, 0.5, '#e8f3f5', i); lit(k, x, y + h - 0.1, z, w * 0.62, 0.08, 0.52, '#9be8ff', i); k.beacon(x, y + h + 0.15, z);
      },
    ],
    garden: [
      (k, x, y, z, W, h, i) => {                           // a stone carver's yard: marble lions' blocks, balls and lanterns between plants
        path(k, x, y, z, 1.06, 1.06, i, '#e3e6e0'); for (const [a, b, H] of [[-0.3, -0.24, 0.3], [0.02, -0.3, 0.42], [0.32, -0.24, 0.3]]) { k.box(x + a, y + 0.02, z + b, 0.19, 0.08, 0.19, '#cfd4d2', i); k.box(x + a, y + 0.1, z + b, 0.1, H, 0.1, '#fbfbf8', i); k.box(x + a, y + 0.1 + H, z + b, 0.17, 0.05, 0.17, '#fbfbf8', i); lit(k, x + a, y + 0.02 + H, z + b, 0.11, 0.06, 0.11, '#fff0cf', i); } for (const [a, b, r] of [[-0.3, 0.16, 0.12], [0.04, 0.2, 0.09], [0.34, 0.14, 0.13]]) k.rounded(x + a, y + 0.02, z + b, r * 1.9, r, r, (t) => Math.sqrt(Math.max(0.04, 1 - (t * 2 - 1) ** 2)), k.pick(['#fbfbf8', '#e6b9b0', '#a9c6b8']), i, 5, 10); hedge(k, x, y, z + 0.46, 0.9, 0.08, i); coconut(k, x - 0.46, y, z + 0.4, 0.8, i); coconut(k, x + 0.46, y, z - 0.44, 1, i);
      },
      (k, x, y, z, W, h, i) => {                           // a volleyball field on the sand
        k.box(x, y, z, 1.08, 0.03, 1.08, '#f1e2b8', i); for (const q of [-0.4, 0.4]) { k.box(x, y + 0.03, z + q * 0.8, 0.9, 0.006, 0.02, '#2d7fb0', i); k.box(x + q * 1.12, y + 0.03, z, 0.02, 0.006, 0.66, '#2d7fb0', i); } for (const q of [-0.4, 0.4]) k.box(x, y, z + q, 0.03, 0.34, 0.03, '#2d7fb0', i); k.box(x, y + 0.2, z, 0.012, 0.13, 0.78, '#ffffff', i); for (const [a, b, H] of [[-0.46, -0.44, 1.1], [0.46, -0.44, 0.9], [-0.46, 0.46, 0.7]]) coconut(k, x + a, y, z + b, H, i, -a * 0.2); parasol(k, x + 0.42, y + 0.03, z + 0.44, '#d9583b', i, 0.13);
      },
    ],
    pond: [
      (k, x, y, z, W, h, i) => {                           // a resort pool: soft round shapes, white loungers and parasols, palms
        k.lawn(x, y, z, 1.1, 1.1, i); path(k, x, y, z + 0.04, 1, 0.94, i, '#f1ead6'); k.pond(x - 0.14, y + 0.015, z + 0.1, 0.32, 0.26, i); k.pond(x + 0.22, y + 0.016, z - 0.08, 0.24, 0.22, i); for (const [a, b] of [[-0.36, -0.28], [-0.2, -0.32], [0.3, 0.32], [0.44, 0.28]]) { k.box(x + a, y + 0.025, z + b, 0.08, 0.05, 0.2, '#ffffff', i); k.box(x + a, y + 0.07, z + b - 0.08, 0.08, 0.05, 0.04, '#8fcfd8', i); } parasol(k, x - 0.28, y + 0.025, z - 0.26, '#ffffff', i, 0.14); parasol(k, x + 0.37, y + 0.025, z + 0.38, '#2f9a8f', i, 0.14); for (const [a, b, H] of [[-0.46, 0.42, 0.9], [0.46, -0.42, 1.15], [0.02, -0.44, 0.85]]) coconut(k, x + a, y, z + b, H, i, 0.05);
      },
    ],
    tree: [
      null,
      (k, x, y, z, W, h, i) => { k.lawn(x, y, z, 1, 1, i); tree(k, x, y, z, 0.4, 1.05, 'flat', '#4f9a55', i, 0.4); tree(k, x, y + 0.36, z, 0.26, 0.8, 'flat', '#5faa5f', i, 0.4); },   // a sea almond, its branches in flat layers
      (k, x, y, z, W, h, i) => { k.box(x, y, z, 1, 0.03, 1, '#f1e2b8', i); coconut(k, x - 0.26, y, z - 0.06, 1.1, i, -0.08); coconut(k, x + 0.28, y, z + 0.06, 0.95, i, 0.08); for (let q = 0; q < 6; q++) { const t = q / 6, u = (q + 1) / 6, f = (v) => 0.26 - Math.sin(v * 3.1416) * 0.12; k.solid([x - 0.26 + t * 0.54, y + f(t), z + 0.1], [x - 0.26 + u * 0.54, y + f(u), z + 0.1], [x - 0.26 + u * 0.54, y + f(u), z - 0.06], [x - 0.26 + t * 0.54, y + f(t), z - 0.06], q % 2 ? '#2d7fb0' : '#ffffff', i); } },   // a hammock between two palms
    ],
    meadow: [
      (k, x, y, z, W, h, i) => {                           // a park by the sea: palms along a sandy path, basket boats at rest
        k.lawn(x, y, z, W + 0.06, 1.1, i); path(k, x, y, z + 0.14, W + 0.06, 0.24, i, '#f1e2b8'); row(x, W, 0.6, (X, w, q) => coconut(k, X, y, z - 0.36 + (q % 2) * 0.12, 1 + k.rnd() * 0.35, i, (k.rnd() - 0.5) * 0.12)); for (const q of [-0.3, 0.06, 0.34]) { k.rounded(x + q * W, y, z + 0.4, 0.09, 0.15, 0.15, (t) => 0.7 + t * 0.3, '#a07a4e', i, 2, 12); k.box(x + q * W, y + 0.07, z + 0.4, 0.2, 0.01, 0.2, '#4a3a2c', i); } k.bench(x - W * 0.12, y, z - 0.04, i); k.bench(x + W * 0.22, y, z - 0.04, i);
      },
    ],
    corner: [
      (k, x, y, z) => { k.lawn(x, y, z, 1.2, 1.2); path(k, x, y, z + 0.1, 0.9, 0.6, undefined, '#f1ead6'); stall(k, x - 0.16, y, z + 0.02, '#2d7fb0', undefined, 0.46, ['#6fae5a', '#8fbf5a', '#6fae5a']); parasol(k, x + 0.28, y, z + 0.2, '#ffffff', undefined, 0.2); coconut(k, x + 0.42, y, z - 0.36, 1.2, undefined, -0.06); coconut(k, x - 0.44, y, z - 0.4, 1, undefined, 0.05); },   // fresh coconuts
      null,
      (k, x, y, z) => { k.lawn(x, y, z, 1.2, 1.2); for (const [a, b, H] of [[-0.3, -0.2, 1], [0.05, 0.14, 1.2], [0.36, -0.3, 0.9]]) coconut(k, x + a, y, z + b, H, undefined, 0.06); },
    ],
  },
  kerb: {                                                  // palms and white lamps with an arm like a wave; the beach is the quay
    light: '#d6ecff',
    lamp(k, x, y, z) { k.box(x, y, z, 0.035, 0.9, 0.035, '#eef4f5'); const P = [[0, 0.9], [0.07, 1.02], [0.16, 1.03], [0.22, 0.96]]; for (let q = 0; q < 3; q++) k.beam([x, y + P[q][1], z + P[q][0]], [x, y + P[q + 1][1], z + P[q + 1][0]], 0.03, '#5fb3cc'); lit(k, x, y + 0.92, z + 0.22, 0.07, 0.035, 0.09, '#e4f4ff'); },
    tree: (k, x, y, z, s = 1) => (k.rnd() < 0.6 ? coconut(k, x, y, z, (0.85 + k.rnd() * 0.25) * s) : tree(k, x, y, z, 0.18 * s, 0.85 * s, 'flat', '#4f9a55', undefined, 0.45)),
  },
  block: { size: [-37, 55.5, -36, 34], land: ['left'] },
  tells: {     // what each model and its other versions are, for the person who walks past
    tree: ['Coconut palm', null, 'A sea almond|Its branches in flat layers', 'A hammock between two palms'],
    meadow: [null, 'A park by the sea|Palms along a sandy path, basket boats at rest'],
    house: ['Seaside house|A low house with a bright sheet-metal awning, a roof terrace and a steel water tank', 'A fisher\'s house|Pale blue walls, a tin roof, a round basket boat and nets in the yard', 'A new white villa|Two shifted boxes, a wall of pierced blocks, a small pool'],
    garden: [null, 'A stone carver\'s yard|Marble lions\' blocks, balls and lanterns between plants', 'A volleyball field on the sand'],
    shop: ['Mini hotel|A narrow hotel with a balcony on every floor, a painted side wall and a sun roof on top', 'A seafood restaurant|An open hall with a tiled roof, tanks in front, a terrace above', 'A surf cafe in a narrow house|Round balconies, a mural of waves, a deck on the roof'],
    pond: [null, 'A resort pool|Soft round shapes, white loungers and parasols, palms'],
    office: ['Beach resort|A white seafront slab with long balconies that step back, and a pool deck on the roof', 'A hotel near the beach|Bays of blue glass that step left and right, a pool on the roof', 'Holiday flats|Slim white frames, plants hanging down, wooden doors'],
    round: ['Garden hotel|A slim concrete beach hotel with a green strip up its front and planted terraces', 'A beach hotel in terraces|Every few floors step back, with palms and plunge pools on the steps'],
    twin: ['Riverside twins|A pair of curved glass slabs on a shopping podium by the river, one taller than the other', 'Two slim towers of sea glass|Their tops cut like sails that face each other'],
    cocoon: ['Coral balconies|A seafront apartment tower with wavy white balconies like coral, bronze shutters and a roof pool', 'A white hotel tower|Fins from top to bottom, two open floors with palms'],
    sky: ['Sky bar tower|The tallest one, sea-blue glass in three steps with sky gardens, light lines and a sky bar at the top'],
  },
  secrets: [                                                 // stories about the city, for the person who walks there
    { kind: 'gem', sign: 'Dragon Bridge', title: 'The dragon that breathes fire', text: 'Every Saturday and Sunday at 9 in the evening, the 666 metre long Dragon Bridge breathes fire, and then water. It opened on 29 March 2013.', link: 'https://en.wikipedia.org/wiki/Dragon_Bridge_(Da_Nang)' },
    { kind: 'gem', sign: 'Han River Bridge', title: 'The bridge people paid for together', text: 'People of Da Nang gave money for this bridge, which opened on 29 March 2000. It turns to let ships pass, the only bridge working in Vietnam that does.', link: 'https://en.wikipedia.org/wiki/Han_River_Bridge' },
    { kind: 'plaque', sign: 'Cham Museum', title: 'The kingdom before the city', text: 'This coast once belonged to Champa. The Museum of Cham Sculpture, in a building opened in 1919, keeps the largest collection of Cham sculpture in the world.', link: 'https://en.wikipedia.org/wiki/Museum_of_Cham_Sculpture' },
    { kind: 'plaque', sign: 'Marble Mountains', title: 'Five mountains, five elements', text: 'The five Marble Mountains are named after metal, water, wood, fire and earth. The village at their foot carves stone. That stone comes from Quảng Nam now, because taking it from the mountains is forbidden.', link: 'https://en.wikipedia.org/wiki/Marble_Mountains_(Vietnam)' },
    { kind: 'shop', sign: 'Mì Quảng', title: 'A bowl with very little broth', text: 'Mì Quảng has yellow noodles, peanuts, herbs and a sesame cracker, with only a little broth. It comes from Quảng Nam next door, and people serve it at family parties and at Tết.', link: 'https://en.wikipedia.org/wiki/M%C3%AC_Qu%E1%BA%A3ng' },
    { kind: 'gem', sign: 'Red-shanked douc', title: 'The monkeys of Sơn Trà', text: 'The forest of the Sơn Trà peninsula is home to the largest group of red-shanked doucs in Vietnam. These colourful monkeys are critically endangered.', link: 'https://en.wikipedia.org/wiki/Red-shanked_douc' },
    { kind: 'plaque', sign: 'Hải Vân Pass', title: 'The pass of ocean and clouds', text: 'Hải Vân means ocean and clouds. The road north of the city climbs to 496 metres, often into the mist. From 1306 to 1471 the border between Champa and Đại Việt was here.', link: 'https://en.wikipedia.org/wiki/H%E1%BA%A3i_V%C3%A2n_Pass' },
    { kind: 'gem', sign: 'Golden Bridge', title: 'Hands that only look like stone', text: 'In the hills west of the city, two giant hands hold up a golden footbridge, 150 metres long. They look like old stone, but are fibreglass on wire mesh. It opened in 2018.', link: 'https://en.wikipedia.org/wiki/Golden_Bridge_(Vietnam)' },
    { kind: 'lantern', sign: 'Fireworks', title: 'The city of fireworks', text: 'In 2008 four teams, from Canada, Hong Kong, Malaysia and Da Nang, lit up the Han River in the first fireworks contest of the city.', link: 'https://baodanang.vn/english/culture-sport/202404/da-nang-fireworks-city-with-brilliant-16-year-journey-3971558' },
    { kind: 'lantern', sign: 'Lady Buddha', title: 'She looks after the fishermen', text: 'The Lady Buddha of Linh Ứng Pagoda stands 67 metres tall and looks out to sea. People here believe that she protects those who go out to fish.', link: 'https://danangfantasticity.com/en/linh-ung-pagoda' },
    { kind: 'lantern', sign: 'Basket boat', title: 'A boat like a basket', text: 'Fishermen weave these round boats from bamboo and make them watertight with resin or tar. One story says that they were invented to avoid a tax on boats, but nobody is sure.', link: 'https://saigoneer.com/saigon-culture/20609-thung-chai-basket-boats-a-key-part-of-everyday-life-in-coastal-vietnam' },
    { kind: 'plaque', sign: 'Tourane', title: 'The name on old maps', text: 'On old French maps you will not find Da Nang. Under French rule, from 1889, the city was called Tourane.', link: 'https://en.wikipedia.org/wiki/Da_Nang' },
  ],
  places: [{ name: 'Dragon Bridge', is: '666 metres long, it breathes fire and water at the weekend', at: [35, 12.8, -23.6] }, { name: 'Lady Buddha', is: '67 metres tall, she looks out to sea and protects those who fish', at: [-27.6, 14.6, 7], find: 'Lady Buddha, Linh Ung Pagoda, Son Tra, Da Nang' }, { name: 'Administrative Center', is: 'The city hall from 2014, 34 floors in the shape of a lighthouse', at: [-27.6, 15.9, -4], find: 'Da Nang Administrative Center' }, { name: 'Tran Thi Ly Bridge', is: 'Bridge from 2013 that looks like a sail, 145 metres high', at: [35, 6, 19.5] }, { name: 'Marble Mountains', is: 'Five hills named after metal, water, wood, fire and earth', at: [29.4, 7.6, -8.6] }, { name: 'Da Nang Cathedral', is: 'Built in 1923, called the Rooster Church after the bird on its top', at: [47, 8.4, 27], find: 'Da Nang Cathedral' }, { name: 'My Khe Beach', is: 'The long sandy beach of the city, from Son Tra to the Marble Mountains', at: [0, 0.9, 23] }],   // each gets a small pin that opens Google Maps
  landmarks(kit) {
    const { THREE, add, slab, std, box, block, beam, beacon, rounded, solid, scene, parkMat, waterMat, onMode, rnd } = kit, V = (...p) => new THREE.Vector3(...p);
    const cyl = (m, x, y, z, a, b, h, s = 24) => { const o = add(new THREE.CylinderGeometry(a, b, h, s), m, x, y + h / 2, z); o.castShadow = true; return o; };
    // Dragon Bridge: five gold steel tubes that rise over the deck three times. Heart-shaped eyes, a lotus tail and a flame mane, as on the real one.
    {
      const DECK = 1.5, bridge = new THREE.Group(), shiny = (color, emissive, more) => new THREE.MeshPhongMaterial({ color, emissive, specular: '#8a6a20', shininess: 45, side: THREE.DoubleSide, ...more });
      const plates = kit.canvas(256, 256, (g) => { g.fillStyle = '#c77f08'; g.fillRect(0, 0, 256, 256); for (let r = 8; r >= -1; r--) for (let c = -1; c <= 4; c++) { const x = c * 64 + (r % 2 ? 32 : 0), y = r * 32; g.beginPath(); g.moveTo(x - 32, y - 6); g.quadraticCurveTo(x - 30, y + 26, x, y + 42); g.quadraticCurveTo(x + 30, y + 26, x + 32, y - 6); g.closePath(); const k = g.createLinearGradient(0, y - 6, 0, y + 42); k.addColorStop(0, '#d98e0c'); k.addColorStop(1, '#ffd552'); g.fillStyle = k; g.fill(); g.lineWidth = 4; g.strokeStyle = '#a96404'; g.stroke(); } });
      plates.wrapS = plates.wrapT = THREE.RepeatWrapping;
      const gold = shiny('#f8bd22', '#ff9a10'), light = shiny('#ffd95c', '#ffae20'), deep = shiny('#e89a12', '#ff8a10'), scales = shiny('#ffffff', '#ff9a10', { map: plates }), white = std({ color: '#fffdf4', emissive: '#ffd9a0' }), red = new THREE.MeshBasicMaterial({ color: '#c4261b', side: THREE.DoubleSide }), dark = new THREE.MeshBasicMaterial({ color: '#2a1015' }), pink = std({ color: '#ffe08a', emissive: '#ffae20', side: THREE.DoubleSide });
      const lay = (g, m, x = 0, y = 0, z = 0, to = bridge) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; to.add(o); return o; }, bar = (x, y, z, w, h, d, m) => lay(new THREE.BoxGeometry(w, h, d), m, x, y + h / 2, z);
      const body = new THREE.CatmullRomCurve3([[-76, 7.6], [-75.4, 4.4], [-73, 1.2], [-69, 3.8], [-64, 8.4], [-59, 4.2], [-55, 0.2], [-49, 5], [-40, 11.6], [-33, 13], [-26, 11.6], [-17, 5], [-11.5, 0.2], [-8.6, 3.8], [-5.8, 6], [-3.2, 3.6], [-1.6, 3.2], [-0.3, 5.6], [0.1, 9.8]].map(([x, y]) => V(x, y, 0)));
      const N = 420, L = body.getLength(), pts = body.getSpacedPoints(N), up = pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(N, i + 1)], d = b.clone().sub(a).normalize(); return V(-d.y, d.x, 0); }), fat = (i) => 0.3 + 0.7 * Math.min(1, i / 75);
      const skin = (i, a, r) => { const f = fat(i) * r; return [pts[i].x + up[i].x * Math.cos(a) * f * 0.92, pts[i].y + up[i].y * Math.cos(a) * f * 0.92, Math.sin(a) * f * 1.12]; };
      const hide = surface(THREE, 20, N, (u, v) => skin(Math.round(v * N), (u - 0.5) * 6.28319, 0.98)); { const q = hide.attributes.uv; for (let i = 0; i < q.count; i++) q.setXY(i, q.getX(i) * 4, q.getY(i) * L * 0.62); } lay(hide, scales);
      for (let k = -2; k <= 2; k++) lay(surface(THREE, 8, N, (u, v) => { const i = Math.round(v * N), a = k * 0.78, c = skin(i, a, 1.02), t = u * 6.28319, r = 0.23 * fat(i), n = Math.cos(t) * r, z = Math.sin(t) * r; return [c[0] + up[i].x * n, c[1] + up[i].y * n, c[2] + z]; }), gold);
      for (let i = 14; i < N - 10; i += 11) lay(limb(THREE, [-1.9, -1.2, -0.6, 0, 0.6, 1.2, 1.9].map((a) => [...skin(i, a, 1.22), 0.09 * fat(i)]), 6, 18), light);   // the steel frames that hold the tubes
      for (let i = 10; i < N - 14; i += 7) { const f = fat(i), o = lay(flame(THREE, 1.15 * f, 0.95 * f, -0.35 * f, 0.08), i % 2 ? light : deep, pts[i].x + up[i].x * 1.05 * f, pts[i].y + up[i].y * 1.05 * f, 0); o.rotation.z = Math.atan2(up[i].y, up[i].x) + 0.45; }
      // deck, road markings, lamps, piers and hangers
      const pale = std({ color: '#eef2f3' }), road = std({ color: '#616e77' }), grey = std({ color: '#cfd6d9' }), line = std({ color: '#ffffff' });
      bar(-33, DECK - 0.55, 0, 100, 0.55, 2.2, grey); bar(-33, DECK - 0.18, 0, 100, 0.18, 4.4, pale); bar(-33, DECK, 0, 100, 0.03, 3.4, road); bar(-33, DECK, 0, 100, 0.16, 0.22, pale); for (const q of [-1.95, 1.95]) { bar(-33, DECK, q, 100, 0.06, 0.45, pale); bar(-33, DECK + 0.32, q * 1.1, 100, 0.05, 0.05, line); }
      for (let x = -82; x < 16; x += 1.6) for (const q of [-0.62, -1.15, 0.62, 1.15]) bar(x, DECK + 0.03, q, 0.7, 0.012, 0.06, line);
      for (let x = -81; x < 16; x += 4) for (const q of [-2.1, 2.1]) { bar(x, DECK, q, 0.07, 1.3, 0.07, grey); bar(x, DECK + 1.3, q * 0.93, 0.1, 0.07, 0.42, light); }
      for (const x of [-73, -55, -11.5, 1]) { bar(x, -1.2, 0, 3, 0.45, 4.4, grey); lay(new THREE.CylinderGeometry(1.25, 0.8, 1.7, 4).rotateY(Math.PI / 4), pale, x, -0.05, 0).scale.set(1, 1, 1.5); }
      pts.forEach((p, i) => { if (i % 8 === 0 && p.y > DECK + 1.3 && i > 24 && i < N - 36) for (const q of [-1, 1]) lay(new THREE.CylinderGeometry(0.035, 0.035, p.y - DECK, 5), line, p.x, (p.y + DECK) / 2, q); });
      // the tail opens into three lotus flowers
      const lotus = (x, y, r, tilt) => { const G = new THREE.Group(); for (const [n, w, h, lean, m, off] of [[6, 0.75, 1.5, 0.35, light, 0], [8, 0.85, 1.35, 0.8, pink, 0.4], [8, 0.8, 1.05, 1.15, gold, 0]]) for (let k = 0; k < n; k++) lay(petal(THREE, w, h, lean, 0.35), m, 0, 0, 0, G).rotation.y = (k / n) * 6.28319 + off; lay(new THREE.SphereGeometry(0.3, 12, 8), deep, 0, 0.25, 0, G); G.position.set(x, y, 0); G.rotation.z = tilt; G.scale.setScalar(r); bridge.add(G); };
      lotus(-76.1, 7.5, 1.5, 0.12); for (const [x, y, r, t] of [[-77.7, 6.6, 0.95, 0.75], [-74.5, 6.8, 0.95, -0.7]]) { lay(limb(THREE, [[-75.6, 4.6, 0, 0.2], [(x - 75.8) / 2, 5.6, 0, 0.16], [x, y, 0, 0.14]], 8, 12), gold); lotus(x, y, r, t); }
      // the head
      const H = new THREE.Group(), put = (g, m, x = 0, y = 0, z = 0, r = [0, 0, 0], to = H) => { const o = lay(g, m, x, y, z, to); o.rotation.set(...r); return o; };
      const loft = (rows, k = 2.6) => surface(THREE, 28, 36, (u, v) => { const [x, top, bot, w] = along(rows, v), a = u * 6.28319, c = Math.cos(a), d = Math.sin(a), q = (n) => Math.sign(n) * Math.pow(Math.abs(n), 2 / k); return [x, (top + bot) / 2 + q(d) * (top - bot) / 2, q(c) * Math.max(0.01, w)]; });
      put(loft([[-1.9, 0.55, -1.25, 0.8], [-1.1, 1.15, -1.25, 1.08], [-0.3, 1.5, -0.95, 1.2], [0.5, 1.42, -0.42, 1.12], [1.2, 0.98, -0.3, 0.86], [2, 0.72, -0.26, 0.7], [2.8, 0.82, -0.16, 0.7], [3.4, 1.12, 0, 0.78], [3.9, 1.02, 0.16, 0.6], [4.2, 0.62, 0.46, 0.05]]), gold);   // skull and upper jaw
      const jaw = new THREE.Group(); jaw.position.set(-0.35, -0.75, 0); jaw.rotation.z = -0.42; H.add(jaw);
      put(loft([[-0.5, 0.35, -0.6, 0.85], [0.4, 0.2, -0.55, 0.88], [1.4, 0.06, -0.42, 0.7], [2.4, 0.1, -0.32, 0.6], [3.1, 0.34, -0.2, 0.46], [3.5, 0.42, 0.16, 0.05]]), gold, 0, 0, 0, [0, 0, 0], jaw);
      put(loft([[-0.4, 0.75, 0, 0.7], [0.8, 0.5, 0.05, 0.66], [2, 0.2, 0.02, 0.5], [2.9, 0.2, 0.1, 0.3]]), red, 0, 0.06, 0, [0, 0, 0], jaw); put(limb(THREE, [[0.4, 0.5, 0, 0.3], [1.6, 0.42, 0, 0.3], [2.7, 0.62, 0, 0.22], [3.5, 1.05, 0, 0.13], [3.9, 0.9, 0, 0.02]], 10, 24), std({ color: '#ef5a4a', emissive: '#7a1008' }), 0, 0, 0, [0, 0, 0], jaw);
      put(loft([[0.2, -0.3, -0.7, 0.8], [1.4, -0.2, -0.45, 0.62], [3, -0.06, -0.24, 0.55], [3.8, 0.2, 0.1, 0.3]]), red);
      const tooth = (x, y, z, h, to, down) => put(new THREE.ConeGeometry(0.075 + h * 0.09, h, 7), white, x, y + (down ? -h / 2 : h / 2), z, [down ? Math.PI : 0, 0, 0], to);
      const heart = new THREE.Shape(); heart.moveTo(0, -0.42); heart.bezierCurveTo(-0.62, 0.02, -0.42, 0.52, 0, 0.24); heart.bezierCurveTo(0.42, 0.52, 0.62, 0.02, 0, -0.42);
      const eye = (d) => new THREE.ExtrudeGeometry(heart, { depth: d, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05, bevelSegments: 3, curveSegments: 14 });
      for (const q of [-1, 1]) {
        for (let k = 0; k < 8; k++) tooth(0.95 + k * 0.36, -0.2 + k * 0.035, q * (0.68 - k * 0.012), 0.24, H, true); tooth(3.35, 0.08, q * 0.56, 0.62, H, true); tooth(2.95, 0, q * 0.6, 0.4, H, true);
        for (let k = 0; k < 7; k++) tooth(1 + k * 0.33, 0.08, q * (0.66 - k * 0.035), 0.22, jaw, false); tooth(3.05, 0.28, q * 0.34, 0.5, jaw, false);
        const E = new THREE.Group(); E.position.set(0.72, 0.78, q * 1.0); E.rotation.set(-q * 0.28, q > 0 ? 0.24 : Math.PI - 0.24, 0); H.add(E); put(eye(0.1), red, 0, 0, -0.05, [0, 0, 0], E).scale.set(1.22, 1.22, 1); put(eye(0.12), white, 0, 0, 0.04, [0, 0, 0], E); put(new THREE.SphereGeometry(0.17, 14, 10), dark, 0.05, 0.02, 0.22, [0, 0, 0], E).scale.z = 0.5; put(new THREE.SphereGeometry(0.055, 8, 6), white, 0.1, 0.09, 0.31, [0, 0, 0], E);
        put(limb(THREE, [[1.7, 0.95, q * 0.62, 0.1], [1.15, 1.42, q * 0.95, 0.2], [0.3, 1.72, q * 1.08, 0.2], [-0.7, 1.95, q * 1.2, 0.13], [-1.5, 2.45, q * 1.3, 0.02]], 9, 24), light);   // brow
        put(limb(THREE, [[1.4, 0.15, q * 0.82, 0.05], [2.1, 0.12, q * 0.78, 0.12], [2.9, 0.24, q * 0.76, 0.12], [3.6, 0.44, q * 0.68, 0.05]], 8, 20), light);   // lip
        put(limb(THREE, [[3.45, 1.02, q * 0.5, 0.2], [3.85, 1.3, q * 0.5, 0.17], [3.6, 1.62, q * 0.48, 0.12], [3.2, 1.45, q * 0.46, 0.07], [3.35, 1.25, q * 0.46, 0.02]], 9, 24), light); put(new THREE.SphereGeometry(0.12, 10, 8), dark, 3.98, 0.86, q * 0.34);   // curled nostril
        put(limb(THREE, [[3.5, 0.6, q * 0.7, 0.11], [4.5, 0.75, q * 1.25, 0.1], [5.1, 0.1, q * 1.55, 0.085], [4.6, -0.75, q * 1.75, 0.065], [5, -1.5, q * 1.9, 0.02]], 7, 30), light);   // whisker
        put(limb(THREE, [[-0.4, 1.35, q * 0.55, 0.2], [-1.3, 2.15, q * 0.75, 0.19], [-2.4, 2.35, q * 0.85, 0.14], [-3.3, 3.05, q * 0.95, 0.02]], 9, 26), pink); put(limb(THREE, [[-1.7, 2.25, q * 0.8, 0.13], [-1.9, 2.8, q * 0.9, 0.09], [-1.6, 3.3, q * 0.95, 0.01]], 8, 14), pink);   // horn
        for (let k = 0; k < 7; k++) for (const [m, dz, s] of [[deep, 0.1, 1.18], [k % 2 ? light : gold, 0.24, 0.9]]) { const a = 2.62 + k * 0.27, o = put(flame(THREE, 2.3 * s, 0.78, (k < 3 ? 0.75 : 0.95) * s, 0.09), m, -1 - 0.12 * k + Math.cos(a) * 0.3, 0.95 - k * 0.38, q * (0.95 + dz - k * 0.03)); o.rotation.set(0, q * 0.32, a); }   // mane
        for (let k = 0; k < 4; k++) { const o = put(flame(THREE, 1.25 - k * 0.14, 0.4, -0.4, 0.07), k % 2 ? light : deep, 0.15 + k * 0.55, -0.42, q * (0.62 - k * 0.06), [0, q * 0.12, -2.15 + k * 0.12], jaw); }   // beard
      }
      for (let k = 0; k < 4; k++) put(flame(THREE, 1.5 - k * 0.22, 0.6 - k * 0.07, 0.6, 0.1), k % 2 ? light : deep, 0.2 + k * 0.75, 1.36 - k * 0.24, 0, [0, 0, 2.35 - k * 0.1]);   // crest along the forehead
      // fire at night
      const flames = new THREE.Group(), tongue = new THREE.LatheGeometry([[0, 0], [0.45, 0.16], [0.95, 0.4], [1, 0.52], [0.62, 0.72], [0.2, 0.9], [0, 1]].map((q) => new THREE.Vector2(...q)), 14);
      for (const [turn, r, l, c] of [[-0.3, 0.75, 5.2, '#ff5a1f'], [-0.02, 0.5, 4.2, '#ff7a24'], [-0.6, 0.5, 4, '#ff7a24'], [-0.2, 0.46, 3.6, '#ffc23a'], [-0.3, 0.26, 2.4, '#fff3b8']]) { const o = put(tongue, new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.85, depthWrite: false, fog: false }), 2.5, -0.55, 0, [0, 0, turn - Math.PI / 2], flames); o.scale.set(r, l, r); o.castShadow = false; o.renderOrder = flames.children.length; }
      H.add(flames); H.position.set(0.9, 11.1, 0); H.scale.setScalar(1.45); H.rotation.y = -0.28; bridge.add(H); bake(THREE, bridge, flames); bridge.scale.setScalar(0.8); bridge.position.set(35, -0.24, -23.6); bridge.rotation.y = -0.1; scene.add(bridge);
      for (const [x, z] of [[-31.5, -30.4], [48.5, -22.2]]) add(slab(9.6, 9, 2.5, 2.1), parkMat, x, -1.2, z);   // the banks where the bridge lands
      onMode((mode) => { const n = mode === 'night'; for (const [m, v] of [[gold, 0.5], [light, 0.6], [deep, 0.4], [scales, 0.28], [pink, 0.55], [white, 0.6]]) m.emissiveIntensity = n ? v : m === white ? 0 : m === scales ? 0.1 : 0.2; flames.visible = n; });
    }
    // Lady Buddha on her green hill: crown with a small Buddha, one hand raised, the other with the water flask
    {
      const X = -27.6, Z = 8, stone = std({ color: '#eff1f2', emissive: '#ffe0ac', side: THREE.DoubleSide }), shade = std({ color: '#d6d8d8', emissive: '#ffd79a', side: THREE.DoubleSide }), mark = std({ color: '#8f897c' }); onMode((mode) => { stone.emissiveIntensity = mode === 'night' ? 0.24 : 0; shade.emissiveIntensity = mode === 'night' ? 0.18 : 0; });
      add(slab(8.4, 10.6, 3.6, 0.05), parkMat, X, 0, Z); add(new THREE.LatheGeometry([[4, 0], [3.7, 0.7], [2.9, 1.5], [2.3, 1.9], [0, 1.95]].map((p) => new THREE.Vector2(...p)), 36), parkMat, X, 0, Z - 1).castShadow = true;
      const G = new THREE.Group(), put = (g, m, x = 0, y = 0, z = 0, r = [0, 0, 0], k = [1, 1, 1], to = G) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.rotation.set(...r); o.scale.set(...k); o.castShadow = o.receiveShadow = true; to.add(o); return o; }, ball = new THREE.SphereGeometry(1, 24, 18);
      G.position.set(X, 1.9, Z - 1); G.rotation.y = 0.5; scene.add(G);
      // stepped base and lotus throne
      for (const [r, h, y] of [[2.35, 0.22, 0], [2.1, 0.22, 0.22], [1.75, 0.5, 0.44]]) put(new THREE.CylinderGeometry(r, r, h, 8), shade, 0, y + h / 2, 0, [0, Math.PI / 8, 0]);
      for (let k = 0; k < 4; k++) put(new THREE.BoxGeometry(0.9, 0.11 * (4 - k), 0.2), stone, 0, 0.055 * (4 - k), 2.25 + k * 0.17);
      put(new THREE.CylinderGeometry(1.3, 1.5, 0.95, 32), stone, 0, 1.35, 0);
      for (const [n, r, y, w, h, lean, tip, off, m] of [[16, 1.42, 1.32, 0.72, 0.62, 0.42, Math.PI * 0.86, 0, shade], [16, 1.2, 1.12, 0.74, 1.0, 0.5, 0.1, 0.2, stone], [16, 1.08, 1.3, 0.66, 1.05, 0.3, 0.05, 0, shade], [14, 0.95, 1.4, 0.6, 1.02, 0.16, 0, 0.2, stone]]) for (let k = 0; k < n; k++) { const a = (k / n) * 6.28319 + off, o = put(petal(THREE, w, h, lean, 0.3), m, Math.sin(a) * r, y, Math.cos(a) * r); o.rotation.set(tip, a, 0, 'YXZ'); }
      // robe with long folds; the rows are [height, half width, half depth, sway, fold depth]
      const robe = [[2.0, 1.12, 0.92, 0, 0.1], [2.5, 1.02, 0.84, 0, 0.1], [3.6, 0.88, 0.74, 0.03, 0.08], [5, 0.82, 0.68, 0.07, 0.06], [6.4, 0.84, 0.66, 0.08, 0.05], [7.6, 0.8, 0.62, 0.05, 0.04], [8.8, 0.88, 0.62, 0.02, 0.025], [9.7, 0.92, 0.58, 0, 0.012], [10.25, 0.62, 0.46, 0, 0], [10.55, 0.3, 0.3, 0, 0], [11, 0.26, 0.27, 0, 0]], dy = -0.05;
      put(surface(THREE, 120, 90, (u, v) => { const [y, a, b, sway, fold] = along(robe, v), t = u * 6.28319, w = 1 + fold * (Math.sin(t * 13 + y * 0.35) + 0.5 * Math.sin(t * 23 - y * 0.5)) * 0.75; return [Math.cos(t) * a * w + sway, y + dy, Math.sin(t) * b * w]; }), stone);
      // the front sash and curved folds that hang from the waist
      for (let k = 0; k < 6; k++) { const y = 7.4 - k * 0.72, w = 0.4 + k * 0.035, d = 0.7 + k * 0.022; put(limb(THREE, [[-w, y + 0.55, d - 0.2, 0.02], [-w * 0.6, y + 0.12, d, 0.055], [0.06, y - 0.08, d + 0.05, 0.065], [w * 0.6 + 0.1, y + 0.12, d, 0.055], [w + 0.1, y + 0.55, d - 0.2, 0.02]], 7, 20), k % 2 ? shade : stone); }
      for (const q of [-1, 1]) put(limb(THREE, [[q * 0.16, 7.9, 0.66, 0.05], [q * 0.2, 6, 0.76, 0.07], [q * 0.26, 4, 0.82, 0.08], [q * 0.34, 2.3, 0.95, 0.1]], 7, 24), stone);
      // veil: over the crown, down the back and past the shoulders, open in front
      const veil = [[12.22, 0.02, 0.02, 0.1, 0.1], [12.1, 0.3, 0.34, 0.1, 0.25], [11.75, 0.47, 0.47, 0.08, 0.72], [10.9, 0.56, 0.5, 0.02, 0.92], [10.35, 0.66, 0.56, 0, 0.9], [9.8, 1.0, 0.7, 0, 1.0], [9, 1.12, 0.76, 0, 1.15], [7.5, 1.12, 0.8, 0, 1.3], [5.5, 1.1, 0.84, 0, 1.4], [3.6, 1.16, 0.92, 0, 1.45], [2.6, 1.24, 1.0, 0, 1.45]];
      for (const [grow, m] of [[1, stone], [0.955, shade]]) put(surface(THREE, 96, 80, (u, v) => { const [y, a, b, lift, open] = along(veil, v), t = Math.PI / 2 + open * 0.72 + u * (6.28319 - open * 1.44), f = 1 + Math.min(0.055, v * 0.09) * (Math.sin(t * 15 + y * 0.3) + 0.4 * Math.sin(t * 27)); return [Math.cos(t) * a * f * grow, y + dy, Math.sin(t) * b * f * grow - 0.06]; }), m);
      // head: face, ears, hair line, crown and the small Buddha in it
      const face = surface(THREE, 40, 32, (u, v) => { const t = u * 6.28319, p = v * Math.PI, y = Math.cos(p), r = Math.sin(p), jaw = y < 0 ? 1 + 0.16 * y : 1; let z = Math.sin(t) * r * 0.36, x = Math.cos(t) * r * 0.33 * jaw; if (z > 0.2) z += 0.085 * Math.exp(-((x / 0.045) ** 2)) * Math.exp(-(((y + 0.08) / 0.2) ** 2)); return [x, y * 0.46, z]; });
      put(face, stone, 0, 11.12, 0.1); for (const q of [-1, 1]) { put(ball, stone, q * 0.335, 11.05, 0.1, [0, 0, 0], [0.05, 0.19, 0.08]); put(limb(THREE, [[q * 0.06, 11.16, 0.445, 0.006], [q * 0.13, 11.125, 0.437, 0.014], [q * 0.21, 11.16, 0.375, 0.006]], 5, 10), mark); put(limb(THREE, [[q * 0.045, 11.24, 0.45, 0.006], [q * 0.13, 11.29, 0.42, 0.011], [q * 0.23, 11.24, 0.35, 0.004]], 5, 10), mark); }
      put(limb(THREE, [[-0.085, 10.905, 0.42, 0.006], [0, 10.89, 0.452, 0.02], [0.085, 10.905, 0.42, 0.006]], 5, 10), std({ color: '#c59a8c' })); put(ball, mark, 0, 11.36, 0.43, [0, 0, 0], [0.018, 0.018, 0.014]);
      put(ball, shade, 0, 11.42, 0.0, [0, 0, 0], [0.37, 0.24, 0.37]); for (let k = -3; k <= 3; k++) { const a = k * 0.34; put(petal(THREE, 0.2, 0.42 - Math.abs(k) * 0.045, 0.05, 0.2), stone, Math.sin(a) * 0.38, 11.42, Math.cos(a) * 0.36, [0, a, 0]); }
      put(ball, stone, 0, 11.62, 0.44, [0, 0, 0], [0.09, 0.06, 0.06]); put(ball, stone, 0, 11.7, 0.44, [0, 0, 0], [0.055, 0.085, 0.045]); put(ball, stone, 0, 11.81, 0.44, [0, 0, 0], [0.036, 0.042, 0.036]);
      // necklace
      for (const [w, drop, r] of [[0.32, 0.38, 0.03], [0.46, 0.85, 0.035]]) put(limb(THREE, [[-w, 10.15, 0.4, r], [-w * 0.7, 10.15 - drop * 0.7, 0.56, r], [0, 10.15 - drop, 0.63, r * 1.3], [w * 0.7, 10.15 - drop * 0.7, 0.56, r], [w, 10.15, 0.4, r]], 7, 24), shade); for (const [x, y] of [[0, 9.2], [-0.3, 9.45], [0.3, 9.45]]) put(ball, shade, x, y, 0.64, [0, 0, 0], [0.07, 0.09, 0.05]);
      // arms, wide sleeves, hands
      const sleeve = (x0, y0, z0, x1, y1, z1, len) => { for (const [m, k] of [[stone, 1], [shade, 0.9]]) put(surface(THREE, 40, 30, (u, v) => { const t = u * 6.28319, e = Math.pow(v, 0.8), w = 0.2 + 0.2 * v; return [x0 + (x1 - x0) * v + Math.cos(t) * w * 0.55 * k, y0 + (y1 - y0) * v + Math.sin(t) * (Math.sin(t) < 0 ? 0.2 + len * e * (1 + 0.05 * Math.sin(v * 30)) : 0.2) * k, z0 + (z1 - z0) * v + Math.cos(t * 2) * 0.03]; }), m); };
      put(limb(THREE, [[-0.72, 9.75, 0.05, 0.3], [-0.98, 9, 0.12, 0.31], [-1.0, 8.35, 0.35, 0.3], [-0.86, 8.55, 0.72, 0.22], [-0.7, 9.0, 0.96, 0.13]], 14, 30), stone); sleeve(-1.0, 8.4, 0.3, -0.8, 8.8, 0.86, 2.6);
      put(limb(THREE, [[0.72, 9.75, 0.05, 0.3], [1, 9, 0.12, 0.31], [1.02, 8.2, 0.35, 0.3], [0.72, 7.95, 0.75, 0.22], [0.36, 7.95, 0.98, 0.13]], 14, 30), stone); sleeve(1.02, 8.2, 0.3, 0.56, 7.98, 0.88, 2.9);
      put(ball, stone, -0.68, 9.22, 1.0, [0, 0, 0.05], [0.13, 0.19, 0.075]); for (let k = 0; k < 4; k++) { const x = -0.79 + k * 0.073, bent = k === 3; put(limb(THREE, bent ? [[x, 9.34, 1.02, 0.036], [x + 0.03, 9.46, 1.1, 0.034], [x + 0.05, 9.38, 1.17, 0.026]] : [[x, 9.34, 1, 0.036], [x, 9.52, 1.0, 0.034], [x, 9.7 - Math.abs(k - 1) * 0.03, 1.04, 0.02]], 7, 10), stone); } put(limb(THREE, [[-0.58, 9.16, 1.04, 0.042], [-0.5, 9.28, 1.12, 0.036], [-0.53, 9.37, 1.17, 0.024]], 7, 10), stone);
      put(ball, stone, 0.26, 7.98, 1.04, [0, 0.3, 0.1], [0.19, 0.09, 0.12]); for (let k = 0; k < 4; k++) put(limb(THREE, [[0.2, 7.92 + k * 0.055, 1.1, 0.036], [0.08, 7.92 + k * 0.055, 1.2, 0.034], [-0.02, 7.93 + k * 0.055, 1.14, 0.022]], 7, 10), stone);
      put(new THREE.LatheGeometry([[0, 0], [0.09, 0], [0.07, 0.06], [0.16, 0.2], [0.18, 0.32], [0.12, 0.46], [0.055, 0.56], [0.05, 0.7], [0.1, 0.78], [0.06, 0.8]].map((p) => new THREE.Vector2(...p)), 20), shade, 0.06, 7.72, 1.12, [0.12, 0, 0.18]);
      G.scale.set(1.12, 1.02, 1.12); bake(THREE, G);
      const P = (x, z, w, y) => { const c = '#d2553a', a = w / 2, u = 0.42; block(x, y, z, w * 0.72, 0.7, w * 0.6, '#f7e2a6', -1); for (const [A, B, C, D] of [[[-a, a * 0.8], [a, a * 0.8], [a * 0.5, 0], [-a * 0.5, 0]], [[a, -a * 0.8], [-a, -a * 0.8], [-a * 0.5, 0], [a * 0.5, 0]], [[a, a * 0.8], [a, -a * 0.8], [a * 0.5, 0], [a * 0.5, 0]], [[-a, -a * 0.8], [-a, a * 0.8], [-a * 0.5, 0], [-a * 0.5, 0]]]) solid([x + A[0], y + 0.7, z + A[1]], [x + B[0], y + 0.7, z + B[1]], [x + C[0], y + 0.7 + u, z + C[1]], [x + D[0], y + 0.7 + u, z + D[1]], c, -1); };
      P(X - 1.2, Z + 3.9, 2, 0.05); P(X - 1.2, Z + 3.9, 1.2, 0.95);
    }
    // Administrative Center: a rounded glass tower like a lighthouse, on a ship-shaped base
    {
      const X = -27.6, Z = -4, shape = (t) => 0.9 + 0.16 * Math.sin(t * 2.6) - 0.42 * t * t * t; add(slab(8.4, 9, 3.6, 0.05), parkMat, X, 0, Z);
      rounded(X, 0.05, Z, 0.9, 3.5, 2.3, (t) => 1 - 0.06 * t, '#eef3f4', -1, 1, 28); rounded(X, 0.95, Z, 0.7, 2.6, 1.8, () => 1, '#cfe3ea', -1, 1, 28);
      const at = rounded(X, 1.6, Z, 12.4, 1.7, 1.7, shape, '#5fa6c4', -1, 24, 24), out = (k, t) => { const p = at(k, t); return [X + (p[0] - X) * 1.03, p[1], Z + (p[2] - Z) * 1.03]; };
      for (let j = 1; j < 24; j += 1) for (let k = 0; k < 24; k++) beam(out(k, j / 24), out(k + 1, j / 24), 0.07, '#f4f8f9'); for (let k = 0; k < 24; k += 4) for (let j = 0; j < 12; j++) beam(out(k, j / 12), out(k, (j + 1) / 12), 0.12, '#f4f8f9');
      const R = 1.7 * shape(1); for (let k = 0; k < 20; k++) { const p = (q, f) => { const a = (q / 20) * 6.283; return [X + Math.cos(a) * R * f, 14, Z + Math.sin(a) * R * f]; }, hi = (q) => 0.9 + 0.7 * Math.cos((q / 20) * 6.283), a = p(k, 1), b = p(k + 1, 1); solid(b, a, [a[0], a[1] + hi(k), a[2]], [b[0], b[1] + hi(k + 1), b[2]], '#dcebf0', -1); }
      beacon(X + R, 15.8, Z);
    }
    // Tran Thi Ly Bridge: one leaning white mast, to the islet
    {
      const A = V(27, 0, 14.5), B = V(43, 0, 24.5), n = V(-10, 0, 16).normalize(), at = (t, y, s = 0) => { const p = A.clone().lerp(B, t); return [p.x + n.x * s, y, p.z + n.z * s]; }, C = '#ffffff', foot = 0.5, tip = 0.34, H = 8.4;
      for (const s of [-0.55, -0.25, 0, 0.25, 0.55]) beam(at(0, 1.05, s), at(1, 1.05, s), 0.32, Math.abs(s) > 0.5 ? '#eef2f4' : '#8b959d');
      beam(at(foot, -1.2), at(foot, 1), 1.1, '#e4eaec'); beam(at(foot, 1), at((foot + tip) / 2, H / 2 + 0.6), 0.5, C); beam(at((foot + tip) / 2, H / 2 + 0.6), at(tip, H), 0.36, C); beacon(...at(tip, H + 0.2));
      for (let i = 0; i < 12; i++) { const k = i / 11, u = 0.42 + 0.58 * (1 - k), m = at(foot + (tip - foot) * (1 - k * 0.6), H - k * 4.2); beam(m, at(0.56 + 0.42 * (1 - k), 1.1), 0.05, '#f3b233'); for (const s of [-0.55, 0.55]) if (i < 9) beam(m, at(0.02 + k * 0.3, 1.1, s), 0.05, '#f3b233'); }
    }
    // Marble Mountains
    {
      add(slab(8.4, 12, 3.6, 0.05), parkMat, 28.2, 0, -7); const rock = std({ color: '#8d9a8c', flatShading: true }), green = std({ color: '#5b9455', flatShading: true });
      for (const [x, z, r, h] of [[26.6, -9.6, 1.7, 5.4], [29.4, -8.6, 2, 7.2], [30.6, -5.2, 1.3, 4], [26.4, -5.8, 1.25, 3.4], [28.2, -11.4, 1.3, 3.6]]) for (const [m, f, g] of [[rock, 1, 1], [green, 1.06, 0.45]]) {
        const o = new THREE.LatheGeometry([[1, 0], [0.95, 0.25], [0.8, 0.55], [0.55, 0.85], [0.25, 0.98], [0, 1]].map((p) => new THREE.Vector2(...p)), 11), q = o.attributes.position; for (let i = 0; i < q.count; i++) { const a = Math.atan2(q.getZ(i), q.getX(i)), w = 1 + 0.13 * Math.sin(a * 3 + x) + 0.1 * Math.sin(a * 5 + q.getY(i) * 7 + z); q.setX(i, q.getX(i) * w); q.setZ(i, q.getZ(i) * w); } o.computeVertexNormals();
        const s = add(o, m, x, m === green ? h * 0.52 : -0.1, z); s.scale.set(r * (m === green ? 0.86 : 1), h * (m === green ? 0.5 : 1), r * (m === green ? 0.86 : 1)); s.castShadow = true;
      }
      for (let k = 0; k < 5; k++) { rounded(28.5, 0.05 + k * 0.6, -3.6, 0.5, 0.5 - k * 0.06, 0.5 - k * 0.06, () => 1, '#e2eef2', -1, 1, 8); rounded(28.5, 0.55 + k * 0.6, -3.6, 0.12, 0.72 - k * 0.08, 0.72 - k * 0.08, (t) => 1 - t * 0.4, '#d2553a', -1, 1, 8); }
    }
    // The pink cathedral, on the islet
    {
      add(slab(15, 11, 5, 1.1), parkMat, 47, -1.2, 27); const K = '#f3a3ad', Wt = '#fff4ee', X = 47, Z = 26;
      block(X, -0.1, Z - 1.4, 2.2, 2.4, 4.4, K, -1); solid([X - 1.2, 2.3, Z + 0.8], [X - 1.2, 2.3, Z - 3.6], [X, 3.5, Z - 3.6], [X, 3.5, Z + 0.8], '#b5533f', -1); solid([X + 1.2, 2.3, Z - 3.6], [X + 1.2, 2.3, Z + 0.8], [X, 3.5, Z + 0.8], [X, 3.5, Z - 3.6], '#b5533f', -1);
      for (const q of [-1, 1]) { box(X + q * 1.05, -0.1, Z + 1, 0.5, 3.2, 0.5, K); box(X + q * 1.05, 3.1, Z + 1, 0.2, 0.7, 0.2, Wt); } block(X, -0.1, Z + 1, 1.4, 4.8, 1.2, K, -1); box(X, 4.7, Z + 1, 1.6, 0.14, 1.4, Wt);
      for (let k = 0; k < 4; k++) { const c = [[-0.7, 0.6], [0.7, 0.6], [0.7, -0.6], [-0.7, -0.6]], a = c[k], b = c[(k + 1) % 4]; solid([X + a[0], 4.8, Z + 1 + a[1]], [X + b[0], 4.8, Z + 1 + b[1]], [X, 7.6, Z + 1], [X, 7.6, Z + 1], K, -1); } box(X, 7.4, Z + 1, 0.08, 0.7, 0.08, Wt); box(X, 7.75, Z + 1, 0.36, 0.08, 0.08, Wt);
    }
    // My Khe beach: umbrellas on the sand, round basket boats on the water
    const shade = ['#e8453c', '#ffffff', '#f6c42e', '#12a5b5'], umbrella = (x, z, k) => { beam([x, 0, z], [x, 0.62, z], 0.05, '#fff'); for (let j = 0; j < 8; j++) { const p = (q) => [x + Math.cos((q / 8) * 6.283) * 0.5, 0.5, z + Math.sin((q / 8) * 6.283) * 0.5]; solid(p(j + 1), p(j), [x, 0.78, z], [x, 0.78, z], j % 2 ? '#fff' : shade[k % 4 === 1 ? 0 : k % 4], -1); } box(x + 0.5, 0, z + 0.1, 0.28, 0.12, 0.7, '#fff'); };
    for (let k = 0; k < 9; k++) umbrella(30.6, 1.5 + k * 1.35, k); for (let k = 0; k < 12; k++) umbrella(-24 + k * 4.2, 17.1, k);
    const basket = std({ color: '#b9803f', side: THREE.DoubleSide }), rim = std({ color: '#1f7fb5' });
    for (const [x, z] of [[34.5, 3], [36, 6.5], [34.8, 9], [37.5, 1], [-20, 20.4], [-9, 21.2], [3, 20.2], [12.5, 21], [15, 20], [-35, 12], [-36.5, 9]]) { const y = 0.45 - 1.4 * Math.min(1, (Math.max(Math.abs(x) - 32.5, Math.abs(z) - 18) + 0.6) / 5.6), b = add(new THREE.SphereGeometry(0.75, 16, 8, 0, 6.283, Math.PI * 0.55, Math.PI * 0.45), basket, x, y, z); b.castShadow = true; b.add(new THREE.Mesh(new THREE.TorusGeometry(0.74, 0.07, 6, 18).rotateX(Math.PI / 2).translate(0, -0.1, 0), rim)); if (y < -0.6) kit.bob(b); }
  },
  trees(kit) {
    const { rnd, greenTree } = kit;
    for (let i = 0; i < 64; i++) { const s = [[-27.6, 8, 3.9, 5], [28.2, -7, 3.9, 5.7], [-27.6, -4, 3.9, 4.3]][i % 3], a = rnd() * 6.283, q = 0.84 + rnd() * 0.13, x = s[0] + Math.cos(a) * s[2] * q, z = s[1] + Math.sin(a) * s[3] * q; if (rnd() < 0.5) palm(kit, x, 0.05, z, 1.3 + rnd() * 0.7, rnd() * 6.283, -1); else greenTree(x, 0.05, z, 0.8 + rnd() * 0.6); }
    for (let i = 0; i < 9; i++) palm(kit, 31.6, 0, 0.9 + i * 1.5, 1.7 + rnd() * 0.6, rnd() * 6.283, -1);
    for (let i = 0; i < 24; i++) { const a = rnd() * 6.283; greenTree(47 + Math.cos(a) * 6.2, -0.1, 27 + Math.sin(a) * 4.5, 1 + rnd() * 0.6); }
  },
  backdrop({ THREE, far, onMode }) {                        // Son Tra, the mountain peninsula, with its two white radar domes
    const g = new THREE.PlaneGeometry(420, 90, 150, 24).rotateX(-Math.PI / 2), p = g.attributes.position, bumps = [[-40, 46, 34], [10, 40, 50], [58, 34, 38], [100, 46, 24], [-95, 40, 14]];
    const ridge = (x, z) => { let y = 0; for (const [c, w, h] of bumps) y = Math.max(y, h * Math.exp(-(((x - c) / w) ** 2))) + 0.12 * h * Math.exp(-(((x - c) / w) ** 2)); y += (Math.sin(x * 0.21 + z * 0.3) + Math.sin(x * 0.47 - z * 0.35) * 0.6) * 0.8; return y * Math.exp(-((z / 26) ** 2)) - 2; };
    for (let i = 0; i < p.count; i++) p.setY(i, ridge(p.getX(i), p.getZ(i)));
    g.computeVertexNormals(); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(p.count * 3), 3));
    const hill = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, fog: false })); hill.position.set(40, -4, -520); hill.scale.setScalar(1.35); far.add(hill); const dome = new THREE.MeshBasicMaterial({ fog: false }); for (const x of [2, 10]) { const o = new THREE.Mesh(new THREE.SphereGeometry(1.9, 14, 10), dome); o.position.set(x, ridge(x, 0) + 1.2, 0); hill.add(o); }
    onMode((mode, c, low) => { dome.color.set(mode === 'night' ? '#8f86b8' : '#f4f4f0'); const f = new THREE.Color(c.hill), n = g.attributes.normal, k = g.attributes.color; for (let i = 0; i < k.count; i++) { const q = f.clone().multiplyScalar(0.92 + 0.3 * n.getX(i)).lerp(low, 0.25 + 0.6 * Math.pow(Math.max(0, 1 - p.getY(i) / 50), 1.8)); k.setXYZ(i, q.r, q.g, q.b); } k.needsUpdate = true; });
  },
  flat: {
    look: {
      day: { sky: ['#5fc0ea', '#e6f5f0'], orb: '#fff4c2', hill: '#6fb08a', far: '#a9d5d8', ink: '#0f3550', walls: ['#ffffff', '#d6ecef', '#bbd8ec', '#bed9ec', '#c3dfe9'], win: '#1f8fb0', dim: '#00000012', ground: '#5f7682', label: '#ffffff', hi: '#f6bd22', mid: '#e09c0a', lo: '#b67804', deep: '#7d4d02', eye: '#ffffff', mouth: '#5a1408', deck: '#f4f7f7', pier: '#a9bcc2', under: '#7f979f', glass: '#4f9dbd', stone: '#ffffff', shade: '#d3e4ea', edge: '#8fb0bb', rock: '#7f9a8c', plot: '#6bb35a' },
      night: { sky: ['#0b1740', '#6a94dc'], orb: '#e4edff', hill: '#27406e', far: '#3f4a7c', ink: '#eef4ff', walls: ['#1f2d55', '#28305f', '#173a5a', '#363c54', '#1b2748'], win: '#cfe6ff', dim: '#ffffff10', ground: '#0c1430', label: '#eef4ff', hi: '#ffd45c', mid: '#f0a41a', lo: '#c27a0e', deep: '#6b3c08', eye: '#fffbe8', mouth: '#4a0f08', deck: '#cfe0ff', pier: '#4a5c94', under: '#3fa4ff', glass: '#4b86b5', stone: '#fff6e6', shade: '#dccfcb', edge: '#a8909a', rock: '#4a5680', plot: '#3c7a5a' },
    },
    back: (c, mode, G) => `<circle cx="478" cy="52" r="${mode === 'day' ? 24 : 17}" fill="${c.orb}"/><path fill="${c.hill}" d="M300 ${G}Q360 176 420 164q26-6 48-26 22-14 46 2 24 18 50 20 44 6 78 34 60 40 150 ${G - 194}z"/>`,
    landmarks: (c, mode, G) => {
      const D = G - 56, n = (v) => +v.toFixed(1), night = mode === 'night';   // D is the height of the road
      const arch = (x0, x1, h) => [[x0, D + 12], [(x0 + x1) / 2, D - 12 - 2 * h], [x1, D + 12]], ARCHES = [arch(228, 326, 56), arch(326, 516, 104), arch(516, 622, 66)], NECK = [[622, D + 12], [636, D - 38], [650, D - 66], [700, D - 86]];   // the gold body: three arches, then the neck
      const at = (p, t) => { while (p.length > 1) p = p.slice(1).map((q, i) => [p[i][0] + (q[0] - p[i][0]) * t, p[i][1] + (q[1] - p[i][1]) * t]); return p[0]; };   // a point on a curve
      let scales = '', ties = '', piers = '';
      for (const p of [...ARCHES, NECK]) {
        const [x0, x1] = [p[0][0], p.at(-1)[0]], count = p === NECK ? 9 : Math.round((x1 - x0 - p[1][1] + D) / 19);
        piers += `M${x0 - 7} ${D + 4}h14l-3 14v40h-8v-40z`;
        for (let i = 1; i < count; i++) { const [x, y] = at(p, i / count), [u, v] = at(p, i / count + 0.01), a = Math.atan2(v - y, u - x); if (y < D - 4) scales += `<path transform="translate(${n(x + Math.sin(a) * 5)} ${n(y - Math.cos(a) * 5)}) rotate(${n((a * 180) / Math.PI)}) scale(${n(0.75 + 0.45 * Math.sin((Math.PI * i) / count))})" d="M9 0Q6-8-9-13-4-7-8 0z"/>`; }   // flame-shaped scales, tips towards the tail
        if (p !== NECK) for (let x = x0 + 14; x < x1 - 8; x += 9) { const y = at(p, (x - x0) / (x1 - x0))[1]; if (y < D - 10) ties += `M${x} ${n(y)}V${D}`; }
      }
      const curve = ([[x, y], ...p]) => `M${x} ${y}${p.length > 2 ? 'C' : 'Q'}${p.flat().join(' ')}`, tubes = (d) => [[12, c.deep], [10.6, c.mid], [6.6, c.deep], [5.6, c.hi], [1, c.lo]].map(([w, k]) => `<path fill="none" stroke="${k}" stroke-width="${w}" d="${d}"/>`).join('');
      const dragon = `<path stroke="${c.edge}" stroke-width=".8" d="${ties}"/><g transform="translate(214 ${D + 4})" stroke="${c.deep}" stroke-width=".7" stroke-linejoin="round">${TAIL.map(([k, d]) => `<path fill="${c[k]}" d="${d}"/>`).join('')}</g><g fill="${c.mid}" stroke="${c.deep}" stroke-width=".6">${scales}</g>${tubes(ARCHES.map(curve).join(''))}${tubes(curve(NECK))}`
        + `<path fill="${c.pier}" d="${piers}"/><path fill="${c.under}" d="M172 ${D + 5}H840v4H172z"/><path fill="${c.deck}" d="M172 ${D}H840v5.500H172z"/>`
        + (night ? `<g transform="translate(778 ${D - 90})"><path class="b" fill="#ff6a1f" d="M-10 0C2-14 14-10 28-24 26-13 32-8 48-10 34-4 32 4 40 12 24 5 8 14-10 5z"/><path fill="#ffd45a" d="M-10 1C2-6 12-6 22-12 19-5 22-1 28 3 14 2 4 7-10 5z"/></g>` : '')
        + `<g transform="translate(694 ${D - 87}) rotate(-8) scale(1.04)" stroke="${c.deep}" stroke-width=".6" stroke-linejoin="round">${HEAD.map(([k, d]) => `<path fill="${c[k]}" d="${d}"/>`).join('')}</g>`;
      let rows = ''; for (let k = 1; k < 17; k++) rows += `M-${n(15 + 1.6 * Math.sin(k / 6))}-${18 + k * 8}h${n(30 + 3.2 * Math.sin(k / 6))}`;
      const hotel = `<g transform="translate(130 ${G})"><path fill="${c.edge}" d="M-34 0 -29-14H29L34 0z"/><path fill="${c.glass}" d="M-15-14Q-20-95-10-158L10-168Q20-95 15-14z"/><path stroke="${c.stone}" stroke-width="1.300" opacity=".75" d="${rows}"/><path fill="${c.stone}" d="M-10.500-154-9.500-164 10-174 11-154z"/></g>`;
      const lady = `<path fill="${c.hill}" d="M0 ${G}V${G - 34}Q22 ${G - 50} 50 ${G - 50}T108 ${G}z"/><g transform="translate(52 ${G - 62})" fill="${c.stone}" stroke="${c.edge}" stroke-width=".5" stroke-linejoin="round" stroke-linecap="round"><path d="M-19 3H19L23 14H-23z"/><path fill="${c.shade}" d="M4 3H19L23 14H5z"/>${[-20, 20, -13, 13, -5, 5].map((x) => `<path d="M${x - 5} 6Q${x - 7}-2 ${x * 1.15}-6 ${x + 7}-2 ${x + 5} 6z"/>`).join('')}`   // Son Tra hill, the lotus, then the statue
        + `<path d="M-14 0C-12-14-11-22-12-30-17-32-18-40-16-50-15-62-13-72-7-77H7C13-72 15-62 16-50 18-40 17-32 12-30 11-22 13-12 16 0 6 3-6 3-14 0z"/><path fill="${c.shade}" stroke="none" d="M7-77C13-72 15-62 16-50 18-40 17-32 12-30 11-22 13-12 16 0L8 1.500C8-12 6-24 7-34 11-46 10-62 7-77zM-12-30C-8-36-8-46-9-54-10-44-11-36-16-34z"/>`
        + `<path fill="none" d="M-9-70Q0-58 9-70M-9-54C-8-46-8-36-12-30M9-54C10-46 10-36 12-30M-6-44Q0-39 6-44M-6-36Q0-31 6-36M-6-28Q0-23 6-28M-7-24C-6-14-8-6-9 1M-2-20C-1-12-2-6-3 2M4-22C4-12 5-6 5 2"/>`
        + `<path d="M-8-77C-9-86-8-96 0-97 8-96 9-86 8-77 4-72-4-72-8-77z"/><path fill="${c.shade}" stroke="none" d="M2-97C8-96 9-86 8-77 6-74.500 4-74 2-74z"/><path fill="${c.edge}" stroke="none" d="M-5-84C-5-91-3-93.500 0-93.500S5-91 5-84C5-79 2-76.500 0-76.500S-5-79-5-84z"/><path stroke="none" d="M-3.800-84C-3.800-89-2-91 0-91S3.800-89 3.800-84 1.500-77.500 0-77.500-3.800-79-3.800-84z"/><path fill="none" d="M-2.600-85q.8.7 1.600 0M1-85q.8.7 1.600 0M-.8-80.500q.8.500 1.600 0"/><path d="M-4-95-4.800-101Q0-107 4.800-101L4-95Q0-97-4-95z"/>`
        + `<path d="M-10-59C-8-61-3-61-1-59-2-52-5-47-8-45-10-49-11-54-10-59zM-6.500-60-6.800-68Q-6-72-4.700-69L-3.500-60zM1-55Q6-58 11-56 11-51 8-47 4-49 1-55zM3.500-57 3-62Q4.500-64 4.800-68H7.200Q7.500-64 9-62L8.500-57z"/></g>`;
      const marble = `<path fill="${c.rock}" d="M726 ${G}q3-34 14-42 8-3 12 6l5 16q1-34 13-46 9-5 14 8l8 28q8-16 16-13 10 8 14 43z"/>`;
      return hotel + marble + dragon + lady;
    },
  },
};
