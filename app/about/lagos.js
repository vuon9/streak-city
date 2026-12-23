// The About page of Lagos, see hue.js for how it works.
export default {
  head: 'Lagos, bridges over a lagoon', intro: 'The largest city of Nigeria, built from commits.',
  walk: {
    title: 'One walk from the mainland to the islands',
    lead: 'The long bridge comes over the lagoon from the mainland at the back, past houses on stilts. On the right stand the white cathedral, the red walls of the culture centre and the theatre that looks like an officer\'s cap. Behind them the cables of the Lekki-Ikoyi bridge open over the water. The golden dome of the mosque is on the left, and a path leads through the treetops in front.',
    real: 'The bend of the long bridge, the pylon whose legs come close and open again, the gold screen of the culture centre, and the walk between the trees. The shapes are simplified.',
    squeezed: 'Distances. The theatre is really on the mainland, and the nature reserve is far out in the east.',
  },
  places: [
    { of: 'Lekki-Ikoyi Link Bridge', local: '2013, 1.36 km', text: 'The first bridge of the country that hangs on cables like this. It joins the quarters Lekki and Ikoyi across the lagoon.', link: 'https://en.wikipedia.org/wiki/Lekki-Ikoyi_Link_Bridge', shot: { t: [43, 5, 6.6], r: 38, up: 14, turn: -22 }, wide: true },
    { of: 'National Theatre', local: '1976', text: 'It was built for FESTAC, a great festival of African art in 1977. From above and from the side it looks like the cap of an officer. The main hall has 5,000 seats.', link: 'https://en.wikipedia.org/wiki/National_Arts_Theatre', shot: { t: [27.9, 1.5, 11.6], r: 19, up: 17, turn: 40 } },
    { of: 'John Randle Centre', local: 'for Yoruba Culture and History', text: 'John Randle gave the city its first public swimming pool in 1928. Beside it stands a new museum about the Yoruba people, open since 2024.', link: 'https://en.wikipedia.org/wiki/John_Randle_Centre_for_Yoruba_Culture_and_History', shot: { t: [30.2, 1.1, 2.1], r: 17, up: 18, turn: -46 } },
    { of: 'Cathedral Church of Christ', local: '1946', text: 'The cathedral goes back to 1869, and the building of today took from 1924 to 1946. It keeps relics of Samuel Ajayi Crowther, the first African bishop of the Anglican church.', link: 'https://en.wikipedia.org/wiki/Cathedral_Church_of_Christ,_Lagos', shot: { t: [27.6, 2.9, -4], r: 22, up: 16, turn: 22 } },
    { of: 'Lagos Central Mosque', local: '1988', text: 'Four minarets and a golden dome, 15 m wide. It opened in May 1988.', link: 'https://en.wikipedia.org/wiki/Lagos_Central_Mosque', shot: { t: [-28, 2.2, 1.6], r: 20, up: 16, turn: 46 } },
    { of: 'Third Mainland Bridge', local: 'eight lanes', text: 'Every morning it brings people from Yaba, Ikeja and Surulere to their work on Lagos Island, and every evening it brings them home. The first part was ready in 1980.', link: 'https://en.wikipedia.org/wiki/Third_Mainland_Bridge', shot: { t: [40, 0.8, -22.3], r: 29, up: 17, turn: -30 }, wide: true },
    { of: 'Lekki Conservation Centre', local: '78 hectares', text: 'A reserve of forest and swamp. Crocodiles, monitor lizards, small antelopes and many birds live here. A wooden path crosses the swamp, and there is a tree house 21 m above the ground.', link: 'https://en.wikipedia.org/wiki/Lekki_Conservation_Centre', shot: { t: [47.5, 1.6, 26], r: 23, up: 20, turn: 28 } },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a flame tree, a mango or an umbrella tree, or a house in Lekki with tall columns. Then come the shops and flats of Yaba, the offices of the 1960s, and towers at the ocean.',
    models: { house: 'A tall porch, a garden wall and a gate.', shop: 'Shops, balconies and a water tank.', office: 'Deep sunscreens and a mosaic wall.', round: 'Metal screens on a front like a sail.', twin: 'Balconies that swing out, a pool below.', cocoon: 'Bands that go over and under, like cloth.', sky: 'Two blades of glass, gardens between.', garden: 'Palms and a round shelter.', pond: 'A fountain between tall palms.', meadow: 'An island park with a winding path.', tree: 'A flame tree, a mango or an umbrella tree.' },
  },
  moves: [['On the streets', 'Yellow danfo buses, yellow taxis, small three-wheelers and cars.'], ['On the lagoon', 'Ferries and wooden canoes in bright colours.'], ['Around the city', 'A train with a blue stripe goes around the twelve months.'], ['After dark', 'The cables of the bridge shine, and smoke rises from the grills at the corners.']],
  year: ['Harmattan gold', 'Flame trees', 'The lagoon', 'Jacaranda', 'New leaves', 'Heavy rain', 'Soft rain', 'Sunflowers', 'Bright cloth', 'October green', 'Night blue', 'December parties'],
};
