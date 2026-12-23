// Finds places where you look into something from behind or below: ground that ends in the air at the edge of the block, a house cut open there, a tower whose walls are turned inside out. From 8 sides, low and high, every back of a surface that has only a front is painted pink.
module.exports = (page) => page.evaluate(() => {
  const { cam, scene, edges: [l, r, b, f], run, draw, pose, setPose, setMode, THREE } = cityReady, canvas = document.querySelector('#city canvas'), { width: w, height: h } = canvas, V = (...a) => new THREE.Vector3(...a), S = 10, keep = pose(), before = [], paints = new Map(), places = {};
  run(false); setMode('day');
  // a sheet with a front on both sides shows its front, so a back lies a hair deeper
  const paint = (m, back) => { const o = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, clippingPlanes: m.clippingPlanes, fog: false }); o.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace(/}\s*$/, `gl_FragColor = vec4(${back ? 'gl_FrontFacing ? vec3(0.0) : vec3(1.0, 0.0, 1.0)' : 'vec3(0.0)'}, 1.0); gl_FragDepth = gl_FragCoord.z + (gl_FrontFacing ? 0.0 : 0.000003); }`); }; o.customProgramCacheKey = () => `hollow${back}`; return o; };
  scene.traverse((o) => {
    if (!o.isMesh && !o.isPoints && !o.isLine && !o.isSprite) return; const m = [o.material].flat()[0]; before.push([o, o.material, o.visible]);
    if (!o.isMesh || m.transparent) { o.visible = false; return; }
    let soft = false; for (let q = o; q; q = q.parent) soft ||= q.userData.soft; const back = !soft && !m.side, key = m.uuid + back; if (!paints.has(key)) paints.set(key, paint(m, back)); o.material = paints.get(key);
  });
  const copy = document.createElement('canvas'); copy.width = w; copy.height = h; const g = copy.getContext('2d', { willReadFrequently: true }), ray = new THREE.Raycaster(), t = V((l + r) / 2, 2, (b + f) / 2); let pixels = 0, worst = 0, view, spots;
  for (let a = 0; a < 8; a++) for (const up of [0.13, 0.45]) {
    const at = [t.clone().add(V(Math.sin(a * Math.PI / 4) * Math.cos(up), Math.sin(up), Math.cos(a * Math.PI / 4) * Math.cos(up)).multiplyScalar(up < 0.3 ? 98 : 118)), t, 1, false]; setPose(at); draw(); const mask = []; g.drawImage(canvas, 0, 0); cam.updateMatrixWorld(); let here = 0;
    const d = g.getImageData(0, 0, w, h).data, pink = (u, v) => { const i = 4 * (v * w + u); return d[i] > 200 && d[i + 1] < 60 && d[i + 2] > 200; };
    for (let y = 0; y + S <= h; y += S) for (let x = 0; x + S <= w; x += S) {   // thin lines do not count, only patches
      let n = 0, spot; for (let v = y; v < y + S; v++) for (let u = x; u < x + S; u++) if (pink(u, v)) { n++; spot = [u, v]; mask.push([u, v]); } if (n < 30) continue; here += n;
      if (Object.keys(places).length > 20) continue; ray.setFromCamera(new THREE.Vector2((2 * spot[0] + 1) / w - 1, 1 - (2 * spot[1] + 1) / h), cam); const p = ray.intersectObjects(scene.children, true).find((q) => q.object.isMesh && q.object.visible && q.point.x > l && q.point.x < r && q.point.z > b && q.point.z < f)?.point; if (p) { const key = `x ${p.x.toFixed(0)}, y ${p.y.toFixed(1)}, z ${p.z.toFixed(0)}`; places[key] = (places[key] ?? 0) + n; }
    }
    pixels += here; if (here > worst) { worst = here; view = at; spots = mask; }
  }
  for (const [o, m, v] of before) { o.material = m; o.visible = v; } paints.forEach((m) => m.dispose());
  let picture; if (view) { setPose(view); draw(); g.drawImage(canvas, 0, 0); g.fillStyle = '#f0f'; for (const [u, v] of spots) g.fillRect(u, v, 1, 1); picture = copy.toDataURL('image/jpeg', 0.85); }
  setPose(keep); draw(); return { pixels, picture, places: Object.entries(places).sort((p, q) => q[1] - p[1]).slice(0, 4).map(([k]) => k) };
});
