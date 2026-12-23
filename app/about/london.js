// The About page of London, see hue.js for how it works.
export default {
  head: 'London, a river between old and new', intro: 'The city on the Thames, built from commits.',
  walk: {
    title: 'One walk down the Thames',
    lead: 'Parliament and Big Ben stand at the water on the left. The great wheel turns on the other bank in front. Then come the walls of the Tower of London, and Tower Bridge with its blue chains. Behind them the dome of St Paul\'s stands next to the round Gherkin, and the Shard points at the sky across the river. Red buses drive on the left side of every street.',
    real: 'The dome between its two bell towers, the two walkways high up on the bridge, the 32 cabins of the wheel, and the sheets of glass that never meet at the top of the Shard. The shapes are simplified.',
    squeezed: 'Distances and the bend of the river. Big Ben is really about 4 km from the Tower of London.',
  },
  places: [
    { of: 'Big Ben', local: '1859', text: 'Big Ben is the name of the bell, not of the tower. The tower is 96 m high and is called Elizabeth Tower since 2012.', link: 'https://en.wikipedia.org/wiki/Big_Ben', shot: { t: [-14.2, 4.8, 23.6], r: 30, up: 15, turn: 24 } },
    { of: 'Tower Bridge', local: '1894', text: 'The road still opens in the middle for ships, about a thousand times a year. It took eight years to build.', link: 'https://en.wikipedia.org/wiki/Tower_Bridge', shot: { t: [40, 3.4, 4], r: 25, up: 15, turn: -48 }, wide: true },
    { of: 'London Eye', local: '2000, 135 m', text: 'One turn takes 30 minutes, so slowly that you step in while it moves.', link: 'https://en.wikipedia.org/wiki/London_Eye', shot: { t: [28.6, 5.2, 27], r: 32, up: 14, turn: -24 }, wide: true },
    { of: 'St Paul\'s Cathedral', local: '1710, 111 m', text: 'Christopher Wren worked on it for 35 years. In the gallery inside the dome you can whisper to the wall, and somebody on the far side hears you.', link: 'https://en.wikipedia.org/wiki/St_Paul%27s_Cathedral', shot: { t: [27.9, 4.6, -5.3], r: 28, up: 15, turn: 18 } },
    { of: 'The Gherkin', local: '30 St Mary Axe, 180 m', text: 'A gherkin is a small pickled cucumber. The official name is only the address.', link: 'https://en.wikipedia.org/wiki/The_Gherkin', shot: { t: [27.9, 6.8, -14.2], r: 39, up: 14, turn: 22 } },
    { of: 'The Shard', local: '2012, 309.6 m', text: 'Renzo Piano drew a tower like a piece of broken glass beside the river.', link: 'https://en.wikipedia.org/wiki/The_Shard', shot: { t: [54.7, 11.6, -12], r: 65, up: 13, turn: 44 } },
    { of: 'Tower of London', local: 'since 1078', text: 'A castle that was also a prison, a mint and even a zoo with lions. The Crown Jewels are kept here.', link: 'https://en.wikipedia.org/wiki/Tower_of_London', shot: { t: [27.9, 1.7, 11.2], r: 19, up: 18, turn: -26 } },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a London plane tree or a terraced house, one of many in a row. Then come the shops of the high street, the red mansion blocks, and the glass towers of the City.',
    models: { house: 'One of many in a long row.', shop: 'A shop on the high street, flats above.', office: 'A large block of flats in red brick.', round: 'Balconies cut into the corners.', twin: 'Slim flats at the river, bronze fins.', cocoon: 'Curved glass with two sky gardens.', sky: 'Folded glass, a lit gallery on top.', garden: 'A garden with houses on all sides.', pond: 'Rowing boats and striped deck chairs.', meadow: 'An avenue of planes and a bandstand.' },
  },
  moves: [['On the streets', 'Red buses with two decks, black taxis and bicycles, on the left side.'], ['On the Thames', 'River buses and an old barge with red-brown sails.'], ['Around the city', 'A white train with a red stripe goes around the twelve months.'], ['After dark', 'Light falls on the dome, the bridge and the clock.']],
  year: ['Frost', 'Crocus', 'Daffodils', 'Cherry blossom', 'Spring leaves', 'Roses', 'The regatta', 'Heather', 'River mist', 'Plane leaves', 'Poppies', 'Fir'],
};
