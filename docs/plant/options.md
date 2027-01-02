# Options and YAML examples

You don't need this page to use the card: everything here is also in the visual editor. It's for people who prefer YAML.

[Back to the card](README.md)

## Examples

The shortest one. Names and drawings come from the names of the sensors:

```yaml
type: custom:mai-ha-plant-card
plants:
  - sensor.basil_soil_moisture
  - sensor.tomato_soil_moisture
```

A balcony with pots, and a cactus that likes it dry:

```yaml
type: custom:mai-ha-plant-card
name: Balcony
plants:
  - entity: sensor.soil_moisture_1
    name: Rose
    plant: rose
    place: pot
    color: yellow
  - entity: sensor.soil_moisture_2
    name: Cactus
    plant: cactus
    place: ceramic
    pot_color: indigo
    dry_below: 8
    thriving_above: 30
    too_wet_above: 60
```

Hanging plants, one of them on a wall shelf, and a fern on a plant stand:

```yaml
type: custom:mai-ha-plant-card
name: Living room
plants:
  - entity: sensor.soil_moisture_1
    name: Pothos
  - entity: sensor.soil_moisture_2
    name: Ivy
    mount: shelf
    place: ceramic
  - entity: sensor.soil_moisture_3
    name: Fern
    mount: stand
```

A red banner with your own message, the percentage over the plants and a calendar page for the last watering:

```yaml
type: custom:mai-ha-plant-card
percent: above
watered: calendar
alert_color: red
alert_message: "{driest} is at {value}, the can is in the shed"
plants:
  - entity: sensor.soil_moisture_1
    name: Tulips
    message: Half a glass is enough
  - entity: sensor.soil_moisture_2
    name: Fern
```

## Plants

`plants` holds 1 to 5 plants. For more, add another card. Each one can be just a sensor, or a sensor with these options:

| Option           | Values                                       | Default             | Description |
| ---------------- | -------------------------------------------- | ------------------- | ----------- |
| `entity`         | sensor                                       | required            | Soil moisture in percent |
| `name`           | text                                         | name of the sensor  | Shown under the plant |
| `plant`          | see below                                    | from the name       | The drawing. "Basil" or "Basilico" gets the herb, a name the card doesn't know gets the leafy plant |
| `place`          | `ground`, `pot`, `ceramic`, `glass`, `box`, `tall` | `pot` for hanging plants, `ground` for the others | In the ground, terracotta pot, ceramic vase, glass jar, wooden box, tall vase |
| `mount`          | `none`, `cords`, `shelf`, `stand`            | `cords` for hanging plants, `none` for the others | Standing, hanging on cords, on a wall shelf, on a plant stand. Not used in the ground |
| `color`          | color                                        | depends on the plant | Flowers, tomatoes, or the flower of the cactus |
| `pot_color`      | color                                        | depends on the pot  | Not used in the ground |
| `dry_below`      | 0 to 99                                      | same as the card    | Own limit for this plant |
| `thriving_above` | 1 to 100                                     | same as the card    | Own limit for this plant |
| `too_wet_above`  | 1 to 100                                     | same as the card    | Own limit for this plant |
| `message`        | text                                         |                     | Banner message when only this plant is dry |

| Plants | Flowers |
| ------ | ------- |
| `leafy`, `monstera`, `fern`, `snake`, `herb`, `tomato`, `cactus`, `bonsai` | `tulip`, `daisy`, `sunflower`, `lavender`, `rose`, `orchid` |
| Hanging: `pothos`, `ivy`, `pearls`, `hearts`, `spider`, `tradescantia` | Hanging: `petunia`, `fuchsia` |
| With hanging leaves: `ponytail`, `dracaena`, `weeping` | With hanging flowers: `bleeding` |

Colors: `red`, `orange`, `yellow`, `pink`, `purple`, `blue`, `white`, `terracotta`, `cream`, `indigo`, `sage`, `black`, or any CSS color.

## Card

