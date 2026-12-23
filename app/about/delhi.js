// The About page of Delhi, see hue.js for how it works.
export default {
  head: 'Delhi, many cities in one', intro: 'The capital of India, built from commits.',
  walk: {
    title: 'One walk through a thousand years',
    lead: 'The three striped domes of the Jama Masjid stand on the left. On the right Qutub Minar rises behind an old garden with a tomb, and India Gate stands on its long lawn. The red walls of the fort are at the back, near the river. In front a white lotus opens between nine pools, and Humayun lies under his great dome.',
    real: 'The ribs and balconies of Qutub Minar, the garden in four parts around the tomb, the three rings of petals, and the steps of the mosque. The shapes are simplified.',
    squeezed: 'Distances. Qutub Minar is really far in the south of the city, and the fort and the mosque are close neighbours in Old Delhi.',
  },
  places: [
    { of: 'Qutub Minar', local: 'क़ुतुब मीनार', text: 'Five storeys, each with a balcony. It is 14 m wide at the foot and less than 3 m at the top. Lightning hit the top in 1369, and it was built again. The bands of stone are full of writing.', link: 'https://en.wikipedia.org/wiki/Qutb_Minar', shot: { t: [27.8, 8.2, -9.6], r: 43, up: 14, turn: -50 } },
    { of: 'Red Fort', local: 'लाल क़िला', text: 'The walls are 2.4 km long and up to 33 m high. At first they were red and white. Every year on 15 August, the day of independence, the prime minister speaks from here to the whole country.', link: 'https://en.wikipedia.org/wiki/Red_Fort', shot: { t: [48, 2.8, -24.1], r: 30, up: 15, turn: -26 }, wide: true },
    { of: 'India Gate', local: 'इंडिया गेट, 1931', text: 'Edwin Lutyens drew this memorial, 42 m high. Many people think of the Arc de Triomphe in Paris when they see it.', link: 'https://en.wikipedia.org/wiki/India_Gate', shot: { t: [48, 3.7, 6], r: 24, up: 15, turn: 26 } },
    { of: 'Lodhi Garden', local: 'लोधी गार्डन', text: 'Joggers run around the tombs of kings from the 15th and 16th century. It is a park of 90 acres in the middle of the city.', link: 'https://en.wikipedia.org/wiki/Lodhi_Gardens', shot: { t: [27.8, 2.4, 5.4], r: 19, up: 17, turn: -46 } },
    { of: 'Jama Masjid', local: 'जामा मस्जिद, 1656', text: 'The great mosque of the old city. Its two striped minarets are 41 m high, and 25,000 people fit into the court.', link: 'https://en.wikipedia.org/wiki/Jama_Masjid,_Delhi', shot: { t: [-29.7, 4, 3], r: 27, up: 17, turn: 44 } },
    { of: 'Humayun\'s Tomb', local: 'हुमायूँ का मक़बरा, 1572', text: 'Two architects from Persia, father and son, built one dome inside another. Paths and water cut the garden into four squares. More than 100 people are buried here.', link: 'https://en.wikipedia.org/wiki/Humayun%27s_Tomb', shot: { t: [14, 2, 27.6], r: 26, up: 20, turn: -26 }, wide: true },
    { of: 'Lotus Temple', local: 'कमल मंदिर, 1987', text: 'Nine sides, nine doors and nine pools, so that the flower seems to float. The marble comes from Greece. More than five million people visit every year.', link: 'https://en.wikipedia.org/wiki/Lotus_Temple', shot: { t: [-16.6, 1.6, 27.8], r: 20, up: 20, turn: 24 } },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is an amaltas full of yellow flowers, or a haveli with a carved door. Then come the bazaar houses, the flats of a housing society, and offices from the round ones of the 1980s to the new high towers.',
    models: { house: 'Painted plaster and a carved balcony.', shop: 'An open shop and a tall sign.', office: 'Two wings with arched tops.', round: 'Drums of sandstone that step back.', twin: 'Two curved slabs, back to back.', cocoon: 'Stone lattice like in the old palaces.', sky: 'Three towers with gardens between floors.', pond: 'Stone steps down to the water.', meadow: 'A red path, and cricket on longer breaks.' },
  },
  moves: [['On the streets', 'Scooters, green and yellow autorickshaws, cycle rickshaws, cars and buses, on the left side.'], ['On the water', 'Rowing boats on the canals at India Gate and wooden boats on the Yamuna.'], ['Around the city', 'A metro train with a blue stripe goes around the twelve months on a track above the street.'], ['After dark', 'Light falls on the old stones from below, and black kites leave the sky.']],
  year: ['Winter fog', 'Roses', 'Silk cotton', 'Jacaranda', 'Amaltas', 'Gulmohar', 'Monsoon', 'Neem', 'Clear sky', 'Diwali night', 'Bougainvillea', 'Sandstone'],
};
