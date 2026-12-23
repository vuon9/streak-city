// A person who walks, swims, leaps through the city like in a kung fu film, flies over it on a small cloud, and gets on its vehicles. Drag the person button onto a place to start there; Escape or the same button goes back to the sky.
import * as THREE from 'three';
import { hide } from './secrets.js';
import { ahead } from './sights.js';
import { picture } from './pictures.js';
const EYES = 0.33, DIP = 0.24, TOP = 34, SAIL = 2.6, FLY = 3.2, TAP = 0.3, SWIM = 0.8, WIDE = 0.055, WALK = 1.1, NITRO = { street: 3, sail: 1.8, sky: 2.5, ride: 1.8 }, FLIGHT = 1.5;   // sizes in city units, where a tower plot is 1.2; FLIGHT: seconds between sky and street
// Without the cloud the person always falls. LEAP: the speed of a jump off the ground; PUSH: of one off the air or a wall, which takes strength; POWER: how many pushes off the air a rested person has, a wall takes half of one; REACH: a roof that anyone gets onto from the street
const PULL = 7, LEAP = 6, PUSH = 5, POWER = 5, REACH = 8;
const WET = 1, LEAVES = 2, still = matchMedia('(prefers-reduced-motion: reduce)').matches, mix = (a, b, k) => a + (b - a) * k, smooth = (k) => k * k * (3 - 2 * k);

/* ---------- what stands where: every face of the city, sorted into squares of 1 by 1, so a look around tests only the faces nearby ---------- */
function solidCity({ scene, edges: [l, r, b, f], ground }) {
  const STEP = ground.flat ? 0.27 : 0.6;                   // the highest kerb a person climbs; on a hill also from one house to the next
  const parts = [], v = new THREE.Vector3(), nx = Math.ceil(r - l), nz = Math.ceil(f - b); let size = 0;
  const M = new THREE.Matrix4(), one = [new THREE.Matrix4()]; (function collect(o) {
    if (o.userData.soft || !o.visible) return; const m = [o.material].flat()[0], g = o.geometry, n = g?.index?.count ?? g?.attributes.position?.count;
    if (o.userData.leaves) { const all = Array.from({ length: o.count }, (_, i) => { o.getMatrixAt(i, M); return M.clone(); }); if (all.length) parts.push([o, n, all, LEAVES]); size += n * all.length; }
    if (n && o.isMesh && !o.isInstancedMesh && !m.transparent) { parts.push([o, n, one, m.userData.wet ? WET : 0]); size += n; }
    o.children.forEach(collect);
  })(scene);
  const at = new Float32Array(size * 3), kind = new Uint8Array(size / 3); let k = 0;
  for (const [o, n, all, is] of parts) for (const one of all) { const { index, attributes: { position } } = o.geometry; kind.fill(is, k / 3, (k + n) / 3); for (let i = 0; i < n; i++) v.fromBufferAttribute(position, index ? index.getX(i) : i).applyMatrix4(one).applyMatrix4(o.matrixWorld).toArray(at, k++ * 3); }
  const start = new Uint32Array(nx * nz + 1), each = (fn) => { for (let t = 0; t < size / 3; t++) { const i = t * 9, x0 = Math.max(0, Math.floor(Math.min(at[i], at[i + 3], at[i + 6]) - l)), x1 = Math.min(nx - 1, Math.floor(Math.max(at[i], at[i + 3], at[i + 6]) - l)), z0 = Math.max(0, Math.floor(Math.min(at[i + 2], at[i + 5], at[i + 8]) - b)), z1 = Math.min(nz - 1, Math.floor(Math.max(at[i + 2], at[i + 5], at[i + 8]) - b)); for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) fn(z * nx + x, t); } };
  each((c) => start[c + 1]++); for (let c = 0; c < nx * nz; c++) start[c + 1] += start[c];
  const next = start.slice(), list = new Uint32Array(start[nx * nz]); each((c, t) => (list[next[c]++] = t));
  // the first face that a ray meets: { t: how far, wet }, or null. A person walks under leaves, but the camera stays out of them.
  function cast(ox, oy, oz, dx, dy, dz, far, leaves = false) {
    let near = 0, end = far; for (const [o, d, lo, hi] of [[ox, dx, l, r], [oz, dz, b, f]]) { if (Math.abs(d) < 1e-9) { if (o < lo || o > hi) return null; continue; } const p = (lo - o) / d, q = (hi - o) / d; near = Math.max(near, Math.min(p, q)); end = Math.min(end, Math.max(p, q)); }
    if (near > end) return null; near += 1e-6;
    let x = Math.min(nx - 1, Math.max(0, Math.floor(ox + dx * near - l))), z = Math.min(nz - 1, Math.max(0, Math.floor(oz + dz * near - b))), best = far, hit = -1;
    const sx = Math.sign(dx), sz = Math.sign(dz), ax = Math.abs(dx) < 1e-9 ? Infinity : 1 / Math.abs(dx), az = Math.abs(dz) < 1e-9 ? Infinity : 1 / Math.abs(dz);
    let tx = ax === Infinity ? Infinity : (l + x + (sx > 0) - ox) / dx, tz = az === Infinity ? Infinity : (b + z + (sz > 0) - oz) / dz;
    while (x >= 0 && z >= 0 && x < nx && z < nz) {
      const c = z * nx + x;
      for (let q = start[c]; q < start[c + 1]; q++) {
        if (kind[list[q]] === LEAVES && !leaves) continue; const i = list[q] * 9, X = at[i], Y = at[i + 1], Z = at[i + 2], e = at[i + 3] - X, g = at[i + 4] - Y, h = at[i + 5] - Z, u = at[i + 6] - X, w = at[i + 7] - Y, s = at[i + 8] - Z;
        const px = dy * s - dz * w, py = dz * u - dx * s, pz = dx * w - dy * u, det = e * px + g * py + h * pz; if (Math.abs(det) < 1e-10) continue;
        const Tx = ox - X, Ty = oy - Y, Tz = oz - Z, m = (Tx * px + Ty * py + Tz * pz) / det; if (m < 0 || m > 1) continue;
        const qx = Ty * h - Tz * g, qy = Tz * e - Tx * h, qz = Tx * g - Ty * e, n = (dx * qx + dy * qy + dz * qz) / det; if (n < 0 || m + n > 1) continue;
        const t = (u * qx + w * qy + s * qz) / det; if (t > 1e-5 && t < best) { best = t; hit = list[q]; }
      }
      const out = Math.min(tx, tz); if (best <= out || out > end) break; if (tx < tz) { x += sx; tx += ax; } else { z += sz; tz += az; }
    }
    return hit < 0 ? null : { t: best, wet: kind[hit] === WET };
  }
  const floor = (x, z, y) => { const h = cast(x, y, z, 0, -1, 0, 99); return h && { y: y - h.t, deep: h.wet }; };   // the ground or the water under a point. deep: water, always to swim in: the sea, a lake in a park, a pool on a roof
  const free = (x, y, z, wide = WIDE) => { for (let k = 0; k < 8; k++) if (cast(x, y + STEP + 0.02, z, Math.cos(k * 0.7854), 0, Math.sin(k * 0.7854), wide)) return false; return true; };
  return { cast, floor, free, STEP };
}

