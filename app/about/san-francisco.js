// The About page of San Francisco, see hue.js for how it works.
export default {
  head: 'San Francisco, hills above the bay', intro: 'The city at the Golden Gate, built from commits.',
  walk: {
    title: 'One walk along the bay',
    lead: 'The Ferry Building stands on its pier on the left, below Coit Tower on its green hill and the white pyramid. On the right is Lombard Street with its flowers and its many turns, and then the round hall of the Palace of Fine Arts beside a lagoon. The Golden Gate Bridge goes from there to the hills across the water. Alcatraz lies in front.',
    real: 'The steps in the towers of the bridge, the two wings of the pyramid, the eight arches of the round hall, and the fog that slides in low over the water. The shapes are simplified.',
    squeezed: 'Distances. The bridge is really about 8 km from the Ferry Building, and Alcatraz is further from the shore.',
  },
  places: [
    { of: 'Golden Gate Bridge', local: '1937', text: 'The road hangs free for 1,280 m between the two towers. No bridge in the world had a longer middle part until 1964.', link: 'https://en.wikipedia.org/wiki/Golden_Gate_Bridge', shot: { t: [55, 5, -9], r: 37, up: 14, turn: 26 }, wide: true },
    { of: 'Transamerica Pyramid', local: '1972, 260 m', text: 'It gets thinner towards the top so that more light can reach the street. It was the tallest building of the city until 2017.', link: 'https://en.wikipedia.org/wiki/Transamerica_Pyramid', shot: { t: [-27.8, 10.6, -1.6], r: 59, up: 13, turn: 48 } },
    { of: 'Ferry Building', local: '1898', text: 'A clock tower of 75 m over a long hall. Ferries still leave from here, and inside people come for good food.', link: 'https://en.wikipedia.org/wiki/San_Francisco_Ferry_Building', shot: { t: [-38.4, 4.6, 18.6], r: 29, up: 15, turn: 22 } },
    { of: 'Coit Tower', local: '1933', text: 'Lillie Hitchcock Coit left money to make the city more beautiful. The tower is 55 m high, and 22 artists painted the walls inside with the life of California.', link: 'https://en.wikipedia.org/wiki/Coit_Tower', shot: { t: [-28, 5.4, 10], r: 31, up: 15, turn: 24 } },
    { of: 'Palace of Fine Arts', local: '1915', text: 'Bernard Maybeck made it for a world\'s fair. It was not built to last, so all of it was built again from 1964 to 1974.', link: 'https://en.wikipedia.org/wiki/Palace_of_Fine_Arts', shot: { t: [42, 3.5, -4.6], r: 23, up: 15, turn: -20 } },
    { of: 'Lombard Street', local: 'eight turns, 1922', text: 'The hill is too steep for a straight street, with a grade of 27 percent. So the cars go slowly from side to side.', link: 'https://en.wikipedia.org/wiki/Lombard_Street_(San_Francisco)', shot: { t: [27.5, 1.8, 6], r: 19, up: 24, turn: 6 } },
    { of: 'Alcatraz Island', local: '9 hectares of rock', text: 'First it was kept for the army, from 1850. The large cell house was ready in 1912. The island is part of a national park since 1972, and films like "The Rock" play here.', link: 'https://en.wikipedia.org/wiki/Alcatraz_Island', shot: { t: [-11.4, 1.6, 31.3], r: 20, up: 15, turn: 24 }, wide: true },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a California lilac in blue bloom, or two narrow Victorian houses side by side. Then come the flats over a corner store, the old offices of downtown, and towers that turn and fold.',
    models: { house: 'Two narrow Victorians side by side.', shop: 'Flats over a store, a round corner.', office: 'Bays, glazed tiles and a deep cornice.', round: 'White bays that turn on every floor.', twin: 'Two oval towers with white balconies.', cocoon: 'Glass, folded like paper.', sky: 'Pale terracotta with small spires.', garden: 'Stairs with a picture of waves in tiles.', pond: 'A steep round bridge in a tea garden.', meadow: 'A sloping lawn with picnic blankets.' },
  },
  moves: [['On the streets', 'Cars, bicycles and buses, and a cable car that climbs the hill.'], ['On the bay', 'Sails, ferries, and sea lions asleep at the old wharf.'], ['Around the city', 'A silver train with a red stripe goes around the twelve months.'], ['After dark', 'The open crown of the tallest tower glows over the city.']],
  year: ['Rain', 'Plum blossom', 'Green hills', 'Poppies', 'Lilac', 'Fog', 'The bay', 'More fog', 'Warm September', 'The red bridge', 'Late roses', 'Clear nights'],
};
