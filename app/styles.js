// The pictures GitHub can show in a README, side by side in "My GitHub year", and the lines that the shown one needs in the setup file. README.md explains the setup.
import { $, LIVE, S, SET, flat, live, picture, still, sway, thisYear } from './page.js';
const FLAT = ['colors', 'names'], W = 640;                   // FLAT: the choices that change the 2D picture; W: how wide the moving pictures are drawn
const STYLES = [
  { name: '3D city', line: 'Stands still', motion: 'still' },
  { name: 'Living city', line: 'The water and the traffic move', motion: 'live', ms: LIVE.ms, count: LIVE.count, draw: (k) => live(k, Math.min(k + 4, LIVE.count), W) },
  { name: 'Gentle sway', line: 'Turns slowly from side to side', motion: 'sway', ms: 120, count: 41, draw: (k) => [sway(k, W)], back: true },
  { name: '2D city', line: 'One tower for each week', flat: true },
];
let at = 0, film = 0;
const reel = $('reel'), wait = (ms) => new Promise((r) => setTimeout(r, ms)), shown = () => reel.offsetWidth && !S.city.street.foot;
reel.innerHTML = STYLES.map((s) => `<figure><img alt="${s.name}: ${s.line}"><canvas width="${W}" height="${Math.round(W * 3 / 7)}" hidden></canvas></figure>`).join('');
const slides = [...reel.children], go = (i) => reel.scrollTo({ left: slides[i].offsetLeft - slides[0].offsetLeft, behavior: still ? 'auto' : 'smooth' });
$('prev').onclick = () => go(at - 1); $('next').onclick = () => go(at + 1); slides.forEach((s, i) => (s.onclick = () => go(i)));
reel.onscroll = () => { const i = Math.min(slides.length - 1, Math.round(reel.scrollLeft / (slides[1].offsetLeft - slides[0].offsetLeft) + (reel.scrollLeft + reel.clientWidth > reel.scrollWidth - 2 ? 0.5 : 0))); if (i !== at) { at = i; pick(); } };
// Draws the pictures again, after the city or its look changed.
export function readme() {
  const sky = picture(); slides.forEach((s, i) => (s.firstChild.src = STYLES[i].flat ? flat() : sky));
  $('links').innerHTML = `<a href="?${S.who && `user=${S.who}${S.yearNo !== thisYear ? `&amp;year=${S.yearNo}` : ''}`}#${S.now.city}" target="_blank">Walk around my ${S.theme.city}</a> · <a href="./" target="_blank">Build your own city</a>`; pick();
}
function pick() {
  const s = STYLES[at], ids = s.flat ? FLAT : Object.keys(SET).filter((id) => !['time', 'view'].includes(id)); S.now.motion = s.motion ?? 'still';
  $('style').innerHTML = `<b>${s.name}</b><small>${s.line}</small>`; $('prev').disabled = !at; $('next').disabled = at === STYLES.length - 1; for (const el of $('p-look').children) el.hidden = !ids.includes(el.dataset.choice);
  const choices = ids.filter((id) => S.now[id] !== SET[id][2]).map((id) => `${id}-${S.now[id]}`).join(' ');
  $('setup-lines').textContent = `city: ${S.now.city}\npicture: ${s.flat ? 'flat' : 'skyline'}${S.yearNo !== thisYear && S.who ? `\nyear: ${S.yearNo}` : ''}${choices && `\nchoices: ${choices}`}`; move(s, slides[at].lastChild);
}
// The movement is drawn a few pictures at a time, so the big city stays smooth, and then plays in a circle.
async function move(s, canvas) {
  const mine = ++film, stop = () => mine !== film, g = canvas.getContext('2d'), all = []; for (const f of slides) f.lastChild.hidden = true; if (!s.draw || still) return;
  await wait(500);
  while (all.length < s.count) { if (stop()) return; if (shown()) { all.push(...s.draw(all.length)); g.drawImage(all.at(-1), 0, 0); canvas.hidden = false; } await wait(60); }
  if (s.back) all.push(...all.slice(1, -1).reverse());
  for (let k = 0; !stop(); k = (k + 1) % all.length) { if (shown()) g.drawImage(all[k], 0, 0); await wait(s.ms); }
}
