---
name: new-city
description: Builds a new city for Streak City as one theme file, with its landmarks, local buildings, land, far background and flat picture. Use when someone asks to add, redraw or fix a city.
---
# Build a new city

A city is one file, `app/themes/<id>.js` (small letters and dashes, like `da-nang.js`), plus one line in `app/themes/index.js`. The goal: someone from that place recognises it from the picture without reading the title, and feels proud of it.

## Steps

1. **Learn the place.** Look up real photos and facts before drawing: its 4 to 7 most loved landmarks with their true shapes and proportions, what its ordinary houses, shops and high-rises look like, its river, coast or hills, its trees, its public transport, how crowded it is (people per km2), and what stands on its horizon.
2. **Sort what you found.** Famous places are `landmarks`. Ordinary buildings are the commit towers (`models`). The mountain or skyline far away is the `backdrop`.
3. **Copy the nearest city.** `tokyo.js` is the reference for structure, `da-nang.js` for a beach, `beijing.js` for a city on land, `hanoi.js` for a river. Change every field. For the variety of `more` and `kerb`, read the city nearest in kind: `bangkok.js` and `singapore.js` for the tropics, `kyoto.js` for old wooden streets, `new-york.js` for brick and glass, `los-angeles.js` and `miami.js` for palms and a beach.
4. **Add it to the list** in `app/themes/index.js`: `id`, `city`, `country` (two letters), `area` (one of `AREAS`) and `at` (latitude, longitude). The globe, the first city for visitors and the city cards follow from that line.
5. **Run `npm install`, then `npm run fonts`** if the city uses a new font or new characters.
6. **Draw first, write second.** Write `tells` while you draw. Write `secrets`, the `is` lines and the About page, `app/about/<id>.js`, once the landmarks stand still, because the texts say what stands where. See "The About page" below.
7. **Look, fix, repeat.** `npm start` and open `#<id>`, then `npm run check -- <id>` (12 pictures in `shots/`) and `npm run cut -- <id>`. Open every picture, and follow every street and bridge with your eyes to both ends.

## Rules that make it good

- **Landmarks are whole.** Nothing iconic may be sliced by the edge of the block. If a bridge or palace is too big, draw it smaller, turn it or move it (`resize`), or make the block larger. Only ground, water and roads may run off the edge. `npm run cut -- <id>` must list nothing else.
- **Every street leads somewhere.** A street or bridge never just stops. Each end runs into the streets around the months, joins another street, leaves at the edge of the block, or ends in a turning circle. That goes for both ends: the pavement beside the street is not the street, and a bridge to an island needs a road there too. Footbridges and boardwalks may end on a pavement, a path or a square. Draw the links with `roads`, not by hand in `landmarks`. `npm run roads -- <id>` must find nothing.
- **Landmarks are seen.** The usual view comes from the front right, a little above. A low landmark behind the towers is hidden: put it at the right or in front, and tall ones at the back.
- **Towers are buildings the city really has**, clearly different from the landmarks. Never turn a symbol, a food, an animal or a landmark into a tower.
- **A pin on every famous place.** `places` lists the landmarks people can visit, 3 to 7 for a city. Each gets a small pin that shows its name and opens it on Google Maps. A theme never holds a link or a key: the page builds the address from the name.
- **No two blocks alike.** Research the ordinary streets as carefully as the landmarks: which decades the houses, shops and flats come from, what parks people use, which trees line the streets, what stands at a corner. Those become `more` and `kerb`.
- **Its own small buildings.** `house` and `shop` fill most of the picture. A city that only swaps landmarks looks like Tokyo in another colour. Give it its own `round`, `twin`, `cocoon` and `sky` too.
- **Cool colours.** Skies, streets, water, windows at night and ordinary towers are blue, teal, white or grey. Orange, red, gold and brown only where the real city has them: a landmark, brick, red earth, sand, a real taxi.
- **A far background, always.** A mountain, hills or a hazy skyline that belongs to the place.
- **Water moves, boats sail, people walk.** Many parks and trees.
- **No real logos or brand names**, and no copied artwork or text. Shop signs use invented or everyday words.
- **The same on every load.** Use `rnd()`, never `Math.random`.
- **Nothing in the same place twice.** Two surfaces at exactly the same height or depth flicker while the city turns. `app/layers.js` lifts the smaller one for everything drawn with the kit's shapes and for flat `slab` ground. It does not know your own meshes (`add` with another geometry, `InstancedMesh`, glass), so keep those at least 0.01 away from the surface they touch: a roof line 0.01 above the roof, a glass box that starts 0.01 above its base. `npm run check -- <id>` finds what is left and paints it pink in `shots/<id>-flicker.jpg`.
- **Nothing to look into.** The block is cut at its four sides, and people look at it from behind and from low down too. Ground that reaches the edge gets the earth wall below it if it uses `parkMat`, or if you set `userData.land = true` on a mesh with a material of its own (a plateau, a raised river). A house, a bush or a rock must end before the edge, not be cut open by it. The walls of a tower built from corners go round anticlockwise seen from outside, a `LatheGeometry` goes from bottom to top; the other way round you see its inside. `npm run check -- <id>` looks from 8 sides, low and high, and paints what is open pink in `shots/<id>-hollow.jpg`.
- **Keep it light.** Most shapes should come from `box`, `block`, `beam`, `solid` and `rounded`, which are merged into a few meshes. Repeated things outside the city are one `InstancedMesh`. Stay near 400,000 triangles, 120 objects and 75 KB of drawing code (the words of `tells` and `secrets` come on top). Write a small helper for everything you draw twice, and look in `app/parts.js` first. Hills under the months (`terrain`) cost about 100,000 triangles, so leave them out if nobody sees them in the usual view.

