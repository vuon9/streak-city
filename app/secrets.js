// Stories about the city, hidden in it for the person who walks there: history, food, customs and what its people are proud of. They come from `secrets` of the theme.
import * as THREE from 'three';

function board(text, w) {                                    // a sign with a name, made smaller until it fits
  const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = 512; c.height = 128; g.fillStyle = '#f4faff'; g.beginPath(); g.roundRect(0, 0, 512, 128, 26); g.fill(); g.strokeStyle = '#2f6bff'; g.lineWidth = 10; g.beginPath(); g.roundRect(7, 7, 498, 114, 20); g.stroke();
  let size = 68; do g.font = `700 ${size}px "Zen Kaku Gothic New",sans-serif`; while (g.measureText(text).width > 456 && (size -= 4) > 26); g.fillStyle = '#10283c'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 256, 68, 456);
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8; return new THREE.Mesh(new THREE.PlaneGeometry(w, w / 4), new THREE.MeshBasicMaterial({ map, transparent: true }));
}
// Makes the secrets. They have no place yet: put(spots) gives them one, a new one for each walk.
export function hide(scene, list, found) {
  const group = new THREE.Group(), all = []; group.name = 'secrets'; group.userData.soft = true; group.visible = false; scene.add(group);
  for (const s of list) {
    const o = new THREE.Group(), box = (x, y, z, w, h, d, c, glow = 0.25) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshLambertMaterial({ color: c, emissive: c, emissiveIntensity: glow })); m.position.set(x, y, z); o.add(m); return m; };
    const sign = board(s.sign, 0.62);
    if (s.kind === 'shop') { box(0, 0.09, 0, 0.36, 0.18, 0.14, '#3f7fd0'); box(0, 0.19, 0, 0.4, 0.02, 0.18, '#f4faff'); for (const x of [-0.18, 0.18]) box(x, 0.29, -0.05, 0.016, 0.2, 0.016, '#8b959d'); for (let k = 0; k < 6; k++) box(-0.175 + k * 0.07, 0.4, 0.01, 0.07, 0.03, 0.24, k % 2 ? '#f4faff' : '#4fc3dc'); [0.1, 0, -0.1].forEach((x, k) => box(x, 0.225, 0.01, 0.05, 0.05, 0.05, ['#6fd6ff', '#9a7fe0', '#5fae9b'][k])); sign.position.set(0, 0.51, 0.03); }
    else if (s.kind === 'plaque') { box(0, 0.03, 0, 0.26, 0.06, 0.16, '#8f9fae'); box(0, 0.18, 0, 0.18, 0.26, 0.07, '#b9c6d2'); box(0, 0.2, 0.038, 0.12, 0.12, 0.01, '#5fd3e6', 0.5); sign.position.set(0, 0.42, 0.04); }
    else if (s.kind === 'lantern') { box(0, 0.03, 0, 0.2, 0.06, 0.2, '#8f9fae'); box(0, 0.12, 0, 0.05, 0.14, 0.05, '#8b959d'); box(0, 0.26, 0, 0.15, 0.16, 0.15, '#4fc3dc', 0.8); for (const [y, w] of [[0.19, 0.19], [0.35, 0.22], [0.38, 0.12]]) box(0, y, 0, w, 0.025, w, '#2f5f9f'); sign.position.set(0, 0.52, 0.03); }
    else { box(0, 0.04, 0, 0.22, 0.08, 0.22, '#8f9fae'); box(0, 0.11, 0, 0.15, 0.06, 0.15, '#dfe8ef'); o.userData.gem = box(0, 0.28, 0, 0.13, 0.13, 0.13, '#6fd6ff', 0.7); sign.position.set(0, 0.5, 0); }
    o.add(sign); const mark = box(0, 0.76, 0, 0.09, 0.09, 0.09, '#2f9bff', 0.9); group.add(o); all.push({ ...s, o, mark, board: sign, done: found.has(s.sign) });
  }
  return {                                                   // read: the sign is away while its card is open, so it does not stand before the camera
    all, put: (spots) => all.forEach((s, k) => { Object.assign(s, spots[k]); s.o.position.set(s.x, s.y, s.z); }), read: (open) => all.forEach((s) => (s.board.visible = s !== open)), show: (on) => (group.visible = on),
    step(t, { x, z }, eye) {                                 // they turn to the person, and what is not found yet has a cube dancing over it; one that the camera stands in is away
      all.forEach((s, k) => { const near = Math.hypot(x - s.x, z - s.z); s.o.visible = near < 16 && Math.hypot(eye.x - s.x, eye.z - s.z) > 0.5; if (!s.o.visible) return; s.o.rotation.y = Math.atan2(x - s.x, z - s.z); s.mark.visible = !s.done; s.mark.position.y = 0.76 + Math.sin(t * 3 + k) * 0.04; s.mark.rotation.set(0.6, t * 2 + k, 0.6); s.o.userData.gem?.rotation.set(0.6, t * 1.3, 0.6); });
    },
    // the nearest one that is not found yet
    next(x, z) { let best = null, least = Infinity; for (const s of all) if (!s.done) { const d = Math.hypot(x - s.x, z - s.z); if (d < least) { least = d; best = s; } } return best && { s: best, d: least }; },
  };
}
