// The About page of Seoul, see hue.js for how it works.
export default {
  head: 'Seoul, palaces between granite hills', intro: 'The capital of Korea, built from commits.',
  walk: {
    title: 'One walk from the palace to the river',
    lead: 'The palace lies on the right with its courts and ponds, and a sea of dark tiled roofs climbs the slope behind it. The great south gate and the silver Design Plaza stand in front of it. N Seoul Tower watches from its green hill at the back, beside the tallest tower of Korea. Along the front runs the Han River, with a bridge that lets the water fall. Pale granite mountains close the view.',
    real: 'The order of gate, court and throne hall, the pavilions in their ponds, the seam in the front of Lotte World Tower, and the golden glass of the 63 Building. The shapes are simplified.',
    squeezed: 'Distances and the river. Lotte World Tower and the 63 Building are both south of the Han River, and far away from each other. The old palace and the gate are in the north.',
  },
  places: [
    { of: 'Gyeongbokgung Palace', local: '경복궁', text: 'The name means the palace of great blessings. The kings held their great ceremonies in the hall with the two roofs. They gave their banquets in the open hall in the pond. Twice a day guards in old uniforms change places at the gate.', link: 'https://en.wikipedia.org/wiki/Gyeongbokgung', shot: { t: [46, 2, 1], r: 33, up: 24, turn: 46 }, wide: true },
    { of: 'Sungnyemun Gate', local: '숭례문, also Namdaemun', text: 'It was the southern gate in the wall around the city. A son of King Taejong wrote its sign. Beside it is a market that is open day and night.', link: 'https://en.wikipedia.org/wiki/Namdaemun', shot: { t: [27.9, 2.6, 10.4], r: 19, up: 16, turn: 24 } },
    { of: 'N Seoul Tower', local: '남산서울타워, 1975', text: 'It was built to send radio and television, and visitors came in 1980. A cable car needs three minutes for the way up the hill. High in the tower a restaurant turns slowly.', link: 'https://en.wikipedia.org/wiki/N_Seoul_Tower', shot: { t: [11.5, 13.6, -27.4], r: 50, up: 14, turn: 46 } },
    { of: 'Lotte World Tower', local: '롯데월드타워, 555 m', text: 'The tallest building of Korea, with 123 floors. It is slim and smooth, like the old pottery of the country.', link: 'https://en.wikipedia.org/wiki/Lotte_World_Tower', shot: { t: [31.5, 12.6, -27.2], r: 66, up: 13, turn: -22 } },
    { of: 'Dongdaemun Design Plaza', local: '동대문디자인플라자, 2014', text: 'Zaha Hadid drew a building without a straight line. There are shows and a design museum inside, and a market that never closes.', link: 'https://en.wikipedia.org/wiki/Dongdaemun_Design_Plaza', shot: { t: [28.2, 1.2, -3.2], r: 19, up: 19, turn: 50 } },
    { of: 'Banpo Bridge fountain', local: '반포대교', text: 'Thirty-eight pumps lift the water, and 380 nozzles throw it out on both sides. Under the bridge there is a second one, so low that it may go under water after heavy rain.', link: 'https://en.wikipedia.org/wiki/Banpo_Bridge', shot: { t: [12.9, 1.2, 24], r: 24, up: 14, turn: -48 }, wide: true },
    { of: '63 Building', local: '63빌딩, 1985', text: 'Count the floors and you get 60. The other three are under the ground. It is 250 m high, and its glass has a thin layer of gold.', link: 'https://en.wikipedia.org/wiki/63_Building', shot: { t: [-27.6, 6, 32], r: 34, up: 15, turn: -48 } },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a golden ginkgo or a hanok, the old house around a small yard. Then come brick villas, long blocks with a big number on the side, and the glass of Gangnam.',
    models: { house: 'A patterned wall, a gate and a small yard.', shop: 'Red brick, a green roof, a room on top.', office: 'A long block with its number painted on.', round: 'Three leaves, each of another height.', twin: 'Flats at the river, a pool in the bridge.', cocoon: 'Glass corners folded into triangles.', sky: 'Each floor leans out over the next.' },
  },
  moves: [['On the streets', 'Cars, scooters and buses, and green bicycles that anybody can borrow.'], ['On the river', 'A white cruise ship and a water bus pass the three floating islands.'], ['Around the city', 'A metro train with a green stripe goes around the twelve months on a track above the street.'], ['After dark', 'The fountain falls in all colours of the rainbow, and lamps light up the palace roofs.']],
  year: ['Snow', 'The frozen river', 'Forsythia', 'Cherry blossom', 'Azaleas', 'Pine', 'Monsoon', 'Rose of Sharon', 'High blue sky', 'Maple', 'Ginkgo', 'Long nights'],
};
