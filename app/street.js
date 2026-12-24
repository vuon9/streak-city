// Street life: vehicles drive around the 12 blocks, people walk on the pavements. A theme sets it up with `street`.
import * as THREE from 'three';
const DARK = '#2b323a', GLASS = '#5d7788', TYRE = '#1d2024', WARM = '#eef5ff', REAR = '#ff3b28', SKIN = '#e8b48e';
// parts: [x, y, z, width, height, depth, colour]. '#fff' takes the paint of each vehicle. The front is +z. A part with a true at the end is a lamp.
const lamps = (w, y, l) => [[-w, y, l, 0.06, 0.05, 0.02, WARM, true], [w, y, l, 0.06, 0.05, 0.02, WARM, true], [-w, y, -l, 0.05, 0.05, 0.02, REAR, true], [w, y, -l, 0.05, 0.05, 0.02, REAR, true]];
const car = [[0, 0.05, 0, 0.3, 0.12, 0.66, '#fff'], [0, 0.17, -0.04, 0.26, 0.11, 0.36, GLASS], [0, 0.28, -0.04, 0.24, 0.02, 0.32, '#fff'], [0, 0, 0.2, 0.31, 0.1, 0.12, TYRE], [0, 0, -0.2, 0.31, 0.1, 0.12, TYRE], ...lamps(0.1, 0.1, 0.335)];
const rider = (y, z, shirt = '#fff') => [[0, y, z, 0.12, 0.16, 0.09, shirt], [0, y + 0.16, z, 0.09, 0.09, 0.09, SKIN]];
const KINDS = {
  car, taxi: [...car, [0, 0.3, -0.04, 0.12, 0.05, 0.06, '#ffe9a0', true]],
  bus: [[0, 0.06, 0, 0.36, 0.4, 1.15, '#fff'], [0, 0.24, 0, 0.37, 0.13, 1.06, GLASS], [0, 0, 0.36, 0.37, 0.12, 0.14, TYRE], [0, 0, -0.36, 0.37, 0.12, 0.14, TYRE], ...lamps(0.13, 0.12, 0.58)],
  tallbus: [[0, 0.06, 0, 0.36, 0.66, 1.15, '#fff'], [0, 0.2, 0, 0.37, 0.12, 1.06, GLASS], [0, 0.48, 0, 0.37, 0.12, 1.1, GLASS], [0, 0, 0.36, 0.37, 0.12, 0.14, TYRE], [0, 0, -0.36, 0.37, 0.12, 0.14, TYRE], ...lamps(0.13, 0.12, 0.58)],
  van: [[0, 0.05, -0.1, 0.32, 0.34, 0.6, '#fff'], [0, 0.05, 0.28, 0.3, 0.22, 0.2, '#fff'], [0, 0.18, 0.3, 0.28, 0.08, 0.18, GLASS], [0, 0, 0.24, 0.33, 0.1, 0.12, TYRE], [0, 0, -0.24, 0.33, 0.1, 0.12, TYRE], ...lamps(0.1, 0.1, 0.4)],
  scooter: [[0, 0.02, 0, 0.05, 0.1, 0.4, TYRE], [0, 0.08, -0.05, 0.1, 0.09, 0.26, '#fff'], [0, 0.1, 0.15, 0.09, 0.15, 0.04, '#fff'], [0, 0.24, 0.14, 0.17, 0.02, 0.03, DARK], ...rider(0.16, -0.04, '#e9edf0'), [0, 0.38, -0.04, 0.11, 0.06, 0.12, '#fff'], [0, 0.18, 0.175, 0.05, 0.04, 0.02, WARM, true], [0, 0.12, -0.19, 0.05, 0.03, 0.02, REAR, true]],
  bicycle: [[0, 0.01, 0.13, 0.02, 0.13, 0.13, TYRE], [0, 0.01, -0.13, 0.02, 0.13, 0.13, TYRE], [0, 0.11, 0, 0.03, 0.03, 0.24, DARK], [0, 0.2, 0.11, 0.14, 0.02, 0.02, DARK], ...rider(0.17, -0.04)],
  cyclo: [[0, 0.02, -0.18, 0.03, 0.15, 0.15, TYRE], [0, 0.02, 0.16, 0.3, 0.13, 0.13, TYRE], [0, 0.12, 0.13, 0.26, 0.08, 0.24, '#fff'], [0, 0.2, 0.03, 0.26, 0.2, 0.04, '#fff'], [0, 0.4, 0.13, 0.28, 0.03, 0.26, '#f4e2b0'], ...rider(0.2, 0.12, '#f2f2ee'), ...rider(0.24, -0.18, '#7a8f6a')],
  rickshaw: [[0, 0.02, -0.1, 0.34, 0.18, 0.18, TYRE], [0, 0.14, -0.1, 0.26, 0.09, 0.22, '#fff'], [0, 0.22, -0.2, 0.26, 0.2, 0.05, DARK], [0, 0.42, -0.12, 0.28, 0.03, 0.24, DARK], ...rider(0.22, -0.1, '#c8527a'), [-0.1, 0.17, 0.14, 0.02, 0.02, 0.36, '#6b4a35'], [0.1, 0.17, 0.14, 0.02, 0.02, 0.36, '#6b4a35'], [0, 0, 0.26, 0.09, 0.12, 0.06, '#f2ead8'], ...rider(0.12, 0.26, '#27405f')],
  tuktuk: [[0, 0.05, -0.08, 0.3, 0.13, 0.38, '#fff'], [0, 0.05, 0.17, 0.2, 0.15, 0.14, '#fff'], [0, 0.18, -0.24, 0.3, 0.16, 0.04, '#fff'], [0, 0.4, -0.04, 0.32, 0.04, 0.5, '#fff'], [-0.14, 0.18, 0.18, 0.02, 0.22, 0.02, DARK], [0.14, 0.18, 0.18, 0.02, 0.22, 0.02, DARK], [-0.14, 0.18, -0.26, 0.02, 0.22, 0.02, DARK], [0.14, 0.18, -0.26, 0.02, 0.22, 0.02, DARK], [0, 0, 0.23, 0.05, 0.12, 0.12, TYRE], [0, 0, -0.18, 0.32, 0.12, 0.12, TYRE], ...rider(0.18, 0.06, '#7a8fa8'), ...lamps(0.11, 0.12, 0.28)],
  jeepney: [[0, 0.06, -0.1, 0.34, 0.15, 0.82, '#fff'], [0, 0.21, -0.1, 0.3, 0.13, 0.78, '#4a3a34'], [-0.155, 0.21, -0.48, 0.03, 0.13, 0.05, '#fff'], [0.155, 0.21, -0.48, 0.03, 0.13, 0.05, '#fff'], [-0.155, 0.21, -0.1, 0.03, 0.13, 0.04, '#fff'], [0.155, 0.21, -0.1, 0.03, 0.13, 0.04, '#fff'], [0, 0.34, -0.09, 0.37, 0.05, 0.88, '#dfe4e7'], [0, 0.35, 0.33, 0.36, 0.08, 0.05, '#f2c12e'], [0, 0.15, -0.1, 0.35, 0.025, 0.8, '#f2c12e'], [0, 0.22, 0.3, 0.3, 0.12, 0.02, GLASS], [0, 0.06, 0.43, 0.24, 0.15, 0.28, '#dfe4e7'], [0, 0.08, 0.575, 0.18, 0.11, 0.02, '#8d979e'], [-0.15, 0.06, 0.45, 0.07, 0.1, 0.2, '#fff'], [0.15, 0.06, 0.45, 0.07, 0.1, 0.2, '#fff'], [0, 0, 0.42, 0.36, 0.12, 0.14, TYRE], [0, 0, -0.32, 0.36, 0.12, 0.14, TYRE], ...lamps(0.13, 0.14, 0.565)],
  tricycle: [[-0.09, 0.02, 0, 0.05, 0.1, 0.4, TYRE], [-0.09, 0.08, -0.05, 0.09, 0.09, 0.26, '#fff'], [-0.09, 0.24, 0.14, 0.16, 0.02, 0.03, DARK], [-0.09, 0.16, -0.04, 0.11, 0.16, 0.09, '#e9edf0'], [-0.09, 0.32, -0.04, 0.09, 0.09, 0.09, SKIN], [0.09, 0.05, 0, 0.18, 0.15, 0.36, '#fff'], [0.09, 0.2, -0.16, 0.18, 0.18, 0.03, '#fff'], [0.09, 0.2, 0.17, 0.17, 0.14, 0.015, GLASS], [0.02, 0.4, -0.01, 0.34, 0.03, 0.42, '#fff'], [0.17, 0, 0, 0.03, 0.11, 0.11, TYRE], [-0.09, 0.18, 0.175, 0.05, 0.04, 0.02, WARM, true], [0.09, 0.1, -0.185, 0.05, 0.03, 0.02, REAR, true]],
  person: [[-0.03, 0, 0, 0.045, 0.12, 0.05, DARK], [0.03, 0, 0, 0.045, 0.12, 0.05, DARK], [0, 0.11, 0, 0.12, 0.15, 0.08, '#fff'], [0, 0.26, 0, 0.08, 0.08, 0.08, SKIN], [0, 0.32, -0.01, 0.09, 0.03, 0.09, '#3a2a22']],
};
KINDS.cone = [...KINDS.person.slice(0, 4), 'cone'];          // a non la, the Vietnamese leaf hat
KINDS.parasol = [[0, 0, 0, 0.13, 0.26, 0.1, '#fff'], [0, 0.26, 0, 0.08, 0.08, 0.08, SKIN], 'parasol'];
// skin tones from light to dark, and the part of them that a city mixes: [first, how many]. A city of another country mixes all of them
const TONES = ['#f0c8a6', '#e8b48e', '#d9a17a', '#c48a62', '#ab724c', '#8f5c3c', '#74482f', '#5b3826'];
const MIX = { 'China, Hong Kong, Japan, South Korea, Taiwan': [0, 4], 'Argentina, Iran, Russia, Türkiye': [0, 5], 'Colombia, Egypt, Indonesia, Malaysia, Mexico, Philippines, Thailand, Vietnam': [1, 5], 'Bangladesh, India, Pakistan': [2, 5], 'DR Congo, Nigeria': [5, 3] };
const SLOW = { bus: 1, tuktuk: 1, jeepney: 1, tricycle: 0.8, tallbus: 1, van: 1, car: 1, taxi: 1, scooter: 1.25, bicycle: 0.6, cyclo: 0.45, rickshaw: 0.4, person: 0.17, cone: 0.17, parasol: 0.13 };
const WALKS = ['person', 'cone', 'parasol'], NARROW = ['tricycle', 'scooter', 'bicycle', 'cyclo', 'rickshaw'];

