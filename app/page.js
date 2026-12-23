// The page: the chosen person, city and look, the 3D city, the facts of the year, the camera and the README setup.
import { sampleYear, yearFrom, today, MONTHS, MODELS, modelFor } from './data.js';
import { cachedCommits, isLogin } from './github.js';
import { GITHUB, PILL, REPO, madeBy, skylineSVG } from './skyline.js';
import { AREAS, CITIES, loadTheme } from './themes/index.js';
export const $ = (id) => document.getElementById(id), number = (n) => n.toLocaleString('en-US'), date = (d) => `${MONTHS[d.m]} ${d.d}`, commits = (n) => `${number(n)} ${n === 1 ? 'commit' : 'commits'}`, days = (n) => `${number(n)} ${n === 1 ? 'day' : 'days'}`;
const root = document.documentElement, ask = new URLSearchParams(location.search), thisYear = +today().slice(0, 4), FIRST = 2008;   // GitHub opened in 2008
export const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const login = isLogin(ask.get('user') ?? '') ? ask.get('user') : '';
// The address keeps the choice: ?user=vuon9&year=2026#hanoi
export const S = { who: '', yearNo: Math.min(thisYear, Math.max(FIRST, +ask.get('year') || thisYear)), year: sampleYear(thisYear - 1), theme: null, city: null, now: {} };
const SET = { height: ['Tower height', { tall: 'Tall', medium: 'Medium', low: 'Low' }, 'medium'], windows: ['Windows', { few: 'Few', bands: 'Bands', dots: 'Dots' }, 'few'], streaks: ['Streaks', { merged: 'Merged', separate: 'Separate' }, 'merged'], time: ['Time', { day: 'Day', night: 'Night' }, document.documentElement.classList.contains('night') ? 'night' : 'day'], view: ['View', { skyline: 'Skyline', above: 'Above' }, 'skyline'], colors: ['Colours', { original: 'Original', month: 'By month' }, 'original'], names: ['Month names', { street: 'Street', faded: 'Faded', signs: 'Signs', off: 'Off' }, 'street'], side: ['Side', { front: 'Front', left: 'Left', right: 'Right', back: 'Back' }, 'front'], zoom: ['Zoom', { whole: 'Whole block', closer: 'Closer' }, 'whole'], motion: ['Movement', { still: 'Still', live: 'Living city', sway: 'Gentle sway' }, 'still'] };
const TURN = { front: 0, left: -60, right: 45, back: 180 };   // where the README picture is taken from, in degrees around the city
for (const [id, [, , v]] of Object.entries(SET)) S.now[id] = v;
let hooks = {}, engine, wish, turn = 0;

