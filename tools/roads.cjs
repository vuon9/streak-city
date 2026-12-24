// Lists the streets and bridges that end nowhere: npm run roads -- <city>. Every street must join the streets around the 12 months, or run off the edge of the block at both ends; and no end may just stop.
// It looks at what is drawn, from above: every surface in the grey of a street, in squares of a quarter unit. Heights count from the ground, so a street may climb a hill.
const open = require('./browser.cjs');
function find() {
  const { scene, edges: [l, r, b, f], roads, ends, THREE } = cityReady, S = 0.25, W = Math.ceil((r - l) / S), H = Math.ceil((f - b) / S), high = new Float32Array(W * H).fill(-9), v = [0, 1, 2].map(() => new THREE.Vector3()), c = new THREE.Color(), hsl = {}, n = new THREE.Vector3(), e = new THREE.Vector3(); scene.updateMatrixWorld(true);
  const street = new THREE.Color(cityReady.road), grey = (c) => { c.getHSL(hsl, THREE.SRGBColorSpace); return (hsl.s < 0.16 && hsl.l > 0.24 && hsl.l < 0.6) || Math.hypot(c.r - street.r, c.g - street.g, c.b - street.b) < 0.02; };
  scene.traverse((o) => {
    if (!o.isMesh || o.isInstancedMesh || !o.geometry.attributes.position || o.parent?.userData.soft || o.material.map || Array.isArray(o.material)) return; const { position: p, color: q } = o.geometry.attributes, ix = o.geometry.index; if (!q && !grey(c.copy(o.material.color))) return;
    for (let i = 0, m = ix ? ix.count : p.count; i < m; i += 3) {
      const at = (k) => (ix ? ix.getX(i + k) : i + k); if (q && !grey(c.fromBufferAttribute(q, at(0)))) continue; v.forEach((u, k) => { u.fromBufferAttribute(p, at(k)).applyMatrix4(o.matrixWorld); u.y -= cityReady.ground(u.x, u.z); }); n.subVectors(v[1], v[0]).cross(e.subVectors(v[2], v[0])); if (Math.abs(n.y) < 0.87 * n.length() || !n.y) continue;
      const [A, B, C] = v, X = [A.x, B.x, C.x], Z = [A.z, B.z, C.z], d = (B.z - C.z) * (A.x - C.x) + (C.x - B.x) * (A.z - C.z);
      for (let j = Math.max(0, Math.floor((Math.min(...Z) - b) / S)); j <= Math.min(H - 1, (Math.max(...Z) - b) / S); j++) for (let k = Math.max(0, Math.floor((Math.min(...X) - l) / S)); k <= Math.min(W - 1, (Math.max(...X) - l) / S); k++) { const x = l + (k + 0.5) * S, z = b + (j + 0.5) * S, s = ((B.z - C.z) * (x - C.x) + (C.x - B.x) * (z - C.z)) / d, t = ((C.z - A.z) * (x - C.x) + (A.x - C.x) * (z - C.z)) / d; if (s < -0.01 || t < -0.01 || s + t > 1.01) continue; const y = s * A.y + t * B.y + (1 - s - t) * C.y; if (y < 6 && y > -1.19 && !(Math.abs(x) < 24.5 && Math.abs(z) < 17.4 && y > 1)) high[j * W + k] = Math.max(high[j * W + k], y); }
    }
  });
  // two lanes with a gap between them are one road
  const lanes = high.slice(); for (let i = 0; i < W * H; i++) if (high[i] < -8) for (const d of [1, W]) for (const p of [1, 2, 3]) for (const q of [1, 2, 3]) { const a = high[i - p * d], c = high[i + q * d]; if (a > -8 && c > -8 && Math.abs(a - c) < 0.3) lanes[i] = a; } high.set(lanes);
  // areas that hang together: the next square may be a little higher or lower
  const part = new Int32Array(W * H).fill(-1), parts = [], spot = (i) => [l + ((i % W) + 0.5) * S, b + (Math.floor(i / W) + 0.5) * S];
  for (let i = 0; i < W * H; i++) { if (high[i] < -8 || part[i] >= 0) continue; const id = parts.length, cells = [i]; part[i] = id; for (let q = 0; q < cells.length; q++) { const a = cells[q], x = a % W, z = Math.floor(a / W); for (let dz = -3; dz < 4; dz++) for (let dx = -3; dx < 4; dx++) { const g = (z + dz) * W + x + dx; if (x + dx < 0 || x + dx >= W || z + dz < 0 || z + dz >= H || part[g] >= 0 || high[g] < -8 || Math.abs(high[g] - high[a]) > 0.75) continue; part[g] = id; cells.push(g); } } parts.push(cells); }
  const city = part[Math.floor((-0 - b) / S) * W + Math.floor((-22 + 0.9 - l) / S)], out = [], R = 2.6, name = ([x, z]) => `x ${x.toFixed(1)}, z ${z.toFixed(1)}`;
  parts.forEach((cells, id) => {
    const box = cells.map(spot), X = box.map((p) => p[0]), Z = box.map((p) => p[1]), long = Math.hypot(Math.max(...X) - Math.min(...X), Math.max(...Z) - Math.min(...Z)), wide = (cells.length * S * S) / long, usual = cells.map((i) => high[i]).sort((p, q) => p - q)[cells.length >> 1];
    if (id !== city && (long < 5 || wide < 0.6 || wide > (usual > 0.6 && long < 25 ? 2.2 : 3.8) || (usual > 0.6 && long < 10) || (usual > -1 && usual < -0.35))) return;   // a line, a square, a roof, a car or a landing stage
    // an end: a circle around it meets the street on one side only
    const tips = box.filter(([x, z]) => { let runs = 0, n = 0, was = false; const on = []; for (let a = 0; a < 48; a++) on.push([R, R - 0.2].map((R) => { const k = Math.floor((x + R * Math.cos(a * 0.1309) - l) / S), j = Math.floor((z + R * Math.sin(a * 0.1309) - b) / S); return k < 2 || j < 2 || k >= W - 2 || j >= H - 2 ? 'edge' : high[j * W + k] > -8; }).reduce((p, q) => p || q)); if (on.includes('edge')) return false; on.forEach((o, a) => { n += o; if (o && !on[(a + 47) % 48]) runs++; }); return runs === 1 && n < 13; });
    const ends = []; for (const t of tips) { const g = ends.find((g) => g.some((p) => Math.hypot(p[0] - t[0], p[1] - t[1]) < 1.5)); g ? g.push(t) : ends.push([t]); }
    const mid = (g) => [0, 1].map((k) => g.reduce((s, p) => s + p[k], 0) / g.length), sides = box.filter(([x, z]) => x < l + 0.6 || x > r - 0.6 || z < b + 0.6 || z > f - 0.6), off = []; for (const s of sides) if (!off.some((p) => Math.hypot(p[0] - s[0], p[1] - s[1]) < 6)) off.push(s);
    if (id !== city && off.length < 2) return void out.push({ alone: true, text: `a street apart from the others, ${name([Math.min(...X), Math.min(...Z)])} to ${name([Math.max(...X), Math.max(...Z)])}`, box: [Math.min(...X), Math.min(...Z), Math.max(...X), Math.max(...Z)] });
    for (const g of ends) out.push({ at: mid(g), text: `a street stops at ${name(mid(g))}` });
  });
  const near = ([x, z], [a, c], m) => Math.hypot(x - a, z - c) < m, seen = ({ at, box }) => ends.some((e) => (at ? near(at, e, 2) : e[0] >= box[0] - 1 && e[0] <= box[2] + 1 && e[1] >= box[1] - 1 && e[1] <= box[3] + 1)) || (at && roads.some(({ circle: c }) => c && near(at, c, Math.max(c[2], c[3]) + 1.5)));   // looked at by eye, or a turning circle
  return out.filter((o) => !seen(o));
}
module.exports = { find };
if (require.main === module) (async () => {
  const { browser, base, close } = await open();
  for (const id of process.argv.slice(2)) { const p = await browser.newPage({ viewport: { width: 1200, height: 640 }, reducedMotion: 'reduce' }); await p.goto(`${base}/#${id}`); await p.waitForFunction(() => window.cityReady?.ready, null, { timeout: 60000 }); await p.evaluate(() => citySet('time', 'day')); await p.waitForFunction(() => cityReady.ready); const bad = await p.evaluate(find); console.log(`${id}: ${bad.length ? `\n${bad.map((o) => `  ${o.text}`).join('\n')}` : 'every street is joined'}`); await p.close(); }
  await close();
})().catch((e) => { console.error(e.message); process.exit(1); });
