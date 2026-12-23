// The About page of Bangkok, see hue.js for how it works.
export default {
  head: 'Bangkok, gold along the river', intro: 'The capital of Thailand, built from commits.',
  walk: {
    title: 'One walk along the Chao Phraya',
    lead: 'The white towers of Wat Arun stand on the left, with the red Giant Swing behind them. On the right are the golden roofs of Wat Phra Kaew and the tower with the missing pixels. Long-tail boats and rice barges pass on the brown river. On the far bank the Golden Mount rises between wooden houses, and golden cables hold Rama VIII Bridge.',
    real: 'The steep middle tower of Wat Arun with its four small ones, the three layers of the temple roofs, the single mast of the bridge, and the ribbon of pixels. The shapes are simplified.',
    squeezed: 'Sides. Wat Arun is really on the west bank, and the Golden Mount is on the east bank, in the old town. Here they have changed places.',
  },
  places: [
    { of: 'Wat Arun', local: 'วัดอรุณ', text: 'The temple of Aruna, who drives the chariot of the sun. One steep tower stands in the middle, with a small one at each corner. Halfway up you find the god Indra on his elephant.', link: 'https://en.wikipedia.org/wiki/Wat_Arun', shot: { t: [-27.9, 6.8, 4.6], r: 38, up: 14, turn: -34 } },
    { of: 'Rama VIII Bridge', local: 'สะพานพระราม 8, 2002', text: 'One mast of 160 m on one bank, so that no pillar had to stand in the river. The bridge is 475 m long, and its cables shine like gold.', link: 'https://en.wikipedia.org/wiki/Rama_VIII_Bridge', shot: { t: [-10, 6.6, -36], r: 46, up: 14, turn: -26 }, wide: true },
    { of: 'Mahanakhon', local: 'มหานคร, 314 m', text: 'It looks as if somebody had begun to take it apart. A ribbon of missing cubes winds around the glass, with terraces where the cubes would be.', link: 'https://en.wikipedia.org/wiki/King_Power_Mahanakhon', shot: { t: [27.8, 11, -9.4], r: 56, up: 14, turn: -24 } },
    { of: 'Golden Mount', local: 'ภูเขาทอง, Wat Saket', text: 'The city is flat, so people built this hill themselves. The golden top holds a relic of the Buddha. Every November a procession with candles walks up to it.', link: 'https://en.wikipedia.org/wiki/Wat_Saket', shot: { t: [14, 3.4, -43], r: 34, up: 16, turn: -20 }, wide: true },
    { of: 'Giant Swing', local: 'เสาชิงช้า, 21 m', text: 'King Rama I had the first one built in 1784, in front of a shrine. Today it stands at the temple Wat Suthat, and its new frame is made from six trunks of teak.', link: 'https://en.wikipedia.org/wiki/Giant_Swing', shot: { t: [-28.6, 3.6, -8], r: 23, up: 16, turn: -46 } },
    { of: 'Wat Phra Kaew', local: 'วัดพระแก้ว, 1785', text: 'Twelve giants guard the gates of the royal temple. A covered walk goes all around it, and its walls tell the whole epic of the Ramakien in 178 paintings. No monks live here, they only come for the ceremonies.', link: 'https://en.wikipedia.org/wiki/Wat_Phra_Kaew', shot: { t: [27.5, 2.2, 1.6], r: 24, up: 19, turn: 40 }, wide: true },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a golden shower tree or two old shophouses under one roof. Then come the concrete houses of the side streets, condos with green roofs, and hotels with a bar at the very top.',
    models: { house: 'Folding doors below, green shutters above.', shop: 'Concrete, caged balconies, a tin room on top.', office: 'Balconies beside a coloured spine.', round: 'Cream stone and a green roof, as in the 1990s.', twin: 'Two towers joined by a pool in the sky.', cocoon: 'Folded glass that leans together at the top.', sky: 'Open garden floors and golden rooftop bars.' },
  },
  moves: [['On the streets', 'Scooters, tuk-tuks and taxis in many colours, all on the left side.'], ['On the river', 'Long-tail boats with a raised bow, orange river buses and a row of rice barges.'], ['At the corners', 'Food carts, golden lamps, tamarind trees in cut shapes and thick black wires.'], ['After dark', 'The temples and the Golden Mount shine, and the bars on the roofs glow in gold.']],
  year: ['Cool season sky', 'Temple tiles', 'Pink trumpet trees', 'Songkran water', 'Flame trees', 'First rain', 'Lotus', 'Jasmine leaves', 'Monsoon', 'The river', 'Loy Krathong candles', 'Saffron'],
};
