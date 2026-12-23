// The snapshot test: npm run snap. Opens every city twice on this computer, as it is in the last online version and as it is now, and compares the two. It fails when parts of a city are gone, when a famous place is hidden in the usual view, and when a city looks different.
//   npm run snap -- hanoi hue        only these cities. Without names: every city, or only the ones whose theme file changed when nothing else in app/ did
//   npm run snap -- --ok hanoi,hue   you looked at these cities on the page of pictures and everything there is meant. Or: --ok all
//   npm run snap -- --base <commit>  compare with another version than origin/main
// The page with the pictures of both versions is shots/snap/index.html. No old pictures are kept, because every graphics card draws a little differently.
const fs = require('fs'), os = require('os'), path = require('path'), { execFileSync } = require('child_process'), open = require('./browser.cjs'), { serve } = require('./serve.cjs');
const top = path.join(__dirname, '..'), out = path.join(top, 'shots', 'snap'), args = process.argv.slice(2), take = (name) => { const i = args.indexOf(name); return i < 0 ? '' : args.splice(i, 2)[1]; }, git = (...a) => execFileSync('git', a, { cwd: top, maxBuffer: 1e9 });
const base = take('--base') || 'origin/main', ok = take('--ok').split(','), only = args;
const LOST = 0.98, OPEN = 0.9, SEEN = 0.0002;                 // what must be left of each colour and of each famous place in the usual view; the part of a picture that may differ

