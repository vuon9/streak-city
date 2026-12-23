// The About page of Kyoto, see hue.js for how it works.
export default {
  head: 'Kyoto, temples between green hills', intro: 'The old capital of Japan, built from commits.',
  walk: {
    title: 'One walk from the pagoda to the river',
    lead: 'The five roofs of Tō-ji stand on the left, and behind them a path of orange gates climbs a wooded hill. On the right the Golden Pavilion looks at itself in its pond, with white Kyoto Tower above it. A long low bridge crosses the river in front, as at Arashiyama. Hills close the city on three sides, and on one of them the sign 大 burns.',
    real: 'The five roofs of the pagoda, the plain first floor and the two golden floors of the pavilion, the gates that stand close together, and the low town around the centre. The shapes are simplified.',
    squeezed: 'Distances and heights. The Golden Pavilion is in the northwest, the gates are in the south and the bridge is at the western edge. And the real centre of Kyoto has no towers as tall as the ones that your busy days build.',
  },
  places: [
    { of: 'Kyoto Tower', local: '京都タワー, 1964', text: 'White steel sheets, welded together over rings, so there is no lattice to see. The shape is a Japanese candle. You can look out from 100 m. When it was new, some people found it too modern for this city.', link: 'https://en.wikipedia.org/wiki/Kyoto_Tower', shot: { t: [27.6, 10.4, -8], r: 54, up: 14, turn: 24 } },
    { of: 'To-ji Temple', local: '東寺, the East Temple', text: 'It stood at the southern gate of the old capital. The pagoda has been destroyed and built again four times. The one you see today is from 1643.', link: 'https://en.wikipedia.org/wiki/T%C5%8D-ji', shot: { t: [-27.6, 7.4, 4.5], r: 41, up: 14, turn: -44 } },
    { of: 'Kinkaku-ji', local: '金閣寺, the Golden Pavilion', text: 'Each floor has a style of its own: a palace of plain wood and white plaster below, a house of warriors in the middle, a Zen hall on top. A bronze phoenix stands on the roof. There are ten small islands in the Mirror Pond.', link: 'https://en.wikipedia.org/wiki/Kinkaku-ji', shot: { t: [26.7, 2.5, 2.6], r: 20, up: 17, turn: 24 } },
    { of: 'Fushimi Inari Shrine', local: '伏見稲荷大社, 711', text: 'The paths under the orange gates go up a mountain of 233 m. All the trails together are 4 km long, and the way up takes about two hours.', link: 'https://en.wikipedia.org/wiki/Fushimi_Inari-taisha', shot: { t: [-27.8, 2.2, -8], r: 19, up: 22, turn: -28 } },
    { of: 'Togetsukyo Bridge', local: '渡月橋, 155 m', text: 'The name means the moon crossing. Emperor Kameyama sat in a boat at night and thought that the moon was walking over the bridge. The first one was built in 836. The bridge of today is from 1934, with rails of cypress wood.', link: 'https://www.japan.travel/en/spot/72/', shot: { t: [21, 0.2, 24], r: 30, up: 17, turn: -56 }, wide: true },
  ],
  homes: {
    title: 'More commits, more roofs', lead: 'A quiet day is a maple tree or a machiya, the old wooden town house. Busier days get teahouses, brick banks and buildings of timber with a skirt of tiles every few floors.',
    models: { house: 'A lattice front and two rows of tiles.', shop: 'A teahouse with lanterns at the door.', office: 'Wooden posts all the way up.', round: 'Red brick with bands of stone.', twin: 'Two wings behind timber lattice.', cocoon: 'Glass and steel with a big stair.', sky: 'Flats that step back, with gardens on the roofs.' },
  },
  moves: [['On the streets', 'Bicycles, buses and rickshaws, and people under paper parasols.'], ['Around the city', 'A dark red train goes around the twelve months.'], ['At the corners', 'Small street shrines for a stone saint, willows, maples and low wooden lamps.'], ['After dark', 'Light falls on the temples from below, and the fire of 大 glows on the hill.']],
  year: ['Snow', 'Plum blossom', 'Rape blossom', 'Cherry blossom', 'New leaves', 'Irises', 'Terraces at the river', 'The fire of 大', 'Harvest moon', 'Matcha', 'Maple', 'Ink'],
};