## The map

`x` goes right, `z` comes toward the viewer, `y` is up. The months cover x -20 to 20 and z -13 to 13. The train loop runs at x = ±22.7 and z = ±15.7. The city's own ground is 65 by 36 with its top at y = 0. Water and the land around it are at y = -1.2.

- Left landmarks: around x = -27.6. Right landmarks: around x = 27.6. Each side has about 8 by 28 of free ground.
- Front right, x 40 to 55 and z 21 to 33: a good place for a small island with a bridge.
- Behind the city, z -18 and further back: a river with a big bridge, or hills.
- Keep landmarks under about 26 high, and the ground in front of the months low, or it hides the street names.

`block: { size: [left, right, back, front], land: ['left', 'back'] }` says where the block is cut out of the earth, and on which sides the land goes on to the edge. On the other sides there is a coast. The soil on the four sides follows the ground by itself. Without `block` it is `[-36, 55.5, -21, 34]` with land on the left and at the back. `sea: false` is for a city on land, `beach: true` adds a sand slope into the sea.

## The theme file

| Field | What it is |
| --- | --- |
| `id`, `city`, `country` | `id` equals the file name |
| `signFont`, `fontUrl`, `fontSample` | A Google Font for street names and signs that covers the city's script. `fontSample` holds every character the signs use. Take a font that is already in `app/fonts/fonts.css` if one covers the script, because every new font costs loading time. Not every font has every letter (Righteous has no Ñ), so look at the signs in the picture |
| `streetName(name, m)` | The text painted on the street, `m` is 0 to 11. The short English month and at most about 4 more characters. Leave it out for English only |
| `quiet`, `quietLine` | What grows on a day with no commits |
| `modelNames` | Local names for the towers, such as `{ house: 'Tube house' }` |
| `monthColors`, `darkText` | 12 colours after the city's seasons. Neighbours in the 4 by 3 grid must differ. `darkText` lists the months too light for white text |
| `look.day`, `look.night` | Sky (`top`, `low`), `water`, `land`, `road`, `plot`, `park`, light (`sun`, `sunI`, `hemi`, `hemiSky`, `hemiGround`, `glow`), windows `win`, signs `neon`, leaves `quiet` and `trees`. Your own keys reach `onMode` |
| `paint`, `roofs`, `offices` | Wall and roof colours |
| `signs` | Exactly 8 shop signs, `[word, background, ink]`, written top to bottom, one letter below the other. Joined scripts break that way (Arabic, Urdu, Persian, Bengali, Hindi, Tamil, Gujarati): split the word into whole syllables, `[['चा', 'य'], background, ink]` as in `delhi.js`, or draw whole words as `lahore.js` does. Names of shops and brands are not signs, everyday words are |
| `terrain` | The shape of the ground under the 12 months: `[['hill', x, z, r, h], ['ridge', [x, z], [x, z], r, h], ['slope', h, side], ['steps', h, side], ['waves', h]]`, see `app/land.js`. The parts add up. `h` up to about 8 reads well between the towers. Only for a city that has hills: real height differences under about 30 m within 3 km of the centre are flat, so leave it out. The city is drawn flat and lifted afterwards, so models and landmarks need no change; at the landmarks on the sides (`x` past ±24.5, `z` past ±18) the ground is 0 as before. `side` is where it is high, `back` if left out. Look at it from behind too. A hill must not hide a famous place in the usual view: `npm run snap -- <id>` measures it |
| `line` | Colours of the loop train, tram or metro. With `sky: 'deck'` it runs on a raised track with two rails, with `sky: 'beam'` on the beam of a monorail. Use it only where the real line runs above the streets. Only for a city that has one: leave it out, here and in `flat`, and give `street.loop` the vehicles that drive there instead (see Da Nang) |
| `density` | People per km2. It decides how many people walk |
| `street` | `{ left, blocks, ring, people, paint }`. `left: true` drives on the left. `blocks` and `ring`: vehicles for each month and on the outer road, from car, taxi, bus, tallbus, van, scooter, bicycle, cyclo, rickshaw. `people`: person, cone (leaf hat), parasol. Never draw still cars or people |
| `roads` | The streets outside the months, which tie every bridge to the city: `[{ w: 1.7, path: [[x, z], [x, z], ...] }, { w: 1.2, circle: [x, z, rx, rz] }]`. A path is a smooth curve through its points. Begin it on the city street, at x = ±21 or z = ±14 (x = ±22 or z = ±15 without a `line`), keep it clear of buildings, and end it under the deck of the bridge, on another road or just past the edge of the block. `circle` is a turning circle or a loop. It follows the ground by itself; a third number in a point lifts it to the deck of a high bridge (its height minus 0.1), and between two lifted points it is a bridge. It climbs at most 1 in 3, so give a high bridge a long ramp, or set `steep`. So a bridge needs no ramps of its own: start the road at the end of the deck, lifted, and `tokyo.js` shows both ends. `paint: '#d9ccb0'` makes it a footpath in that colour. Give the deck of a bridge the grey of the street |
| `ends` | `[[x, z], ...]`: places that `npm run roads` reports although they are right, such as a dark roof, a tunnel, or a road that goes on over a bridge of pale stone. Only add one after you looked at it up close |
| `landmarks(kit)`, `trees(kit)` | Landmarks and ground; trees in the parks |
| `places` | The famous places that get a pin: `[{ name: 'Tokyo Tower', at: [-27.6, 14.8, 5] }]`. `at` is just above the top of the landmark, in the coordinates of `landmarks`. `far: true` is for a place drawn in `backdrop`: put `at` on its body, low enough to stay clear of the title. `find` is what Google Maps looks for; without it that is the name and the city. Use it when the name alone is not clear, with the local spelling if that is what people search for: `find: 'Chùa Sắc tứ Khải Đoan, Buôn Ma Thuột'` |
| `tells` | What each model and its other versions in `more` are, shown to the person who walks past: `{ house: ['Tube house\|Narrow, deep and tall', null] }`, a name and one line about it, in the same order as the versions. `null` is the first one again. Give each of the `places` one line too: `is: 'Radio and TV tower from 1958, 333 metres high'`, with every fact checked |
| `secrets` | 12 short stories about the city that a walking person finds at random places: `[{ kind, sign, title, text, link }]`. `kind`: `shop` (food), `plaque` (history), `gem` (what people are proud of) or `lantern` (customs and legends). `sign` is the name on the board and must differ from the others. `text` is two or three simple sentences, and `link` is the page where you checked every fact in it. Never write one from memory. Legends are told as legends |
| `backdrop({ THREE, far, onMode, rnd })` | The far background. Add it to `far`, around z = -520, with its feet near y = -4 and its top 40 to 70 high, mostly right of the middle. Use `MeshBasicMaterial` and fade its feet into `low`, the colour of the horizon that `onMode` passes. It is drawn behind everything and never cut |
| `models` | Your own towers and parks: `house` (1 commit), `garden` (2), `shop` (3 to 5), `pond` (6 to 8), `office` (9), `round` (25), `twin` (50), `cocoon` (100), `sky` (200), `tree` (0) and `meadow` (quiet days in a row) |
| `heightFor(n, choice)` | Only for a low city like Hue: the height of a day with `n` commits, in place of the shared heights. The biggest days then need more roofs, courts and light instead of height. Its `flat` has `low(...)`, which draws a week, and `rest(...)` for a week without commits |
| `more` | Other versions of the same models: `more: { house: [fn, fn], shop: [...], garden: [...] }`. They take turns with `models` from day to day, `null` is the first version again, and the guide shows the first. Two or three versions of `house`, `shop` and `office`, a second `round`, `twin` and `cocoon`, and the city's own `garden`, `pond`, `tree` and `meadow` keep a block from repeating itself. `corner` draws a place that belongs to no day, such as a kiosk or a food cart, and gets no `i` |
| `kerb` | Life along the pavements and the quay: `light` (colour of the lamp light on the road), `lamp(kit, x, y, z)`, `tree(kit, x, y, z, size = 1)`, and if the city has them `quay` (a list of small things for the pavement at the water: benches, parasols, book stalls; leave it out for a beach or a city on land), `side(kit, x, y, z0, z1)` (poles and wires), `skip` (x of bridges at the quay), `birds` (colour). Keep it thin: the pavement is 0.2 wide |
| `flat` | The flat picture as SVG: colours in `flat.look`, plus `back` and `landmarks`, which return SVG text. 840 wide, the ground line is `y = G`. Keep the top left (0 to 440 by 0 to 65) free for the title, and the top right (from 635, down to 45) for the city name. That goes for the sun, the moon and thin tips of towers too |

