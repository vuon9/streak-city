// Puts the city picture into the README.md of the current folder, between two comments. Used by action.yml.
const fs = require('fs'), { STREAK_USER: user, CITY: city, YEAR: year, PICTURE: picture, RAW: raw } = process.env;
const file = fs.readdirSync('.').find((f) => /^readme\.md$/i.test(f)) ?? 'README.md', old = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '', type = picture === 'flat' ? 'svg' : 'webp';
const START = '<!-- streak-city:start -->', END = '<!-- streak-city:end -->', from = old.indexOf(START), to = old.indexOf(END);
const block = `${START}\n<a href="https://vuon9.github.io/streak-city/?user=${user}${year && `&amp;year=${year}`}#${city}"><picture><source media="(prefers-color-scheme: dark)" srcset="${raw}/${picture}-night.${type}"><img alt="${user}'s commits as a city" src="${raw}/${picture}-day.${type}"></picture></a>\n${END}`;
fs.writeFileSync(file, from >= 0 && to > from ? old.slice(0, from) + block + old.slice(to + END.length) : `${block}\n\n${old}`);