/* ---------- the person ---------- */
function person(scene) {
  const all = new THREE.Group(), body = new THREE.Group(), limbs = []; all.add(body);
  const box = (to, x, y, z, w, h, d, c) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshLambertMaterial({ color: c, emissive: c, emissiveIntensity: 0.22 })); m.position.set(x, y, z); to.add(m); };
  const limb = (x, y, parts, way) => { const g = new THREE.Group(); g.position.set(x, y, 0); parts.forEach((p) => box(g, ...p)); body.add(g); limbs.push([g, way]); };
  limb(-0.028, 0.14, [[0, -0.06, 0, 0.045, 0.12, 0.05, '#27364f'], [0, -0.128, 0.012, 0.048, 0.024, 0.075, '#f4f7fa']], 1); limb(0.028, 0.14, [[0, -0.06, 0, 0.045, 0.12, 0.05, '#27364f'], [0, -0.128, 0.012, 0.048, 0.024, 0.075, '#f4f7fa']], -1);
  limb(-0.076, 0.24, [[0, -0.045, 0, 0.032, 0.09, 0.042, '#2f6bff'], [0, -0.1, 0, 0.028, 0.03, 0.036, '#e8b48e']], -0.8); limb(0.076, 0.24, [[0, -0.045, 0, 0.032, 0.09, 0.042, '#2f6bff'], [0, -0.1, 0, 0.028, 0.03, 0.036, '#e8b48e']], 0.8);
  box(body, 0, 0.195, 0, 0.115, 0.12, 0.07, '#2f6bff'); box(body, 0, 0.2, -0.055, 0.085, 0.1, 0.045, '#5fd3e6'); box(body, 0, 0.3, 0, 0.078, 0.08, 0.078, '#e8b48e'); box(body, 0, 0.347, -0.004, 0.09, 0.026, 0.09, '#33262a'); box(body, 0, 0.32, -0.036, 0.088, 0.05, 0.022, '#33262a');
  const round = (r, colour, opacity) => { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: colour, transparent: true, opacity, depthWrite: false })); m.position.y = 0.015; all.add(m); return m; };
  round(0.1, '#0a1420', 0.38); const spot = round(0.55, '#6fd6ff', 0.55); spot.position.y = 0.02; scene.add(all);
  const cloud = new THREE.Group(); for (const [x, y, z, r, c] of [[0, -0.03, 0, 0.13, '#ffffff'], [-0.13, -0.045, 0.03, 0.095, '#eaf5ff'], [0.13, -0.045, 0.02, 0.1, '#eaf5ff'], [0.05, -0.05, 0.12, 0.09, '#ffffff'], [-0.05, -0.05, -0.12, 0.09, '#eaf5ff'], [0.02, -0.055, -0.22, 0.06, '#d3e9ff'], [0, -0.055, -0.3, 0.035, '#d3e9ff']]) { const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1).scale(1, 0.55, 1), new THREE.MeshLambertMaterial({ color: c, emissive: c, emissiveIntensity: 0.3 })); m.position.set(x, y, z); cloud.add(m); } cloud.visible = false; all.add(cloud);
  const shadow = all.children[1], jets = [-0.025, 0.025].map((x) => { const j = new THREE.Group(); j.position.set(x, 0.15, -0.06); for (const [r, h, c] of [[0.03, 0.26, '#3fa9ff'], [0.016, 0.15, '#eafcff']]) { const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 8).rotateX(Math.PI).translate(0, -h / 2, 0), new THREE.MeshBasicMaterial({ color: c, transparent: c === '#3fa9ff', opacity: 0.8 })); j.add(m); } j.visible = false; body.add(j); return j; });
  return { all, body, spot, puff(k, face, t) { cloud.visible = k > 0.02; cloud.scale.setScalar(k); cloud.rotation.y = face; cloud.position.y = Math.sin(t * 2.5) * 0.01; }, burn(v, lying) { jets.forEach((j, k) => { j.visible = v > 0.05; j.rotation.x = 0.7 * (1 - lying); j.scale.set(1 + lying * 0.5, v * (1 + lying) * (0.75 + Math.random() * 0.5), 1 + lying * 0.5); }); }, shade(y) { shadow.position.y = 0.015 - y; shadow.visible = y < 8; }, lie(k, wet) { body.rotation.order = 'YXZ'; body.rotation.x = k * 1.3; if (k > 0.01) { body.position.y += (wet ? 0.2 : 0.12) * k; limbs[2][0].rotation.x -= wet ? 1.4 * k : 0; limbs[3][0].rotation.x -= wet ? 1.4 * k : 0; } }, soar(k, up) { [[0, -0.2 - 1.2 * up], [1, 0.5], [2, 0.5], [3, 0.5]].forEach(([i, x]) => { const r = limbs[i][0].rotation; r.x = mix(r.x, x, k); r.z = [0, 0, -1.2, 1.2][i] * k; }); }, sit(k) { limbs.forEach(([g], i) => (g.rotation.x = (i < 2 ? -1.35 : -0.8) * k)); body.position.y = -0.1 * k; }, stride(s, k) { for (const [g, way] of limbs) g.rotation.x = Math.sin(s) * way * 0.75 * k; body.position.y = Math.abs(Math.cos(s)) * 0.012 * k; } };
}

// little cubes that fly off and shrink: the nitro trail, the wind at high speed, and a surprise when something is found
function sparks(scene) {
  const N = 200, mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial(), N), all = Array.from({ length: N }, () => ({ left: 0 })), o = new THREE.Object3D(), c = new THREE.Color(); let next = 0; mesh.frustumCulled = false; mesh.userData.soft = true; for (let i = 0; i < N; i++) mesh.setColorAt(i, c); scene.add(mesh);
  return {
    put(x, y, z, v, size, life, colour, long = 1) { const i = next++ % N; all[i] = { p: [x, y, z], v, size, life, left: life, long, spin: Math.random() * 6 }; mesh.setColorAt(i, c.set(colour)); mesh.instanceColor.needsUpdate = true; },
    step(dt) { all.forEach((e, i) => { e.left -= dt; if (e.left > 0) { const s = e.size * (e.left / e.life); e.p = e.p.map((q, k) => q + e.v[k] * dt); o.position.set(...e.p); if (e.long > 1) o.lookAt(o.position.x + e.v[0], o.position.y + e.v[1], o.position.z + e.v[2]); else o.rotation.set(e.spin, e.spin * 2, 0); o.scale.set(s, s, s * e.long); } else o.scale.setScalar(0); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix); }); mesh.instanceMatrix.needsUpdate = true; },
  };
}
const made = new WeakMap(), of = (city) => { let m = made.get(city); if (!m) { city.scene.updateMatrixWorld(true); made.set(city, (m = { ...solidCity(city), figure: person(city.scene), dust: sparks(city.scene) })); m.figure.all.visible = false; } return m; };   // made on the first use in each city

