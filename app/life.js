// Life at street level: lamps, trees along the kerb, things on the quay, light on the road at night, and birds. A theme sets it up with `kerb`.
//   kerb: { lamp(k, x, y, z), light, tree(k, x, y, z), side(k, x, y, z0, z1), quay: [(k, x, y, z) => ...], skip: [x, ...], birds }
export function decorate(k, theme, blocks, [hx, hz]) {      // blocks: centres of the 12 months, half the size of one with its pavement
  const { THREE, scene, onMode, rnd } = k, set = theme.kerb; if (!set) return { move() {} };
  const bulbs = [], Y = 0.12, lamp = (x, y, z, dx, dz) => { set.lamp(k, x, y, z); bulbs.push([x + dx, z + dz]); };
  blocks.forEach(([cx, cz], m) => {
    const front = cz + hz - 0.05, right = cx + hx - 0.05, left = cx - hx + 0.05;
    for (let n = 0; n <= 7; n++) { const x = cx + (n - 3.5) * 1.2; if (n % 3 === 0) lamp(Math.min(Math.max(x, left), right), Y, front, 0, 0.45); else if (n % 3 === 1) set.tree(k, x, Y, front); }   // the back stays free, the month name of the block behind is there
    for (const [x, dx] of [[left, -0.45], [right, 0.45]]) for (let n = 1; n <= 5; n++) { const z = cz + (n - 3) * 1.2; if (n === 3) lamp(x, Y, z, dx, 0); else if (n % 2 === +(dx > 0)) set.tree(k, x, Y, z); }
    set.side?.(k, left, Y, cz - hz + 0.3, cz + hz - 0.3, m);
  });
  // the quay in front of the city, not in a theme with a beach there
  if (set.quay) for (let n = 0; n <= 32; n++) { const x = -24.8 + n * 1.55, z = 16.95; if (set.skip?.some((s) => Math.abs(x - s) < 1.5) || k.onRoad(x, z, 0.75)) continue; k.lawn(x, 0, z, 1.55, 0.95); if (n % 4 === 0) lamp(x, 0, z, 0, 0); else if (n % 2) set.tree(k, x, 0, z, 1.35); else set.quay[(n >> 1) % set.quay.length](k, x, 0, z); }

  // pools of light on the ground, only at night
  const glow = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, color: set.light ?? '#cfe2ff', map: k.canvas(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,0.5)'); r.addColorStop(0.45, 'rgba(255,255,255,0.18)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); }) });
  const pools = new THREE.InstancedMesh(new THREE.PlaneGeometry(2.3, 2.3).rotateX(-Math.PI / 2), glow, bulbs.length), M = new THREE.Matrix4(); bulbs.forEach(([x, z], n) => pools.setMatrixAt(n, M.makeTranslation(x, 0.16, z))); pools.frustumCulled = false; scene.add(pools);

  // two flocks of birds that circle over the city by day
  const wing = new THREE.BufferGeometry(); wing.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0.1, 0, 0, -0.1, -0.34, 0.16, -0.06, 0, 0, 0.1, 0.34, 0.16, -0.06, 0, 0, -0.1], 3));
  const birds = new THREE.InstancedMesh(wing, new THREE.MeshBasicMaterial({ color: set.birds ?? '#ffffff', side: THREE.DoubleSide }), 18), o = new THREE.Object3D(), flock = Array.from({ length: 18 }, (_, n) => ({ a: rnd() * 0.7 + (n % 2) * 3, r: 9 + (n % 2) * 6 + rnd() * 2.5, y: 13 + (n % 2) * 3 + rnd() * 1.6, f: rnd() * 6 })); birds.frustumCulled = false; scene.add(birds);
  const move = (t) => { flock.forEach(({ a, r, y, f }, n) => { const s = n % 2 ? -1 : 1, q = a + s * t * 0.11; o.position.set(Math.cos(q) * r * 1.4, y + Math.sin(t * 0.4 + f) * 0.4, Math.sin(q) * r * 0.8); o.rotation.y = Math.atan2(-Math.sin(q) * 1.4 * s, Math.cos(q) * 0.8 * s); o.scale.set(1, Math.sin(t * 7 + f) * 1.1, 1); o.updateMatrix(); birds.setMatrixAt(n, o.matrix); }); birds.instanceMatrix.needsUpdate = true; };
  onMode((mode) => { pools.visible = mode === 'night'; birds.visible = mode === 'day'; });
  return { move };
}
