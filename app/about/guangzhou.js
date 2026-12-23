// The About page of Guangzhou, see hue.js for how it works.
export default {
  head: 'Guangzhou, flowers on the Pearl River', intro: 'The old port of the south, built from commits.',
  walk: {
    title: 'One walk from the old halls to the slim tower',
    lead: 'On the left the blue roofs of the Memorial Hall stand below a hill with a red tower. On the right are the grey halls of the Chen families and a cathedral of stone. Across the water Canton Tower turns its narrow waist, and the Opera House lies on the bank like two boulders. Old trading houses hide under the trees of Shamian Island in front.',
    real: 'The eight sides of the Memorial Hall, the five floors of Zhenhai Tower, the coloured figures on the ridges, and the ring of steel tubes that turns on its way up. The shapes are simplified.',
    squeezed: 'Distances. The old city is in the west, and the Opera House and the new towers are about 5 km to the east.',
  },
  places: [
    { of: 'Canton Tower', local: '广州塔, 2010', text: 'Take two ellipses, turn one against the other and connect them with straight tubes: you get a waist. Sixteen glass cabins go around the edge of the roof. The highest deck is at 488 m.', link: 'https://en.wikipedia.org/wiki/Canton_Tower', shot: { t: [50.5, 12.4, -21], r: 62, up: 13, turn: 24 } },
    { of: 'Chen Clan Ancestral Hall', local: '陈家祠, 1894', text: 'Nine halls and six courtyards. Look at the roofs, the beams and the walls: there are figures of wood, stone, brick, pottery and iron everywhere. Today it is a museum of folk art.', link: 'https://en.wikipedia.org/wiki/Chen_Clan_Ancestral_Hall', shot: { t: [27.8, 1.4, 8.6], r: 21, up: 21, turn: 26 }, wide: true },
    { of: 'Sacred Heart Cathedral', local: '石室圣心大教堂', text: 'The front follows a church in Paris, Saint Clotilde. The two towers are 53 m high. Work began in 1861, and the bells came from France.', link: 'https://en.wikipedia.org/wiki/Sacred_Heart_Cathedral_(Guangzhou)', shot: { t: [27.8, 4.4, -3.7], r: 27, up: 15, turn: 24 } },
    { of: 'Sun Yat-sen Memorial Hall', local: '中山纪念堂, 1931', text: 'A hall for 3,240 people, 71 m wide, and no pillar stands in the way. The architect Lu Yanzhi gave it eight sides.', link: 'https://en.wikipedia.org/wiki/Sun_Yat-sen_Memorial_Hall_(Guangzhou)', shot: { t: [-27.8, 3.1, 5.4], r: 23, up: 17, turn: -24 } },
    { of: 'Zhenhai Tower', local: '镇海楼, 1380', text: 'The name means the tower that guards the sea. Because of its five floors people also call it the five-story pagoda. Today it holds the museum of the city.', link: 'https://en.wikipedia.org/wiki/Zhenhai_Tower_(Guangzhou)', shot: { t: [-27.9, 4.4, -8.6], r: 27, up: 15, turn: -46 } },
    { of: 'Guangzhou Opera House', local: '广州大剧院, 2010', text: 'Zaha Hadid thought of two stones that the Pearl River has washed smooth. One is dark and one is light, with glass in the folds.', link: 'https://en.wikipedia.org/wiki/Guangzhou_Opera_House', shot: { t: [49, 1, 26.5], r: 21, up: 20, turn: 24 } },
    { of: 'Shamian Island', local: '沙面', text: 'A small island of 0.3 square kilometres, with a canal between it and the city. The trading houses of Europeans still stand here, next to two churches, hotels and quiet walks under old trees.', link: 'https://en.wikipedia.org/wiki/Shamian_Island', shot: { t: [-20.4, 0.8, 28.4], r: 23, up: 21, turn: -26 }, wide: true },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a kapok, the red flower of the city, or a grey brick house from the old west side. Then come shops with a covered walk against sun and rain, tiled flats, and towers that let the wind through.',
    models: { house: 'Grey brick, a barred door, coloured glass.', shop: 'Shops under a covered walk.', office: 'Pale tiles, four wings and bay windows.', round: 'Balconies that swell like a wave.', twin: 'A mall with a garden, two towers above.', cocoon: 'Two open slots let the wind through.', sky: 'A crystal with corners like long diamonds.', garden: 'The flower market before New Year.', pond: 'A lotus pond, a zigzag bridge and a pavilion.' },
  },
  moves: [['On the streets', 'More scooters than cars, with taxis and bicycles, under banyans and orchid trees.'], ['On the river', 'Night boats with lit decks, a water bus and barges.'], ['Around the city', 'A metro train with a green stripe goes around the twelve months.'], ['After dark', 'The rings of Canton Tower shine in blue, violet and pink.']],
  year: ['Kumquats', 'Peach blossom', 'Kapok', 'Spring mist', 'Banyan', 'Lychees', 'Pearl River', 'Star fruit', 'Orchids', 'Jade', 'Orchid trees', 'Grey brick'],
};
