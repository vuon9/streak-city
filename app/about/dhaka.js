// The About page of Dhaka, see hue.js for how it works.
export default {
  head: 'Dhaka, brick, rivers and rickshaws', intro: 'The capital of Bangladesh, built from commits.',
  walk: {
    title: 'One walk from the river to the parliament',
    lead: 'White ships lie side by side at Sadarghat in front. The pink palace stands on the right, and behind it the parliament rises from its lake like a castle of concrete. The red Curzon Hall and the small mosque with the blue stars stand close to the streets. The old fort is on the left. At the back a road bridge with white arches crosses the lake Hatirjheel.',
    real: 'The eight blocks around the hall of the parliament, the stairs of the pink palace to the river, the five domes with their stars, and the decks of the ships. The shapes are simplified.',
    squeezed: 'Distances. The pink palace is really right beside Sadarghat, in the old south, and the parliament is far in the north.',
  },
  places: [
    { of: 'National Parliament House', local: 'জাতীয় সংসদ ভবন', text: 'Nine blocks that make one building, with 350 seats in the hall. With its lake and lawns it is one of the largest parliaments in the world. It won the Aga Khan Award in 1989.', link: 'https://en.wikipedia.org/wiki/Jatiya_Sangsad_Bhaban', shot: { t: [45.6, 3.6, -6], r: 36, up: 18, turn: 28 }, wide: true },
    { of: 'Curzon Hall', local: 'কার্জন হল, 1904', text: 'Planned as a town hall and named after a viceroy of India. Now it is the home of the sciences at the University of Dhaka.', link: 'https://en.wikipedia.org/wiki/Curzon_Hall', shot: { t: [27.6, 2.8, -7.4], r: 23, up: 17, turn: 46 } },
    { of: 'Star Mosque', local: 'তারা মসজিদ', text: 'Mirza Golam Pir built it in the 19th century. The stars came in 1926, paid by a businessman. In 1987 the mosque grew from three domes to five.', link: 'https://en.wikipedia.org/wiki/Star_Mosque', shot: { t: [27.3, 1.9, 7.6], r: 19, up: 18, turn: 44 } },
    { of: 'Ahsan Manzil', local: 'আহসান মঞ্জিল, 1872', text: 'The river Buriganga flows past its stairs. The dome is 27 m high and has the shape of a lotus bud. The palace is a museum since 1992.', link: 'https://en.wikipedia.org/wiki/Ahsan_Manzil', shot: { t: [45.5, 3, 11.2], r: 28, up: 16, turn: -28 }, wide: true },
    { of: 'Lalbagh Fort', local: 'লালবাগ কেল্লা', text: 'Prince Azam, a son of the emperor, began the fort. A hall, a mosque and a tomb stand in one line between lawns and water. The river once came right up to the walls.', link: 'https://en.wikipedia.org/wiki/Lalbagh_Fort', shot: { t: [-28.1, 2.2, 0.6], r: 26, up: 18, turn: -42 } },
    { of: 'Hatirjheel', local: 'হাতিরঝিল, 2013', text: 'The name means the lake of the elephants. The roads and bridges around it were built so that the traffic of the city can flow better.', link: 'https://en.wikipedia.org/wiki/Hatirjheel', shot: { t: [5, 2.5, -24.4], r: 22, up: 15, turn: -20 }, wide: true },
    { of: 'Sadarghat', local: 'সদরঘাট', text: 'The door to the rivers of the south. Hundreds of boats and ships come and go here. No river port in the country has more passengers.', link: 'https://en.wikipedia.org/wiki/Port_of_Dhaka', shot: { t: [3.6, 0.8, 24.2], r: 22, up: 18, turn: 30 }, full: true },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a krishnachura, the flame tree, or a small brick house with a room on the roof. Then come the bazaar buildings, the brick flats of the new quarters, and green offices.',
    models: { house: 'Brick, with pots and a room on the roof.', shop: 'Shutters and iron balconies.', office: 'Brick flats with green balconies.', round: 'A bowed front and a lift tower behind.', twin: 'Two offices with bridges between them.', cocoon: 'Five glass parts, a terrace between each.', sky: 'A glass front between two slabs of stone.', garden: 'A badminton court under lamps.', pond: 'Brick steps and water lilies.', meadow: 'Cricket, and a flame tree for each day.' },
  },
  moves: [['On the streets', 'Painted cycle rickshaws, more than cars, with green autorickshaws and buses.'], ['On the river', 'White ships with three decks and small wooden boats.'], ['Around the city', 'A metro train with a green stripe goes around the twelve months.'], ['After dark', 'The arches of Hatirjheel turn blue, and tea stalls stay open under their lamps.']],
  year: ['Winter mist', 'Palash', 'New leaves', 'Boishakh red', 'Sonalu', 'Jarul', 'Monsoon', 'Water lilies', 'Autumn sky', 'Kash grass', 'New rice', 'Winter river'],
};
