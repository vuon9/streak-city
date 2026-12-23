// Streets outside the 12 months, so that every bridge and far road joins the city. A theme sets them up with `roads`:
//   roads: [{ w: 1.7, path: [[x, z], [x, z], ...] }, { w: 1.2, circle: [x, z, rx, rz] }]   circle: a loop or a turning circle; `paint` is the colour of a footpath. A road follows the ground by itself, a third number in a point lifts it, up to a bridge; `steep` is how much it may climb in half a unit
import * as THREE from 'three';
const TOP = 0.095, KERB = 0.075, STEEP = 0.17;               // STEEP: how much a road climbs in half a unit
const course = ({ path, steep = STEEP, circle: [X, Z, rx, rz, y = -9] = [] }, ground) => {   // points every half unit along the way: [x, y, z, sideways x, sideways z]
  const P = path ? path.map(([x, z, y = -9]) => new THREE.Vector3(x, y, z)) : Array.from({ length: 12 }, (_, i) => new THREE.Vector3(X + Math.cos(i * 0.5236) * rx, y, Z + Math.sin(i * 0.5236) * rz));
  const high = P.map((p) => { const y = p.y; p.y = 0; return y; }), c = P.length > 2 ? new THREE.CatmullRomCurve3(P, !path) : new THREE.LineCurve3(...P), n = Math.ceil(c.getLength() * 2);
  const line = Array.from({ length: n + 1 }, (_, i) => { const p = c.getPointAt(i / n), t = c.getTangentAt(i / n); return [p.x, ground(p.x, p.z), p.z, -t.z, t.x]; });
  let last; P.forEach((p, k) => {                            // a lifted point; between two of them the road is a bridge
    if (high[k] < -8) return void (last = undefined); const at = line.reduce((a, q, i) => (Math.hypot(q[0] - p.x, q[2] - p.z) < Math.hypot(line[a][0] - p.x, line[a][2] - p.z) ? i : a), 0), from = last ?? [at, high[k]];
    for (let i = from[0]; i <= at; i++) line[i][1] = Math.max(line[i][1], from[1] + (high[k] - from[1]) * (i - from[0]) / (at - from[0] || 1)); last = [at, high[k]];
  });
  for (let i = 1; i <= n; i++) line[i][1] = Math.max(line[i][1], line[i - 1][1] - steep); for (let i = n; i--;) line[i][1] = Math.max(line[i][1], line[i + 1][1] - steep);   // no steps, only slopes
  return line;
};
// The height of the ground at x, z: the highest face below y = 4. All faces are sorted into squares of 2 by 2 once, so that a road over a fine hill stays quick.
export function heights(scene, edges) {
  const S = 2, [l, r, b, f] = edges.map((e, i) => e + (i % 2 ? S : -S)), W = Math.ceil((r - l) / S), squares = new Map(), v = new THREE.Vector3(), square = (q, from) => Math.floor((q - from) / S); scene.updateMatrixWorld();
  for (const o of scene.children) {
    const { index, attributes: { position: p } = {} } = o.geometry ?? {}; if (!o.isMesh || o.isInstancedMesh || !p) continue; const at = new Float64Array(p.count * 3); for (let i = 0; i < p.count; i++) v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld).toArray(at, i * 3);
    for (let i = 0, n = index ? index.count : p.count; i < n; i += 3) {
      const [A, B, C] = [0, 1, 2].map((k) => 3 * (index ? index.getX(i + k) : i + k)), [ax, bx, cx, az, bz, cz] = [at[A], at[B], at[C], at[A + 2], at[B + 2], at[C + 2]], d = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz); if (Math.abs(d) < 1e-9 || (d > 0 && o.material.side !== THREE.DoubleSide)) continue;   // a wall, or a face that looks down
      const face = [ax, at[A + 1], az, bx, at[B + 1], bz, cx, at[C + 1], cz, d], far = Math.min(square(r, l), square(Math.max(ax, bx, cx), l)), front = Math.min(square(f, b), square(Math.max(az, bz, cz), b));
      for (let j = Math.max(0, square(Math.min(az, bz, cz), b)); j <= front; j++) for (let k = Math.max(0, square(Math.min(ax, bx, cx), l)); k <= far; k++) { const key = j * (W + 1) + k, list = squares.get(key); if (list) list.push(face); else squares.set(key, [face]); }
    }
  }
  return (x, z) => {
    let top = -9; if (x < l || x > r || z < b || z > f) return top;
    for (const [ax, ay, az, bx, by, bz, cx, cy, cz, d] of squares.get(square(z, b) * (W + 1) + square(x, l)) ?? []) { const s = ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / d, t = ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / d; if (s < -1e-6 || t < -1e-6 || s + t > 1 + 1e-6) continue; const y = s * ay + t * by + (1 - s - t) * cy; if (y > top && y < 4) top = y; }
    return top;
  };
}
export function drawRoads(theme, { add, solid, road, land, onStreet, ground, edges: [l, r, b, f] }) {
  const tar = [], edge = [], quad = (list, a, b, c, d) => list.push(...a, ...b, ...c, ...a, ...c, ...d), ways = (theme.roads ?? []).map((r) => ({ ...r, line: course(r, ground) }));
  for (const { w, line } of ways) for (const [i, s] of [[0, 1], [line.length - 1, -1]]) {   // a wall under each end, also where the block is cut
    const [X, y, Z, sx, sz] = line[i], e = w / 2 + 0.14, at = (o, h) => [Math.min(r - 0.02, Math.max(l + 0.02, X + sx * o)), h, Math.min(f - 0.02, Math.max(b + 0.02, Z + sz * o))]; if (!onStreet(X, Z)) quad(edge, at(-s * e, -1.25), at(s * e, -1.25), at(s * e, y + KERB), at(-s * e, y + KERB));
  }
  for (const { w, line, paint } of ways) for (let i = 0; i < line.length - 1; i++) {
    const at = (k, o, h) => { const [x, y, z, sx, sz] = line[k]; return [x + sx * o, y + h, z + sz * o]; }, strip = (o, h, put) => put(at(i, o, h), at(i + 1, o, h), at(i + 1, -o, h), at(i, -o, h)), e = w / 2 + 0.14, [x, , z] = line[i];
    strip(w / 2, TOP, (a, b, c, d) => (paint ? solid(a, b, c, d, paint) : quad(tar, a, b, c, d)));
    if (onStreet(x, z)) continue;
    strip(e, KERB, (a, b, c, d) => quad(edge, a, b, c, d)); for (const s of [-1, 1]) { const a = at(i, s * e, KERB), b = at(i + 1, s * e, KERB), c = at(i + 1, s * e, -1.25 - line[i + 1][1]), d = at(i, s * e, -1.25 - line[i][1]); s > 0 ? quad(edge, d, c, b, a) : quad(edge, a, b, c, d); }
    if (!paint && w >= 1.4 && i % 3 === 1) strip(0.035, TOP + 0.012, (a, b, c, d) => solid(a, b, c, d, '#eef1f2'));
  }
  for (const [list, mat] of [[edge, land], [tar, road]]) if (list.length) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(list, 3)); g.computeVertexNormals(); add(g, mat); }
}
export const onRoads = (theme) => { const ways = (theme.roads ?? []).map((r) => [r.w / 2, course(r, () => 0)]); return (x, z, m) => ways.some(([w, line]) => line.some(([a, , b]) => Math.hypot(a - x, b - z) < w + m)); };   // is there a road closer than m? No tree and no house stands there
