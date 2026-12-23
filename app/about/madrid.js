// The About page of Madrid, see hue.js for how it works.
export default {
  head: 'Madrid, stone and glass under a clear sky', intro: 'The capital of Spain, built from commits.',
  walk: {
    title: 'One walk from the river to the leaning towers',
    lead: 'The white Royal Palace stands above the river in front, with the cathedral beside it. A temple from Egypt lies in its pool on the left. On the right are the gate with five doors and the glass palace of the Retiro with its pond. Behind them the black and gold dome of the Metrópolis marks the corner of Gran Vía, and Cibeles opens like a white book. Two towers lean towards each other at the back, under the snow of the Sierra.',
    real: 'The square court of the palace, the lions that pull the car of the goddess, the lean of the two towers, and the long ridge of the mountains. The shapes are simplified.',
    squeezed: 'Distances. The leaning towers are really about 6 km north of the Metrópolis, at the other end of the Castellana.',
  },
  places: [
    { of: 'Royal Palace', local: 'Palacio Real', text: 'The king uses it for great days, not to live there. Inside hang paintings by Caravaggio, Velázquez and Goya, and there is a famous collection of armour.', link: 'https://en.wikipedia.org/wiki/Royal_Palace_of_Madrid', shot: { t: [-6, 1, 26.4], r: 22, up: 21, turn: 24 }, wide: true },
    { of: 'Puerta de Alcalá', local: '1778', text: 'The road to the town of Alcalá grew wider, so King Charles III replaced a small gate with this large one. Francesco Sabatini drew it.', link: 'https://en.wikipedia.org/wiki/Puerta_de_Alcal%C3%A1', shot: { t: [13.5, 2.3, 26.6], r: 20, up: 16, turn: 22 } },
    { of: 'Cibeles Palace', local: 'Palacio de Cibeles, 1919', text: 'It looks like a castle, but it was made for letters, telegrams and telephones. Today the city is governed from here.', link: 'https://en.wikipedia.org/wiki/Cybele_Palace', shot: { t: [45, 3, 5], r: 23, up: 16, turn: 18 } },
    { of: 'Crystal Palace', local: 'Palacio de Cristal', text: 'Iron from Bilbao, glass, and a foot of brick with painted tiles. It is 22 m high. Now the museum Reina Sofía shows art in it.', link: 'https://en.wikipedia.org/wiki/Palacio_de_Cristal_del_Retiro', shot: { t: [30, 1.7, 27.6], r: 19, up: 16, turn: 24 }, wide: true },
    { of: 'Metrópolis Building', local: '1911', text: 'An insurance company built it. The winged figure on the dome is Victory, and she came later, in 1977.', link: 'https://en.wikipedia.org/wiki/Metropolis_Building', shot: { t: [28.4, 4.4, 10.8], r: 27, up: 15, turn: 20 } },
    { of: 'Temple of Debod', local: 'Templo de Debod', text: 'A king from Meroë began it for the god Amun, and later it belonged to Isis. It has stood in this park since 1972. The gates are not in their old order.', link: 'https://en.wikipedia.org/wiki/Temple_of_Debod', shot: { t: [-28.4, 1, 8], r: 18, up: 17, turn: -24 } },
    { of: 'Puerta de Europa', local: '1996, 114 m', text: 'The first leaning skyscrapers in the world. Each one leans 15 degrees over the avenue.', link: 'https://en.wikipedia.org/wiki/Gate_of_Europe', shot: { t: [48.2, 6.4, -10], r: 37, up: 14, turn: -20 } },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is an almond tree in blossom or a casa baja, a low house of the old outskirts. Then come houses with iron balconies, brick flats with green awnings, and the towers of the Castellana.',
    models: { house: 'A low house of the old outskirts.', shop: 'Iron balconies above a shop.', office: 'Brick flats with green awnings.', round: 'Round shapes in concrete.', twin: 'Two towers that hang from their tops.', cocoon: 'White ribs from the ground to the roof.', sky: 'A tall tower with a garden inside.', garden: 'A small square for the neighbours.', pond: 'Bald cypresses in the water.', meadow: 'Almond trees in rows.' },
  },
  moves: [['On the streets', 'Cars, white taxis, blue buses and scooters.'], ['On the river', 'The Manzanares flows below the palace, under an old bridge with nine arches.'], ['Around the city', 'A white train with a blue stripe goes around the twelve months.'], ['After dark', 'The palace, the gate and the golden dome stand in warm light.']],
  year: ['Clear sky', 'Winter red', 'Mimosa', 'Earth', 'New leaves', 'Granite', 'Apricots', 'Almond pink', 'Grapes', 'Deep blue', 'Pines', 'Olives'],
};
