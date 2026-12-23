// The About page of Toronto, see hue.js for how it works.
export default {
  head: 'Toronto, a tower between lake and ravine', intro: 'The largest city of Canada, built from commits.',
  walk: {
    title: 'One walk from the lake to the ridge',
    lead: 'The CN Tower and the white dome of the ballpark stand on the left. On the right are the two curved towers of City Hall, the old hall with its clock, and a red house like a wedge. Behind them the land goes up to the old shore of the lake, with a castle and a museum of glass and metal on top. In front, ferries go to the islands, where a lighthouse stands between the trees.',
    real: 'The three legs of the CN Tower, the four parts of the white roof, the round chamber between the towers of City Hall, and the valley of the Don. The shapes are simplified.',
    squeezed: 'Distances. The castle is really about 5 km from the lake, and the brick houses go on for much longer.',
  },
  places: [
    { of: 'CN Tower', local: '1976', text: 'CN was the railway company that built it. New high buildings had made radio and television weak, so a tall antenna was needed. The restaurant turns once in 72 minutes, and part of a floor is made of glass.', link: 'https://en.wikipedia.org/wiki/CN_Tower', shot: { t: [-27.4, 13, 1.2], r: 71, up: 13, turn: -24 } },
    { of: 'Toronto City Hall', local: '1965', text: 'Viljo Revell from Finland drew two curved towers, 99.7 m and 79.6 m high. Between them lies the round council chamber, like a saucer.', link: 'https://en.wikipedia.org/wiki/Toronto_City_Hall', shot: { t: [31, 3.6, -3], r: 31, up: 17, turn: 30 }, wide: true },
    { of: 'Rogers Centre', local: 'opened as SkyDome, 1989', text: 'The first large stadium in North America with a roof that opens and closes all the way. The Blue Jays play baseball here.', link: 'https://en.wikipedia.org/wiki/Rogers_Centre', shot: { t: [-31.8, 1.8, 10], r: 21, up: 18, turn: -24 } },
    { of: 'Casa Loma', local: '1914', text: 'The name is Spanish and means the house on the hill. A tunnel goes to the stables, where secret work on sonar was done in the Second World War. You may know it from films like "X-Men".', link: 'https://en.wikipedia.org/wiki/Casa_Loma', shot: { t: [31.6, 5.2, -20.6], r: 27, up: 14, turn: 22 } },
    { of: 'Royal Ontario Museum', local: 'ROM, 1914', text: 'Dinosaurs, minerals, art: more than 18 million things. The sharp new part of 2007 is called the Crystal.', link: 'https://en.wikipedia.org/wiki/Royal_Ontario_Museum', shot: { t: [40.6, 4, -20.4], r: 23, up: 16, turn: -20 } },
    { of: 'Gooderham Building', local: '1892', text: 'A house in the shape of a wedge, because two streets meet here at a sharp corner. It was the office of George Gooderham. People call it the Flatiron Building.', link: 'https://en.wikipedia.org/wiki/Gooderham_Building', shot: { t: [41.3, 2.5, 9.4], r: 18, up: 16, turn: 32 } },
    { of: 'Toronto Islands', local: 'a short ferry ride away', text: 'About 600 people live out here, almost without cars. The lighthouse at Gibraltar Point is from 1809, and children love the old-style fair of Centreville.', link: 'https://en.wikipedia.org/wiki/Toronto_Islands', shot: { t: [19, 1.8, 33.6], r: 19, up: 16, turn: 28 }, wide: true },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a red maple or a pair of narrow brick houses with a bay and a gable. Then come the Victorian shops of the main streets, slabs of flats on a lawn, and the new towers of glass.',
    models: { house: 'A bay below, a pointed gable above.', shop: 'Victorian brick with arched windows.', office: 'Flats of the 1960s, coloured balconies.', round: 'White balconies that run in waves.', twin: 'Two towers of folded golden glass.', cocoon: 'One side curls over like a sail.', sky: 'White, with two masts on the roof.', garden: 'Water to splash in, among maples.', pond: 'A creek in the woods, with a footbridge.', meadow: 'Cherry trees on a slope, as in High Park.' },
  },
  moves: [['On the streets', 'Cars, bicycles and buses, and a farmers\' market at the corner.'], ['On the lake', 'Ferries to the islands, sails and a yellow water taxi.'], ['Around the city', 'A red streetcar with a white stripe goes around the twelve months.'], ['After dark', 'Strings of light hang over the lane of the old brick distillery.']],
  year: ['Ice', 'Deep winter', 'Maple syrup', 'First leaves', 'Cherry blossom', 'Ravine green', 'Canada Day', 'The lake', 'Goldenrod', 'Red maples', 'November dusk', 'Spruce'],
};
