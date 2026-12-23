// The About page of Kolkata, see hue.js for how it works.
export default {
  head: 'Kolkata, poets, trams and a great bridge', intro: 'The city on the Hooghly, built from commits.',
  walk: {
    title: 'One walk along the Hooghly',
    lead: 'The great steel bridge crosses the river at the back, with the red station on the far bank. The white Victoria Memorial lies in its garden on the right, with a white church and a tall column behind it. On the left stands the temple with nine spires and a row of small ones at the water, and behind it the red house of the Tagore family.',
    real: 'The two steel towers and the road that hangs between them, the dome with its dark angel, the nine spires of the temple, and the square towers of the station. The shapes are simplified.',
    squeezed: 'Distances. The temple is really in the north, some kilometres up the river from the bridge.',
  },
  places: [
    { of: 'Howrah Bridge', local: 'হাওড়া ব্রিজ, 705 m', text: 'It took 26,500 tons of steel. About 100,000 vehicles cross every day. The droppings of birds eat into the steel, so somebody has to clean it all the time. The official name honours the poet Tagore: Rabindra Setu.', link: 'https://en.wikipedia.org/wiki/Howrah_Bridge', shot: { t: [30.3, 6, -38.9], r: 44, up: 13, turn: -26 }, wide: true },
    { of: 'Howrah Station', local: 'হাওড়া, 1854', text: 'One of the busiest stations of India: 24 platforms and more than a million people a day.', link: 'https://en.wikipedia.org/wiki/Howrah_railway_station', shot: { t: [49.6, 2.4, -30.8], r: 22, up: 16, turn: -30 } },
    { of: 'Victoria Memorial', local: 'ভিক্টোরিয়া মেমোরিয়াল, 56 m', text: 'William Emerson mixed the styles of India, Venice and Egypt. An Angel of Victory almost 5 m tall stands on the dome. There are 25 rooms of pictures and history inside.', link: 'https://en.wikipedia.org/wiki/Victoria_Memorial,_Kolkata', shot: { t: [45.6, 3.8, -3], r: 34, up: 16, turn: 26 }, wide: true },
    { of: 'Shaheed Minar', local: 'শহীদ মিনার, 48 m', text: 'It was built from 1825 to 1828 for a British general. Now it has the name of those who died for the freedom of India.', link: 'https://en.wikipedia.org/wiki/Shaheed_Minar,_Kolkata', shot: { t: [33, 5.6, -13.4], r: 30, up: 14, turn: -20 } },
    { of: 'St Paul\'s Cathedral', local: '1847', text: 'The steeple fell in the earthquake of 1934. The new tower is a copy of one in Canterbury in England.', link: 'https://en.wikipedia.org/wiki/St._Paul%27s_Cathedral,_Kolkata', shot: { t: [28, 3.6, -9.4], r: 24, up: 16, turn: 24 } },
    { of: 'Dakshineswar Kali Temple', local: 'দক্ষিণেশ্বর কালীবাড়ি', text: 'Nine spires, more than 30 m high, and twelve temples for Shiva in one row along the river. The famous teacher Ramakrishna was the head priest here from 1856.', link: 'https://en.wikipedia.org/wiki/Dakshineswar_Kali_Temple', shot: { t: [-26.7, 4.4, 4.4], r: 29, up: 16, turn: -34 } },
    { of: 'Jorasanko Thakur Bari', local: 'জোড়াসাঁকো ঠাকুরবাড়ি, 1784', text: 'The home of the Tagore family. Today students and a museum share the house. Thousands come on the birthday of the poet.', link: 'https://en.wikipedia.org/wiki/Jorasanko_Thakur_Bari', shot: { t: [-28, 1.4, -13.3], r: 18, up: 19, turn: -26 } },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a shiuli, the tree that drops its white flowers in the morning, or a house in a narrow lane. Then come the old houses with verandas and green shutters, flats, and the few very tall towers.',
    models: { house: 'Green shutters and a red step to sit on.', shop: 'Deep verandas over the shops.', office: 'Two rows of balconies, a coloured stair.', round: 'White rings of balconies, an open crown.', twin: 'Two slim blocks above a shopping arcade.', cocoon: 'A round front, long fins and a crown.', sky: 'Sixty floors, a garden every fifteen.' },
  },
  moves: [['On the streets', 'Yellow taxis, more than cars, with autorickshaws, scooters and a tram on the old line.'], ['On the river', 'Ferries go from bank to bank, and flower sellers sit below the bridge.'], ['Around the city', 'A metro train with a violet stripe goes around the twelve months.'], ['After dark', 'White lamps with three arms light the avenues, and the marble glows.']],
  year: ['River mist', 'Spring yellow', 'Palash', 'New year red', 'Mangoes', 'First rain', 'Monsoon', 'Young rice', 'Kash grass', 'Puja pink', 'Jarul dusk', 'Terracotta'],
};
