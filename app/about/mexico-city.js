// The About page of Mexico City, see hue.js for how it works.
export default {
  head: 'Mexico City, high between volcanoes', intro: 'The capital of Mexico, built from commits.',
  walk: {
    title: 'One walk along Reforma',
    lead: 'The golden Angel stands on its column in front, on the wide avenue Paseo de la Reforma. On the left are the palace of the arts with its orange domes, the white castle on its hill, and the library in its coat of coloured stone. On the right are the cathedral on the great square with the flag, and the blue Torre Latinoamericana. Willows and flowers grow along the canals of Xochimilco. Two volcanoes with snow close the view.',
    real: 'The colours of the domes that go from red to pale gold, the steps in the blue tower, the painted houses on the hill, and the cable cars above them. The shapes are simplified.',
    squeezed: 'Distances. The library and the canals are really far in the south of the city, more than 10 km from the cathedral.',
  },
  places: [
    { of: 'Angel of Independence', local: 'El Ángel, 1910', text: 'She holds a crown of laurel over the city, and in the other hand a broken chain. The bronze is covered with gold. When the football team wins, everybody comes here.', link: 'https://en.wikipedia.org/wiki/Angel_of_Independence', shot: { t: [5, 5.2, 22.6], r: 30, up: 14, turn: 22 } },
    { of: 'Palacio de Bellas Artes', local: '1934', text: 'Art Nouveau outside, Art Deco inside, because the work stopped for many years. Diego Rivera painted one of the walls, after the same picture had been destroyed in New York.', link: 'https://en.wikipedia.org/wiki/Palacio_de_Bellas_Artes', shot: { t: [-14, 2, 30], r: 21, up: 18, turn: 24 }, wide: true },
    { of: 'Metropolitan Cathedral', local: '1573 to 1813', text: 'It took 240 years. Some of its stones come from an Aztec temple that stood close by.', link: 'https://en.wikipedia.org/wiki/Mexico_City_Metropolitan_Cathedral', shot: { t: [43.6, 3.2, 3], r: 25, up: 16, turn: 44 }, wide: true },
    { of: 'Torre Latinoamericana', local: '182 m with its mast', text: 'An insurance company built it, with 44 floors. From 1956 to 1982 it was the tallest building of Mexico. You can look down from the top floor.', link: 'https://en.wikipedia.org/wiki/Torre_Latinoamericana', shot: { t: [28.5, 10.6, -6], r: 58, up: 14, turn: -22 } },
    { of: 'Chapultepec Castle', local: 'Castillo de Chapultepec', text: 'An emperor lived in this castle, Maximilian from Austria, with his wife Carlota. Today it is the museum of the history of Mexico.', link: 'https://en.wikipedia.org/wiki/Chapultepec_Castle', shot: { t: [-35, 3, 27], r: 24, up: 16, turn: 22 } },
    { of: 'UNAM Central Library', local: '1956', text: 'Juan O\'Gorman covered the walls with pictures made of small stones. He did not paint them: every colour is the colour of the stone.', link: 'https://en.wikipedia.org/wiki/Central_Library_(UNAM)', shot: { t: [-28.6, 3, 8], r: 22, up: 16, turn: 24 } },
    { of: 'Xochimilco', local: 'in the south of the city', text: 'An old town with 18 quarters and 14 villages. In 1968 the rowing boats of the Olympic Games raced here.', link: 'https://en.wikipedia.org/wiki/Xochimilco', shot: { t: [40, 0.7, 27], r: 19, up: 18, turn: 44 } },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a bougainvillea or a painted house with a small yard. Then come corner buildings, the rounded flats of Condesa from the 1930s, and the glass towers of Reforma and Santa Fe.',
    models: { house: 'A painted house behind its wall.', shop: 'Shops around an old corner.', office: 'Round corners, as in Condesa.', round: 'A round tower of offices.', twin: 'Two towers, as in Santa Fe.', cocoon: 'Glass, as on Reforma.', sky: 'A tall tower with a curved front.', garden: 'A square with a kiosco for music.', pond: 'A garden in the water.', meadow: 'A walk under jacarandas.' },
  },
  moves: [['On the streets', 'Cars, many taxis, bicycles and scooters.'], ['On the canals', 'Painted boats between the floating gardens.'], ['Around the city', 'An orange train goes around the twelve months.'], ['After dark', 'Light falls on the cathedral, the palace and the Angel.']],
  year: ['Clear sky', 'Winter sun', 'Jacarandas', 'Bougainvillea', 'New leaves', 'First rain', 'Cactus green', 'Rain clouds', 'Deep green', 'Marigolds', 'Violet', 'Poinsettias'],
};
