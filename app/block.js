// The city as a block cut out of the earth: grass on top, soil on its four sides, and nothing around it.
import * as THREE from 'three';
export const BOTTOM = -6.4;
const STEP = 0.5, C = (h) => new THREE.Color(h);
const SOIL = [['#5b4636', -2.6], ['#9a7a58', -3.9], ['#74604f', -5.1], ['#4a4148', BOTTOM]];   // colour and lower edge of each layer
export const planes = ([l, r, b, f]) => [[1, 0, 0, -l], [-1, 0, 0, r], [0, 0, 1, -b], [0, 0, -1, f]].map(([x, y, z, d]) => new THREE.Plane(new THREE.Vector3(x, y, z), d));

// size: [left, right, back, front]. ground: the meshes the city stands on, hills too; a ray from above tells what lies at the edge, so rivers, beaches and islands show up in the soil too.
export function soil(size, ground, rnd, high) {   // high: the height of the hills, see land.js
  const [l, r, b, f] = size, ray = new THREE.Raycaster(), down = new THREE.Vector3(0, -1, 0), pos = [], col = [], wet = [], wetCol = [], blades = [];
  const at = (x, z) => { ray.set(new THREE.Vector3(x, 40, z), down); const [hit] = ray.intersectObjects(ground, false); return { y: (hit?.point.y ?? -1.2) + high(x, z), wet: !!hit?.object.material.userData.wet, water: hit?.object.material }; };
  const wave = (s, k) => Math.sin(s * 0.21 + k * 2.1) * 0.22 + Math.sin(s * 0.57 + k * 4.7) * 0.13 + Math.sin(s * 1.43 + k) * 0.07;
  const shade = (h) => { const c = C(h), k = 0.93 + rnd() * 0.12; return c.multiplyScalar(k); };
  let water, start = 0;
  // the four sides, each walked with the outside on the right-hand side
  for (const [x0, z0, x1, z1] of [[l, f, r, f], [r, f, r, b], [r, b, l, b], [l, b, l, f]]) {
    const L = Math.hypot(x1 - x0, z1 - z0), n = Math.round(L / STEP), u = [(x1 - x0) / L, (z1 - z0) / L], out = [-u[1], u[0]], P = [];
    const point = (s, extra) => {   // extra: between two steps, without rnd, so the rest of the city stays as it is
      const x = x0 + u[0] * s, z = z0 + u[1] * s, e = 0.06, g = at(Math.min(r - e, Math.max(l + e, x)), Math.min(f - e, Math.max(b + e, z))), k = start + s;
      if (g.wet) water = g.water;
      const top = g.y, first = g.wet ? top - 0.75 + wave(k, 5) * 0.6 : top - 0.4 - (extra ? 0.1 : rnd() * 0.22), ys = [top, first, g.wet ? first - 0.3 : first, ...SOIL.map(([, y], j) => (j === 3 ? y : y + wave(k, j)))];
      for (let j = 3; j < ys.length; j++) ys[j] = Math.min(ys[j], ys[j - 1] - 0.02);
      return { s, x, z, ys, wet: g.wet, top, extra };
    };
    for (let i = 0; i <= n; i++) {
      const p = point((i / n) * L), last = P.at(-1); let from = last, to = p;
      if (last && Math.abs(p.top - last.top) > 0.3) { for (let q = 0; q < 8; q++) { const m = point((from.s + to.s) / 2, true); if (Math.abs(m.top - from.top) < Math.abs(m.top - to.top)) from = m; else to = m; } P.push(...[from, to].filter((e) => e.extra)); }   // a bank or a wall: the soil steps up right there
      P.push(p);
      if (!p.wet && i < n) for (let q = 0; q < 3; q++) { const t = rnd() * STEP; blades.push([p.x + u[0] * t + out[0] * 0.03, p.top, p.z + u[1] * t + out[1] * 0.03, out[0] * 0.5 + (rnd() - 0.5) * 0.5, out[1] * 0.5 + (rnd() - 0.5) * 0.5, 0.22 + rnd() * 0.3]); }
    }
    for (let i = 0; i < P.length - 1; i++) { const p = P[i], q = P[i + 1]; for (let j = 0; j < 6; j++) {
      const sea = p.wet || q.wet, [to, co] = j === 0 && sea ? [wet, wetCol] : [pos, col], c = (p.extra ? C : shade)(j === 0 ? (sea ? '#ffffff' : '#6fa34e') : j === 1 ? '#d9c7a0' : SOIL[j - 2][0]); if (j === 0 && sea) c.set('#ffffff');
      for (const [o, y] of [[p, j + 1], [q, j + 1], [q, j], [p, j + 1], [q, j], [p, j]]) { to.push(o.x, o.ys[y], o.z); co.push(c.r, c.g, c.b); }
    } }
    // stones in the deeper layers
    for (let q = 0; q < L / 2.2; q++) { const s = 1 + rnd() * (L - 2), y = -3.3 - rnd() * 2.6, a = 0.1 + rnd() * 0.24, m = 6, c = shade(['#b9ab98', '#8d8078', '#6a6068'][Math.floor(rnd() * 3)]), at = (t) => { const w = a * (0.75 + 0.35 * Math.sin(t * 2.4 + q)); return [x0 + u[0] * (s + Math.cos(t) * w * 1.4) + out[0] * 0.02, y + Math.sin(t) * w, z0 + u[1] * (s + Math.cos(t) * w * 1.4) + out[1] * 0.02]; };
      for (let k = 1; k < m - 1; k++) { pos.push(...at(0), ...at((k / m) * 6.283), ...at(((k + 1) / m) * 6.283)); for (let v = 0; v < 3; v++) col.push(c.r, c.g, c.b); } }
    start += L;
  }
  const group = new THREE.Group(), mesh = (p, c, m) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.computeVertexNormals(); const o = new THREE.Mesh(g, m); group.add(o); return o; };
  // nothing can stand in front of these walls, so they are drawn last and over everything: cut ground behind them would shine through as a dotted line
  const last = { vertexColors: true, depthFunc: 1 };   // 1: always
  mesh(pos, col, new THREE.MeshLambertMaterial(last)).renderOrder = 1;
  const sea = new THREE.MeshBasicMaterial(last); if (wet.length) mesh(wet, wetCol, sea).renderOrder = 1;
  // grass standing over the edge
  const grass = new THREE.InstancedMesh(new THREE.ConeGeometry(0.07, 1, 3).translate(0, 0.4, 0), new THREE.MeshLambertMaterial(), blades.length), o = new THREE.Object3D();
  blades.forEach(([x, y, z, tx, tz, h], i) => { o.position.set(x, y, z); o.rotation.set(tz, 0, -tx); o.scale.set(1, h, 1); o.updateMatrix(); grass.setMatrixAt(i, o.matrix); grass.setColorAt(i, shade(['#6fa34e', '#5f9447', '#86b45c'][i % 3])); }); grass.renderOrder = 2; group.add(grass);
  // a soft shadow under the block, so it stands in the empty space
  const w = r - l, d = f - b, el = document.createElement('canvas'); el.width = el.height = 128; const g = el.getContext('2d'); g.shadowColor = '#000'; g.shadowBlur = 26; g.shadowOffsetX = 200; g.fillRect(-168, 32, 64, 64);
  const under = new THREE.Mesh(new THREE.PlaneGeometry(w * 2, d * 2).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(el), transparent: true, depthWrite: false })); under.position.set((l + r) / 2 + 1.5, BOTTOM, (b + f) / 2 + 2.5); group.add(under);
  return { group, paint(night) { if (water) sea.color.copy(water.color).multiplyScalar(0.78); under.material.opacity = night ? 0.55 : 0.32; } };
}
