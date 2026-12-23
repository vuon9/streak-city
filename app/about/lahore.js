// The About page of Lahore, see hue.js for how it works.
export default {
  head: 'Lahore, gardens and red sandstone', intro: 'The city of gardens, built from commits.',
  walk: {
    title: 'One walk from the great mosque to the garden',
    lead: 'The red Badshahi Mosque fills the right side with its wide court and four tall minarets. The tower of Minar-e-Pakistan opens like a flower next to it. On the left stands a mosque covered with coloured tiles. The gate of the fort and the water of the Shalimar Gardens lie in front, on both banks of a long canal. Brick houses fill every gap, with kites over the roofs.',
    real: 'The three marble domes, the ten petals of the tower, the fluted bastions of the gate, and the three terraces of the garden. The shapes are simplified.',
    squeezed: 'Distances. The gate of the fort really stands face to face with the great mosque, and the Shalimar Gardens are some kilometres to the east.',
  },
  places: [
    { of: 'Badshahi Mosque', local: 'بادشاہی مسجد', text: 'For more than three hundred years no mosque in the world was larger. The minarets are 60 m high, and 22 steps lead up to the gate. The red is sandstone, the white is marble.', link: 'https://en.wikipedia.org/wiki/Badshahi_Mosque', shot: { t: [47.5, 2.6, -2], r: 37, up: 19, turn: 28 }, wide: true },
    { of: 'Minar-e-Pakistan', local: 'مینار پاکستان\u200e, 70 m', text: 'Nasreddin Murat-Khan, an architect born in Russia, drew it. Ten petals open at the foot, each 9 m high. The words on it are in Urdu, Bengali, English and Arabic.', link: 'https://en.wikipedia.org/wiki/Minar-e-Pakistan', shot: { t: [28.4, 7.6, -6.2], r: 40, up: 14, turn: -34 } },
    { of: 'Wazir Khan Mosque', local: 'مسجد وزیر خان\u200e, 1641', text: 'Wazir Khan was a doctor at the court and later the governor. His mosque has tiles outside and paintings on almost every wall inside. The four minarets are 33 m high.', link: 'https://en.wikipedia.org/wiki/Wazir_Khan_Mosque', shot: { t: [-28, 2.2, -0.3], r: 23, up: 17, turn: -48 } },
    { of: 'Lahore Fort', local: 'شاہی قلعہ', text: 'The fort was begun in 1566 under the emperor Akbar, and it has 21 old buildings worth seeing. This gate is from 1674. Behind it is a small white pavilion with a curved roof, the Naulakha.', link: 'https://en.wikipedia.org/wiki/Lahore_Fort', shot: { t: [-18.5, 1.4, 31.4], r: 23, up: 18, turn: 28 }, wide: true },
    { of: 'Shalimar Gardens', local: 'شالامار باغ', text: 'The water came through a canal of about 160 km, from the foot of the mountains of Kashmir. Water and trees make the garden cooler than the streets around it. It is 658 m long.', link: 'https://en.wikipedia.org/wiki/Shalimar_Gardens,_Lahore', shot: { t: [10.7, 0.2, 29], r: 25, up: 23, turn: -28 }, wide: true },
    { of: 'Lahore Museum', local: 'لاہور عجائب گھر\u200e, 1894', text: 'The home of a famous Buddha who fasts. The novel "Kim" by Rudyard Kipling begins in front of this museum.', link: 'https://en.wikipedia.org/wiki/Lahore_Museum', shot: { t: [47, 1.8, 28.4], r: 21, up: 18, turn: 40 } },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a kachnar in pink bloom or a thin brick house of the walled city. Then come the bazaar houses with galleries, the offices of Gulberg, and hotels with one very tall arch.',
    models: { house: 'Thin brick and a carved wooden bay.', shop: 'An open shop below, galleries above.', office: 'Blue glass between piers of pale stone.', round: 'One tall stone wall through an oval.', twin: 'Two towers with a garden between them.', cocoon: 'White stone and one very tall arch.', sky: 'Three slabs, each of its own height.', garden: 'Rings of roses around a stone urn.', pond: 'A marble platform in the water.', meadow: 'A walk along the canal.' },
  },
  moves: [['On the streets', 'Motorbikes, rickshaws and bicycles, and tea stalls with rope beds.'], ['On the canal', 'Painted wooden boats between two rows of trees.'], ['Around the city', 'A metro train with an orange stripe goes around the twelve months.'], ['After dark', 'Light falls on the old walls from below.']],
  year: ['Winter fog', 'Basant yellow', 'Kachnar', 'Jacaranda', 'Gulmohar', 'Mangoes', 'Monsoon', 'Parrot green', 'Glazed tiles', 'Brick', 'Roses', 'Cobalt'],
};
