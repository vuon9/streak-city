// The About page of Chennai, see hue.js for how it works.
export default {
  head: 'Chennai, temples behind a long beach', intro: 'The old city of Madras, built from commits.',
  walk: {
    title: 'One walk from the temple to the sea',
    lead: 'The great painted gate of the temple stands on the left, next to a white church with a tall spire. The red and white lighthouse marks the start of the beach, which goes on along the whole front with boats and food stalls. On the right, across the river, are the red domes of the High Court and the clock tower of the station. A stone chariot waits at the back.',
    real: 'The colours of the temple gate, the tank behind it, the white arches of Napier Bridge and the four large wheels of the chariot. The shapes are simplified.',
    squeezed: 'Distances. The High Court and the station are really in the north, several kilometres from the temple.',
  },
  places: [
    { of: 'Kapaleeshwarar Temple', local: 'கபாலீசுவரர் கோயில்', text: 'A temple for Shiva and the goddess Karpagambal. It goes back to the 7th century, and the great gate, 37 m high, is from 1906. The tank behind it holds water all year. In the spring festival 63 holy poets are carried through the streets.', link: 'https://en.wikipedia.org/wiki/Kapaleeshwarar_Temple', shot: { t: [-35, 5.4, 1], r: 33, up: 16, turn: 48 }, wide: true },
    { of: 'Santhome Basilica', local: 'சாந்தோம் பசிலிக்கா', text: 'A white church in the Neo-Gothic style, close to the sea. The spire with the bells is 45 m high.', link: 'https://en.wikipedia.org/wiki/San_Thome_Basilica', shot: { t: [-38.4, 3.4, 7.4], r: 27, up: 16, turn: -50 } },
    { of: 'Chennai Lighthouse', local: 'கலங்கரை விளக்கம், 1977', text: 'It has three sides, and it is one of the few lighthouses with a lift. It is almost 46 m high.', link: 'https://en.wikipedia.org/wiki/Chennai_Lighthouse', shot: { t: [-30.2, 5, 22.6], r: 29, up: 15, turn: -50 } },
    { of: 'Madras High Court', local: 'சென்னை உயர் நீதிமன்றம், 1892', text: 'Red brick with domes that mix India and Europe. The tallest one, 53 m high, was a lighthouse for ships.', link: 'https://en.wikipedia.org/wiki/Madras_High_Court', shot: { t: [49.8, 5.4, 8.4], r: 32, up: 15, turn: 50 } },
    { of: 'Chennai Central', local: 'சென்னை சென்ட்ரல், 1873', text: 'The clock tower is 41 m high. It has four faces and rings every quarter of an hour.', link: 'https://en.wikipedia.org/wiki/Chennai_Central_railway_station', shot: { t: [50.7, 4.2, -2], r: 28, up: 16, turn: 50 } },
    { of: 'Marina Beach', local: 'மெரினா கடற்கரை', text: 'The sand is about 300 m wide. A governor had the walk beside it made in 1884. Today it has statues of Gandhi and of Tamil poets, and hundreds of stalls with things to eat.', link: 'https://en.wikipedia.org/wiki/Marina_Beach', shot: { t: [7.2, 0.6, 22], r: 23, up: 17, turn: -30 }, wide: true },
    { of: 'Valluvar Kottam', local: 'வள்ளுவர் கோட்டம், 1976', text: 'A chariot of stone, 39 m high, for the poet Thiruvalluvar. All 1,330 verses of his great book are cut into the walls of the hall.', link: 'https://en.wikipedia.org/wiki/Valluvar_Kottam', shot: { t: [27.2, 4, -21.6], r: 25, up: 15, turn: 44 } },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a punnai, the temple tree, or an old house with a bench at the door. Then come the sari shops, the flats that stand on legs, and the offices of the road where the software is made.',
    models: { house: 'A bench at the door, a pattern on the step.', shop: 'Bright boards and windows full of saris.', office: 'Flats on legs, with the cars below.', round: 'A curved glass front with white blades.', twin: 'Two towers that lean towards each other.', cocoon: 'Three glass shafts in white frames.', sky: 'Balconies and open decks with trees.', garden: 'A walking loop around lotus-shaped beds.', pond: 'A small temple tank with stone steps.' },
  },
  moves: [['On the streets', 'Scooters in crowds, yellow autorickshaws, cars and buses, on the left side.'], ['On the beach', 'Painted boats, nets, food stalls and a small merry-go-round.'], ['Around the city', 'A metro train with a blue stripe goes around the twelve months.'], ['After dark', 'The lighthouse shines over the bay, and lamps light the promenade.']],
  year: ['Pongal turmeric', 'Kite sky', 'Spring festival', 'Raw mango', 'Gulmohar', 'The sea', 'Copperpod', 'Madras checks', 'Festival of dolls', 'After the rain', 'Monsoon cloud', 'Patterns at the door'],
};