/* ---------- where a dropped person lands ---------- */
function stand(city, x, z, y, reach = 2.4) {                 // the nearest open place around x, z, no higher than y above the ground there: with room to look around, or else any
  return near(city, x, z, y, reach, 0.4, true) ?? near(city, x, z, y, reach, 0.4) ?? near(city, x, z, y, reach);
}
function near(city, x, z, y, reach, wide, open = false) {     // open: with a clear way to walk off, so not a closed courtyard
  const { cast, floor, free, STEP } = of(city); y += city.ground(x, z);
  for (let q = 0; q <= reach; q += 0.08) for (let k = 0, n = q ? Math.ceil(q * 40) : 1; k < n; k++) {
    const a = Math.PI / 2 + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * (6.28319 / n), X = x + Math.cos(a) * q, Z = z + Math.sin(a) * q; if (!city.street.inside(X, Z, 0.3)) continue;
    const g = floor(X, Z, y); if (g && !(g.deep && wide > WIDE) && free(X, g.y, Z, wide) && !cast(X, g.y + 0.05, Z, 0, 1, 0, 60) && (!open || [0, 1, 2, 3, 4, 5, 6, 7].filter((k) => !cast(X, g.y + STEP + 0.02, Z, Math.sin(k * 0.785), (city.ground(X + Math.sin(k * 0.785) * 2, Z + Math.cos(k * 0.785) * 2) - city.ground(X, Z)) / 2, Math.cos(k * 0.785), 2)).length > 1)) return { x: X, y: g.y - (g.deep ? DIP : 0), z: Z, wet: g.deep };
  }
  return null;
}
function landing(city, e) {                                  // the place under the mouse; on a tower: the street or the garden in front of it
  const d = city.street.aimed(e), p = city.cam.position, hit = of(city).cast(p.x, p.y, p.z, d.x, d.y, d.z, 400); if (!hit) return null;
  const x = p.x + d.x * hit.t, y = p.y + d.y * hit.t, z = p.z + d.z * hit.t, high = y - city.ground(x, z), tower = city.sites.find((s) => Math.abs(x - s.x) < s.w / 2 && Math.abs(z - s.z) < 0.6 && y - s.y > 0.5);
  return tower ? stand(city, x, tower.z + 0.6, 0.45) : hit.wet ? near(city, x, z, high + 0.2, 1, WIDE) : stand(city, x, z, high + 0.2);
}

/* ---------- where the secrets are ---------- */
// Spots at random over the whole city, far from the start: every second one beside a street, the others on roofs and on the water. All lie on level ground under the open sky, so a person can always leap there and land.
const WHERE = ['street', 'roof', 'street', 'water'];
function scatter(city, start, count) {
  const { floor } = of(city), [l, r, b, f] = city.edges, all = [];
  for (let k = 0; k < count; k++) for (let tries = 0; ; tries++) {
    const want = tries < 5000 ? WHERE[k % 4] : 'street', apart = tries < 5000 ? 5 : 1, x = l + Math.random() * (r - l), z = b + Math.random() * (f - b); if (Math.hypot(x - start.x, z - start.z) < 7 || all.some((s) => Math.hypot(x - s.x, z - s.z) < apart)) continue;
    const g = floor(x, z, 60), up = g && g.y - city.ground(x, z), round = [0, 1, 2, 3, 4, 5, 6, 7].map((a) => floor(x + Math.sin(a * 0.785) * 0.3, z + Math.cos(a * 0.785) * 0.3, 60)), is = !g || up > REACH ? '' : g.deep ? 'water' : up > 1.2 ? 'roof' : up > 0.1 && up < 0.45 ? 'street' : ''; if (is !== want || round.some((n) => !n || n.deep !== g.deep || Math.abs(n.y - g.y) > 0.25)) continue;
    const p = near(city, x, z, 60, 0, is === 'water' ? WIDE : is === 'roof' ? 0.3 : 0.4, is === 'street'); if (p) { all.push({ ...p, y: g.y, where: is }); break; }
  }
  return all.sort(() => Math.random() - 0.5);                // which story lies where is a surprise too
}

