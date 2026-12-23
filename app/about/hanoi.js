// The About page of Hanoi, see hue.js for how it works.
export default {
  fontUrl: 'https://fonts.googleapis.com/css2?family=Phudu:wght@700&family=Be+Vietnam+Pro:wght@500&family=Be+Vietnam+Pro:wght@700&display=swap', title: 'Phudu', text: '"Be Vietnam Pro"',
  name: 'Hà Nội', head: 'Hà Nội, between the lakes and the Red River', intro: 'The capital of Vietnam, built from commits.',
  walk: {
    title: 'One walk from the lake to the river',
    lead: 'Start on the left at Hoàn Kiếm Lake, with Turtle Tower on its island and the red bridge at the shore. Behind it One Pillar Pagoda stands in its pond. On the right are the old Flag Tower and the gate pavilion of the Temple of Literature. Long Biên Bridge crosses the brown Red River at the back, Trấn Quốc Pagoda has its own small island, and the Ba Vì mountains lie in the haze.',
    real: 'The three steps of the Flag Tower, the round windows of the Temple of Literature, the steel peaks of Long Biên Bridge and the red bridge at the lake. The shapes are simplified.',
    squeezed: 'Distances and water. Trấn Quốc stands in West Lake and not in the river, Turtle Tower and the red bridge are much smaller next to the real houses, and Ba Vì is far from the centre.',
  },
  places: [
    { of: 'Turtle Tower', local: 'Tháp Rùa', text: 'Three small storeys with pointed arches, on an island near the middle of Hoàn Kiếm Lake. The lake is 700 m long, and nowhere deeper than 2 m.', link: 'https://en.wikipedia.org/wiki/Ho%C3%A0n_Ki%E1%BA%BFm_Lake', shot: { t: [-27.9, 5, 1.4], r: 29, up: 14, turn: -32 } },
    { of: 'The Huc Bridge', local: 'Cầu Thê Húc', text: 'A wooden bridge painted bright red. It leads from the shore of the lake to an islet with Ngọc Sơn Temple, from the 18th century.', link: 'https://en.wikipedia.org/wiki/Ho%C3%A0n_Ki%E1%BA%BFm_Lake', shot: { t: [-27.1, 1, 9], r: 15, up: 18, turn: 20 } },
    { of: 'One Pillar Pagoda', local: 'Chùa Một Cột', text: 'One stone pillar, 4 m high, carries a whole wooden temple over a lotus pond. It was blown up in 1954, and one year later it stood here again.', link: 'https://en.wikipedia.org/wiki/One_Pillar_Pagoda', shot: { t: [-28, 2.7, -10.6], r: 19, up: 16, turn: -50 } },
    { of: 'Hanoi Flag Tower', local: 'Cột cờ Hà Nội', text: 'Three square terraces, one on top of the other, and a tower with a winding stair inside. It was the lookout of the citadel. The doors have names: the eastern one is called Nghênh Húc.', link: 'https://en.wikipedia.org/wiki/Flag_Tower_of_Hanoi', shot: { t: [27.8, 8.8, -8.4], r: 46, up: 14, turn: 24 } },
    { of: 'Temple of Literature', local: 'Văn Miếu', text: 'A temple for Confucius, with five courts one behind the other. The model shows its pavilion from 1805: a red room with round windows on four white pillars. It is a symbol of the city.', link: 'https://en.wikipedia.org/wiki/Temple_of_Literature,_Hanoi', shot: { t: [26.7, 3.1, 5], r: 21, up: 16, turn: 24 } },
    { of: 'Tran Quoc Pagoda', local: 'Chùa Trấn Quốc', text: 'First it stood on the bank of the Red River. In 1615 it moved to an islet in West Lake, where you find it today. The model shows its tall red tower.', link: 'https://en.wikipedia.org/wiki/Tr%E1%BA%A5n_Qu%E1%BB%91c_Pagoda', shot: { t: [44, 4.5, 25], r: 27, up: 15, turn: 34 } },
    { of: 'Long Bien Bridge', local: 'Cầu Long Biên, 1902', text: 'Nineteen spans of steel over the Red River. Trains use it, and so do mopeds, bicycles and people on foot. Cars have to take another bridge.', link: 'https://en.wikipedia.org/wiki/Long_Bi%C3%AAn_Bridge', shot: { t: [2, 3, -36], r: 62, up: 13, turn: 12 }, full: true },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a milk flower tree or two old houses under tiled roofs. Then the houses grow the way Hà Nội grew: tube houses, old housing blocks with iron balconies, and glass towers.',
    models: { house: 'Two old low houses, side by side.', shop: 'Narrow, deep and tall, with a water tank on top.', office: 'Shops below, balconies up to a tiled roof.', round: 'Faded walls and iron balcony cages.', twin: 'Two towers with a shopping base.', cocoon: 'Two glass halves with sky gardens between them.', sky: 'Tall slabs of blue glass, the middle one highest.' },
  },
  moves: [['On the streets', 'Scooters everywhere, then cars, cyclos, bicycles and a few buses. Some people wear a conical hat.'], ['Around the city', 'A train with a green stripe goes around the twelve months.'], ['At the corners', 'Tea stalls with low stools, flower sellers, old iron lamps and wires on the poles.'], ['After dark', 'The arches of Turtle Tower and the round windows of the temple glow, and so do the signs for phở and cà phê.']],
  year: ['Peach blossom', 'Kumquats', 'Red silk cotton flowers', 'Easter lilies', 'Crape myrtle', 'Lotus', 'West Lake', 'Longan fruit', 'Young rice', 'Golden leaves', 'Persimmons', 'Winter mist'],
};
