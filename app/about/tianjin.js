// The About page of Tianjin, see hue.js for how it works.
export default {
  head: 'Tianjin, a wheel over the river', intro: 'The port city of north China, built from commits.',
  walk: {
    title: 'One walk along the Haihe',
    lead: 'The river comes in at the front, turns at the right and leaves at the back. Follow it over three bridges: grey Jiefang Bridge, the great wheel, and the two white arches of Dagu Bridge. The striped church with its green domes stands at the bend. On the left are the red roofs of the Five Great Avenues and the TV tower in its lake. In front lie the Drum Tower, a street of old shops and the Century Clock.',
    real: 'The wheel that stands on a bridge, the arches that lean out, the courses of red and yellow brick on the church, and the tower in the water. The shapes are simplified.',
    squeezed: 'Distances and order. On the real river the wheel stands in the north, Dagu Bridge comes after it, and Jiefang Bridge is the last of the three. The tall white and blue tower at the back right is the CTF Finance Centre, which is really in Binhai, the new district at the sea. The Drum Tower stands in the old town, not at the river.',
  },
  places: [
    { of: 'Tianjin Eye', local: '天津之眼, 2008', text: 'The wheel stands on Yongle Bridge, and the traffic drives below it. The top is 120 m above the ground. There are 48 cabins for eight people each, and one turn takes 30 minutes.', link: 'https://en.wikipedia.org/wiki/Tianjin_Eye', shot: { t: [38.2, 5.9, 11], r: 32, up: 14, turn: -14 }, wide: true },
    { of: 'Dagu Bridge', local: '大沽桥, 154 m', text: 'The large arch, 39 m high, looks east and stands for the sun. The small one, 19 m high, looks west and stands for the moon. Both lean outward.', link: 'https://en.wikipedia.org/wiki/Dagu_Bridge', shot: { t: [38.2, 1.7, -11.4], r: 24, up: 20, turn: 28 } },
    { of: 'Jiefang Bridge', local: '解放桥, 1927', text: 'A bridge of steel, and its middle can open. Its first name was Wanguo, the bridge that joins thousands of countries. Today it opens only for great festivals, and by day it carries the traffic.', link: 'https://www.chinadaily.com.cn/a/201907/02/WS5d1b20baa3105895c2e7b3a8.html', shot: { t: [14, 0.6, 23.7], r: 21, up: 17, turn: -50 } },
    { of: 'Xikai Church', local: '西开教堂, 1916', text: 'The largest Catholic church of the city, with room for 1,500 people. Every brick came by ship from France. The bishop did not want a lightning rod on the dome. It got one 50 years later.', link: "https://en.wikipedia.org/wiki/St._Joseph's_Cathedral_of_Tianjin", shot: { t: [28, 3.6, 2.6], r: 23, up: 16, turn: -34 } },
    { of: 'Drum Tower', local: '鼓楼, 27 m', text: 'It was first built in the Ming dynasty. Four arched gates lead to four streets. The tower was built again in 2001, and in spite of its name it holds a great iron bell.', link: 'https://topchinatravel.com/china-attractions/tianjin-drum-tower.htm', shot: { t: [-10, 2.5, 37], r: 18, up: 16, turn: -24 } },
    { of: 'Tianjin Radio and TV Tower', local: '天塔, 415 m', text: 'People call it Tianta. The lift takes a minute to the deck at 253 m, and just above it a restaurant turns once in 45 minutes.', link: 'https://www.travelchinaguide.com/attraction/tianjin/radio-television-tower.htm', shot: { t: [-35, 9.5, -17], r: 57, up: 15, turn: -20 } },
    { of: 'Five Great Avenues', local: '五大道', text: 'More than 2,000 houses in the styles of Britain, France, Italy, Germany and Spain. Many well-known people have lived in them. The ring of brick arches between the villas is Minyuan Stadium, now an open square for everybody.', link: 'https://en.wikipedia.org/wiki/Five_Great_Avenues', shot: { t: [-37, 0.8, 4], r: 20, up: 22, turn: -42 }, wide: true },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a crab apple in blossom, or a villa with a garden. Then come flats with glazed balconies above a breakfast shop, stone houses with steep roofs, and towers of glass.',
    models: { house: 'A villa, a grey courtyard or a round white house.', shop: 'Glazed balconies, or lanterns and painted beams.', office: 'An arcade below, a steep roof with small windows on top.', round: 'Eight sides and a copper dome.', twin: 'Two copper roofs and a wide arch.', cocoon: 'Eight sides of glass that turn.', sky: 'Three round tubes, trees on two of them.', garden: 'Roses, or table tennis under an ash tree.', pond: 'A stone bridge, a red pavilion and willows.', meadow: 'A brick path between crab apples.' },
  },
  moves: [['On the streets', 'Bicycles and scooters, blue-green taxis and buses.'], ['On the river', 'Glass boats pass under the bridges.'], ['Around the city', 'A silver train with a light blue stripe goes around the twelve months.'], ['After dark', 'Lines of light follow the bridges and the great wheel.']],
  year: ['River ice', 'Lanterns', 'Willows', 'Crab apple', 'Roses', 'The Bohai Sea', 'Lotus leaves', 'Summer sky', 'Grapes', 'Golden ash trees', 'Old brick', 'Slate roofs'],
};