function shape(parts) {                                     // one geometry per kind: body first, lamps second
  const pos = [], nor = [], col = [], split = [0, 0], put = (g, c) => { const n = g.index ? g.toNonIndexed() : g, k = new THREE.Color(c); pos.push(...n.attributes.position.array); nor.push(...n.attributes.normal.array); for (let i = 0; i < n.attributes.position.count; i++) col.push(k.r, k.g, k.b); return n.attributes.position.count; };
  for (const lamp of [false, true]) for (const p of parts) {
    if (p === 'cone' || p === 'parasol') { if (!lamp) split[0] += put(p === 'cone' ? new THREE.ConeGeometry(0.11, 0.08, 10).translate(0, 0.37, 0) : new THREE.ConeGeometry(0.2, 0.09, 12).translate(0, 0.46, 0), p === 'cone' ? '#ecd9a4' : '#fff'); continue; }
    const [x, y, z, w, h, d, c, l = false] = p; if (l === lamp) split[+lamp] += put(new THREE.BoxGeometry(w, h, d).translate(x, y + h / 2, z), c);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.addGroup(0, split[0], 0); g.addGroup(split[0], split[1], 1); return g;
}
// a point on a rectangle with round corners, clockwise from above, s along the way. Fills p with x, z and the driving angle.
const lengthOf = (a, b, r) => 4 * (a + b - 2 * r) + 2 * Math.PI * r;
function onLoop(p, a, b, r, s) {
  const q = (Math.PI / 2) * r, L = lengthOf(a, b, r); s = ((s % L) + L) % L;
  for (let k = 0; k < 4; k++) {                             // top, right, bottom, left; each a straight and then a corner
    const len = 2 * ((k % 2 ? b : a) - r), t = (k * Math.PI) / 2, c = Math.cos(t), n = Math.sin(t), A = k % 2 ? b : a, B = k % 2 ? a : b; let u, v, turn = 0;
    if (s < len) { u = -A + r + s; v = -B; } else if (s < len + q) { turn = (s - len) / r; u = A - r + Math.sin(turn) * r; v = -B + r - Math.cos(turn) * r; } else { s -= len + q; continue; }
    p.x = u * c - v * n; p.z = u * n + v * c; p.a = Math.PI / 2 - t - turn; return p;
  }
  return p;
}
const PLAIN = { blocks: { car: 3, bus: 0.3 }, ring: { car: 8, bus: 2 }, people: { person: 12 } };
export function street(scene, theme, blocks, half, outer, loop, ground) {  // blocks: centres of the 12 months; half and outer: half sizes of one block and of the city; loop: the way around it all, for the train or `street.loop`
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, pick = (a) => a[Math.floor(rnd() * a.length)];
  const set = { ...PLAIN, ...theme.street }, paint = { car: ['#f4f4f0', '#2d3440', '#b9c0c6', '#c8372d', '#2f66a8', '#e9e2d0'], person: ['#d9483b', '#2f6db5', '#f1c12f', '#f4f1e8', '#3f9a6b', '#7a5bb0', '#e58a3a', '#38424f'], ...set.paint };
  const all = {}, put = (kind, o) => (all[kind] ??= []).push({ ...o, hop: rnd() * 6 });
  const many = (n) => Math.floor(n + rnd()), dir = set.left ? -1 : 1;
  const lane = (list, cx, cz, [a, b], gap, r, d) => {        // same lane, same speed, even gaps: nobody overtakes and nobody crashes
    const A = a + gap, B = b + gap, L = lengthOf(A, B, r), from = rnd() * L; list.forEach((kind, i) => put(kind, { cx, cz, A, B, r, d, v: 1.5 * (NARROW.includes(kind) && !list.some((k) => !NARROW.includes(k)) ? SLOW[kind] : 1), s: from + ((i + rnd() * 0.35) / list.length) * L }));
  };
  const expand = (o = {}, test) => Object.entries(o).filter(([k]) => test(k)).flatMap(([k, n]) => Array(many(n)).fill(k)).sort(() => rnd() - 0.5);
  // Pavements are as crowded as the real city: about 8 people a block at 1,000 people per km2, 73 at Manila's 45,000.
  const crowd = 7.5 * Math.pow((theme.density ?? 6000) / 1000, 0.6), walkers = Object.values(set.people).reduce((a, b) => a + b);
  for (const [cx, cz] of blocks) {
    lane(expand(set.blocks, (k) => !NARROW.includes(k)), cx, cz, half, 0.55, 0.5, dir);
    for (const kind of NARROW) { const n = many(set.blocks[kind] ?? 0); for (let i = 0; i < n; i++) { const gap = 0.12 + (kind === 'scooter' ? rnd() * 0.18 : 0.06), L = lengthOf(half[0] + gap, half[1] + gap, 0.3); put(kind, { cx, cz, A: half[0] + gap, B: half[1] + gap, r: 0.3, d: dir, v: 1.5 * SLOW[kind] * (kind === 'scooter' ? 0.85 + rnd() * 0.3 : 1), s: ((i + rnd() * 0.6) / n) * L }); } }
    for (const [kind, share] of Object.entries(set.people)) for (let i = 0, n = Math.round((share / walkers) * crowd); i < n; i++) { const gap = -0.19 + rnd() * 0.2; put(kind, { cx, cz, A: half[0] + gap, B: half[1] + gap, r: 0.15, d: rnd() < 0.5 ? 1 : -1, v: 1.5 * SLOW[kind] * (0.75 + rnd() * 0.5), s: rnd() * 40, y: 0.12 }); }
  }
  lane(expand(set.ring, () => true), 0, 0, outer, 1.15, 0.9, -dir); lane(expand(set.loop, () => true), 0, 0, loop, 0, loop[2], dir);
  const body = new THREE.MeshLambertMaterial({ vertexColors: true });
  // only the white parts take the paint, so tyres and leaf hats keep their own colour. Skin takes one of the tones, person after person
  const [first, n] = Object.entries(MIX).find(([k]) => k.split(', ').includes(theme.country))?.[1] ?? [0, TONES.length], vec = (c) => `vec3(${new THREE.Color(c).toArray().map((v) => v.toFixed(4))})`;
  body.onBeforeCompile = (h) => { h.vertexShader = h.vertexShader.replace('#include <color_vertex>', `vColor = color; if (min(color.r, min(color.g, color.b)) > 0.99) vColor *= instanceColor; vec3 tones[${n}] = vec3[](${TONES.slice(first, first + n).map(vec)}); if (distance(color, ${vec(SKIN)}) < 0.001) vColor = tones[(gl_InstanceID * 7 + gl_InstanceID / ${n}) % ${n}];`); }; body.customProgramCacheKey = () => `${first} ${n}`;
  const lamp = new THREE.MeshBasicMaterial({ vertexColors: true }), o = new THREE.Object3D(), p = {}, NEAR = 0.3, tint = new THREE.Color();
  o.rotation.order = 'YXZ'; const meshes = Object.entries(all).map(([kind, list]) => { const m = new THREE.InstancedMesh(shape(KINDS[kind]), [body, lamp], list.length); m.frustumCulled = false; m.receiveShadow = true; list.forEach((e, i) => m.setColorAt(i, tint.set(pick(paint[kind] ?? (WALKS.includes(kind) ? paint.person : paint.car))))); scene.add(m); return [kind, m, list]; });
  const where = (e, t) => { onLoop(p, e.A, e.B, e.r, e.s + e.d * e.v * t); return { x: e.cx + p.x, y: 0.04 + ground(e.cx + p.x, e.cz + p.z), z: e.cz + p.z, a: p.a + (e.d < 0 ? Math.PI : 0) }; };   // a: the way it drives
  const rides = meshes.filter(([kind]) => !WALKS.includes(kind)).flatMap(([kind, , list]) => list.map((e) => ({ kind, at: (t) => where(e, t) })));   // for walk.js: everything a person can get on
  function move(t) {
    for (const [kind, m, list] of meshes) { const walks = WALKS.includes(kind); list.forEach((e, i) => { onLoop(p, e.A, e.B, e.r, e.s + e.d * e.v * t); const x = e.cx + p.x, z = e.cz + p.z, a = p.a + (e.d < 0 ? Math.PI : 0); o.position.set(x, ground(x, z) + (e.y ?? 0.04) + (walks ? Math.abs(Math.sin(t * 5 + e.hop)) * 0.025 : 0), z); o.rotation.y = a; if (!walks && !ground.flat) { const s = Math.sin(a) * NEAR, c = Math.cos(a) * NEAR; o.rotation.x = -Math.atan((ground(x + s, z + c) - ground(x - s, z - c)) / NEAR / 2); } o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.instanceMatrix.needsUpdate = true; }
  }
  return { move, rides, night: (on) => { lamp.color.setScalar(on ? 1.5 : 0.75); body.emissive.set(on ? '#2a2430' : '#000'); }, count: () => meshes.map(([k, , l]) => [k, l.length]) };
}
