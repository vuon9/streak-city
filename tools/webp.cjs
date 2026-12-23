// Puts single WebP pictures one after the other into one moving WebP that repeats for ever. A picture is a buffer, or { data, x, y, w, h } when it changes only that part (x and y even) and lets the picture before show through.
const chunk = (name, data) => { const head = Buffer.alloc(8); head.write(name); head.writeUInt32LE(data.length, 4); return Buffer.concat([head, data, Buffer.alloc(data.length % 2)]); };
const image = (p) => { const keep = []; for (let i = 12; i < p.length; ) { const end = i + 8 + p.readUInt32LE(i + 4), next = end + (end % 2); if (/^(ALPH|VP8 |VP8L)$/.test(p.toString('latin1', i, i + 4))) keep.push(p.subarray(i, next)); i = next; } return Buffer.concat(keep); };   // only the picture itself, without colour profiles
module.exports = function moving(pictures, w, h, ms) {
  const size = Buffer.alloc(6); size.writeUIntLE(w - 1, 0, 3); size.writeUIntLE(h - 1, 3, 3);
  const frames = pictures.map((p) => {
    const part = !Buffer.isBuffer(p), at = Buffer.alloc(16), { x, y, w: a, h: b } = part ? p : { x: 0, y: 0, w, h }; [x / 2, y / 2, a - 1, b - 1, ms].forEach((v, i) => at.writeUIntLE(v, i * 3, 3)); at[15] = part ? 0 : 2;   // 2: replace the picture before, do not mix with it
    return chunk('ANMF', Buffer.concat([at, image(part ? p.data : p)]));
  });
  const body = Buffer.concat([Buffer.from('WEBP'), chunk('VP8X', Buffer.concat([Buffer.from([pictures.every(Buffer.isBuffer) ? 2 : 18, 0, 0, 0]), size])), chunk('ANIM', Buffer.alloc(6)), ...frames]);
  return chunk('RIFF', body);
};
