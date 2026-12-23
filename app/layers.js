import * as THREE from 'three';
// Two faces in exactly the same place flicker against each other while the city turns. So wherever faces share a plane and overlap, the smaller one comes forward by a hair.
const HAIR = 0.003, SAME = 0.0012, EDGE = 0.004;         // how far it comes forward; what counts as the same plane; an overlap narrower than this is only a shared edge

// bufs: buffers of quads, 6 corners each. slabs: meshes with a flat top, such as pavings and lawns.
export function layers(bufs, slabs = []) {
  const planes = new Map(), put = (f) => { const [a, b, c] = f.n, key = Math.round(a * 500) * 4e6 + Math.round(b * 500) * 2e3 + Math.round(c * 500), l = planes.get(key); if (l) l.push(f); else planes.set(key, [f]); };
  for (const slab of slabs) { const { min, max } = new THREE.Box3().setFromObject(slab); if (slab.geometry.type === 'ExtrudeGeometry' || max.y - min.y < 0.001) put({ n: [0, 1, 0], d: max.y, lo: min.toArray(), hi: max.toArray(), look: slab.material, slab }); }
  for (const buf of bufs) for (let q = 0, { p, n } = buf; q < p.length; q += 18) put({ n: [n[q], n[q + 1], n[q + 2]], d: n[q] * p[q] + n[q + 1] * p[q + 1] + n[q + 2] * p[q + 2], buf, q });
  let moved = 0;
  for (const all of planes.values()) {
    if (all.length < 2) continue; all.sort((a, b) => a.d - b.d);
    for (let i = 0, j; i < all.length; i = j) { for (j = i + 1; j < all.length && all[j].d - all[j - 1].d < SAME; ) j++; if (j - i > 1) moved += pile(all.slice(i, j).map(measure)); }
  }
  return moved;
}
function measure(f) {
  if (f.slab) return f; const { buf: { p, c, plain }, q } = f, lo = [0, 0, 0], hi = [0, 0, 0]; for (let k = 0; k < 3; k++) { const a = p[q + k], b = p[q + 3 + k], d = p[q + 6 + k], e = p[q + 15 + k]; lo[k] = Math.min(a, b, d, e); hi[k] = Math.max(a, b, d, e); }
  return Object.assign(f, { lo, hi, look: plain ? c[q] * 1e6 + c[q + 1] * 1e3 + c[q + 2] : null });
}
// faces of one plane, from large to small: each lies above the ones it overlaps
function pile(list) {
  const [a, b] = [0, 1, 2].sort((i, j) => Math.abs(list[0].n[i]) - Math.abs(list[0].n[j])), size = (f) => (f.hi[a] - f.lo[a]) * (f.hi[b] - f.lo[b]); let moved = 0;
  list.forEach((f) => { f.size = size(f); f.under = null; f.level = 0; }); list.sort((f, g) => f.lo[a] - g.lo[a]);
  list.forEach((f, i) => { for (let j = i + 1; j < list.length && list[j].lo[a] < f.hi[a] - EDGE; j++) { const g = list[j]; if (Math.min(f.hi[b], g.hi[b]) - Math.max(f.lo[b], g.lo[b]) > EDGE && Math.min(f.hi[a], g.hi[a]) - g.lo[a] > EDGE && (f.look === null || f.look !== g.look)) (f.size >= g.size ? (g.under ??= []).push(f) : (f.under ??= []).push(g)); } });
  for (const f of list.filter((f) => f.under).sort((f, g) => g.size - f.size)) {
    f.level = 1 + Math.max(...f.under.map((g) => g.level)); const by = HAIR * f.level; moved++;
    if (f.slab) f.slab.position.y += by; else for (let k = 0; k < 18; k++) f.buf.p[f.q + k] += f.n[k % 3] * by;
  }
  return moved;
}
