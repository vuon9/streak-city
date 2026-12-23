// Finds surfaces that lie in the same place and flicker while the city turns. Each view is drawn three times with another depth range: nothing may change, unless two surfaces fight over the same pixels.
module.exports = (page) => page.evaluate(() => {
  const { cam, scene, edges: [l, r, b, f], run, draw, pose, setPose, setMode, THREE } = cityReady, canvas = document.querySelector('#city canvas'), { width: w, height: h } = canvas, V = (...a) => new THREE.Vector3(...a), S = 10, keep = pose(), hidden = [];
  run(false); setMode('day'); scene.traverse((o) => { if ((o.isPoints || o.isLineSegments) && o.visible) { o.visible = false; hidden.push(o); } });
  const copy = document.createElement('canvas'); copy.width = w; copy.height = h; const g = copy.getContext('2d', { willReadFrequently: true }), ray = new THREE.Raycaster(), places = {}; let pixels = 0, worst = 0, picture;
  const shot = (far) => { cam.far = far; cam.updateProjectionMatrix(); draw(); g.drawImage(canvas, 0, 0); return g.getImageData(0, 0, w, h); };
  for (const x of [0.2, 0.5, 0.8]) for (const [dx, dz] of [[18, 34], [-18, -34]]) {
    const t = V(l + (r - l) * x, 0, (b + f) / 2); setPose([t.clone().add(V(dx, 26, dz)), t, 1, false]);
    const A = shot(900), a = A.data, fight = new Uint8Array(w * h); for (const far of [861, 797]) { const c = shot(far).data; for (let i = 0; i < w * h; i++) if ([0, 1, 2].some((k) => Math.abs(a[4 * i + k] - c[4 * i + k]) > 14)) fight[i] = 1; }
    cam.far = 900; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); let here = 0;
    for (let y = 0; y + S <= h; y += S) for (let x = 0; x + S <= w; x += S) {   // single pixels along an edge do not count, only patches
      let n = 0, at; for (let v = y; v < y + S; v++) for (let u = x; u < x + S; u++) if (fight[v * w + u]) { n++; at = [u, v]; } if (n < 8) continue; here += n;
      if (Object.keys(places).length > 40) continue; ray.setFromCamera(new THREE.Vector2((2 * at[0] + 1) / w - 1, 1 - (2 * at[1] + 1) / h), cam); const p = ray.intersectObjects(scene.children, true).find((q) => q.object.isMesh && q.point.x > l && q.point.x < r && q.point.z > b && q.point.z < f)?.point; if (p) { const key = `x ${p.x.toFixed(0)}, y ${p.y.toFixed(1)}, z ${p.z.toFixed(0)}`; places[key] = (places[key] ?? 0) + n; }
    }
    pixels += here; if (here > worst) { worst = here; for (let i = 0; i < w * h; i++) if (fight[i]) a.set([255, 0, 255], 4 * i); g.putImageData(A, 0, 0); picture = copy.toDataURL('image/jpeg', 0.85); }
  }
  hidden.forEach((o) => (o.visible = true)); setPose(keep); draw();
  return { pixels, picture, places: Object.entries(places).sort((p, q) => q[1] - p[1]).slice(0, 4).map(([k]) => k) };
});
