// Building parts, trees and small things that every city can use in its models. k is the drawing kit of city.js, i the day.
export function lathe(k, x, y, z, prof, col, i, N = 10) {    // a plain round body from [radius, height] pairs
  const at = (n, [r, h]) => { const a = (n / N) * 6.28319; return [x + Math.cos(a) * r, y + h, z + Math.sin(a) * r]; };
  for (let j = 0; j < prof.length - 1; j++) for (let n = 0; n < N; n++) k.solid(at(n + 1, prof[j]), at(n, prof[j]), at(n, prof[j + 1]), at(n + 1, prof[j + 1]), col, i);
}

/* ---------- trees, r wide and h tall ---------- */
const CROWNS = { round: [[0.35, 0], [0.85, 0.18], [1, 0.45], [0.8, 0.78], [0, 1]], cone: [[0.3, 0], [1, 0.08], [0.62, 0.45], [0, 1]], tall: [[0.45, 0], [1, 0.25], [0.9, 0.6], [0.5, 0.88], [0, 1]], flat: [[0.4, 0], [1, 0.4], [0.7, 0.85], [0, 1]] };
export function tree(k, x, y, z, r, h, shape, col, i, bare = 0.38) {   // bare: how much of the height is trunk
  k.box(x, y, z, 0.055, h * bare + 0.08, 0.055, '#6b5243', i);
  if (shape === 'box') { k.box(x, y + h * bare, z, r * 2, h * (1 - bare), r * 2, col, i); return; }
  lathe(k, x, y + h * bare, z, CROWNS[shape].map(([a, b]) => [a * r, b * h * (1 - bare)]), col, i, 7);
}
export function palm(k, x, y, z, h, i, lean = 0, col = '#4c9150') {   // a coconut or areca palm
  const X = x + lean, Y = y + h; k.beam([x, y, z], [x + lean * 0.35, y + h * 0.55, z], 0.06, '#9a8874', i); k.beam([x + lean * 0.35, y + h * 0.55, z], [X, Y, z], 0.05, '#9a8874', i);
  for (let n = 0; n < 8; n++) { const a = n * 0.7854 + x, c = Math.cos(a), s = Math.sin(a), at = (r, up, w) => [X + c * r - s * w, Y + up, z + s * r + c * w]; k.solid(at(0, 0, -0.015), at(0, 0, 0.015), at(0.2, 0.07, 0.055), at(0.2, 0.07, -0.055), col, i); k.solid(at(0.2, 0.07, -0.055), at(0.2, 0.07, 0.055), at(0.4, -0.1, 0.01), at(0.4, -0.1, -0.01), col, i); }
}
export function pine(k, x, y, z, h, i, col = '#3f7a55') {     // a Japanese garden pine with its cushions of needles
  const s = x * 7 % 1 > 0 ? 1 : -1, a = [x + s * 0.09, y + h * 0.45, z]; k.beam([x, y, z], a, 0.06, '#6b5243', i); k.beam(a, [x - s * 0.03, y + h * 0.9, z], 0.05, '#6b5243', i);
  for (const [dx, t, r] of [[0.17, 0.42, 0.2], [-0.13, 0.64, 0.17], [0, 0.86, 0.15]]) lathe(k, x + s * dx, y + h * t, z, [[r * 0.6, 0], [r, 0.04], [r * 0.6, 0.1], [0, 0.12]], col, i, 8);
}

