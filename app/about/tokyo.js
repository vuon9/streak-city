// The About page of Tokyo, see hue.js for how it works.
export default {
  head: 'Tokyo, between the bay and Mount Fuji', intro: 'The biggest city of Japan, built from commits.',
  walk: {
    title: 'One walk from the tower to the bay',
    lead: 'Tokyo Tower stands on the left in its orange and white. Skytree rises at the back on the right, where the city meets the water. In front of it Rainbow Bridge crosses the bay to a small green island, and a big garden lies at its foot. A green train goes around the twelve months, and on a clear day Mount Fuji looks over all of it.',
    real: 'The lattice of both towers, the decks where you can stand, the two decks of the bridge and the round line of the train. The shapes are simplified.',
    squeezed: 'Distances. The two towers stand on different sides of the centre, and Mount Fuji is about 100 km to the southwest. Here all of them fit into one view.',
  },
  places: [
    { of: 'Tokyo Tower', local: '東京タワー, 1958', text: 'A lattice tower inspired by the Eiffel Tower, 333 m high. It was built to send radio and television. The main deck is at 150 m, the top deck at almost 250 m. In summer its lights are white, for the rest of the year they are orange.', link: 'https://en.wikipedia.org/wiki/Tokyo_Tower', shot: { t: [-27.6, 6.7, 5], r: 38, up: 14, turn: -30 } },
    { of: 'Mount Fuji', local: '富士山, 3,776 m', text: 'It last erupted in 1707. Snow covers the cone for about five months of the year, and most people climb it in July and August. The world heritage list calls it a "sacred place and source of artistic inspiration".', link: 'https://en.wikipedia.org/wiki/Mount_Fuji', shot: { t: [0, 10, -10], r: 62, up: 7, turn: -1 }, wide: true },
    { of: 'Tokyo Skytree', local: '東京スカイツリー, 2012', text: 'It starts on three legs and slowly turns into a round tube. The two decks are at 350 m and 450 m. A concrete column in its middle works against the shaking of an earthquake. Its white has a touch of blue.', link: 'https://en.wikipedia.org/wiki/Tokyo_Skytree', shot: { t: [27.6, 12.4, -8], r: 62, up: 14, turn: 24 } },
    { of: 'Rainbow Bridge', local: 'レインボーブリッジ, 1993', text: 'The upper deck is for the expressway. Below it are the tracks of the Yurikamome train, another road and two footpaths, so you can walk over the bay. The lamps on the cables use energy that the sun gave during the day.', link: 'https://en.wikipedia.org/wiki/Rainbow_Bridge_(Tokyo)', shot: { t: [36, 2, 20.5], r: 34, up: 16, turn: -24 }, wide: true },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a cherry tree or a small house. A busy day gets a building that Tokyo really has, from a thin house full of signs to a glass tower with a garden at its foot.',
    models: { house: 'A small house on a small plot.', shop: 'Every floor hangs out its own sign.', office: 'Stacked capsules with one round window each.', round: 'White floors behind round glass, a sign on the roof.', twin: 'Two granite towers on one base, like the city hall.', cocoon: 'Curved glass with white lines all around it.', sky: 'Soft glass that closes at the top like a bud.' },
  },
  moves: [['On the streets', 'Cars and taxis on the left side, delivery vans, buses and bicycles, and many people on foot.'], ['Around the city', 'The green train goes in a circle and always comes back.'], ['On the bay', 'The water moves under the bridge and around the garden island.'], ['After dark', 'Shop signs and thousands of windows light up, and both towers shine over the roofs.']],
  year: ['Ice', 'Plum blossom', 'Cherry blossom', 'New leaves', 'Wisteria', 'Hydrangea', 'The sea', 'Sunflowers', 'Pampas grass', 'Persimmons', 'Red maple', 'Pine'],
};
