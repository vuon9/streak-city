// Lists what the edge of the block slices through: npm run cut -- <city>. Ground, water and roads may be cut, a landmark never.
const open = require('./browser.cjs'), ids = process.argv.slice(2);
(async () => {
  const { browser, base, close } = await open();
  for (const id of ids) {
    const p = await browser.newPage({ viewport: { width: 1200, height: 640 }, reducedMotion: 'reduce' }); await p.goto(`${base}/#${id}`); await p.waitForFunction(() => window.cityReady?.ready, null, { timeout: 60000 });
    const cut = await p.evaluate(() => {
      const { scene, edges: [l, r, b, f], THREE, run } = cityReady, v = new THREE.Vector3(), found = {}; run(false); scene.updateMatrixWorld(true);
      scene.traverse((o) => { const q = o.isMesh && !o.isInstancedMesh && o.geometry.attributes.position, ix = o.geometry?.index; if (!q) return;
        for (let i = 0, n = ix ? ix.count : q.count; i < n; i += 3) { let inside = 0, top = -9; for (let k = 0; k < 3; k++) { v.fromBufferAttribute(q, ix ? ix.getX(i + k) : i + k).applyMatrix4(o.matrixWorld); top = Math.max(top, v.y); if (v.x > l && v.x < r && v.z > b && v.z < f) inside++; } if (inside % 3 && top > 0.3) { const at = `x ${Math.round(v.x / 5) * 5}, z ${Math.round(v.z / 5) * 5}`; found[at] = Math.max(found[at] ?? 0, top); } } });
      return Object.entries(found).map(([at, top]) => `  ${at}, up to ${top.toFixed(1)} high`);
    });
    console.log(`${id}: ${cut.length ? `cut at\n${cut.join('\n')}` : 'nothing is cut'}`); await p.close();
  }
  await close();
})().catch((e) => { console.error(e.message); process.exit(1); });
