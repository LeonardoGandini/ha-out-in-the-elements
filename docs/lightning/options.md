# Options and YAML examples

You don't need this page to use the card: everything here is also in the visual editor. It's for people who prefer YAML.

[Back to the card](README.md)

## Sensors

You need the first two. When you add the card it tries to find them all for you.

| Option            | Sensor                              | Name in the Ecowitt integration |
| ----------------- | ----------------------------------- | ------------------------------- |
| `strikes_entity`  | Number of strikes                   | Lightning strikes               |
| `distance_entity` | Distance of the last strike         | Lightning strike distance       |
| `time_entity`     | Time of the last strike, optional   | Last Lightning strike           |

The number of strikes can start again every day, as Ecowitt does, or go on forever.

## Examples

```yaml
type: custom:mai-ha-lightning-card
strikes_entity: sensor.gw2000a_lightning_strikes
distance_entity: sensor.gw2000a_lightning_strike_distance
time_entity: sensor.gw2000a_last_lightning_strike
```

With the bar on top, only when a storm is within 20 km:

```yaml
type: custom:mai-ha-lightning-card
strikes_entity: sensor.gw2000a_lightning_strikes
distance_entity: sensor.gw2000a_lightning_strike_distance
alert: true
alert_from: near
```

Only the hanging bolts, in the flat look, and nothing at all on quiet days:

```yaml
type: custom:mai-ha-lightning-card
strikes_entity: sensor.gw2000a_lightning_strikes
distance_entity: sensor.gw2000a_lightning_strike_distance
look: flat
layout: bolts
quiet: hidden
```

Italian, with your own words and less movement for a tablet on the wall:

```yaml
type: custom:mai-ha-lightning-card
strikes_entity: sensor.gw2000a_lightning_strikes
distance_entity: sensor.gw2000a_lightning_strike_distance
language: it
motion: calm
texts:
  storm_close: "Tutti dentro!"
  quiet: "Tutto tranquillo"
```

## Options

| Option         | Values                              | Default                       | Description |
| -------------- | ----------------------------------- | ----------------------------- | ----------- |
| `name`         | text                                | location name                 | Title. `""` takes the whole line away, time included |
| `look`         | `soft`, `flat`, `line`, `stripes`   | `soft`                        | How the storm is drawn. `line` takes the colors of your theme |
| `layout`       | `both`, `horizon`, `bolts`          | `both`                        | Landscape with the hanging bolts under it, or one of the two |
| `light`        | `sun`, `day`, `sunset`, `night`     | `sun`                         | `sun` follows the sun at your home |
| `quiet`        | `card`, `row`, `hidden`             | `card`                        | When there is no storm: the whole card with the last months, one line, or nothing |
| `fields`       | list, see below                     | `[last30, today, closest]`    | Values during a storm. `[]` hides them |
| `quiet_fields` | list, see below                     | `[year, peak_day, year_closest]` | Values on quiet days |
| `alert`        | boolean                             | `false`                       | Bar on top of the card |
| `alert_from`   | `any`, `near`, `close`              | `any`                         | Show the bar with every storm, from 20 km or from 10 km |
| `motion`       | `full`, `calm`, `still`             | `full`                        | `calm` has no flicker and less work for a wall tablet, `still` is a picture |
| `units`        | `auto`, `km`, `mi`                  | `auto`                        | `auto` uses the unit of your sensor |
| `weather_entity` | a weather service                   |                               | Your weather service, for the [forecast on the back](../forecast/how-it-works.md#on-the-back-of-the-other-cards) of the card |
| `forecast`     | boolean                             | `true`                        | The last line about what comes next. A tap turns the card to the next days |
| `forecast_days` | 2 to 16                             | `7`                           | Days on the back, with today. Your service may know fewer |
| `calm_elements` | `none`, `lines`, `paper` | `none` | A calmer look for many cards on one page: thin lines, or flat pale shapes. It replaces the other looks, and nothing moves |
| `forecast_color` | `none`, `icons`, `warm`, `temperature` | `none` | Colors in the forecast on the back, when `calm_elements` is on. `icons` colors the weather icons. `warm` adds orange for the highs and blue for the lows, `temperature` colors the lines by how warm it is. Wind, rain, sun and moon take the color of their card |
| `touch_values` | boolean | `true` | Values on the timeline: move the mouse over it, press with a finger and slide, or use the arrow keys |
| `language`     | `auto`, or a [language](../../translations) such as `it` | `auto`                        | `auto` follows Home Assistant. 12 or 24 hours come from your Home Assistant profile |
| `show_header`  | boolean                             | `true`                        | `false` hides title and time, same as an empty title |
| `texts`        | object                              |                               | See below |

`fields` and `quiet_fields` can hold:

| Value          | Shows |
| -------------- | ----- |
| `last30`       | Strikes in the last 30 minutes |
| `today`        | Strikes today |
| `closest`      | Closest strike today |
| `thunder`      | Seconds between flash and thunder |
| `speed`        | Speed of the storm, an estimate |
| `arrival`      | When it could be here, an estimate |
| `last`         | Time of the last strike |
| `year`         | Strikes in the last 12 months |
| `days`         | Days with lightning in the last 12 months |
| `peak_day`     | Day with the most strikes |
| `year_closest` | Closest strike in the last 12 months |

### `texts`

Leave a text out to keep the default in the chosen language. The visual editor lists all of them with their default.

| Group     | Keys |
| --------- | ---- |
| Headline  | `storm_close`, `storm_coming`, `storm_leaving`, `storm_area`, `storm_over`, `quiet`, `offline`, `line_quiet` |
| Detail    | `detail_count`, `detail_thunder`, `detail_far`, `detail_last_today`, `detail_last`, `detail_none`, `detail_offline`, `now_ago`, `now_just`, `now_storm`, `now_today`, `now_quiet`, `strikes_one`, `strikes_many`, `drift_in`, `drift_out` |
| Values    | `field_` plus the name of a value, such as `field_today`, and `thunder_far` |
| Chart     | `chart_90`, `chart_hours`, `chart_days`, `period_30`, `period_90`, `period_365`, `axis_60`, `axis_30`, `axis_now`, `axis_today` |
| Bar       | `alert_far`, `alert_near`, `alert_close`, `alert_clear`, `alert_arrival`, `alert_wait`, `alert_clear_msg` |

Values you can use inside a text: `{distance}`, `{thunder}`, `{last30}`, `{today}`, `{closest}`, `{speed}`, `{arrival}`, `{wait}`, `{last}`, `{min}`, `{date}`, `{days}`, `{period}`, `{time}`, `{name}`. In `strikes_one` and `strikes_many` the number is `{n}`, in `chart_hours` it is `{hours}`.
