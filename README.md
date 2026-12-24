<h1><img src="app/logo-small.svg" alt="" width="40" height="40" align="top"> Streak City</h1>

**Your hometown, built from your commits.**

I wanted something that lets people praise two things at once: their place, and the effort they put into GitHub. So here, every day of your year becomes a building, and your year becomes Da Nang, Paris, Tokyo or another place you love.

**[Build your city](https://vuon9.github.io/streak-city/)** · **[Put it on your GitHub profile](#put-it-on-your-github-profile)** · **[Walk around in it](https://vuon9.github.io/streak-city/?play)**

<a href="https://vuon9.github.io/streak-city/#da-nang"><picture><source media="(prefers-color-scheme: dark)" srcset="images/da-nang-night.webp"><img alt="A year of commits as the towers of Da Nang, with the Dragon Bridge behind them. The water and the traffic move" src="images/da-nang-day.webp"></picture></a>

## Put it on your GitHub profile

A picture like the one above, with your own commits, on your profile page. You add one small file, and GitHub draws your city again every day. It is free, it takes a few minutes, and you install nothing.

This uses GitHub Actions, the part of GitHub that runs small jobs for you. You do not need to know it: follow these four steps on a computer.

**1. Open your profile repository.** It is the one with the same name as you, such as `octocat/octocat`. GitHub shows the README of that repository on your profile. If you have none yet, [create it](https://github.com/new): give it your username as its name, choose **Public** and switch on **Add README**.

**2. Create the file.** In that repository, press **Add file**, then **Create new file**. Type this as its name, with the dot at the start:

```
.github/workflows/streak-city.yml
```

**3. Paste this into the file**, and write your own city instead of `da-nang`:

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
          choices: zoom-closer motion-live
```

To find the name of your city, pick it on [the page](https://vuon9.github.io/streak-city/) and look at the end of the address: `#ho-chi-minh-city` means `city: ho-chi-minh-city`. On a computer, **My GitHub year** there also gives you the lines for the look you chose.

**4. Press Commit changes**, and once more in the box that opens. That is all. After about five minutes your city is at the top of your README: by day for people who use GitHub's light theme, by night for the dark one.

### Make it yours

Change these lines under `with` whenever you like. The city is drawn again as soon as you commit.

| Line | What it does |
| --- | --- |
| `picture: skyline` | The 3D city, like the one at the top of this page |
| `picture: flat` | The flat skyline, like the one below |
| `year: 2025` | Another year. Without this line it is the current one |
| `choices: zoom-closer motion-live` | The look: any of the words below, with spaces between them. Without this line you get the whole block of land, standing still |

- **The 3D picture moves:** `motion-live` lets the water and the traffic move, and `motion-sway` turns the city slowly from side to side.
- **The 3D picture from another place:** `zoom-closer`, and `side-left`, `side-right` or `side-back`.
- **The towers of the 3D picture:** `height-tall` or `height-low`, `windows-bands` or `windows-dots`, and `streaks-separate`.
- **Both pictures:** `names-faded`, `names-signs` or `names-off` for the names of the months, and `colors-month` for another colour each month.

<picture><source media="(prefers-color-scheme: dark)" srcset="images/flat-night.svg"><img alt="The flat picture: a year of commits as the skyline of New York" src="images/flat-day.svg"></picture>

### Good to know

- **Move the picture:** it sits between two `streak-city` comments in your README. Move the comments, and the picture moves with them. Nothing else in your README is touched.
- **Nothing to see after ten minutes?** Open the **Actions** tab of your repository. A red cross there tells you what went wrong.
- **Stop it:** delete the file. GitHub may also pause it when nothing else changes in the repository for 60 days. You can switch it on again in the Actions tab.
- **Only public commits count.** The pictures are kept in a branch named `streak-city`, so your main branch stays clean.
- **Versions:** `@main` always knows every city on the page. If you prefer a version that changes only with a [release](https://github.com/vuon9/streak-city/releases), write `@v1`.

## How a year becomes a city

- **One block is one month.** Twelve blocks, January at the back left, December at the front right.
- **One plot is one day.** The more you commit, the taller it grows.
- **Quiet days are not empty.** They grow a tree, and a few quiet days in a row share a park with a pond.
- **Streaks get bigger buildings.** Three or more busy days in a row (9 commits or more each) join into one wide building.

A day with 1 commit is a small house. A day with 200 is the tallest tower in town. Every city has its own set, so a big day is an Art Deco crown in New York and something else in Hanoi:

![The buildings of New York, from a brownstone for 1 commit to a glass supertall for 200 or more, and the parks for quiet days](images/towers.webp)

## The cities

Each one is a block cut out of the earth, with its landmarks, its own trees and streets, and moving water, boats, cars and people. These are some of them, and [the globe on the page](https://vuon9.github.io/streak-city/) has them all:

![Sixteen of the cities by day, from Tokyo and Hue to Rio de Janeiro and Lagos, each with its name](images/cities.webp)

Things to look for: the dragon in Da Nang breathes fire at night, the ferries keep crossing in New York, Mount Fuji stands behind Tokyo, and crowds are bigger in the cities that are more crowded in real life. The small **i** beside the name of a city opens a page about the real place.

Your city is missing? Ask for it at the end of the list of cities, or [build it yourself](#add-your-own-city).

## Walk around in it

[![A person on a street in New York, with yellow taxis, people under the trees and a bridge behind the houses](images/walk.webp)](https://vuon9.github.io/streak-city/?play#new-york)

[Start a walk](https://vuon9.github.io/streak-city/?play) in any city, on a computer or a phone. You need no GitHub account for it. Walk, swim, ride the cars and buses, leap over the roofs or fly on a small cloud. Every city hides secrets about its history and its people, and the arrow at the top points to the next one. On a computer, press `?` for all shortcuts.

## Run it on your computer

You need [Node.js](https://nodejs.org). There is nothing to install or build for the page itself:

```sh
npm start          # http://localhost:4321
npm run phone      # the same, and also on your phone over Wi-Fi
```

The page reads public commits only and needs no login. GitHub allows a small number of searches a minute without one, so a very busy year can take about a minute to load.

## Add your own city

One city is one file. The skill in [`.claude/skills/new-city`](.claude/skills/new-city/SKILL.md) holds everything needed to build one: how to choose landmarks, what the towers may look like, the drawing tools and the checks. Open the repository in [Claude Code](https://claude.com/claude-code) and type `/new-city` with the name of your place, or follow it by hand.

## Made with

[three.js](https://threejs.org) (MIT) for the 3D, and fonts from [Google Fonts](https://fonts.google.com) (SIL Open Font License). Everything in the cities is drawn by code in [`app/themes`](app/themes), one file per city.

## Licence

The code is under the [PolyForm Shield licence](LICENSE.md). You may use it for free, also at work, and change it. You may not use it to offer a product that competes with Streak City, paid or free. three.js and the fonts keep their own licences.