export function willow(k, x, y, z, r, h, i, col = '#86b06a') {   // branches that hang down almost to the ground
  k.beam([x, y, z], [x, y + h * 0.7, z], 0.06, '#6b5243', i); lathe(k, x, y + h * 0.62, z, [[r, 0], [r * 0.8, h * 0.22], [0, h * 0.38]], col, i, 8);
  for (let n = 0; n < 9; n++) { const a = n * 0.698 + x, q = r * (0.7 + 0.3 * (n % 2)); k.box(x + Math.cos(a) * q, y + h * (0.16 + 0.07 * (n % 3)), z + Math.sin(a) * q, 0.07, h * 0.52, 0.07, col, i); }
}
export function banyan(k, x, y, z, r, h, i, col = '#4f8a4a') {   // a wide crown on a trunk with hanging roots
  for (let n = 0; n < 6; n++) { const a = n * 1.05, q = n % 2 ? 0.4 : 0.14; k.beam([x + Math.cos(a) * r * q, y, z + Math.sin(a) * r * q], [x + Math.cos(a) * r * (n % 2 ? 0.42 : 0.05), y + h * 0.55, z + Math.sin(a) * r * (n % 2 ? 0.42 : 0.05)], n % 2 ? 0.022 : 0.07, '#7a6350', i); }
  lathe(k, x, y + h * 0.45, z, [[r * 0.5, 0], [r, h * 0.14], [r * 0.82, h * 0.36], [0, h * 0.55]], col, i, 9);
}
export function bamboo(k, x, y, z, w, d, n, h, i) {          // n tall stems that lean a little, on a piece of w by d
  for (let q = 0; q < n; q++) { const X = x + (k.rnd() - 0.5) * w, Z = z + (k.rnd() - 0.5) * d, H = h * (0.8 + k.rnd() * 0.3), l = (k.rnd() - 0.5) * 0.12; k.beam([X, y, Z], [X + l, y + H, Z], 0.026, q % 3 ? '#7fa85a' : '#a3b56a', i); lathe(k, X + l * 0.85, y + H * 0.52, Z, [[0.02, 0], [0.085, H * 0.2], [0, H * 0.58]], q % 2 ? '#6da257' : '#5a9450', i, 5); }
}

/* ---------- parts of a building ---------- */
const ROOM = '#a9c6d8';
export function gable(k, x, y, z, w, d, h, col, end, i, turn = false) {   // a pitched roof, its ridge from left to right, or from back to front when turned
  const a = w / 2, b = d / 2, t = y + h;
  if (turn) { k.solid([x + a, y, z + b], [x + a, y, z - b], [x, t, z - b], [x, t, z + b], col, i); k.solid([x - a, y, z - b], [x - a, y, z + b], [x, t, z + b], [x, t, z - b], col, i); for (const s of [-1, 1]) k.solid([x - s * a, y, z + s * b * 0.92], [x + s * a, y, z + s * b * 0.92], [x, t, z + s * b * 0.92], [x, t, z + s * b * 0.92], end, i); }
  else { k.solid([x - a, y, z + b], [x + a, y, z + b], [x + a, t, z], [x - a, t, z], col, i); k.solid([x + a, y, z - b], [x - a, y, z - b], [x - a, t, z], [x + a, t, z], col, i); for (const s of [-1, 1]) k.solid([x + s * a * 0.94, y, z + s * b], [x + s * a * 0.94, y, z - s * b], [x + s * a * 0.94, t, z], [x + s * a * 0.94, t, z], end, i); }
}
export function hip(k, x, y, z, w, d, h, col, i) {           // a roof that slopes on all four sides
  const a = w / 2, b = d / 2, r = Math.max(0, a - b), t = y + h, P = [[x - a, y, z + b], [x + a, y, z + b], [x + a, y, z - b], [x - a, y, z - b]], L = [x - r, t, z], R = [x + r, t, z];
  k.solid(P[0], P[1], R, L, col, i); k.solid(P[2], P[3], L, R, col, i); k.solid(P[1], P[2], R, R, col, i); k.solid(P[3], P[0], L, L, col, i);
}
export function balconies(k, x, y, z, w, h, d, n, i, { rail = '#e8edf0', out = 0.08, side = true, plants = 0 } = {}) {   // n floors of balconies along the front and the right side
  const s = h / n; for (let f = 1; f < n; f++) { const Y = y + f * s; k.box(x, Y, z + d / 2 + out / 2, w, Math.min(0.13, s * 0.36), out, rail, i); if (side) k.box(x + w / 2 + out / 2, Y, z, out, Math.min(0.13, s * 0.36), d, rail, i); if (k.rnd() < plants) k.box(x + (k.rnd() - 0.5) * w * 0.7, Y + 0.1, z + d / 2 + out * 0.6, 0.2, 0.09, 0.09, '#5b9a50', i); }
}
export function strips(k, x, y, z, w, h, d, n, col, i) {     // n dark bands of glass around a box, with light in some rooms at night
  const s = h / n, m = Math.max(2, Math.round(w / 0.3)), q = w / m, f0 = z + d / 2 + 0.014, X = x + w / 2 + 0.014;
  for (let f = 0; f < n; f++) { const Y = y + (f + 0.3) * s, t = Y + s * 0.5; k.box(x, Y, z, w + 0.02, s * 0.5, d + 0.02, col, i);
    for (let c = 0; c < m; c++) if (k.rnd() < 0.34) { const a = x - w / 2 + q * (c + 0.12), b = a + q * 0.76; k.glow([a, Y, f0], [b, Y, f0], [b, t, f0], [a, t, f0], ROOM, i); }
    for (const c of [-0.2, 0.2]) if (k.rnd() < 0.34) k.glow([X, Y, z + c * d + 0.12], [X, Y, z + c * d - 0.12], [X, t, z + c * d - 0.12], [X, t, z + c * d + 0.12], ROOM, i); }
}
export const tank = (k, x, y, z, r, h, col, i) => lathe(k, x, y, z, [[r, 0], [r, h], [0, h + r * 0.35]], col, i, 8);
export function lit(k, x, y, z, w, h, d, col, i) {           // a small box that shines at night
  const a = x - w / 2, b = x + w / 2, c = z - d / 2, e = z + d / 2, t = y + h;
  k.glow([a, y, e], [b, y, e], [b, t, e], [a, t, e], col, i); k.glow([b, y, e], [b, y, c], [b, t, c], [b, t, e], col, i); k.glow([b, y, c], [a, y, c], [a, t, c], [b, t, c], col, i); k.glow([a, y, c], [a, y, e], [a, t, e], [a, t, c], col, i); k.glow([a, t, e], [b, t, e], [b, t, c], [a, t, c], col, i);
}

