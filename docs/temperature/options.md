# Options and YAML examples

You don't need this page to use the card: everything here is also in the visual editor. It's for people who prefer YAML.

[Back to the card](README.md)

## Sensors

You need at least one of the first two. When you add the card it tries to find them all for you.

| Option            | Sensor                                           | Name in the Ecowitt integration |
| ----------------- | ------------------------------------------------ | ------------------------------- |
| `temp_entity`     | Temperature of the air                           | Outdoor Temperature             |
| `humidity_entity` | Humidity                                         | Humidity                        |
| `wind_entity`     | Wind speed, for what it feels like               | Wind Speed                      |
| `globe_entity`    | Black globe temperature (BGT)                    | Black Globe Temperature         |
| `feels_entity`    | The "feels like" of your station, optional       | Feels Like Temperature          |
| `wbgt_entity`     | WBGT, optional. Without it the card works it out | Wet Bulb Globe Temperature      |

What it feels like needs temperature and humidity, or the value of your station. The Ecowitt integration of Home Assistant knows the black globe since summer 2026. If you can't find yours, update Home Assistant.

## Examples

```yaml
type: custom:mai-ha-temperature-card
temp_entity: sensor.YOUR_OUTDOOR_TEMPERATURE
humidity_entity: sensor.YOUR_OUTDOOR_HUMIDITY
wind_entity: sensor.YOUR_WIND_SPEED
globe_entity: sensor.YOUR_BLACK_GLOBE_TEMPERATURE
```

The last 24 hours instead of today, as three lines, and how the perceived temperature adds up:

```yaml
type: custom:mai-ha-temperature-card
temp_entity: sensor.YOUR_OUTDOOR_TEMPERATURE
humidity_entity: sensor.YOUR_OUTDOOR_HUMIDITY
wind_entity: sensor.YOUR_WIND_SPEED
globe_entity: sensor.YOUR_BLACK_GLOBE_TEMPERATURE
look: lines
window: rolling
steps: true
```

Only the air, with a frost warning for the plants:

```yaml
type: custom:mai-ha-temperature-card
temp_entity: sensor.YOUR_OUTDOOR_TEMPERATURE
layout: temperature
feels: none
fields: [min, max, average]
frost: true
frost_from: 2
```

Small, without a chart:

```yaml
type: custom:mai-ha-temperature-card
temp_entity: sensor.YOUR_OUTDOOR_TEMPERATURE
humidity_entity: sensor.YOUR_OUTDOOR_HUMIDITY
layout: none
```

## Options

