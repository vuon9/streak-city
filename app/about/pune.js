// The About page of Pune, see hue.js for how it works.
export default {
  head: 'Pune, forts, wadas and students', intro: 'The city below the Sahyadri mountains, built from commits.',
  walk: {
    title: 'One walk from the hill to the fort',
    lead: 'Broad steps climb to the white temples of Parvati on the left. On the right stand the thick walls of Shaniwar Wada, the arches of the Aga Khan Palace, and the tower of the university. Sinhagad, the fort on its table mountain, looks over the city at the back. Two rivers meet in front, beside a golden temple and a Japanese garden.',
    real: 'The bastions and the timber gallery over the gate, the three floors of arches that step back, and the black cliffs under the fort. The shapes are simplified.',
    squeezed: 'Distances and heights. Sinhagad is really about 28 km southwest of the city and much higher than here.',
  },
  places: [
    { of: 'Shaniwar Wada', local: 'शनिवार वाडा, 1732', text: 'The first stone was laid on a Saturday, so it is called the Saturday house. It once had seven floors. In 1828 it burned for seven days, and only the walls and the gates were left.', link: 'https://en.wikipedia.org/wiki/Shaniwar_Wada', shot: { t: [51, 2.8, 14], r: 27, up: 18, turn: 28 }, wide: true },
    { of: 'Aga Khan Palace', local: 'आगाखान पॅलेस, 1892', text: 'Aga Khan III built it, and Aga Khan IV gave it to the people of India in 1969. Inside there is a museum about Gandhi, and a shop with cloth woven by hand.', link: 'https://en.wikipedia.org/wiki/Aga_Khan_Palace', shot: { t: [51, 3.8, -10.6], r: 28, up: 16, turn: 48 } },
    { of: 'Savitribai Phule Pune University', local: 'सावित्रीबाई फुले पुणे विद्यापीठ', text: 'A governor spent the rainy season in this house. Since 1949 it is a university, and since 2014 it has the name of Savitribai Phule.', link: 'https://en.wikipedia.org/wiki/Savitribai_Phule_Pune_University', shot: { t: [49, 6, -26.6], r: 35, up: 14, turn: 46 } },
    { of: 'Sinhagad Fort', local: 'सिंहगड, 1,317 m', text: 'People love to walk up here: 2.7 km of path and 600 m of height. The old name of the fort is Kondhana. The mast on the top has sent television to the city since 1973.', link: 'https://en.wikipedia.org/wiki/Sinhagad', shot: { t: [16, 5.6, -24.5], r: 42, up: 14, turn: 46 }, wide: true },
    { of: 'Parvati Hill', local: 'पर्वती, 1749', text: 'More than a hundred steps lead up to a temple for Shiva. The top is 640 m above the sea.', link: 'https://en.wikipedia.org/wiki/Parvati_Hill', shot: { t: [-30.7, 5.2, -0.1], r: 32, up: 14, turn: -24 } },
    { of: 'Shinde Chhatri', local: 'शिंदे छत्री, 1794', text: 'A memorial for the general Mahadji Shinde. Chhatri also means umbrella, and out of respect you may not open yours in here.', link: 'https://en.wikipedia.org/wiki/Shinde_Chhatri', shot: { t: [-25.6, 3.4, 32.8], r: 26, up: 17, turn: -46 } },
    { of: 'Pune-Okayama Friendship Garden', local: 'पु. ल. देशपांडे उद्यान', text: 'A Japanese garden for the friendship with the city of Okayama. It follows a garden there that is 300 years old. The stream gets its water from a canal.', link: 'https://en.wikipedia.org/wiki/Pune-Okayama_Friendship_Garden', shot: { t: [1.6, 0.2, 32.6], r: 19, up: 20, turn: -46 } },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a buch, a cork tree with white flowers, or a wada, the old house around a court. Then come the timber galleries of the old town, the flats of a society, and the glass of the software parks.',
    models: { house: 'Four tiled wings around a court.', shop: 'Timber galleries over the shops.', office: 'Round balconies, solar heaters on top.', round: 'A drum of glass between walls of stone.', twin: 'Floors like waves, joined by a garden.', cocoon: 'Two leaves of glass around a green slot.', sky: 'White ribs and three garden floors.', garden: 'An old banyan with hanging roots.', meadow: 'A college lawn with bicycles at a rack.' },
  },
  moves: [['On the streets', 'Scooters most of all, then autorickshaws, cars and buses, on the left side.'], ['On the river', 'Rowing boats of the college club.'], ['Around the city', 'A metro train with a blue-green stripe goes around the twelve months on a track above the street.'], ['After dark', 'Warm light falls on the walls of Shaniwar Wada and on the golden temple.']],
  year: ['Clear winter sky', 'Palash', 'Bougainvillea', 'Mangoes', 'Gulmohar', 'First rain', 'Green hills', 'Rain clouds', 'Marigold', 'Copperpod', 'Kachnar', 'Morning mist'],
};
