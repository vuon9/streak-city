// The About page of Cairo, see hue.js for how it works.
export default {
  head: 'Cairo, a thousand minarets and three pyramids', intro: 'The city on the Nile, built from commits.',
  walk: {
    title: 'One walk across the Nile',
    lead: 'The pyramids and the Sphinx stand in the sand on the left, just beyond a strip of green fields. The Nile flows past, with sails and an island, and Cairo Tower stands on it like a flower. The pink museum is on the city side. On the right the great mosque looks down from the Citadel, above an old gate with two minarets and the wide court of Ibn Tulun.',
    real: 'The rows of stone and the smooth cap on one pyramid, the net of concrete around Cairo Tower, the winding stair of Ibn Tulun and the thin minarets on the Citadel. The shapes are simplified.',
    squeezed: 'Distances. The pyramids are really about 13 km from the centre, on the edge of the desert.',
  },
  places: [
    { of: 'Pyramids of Giza', local: 'أهرامات الجيزة', text: 'The largest was built for King Khufu. It was 146.6 m high when it had its smooth white skin, and today it is 138.5 m. Its sides point almost exactly north, east, south and west. Of the seven wonders of the old world, only this one still stands.', link: 'https://en.wikipedia.org/wiki/Great_Pyramid_of_Giza', shot: { t: [-46, 2.4, -7], r: 33, up: 16, turn: 28 }, wide: true },
    { of: 'Great Sphinx of Giza', local: 'أبو الهول', text: 'A lion with the head of a king, 73 m long, cut from the rock where it lies. It looks to the sunrise. Some red is still on its face, so it once had colours.', link: 'https://en.wikipedia.org/wiki/Great_Sphinx_of_Giza', shot: { t: [-47, 0.8, 4.8], r: 11, up: 15, turn: 36 } },
    { of: 'Cairo Tower', local: 'برج القاهرة\u200e, 1961', text: 'The architect Naoum Shebib put an open net of concrete around it. The restaurant at the top turns. No building in Egypt had been taller than the Great Pyramid before.', link: 'https://en.wikipedia.org/wiki/Cairo_Tower', shot: { t: [-29, 9.8, 29.5], r: 50, up: 14, turn: 28 } },
    { of: 'Mosque of Muhammad Ali', local: 'مسجد محمد علي\u200e, 1857', text: 'It follows the great mosques of Istanbul, and the dome is 52 m high. The king of France sent a clock for it. In return he got the obelisk that stands in Paris today.', link: 'https://en.wikipedia.org/wiki/Mosque_of_Muhammad_Ali', shot: { t: [35.6, 3.6, -8], r: 31, up: 15, turn: 40 }, wide: true },
    { of: 'Egyptian Museum', local: 'المتحف المصري\u200e, 1902', text: 'More than 170,000 old things in one pink house, on the square Tahrir.', link: 'https://en.wikipedia.org/wiki/Egyptian_Museum', shot: { t: [-28, 1.1, 5], r: 18, up: 18, turn: 40 } },
    { of: 'Mosque of Ibn Tulun', local: 'مسجد ابن طولون\u200e, 879', text: 'The oldest mosque of Egypt that is still in good shape. Pointed arches go around a very large court, and the walls have 128 windows. The stairs of the minaret are on the outside.', link: 'https://en.wikipedia.org/wiki/Mosque_of_Ibn_Tulun', shot: { t: [25.5, 0.9, 9], r: 20, up: 21, turn: -36 } },
    { of: 'Bab Zuweila', local: 'باب زويلة\u200e, 1092', text: 'One of three gates that are left of the old city wall. The two minarets on top belong to the mosque next door. They came more than 300 years later.', link: 'https://en.wikipedia.org/wiki/Bab_Zuweila', shot: { t: [38.6, 2.8, 8], r: 21, up: 16, turn: 24 } },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a royal poinciana with red flowers, or an old house with a mashrabiya, a window of turned wood. Then come the blocks of downtown, flats with balconies, and towers at the Nile.',
    models: { house: 'A window of turned wood, a wind catcher.', shop: 'French windows and a domed corner.', office: 'Rows of balconies from the 1970s.', round: 'A round hotel, a restaurant on top.', twin: 'Limestone with a bow of glass.', cocoon: 'Stone ribs that open like papyrus.', sky: 'Each step has a crown of petals.', garden: 'A green park with a channel of water.', pond: 'Papyrus, lotus and a wooden pergola.', meadow: 'A palm walk along the Nile.' },
  },
  moves: [['On the streets', 'White taxis with a black pattern, cars, small buses and scooters.'], ['On the Nile', 'Feluccas with one tall sail, and a river bus.'], ['Around the city', 'A metro train with a green stripe goes around the twelve months.'], ['After dark', 'Light falls on the pyramids and the Citadel, and Cairo Tower changes its colours.']],
  year: ['Winter sky', 'Deep blue', 'Almond blossom', 'New green', 'Jacaranda', 'Poinciana', 'The Nile', 'Mangoes', 'Date palms', 'Desert sand', 'Dates', 'Night blue'],
};
