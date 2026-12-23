// The pictures of an About page on one sheet, shots/<id>-places.jpg: npm run about -- <id>. A city without app/about/<id>.js gets every pin from 4 directions, with the `shot` to copy above each picture.
const open = require('./browser.cjs'), fs = require('fs'), path = require('path'), root = path.join(__dirname, '..'), id = process.argv[2];
(async () => {
  const { places } = (await import(path.join(root, `app/themes/${id}.js`))).default, page = path.join(root, `app/about/${id}.js`), about = fs.existsSync(page) && (await import(page)).default;
  const tries = places.flatMap(({ name, at: [x, y, z], far }) => (far ? [[name, { t: [0, 10, -10], r: 58, up: 7, turn: Math.round(Math.atan2(-x, -z) * 180 / Math.PI) }, true]] : [-50, -20, 20, 50].map((turn) => [name, { t: [x, +(y * 0.45).toFixed(1), z], r: Math.round(Math.max(15, y * 2.7)), up: 16, turn }])));
  const jobs = about ? about.places.map((q) => [q.of ?? q.name, q.shot, q.wide || q.full]) : tries, { browser, base, close } = await open();
  const p = await browser.newPage({ viewport: { width: 900, height: 600 }, reducedMotion: 'reduce' }); await p.goto(`${base}/#${id}`); await p.waitForFunction(() => window.cityReady?.ready, null, { timeout: 90000 });
  const url = await p.evaluate((jobs) => {
    const W = 420, H = 299, R = Math.PI / 180, c = document.createElement('canvas'), g = c.getContext('2d'); c.width = W * 4; c.height = Math.ceil(jobs.length / 4) * (H + 20); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = '#000'; g.font = '11px sans-serif';
    jobs.forEach(([name, { t, r, up, turn }, wide], i) => { const f = r * Math.cos(up * R), x = i % 4 * W, y = Math.floor(i / 4) * (H + 20); g.drawImage(window.cityReady.photo([t[0] + f * Math.sin(turn * R), t[1] + r * Math.sin(up * R), t[2] + f * Math.cos(turn * R)], t, W, wide ? 143 : H), x, y + 18); g.fillText(`${name}  { t: [${t.join(', ')}], r: ${r}, up: ${up}, turn: ${turn} }`, x + 4, y + 13, W - 8); });
    return c.toDataURL('image/jpeg', 0.85);
  }, jobs);
  fs.mkdirSync(path.join(root, 'shots'), { recursive: true }); fs.writeFileSync(path.join(root, 'shots', `${id}-places.jpg`), Buffer.from(url.split(',')[1], 'base64')); await browser.close(); await close(); console.log(`shots/${id}-places.jpg: ${jobs.length} pictures`);
})();
