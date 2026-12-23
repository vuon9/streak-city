// The About page of Istanbul, see hue.js for how it works.
export default {
  head: 'Istanbul, domes between two seas', intro: 'The city on two continents, built from commits.',
  walk: {
    title: 'One walk around the old point',
    lead: 'Hagia Sophia and the Blue Mosque face each other on the right, across a square with tulips. The Süleymaniye stands on its terrace on the left, and Galata Tower looks over narrow houses beyond the Golden Horn. White ferries cross the water. The small tower in the sea and the mosque of Ortaköy lie in front, and the bridge to Asia hangs at the back.',
    real: 'The half domes that carry the large ones, the number of the minarets, the red buttresses of Hagia Sophia, and the thin steel towers of the bridge. The shapes are simplified.',
    squeezed: 'Distances and sides. Ortaköy really stands at the foot of the bridge, and the small tower lies near the Asian shore.',
  },
  places: [
    { of: 'Hagia Sophia', local: 'Ayasofya', text: 'The name means Holy Wisdom. The dome is about 33 m wide, and its highest point is 55 m above the floor. An earthquake broke a part of it in 558, and it was built again, higher than before. The minarets came after 1453.', link: 'https://en.wikipedia.org/wiki/Hagia_Sophia', shot: { t: [46.3, 3.8, -7.5], r: 33, up: 16, turn: 34 }, wide: true },
    { of: 'Blue Mosque', local: 'Sultanahmet Camii, 1617', text: 'Blue paintings on the walls gave it the name. Light falls in through about 260 windows. The dome is 43 m high, with four half domes around it.', link: 'https://en.wikipedia.org/wiki/Blue_Mosque,_Istanbul', shot: { t: [40.4, 3.8, 8.6], r: 28, up: 17, turn: -30 } },
    { of: 'Süleymaniye Mosque', local: 'Süleymaniye Camii, 1557', text: 'The great work of the architect Mimar Sinan, built in seven years. Sultan Süleyman and his wife Hürrem are buried in the garden.', link: 'https://en.wikipedia.org/wiki/S%C3%BCleymaniye_Mosque', shot: { t: [-30.3, 4.4, -1.4], r: 32, up: 16, turn: -34 } },
    { of: 'Bosphorus Bridge', local: '15 Temmuz Şehitler Köprüsü, 1973', text: 'Have breakfast in Europe and lunch in Asia: this was the first bridge between them. It is 1,560 m long, and 1,074 m of it hang free over the water.', link: 'https://en.wikipedia.org/wiki/Bosphorus_Bridge', shot: { t: [39, 3.6, -27], r: 31, up: 25, turn: -26 }, wide: true },
    { of: 'Galata Tower', local: 'Galata Kulesi, 1348', text: 'Traders from Genoa built it, 63 m high, with walls almost 4 m thick. Later men stood here and looked for fires in the city. It was a prison too. Now it is a museum with a view.', link: 'https://en.wikipedia.org/wiki/Galata_Tower', shot: { t: [-29, 6.2, 28], r: 36, up: 15, turn: 22 } },
    { of: 'Maiden\'s Tower', local: 'Kız Kulesi', text: 'An emperor put a tower of wood on this rock in 1110. After that it was a lighthouse and a house for sick sailors. It played a part in a James Bond film.', link: 'https://en.wikipedia.org/wiki/Maiden%27s_Tower', shot: { t: [24.8, 2.4, 27.6], r: 21, up: 15, turn: 26 } },
    { of: 'Ortaköy Mosque', local: 'Ortaköy Camii', text: 'The father and son Garabet and Nikoğos Balyan drew this small mosque for Sultan Abdülmecid in the 1850s. Its high windows open to the water.', link: 'https://en.wikipedia.org/wiki/Ortak%C3%B6y_Mosque', shot: { t: [45, 3.8, 28], r: 26, up: 15, turn: -42 } },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a Judas tree in pink bloom or a wooden house with a bay over the street. Then come the stone houses of Galata, plain blocks from the 1970s, and the glass towers of Levent.',
    models: { house: 'Painted wood, a bay over the street.', shop: 'Stone, high windows, shops below.', office: 'A plain block with balconies.', round: 'White ribs and an open crown.', twin: 'Two towers with sloping tops.', cocoon: 'A garden on every step.', sky: 'Two shells that hold a tall tower.', garden: 'Beds full of tulips.', pond: 'Water and flowers in a palace garden.' },
  },
  moves: [['On the streets', 'Yellow taxis, cars and small buses between tea gardens.'], ['On the water', 'White ferries with a yellow funnel, and gulls behind them.'], ['Around the city', 'A red tram with a cream stripe goes around the twelve months.'], ['After dark', 'Light falls on the domes and minarets, and the bridge glows over the strait.']],
  year: ['Winter strait', 'Sea mist', 'Mimosa', 'Tulips', 'Judas trees', 'Plane leaves', 'İznik turquoise', 'Cobalt', 'Figs', 'Brick', 'Lead domes', 'Long nights'],
};
