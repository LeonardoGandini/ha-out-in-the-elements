# Development

[Back to the main page](../README.md)

## Manual install

1. Copy `dist/ha-out-in-the-elements.js` to `/config/www/`.
2. Settings > Dashboards > three-dot menu > **Resources** > Add `/local/ha-out-in-the-elements.js?v=1` as a **JavaScript module**.
3. Reload the browser. When you replace the file, raise the number after `?v=` and reload again.

## Working on the cards

No dependencies. Every card has its source in `src`, and one command puts them all into one file:

```bash
node build.mjs         # writes dist/ and hacs.json
npm test               # Node 22 or newer
node build.mjs --site  # the playground as a website, in site/
```

- **Playground:** open `dev/index.html` in a browser. It runs all the cards against a fake Home Assistant, with the weather you choose, every option and the YAML to copy.
- **Tests:** they check the math, draw every look of every card in both languages, and compare the docs of the weather cards with their options.

### Source layout

| Path                                  | What it does |
| ------------------------------------- | ------------ |
| `bundle.json`                         | Name, version and file name, and the subtitle, description and topics for GitHub |
| `build.mjs`                           | Puts everything into one file |
| `src/cards/`                          | Solar, lunar, rain, lightning and plant: each one complete on its own |
| `src/weather/`                        | Temperature and wind. They share `shared.js` |
| `dev/`                                | The playground, with one demo file per card |

### Names and texts

Each card has one line that says what it does. It's the same in the README, in the card picker of Home Assistant and in the playground. The name, the subtitle and the address of the repository also come back in more than one place. `npm test` tells you when two of them don't match.

The cards keep their own names (`custom:mai-ha-solar-card` and so on), whatever happens to the bundle.

## Releasing

1. Bump `version` in `bundle.json`, run `node build.mjs` and commit, including `dist/`.
2. `git tag v0.1.0 && git push origin main v0.1.0`, or on GitHub: **Releases > Draft a new release**.

The release workflow tests the cards and attaches the file. The Marketplace (HACS before Home Assistant 2026.11) shows the release as the new version.