/* ---------- walking ---------- */
const BIG = { bus: 0.6, tallbus: 0.6, train: 1.2, boat: 2 };
const RIDES = { car: ['car', 0.34], taxi: ['taxi', 0.36], bus: ['bus', 0.5], tallbus: ['double-decker bus', 0.76], van: ['van', 0.42], scooter: ['scooter', 0.4, 0.16], bicycle: ['bicycle', 0.4, 0.16], cyclo: ['cyclo', 0.5], rickshaw: ['rickshaw', 0.48], tuktuk: ['tuk-tuk', 0.46], jeepney: ['jeepney', 0.44], tricycle: ['tricycle', 0.46], train: ['train', 0.95], boat: ['boat', 1] };   // name, height, and the seat behind the rider where the person can be seen
const PICTURE = { taxi: 'car', van: 'car', tallbus: 'bus', jeepney: 'bus', cyclo: 'cart', rickshaw: 'cart', tuktuk: 'cart', tricycle: 'cart' };   // vehicles that share an icon
let nitro = false;                                           // switched on with the button; Shift does the same while it is held
const keys = new Set(), stick = { x: 0, y: 0 }, KEYS = { ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ShiftLeft: 'run', ShiftRight: 'run', Space: 'rise', KeyC: 'sink', KeyQ: 'high', KeyZ: 'low' }, THUMB = matchMedia('(pointer: coarse)').matches ? 1.5 : 1;   // THUMB: a short move of the thumb looks up or down as far as a long one with the mouse
function walker(city, spot, onMove, onHome, onRide, onFly, onStep) {
  const { cast, floor, free, STEP, figure, dust } = of(city), { cam, street } = city, P = { ...spot }, from = { p: cam.position.clone(), q: cam.quaternion.clone() }, eye = new THREE.Vector3(), look = new THREE.Vector3(), q = new THREE.Quaternion();
  let yaw = spot.yaw ?? 0, tilt = spot.tilt ?? 0.26, back = spot.back ?? 1.15, room = back, face = yaw + Math.PI, fall = 0, stride = 0, pace = 0, busy = 0, away = false, k = 0, go = 0, ride = null, by = null, hop = 0, top = EYES, flying = !!spot.flying, cloud = !!spot.cloud, puffy = 0, lift = 0, climb = 0, power = POWER, crouch = 0, soar = 0, prone = 0, wade = false, burn = 0, puff = 0; const last = new THREE.Vector3();   // prone: 0 upright, 1 lying on the air or the water; flying: in the air, with or without the cloud; puffy: how big the cloud is; ride: the vehicle the person is on; by: one close enough to get on
  if (spot.yaw === undefined) {                             // look along the street, as much as possible in the direction the city was seen from
    let best = -1; const was = Math.atan2(cam.position.x - city.pose()[1].x, cam.position.z - city.pose()[1].z);
    for (let n = 0; n < 16; n++) { const a = was + n * 0.3927, s = Math.sin(a), c = Math.cos(a), open = (d, far) => cast(P.x, P.y + EYES, P.z, d * s, 0, d * c, far, true)?.t ?? far, behind = cast(P.x, P.y + EYES, P.z, s * 0.96, 0.26, c * 0.96, 1.2, true)?.t ?? 1.2, score = open(-1, 10) + behind * 12 + Math.cos(a - was) * 2; if (score > best) { best = score; yaw = a; } }
    face = yaw + Math.PI;
  }
  figure.all.visible = true; figure.spot.visible = false; figure.all.scale.setScalar(1);
  const fly = (on, up = false) => { if (on === flying && up === cloud) return; flying = on; cloud = up; fall = climb = lift = 0; onFly(on, up); };
  const ring = (y, colour, n = 14) => { for (let i = 0; i < n; i++) { const a = i * 6.283 / n; dust.put(P.x + Math.cos(a) * 0.06, y, P.z + Math.sin(a) * 0.06, [Math.cos(a) * 0.7, 0.12, Math.sin(a) * 0.7], 0.03, 0.45, colour); } };   // where the feet push off or land
  function walk(dt) {
    let x = +keys.has('right') - +keys.has('left') + stick.x, y = +keys.has('up') - +keys.has('down') + stick.y; const n = Math.hypot(x, y), fast = nitro || keys.has('run');
    pace += ((n > 0.12 ? Math.min(1, n) * (cloud ? FLY * (1 + Math.min(1, Math.max(0, P.y) / 12)) : flying ? SAIL : wade ? SWIM : WALK) * (fast ? (cloud ? NITRO.sky : flying ? NITRO.sail : NITRO.street) : 1) : 0) - pace) * Math.min(1, dt * (cloud ? 5 : flying ? 3 : 12));   // in the air it takes longer to turn or to stop; the cloud is faster high up, where everything is far away
    burn += ((fast && n > 0.12 && !wade ? 1 : 0) - burn) * Math.min(1, dt * 7);
    if (n > 0.12) {
      x /= n; y /= n; const way = Math.atan2(-Math.sin(yaw) * y + Math.cos(yaw) * x, -Math.cos(yaw) * y - Math.sin(yaw) * x), long = pace * dt, H = P.y + (wade ? DIP : 0), tight = !free(P.x, H, P.z); let moved = false;   // H: the ground, or the surface of the water; tight: already against something, so any step that does not cross a wall is fine
      const ashore = () => { const X = P.x + Math.sin(way) * 0.3, Z = P.z + Math.cos(way) * 0.3, g = street.inside(X, Z, 0.25) && floor(X, Z, Math.max(0.5, H + 0.5)); if (!g || g.deep || !free(X, g.y, Z)) return false; P.x = X; P.z = Z; P.y = g.y; return true; };   // out of the water, up onto the quay
      for (const turn of [0, 0.4, -0.4, 0.8, -0.8, 1.2, -1.2, 1.45, -1.45]) {   // along the wall when the way is blocked
        if (turn === 0.4 && wade && ashore()) { moved = true; break; }
        const a = way + turn, s = Math.sin(a), c = Math.cos(a), d = long * Math.cos(turn), X = P.x + s * d, Z = P.z + c * d; if (!street.inside(X, Z, 0.25) || cast(P.x, H + STEP + 0.02, P.z, s, 0, c, d + (tight ? 0.01 : WIDE))) continue;
        const g = floor(X, Z, H + STEP + 0.02); if (!g || (!tight && !free(X, flying ? P.y : Math.max(g.y, H), Z))) continue;
        if (!flying && !g.deep && Math.abs(g.y - H) > 0.02 && cast(X, g.y + STEP + 0.02, Z, -s, 0, -c, d)) continue;   // up or down a step only where the way back is open too, or a wall over the step closes behind the person; from a quay into the water it is always open
        P.x = X; P.z = Z; if (wade && !g.deep) P.y = Math.max(P.y, g.y); moved = true; break;
      }
      face += Math.atan2(Math.sin(way - face), Math.cos(way - face)) * Math.min(1, dt * 14); if (!moved) pace *= 0.5; else onMove();
      if (busy <= 0) yaw += Math.sin(way + Math.PI - yaw) * 1.3 * dt;   // the camera swings behind the person
    }
    busy -= dt; const under = floor(P.x, P.z, P.y + (wade ? DIP : 0) + STEP + 0.02) ?? { y: P.y }, g = under.y - (under.deep ? DIP : 0); wade = !!under.deep && !flying && P.y < g + 0.05;
    if (cloud) {
      lift = Math.sign(lift) * Math.max(0, Math.abs(lift) - dt); const up = +(keys.has('rise') || lift > 0) - +(keys.has('sink') || lift < 0), steer = n > 0.12 ? -y * pace * Math.sin(Math.min(0, tilt + 0.05) + Math.max(0, tilt - 0.5)) : 0, low = under.y + 0.12;   // forward goes where the person looks: up, down, or level while the view is about level
      climb += (up * (3 + Math.max(0, P.y) * 0.25) + steer - climb) * Math.min(1, dt * 6); P.y = Math.min(TOP, Math.max(low, P.y + climb * dt)); power = POWER;
      if (P.y === low && keys.has('sink')) fly(false);        // the cloud floats over the ground and the water until the person gets off
    } else if (flying) {
      const glide = keys.has('rise') && power > 0 && climb < 0, most = keys.has('sink') ? 9 : glide ? 0.6 : 2.6; if (glide) power = Math.max(0, power - dt * 0.6);   // the way down: a glide while the button is held and there is strength, else like a leaf, or fast on purpose
      climb -= PULL * (keys.has('sink') ? 2.5 : 1) * dt; if (climb < -most) climb += (-most - climb) * Math.min(1, dt * 8); const to = Math.min(TOP, P.y + climb * dt);   // an awning or a bridge overhead does not stop the way up
      if (under.deep && climb < 0 && to <= under.y && keys.has('rise') && power >= 1) { power -= 1; climb = PUSH * 0.8; P.y = under.y; ring(P.y, '#eafcff'); }   // over the water like a stone that skips, while the button is held
      else if (to > g) P.y = to; else if (climb > 0) P.y = g; else { P.y = Math.max(P.y, g); crouch = Math.min(1, -climb / 3); ring(under.y + 0.02, under.deep ? '#eafcff' : '#c9d6df', 10); fly(false); }
    } else if (g >= P.y - 0.01) { P.y += (g - P.y) * Math.min(1, dt * 18); fall = 0; power = Math.min(POWER, power + dt * 2.5); } else if (P.y - g > 1.8) fly(true); else { fall += 9 * dt; P.y = Math.max(g, P.y - fall * dt); }   // off a roof the person sails down
    crouch = Math.max(0, crouch - dt * 3); soar += ((cloud ? 0.3 : +flying) - soar) * Math.min(1, dt * 9); puffy += (+cloud - puffy) * Math.min(1, dt * 10);
    if (cloud && pace > 0.8 && Math.random() < dt * 14) dust.put(P.x - Math.sin(face) * 0.3, P.y - 0.05, P.z - Math.cos(face) * 0.3, [0, 0.05, 0], 0.07, 0.8, '#eaf5ff');
    const lie = cloud ? Math.min(1, pace / 6) * 0.3 : flying ? Math.min(1, pace / 3) * 0.45 : wade ? Math.min(1, pace * 2) : 0; prone += (lie - prone) * Math.min(1, dt * 6); stride += (flying ? 2 : wade ? 5 + pace * 3 : pace * 9) * dt;
    figure.stride(stride, cloud ? 0 : flying ? 0.15 : wade ? 0.8 : Math.min(1, pace)); if (crouch) figure.sit(crouch * 0.7); figure.soar(soar, cloud ? 0 : climb > 0 ? 1 : 0.35); figure.puff(puffy, face, stride); figure.lie(prone, wade); figure.burn(flying ? 0 : burn, prone); figure.shade(flying ? P.y - g : wade ? 9 : 0); figure.all.position.set(P.x, P.y, P.z); figure.body.rotation.y = face;
  }
  function seek() {                                          // the nearest vehicle; the last one stays the choice until it is far away
    const t = street.clock, far = (r) => { const p = r.at(t); return Math.hypot(p.x - P.x, p.z - P.z); }; let least = 99; let next = null;
    if (!flying) for (const r of street.rides) { if (wade && r.kind !== 'boat') continue; const d = far(r) - (BIG[r.kind] ?? 0) - (r === by ? 0.7 : 0); if (d < 1.9 && d < least) { least = d; next = r; } }   // the bus, the train and the boat come first, and the last choice stays a little longer
    if (next !== by) { by = next; onRide(by?.kind, false); }
  }
  function blaze(dt) {                                       // what nitro looks like: a trail behind, and wind that rushes past
    puff += dt * 90 * burn; const all = puff, s = Math.sin(face), c = Math.cos(face), r = () => Math.random() - 0.5;
    for (; puff > 1; puff--) {                               // spread over the way since the last frame, so the trail has no gaps
      const back = puff / all, bx = P.x + (last.x - P.x) * back, bz = P.z + (last.z - P.z) * back, far = ride ? (RIDES[ride.kind][2] ? 0.2 : 0.42) : 0.1 + prone * 0.12, y = P.y + (ride ? 0.1 : 0.17 + prone * 0.03);
      dust.put(bx - s * far + r() * 0.05, y + r() * 0.04, bz - c * far + r() * 0.05, [-s * 0.9 + r() * 0.5, r() * 0.4 + (flying ? 0 : 0.25), -c * 0.9 + r() * 0.5], 0.03 + Math.random() * 0.035, 0.45, ['#3fa9ff', '#6fd6ff', '#eafcff', '#8f7bff'][Math.floor(Math.random() * 4)]);
      if (!still && puff < 2) { const a = Math.random() * 6.28, d = 0.7 + Math.random() * 1.1; dust.put(P.x + s * 2.5 + c * Math.cos(a) * d, Math.max(P.y + 0.1, P.y + 0.4 + Math.sin(a) * d), P.z + c * 2.5 - s * Math.cos(a) * d, [-s * 5, 0, -c * 5], 0.012, 0.5, '#a9dcff', 60); }
    }
    last.copy(P); dust.step(dt);
  }
  function drive(dt) {
    burn += ((nitro || keys.has('run') ? 1 : 0) - burn) * Math.min(1, dt * 5);
    const p = ride.at(street.clock), [, , seat] = RIDES[ride.kind], s = Math.sin(p.a), c = Math.cos(p.a); hop = Math.min(1, hop + dt / 0.45); const j = smooth(hop), back = seat ? 0.15 : 0, X = p.x - s * back, Z = p.z - c * back;
    if (hop < 1) { P.x = mix(P.x, X, j); P.z = mix(P.z, Z, j); P.y += ((p.y ?? 0.04) - P.y) * j; } else { P.x = X; P.z = Z; P.y = p.y ?? 0.04; }
    figure.all.position.set(P.x, P.y + (seat ?? 0) * j + Math.sin(j * Math.PI) * 0.3, P.z); figure.body.rotation.y = face = p.a; figure.sit(j); busy -= dt; if (busy <= 0) yaw += Math.atan2(Math.sin(p.a + Math.PI - yaw), Math.cos(p.a + Math.PI - yaw)) * Math.min(1, dt * 2.2);
  }
  const nod = (by) => (tilt = Math.min(1.2, Math.max(-1, tilt + by)));   // looks down (+) or up (-)
  function follow(dt) {                                      // behind the person, closer when a wall is in the way, and out of the person's own eyes when there is no room at all
    const s = Math.sin(yaw), c = Math.cos(yaw), t = Math.sin(tilt), u = Math.cos(tilt), high = ride ? (ride.high ?? RIDES[ride.kind][1]) + 0.06 : EYES, long = back && (ride ? back + high * 0.8 : flying ? back * 1.6 : back); top += (high - top) * Math.min(1, dt * 6); const y = P.y + top + Math.min(0.12, back * 0.1), hit = cast(P.x, y, P.z, s * u, t, c * u, long + 0.08, true), to = Math.max(0, Math.min(long, (hit?.t ?? 99) - 0.08));
    room = to < room ? to : room + (to - room) * Math.min(1, dt * 5); eye.set(P.x + s * u * room, y + t * room, P.z + c * u * room); look.set(P.x - s * u, y - t, P.z - c * u); figure.all.visible = !ride || hop < 0.9 || !!RIDES[ride.kind][2]; figure.body.visible = room > 0.28 || k < 0.9;
  }
  const w = {
    get k() { return k; }, get riding() { return !!ride; }, get hurry() { return ride ? burn * NITRO.ride : 0; }, cheer(x, y, z) { for (let i = 0; i < 40; i++) { const a = i * 2.4, u = 0.5 + Math.random(); dust.put(x, y + 0.4, z, [Math.cos(a) * u, 0.6 + Math.random() * 1.2, Math.sin(a) * u], 0.03, 1, ['#6fd6ff', '#9a7fe0', '#eafcff', '#4fe0b8'][i % 4]); } }, spot: () => ({ ...P, yaw, tilt, back, flying, cloud, climb }),
    leap() {                                                 // off the ground, the water or a roof; in the air off a wall, or off the air itself
      if (cloud) { lift = TAP; return; } if (away || ride || climb > 3) return; const wall = flying && [0, 1, 2, 3, 4, 5, 6, 7].some((i) => cast(P.x, P.y + 0.15, P.z, Math.cos(i * 0.7854), 0, Math.sin(i * 0.7854), 0.25)), cost = !flying ? 0 : wall ? 0.5 : 1; if (power < cost) return;
      power -= cost; const up = flying ? PUSH : LEAP; ring(P.y + (wade ? DIP : 0.02), flying ? '#6fd6ff' : '#c9d6df'); fly(true); climb = up; wade = false; P.y += 0.02;
    },
    sink() { if (cloud) lift = -TAP; },                      // one short press: a step down, like leap is a step up on the cloud
    hover() { if (away || ride) return; ring(P.y + 0.03, '#ffffff'); fly(true, !cloud); wade = false; if (cloud) lift = 0.6; },   // calls the cloud, or jumps off it
    tap(d) {                                                 // a click on a vehicle gets the person on it
      if (away || ride) return false; let least = 14, on = null; const o = cam.position;
      for (const r of street.rides) { const p = r.at(street.clock), high = (r.high ?? RIDES[r.kind][1]) / 2, x = p.x - o.x, y = (p.y ?? 0.04) + high - o.y, z = p.z - o.z, far = x * d.x + y * d.y + z * d.z; if (far > 0 && far < least && Math.hypot(x - d.x * far, y - d.y * far, z - d.z * far) < Math.max(0.3, high * 1.3) && !cast(o.x, o.y, o.z, d.x, d.y, d.z, far - 0.3)) { least = far; on = r; } }
      if (!on) return false; by = on; w.board(); return true;
    },
    board() {                                                // gets on the vehicle close by, or off again
      if (away) return; if (!ride) { if (!by) return; ride = by; hop = 0; fly(false); wade = false; prone = 0; figure.lie(0); figure.shade(0); figure.soar(0, 0); figure.puff(0, 0, 0); puffy = 0; power = POWER; onRide(ride.kind, true); figure.burn(0, 0); return; }
      const { a } = ride.at(street.clock), side = [1, -1].flatMap((q) => [0.8, 1.2, 1.6].map((d) => stand(city, P.x + Math.cos(a) * d * q, P.z - Math.sin(a) * d * q, 0.45, 0.3))), g = side.find((g) => g && g.y - city.ground(g.x, g.z) > 0.1) ?? side.find((g) => g) ?? stand(city, P.x, P.z, 0.45, 4) ?? P;   // onto the pavement, if there is one beside the vehicle
      Object.assign(P, g); ride = by = null; pace = fall = 0; figure.sit(0); figure.all.visible = true; onRide(null, false);
    },
    step(ms) {
      const dt = Math.min(0.05, ms / 1000); if (!away) { if (ride) drive(dt); else { walk(dt); seek(); } nod((+keys.has('low') - +keys.has('high')) * 1.2 * dt); blaze(dt); onStep(P, yaw, dt, power / POWER); } follow(dt); go = still ? 1 : Math.min(1, go + dt / FLIGHT); k = away ? 1 - smooth(go) : smooth(go);
      const a = from.p, b = away ? street.home : eye, side = smooth(Math.min(1, go * 1.25)), down = smooth(go);
      const keep = cam.position.clone(); cam.position.copy(b); cam.lookAt(away ? city.pose()[1] : look); q.copy(cam.quaternion); cam.position.copy(keep);
      cam.position.set(mix(a.x, b.x, side), mix(a.y, b.y, down), mix(a.z, b.z, side)); cam.quaternion.copy(from.q).slerp(q, down); cam.fov = mix(40, still ? 60 : 60 + 14 * burn, k); cam.near = 0.03 ** k;
      if (away && go === 1) { figure.all.visible = false; street.exit(); onHome(); }
    },
    look(dx, dy, h) { yaw -= (2.6 * dx) / h; nod((2.2 * THUMB * dy) / h); busy = 1.2; },
    zoom(by) { back = Math.min(3.5, Math.max(0, by > 1 && back < 0.3 ? 0.4 : back * by)); if (back < 0.3) back = 0; },
    leave() { if (away) return; onRide(null, false); onFly(false, false); figure.sit(0); figure.burn(burn = 0, 0); dust.step(9); away = true; go = 0; from.p.copy(cam.position); from.q.copy(cam.quaternion); },
    land() { go = 1; },
  };
  return w;
}

