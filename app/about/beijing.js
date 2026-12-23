// The About page of Beijing, see hue.js for how it works.
export default {
  head: 'Beijing, palaces and grey lanes', intro: 'The capital of China, built from commits.',
  walk: {
    title: 'One walk from the temple to the wall',
    lead: 'The blue roofs of the Temple of Heaven stand on the left, and the White Dagoba looks down from its hill behind them. On the right are the two giants of the new city, one bent into a loop and one shaped like a wine vessel. The Forbidden City lies in front behind its moat, next to the Bird\'s Nest. Grey roofs go on all around, up to the hills with the Great Wall.',
    real: 'The three blue roofs and three marble terraces of the temple, the order of gate, halls and hill in the palace, the slim waist of CITIC Tower and the loop of the television building. The shapes are simplified.',
    squeezed: 'Distances and the plan. The palace is really in the exact middle of the city, with the Temple of Heaven south of it and the stadium north of it. The wall is about 80 km away.',
  },
  places: [
    { of: 'Temple of Heaven', local: '天坛, 1420', text: 'A calendar made of pillars: four for the seasons, twelve for the months, twelve for the hours of the day. The hall is 38 m high, and its blue tiles stand for the sky.', link: 'https://en.wikipedia.org/wiki/Temple_of_Heaven', shot: { t: [-27.6, 4.2, 5], r: 28, up: 16, turn: -34 } },
    { of: 'White Dagoba, Beihai Park', local: '北海白塔, 1651', text: 'A white tower in the style of Tibet, 40 m high, on an island hill. It was built for a visit of the fifth Dalai Lama.', link: 'https://en.wikipedia.org/wiki/Beihai_Park', shot: { t: [-27.8, 3.4, -8.6], r: 23, up: 17, turn: -48 } },
    { of: 'CCTV Headquarters', local: '中央电视台总部大楼, 2012', text: 'Two leaning towers that meet at the top and at the foot, 234 m high. The office of Rem Koolhaas and Ole Scheeren drew it. In the city it has a nickname: the big boxer shorts.', link: 'https://en.wikipedia.org/wiki/CCTV_Headquarters', shot: { t: [27.8, 5, -6], r: 34, up: 16, turn: -30 } },
    { of: 'CITIC Tower', local: '中国尊, 2018', text: 'The tallest tower of the city, 528 m. It is wide at the foot, slim in the middle and wide again at the top, like a zun, a wine vessel of old China.', link: 'https://en.wikipedia.org/wiki/China_Zun', shot: { t: [27, 11.4, -25], r: 58, up: 14, turn: -24 } },
    { of: 'Great Wall', local: '八达岭长城, Badaling', text: 'This part dates from the Ming dynasty, just after 1500. In 1957 it was the first part that opened to visitors. The highest tower stands at about 1,015 m, and a fast train goes there.', link: 'https://en.wikipedia.org/wiki/Badaling', shot: { t: [0, 10, -10], r: 58, up: 7, turn: -1 }, wide: true },
    { of: 'Forbidden City', local: '故宫, the Palace Museum', text: 'Almost every roof is yellow, the colour of the emperor. The wall is about 8 m high and the moat 52 m wide. The green hill behind it was made by people. Since 1925 the palace is a museum.', link: 'https://en.wikipedia.org/wiki/Forbidden_City', shot: { t: [48.6, 0.8, 25], r: 34, up: 27, turn: 26 }, wide: true },
    { of: 'Bird\'s Nest', local: '国家体育场, 2008', text: 'Two buildings in one: a red bowl of concrete with 80,000 seats, and around it a frame of steel that touches it nowhere. The artist Ai Weiwei helped with the design.', link: 'https://en.wikipedia.org/wiki/Beijing_National_Stadium', shot: { t: [-8, 0.6, 27.6], r: 27, up: 24, turn: 22 } },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a lilac tree or a grey house around a small yard. Then the decades follow each other: brick flats from the 1960s, tower blocks with coloured bands, a hotel under a green tiled roof, and glass.',
    models: { house: 'Grey brick, a red door and a small yard.', shop: 'Brick flats with glass balconies.', office: 'A tower block with a small tiled hat.', round: 'White bands that close in at the top.', twin: 'Flats joined high up by glass bridges.', cocoon: 'A stone hotel with a green tiled roof.', sky: 'Silver fins and an open, lit top.' },
  },
  moves: [['On the streets', 'More bicycles than in any other city here, with cars, taxis and buses.'], ['Around the city', 'A metro train with a red stripe goes around the twelve months.'], ['At the corners', 'Bird cages hang in the shade, and stone tables wait for a board game under long rows of scholar trees.'], ['After dark', 'Light falls on the old palaces from below, and the lamps carry clusters of white globes.']],
  year: ['Ice', 'Lanterns', 'Magnolia', 'Lilac', 'Willows', 'Lotus', 'The palace lake', 'Jade', 'Chrysanthemums', 'Red leaves', 'Persimmons', 'Grey brick'],
};
