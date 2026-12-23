// The About page of Da Nang, see hue.js for how it works.
export default {
  fontUrl: 'https://fonts.googleapis.com/css2?family=Phudu:wght@700&family=Be+Vietnam+Pro:wght@500&family=Be+Vietnam+Pro:wght@700&display=swap', title: 'Phudu', text: '"Be Vietnam Pro"',
  name: 'Đà Nẵng', head: 'Đà Nẵng, bridges, mountains and a long beach', intro: 'The city between the Hàn River and the sea, built from commits.',
  walk: {
    title: 'One walk from the dragon to the beach',
    lead: 'The golden dragon crosses the river behind the city. On the left the Lady Buddha looks out to sea, with the city hall behind her. The Marble Mountains stand on the right, and a leaning white mast carries the bridge to the pink cathedral. In front lies My Khe Beach with parasols on the sand, and the forest of Sơn Trà closes the view.',
    real: 'The curves of the dragon, the hand signs and robe of the Lady Buddha, the lighthouse shape of the city hall and the round basket boats. The shapes are simplified.',
    squeezed: 'Distances and sides. The Lady Buddha really stands on Sơn Trà, the Marble Mountains are south of the city, and the cathedral is in the middle of town, not on an island.',
  },
  places: [
    { of: 'Dragon Bridge', local: 'Cầu Rồng, 2013', text: 'A steel dragon carries a road with six lanes over the Hàn River. It is the short way from the airport to the beach. In the model you can see its lotus tail, its flame mane and its heart-shaped eyes.', link: 'https://en.wikipedia.org/wiki/Dragon_Bridge_(Da_Nang)', shot: { t: [14, 5.4, -24], r: 66, up: 14, turn: 16 }, wide: true },
    { of: 'Marble Mountains', local: 'Ngũ Hành Sơn', text: 'All five have caves and tunnels. The mountain of water, Thủy Sơn, is the one to climb: 156 steps lead up to temples and grottoes.', link: 'https://en.wikipedia.org/wiki/Marble_Mountains_(Vietnam)', shot: { t: [29.4, 3.2, -8.6], r: 24, up: 17, turn: 24 } },
    { of: 'Lady Buddha', local: 'Linh Ứng Pagoda, Sơn Trà', text: 'She was planned with 32 m and grew to 67 m. The lotus below her is 35 m wide. Inside are twelve floors, each with altars of its own.', link: 'https://danangfantasticity.com/en/discovery/linh-ung-pagoda-bai-but', shot: { t: [-27.6, 7, 7], r: 36, up: 13, turn: 30 } },
    { of: 'Administrative Center', local: 'Trung tâm Hành chính, 2014', text: 'The city hall is one round tower of 34 floors, almost 167 m high. The tower is a lighthouse and its base is a ship with a sail towards the sea.', link: 'https://danangfantasticity.com/en/architecture/the-da-nang-city-administrative-center', shot: { t: [-27.6, 7.4, -4], r: 41, up: 14, turn: -44 } },
    { of: 'Da Nang Cathedral', local: 'Nhà thờ Chính tòa', text: 'This pink church was built in 1923 under the priest Louis Vallet. It has rose-shaped doorways and is almost 70 m high, with a rooster on the very top.', link: 'https://danangfantasticity.com/en/culture-en/danang-cathedral', shot: { t: [47, 3.8, 27], r: 24, up: 15, turn: 44 } },
    { of: 'Tran Thi Ly Bridge', local: 'Cầu Trần Thị Lý, 2013', text: 'One leaning mast, 145 m high, and cables like a sail. The bridge is 731 m long, and it took the place of two older ones.', link: 'https://en.wikipedia.org/wiki/Tr%E1%BA%A7n_Th%E1%BB%8B_L%C3%BD_Bridge', shot: { t: [35, 3.6, 19.5], r: 30, up: 14, turn: -28 } },
    { of: 'My Khe Beach', local: 'Bãi biển Mỹ Khê', text: 'About 10 km of flat sand. Forbes once put it among the six most attractive beaches of the world. Look for the round basket boats at the edge of the water.', link: 'https://en.vietnamplus.vn/my-khe-one-of-the-most-attractive-beaches-on-planet/159706.amp', shot: { t: [0, 0.6, 20], r: 30, up: 17, turn: 22 }, wide: true },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a coconut palm or a low house at the sea. Then come mini hotels, beach resorts and the glass towers along the river. All of them follow real buildings of the city.',
    models: { house: 'Low, with a bright awning and a water tank.', shop: 'Narrow, with a balcony on every floor.', office: 'Long white balconies and a pool on the roof.', round: 'A green strip climbs up the front.', twin: 'Two curved slabs, one taller than the other.', cocoon: 'White balconies in waves, like coral.', sky: 'Blue glass in three steps, a bar at the top.' },
  },
  moves: [['On the streets', 'Scooters most of all, then cars and taxis. There is no train here, so the ring road is full of them too.'], ['On the water', 'Waves roll onto the beach, and round basket boats rock in them.'], ['At the corners', 'Fresh coconuts, palms and white lamps with an arm like a wave.'], ['After dark', 'The dragon shines in gold and breathes fire, and a warm light falls on the Lady Buddha.']],
  year: ['Drizzle', 'Apricot blossom for Tết', 'Young rice', 'Bougainvillea', 'Flame trees', 'The sea', 'Fireworks', 'Hot sand', 'The forest of Sơn Trà', 'Lanterns', 'Rain', 'Winter waves'],
};
