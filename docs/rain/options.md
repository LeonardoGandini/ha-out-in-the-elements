# Options and YAML examples

You don't need this page to use the card: everything here is also in the visual editor. It's for people who prefer YAML.

[Back to the card](README.md)

## Sensors

You need at least the first or the second. When you add the card it tries to find them all for you. With two gauges on the same station, a classic one and a piezo, it takes the one that measured more: pick a sensor of the other one in the card picker to have that instead.

| Option           | Sensor                                    | Name in the Ecowitt integration |
| ---------------- | ----------------------------------------- | ------------------------------- |
| `rate_entity`    | Intensity, in mm/h or in/h                | Rain Rate                       |
| `daily_entity`   | Rain of today                             | Daily Rain                      |
| `hourly_entity`  | Last hour                                 | Hourly Rain                     |
| `h24_entity`     | Last 24 hours                             | 24h Rain                        |
| `event_entity`   | This rain event                           | Event Rain                      |
| `weekly_entity`  | This week                                 | Weekly Rain                     |
| `monthly_entity` | This month                                | Monthly Rain                    |
| `yearly_entity`  | This year                                 | Yearly Rain                     |
| `total_entity`   | Total                                     | Total Rain                      |
| `state_entity`   | A binary sensor that is on while it rains | Rain State Piezo                |

When a sensor is missing, the card works out the last hour, 24 hours, week and month from the history if it can.

## Examples

```yaml
type: custom:mai-ha-rain-card
rate_entity: sensor.gw2000a_rain_rate_piezo
daily_entity: sensor.gw2000a_daily_rain_piezo
weekly_entity: sensor.gw2000a_weekly_rain_piezo
monthly_entity: sensor.gw2000a_monthly_rain_piezo
yearly_entity: sensor.gw2000a_yearly_rain_piezo
```

Only the layers you care about, and a red bar from 10 mm/h:

```yaml
type: custom:mai-ha-rain-card
rate_entity: sensor.gw2000a_rain_rate_piezo
daily_entity: sensor.gw2000a_daily_rain_piezo
rows: [today, h24, month]
alert_from: 10
alert_color: red
```

The chart of the last hours, on wet ground:

```yaml
type: custom:mai-ha-rain-card
rate_entity: sensor.gw2000a_rain_rate_piezo
daily_entity: sensor.gw2000a_daily_rain_piezo
layout: horizon
reflection: true
```

Italian, with your own words and less movement for a tablet on the wall:

```yaml
type: custom:mai-ha-rain-card
rate_entity: sensor.gw2000a_rain_rate_piezo
daily_entity: sensor.gw2000a_daily_rain_piezo
language: it
motion: calm
texts:
  rain_burst: "Diluvio!"
  dry_for: "Non piove da {time}"
```

## Looks

| Look       | `layout`  | `rain_style` | Also               |
| ---------- | --------- | ------------ | ------------------ |
| Splash     | `layers`  | `drops`      |                    |
| Window     | `layers`  | `dots`       |                    |
| Lines      | `layers`  | `lines`      |                    |
| Strings    | `both`    | `drops`      |                    |
| Drips      | `both`    | `drip`       |                    |
| Halftone   | `horizon` | `dots`       |                    |
| Wet ground | `horizon` | `drops`      | `reflection: true` |

Any other mix works too.

## Options

