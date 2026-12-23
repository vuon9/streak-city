// The About page of Buenos Aires, see hue.js for how it works.
export default {
  head: 'Buenos Aires, jacarandas and wide avenues', intro: 'The capital of Argentina, built from commits.',
  walk: {
    title: 'One walk from the avenue to the docks',
    lead: 'The white Obelisco stands on its wide avenue on the left. On the right are the pink house of the president, the theatre, and the congress under its green dome. The old docks lie in front, with a white bridge like a needle and a tall ship. The painted houses of La Boca are on the left of the docks, and a steel flower and a planetarium stand in the green of the park.',
    real: 'The great arch that joins the two halves of the pink house, the slim steps of the tower behind, the six petals of the flower, and the three legs of the planetarium. The shapes are simplified.',
    squeezed: 'Distances. The flower and the planetarium are really in the north of the city, and La Boca is in the south.',
  },
  places: [
    { of: 'Obelisco', local: 'Avenida 9 de Julio', text: 'A church stood here once, and in 1812 the flag of Argentina flew over the city from it for the first time. Inside are 206 steps, and four small windows at the top. Football wins are celebrated here.', link: 'https://en.wikipedia.org/wiki/Obelisco_de_Buenos_Aires', shot: { t: [-27.6, 8.6, 5], r: 48, up: 14, turn: 18 } },
    { of: 'Casa Rosada', local: '1898', text: 'The president works here. Why pink? One story says the colour mixes the red and the white of two parties that were enemies.', link: 'https://en.wikipedia.org/wiki/Casa_Rosada', shot: { t: [27.7, 1.9, 5.8], r: 24, up: 17, turn: 50 }, wide: true },
    { of: 'Congreso de la Nación', local: '1906', text: 'The parliament of the country, under a dome of 80 m.', link: 'https://en.wikipedia.org/wiki/Palace_of_the_Argentine_National_Congress', shot: { t: [48, 5.4, -10.6], r: 33, up: 15, turn: -20 } },
    { of: 'Floralis Genérica', local: '2002', text: 'Eduardo Catalano made a flower of steel and aluminium, 23 m high. It stands for all the flowers of the world. The petals open in the morning and close at sunset.', link: 'https://en.wikipedia.org/wiki/Floralis_Gen%C3%A9rica', shot: { t: [32.6, 2.1, 22.8], r: 19, up: 17, turn: 22 } },
    { of: 'Planetario', local: 'Galileo Galilei, 1966', text: 'A dome of 20 m for the stars. It also keeps a stone from the moon, brought home by Apollo 11.', link: 'https://en.wikipedia.org/wiki/Galileo_Galilei_planetarium', shot: { t: [47.6, 2.8, 25.6], r: 22, up: 16, turn: 20 } },
    { of: 'Puente de la Mujer', local: 'Bridge of the Woman, 2001', text: 'Many streets around it are named after women, so the bridge got its name from them. It is 170 m long, only for walkers, and it was made in Spain.', link: 'https://en.wikipedia.org/wiki/Puente_de_la_Mujer', shot: { t: [17.5, 2.2, 28.4], r: 24, up: 16, turn: 22 }, wide: true },
    { of: 'Caminito', local: 'La Boca', text: 'The painter Benito Quinquela Martín gave this small street its colours and made it a museum without a roof. "Caminito" is also a tango, from 1926.', link: 'https://en.wikipedia.org/wiki/Caminito', shot: { t: [-13.2, 1.3, 23.4], r: 19, up: 17, turn: -26 } },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a jacaranda, or a casa chorizo, a low house with its rooms in a row along a patio. Then come the corner café, flats with long balconies, and the glass towers of Catalinas and Puerto Madero.',
    models: { house: 'A low front, a long patio behind.', shop: 'A cut corner and iron balconies.', office: 'Long balconies, blank walls at the sides.', round: 'Deep square windows in white.', twin: 'Two towers tied by four bridges.', cocoon: 'Glass bowed out in front of brick.', sky: 'White balconies around a slim tower.', garden: 'Rose beds and a white pergola.', pond: 'Willows, swans and a white bridge.', meadow: 'A square with paths of brick dust.' },
  },
  moves: [['On the streets', 'Black and yellow taxis, coloured buses and many bicycles.'], ['In the docks', 'Yachts beside the old brick stores and the yellow cranes.'], ['Around the city', 'A white train with a pale blue stripe goes around the twelve months.'], ['After dark', 'The Obelisco and the green dome stand in white light.']],
  year: ['River summer', 'Carnival', 'Palo borracho', 'Autumn leaves', 'Sky blue', 'Wine', 'Winter', 'Storm', 'Lapacho', 'New leaves', 'Jacaranda', 'Tipa trees'],
};
