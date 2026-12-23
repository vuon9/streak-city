// The About page of Jakarta, see hue.js for how it works.
export default {
  head: 'Jakarta, a harbour that became a giant', intro: 'The largest city of Indonesia, built from commits.',
  walk: {
    title: 'One walk from the old harbour to the golden flame',
    lead: 'Wooden ships lie at the quay on the right. Behind them Monas stands in its green park and carries a golden flame. The white dome of Istiqlal and the thin spires of the cathedral stand side by side at the back. On the left are the old town hall with its red roof and the tower that looks like a pen. Red roofs go on and on, as far as the three volcanoes.',
    real: 'The wide cup and the slim shaft of Monas, the mosque and the cathedral as neighbours, the round pool of the Welcome Monument, and the ships with two masts. The shapes are simplified.',
    squeezed: 'Distances. The old town and the harbour are really in the north, about 5 km from Monas, and the volcanoes are far to the south.',
  },
  places: [
    { of: 'Monas', local: 'Monumen Nasional, 1975', text: 'A tall shaft on a wide cup, like a pestle in a rice mortar. It stands for balance. You can look out from 115 m, and below the ground a museum tells history in 51 small scenes.', link: 'https://en.wikipedia.org/wiki/National_Monument_(Indonesia)', shot: { t: [44.4, 12, -2.6], r: 62, up: 14, turn: 24 } },
    { of: 'Istiqlal Mosque', local: 'Masjid Istiqlal, 1978', text: 'The name means independence. The dome is 45 m wide, for the year 1945. Five floors stand for the five pillars of Islam. There is room for about 200,000 people.', link: 'https://en.wikipedia.org/wiki/Istiqlal_Mosque,_Jakarta', shot: { t: [43, 4, -21.4], r: 36, up: 17, turn: 54 }, wide: true },
    { of: 'Jakarta Cathedral', local: 'Gereja Katedral, 1901', text: 'Neo-Gothic, with a frame of iron. The two spires are 60 m high and so light that you can see the sky through them.', link: 'https://en.wikipedia.org/wiki/Jakarta_Cathedral', shot: { t: [29.7, 4.8, -21.1], r: 28, up: 15, turn: 16 } },
    { of: 'Welcome Monument', local: 'Selamat Datang', text: 'A man and a woman of bronze lift their hands. They greeted the guests of the Asian Games in the 1960s, and they have never stopped.', link: 'https://en.wikipedia.org/wiki/Selamat_Datang_Monument', shot: { t: [28, 3.4, 5.4], r: 24, up: 16, turn: 24 } },
    { of: 'Wisma 46', local: '1996, 262 m', text: 'It looks like the tip of a fountain pen. For twenty years no building in Indonesia was higher.', link: 'https://en.wikipedia.org/wiki/Wisma_46', shot: { t: [-26.9, 8.6, -9.6], r: 45, up: 14, turn: -44 } },
    { of: 'Jakarta History Museum', local: 'Museum Fatahillah, 1710', text: 'Once this was the city hall of Batavia, the old name of the city in the time of the Dutch. It is a museum since 1974.', link: 'https://en.wikipedia.org/wiki/Jakarta_History_Museum', shot: { t: [-27.8, 2.8, 4.2], r: 21, up: 16, turn: -26 } },
    { of: 'Sunda Kelapa', local: 'the old port', text: 'The harbour of a Hindu kingdom at the mouth of the river Ciliwung. In 1527 the men of Fatahillah took it and gave it a new name: Jayakarta. From that word comes the name of the city.', link: 'https://en.wikipedia.org/wiki/Sunda_Kelapa', shot: { t: [45, 1.4, 22.4], r: 22, up: 16, turn: -34 }, wide: true },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a ketapang tree with its flat layers of leaves, or two small houses of a kampung. Then come the ruko, a shop with a home above, and the towers of Thamrin and Sudirman.',
    models: { house: 'Two narrow homes with washing on the roof.', shop: 'A shop below, a family above.', office: 'Deep concrete frames against the sun.', round: 'Two glass shells that slide past each other.', twin: 'Slim flats on a mall with a palm garden.', cocoon: 'Every floor turns a little.', sky: 'A net of diamonds and a lantern on top.', pond: 'An old village lake with lotus flowers.' },
  },
  moves: [['On the streets', 'Scooters in crowds, orange bajaj with three wheels, cars and buses, all on the left side.'], ['On the bay', 'Ships under sail and painted fishing boats.'], ['Around the city', 'A metro train with a blue stripe goes around the twelve months.'], ['After dark', 'Lamps light the monuments, and the towers glow above the small roofs.']],
  year: ['Heavy rain', 'High water', 'New leaves', 'Rambutan', 'Bougainvillea', 'Birthday sky', 'Dry season sun', 'Independence red', 'The sea', 'Tabebuya', 'Mangroves', 'Evening rain'],
};