| Option        | Values                             | Default               | Description |
| ------------- | ---------------------------------- | --------------------- | ----------- |
| `name`        | text                               | location name         | Title. `""` takes the whole line away, time included |
| `layout`      | `layers`, `both`, `horizon`        | `layers`              | Totals as layers of water, the same with a chart of the last hours on top, or the chart alone |
| `rain_style`  | `drops`, `drip`, `dots`, `lines`   | `drops`               | How the rain looks |
| `rows`        | list, see below                    | see below             | The layers, from top to bottom. For `layers` and `both` |
| `fields`      | list, see below                    | `[hour, today, h24]`  | Values under the horizon. `[]` hides them. For `horizon` |
| `days`        | boolean                            | `true`                | The last 30 days, one drop per day. For `horizon` |
| `totals`      | boolean                            | `true`                | Week, month and year at the bottom. For `horizon` |
| `reflection`  | boolean                            | `false`               | Wet ground that reflects. For `horizon` |
| `window`      | `auto`, `3`, `12`, `24`, `72`, `192` | `auto`              | Hours in the chart. `auto` follows the rain. For `both` and `horizon` |
| `motion`      | `full`, `calm`, `still`            | `full`                | `calm` has fewer drops and less work for a wall tablet, `still` is a picture |
| `alert`       | boolean                            | `true`                | Warning bar on top of the card when the rain is intense |
| `alert_from`  | 0 to 100                           | `30`                  | Show the bar from this intensity, in mm/h |
| `alert_color` | `level`, `red`, or any CSS color   | `level`               | `level` follows the intensity: yellow, orange, red |
| `units`       | `auto`, `mm`, `in`                 | `auto`                | `auto` uses the unit of your sensors |
| `weather_entity` | a weather service                  |                       | Your weather service, for the [forecast on the back](../forecast/how-it-works.md#on-the-back-of-the-other-cards) of the card |
| `forecast`    | boolean                            | `true`                | The last line about what comes next. A tap turns the card to the next days |
| `forecast_days` | 2 to 16                            | `7`                   | Days on the back, with today. Your service may know fewer |
| `calm_elements` | `none`, `lines`, `paper` | `none` | A calmer look for many cards on one page: thin lines, or flat pale shapes. It replaces the other looks, and nothing moves |
| `forecast_color` | `none`, `icons`, `warm`, `temperature` | `none` | Colors in the forecast on the back, when `calm_elements` is on. `icons` colors the weather icons. `warm` adds orange for the highs and blue for the lows, `temperature` colors the lines by how warm it is. Wind, rain, sun and moon take the color of their card |
| `touch_values` | boolean | `true` | Values on the timeline: move the mouse over it, press with a finger and slide, or use the arrow keys |
| `language`    | `auto`, or a [language](../../translations) such as `it` | `auto`                | `auto` follows Home Assistant. 12 or 24 hours come from your Home Assistant profile |
| `show_header` | boolean                            | `true`                | `false` hides title and time, same as an empty title |
| `texts`       | object                             |                       | See below |

`rows` can hold `hour`, `today`, `h24`, `event`, `week`, `month`, `year` and `total`, in any order. The default is `[hour, today, week, month, year]` for `layers` and `[week, month, year]` for `both`, where the chart is the first layer. A layer without rain stays out, except the year.

`fields` can hold the same values, plus `rate` and `peak`.

### `texts`

Leave a text out to keep the default in the chosen language. The visual editor lists all of them with their default.

| Group     | Keys |
| --------- | ---- |
| Headline  | `rain_drizzle`, `rain_light`, `rain_moderate`, `rain_heavy`, `rain_very_heavy`, `rain_burst`, `rain_stopped`, `dry_for`, `dry_unknown` |
| Detail    | `detail_since`, `detail_today`, `detail_hour`, `detail_stopped`, `detail_last`, `detail_last_today`, `detail_last_day`, `detail_none`, `now_peak`, `now_today` |
| Values    | `field_` plus the name of a value, such as `field_today`, `field_last_event`, and `short_days` and `short_hours` for a length of time |
| Chart     | `days_title`, `days_wet`, `axis_now`, `axis_today` |
| Warning   | `alert_title`, `alert_heavy`, `alert_very_heavy`, `alert_burst`, and the same three with `_msg` for the text on the right |

Values you can use inside a text: `{rate}`, `{hour}`, `{today}`, `{h24}`, `{event}`, `{week}`, `{total}`, `{peak}`, `{peak_time}`, `{start}`, `{end}`, `{date}`, `{month}`, `{year}`, `{time}`, `{name}`. In `dry_for`, `{time}` is how long it has been dry. In `days_wet`, `{days}` is the number of days with rain.
