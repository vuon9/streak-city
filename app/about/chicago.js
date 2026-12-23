// The About page of Chicago, see hue.js for how it works.
export default {
  head: 'Chicago, towers on the prairie', intro: 'The city on Lake Michigan, built from commits.',
  walk: {
    title: 'One walk from the Loop to the lake',
    lead: 'The black Willis Tower stands on the left, near the white temple of the Field Museum. The trains of the elevated railway go around the streets on a frame of steel. On the right are the park with its mirror and its silver stage, the fountain, and the river with red bridges. Beyond the river the white Wrigley Building and another black tower stand close together, and Navy Pier goes out into the lake.',
    real: 'The nine tubes of Willis Tower that end one after the other, the crosses on the tower across the river, and the bridges that open for boats. The shapes are simplified.',
    squeezed: 'Distances. The Field Museum is really south of the fountain, on the shore of the lake, and Willis Tower stands beside the river.',
  },
  places: [
    { of: 'Willis Tower', local: 'once the Sears Tower, 1973', text: 'With 442 m it was the tallest building in the world until 1998. Since 2009 you can step out into a box of glass near the top.', link: 'https://en.wikipedia.org/wiki/Willis_Tower', shot: { t: [-28, 13, -6], r: 71, up: 13, turn: -46 } },
    { of: 'Millennium Park', local: '2004', text: 'A garden on a roof: car parks and railway tracks lie under it. The mirror is Cloud Gate, and concerts sound from the stage with the silver ribbons.', link: 'https://en.wikipedia.org/wiki/Millennium_Park', shot: { t: [28.5, 1.6, 1.4], r: 20, up: 18, turn: 22 }, wide: true },
    { of: 'Buckingham Fountain', local: '1927', text: 'It stands for Lake Michigan. Four pairs of sea horses are the four states around the lake. The water in the middle can jump 46 m high.', link: 'https://en.wikipedia.org/wiki/Buckingham_Fountain', shot: { t: [28.4, 1.2, 13], r: 17, up: 18, turn: 22 } },
    { of: 'Wrigley Building', local: '1924', text: 'The home of a chewing gum company, covered with white glazed tiles. The tower follows the Giralda, a bell tower in Seville.', link: 'https://en.wikipedia.org/wiki/Wrigley_Building', shot: { t: [41.3, 5, 1.2], r: 28, up: 15, turn: -46 } },
    { of: '875 North Michigan Avenue', local: 'once the John Hancock Center, 1969', text: 'The large crosses are not decoration. They hold the tower, 344 m high, against the wind.', link: 'https://en.wikipedia.org/wiki/875_North_Michigan_Avenue', shot: { t: [53, 11.5, -5], r: 62, up: 13, turn: 24 } },
    { of: 'Field Museum', local: '1921', text: 'The museum of nature. Its star is Sue, a very complete Tyrannosaurus rex, on show since 2000.', link: 'https://en.wikipedia.org/wiki/Field_Museum_of_Natural_History', shot: { t: [-28.6, 1.4, 10], r: 18, up: 17, turn: 48 } },
    { of: 'Navy Pier', local: '1916', text: 'A pier of 1,010 m. The wheel is 60 m high and turns above the lake.', link: 'https://en.wikipedia.org/wiki/Navy_Pier', shot: { t: [44, 2.6, 26], r: 23, up: 16, turn: 34 }, wide: true },
  ],
  homes: {
    title: 'More commits, more floors', lead: 'A quiet day is a honey locust, the airy tree of the streets here, or a two-flat, a brick house with one home on each floor. Then come corner houses with a turret, the first steel offices, and towers of stone and glass.',
    models: { house: 'One home on each floor, in brick.', shop: 'A round turret at the corner.', office: 'Wide windows between slim piers.', round: 'Pale stone that steps back as it rises.', twin: 'Two dark blocks on open columns.', cocoon: 'A round lantern on top of the tower.', sky: 'Granite with two slender spires.', garden: 'A piece of prairie beside a line of water.', pond: 'Lilies between ledges of limestone.', meadow: 'A lawn by the lake.' },
  },
  moves: [['On the streets', 'Cars, taxis, buses and bicycles, and a hot dog stand at the corner.'], ['On the river', 'Boats pass below the red bridges, and one bridge is always up for the sails.'], ['Above the streets', 'Silver trains go around three sides of the city on their steel frame.'], ['After dark', 'The white Wrigley Building shines in its floodlights.']],
  year: ['Ice', 'Blue hour', 'Green river', 'Tulips', 'Lilac', 'The lake', 'Sun', 'Prairie flowers', 'Tall grass', 'Autumn', 'Brick', 'Spruce'],
};
