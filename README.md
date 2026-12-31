# Out in the Elements

### Weather, Sky, Moon, Sun and Garden cards for Home Assistant

> [!WARNING]
> **Human Recipe cooked with AI.** Built with Claudio :)
> 
> **Testing project, built with AI.** These cards are written almost entirely by AI. Expect rough edges and breaking changes between versions, and don't rely on them for anything important yet.
>


**See what's going on out there.** Ten Home Assistant cards that turn your sensors into small living landscapes. The sun climbs, the wind draws its rose, the rain fills up layer by layer and thirsty tomatoes droop.

![Eight of the cards: a heat wave with a black globe, a breeze with its wind rose, a supermoon, a storm very close, the forecast for the week, a clear summer sky, moderate rain and four plants in the garden](https://raw.githubusercontent.com/LeonardoGandini/ha-out-in-the-elements/main/docs/preview.png)

- **They tell you what the numbers mean.** "721 W/m²" becomes "Clear sky", "41.5°" becomes "The sun adds 6°, humidity adds 3°".
- **They look ahead.** Tap the last line and a card turns around: the next days, from the weather service you already have in Home Assistant.
- **They belong together.** One sky, one layout, one font, one way to set them up.
- **They warn you.** A colored bar shows up when it matters: heat, strong gusts, heavy rain, a thirsty plant.

## <img src="https://raw.githubusercontent.com/LeonardoGandini/ha-out-in-the-elements/main/docs/new.png" width="52" alt="New"> Tired of the AI look? Calm styles also available.

![Six cards in the quiet looks. In Lines: the sun, the forecast for the week and a storm very close. In Paper: plants in the garden, the moon and heavy rain](https://raw.githubusercontent.com/LeonardoGandini/ha-out-in-the-elements/main/docs/calm.png)

Glowing skies are fun, until there are five of them next to each other. **Calm Elements** gives the cards two quiet looks: **Lines**, drawn in thin strokes, and **Paper**, cut out of flat, pale shapes. The pictures stand still, and color is for what matters. Pick one in the settings of each card. Landscape and Dial keep their own looks.

## Or everything on one screen

> [!IMPORTANT]
> **Experimental, work in progress.** These two cards still change a lot, and things may look off on some screens.
>
> ![Two cards that show the whole weather station: a landscape on a summer afternoon and during a lunar eclipse, and a clock made of light in a storm and under northern lights](https://raw.githubusercontent.com/LeonardoGandini/ha-out-in-the-elements/main/docs/dashboards.png)
>
> **Landscape** and **Dial** put the whole station in one picture, as wide and as high as your screen. A sensor you don't have leaves no gap. And when there's an eclipse, a supermoon or northern lights, the sky takes over.

## Pick your cards

| | Card | What you see |
| --- | --- | --- |
| <img src="https://raw.githubusercontent.com/LeonardoGandini/ha-out-in-the-elements/main/docs/solar/icon.png" width="48" alt=""> | [**Sun**](docs/solar/README.md) | The sun on its path, how today's light compares with a clear sky, and when you need sunscreen. |
| <img src="https://raw.githubusercontent.com/LeonardoGandini/ha-out-in-the-elements/main/docs/lunar/icon.png" width="48" alt=""> | [**Moon**](docs/lunar/README.md) | The moon over your home tonight, with a heads-up before eclipses, meteors and supermoons. |
| <img src="https://raw.githubusercontent.com/LeonardoGandini/ha-out-in-the-elements/main/docs/temperature/icon.png" width="48" alt=""> | [**Temperature**](docs/temperature/README.md) | Is it warmer than yesterday? And what does it really feel like out there? Best with a black globe. |
| <img src="https://raw.githubusercontent.com/LeonardoGandini/ha-out-in-the-elements/main/docs/wind/icon.png" width="48" alt=""> | [**Wind**](docs/wind/README.md) | The wind as it blows, a wind rose with where it came from, and a warning before things fly away. |
| <img src="https://raw.githubusercontent.com/LeonardoGandini/ha-out-in-the-elements/main/docs/rain/icon.png" width="48" alt=""> | [**Rain**](docs/rain/README.md) | Your rain as moving water: every drop makes a wave, every total adds a layer. |
| <img src="https://raw.githubusercontent.com/LeonardoGandini/ha-out-in-the-elements/main/docs/lightning/icon.png" width="48" alt=""> | [**Lightning**](docs/lightning/README.md) | The storm around your home, strike by strike, and whether it's coming or leaving. |
| <img src="https://raw.githubusercontent.com/LeonardoGandini/ha-out-in-the-elements/main/docs/plant/icon.png" width="48" alt=""> | [**Plants**](docs/plant/README.md) | See who is thirsty: soil moisture as plants that stand up, or don't. |
| <img src="https://raw.githubusercontent.com/LeonardoGandini/ha-out-in-the-elements/main/docs/forecast/icon.png" width="48" alt=""> | [**Forecast**](docs/forecast/README.md) | The next days from your own weather service: warmth, rain, wind and sun. Tap a day to see its hours. |
| <img src="https://raw.githubusercontent.com/LeonardoGandini/ha-out-in-the-elements/main/docs/landscape/icon.png" width="48" alt=""> | [**Landscape**](docs/landscape/README.md) | Your whole weather station as one view out of the window, full screen. Sky events take over the scene. |
| <img src="https://raw.githubusercontent.com/LeonardoGandini/ha-out-in-the-elements/main/docs/dial/icon.png" width="48" alt=""> | [**Dial**](docs/dial/README.md) | Your whole weather station on a clock made of light: 24 hours of sun, moon, heat, wind and rain. |

Each card has its own page with more pictures. Choose looks, values, colors and texts in the visual editor. **No code needed.**

<!-- ha-marketplace:exclude-start -->

## Install

[![Open in the Home Assistant Marketplace](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=LeonardoGandini&repository=ha-out-in-the-elements&category=plugin)

1. Click the button and install the cards. Home Assistant may ask you to connect your GitHub account first.
2. Reload your browser.
3. Add a card to a dashboard and search for **Elements**: there is Elements - Sun, Elements - Wind and so on. They try to find your sensors for you.

If the button doesn't work, go to **Settings > Marketplace > Add from link** and paste this page's address. Before Home Assistant 2026.11 the Marketplace was called HACS: there, open the three-dot menu, choose **Custom repositories** and add the address as type **Dashboard**.

<!-- ha-marketplace:exclude-end -->

**Do you have one of the single cards?** Install this, then remove the single ones. Your dashboards stay as they are.

The cards were made with an Ecowitt station in mind, but they take any sensor that measures the same thing. Written for Home Assistant 2024.11 or newer.

**The lightning card is not a safety device.** When you hear thunder, go inside.

## Your language

The cards speak <!-- languages -->English, Italiano<!-- /languages -->. Yours is missing? [Add it](CONTRIBUTING.md): one file with texts to translate, no coding.

## Want to know more?

- [What's new](CHANGELOG.md) in each version
- Options, YAML examples and how it works: on the page of each card
- [One font for all cards](docs/fonts.md)
- [Development and manual install](docs/development.md)

Inspired by [Lovelace Horizon Card](https://github.com/rejuvenate/lovelace-horizon-card). MIT license.
