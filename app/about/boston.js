// The About page of Boston, see hue.js for how it works.
export default {
  head: 'Boston, brick streets and white sails', intro: 'One of the oldest cities of the United States, built from commits.',
  walk: {
    title: 'One walk from the harbour to the ballpark',
    lead: 'The old ship lies in front on the left, below a tall stone needle on its hill. The white bridge with its fans of cables crosses the river beside it. Behind are Faneuil Hall and the white church towers of the old town. On the right the golden dome of the State House looks at a pond with swan boats, and the towers of Back Bay, the green ballpark and the pale dome of MIT stand around the water.',
    real: 'The two fans of the bridge, the white columns under the golden dome, the high green wall of the ballpark, and the towers like pepper pots on the old bridge. The shapes are simplified.',
    squeezed: 'Distances. MIT is really in Cambridge, across a much wider river, and the ballpark is about 3 km from the State House.',
  },
  places: [
    { of: 'Zakim Bridge', local: '2003', text: 'Ten lanes over the Charles River, 56 m wide. The full name of the bridge also remembers the battle on the hill beside it.', link: 'https://en.wikipedia.org/wiki/Leonard_P._Zakim_Bunker_Hill_Memorial_Bridge', shot: { t: [-7.4, 3.4, 27.5], r: 28, up: 15, turn: -30 }, wide: true },
    { of: 'Bunker Hill Monument', local: '1843, 67 m', text: 'It remembers a battle of 17 June 1775, early in the war for independence. Inside, 294 steps go around and around to the top.', link: 'https://en.wikipedia.org/wiki/Bunker_Hill_Monument', shot: { t: [-27, 4.4, 28.6], r: 28, up: 15, turn: -24 } },
    { of: 'USS Constitution', local: 'nickname: Old Ironsides', text: 'George Washington chose the name from a list of ten. About 75 sailors of the Navy still work on her. In 1997 she sailed again for the first time in 116 years.', link: 'https://en.wikipedia.org/wiki/USS_Constitution', shot: { t: [-20.4, 2.4, 36], r: 18, up: 14, turn: 24 } },
    { of: 'Faneuil Hall', local: '1742', text: 'A market below and a hall for meetings above. The golden animal that turns with the wind on the roof is a grasshopper, made by Shem Drowne.', link: 'https://en.wikipedia.org/wiki/Faneuil_Hall', shot: { t: [-28, 2, 7.6], r: 17, up: 18, turn: 52 } },
    { of: 'Massachusetts State House', local: '1798', text: 'The parliament and the governor of Massachusetts work here. The dome was of wood at first. Paul Revere covered it with copper in 1802, and the gold came later.', link: 'https://en.wikipedia.org/wiki/Massachusetts_State_House', shot: { t: [28, 2.8, 9.5], r: 21, up: 16, turn: 20 } },
    { of: 'Fenway Park', local: '1912', text: 'The home of the Red Sox. The wall on the left is 11 m high and is called the Green Monster, and people still change the numbers on its board by hand. In the eighth inning everybody sings "Sweet Caroline".', link: 'https://en.wikipedia.org/wiki/Fenway_Park', shot: { t: [50, 1.2, -10], r: 21, up: 20, turn: 46 }, wide: true },
    { of: 'MIT Great Dome', local: 'Cambridge', text: 'Students love to surprise the city from up here. One morning in May 1999 the dome looked like R2-D2, the small robot of "Star Wars".', link: 'https://news.mit.edu/1999/hack-0519', shot: { t: [51.2, 2.4, 12.7], r: 19, up: 17, turn: 22 } },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a pink magnolia, as on Commonwealth Avenue, or a triple-decker, a wooden house with three homes on top of each other. Then come brick row houses, old warehouses, and glass.',
    models: { house: 'Three homes on top of each other.', shop: 'Brick with a round front.', office: 'An old warehouse of brick.', round: 'A round tower of granite.', twin: 'Two towers at the harbour.', cocoon: 'Glass with fins.', sky: 'A tower of glass with cut corners.', garden: 'A small garden behind brick walls.', pond: 'The pond of the swan boats.', meadow: 'The Common, the large park of the city.' },
  },
  moves: [['On the streets', 'Cars, taxis, buses and many bicycles, and a clam shack at the corner.'], ['On the river', 'Small sails, rowing boats and lobster boats.'], ['Around the city', 'A light train with a red stripe goes around the twelve months.'], ['After dark', 'Gas lamps light the brick streets, and the dome shines.']],
  year: ['River ice', 'Brick', 'Crocus', 'Magnolia', 'Elm leaves', 'Roses', 'The harbour', 'Sails', 'Ivy', 'Maples', 'Cranberries', 'Spruce'],
};
