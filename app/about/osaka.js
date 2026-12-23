// The About page of Osaka, see hue.js for how it works.
export default {
  head: 'Osaka, castle, canal and bright signs', intro: 'The city that loves to eat, built from commits.',
  walk: {
    title: 'One walk from the castle to the harbour',
    lead: 'The castle stands on the right, high on its stone base with water around it. On the left Tsūtenkaku lights up the food streets at its feet, and the big wheel turns behind it. The canal of Dōtonbori runs along the front with yellow boats. The red Minato Bridge leads to the harbour, and the Ikoma hills lie at the back.',
    real: 'The five green roofs of the castle and its black and gold top floor, the eight sides of Tsūtenkaku, and the red steel of the bridge. The shapes are simplified.',
    squeezed: 'Distances. The wheel and the bridge are in the harbour, far to the west of the castle. And the canal really runs through the middle of the city.',
  },
  places: [
    { of: 'Osaka Castle', local: '大阪城', text: 'Five storeys from outside, but eight inside, with lifts and a museum. The walls are blocks of granite that hold each other without mortar. In cherry blossom time people come to eat under the trees.', link: 'https://en.wikipedia.org/wiki/Osaka_Castle', shot: { t: [27.8, 7.6, -8], r: 40, up: 14, turn: 24 } },
    { of: 'Tsutenkaku', local: '通天閣, 1956', text: 'The name means the tower that reaches heaven. It is 108 m high. The colour of the light at the top tells tomorrow\'s weather.', link: 'https://en.wikipedia.org/wiki/Ts%C5%ABtenkaku', shot: { t: [-27.6, 8.2, 5], r: 43, up: 14, turn: -30 } },
    { of: 'Tempozan Ferris Wheel', local: '天保山大観覧車, 1997', text: 'For two years this was the tallest wheel in the world, with 112.5 m. Its lights know the weather too: orange for sun, green for clouds, blue for rain.', link: 'https://en.wikipedia.org/wiki/Tempozan_Ferris_Wheel', shot: { t: [-28, 5.6, -9], r: 33, up: 15, turn: -48 } },
    { of: 'Dotonbori', local: '道頓堀', text: 'The canal was dug from 1612 to 1615. Today its banks are the loudest place of the city at night, with one bright sign beside the other.', link: 'https://en.wikipedia.org/wiki/D%C5%8Dtonbori', shot: { t: [0, 1.4, 14], r: 26, up: 17, turn: -30 }, wide: true },
    { of: 'Minato Bridge', local: '港大橋, 1974', text: 'Two decks of road, one above the other, inside a frame of red steel. The bridge is 983 m long, and the middle part alone is 510 m.', link: 'https://en.wikipedia.org/wiki/Minato_Bridge', shot: { t: [36, 2.4, 20], r: 34, up: 14, turn: -26 } },
  ],
  homes: {
    title: 'More commits, more signs', lead: 'A quiet day is a golden ginkgo or a small shop with something to eat. A busy day gets louder: signs over the whole front, then real towers of Osaka, one with a road through its middle and one with a garden in the sky.',
    models: { house: 'A food stall with an octopus on the roof.', shop: 'Hanging signs and a big sea creature.', office: 'A slab that is mostly one giant sign.', round: 'A round tower with a road through it.', twin: 'Two towers carry one garden with a hole in it.', cocoon: 'Brick with round corners, and a tall tower on top.', sky: 'Three glass blocks with a garden on each step.' },
  },
  moves: [['On the streets', 'Bicycles most of all, then cars, taxis and vans, and more people than in most cities here.'], ['On the canal', 'Yellow river boats pass under the bridge in front of the lights.'], ['Around the city', 'A train with an orange stripe goes around the twelve months.'], ['After dark', 'Red paper lanterns glow over the pavement, and the signs light up the whole canal.']],
  year: ['Lucky bamboo', 'Plum blossom', 'Rape blossom', 'Cherry blossom', 'Camphor trees', 'Hydrangea', 'River festival', 'Octopus', 'Float festival', 'Chestnuts', 'Golden ginkgo', 'Winter lights'],
};
