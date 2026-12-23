// The About page of Sydney, see hue.js for how it works.
export default {
  head: 'Sydney, white shells on blue water', intro: 'The harbour city, built from commits.',
  walk: {
    title: 'One walk around the harbour',
    lead: 'The Opera House stands on its point on the right, with the great steel arch of the Harbour Bridge behind it. The cathedral of golden stone looks over the gardens next to it. On the left the thin tower with the golden top stands beside the green domes of the Queen Victoria Building. Bondi Beach lies in front, and a small fort sits on a rock in the water.',
    real: 'The shells, which are all cut from the same ball, the four stone pylons of the bridge, the net of cables around the tower, and the flags on the beach. The shapes are simplified.',
    squeezed: 'Distances. Bondi Beach is really about 7 km from the centre and looks at the open ocean.',
  },
  places: [
    { of: 'Sydney Opera House', local: '1973', text: 'All the shells are pieces of one ball with a radius of 75 m. That made them possible to build. The organ in the large hall has more than 10,000 pipes. It is World Heritage since 2007.', link: 'https://en.wikipedia.org/wiki/Sydney_Opera_House', shot: { t: [45, 2.8, 10], r: 26, up: 15, turn: -24 }, wide: true },
    { of: 'Sydney Tower Eye', local: '1981, 309 m', text: 'Nothing in Sydney is higher. The golden top holds the lookout.', link: 'https://en.wikipedia.org/wiki/Sydney_Tower', shot: { t: [-28, 12.2, -9.6], r: 67, up: 13, turn: -22 } },
    { of: 'Sydney Harbour Bridge', local: '1932, 134 m high', text: 'People call it the Coathanger. Since 1998 you can climb over the arch with a guide.', link: 'https://en.wikipedia.org/wiki/Sydney_Harbour_Bridge', shot: { t: [44.7, 3.6, -15.5], r: 32, up: 14, turn: -20 }, wide: true },
    { of: 'St Mary\'s Cathedral', local: '107 m long', text: 'The work began in 1866. The two towers in front had to wait for their tops until the year 2000.', link: 'https://en.wikipedia.org/wiki/St_Mary%27s_Cathedral,_Sydney', shot: { t: [28.4, 3.8, 12.4], r: 25, up: 15, turn: -46 } },
    { of: 'Queen Victoria Building', local: 'QVB, 1898', text: 'First a market, now a house full of shops. In 1959 the mayor wanted to pull it down for a square and a car park. The statue of the queen outside came from Dublin.', link: 'https://en.wikipedia.org/wiki/Queen_Victoria_Building', shot: { t: [-28, 2.8, 1.2], r: 22, up: 16, turn: -34 } },
    { of: 'Fort Denison', local: '1857', text: 'Its nickname is Pinchgut. A gun is fired here every day at one o\'clock, since 1906, so that ships could set their clocks.', link: 'https://en.wikipedia.org/wiki/Fort_Denison', shot: { t: [19.6, 0.8, 31], r: 17, up: 16, turn: -24 } },
    { of: 'Bondi Beach', local: 'about 1 km of sand', text: 'The name comes from the language of the Dharawal, the first people here. It is the loud sound of waves on rocks.', link: 'https://en.wikipedia.org/wiki/Bondi_Beach', shot: { t: [-17, 0.6, 21.6], r: 19, up: 18, turn: 26 } },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a jacaranda in violet bloom, or terrace houses with balconies of iron lace. Then come the pub at the corner, offices of the 1930s, and glass towers with plants on their walls.',
    models: { house: 'Three in a row, with iron lace.', shop: 'A pub with a veranda over the street.', office: 'Glazed tiles and a stepped corner.', round: 'White ribs around a round tower.', twin: 'Plants climb up two glass towers.', cocoon: 'An oval of clear glass.', sky: 'Pale granite and blades of steel.', garden: 'A turning clothes line and a lemon tree.', pond: 'Lotus, palms and a small bridge.', meadow: 'An avenue of large fig trees.' },
  },
  moves: [['On the streets', 'Cars and buses on the left side, and a coffee van at the corner.'], ['On the harbour', 'Ferries, and yachts with bright sails.'], ['Around the city', 'A silver train with a yellow stripe goes around the twelve months.'], ['After dark', 'The white shells glow at the water.']],
  year: ['Summer sea', 'Hot sand', 'The harbour', 'Plane trees', 'Dusk', 'Festival lights', 'Surf', 'Wattle', 'Waratah', 'Gum leaves', 'Jacaranda', 'Night'],
};