A model is `(kit, x, y, z, W, h, i)`: the centre, the ground, the width, the height, and `i`, which every shape must pass on so that pointing at the day works. `W` is about 1.06 for one day and wider for a streak. The depth stays under 1.1, and the model must reach height `h`, which can be as low as 0.6 for `house`, 2.3 for `office`, 3.4 for `round`, 4.2 for `twin`, 5.1 for `cocoon` and 6 for `sky`.

## The drawing kit

In models and landmarks:

- `box(x, y, z, w, h, d, colour, i)`: `y` is the bottom. `block(...)`: the same with windows that light up at night.
- `beam([x, y, z], [x, y, z], thickness, colour, i)`: a strut between two points.
- `rounded(x, y, z, h, rx, rz, shape, colour, i, rows, sides)`: a round body with windows, `shape(t)` is the radius from bottom (0) to top (1).
- `solid(a, b, c, d, colour, i)`, `wall(...)`: one face with four corners, counter-clockwise from outside. Repeat a corner for a triangle.
- `glow(...)`: like `solid`, lit in its own colour at night. `sign(a, b, c, d, k, i)`: shop sign number `k` (0 to 7), from the bottom left corner.
- `mast(x, y, z, length, i)`, `beacon(x, y, z)`: an antenna with a red light, or only the light.
- `lawn(x, y, z, w, d, i)`, `quietTree(x, y, z, size)`, `greenTree(...)`, `rnd()`, `pick(list)`.