| Option           | Values                             | Default          | Description |
| ---------------- | ---------------------------------- | ---------------- | ----------- |
| `name`           | text                               | location name    | Title. `""` takes the line away |
| `show_header`    | boolean                            | `true`           | `false` hides the title and the summary |
| `dry_below`      | 0 to 99                            | `20`             | A plant is thirsty below this percentage, and almost gone below half of it |
| `thriving_above` | 1 to 100                           | `60`             | A plant is at its best from this percentage |
| `too_wet_above`  | 1 to 100                           | `90`             | Too much water above this percentage. `100` turns it off |
| `states`         | `5`, `3`, `smooth`                 | `5`              | Steps between dry and thriving. `smooth` follows every percent |
| `watered`        | see below                          | `both`           | Last watering, under the name |
| `watering_rise`  | 1 to 100                           | `8`              | It counts as watering when the moisture goes up by this many points within three hours |
| `percent`        | `below`, `above`, `none`           | `below`          | Where the percentage goes |
| `alert`          | boolean                            | `true`           | Banner on top when a plant is dry |
| `alert_message`  | text                               | see `texts`      | Your message in the banner |
| `alert_color`    | `level`, `red`, or any color       | `level`          | `level` is yellow for a thirsty plant and red for one that is almost gone |
| `alert_wet`      | boolean                            | `true`           | Banner on top when a plant is too wet |
| `alert_wet_message` | text                            | see `texts`      | Your message in that banner |
| `alert_wet_color` | any color                         | `blue`           | Color of that banner, and of the percentage |
| `look`           | `scene`, `plain`                   | `scene`          | Sky with day and night, or the colors of your theme |
| `ground`         | `auto`, `soil`, `shelf`            | `auto`           | `auto` is a shelf when all plants are in pots |
| `motion`         | `full`, `still`                    | `full`           | A light breeze, or a picture |
| `weather_entity` | a weather service                  |                  | Your weather service, for the [forecast on the back](../forecast/how-it-works.md#on-the-back-of-the-other-cards) of the card |
| `forecast`       | boolean                            | `true`           | The last line about what comes next. A tap turns the card to the next days |
| `forecast_days`  | 2 to 16                            | `7`              | Days on the back, with today. Your service may know fewer |
| `calm_elements` | `none`, `lines`, `paper` | `none` | A calmer look for many cards on one page: thin lines, or flat pale shapes. It replaces the other looks, and nothing moves |
| `forecast_color` | `none`, `icons`, `warm`, `temperature` | `none` | Colors in the forecast on the back, when `calm_elements` is on. `icons` colors the weather icons. `warm` adds orange for the highs and blue for the lows, `temperature` colors the lines by how warm it is. Wind, rain, sun and moon take the color of their card |
| `language`       | `auto`, or a [language](../../translations) such as `it` | `auto`           | `auto` follows Home Assistant |
| `texts`          | object                             |                  | See below |

### Last watering

| `watered`   | Looks like |
| ----------- | ---------- |
| `both`      | 3 days ago, Dec 24 |
| `ago`       | 3 days ago |
| `date`      | Dec 24 |
| `weekday`   | Thu, Dec 24 |
| `date_time` | Dec 24, 08:30 |
| `calendar`  | A small calendar page |
| `none`      | Hidden |

Dates and hours follow the language and the time format of your Home Assistant.

### `texts`

Leave a text out to keep the default in the chosen language. The visual editor lists all of them with their default.

| Group           | Keys |
| --------------- | ---- |
| Banner          | `alert_names` (one or two dry plants), `alert_count` (three or more), `alert_dry`, `alert_urgent`, and for too much water `wet_names`, `wet_count`, `wet_message` |
| Summary         | `all_happy`, `all_fine`, `thirsty_one`, `thirsty_many`, `thirsty_all`, `soaked_one`, `soaked_many`, `detail_many`, `detail_wet`, `detail_one`, `detail_none` |
| One plant alone | `state_withered`, `state_wilting`, `state_okay`, `state_good`, `state_thriving`, `state_soaked`, `state_unknown` |
| Last watering   | `watered_on` (the tooltip, with `{when}`), `watered_now`, `watered_unknown` |

Values you can use inside a text or a message: `{plants}` (names of the dry plants), `{count}` (how many they are), `{driest}` (name of the driest one) and `{value}` (its percentage). In the banner for too much water they are about the wet plants, with `{wettest}` in place of `{driest}`.
