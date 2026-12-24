// The About page of Ho Chi Minh City, see hue.js for how it works.
export default {
  fontUrl: 'https://fonts.googleapis.com/css2?family=Phudu:wght@700&family=Be+Vietnam+Pro:wght@500&family=Be+Vietnam+Pro:wght@700&display=swap', title: 'Phudu', text: '"Be Vietnam Pro"',
  head: 'Ho Chi Minh City, a bend of the Saigon River', intro: 'The biggest city of Vietnam, built from commits.',
  walk: {
    title: 'One walk through Saigon, old and new',
    lead: 'On the left stand the red cathedral and Bitexco Tower with its round landing place. On the right Bến Thành Market waits under its clock, and Landmark 81 rises behind it. In front lies Bạch Đằng Wharf with its park and its floating pier. The river goes around the city, yellow river buses sail on it, and the white cables of Ba Son Bridge lead to the other bank.',
    real: 'The bundle of tubes of Landmark 81, the lotus shape of Bitexco, the two bell towers, the round choir and the five chapels of the cathedral, the petal lawns of the wharf and the leaning mast of the bridge. The shapes are simplified.',
    squeezed: 'Distances. Landmark 81 is upstream, some kilometres from the market. The market and the cathedral are drawn larger, so that you can find them between the towers. The wharf is 1.3 km long, here you see a short piece of it.',
  },
  places: [
    { of: 'Landmark 81', local: '2018', text: 'A small town in one tower on the west bank of the river: flats, a hotel, a shopping mall, a cinema and an ice rink. The view opens on floors 79 to 81.', link: 'https://en.wikipedia.org/wiki/Landmark_81', shot: { t: [27.6, 11.6, -8], r: 60, up: 14, turn: 24 } },
    { of: 'Bitexco Financial Tower', local: 'Tháp Bitexco, 2010', text: 'The architect Carlos Zapata took the shape from the lotus, the national flower. The plate on its side, on floor 52, is a landing place for helicopters. Visitors look out from floor 49.', link: 'https://en.wikipedia.org/wiki/Bitexco_Financial_Tower', shot: { t: [-28.4, 7.8, -4.5], r: 41, up: 14, turn: -36 } },
    { of: 'Notre-Dame Cathedral', local: 'Nhà thờ Đức Bà', text: 'The two bell towers came in 1895 and are almost 58 m high. The white figure in front is Our Lady of Peace, made of granite. She has stood there since 1959.', link: 'https://en.wikipedia.org/wiki/Notre-Dame_Cathedral_Basilica_of_Saigon', shot: { t: [-27.7, 3.2, 6], r: 21, up: 16, turn: 24 } },
    { of: 'Ben Thanh Market', local: 'Chợ Bến Thành', text: 'Almost 1,500 stalls behind four gates, and each gate has its own goods. For clothes go in from the south, for fresh food from the north. In the evening a night market opens in two streets beside the hall.', link: 'https://en.wikipedia.org/wiki/B%E1%BA%BFn_Th%C3%A0nh_Market', shot: { t: [27.4, 1.9, 3.6], r: 16, up: 18, turn: 26 } },
    { of: 'Bach Dang Wharf', local: 'Bến Bạch Đằng', text: 'This park and boat landing runs for about 1.3 km along the Saigon River. After the renovation of 2022 its lawns and paths have the shape of lotus flowers. The Saigon Waterbus leaves from here.', link: 'https://en.wikipedia.org/wiki/B%E1%BA%A1ch_%C4%90%E1%BA%B1ng_Quay', shot: { t: [-11, 0, 20], r: 21, up: 26, turn: 24 } },
    { of: 'Ba Son Bridge', local: 'Cầu Ba Son, 2022', text: 'One white mast, 113 m high, holds the road over the Saigon River. It has six lanes. The name comes from the old shipyard that stood beside it.', link: 'https://en.wikipedia.org/wiki/Ba_Son_Bridge', shot: { t: [27, 5, -35], r: 58, up: 13, turn: 30 } },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a yellow mai tree or two narrow tube houses. Then come flats with a café on every balcony, the white concrete of the old modern Saigon, and the glass towers at the river.',
    models: { house: 'Two narrow houses, one a little lower.', shop: 'Old flats where every balcony is a café.', office: 'Glass floors with gardens in between.', round: 'A cream hotel with a round corner and a small dome.', twin: 'White concrete behind tall sun screens.', cocoon: 'Golden granite, a lit crown and a spire.', sky: 'Glass with steps like a rice terrace.' },
  },
  moves: [['On the streets', 'More scooters than in any other city here, with cars, taxis and buses in between.'], ['On the river', 'Yellow river buses sail along both banks.'], ['Around the city', 'A metro train with a blue stripe goes around the twelve months.'], ['After dark', 'Lines of light run up the towers, and the landing place of Bitexco glows over the roofs.']],
  year: ['Mai blossom', 'The red of Tết', 'Mangoes', 'Bougainvillea', 'First rain', 'Monsoon sky', 'Mangosteens', 'Jade river', 'Lotus', 'Brown silt', 'New rice', 'Cathedral brick'],
};
