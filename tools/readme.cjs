// Puts the city picture, with two links under it, into the README.md of the current folder, between two comments. Used by action.yml.
const fs = require('fs'), { STREAK_USER: user, CITY: city, YEAR: year, PICTURE: picture, RAW: raw } = process.env;
const file = fs.readdirSync('.').find((f) => /^readme\.md$/i.test(f)) ?? 'README.md', old = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '', type = picture === 'flat' ? 'svg' : 'webp';
const START = '<!-- streak-city:start -->', END = '<!-- streak-city:end -->', from = old.indexOf(START), to = old.indexOf(END);
import('../app/themes/index.js').then(({ CITIES }) => {
  const app = 'https://vuon9.github.io/streak-city/', mine = `${app}?user=${user}${year && `&amp;year=${year}`}#${city}`, { city: name } = CITIES.find((c) => c.id === city);
  const block = `${START}\n<a href="${mine}"><picture><source media="(prefers-color-scheme: dark)" srcset="${raw}/${picture}-night.${type}"><img alt="${user}'s commits as a city" src="${raw}/${picture}-day.${type}"></picture></a>\n<p align="center"><a href="${mine}">Walk around my ${name}</a> · <a href="${app}">Build your own city</a></p>\n\n${END}`;
  fs.writeFileSync(file, from >= 0 && to > from ? old.slice(0, from) + block + old.slice(to + END.length) : `${block}\n\n${old}`);
});
