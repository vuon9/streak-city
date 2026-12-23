<h1><img src="app/logo-small.svg" alt="" width="40" height="40" align="top"> Streak City</h1>

**Your hometown, built from your commits.**

I wanted something that lets people praise two things at once: their place, and the effort they put into GitHub. So here, every day of your year becomes a building, and your year becomes Da Nang, Paris, Tokyo or another place you love.

### [Build your city](https://vuon9.github.io/streak-city/)

[![Da Nang at night, turning slowly: a year of commits as towers, with the Dragon Bridge breathing fire behind them](images/da-nang.webp)](https://vuon9.github.io/streak-city/#da-nang)

## Put it on your GitHub profile

Your city, on your profile page, drawn again every day with your newest commits. It is free, GitHub does the work, and you only add one small file. You need no experience with GitHub Actions.

**1. Open your profile repository.** It is the one with the same name as you, such as `octocat/octocat`. GitHub shows its README on your profile. If you have none yet, [create it](https://github.com/new): give it your username as its name, choose **Public** and switch on **Add README**.

**2. Create the file.** In that repository, press **Add file**, then **Create new file**. Type this as its name:

```
.github/workflows/streak-city.yml
```

**3. Paste this into it**, and write your own city instead of `da-nang`:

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
      - uses: vuon9/streak-city@main
        with:
          city: da-nang
          picture: skyline
```

To find the name of your city, pick it on [the page](https://vuon9.github.io/streak-city/) and look at the end of the address: `#ho-chi-minh-city` means `city: ho-chi-minh-city`. On a computer, **My GitHub year** there also gives you the lines for the look you chose.

**4. Press Commit changes.** That is all. After a few minutes your city is at the top of your README, with a day picture for the light theme and a night picture for the dark one.

### Make it yours

Change these lines under `with` whenever you like. The city is drawn again as soon as you commit.

| Line | What it does |
| --- | --- |
| `picture: skyline` | The 3D city, like the one at the top of this page |
| `picture: flat` | The flat skyline, like the one below |
| `year: 2025` | Another year. Without this line it is the current one |
| `choices: zoom-closer motion-live` | A different look: one or more of the words below, with spaces between them |

- **The 3D picture moves:** `motion-live` lets the water and the traffic move, and `motion-sway` turns the city slowly from side to side.
- **The 3D picture from another place:** `zoom-closer`, and `side-left`, `side-right` or `side-back`.
- **The month names on the 3D picture:** `names-faded`, `names-signs` or `names-off`.
- **Both pictures:** `height-tall` or `height-low`, `windows-bands` or `windows-dots`, `streaks-separate`, and `colors-month`.

<picture><source media="(prefers-color-scheme: dark)" srcset="images/flat-night.svg"><img alt="The flat picture: a year of commits as the skyline of New York" src="images/flat-day.svg"></picture>

### Good to know

- **Move the picture:** it sits between two `streak-city` comments in your README. Move the comments, and the picture moves with them. Nothing else in your README is touched.
- **Nothing to see after ten minutes?** Open the **Actions** tab of your repository. A red cross there tells you what went wrong.
- **Stop it:** delete the file. GitHub may also pause it when nothing else changes in the repository for 60 days. You can switch it on again in the Actions tab.
- **Only public commits count.** The pictures are kept in a branch named `streak-city`, so your main branch stays clean.
- **Versions:** `@main` always knows every city on the page. If you prefer a version that changes only with a [release](https://github.com/vuon9/streak-city/releases), write `@v1`. It does not know the newest cities and `motion-live` yet.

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
