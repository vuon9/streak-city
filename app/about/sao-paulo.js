// The About page of São Paulo, see hue.js for how it works.
export default {
  head: 'São Paulo, a sea of towers', intro: 'The largest city of Brazil, built from commits.',
  walk: {
    title: 'One walk from the avenue to the museum garden',
    lead: 'The red frame of MASP and the long wave of Edifício Copan stand on the right. Behind them is the white tower with a lantern on top, and further out a bridge hangs on yellow cables. The white dome of the park lies between the trees. The cathedral with its green dome is on the left. In front, a long cream palace looks over its French garden, and pale towers go on to the horizon.',
    real: 'The glass box that hangs in two red frames, the sunshades of the wave, and the two curved roads that share one tower in the shape of an X. The shapes are simplified.',
    squeezed: 'Distances. The bridge with the yellow cables is really about 10 km from the cathedral, on another river.',
  },
  places: [
    { of: 'MASP', local: 'Museu de Arte de São Paulo', text: 'Paintings by Van Gogh, Renoir and Portinari stand in the open room on sheets of glass, as if they were still on the easel. Two of them were stolen in 2007, and the police found them three weeks later.', link: 'https://en.wikipedia.org/wiki/S%C3%A3o_Paulo_Museum_of_Art', shot: { t: [27.6, 1.9, 8], r: 20, up: 17, turn: 52 }, wide: true },
    { of: 'Edifício Copan', local: '1966', text: 'The name is short for a hotel company that wanted a hotel next to it. Only the wave of flats was built. Cafés, a bookshop and about 70 other businesses are on the ground floor.', link: 'https://en.wikipedia.org/wiki/Edif%C3%ADcio_Copan', shot: { t: [27.6, 6.2, -6.5], r: 37, up: 15, turn: 48 } },
    { of: 'Farol Santander', local: 'Edifício Altino Arantes', text: 'Built for a bank, with 14 lifts, 900 steps and 1,119 windows. Small tiles in the floor of the hall show Brazil.', link: 'https://en.wikipedia.org/wiki/Altino_Arantes_Building', shot: { t: [16.4, 10.4, -26.9], r: 59, up: 13, turn: -20 } },
    { of: 'Catedral da Sé', local: '1954', text: 'The work began in 1913, and the church opened 41 years later, still without its two towers. They are 92 m high. There is room for 8,000 people.', link: 'https://en.wikipedia.org/wiki/S%C3%A3o_Paulo_Cathedral', shot: { t: [-27.7, 4.6, 0], r: 28, up: 15, turn: 18 } },
    { of: 'Ponte Estaiada', local: '2008', text: 'Two curved roads cross on two levels, and one tower of 138 m holds both of them over the river Pinheiros.', link: 'https://en.wikipedia.org/wiki/Oct%C3%A1vio_Frias_de_Oliveira_Bridge', shot: { t: [47.5, 6, -13.9], r: 36, up: 15, turn: -22 } },
    { of: 'Parque Ibirapuera', local: '158 hectares', text: 'People made more than 14 million visits here in one year, 2017. You can see art, hear music or just lie on the grass, and it costs nothing.', link: 'https://en.wikipedia.org/wiki/Ibirapuera_Park', shot: { t: [43, 0.8, 9.5], r: 21, up: 19, turn: -46 } },
    { of: 'Museu do Ipiranga', local: '1895', text: 'Pedro the First declared Brazil independent close to this place, in 1822. The museum tells the story of the country. It opened again in 2022 after a long repair.', link: 'https://en.wikipedia.org/wiki/Museu_do_Ipiranga', shot: { t: [4, 0.9, 23.6], r: 23, up: 18, turn: 22 }, wide: true },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a yellow ipê in bloom, or a sobrado, a house with two floors behind a gate. Then come the padaria, the bakery at the corner, with flats above it, blocks from the 1970s, and concrete towers.',
    models: { house: 'A clay roof, a garage, a blue water tank.', shop: 'A bakery at the corner, flats above.', office: 'Flats of the 1970s with a gatehouse.', round: 'Flats of the 1950s, bent like a bow.', twin: 'Two towers with a pool and palms.', cocoon: 'Raw concrete that spreads at the foot.', sky: 'A tall antenna on the roof.', garden: 'Black and white paving around an ipê.', pond: 'A park lake with fountains.', meadow: 'A football pitch of the neighbourhood.' },
  },
  moves: [['On the streets', 'Cars and a great many motorbikes, buses and taxis.'], ['At the corners', 'A newsstand, called banca, and the street market, called feira.'], ['Around the city', 'A white and silver monorail goes around the twelve months on a track above the street.'], ['After dark', 'The yellow cables and the tall antennas on the ridge light up.']],
  year: ['Summer rain', 'Carnival', 'Violet', 'Clear sky', 'Cool evenings', 'June bonfires', 'Pink ipê', 'Yellow ipê', 'New green', 'Spring leaves', 'Jacaranda', 'Deep blue'],
};