// An empty page with only the city, always of the same made-up year. All cities are built in it one after the other, which is much faster than the whole site each time.
const PAGE = '<!DOCTYPE html><html><head><link rel="stylesheet" href="fonts/fonts.css"><script type="importmap">{"imports":{"three":"./vendor/three.js"}}</script></head><body style="margin:0"><div id="city" style="width:900px;height:760px"></div></body></html>';
// Runs in that page: what there is, what can be seen, and the pictures.
async function look([id, close]) {
  const [{ start }, { sampleYear }, { default: theme }] = await Promise.all(['./city.js', './data.js', `./themes/${id}.js`].map((f) => import(new URL(f, location)))); await document.fonts.load(`60px ${theme.signFont}`, theme.fontSample);
  const old = window.cityReady; await new Promise((done) => { window.cityReady = start(document.getElementById('city'), () => {}, sampleYear(2026), true, theme, { height: 'medium', windows: 'few' }, done); old?.run(false); }); old?.dispose();
  const c = cityReady, { THREE: T, scene, cam } = c, places = (theme.places ?? []).filter((p) => !p.far), canvas = document.querySelector('#city canvas'), W = canvas.clientWidth, H = canvas.clientHeight, pictures = {}, seen = {}, parts = {}; let print = 0;   // print: a number that changes when any corner of any surface moves or gets another colour
  c.run(false); c.setMode('day'); c.trains(12); const shot = () => { c.draw(); return canvas.toDataURL('image/jpeg', 0.85); };
  // How much surface each colour has, lying and upright. A hill keeps both, and an underside nobody sees does not count.
  const part = (what) => (parts[what] ??= { all: 0, at: {} }), add = (p, n, x, z) => { const k = Math.round(x / 4) * 1000 + Math.round(z / 4); p.all += n; p.at[k] = (p.at[k] ?? 0) + n; }, both = new Map(), tone = new T.Color(), [u, v, w, e, f] = Array.from({ length: 5 }, () => new T.Vector3()), M = new T.Matrix4(); scene.updateMatrixWorld(true);
  scene.traverse((o) => {
    const p = o.geometry?.attributes.position, m = [o.material].flat()[0], q = o.geometry?.attributes.color, ix = o.geometry?.index; if (!p) return; if (Object.values(o.geometry.attributes).some((l) => !l.isInstancedBufferAttribute && l.count < p.count)) return;   // a list too short for its corners: this computer still draws the mesh, a real graphics card does not, so all of it counts as gone
    for (const l of [p, o.geometry.attributes.uv, q, o.instanceMatrix, o.instanceColor, { array: o.matrixWorld.elements }]) if (l) for (let i = 0; i < l.array.length; i++) print = (print * 31 + Math.round(l.array[i] * 1e4)) | 0;
    if (!o.isMesh) return o.isSprite || add(part('lamps and signs'), p.count, 0, 0);
    if (o.isInstancedMesh) { const l = part(`copies in #${m.color.getHexString()}`); for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, M); if (M.getMaxScaleOnAxis() > 0.001) add(l, 1, M.elements[12], M.elements[14]); } return; }
    for (let i = 0, n = ix ? ix.count : p.count; i < n; i += 3) {
      const [a, b, d] = [i, i + 1, i + 2].map((k) => (ix ? ix.getX(k) : k)); u.fromBufferAttribute(p, a).applyMatrix4(o.matrixWorld); v.fromBufferAttribute(p, b).applyMatrix4(o.matrixWorld); w.fromBufferAttribute(p, d).applyMatrix4(o.matrixWorld);
      e.subVectors(v, u).cross(f.subVectors(w, u)).multiplyScalar(0.5); if (!m.side && e.y < -0.9 * e.length()) continue; const k = q ? Math.round(q.getX(a) * 255) * 65536 + Math.round(q.getY(a) * 255) * 256 + Math.round(q.getZ(a) * 255) : m.color.getHex(); let l = both.get(k); if (!l) { const name = `surface in #${(q ? tone.fromBufferAttribute(q, a) : m.color).getHexString()}`; both.set(k, (l = [part(`lying ${name}`), part(`upright ${name}`)])); }
      add(l[0], Math.abs(e.y), u.x, u.z); add(l[1], Math.hypot(e.x, e.z), u.x, u.z);
    }
  });
  c.setView('skyline'); pictures['usual view, day'] = shot();
  // How many pixels of each famous place the usual view shows: everything is painted in the number of the place it belongs to.
  if (places.length) {
    const r = (window.painter ??= new T.WebGLRenderer({ preserveDrawingBuffer: true })), mat = new T.MeshBasicMaterial({ side: T.DoubleSide }), off = [], N = places.length, wide = places.map((p) => Math.min(6, ...places.filter((q) => q !== p).map((q) => Math.max(2.5, Math.hypot(p.at[0] - q.at[0], p.at[2] - q.at[2]) / 2))));
    mat.onBeforeCompile = (h) => { h.uniforms.spots = { value: places.map((p, i) => new T.Vector3(p.at[0], p.at[2], wide[i])) }; h.vertexShader = 'varying vec3 at; void main() { vec4 p = vec4(position, 1.);\n#ifdef USE_INSTANCING\n p = instanceMatrix * p;\n#endif\n p = modelMatrix * p; at = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }'; h.fragmentShader = `varying vec3 at; uniform vec3 spots[${N}]; void main() { float n = 0.; if (at.y > 0.2 && (abs(at.x) > 22. || abs(at.z) > 15.)) for (int i = 0; i < ${N}; i++) if (distance(at.xz, spots[i].xy) < spots[i].z) n = float(i + 1); gl_FragColor = vec4(n * 10. / 255., 0., 0., 1.); }`; }; mat.customProgramCacheKey = () => `places ${N}`;
    scene.traverse((o) => { if (o.visible && (o.isSprite || o.isPoints || [o.material].flat()[0]?.transparent)) { o.visible = false; off.push(o); } }); r.setSize(W, H, false); scene.overrideMaterial = mat; r.render(scene, cam); scene.overrideMaterial = null; off.forEach((o) => (o.visible = true));
    const g = r.getContext(), px = new Uint8Array(W * H * 4); g.readPixels(0, 0, W, H, g.RGBA, g.UNSIGNED_BYTE, px); places.forEach((p) => (seen[p.name] = 0)); for (let i = 0; i < px.length; i += 4) { const p = places[Math.round(px[i] / 10) - 1]; if (p) seen[p.name]++; }
  }
  if (close) for (const { name, at: [x, y, z] } of places) { const far = Math.max(14, y * 2.6), a = Math.sign(x) * 0.5; pictures[name] = c.photo([x + Math.sin(a) * far, y * 0.5 + far * 0.35, z + Math.cos(a) * far], [x, y * 0.45, z], 900, 640).toDataURL('image/jpeg', 0.85); }
  c.setMode('night'); pictures['usual view, night'] = shot(); return { parts, seen, pictures, print };
}
// Runs in an empty page: the part of two pictures that differs.
async function differ(pair) {
  const [a, b] = await Promise.all(pair.map(async (src) => { const i = new Image(); i.src = src; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d'); g.drawImage(i, 0, 0); return g.getImageData(0, 0, c.width, c.height).data; }));
  if (a.length !== b.length) return 1; let n = 0; for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 40) n++; return (4 * n) / a.length;
}

(async () => {
  const old = fs.mkdtempSync(path.join(os.tmpdir(), 'streak-')), hash = git('rev-parse', '--short', base).toString().trim(); execFileSync('tar', ['xf', '-', '-C', old], { input: git('archive', base, 'app') });
  const store = path.join(os.tmpdir(), `streak-snap-${hash}`); fs.mkdirSync(store, { recursive: true });
  const files = [git('diff', '--name-only', base, '--', 'app'), git('ls-files', '-o', '--exclude-standard', 'app')].join('').split('\n').filter(Boolean), themes = files.map((f) => f.match(/^app\/themes\/(?!index)(.+)\.js$/)?.[1]);
  const list = (dir) => fs.readdirSync(path.join(dir, 'app', 'themes')).map((f) => f.slice(0, -3)).filter((id) => id !== 'index'), before = list(old), ids = list(top).filter((id) => (only.length ? only.includes(id) : themes.every(Boolean) ? themes.includes(id) : true));
  const gone = only.length ? [] : before.filter((id) => !list(top).includes(id)), rows = [], todo = ids.filter((id) => before.includes(id)); ids.filter((id) => !before.includes(id)).forEach((id) => console.log(`${id}: new, nothing to compare with`));
  console.log(`${todo.length} cities, compared with ${base} (${hash})`); fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
  const { browser, base: now, close } = await open(), server = await serve(0, '127.0.0.1', path.join(old, 'app')), then = `http://127.0.0.1:${server.address().port}`, blank = await browser.newPage();
  const fresh = async (address) => { const p = await (await browser.newContext({ viewport: { width: 900, height: 760 }, reducedMotion: 'reduce' })).newPage(); await p.route(`${address}/snap`, (r) => r.fulfill({ contentType: 'text/html', body: PAGE })); await p.goto(`${address}/snap`); return p; };
  const compare = async (id, was, is) => {
    // the old version of a city is drawn once per commit, and close pictures only where something changed
    const past = async (close) => { const f = path.join(store, `${id}${close ? '-close' : ''}.json`); if (!fs.existsSync(f)) fs.writeFileSync(f, JSON.stringify(await was.evaluate(look, [id, close]))); return JSON.parse(fs.readFileSync(f)); };
    let [a, b] = await Promise.all([past(false), is.evaluate(look, [id, false])]); const same = a.print === b.print && Object.keys(a.pictures).every((k) => a.pictures[k] === b.pictures[k]), lost = [], pairs = []; if (!same) [a, b] = await Promise.all([past(true), is.evaluate(look, [id, true])]);
    for (const [what, { all, at }] of Object.entries(a.parts)) { const left = b.parts[what] ?? { all: 0, at: {} }; if (left.all < all * LOST - 0.05) { const where = Object.keys(at).sort((p, q) => at[q] - (left.at[q] ?? 0) - at[p] + (left.at[p] ?? 0))[0]; lost.push([all - left.all, `${Math.round(100 - (100 * left.all) / all)}% of the ${what} is gone, most of it near x ${Math.round(where / 1000) * 4}, z ${(where - Math.round(where / 1000) * 1000) * 4}`]); } }
    const gone = lost.sort((p, q) => q[0] - p[0]).map((l) => l[1]), hidden = Object.entries(a.seen).filter(([name, n]) => n > 50 && (b.seen[name] ?? 0) < n * OPEN).map(([name, n]) => (name in b.seen ? `${name}: ${Math.round(100 - (100 * b.seen[name]) / n)}% of what the usual view showed is hidden` : `${name} is no longer one of the famous places`));
    for (const name of new Set([...Object.keys(a.pictures), ...Object.keys(b.pictures)])) { const [p, q] = [a.pictures[name], b.pictures[name]]; if (p === q) continue; const part = p && q ? await blank.evaluate(differ, [p, q]) : 1; if (part > SEEN) pairs.push({ name, part, p, q }); }
    const row = { id, says: [...hidden, ...gone.slice(0, 6), ...(gone.length > 6 ? [`and ${gone.length - 6} more colours`] : [])], pairs, meant: ok.includes(id) || ok[0] === 'all' }; rows.push(row);
    pairs.forEach((s, i) => { for (const [k, src] of [['before', s.p], ['now', s.q]]) if (src) fs.writeFileSync(path.join(out, `${id}-${i}-${k}.jpg`), Buffer.from(src.split(',')[1], 'base64')); });
    const bad = row.says.length || pairs.length; console.log(`${id}: ${!bad ? 'the same' : `${pairs.length} pictures differ${row.meant ? ', meant' : ''}`}${row.says.map((s) => `\n  ${s}`).join('')}`);
  };
  const wrong = (id) => (e) => { const says = [e.message.split('\n')[0]]; rows.push({ id, says, pairs: [] }); console.log(`${id}: ${says[0]}`); };
  await Promise.all([1, 2].map(async () => { while (todo.length) { const pages = await Promise.all([fresh(then), fresh(now)]); for (const id of todo.splice(0, 5)) await compare(id, ...pages).catch(wrong(id)); await Promise.all(pages.map((p) => p.context().close())); } }));   // new pages after five cities, or the browser runs out of memory
  await close(); server.close(); fs.rmSync(old, { recursive: true }); gone.forEach((id) => { rows.push({ id, says: ['this city is gone'], pairs: [], meant: ok.includes(id) }); console.log(`${id}: this city is gone`); });
  const changed = rows.filter((r) => r.says.length || r.pairs.length).sort((a, b) => b.says.length - a.says.length || a.id.localeCompare(b.id)), bad = changed.filter((r) => !r.meant), esc = (s) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`), pic = (id, i, k, src) => (src ? `<a href="${id}-${i}-${k}.jpg"><img loading="lazy" src="${id}-${i}-${k}.jpg" alt="${k}"></a>` : '<i>none</i>');
  fs.writeFileSync(path.join(out, 'index.html'), `<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Streak City snapshots</title><style>body{font:16px system-ui;margin:24px;max-width:1400px}figure{margin:0 0 20px;display:grid;grid-template-columns:1fr 1fr;gap:8px}img{width:100%;display:block}figcaption{grid-column:1/-1;font-weight:600}li{color:#b3261e}h2{margin-top:40px}</style><h1>Left: ${esc(base)} (${hash}). Right: now</h1><p>${rows.length} cities compared, ${changed.length} differ.</p>${changed.map((r) => `<h2 id="${r.id}">${r.id}${r.meant ? ' (meant)' : ''}</h2><ul>${r.says.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>${r.pairs.map((s, i) => `<figure><figcaption>${esc(s.name)}, ${(100 * s.part).toFixed(1)}% differs</figcaption>${pic(r.id, i, 'before', s.p)}${pic(r.id, i, 'now', s.q)}</figure>`).join('')}`).join('')}`);
  console.log(`${rows.length - changed.length} cities are the same, ${changed.length - bad.length} differ as meant, ${bad.length} differ${bad.length ? `: ${bad.map((r) => r.id).join(', ')}.\nLook at shots/snap/index.html. If all of it is meant: npm run snap -- --ok ${bad.map((r) => r.id).join(',')}` : '. No problems.'}`); if (bad.length) process.exit(1);
})().catch((e) => { console.error(e.message); process.exit(1); });
