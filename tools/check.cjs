// Opens every city in every way and tries difficult users: npm run check. One city only: npm run check -- hanoi. Only the users: npm run check -- users
const fs = require('fs'), path = require('path'), open = require('./browser.cjs'), out = path.join(__dirname, '..', 'shots'), only = process.argv[2];
const problems = [], shots = [];
(async () => {
  const { browser, base, close } = await open(); fs.mkdirSync(out, { recursive: true });
  const { CITIES } = await import('../app/themes/index.js');
  // api answers like GitHub; no test here talks to the real one
  const visit = async (name, address, api) => {
    const c = await browser.newContext({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' }), p = await c.newPage(), bad = (t) => problems.push(`${name}: ${t}`);
    p.on('pageerror', (e) => bad(e.message)); p.on('console', (m) => { if (m.type() === 'error' && !(api && /status of [45]/.test(m.text()))) bad(m.text()); }); p.on('requestfailed', (r) => bad(`could not load ${r.url()}`));
    await p.route((u) => !u.href.startsWith(base), (r) => { const u = new URL(r.request().url()); if (api && u.host === 'api.github.com') { const a = api(u.searchParams); return r.fulfill({ status: a.status ?? 200, headers: { 'access-control-allow-origin': '*', 'access-control-expose-headers': 'x-ratelimit-reset', ...a.headers }, contentType: 'application/json', body: JSON.stringify(a.body ?? {}) }); } if (/^(data|blob):/.test(u.href)) return r.continue(); bad(`asked another site: ${u.href}`); return r.abort(); });
    await p.goto(base + address); await p.waitForFunction(() => window.cityReady?.ready && !window.cityLoading, null, { timeout: 60000 }); return { p, c, bad };
  };
  const click = async (p, ...ids) => { await p.evaluate((ids) => { for (const i of ids) document.querySelector(`[data-set="${i}"]`).click(); }, ids); await p.waitForFunction(() => cityReady.ready); await p.evaluate(() => { cityReady.run(false); cityReady.draw(); }); };
  const city = async (id) => {
    const { p, c, bad } = await visit(id, `/#${id}`);
    for (const h of ['tall', 'medium', 'low']) { await click(p, `height:${h}`); for (const t of ['day', 'night']) for (const v of ['skyline', 'above']) { await click(p, `time:${t}`, `view:${v}`); const f = `${id}-${v}-${t}-${h}.jpg`; await p.screenshot({ path: path.join(out, f), type: 'jpeg', quality: 80 }); shots.push(f); } }
    const maps = await p.$$eval('.pins a', (all) => all.map((a) => a.href)); if (!maps.length || maps.some((h) => !h.startsWith('https://www.google.com/maps/search/?api=1&query='))) bad('its places have no link to Google Maps');
    await c.close(); console.log(`${id}: 12 pictures, ${maps.length} places`);
  };
  const year = (n, y) => Array.from({ length: n }, (_, i) => ({ sha: `${y}-${i}`, commit: { author: { date: new Date(Date.UTC(y, 0, 1 + (i % 365), 12)).toISOString() } } }));
  const list = (all) => (q) => { const [, a, b] = q.get('q').match(/author-date:(\S+)\.\.(\S+)/), hit = all.filter((c) => c.commit.author.date.slice(0, 10) >= a && c.commit.author.date.slice(0, 10) <= b), page = +q.get('page'); return { body: { total_count: hit.length, items: hit.slice((page - 1) * 100, page * 100) } }; };
  let asked = 0;
  const USERS = [
    ['no commits', '/?user=quiet&year=2026&today=2026-12-22', list([]), /all trees/, 0], ['wrong name', '/?user=nobody-here&year=2026&today=2026-12-22', () => ({ status: 422 }), /no public user/, null],
    ['2,500 commits', '/?user=busy&year=2025&today=2026-12-22', list(year(2500, 2025)), /^$/, 2500], ['3,000 commits in one day', '/?user=agent&year=2025&today=2026-12-22', list(Array.from({ length: 3000 }, (_, i) => ({ sha: 'a' + i, commit: { author: { date: '2025-05-05T12:00:00Z' } } }))), /^$/, 3000],
    ['GitHub limit, then fine', '/?user=limited&year=2025&today=2026-12-22', (q) => (asked++ ? list(year(50, 2025))(q) : { status: 403, headers: { 'x-ratelimit-reset': String(Math.ceil(Date.now() / 1000) + 2) } }), /^$/, 50], ['GitHub is down', '/?user=vuon9&year=2025&today=2026-12-22', () => ({ status: 503 }), /error \(503\)/, null],
    ['January 1', '/?user=early&year=2027&today=2027-01-01', list(year(1, 2027)), /^$/, 1], ['December 30', '/?user=late&year=2026&today=2026-12-30', list(year(364, 2026)), /^$/, 364], ['December 31', '/?user=last&year=2026&today=2026-12-31', list(year(365, 2026)), /^$/, 365], ['leap year', '/?user=leap&year=2024&today=2026-12-22', list([{ sha: 'x', commit: { author: { date: '2024-02-29T12:00:00Z' } } }]), /^$/, 1], ['first GitHub year', '/?user=old&year=2008&today=2026-12-22', list(year(10, 2008)), /^$/, 10],
    ['longest username', `/?user=${'w'.repeat(39)}&year=2026&today=2026-12-22`, list(year(300, 2026)), /^$/, 300],
  ];
  const user = async ([name, address, api, status, total]) => {
    const { p, c, bad } = await visit(name, address, api), said = await p.textContent('#status'); if (!status.test(said)) bad(`the page says "${said}"`);
    const svg = await p.evaluate(() => cityPictures().flat.match(/aria-label="([^"]*)/)[1]); if (total !== null && !svg.startsWith(`${total} commits`)) bad(`counted "${svg}", expected ${total}`);
    const f = `user-${name.replace(/\W+/g, '-').toLowerCase()}.jpg`; await click(p); await p.screenshot({ path: path.join(out, f), type: 'jpeg', quality: 80 }); shots.push(f); await p.setViewportSize({ width: 390, height: 800 }); if ((await p.evaluate(() => document.documentElement.scrollWidth)) > 390) bad('wider than a phone screen'); await c.close(); console.log(`user, ${name}: "${said}"`);
  };
  // hovering names the day, the wheel zooms (also over a button), only the city on the screen moves, and the sidebar can be dragged wider
  const mouse = async () => {
    const { p, c, bad } = await visit('mouse', '/#da-nang'), far = () => p.evaluate(() => cityReady.pose()[2]), wheel = (y, on = '#city canvas') => p.evaluate(([y, on]) => document.querySelector(on).dispatchEvent(new WheelEvent('wheel', { deltaY: y, cancelable: true, bubbles: true })), [y, on]), pause = () => p.waitForTimeout(300);
    await p.click('#t-guide'); await p.waitForSelector('#p-guide img'); await p.click('#t-share'); await p.waitForSelector('.slot img'); const b = await p.locator('#city canvas').boundingBox();
    let named = false; for (const y of [0.45, 0.5, 0.55, 0.6]) { await p.mouse.move(b.x + b.width / 2, b.y + b.height * y); named ||= /commit|not built/.test(await p.textContent('#tip')); } if (!named) bad('hovering a tower shows nothing');
    await wheel(-300); await pause(); if (await far() > 0.7) bad('the wheel does not zoom in'); await wheel(300, '#spin'); await pause(); if (Math.abs(await far() - 1) > 0.02) bad('the wheel does not zoom back out over a button');
    // a double-click brings that place to the middle, zooming keeps it there, Shift and a drag slides the city, and a drag alone turns it
    const middle = () => p.evaluate(() => { const [, t] = cityReady.pose(), c = cityReady.cam; c.updateMatrixWorld(); const v = t.clone().project(c); return Math.hypot(v.x, v.y); }), pose = () => p.evaluate(() => { const [a, t] = cityReady.pose(); return [t.x, t.z, Math.atan2(a.x - t.x, a.z - t.z)]; }), still = async () => { let was; do { was = String(await pose()); await pause(); } while (String(await pose()) !== was); };
    const x = b.x + b.width / 2, y = b.y + b.height * 0.55, drag = async () => { const a = await pose(); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + 60, y, { steps: 4 }); await p.mouse.up(); await still(); const z = await pose(); return [Math.hypot(z[0] - a[0], z[1] - a[1]), Math.abs(z[2] - a[2])]; };
    await p.mouse.dblclick(x - 60, y); await still(); if (await far() > 0.5 || await middle() > 0.01) bad('a double-click does not centre the place'); await wheel(-300); await still(); if (await middle() > 0.01) bad('zooming loses the picked place');
    const [slid, turned] = await drag(); if (slid > 0.01 || turned < 0.1) bad('a drag does not turn the city'); await p.keyboard.down('Shift'); const [moved, spun] = await drag(); await p.keyboard.up('Shift'); if (moved < 0.5 || spun > 0.01 || await middle() > 0.01) bad('Shift and a drag does not slide the city');
    await p.click('#t-city'); await p.evaluate(() => { window.before = cityReady; before.was = before.cam.position.clone(); document.querySelector('[data-set="city:hanoi"]').click(); }); await p.waitForFunction(() => cityReady !== before && cityReady.ready, null, { timeout: 30000 }); await pause(); await wheel(-300); await pause(); if (await p.evaluate(() => before.was.distanceTo(before.cam.position) > 0.01)) bad('the wheel still moves the city that was left');
    const d = await p.locator('#drag').boundingBox(), side = () => p.evaluate(() => document.querySelector('.side').offsetWidth), was = await side(); await p.mouse.move(d.x + 6, 300); await p.mouse.down(); await p.mouse.move(d.x - 144, 300, { steps: 3 }); await p.mouse.up(); if (Math.abs(await side() - was - 150) > 2) bad(`dragging the sidebar from ${was} gives ${await side()}`); await c.close(); console.log('mouse: hover, zoom, centre, turn and sidebar');
  };
  // a first visit opens the nearest city, and a click on the globe changes it
  const globe = async () => {
    const c = await browser.newContext({ viewport: { width: 1280, height: 800 }, timezoneId: 'Asia/Saigon', reducedMotion: 'reduce' }), p = await c.newPage(), bad = (t) => problems.push(`globe: ${t}`), title = (t) => p.waitForFunction((t) => document.title.includes(t) && cityReady.ready, t, { timeout: 20000 }).catch(async () => bad(`expected ${t}, got ${await p.title()}`));
    p.on('pageerror', (e) => bad(e.message)); await p.goto(base); await p.waitForFunction(() => window.cityReady?.ready); await title('Ho Chi Minh City'); await p.click('#earth-open'); await p.waitForTimeout(500); await p.screenshot({ path: path.join(out, 'globe.jpg'), type: 'jpeg', quality: 80 }); shots.push('globe.jpg');
    const b = await p.locator('#globe').boundingBox(); await p.mouse.click(b.x + b.width / 2 - b.height * 0.05, b.y + b.height * 0.457); await title('Bangkok'); await p.waitForFunction(() => !document.getElementById('earth').open, null, { timeout: 20000 }).catch(() => bad('stays open')); await c.close();
  };
  const jobs = [...CITIES.filter((c) => !only || c.id === only).map((c) => () => city(c.id)), ...(!only || only === 'users' ? [mouse, globe, ...USERS.map((u) => () => user(u))] : [])];
  await Promise.all([1, 2, 3].map(async () => { while (jobs.length) { const j = jobs.shift(); await j().catch((e) => problems.push(e.message.split('\n')[0])); } })); await close();
  fs.writeFileSync(path.join(out, 'index.html'), `<!DOCTYPE html><meta charset="utf-8"><title>Streak City check</title><style>body{font:16px system-ui;margin:16px;display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(360px,1fr))}img{width:100%}figure{margin:0}</style>${fs.readdirSync(out).filter((f) => f.endsWith('.jpg')).sort().map((f) => `<figure><a href="${f}"><img loading="lazy" src="${f}"></a><figcaption>${f.replace('.jpg', '')}</figcaption></figure>`).join('')}`);
  console.log(`${shots.length} pictures, see shots/index.html. ${problems.length ? `${problems.length} PROBLEMS:\n- ${problems.join('\n- ')}` : 'No problems.'}`); if (problems.length) process.exit(1);
})().catch((e) => { console.error(e.message); process.exit(1); });
