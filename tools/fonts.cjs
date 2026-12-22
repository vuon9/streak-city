// Downloads the fonts into app/fonts, with only the characters that the page and the city themes use. Run it again after adding a city: npm run fonts
const fs = require('fs'), path = require('path'), app = path.join(__dirname, '..', 'app'), out = path.join(app, 'fonts');
(async () => {
  const files = ['index.html', ...fs.readdirSync(path.join(app, 'themes')).map((f) => 'themes/' + f)].map((f) => fs.readFileSync(path.join(app, f), 'utf8')), chars = [...new Set(files.join('') + Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join(''))].filter((c) => c >= ' ').sort().join('');
  const families = new Set(['Dela+Gothic+One', 'Zen+Kaku+Gothic+New:wght@500', 'Zen+Kaku+Gothic+New:wght@700']); for (const t of files) for (const u of t.match(/https:\/\/fonts\.googleapis\.com\/css2\?[^'"]+/g) ?? []) for (const f of new URL(u).search.matchAll(/family=([^&]+)/g)) families.add(f[1]);
  let css = ''; fs.mkdirSync(out, { recursive: true });
  for (const f of families) { const r = await fetch(`https://fonts.googleapis.com/css2?family=${f}&display=swap&text=${encodeURIComponent(chars)}`, { headers: { 'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36' } }); if (!r.ok) throw new Error(`${f}: ${r.status}`); const text = await r.text(), url = text.match(/url\(([^)]+)\)/)[1], name = f.replace(/\W+/g, '-').toLowerCase() + '.woff2'; fs.writeFileSync(path.join(out, name), Buffer.from(await (await fetch(url)).arrayBuffer())); css += text.replace(url, `./${name}`); console.log(name, Math.round(fs.statSync(path.join(out, name)).size / 1024), 'KB'); }
  fs.writeFileSync(path.join(out, 'fonts.css'), css);
})();
