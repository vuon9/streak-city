// The flat README picture: one tower per week, one lit window per commit.
import { MONTHS } from './data.js';
const mix = (a, b, t) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
const train = (c) => [0, 25, 50, 75, 100].map((x) => `<path fill="${c.body}" d="M${x} 0h24v9h-24z"/><path fill="${c.stripe}" d="M${x} 6h24v2h-24z"/><path fill="${c.glass}" d="M${x + 3} 2h18v2.600h-18z"/>`).join('');
function traffic({ bus, taxi, scooter }, mode) {             // for a city without trains: scooters, taxis and a bus, driving to the right
  const wheels = (...at) => at.map((x) => `<circle cx="${x}" cy="8.800" r="1.900" fill="#1d2329" stroke="#aab6bf" stroke-width=".7"/>`).join(''), lamp = (x, y) => (mode === 'night' ? `<circle cx="${x}" cy="${y}" r="1.100" fill="#fff0b0"/>` : ''), glass = '#26333f';
  const big = (x, c) => `<path fill="${c}" d="M${x}-2h33q2 0 2 3v8h-35z"/><path fill="${glass}" d="M${x + 2} 0h23v4h-23zM${x + 27} 0h6l1 5h-7z"/>${wheels(x + 7, x + 28)}${lamp(x + 34, 7)}`;
  const small = (x, c) => `<path fill="${c}" d="M${x} 9v-4l4-.700 3-4.300h7l4 4.300 4 1v3.700z"/><path fill="${glass}" d="M${x + 5.5} 4.300l2.300-3.300h5.200l3 3.300z"/>` + wheels(x + 5, x + 17) + lamp(x + 21.5, 6);
  const ride = (x, c) => `${wheels(x + 2, x + 11)}<path fill="${c}" d="M${x} 7l2-2.500h5l1 1.500h1.500l-.5-4.500h1.800l1.200 6h-3l-1 1h-5z"/><path fill="#e9edf0" d="M${x + 3.5} 4.500l.5-5h3l1 2.200 2.500.8-.4 1.300-3.100-.6v1.300z"/><circle cx="${x + 5.8}" cy="-2" r="1.900" fill="${c}"/>${lamp(x + 11.5, 3.5)}`;
  const s = (i) => scooter[i % scooter.length]; return ride(0, s(0)) + ride(16, s(1)) + small(34, taxi[0]) + ride(61, s(2)) + big(80, bus[0]) + ride(120, s(3)) + ride(135, s(4)) + small(154, taxi[1]);
}
// The words on both pictures, under the name of the city. who is empty for the made-up year.
export const madeBy = (n, who, year) => `${n.toLocaleString('en-US')} ${n === 1 ? 'commit' : 'commits'} ${who ? `by ${who} in ${year}` : 'in a made-up year'}`;
export const PILL = { day: ['#10283c', 'rgb(255 255 255/.88)'], night: ['#eef4ff', 'rgb(238 244 255/.2)'] };   // the badge with the repository: ink and ground
export const REPO = 'vuon9/streak-city', GITHUB = 'M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z';   // GITHUB: its mark, 16 wide
export function skylineSVG(days, mode, who, theme, colors = 'original', names = 'street') {
  const YEAR = days[0].iso.slice(0, 4), T = theme.flat, c = T.look[mode], MONTH_COLORS = theme.monthColors, W = 840, H = 300, G = 258, r = (v) => +v.toFixed(1);
  const weeks = [];
  for (const d of days) {
    if (!weeks.length || d.wd === 0) weeks.push({ n: 0, m: d.m, built: false });
    const w = weeks[weeks.length - 1];
    if (d.n !== null) { w.n += d.n; w.built = true; }
  }
  const wall = (m, i) => colors === 'original' ? c.walls[(i * 7) % 5] : mix(MONTH_COLORS[m], mode === 'day' ? '#ffffff' : '#1d1838', mode === 'day' ? 0.25 : 0.42);
  const total = weeks.reduce((a, w) => a + w.n, 0), max = Math.max(...weeks.map((w) => w.n));
  const exact = max <= 60, tall = (n) => (exact || n <= 45 ? n : Math.round(45 + 14 * Math.log2(n / 45)));   // very busy years: big weeks grow slowly and get a special top
  const rh = Math.min(9, 118 / Math.ceil(tall(max) / 3)), step = (W - 40) / weeks.length, tw = step - 2.4, cw = tw / 3;
  let lit = '', dim = '', walls = '', extra = '', labels = '', seen = -1;
  weeks.forEach((w, i) => {
    const x = 20 + i * step, wins = tall(w.n), rows = Math.ceil(wins / 3);
    if (w.m !== seen) { labels += names === 'signs' ? `<rect x="${r(x)}" y="273" width="34" height="18" rx="5" fill="${colors === 'month' ? MONTH_COLORS[w.m] : '#fffaf0'}"/><text x="${r(x + 17)}" y="286" text-anchor="middle" style="font-size:12px;font-weight:700;fill:${colors === 'month' && !theme.darkText.includes(w.m) ? '#fff' : '#10283c'}">${MONTHS[w.m]}</text>` : names === 'off' ? '' : `<text x="${r(x)}" y="287" style="font-size:13px"${names === 'faded' ? ' opacity=".5"' : ''}>${MONTHS[w.m]}</text>`; seen = w.m; }
    if (!wins && T.rest) { extra += T.rest({ x, w: tw, G, c, r }); return; }
    if (!wins) { extra += `<circle cx="${r(x + tw / 2)}" cy="${G - 4}" r="4" fill="${c.plot}"/>`; return; }
    if (T.low) { extra += T.low({ x, w: tw, n: w.n, G, c, wall: wall(w.m, i), i, r }); return; }   // a low city draws its own weeks
    const h = rows * rh + 5, y = G - h;
    walls += `<path fill="${wall(w.m, i)}" d="M${r(x)} ${G}V${r(y)}h${r(tw)}V${G}z"/>`;
    extra += `<path fill="#000" opacity=".1" d="M${r(x + tw * 0.72)} ${G}V${r(y)}h${r(tw * 0.28)}V${G}z"/>`;
    if (w.n >= 200) extra += `<path fill="#5fb0e8" d="M${r(x + 1)} ${r(y)}h${r(tw - 2)}v-3h-2v-4h-${r(tw / 2 - 3)}v-16h-2v16h-${r(tw / 2 - 3)}v4h-2z"/><circle class="b" cx="${r(x + tw / 2)}" cy="${r(y - 24)}" r="1.5" fill="#ff4a3d"/>`;          // sky city spire
    else if (w.n >= 100) extra += `<path fill="${wall(w.m, i)}" d="M${r(x)} ${r(y + 0.3)}q0-13 ${r(tw / 2)}-16q${r(tw / 2)} 3 ${r(tw / 2)} 16z"/><path fill="none" stroke="#fff" stroke-width="1" d="M${r(x + 1)} ${r(y)}l${r(tw - 4)}-11M${r(x + tw - 1)} ${r(y)}l-${r(tw - 4)}-11"/>`;          // cocoon dome
    else if (w.n >= 50) extra += `<path fill="${wall(w.m, i)}" d="M${r(x)} ${r(y + 0.3)}v-9h${r(tw * 0.36)}v9zM${r(x + tw * 0.64)} ${r(y + 0.3)}v-9h${r(tw * 0.36)}v9z"/><path stroke="#5fb0e8" stroke-width="2" d="M${r(x + tw * 0.3)} ${r(y - 4)}h${r(tw * 0.4)}"/>`;          // twin tops
    else if (w.n > max * 0.8) extra += `<path stroke="${c.ink}" stroke-width="1" d="M${r(x + tw / 2)} ${r(y)}v-9"/><circle class="b" cx="${r(x + tw / 2)}" cy="${r(y - 9)}" r="1.5" fill="#ff4a3d"/>`;
    else if (i % 3 === 0) extra += `<path fill="${wall(w.m, i + 1)}" d="M${r(x + 2)} ${r(y - 3)}h5v3h-5z"/>`;
    for (let k = 0; k < rows * 3; k++) {
      const p = `M${r(x + (k % 3) * cw + cw * 0.2)} ${r(G - 5 - Math.floor(k / 3) * rh)}h${r(cw * 0.62)}v-${r(rh * 0.6)}h-${r(cw * 0.62)}z`;
      if (k < wins) lit += p; else dim += p;
    }
  });
  let far = `M0 ${G}`; if (!T.low) for (let i = 0; i < 30; i++) far += `V${G - 24 - ((i * 37) % 11) * 4}h28`; far += `V${G}z`;
  const line = T.line ? train(T.line) : traffic(theme.street.paint, mode);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${total} commits in ${YEAR} drawn as a ${theme.city} skyline, one tower per week">
<style>text{font:600 11px -apple-system,"Segoe UI",Helvetica,Arial,sans-serif;fill:${c.label}}.t{animation:t 16s linear infinite}.b{animation:b 2.4s ease-in-out infinite}@keyframes t{from{transform:translate(-190px,261px)}to{transform:translate(${W + 20}px,261px)}}@keyframes b{50%{opacity:.2}}@media(prefers-reduced-motion:reduce){.t,.b{animation:none}.t{transform:translate(300px,261px)}}</style>
<defs><linearGradient id="s-${mode}" x2="0" y2="1"><stop stop-color="${c.sky[0]}"/><stop offset=".9" stop-color="${c.sky[1]}"/></linearGradient><clipPath id="c-${mode}"><rect width="${W}" height="${H}" rx="12"/></clipPath></defs>
<g clip-path="url(#c-${mode})"><path fill="url(#s-${mode})" d="M0 0h${W}v${H}H0z"/>${T.back(c, mode, G)}
<path fill="${c.far}" d="${far}"/>
${T.landmarks(c, mode, G)}${walls}<path fill="${c.dim}" d="${dim}"/><path fill="${colors === 'month' && mode === 'day' ? '#20384f' : c.win}" d="${lit}"/>${extra}
<path fill="${c.ground}" d="M0 ${G}h${W}v${H - G}H0z"/><g class="t">${line}</g>${labels}
<g class="w" fill="${c.ink}"><text x="22" y="44" style="font-size:30px;font-weight:700;fill:inherit">${theme.city}</text><text x="23" y="65" style="font-size:14px;fill:inherit">${madeBy(total, who, YEAR)}</text><rect x="658" y="22" width="160" height="30" rx="15" fill="${PILL[mode][1]}"/><path fill="${PILL[mode][0]}" transform="translate(670 29)" d="${GITHUB}"/><text x="693" y="41.500" textLength="112" style="font-size:13px;fill:${PILL[mode][0]}">${REPO}</text></g></g></svg>`;
}
