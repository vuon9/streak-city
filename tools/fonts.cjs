// Downloads the fonts into app/fonts, each with only the characters of the cities that use it. Run it again after adding a city: npm run fonts
const fs = require('fs'), path = require('path'), app = path.join(__dirname, '..', 'app'), out = path.join(app, 'fonts');
(async () => {
  const read = (f) => fs.readFileSync(path.join(app, f), 'utf8'), ascii = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join(''), page = read('index.html') + read('page.js') + read('themes/index.js');
  const families = new Map(['Dela+Gothic+One', 'Zen+Kaku+Gothic+New:wght@500', 'Zen+Kaku+Gothic+New:wght@700'].map((f) => [f, ascii + page]));   // font: the text it must be able to write
  for (const t of ['themes', 'about'].flatMap((d) => fs.readdirSync(path.join(app, d)).filter((f) => f.endsWith('.js')).map((f) => read(`${d}/${f}`)))) for (const u of t.match(/https:\/\/fonts\.googleapis\.com\/css2\?[^'"]+/g) ?? []) for (const [, f] of new URL(u).search.matchAll(/family=([^&]+)/g)) families.set(f, (families.get(f) ?? ascii) + t);
  let css = ''; fs.mkdirSync(out, { recursive: true });
  for (const [f, words] of families) { const chars = [...new Set(words)].filter((c) => c >= ' ').sort().join(''), r = await fetch(`https://fonts.googleapis.com/css2?family=${f}&display=swap&text=${encodeURIComponent(chars)}`, { headers: { 'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36' } }); if (!r.ok) throw new Error(`${f}: ${r.status}`); const text = await r.text(), url = text.match(/url\(([^)]+)\)/)[1], name = f.replace(/\W+/g, '-').toLowerCase() + '.woff2'; fs.writeFileSync(path.join(out, name), Buffer.from(await (await fetch(url)).arrayBuffer())); css += text.replace(url, `./${name}`); console.log(name, Math.round(fs.statSync(path.join(out, name)).size / 1024), 'KB'); }
  fs.writeFileSync(path.join(out, 'fonts.css'), css);
})();