export function row(x, W, each, draw) { const n = Math.max(1, Math.round(W / each)), w = W / n; for (let q = 0; q < n; q++) draw(x - W / 2 + w * (q + 0.5), w, q, n); }   // the same part side by side, about `each` wide
export function piers(k, x, y, z, w, h, d, n, col, i, t = 0.05) {   // upright lines on all four sides, n gaps on the front
  for (let q = 0; q <= n; q++) k.box(x + (q / n - 0.5) * w, y, z, t, h - 0.02, d + 0.07, col, i); const m = Math.max(1, Math.round((n * d) / w)); for (let q = 1; q < m; q++) k.box(x, y, z + (q / m - 0.5) * d, w + 0.07, h - 0.02, t, col, i);
}
export function slabs(k, x, y, z, w, h, d, n, col, i, t = 0.05, out = 0.08) { for (let f = 1; f <= n; f++) k.box(x, y + (f * h) / n - t, z, w + out, t, d + out, col, i); }   // the edge of every floor
export function flats(k, x, y, z, w, h, d, i, { wall = '#eef0ee', glass = '#7895a3', n = Math.max(3, Math.round(h / 0.4)), balcony = 1, ...rails } = {}) {   // floors of glass and wall with balconies; balcony: how much of the width has them
  k.box(x, y, z, w, h, d, wall, i); strips(k, x, y, z, w, h, d, n, glass, i); if (balcony) balconies(k, x, y, z, w * balcony, h, d, n, i, { side: false, ...rails });
}
export function podium(k, x, y, z, W, p, col, i, light = '#fff0cf', d = 1.06) { k.box(x, y, z, W, p, d, col, i); lit(k, x, y + p * 0.16, z, W * 0.9, p * 0.44, d + 0.02, light, i); k.box(x, y + p - 0.05, z, W + 0.04, 0.05, d + 0.04, '#f6f7f5', i); }   // shops at the foot of a tower
export function sash(k, x, y, z, w, h, d, n, m, col, i, frame) {   // small windows, n across and m floors, on all four sides
  const a = w / n, s = h / m; for (let f = 0; f < m; f++) { const Y = y + (f + 0.28) * s; for (let q = 0; q < n; q++) { const X = x + ((q + 0.5) / n - 0.5) * w; if (frame) k.box(X, Y - 0.025, z, a * 0.56, s * 0.5 + 0.05, d + 0.02, frame, i); if (k.rnd() < 0.3) lit(k, X, Y, z, a * 0.42, s * 0.5, d + 0.035, ROOM, i); else k.box(X, Y, z, a * 0.42, s * 0.5, d + 0.035, col, i); }
    const e = Math.max(1, Math.round(d / a)); for (let q = 0; q < e; q++) k.box(x, Y, z + ((q + 0.5) / e - 0.5) * d, w + 0.03, s * 0.5, (d / e) * 0.42, col, i); }
}
export function pavilion(k, x, y, z, w, d, h, roof, post, i) { k.box(x, y, z, w, 0.05, d, '#d8d8d0', i); for (const a of [-0.42, 0.42]) for (const b of [-0.42, 0.42]) k.box(x + a * w, y, z + b * d, 0.035, h * 0.62, 0.035, post, i); hip(k, x, y + h * 0.6, z, w * 1.25, d * 1.25, h * 0.4, roof, i); }