/* ---------- buttons ---------- */
const ICON = { coffee: '<path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h1.500a2.500 2.500 0 0 1 0 5H17M8 3v2.500M12.500 3v2.500"/>', grow: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>', shrink: '<path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"/>', day: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M18.700 5.300l-1.400 1.400M6.700 17.300l-1.400 1.400"/>', night: '<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z"/>', globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>', check: '<path d="M5 13l4 4L19 7"/>', in: '<path d="M12 5v14M5 12h14"/>', out: '<path d="M5 12h14"/>', bolt: '<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>', fly: '<path d="M2.500 9c4 0 6.500 2 9.500 6.500 3-4.500 5.500-6.500 9.500-6.500"/>', down: '<path d="M12 4v15M6 13l6 6 6-6"/>', up: '<path d="M12 20V5M6 11l6-6 6 6"/>', off: '<path d="M14 4h5v16h-5M3 12h11M10 8l4 4-4 4"/>', car: '<path d="M3 16v-4l2.500-1L8 7h7l3 4 3 1.500V16h-2M15 16H9M5 16H3"/><circle cx="7" cy="16.500" r="2"/><circle cx="17" cy="16.500" r="2"/>', bus: '<rect x="4" y="4" width="16" height="14" rx="2"/><path d="M4 12h16M7.500 18v2M16.500 18v2M7.500 15h.01M16.500 15h.01"/>', scooter: '<circle cx="6" cy="17" r="2.500"/><circle cx="18" cy="17" r="2.500"/><path d="M8.500 17h5l2.500-5L14.500 6H12M4 12h6l2 5M16 12l2 2.500"/>', bicycle: '<circle cx="6" cy="16" r="3.500"/><circle cx="18" cy="16" r="3.500"/><path d="M6 16l3.500-7h6L18 16M9.500 9l3 7H6M12.500 16l3-7L14.500 6H17M8 9h3"/>', cart: '<path d="M8 15V7h9l3 5v3M8 11h12M10.500 17.500h5M4 9l2 6"/><circle cx="7" cy="17.500" r="2.500"/><circle cx="18" cy="17.500" r="2.500"/>', train: '<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 10h14M8.500 13.500h.01M15.500 13.500h.01M8 17l-2 4M16 17l2 4"/>', boat: '<path d="M3 15h18l-3 5H6zM12 15V3l6 9h-6M9 12V7"/>', person: '<circle cx="12" cy="4.800" r="2.600"/><path d="M8 21v-6.500L6.500 14v-2.500A2.500 2.500 0 0 1 9 9h6a2.500 2.500 0 0 1 2.500 2.500V14L16 14.500V21M12 15.500V21"/>', share: '<path d="M12 15V4M8 7.500L12 3.500l4 4M5 12v7h14v-7"/>' };
export const icon = (k) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;
const event = (id) => `city_${id.replaceAll('-', '_')}`;   // the name Google Analytics counts a picked city under
export const choice = (id) => `<fieldset class="choice"><legend>${SET[id][0]}</legend><div>${Object.entries(SET[id][1]).map(([k, t]) => `<button type="button" data-set="${id}:${k}" aria-pressed="${S.now[id] === k}">${id === 'time' ? icon(k) : ''}${t}</button>`).join('')}</div></fieldset>`;
addEventListener('click', (e) => { const z = e.target.closest('[data-zoom]'); if (z) S.city.zoomBy(+z.dataset.zoom); const b = e.target.closest('[data-set]'); if (b) set(...b.dataset.set.split(':')); if (e.target.closest('[data-globe]')) openGlobe(); });
const press = () => { for (const b of document.querySelectorAll('[data-set]')) { const [id, v] = b.dataset.set.split(':'); b.setAttribute('aria-pressed', S.now[id] === v); } };
export async function set(id, v) {
  if (id === 'city') { wish = v; await useCity(v); if (wish !== v) return; localStorage.setItem('streak:city', v); history.replaceState(null, '', location.search + '#' + v); }
  S.now[id] = v; press(); paint();
  if (['streaks', 'city', 'height', 'windows'].includes(id)) build(id === 'city'); else S.city[{ time: 'setMode', view: 'setView', colors: 'setColors', names: 'setNames' }[id]]?.(v);
  hooks.changed?.(id);
}
function paint() { root.classList.toggle('night', S.now.time === 'night'); const c = S.theme.look[S.now.time]; for (const [k, v] of [['--sky', 'top'], ['--haze', 'low'], ['--ground', 'water']]) root.style.setProperty(k, c[v]); }

/* ---------- the globe ---------- */
let earth;
async function openGlobe() {
  if (!$('earth')) {
    document.body.insertAdjacentHTML('beforeend', `<dialog id="earth" aria-labelledby="earth-title"><header><h2 id="earth-title">Pick a city</h2><button id="earth-close">Close</button></header><canvas id="globe" aria-hidden="true"></canvas><div id="cities" role="group" aria-label="City">${CITIES.map((c) => `<button data-city="${c.id}" data-track="${event(c.id)}" id="city-${c.id}">${c.city}</button>`).join('')}</div></dialog>`);
    $('earth-close').onclick = () => $('earth').close(); $('earth').onclose = () => S.city.run(true);
    const go = async (id) => { (await earth).go(id); await set('city', id); setTimeout(() => $('earth').close(), 350); };
    $('cities').onclick = (e) => e.target.dataset.city && go(e.target.dataset.city); $('cities').onpointerover = async (e) => (await earth)?.point(e.target.dataset.city ?? '');
    $('earth').showModal(); earth = import('./globe.js').then((m) => m.globe($('globe'), CITIES, go));
  } else $('earth').showModal();
  for (const b of $('cities').children) b.setAttribute('aria-pressed', b.dataset.city === S.now.city);
  const e = await earth; e.size(); e.go(S.now.city, true); S.city.run(false);
}

/* ---------- the city ---------- */
async function useCity(id) { S.theme = await loadTheme(id); S.now.city = id; try { await Promise.race([document.fonts.load(`60px ${S.theme.signFont}`, S.theme.fontSample), new Promise((r) => setTimeout(r, 3000))]); } catch {} }
export const told = (s) => (s.n === null ? `${date(s.from)}: not built yet` : s.len > 1 ? `${date(s.from)} to ${s.to.d}: ${s.n ? `${s.len}-day streak, ${commits(s.n)}` : `${s.len} days without commits, one park`}` : `${date(s.from)}: ${commits(s.n)}`);
// The city that leaves stays as a picture over the new one, until that is ready, and then fades.
function leave(city, host) {
  city.draw(); const from = host.querySelector('canvas'), was = document.createElement('canvas'); was.className = 'was'; was.width = from.width; was.height = from.height; was.getContext('2d').drawImage(from, 0, 0); host.append(was);
  return () => { was.animate([{}, { opacity: 0, transform: 'scale(1.05)' }], { duration: 600, easing: 'ease-out' }).onfinish = () => was.remove(); };
}
const living = [];                                          // every city that is not disposed of yet, oldest first; a third one can be ready before the second
function build(grows) {
  const old = S.city, host = $('city'); old?.run(false); for (const c of host.querySelectorAll('.was')) c.remove(); const gone = grows && old?.ready && !still && leave(old, host); paint();
  if (!$('tip')) host.insertAdjacentHTML('afterend', '<div id="tip" hidden></div>'); const tip = $('tip'); tip.hidden = true;
  const pick = (s, x, y) => { tip.hidden = !s; hooks.over?.(s); if (!s) return; tip.textContent = told(s); const half = tip.offsetWidth / 2 + 8; tip.style.left = host.offsetLeft + Math.min(Math.max(x, half), host.clientWidth - half) + 'px'; tip.style.top = host.offsetTop + Math.max(y, 60) + 'px'; };
  const pose = old?.pose(), spot = old?.street.foot?.spot(); const city = S.city = window.cityReady = engine.start(host, pick, S.year, S.now.streaks === 'merged', S.theme, S.now, () => { while (living[0] !== city) living.shift().dispose(); root.classList.add('live'); if (grows) S.city.rise(); if (gone) gone(); hooks.ready?.(); }); living.push(city);
  S.city.setMode(S.now.time); S.city.setColors(S.now.colors); S.city.setNames(S.now.names); S.city.setView(S.now.view); if (pose) S.city.setPose(pose);
  hooks.built?.(spot);
}
export async function open(h) {
  hooks = h; const code = import('./city.js'), wanted = /^#[a-z-]+$/.test(location.hash) ? location.hash.slice(1) : localStorage.getItem('streak:city') ?? (await import('./zones.js')).cityNearby(CITIES) ?? 'tokyo';
  await useCity(wanted).catch(() => useCity('tokyo')); engine = await code; if ($('who')) form(); build(true); if (login) show(login, S.yearNo);
}

/* ---------- the person ---------- */
function form() {
  $('who').innerHTML = `<div><input id="login" name="user" aria-label="GitHub username" placeholder="GitHub username" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="39" required value="${login}"><select id="year" name="year" aria-label="Year">${Array.from({ length: thisYear - FIRST + 1 }, (_, i) => `<option>${thisYear - i}</option>`).join('')}</select><button id="go" data-track="build_city">Build</button></div><p id="status" role="status"></p>`;
  $('year').value = S.yearNo; $('who').onsubmit = (e) => { e.preventDefault(); const name = $('login').value.trim().replace(/^@/, ''), y = +$('year').value; if (!isLogin(name)) { $('status').textContent = 'That is not a GitHub username.'; return; } history.replaceState(null, '', `?user=${name}&year=${y}#${S.now.city}`); show(name, y); };
}
async function show(name, y) {
  const mine = ++turn, stop = () => mine !== turn, say = (t) => { if (!stop()) for (const el of document.querySelectorAll('#status,.said')) el.textContent = t; }; window.cityLoading = true; say(`Reading ${name}'s commits from GitHub...`);
  try {
    const got = await cachedCommits(name, y, (p) => say(p.wait ? `GitHub allows 10 searches a minute. Going on in ${p.wait} seconds.` : `Read ${number(p.read)} of ${number(p.total)} commits.`), stop); if (stop()) return;
    Object.assign(S, { who: name, yearNo: y, year: yearFrom(got.counts, y) }); profile = null; sent = false; build(true); say(Object.keys(got.counts).length ? '' : `No public commits found for ${name} in ${y}, so the city is all trees.`); hooks.changed?.('user');
  } catch (e) { say(e.message); }
  if (!stop()) window.cityLoading = false;
}
export function facts() {                                    // what the year looked like
  const past = S.year.filter((d) => d.n !== null), best = past.reduce((a, d) => (d.n > a.n ? d : a)), months = MONTHS.map((_, m) => past.filter((d) => d.m === m).reduce((a, d) => a + d.n, 0)); let run = [], long = [];
  for (const d of past) { run = d.n ? [...run, d] : []; if (run.length > long.length) long = run; }
  return { total: past.reduce((a, d) => a + d.n, 0), active: past.filter((d) => d.n).length, quiet: past.filter((d) => !d.n).length, best, long, months, top: months.indexOf(Math.max(...months)) };
}
export const siteOf = (d) => S.city.sites.find((s) => s.from.iso <= d.iso && s.to.iso >= d.iso);

/* ---------- pictures ---------- */
const from = (tilt, w) => [((TURN[S.now.side] + tilt) * Math.PI) / 180, S.now.zoom === 'closer', w, Math.round(w * 3 / 7)];
const shot = (tilt = 0, w = 1680) => titled(S.city.capture(...from(tilt, w)), w);   // the 3D picture for the README; tilt: a few degrees more, for the sway
function titled(c, w) {
  const g = c.getContext('2d'), small = (px) => `700 ${px}px "Zen Kaku Gothic New",sans-serif`, [ink, pill] = PILL[S.now.time]; g.scale(w / 1680, w / 1680); g.fillStyle = ink;
  g.font = '68px "Dela Gothic One",sans-serif'; g.fillText(S.theme.city, 48, 96); g.font = small(30); g.fillText(madeBy(facts().total, S.who, S.year[0].iso.slice(0, 4)), 50, 142);
  g.font = small(28); g.fillStyle = pill; g.beginPath(); g.roundRect(48, 612, g.measureText(REPO).width + 88, 64, 32); g.fill(); g.fillStyle = ink; g.fillText(REPO, 112, 654); g.translate(70, 628); g.scale(2, 2); g.fill(new Path2D(GITHUB)); return c;   // the badge
}
export const picture = () => shot().toDataURL('image/webp', 0.9);
const tilt = (k) => -4 * Math.cos((Math.PI * k) / 40);      // the sway is 80 pictures, 4 degrees to each side; the way back uses the pictures of the way there, 40 to 0
window.citySet = (id, v) => { if (!SET[id]?.[1][v]) throw new Error(`There is no choice ${id}-${v}`); return set(id, v); };   // for tools/picture.cjs, like the two below
// The living city: the camera stands still and only the city moves. The last pictures fade into the ones before the first, so the film starts again without a jump.
const LIVE = { count: 80, fade: 10, ms: 100 };
function live(first, end, w = 1000) {
  const at = (k) => 20 + (k * LIVE.ms) / 1000, late = (k) => k - (LIVE.count - LIVE.fade), ks = Array.from({ length: end - first }, (_, i) => first + i);
  const all = S.city.film(...from(0, w), ks.flatMap((k) => (late(k) > 0 ? [at(k), at(k - LIVE.count)] : [at(k)])));
  return ks.map((k) => { const c = all.shift(), g = c.getContext('2d'); if (late(k) > 0) { g.globalAlpha = late(k) / LIVE.fade; g.drawImage(all.shift(), 0, 0); g.globalAlpha = 1; } return titled(c, w); });
}
window.cityLive = Object.assign(live, LIVE);
window.citySway = (k) => shot(tilt(k), 1000).toDataURL('image/webp', 0.7);
window.cityPictures = () => ({ sky: picture(), flat: skylineSVG(S.year, S.now.time, S.who, S.theme, S.now.colors, S.now.names) });
const asImage = (svg) => 'data:image/svg+xml,' + encodeURIComponent(svg);
export const flat = (theme = S.theme) => asImage(skylineSVG(S.year, S.now.time, S.who, theme, S.now.colors, S.now.names));
const land = new Intl.DisplayNames('en', { type: 'region' }), plain = (t) => t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
// The same year in every city; click one to move there. A card loads its city only when it is seen. The cards stay, and a picture is drawn again only when it would look different.
const sets = new Map();
export function postcards(el, words = '') {
  const now = [S.year, S.now.time, S.now.colors], was = sets.get(el); if (was && now.every((v, i) => v === was.now[i])) return;
  was?.seen.disconnect(); const seen = new IntersectionObserver((all) => all.filter((e) => e.isIntersecting).forEach(async ({ target }) => {
    seen.unobserve(target); const theme = await loadTheme(target.dataset.set.slice(5)), svg = skylineSVG(S.year, S.now.time, '', theme, S.now.colors, 'off').replace(/<g class="[tw]".*?<\/g>/g, '')
      .replace('viewBox="0 0 840 300" width="840" height="300"', 'viewBox="20 -110 800 390" width="800" height="390"').replace('<rect width="840" height="300" rx="12"/>', '<path d="M0-110h840v410H0z"/>').replace('d="M0 0h840v300H0z"', 'd="M0-110h840v410H0z"');   // more sky, for the name of the city
    target.firstChild.src = asImage(svg); target.lastChild.style.color = theme.flat.look[S.now.time].ink;
  }), { root: el.parentElement, rootMargin: '300px' }); sets.set(el, { now, seen });
  if (!el.firstChild) el.innerHTML = AREAS.map((area) => { const all = CITIES.filter((c) => c.area === area); return all.length ? `<section><h3>${area}</h3><div class="cards">${all.map((c) => `<button class="card" data-set="city:${c.id}" data-track="${event(c.id)}" data-find="${plain(`${c.city} ${land.of(c.country)} ${area}`)}" aria-pressed="${S.now.city === c.id}"><img alt="" width="800" height="390"><span>${c.city}</span></button>`).join('')}</div></section>` : ''; }).join('');
  for (const c of el.querySelectorAll('.card')) seen.observe(c); find(el, words);
}
export function find(el, words) {                            // keeps the cards whose city, country or part of the world has the words
  for (const c of el.querySelectorAll('.card')) c.hidden = !c.dataset.find.includes(plain(words.trim())); for (const s of el.children) s.hidden = !s.querySelector('.card:not([hidden])'); $('none').hidden = [...el.children].some((s) => !s.hidden);
}
export const guideTo = (park) => `<div class="scroll"><div><img src="${engine.lineup(document.createElement('canvas'), S.now.time, S.now.colors, S.theme, S.now, park)}" alt="The ${park ? 'park' : 'tower'} models side by side"><ul class="names${park ? ' four' : ''}">${legend(park)}</ul></div></div>`;
const legend = (park) => MODELS.filter((m) => !m.park === !park).map((m) => { const next = MODELS.slice(MODELS.indexOf(m) + 1).find((q) => q.min); return `<li><b>${m.id === 'tree' ? S.theme.quiet : S.theme.modelNames[m.id] ?? m.name}</b>${m.min === undefined ? '2+ quiet days' : m.min === 0 ? 'No commits' : !next ? `${m.min} or more` : next.min - 1 === m.min ? commits(m.min) : `${m.min} to ${next.min - 1}`}</li>`; }).join('') + (park ? '' : '<li><b>Streak</b>3+ busy days</li>');

/* ---------- the camera: a shot is where it looks (t), how far away (r), how steep (up) and from which side (turn) ---------- */
export const closeTo = (s) => ({ t: [s.x, s.y + Math.max(0.6, s.h * 0.55), s.z], r: Math.max(9, s.h * 2.3 + s.w) * Math.max(1, 1.1 / S.city.cam.aspect), up: 1.08, turn: s.x > 0 ? -0.45 : 0.45 });
export function here() { const [p, t] = S.city.pose(), v = p.sub(t), r = v.length(); return { t: t.toArray(), r, up: Math.acos(v.y / r), turn: Math.atan2(v.x, v.z) }; }
function aim({ t, r, up, turn }) { const [, , zoom] = S.city.pose(), v = S.city.cam.position.clone().setFromSphericalCoords(r, up, turn), g = v.clone().set(...t); S.city.setPose([v.add(g), g, zoom, false]); }
let flight = 0;
export function fly(to, ms) {
  cancelAnimationFrame(flight); const from = here(), t0 = performance.now(), m = (x, y, k) => x + (y - x) * k; if (still) return aim(to);
  const step = (now) => { const q = Math.min(1, Math.max(0, (now - t0) / ms)), k = q * q * (3 - 2 * q); aim({ t: from.t.map((x, i) => m(x, to.t[i], k)), r: Math.exp(m(Math.log(from.r), Math.log(to.r), k)), up: m(from.up, to.up, k), turn: m(from.turn, to.turn, k) }); if (q < 1) flight = requestAnimationFrame(step); }; flight = requestAnimationFrame(step);
}

/* ---------- the README ---------- */
let profile = null, kind = 'skyline', sent = false, timer = 0;
const get = (path) => fetch(`https://api.github.com/${path}`).then((r) => (r.ok ? r.json() : r.status === 404 ? null : Promise.reject(r.status)));
async function person() {                                    // the public profile and whether its README repository exists; asked once per name
  if (profile?.name === S.who) return profile; const name = S.who; if (!name) return { name };
  const [user, repo] = await Promise.allSettled([get(`users/${name}`), get(`repos/${name}/${name}`)]); const p = { name, user: user.value, repo: repo.status === 'fulfilled' ? (repo.value ? repo.value.default_branch : false) : undefined }; if (name === S.who) profile = p; return p;
}
const esc = (t) => t.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt()};`);
function workflow() {
  const name = S.who || 'your-username', own = S.yearNo !== thisYear, choices = Object.keys(SET).filter((id) => !['time', 'view', ...(kind === 'flat' ? ['side', 'zoom', 'motion'] : [])].includes(id) && S.now[id] !== SET[id][2]).map((id) => `${id}-${S.now[id]}`).join(' '), minute = 5 + [...name].reduce((a, c) => a + c.charCodeAt(0), 0) % 50;   // not at the full hour, when GitHub is busy
  return `name: Streak City\non:\n  schedule:\n    - cron: '${minute} 0 * * *'\n  workflow_dispatch:\n  push:\n    paths: [.github/workflows/streak-city.yml]\npermissions:\n  contents: write\njobs:\n  draw:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: ${REPO}@main\n        with:\n          city: ${S.now.city}\n          picture: ${kind}${own ? `\n          year: ${S.yearNo}` : ''}${choices ? `\n          choices: ${choices}` : ''}\n`;
}
// Fills every .profile (how the GitHub profile will look) and .setup (how to get there) on the page.
export async function readme() {
  const p = await person(), name = p.name || 'your-username'; if (p.name !== S.who) return;
  for (const el of document.querySelectorAll('.setup')) setup(el, p, name);
  for (const el of document.querySelectorAll('.profile')) {
    if (!el.firstChild) el.innerHTML = '<aside><span class="face"></span><b></b><i></i><p></p></aside><div class="paper"><small></small><div class="slot"></div><div class="lines"><s></s><s></s><s></s></div></div>';
    const q = (s) => el.querySelector(s); q('.face').innerHTML = p.user?.avatar_url ? `<img src="${esc(p.user.avatar_url)}" alt="" width="260" height="260">` : ''; q('aside b').textContent = p.user?.name || name; q('aside i').textContent = name; q('aside p').textContent = p.user?.bio ?? ''; q('small').textContent = `${name} / README.md`;
    q('.slot').innerHTML = `<img src="${kind === 'flat' ? flat() : picture()}" alt="Your city as it will look in the README"><p>Walk around my ${S.theme.city} · Build your own city</p>`; if (kind !== 'flat' && !still) ({ sway, live: alive })[S.now.motion]?.(q('.slot'));
  }
}
// The preview moves like the picture on GitHub will.
const sway = (slot) => play(slot, 41, 1, (k) => [shot(tilt(k), 1000)], 120, (all) => [...all, ...all.slice(1, -1).reverse()]), alive = (slot) => play(slot, LIVE.count, 4, (k) => live(k, k + 4, 700), LIVE.ms);
async function play(slot, count, step, draw, ms, order = (all) => all) {
  const img = slot.firstChild, all = []; for (let k = 0; k < count; k += step) { all.push(...draw(k)); await new Promise((r) => setTimeout(r)); if (!img.isConnected) return; }
  const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = all[0].width; c.height = all[0].height; c.setAttribute('role', 'img'); c.setAttribute('aria-label', img.alt); img.replaceWith(c);
  const film = order(all), next = (now) => { g.drawImage(film[Math.floor(now / ms) % film.length], 0, 0); if (c.isConnected) requestAnimationFrame(next); }; next(0);
}
function setup(el, p, name) {
  const repo = `https://github.com/${name}/${name}`, file = workflow(), link = `${repo}/new/${p.repo || 'main'}?${new URLSearchParams({ filename: '.github/workflows/streak-city.yml', value: file })}`, a = (href, t, c = '', track = '') => `<a class="button ${c}" data-track="${track}" href="${esc(href)}" target="_blank" rel="noopener">${t}</a>`;
  const pictures = `<fieldset class="choice"><legend>Picture</legend><div>${[['skyline', '3D city'], ['flat', 'Flat skyline']].map(([k, t]) => `<button type="button" data-kind="${k}" aria-pressed="${k === kind}">${t}</button>`).join('')}</div></fieldset>${kind === 'flat' ? '' : choice('side') + choice('zoom') + choice('motion') + (S.now.motion === 'sway' ? '<p>On your profile the city turns slowly, a few degrees left and right. That picture is about 2 MB, so it loads slower than the still one.</p>' : S.now.motion === 'live' ? '<p>On your profile the water and the traffic move, and the camera stands still. That picture is about 1 MB.</p>' : '')}`;
  const act = !p.name ? `<form class="mine"><input aria-label="GitHub username" placeholder="GitHub username" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="40" pattern="@?[A-Za-z0-9][A-Za-z0-9\\-]*" title="Letters, numbers and hyphens" required><button class="button main" data-track="build_city">Show my city</button></form><p class="said" role="status"></p><p>Then it takes one click here and one on GitHub.</p>`
    : p.repo === false ? `${a(`https://github.com/new?name=${name}&visibility=public`, `Create ${name}/${name} on GitHub`, 'main', 'create_profile_repo')}<p>GitHub shows the README of this repository on your profile, and you have no public one yet. Tick "Add a README" there and come back: this page notices.</p>`
    : sent === 'live' ? `<p class="done">${icon('check')}Your city is drawn. It is on your profile now.</p>${a(`https://github.com/${name}`, 'Open my profile', 'main')}`
    : sent ? `<p class="done"><span class="wait"></span>Waiting for the first picture. Press Commit changes on GitHub, then give it a few minutes.</p>${a(`${repo}/actions`, 'Watch it being drawn')}${a(link, 'Open the file again')}`
    : `${a(link, 'Add it to my profile', 'main send', 'add_to_readme')}<p>GitHub opens with one small file filled in. Press <b>Commit changes</b>, and that is all: GitHub puts the city at the top of your README and redraws it every day.</p>`;
  el.innerHTML = `${pictures}<div class="act">${act}</div><details><summary>What does the file do?</summary><p>It runs on GitHub's own computers, for free. It draws your city by day and by night, keeps the pictures in a branch called streak-city, and changes only its own part of README.md. Delete the file to stop it. GitHub may pause it after 60 days without other changes in the repository; you can turn it on again in the Actions tab.</p><pre>${esc(file)}</pre></details>`;
}
addEventListener('click', (e) => {
  const k = e.target.closest('[data-kind]'); if (k) { kind = k.dataset.kind; readme(); }
  if (e.target.closest('.send')) { sent = true; clearInterval(timer); let tries = 0; timer = setInterval(() => { if (++tries > 40) clearInterval(timer); arrived(); }, 15000); setTimeout(readme, 400); }
});
addEventListener('submit', (e) => { if (e.target.matches('.mine')) { e.preventDefault(); $('login').value = e.target.querySelector('input').value.trim(); $('who').requestSubmit(); } });
async function arrived() { const r = await fetch(`https://raw.githubusercontent.com/${S.who}/${S.who}/streak-city/${kind}-day.${kind === 'flat' ? 'svg' : 'webp'}`, { method: 'HEAD' }).catch(() => ({})); if (r.ok) { sent = 'live'; clearInterval(timer); readme(); } }
addEventListener('focus', () => { if (profile?.repo === false) { profile = null; readme(); } if (sent === true) arrived(); });
