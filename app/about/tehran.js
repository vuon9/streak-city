// The About page of Tehran, see hue.js for how it works.
export default {
  head: 'Tehran, plane trees below the snow', intro: 'The capital of Iran, built from commits.',
  walk: {
    title: 'One walk from the white gate to the mountains',
    lead: 'The white Azadi Tower stands on the right with its four curved feet. Behind it are the round theatre and the tiled gate of the bazaar, and Milad Tower looks over all of them. On the left the palace shows its two towers beside a long pool. A bridge for walkers swings over the highway in front. The snow of the Alborz closes the view.',
    real: 'The ribs and the turquoise tiles of Azadi Tower, the ring of slim columns around the theatre, the two decks of the bridge, and the white peaks behind the roofs. The shapes are simplified.',
    squeezed: 'Distances. Tajrish is really at the northern end of the city, and the white gate is at the western end.',
  },
  places: [
    { of: 'Azadi Tower', local: 'برج آزادی\u200e, 45 m', text: 'It was the gate to the city from the west, and it opened in 1972 with another name, Shahyad. Its arches bring together the time before Islam and the time after it. A museum lies under the ground.', link: 'https://en.wikipedia.org/wiki/Azadi_Tower', shot: { t: [47.5, 3, 24], r: 31, up: 17, turn: 28 }, wide: true },
    { of: 'Milad Tower', local: 'برج میلاد\u200e, 2008', text: 'The tallest tower of the country. Six lifts go up to a head with twelve floors, and one of the floors is a restaurant that turns.', link: 'https://en.wikipedia.org/wiki/Milad_Tower', shot: { t: [27, 12.4, -25], r: 63, up: 13, turn: 24 } },
    { of: 'Golestan Palace', local: 'کاخ گلستان', text: 'This is Shams-ol-Emareh, the Building of the Sun, begun in 1865 and ready after two years. The clock was a present from Queen Victoria.', link: 'https://en.wikipedia.org/wiki/Golestan_Palace', shot: { t: [-27.8, 2.9, 1.8], r: 23, up: 16, turn: 22 } },
    { of: 'Tabiat Bridge', local: 'پل طبیعت', text: 'It connects two parks over a motorway. Three columns carry it, in the shape of trees, and you can walk on two decks. Restaurants wait at both ends. It took 2,000 tons of steel.', link: 'https://en.wikipedia.org/wiki/Tabiat_Bridge', shot: { t: [-9.6, 0.8, 28], r: 26, up: 17, turn: -34 }, wide: true },
    { of: 'City Theater', local: 'تئاتر شهر\u200e, 1972', text: 'A round house by Ali Sardar Afkhami, 34 m wide and 15 m high.', link: 'https://en.wikipedia.org/wiki/City_Theater_of_Tehran', shot: { t: [28, 1.8, 8.4], r: 18, up: 17, turn: -26 } },
    { of: 'Tajrish Bazaar', local: 'بازار تجریش', text: 'A covered street in the north of the city. At its end you come to a holy tomb, Imamzadeh Saleh.', link: 'https://en.wikipedia.org/wiki/Tajrish', shot: { t: [28, 1.7, -2.9], r: 20, up: 17, turn: 50 }, wide: true },
    { of: 'Mount Damavand', local: 'دماوند\u200e, 66 km away', text: 'A sleeping volcano. It last broke out about 7,300 years ago, but gas still comes out near the top and leaves yellow sulphur. Hot springs flow at its foot. You can find the mountain on a banknote.', link: 'https://en.wikipedia.org/wiki/Mount_Damavand', shot: { t: [0, 12, -10], r: 58, up: 7, turn: -3 }, full: true },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is an arghavan, a tree that is pink all over in spring, or an old house around a blue pool. Then come flats with a front of pale stone, offices with white fins, and brick twins from the 1970s.',
    models: { house: 'Buff brick, coloured glass, a blue pool.', shop: 'Pale stone in front, a shop below.', office: 'White fins and a garden on the roof.', round: 'Three wings with round balconies.', twin: 'Brick towers with round stairs.', cocoon: 'A white screen of stars.', sky: 'A star with eight points, in three steps.', garden: 'Roses, cypresses and crossing water.', pond: 'Carpets on wooden beds at a tiled pool.', meadow: 'Plane trees and a stream, as on Valiasr.' },
  },
  moves: [['On the streets', 'Cars, yellow taxis and motorbikes under tall plane trees.'], ['Under the bridge', 'The traffic of a wide motorway, while people walk above it.'], ['Around the city', 'A metro train with a blue stripe goes around the twelve months.'], ['After dark', 'White lanterns light the streets, and the towers shine before the dark mountains.']],
  year: ['Clear winter sky', 'Cold blue', 'New year green', 'Arghavan', 'Roses', 'Mulberries', 'Turquoise tiles', 'Pomegranate red', 'Pistachios', 'Saffron', 'Late pomegranates', 'The longest night'],
};
