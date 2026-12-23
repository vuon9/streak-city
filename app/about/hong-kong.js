// The About page of Hong Kong, see hue.js for how it works.
export default {
  head: 'Hong Kong, towers between peak and harbour', intro: 'The fragrant harbour, built from commits.',
  walk: {
    title: 'One walk from the Peak to the harbour',
    lead: 'The tram climbs the green hills at the back, up to the Peak Tower. Below stand the banks of Central, with the sharp corners of the Bank of China, and an old temple in a side street. The white roofs of the Convention Centre spread over the water. Across the harbour are the brick Clock Tower and the tallest tower of the city. The Big Buddha sits on an island far on the right.',
    real: 'The crossed white lines of the Bank of China, the bowl of the Peak Tower, the three curved roofs of the Convention Centre, and the hill of steps below the Buddha. The shapes are simplified.',
    squeezed: 'Distances and sides. The Buddha sits on Lantau, a much larger island in the west. And the harbour between the two shores is wider.',
  },
  places: [
    { of: 'Bank of China Tower', local: '中銀大廈, 1990', text: 'Four steel columns at the corners carry the weight. The first drawings showed many big X shapes. Experts in feng shui did not like them, so the architect I. M. Pei changed the design.', link: 'https://en.wikipedia.org/wiki/Bank_of_China_Tower_(Hong_Kong)', shot: { t: [-28.4, 8.8, -5.4], r: 46, up: 14, turn: -56 } },
    { of: 'International Commerce Centre', local: '環球貿易廣場, 2010', text: 'The tallest building of the city, 484 m. If you count its floors you will miss some: the number 4 sounds like death here, so floors with a 4 are left out.', link: 'https://en.wikipedia.org/wiki/International_Commerce_Centre', shot: { t: [-29.4, 11.4, 28.4], r: 58, up: 14, turn: 24 } },
    { of: 'Clock Tower', local: '鐘樓, 1915', text: 'Red brick and granite, 44 m high, with a long lightning rod on top. The bell came from England. After many silent years it rings every hour again since 2021.', link: 'https://en.wikipedia.org/wiki/Tsim_Sha_Tsui_Clock_Tower', shot: { t: [44.4, 3.7, 27.6], r: 24, up: 15, turn: 46 } },
    { of: 'Peak Tower', local: '凌霄閣, 1997', text: 'The architect Terry Farrell gave it the shape of a wok, the big round pan. It stands in a gap between the hills, 396 m above the sea.', link: 'https://en.wikipedia.org/wiki/Peak_Tower', shot: { t: [1, 8.6, -25], r: 40, up: 13, turn: -50 }, wide: true },
    { of: 'Man Mo Temple', local: '文武廟, 1847', text: 'Man is the god of writing, and Mo is the god of war. Students came to pray here before their exams.', link: 'https://en.wikipedia.org/wiki/Man_Mo_temples_in_Hong_Kong', shot: { t: [-28.4, 1.4, -12.8], r: 17, up: 17, turn: 50 } },
    { of: 'Convention and Exhibition Centre', local: '會議展覽中心', text: 'The roof looks like a bird that spreads its wings. The hall stands on land that people made in the harbour. Here the city went back to China in 1997.', link: 'https://en.wikipedia.org/wiki/Hong_Kong_Convention_and_Exhibition_Centre', shot: { t: [43.2, 1.8, -1], r: 23, up: 17, turn: 24 }, wide: true },
    { of: 'Tian Tan Buddha', local: '天壇大佛, 1993', text: 'The Big Buddha is 34 m high and made of 202 pieces of bronze. If you want to see him from close, you climb 268 steps.', link: 'https://en.wikipedia.org/wiki/Tian_Tan_Buddha', shot: { t: [54, 5, -27.6], r: 23, up: 13, turn: 24 } },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is an orchid tree, the flower on the flag, or a tong lau with a shop below. There is little flat land, so everything soon goes up: thin towers with one home on each floor, and whole walls of flats.',
    models: { house: 'Two narrow houses, side by side.', shop: 'A round corner with bright signs.', office: 'One home on each floor, thin as a pencil.', round: 'Flats in the shape of a cross.', twin: 'Two round glass towers with a garden between.', cocoon: 'The opening is for the dragon from the hills.', sky: 'Four glass shafts, a garden on each step.', garden: 'The bright ball court of a housing estate.' },
  },
  moves: [['On the streets', 'Red taxis, minibuses and tall trams with two decks, all on the left side.'], ['On the harbour', 'Ferries in green and white, and a junk with red sails.'], ['On the hills', 'The Peak Tram on its steep track, and black kites in the sky.'], ['After dark', 'Signs glow over the streets, and the towers light up along the water.']],
  year: ['Peach blossom', 'Lucky red', 'Spring mist', 'Kapok', 'Banyan', 'Dragon boats', 'Mango', 'The harbour', 'Lanterns', 'Night market', 'Orchid trees', 'Winter sea'],
};