/* ---------- the button, the keys and the pad ---------- */
const SHORTCUTS = [['Walk or swim', 'Arrow keys', 'W A S D'], ['Look around', 'Drag'], ['Look up, down', 'Q', 'Z'], ['Nitro', 'Shift'], ['Ride, get off', 'E', 'Click a vehicle'], ['Leap', 'Space'], ['Push off in the air', 'Space again'], ['Glide', 'Hold Space'], ['Drop', 'C'], ['Fly on a cloud, jump off', 'F'], ['Higher, lower', 'Space', 'C'], ['Closer, further', 'Mouse wheel'], ['Close a story', 'Esc'], ['Back to the sky', 'Esc'], ['This list', '?']];
export function setUp({ button, host, icon, city, hunt }) {   // host: the box around the city; city(): the city on the screen; hunt(): the name under which this browser remembers what was found
  const COARSE = matchMedia('(pointer: coarse)').matches, PHONE = COARSE && Math.min(screen.width, screen.height) < 600, upright = matchMedia('(orientation: portrait)'), box = host.parentElement; box.classList.toggle('touch', COARSE); box.classList.toggle('phone', PHONE); let drag = null, dropped = false, told = false;
  host.insertAdjacentHTML('afterend', `<p id="walk-tip" role="status" hidden></p><div id="pad" aria-hidden="true" hidden><i></i></div><button type="button" class="button main" id="hop" data-track="walk_ride" hidden></button><div id="wings" hidden><button type="button" class="button" id="nitro" data-track="walk_nitro" aria-pressed="false" aria-label="Nitro" title="Nitro">${icon('bolt')}${COARSE ? '' : 'Shift'}</button><button type="button" class="button" data-key="sink" aria-label="Down" title="Down">${icon('down')}${COARSE ? '' : 'C'}</button><button type="button" class="button" id="leap" data-track="walk_leap" aria-pressed="false" aria-label="Leap" title="Leap, in the air push off again, hold to glide">${icon('leap')}${COARSE ? '' : 'Space'}</button><button type="button" class="button" id="fly" data-track="walk_fly" aria-pressed="false" aria-label="Fly on a cloud" title="Fly on a cloud">${icon('cloud')}${COARSE ? '' : 'F'}</button>${COARSE ? '' : '<button type="button" class="button" id="help" data-track="walk_help" popovertarget="keys" aria-label="All shortcuts" title="All shortcuts">?</button>'}</div><div id="power" aria-hidden="true" hidden><i></i></div><p id="sight" hidden><span><b></b> <i></i></span></p><p id="finds" hidden><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 3l7 17-7-4-7 4z"/></svg><span></span></p><div id="found" role="status" hidden><b></b><p></p><a class="button main" target="_blank" rel="noopener" data-track="secret_open"></a><button type="button" class="button" id="shut">Close${COARSE ? '' : ' (Esc)'}</button><figure hidden><img alt=""><figcaption><a target="_blank" rel="noopener"></a></figcaption></figure></div><div id="keys" popover aria-labelledby="keys-title"><h2 id="keys-title">Shortcuts</h2><dl>${SHORTCUTS.map(([does, ...by]) => `<dt>${does}</dt><dd>${by.map((k) => `<kbd>${k}</kbd>`).join('')}</dd>`).join('')}</dl></div>`); const list = box.querySelector('#keys'); const tip = box.querySelector('#walk-tip'), pad = box.querySelector('#pad'), knob = pad.firstChild, hop = box.querySelector('#hop'), wings = box.querySelector('#wings'), leapButton = box.querySelector('#leap'), flyButton = box.querySelector('#fly');
  const flown = (on, cloud) => { wings.classList.toggle('up', on); leapButton.setAttribute('aria-pressed', on && !cloud); flyButton.setAttribute('aria-pressed', cloud); }, boost = box.querySelector('#nitro'), setNitro = (on) => { nitro = on; boost.setAttribute('aria-pressed', on); };
  const finds = box.querySelector('#finds'), card = box.querySelector('#found'); let eggs = null, open = null, time = 0, hint, seen = '', since = 0, look = 0;   // hint: how far the next secret is, and where
  function conceal(start) {                                  // hides the secrets of the city on the screen, somewhere else in every walk
    const c = city(), m = of(c); let done = []; try { done = JSON.parse(localStorage.getItem(hunt())) ?? []; } catch {}
    eggs = m.eggs ??= hide(c.scene, c.secrets, new Set(done)); eggs.put(scatter(c, start, eggs.all.length)); eggs.show(true); tally();
  }
  function tally() { const n = eggs.all.filter((e) => e.done).length, all = eggs.all.length; finds.lastChild.textContent = COARSE ? `${n}/${all}${hint ? `, ${hint}` : ''}` : n === all ? `All ${n} secrets found` : `${n} of ${all} secrets found${hint ? `, next one ${hint}` : ''}`; finds.hidden = !eggs.all.length; finds.classList.toggle('done', n === eggs.all.length); }
  const sight = box.querySelector('#sight'); let said = '';
  function tell(dt) {                                        // the subtitle: what is in front of the person. A new one waits a moment, so that turning around does not make it flicker
    since += dt; look += dt; if (look < 0.25) return; look = 0; const c = city(), s = ahead(c, of(c).cast, c.street.foot.spot()), key = s ? s.name + s.text : '';
    if (key !== seen) { seen = key; since = 0; } if (since < (key ? 0.4 : 1.5)) return;
    const fresh = key && (sight.hidden || key !== said); sight.hidden = !key; if (!fresh) return; said = key;
    const line = sight.firstChild, [name, text] = line.children; name.textContent = s.name; text.textContent = s.text; line.getAnimations().forEach((a) => a.cancel());
    const high = parseFloat(getComputedStyle(sight).lineHeight), n = Math.round(line.offsetHeight / high), at = (k, t, opacity) => ({ offset: (k + t) / n, opacity, transform: `translateY(${-k * high}px)` });   // nothing slides: the text fades in. One that is too long shows a line at a time
    if (n > 1) line.animate(Array.from({ length: n }, (_, k) => [at(k, 0, 0), at(k, 0.12, 1), at(k, 0.88, 1), at(k, 1, 0)]).flat(), { duration: n * 3500, iterations: Infinity }); else line.animate({ opacity: [0, 1] }, 500);
  }
  const figure = card.querySelector('figure'), [photo, credit] = figure.querySelectorAll('img,a');
  async function illustrate(s) {                             // the story is readable at once, its picture comes when it is loaded
    figure.hidden = true; const p = s.link && await picture(s.link).catch(() => null); if (!p || open !== s) return;
    photo.onload = () => { if (open === s) figure.hidden = false; }; photo.src = p.src; credit.href = p.page; credit.textContent = `Photo: ${p.by}`;
  }
  const bar = box.querySelector('#power');
  function search(P, yaw, dt, power) {                       // runs on every step of the person
    tell(dt); bar.hidden = power === 1; bar.firstChild.style.transform = `scaleX(${power})`;
    time += dt; eggs.step(time, P, city().cam.position); const n = eggs.next(P.x, P.z);
    const now = n && `${Math.max(1, Math.round(n.d / 2)) * 10} m ${COARSE ? '' : 'away '}${{ street: 'on the street', roof: 'on a roof', water: 'on the water' }[n.s.where]}`; if (now !== hint) { hint = now; tally(); }   // one unit is about 5 metres, for a person of 0.4
    if (n) { const x = n.s.x - P.x, z = n.s.z - P.z, r = x * Math.cos(yaw) - z * Math.sin(yaw), f = -x * Math.sin(yaw) - z * Math.cos(yaw); finds.firstChild.style.transform = `rotate(${Math.atan2(r, f)}rad)`; }
    const far = (s) => Math.hypot(s.x - P.x, s.z - P.z), at = eggs.all.filter((s) => far(s) < 0.6 && Math.abs(P.y - s.y) < 1.15).sort((a, b) => far(a) - far(b))[0] ?? null; if (at === open || (!at && far(open) < 1.5)) return;
    eggs.read(open = at); card.hidden = !at; if (!at) return; tip.hidden = true; const [title, text, link] = card.children; title.textContent = at.title; text.textContent = at.text; link.hidden = !at.link; if (at.link) { link.href = at.link; link.textContent = 'Read more'; } illustrate(at);
    if (at.done) return; at.done = true; city().street.foot.cheer(at.x, at.y, at.z); try { localStorage.setItem(hunt(), JSON.stringify(eggs.all.filter((e) => e.done).map((e) => e.sign))); } catch {} tally();
  }
  new ResizeObserver(([e]) => host.parentElement.style.setProperty('--row', `${e.target.offsetHeight}px`)).observe(host.parentElement.querySelector('.float'));   // the buttons of the walk stand over that row, also when it takes two lines
  const say = (t) => { tip.textContent = t; tip.hidden = !t; };
  const label = (on) => { button.innerHTML = on ? `${icon(COARSE ? 'close' : 'up')}<span>Back to the sky</span>` : `${icon('person')}<span>Walk here</span>`; button.setAttribute('aria-label', on ? 'Back to the sky' : 'Walk in the city: drag this person onto a place, or press to start in the middle'); };
  const clear = () => { keys.clear(); stick.x = stick.y = 0; knob.style.transform = ''; };
  // On a phone the walk fills the screen, sideways. Android does that itself; an iPhone allows neither, so there the view turns by a quarter while the phone is held upright.
  const view = document.querySelector('meta[name=viewport]'), narrow = view.content, turn = () => box.classList.toggle('turned', PHONE && upright.matches && box.classList.contains('afoot'));
  async function fill() { if (!PHONE || document.fullscreenElement) return; view.content = `${narrow},viewport-fit=cover`; try { await document.documentElement.requestFullscreen({ navigationUI: 'hide' }); await screen.orientation.lock('landscape'); } catch {} }
  upright.onchange = turn;
  function home() { clear(); list.hidePopover(); told = false; box.classList.remove('afoot'); turn(); if (PHONE) { view.content = narrow; if (document.fullscreenElement) document.exitFullscreen(); } pad.hidden = hop.hidden = wings.hidden = bar.hidden = finds.hidden = card.hidden = sight.hidden = true; setNitro(false); eggs?.show(false); open = null; say(''); label(false); }
  function enter(spot, at = city()) {
    clear(); open = null; seen = ''; card.hidden = sight.hidden = true; conceal(spot); const w = walker(at, spot, () => { if (!told) { told = true; setTimeout(() => say(''), 5000); } }, home, (kind, on) => { hop.hidden = !kind; if (kind) { hop.innerHTML = icon(on ? 'off' : PICTURE[kind] ?? kind) + (COARSE ? '' : 'E'); hop.title = hop.ariaLabel = `${on ? 'Get off' : 'Ride'} the ${RIDES[kind][0]}`; } wings.classList.toggle('ride', on); }, flown, search); wings.classList.remove('ride'); flown(!!spot.flying, !!spot.cloud); wings.hidden = false;
    at.street.enter(w); if (spot.there) w.land();
    fill(); box.classList.add('afoot'); turn(); pad.hidden = !COARSE; label(true); if (!told) say(COARSE ? `${box.classList.contains('turned') ? 'Turn your phone sideways. ' : ''}Right thumb walks, left thumb looks around, up and down too. The arrows leap, tap them again to push off in the air. The cloud flies where you look. Tap a vehicle to ride it.${PHONE && navigator.standalone === false ? ' To hide the browser bars: Share, then Add to Home Screen.' : ''}` : 'Arrow keys or W A S D to walk, E to ride. Space to leap, F to fly on a cloud. The arrow at the top points to the next secret about the city. Press ? for all shortcuts.'); document.activeElement?.blur();
  }
  const leave = () => city().street.foot?.leave();
  // Phones make no click of a tap while another finger is down, and one thumb is always on the joystick. So these buttons act on the touch itself.
  const press = (b, act) => { b.onclick = () => { act(); b.blur(); }; b.addEventListener('touchstart', (e) => { e.preventDefault(); b.click(); }); };
  for (const [b, key] of [[leapButton, 'rise'], [box.querySelector('[data-key]'), 'sink']]) { b.onpointerdown = (e) => { b.setPointerCapture(e.pointerId); keys.add(key); const foot = city().street.foot; key === 'rise' ? foot?.leap() : foot?.sink(); }; b.onlostpointercapture = () => { keys.delete(key); b.blur(); }; b.oncontextmenu = (e) => e.preventDefault(); }
  press(flyButton, () => city().street.foot?.hover()); press(boost, () => setNitro(!nitro)); press(hop, () => city().street.foot?.board());
  const shut = () => (card.hidden = true); press(card.querySelector('#shut'), shut);   // the story comes back when the person walks away and returns
  let tapped = null; host.addEventListener('pointerdown', (e) => (tapped = e)); host.addEventListener('pointerup', (e) => { if (tapped?.pointerId === e.pointerId && Math.hypot(e.clientX - tapped.clientX, e.clientY - tapped.clientY) < 8) shut(); });   // a tap beside the story closes it, looking around does not
  label(false); button.hidden = false;
  const mark = (e) => {                                     // shows the person where they would land
    const c = city(), { figure } = of(c), b = host.getBoundingClientRect(), over = document.elementFromPoint(e.clientX, e.clientY); drag.spot = e.clientX > b.left && e.clientX < b.right && e.clientY > b.top && e.clientY < b.bottom && !over?.closest('.float') ? landing(c, e) : null;
    figure.all.visible = figure.body.visible = figure.spot.visible = !!drag.spot; drag.ghost.classList.toggle('lost', !drag.spot); if (drag.spot) { figure.all.position.copy(drag.spot); figure.all.scale.setScalar(Math.max(1, c.cam.position.distanceTo(drag.spot) / 11));   // big enough to see from the sky
      figure.body.rotation.y = Math.atan2(c.cam.position.x - drag.spot.x, c.cam.position.z - drag.spot.z); } c.street.ask();
  };
  button.onpointerdown = (e) => { dropped = false; if (e.button || city().street.foot || !city().ready) return; drag = { x: e.clientX, y: e.clientY }; button.setPointerCapture(e.pointerId); };
  button.onpointermove = (e) => {
    if (!drag) return; if (!drag.ghost) { if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6) return; drag.ghost = document.createElement('div'); drag.ghost.id = 'carried'; drag.ghost.innerHTML = icon('person'); document.body.append(drag.ghost); city().street.rest(); say('Drop the person where you want to start.'); }
    drag.ghost.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; mark(e);
  };
  button.onlostpointercapture = () => { const d = drag; drag = null; if (!d?.ghost) return; dropped = true; d.ghost.remove(); say(''); const { figure } = of(city()); figure.all.visible = figure.spot.visible = false; city().street.ask(); if (d.spot) enter(d.spot); };
  button.onclick = () => { if (dropped) { dropped = false; return; } const c = city(); if (c.street.foot) return leave(); if (!c.ready) return; const b = host.getBoundingClientRect(), middle = landing(c, { clientX: b.left + b.width / 2, clientY: b.top + b.height * 0.55 }), spot = middle && !middle.wet ? middle : stand(c, 0, 13.9, 0.45); if (spot) enter(spot); };
  const help = () => { clear(); list.togglePopover(); };    // while it is open the person stands still
  const typing = (e) => e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open],:popover-open') || e.target.closest?.('input,select,textarea,[role=tab],[role=separator]');
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && drag) { drag.spot = null; return; } if (!city()?.street.foot) return; if (e.key === '?' && (list.matches(':popover-open') || !typing(e))) { if (!e.repeat) help(); return; } if (typing(e)) return; if (e.key === 'Escape') return card.hidden ? leave() : shut(); if (e.code === 'KeyE' && !e.repeat) return city().street.foot.board(); const foot = city().street.foot; if (e.code === 'KeyF' && !e.repeat) return foot.hover(); const k = KEYS[e.code]; if (!k) return; e.preventDefault(); if (!e.repeat && k === 'rise') foot.leap(); if (!e.repeat && k === 'sink') foot.sink(); if (!e.repeat || keys.has(k)) keys.add(k); });
  addEventListener('keyup', (e) => keys.delete(KEYS[e.code])); addEventListener('blur', clear);
  let thumb = null; const push = (e) => { const b = pad.getBoundingClientRect(), r = b.width / 2, h = (e.clientX - b.left - r) / r, v = (e.clientY - b.top - r) / r, [x, y] = box.classList.contains('turned') ? [v, -h] : [h, v], n = Math.max(1, Math.hypot(x, y)); stick.x = x / n; stick.y = -y / n; knob.style.transform = `translate(${stick.x * r * 0.6}px,${-stick.y * r * 0.6}px)`; };
  pad.onpointerdown = (e) => { thumb = e.pointerId; pad.setPointerCapture(thumb); push(e); }; pad.onpointermove = (e) => { if (e.pointerId === thumb) push(e); }; pad.onlostpointercapture = () => { thumb = null; stick.x = stick.y = 0; knob.style.transform = ''; };
  // After a change of city or tower height the person goes on from the same place. In another city they start on the street again, because other buildings stand there.
  const start = (there) => { const p = stand(city(), 0, 13.9, 0.45); if (p) enter({ ...p, there }); else home(); };   // the street along the front, which every city has, with an open view
  return { start, again(spot, moved) { if (moved) return start(true); const p = stand(city(), spot.x, spot.z, Math.max(0.45, spot.y - city().ground(spot.x, spot.z) + 0.2), 8); if (p) enter({ ...spot, ...p, there: true }); else home(); }, home };
}
