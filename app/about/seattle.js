// The About page of Seattle, see hue.js for how it works.
export default {
  head: 'Seattle, evergreens around the water', intro: 'A city between a bay and a lake, built from commits.',
  walk: {
    title: 'One walk from the bay to the lake',
    lead: 'The market with its red letters stands above the bay on the right, with the big wheel on its pier below. Behind them are the glass library, the white Smith Tower and the brick streets around it. The Space Needle stands on the left beside the coloured folds of the pop museum. Further back are the rusty towers of the gas works, houses that float on the lake, and a blue bridge.',
    real: 'The narrow waist of the Space Needle, the monorail through the museum, and the blue and orange of the bridge. On clear days Mount Rainier stands behind it all. The shapes are simplified.',
    squeezed: 'Distances. The gas works and the blue bridge are really on the other side of Lake Union, a few kilometres north of the market.',
  },
  places: [
    { of: 'Space Needle', local: '1962', text: 'It can stand winds of 320 km an hour. Its foot goes 9 m down, held by 72 long bolts. The glass floor at the top turns once in 45 minutes.', link: 'https://en.wikipedia.org/wiki/Space_Needle', shot: { t: [-27.6, 11.6, 1], r: 63, up: 13, turn: -22 } },
    { of: 'Pike Place Market', local: 'above the bay', text: 'Not only a market: almost 500 people live here, most of them older people with little money. Farmers come first when the tables are given out. In 2023 there were 20.9 million visits.', link: 'https://en.wikipedia.org/wiki/Pike_Place_Market', shot: { t: [28.2, 2.4, 11], r: 20, up: 16, turn: 20 }, wide: true },
    { of: 'Museum of Pop Culture', local: 'MoPOP', text: 'Paul Allen, one of the two founders of Microsoft, started it in 2000. It shows songs that Jimi Hendrix wrote down by hand, and costumes from films. One work of art is made of more than 500 instruments.', link: 'https://en.wikipedia.org/wiki/Museum_of_Pop_Culture', shot: { t: [-29.4, 2, 11], r: 20, up: 18, turn: 24 } },
    { of: 'Smith Tower', local: '1914', text: 'No building on the west coast was taller until 1962. It has its name from L. C. Smith, who made typewriters.', link: 'https://en.wikipedia.org/wiki/Smith_Tower', shot: { t: [40, 7.6, -1], r: 43, up: 14, turn: -22 } },
    { of: 'Seattle Great Wheel', local: 'Pier 57, 2012', text: 'A wheel of 53 m at the end of a pier, over the water of Elliott Bay.', link: 'https://en.wikipedia.org/wiki/Seattle_Great_Wheel', shot: { t: [44, 4.2, 20], r: 27, up: 14, turn: 34 } },
    { of: 'Gas Works Park', local: 'park since 1975', text: 'From 1906 to 1956 this plant made gas. Now people fly kites on the hill next to the old towers.', link: 'https://en.wikipedia.org/wiki/Gas_Works_Park', shot: { t: [-49.5, 2.3, -1], r: 20, up: 16, turn: 22 } },
    { of: 'Fremont Bridge', local: '1917', text: 'It lies low over the water, so it has to open for boats about 35 times a day. People voted for the colours: blue with orange.', link: 'https://en.wikipedia.org/wiki/Fremont_Bridge_(Seattle)', shot: { t: [-38.8, 1.2, -13], r: 19, up: 17, turn: 24 }, wide: true },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a rhododendron, the flower of the state of Washington, or a wooden bungalow with a deep porch. Then come brick corner houses, the new offices by Lake Union, and the towers of downtown.',
    models: { house: 'Wood, a deep porch, a low roof.', shop: 'Brick with a step at the top edge.', office: 'Dark brick below, a glass box above.', round: 'Rings of curved bays from the 1970s.', twin: 'Each tower is split by a dark slot.', cocoon: 'Granite corners and steps that shine.', sky: 'Glass with corners folded in and out.', garden: 'Rhododendrons under cedars.', pond: 'Stepping planks, pines and a red maple.', meadow: 'A round hill by the lake, with kites.' },
  },
  moves: [['On the streets', 'Cars, buses and bicycles, and a coffee stand at the corner.'], ['On the water', 'Green and white ferries, sails, and a small plane that starts from the lake.'], ['Around the city', 'A white monorail with a blue stripe goes around the twelve months on a track above the street.'], ['After dark', 'The red letters of the market and the ball of blue light on Smith Tower shine.']],
  year: ['Rain', 'Crocus', 'Cherry blossom', 'Moss', 'Rhododendrons', 'Evergreens', 'The bay', 'Blackberries', 'The ferry', 'Golden larches', 'Fog', 'The winter sea'],
};
