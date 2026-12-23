// What the thing in front of the walking person is: a famous place, or one of the buildings and parks of the city.
//   places: [{ name, at, is: 'what it is, in one line' }]
//   tells: { house: ['Tube house|narrow, deep and tall', ...] }   name|more about it, for each model and its other versions in `more`, in the same order; null is the first one again
const FAN = [0, 0.2, -0.2, 0.42, -0.42], NEAR = 5, HIGH = 14, WIDE = 0.3;   // the directions tried in turn; how far a building is told on the street and from the air; how far from the middle of the view a famous place may be
const turn = (a) => Math.atan2(Math.sin(a), Math.cos(a));
export function ahead({ theme, sites, backEye }, cast, { x, y, z, yaw, tilt, flying }) {
  const Y = y + 0.33, off = (dx, dz) => Math.abs(turn(Math.atan2(-dx, -dz) - yaw)); let best = null, least = 9;
  for (const p of theme.places ?? []) {                      // the famous place closest to the middle of the view that nothing hides
    const [dx, dy, dz] = p.at.map((q, i) => q - (p.far ? backEye : [x, Y, z])[i]), flat = Math.hypot(dx, dz), a = off(dx, dz), score = a + flat / (p.far ? 400 : 80); if (score > least || a > Math.max(WIDE, Math.atan(2.5 / flat)) || (!p.far && flat > 70)) continue;
    const long = Math.hypot(dx, dy, dz), hit = cast(x, Y, z, dx / long, dy / long, dz / long, p.far ? 200 : long); if (hit && (p.far || (long - hit.t) * (flat / long) > 5)) continue;   // its own walls hide nothing
    least = score; best = p;
  }
  if (best) return { name: best.name, text: best.is ?? '' };
  for (const down of [flying ? tilt : 0, flying ? tilt + 0.25 : 0.1]) for (const a of FAN) {
    const u = Math.cos(down), dx = -Math.sin(yaw + a) * u, dz = -Math.cos(yaw + a) * u, dy = -Math.sin(down), hit = cast(x, Y, z, dx, dy, dz, flying ? HIGH : NEAR); if (!hit) continue;
    const X = x + dx * (hit.t + 0.02), Z = z + dz * (hit.t + 0.02), s = sites.find((s) => s.model && Math.abs(X - s.x) < s.w / 2 && Math.abs(Z - s.z) < 0.58); if (!s) continue;
    const all = theme.tells?.[s.model] ?? [], [name, text = ''] = (all[s.turn % ((theme.more?.[s.model]?.length ?? 0) + 1)] ?? all[0] ?? theme.modelNames[s.model] ?? (s.model === 'tree' ? theme.quiet : '')).split('|'); if (name) return { name, text };
  }
  return null;
}
