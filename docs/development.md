# Development

[Back to the main page](../README.md)

## Manual install

1. Copy `dist/ha-out-in-the-elements.js` to `/config/www/`.
2. Settings > Dashboards > three-dot menu > **Resources** > Add `/local/ha-out-in-the-elements.js?v=1` as a **JavaScript module**.
3. Reload the browser. When you replace the file, raise the number after `?v=` and reload again.

## Working on the cards

No dependencies. Every card has its source in `src`, and one command puts them all into one file:

```bash
node build.mjs               # writes dist/, hacs.json and the languages in the README
npm test                     # Node 22 or newer
node test/translations.mjs   # checks the translations and shows how complete they are
node build.mjs --site        # the playground as a website, in site/
```

- **Playground:** open `dev/index.html` in a browser. It runs all the cards against a fake Home Assistant, with the weather you choose, every option and the YAML to copy.
- **Tests:** they check the math, draw every look of every card in English and Italian, check the translations, and compare the docs with the options of the cards. They run in Node, with a small stand-in for the browser.

### Source layout

| Path                                  | What it does |
| ------------------------------------- | ------------ |
| `bundle.json`                         | Name, version and file name, and the subtitle, description and topics for GitHub |
| `build.mjs`                           | Puts everything into one file |
| `release.mjs`                         | Gives every push to `main` its number, on GitHub |
| `CHANGELOG.md`                        | What's new in each version |
| `src/cards/`                          | Solar, lunar, rain, lightning and plant: each one complete on its own |
| `src/weather/`                        | Temperature, wind and forecast. They share `shared.js` |
| `src/dashboard/`                      | Landscape and Dial, on top of `src/weather/shared.js`. `sky.js`, `wind.js` and `feels.js` are the looks of the landscape |
| `src/forecast.js`                     | Reads the forecast from Home Assistant for every card, and turns a card around |
| `src/calm.js`                         | Calm Elements: the looks Lines and Paper for eight cards, one picture as SVG for each |
| `src/flags.js`                        | Country flags next to the title of the Forecast card. The flags are in `src/flags/`, with their own license |
| `src/words.js`                        | Picks the language, and gives each card its name and texts |
| `translations/`                       | Every text, one file per language |
| `dev/`                                | The playground, with one demo file per card. `whole.js` puts them together for Landscape and Dial |

### Names and texts

Each card has a name (Elements - Sun, Elements - Wind and so on) and one line that says what it does. Both are in `translations/`, under `cards`, and show up in the card picker of Home Assistant and in the playground. The README and the page of the card repeat them. The name of the bundle, the subtitle and the address of the repository also come back in more than one place. `npm test` tells you when two of them don't match.

A new text goes into `translations/en.json`: under `texts` when it shows on a card, under `editor` when it belongs to the settings. Settings that several cards share are in `all`. Other languages show the English text until somebody translates it. How to add a language is in [Contributing](../CONTRIBUTING.md).

In dashboards the cards keep their technical names, whatever people call them: `custom:mai-ha-solar-card` is Elements - Sun, `custom:mai-ha-lunar-card` is Elements - Moon, `custom:mai-ha-plant-card` is Elements - Plants.

## Pull requests

Everything goes into `main`. GitHub runs the tests for every pull request, and builds `dist/` after the merge, so a pull request can leave `dist/` alone.

## Versions

Every push to `main` goes out with its own number, and GitHub does the work: it tests and builds the cards, raises the number at the end (0.2.0, 0.2.1, 0.2.2) and makes the release. The Marketplace (HACS before Home Assistant 2026.11) then shows an update.

- **Say what's new:** write it under `## Next` at the top of the [changelog](../CHANGELOG.md), in words for people who use the cards. If the heading isn't there, add it. GitHub turns "Next" into the number and the date, and shows your lines with the update. Without them it takes the titles of the commits.
- **Something bigger, such as a new card?** Raise `version` in `bundle.json` yourself, from 0.2.4 to 0.3.0. That number goes out as it is.
- **Pull before you push again.** The number comes back as a commit of its own.
