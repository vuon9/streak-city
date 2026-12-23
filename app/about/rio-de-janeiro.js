// The About page of Rio de Janeiro, see hue.js for how it works.
export default {
  head: 'Rio de Janeiro, granite, forest and sand', intro: 'The city between mountains and sea, built from commits.',
  walk: {
    title: 'One walk from the beach to the mountain',
    lead: 'Copacabana runs along the front, with its waves of black and white stone. On the right stand the white arches with their yellow tram, a cathedral like a cone, and the long white museum on its pier. The Sugarloaf rises from the bay behind them. A white cup on a cliff looks at it from the other side of the water. The stadium is on the left, and Christ looks down from Corcovado over all of it.',
    real: 'Bare rock where the hills are steep and forest where they are not, the cable cars, the two rows of arches and the red ramp of the museum on the cliff. The shapes are simplified.',
    squeezed: 'Distances. The cup on the cliff is really in Niterói, a city on the other side of the bay.',
  },
  places: [
    { of: 'Cristo Redentor', local: '1931', text: 'The statue is 30 m high and stands on a mountain of 700 m. The skin is soapstone, chosen because it lasts. For the repair in 2010 people took more than 60,000 pieces from the same quarry.', link: 'https://en.wikipedia.org/wiki/Christ_the_Redeemer_(statue)', shot: { t: [-4.8, 13, -29.2], r: 52, up: 11, turn: 24 } },
    { of: 'Copacabana', local: 'Praia de Copacabana', text: 'Four kilometres of sand between two old forts. The first people here had another name for the place, the way of the socós, a kind of heron. In 2006 more than a million people heard the Rolling Stones on this beach.', link: 'https://en.wikipedia.org/wiki/Copacabana,_Rio_de_Janeiro', shot: { t: [0, 0.4, 19.5], r: 19, up: 17, turn: 32 }, wide: true },
    { of: 'Pão de Açúcar', local: 'Sugarloaf, 396 m', text: 'One piece of rock at the mouth of the bay. The cable car has gone up since 1912.', link: 'https://en.wikipedia.org/wiki/Sugarloaf_Mountain', shot: { t: [50, 6.4, -13], r: 42, up: 15, turn: -30 } },
    { of: 'Arcos da Lapa', local: '1750', text: 'It brought fresh water from the river Carioca to the town, on 42 arches.', link: 'https://en.wikipedia.org/wiki/Carioca_Aqueduct', shot: { t: [27.6, 1.6, -7], r: 19, up: 17, turn: -42 } },
    { of: 'Museu do Amanhã', local: 'Museum of Tomorrow, 2015', text: 'A museum about the questions of the future. Santiago Calatrava gave it a roof with wings.', link: 'https://en.wikipedia.org/wiki/Museum_of_Tomorrow', shot: { t: [39, 1.2, 10], r: 20, up: 17, turn: 26 } },
    { of: 'Maracanã', local: 'Estádio Mário Filho', text: 'The official name belongs to a journalist who fought for it. In 1963 more than 194,000 people watched one match between Flamengo and Fluminense, two clubs of the city.', link: 'https://en.wikipedia.org/wiki/Maracan%C3%A3_Stadium', shot: { t: [-28, 0.9, 10], r: 20, up: 20, turn: 24 } },
    { of: 'MAC Niterói', local: '1996', text: 'Oscar Niemeyer put a museum on the cliff like a saucer, 16 m high. You go in on a red ramp and see the bay from all sides.', link: 'https://en.wikipedia.org/wiki/Niter%C3%B3i_Contemporary_Art_Museum', shot: { t: [48, 2.2, 25], r: 19, up: 15, turn: -26 }, wide: true },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is an amendoeira, the tree that gives shade at the beach, or a villa in the hills of Santa Teresa. Then come the botequim, the small bar at the corner, the flats of Copacabana, and the offices of Centro.',
    models: { house: 'Arched windows, shutters and a porch.', shop: 'A small bar with tables outside.', office: 'Copacabana, wall to wall.', round: 'A ring of balconies on every floor.', twin: 'Stone frames around blue glass.', cocoon: 'Sunshades with gardens cut in.', sky: 'Pale ribs and a crown in steps.', garden: 'Chess tables and wave paving.', pond: 'Giant water lilies under palms.', meadow: 'A lawn in waves of two greens.' },
  },
  moves: [['On the streets', 'Cars, yellow taxis, motorbikes and bicycles.'], ['In the air', 'Cable cars to the Sugarloaf, and the yellow tram on top of the arches.'], ['Around the city', 'A train with a blue stripe goes around the twelve months.'], ['After dark', 'Christ shines on the mountain, and the lamps draw the curve of the beach.']],
  year: ['Summer sea', 'Carnival', 'Rain of March', 'Golden light', 'Forest', 'June bonfires', 'Winter sky', 'Violet ipê', 'Yellow ipê', 'The bay', 'Flame trees', 'Coconut green'],
};
