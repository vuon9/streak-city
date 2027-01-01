import * as THREE from 'three';
import { MONTHS, MODELS, modelFor } from './data.js';
import { street as streetLife } from './street.js';
import { BOTTOM, planes, soil } from './block.js';
import { decorate } from './life.js';
import { layers } from './layers.js';
import { pins } from './pins.js';
import { drape, land, slant, split } from './land.js';
import { drawRoads, heights, onRoads } from './roads.js';

const CELL = 1.2, DW = 7 * CELL, DD = 6 * CELL, ROAD = 1.9, PER_COMMIT = 0.5;
// T is the city theme in use, see themes/
let T, signs;
const signSheets = new Map();
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const pick = (a) => a[Math.floor(rnd() * a.length)];

/* ---------- geometry buffers: everything still is merged into a few meshes ---------- */
// Every quad keeps two colours: the original one and one tinted by month. A light wall stays light, a dark roof stays dark.
let tintMonth = -1;
const parsed = new Map(), colour = (c) => { if (typeof c !== 'string') return new THREE.Color(c); let k = parsed.get(c); if (!k) parsed.set(c, (k = new THREE.Color(c))); return k; };
const PAPER = new THREE.Color('#f6faff');
function monthTint(k) { if (tintMonth < 0) return k; const l = 0.3 * k.r + 0.59 * k.g + 0.11 * k.b, t = new THREE.Color(T.monthColors[tintMonth]); return l < 0.2 ? t.multiplyScalar(0.7) : t.lerp(PAPER, Math.min(0.42, (l - 0.2) * 0.5)); }
class Buf {
  constructor() { this.p = []; this.n = []; this.c = []; this.c2 = []; this.u = []; this.own = []; this.foot = null; }
  quad(a, b, c, d, col, own = -1, uv = [0, 0, 1, 1]) {
    const e1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], e2 = [d[0] - a[0], d[1] - a[1], d[2] - a[2]];
    const n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
    const l = Math.hypot(...n) || 1, k = colour(col), k2 = monthTint(k), [u0, v0, u1, v1] = uv;
    const U = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], P = [a, b, c, d];
    for (const i of [0, 1, 2, 0, 2, 3]) { this.p.push(...P[i]); this.n.push(n[0] / l, n[1] / l, n[2] / l); this.c.push(k.r, k.g, k.b); this.c2.push(k2.r, k2.g, k2.b); this.u.push(...U[i]); }
    this.own.push(own);
  }
  mesh(mat) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2));
    g.setAttribute('born', new THREE.Float32BufferAttribute(this.own.flatMap((o) => Array(6).fill(o < 0 ? -1 : o / 366)), 1)); const foot = new Float32Array(this.p.length / 3); if (this.foot) foot.set(this.foot); g.setAttribute('foot', new THREE.BufferAttribute(foot, 1));   // one for every corner, also for the trunks that came after the hills: a graphics card draws nothing of a mesh with a list that is too short
    const m = new THREE.Mesh(g, mat); m.castShadow = m.receiveShadow = true; m.customDepthMaterial = risingShadow; m.userData.paint = { original: g.attributes.color, month: new THREE.Float32BufferAttribute(this.c2, 3) }; return m;
  }
}
// Towers rise out of the ground, January first. A little shade at their feet makes them stand on it. grow counts seconds.
const grow = { value: 99 }, time = { value: 0 }, RISE = 2.4;
function rising(m, extra) {
  m.onBeforeCompile = (h) => {
    extra?.(h); h.uniforms.grow = grow;
    h.vertexShader = 'attribute float born, foot; uniform float grow; varying float vUp;\n' + h.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vUp = 99.; if (born >= 0.) { float g = 1. - pow(1. - clamp((grow - born * 1.5) / 0.9, 0., 1.), 3.); float low = foot + 0.12; transformed.y = g > 0. ? low + (transformed.y - low) * g : -4.; vUp = transformed.y - foot; }');
    h.fragmentShader = 'varying float vUp;\n' + h.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n diffuseColor.rgb *= mix(0.68, 1., smoothstep(0., 2.8, vUp));');
  };
  m.customProgramCacheKey = () => (extra ? 'rising glow' : 'rising'); return m;
}
const risingShadow = rising(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }));
// Moving water for any material: swell, glints that drift with the flow, and foam where the sea meets the island. fall: water that drops, 1 or 0.
function water(m, { flow = [0.25, 0.1], scale = 1, shore = -99, land = [-32.5, 32.5, -18, 18], fall = 0 } = {}) {
  m.onBeforeCompile = (h) => {
    Object.assign(h.uniforms, { time, flow: { value: new THREE.Vector2(...flow) }, scale: { value: scale }, shore: { value: shore }, land: { value: new THREE.Vector4(...land) }, fall: { value: fall } });
    h.vertexShader = 'varying vec3 vSea;\n' + h.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vSea = (modelMatrix * vec4(position, 1.)).xyz;');
    h.fragmentShader = 'varying vec3 vSea; uniform float time, scale, shore, fall; uniform vec2 flow; uniform vec4 land;\n' + h.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      vec2 p = (vSea.xz - flow * time) * scale; float near = 1. - smoothstep(60., 210., length(vSea.xz));
      float swell = sin(p.x * 0.13 + p.y * 0.31 + time * 0.8) + sin(p.y * 0.21 - p.x * 0.19 - time * 0.6);
      float a = sin(p.x * 0.34 + time * 0.7 + sin(p.y * 0.6 + time * 0.3) * 1.3) * sin(p.y * 1.9 - time * 1.5 + sin(p.x * 0.17) * 2.);
      float b = sin(p.x * 0.55 - time * 0.9 + 2.) * sin(p.y * 2.7 + time * 1.1 + sin(p.x * 0.31 + time * 0.2) * 1.7);
      vec3 wet = diffuseColor.rgb * (1. + 0.05 * swell * near) + (smoothstep(0.5, 0.95, a) * 0.075 + smoothstep(0.62, 0.98, b) * 0.05) * near * clamp(dot(diffuseColor.rgb, vec3(0.6, 1.2, 1.2)), 0.25, 1.);
      if (shore > -50.) {
        vec2 q = abs(vSea.xz - (land.xz + land.yw) * 0.5) - (land.yw - land.xz) * 0.5 + 6.; float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - 6. - shore, r = sin(vSea.x * 0.7 + vSea.z * 0.5) * 0.25 + sin(vSea.x * 0.23 - vSea.z * 0.4 + time * 0.3) * 0.3;
        float edge = 1. - smoothstep(0.1, 0.45, d - 0.25 - 0.3 * sin(time * 0.9 + r * 3.)), rolls = smoothstep(0.86, 0.98, sin(d * 1.9 + time * 1.3 + r * 4.)) * (1. - smoothstep(1.5, 5.5, d)) * smoothstep(-0.25, 0.25, sin(vSea.x * 0.45 + vSea.z * 0.6 + floor(d) * 2.));
        wet = mix(wet, wet * 1.5 + 0.2, clamp(edge * 0.75 + rolls * 0.6, 0., 1.) * smoothstep(-2., -1., d));
      }
      float drop = sin(vSea.x * 5.3 + sin(vSea.x * 1.7) * 3.) * sin(vSea.y * 2.2 + time * 7. + sin(vSea.x * 3.1) * 4.);
      diffuseColor.rgb = mix(wet, diffuseColor.rgb * (0.88 + 0.2 * drop), fall);`);
  };
  m.customProgramCacheKey = () => 'water'; m.userData.wet = true; return m;
}
let wall, solid, sign, glow, park, pool, sites, beacons, blossom, firs;
function clear() { [wall, solid, sign, glow, park, pool] = [new Buf(), new Buf(), new Buf(), new Buf(), new Buf(), new Buf()]; sites = []; beacons = []; blossom = []; firs = []; seed = SEED; tintMonth = -1; }
function sides(buf, x, y, z, w, h, d, col, own, uvs) {
  const a = x - w / 2, b = x + w / 2, c = z - d / 2, e = z + d / 2, t = y + h;
  buf.quad([a, y, e], [b, y, e], [b, t, e], [a, t, e], col, own, uvs?.(w)); buf.quad([b, y, e], [b, y, c], [b, t, c], [b, t, e], col, own, uvs?.(d));
  buf.quad([b, y, c], [a, y, c], [a, t, c], [b, t, c], col, own, uvs?.(w)); buf.quad([a, y, c], [a, y, e], [a, t, e], [a, t, c], col, own, uvs?.(d));
}
const roof = (x, y, z, w, d, col, own) => solid.quad([x - w / 2, y, z + d / 2], [x + w / 2, y, z + d / 2], [x + w / 2, y, z - d / 2], [x - w / 2, y, z - d / 2], col, own);
function box(x, y, z, w, h, d, col, own = -1) { sides(solid, x, y, z, w, h, d, col, own); roof(x, y + h, z, w, d, col, own); }
function block(x, y, z, w, h, d, col, own) {               // a storey block with windows
  sides(wall, x, y, z, w, h, d, col, own, (len) => { const S = win.S, u = Math.floor((rnd() * 16) / S) * S, v = Math.floor((rnd() * 16) / S) * S; return [u / 16, v / 16, (u + Math.max(2, Math.round(len / 0.17 / S) * S)) / 16, (v + Math.max(S, Math.round(h / 0.21 / S) * S)) / 16]; });
  roof(x, y + h, z, w, d, new THREE.Color(col).multiplyScalar(0.86), own);
}
function beam(a, b, t, col, own = -1) {                               // square strut between two points
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A).normalize();
  const s = new THREE.Vector3().crossVectors(d, Math.abs(d.y) > 0.95 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0)).normalize().multiplyScalar(t / 2);
  const q = new THREE.Vector3().crossVectors(d, s), o = [s.clone().add(q), q.clone().sub(s), s.clone().add(q).negate(), s.clone().sub(q)];
  for (let i = 0; i < 4; i++) { const m = o[i], n = o[(i + 1) % 4]; solid.quad(A.clone().add(m).toArray(), A.clone().add(n).toArray(), B.clone().add(n).toArray(), B.clone().add(m).toArray(), col, own); }
}

// The track of a sky train: a concrete deck with two rails, or the beam of a monorail, on pillars that reach down to the hills
const TRACK = { deck: [[[-0.42, 0.06], [-0.42, -0.1], [-0.2, -0.22], [0.2, -0.22], [0.42, -0.1], [0.42, 0.06], [0.36, 0.06], [0.36, 0], [-0.36, 0], [-0.36, 0.06]], [[-0.17, 0], [-0.17, 0.04], [-0.12, 0.04], [-0.12, 0]], [[0.12, 0], [0.12, 0.04], [0.17, 0.04], [0.17, 0]]], beam: [[[-0.1, 0.3], [-0.1, -0.2], [0.1, -0.2], [0.1, 0.3]]] };
function skyTrack(way, y, kind, ground, onRoad) {
  const n = way.length - 1, side = (i) => { const a = way[(i + n - 1) % n], b = way[(i + 1) % n], l = Math.hypot(b.x - a.x, b.z - a.z); return [(b.z - a.z) / l, (a.x - b.x) / l]; }, at = (i, [o, h]) => { const p = way[i % n], [u, v] = side(i % n); return [p.x + u * o, y + h, p.z + v * o]; };
  for (let i = 0; i < n; i++) {
    TRACK[kind].forEach((shape, k) => shape.forEach((a, j) => { const b = shape[(j + 1) % shape.length]; solid.quad(at(i, a), at(i, b), at(i + 1, b), at(i + 1, a), k ? '#7d878d' : '#cfd4d6'); }));
    const p = way[i], g = ground(p.x, p.z), foot = kind === 'deck' ? 0.22 : 0.2; if (i % 6 === 3 && !onRoad(p.x, p.z, 0.4)) { box(p.x, g - 0.1, p.z, 0.3, y - foot - g - 0.06, 0.3, '#bcc3c6'); const [u, v] = side(i); box(p.x, y - foot - 0.16, p.z, 0.32 + 0.44 * Math.abs(u), 0.16, 0.32 + 0.44 * Math.abs(v), '#bcc3c6'); }
  }
}

/* ---------- textures ---------- */
function canvas(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
const windows = canvas(512, 512, (g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 256; i++) { g.fillStyle = pick(['#6f8b9f', '#7e9aad', '#5f7a90']); g.fillRect((i % 16) * 32 + 6, (i >> 4) * 32 + 8, 20, 17); } });
const lights = canvas(512, 512, (g) => { g.fillStyle = '#000'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 256; i++) if (rnd() < 0.58) { g.fillStyle = pick(['#d6ebff', '#bfe0ff', '#eef6ff', '#cbe9f6', '#a9d4ff']); g.fillRect((i % 16) * 32 + 6, (i >> 4) * 32 + 8, 20, 17); } });
windows.wrapS = windows.wrapT = lights.wrapS = lights.wrapT = THREE.RepeatWrapping;
// a painted face that is plain by day and shines in its own colour at night
const shine = (win) => { const m = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide, emissive: '#fff', emissiveIntensity: win * 0.6 }); m.onBeforeCompile = (h) => { h.fragmentShader = h.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance *= vColor;'); }; return m; };
function useTheme(t) {
  T = t;
  signs = signSheets.get(t) ?? canvas(1024, 512, (g) => t.signs.forEach(([word, bg, ink], i) => { g.fillStyle = bg; g.fillRect(i * 128, 0, 128, 512); g.strokeStyle = ink; g.lineWidth = 6; g.strokeRect(i * 128 + 9, 9, 110, 494); g.fillStyle = ink; g.textAlign = 'center'; g.textBaseline = 'middle'; const s = 480 / word.length; g.font = `${Math.min(96, s * 0.86)}px ${t.signFont}`; [...word].forEach((ch, k) => { const y = 16 + s * (k + 0.5); if (ch === 'ー') { g.save(); g.translate(i * 128 + 64, y); g.rotate(Math.PI / 2); g.fillText(ch, 0, 0); g.restore(); } else g.fillText(ch, i * 128 + 64, y); }); }));
  signSheets.set(t, signs);
}
const SEED = seed;
// Three window styles. S is how many of the 16 by 16 cells one window takes.
const bands = (lit) => canvas(512, 512, (g) => { g.fillStyle = lit ? '#000' : '#fff'; g.fillRect(0, 0, 512, 512); for (let f = 0; f < 8; f++) { if (!lit) { g.fillStyle = '#93a9b8'; g.fillRect(0, f * 64 + 18, 512, 26); } else for (let x = Math.floor(rnd() * 200); x < 512;) { const w = 64 * (1 + Math.floor(rnd() * 4)); g.fillStyle = pick(['#d6ebff', '#bfe0ff', '#eef6ff']); g.fillRect(x, f * 64 + 18, Math.min(w, 512 - x), 26); x += w + 64 * (1 + Math.floor(rnd() * 5)); } } });
const few = (lit) => canvas(512, 512, (g) => { g.fillStyle = lit ? '#000' : '#fff'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 64; i++) if (!lit || rnd() < 0.4) { g.fillStyle = lit ? pick(['#d6ebff', '#bfe0ff', '#eef6ff']) : '#9db1be'; g.fillRect((i % 8) * 64 + 18, (i >> 3) * 64 + 13, 28, 38); } });
const WINDOWS = { dots: { S: 1, day: windows, night: lights }, bands: { S: 2, day: bands(false), night: bands(true) }, few: { S: 2, day: few(false), night: few(true) } };
for (const k of ['bands', 'few']) for (const t of [WINDOWS[k].day, WINDOWS[k].night]) t.wrapS = t.wrapT = THREE.RepeatWrapping;
let win = WINDOWS.dots, height = 'tall';
function useLook(o = {}) { win = WINDOWS[o.windows ?? 'dots']; height = o.height ?? 'tall'; }

/* ---------- tower models: each fills a plot W wide and is h tall ---------- */
// Three heights. Tall: every commit up to 24 adds the same. Medium and low grow quickly for the first commits and slowly after, so quiet days stay visible and huge days stay in the picture.
const HEIGHTS = {
  tall: (n) => 0.35 + Math.min(n, 24) * PER_COMMIT + (n > 24 ? Math.min(12, 3 * Math.log2(n / 24)) : 0),
  medium: (n) => 0.35 + 3.6 * Math.log(1 + n / 7.2),
  low: (n) => 0.35 + 1.3 * Math.log(1 + n / 2.6),
};
export const heightFor = (n) => (T.heightFor ?? HEIGHTS[height])(n, height);   // a low city sets its own heights
function mast(x, y, z, len, i) { box(x, y, z, 0.06, len, 0.06, '#d8dde0', i); beacons.push([x, y + len + 0.05, z]); }
function rounded(x, y, z, h, rx, rz, shape, col, i, rows = 1, N = 18) {   // a round body whose radius follows shape(0..1)
  const at = (k, t) => { const a = (k / N) * 6.28319, q = shape(t); return [x + Math.cos(a) * rx * q, y + h * t, z + Math.sin(a) * rz * q]; }, u = Math.floor((rnd() * 16) / win.S) * win.S, v = Math.max(1, Math.round(h / rows / 0.21));
  for (let j = 0; j < rows; j++) for (let k = 0; k < N; k++) wall.quad(at(k + 1, j / rows), at(k, j / rows), at(k, (j + 1) / rows), at(k + 1, (j + 1) / rows), col, i, [(u + k) / 16, (j * v) / 16, (u + k + 1) / 16, ((j + 1) * v) / 16]);
  for (let k = 0; k < N; k++) solid.quad(at(k + 1, 1), at(k, 1), [x, y + h, z], [x, y + h, z], new THREE.Color(col).multiplyScalar(0.8), i);
  return at;
}
// parts of a park: grass, a round pond, a bench, a bed of blue, violet or white flowers
const lawn = (x, y, z, w, d, i) => park.quad([x - w / 2, y + 0.015, z + d / 2], [x + w / 2, y + 0.015, z + d / 2], [x + w / 2, y + 0.015, z - d / 2], [x - w / 2, y + 0.015, z - d / 2], '#ffffff', i);
function pond(x, y, z, rx, rz, i) {
  const at = (k, q, up) => { const a = (k / 14) * 6.28319, r = 1 + 0.1 * Math.sin(a * 2 + x); return [x + Math.cos(a) * rx * r * q, y + up, z + Math.sin(a) * rz * r * q]; };
  for (let k = 0; k < 14; k++) { solid.quad(at(k + 1, 1.16, 0.02), at(k, 1.16, 0.02), at(k, 1, 0.055), at(k + 1, 1, 0.055), '#dde4e6', i); pool.quad(at(k + 1, 1.02, 0.045), at(k, 1.02, 0.045), [x, y + 0.045, z], [x, y + 0.045, z], '#ffffff', i); }
}
function bench(x, y, z, i) { box(x, y + 0.07, z, 0.24, 0.025, 0.08, '#9a6a44', i); box(x, y + 0.095, z - 0.04, 0.24, 0.08, 0.02, '#9a6a44', i); for (const q of [-0.09, 0.09]) box(x + q, y, z, 0.02, 0.07, 0.07, '#5a5f66', i); }
function flowers(x, y, z, w, d, i) { box(x, y, z, w, 0.05, d, '#5f9a4c', i); const c = pick(['#6f8cf0', '#9a7fe0', '#5fb8e0', '#e6efff', '#c3a9ee']); for (let k = 0, n = Math.round(w * d * 110); k < n; k++) box(x + (rnd() - 0.5) * (w - 0.05), y + 0.05, z + (rnd() - 0.5) * (d - 0.05), 0.045, 0.03 + rnd() * 0.04, 0.045, k % 5 ? c : '#ffffff', i); }
const PATH = '#d9e0e4';
const BUILD = {
  garden(x, y, z, W, h, i) {                               // 2 commits: four flower beds around a small tree
    lawn(x, y, z, 1.06, 1.06, i); box(x, y, z, 1.06, 0.025, 0.12, PATH, i); box(x, y, z, 0.12, 0.026, 1.06, PATH, i); box(x, y, z, 0.36, 0.04, 0.36, PATH, i);
    for (const a of [-1, 1]) for (const b of [-1, 1]) flowers(x + a * 0.3, y, z + b * 0.3, 0.34, 0.34, i); firs.push([x, y, z, 0.85 + rnd() * 0.2]);
  },
  pond(x, y, z, W, h, i) {                                 // 6 to 8 commits: a pond with a little pavilion under tall trees
    lawn(x, y, z, 1.1, 1.1, i); pond(x + 0.12, y, z + 0.2, 0.32, 0.22, i); bench(x - 0.36, y, z + 0.32, i);
    const X = x + 0.26, Z = z - 0.3, c = pick(T.roofs); for (const a of [-0.13, 0.13]) for (const b of [-0.13, 0.13]) box(X + a, y, Z + b, 0.03, 0.34, 0.03, '#f1e9d8', i); const e = [[-0.23, 0.23], [0.23, 0.23], [0.23, -0.23], [-0.23, -0.23]].map(([a, b]) => [X + a, y + 0.33, Z + b]), t = [X, y + 0.56, Z]; for (let k = 0; k < 4; k++) solid.quad(e[k], e[(k + 1) % 4], t, t, c, i);
    firs.push([x - 0.3, y, z - 0.28, Math.min(1.8, 0.8 + h * 0.28)], [x - 0.02, y, z - 0.42, 1 + rnd() * 0.3], [x + 0.44, y, z + 0.42, 0.7 + rnd() * 0.3]);
  },
  meadow(x, y, z, W, h, i) {                               // days without commits next to each other: one tree of the city for each day, a path, and a pond from 3 days on
    const n = Math.round((W + 0.14) / CELL); lawn(x, y, z, W + 0.06, 1.1, i); const go = (t) => z + Math.sin(t * Math.PI * n * 0.75) * 0.24, a = x - W / 2; for (let k = 0; k < n * 6; k++) { const t = k / (n * 6), u = (k + 1) / (n * 6); solid.quad([a + W * t, y + 0.03, go(t) + 0.06], [a + W * u, y + 0.03, go(u) + 0.06], [a + W * u, y + 0.03, go(u) - 0.06], [a + W * t, y + 0.03, go(t) - 0.06], PATH, i); }
    if (n > 2) pond(x, y, z + (go(0.5) > z ? -0.22 : 0.24), 0.52, 0.22, i);
    for (let k = 0; k < n; k++) {
      const t = (k + 0.5) / n, X = a + W * t, s = go(t) > z ? -1 : 1, mid = n > 2 && Math.abs(X - x) < 0.6; if (!mid) quiet(X, y, z + s * 0.26, i); else quiet(X, y, z - 0.02 + (go(0.5) > z ? 0.42 : -0.42), i);
      firs.push([X + 0.42, y, z + (k % 2 ? 0.4 : -0.42), 0.8 + rnd() * 0.7], [X - 0.45, y, z + (k % 2 ? -0.42 : 0.42), 0.6 + rnd() * 0.5]); if (!mid && k % 2 === 0) bench(X + 0.1, y, z - s * 0.4, i);
    }
  },
  corner(x, y, z) { lawn(x, y - 0.005, z, CELL, CELL); if (rnd() < 0.7) firs.push([x + rnd() * 0.7 - 0.35, y, z + rnd() * 0.7 - 0.35, 0.6 + rnd() * 0.8]); },   // a place in a block that belongs to no day
  tree(x, y, z, W, h, i) { park.quad([x - 0.5, y + 0.015, z + 0.5], [x + 0.5, y + 0.015, z + 0.5], [x + 0.5, y + 0.015, z - 0.5], [x - 0.5, y + 0.015, z - 0.5], '#ffffff', i); blossom.push([x + rnd() * 0.3 - 0.15, y, z + rnd() * 0.3 - 0.15, 0.8 + rnd() * 0.4]); },
  house(x, y, z, W, h, i) {
    const col = pick(T.paint), w = 0.8 + rnd() * 0.16, dp = 0.8 + rnd() * 0.16;
    const e = h * 0.62, r = y + h, c = pick(T.roofs); block(x, y, z, w * 0.86, e, dp * 0.8, col, i);
    const a = w * 0.5, b = dp * 0.46, m = y + e;
    solid.quad([x - a, m, z + b], [x + a, m, z + b], [x + a * 0.8, r, z], [x - a * 0.8, r, z], c, i); solid.quad([x + a, m, z - b], [x - a, m, z - b], [x - a * 0.8, r, z], [x + a * 0.8, r, z], c, i);
    solid.quad([x + a, m, z + b], [x + a, m, z - b], [x + a * 0.8, r, z], [x + a * 0.8, r, z], c, i); solid.quad([x - a, m, z - b], [x - a, m, z + b], [x - a * 0.8, r, z], [x - a * 0.8, r, z], c, i);
  },
  shop(x, y, z, W, h, i) {
    const col = pick(T.paint), w = 0.8 + rnd() * 0.16, dp = 0.8 + rnd() * 0.16;
    block(x, y, z, w, h, dp, col, i); box(x + 0.16, y + h, z - 0.12, 0.26, 0.16, 0.26, '#8f9aa3', i);
    if (rnd() < 0.7) { const s = Math.floor(rnd() * 8), sh = Math.min(1.5, h * 0.72), sx = x + w / 2 - 0.06, sz = z + dp / 2, uv = [s / 8, 0, (s + 1) / 8, 1], b = y + h - sh - 0.1, q = sh * 0.25;
      sign.quad([sx - q, b, sz + 0.03], [sx, b, sz + 0.03], [sx, b + sh, sz + 0.03], [sx - q, b + sh, sz + 0.03], '#fff', i, uv);
      const X = x + w / 2 + 0.03, Z = z + dp / 2 - 0.1; sign.quad([X, b, Z], [X, b, Z - q], [X, b + sh, Z - q], [X, b + sh, Z], '#fff', i, uv); }
  },
  office(x, y, z, W, h, i) {
    const col = pick(T.paint), w = 0.8 + rnd() * 0.16, dp = 0.8 + rnd() * 0.16, p = 0.7 + rnd() * 0.4, cr = h * 0.12, c = pick(T.offices);
    block(x, y, z, 1.0, p, 1.0, col, i); block(x, y + p, z, w * 0.92, h - p - cr, dp * 0.92, c, i); block(x, y + h - cr, z, w * 0.64, cr, dp * 0.64, c, i);
    if (h > 7) mast(x, y + h, z, 0.9, i);
  },
  round(x, y, z, W, h, i) {                                // 25+: a round tower with a helipad, or a stepped slab when it spans a streak
    if (W > 1.5) { const n = Math.round(W / CELL), w = W / n; for (let k = 0; k < n; k++) { const t = h * (1 - 0.17 * Math.abs(k - (n >> 1))); block(x - W / 2 + w * (k + 0.5), y, z, w - 0.03, t, 0.96, k % 2 ? '#dfe5e8' : '#b7c9d4', i); box(x - W / 2 + w * (k + 0.5), y + t, z, w * 0.5, 0.12, 0.4, '#8f9aa3', i); } return; }
    block(x, y, z, 1.06, 0.6, 1.06, '#d5dade', i); rounded(x, y + 0.6, z, h - 0.6, 0.48, 0.48, () => 1, '#b9d0dc', i); rounded(x, y + h, z, 0.16, 0.56, 0.56, () => 1, '#2f6fd0', i);
  },
  twin(x, y, z, W, h, i) {                                 // 50+: two towers on one base, joined by sky bridges
    const c = '#c3ccd4', w = Math.min(0.46 * W, 1.15), o = W / 2 - w / 2, p = h * 0.34, d = W > 1.5 ? 0.92 : 0.8;
    block(x, y, z, W, p, 1.06, c, i);
    for (const q of [-1, 1]) { const X = x + q * o; block(X, y + p, z, w * 0.94, h * 0.5, d, '#dfe5e9', i); block(X, y + p + h * 0.5, z, w * 0.7, h * 0.11, d * 0.72, c, i); box(X, y + h * 0.95, z, w * 0.4, h * 0.05, d * 0.4, '#8b95a0', i); mast(X, y + h, z, 1, i); }
    for (const t of [0.52, 0.72]) box(x, y + h * t, z, W - w, 0.22, 0.3, '#5fb0e8', i);
  },
  cocoon(x, y, z, W, h, i) {                               // 100+: a woven glass cocoon
    const rx = Math.min(W * 0.5, 1.5), rz = 0.56, shape = (t) => Math.pow(Math.sin(Math.PI * (0.2 + 0.77 * t)), 0.62); if (W > 1.5) block(x, y, z, W, 0.8, 1.02, '#d5dade', i);
    const at = rounded(x, y, z, h, rx, rz, shape, '#8fc1dc', i, 14, 18), out = (k, t) => { const p = at(k, t); return [x + (p[0] - x) * 1.05, p[1], z + (p[2] - z) * 1.05]; };
    for (let k = 0; k < 18; k += 3) for (let j = 0; j < 14; j++) { const a = j / 14, b = (j + 1) / 14; beam(out(k + j * 0.62, a), out(k + (j + 1) * 0.62, b), 0.09, '#ffffff', i); beam(out(k - j * 0.62, a), out(k - (j + 1) * 0.62, b), 0.09, '#ffffff', i); }
    beacons.push([x, y + h + 0.15, z]);
  },
  sky(x, y, z, W, h, i) {                                  // 200+: a city in one tower, with garden decks and a gold spire
    const N = 5, body = h * 0.8, step = body / N;
    for (let k = 0; k < N; k++) { const w = Math.max(0.5, W * (1 - 0.15 * k)), d = 1.08 - 0.13 * k, b = y + k * step; block(x, b, z, w * 0.9, step - 0.22, d * 0.9, k % 2 ? '#e9eef0' : '#c4d6df', i); box(x, b + step - 0.22, z, w, 0.22, d, '#5fae6b', i); for (const q of [-1, 1]) beam([x + q * w * 0.47, b, z + d * 0.47], [x + q * w * 0.3, b + step - 0.2, z + d * 0.47], 0.07, '#5fb0e8', i); }
    rounded(x, y + body, z, h * 0.1, 0.2, 0.2, (t) => 1 - t * 0.4, '#e9eef0', i); rounded(x, y + body + h * 0.05, z, 0.16, 0.42, 0.42, () => 1, '#5fb0e8', i); box(x, y + h * 0.9, z, 0.1, h * 0.1, 0.1, '#5fb0e8', i); beacons.push([x, y + h + 0.1, z]);
  },
};

// a theme may replace any model: models: { house(kit, x, y, z, W, h, i) {...} }
function trees(scene, list, mat) {
  const M = new THREE.Matrix4(), o = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.34, 1), mat, list.length); o.userData.leaves = true; list.forEach(([x, y, z, s], i) => { M.makeScale(s, s * 0.9, s).setPosition(x, y + 0.5 * s, z); o.setMatrixAt(i, M); box(x, y, z, 0.07, 0.35 * s, 0.07, '#6b4a3c'); }); o.castShadow = o.receiveShadow = true; scene.add(o);
}
const kitBase = { THREE, lawn, pond, bench, flowers, pool: (...a) => pool.quad(...a), box, block, beam, rounded, mast, roof, canvas, rnd, pick, CELL, solid: (...a) => solid.quad(...a), glow: (...a) => glow.quad(...a), wall: (...a) => wall.quad(...a), beacon: (x, y, z) => beacons.push([x, y, z]), sign: (a, b, c, d, k, i) => sign.quad(a, b, c, d, '#fff', i, [k / 8, 0, (k + 1) / 8, 1]), quietTree: (x, y, z, size = 1) => blossom.push([x, y, z, size]), greenTree: (x, y, z, size = 1) => firs.push([x, y, z, size]) };
const quiet = (x, y, z, i) => { const keep = park; park = new Buf(); build('tree', x, y, z, 1, 0, i); park = keep; };   // the city's own quiet day tree without its lawn
// more: { shop: [...] } in a theme holds other versions of a model. They take turns with the first one from day to day; null is the first one again. The guide shows the first one.
function build(id, x, y, z, W, h, i, turn = i) { const more = T.more?.[id] ?? [], f = more[(turn % (more.length + 1)) - 1] ?? T.models?.[id]; if (f) f(kitBase, x, y, z, W, h, i); else BUILD[id](x, y, z, W, h, i); }

/* ---------- the year ---------- */
const origin = (m) => [(m % 4 - 1.5) * (DW + ROAD), (Math.floor(m / 4) - 1) * (DD + ROAD)];
const STREAK = 3, STREAK_MIN = 9;                          // 3 or more days in a row with 9+ commits each become one building
function layYear(days, merge) {
  const firstWd = days.filter((d) => d.d === 1).map((d) => d.wd), y = 0.12;
  for (let i = 0; i < days.length;) {
    const d = days[i], [ox, oz] = origin(d.m), k = d.d - 1 + firstWd[d.m], z = oz + (Math.floor(k / 7) - 2.5) * CELL;
    let len = 1; if (merge && d.n >= STREAK_MIN) while (k % 7 + len < 7 && days[i + len]?.m === d.m && days[i + len].n >= STREAK_MIN) len++;
    if (len < STREAK) len = 1;
    if (merge && d.n === 0) while (k % 7 + len < 7 && days[i + len]?.m === d.m && days[i + len].n === 0) len++;
    const x = ox + (k % 7 - 3 + (len - 1) / 2) * CELL, n = d.n === null ? null : days.slice(i, i + len).reduce((a, e) => a + e.n, 0), h = n ? heightFor(n) : 0, W = len * CELL - 0.14;
    const site = { x, z, y: 0, h, w: len * CELL - 0.06, m: d.m, from: d, to: days[i + len - 1], len, n }; for (let q = 0; q < len; q++) sites.push(site);
    if (n === null) { box(x, y, z, 0.86, 0.05, 0.86, '#aab6c2', i); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(x + a * 0.38, y, z + b * 0.38, 0.05, 0.32, 0.05, '#4f8fd8', i); }
    else { tintMonth = n ? d.m : -1; Object.assign(site, { model: n === 0 && len > 1 ? 'meadow' : modelFor(n).id, turn: i, soft: n === 0 && len > 1 }); build(site.model, x, y, z, W, h, i); tintMonth = -1; }
    i += len;
  }
  // the corners of a block that belong to no day are green too
  for (let m = 0; m < 12; m++) { const [ox, oz] = origin(m), from = firstWd[m], to = from + days.filter((d) => d.m === m).length; for (let k = 0; k < 42; k++) if (k < from || k >= to) { const x = ox + (k % 7 - 3) * CELL, z = oz + (Math.floor(k / 7) - 2.5) * CELL; build('corner', x, y, z, CELL, 0, undefined, k + m); } }
}

// Lifts what is merged so far onto the ground. A day stands level on its own base, as houses on a hill do; streets, lawns and everything else follow the ground.
function raise(ground) {
  const plot = colour(T.look.day.plot), stone = plot.clone().multiplyScalar(0.8), own = (i) => (i >= 0 && !sites[i].soft ? sites[i] : null);
  for (const s of new Set(sites)) { if (s.soft) { s.y = ground(s.x, s.z); continue; } const all = []; for (let u = -1; u <= 1; u += 0.5 / s.len) for (const v of [-0.55, 0, 0.55]) all.push(ground(s.x + (u * s.w) / 2, s.z + v)); s.y = Math.max(...all); s.low = Math.min(...all); }
  const first = solid.own.length; for (const s of new Set(sites)) if (!s.soft && s.y - s.low > 0.03) { const h = s.y - s.low + 0.125; tintMonth = s.m; sides(solid, s.x, s.low, s.z, s.w, h, 1.14, stone, -1); roof(s.x, s.low + h, s.z, s.w, 1.14, plot, -1); } tintMonth = -1;   // the bases, already at their height, paved like the ground around them
  for (const b of [wall, solid, sign, glow, park, pool]) {
    const { p, n, c, c2, u } = b, foot = (b.foot = []), more = [], put = (a, at) => { for (let k = 0; k < 3; k++) { p[at * 3 + k] = a[k]; n[at * 3 + k] = a[5 + k]; c[at * 3 + k] = a[8 + k]; c2[at * 3 + k] = a[11 + k]; } u[at * 2] = a[3]; u[at * 2 + 1] = a[4]; };
    b.own.forEach((i, q) => {
      const s = own(i), at = q * 6; if (b === solid && q >= first) { for (let k = 0; k < 6; k++) foot[at + k] = 0; return; }
      if (s) { for (let k = 0; k < 6; k++) { p[(at + k) * 3 + 1] += s.y; foot[at + k] = s.y; } return; }
      const P = [0, 1, 2, 5].map((k) => { const j = at + k; return [p[j * 3], p[j * 3 + 1], p[j * 3 + 2], u[j * 2], u[j * 2 + 1], n[j * 3], n[j * 3 + 1], n[j * 3 + 2], c[j * 3], c[j * 3 + 1], c[j * 3 + 2], c2[j * 3], c2[j * 3 + 1], c2[j * 3 + 2]]; }), out = [];
      split(ground, P[0], P[1], P[2], out); split(ground, P[0], P[2], P[3], out); if (out.length % 6) out.push(out[0], out[0], out[0]);   // always two triangles for each entry of own
      out.forEach((a, k) => { const y = ground(a[0], a[2]), v = a.slice(); v[1] += y; if (a[6] > 0.95) [v[5], v[6], v[7]] = slant(ground, a[0], a[2]); if (k < 6) { put(v, at + k); foot[at + k] = y; } else { more.push([v, y]); if (k % 6 === 0) more.push(i); } });
    });
    for (const m of more) if (Array.isArray(m)) { put(m[0], foot.length); foot.push(m[1]); } else b.own.push(m);
  }
  const day = (x, z) => sites.find((s) => Math.abs(x - s.x) < s.w / 2 && Math.abs(z - s.z) < 0.58), high = (x, z) => { const s = day(x, z); return s && !s.soft ? s.y : ground(x, z); };
  for (const l of [firs, blossom, beacons]) l.forEach((a) => (a[1] += high(a[0], a[2])));
}

const pondColour = (c) => c.lake ?? c.river ?? c.seine ?? c.canal ?? c.water;   // some cities have a brown river or no sea

/* ---------- the guide: every model side by side, same scale ---------- */
export function lineup(el, mode, colors, theme, look, parks) {  // parks: the green models, bigger and seen more from above; else the towers
  useTheme(theme); useLook(look); clear(); const list = parks ? MODELS.filter((m) => m.park) : [...MODELS.filter((m) => !m.park), { id: 'twin', n: 64, wide: 4 }], gap = parks ? 3.4 : 4.4, H = parks ? 3.1 : heightFor(260) + 2.4, low = parks ? 1 : 1.2;
  list.forEach((m, k) => { tintMonth = m.n ? (k * 5) % 12 : -1; build(m.id, (k - (list.length - 1) / 2) * gap, 0, 0, (m.wide || 1) * CELL * (m.wide && !parks ? 0.8 : 1) - 0.14, heightFor(m.n), k, 0); });
  tintMonth = -1;
  const rd = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true, canvas: el }), sc = new THREE.Scene(), W = gap * list.length, c = T.look[mode];
  rd.setPixelRatio(1); rd.setSize(parks ? 1300 : 1800, Math.round(((parks ? 1300 : 1800) * H) / W), false);
  const cam = new THREE.OrthographicCamera(-W / 2, W / 2, H - low, -low, 1, 200); cam.position.set(0, parks ? 34 : 12, 60); cam.lookAt(0, 0, 0); cam.updateMatrixWorld();
  const L = (o) => new THREE.MeshLambertMaterial(o); trees(sc, blossom, L({ color: c.quiet })); trees(sc, firs, L({ color: c.trees }));
  const all = [wall.mesh(L({ map: win.day, vertexColors: true, emissive: '#fff', emissiveMap: win.night, emissiveIntensity: c.win })), solid.mesh(L({ vertexColors: true, side: THREE.DoubleSide })), sign.mesh(new THREE.MeshBasicMaterial({ map: signs })), park.mesh(L({ color: c.park })), pool.mesh(new THREE.MeshBasicMaterial({ color: pondColour(c) })), glow.mesh(shine(c.win))];
  if (colors === 'month') for (const o of all) o.geometry.setAttribute('color', o.userData.paint.month);
  const sun = new THREE.DirectionalLight(c.sun, c.sunI), hemi = new THREE.HemisphereLight(c.hemiSky, c.hemiGround, c.hemi); sun.position.set(30, 40, 40);
  sc.add(...all, sun, hemi); rd.render(sc, cam); const url = el.toDataURL('image/webp', 0.92); rd.dispose(); rd.forceContextLoss(); return url;
}

/* ---------- scene ---------- */
let beat = 1000 / 60;                                     // milliseconds between two refreshes of the screen, measured while the page runs
let renderer;                                              // one for the whole visit, so a rebuild keeps its compiled shaders
/* ---------- the beach ---------- */
const R = 6, BEACH = 5, DROP = 1.4;                          // the round corners of the coast, and how far the sand slopes out
function shore([l, r, b, f], out = 0) {                      // points around the land, `out` units outside its edge
  const p = []; for (const [x, z, t0] of [[r - R, f - R, 0], [l + R, f - R, 1], [l + R, b + R, 2], [r - R, b + R, 3]]) for (let k = 0; k <= 10; k++) { const t = (t0 + k / 10) * Math.PI / 2; p.push([x + Math.cos(t) * (R + out), z + Math.sin(t) * (R + out)]); }
  return p;
}
function beach(mat, land) {                                 // a sand slope from the land into the sea
  const a = shore(land, -0.6), b = shore(land, BEACH), pos = []; a.forEach((p, i) => { const j = (i + 1) % a.length, q = [[p[0], -0.02, p[1]], [a[j][0], -0.02, a[j][1]], [b[j][0], -DROP, b[j][1]], [b[i][0], -DROP, b[i][1]]]; for (const k of [0, 1, 2, 0, 2, 3]) pos.push(...q[k]); });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); const m = new THREE.Mesh(g, mat); m.receiveShadow = true; return m;
}

export function start(host, onPick, days, merge, theme, look, onReady) {
  useTheme(theme); useLook(look); clear(); layYear(days, merge);
  if (!renderer) { renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false; renderer.localClippingEnabled = true; host.append(renderer.domElement); }
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, 1, 1, 900);
  // The block: its size [left, right, back, front], and the sides where land goes on to the edge. On the other sides the coast stays where the city ends.
  const { size: edges, land: dry = [] } = { size: [-36, 55.5, -21, 34], land: T.sea === false ? [] : ['left', 'back'], ...T.block }, [bl, br, bb, bf] = edges, coast = [['left', -32.5, -60], ['right', 32.5, 60], ['back', -18, -60], ['front', 18, 60]].map(([side, near, far]) => (dry.includes(side) ? far : near));
  const ground = land(T.terrain);
  const mat = {}, std = (o) => new THREE.MeshLambertMaterial(o);
  mat.wall = rising(std({ map: win.day, vertexColors: true, emissive: '#fff', emissiveMap: win.night })); mat.solid = rising(std({ vertexColors: true, side: THREE.DoubleSide }));
  mat.glow = shine(0); rising(mat.glow, mat.glow.onBeforeCompile); mat.sign = rising(new THREE.MeshBasicMaterial({ map: signs })); mat.park = std({}); mat.pool = water(new THREE.MeshBasicMaterial({}), { scale: 3 }); mat.land = std({}); mat.road = std({}); mat.water = new THREE.MeshBasicMaterial({}); if (T.sea !== false) water(mat.water, { shore: T.beach ? 4.1 : 0, land: coast });   // inland cities have land there
  let parent = scene; const add = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.receiveShadow = true; parent.add(o); return o; };
  const slab = (w, d, r, h) => { const s = new THREE.Shape(), a = w / 2, b = d / 2; s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b); s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b); return new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 12 }).rotateX(-Math.PI / 2); };

  add(new THREE.PlaneGeometry(br - bl, bf - bb).rotateX(-Math.PI / 2), mat.water, (bl + br) / 2, -1.2, (bb + bf) / 2);
  if (T.beach) scene.add(beach(mat.land, coast));
  if (dry.length) { const [l, r, b, f] = coast; add(slab(r - l - 0.2, f - b - 0.2, 6, 1.17), mat.park, (l + r) / 2, -1.2, (b + f) / 2); }   // grass between the city and the edge
  add(slab(65, 36, 6, 1.2), mat.land, 0, -1.2, 0); add(T.line ? slab(43, 29, 2, 0.03) : slab(46.8, 32.8, 4.6, 0.03), mat.road, 0, 0, 0);
  for (let m = 0; m < 12; m++) { const [x, z] = origin(m); mat['plot' + m] = std({}); add(slab(DW + 0.3, DD + 0.3, 0.35, 0.1), mat['plot' + m], x, 0.02, z); }
  // month names, three ways. Street: painted on the road, stretched like real road markings so they read from a low angle.
  const street = new THREE.Group(), faded = new THREE.Group(), plates = new THREE.Group(); scene.add(street, faded, plates);
  const F = T.signFont, plate = (t, bg, ink, rim) => canvas(320, 144, (g) => { g.fillStyle = rim; g.beginPath(); g.roundRect(0, 0, 320, 144, 40); g.fill(); g.fillStyle = bg; g.beginPath(); g.roundRect(9, 9, 302, 126, 32); g.fill(); g.fillStyle = ink; g.font = `84px ${F}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 160, 78); });
  MONTHS.forEach((t, m) => { const [x, z] = origin(m), left = x - DW / 2, front = z + DD / 2;
    const paint = canvas(640, 128, (g) => { g.fillStyle = '#fff'; g.font = `104px ${F}`; g.textBaseline = 'middle'; g.fillText(T.streetName ? T.streetName(t, m) : t, 4, 70); });
    const o = new THREE.Mesh(new THREE.PlaneGeometry(6.6, 1.7).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: paint, transparent: true, depthWrite: false })); o.position.set(left + 3.4, 0.06, front + 0.98); street.add(o);
    const text = canvas(320, 144, (g) => { g.font = `92px ${F}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 14; g.lineJoin = 'round'; g.strokeStyle = '#1d2436'; g.strokeText(t, 160, 78); g.fillStyle = '#fff'; g.fillText(t, 160, 78); });
    const f = new THREE.Sprite(new THREE.SpriteMaterial({ map: text, depthTest: false, transparent: true, opacity: 0.5 })); f.scale.set(3, 1.35, 1); f.renderOrder = 10 + m; f.position.set(left + 1.4, 0.8, front + 0.75); faded.add(f);
    const p = new THREE.Sprite(new THREE.SpriteMaterial({ depthTest: false, transparent: true })); p.userData = { original: plate(t, '#f7fbff', '#10283c', '#10283c'), month: plate(t, T.monthColors[m], T.darkText.includes(m) ? '#2a1c2c' : '#fff', '#fff') }; p.material.map = p.userData.original; p.scale.set(3, 1.35, 1); p.renderOrder = 10 + m; p.position.set(left + 1.4, 0.8, front + 0.75); plates.add(p); });
  // zebra crossings where the roads meet
  for (const cx of [-1, 0, 1]) for (const cz of [-0.5, 0.5]) for (let s = -3; s <= 3; s++) for (const e of [-1, 1]) box(cx * (DW + ROAD) + s * 0.24, 0.03, cz * (DD + ROAD) + e * 0.0 + e * 1.25, 0.12, 0.012, 0.5, '#e9ecee');

  // landmarks belong to the theme; onMode callbacks run on every switch between day and night
  const modeFns = [], onMode = (fn) => modeFns.push(fn), kit = { ...kitBase, add, slab, std, scene, onMode, parkMat: mat.park, waterMat: mat.water, landMat: mat.land, water, sail, bob, roll, resize: resized, inside, ground };
  // things on the water. sail: draw a boat at 0,0 with its bow towards +x and the water at y = -1.2 (or level); it follows path(0 to 1) = [x, z], or goes from one point to another. bob: rock something that is already there.
  function inside(x, z, m = 0) { return x > bl + m && x < br - m && z > bb + m && z < bf - m; }  // m: how far from the edge of the block
  // Draws a landmark at another size, or somewhere else: the point [x, z] of the drawing goes to [X, Z], and the ground at y = -1.2 stays the ground.
  function resized(k, [x, z], [X, Z], draw) {
    const bufs = [wall, solid, sign, glow], spots = [firs, blossom, beacons], from = [...bufs.map((b) => b.p.length), ...spots.map((l) => l.length), scene.children.length], move = ([a, y, c]) => [a * k + X - x * k, y * k - 1.2 * (1 - k), c * k + Z - z * k];
    draw(); const M = new THREE.Matrix4().makeScale(k, k, k).setPosition(...move([0, 0, 0]));
    bufs.forEach(({ p }, j) => { for (let i = from[j]; i < p.length; i += 3) [p[i], p[i + 1], p[i + 2]] = move([p[i], p[i + 1], p[i + 2]]); });
    spots.forEach((l, j) => { for (let i = from[4 + j]; i < l.length; i++) l[i] = [...move(l[i]), ...l[i].slice(3).map((q) => q * k)]; });
    for (const o of scene.children.slice(from[7])) o.applyMatrix4(M);
  }
  const afloat = [], foam = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.4, depthWrite: false });
  function sail(path, speed, draw, level = -1.2) {
    const keep = [wall, solid, sign, glow], o = new THREE.Group(); o.userData.soft = true;
    [wall, solid, sign, glow] = [new Buf(), new Buf(), new Buf(), new Buf()]; parent = o; draw(); solid.plain = glow.plain = true; layers([wall, solid, sign, glow]); [[wall, mat.wall], [solid, mat.solid], [sign, mat.sign], [glow, mat.glow]].forEach(([b, m]) => { if (b.p.length) o.add(b.mesh(m)); }); [wall, solid, sign, glow] = keep; parent = scene; o.traverse((q) => { q.castShadow = false; });
    if (level === -1.2) { const b = new THREE.Box3().setFromObject(o), l = b.min.x, w = (b.max.z - b.min.z) * 0.5, g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 1].flatMap((q) => [l + (b.max.x - l) * 0.7, -1.09, q * w * 0.7, l - 4, -1.09, q * (w + 1.1), l - 3, -1.09, q * (w + 0.45)]), 3)); g.setIndex([0, 1, 2, 3, 5, 4, 0, 2, 1, 3, 4, 5]); o.add(new THREE.Mesh(g, foam)); }   // the wake
    let way = path; if (typeof path !== 'function') {          // a boat turns back before the edge of the block, so it is never cut
      const b = new THREE.Box3().setFromObject(o), a = Math.atan2(path[1][1] - path[0][1], path[1][0] - path[0][0]), long = Math.max(-b.min.x, b.max.x), wide = b.max.z, mx = Math.abs(Math.cos(a)) * long + Math.abs(Math.sin(a)) * wide + 0.6, mz = Math.abs(Math.sin(a)) * long + Math.abs(Math.cos(a)) * wide + 0.6;
      const [p, q] = path.map(([x, z]) => [Math.min(br - mx, Math.max(bl + mx, x)), Math.min(bf - mz, Math.max(bb + mz, z))]); way = (t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
    }
    let length = 0; for (let k = 0; k < 20; k++) { const [a, b] = way(k / 20), [c, d] = way((k + 1) / 20); length += Math.hypot(c - a, d - b); } scene.add(o); afloat.push({ o, way, length, speed, level, from: length * (0.25 + 0.5 * rnd()), a: rnd() * 6 }); return o;
  }
  function bob(o, sway = 0) { afloat.push({ o, sway, x: o.position.x, y: o.position.y, a: rnd() * 6 }); return o; }
  const rolls = []; function roll(o) { rolls.push({ o, z: o.position.z, a: rnd() * 5 }); return o; }   // a line of foam that rolls in and out
  function float(t) {
    for (const { o, z, a } of rolls) o.position.z = z + Math.sin(t * 0.7 + a) * 0.7;
    for (const { o, way, length, speed, level, from, sway, x, y, a } of afloat) {
      const up = Math.sin(t * 1.5 + a) * 0.05;
      if (way) { const s = (from + t * speed) % length, u = s / length, [px, pz] = way(u), [qx, qz] = way(u + 0.01), k = Math.max(0.001, Math.min(1, s / 5, (length - s) / 5)); o.position.set(px, level * (1 - k) + up + ground(px, pz), pz); o.rotation.y = Math.atan2(pz - qz, qx - px); o.scale.setScalar(k); }
      else o.position.set(x + Math.sin(t * 0.12 + a) * sway, y + up, o.position.z);
      o.rotation.x = Math.sin(t * 1.2 + a) * 0.045; o.rotation.z = Math.sin(t * 0.9 + a * 2) * 0.03;
    }
  }
  kit.onRoad = onRoads(T);                                    // is there a road of `roads` at x, z, or closer than m? Nothing else stands there
  T.landmarks(kit);
  drawRoads(T, { add, edges, solid: kitBase.solid, road: mat.road, land: mat.land, ground: T.roads && heights(scene, edges), onStreet: (x, z) => Math.abs(x) < (T.line ? 21.5 : 23.4) && Math.abs(z) < (T.line ? 14.5 : 16.4) });
  // loop line, at street level, or above it with `sky`; in a city without trains the road is wider and vehicles drive there
  const track = new THREE.CurvePath(), V = (x, z) => new THREE.Vector3(x, 1.25, z), [LX, LZ, R] = [22.7, 15.7, 4];
  [[V(-LX + R, LZ), V(LX - R, LZ), V(LX, LZ)], [V(LX, LZ - R), V(LX, -LZ + R), V(LX, -LZ)], [V(LX - R, -LZ), V(-LX + R, -LZ), V(-LX, -LZ)], [V(-LX, -LZ + R), V(-LX, LZ - R), V(-LX, LZ)]].forEach(([a, b, c], i, all) => { track.add(new THREE.LineCurve3(a, b)); track.add(new THREE.QuadraticBezierCurve3(b, c, all[(i + 1) % 4][0])); });
  const rail = track.getSpacedPoints(180);
  const deckY = T.line?.sky && 1.4 + Math.max(...rail.map((p) => ground(p.x, p.z))), level = (x, z) => deckY || ground(x, z);   // how high the train runs: level over all hills, or on the ground
  if (T.line && !deckY) rail.forEach((p, i) => { const q = rail[(i + 1) % rail.length]; if (p.distanceTo(q) > 0.01) beam([p.x, 0.08, p.z], [q.x, 0.08, q.z], 0.34, '#aeb6bb'); });
  const wagons = T.line ? [[0.44, 0.5, 1.35, std({ color: T.line.body }), 0.5], [0.46, 0.14, 1.36, new THREE.MeshBasicMaterial({ color: T.line.stripe }), 0.36], [0.455, 0.15, 1.1, new THREE.MeshBasicMaterial({ color: '#2b3a48' }), 0.58]].map(([w, h, d, m, y]) => { const o = new THREE.InstancedMesh(new THREE.BoxGeometry(w, h, d), m, 20); o.frustumCulled = false; scene.add(o); return [o, y]; }) : [];
  const life = streetLife(scene, T, MONTHS.map((_, m) => origin(m)), [DW / 2 + 0.15, DD / 2 + 0.15], [origin(3)[0] + DW / 2 + 0.15, origin(8)[1] + DD / 2 + 0.15], [LX, LZ, R], ground); onMode((mode) => life.night(mode === 'night'));
  // a crane over the days still to come, unless the year is complete
  if (days.at(-1).n === null) { const s = sites[Math.min(days.length - 1, days.findIndex((d) => d.n === null) + 4)], x = s.x, z = s.z, Y = '#3f7fd0'; box(x, 0.1, z, 0.24, 5.4, 0.24, Y); beam([x - 1.5, 5.5, z], [x + 3.6, 5.5, z], 0.2, Y); beam([x, 6.4, z], [x + 3.4, 5.6, z], 0.06, Y); beam([x, 6.4, z], [x - 1.4, 5.6, z], 0.06, Y); beam([x, 5.4, z], [x, 6.4, z], 0.16, Y); beam([x + 2.6, 5.5, z], [x + 2.6, 2.6, z], 0.04, '#444'); box(x - 1.4, 4.9, z, 0.5, 0.5, 0.4, '#8b959d'); }

  // trees
  T.trees(kit);
  const extras = decorate(kit, T, MONTHS.map((_, m) => origin(m)), [DW / 2 + 0.15, DD / 2 + 0.15]);
  const whole = ([x, , z, s]) => inside(x, z, 0.4 * s) && !kit.onRoad(x, z, 0.3 * s);
  mat.pink = std({}); mat.fir = std({}); const plant = () => { trees(scene, blossom.filter(whole), mat.pink); trees(scene, firs.filter(whole), mat.fir); }; if (ground.flat) plant();

  // no two surfaces in the same place, or they flicker: see layers.js
  solid.plain = glow.plain = park.plain = pool.plain = true;
  const flats = scene.children.filter((o) => o.isMesh && !o.isInstancedMesh && !o.material.transparent && (o.geometry.type === 'ExtrudeGeometry' || /^(Shape|Plane|Circle|Ring)Geometry$/.test(o.geometry.type)));
  layers([wall, solid, sign, glow, park, pool], flats);
  if (!ground.flat) { raise(ground); plant(); }            // hills come last, see land.js
  const city = [wall.mesh(mat.wall), solid.mesh(mat.solid), sign.mesh(mat.sign), park.mesh(mat.park), glow.mesh(mat.glow), pool.mesh(mat.pool)]; city[2].castShadow = false; scene.add(...city);

  const dotTex = canvas(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.18, 'rgba(255,90,70,1)'); r.addColorStop(1, 'rgba(255,60,50,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
  const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.Float32BufferAttribute(beacons.flat(), 3)); const blink = new THREE.Points(bg, new THREE.PointsMaterial({ map: dotTex, size: 1.3, transparent: true, depthWrite: false })); scene.add(blink);

  const sun = new THREE.DirectionalLight(), hemi = new THREE.HemisphereLight(); sun.position.set(38, 46, 34); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); const span = Math.hypot(br - bl, bf - bb) / 2 + 4; Object.assign(sun.shadow.camera, { left: -span, right: span, top: span * 0.8, bottom: -span * 0.8, near: 1, far: 190 }); sun.target.position.set((bl + br) / 2, 0, (bb + bf) / 2); sun.position.add(sun.target.position); scene.add(sun.target); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; scene.add(sun, hemi);

  // cut everything at the four sides, then show the soil there
  const cuts = planes(edges), flat = scene.children.filter((o) => { if (!o.isMesh || o.isInstancedMesh || o.material.transparent) return false; if (o.material === mat.park || o.material === mat.land || o.userData.land) return true; const b = new THREE.Box3().setFromObject(o); return b.max.y < 0.35 && (b.max.x - b.min.x) * (b.max.z - b.min.z) > 20; });
  scene.updateMatrixWorld(true); scene.traverse((o) => { for (const m of [o.material ?? []].flat()) { m.clippingPlanes = cuts; m.clipShadows = true; } });
  const earth = soil(edges, flat, rnd, ground); earth.group.userData.soft = true; scene.add(earth.group);   // soft: walk.js looks past it
  if (!ground.flat) {                                      // everything that is not merged follows the ground too
    const M = new THREE.Matrix4(), S = new THREE.Matrix4(), v = new THREE.Vector3();
    (function follow(o) {
      if (o.userData.soft || city.includes(o)) return;
      if (o.isInstancedMesh) { if (!o.userData.leaves) for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, M); v.setFromMatrixPosition(M); const y = ground(v.x, v.z), e = 0.6; if (o.material.transparent) M.premultiply(S.set(1, 0, 0, 0, (ground(v.x + e, v.z) - ground(v.x - e, v.z)) / e / 2, 1, (ground(v.x, v.z + e) - ground(v.x, v.z - e)) / e / 2, 0, 0, 0, 1, 0, 0, 0, 0, 1).setPosition(0, -S.elements[1] * v.x - S.elements[9] * v.z, 0)); M.elements[13] += y; o.setMatrixAt(i, M); } }
      else if (o.isSprite) o.position.y += ground(o.position.x, o.position.z);
      else if (o.isMesh) drape(ground, o);
      o.children.forEach(follow);
    })(scene);
  }

  if (deckY) { const keep = solid; solid = new Buf(); skyTrack(rail, deckY, T.line.sky, ground, kit.onRoad); scene.add(solid.mesh(mat.solid)); solid = keep; }

  // The far background and the sky are a scene of their own, drawn first. It is always seen from the one place it was painted for, so the mountains stay behind the city while the block turns. Low mist hides their feet: around the block there is only air.
  const sky = new THREE.Scene(), far = new THREE.Group(), eye = new THREE.PerspectiveCamera(), light = new THREE.DirectionalLight(), air = new THREE.HemisphereLight(); eye.position.set(10.9, 18.7, 53.8); light.position.set(38, 46, 34); sky.add(far, light, air); T.backdrop?.({ ...kit, far, scene: sky });
  const dome = (r, side) => { const g = new THREE.SphereGeometry(r, 32, 180), o = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side, depthWrite: false, depthTest: false })); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 4), 4)); o.position.copy(eye.position); sky.add(o); return o; };
  const heaven = dome(700, THREE.BackSide), mist = dome(200, THREE.BackSide); heaven.renderOrder = -1; mist.renderOrder = 1; mist.material.transparent = true;
  const stars = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ color: '#fff', size: 1.8, sizeAttenuation: false, transparent: true, opacity: 0.75, depthWrite: false }));
  stars.geometry.setAttribute('position', new THREE.Float32BufferAttribute(Array.from({ length: 420 }, () => { const a = 4.712 + (rnd() - 0.5) * 3, e = 0.03 + rnd() * 0.6; return [Math.cos(a) * Math.cos(e) * 650, Math.sin(e) * 650, Math.sin(a) * Math.cos(e) * 650]; }).flat(), 3)); sky.add(stars);
  const puff = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.8 }), clouds = new THREE.Group(); far.add(clouds);
  for (const [x, y, z, s] of [[-190, 46, -300, 1.1], [-60, 62, -340, 0.8], [215, 58, -300, 1.2], [-320, 70, -240, 1.4], [330, 60, -200, 1.2]]) { const c = new THREE.Group(); for (const [u, v, w, q] of [[0, 0, 16, 1], [-13, -1.4, 10, 0.8], [13, -1, 12, 0.85], [4, 3.2, 9, 1]]) { const o = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 2), puff); o.scale.set(w, 4.6 * q, 6); o.position.set(u, v, 0); c.add(o); } c.scale.setScalar(s); c.position.set(x, y, z); clouds.add(c); }
  function paintSky(c, low, top) {
    const night = mode === 'night', deep = night ? top.clone().multiplyScalar(0.7) : new THREE.Color('#fbfdff'), k = new THREE.Color();
    for (const [o, r] of [[heaven, 700], [mist, 200]]) { const p = o.geometry.attributes.position, q = o.geometry.attributes.color; for (let i = 0; i < q.count; i++) { const e = p.getY(i) / r; if (e > 0) k.copy(low).lerp(top, Math.pow(Math.min(1, e / 0.42), 0.75)); else k.copy(low).lerp(deep, Math.min(1, -e / 0.3)); q.setXYZW(i, k.r, k.g, k.b, o === mist ? Math.min(1, Math.max(0, (-0.02 - e) / 0.045)) : 1); } q.needsUpdate = true; }
    stars.visible = night; puff.color.copy(night ? low.clone().lerp(top, 0.55) : new THREE.Color('#ffffff')); puff.opacity = night ? 0.35 : 0.8;
    light.color.set(c.sun); light.intensity = c.sunI; air.color.set(c.hemiSky); air.groundColor.set(c.hemiGround); air.intensity = c.hemi;
  }

  let mode = 'night', colors = 'original', names = 'street';
  function setColors(v) { colors = v; for (const o of city) o.geometry.setAttribute('color', o.userData.paint[v]); setMode(mode); setNames(names); }
  function setNames(v, near = -1) {                         // street, faded, signs or off; near is the month under the pointer
    names = v; street.visible = v === 'street'; plates.visible = v === 'signs'; faded.visible = v === 'faded';
    plates.children.forEach((o) => (o.material.map = o.userData[colors]));
    faded.children.forEach((o, m) => (o.material.opacity = m === near ? 1 : 0.5)); ask();
  }
  function setMode(next) {
    mode = next;
    const c = T.look[mode], C = (h) => new THREE.Color(h), top = C(c.top), low = C(c.low); if (mode === 'night') low.lerp(top, 0.5);
    T.monthColors.forEach((h, m) => { const p = mat['plot' + m], own = colors === 'month'; p.color.set(own ? h : c.plot); if (own) p.color.lerp(C('#f4f8ff'), 0.3); p.emissive.set(own && mode === 'night' ? h : '#000').multiplyScalar(0.28); });
    for (const k of ['water', 'land', 'road', 'park']) mat[k].color.set(c[k]); mat.pool.color.set(pondColour(c));
    mat.wall.emissiveIntensity = c.win; mat.glow.emissiveIntensity = c.win * 0.6; mat.sign.color.setScalar(c.neon); mat.pink.color.set(c.quiet); mat.fir.color.set(c.trees);
    mat.solid.emissive.set(c.glow); wagons[2]?.[0].material.color.set(mode === 'night' ? '#d6ebff' : '#2b3a48');
    sun.color.set(c.sun); sun.intensity = c.sunI; hemi.color.set(c.hemiSky); hemi.groundColor.set(c.hemiGround); hemi.intensity = c.hemi;
    earth.paint(mode === 'night');
    paintSky(c, low, top);
    for (const fn of modeFns) fn(mode, c, low, top);
    ask();
  }

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, ctl = { target: new THREE.Vector3(), autoRotate: !still };   // target: the place in the middle of the picture, that zooming and turning go around
  renderer.domElement.style.touchAction = 'none'; let view = 'skyline';   // or the browser takes a slanted swipe for scrolling, and the turn stops halfway
  // the whole block fits the picture from every side: its corners and the tops of its buildings decide the distance
  const middle = new THREE.Vector3((bl + br) / 2, 3, (bb + bf) / 2), outline = [bl, br].flatMap((x) => [bb, bf].flatMap((z) => [BOTTOM, 0].map((y) => new THREE.Vector3(x, y, z))));
  scene.traverse((o) => { if (!o.isMesh || o.isInstancedMesh || o.parent === earth.group) return; const p = o.geometry.attributes.position, v = new THREE.Vector3(); if (!p) return; for (let i = 0; i < p.count; i += 7) { v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld); if (v.y > 6 && cuts.every((c) => c.distanceToPoint(v) > 0)) outline.push(v.clone()); } });
  const sights = [...outline.slice(8), ...[-LX, LX].flatMap((x) => [-LZ, LZ].map((z) => new THREE.Vector3(x, 0, z)))];   // the city and everything tall, without the edges of the block
  const famous = (theme.places ?? []).filter((p) => !p.far).flatMap(({ at: [x, y, z] }) => [new THREE.Vector3(x, y, z), ...[-5, 5].flatMap((a) => [-5, 5].map((b) => new THREE.Vector3(x + a, 0, z + b)))]);   // the low landmarks too, for the upright phone
  const AIR = 0.08;                                        // how far the block stands below the middle, as a share of the picture, so the mountains and the sky show above it
  const VIEWS = { skyline: [1.33, 0.55], above: [0.42, 0], tall: [1.26, 1.25] };   // tall: the skyline on an upright phone, along the block, so the city fills the height
  let tall = false; const side = (v) => (v === 'skyline' && tall ? 'tall' : v);
  let reach = 1;                                           // the distance that shows the whole block, which is zoom 1
  function place(d, back = 1, wide = 0.92, fit = side(view) === 'tall' ? [...sights, ...famous] : outline) {             // d: the direction to look from; fit: the points that must be in the picture
    const x = new THREE.Vector3(0, 1, 0).cross(d).normalize(), y = d.clone().cross(x), h = Math.tan((cam.fov * Math.PI) / 360) * (view === 'above' ? 0.9 : 0.96 - 2 * AIR), w = Math.tan((cam.fov * Math.PI) / 360) * wide * cam.aspect, q = new THREE.Vector3();
    let far; for (let k = 0; k < 4; k++) {                     // four rounds bring the block to the middle of the height
      far = Math.max(...fit.map((p) => { q.subVectors(p, middle); return q.dot(d) + Math.max(Math.abs(q.dot(x)) / w, Math.abs(q.dot(y)) / h); }));
      const ups = fit.map((p) => { q.subVectors(p, middle); return q.dot(y) / (far - q.dot(d)); }); middle.y += ((Math.max(...ups) + Math.min(...ups)) / 2) * far;
    }
    reach = far; cam.position.copy(d).multiplyScalar(far * back).add(middle); ctl.target.copy(middle);
  }
  const from = (v) => new THREE.Vector3().setFromSphericalCoords(1, ...VIEWS[side(v)]);
  function setView(v) { if (foot) exit(); view = v; pin = null; cur.mid = 0; place(from(v)); if (side(v) === 'tall') ctl.autoRotate = false; stay(); lift(); if (v === 'above') ctl.autoRotate = false; ask(); }

  // Every control changes `want`, and each frame brings the camera a share of the way there. The share depends on the time that passed, so the city moves evenly however often the mouse reports.
  const SOFT = 60, HAND = 40, want = { r: 1, up: 1, turn: 0, t: new THREE.Vector3(), mid: 0 }; let cur = { ...want }, moving = false, pin = null;   // SOFT: milliseconds; HAND: the same for turning, which also starts gently; pin: the picked place, and up to which zoom it stays the centre; mid: 1 puts the target in the exact middle of the picture, 0 a little below it, so the sky shows
  const speed = { up: 0, turn: 0 };                        // of the turning, per millisecond
  let coming = 0;                                          // 1 when a new city turns into place, 0 once it is there
  const overhead = () => new THREE.Vector3().setFromSphericalCoords(cur.r, cur.up, cur.turn).add(ctl.target);   // where the camera in the sky belongs
  // foot: the person who walks, see walk.js. Until they leave, the camera belongs to them, and home keeps its place in the sky.
  let foot = null; const home = new THREE.Vector3();
  function enter(w) { if (!foot) home.copy(overhead()); foot = w; coming = 0; ctl.autoRotate = false; unmark(); near(); ask(); }
  function exit() { foot = null; cam.fov = 40; cam.near = 1; cam.position.copy(home); cam.lookAt(ctl.target); lift(); near(); ask(); }
  function fromSky(fn) { if (!foot) return fn(); const w = foot; exit(); const out = fn(); enter(w); return out; }   // does something with the camera in the sky while a person walks
  const zoom = () => cur.r / reach, near = () => host.parentElement.classList.toggle('near', !!foot || zoom() < 0.6);   // the title makes way for the city
  function stay() { const v = cam.position.clone().sub(ctl.target), r = v.length(); slid = false; coming = 0; cur = { r, up: Math.acos(v.y / r), turn: Math.atan2(v.x, v.z), mid: cur.mid }; Object.assign(want, cur, { mid: pin ? cur.mid : 0 }); want.t.copy(ctl.target); speed.up = speed.turn = 0; moving = want.mid !== cur.mid; cam.lookAt(ctl.target); near(); }   // the camera was put somewhere, so it stays there
  function move(dt) {
    if (ctl.autoRotate) want.turn = cur.turn += dt * 0.000026; else if (!moving && !coming) return;
    const k = still ? 1 : 1 - Math.exp(-dt / SOFT), r = cur.r * (want.r / cur.r) ** k, far = want.r - cur.r;
    ctl.target.lerp(want.t, Math.abs(far) > 1e-6 ? (r - cur.r) / far : k);   // in step with the distance, so the place under the mouse stays under the mouse
    const mid = cur.mid; cur.r = r; cur.mid += (want.mid - cur.mid) * k;
    for (const i of ['up', 'turn']) { const left = cur[i] - want[i], push = (speed[i] + left / HAND) * dt, fade = still ? 0 : Math.exp(-dt / HAND); cur[i] = want[i] + (left + push) * fade; speed[i] = (speed[i] - push / HAND) * fade; }   // a soft spring: a jump of the mouse becomes a turn that speeds up and slows down
    if (Math.abs(want.r / cur.r - 1) + Math.abs(want.up - cur.up) + Math.abs(want.turn - cur.turn) + Math.abs(want.mid - cur.mid) + (Math.abs(speed.up) + Math.abs(speed.turn)) * HAND + ctl.target.distanceTo(want.t) / cur.r < 1e-4) { const { t, ...rest } = want; cur = rest; ctl.target.copy(t); moving = false; if (slid && !held) centre(); }
    coming = Math.max(0, coming - dt / 1500); const c = coming ** 3;
    cam.position.setFromSphericalCoords(cur.r * (1 + 0.2 * c), cur.up, cur.turn - 0.6 * c).add(ctl.target); cam.lookAt(ctl.target); if (cur.mid !== mid) lift(); near();
  }
  // Closer goes towards `at`, the place under the mouse, and back out goes to the middle again. A picked place stays the centre instead, until the whole city shows.
  function zoomTo(z, at) {
    if (slid) centre();
    z = Math.min(1.6, Math.max(0.12, z)); const was = want.r / reach;
    if (pin) { const share = z <= pin.z ? 1 : pin.z < 1 ? Math.max(0, (1 - z) / (1 - pin.z)) : 0; want.t.copy(middle).lerp(pin.t, share); want.mid = pin.mid * share; if (!share) pin = null; }
    else if (z > was) { const share = was < 1 ? Math.max(0, (1 - z) / (1 - was)) : 0; want.t.sub(middle).multiplyScalar(share).add(middle); want.mid *= share; }
    else if (at) want.t.sub(at).multiplyScalar(z / was).add(at);
    want.r = z * reach; moving = true;
  }
  const zoomBy = (k, at) => foot ? foot.zoom(k) : zoomTo((want.r / reach) * k, at);
  const quiet = new AbortController(), listen = (el, on, fn, more) => el.addEventListener(on, fn, { signal: quiet.signal, ...more });
  // The mouse wheel and the trackpad zoom, a pinch too. data-wheel marks a larger area, so it also works over the text and buttons in it.
  listen(host.closest('[data-wheel]') ?? renderer.domElement, 'wheel', (e) => { e.preventDefault(); if (e.deltaY) zoomBy(Math.exp(e.deltaY * (e.ctrlKey ? 0.01 : e.deltaMode ? 0.05 : 0.0015)), under(e)); }, { passive: false });
  // Dragging turns the city. With Shift or the right button it slides the city, and the place that ends up in the middle stays the centre.
  let held = null, slid = false;
  function centre() {                                      // after a slide: the place in the middle of the picture becomes the one to zoom and turn around
    const b = renderer.domElement.getBoundingClientRect(), p = under({ clientX: b.left + b.width / 2, clientY: b.top + b.height / 2 }) ?? meet() ?? want.t.clone().setY(0); slid = false;
    p.x = Math.min(br, Math.max(bl, p.x)); p.z = Math.min(bf, Math.max(bb, p.z));                 // never past the edge of the block
    want.r = p.distanceTo(cam.position); want.mid = 1; want.t.copy(p); pin = { t: p, z: want.r / reach, mid: 1 }; moving = true;
  }
  // where the mouse or the finger is in the view, also when a phone shows the view turned by a quarter (walk.js)
  const at = (e) => { const b = renderer.domElement.getBoundingClientRect(); return host.closest('.turned') ? [e.clientY - b.top, b.right - e.clientX] : [e.clientX - b.left, e.clientY - b.top]; };
  listen(renderer.domElement, 'pointerdown', (e) => { if (held || (!e.isPrimary && !foot) || e.button === 1) return; ctl.autoRotate = false; renderer.domElement.setPointerCapture(e.pointerId); const [x, y] = at(e); held = { id: e.pointerId, x, y, far: 0, slide: !foot && (e.button === 2 || e.shiftKey) }; if (held.slide) held.place = under(e) ?? meet(); });
  listen(renderer.domElement, 'pointermove', (e) => {
    if (!held) { if (!e.buttons) probe(e); return; } if (e.pointerId !== held.id) return;
    const [x, y] = at(e), dx = x - held.x, dy = y - held.y, H = host.clientHeight; held.x = x; held.y = y; const was = held.far; held.far += Math.abs(dx) + Math.abs(dy); if (was <= 4 && held.far > 4) unmark();
    if (foot) return foot.look(dx, dy, H);
    if (held.slide) {                                      // the place that was pressed follows the mouse over the ground
      const p = held.place, d = p && aimed(e); if (!p || d.y > -0.02) return;
      const at = new THREE.Vector3().setFromSphericalCoords(want.r, want.up, want.turn).add(want.t); at.addScaledVector(d, (p.y - at.y) / d.y);
      want.t.x = Math.min(br + 40, Math.max(bl - 40, want.t.x + p.x - at.x)); want.t.z = Math.min(bf + 40, Math.max(bb - 40, want.t.z + p.z - at.z)); pin = { t: want.t.clone(), z: want.r / reach, mid: want.mid }; slid = true;
    } else { want.turn -= (2 * Math.PI * dx) / H; want.up = Math.min(1.45, Math.max(0.15, want.up - (2 * Math.PI * dy) / H)); }
    moving = true;
  });
  listen(renderer.domElement, 'pointerup', (e) => { if (!held || held.far <= 4) probe(e, true); });
  listen(renderer.domElement, 'lostpointercapture', () => { held = null; if (slid) moving = true; });
  listen(renderer.domElement, 'pointerleave', unmark);
  listen(renderer.domElement, 'contextmenu', (e) => e.preventDefault());
  // A double-click makes that place the centre, and comes closer if the city is still far away.
  listen(renderer.domElement, 'dblclick', (e) => { const p = !foot && under(e); if (!p) return; pin = { t: p, z: 0.7, mid: 1 }; unmark(); zoomTo(Math.min(want.r / reach, 0.45)); });

  function meet() {                                        // where the ray to the mouse meets the ground
    const { origin: o, direction: d } = ray.ray; if (d.y > -0.001) return null; if (ground.flat) return ray.ray.intersectPlane(floor, new THREE.Vector3());
    let t = Math.max(0, (o.y - 12) / -d.y); const p = new THREE.Vector3(); for (; t < 400; t += 0.1) { ray.ray.at(t, p); if (p.y <= ground(p.x, p.z)) return p; } return null;
  }
  const floor = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  function under(e) {                                      // the place in the city under the mouse: a tower, or the ground
    const s = hit(e); if (s) return new THREE.Vector3(s.x, s.y + s.h / 2, s.z);
    const p = meet(); return p && inside(p.x, p.z) ? p : null;
  }
  // hover and tap
  const ray = new THREE.Raycaster(), mouse = new THREE.Vector2(), frame = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)), new THREE.LineBasicMaterial({ color: '#2b50e0' })); frame.visible = false; scene.add(frame);
  function show(s) { frame.material.color.set(mode === 'night' ? '#6fd6ff' : '#2b50e0'); if (names === 'faded') setNames(names, s ? s.m : -1); frame.visible = !!s; if (s) { const h = s.h + 0.2; frame.scale.set(s.w, h, 1.14); frame.position.set(s.x, s.y + 0.12 + h / 2, s.z); } ask(); }
  const lots = [...new Set(sites)].map((s) => [s, new THREE.Box3(new THREE.Vector3(s.x - s.w / 2, s.y, s.z - 0.57), new THREE.Vector3(s.x + s.w / 2, s.y + Math.max(s.h, 0.9) + 0.12, s.z + 0.57))]), spot = new THREE.Vector3();
  function aimed(e) {                                      // points the ray from the camera to the mouse
    const [x, y] = at(e); mouse.set((x / host.clientWidth) * 2 - 1, 1 - (y / host.clientHeight) * 2); ray.setFromCamera(mouse, cam); return ray.ray.direction;
  }
  function hit(e) {                                        // the tower or park under the mouse
    aimed(e);
    let site = null, near = Infinity; for (const [s, box3] of lots) if (ray.ray.intersectBox(box3, spot)) { const d = spot.distanceToSquared(cam.position); if (d < near) { near = d; site = s; } }
    return site;
  }
  function probe(e, tap) { if (foot && tap && foot.tap(aimed(e))) return unmark(); const site = hit(e); show(site); onPick(site, ...at(e)); }
  function unmark() { show(null); onPick(null); }

  const flags = pins(host.parentElement, T, cam, eye, () => (ctl.autoRotate = false));   // the city stands still while a pin is pointed at, and after
  const L = track.getLength(), o3 = new THREE.Object3D();
  let clock = 12, ahead = 0; const along = (i, t) => (((t * 1.9 - (i % 10) * 1.42 + (i >= 10 ? L / 2 : 0)) / L) % 1 + 1) % 1;   // clock: seconds, where everything that moves is now; ahead: seconds won with nitro on a vehicle, so all the traffic goes faster and nobody crashes
  const boats = afloat.filter((e) => e.way).map(({ o, level }) => { const high = new THREE.Box3().setFromObject(o).max.y - level; return { kind: 'boat', high, at: () => ({ x: o.position.x, y: o.position.y + level, z: o.position.z, a: o.rotation.y + Math.PI / 2 }) }; });
  const rides = [...life.rides, ...boats, ...(T.line ? [0, 3, 6, 9, 10, 13, 16, 19].map((i) => ({ kind: 'train', at: (t) => { const p = track.getPointAt(along(i, t)), g = track.getTangentAt(along(i, t)); return { x: p.x, y: 0.04 + level(p.x, p.z), z: p.z, a: Math.atan2(g.x, g.z) }; } })) : [])];
  function trains(t) { clock = t; life.move(t); extras.move(t); float(t); for (const [o, y] of wagons) { for (let i = 0; i < 20; i++) { const u = along(i, t), p = track.getPointAt(u), g = track.getTangentAt(u); const h = y + level(p.x, p.z); o3.position.set(p.x, h, p.z); o3.lookAt(p.x + g.x, y + level(p.x + g.x, p.z + g.z), p.z + g.z); o3.updateMatrix(); o.setMatrixAt(i, o3.matrix); } o.instanceMatrix.needsUpdate = true; } }
  const pulse = (t) => 0.35 + 0.65 * Math.sin(t / 0.9) ** 2;   // the red lamps on the towers
  const up = new THREE.Vector3(0, 1, 0), spin = new THREE.Quaternion();
  // How far the camera is from the block. Nothing is drawn closer than that, so the picture tells surfaces apart that lie close to each other. The shadow under the block counts too.
  const room = new THREE.Box3(new THREE.Vector3(bl, BOTTOM, bb), new THREE.Vector3(br, Math.max(...outline.map((p) => p.y)) + 4, bf)), free = () => Math.max(1, 0.9 * Math.min(room.distanceToPoint(cam.position), cam.position.y - BOTTOM));
  function draw() {
    const p = foot ? home : cam.position, az = Math.atan2(p.x - ctl.target.x, p.z - ctl.target.z), off = az - VIEWS[side('skyline')][1];
    eye.quaternion.copy(cam.quaternion).premultiply(spin.setFromAxisAngle(up, (0.2 - az + 0.35 * Math.sin(off)) * (1 - (foot?.k ?? 0)))); const close = foot ? cam.near : free(); cam.near = 1; cam.updateProjectionMatrix(); eye.projectionMatrix.copy(cam.projectionMatrix); eye.projectionMatrixInverse.copy(cam.projectionMatrixInverse); cam.near = close; cam.updateProjectionMatrix();   // the background turns a little, as far things do; for a person on the street it turns fully
    renderer.render(sky, eye); renderer.autoClear = false; renderer.clearDepth(); renderer.render(scene, cam); renderer.autoClear = true; flags.move();
  }
  let on = false, raf = 0, ready = false, gone = false, once = 0, born = 99, last = 0, slow = 0, called = 0, gaps = [];
  // About 60 drawings a second, at an even pace. A screen that refreshes 200 times a second would keep the graphics card busy all the time, and then the mouse reports late and the city moves in jumps.
  function early(ms) {
    if (ms > called && gaps.push(ms - called) === 30) { beat = Math.max(3, gaps.sort((a, b) => a - b)[2]); gaps = []; } called = ms;
    return ms - last < (Math.max(1, Math.floor(1000 / 60 / beat + 0.2)) - 0.5) * beat;
  }
  function ask() { if (!on && !once) once = requestAnimationFrame(() => { once = 0; if (ready) draw(); }); }   // several changes, one drawing
  function tick(ms) {
    raf = requestAnimationFrame(tick); if (!ready || early(ms)) return; const dt = Math.min(Math.max(ms - last, 0), 100); last = ms;
    if (born < RISE + 0.1) { born += dt / 1000; grow.value = born; renderer.shadowMap.needsUpdate = true; }
    else if (renderer.getPixelRatio() > 1) { slow += (dt - slow) * 0.03; if (slow > 24) { slow = 0; renderer.setPixelRatio(Math.max(1, renderer.getPixelRatio() - 0.5)); } }   // a slow computer gets fewer pixels, not fewer frames
    if (!still) { time.value = ms / 1000; clouds.position.x = Math.sin(ms / 90000) * 40; ahead += (dt / 1000) * (foot?.hurry ?? 0); trains(ms / 1000 + ahead); blink.material.opacity = born < RISE ? 0 : pulse(ms / 1000); } else if (foot?.riding) trains(clock + (dt / 1000) * (1 + foot.hurry)); if (foot) { foot.step(dt); lift(); } else move(dt); draw();
  }
  function moment(t) { time.value = t; trains(t); blink.material.opacity = pulse(t); }   // everything that moves, where it is after t seconds
  function rise() { if (still) return; born = 0; grow.value = 0; blink.material.opacity = 0; coming = foot ? 0 : 1; }
  function run(v) { if (v === on) return; on = v; if (v) { last = performance.now(); slow = 0; raf = requestAnimationFrame(tick); } else { cancelAnimationFrame(raf); if (born < RISE) { born = grow.value = 99; renderer.shadowMap.needsUpdate = true; } if (coming) { coming = 0; moving = true; } } }
  function lift() { const { w, h } = cam.userData; cam.setViewOffset(w, h, 0, (view === 'above' ? 12 : (tall ? -0.04 : -AIR) * h) * (1 - cur.mid) * (1 - (foot?.k ?? 0)), w, h); }
  const resize = () => { fromSky(fit); if (foot && ready) { foot.step(0); lift(); draw(); } };
  function fit() { const w = host.clientWidth, h = host.clientHeight; if (!w || !h || (cam.userData.w === w && cam.userData.h === h)) return; const first = !cam.userData.w; Object.assign(cam.userData, { w, h }); renderer.setSize(w, h); cam.aspect = w / h; lift(); const was = tall; tall = cam.aspect < 0.85; if (first || (was !== tall && zoom() > 0.95)) setView(view); else { const z = zoom(), off = ctl.target.clone().sub(middle); place(cam.position.clone().sub(ctl.target).normalize(), z); cam.position.add(off); ctl.target.add(off); stay(); } if (ready) draw(); }   // the side it is seen from and its centre stay the same
  resize(); const size = new ResizeObserver(resize); size.observe(host);
  const seenBy = new IntersectionObserver(([e]) => run(e.isIntersecting)); seenBy.observe(host);
  trains(12); grow.value = 99;
  // Shaders compile in the background; until then the last picture stays on the screen.
  setTimeout(() => Promise.all([renderer.compileAsync(sky, eye), renderer.compileAsync(scene, cam)]).then(() => { if (gone) return; ready = true; last = performance.now(); renderer.shadowMap.needsUpdate = true; onReady?.(); if (!on) draw(); }));
  const pose = () => [foot ? home.clone() : overhead(), ctl.target.clone(), zoom(), ctl.autoRotate], setPose = ([p, t, , turning]) => { if (foot) exit(); cam.position.copy(p); ctl.target.copy(t); ctl.autoRotate = turning; pin = null; stay(); ask(); };
  // a still of the skyline view for the README, drawn with the same choices as the page
  const film = (turn = 0, close = false, w = 1680, h = 720, times) => fromSky(() => still3D(w, h, () => { const was = view, upright = tall; view = 'skyline'; tall = false; cam.setViewOffset(w, h, -0.12 * w, -AIR * h, w, h); place(from('skyline').applyAxisAngle(cam.up, turn), 1, 0.7, close ? sights : outline); cam.lookAt(middle); tall = upright; view = was; }, times));   // the same picture at several times, in seconds
  const capture = (...how) => film(...how)[0];
  // a picture of one place, seen from p, with t in the middle
  const photo = (p, t, w, h) => fromSky(() => still3D(w, h, () => { cam.clearViewOffset(); cam.fov = 28; cam.position.set(...p); cam.lookAt(...t); }))[0];
  function still3D(w, h, aim, times = []) {
    const keep = [cam.position.clone(), cam.quaternion.clone(), cam.aspect, cam.fov, renderer.getPixelRatio()], fr = frame.visible, look = ctl.target.clone(), keepFit = [middle.y, reach]; frame.visible = false; const g = grow.value, rising = g < RISE; grow.value = 99; if (rising) renderer.shadowMap.needsUpdate = true;
    renderer.setPixelRatio(1); renderer.setSize(w, h, false); cam.aspect = w / h; aim(); cam.updateProjectionMatrix(); const now = [time.value, clock, blink.material.opacity];
    const take = (t) => { if (t !== undefined) moment(t); draw(); const out = document.createElement('canvas'); out.width = w; out.height = h; out.getContext('2d').drawImage(renderer.domElement, 0, 0); return out; }, all = times.length ? times.map(take) : [take()];
    if (times.length) { trains(now[1]); [time.value, , blink.material.opacity] = now; }
    [cam.aspect, cam.fov] = [keep[2], keep[3]]; cam.position.copy(keep[0]); cam.quaternion.copy(keep[1]); ctl.target.copy(look); [middle.y, reach] = keepFit; lift(); frame.visible = fr; grow.value = g; if (rising) renderer.shadowMap.needsUpdate = true;
    renderer.setPixelRatio(keep[4]); renderer.setSize(host.clientWidth, host.clientHeight); draw(); return all;
  }
  const lasting = new Set([signs, ...Object.values(WINDOWS).flatMap((w) => [w.day, w.night])]);
  function dispose() {
    gone = true; run(false); flags.remove(); cancelAnimationFrame(once); quiet.abort(); size.disconnect(); seenBy.disconnect(); sun.dispose();
    for (const all of [sky, scene]) all.traverse((o) => { o.geometry?.dispose(); for (const m of [o.material ?? []].flat()) { for (const t of [m.map, m.emissiveMap, o.userData.original, o.userData.month]) if (t?.isTexture && !lasting.has(t)) t.dispose(); m.dispose(); } if (o.isInstancedMesh) o.dispose(); });
  }
  return { get ready() { return ready; }, edges, road: T.look.day.road, roads: T.roads ?? [], ends: T.ends ?? [], secrets: T.secrets ?? [], theme: T, backEye: eye.position.toArray(), rise, pose, setPose, sites: lots.map(([s]) => s), mark: show, life, capture, film, photo, dispose, setColors, setNames, THREE, scene, cam, trains, draw, blink, halfLoop: L / 2 / 1.9, setMode, setView, zoomBy, run, ground, street: { rides, get clock() { return clock; }, aimed, inside, ask, enter, exit, home, get foot() { return foot; }, rest: () => (ctl.autoRotate = false) } };
}