- `pond(x, y, z, rx, rz, i)`, `bench(x, y, z, i)`, `flowers(x, y, z, w, d, i)`, `pool(a, b, c, d, colour, i)`: parts of a park. `pool` is one face of water.
- From `app/parts.js`, with the kit as first argument: `tree` (round, cone, tall, flat, box), `palm`, `pine`, `gable`, `hip`, `balconies`, `strips` (bands of glass with some rooms lit at night), `tank`, `lit` (a box that shines at night), `lathe`, `parasol`, `hedge`, `path`, `basin`, `willow`, `banyan`, `bamboo`, `row` (repeats a drawing over the width of a streak), `piers` (upright ribs), `slabs` (floor edges), `flats` (a block of flats with balconies), `podium` (a lit ground floor), `sash` (rows of framed windows), `pavilion`, `rock`, `water`, `court`, `stall`, `stools`. Look there before drawing your own.

Mistakes that are easy to make:

- A triangle drawn with `solid` repeats its third corner, `solid(a, b, c, c)`. With the first corner repeated it turns black.
- A one-day `twin` leaves only about 0.42 for each tower. Take the number of ribs and windows from the width, or a narrow tower looks like a plank.
- When a name from `parts.js` already exists in the theme, rename the import: `import { palm as palmTree } from '../parts.js'`.
- The outermost ribs of `piers` hide the windows of the end walls. Pass a width about 0.04 smaller.
- `gable(..., turn = true)` takes its width across the ridge.
- `resize` keeps y = -1.2 as the ground. A model at size `s` that stands on the city ground (y = 0) must be drawn at y = -1.2 * (s - 1) / s. It does not move `lawn` and `pool`, so draw those outside of it.
- `sail` makes a boat smaller near the ends of its path, so keep both ends out of the usual view.
- Small ornaments on a roof (a finial, a pair of golden fish) look like toys when they are too large. Keep them true to size, even if you hardly see them.
- When you are not sure of a detail, leave it out. A simple shape is better than a wrong one.

