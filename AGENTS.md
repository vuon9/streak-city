# Streak City

A web page that turns a year of someone's public GitHub commits into a famous city. The goal: people feel proud of their place and of the work they put in. So a city must look like the real place, and the page must be fast and beautiful.

Live at https://vuon9.github.io/streak-city/. The same code is also a GitHub Action (`action.yml`) that draws the city for a profile README every day.

## How it works

- One day is one tower or park, one month is one block of the city. The number of commits picks the model: `modelFor` in `app/data.js`.
- `app/` is the whole site: plain HTML, CSS and JavaScript modules. No build step, no framework, no server, no login, no tracking.

| File | What it does |
| --- | --- |
| `app/page.js`, `app/page.css` | The page: intro, username, look, facts of the year, sharing |
| `app/styles.js` | The pictures for the README side by side in "My GitHub year", loaded when that opens |
| `app/github.js`, `app/data.js` | Reads public commits from GitHub's search, and turns them into days |
| `app/city.js` | The 3D city, the camera and the drawing kit that every city uses |
| `app/block.js`, `app/street.js` | The block of land with its soil, and the moving people and vehicles. `tools/hollow.cjs` checks that nobody can look inside the ground or a building, from any side |
| `app/layers.js` | Lifts the smaller of two surfaces in the same place by a hair, so they do not flicker. `tools/flicker.cjs` checks it |
| `app/land.js` | Hills: lifts the finished flat city onto the ground that `terrain` in a theme describes |
| `app/life.js` | Lamps, street trees, the quay, light on the road at night, and birds |
| `app/roads.js` | The streets outside the months, which tie every bridge to the city. A theme sets them in `roads` |
| `app/about/` | The page about one city, `about/#hue`, behind the "i" beside the title. `index.html` is shared, `<id>.js` has the words and where each picture is taken from; a city gets the "i" with `about: true` in `themes/index.js`. Every city has one: when you change a landmark or a pin, change its text and picture too |
| `app/pins.js` | The small pins over the famous places, which open Google Maps |
| `app/parts.js` | Building parts, trees and small things that every theme can use |
| `app/walk.js` | The person you drag onto the city: walking, swimming, flying, riding vehicles, and what is solid |
| `app/secrets.js` | Stories about the city, hidden at random places for the person who walks. The texts are `secrets` in each theme |
| `app/sights.js` | What the thing in front of the walking person is: a famous place, or a building or park. The words are `tells` and `is` in each theme |
| `app/pictures.js` | The picture of a story, asked from Wikipedia when somebody opens the story, with its maker and licence |
| `app/skyline.js` | The flat picture, as SVG |
| `app/themes/*.js` | One city per file, listed in `app/themes/index.js` |
| `app/towns.js`, `app/globe.js`, `app/zones.js` | "Where to next?" with the globe to pick a city, and the first city for a visitor, from the time zone |
| `app/vendor/three.js`, `app/fonts/` | Generated. Never edit by hand |
| `tools/` | The commands below |

## Commands

```sh
npm install                 # once, only for the tools. The page needs nothing
npm start                   # http://localhost:4321
npm run check               # opens every city and difficult users, pictures land in shots/
npm run check -- da-nang    # one city, or one part: users, mouse, styles, globe, walk, quick, panel, request, play
npm run snap                # the snapshot test: what is gone, hidden or different since origin/main, with pictures of both in shots/snap/index.html
npm run snap -- --ok da-nang   # the same, after you looked and all changes in that city are meant
npm run cut -- da-nang      # lists what the edge of the block slices through
npm run roads -- da-nang      # lists streets and bridges that end nowhere
npm run about -- da-nang      # the pictures of its About page on one sheet
npm run picture -- vuon9 da-nang   # the README pictures, in pictures/
npm run three               # after using a new THREE.Something
npm run fonts               # after new characters or a new font
```

## Working safely

`main` is live. A push that touches `app/` publishes the page, and every profile that uses the Action runs `vuon9/streak-city@main`, so it gets the new code on its next daily run.

1. Work on a branch and open a pull request. Never push to `main` directly and never force-push it, unless the owner asks for that push.
2. Commit, push, merge and publish only when the person you work for asks.
3. Keep a change small and about one thing. The simplest code that works wins. Do not add a library, a framework or a build step without asking first.
4. Before you hand over a change of `app/`: run `npm run snap`. Every city it reports must be one you meant to change: open the page of pictures, look at both sides, and repair what is gone or hidden. Use `--ok` only for cities you looked at, and say which ones and why.
5. Before you say it is done: run `npm run check` for what you changed (every city when you changed shared code), look at the pictures by day and by night, and try the page in a real browser. Say what you did not test.
6. Never weaken or remove a check to make it pass.
7. Renaming an input in `action.yml`, a city `id`, a part of the page's address or a file in the `streak-city` branch breaks profiles that already use it. Ask first.

To add or redraw a city, follow `.claude/skills/new-city/SKILL.md`.

## Releases

The Action is listed on GitHub Marketplace. Profiles that use `vuon9/streak-city@v1` get the commit that the tag `v1` points to. The setup in README.md uses `@main`, so that the page and the Action always know the same cities.

The page sends people to the Marketplace for the setup. GitHub shows the README of `main` there, so write its setup for somebody who has never used an Action, and keep it in step with `action.yml`.

To bring new cities or fixes to `@v1`: publish a release with the next number, such as `v1.1.0`, then move `v1` to the same commit. A change that breaks existing profiles needs `v2`.

## Rules of the product

- Public commits only. Every search for commits keeps `is:public`. Never show, store or log the names of private repositories.
- The page never asks for a token or a login, and sends nothing anywhere except the requests to GitHub, and to Wikipedia for the picture of a story that somebody opens.
- Landmarks are whole and iconic. Commit towers are buildings the city really has.
- Cool colours. Warm ones only where the real city has them.
- The same input always draws the same city: `rnd()`, never `Math.random`.

## Never push

This repository is public, and a pushed commit can be copied before anyone removes it. Read `git status` and `git diff --staged` before every commit, and add files by name.

- Tokens, passwords, keys, `.env` files, or cookies. The Action uses the `github.token` that GitHub gives it, nothing else.
- Private email addresses, names of private repositories, anything from an employer or a client, and paths from your own computer such as `/Users/...`.
- Commit data downloaded for testing. Use made-up data (`sampleYear` in `app/data.js`).
- `node_modules/`, `shots/`, `pictures/`, logs and editor files.
- Plans, reports, notes and other files that an agent wrote for itself.
- Logos, photos, fonts or 3D models without a licence that allows it.

If a secret was pushed, tell the owner at once. It must be replaced, because deleting the commit is not enough.
