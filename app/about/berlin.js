// The About page of Berlin, see hue.js for how it works.
export default {
  head: 'Berlin, a green city on the Spree', intro: 'The capital of Germany, built from commits.',
  walk: {
    title: 'One walk along the Spree',
    lead: 'The Brandenburg Gate and the parliament with its glass dome stand in front. On the left the golden figure looks over the trees of the Tiergarten, and the broken tower of the old church stands between its new parts of blue glass. On the right are the cathedral with its green domes and the television tower with its steel ball. A red bridge with two towers carries the yellow trains over the river.',
    real: 'The two rows of six columns, the way up inside the glass dome, the golden rows on the column, and the seven arches of the red bridge. The shapes are simplified.',
    squeezed: 'Distances. The red bridge is really about 5 km from the Brandenburg Gate, and the church is in the west of the city.',
  },
  places: [
    { of: 'Brandenburg Gate', local: 'Brandenburger Tor, 1791', text: 'Until 1989 nobody could walk through, because the Wall stood right in front of it. Now everybody does. It is 26 m high.', link: 'https://en.wikipedia.org/wiki/Brandenburg_Gate', shot: { t: [13.5, 2.3, 23.2], r: 23, up: 16, turn: 24 }, wide: true },
    { of: 'Fernsehturm', local: '1969, 368 m', text: 'The tallest thing in Germany. A lift takes 40 seconds to the ball, 203 m up, and the restaurant turns once in an hour. On a clear day you see 42 km.', link: 'https://en.wikipedia.org/wiki/Fernsehturm_Berlin', shot: { t: [28, 13, -4.6], r: 71, up: 13, turn: 22 } },
    { of: 'Reichstag', local: 'home of the Bundestag', text: 'The building is from 1894. The glass dome by Norman Foster came in 1999, and visitors walk up inside it, over the heads of the politicians.', link: 'https://en.wikipedia.org/wiki/Reichstag_building', shot: { t: [-9, 1.8, 22.6], r: 23, up: 18, turn: 22 }, wide: true },
    { of: 'Berlin Cathedral', local: 'Berliner Dom, 1905', text: 'The church of the kings of Prussia. Their family, the Hohenzollern, lies in the vault below.', link: 'https://en.wikipedia.org/wiki/Berlin_Cathedral', shot: { t: [40.4, 4.2, 17], r: 26, up: 15, turn: 20 } },
    { of: 'Victory Column', local: 'Siegessäule, 1873', text: 'Berliners call the golden figure Goldelse, golden Lizzy. The column is 67 m high and stood somewhere else until 1938.', link: 'https://en.wikipedia.org/wiki/Berlin_Victory_Column', shot: { t: [-28, 5.4, 27.6], r: 32, up: 15, turn: 24 } },
    { of: 'Oberbaum Bridge', local: 'Oberbaumbrücke, 1896', text: 'Two quarters meet here, Friedrichshain and Kreuzberg. In the time of the Wall it was a border crossing. The U-Bahn runs on top.', link: 'https://en.wikipedia.org/wiki/Oberbaum_Bridge', shot: { t: [40.6, 1.9, -8.9], r: 22, up: 16, turn: -22 } },
    { of: 'Memorial Church', local: 'Kaiser-Wilhelm-Gedächtniskirche', text: 'Bombs broke the old church in November 1943. The tower was kept as it was, and people call it the hollow tooth. The new church is from 1963.', link: 'https://en.wikipedia.org/wiki/Kaiser_Wilhelm_Memorial_Church', shot: { t: [-30, 4.6, 4], r: 27, up: 15, turn: 20 } },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a linden tree or a small house in a garden suburb. Then come the Altbau, a tall old house with a Späti, the shop that is open late, the panel-built flats, and towers of brick, glass and steel.',
    models: { house: 'A small house in a garden suburb.', shop: 'An old house, a late shop below.', office: 'Flats made of large concrete panels.', round: 'Glass with a half-round front.', twin: 'Dark brick with a lit, pointed top.', cocoon: 'Gardens that wind up like a stair.', sky: 'A pleated coat of steel and glass.', garden: 'A playground of the neighbourhood.', pond: 'A lake to swim in.', meadow: 'A gravel path under lindens.' },
  },
  moves: [['On the streets', 'More bicycles than cars, and a currywurst stand at the corner.'], ['On the Spree', 'Flat boats that fit under the bridges, and a pool that floats in the river.'], ['Around the city', 'A train in ochre and red goes around the twelve months.'], ['After dark', 'Gas lamps and round columns with posters light the pavements.']],
  year: ['Lake ice', 'Winter sky', 'Crocus', 'Birch', 'Lilac', 'Linden', 'Open-air pool', 'Cornflowers', 'Poppies', 'Golden leaves', 'Rain', 'Fir'],
};
