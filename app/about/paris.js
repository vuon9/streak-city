// The About page of Paris, see hue.js for how it works.
export default {
  head: 'Paris, grey roofs along the Seine', intro: 'The capital of France, built from commits.',
  walk: {
    title: 'One walk from the arch to the island',
    lead: 'The Arc de Triomphe stands on the left in the middle of its star. The Eiffel Tower rises on the right, with a formal garden between it and the river. Stone bridges cross the Seine to the island of Notre-Dame. Low grey roofs go on in every direction, up to the white domes of Sacré-Cœur on the hill of Montmartre.',
    real: 'The three floors of the Eiffel Tower and its height of 330 m to its width of 125 m, the sizes of the arch, and the towers, spire and stone arches of Notre-Dame. The shapes are simplified.',
    squeezed: 'Distances. From the arch to Notre-Dame is a long walk through the middle of Paris. And the business towers stand at the edge of the real city, not between the old houses.',
  },
  places: [
    { of: 'Eiffel Tower', local: 'Tour Eiffel, 1889', text: '18,038 pieces of iron, held together by 2.5 million rivets. It is painted in three shades, the darkest at the foot. You can visit three floors, and the highest is 276 m up.', link: 'https://en.wikipedia.org/wiki/Eiffel_Tower', shot: { t: [27.9, 10.8, -8], r: 56, up: 14, turn: 24 } },
    { of: 'Sacré-Cœur', local: 'Basilique du Sacré-Cœur, 1914', text: 'Its stone gives off a white mineral when it rains, and that keeps the church so white. The dome is about 200 m above the Seine, and you can climb up to the view.', link: 'https://en.wikipedia.org/wiki/Sacr%C3%A9-C%C5%93ur,_Paris', shot: { t: [0, 10, -10], r: 58, up: 7, turn: -1 }, wide: true },
    { of: 'Arc de Triomphe', local: '1806 to 1836', text: 'Twelve avenues meet here like the rays of a star. The arch is almost 50 m high, with 158 battles and 660 names cut into the stone. A flame burns below it and never goes out.', link: 'https://en.wikipedia.org/wiki/Arc_de_Triomphe', shot: { t: [-27.6, 3.5, 4.6], r: 24, up: 18, turn: 14 } },
    { of: 'Notre-Dame', local: 'Notre-Dame de Paris, begun in 1163', text: 'Two towers of 69 m, three round windows of coloured glass, and arches of stone that hold the walls from outside. Ten bells hang in the towers. It stands on the Île de la Cité, an island in the Seine.', link: 'https://en.wikipedia.org/wiki/Notre-Dame_de_Paris', shot: { t: [42.6, 2.6, 18.6], r: 32, up: 17, turn: -26 }, wide: true },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a chestnut tree in blossom or a town house under a grey roof. Then come the corner cafés and the big stone houses of the boulevards. The towers follow real ones from the edge of the city.',
    models: { house: 'Pale stone under a grey roof.', shop: 'A shop at the street, flats above.', office: 'A big corner house with a round turret.', round: 'Round towers with clouds in mosaic.', twin: 'One tall, one short, and they tilt apart.', cocoon: 'A hall of iron and glass.', sky: 'Three glass wings with slanted tops.' },
  },
  moves: [['On the streets', 'Bicycles in front, then cars, taxis, vans and green buses.'], ['On the river', 'Boats go up and down the Seine, under the stone bridges.'], ['Around the city', 'A metro train with a green stripe goes around the twelve months on a track above the street.'], ['After dark', 'The Eiffel Tower and the arch shine in gold over the dark roofs.']],
  year: ['Frost', 'Violets', 'Daffodils', 'Blossom', 'Chestnut leaves', 'Roses', 'Bastille Day', 'Wheat', 'Grapes', 'Autumn leaves', 'Mist', 'Fir trees'],
};
