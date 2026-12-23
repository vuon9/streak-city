// The About page of Mumbai, see hue.js for how it works.
export default {
  head: 'Mumbai, the city that faces the sea', intro: 'The city of dreams, built from commits.',
  walk: {
    title: 'One walk from the harbour to the bay',
    lead: 'The Gateway stands at the harbour on the right, in front of the red domes of the Taj. On the left the great station looks like a palace, with the clock tower of the university behind it. Marine Drive bends around the bay to a green hill. A white shrine stands in the water, and the Sea Link hangs over the waves to Bandra.',
    real: 'The arches and turrets of the Gateway, the stone dome of the station, the tower legs that meet in one point, and the long curve of the bay. The shapes are simplified.',
    squeezed: 'Distances. The Sea Link and Haji Ali are really several kilometres north of Marine Drive.',
  },
  places: [
    { of: 'Gateway of India', local: 'गेटवे ऑफ इंडिया, 26 m', text: 'Yellow basalt, with patterns from Gujarat in the 16th century. George Wittet drew it. Boats start here for the caves on Elephanta Island, almost an hour away.', link: 'https://en.wikipedia.org/wiki/Gateway_of_India', shot: { t: [28.1, 2.8, 11.6], r: 21, up: 15, turn: 26 } },
    { of: 'Taj Mahal Palace', local: '1903', text: 'The most famous hotel of the country, with one large red dome and many small ones. The tower beside it is younger, from 1972. A jazz musician, Micky Correa, once lived here for 24 years.', link: 'https://en.wikipedia.org/wiki/Taj_Mahal_Palace_Hotel', shot: { t: [27, 3.8, -5.1], r: 30, up: 15, turn: 52 }, wide: true },
    { of: 'Chhatrapati Shivaji Terminus', local: 'छत्रपती शिवाजी महाराज टर्मिनस', text: 'On the dome stands a figure of Progress with a torch and a wheel. A lion and a tiger guard the gate, one for Britain and one for India. The trains use 18 platforms.', link: 'https://en.wikipedia.org/wiki/Chhatrapati_Shivaji_Terminus', shot: { t: [-27.9, 3.2, 7.9], r: 26, up: 16, turn: 28 }, wide: true },
    { of: 'Rajabai Clock Tower', local: '1878, 85 m', text: 'Premchand Roychand paid for the tower, and it has the name of his mother, Rajabai. The library of the university is at its feet.', link: 'https://en.wikipedia.org/wiki/Rajabai_Clock_Tower', shot: { t: [-28.4, 7.6, -8.9], r: 40, up: 14, turn: -26 } },
    { of: 'Haji Ali Dargah', local: 'हाजी अली दरगाह', text: 'A mosque and a tomb, 500 m out in the sea. Around 80,000 people come in a week, most of them on Thursdays and Fridays. Sometimes singers perform qawwali.', link: 'https://en.wikipedia.org/wiki/Haji_Ali_Dargah', shot: { t: [-38.7, 1.1, 5.1], r: 18, up: 16, turn: -24 } },
    { of: 'Bandra-Worli Sea Link', local: '2009, 5.6 km', text: 'Eight lanes that cross Mahim Bay, held by white cables. The first cars used it in 2009, and one year later all lanes were open.', link: 'https://en.wikipedia.org/wiki/Bandra%E2%80%93Worli_Sea_Link', shot: { t: [-46.3, 5.6, -6], r: 40, up: 14, turn: 50 }, wide: true },
    { of: 'Marine Drive', local: '1940', text: 'Six lanes and a wide walk on land that people took from the sea. The road bends like a banana, from the offices of Nariman Point to the beach at Chowpatty and the hill behind it.', link: 'https://en.wikipedia.org/wiki/Marine_Drive,_Mumbai', shot: { t: [-38, 0.6, 20], r: 28, up: 20, turn: -34 }, full: true },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a tamhan with violet flowers or a wooden cottage of the old wadis. Then come the chawls with their long galleries, the housing societies, and towers on the ground of old cotton mills.',
    models: { house: 'Tiles, a balcony, stairs outside.', shop: 'Every room opens on a wooden gallery.', office: 'Grilles, washing and water tanks.', round: 'Balconies that bulge in the middle.', twin: 'Glass on top of an old cotton mill.', cocoon: 'Curved like a sail towards the sea.', sky: 'Pale stone in three steps with a spire.', garden: 'Hedges in rings on a hill.', pond: 'Stone steps, lamps and a peepul tree.', meadow: 'Cricket on worn grass.' },
  },
  moves: [['On the streets', 'Black and yellow taxis, scooters and red buses with two decks, on the left side.'], ['On the sea', 'Fishing boats, and waves against the concrete stones at Marine Drive.'], ['Around the city', 'A metro train with a violet stripe goes around the twelve months.'], ['After dark', 'The lamps along the bay lie on the water, and warm light falls on the old stone.']],
  year: ['Winter sea', 'Pink trumpet trees', 'Holi violet', 'Mangoes', 'Gulmohar', 'First rain', 'Green hills', 'Deep sea', 'Marigold', 'Copperpod', 'Bougainvillea', 'Morning haze'],
};
