<h1><img src="app/logo-small.svg" alt="" width="40" height="40" align="top"> Streak City</h1>

**Your hometown, built from your commits.**

I wanted something that lets people praise two things at once: their place, and the effort they put into GitHub. So here, every day of your year becomes a building, and your year becomes Da Nang, Paris, Tokyo or another place you love.

### [Build your city](https://vuon9.github.io/streak-city/)

[![Da Nang at night, turning slowly: a year of commits as towers, with the Dragon Bridge breathing fire behind them](images/da-nang.webp)](https://vuon9.github.io/streak-city/#da-nang)

## How a year becomes a city

- **One block is one month.** Twelve blocks, January at the back left, December at the front right.
- **One plot is one day.** The more you commit, the taller it grows.
- **Quiet days are not empty.** They grow a tree, and a few quiet days in a row share a park with a pond.
- **Streaks get bigger buildings.** Three or more busy days in a row (9 commits or more each) join into one wide building.

A day with 1 commit is a small house. A day with 200 is the tallest tower in town. Every city has its own set, so a big day is an Art Deco crown in New York and something else in Hanoi:

![The buildings of New York, from a brownstone for 1 commit to a glass supertall for 200 or more, and the parks for quiet days](images/towers.webp)

## The cities

Each one is a block cut out of the earth, with its landmarks, its own trees and trains, and moving water, boats, cars and people.

![Every city by day, with its name](images/cities.webp)

Things to look for: the dragon in Da Nang breathes fire at night, the ferries keep crossing in New York, Mount Fuji stands behind Tokyo, and crowds are bigger in the cities that are more crowded in real life.

## Put it on your profile

A GitHub Action draws your city every day and keeps the picture in your profile README up to date. There is a 3D picture and a flat one, each for day and night, so it follows the reader's light or dark theme.

<picture><source media="(prefers-color-scheme: dark)" srcset="images/flat-night.svg"><img alt="The flat picture: a year of commits as the skyline of New York" src="images/flat-day.svg"></picture>

The Share tab of [the page](https://vuon9.github.io/streak-city/) sets this up in one click. To do it by hand, add this file to your profile repository (the one named like you) as `.github/workflows/streak-city.yml`:

```yaml
name: Streak City
on:
  schedule:
    - cron: '17 0 * * *'
  workflow_dispatch:
  push:
    paths: [.github/workflows/streak-city.yml]
permissions:
  contents: write
jobs:
  draw:
    runs-on: ubuntu-latest
    steps:
      - uses: vuon9/streak-city@v1
        with:
          city: da-nang      # any city above, in small letters with dashes
          picture: flat      # flat, or skyline for the 3D one
```

The 3D picture can show another side of your city, come closer, and move: with `motion-live` the water and the traffic move while the camera stands still, and with `motion-sway` the city turns slowly, a few degrees left and right. `motion-live` is new: until the next release it needs `vuon9/streak-city@main` instead of `@v1`. Add one more line under `with`, with any of these choices:

```yaml
          choices: side-left zoom-closer motion-live   # side-left, side-right or side-back
```

`@v1` gets new cities with each [release](https://github.com/vuon9/streak-city/releases). Write `@main` instead to get them as soon as they are on the page.

The picture appears at the top of your README, between two `streak-city` comments. Move the comments to move the picture. The pictures themselves live in a branch named `streak-city`, so your main branch stays clean.

## Run it on your computer

You need [Node.js](https://nodejs.org). There is nothing to install or build for the page itself:

```sh
npm start          # http://localhost:4321
npm run phone      # the same, and also on your phone over Wi-Fi
```

Type a GitHub username and a year, pick a city on the globe, switch between day and night, and fly to your best day. It reads public commits only and needs no login. GitHub allows a small number of searches a minute without one, so a very busy year can take about a minute to load.

## Add your own city

One city is one file. The skill in [`.claude/skills/new-city`](.claude/skills/new-city/SKILL.md) holds everything needed to build one: how to choose landmarks, what the towers may look like, the drawing tools and the checks. Open the repository in [Claude Code](https://claude.com/claude-code) and type `/new-city` with the name of your place, or follow it by hand.

## Made with

[three.js](https://threejs.org) (MIT) for the 3D, and fonts from [Google Fonts](https://fonts.google.com) (SIL Open Font License). Everything in the cities is drawn by code in [`app/themes`](app/themes), one file per city.

## Licence

The code is under the [PolyForm Shield licence](LICENSE.md). You may use it for free, also at work, and change it. You may not use it to offer a product that competes with Streak City, paid or free. three.js and the fonts keep their own licences.
