// The About page of Hyderabad, see hue.js for how it works.
export default {
  head: 'Hyderabad, pearls, domes and granite', intro: 'The city of the Nizams, built from commits.',
  walk: {
    title: 'One walk from the lake to the fort',
    lead: 'A white Buddha stands in the lake in front. On the left a temple of marble looks down from its rock. On the right are the four minarets of Charminar, with bazaar streets on all sides. Behind it come the palace of the Nizams, the domes of the royal tombs, and Golconda Fort on its hill. A bridge with two masts crosses the lake at the back.',
    real: 'The four arches and four minarets of Charminar, the rings of walls that climb the hill, the round domes on their square halls, and the boulders all around. The shapes are simplified.',
    squeezed: 'Distances. The fort and the tombs are really in the west, about 10 km from Charminar.',
  },
  places: [
    { of: 'Charminar', local: 'చార్మినార్, 1591', text: 'The name says it: four minarets. Each side is 20 m long. If you climb the 149 steps you come to a small mosque at the top. The street beside it sells bangles.', link: 'https://en.wikipedia.org/wiki/Charminar', shot: { t: [48.5, 7.6, 21], r: 40, up: 16, turn: 46 } },
    { of: 'Golconda Fort', local: 'గోల్కొండ కోట', text: 'It began as a fort of mud in the 11th century. Then it became the capital of kings, with 87 round bastions and eight gates. The world came here to buy diamonds.', link: 'https://en.wikipedia.org/wiki/Golconda_Fort', shot: { t: [48, 5.4, -23], r: 40, up: 15, turn: 26 }, wide: true },
    { of: 'Qutb Shahi Tombs', local: 'కుతుబ్ షాహీ సమాధులు', text: 'Once the domes were covered with blue and green tiles, and a few pieces are still there. The garden, the old wells and the tombs were repaired from 2013 to 2020.', link: 'https://en.wikipedia.org/wiki/Qutb_Shahi_tombs', shot: { t: [49.5, 4, -3.6], r: 29, up: 17, turn: 44 } },
    { of: 'Chowmahalla Palace', local: 'చౌమహల్లా ప్యాలెస్', text: 'The seat of the Nizams, the rulers of the city. Chow means four: it is a palace of four palaces. It took from 1750 until the 1860s to finish it.', link: 'https://en.wikipedia.org/wiki/Chowmahalla_Palace', shot: { t: [28, 2.4, -7], r: 21, up: 16, turn: 28 } },
    { of: 'Birla Mandir', local: 'బిర్లా మందిర్, 1976', text: 'A temple for the god Venkateswara, made of 2,000 tons of white marble. It stands on a hill called Naubat Pahad, high over the lake.', link: 'https://en.wikipedia.org/wiki/Birla_Mandir,_Hyderabad', shot: { t: [-30, 6.2, 3.4], r: 35, up: 14, turn: -30 } },
    { of: 'Hussain Sagar', local: 'హుస్సేన్ సాగర్, 1562', text: 'A lake made by people. It lies between Hyderabad and its sister city Secunderabad. Sailing boats race here every year since 1971.', link: 'https://en.wikipedia.org/wiki/Hussain_Sagar', shot: { t: [-4, 2, 26.5], r: 19, up: 14, turn: -28 } },
    { of: 'Durgam Cheruvu Cable Bridge', local: 'దుర్గం చెరువు, 2020', text: 'A bridge for the new west of the city, over a lake between the rocks. It is 764 m long, and at night its cables shine in all colours.', link: 'https://en.wikipedia.org/wiki/Durgam_Cheruvu_Bridge', shot: { t: [14.4, 3.6, -26.5], r: 32, up: 15, turn: 156 }, wide: true },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a tangedu full of yellow flowers or a pastel house with round corners. Then come the stone arcades of the old bazaar, the flats of the colonies, and the glass of the new west.',
    models: { house: 'Pastel walls and a round corner room.', shop: 'Shops of pearls behind pointed arches.', office: 'Flats with a stair of glass blocks.', round: 'A garden winds up around it like a stair.', twin: 'A pool hangs between the two towers.', cocoon: 'Glass cut like a gem.', sky: 'Three slim shafts, tied by gardens.', garden: 'Rose beds and a flower-shaped fountain.', pond: 'Still water between boulders.', meadow: 'A path between granite boulders.' },
  },
  moves: [['On the streets', 'Scooters, yellow autorickshaws, cars and buses, on the left side.'], ['On the water', 'A boat takes visitors to the Buddha in the lake.'], ['Around the city', 'A metro train with a red stripe goes around the twelve months on a track above the street.'], ['After dark', 'Light falls on the old stones from below, and the bridge changes its colours.']],
  year: ['Pearl', 'Palash', 'Neem flowers', 'Turquoise tiles', 'Mangoes', 'Gulmohar', 'First rain', 'Wet leaves', 'The lake', 'Festival marigold', 'Irani chai', 'Winter dusk'],
};
