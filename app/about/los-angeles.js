// The About page of Los Angeles, see hue.js for how it works.
export default {
  head: 'Los Angeles, palms between hills and sea', intro: 'The city of sun and cars, built from commits.',
  walk: {
    title: 'One walk from the pier to the hills',
    lead: 'The pier stands on its wooden legs on the left, half over the sand and half over the sea, with a big wheel and a yellow coaster. City Hall rises on the right, and the space age building from the airport sits in front of it. The freeway winds into the hills. Up there the observatory waits, with snow on the mountains behind.',
    real: 'The stepped top of City Hall, the crossed arches of the Theme Building, the dome and the two small domes of the observatory, and the very tall palms. The shapes are simplified.',
    squeezed: 'Distances. In the real city the pier, the airport and City Hall are each a long drive from the others.',
  },
  places: [
    { of: 'City Hall', local: '1928, 138 m', text: 'No other building was allowed to be taller than about 46 m then. The tower follows an old wonder of the world, the tomb at Halicarnassus. The view from floor 27 is free on weekdays.', link: 'https://en.wikipedia.org/wiki/Los_Angeles_City_Hall', shot: { t: [27.7, 10.4, -8], r: 53, up: 14, turn: -24 } },
    { of: 'Griffith Observatory', local: 'Mount Hollywood', text: 'White walls and green domes on the slope over the city. In the hall a heavy pendulum swings and shows that the Earth turns. Many films were shot here, such as "Rebel Without a Cause".', link: 'https://en.wikipedia.org/wiki/Griffith_Observatory', shot: { t: [0, 10, -10], r: 58, up: 7, turn: -3 }, wide: true },
    { of: 'Theme Building', local: 'Los Angeles Airport, 1961', text: 'Two arches cross, and a round room hangs between them. For years it was a restaurant. It is a protected monument of the city since 1993.', link: 'https://en.wikipedia.org/wiki/Theme_Building', shot: { t: [27.9, 2.1, 4.4], r: 18, up: 17, turn: -34 } },
    { of: 'Santa Monica Pier', local: '1909', text: 'The wheel in the amusement park turns with energy from the sun. A sign on the pier remembers Route 66, the old road across the country.', link: 'https://en.wikipedia.org/wiki/Santa_Monica_Pier', shot: { t: [-29, 5.6, 2.4], r: 34, up: 15, turn: 24 }, wide: true },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a jacaranda full of violet flowers or a white bungalow with a red roof. Then come the box apartments on thin posts, the old theatre street offices, and the towers with a place for helicopters.',
    models: { house: 'White walls, a red roof and an arched door.', shop: 'A box on thin posts over the cars.', office: 'Terracotta piers and a coloured crown.', round: 'Rows of round white balconies.', twin: 'Bronze glass, a helicopter pad on each.', cocoon: 'Two sharp blades of red granite.', sky: 'Blue glass with a sail on the roof.' },
  },
  moves: [['On the streets', 'Cars, more than in most cities here, and very few people on foot.'], ['On the freeway', 'Red lights go one way and white lights the other.'], ['At the sea', 'Surfers wait for a wave, next to volleyball nets and lifeguard huts.'], ['After dark', 'The wheel glows over the water, and old lamps with two glass lanterns light the streets.']],
  year: ['Winter rain', 'Snow on the mountains', 'Poppies', 'Bougainvillea', 'Jacaranda', 'June gloom', 'Surf', 'Late sun', 'Dry hills', 'Santa Ana wind', 'Sage', 'Clear nights'],
};
