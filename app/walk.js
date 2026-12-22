// A person who walks, swims and flies through the city, and gets on its vehicles. Drag the person button onto a place to start there; Escape or the same button goes back to the sky.
import * as THREE from 'three';
const EYES = 0.33, DIP = 0.24, TOP = 34, FLY = 3.2, SWIM = 0.8, STEP = 0.27, WIDE = 0.055, WALK = 1.1, RUN = 2.6, FLIGHT = 1.5;   // sizes in city units, where a tower plot is 1.2; STEP: the highest kerb a person climbs; FLIGHT: seconds between sky and street
const WET = 1, LEAVES = 2, still = matchMedia('(prefers-reduced-motion: reduce)').matches, mix = (a, b, k) => a + (b - a) * k, smooth = (k) => k * k * (3 - 2 * k);

/* ---------- what stands where: every face of the city, sorted into squares of 1 by 1, so a look around tests only the faces nearby ---------- */
function solidCity({ scene, edges: [l, r, b, f] }) {
  const parts = [], v = new THREE.Vector3(), nx = Math.ceil(r - l), nz = Math.ceil(f - b); let size = 0;
  const M = new THREE.Matrix4(), one = [new THREE.Matrix4()]; (function collect(o) {
    if (o.userData.soft || !o.visible) return; const m = o.material, g = o.geometry, n = g?.index?.count ?? g?.attributes.position?.count;
    if (o.userData.leaves) { const all = Array.from({ length: o.count }, (_, i) => { o.getMatrixAt(i, M); return M.clone(); }); if (all.length) parts.push([o, n, all, LEAVES]); size += n * all.length; }
    if (n && o.isMesh && !o.isInstancedMesh && (!m.transparent || m.userData.wet)) { parts.push([o, n, one, m.userData.wet ? WET : 0]); size += n; }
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
  const floor = (x, z, y) => { const h = cast(x, y, z, 0, -1, 0, 99); return h && { y: y - h.t, deep: h.wet && y - h.t < -0.6 }; };   // the ground or the water under a point. deep: to swim in, not a pond in a park
  const free = (x, y, z, wide = WIDE) => { for (let k = 0; k < 8; k++) if (cast(x, y + STEP + 0.02, z, Math.cos(k * 0.7854), 0, Math.sin(k * 0.7854), wide)) return false; return true; };
  return { cast, floor, free };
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
  const shadow = all.children[1];
  return { all, body, spot, shade(y) { shadow.position.y = 0.015 - y; shadow.visible = y < 8; }, lie(k, wet) { body.rotation.order = 'YXZ'; body.rotation.x = k * 1.3; if (k > 0.01) { body.position.y += (wet ? 0.2 : 0.12) * k; limbs[2][0].rotation.x -= wet ? 1.4 * k : 0; limbs[3][0].rotation.x -= wet ? 1.4 * k : 0; } }, sit(k) { limbs.forEach(([g], i) => (g.rotation.x = (i < 2 ? -1.35 : -0.8) * k)); body.position.y = -0.1 * k; }, stride(s, k) { for (const [g, way] of limbs) g.rotation.x = Math.sin(s) * way * 0.75 * k; body.position.y = Math.abs(Math.cos(s)) * 0.012 * k; } };
}

const made = new WeakMap(), of = (city) => { let m = made.get(city); if (!m) { city.scene.updateMatrixWorld(true); made.set(city, (m = { ...solidCity(city), figure: person(city.scene) })); m.figure.all.visible = false; } return m; };   // made on the first use in each city

/* ---------- where a dropped person lands ---------- */
function stand(city, x, z, y, reach = 2.4) {                 // the nearest open place around x, z, on ground no higher than y: with room to look around, or else any
  return near(city, x, z, y, reach, 0.4) ?? near(city, x, z, y, reach);
}
function near(city, x, z, y, reach, wide) {
  const { cast, floor, free } = of(city);
  for (let q = 0; q <= reach; q += 0.08) for (let k = 0, n = q ? Math.ceil(q * 40) : 1; k < n; k++) {
    const a = Math.PI / 2 + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * (6.28319 / n), X = x + Math.cos(a) * q, Z = z + Math.sin(a) * q; if (!city.street.inside(X, Z, 0.3)) continue;
    const g = floor(X, Z, y); if (g && !(g.deep && wide > WIDE) && free(X, g.y, Z, wide) && !cast(X, g.y + 0.05, Z, 0, 1, 0, 60)) return { x: X, y: g.y - (g.deep ? DIP : 0), z: Z };
  }
  return null;
}
function landing(city, e) {                                  // the place under the mouse; on a tower: the street or the garden in front of it
  const d = city.street.aimed(e), p = city.cam.position, hit = of(city).cast(p.x, p.y, p.z, d.x, d.y, d.z, 400); if (!hit) return null;
  const x = p.x + d.x * hit.t, y = p.y + d.y * hit.t, z = p.z + d.z * hit.t, tower = city.sites.find((s) => Math.abs(x - s.x) < s.w / 2 && Math.abs(z - s.z) < 0.6 && y > 0.5);
  return tower ? stand(city, x, tower.z + 0.6, 0.45) : hit.wet && y < -0.6 ? near(city, x, z, y + 0.2, 1, WIDE) : stand(city, x, z, y + 0.2);
}

/* ---------- walking ---------- */
const BIG = { bus: 0.6, tallbus: 0.6, train: 1.2, boat: 2 };
const RIDES = { car: ['car', 0.34], taxi: ['taxi', 0.36], bus: ['bus', 0.5], tallbus: ['double-decker bus', 0.76], van: ['van', 0.42], scooter: ['scooter', 0.4, 0.16], bicycle: ['bicycle', 0.4, 0.16], cyclo: ['cyclo', 0.5], rickshaw: ['rickshaw', 0.48], tuktuk: ['tuk-tuk', 0.46], jeepney: ['jeepney', 0.44], tricycle: ['tricycle', 0.46], train: ['train', 0.95], boat: ['boat', 1] };   // name, height, and the seat behind the rider where the person can be seen
const keys = new Set(), stick = { x: 0, y: 0 }, KEYS = { ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ShiftLeft: 'run', ShiftRight: 'run', Space: 'rise', KeyC: 'sink' };
function walker(city, spot, onMove, onHome, onRide, onFly) {
  const { cast, floor, free, figure } = of(city), { cam, street } = city, P = { ...spot }, from = { p: cam.position.clone(), q: cam.quaternion.clone() }, eye = new THREE.Vector3(), look = new THREE.Vector3(), q = new THREE.Quaternion();
  let yaw = spot.yaw ?? 0, tilt = spot.tilt ?? 0.26, back = spot.back ?? 1.15, room = back, face = yaw + Math.PI, fall = 0, stride = 0, pace = 0, busy = 0, away = false, k = 0, go = 0, ride = null, by = null, hop = 0, top = EYES, flying = !!spot.flying, climb = 0, prone = 0, lift = 0, wade = false, landing = false;   // prone: 0 upright, 1 lying on the air or the water; ride: the vehicle the person is on; by: one close enough to get on
  if (spot.yaw === undefined) {                             // look along the street, as much as possible in the direction the city was seen from
    let best = -1; const was = Math.atan2(cam.position.x - city.pose()[1].x, cam.position.z - city.pose()[1].z);
    for (let n = 0; n < 16; n++) { const a = was + n * 0.3927, s = Math.sin(a), c = Math.cos(a), open = (d, far) => cast(P.x, P.y + EYES, P.z, d * s, 0, d * c, far, true)?.t ?? far, behind = cast(P.x, P.y + EYES, P.z, s * 0.96, 0.26, c * 0.96, 1.2, true)?.t ?? 1.2, score = open(-1, 10) + behind * 12 + Math.cos(a - was) * 2; if (score > best) { best = score; yaw = a; } }
    face = yaw + Math.PI;
  }
  figure.all.visible = true; figure.spot.visible = false; figure.all.scale.setScalar(1);
  const fly = (on) => { if (on === flying) return; flying = on; landing = false; fall = climb = 0; onFly(on); };
  function walk(dt) {
    if (keys.has('rise') && !flying) fly(true);
    let x = +keys.has('right') - +keys.has('left') + stick.x, y = +keys.has('up') - +keys.has('down') + stick.y; const n = Math.hypot(x, y), fast = keys.has('run') || Math.hypot(stick.x, stick.y) > 0.92;
    pace += ((n > 0.12 ? Math.min(1, n) * (flying ? FLY * (1 + Math.min(1, Math.max(0, P.y) / 12)) : wade ? SWIM : WALK) * (fast ? RUN / WALK : 1) : 0) - pace) * Math.min(1, dt * (flying ? 5 : 12));   // faster high up, where everything is far away
    if (n > 0.12) {
      x /= n; y /= n; const way = Math.atan2(-Math.sin(yaw) * y + Math.cos(yaw) * x, -Math.cos(yaw) * y - Math.sin(yaw) * x), long = pace * dt, tight = !free(P.x, P.y, P.z); let moved = false;   // tight: already against something, so any step that does not cross a wall is fine
      for (const turn of [0, 0.4, -0.4, 0.8, -0.8, 1.2, -1.2, 1.45, -1.45]) {   // along the wall when the way is blocked
        const a = way + turn, s = Math.sin(a), c = Math.cos(a), d = long * Math.cos(turn), X = P.x + s * d, Z = P.z + c * d; if (!street.inside(X, Z, 0.25) || cast(P.x, P.y + STEP + 0.02, P.z, s, 0, c, d + (tight ? 0.01 : WIDE))) continue;
        const g = floor(X, Z, P.y + STEP); if (!g || (!tight && !free(X, flying ? P.y : Math.max(g.y, P.y), Z))) continue; P.x = X; P.z = Z; moved = true; break;
      }
      if (!moved && wade) { const X = P.x + Math.sin(way) * 0.3, Z = P.z + Math.cos(way) * 0.3, g = street.inside(X, Z, 0.25) && floor(X, Z, 0.5); if (g && !g.deep && free(X, g.y, Z)) { P.x = X; P.z = Z; P.y = g.y; moved = true; } }   // out of the water, up onto the quay
      face += Math.atan2(Math.sin(way - face), Math.cos(way - face)) * Math.min(1, dt * 14); if (!moved) pace *= 0.5; else onMove();
      if (busy <= 0) yaw += Math.sin(way + Math.PI - yaw) * 1.3 * dt;   // the camera swings behind the person
    }
    busy -= dt; const under = floor(P.x, P.z, P.y + (wade ? DIP + 0.1 : STEP)) ?? { y: P.y }, g = under.y - (under.deep ? DIP : 0); wade = !!under.deep && !flying && P.y < g + 0.05;
    if (flying) {
      lift -= dt; const up = +(keys.has('rise') || lift > 0) - +(keys.has('sink') || landing); climb += (up * (3 + Math.max(0, P.y) * 0.25) - climb) * Math.min(1, dt * 6); const to = Math.min(TOP, P.y + climb * dt);   // an awning or a bridge overhead does not stop the way up
      if (to <= g) { P.y = Math.max(P.y, g); if (climb < 0 || landing) fly(false); else P.y = g; } else P.y = to;
    } else if (g >= P.y - 0.01) { P.y += (g - P.y) * Math.min(1, dt * 18); fall = 0; } else { fall += 9 * dt; P.y = Math.max(g, P.y - fall * dt); }
    const lie = flying ? Math.min(1, pace / 3) * 0.85 : wade ? Math.min(1, pace * 2) : 0; prone += (lie - prone) * Math.min(1, dt * 6); stride += (flying ? 2 : wade ? 5 + pace * 3 : pace * 9) * dt;
    figure.stride(stride, flying ? 0.15 : wade ? 0.8 : Math.min(1, pace)); figure.lie(prone, wade); figure.shade(flying ? P.y - g : wade ? 9 : 0); figure.all.position.set(P.x, P.y, P.z); figure.body.rotation.y = face;
  }
  function seek() {                                          // the nearest vehicle; the last one stays the choice until it is far away
    const t = street.clock, far = (r) => { const p = r.at(t); return Math.hypot(p.x - P.x, p.z - P.z); }; let least = 99; let next = null;
    if (!flying) for (const r of street.rides) { if (wade && r.kind !== 'boat') continue; const d = far(r) - (BIG[r.kind] ?? 0) - (r === by ? 0.7 : 0); if (d < 1.9 && d < least) { least = d; next = r; } }   // the bus, the train and the boat come first, and the last choice stays a little longer
    if (next !== by) { by = next; onRide(by ? RIDES[by.kind][0] : null, false); }
  }
  function drive(dt) {
    const p = ride.at(street.clock), [, , seat] = RIDES[ride.kind], s = Math.sin(p.a), c = Math.cos(p.a); hop = Math.min(1, hop + dt / 0.45); const j = smooth(hop), back = seat ? 0.15 : 0, X = p.x - s * back, Z = p.z - c * back;
    if (hop < 1) { P.x = mix(P.x, X, j); P.z = mix(P.z, Z, j); P.y += ((p.y ?? 0.04) - P.y) * j; } else { P.x = X; P.z = Z; P.y = p.y ?? 0.04; }
    figure.all.position.set(P.x, P.y + (seat ?? 0) * j + Math.sin(j * Math.PI) * 0.3, P.z); figure.body.rotation.y = face = p.a; figure.sit(j); busy -= dt; if (busy <= 0) yaw += Math.atan2(Math.sin(p.a + Math.PI - yaw), Math.cos(p.a + Math.PI - yaw)) * Math.min(1, dt * 2.2);
  }
  function follow(dt) {                                      // behind the person, closer when a wall is in the way, and out of the person's own eyes when there is no room at all
    const s = Math.sin(yaw), c = Math.cos(yaw), t = Math.sin(tilt), u = Math.cos(tilt), high = ride ? (ride.high ?? RIDES[ride.kind][1]) + 0.06 : EYES, long = back && (ride ? back + high * 0.8 : flying ? back * 1.6 : back); top += (high - top) * Math.min(1, dt * 6); const y = P.y + top + Math.min(0.12, back * 0.1), hit = cast(P.x, y, P.z, s * u, t, c * u, long + 0.08, true), to = Math.max(0, Math.min(long, (hit?.t ?? 99) - 0.08));
    room = to < room ? to : room + (to - room) * Math.min(1, dt * 5); eye.set(P.x + s * u * room, y + t * room, P.z + c * u * room); look.set(P.x - s * u, y - t, P.z - c * u); figure.all.visible = !ride || hop < 0.9 || !!RIDES[ride.kind][2]; figure.body.visible = room > 0.28 || k < 0.9;
  }
  const w = {
    get k() { return k; }, get riding() { return !!ride; }, spot: () => ({ ...P, yaw, tilt, back, flying }),
    fly() { if (away || ride) return; if (!flying) { fly(true); lift = 0.8; } else landing = !landing; },
    tap(d) {                                                 // a click on a vehicle gets the person on it
      if (away || ride) return false; let least = 14, on = null; const o = cam.position;
      for (const r of street.rides) { const p = r.at(street.clock), high = (r.high ?? RIDES[r.kind][1]) / 2, x = p.x - o.x, y = (p.y ?? 0.04) + high - o.y, z = p.z - o.z, far = x * d.x + y * d.y + z * d.z; if (far > 0 && far < least && Math.hypot(x - d.x * far, y - d.y * far, z - d.z * far) < Math.max(0.3, high * 1.3) && !cast(o.x, o.y, o.z, d.x, d.y, d.z, far - 0.3)) { least = far; on = r; } }
      if (!on) return false; by = on; w.board(); return true;
    },
    board() {                                                // gets on the vehicle close by, or off again
      if (away) return; if (!ride) { if (!by) return; ride = by; hop = 0; fly(false); wade = false; prone = 0; figure.lie(0); figure.shade(0); onRide(RIDES[ride.kind][0], true); return; }
      const { a } = ride.at(street.clock), side = [1, -1].flatMap((q) => [0.8, 1.2, 1.6].map((d) => stand(city, P.x + Math.cos(a) * d * q, P.z - Math.sin(a) * d * q, 0.45, 0.3))), g = side.find((g) => g?.y > 0.1) ?? side.find((g) => g) ?? stand(city, P.x, P.z, 0.45, 4) ?? P;   // onto the pavement, if there is one beside the vehicle
      Object.assign(P, g); ride = by = null; pace = fall = 0; figure.sit(0); figure.all.visible = true; onRide(null, false);
    },
    step(ms) {
      const dt = Math.min(0.05, ms / 1000); if (!away) { if (ride) drive(dt); else { walk(dt); seek(); } } follow(dt); go = still ? 1 : Math.min(1, go + dt / FLIGHT); k = away ? 1 - smooth(go) : smooth(go);
      const a = from.p, b = away ? street.home : eye, side = smooth(Math.min(1, go * 1.25)), down = smooth(go);
      const keep = cam.position.clone(); cam.position.copy(b); cam.lookAt(away ? city.pose()[1] : look); q.copy(cam.quaternion); cam.position.copy(keep);
      cam.position.set(mix(a.x, b.x, side), mix(a.y, b.y, down), mix(a.z, b.z, side)); cam.quaternion.copy(from.q).slerp(q, down); cam.fov = mix(40, 60, k); cam.near = 0.03 ** k;
      if (away && go === 1) { figure.all.visible = false; street.exit(); onHome(); }
    },
    look(dx, dy, h) { yaw -= (2.6 * dx) / h; tilt = Math.min(1.2, Math.max(-0.75, tilt + (2.2 * dy) / h)); busy = 1.2; },
    zoom(by) { back = Math.min(3.5, Math.max(0, by > 1 && back < 0.3 ? 0.4 : back * by)); if (back < 0.3) back = 0; },
    leave() { if (away) return; onRide(null, false); onFly(false); figure.sit(0); away = true; go = 0; from.p.copy(cam.position); from.q.copy(cam.quaternion); },
    land() { go = 1; },
  };
  return w;
}

/* ---------- the button, the keys and the pad ---------- */
export function setUp({ button, host, icon, city }) {        // host: the box around the city; city(): the city on the screen
  const COARSE = matchMedia('(pointer: coarse)').matches, box = host.parentElement; let drag = null, dropped = false, told = false;
  host.insertAdjacentHTML('afterend', `<p id="walk-tip" role="status" hidden></p><div id="pad" aria-hidden="true" hidden><i></i></div><button type="button" class="button main" id="hop" data-track="walk_ride" hidden></button><div id="wings" hidden><button type="button" class="button" data-key="rise" aria-label="Higher">${icon('up')}</button><button type="button" class="button" data-key="sink" aria-label="Lower">${icon('down')}</button><button type="button" class="button" id="fly" data-track="walk_fly"></button></div>`); const tip = box.querySelector('#walk-tip'), pad = box.querySelector('#pad'), knob = pad.firstChild, hop = box.querySelector('#hop'), wings = box.querySelector('#wings'), flyButton = box.querySelector('#fly');
  const flown = (on) => { flyButton.textContent = (on ? 'Land' : 'Fly') + (COARSE ? '' : ' (F)'); wings.classList.toggle('up', on); };
  const say = (t) => { tip.textContent = t; tip.hidden = !t; };
  const label = (on) => { button.innerHTML = on ? `${icon('up')}<span>Back to the sky</span>` : `${icon('person')}<span>Walk here</span>`; button.setAttribute('aria-label', on ? 'Back to the sky' : 'Walk in the city: drag this person onto a place, or press to start in the middle'); };
  const clear = () => { keys.clear(); stick.x = stick.y = 0; knob.style.transform = ''; };
  function home() { clear(); told = false; box.classList.remove('afoot'); pad.hidden = hop.hidden = wings.hidden = true; say(''); label(false); }
  function enter(spot, at = city()) {
    clear(); const w = walker(at, spot, () => { if (!told) { told = true; setTimeout(() => say(''), 5000); } }, home, (name, on) => { hop.hidden = !name; if (name) hop.textContent = `${on ? 'Get off' : 'Ride'} the ${name}${COARSE ? '' : ' (E)'}`; wings.hidden = on; }, flown); flown(!!spot.flying); wings.hidden = false;
    at.street.enter(w); if (spot.yaw !== undefined) w.land();
    box.classList.add('afoot'); pad.hidden = !COARSE; label(true); if (!told) say(COARSE ? 'Slide the round pad to walk or swim. Drag the picture to look around. Tap a vehicle to ride it.' : 'Arrow keys or W A S D to walk and swim, Shift to go faster, F to fly, Space for higher and C for lower. Drag to look around. Click a vehicle to ride it.'); document.activeElement?.blur();
  }
  const leave = () => city().street.foot?.leave();
  flyButton.onclick = () => { city().street.foot?.fly(); flyButton.blur(); };
  for (const b of wings.querySelectorAll('[data-key]')) { b.onpointerdown = (e) => { b.setPointerCapture(e.pointerId); keys.add(b.dataset.key); }; b.onlostpointercapture = () => keys.delete(b.dataset.key); b.oncontextmenu = (e) => e.preventDefault(); }
  hop.onclick = () => { city().street.foot?.board(); hop.blur(); }; label(false); button.hidden = false;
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
  button.onclick = () => { if (dropped) { dropped = false; return; } const c = city(); if (c.street.foot) return leave(); if (!c.ready) return; const b = host.getBoundingClientRect(), middle = landing(c, { clientX: b.left + b.width / 2, clientY: b.top + b.height * 0.55 }), spot = middle?.y > -0.6 ? middle : stand(c, 0, 13.9, 0.45); if (spot) enter(spot); };
  const typing = (e) => e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open],:popover-open') || e.target.closest?.('input,select,textarea,[role=tab],[role=separator]');
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && drag) { drag.spot = null; return; } if (!city()?.street.foot || typing(e)) return; if (e.key === 'Escape') return leave(); if (e.code === 'KeyE' && !e.repeat) return city().street.foot.board(); if (e.code === 'KeyF' && !e.repeat) return city().street.foot.fly(); const k = KEYS[e.code]; if (k) { keys.add(k); e.preventDefault(); } });
  addEventListener('keyup', (e) => keys.delete(KEYS[e.code])); addEventListener('blur', clear);
  let thumb = null; const push = (e) => { const b = pad.getBoundingClientRect(), r = b.width / 2, x = (e.clientX - b.left - r) / r, y = (e.clientY - b.top - r) / r, n = Math.max(1, Math.hypot(x, y)); stick.x = x / n; stick.y = -y / n; knob.style.transform = `translate(${stick.x * r * 0.6}px,${-stick.y * r * 0.6}px)`; };
  pad.onpointerdown = (e) => { thumb = e.pointerId; pad.setPointerCapture(thumb); push(e); }; pad.onpointermove = (e) => { if (e.pointerId === thumb) push(e); }; pad.onlostpointercapture = () => { thumb = null; clear(); };
  // After a change of city or tower height the person goes on from the same place.
  return { again(spot) { const p = stand(city(), spot.x, spot.z, Math.max(0.45, spot.y + 0.2), 8); if (p) enter({ ...spot, ...p }); else home(); }, home };
}
