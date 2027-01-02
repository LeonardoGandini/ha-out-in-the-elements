# Options and YAML examples

You don't need this page to use the card: everything here is also in the visual editor. It's for people who prefer YAML.

[Back to the card](README.md)

## Sensors

You need the first one. When you add the card it tries to find them all for you.

| Option             | Sensor                              | Name in the Ecowitt integration |
| ------------------ | ----------------------------------- | ------------------------------- |
| `wind_entity`      | Wind speed                          | Wind Speed                      |
| `gust_entity`      | Gusts                               | Wind Gust                       |
| `direction_entity` | Direction, in degrees               | Wind Direction                  |
| `max_entity`       | Strongest gust of the day, optional | Max Daily Gust                  |
| `pressure_entity`  | Pressure, optional                  | Absolute Pressure               |

Without a direction there is no wind rose, and without a pressure no line at the bottom.

## Examples

```yaml
type: custom:mai-ha-wind-card
wind_entity: sensor.YOUR_WIND_SPEED
gust_entity: sensor.YOUR_WIND_GUST
direction_entity: sensor.YOUR_WIND_DIRECTION
pressure_entity: sensor.YOUR_ABSOLUTE_PRESSURE
```

The rose alone, with the trail of the last 12 hours, in Beaufort:

```yaml
type: custom:mai-ha-wind-card
wind_entity: sensor.YOUR_WIND_SPEED
gust_entity: sensor.YOUR_WIND_GUST
direction_entity: sensor.YOUR_WIND_DIRECTION
layout: rose
rose: trail
window: 12
units: bft
fields: []
```

In Italian, with the name of the wind and an earlier warning:

```yaml
type: custom:mai-ha-wind-card
wind_entity: sensor.YOUR_WIND_SPEED
gust_entity: sensor.YOUR_WIND_GUST
direction_entity: sensor.YOUR_WIND_DIRECTION
language: it
fields: [name, max, main]
alert_from: 45
texts:
  alert_msg: "{gust} adesso. Chiudi le tende!"
```

## Options

| Option        | Values                                     | Default                | Description |
| ------------- | ------------------------------------------ | ---------------------- | ----------- |
| `name`        | text                                       | location name          | Title. `""` takes the whole line away, time included |
| `rose`        | `petals`, `trail`                          | `petals`               | How often the wind came from each side, or how it turned, hour by hour |
| `window`      | `12`, `24`, `48`, `168`                    | `24`                   | Hours in the rose and in the chart. `168` is a week |
| `layout`      | `both`, `rose`, `chart`                    | `both`                 | Rose and chart, or one of the two |
| `look`        | `sky`, `plain`                             | `sky`                  | The sky of the hour, or the colors of your theme |
| `fields`      | list, see below                            | `[max, average, main]` | Values at the bottom. `[]` hides them |
| `alert`       | boolean                                    | `true`                 | Warning bar on top of the card |
| `alert_from`  | km/h                                       | `62`                   | The bar shows up from gusts this strong. Orange from 75, red from 89, purple from 118 |
| `drop_from`   | hPa                                        | `6`                    | It also shows up when the pressure drops by this much in 3 hours. Orange from 10 |
| `alert_color` | `level`, `red`, a color                    | `level`                | Color of the bar |
| `motion`      | `full`, `calm`, `still`                    | `full`                 | `calm` moves less, `still` is a picture |
| `units`       | `auto`, `km/h`, `m/s`, `mph`, `kn`, `bft`  | `auto`                 | `auto` uses the unit of your sensor. `bft` is Beaufort, with km/h in the chart |
| `weather_entity` | a weather service                          |                        | Your weather service, for the [forecast on the back](../forecast/how-it-works.md#on-the-back-of-the-other-cards) of the card |
| `forecast`    | boolean                                    | `true`                 | The last line about what comes next. A tap turns the card to the next days |
| `forecast_days` | 2 to 16                                    | `7`                    | Days on the back, with today. Your service may know fewer |
| `calm_elements` | `none`, `lines`, `paper` | `none` | A calmer look for many cards on one page: thin lines, or flat pale shapes. It replaces the other looks, and nothing moves |
| `forecast_color` | `none`, `icons`, `warm`, `temperature` | `none` | Colors in the forecast on the back, when `calm_elements` is on. `icons` colors the weather icons. `warm` adds orange for the highs and blue for the lows, `temperature` colors the lines by how warm it is. Wind, rain, sun and moon take the color of their card |
| `touch_values` | boolean | `true` | Values on the timeline: move the mouse over it, press with a finger and slide, or use the arrow keys |
| `language`    | `auto`, or a [language](../../translations) such as `it` | `auto`                 | `auto` follows Home Assistant. 12 or 24 hours come from your Home Assistant profile |
| `show_header` | boolean                                    | `true`                 | `false` hides title and time, same as an empty title |
| `texts`       | object                                     |                        | See below |

`fields` can hold:

| Value       | Shows |
| ----------- | ----- |
| `speed`     | Wind |
| `gust`      | Gusts |
| `max`       | Strongest gust today |
| `average`   | Average of the hours in the chart |
| `direction` | Direction now |
| `main`      | Where it mostly came from |
| `force`     | Beaufort |
| `name`      | Name of the wind, such as Scirocco |

### `texts`

Leave a text out to keep the default in the chosen language. The visual editor lists all of them with their default.

| Group  | Keys |
| ------ | ---- |
| Wind   | `force_0` to `force_12`, `detail`, `detail_up`, `detail_down`, `detail_calm`, `detail_none`, `gusts`, `n`, `ne`, `e`, `se`, `s`, `sw`, `w`, `nw` |
| Values | `field_` plus the name of a value, such as `field_max`, `letters`, `now`, `pressure`, `soon`, `soon_storm`, `soon_more`, `soon_less`, `soon_same` |
| Bar    | `alert_title`, `alert_msg`, `alert_title_storm`, `alert_msg_storm`, `alert_title_drop`, `alert_msg_drop` |

Values you can use inside a text: `{wind}`, `{gust}`, `{from}`, `{name}`, `{main}`, `{time}` for the hours in the chart, and `{change}` for how much the pressure moved. `letters` holds the four letters of the compass, with spaces in between.
