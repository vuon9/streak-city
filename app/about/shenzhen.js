// The About page of Shenzhen, see hue.js for how it works.
export default {
  head: 'Shenzhen, a young city by the bay', intro: 'The city of makers, built from commits.',
  walk: {
    title: 'One walk from the old fortress to the new towers',
    lead: 'The fortress stands on the left, with an urban village right behind its wall. On the right Ping An looks down on Lychee Park, and the blue roof of the Civic Centre waves in front of a green hill. More towers follow behind the city, up to Wutong Mountain. In front a white ship lies on land for ever, and mangroves grow in the mud of the bay.',
    real: 'The steel lines of Ping An, the round top of KK100, the pointed Spring Bamboo, the red and yellow towers through the blue roof, and the net of the Spring Cocoon. The shapes are simplified.',
    squeezed: 'Distances, more than in most cities. The city is very long. Dapeng Fortress is 55 km east of the centre, and the ship is at the western end.',
  },
  places: [
    { of: 'Ping An Finance Centre', local: '平安国际金融中心, 2017', text: 'Only one tower in China is taller. The lines on the front are steel that does not rust, about 1,700 tons of it. The deck for visitors is close to the top.', link: 'https://en.wikipedia.org/wiki/Ping_An_Finance_Centre', shot: { t: [28, 12.6, -8.4], r: 65, up: 13, turn: 24 } },
    { of: 'KK100', local: '京基100, 2011', text: 'The name counts the floors. The hotel begins at floor 75 and goes up to the round glass top, 442 m above the street.', link: 'https://en.wikipedia.org/wiki/KK100', shot: { t: [9, 9.4, -27], r: 51, up: 14, turn: 22 } },
    { of: 'China Resources Tower', local: '中国华润大厦, 2018', text: 'Thin ribs of steel rise from the ground and meet in one point, 392 m high. People call it the Spring Bamboo.', link: 'https://en.wikipedia.org/wiki/China_Resources_Headquarters', shot: { t: [39, 8.4, -24.5], r: 45, up: 14, turn: 24 } },
    { of: 'Shenzhen Civic Centre', local: '深圳市民中心', text: 'The roof is 486 m long and curved like the roofs of old houses in the south. The offices of the city and a museum share the space below.', link: 'https://en.wikipedia.org/wiki/Shenzhen_Civic_Center', shot: { t: [45.2, 1.8, -2], r: 25, up: 18, turn: 24 }, wide: true },
    { of: 'Dapeng Fortress', local: '大鹏所城, 1394', text: 'A walled village that grew into a small town. Today a museum looks after it. Its name lives on: Shenzhen is also called Pengcheng, the city of the Peng.', link: 'https://en.wikipedia.org/wiki/Dapeng_Fortress', shot: { t: [-28, 2.2, 8], r: 21, up: 17, turn: -28 } },
    { of: 'Shenzhen Bay Sports Centre', local: '深圳湾体育中心, 2011', text: 'A white net covers the stadium and the halls beside it, so people call it the Spring Cocoon. It was built for the world games of the students.', link: 'https://en.wikipedia.org/wiki/Shenzhen_Bay_Sports_Center', shot: { t: [44.4, 0.8, 13.6], r: 25, up: 22, turn: 24 } },
    { of: 'Sea World, Shekou', local: '海上世界', text: 'The ship is called Minghua. It came from France and began as the Ancerville in 1962, when Charles de Gaulle launched it. Now it is a hotel. Deng Xiaoping gave the place its name in 1984.', link: 'https://en.wikipedia.org/wiki/Minghua_(ship)', shot: { t: [-20.7, 1.2, 26.5], r: 23, up: 15, turn: 28 }, wide: true },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a bougainvillea, the flower of the city, or a house from an old village. Then come the flats that stand so close that neighbours could shake hands, and the offices of the tech companies.',
    models: { house: 'An old village house under dark tiles.', shop: 'Flats so close that neighbours shake hands.', office: 'Round glass balconies and small gardens.', round: 'A tower inside a shell of glass.', twin: 'Two offices joined by three bridges.', cocoon: 'Glass inside a frame of steel.', sky: 'Long triangles of folded glass.' },
  },
  moves: [['On the streets', 'Electric taxis and buses, scooters and shared bicycles.'], ['On the bay', 'Sailing boats, and a container ship on its way to the port.'], ['Around the city', 'A metro train with a blue stripe goes around the twelve months on a track above the street.'], ['After dark', 'Lines of light run up the edges of the towers.']],
  year: ['Winter bay', 'Plum blossom', 'New leaves', 'Bougainvillea', 'Mangroves', 'Lychees', 'Deep sea', 'Flame trees', 'Violet dusk', 'City lights', 'Sunset', 'Steel blue'],
};
