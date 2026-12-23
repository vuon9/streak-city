// The About page of Shanghai, see hue.js for how it works.
export default {
  head: 'Shanghai, two shores of one river', intro: 'The city at the mouth of the Yangtze, built from commits.',
  walk: {
    title: 'One walk from the old shore to the new one',
    lead: 'The stone banks of the Bund stand on the right, with a clock tower and a green pyramid. Across the river rise the towers of Lujiazui: the pink pearls, the pagoda of steel, the one with an opening, and the one that turns. In front lies the teahouse of Yu Garden in its pond. On the left are plane trees, a brick house like a ship, and the pagoda of Longhua.',
    real: 'The two shores that look at each other, the order of the old banks, the four famous towers with their true heights to each other, and the bridge that turns nine times. The shapes are simplified.',
    squeezed: 'Distances. The Wukang Mansion and Longhua Temple are really a few kilometres away in the southwest, and Yu Garden is a short walk south of the Bund.',
  },
  places: [
    { of: 'The Bund', local: '外滩, 1.6 km', text: 'The house with the dome was built for a bank in 1923. The clock tower beside it belongs to the Customs House. The green pyramid is the Peace Hotel. A wall against floods lifts the walk at the river above the street.', link: 'https://en.wikipedia.org/wiki/The_Bund', shot: { t: [27.5, 4.6, 0.6], r: 33, up: 15, turn: 54 }, wide: true },
    { of: 'Wukang Mansion', local: '武康大楼, 1924', text: 'A house of flats on a sharp corner, like the bow of a ship. László Hudec drew it. It was first called the Normandie Apartments.', link: 'https://en.wikipedia.org/wiki/Wukang_Mansion', shot: { t: [-27.9, 2.4, 3.6], r: 24, up: 15, turn: 24 } },
    { of: 'Oriental Pearl Tower', local: '东方明珠, 468 m', text: 'A television tower with three large balls and some small ones. Until 2007 nothing in China was higher.', link: 'https://en.wikipedia.org/wiki/Oriental_Pearl_Tower', shot: { t: [49.8, 10.6, -17], r: 53, up: 13, turn: -24 } },
    { of: 'Shanghai Tower', local: '上海中心大厦, 2015', text: 'Nine parts stand on top of each other, and each has a garden of its own between two skins of glass. You can look out from 562 m.', link: 'https://en.wikipedia.org/wiki/Shanghai_Tower', shot: { t: [60, 12.6, -21], r: 62, up: 13, turn: 26 } },
    { of: 'Jin Mao Tower', local: '金茂大厦, 420 m', text: 'A pagoda of steel and glass from 1999. The number eight means good fortune here, so the tower has 88 floors.', link: 'https://en.wikipedia.org/wiki/Jin_Mao_Tower', shot: { t: [55, 8, -14.6], r: 41, up: 14, turn: 18 } },
    { of: 'Yu Garden', local: '豫园', text: 'You reach the teahouse from 1855 on a bridge that turns nine times. The pride of the garden is a grey stone full of holes, 3.3 m high. A story says that it once sank in the river with its boat and was pulled out again.', link: 'https://en.wikipedia.org/wiki/Yu_Garden', shot: { t: [-8, 1.8, 27.3], r: 18, up: 18, turn: -26 }, wide: true },
    { of: 'Longhua Temple', local: '龙华寺', text: 'The largest old temple of the city. Its pagoda of 40 m has a body of brick from the year 977. It is so fragile that nobody may climb it.', link: 'https://en.wikipedia.org/wiki/Longhua_Temple', shot: { t: [-27.8, 4.2, -8.2], r: 27, up: 16, turn: -46 } },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a white magnolia, the flower of the city, or a lane house with a gate of stone. Then come streets with shops below, tall flats with bay windows, and glass towers with trees between their parts.',
    models: { house: 'Brick walls, black doors, a stone gate.', shop: 'Shutters above, an awning below.', office: 'Bay windows and an arched crown.', round: 'White fins and a restaurant that turns.', twin: 'Two glass crowns that curve to each other.', cocoon: 'Stone below, a lantern of glass on top.', sky: 'Five parts with trees in the gaps.' },
  },
  moves: [['On the streets', 'Quiet electric scooters and shared bicycles under rows of plane trees.'], ['On the river', 'Boats pass between the old and the new shore.'], ['Around the city', 'A metro train with a green stripe goes around the twelve months.'], ['After dark', 'Warm light falls on the stone of the Bund, and the towers across the river shine in colour.']],
  year: ['Wintersweet', 'Lanterns', 'Magnolia', 'Peach blossom', 'Plane trees', 'Plum rain', 'Lotus', 'The river', 'Osmanthus', 'Copper roofs', 'Golden plane leaves', 'Winter evening'],
};
