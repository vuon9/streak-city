// Makes the README pictures: npm run picture -- <username> [city] [year] [choices]. They land in pictures/.
// Choices are written like the buttons of the page: colors-month names-off height-low side-left zoom-closer motion-live. With GITHUB_TOKEN set, GitHub allows more searches a minute.
const fs = require('fs'), path = require('path'), open = require('./browser.cjs'), moving = require('./webp.cjs');
const [user, city = 'tokyo', year = new Date().getFullYear(), ...choices] = process.argv.slice(2), token = process.env.GITHUB_TOKEN;
if (!user) { console.log('Usage: npm run picture -- <username> [city] [year] [choices]'); process.exit(1); }
// Runs in the page: pictures `first` to `end` of the living city, cut down to what changed since the square was last drawn.
function changes([first, end]) {
  const N = 16, FAR = 14;                                     // FAR: how much one dot has to change, of 255
  return cityLive(first, end).map((c) => {
    const { width: w, height: h } = c, g = c.getContext('2d'), now = g.getImageData(0, 0, w, h).data; g.resetTransform(); if (!window.shown) { window.shown = now; return { url: c.toDataURL('image/webp', 0.7) }; }
    let l = w, t = h, r = 0, b = 0;
    for (let y = 0; y < h; y += N) for (let x = 0; x < w; x += N) {
      const right = Math.min(w, x + N), low = Math.min(h, y + N); let differs = false;
      for (let j = y; j < low && !differs; j++) for (let i = (j * w + x) * 4; i < (j * w + right) * 4; i++) if (Math.abs(now[i] - shown[i]) > FAR) { differs = true; break; }
      if (!differs) { g.clearRect(x, y, N, N); continue; }
      for (let j = y; j < low; j++) shown.set(now.subarray((j * w + x) * 4, (j * w + right) * 4), (j * w + x) * 4);
      l = Math.min(l, x); t = Math.min(t, y); r = Math.max(r, right); b = Math.max(b, low);
    }
    if (!r) [l, t, r, b] = [0, 0, N, N];
    const part = document.createElement('canvas'); part.width = r - l; part.height = b - t; part.getContext('2d').drawImage(c, -l, -t); return { url: part.toDataURL('image/webp', 0.7), x: l, y: t, w: r - l, h: b - t };
  });
}
(async () => {
  const { browser, base, close } = await open(), out = path.join(__dirname, '..', 'pictures'), p = await browser.newPage({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' }); fs.mkdirSync(out, { recursive: true });
  if (token) await p.route('https://api.github.com/**', (r) => r.continue({ headers: { ...r.request().headers(), authorization: `Bearer ${token}` } }));
  await p.goto(`${base}/?user=${user}&year=${year}#${city}`); await p.waitForFunction(() => window.cityLoading === false && window.cityReady?.ready, null, { timeout: 3600000 });
  if (!(await p.textContent('#title')).startsWith(user)) throw new Error(await p.textContent('#status'));
  const choose = async (id) => { await p.evaluate((c) => citySet(...c), id.split('-')); await p.waitForFunction(() => cityReady.ready); }, buffer = (url) => Buffer.from(url.split(',')[1], 'base64');
  const sway = async () => {
    await p.evaluate(() => cityReady.run(false)); const there = []; for (let k = 0; k <= 40; k++) there.push(buffer(await p.evaluate((k) => citySway(k), k)));
    return moving([...there, ...there.slice(1, -1).reverse()], 1000, 429, 120);
  };
  // Each picture of the living city holds only the squares of 16 x 16 dots that look different, so the file stays small.
  const live = async () => {
    await p.evaluate(() => { cityReady.run(false); window.shown = null; }); const { count, ms } = await p.evaluate(() => ({ ...cityLive })), all = [];
    for (let k = 0; k < count; k += 10) all.push(...await p.evaluate(changes, [k, k + 10]));
    return moving(all.map(({ url, ...part }, k) => (k ? { ...part, data: buffer(url) } : buffer(url))), 1000, 429, ms);
  };
  for (const id of choices) await choose(id);
  for (const time of ['day', 'night']) {
    await choose(`time-${time}`); const { sky, flat } = await p.evaluate(() => cityPictures());
    fs.writeFileSync(path.join(out, `skyline-${time}.webp`), choices.includes('motion-sway') ? await sway() : choices.includes('motion-live') ? await live() : buffer(sky)); fs.writeFileSync(path.join(out, `flat-${time}.svg`), flat);
  }
  console.log(`${await p.textContent('#title')}: 4 pictures are in pictures/`); await close();
})().catch((e) => { console.error(e.message); process.exit(1); });
