# Options and YAML examples

You don't need this page to use the card: everything here is also in the visual editor. It's for people who prefer YAML.

[Back to the card](README.md)

## Examples

```yaml
type: custom:mai-ha-forecast-card
weather_entity: weather.YOUR_WEATHER_SERVICE
```

Ten days, one under the other:

```yaml
type: custom:mai-ha-forecast-card
weather_entity: weather.YOUR_WEATHER_SERVICE
look: rows
days: 10
```

Only the wind, in knots, without the hours:

```yaml
type: custom:mai-ha-forecast-card
weather_entity: weather.YOUR_WEATHER_SERVICE
focus: wind
wind_units: kn
hours: false
```

One card per city, with the name in big, a flag and no clock:

```yaml
type: custom:mai-ha-forecast-card
weather_entity: weather.YOUR_OTHER_CITY
name: Milano
title_size: large
show_clock: false
flag: it
```

On the back of another card, here the rain card with five days:

```yaml
type: custom:mai-ha-rain-card
rate_entity: sensor.YOUR_RAIN_RATE
daily_entity: sensor.YOUR_DAILY_RAIN
weather_entity: weather.YOUR_WEATHER_SERVICE
forecast_days: 5
```

## Options

| Option           | Values                                     | Default       | Description |
| ---------------- | ------------------------------------------ | ------------- | ----------- |
| `weather_entity` | a weather service                          |               | Where the forecast comes from. A new card starts with the first one it finds |
| `name`           | text                                       | location name | Title. `""` takes the whole line away, time included |
| `title_size`     | `small`, `medium`, `large`                 | `small`       | How big the title is. Useful with one card per city |
| `show_clock`     | boolean                                    | `true`        | `false` hides the time next to the title |
| `flag`           | two letters of a country, such as `it` or `jp`, or `gb-sct`, `gb-eng`, `gb-wls` | `none` | A [country flag](flags.md) next to the title. For Norway, write `"no"` in quotes |
| `flag_color`     | `full`, `soft`, `card`                     | `full`        | `soft` is paler. `card` draws the flag in the color of the card, and some flags then look the same |
| `flag_shape`     | `rectangle`, `round`                       | `rectangle`   | `round` cuts off the edges of the flag |
| `flag_side`      | `before`, `after`                          | `before`      | Before or after the title |
| `focus`          | `all`, `temperature`, `wind`, `rain`, `sun`, `moon`, `lightning`, `plants` | `all` | What the card is about. `moon` is about clear nights, `lightning` about storms, `plants` about rain and frost |
| `look`           | `landscape`, `rows`, `plain`               | `landscape`   | The days next to each other, or one under the other. `plain` takes the colors of your theme |
| `days`           | 2 to 16                                    | `7`           | Days to show, with today. Your service may know fewer |
| `hours`          | boolean                                    | `true`        | The chosen day at the bottom, hour by hour |
| `show_current`   | boolean                                    | `true`        | The current weather at the top, in big. It shows when `focus` is `all` or `temperature` |
| `motion`         | `full`, `calm`, `still`                    | `full`        | `calm` moves less, `still` is a picture |
| `units`          | `auto`, `C`, `F`                           | `auto`        | Temperature. `auto` uses the unit of your weather service |
| `wind_units`     | `auto`, `km/h`, `m/s`, `mph`, `kn`, `bft`  | `auto`        | Wind. `bft` is Beaufort |
| `rain_units`     | `auto`, `mm`, `in`                         | `auto`        | Rain |
| `calm_elements` | `none`, `lines`, `paper` | `none` | A calmer look for many cards on one page: thin lines, or flat pale shapes. It replaces the other looks, and nothing moves |
| `forecast_color` | `none`, `icons`, `warm`, `temperature` | `none` | Colors in the forecast, when `calm_elements` is on. `icons` colors the weather icons. `warm` adds orange for the highs and blue for the lows, `temperature` colors the lines by how warm it is. Wind, rain, sun and moon take the color of their card |
| `language`       | `auto`, or a [language](../../translations) such as `it` | `auto` | `auto` follows Home Assistant. 12 or 24 hours come from your Home Assistant profile |
| `show_header`    | boolean                                    | `true`        | `false` hides title and time, same as an empty title |
| `texts`          | object                                     |               | See below |

The other cards have four options for the forecast: `weather_entity`, `forecast` (`false` hides the last line), `forecast_days` and `forecast_color`.

### `texts`

Leave a text out to keep the default in the chosen language. The visual editor lists the ones that your card uses.

| Group         | Keys |
| ------------- | ---- |
| Rain and snow | `rain_from`, `rain_until`, `rain_day`, `snow_from`, `snow_until`, `snow_day`, `dry`, `dry_days`, `dry_until`, `rain_total`, `rain_most`, `rain_chance` |
| Temperature   | `much_warmer`, `warmer`, `same`, `colder`, `much_colder`, `up_to`, `diff_more`, `diff_less`, `diff_same`, `warmest`, `coldest`, `all_more`, `all_less`, `all_same` |
| Wind          | `wind_storm`, `wind_strong`, `wind_most`, `wind_calm`, `gusts`, `winds` |
| Sun           | `sun_day`, `sun_some`, `sun_none`, `sun_most`, `sun_no`, `line_sun`, `uv_up` |
| Nights        | `night_clear`, `night_some`, `night_cloudy`, `night_best`, `night_first`, `nights` |
| Storms        | `storm_day`, `storm_time`, `storm_none`, `storm_days` |
| Plants        | `frost_day`, `frost_maybe`, `frost_low`, `water_none`, `water_rain` |
| Values        | `field_` plus the name of a value, such as `field_gust` |
| Short words   | `today`, `tomorrow`, `tonight`, `on`, `sun_hours`, `wait`, `none` |

Values you can use inside a text: `{when}` ("tomorrow", "on Sunday"), `{day}`, `{time}`, `{from}` and `{to}`, `{v}` for the number with its unit, `{diff}` for the difference in degrees and `{n}` for the number of days or hours.

`next`, `back`, `line_temperature` and `line_water` belong to the last line of the other cards. They come from the [translations](../../translations) and can't be changed in a card.
