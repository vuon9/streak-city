// Makes the README pictures: npm run picture -- <username> [city] [year] [choices]. They land in pictures/.
// Choices are written like the buttons under Customise: colors-month names-off height-low. With GITHUB_TOKEN set, GitHub allows more searches a minute.
const fs = require('fs'), path = require('path'), open = require('./browser.cjs');
const [user, city = 'tokyo', year = new Date().getFullYear(), ...choices] = process.argv.slice(2), token = process.env.GITHUB_TOKEN;
if (!user) { console.log('Usage: npm run picture -- <username> [city] [year] [choices]'); process.exit(1); }
(async () => {
  const { browser, base, close } = await open(), out = path.join(__dirname, '..', 'pictures'), p = await browser.newPage({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' }); fs.mkdirSync(out, { recursive: true });
  if (token) await p.route('https://api.github.com/**', (r) => r.continue({ headers: { ...r.request().headers(), authorization: `Bearer ${token}` } }));
  await p.goto(`${base}/?user=${user}&year=${year}#${city}`); await p.waitForFunction(() => window.cityLoading === false && window.cityReady?.ready, null, { timeout: 3600000 });
  if (!(await p.textContent('#title')).startsWith(user)) throw new Error(await p.textContent('#status'));
  const choose = async (id) => { await p.click(`[data-set="${id.replace('-', ':')}"]`, { force: true }); await p.waitForFunction(() => cityReady.ready); };
  await p.click('#t-look'); for (const id of choices) await choose(id);
  for (const time of ['day', 'night']) {
    await choose(`time-${time}`); const { sky, flat } = await p.evaluate(() => cityPictures());
    fs.writeFileSync(path.join(out, `skyline-${time}.webp`), Buffer.from(sky.split(',')[1], 'base64')); fs.writeFileSync(path.join(out, `flat-${time}.svg`), flat);
  }
  console.log(`${await p.textContent('#title')}: 4 pictures are in pictures/`); await close();
})().catch((e) => { console.error(e.message); process.exit(1); });
