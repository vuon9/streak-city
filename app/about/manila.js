// The About page of Manila, see hue.js for how it works.
export default {
  head: 'Manila, sunset over the bay', intro: 'The capital of the Philippines, built from commits.',
  walk: {
    title: 'One walk from the old walls to Chinatown',
    lead: 'The cathedral stands on the left with its green dome, and the red clock of City Hall behind it. On the right José Rizal looks out from his monument in front of the great flag. The old fort waits behind its moat, and Jones Bridge leads to the arch of Binondo. Boats with outriggers sail on the bay, where the sun goes down behind the mountains of Bataan.',
    real: 'The three doors and the round window of the cathedral, the red clock faces, the rider over the gate of the fort and the three stars of the monument. The shapes are simplified.',
    squeezed: 'Sides. Fort Santiago and the cathedral are neighbours in the old walled town, Intramuros, and here they stand on opposite sides of the city.',
  },
  places: [
    { of: 'Manila Cathedral', local: 'Katedral ng Maynila', text: 'This is the eighth church on this spot. The seventh was destroyed in the war in 1945. The new one has 134 coloured windows, seven big bells and an organ with 6,446 pipes.', link: 'https://en.wikipedia.org/wiki/Manila_Cathedral', shot: { t: [-26.3, 3.6, 2.8], r: 25, up: 16, turn: 22 } },
    { of: 'Jones Bridge', local: '1921, over the Pasig', text: 'The architect Juan Arellano drew the first one with arches and statues. It was blown up in the war in 1945. In 2019 it got back its old look, with lamps like in Paris.', link: 'https://en.wikipedia.org/wiki/Jones_Bridge', shot: { t: [36, 0.8, 20], r: 26, up: 16, turn: -24 }, wide: true },
    { of: 'City Hall clock tower', local: 'Bulwagan ng Lungsod ng Maynila, 1941', text: 'The largest clock tower of the country, with red faces that you can read from far away. At night the whole tower is lit.', link: 'https://en.wikipedia.org/wiki/Manila_City_Hall', shot: { t: [-27.8, 8.4, -7.6], r: 43, up: 14, turn: -46 } },
    { of: 'Rizal Monument', local: 'Bantayog ni José Rizal, 1913', text: 'The three stars stand for the three parts of the country: Luzon, the Visayas and Mindanao. At the foot a mother holds her child and two boys read a book.', link: 'https://en.wikipedia.org/wiki/Rizal_Monument', shot: { t: [27.4, 5, -6.4], r: 34, up: 14, turn: -24 }, wide: true },
    { of: 'Binondo Arch', local: 'Filipino-Chinese Friendship Arch', text: 'Red columns and green tiles at the foot of Jones Bridge. With 19 m of height and 22 m of width it is said to be the largest Chinatown arch in the world.', link: 'https://rappler.com/moveph/98594-largest-chinatown-arch-binondo-history', shot: { t: [44, 2, 25.3], r: 18, up: 17, turn: 42 } },
    { of: 'Fort Santiago', local: 'Moóg ng Santiago, 1571 to 1593', text: 'It guards the mouth of the Pasig River. The first fort was made of palm logs and earth, this one is volcanic stone. Over the gate rides Saint James, who gave the fort its name.', link: 'https://en.wikipedia.org/wiki/Fort_Santiago', shot: { t: [28, 2.4, 4.4], r: 22, up: 17, turn: 24 }, wide: true },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a narra, the national tree, or a bahay na bato, the old house with stone below and wood above. Then come the shops of the Escolta, concrete offices with deep shade, and the bank towers of Makati.',
    models: { house: 'Stone below, sliding shell windows above.', shop: 'A cut corner and a stepped Art Deco top.', office: 'Deep bands of concrete that shade the glass.', round: 'Curved glass with a slanted roof.', twin: 'Condos with a pool deck between them.', cocoon: 'Three wings with balconies like petals.', sky: 'Pink granite around a curved glass front.' },
  },
  moves: [['On the streets', 'Jeepneys, tricycles and scooters, with cars and buses between them.'], ['On the bay', 'Boats with outriggers and small sails, and the sun on the water.'], ['At the corners', 'Mangoes and bananas, narra trees, and strings of little flags as at a town feast.'], ['After dark', 'The clock tower is lit, and the lamps of Jones Bridge shine on the river.']],
  year: ['Procession maroon', 'Jade', 'Fire trees', 'Summer sun', 'May flowers', 'Rice shoots', 'Monsoon', 'Typhoon dusk', 'First Christmas lanterns', 'Narra wood', 'The bay', 'Pine'],
};
