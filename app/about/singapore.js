// The About page of Singapore, see hue.js for how it works.
export default {
  head: 'Singapore, a garden around a bay', intro: 'The city on an island, built from commits.',
  walk: {
    title: 'One walk around Marina Bay',
    lead: 'Three towers carry one long garden at the back on the right, and the white museum opens in front of them like a flower. The spiky shells of the Esplanade lie at the water, where the Helix Bridge leads to a green islet. On the left the Supertrees grow beside the big wheel. Ships wait at anchor in the strait.',
    real: 'The three leaning towers and the roof that reaches out over one side, the ten fingers of the museum, the spikes of the Esplanade and the double spiral of the bridge. The shapes are simplified.',
    squeezed: 'Order and sides. All of this really stands around one bay, but not in this order: the wheel is near the Helix Bridge, and the Supertrees are behind the three towers.',
  },
  places: [
    { of: 'Marina Bay Sands', local: '2010', text: 'The architect Moshe Safdie thought of decks of cards that lean on each other. The garden on top is 340 m long, longer than the Eiffel Tower is high. One end reaches 66.5 m out into the air.', link: 'https://en.wikipedia.org/wiki/Marina_Bay_Sands', shot: { t: [29, 6.6, -22], r: 40, up: 15, turn: -22 }, wide: true },
    { of: 'Singapore Flyer', local: '2008, 165 m', text: 'One turn takes about 32 minutes. When it opened, no wheel in the world was higher.', link: 'https://en.wikipedia.org/wiki/Singapore_Flyer', shot: { t: [-27.2, 7.2, -9.5], r: 38, up: 14, turn: 56 } },
    { of: 'ArtScience Museum', local: '2011', text: 'Ten fingers of different length, with light falling in at every tip. The roof is a bowl: rain runs down to a pond in the middle.', link: 'https://en.wikipedia.org/wiki/ArtScience_Museum', shot: { t: [28.2, 2.2, -9.2], r: 17, up: 17, turn: -20 } },
    { of: 'Esplanade', local: 'Theatres on the Bay, 2002', text: 'More than 7,000 small sunshades sit on two shells of glass. People looked at them and saw a durian, the fruit with the spikes, and the name stayed.', link: 'https://en.wikipedia.org/wiki/Esplanade_%E2%80%93_Theatres_on_the_Bay', shot: { t: [28.6, 1.2, 8], r: 20, up: 20, turn: 56 }, wide: true },
    { of: 'Supertree Grove', local: 'Gardens by the Bay, 2012', text: 'Eighteen trees of steel with real ferns, vines and orchids on their trunks. A walkway hangs between two of the big ones. Every evening they shine to music.', link: 'https://en.wikipedia.org/wiki/Gardens_by_the_Bay', shot: { t: [-27.4, 6.8, 5.2], r: 36, up: 14, turn: -56 } },
    { of: 'Helix Bridge', local: '2010, 280 m', text: 'A bridge only for people on foot, twisted like a strand of DNA. At night pairs of letters light up on it, the four letters of the code of life.', link: 'https://en.wikipedia.org/wiki/Helix_Bridge', shot: { t: [36, 0.6, 20], r: 25, up: 16, turn: -24 }, wide: true },
  ],
  homes: {
    title: 'More commits, more gardens', lead: 'A quiet day is a rain tree or a pair of old shophouses. Then come the housing blocks where most people really live, and towers with trees on every other floor.',
    models: { house: 'Two shophouses with a shaded walkway.', shop: 'Open below, long corridors, one bold colour.', office: 'Glass with planted gaps.', round: 'Curved terraces full of plants.', twin: 'Tall flats, joined by two garden bridges.', cocoon: 'A red net for climbing plants.', sky: 'Fins that open around a hanging garden.' },
  },
  moves: [['On the streets', 'Cars and taxis on the left side, and tall buses with two decks.'], ['On the water', 'Big ships lie at anchor between low green islands.'], ['Around the city', 'A metro train with a red stripe goes around the twelve months on a track above the street.'], ['After dark', 'The Supertrees and the steel of the bridge glow, and so do the windows of the three towers.']],
  year: ['Monsoon rain', 'Lunar New Year red', 'Trumpet trees', 'New leaves', 'Yellow flame trees', 'Orchids', 'The sea', 'National Day red', 'Mooncakes', 'Lanterns', 'Deep monsoon', 'Evergreen'],
};
