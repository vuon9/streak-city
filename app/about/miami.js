// The About page of Miami, see hue.js for how it works.
export default {
  head: 'Miami, pastel houses at the beach', intro: 'The city of sea and neon, built from commits.',
  walk: {
    title: 'One walk from the tower to the lighthouse',
    lead: 'The yellow Freedom Tower stands on the left, beside a dark glass tower with white bones. The round steps of Miami Tower rise on the right, and a white cruise ship lies in the channel behind. South Beach runs along the front with bright lifeguard huts. A high bridge crosses the bay to Key Biscayne and its old lighthouse.',
    real: 'The belfry of the Freedom Tower, the white ribs that cross over the glass, the three round tiers of Miami Tower, and the huts, each in its own shape and colours. The shapes are simplified.',
    squeezed: 'Water. South Beach is really on an island of its own across the bay, and Key Biscayne lies to the south.',
  },
  places: [
    { of: 'Freedom Tower', local: '1925, 78 m', text: 'A newspaper, The Miami News, had its offices and its printing press here. The belfry copies the Giralda, a tower in Seville. Today there is an art museum inside.', link: 'https://en.wikipedia.org/wiki/Freedom_Tower_(Miami)', shot: { t: [-27.6, 7.3, -5.6], r: 40, up: 14, turn: -52 } },
    { of: 'One Thousand Museum', local: '2019, 215 m', text: 'The office of Zaha Hadid turned a tower inside out. The white frame that carries it stands outside the glass, so there are hardly any columns in the rooms.', link: 'https://en.wikipedia.org/wiki/One_Thousand_Museum', shot: { t: [-27.8, 7.8, 7], r: 42, up: 14, turn: -34 } },
    { of: 'Miami Tower', local: '1987, 191 m', text: 'Three round tiers of white and glass. By day it is quiet. At night the whole tower takes on colours, with new lights since 2012.', link: 'https://en.wikipedia.org/wiki/Miami_Tower', shot: { t: [27.6, 8.4, -8.6], r: 44, up: 14, turn: 24 } },
    { of: 'Cape Florida Lighthouse', local: 'Key Biscayne, 1825', text: 'In 1836 it was attacked in the war with the Seminole people. In 1855 it was made taller, up to 29 m. The brick house of the keeper stands beside it.', link: 'https://en.wikipedia.org/wiki/Cape_Florida_Light', shot: { t: [46, 3.8, 26], r: 25, up: 16, turn: 24 } },
    { of: 'South Beach', local: 'Miami Beach', text: 'In the 1930s this part of the beach filled up with Art Deco houses. The colourful lifeguard huts are younger. The architect William Lane drew them after Hurricane Andrew.', link: 'https://en.wikipedia.org/wiki/South_Beach', shot: { t: [0, 1, 19], r: 28, up: 17, turn: 22 }, wide: true },
  ],
  homes: {
    title: 'More commits, more balconies', lead: 'A quiet day is a royal palm or a low bungalow in a pastel colour. Then come the Art Deco hotels with their neon lines and, for the busiest days, the glass towers at the bay.',
    models: { house: 'A flat roof and small ledges against the sun.', shop: 'Rounded edges, a tall sign, neon at night.', office: 'A beach hotel with stepped shoulders.', round: 'Sea-green glass with white balconies.', twin: 'Two glass slabs, a pool and palms below.', cocoon: 'Straight on one side, full like a sail on the other.', sky: 'Glass boxes that sit a little out of line.' },
  },
  moves: [['On the streets', 'Cars most of all, with a few scooters and bicycles along the beach.'], ['On the water', 'Sails cross the bay, and waves roll onto the sand.'], ['Around the city', 'A white train with a pink stripe goes around the twelve months.'], ['After dark', 'Neon lines run along the hotels, and Miami Tower changes its colour.']],
  year: ['Clear winter sky', 'Strawberries', 'Spring sun', 'Bougainvillea', 'Mangoes', 'Royal poinciana', 'Warm sea', 'Thunderstorms', 'Mangroves', 'Jacaranda', 'Key limes', 'Flamingos'],
};
