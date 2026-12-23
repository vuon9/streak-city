// The About page of New York, see hue.js for how it works.
export default {
  head: 'New York, an island of towers', intro: 'The city between two rivers, built from commits.',
  walk: {
    title: 'One walk across the harbour city',
    lead: 'The Statue of Liberty lifts her torch on the left, where the orange ferries pass. On the right the Empire State Building stands over everything. Brooklyn Bridge leaves the back of the island on its two stone towers. Beyond the water a hazy line of more towers goes on.',
    real: 'The pose, robe and crown of the statue, the steps of the Empire State Building, and the stone towers with two pointed arches each. The shapes are simplified.',
    squeezed: 'Water. The statue has an island of her own, a boat trip away, and the Empire State Building stands in the middle of Manhattan, not at the shore.',
  },
  places: [
    { of: 'Statue of Liberty', local: 'Liberty Enlightening the World, 1886', text: 'Frédéric Auguste Bartholdi made the figure, 46 m tall, and Gustave Eiffel the frame inside. She was reddish brown at first. The green came with the years. The tablet in her left hand says July 4, 1776.', link: 'https://en.wikipedia.org/wiki/Statue_of_Liberty', shot: { t: [-27.6, 7.8, 5], r: 41, up: 13, turn: -24 } },
    { of: 'Empire State Building', local: '1931, 443 m to the tip', text: 'A front of pale limestone that steps back as it rises. You can look out from floors 80, 86 and 102. The lights of the spire change colour for holidays.', link: 'https://en.wikipedia.org/wiki/Empire_State_Building', shot: { t: [27.8, 12, -8], r: 62, up: 13, turn: 24 } },
    { of: 'Brooklyn Bridge', local: '1883, over the East River', text: 'The towers are 85 m high, with arches like a Gothic church. The path for people on foot runs above the cars, in the middle. Four thick cables carry all of it.', link: 'https://en.wikipedia.org/wiki/Brooklyn_Bridge', shot: { t: [8, 5, -27], r: 54, up: 14, turn: 146 } },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a pear tree in white blossom or a brownstone with a stoop. Then the city goes up the way New York did: walk-ups with fire escapes, towers with setbacks, steel crowns and glass.',
    models: { house: 'Brown stone, a stair to the door, a cornice.', shop: 'A shop, a fire escape, a water tank.', office: 'Stepped like a wedding cake.', round: 'A thin wedge at a sharp corner.', twin: 'Flats at the park with two temple tops.', cocoon: 'Brick with a steel crown and a needle.', sky: 'Glass whose corners fold into triangles.' },
  },
  moves: [['On the streets', 'Yellow cabs, more of them than cars, with vans, buses and bicycles in between.'], ['On the water', 'Orange ferries cross the harbour.'], ['At the corners', 'Food carts with small tables, black iron lamps and hydrants, under plane trees and ginkgos.'], ['After dark', 'Windows light up everywhere, the torch glows, and the steel crowns shine.']],
  year: ['Snow', 'Valentine red', 'Parade green', 'Blossom', 'Lilac', 'Sunset', 'The harbour', 'Heatwave', 'Cab yellow', 'Autumn leaves', 'Brownstone', 'Holiday pine'],
};