/* ---------- things on the street and in parks ---------- */
export function rock(k, x, y, z, r, i, col = '#8d9697') { lathe(k, x, y, z, [[r, 0], [r * 0.82, r * 0.6], [0, r]], col, i, 5); }
export function water(k, x, y, z, w, d, i, rim = '#e9eceb') { k.box(x, y, z, w + 0.09, 0.05, d + 0.09, rim, i); const a = w / 2, b = d / 2, t = y + 0.056; k.pool([x - a, t, z + b], [x + a, t, z + b], [x + a, t, z - b], [x - a, t, z - b], '#ffffff', i); }   // a pool with straight sides
export function court(k, x, y, z, w, d, col, i, hoops = true) {   // a sports court, with two hoops for basketball
  k.box(x, y, z, w, 0.025, d, col, i); for (const q of [-0.46, 0, 0.46]) k.box(x + q * w, y + 0.025, z, 0.014, 0.005, d * 0.9, '#ffffff', i); for (const q of [-0.45, 0.45]) k.box(x, y + 0.025, z + q * d, w * 0.92, 0.005, 0.014, '#ffffff', i);
  if (hoops) for (const s of [-1, 1]) { k.box(x + s * w * 0.45, y, z, 0.025, 0.36, 0.025, '#8b979d', i); k.box(x + s * w * 0.42, y + 0.3, z, 0.015, 0.12, 0.18, '#f6f8f8', i); }
}
export function stall(k, x, y, z, col, i, w = 0.42, goods = ['#6fae5a', '#e6c04a', '#d8574a']) {   // a market stall: goods on a table under a sloping cloth
  k.box(x, y, z, w, 0.15, 0.2, '#c9d2d4', i); goods.forEach((c, n) => k.box(x + ((n + 0.5) / goods.length - 0.5) * w * 0.92, y + 0.15, z, (w / goods.length) * 0.7, 0.045, 0.15, c, i)); for (const s of [-1, 1]) k.box(x + s * w * 0.48, y, z - 0.1, 0.02, 0.44, 0.02, '#8b979d', i); lit(k, x, y + 0.36, z - 0.05, w * 0.5, 0.02, 0.04, '#fff1cf', i);
  k.solid([x - w * 0.56, y + 0.36, z + 0.17], [x + w * 0.56, y + 0.36, z + 0.17], [x + w * 0.56, y + 0.47, z - 0.15], [x - w * 0.56, y + 0.47, z - 0.15], col, i);
}
export function stools(k, x, y, z, i, col = '#3f8fc0', table = '#d9dfe0') { k.box(x, y, z, 0.12, 0.08, 0.12, table, i); for (const [a, b] of [[-0.12, 0.02], [0.12, -0.02], [0.02, 0.13]]) k.box(x + a, y, z + b, 0.06, 0.05, 0.06, col, i); }
export function parasol(k, x, y, z, col, i, r = 0.15) { k.box(x, y, z, 0.02, 0.32, 0.02, '#e8edf0', i); lathe(k, x, y + 0.29, z, [[r, 0], [0, 0.09]], col, i, 8); k.box(x, y, z, 0.12, 0.11, 0.12, '#f4f6f6', i); }
export function hedge(k, x, y, z, w, d, i, h = 0.09) { k.box(x, y, z, w, h, d, '#4d8550', i); }
export function path(k, x, y, z, w, d, i, col = '#d9e0e4') { k.box(x, y, z, w, 0.025, d, col, i); }
export function basin(k, x, y, z, r, i, sides = 8, jet = 0.3) {   // a stone basin with a jet of water
  const p = (n, q, up) => { const a = ((n + 0.5) / sides) * 6.28319; return [x + Math.cos(a) * q, y + up, z + Math.sin(a) * q]; };
  lathe(k, x, y, z, [[r, 0], [r, 0.07], [r * 0.86, 0.07]], '#dfe3e2', i, sides); for (let n = 0; n < sides; n++) k.pool(p(n + 1, r, 0.055), p(n, r, 0.055), [x, y + 0.055, z], [x, y + 0.055, z], '#ffffff', i);
  if (jet) { k.box(x, y + 0.05, z, 0.02, jet, 0.02, '#f2fafd', i); for (let n = 0; n < 6; n++) { const a = n * 1.0472; k.beam([x, y + 0.04 + jet, z], [x + Math.cos(a) * r * 0.35, y + 0.08, z + Math.sin(a) * r * 0.35], 0.014, '#e2f2f8', i); } }
}
