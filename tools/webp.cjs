// Puts single WebP pictures (as buffers) one after the other into one moving WebP that repeats for ever.
const chunk = (name, data) => { const head = Buffer.alloc(8); head.write(name); head.writeUInt32LE(data.length, 4); return Buffer.concat([head, data, Buffer.alloc(data.length % 2)]); };
const image = (p) => { const keep = []; for (let i = 12; i < p.length; ) { const end = i + 8 + p.readUInt32LE(i + 4), next = end + (end % 2); if (/^(ALPH|VP8 |VP8L)$/.test(p.toString('latin1', i, i + 4))) keep.push(p.subarray(i, next)); i = next; } return Buffer.concat(keep); };   // only the picture itself, without colour profiles
module.exports = function moving(pictures, w, h, ms) {
  const size = Buffer.alloc(6); size.writeUIntLE(w - 1, 0, 3); size.writeUIntLE(h - 1, 3, 3);
  const time = Buffer.alloc(4); time.writeUIntLE(ms, 0, 3); time[3] = 2;                         // 2: replace the picture before, do not mix with it
  const frames = pictures.map((p) => chunk('ANMF', Buffer.concat([Buffer.alloc(6), size, time, image(p)])));
  const body = Buffer.concat([Buffer.from('WEBP'), chunk('VP8X', Buffer.concat([Buffer.from([2, 0, 0, 0]), size])), chunk('ANIM', Buffer.alloc(6)), ...frames]);
  return chunk('RIFF', body);
};
