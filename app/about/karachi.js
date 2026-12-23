// The About page of Karachi, see hue.js for how it works.
export default {
  head: 'Karachi, city of lights at the sea', intro: 'The largest city of Pakistan, built from commits.',
  walk: {
    title: 'One walk from the tomb to the lighthouse',
    lead: 'The white tomb of the founder stands on the right, with fountains that step down towards the beach. Behind it is a long market with a clock tower. On the left are Frere Hall and another clock tower in a green garden. Clifton Beach runs along the front, and an old pier leads to the pink palace. A lighthouse shines over the mangroves of Manora.',
    real: 'The walls of the tomb that lean inwards, the four galleries of the market, the coloured bands of stone on Frere Hall, and the many small domes of the palace. The shapes are simplified.',
    squeezed: 'Distances. The market and Frere Hall are really in the middle of the city, a few kilometres from the sea, and Manora is reached by boat.',
  },
  places: [
    { of: 'Mazar-e-Quaid', local: 'مزار قائد\u200e, 1971', text: 'White marble, 43 m high, in the middle of a park of 53 hectares. The tomb is one of the most visited places of the city.', link: 'https://en.wikipedia.org/wiki/Mazar-e-Quaid', shot: { t: [28, 2.9, 1.6], r: 21, up: 15, turn: 24 }, wide: true },
    { of: 'Empress Market', local: 'ایمپریس مارکیٹ', text: 'Fruit, meat, cloth, paper and even pets. In 1954 there were 405 shops inside, and 1,390 more were built outside. The clock tower is 43 m high and has heads of leopards on it.', link: 'https://en.wikipedia.org/wiki/Empress_Market', shot: { t: [28.6, 2.8, -8.3], r: 20, up: 17, turn: 40 } },
    { of: 'Frere Hall', local: 'فریئر ہال\u200e, 1865', text: 'The old town hall, in the Gothic style of Venice. The stone is yellow, white, red and grey, and all of it comes from the region. People rest on the lawns around it.', link: 'https://en.wikipedia.org/wiki/Frere_Hall', shot: { t: [-29.6, 3, 3.2], r: 21, up: 16, turn: -48 } },
    { of: 'Merewether Clock Tower', local: 'میری ویدر ٹاور\u200e, 1892', text: 'A tower of 31 m of yellow stone, with arches that remind you of an English church.', link: 'https://en.wikipedia.org/wiki/Merewether_Clock_Tower', shot: { t: [-28.2, 4, 10.4], r: 25, up: 15, turn: 36 } },
    { of: 'Mohatta Palace', local: 'موہٹہ پیلس', text: 'Nine domes on one house, the largest in the middle. The architect Ahmed Hussain Agha took ideas from the palaces of India. It is a museum since 1999.', link: 'https://en.wikipedia.org/wiki/Mohatta_Palace', shot: { t: [47.7, 2.2, 27], r: 19, up: 16, turn: -28 } },
    { of: 'Clifton Beach', local: 'ساحل کلفٹن', text: 'The place for the evening. You can ride a camel or a horse along the Arabian Sea, or take a seat in a small buggy.', link: 'https://en.wikipedia.org/wiki/Clifton_Beach,_Karachi', shot: { t: [-3, 0.2, 19.6], r: 21, up: 17, turn: -36 }, wide: true },
    { of: 'Manora Lighthouse', local: 'منوڑہ\u200e, 1889', text: 'The light has shown ships the way into the harbour since 1851. The tower of today is 38 m high.', link: 'https://en.wikipedia.org/wiki/Manora_Point_Lighthouse', shot: { t: [47.8, 2.8, -9.6], r: 19, up: 15, turn: 46 } },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a bougainvillea or a family bungalow behind a painted gate. Then come the sandstone arcades of Saddar, offices with deep shade, and glass towers at the sea.',
    models: { house: 'A flat roof, a gate and a garden wall.', shop: 'Shops under arches of sandstone.', office: 'Deep concrete frames against the sun.', round: 'Eight sides and an open crown.', twin: 'Two glass sails over a shopping arcade.', cocoon: 'A white screen of pointed arches.', sky: 'A tall white blade up its side.', garden: 'Four beds and a small stone kiosk.', pond: 'Fountains between date palms.', meadow: 'Cricket between neem trees.' },
  },
  moves: [['On the streets', 'Motorbikes most of all, then painted buses, rickshaws and cars, on the left side.'], ['On the sea', 'Painted wooden boats in the harbour and small waves on the sand.'], ['On the beach', 'Parasols, and carts with roasted corn and tea.'], ['After dark', 'The white tomb glows, the lighthouse turns, and the towers of Clifton light up.']],
  year: ['Winter sky', 'Bougainvillea', 'New neem leaves', 'Amaltas', 'Gulmohar', 'Jamun', 'Monsoon', 'Mangroves', 'The sea', 'Sandstone', 'Dates', 'Ajrak indigo'],
};
