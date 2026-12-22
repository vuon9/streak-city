// Makes the README pictures: npm run picture -- <username> [city] [year] [choices]. They land in pictures/.
// Choices are written like the buttons of the page: colors-month names-off height-low side-left zoom-closer motion-sway. With GITHUB_TOKEN set, GitHub allows more searches a minute.
const fs = require('fs'), path = require('path'), open = require('./browser.cjs'), moving = require('./webp.cjs');
const [user, city = 'tokyo', year = new Date().getFullYear(), ...choices] = process.argv.slice(2), token = process.env.GITHUB_TOKEN;
if (!user) { console.log('Usage: npm run picture -- <username> [city] [year] [choices]'); process.exit(1); }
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
  for (const id of choices) await choose(id);
  for (const time of ['day', 'night']) {
    await choose(`time-${time}`); const { sky, flat } = await p.evaluate(() => cityPictures());
    fs.writeFileSync(path.join(out, `skyline-${time}.webp`), choices.includes('motion-sway') ? await sway() : buffer(sky)); fs.writeFileSync(path.join(out, `flat-${time}.svg`), flat);
  }
  console.log(`${await p.textContent('#title')}: 4 pictures are in pictures/`); await close();
})().catch((e) => { console.error(e.message); process.exit(1); });
