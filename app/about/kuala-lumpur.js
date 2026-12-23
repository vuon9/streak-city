// The About page of Kuala Lumpur, see hue.js for how it works.
export default {
  head: 'Kuala Lumpur, towers in the rainforest', intro: 'The capital of Malaysia, built from commits.',
  walk: {
    title: 'One walk from the river to the towers',
    lead: 'The striped mosque stands on the left where two rivers meet, next to the long red building with copper domes. Behind them is a grey hill with a cave and stairs in all colours. The Petronas Towers rise from their park on the right, and the blue roof of the National Mosque opens in front of them. KL Tower and the very tall Merdeka 118 look over the trees at the back.',
    real: 'The star shape of the twin towers and the bridge between them, the clock tower with its two smaller neighbours, the folded roof of the mosque, and the sharp glass triangles of Merdeka 118. The shapes are simplified.',
    squeezed: 'Distances. Batu Caves are really about 13 km north of the city, and the National Mosque is on the other side, near the old town.',
  },
  places: [
    { of: 'Petronas Twin Towers', local: 'Menara Berkembar Petronas, 452 m', text: 'Cut a tower across and you see a star with eight points, a pattern of Islamic art. César Pelli drew the towers, with 88 floors each. A concert hall lies at their feet.', link: 'https://en.wikipedia.org/wiki/Petronas_Towers', shot: { t: [28.45, 11.2, -9.5], r: 58, up: 14, turn: 24 } },
    { of: 'Merdeka 118', local: '118 floors, 2023', text: 'The glass is folded into diamonds, like the patterns of songket, the woven cloth of the Malays. They stand for the many peoples of the country. The spire alone is 161 m long.', link: 'https://en.wikipedia.org/wiki/Merdeka_118', shot: { t: [14.9, 13.6, -28.1], r: 70, up: 13, turn: -48 } },
    { of: 'KL Tower', local: 'Menara Kuala Lumpur, 1996', text: 'With its antenna it is 421 m high. A restaurant turns around in the head of the tower. Real rainforest grows on the hill below.', link: 'https://en.wikipedia.org/wiki/Kuala_Lumpur_Tower', shot: { t: [3, 11, -27.4], r: 51, up: 14, turn: -50 } },
    { of: 'Batu Caves', local: 'a hill of limestone', text: 'A temple for the god Murugan stands in the caves since 1891. In 2018 the stairs got a new coat of paint, each part in another colour. Monkeys live on the hill, and 21 kinds of bats live inside.', link: 'https://en.wikipedia.org/wiki/Batu_Caves', shot: { t: [-43.6, 4.4, -24.6], r: 31, up: 15, turn: 26 }, wide: true },
    { of: 'Masjid Jamek', local: '1909', text: 'It stands exactly where the rivers Klang and Gombak meet. Arthur Benison Hubback drew it with stripes, domes and two minarets.', link: 'https://en.wikipedia.org/wiki/Jamek_Mosque', shot: { t: [-28.4, 2.3, 11.5], r: 19, up: 17, turn: 24 } },
    { of: 'National Mosque', local: 'Masjid Negara, 1965', text: 'The roof is a star with 16 points, folded like an umbrella. The minaret beside it is 73 m high, and 15,000 people can pray here.', link: 'https://en.wikipedia.org/wiki/National_Mosque_of_Malaysia', shot: { t: [38.2, 2.6, 14.5], r: 24, up: 18, turn: 40 } },
    { of: 'Sultan Abdul Samad Building', local: '137 m long', text: 'It was built for the offices of the British, and later it was a court. The clock tower is 41 m high, under a dome of copper. Merdeka Square, the square of freedom, lies in front.', link: 'https://en.wikipedia.org/wiki/Sultan_Abdul_Samad_Building', shot: { t: [-30.6, 2.8, -4.5], r: 21, up: 16, turn: 48 }, wide: true },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a tabebuia in pink bloom or two terrace houses with a car porch. Then come shop lots with a covered walk, condominiums with a pool, and towers that make their own shade.',
    models: { house: 'A tiled porch, a gate and one long roof.', shop: 'A covered walk and deep sun screens.', office: 'Balconies, and a small roof on each wing.', round: 'A garden winds up around the glass.', twin: 'A glass bridge with a pool in it.', cocoon: 'White diamonds, like woven songket.', sky: 'Slim glass under a tall crown of light.', garden: 'Hibiscus and a wooden hut for a rest.' },
  },
  moves: [['On the streets', 'Cars most of all, then scooters and taxis, on the left side under wide rain trees.'], ['Around the city', 'A train with a red stripe goes around the twelve months on a track above the street.'], ['At the corners', 'Tea, satay and fruit stalls, and low fences with hibiscus.'], ['After dark', 'The twin towers shine white, and blue light lies on the river.']],
  year: ['Rain', 'Lanterns', 'Tabebuia', 'Rain trees', 'Hibiscus', 'Angsana', 'The lake', 'Independence night', 'Limestone', 'Dusk storm', 'Festival of lights', 'Rainforest'],
};
