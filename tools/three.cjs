// Rebuilds app/vendor/three.js with only the parts of three.js that the site uses: npm run three. Run it after a theme starts using a new THREE.Something.
const fs = require('fs'), path = require('path'), app = path.join(__dirname, '..', 'app'), files = ['.', 'themes'].flatMap((d) => fs.readdirSync(path.join(app, d)).filter((f) => f.endsWith('.js')).map((f) => path.join(app, d, f)));
const used = [...new Set(files.flatMap((f) => fs.readFileSync(f, 'utf8').match(/THREE\.[A-Z]\w*/g) ?? []))].map((n) => n.slice(6)).filter((n) => n !== 'OrbitControls').sort();
const code = `export { ${used.join(', ')} } from 'three'; export { OrbitControls } from 'three/addons/controls/OrbitControls.js';`;
require('esbuild').buildSync({ stdin: { contents: code, resolveDir: path.join(__dirname, '..') }, bundle: true, minify: true, format: 'esm', target: 'es2022', legalComments: 'none', banner: { js: '/* three.js 0.170.0, MIT licence, see three-LICENSE */' }, outfile: path.join(app, 'vendor', 'three.js') });
console.log(`${used.length} parts of three.js, ${Math.round(fs.statSync(path.join(app, 'vendor', 'three.js')).size / 1000)} kB`);
