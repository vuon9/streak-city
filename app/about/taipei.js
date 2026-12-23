// The About page of Taipei, see hue.js for how it works.
export default {
  head: 'Taipei, a city in a bowl of green hills', intro: 'The capital of Taiwan, built from commits.',
  walk: {
    title: 'One walk from the temple to the mountains',
    lead: 'Taipei 101 stands on the right with its eight flared boxes. On the left are the white memorial hall and the orange roofs of Longshan Temple, and the Grand Hotel sits on its hill behind them. A cable car floats over the roofs to the mountains. The river goes around the city, with a curved red bridge for people on foot.',
    real: 'The eight segments of Taipei 101, the double blue roof of the hall, the swallowtail roofs of the temple and the golden roof of the hotel. The shapes are simplified.',
    squeezed: 'Distances. The cable car really starts at the zoo in the south, and the red bridge is in Songshan in the east.',
  },
  places: [
    { of: 'Taipei 101', local: '台北101, 508 m', text: 'Eight parts with eight floors each. Together they look like a pagoda or a stalk of bamboo. The lift takes 37 seconds from floor 5 to floor 89. At New Year, fireworks shoot out of the tower itself.', link: 'https://en.wikipedia.org/wiki/Taipei_101', shot: { t: [27.7, 11.8, -8.4], r: 60, up: 14, turn: 24 } },
    { of: 'Maokong Gondola', local: '貓空纜車, 2007', text: 'The cabins float for 4 km, from the zoo up to Maokong in the hills.', link: 'https://en.wikipedia.org/wiki/Maokong_Gondola', shot: { t: [2, 9, -30], r: 50, up: 13, turn: -44 }, wide: true },
    { of: 'Chiang Kai-shek Memorial Hall', local: '中正紀念堂, 1980', text: 'White walls under a blue roof, 76 m high. In the 1980s and 1990s many people met on the square in front of it and asked for democracy. Since 2007 it is called Liberty Square.', link: 'https://en.wikipedia.org/wiki/Chiang_Kai-shek_Memorial_Hall', shot: { t: [-27.7, 4.6, 3.6], r: 32, up: 17, turn: -30 } },
    { of: 'Grand Hotel', local: '圓山大飯店, 1973', text: 'A palace for guests, 87 m high, with red columns and a golden roof. The hotel itself is from 1952. A fire destroyed the roof and the upper floors in 1995, and it was built again.', link: 'https://en.wikipedia.org/wiki/Grand_Hotel_(Taipei)', shot: { t: [-36, 6.4, -36], r: 42, up: 15, turn: 24 }, wide: true },
    { of: 'Longshan Temple', local: '艋舺龍山寺', text: 'The temple of Guanyin, with carved wood and dragons on the roof and around the metal pillars. Bombs hit the main hall in 1945.', link: 'https://en.wikipedia.org/wiki/Lungshan_Temple_of_Manka', shot: { t: [-27.6, 2.2, -10.4], r: 19, up: 21, turn: -44 } },
    { of: 'Rainbow Bridge', local: '彩虹橋, 2007', text: 'One red arch that bends sideways over the Keelung River. It is 167 m long and only for people on foot.', link: 'https://en.wikipedia.org/wiki/Rainbow_Bridge_(Taipei)', shot: { t: [36, 1.6, 19.8], r: 29, up: 16, turn: 24 }, wide: true },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is an azalea bush or a tiled house with a tin room on its roof. Then come the arcade streets full of signs, flats with an open crown on top, and towers with trees on every floor.',
    models: { house: 'Tiles, window cages and a tin room on top.', shop: 'Signs stick out over a covered walk.', office: 'Balconies and an open frame as a crown.', round: 'Rose stone with a pyramid on top.', twin: 'Green mirror glass in a white grid.', cocoon: 'Every floor turns a little, with trees.', sky: 'Two glass halves, like folded hands.' },
  },
  moves: [['On the streets', 'Scooters, cars and taxis, and people with parasols against the sun.'], ['Over the roofs', 'The cabins of the cable car.'], ['Around the city', 'A metro train with a blue stripe goes around the twelve months on a track above the street.'], ['After dark', 'Red lanterns light the temple, and the signs shine over the covered walks.']],
  year: ['Mountain cherry', 'Lantern festival', 'Azaleas', 'Calla lilies', 'Hydrangea', 'Dragon boats', 'Mango ice', 'Night market', 'Moon festival', 'Silvergrass', 'Mountain tea', 'New Year fireworks'],
};
