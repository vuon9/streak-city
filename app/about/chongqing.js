// The About page of Chongqing, see hue.js for how it works.
export default {
  head: 'Chongqing, a city on many levels', intro: 'The mountain city between two rivers, built from commits.',
  walk: {
    title: 'One walk up and down the slopes',
    lead: 'The wooden houses of Hongya Cave hang on the cliff on the right, beside a bridge with a tower like a weaving shuttle. Above them the green Great Hall stands on the upper city, and a train runs into a block of flats. On the left the towers of Raffles City swell like sails where the two rivers meet. Behind them red cabins float over the Yangtze to the green hills.',
    real: 'The levels, first of all: streets on roofs, stairs between them, a road on pillars at the river. The three green roofs of the hall and the eight curved towers are here too. The shapes are simplified.',
    squeezed: 'Distances. The Great Hall and Liziba Station are really some kilometres up the Jialing River, not right beside Hongya Cave.',
  },
  places: [
    { of: 'Hongya Cave', local: '洪崖洞', text: 'It is not a cave but a town in one house, with shops, hotels and a whole floor of spicy food. A fortress probably stood here in old times. The houses of today were begun in 2006, in the old style of the region.', link: 'https://en.wikipedia.org/wiki/Hongya_Cave', shot: { t: [36.7, 3, 15.2], r: 29, up: 15, turn: 26 }, wide: true },
    { of: 'Jiefangbei', local: '解放碑', text: 'The first stone was laid in 1946, after the victory in the war with Japan. Later it got a new meaning: the liberation of the city. Its clocks look down on the busiest shopping streets.', link: 'https://en.wikipedia.org/wiki/Liberation_Monument_in_Chongqing', shot: { t: [-28, 2.2, 9.5], r: 17, up: 16, turn: 24 } },
    { of: 'Raffles City Chongqing', local: '来福士, 2019', text: 'The architect Moshe Safdie put it on the point where the Yangtze and the Jialing meet. The highest towers have 354 m. In the long glass tube on top there are gardens and restaurants.', link: 'https://en.wikipedia.org/wiki/Raffles_City_Chongqing', shot: { t: [-38.2, 8.4, 7.5], r: 47, up: 14, turn: -26 } },
    { of: 'Qiansimen Bridge', local: '千厮门大桥, 720 m', text: 'Cars and people cross the Jialing on the upper deck, and trains run below. One thin tower holds all the cables.', link: 'https://en.wikipedia.org/wiki/Twin_River_Bridges_(Chongqing)', shot: { t: [27.2, 4.6, 23.5], r: 30, up: 15, turn: -46 } },
    { of: 'Great Hall of the People', local: '重庆市人民大礼堂, 1954', text: 'The round roof looks back to the Temple of Heaven in Beijing. It is 65 m high, and 4,200 people find a seat below it.', link: 'https://en.wikipedia.org/wiki/Great_Hall_of_the_People_(Chongqing)', shot: { t: [32.2, 7, -3], r: 31, up: 15, turn: -30 } },
    { of: 'Liziba Station', local: '李子坝站, 2005', text: 'Station and house were planned together and built as one. Special machines keep the noise of the train away from the flats.', link: 'https://en.wikipedia.org/wiki/Liziba_station', shot: { t: [42.6, 4.6, -5], r: 27, up: 15, turn: 26 } },
    { of: 'Yangtze River Cableway', local: '长江索道, 1,166 m', text: 'Two cabins go back and forth over the river, and 81 people fit into each.', link: 'https://en.wikipedia.org/wiki/Yangtze_River_Cableway', shot: { t: [-24, 5, -26], r: 32, up: 15, turn: -78 }, wide: true },
  ],
  homes: {
    title: 'More commits, more levels', lead: 'A quiet day is a camellia, the flower of the city, or a wooden house on stilts. Flat ground is rare, so shops stand on stairs, thin flats stand on every slope, and the busiest days have bridges in the sky.',
    models: { house: 'Timber on stilts before a stone wall.', shop: 'Two levels of shops at a stair.', office: 'Two thin shafts of pale tiles.', round: 'Three round wings with a garden roof.', twin: 'Two blocks, joined by corridors in the sky.', cocoon: 'Glass with folded corners.', sky: 'Towers that rise like a mountain.', garden: 'Camellias on two terraces of stone.', pond: 'A pavilion on a rock over a pool.', meadow: 'Stone steps, and one tree for each quiet day.' },
  },
  moves: [['On the streets', 'Cars and yellow taxis, and hardly a bicycle, because of the hills.'], ['In the air', 'The red cabins of the cable car over the Yangtze.'], ['Through the houses', 'The train that runs into a block of flats, and one with a blue stripe around the twelve months.'], ['After dark', 'Hongya Cave glows in gold, and its light lies on the river.']],
  year: ['River fog', 'Plum blossom', 'Camellias', 'Willows', 'Huangjue leaves', 'Jialing water', 'Neon', 'Hotpot', 'Yangtze sand', 'Tangerines', 'Ginkgo', 'Slate roofs'],
};