| Option        | Values                                    | Default       | Description |
| ------------- | ----------------------------------------- | ------------- | ----------- |
| `name`        | text                                      | location name | Title. `""` takes the whole line away, time included |
| `feels`       | `sun`, `shade`, `station`, `none`         | `sun`         | What it feels like: in the sun with the black globe, in the shade, as your station says, or hidden |
| `feels_place` | `bottom`, `line`, `pair`                  | `bottom`      | Where it stands: at the bottom with the globe and the reasons, as a small line under the temperature, or side by side with it in two boxes. `steps` needs `bottom` |
| `steps`       | boolean                                   | `false`       | How it adds up: air, sun, humidity, wind |
| `globe_size`  | millimeters                               | `60`          | Diameter of your black globe. Ecowitt's has 60 mm, the classic one 150 mm |
| `look`        | `ridges`, `lines`, `stripes`, `plain`     | `ridges`      | How the three days are drawn. `plain` takes the colors of your theme |
| `layout`      | `both`, `temperature`, `humidity`, `none` | `both`        | Both charts, one of the two, or no chart |
| `window`      | `day`, `rolling`                          | `day`         | Compare from midnight to midnight, or the last 24 hours with the 24 before |
| `days`        | boolean                                   | `true`        | The three days with their lowest and highest |
| `fields`      | list, see below                           | `[]`          | More values |
| `alert`       | boolean                                   | `true`        | Warning bar on top of the card, for heat and cold |
| `heat_from`   | °C, perceived                             | `35`          | The bar shows up from here. Red from 38, purple from 46 |
| `cold_from`   | °C, perceived                             | `-13`         | The same for the cold. Purple from -27 |
| `frost`       | boolean                                   | `false`       | Warn about frost, too |
| `frost_from`  | °C, air                                   | `3`           | The frost warning shows up at this temperature and below |
| `alert_color` | `level`, `red`, a color                   | `level`       | Color of the bar |
| `motion`      | `full`, `calm`, `still`                   | `full`        | `calm` moves less, `still` is a picture |
| `units`       | `auto`, `C`, `F`                          | `auto`        | `auto` uses the unit of your sensor |
| `weather_entity` | a weather service                         |               | Your weather service, for the [forecast on the back](../forecast/how-it-works.md#on-the-back-of-the-other-cards) of the card |
| `forecast`    | boolean                                   | `true`        | The last line about what comes next. A tap turns the card to the next days |
| `forecast_days` | 2 to 16                                   | `7`           | Days on the back, with today. Your service may know fewer |
| `calm_elements` | `none`, `lines`, `paper` | `none` | A calmer look for many cards on one page: thin lines, or flat pale shapes. It replaces the other looks, and nothing moves |
| `forecast_color` | `none`, `icons`, `warm`, `temperature` | `none` | Colors in the forecast on the back, when `calm_elements` is on. `icons` colors the weather icons. `warm` adds orange for the highs and blue for the lows, `temperature` colors the lines by how warm it is. Wind, rain, sun and moon take the color of their card |
| `touch_values` | boolean | `true` | Values on the timeline: move the mouse over it, press with a finger and slide, or use the arrow keys |
| `language`    | `auto`, or a [language](../../translations) such as `it` | `auto`        | `auto` follows Home Assistant. 12 or 24 hours come from your Home Assistant profile |
| `show_header` | boolean                                   | `true`        | `false` hides title and time, same as an empty title |
| `texts`       | object                                    |               | See below |

`fields` can hold:

| Value       | Shows |
| ----------- | ----- |
| `min`       | Lowest today |
| `max`       | Highest today |
| `average`   | Average today |
| `dew`       | Dew point |
| `humidity`  | Humidity |
| `yesterday` | Yesterday at this time |
| `before`    | Two days ago at this time |
| `shade`     | Perceived temperature in the shade |
| `sun`       | Perceived temperature in the sun |
| `feels_max` | Highest perceived temperature today |
| `feels_min` | Lowest perceived temperature today |
| `globe`     | Black globe |
| `wbgt`      | WBGT, the index used for sport and work in the heat |
| `radiant`   | Radiant heat: the temperature of everything around you, sun and sky included |
| `station`   | What your station says it feels like |
| `wind`      | Wind |

### `texts`

Leave a text out to keep the default in the chosen language. The visual editor lists all of them with their default.

| Group      | Keys |
| ---------- | ---- |
| Title      | `much_warmer`, `warmer`, `same`, `colder`, `much_colder`, `damper`, `drier`, `level_freezing`, `level_cold`, `level_chilly`, `level_mild`, `level_warm`, `level_hot`, `detail_more`, `detail_less`, `detail_same`, `detail_none`, `note_air`, `note_feels`, `note_humidity`, `note_max` |
| Feels like | `feels_like`, `feels_deadly_cold`, `feels_very_cold`, `feels_cold`, `feels_chilly`, `feels_cool`, `feels_good`, `feels_warm`, `feels_hot`, `feels_very_hot`, `feels_deadly_hot`, `sun_adds`, `sky_takes`, `wind_takes`, `damp_adds`, `dry_takes`, `why_none`, `why_colder`, `why_warmer`, `why_station`, `step_air`, `step_sun`, `step_sky`, `step_humidity`, `step_wind` |
| Values     | `day_0`, `day_1`, `day_2`, `last_0`, `last_1`, `last_2`, `humidity`, `dew`, `field_` plus the name of a value, such as `field_max`, `now` |
| Bar        | `alert_title`, `alert_msg`, `alert_title_cold`, `alert_msg_cold`, `alert_title_frost`, `alert_msg_frost` |

Values you can use inside a text: `{diff}`, `{temperature}`, `{humidity}`, `{dew}`, `{max}`, `{shade}`, `{weekday}` for the day before yesterday, and `{n}` for the degrees in the texts that add, take or compare.
