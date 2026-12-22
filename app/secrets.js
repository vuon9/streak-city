// Things hidden along the streets for the person who walks there: the projects of the year, on the day with most commits, and the special days. Public commits only.
import * as THREE from 'three';
const MOST = 12, MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const when = (iso) => `${MONTHS[+iso.slice(5, 7) - 1]} ${+iso.slice(8)}`, count = (n) => `${n.toLocaleString('en-US')} ${n === 1 ? 'commit' : 'commits'}`;

// repos: from github.js; facts: from page.js. A made-up year has only its special days.
export function secretsOf({ who, yearNo, year, repos = [] }, { best, long }) {
  const own = [], helped = [], first = year.find((d) => d.n), all = [];
  for (const r of repos) (r.own ? own : helped).push(r.own
    ? { id: r.name, kind: 'shop', sign: r.name.split('/')[1], title: r.name.split('/')[1], text: `A project by ${who}, ${count(r.n)} in ${yearNo}. The busiest day was ${when(r.day)}.`, link: r.url, go: 'Open the project', day: r.day }
    : { id: r.name, kind: 'plaque', sign: r.name.split('/')[1], title: `Thanks from ${r.name}`, text: `${who} helped this project with ${count(r.n)} in ${yearNo}. This one is from ${when(r.day)}.`, link: r.commit, go: 'Open the commit', day: r.day });
  if (best.n) all.push({ id: 'best', kind: 'gem', sign: 'Best day', title: 'The busiest day', text: `${when(best.iso)}: ${count(best.n)} in one day.`, day: best.iso });
  if (long.length > 1) all.push({ id: 'streak', kind: 'gem', sign: 'Longest streak', title: 'The longest streak', text: `${long.length} days in a row, from ${when(long[0].iso)} to ${when(long.at(-1).iso)}.`, day: long.at(-1).iso });
  if (first) all.push({ id: 'first', kind: 'gem', sign: 'Day one', title: 'Where the year began', text: `The first ${first.n === 1 ? 'commit' : 'commits'} of the year came on ${when(first.iso)}.`, day: first.iso });
  const room = MOST - all.length, theirs = Math.min(helped.length, Math.max(4, room - own.length)); return [...all, ...own.slice(0, room - theirs), ...helped.slice(0, theirs)];
}

function board(text, w) {                                    // a sign with a name, made smaller until it fits
  const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = 512; c.height = 128; g.fillStyle = '#f4faff'; g.beginPath(); g.roundRect(0, 0, 512, 128, 26); g.fill(); g.strokeStyle = '#2f6bff'; g.lineWidth = 10; g.beginPath(); g.roundRect(7, 7, 498, 114, 20); g.stroke();
  let size = 68; do g.font = `700 ${size}px "Zen Kaku Gothic New",sans-serif`; while (g.measureText(text).width > 456 && (size -= 4) > 26); g.fillStyle = '#10283c'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 256, 68, 456);
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8; return new THREE.Mesh(new THREE.PlaneGeometry(w, w / 4), new THREE.MeshBasicMaterial({ map, transparent: true }));
}
// Puts the secrets into the city. place(day, taken) gives a free spot near the tower of that day.
export function hide(scene, list, found, place) {
  const group = new THREE.Group(), all = []; group.name = 'secrets'; group.userData.soft = true; group.visible = false; scene.add(group);
  for (const s of list) {
    const at = place(s.day, all); if (!at) continue; const o = new THREE.Group(), box = (x, y, z, w, h, d, c, glow = 0.25) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshLambertMaterial({ color: c, emissive: c, emissiveIntensity: glow })); m.position.set(x, y, z); o.add(m); return m; };
    o.position.set(at.x, at.y, at.z); const sign = board(s.sign, 0.62);
    if (s.kind === 'shop') { box(0, 0.09, 0, 0.36, 0.18, 0.14, '#3f7fd0'); box(0, 0.19, 0, 0.4, 0.02, 0.18, '#f4faff'); for (const x of [-0.18, 0.18]) box(x, 0.29, -0.05, 0.016, 0.2, 0.016, '#8b959d'); for (let k = 0; k < 6; k++) box(-0.175 + k * 0.07, 0.4, 0.01, 0.07, 0.03, 0.24, k % 2 ? '#f4faff' : '#4fc3dc'); [0.1, 0, -0.1].forEach((x, k) => box(x, 0.225, 0.01, 0.05, 0.05, 0.05, ['#6fd6ff', '#9a7fe0', '#5fae9b'][k])); sign.position.set(0, 0.51, 0.03); }
    else if (s.kind === 'plaque') { box(0, 0.03, 0, 0.26, 0.06, 0.16, '#8f9fae'); box(0, 0.18, 0, 0.18, 0.26, 0.07, '#b9c6d2'); box(0, 0.2, 0.038, 0.12, 0.12, 0.01, '#5fd3e6', 0.5); sign.position.set(0, 0.42, 0.04); }
    else { box(0, 0.04, 0, 0.22, 0.08, 0.22, '#8f9fae'); box(0, 0.11, 0, 0.15, 0.06, 0.15, '#dfe8ef'); o.userData.gem = box(0, 0.28, 0, 0.13, 0.13, 0.13, '#6fd6ff', 0.7); sign.position.set(0, 0.5, 0); }
    o.add(sign); const mark = box(0, 0.76, 0, 0.09, 0.09, 0.09, '#2f9bff', 0.9); group.add(o); all.push({ ...s, x: at.x, y: at.y, z: at.z, o, mark, board: sign, done: found.has(s.id) });
  }
  return {                                                   // read: the sign is away while its card is open, so it does not stand before the camera
    all, read: (open) => all.forEach((s) => (s.board.visible = s !== open)), show: (on) => (group.visible = on),
    step(t, { x, z }, eye) {                                 // they turn to the person, and what is not found yet has a cube dancing over it; one that the camera stands in is away
      all.forEach((s, k) => { const near = Math.hypot(x - s.x, z - s.z); s.o.visible = near < 16 && Math.hypot(eye.x - s.x, eye.z - s.z) > 0.5; if (!s.o.visible) return; s.o.rotation.y = Math.atan2(x - s.x, z - s.z); s.mark.visible = !s.done; s.mark.position.y = 0.76 + Math.sin(t * 3 + k) * 0.04; s.mark.rotation.set(0.6, t * 2 + k, 0.6); s.o.userData.gem?.rotation.set(0.6, t * 1.3, 0.6); });
    },
    // the nearest one that is not found yet
    next(x, z) { let best = null, least = Infinity; for (const s of all) if (!s.done) { const d = Math.hypot(x - s.x, z - s.z); if (d < least) { least = d; best = s; } } return best && { s: best, d: least }; },
  };
}
