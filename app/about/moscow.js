// The About page of Moscow, see hue.js for how it works.
export default {
  head: 'Moscow, golden domes on the river', intro: 'The capital of Russia, built from commits.',
  walk: {
    title: 'One walk along the Moskva',
    lead: 'The Kremlin fills the right side with its red walls, and the many domes of Saint Basil\'s stand beside it. The Bolshoi Theatre is in the middle of the front, and the great white church with the golden dome is on the left. At the back a tower of stone with a star, the glass towers of Moscow City and the thin needle of Ostankino look over the roofs.',
    real: 'The different pattern of every dome, the clock on the Spasskaya Tower, the eight columns of the theatre, and the tower that turns with every floor. The shapes are simplified.',
    squeezed: 'Distances. The university is really in the southwest, Ostankino in the north and Moscow City in the west, each some kilometres from Red Square.',
  },
  places: [
    { of: 'Saint Basil\'s Cathedral', local: 'Храм Василия Блаженного', text: 'It has its name from Basil, a poor holy man who was buried here. The shape makes people think of the flames of a great fire. It is a museum since 1928.', link: 'https://en.wikipedia.org/wiki/Saint_Basil%27s_Cathedral', shot: { t: [51.4, 4.3, 23.6], r: 26, up: 15, turn: -26 } },
    { of: 'Moscow Kremlin', local: 'Московский Кремль', text: 'Kremlin means a fortress inside a city. The walls are from 1485 to 1495 and have 20 towers. Inside are five palaces and four cathedrals.', link: 'https://en.wikipedia.org/wiki/Moscow_Kremlin', shot: { t: [38.6, 3.6, 21.6], r: 39, up: 18, turn: -28 }, wide: true },
    { of: 'Bolshoi Theatre', local: 'Большой театр', text: 'Bolshoi simply means big. The hall has 1,740 seats, and more than 200 people dance in its ballet. You can see the front on the note of 100 rubles.', link: 'https://en.wikipedia.org/wiki/Bolshoi_Theatre', shot: { t: [3.5, 2.2, 24], r: 22, up: 16, turn: -30 }, wide: true },
    { of: 'Cathedral of Christ the Saviour', local: 'Храм Христа Спасителя', text: 'The tsar promised a church as a thank you when Napoleon had left the city in 1812. It is 103 m high, and 9,500 people fit in. A bridge for walkers leads to it over the river.', link: 'https://en.wikipedia.org/wiki/Cathedral_of_Christ_the_Saviour', shot: { t: [-27.5, 5.2, 24.4], r: 32, up: 15, turn: 24 } },
    { of: 'Moscow State University', local: 'МГУ, 1953', text: 'One of seven stone towers from the time of Stalin, called the Seven Sisters. Lev Rudnev drew it. The star at the top weighs 12 tons.', link: 'https://en.wikipedia.org/wiki/Main_building_of_Moscow_State_University', shot: { t: [13.5, 10.4, -27.4], r: 56, up: 14, turn: 14 } },
    { of: 'Moscow City', local: 'Москва-Сити', text: 'The business quarter was begun in 1995, 4 km west of Red Square. The Federation Tower is 374 m high.', link: 'https://en.wikipedia.org/wiki/Moscow_International_Business_Center', shot: { t: [37.4, 11, -19.5], r: 57, up: 14, turn: 24 } },
    { of: 'Ostankino Tower', local: 'Останкинская башня, 1967', text: 'It sends television. With 540 m it was the tallest tower in the world until 1975.', link: 'https://en.wikipedia.org/wiki/Ostankino_Tower', shot: { t: [-28.6, 12.8, -14], r: 65, up: 13, turn: -48 } },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a birch with a white trunk, or a small mansion in the pastel colours of the old town. Then come the houses from around 1905, the large blocks of the avenues, and glass.',
    models: { house: 'A pastel mansion of the old town.', shop: 'A house from around 1905, shops below.', office: 'A large stone block on an avenue.', round: 'A cream tower with a green cone on top.', twin: 'White ribs, dark ribs, a glass bridge.', cocoon: 'Cut like a crystal, with white edges.', sky: 'Three glass shafts with winter gardens.', garden: 'A playground in the yard of a block.', pond: 'A quiet pond, as at Patriarch\'s Ponds.' },
  },
  moves: [['On the streets', 'Cars, yellow taxis and blue buses under lime trees.'], ['On the river', 'White boats pass below the Kremlin.'], ['Around the city', 'A blue train with a pale stripe goes around the twelve months.'], ['After dark', 'Light falls on walls and domes, and the stars on the towers glow red.']],
  year: ['Snow', 'Deep frost', 'Mimosa', 'Birch leaves', 'Lilac', 'Lime trees', 'The river', 'Blue dusk', 'Golden birches', 'Rowan berries', 'Rain', 'Fir'],
};
