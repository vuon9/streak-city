// The About page of Bengaluru, see hue.js for how it works.
export default {
  head: 'Bengaluru, gardens and code', intro: 'The garden city of India, built from commits.',
  walk: {
    title: 'One walk from the glass house to the lake',
    lead: 'The glass house of Lalbagh lies in front, between a lake and a very old rock. The palace on the left has towers like a castle, and a church with a tall steeple stands behind it. On the right the great white seat of the government looks over Cubbon Park. An old temple with a carved gate stands beside a blue lake. Bare granite hills rise at the back.',
    real: 'The twelve tall columns and the domes of Vidhana Soudha, the round towers of the palace, the curved glass roofs, and the five storeys of the temple gate. The shapes are simplified.',
    squeezed: 'Distances. Lalbagh is really in the south of the city, the palace in the north, and the hills are about 60 km away.',
  },
  places: [
    { of: 'Vidhana Soudha', local: 'ವಿಧಾನ ಸೌಧ, 1956', text: 'The parliament of the state of Karnataka meets here. Kengal Hanumanthaiah, the head of the government, wanted a palace for the people. The dome is 18 m wide and carries the lions of India.', link: 'https://en.wikipedia.org/wiki/Vidhana_Soudha', shot: { t: [45.5, 2.4, 8], r: 31, up: 17, turn: 26 }, wide: true },
    { of: 'Bangalore Palace', local: 'ಬೆಂಗಳೂರು ಅರಮನೆ', text: 'The land once belonged to the head of a school, John Garrett. Inside there is a lot of fine wood work. Big concerts take place on the grounds.', link: 'https://en.wikipedia.org/wiki/Bangalore_Palace', shot: { t: [-26, 2.2, 4], r: 22, up: 17, turn: -26 } },
    { of: 'Cubbon Park', local: 'ಕಬ್ಬನ್ ಪಾರ್ಕ್', text: 'A green heart of 300 acres. In the early morning no cars may pass. There is an iron bandstand with eight sides, a library among roses, and a small train for children.', link: 'https://en.wikipedia.org/wiki/Cubbon_Park', shot: { t: [27.6, 1.3, 7.4], r: 18, up: 17, turn: -26 } },
    { of: 'Lalbagh', local: 'ಲಾಲ್‌ಬಾಗ್, the Red Garden', text: 'More than 1,000 kinds of plants. The first stone of the glass house was laid in 1889. It is full of flowers and people at the shows in January and in August.', link: 'https://en.wikipedia.org/wiki/Lal_Bagh', shot: { t: [-1.4, 1.2, 28.2], r: 24, up: 17, turn: 28 }, wide: true },
    { of: 'St Mary\'s Basilica', local: '1882', text: 'For the feast of Saint Mary in September about half a million people are said to come here. The Gothic church was built from 1856 on.', link: 'https://en.wikipedia.org/wiki/St._Mary%27s_Basilica,_Bangalore', shot: { t: [-27.7, 4.8, -6.1], r: 29, up: 15, turn: -48 } },
    { of: 'Halasuru Someshwara Temple', local: 'ಸೋಮೇಶ್ವರ ದೇವಸ್ಥಾನ', text: 'A temple for Shiva that goes back to the Chola kings, long before the city. The gate is covered with carved figures.', link: 'https://en.wikipedia.org/wiki/Halasuru_Someshwara_Temple,_Bangalore', shot: { t: [27.6, 3, -5.4], r: 22, up: 17, turn: 28 } },
    { of: 'Ulsoor Lake', local: 'ಹಲಸೂರು ಕೆರೆ', text: 'A lake of 50 hectares with islands, made by people. An officer called Bowring gave it its form in the time of the British.', link: 'https://en.wikipedia.org/wiki/Ulsoor_Lake', shot: { t: [52, -1, -16], r: 26, up: 24, turn: -20 } },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a trumpet tree full of pink flowers, or a bungalow with monkey tops, the wooden hoods over the windows. Then come corners with a coffee stand, the glass of the tech parks, and flats with gardens in the air.',
    models: { house: 'Pointed wooden hoods and a garden.', shop: 'A standing cafe with round steel tables.', office: 'Blue glass behind white shades.', round: 'Thin white shades and planted decks.', twin: 'Rows of balconies, a pool between.', cocoon: 'Pale granite with bays of blue glass.', sky: 'Big white frames with gardens between.', garden: 'A dome of flowers, as at the flower show.', pond: 'Granite steps down to green water.' },
  },
  moves: [['On the streets', 'Scooters, green and yellow autorickshaws and cars, on the left side, and not always fast.'], ['On the water', 'Rowing boats on both lakes.'], ['Around the city', 'A metro train with a violet stripe goes around the twelve months on a track above the street.'], ['After dark', 'Soft light falls on the old buildings, and the tech towers stay awake.']],
  year: ['Pink trumpet trees', 'Jacaranda', 'Copperpod', 'Gulmohar', 'Green mangoes', 'First rain', 'Wet lawns', 'Glass house', 'The lake', 'Dasara marigold', 'Metro violet', 'Misty granite'],
};
