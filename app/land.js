// The shape of the ground. A theme lists what its city stands on, and the parts add up:
//   terrain: [['hill', x, z, r, h], ['ridge', [x, z], [x, z], r, h], ['slope', h, side], ['steps', h, side], ['waves', h]]
// h: how high; r: how wide; side: where it is high, 'back' if it is left out. The city is built flat first, then everything is lifted by the height of the ground below it, so models and landmarks need no change.
// Towards the landmarks at the sides the ground comes down to 0 again. A city without `terrain` is flat and costs nothing.
import * as THREE from 'three';
const clamp = (v) => Math.min(1, Math.max(0, v)), ease = (v) => { const t = clamp(v); return t * t * (3 - 2 * t); };
const EX = 24.5, EZ = 18, FADE = [11, 7], CELL = 0.5;      // the hills lie between x ±EX and z ±EZ; FADE: over how many units they come down to 0 there
const WAY = { back: (x, z) => (14 - z) / 27, front: (x, z) => (14 + z) / 27, left: (x) => (21 - x) / 42, right: (x) => (21 + x) / 42 };   // 0 at the foot, 1 at the top
const PARTS = {
  hill: (x, z, X, Z, r, h) => h * ease(1 - Math.hypot(x - X, z - Z) / r),
  ridge: (x, z, [a, b], [c, d], r, h) => { const t = clamp(((x - a) * (c - a) + (z - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2)); return h * ease(1 - Math.hypot(x - a - (c - a) * t, z - b - (d - b) * t) / r); },
  slope: (x, z, h, side = 'back') => h * ease(WAY[side](x, z)),
  steps: (x, z, h, side = 'back') => { const across = side === 'left' || side === 'right', way = side === 'back' || side === 'left' ? -1 : 1, v = (across ? x : z) * way, wide = across ? 10.3 : 9.1; let y = 0; for (const s of across ? [-1, 0, 1] : [-0.5, 0.5]) y += ease((v - s * wide) / 3.4 + 0.5); return (h * y) / (across ? 3 : 2); },   // a level for each row of months, the streets between them climb
  waves: (x, z, h) => h * (0.5 + 0.25 * Math.sin(x * 0.33 + 1) + 0.25 * Math.sin(z * 0.45 - x * 0.12)),
};
export const FLAT = Object.assign(() => 0, { flat: true });
// gives ground(x, z). The heights lie on a grid of triangles, so asking for every walker in every frame stays cheap.
export function land(list) {
  if (!list) return FLAT;
  const nx = (2 * EX) / CELL + 1, nz = (2 * EZ) / CELL + 1, Y = new Float32Array(nx * nz);
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const x = i * CELL - EX, z = j * CELL - EZ, rim = ease((EX - Math.abs(x)) / FADE[0]) * ease((EZ - Math.abs(z)) / FADE[1]); if (rim) Y[j * nx + i] = rim * list.reduce((y, [kind, ...a]) => y + PARTS[kind](x, z, ...a), 0); }
  const ground = (x, z) => {
    const u = (x + EX) / CELL, v = (z + EZ) / CELL; if (u <= 0 || v <= 0 || u >= nx - 1 || v >= nz - 1) return 0;
    const i = Math.floor(u), j = Math.floor(v), s = u - i, t = v - j, k = j * nx + i; return s + t < 1 ? Y[k] + s * (Y[k + 1] - Y[k]) + t * (Y[k + nx] - Y[k]) : Y[k + nx + 1] + (1 - s) * (Y[k + nx] - Y[k + nx + 1]) + (1 - t) * (Y[k + 1] - Y[k + nx + 1]);
  };
  // is the ground 0 everywhere in this rectangle?
  ground.level = (x0, x1, z0, z1) => { const i0 = Math.max(0, Math.floor((x0 + EX) / CELL)), i1 = Math.min(nx - 1, Math.ceil((x1 + EX) / CELL)), j0 = Math.max(0, Math.floor((z0 + EZ) / CELL)), j1 = Math.min(nz - 1, Math.ceil((z1 + EZ) / CELL)); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) if (Y[j * nx + i]) return false; return true; };
  return ground;
}
export const slant = (ground, x, z) => { const a = (ground(x - CELL, z) - ground(x + CELL, z)) / CELL / 2, b = (ground(x, z - CELL) - ground(x, z + CELL)) / CELL / 2, l = Math.hypot(a, 1, b); return [a / l, 1 / l, b / l]; };   // the way the ground faces
// Cuts a triangle along the lines of that grid, so road, pavement and lawn bend at the same places and none comes through another. A corner is [x, y, z, ...anything that goes with it].
const LINES = [[1, 0, EX], [0, 1, EZ], [1, 1, EX + EZ]];
export function split(ground, a, b, c, out) {
  const x0 = Math.min(a[0], b[0], c[0]), x1 = Math.max(a[0], b[0], c[0]), z0 = Math.min(a[2], b[2], c[2]), z1 = Math.max(a[2], b[2], c[2]);
  if ((x1 - x0 < CELL && z1 - z0 < CELL) || ground.level(x0, x1, z0, z1)) { out.push(a, b, c); return; }
  let all = [[a, b, c]];
  for (const [p, q, e] of LINES) {
    const next = [], far = (v) => (v[0] * p + v[2] * q + e) / CELL, last = Math.round((2 * e) / CELL);
    for (let poly of all) {
      const d = poly.map(far), lo = Math.max(0, Math.floor(Math.min(...d) + 1e-6) + 1), hi = Math.min(last, Math.ceil(Math.max(...d) - 1e-6) - 1);
      for (let k = lo; k <= hi && poly.length; k++) {
        const under = [], over = []; poly.forEach((v, i) => { const w = poly[(i + 1) % poly.length], s = far(v) - k, t = far(w) - k; if (s <= 1e-6) under.push(v); if (s >= -1e-6) over.push(v); if ((s < -1e-6 && t > 1e-6) || (s > 1e-6 && t < -1e-6)) { const m = s / (s - t), n = v.map((g, j) => g + (w[j] - g) * m); under.push(n); over.push(n); } });
        if (under.length > 2) next.push(under); poly = over;
      }
      if (poly.length > 2) next.push(poly);
    }
    all = next;
  }
  for (const poly of all) for (let k = 2; k < poly.length; k++) out.push(poly[0], poly[k - 1], poly[k]);
}
// Lays a finished mesh over the ground.
export function drape(ground, mesh) {
  const g = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry, { position: P, normal: N, uv: T, color: C } = g.attributes, v = new THREE.Vector3(), all = [], box = new THREE.Box3().setFromObject(mesh);
  if (!P || !N || box.max.y < 0 || ground.level(box.min.x, box.max.x, box.min.z, box.max.z)) return;   // what lies below the city's ground stays there
  const under = (a, b, c) => !mesh.material.side && mesh.matrixWorld.determinant() > 0 && (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) < 0 && Math.abs(a[4]) > 0.95;   // nobody sees an underside, unless it is drawn on both sides (side is 0 when only the front is drawn)
  const at = (i) => [...v.fromBufferAttribute(P, i).applyMatrix4(mesh.matrixWorld), ...v.fromBufferAttribute(N, i).transformDirection(mesh.matrixWorld), ...(T ? [T.getX(i), T.getY(i)] : [0, 0]), ...(C ? [C.getX(i), C.getY(i), C.getZ(i)] : [])];
  for (let i = 0; i < P.count; i += 3) { const [a, b, c] = [at(i), at(i + 1), at(i + 2)]; if (!under(a, b, c)) split(ground, a, b, c, all); }
  const n = new THREE.BufferGeometry(), pos = new Float32Array(all.length * 3), nor = new Float32Array(all.length * 3), uv = new Float32Array(all.length * 2), col = new Float32Array(C ? all.length * 3 : 0);
  all.forEach(([x, y, z, a, b, c, s, t, ...k], i) => { pos.set([x, y + ground(x, z), z], i * 3); nor.set(b > 0.95 ? slant(ground, x, z) : [a, b, c], i * 3); uv.set([s, t], i * 2); if (C) col.set(k, i * 3); });
  n.setAttribute('position', new THREE.BufferAttribute(pos, 3)); n.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); if (T) n.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); if (C) n.setAttribute('color', new THREE.BufferAttribute(col, 3)); n.applyMatrix4(mesh.matrixWorld.clone().invert()); mesh.geometry.dispose(); mesh.geometry = n;
}