Only in `landmarks` and `trees`:

- `add(geometry, material, x, y, z)`, `slab(w, d, corner, h)`, `std({ color })`, `parkMat`, `waterMat`, `landMat`, `scene`, `THREE`.
- `onMode((mode, colours, low, top) => ...)`: runs on every change between day and night.
- `resize(size, [x, z], [X, Z], () => { ... })`: draws what is inside at another size, with the point `[x, z]` moved to `[X, Z]`.
- `onRoad(x, z, margin)`: true on or near a road of `roads`. Leave out scattered houses and trees there; `greenTree` and `quietTree` do it by themselves.
- `inside(x, z, margin)`: true when a point is on the block. Use it for scattered houses, so none is cut.
- `water(material, { flow: [x, z], scale, fall })`: makes any material move like water. `fall: 1` is a waterfall. The person who walks swims in everything drawn with it, at any height, and stands on everything else: draw every lake, pond and pool with `water` or `pool`, never as a blue plate.
- `sail([[x, z], [x, z]], speed, () => { ... })`: a boat, drawn at 0,0 with its bow towards +x and the water at y = -1.2. It turns back before the edge by itself. `bob(mesh)` rocks something that stays.

## The About page

The "i" beside the title opens a page that explains the city. `app/about/index.html` is shared; the city only has `app/about/<id>.js` and `about: true` on its line in `themes/index.js`. Copy `app/about/kyoto.js` and change every field.

- `head`, `intro`: the title and one short line that ends in "built from commits."
- `walk`: `lead` walks through the block as you see it from the front, `real` says what is true to the original, `squeezed` says honestly what is not (distances, sides, order).
- `places`: one for every pin. `of` is the name of the pin, `local` the name in the local language, a year or a height, `link` the page where you read the facts, `shot` where the picture is taken from.
- `homes`: `lead` and one line for each model (`house`, `shop`, `office`, `round`, `twin`, `cocoon`, `sky`, and `garden`, `pond`, `meadow` if they are special). `moves`: four pairs, the last one is "After dark". `year`: twelve names for `monthColors`.
- **Facts are checked.** Open the page behind `link` and read it before you write a number, a year or a name. If the page does not say it, leave it out.
- **No spoilers.** Do not tell any of the 12 `secrets`. People find them by playing.
- **Simple words, short sentences.** The city is what matters, not the code. Say nothing that is only true on a map: describe what stands in this block.
- **Pictures.** Before the file exists, `npm run about -- <id>` puts every pin from 4 directions on one sheet, with the `shot` to copy. Pick the direction where nothing stands in front, then run it again to see the page's own pictures. A tall tower needs a larger `r`, a place on the horizon `t: [0, 10, -10]`, `r: 58`, `up: 7`. Some bridges look best from behind (`turn` near 150).
- **Full rows.** The page has 3 columns: a normal place fills 1, `wide: true` 2, `full: true` 3. Put them in an order that leaves no gap.
- Run `npm run fonts` afterwards, then `npm run check -- <id>`: every pin must have a text, and nothing may be wider than the screen.

## Done means

- `npm run check -- <id>` says "No problems" and you looked at all 12 pictures, day and night, skyline and above, at each height.
- `npm run cut -- <id>` lists nothing but ground, water or roads.
- `npm run roads -- <id>` says "every street is joined", and you looked at both ends of every street and bridge up close, from above and from the side. The tool sees only surfaces in the grey of a street, so check pale, wooden and brick bridges yourself.
- You turned the city all the way around: every landmark stands on the ground, none floats, none is hidden from everywhere.
- You zoomed in to the street, by day and by night: no black faces, nothing hangs in the air, and neighbouring days look different.
- Every pin sits on its landmark, none hides behind the title, and the search text finds the right place on Google Maps.
- The About page has a text and a clear picture for every pin, and every fact is on the page it links to.
- The flat picture shows the same landmarks and its title is readable.
- The city differs from every other city at first glance.
