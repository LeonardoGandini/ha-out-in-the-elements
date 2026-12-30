# Options and YAML examples

You don't need this page to use the card: everything here is also in the visual editor. It's for people who prefer YAML.

[Back to the card](README.md)

## Sensors

None of them is a must: what's missing is left out, and the others take its room. Sun, moon and most events need no sensor at all, only the location of your Home Assistant. When you add the card it tries to find them all for you.

| Option             | Sensor                                                 | Name in the Ecowitt integration |
| ------------------ | ------------------------------------------------------ | ------------------------------- |
| `temp_entity`      | Temperature of the air                                 | Outdoor Temperature             |
| `humidity_entity`  | Humidity                                               | Humidity                        |
| `globe_entity`     | Black globe temperature (BGT), for what it feels like  | Black Globe Temperature         |
| `feels_entity`     | The "feels like" of your station, optional             | Feels Like Temperature          |
| `wind_entity`      | Wind speed                                             | Wind Speed                      |
| `gust_entity`      | Gusts                                                  | Wind Gust                       |
| `direction_entity` | Wind direction, in degrees                             | Wind Direction                  |
| `rate_entity`      | Intensity of the rain                                  | Rain Rate                       |
| `daily_entity`     | Rain of today                                          | Daily Rain                      |
| `weekly_entity`    | Rain of this week                                      | Weekly Rain                     |
| `monthly_entity`   | Rain of this month                                     | Monthly Rain                    |
| `strikes_entity`   | Number of lightning strikes                            | Lightning strikes               |
| `distance_entity`  | Distance of the last strike                            | Lightning strike distance       |
| `time_entity`      | Time of the last strike, optional                      | Last Lightning strike           |
| `uv_entity`        | UV index                                               | UV Index                        |
| `weather_entity`   | Your weather service, for the clouds and the next days |                                 |
| `aurora_entity`    | Northern lights, see [the moon card](../lunar/options.md#northern-lights-sensor) | |
| `iss_entity`       | Space station passes, see [the moon card](../lunar/options.md#space-station-sensor) | |

What it feels like needs temperature and humidity, or the value of your station. The black globe adds the sun.

## Examples

The whole station, in a view of its own that fills the screen:

```yaml
title: Weather
path: weather
type: panel
cards:
  - type: custom:mai-ha-landscape-card
    temp_entity: sensor.YOUR_OUTDOOR_TEMPERATURE
    humidity_entity: sensor.YOUR_OUTDOOR_HUMIDITY
    globe_entity: sensor.YOUR_BLACK_GLOBE_TEMPERATURE
    wind_entity: sensor.YOUR_WIND_SPEED
    gust_entity: sensor.YOUR_WIND_GUST
    direction_entity: sensor.YOUR_WIND_DIRECTION
    rate_entity: sensor.YOUR_RAIN_RATE
    daily_entity: sensor.YOUR_DAILY_RAIN
    weekly_entity: sensor.YOUR_WEEKLY_RAIN
    monthly_entity: sensor.YOUR_MONTHLY_RAIN
    strikes_entity: sensor.YOUR_LIGHTNING_STRIKES
    distance_entity: sensor.YOUR_LIGHTNING_STRIKE_DISTANCE
    uv_entity: sensor.YOUR_UV_INDEX
    weather_entity: weather.YOUR_WEATHER_SERVICE
    plants:
      - sensor.YOUR_BASIL_SOIL_MOISTURE
      - entity: sensor.YOUR_SOIL_MOISTURE_2
        name: Cactus
        dry_below: 8
```

More moon, trees in the wind, and somebody dressed for it:

```yaml
type: custom:mai-ha-landscape-card
temp_entity: sensor.YOUR_OUTDOOR_TEMPERATURE
humidity_entity: sensor.YOUR_OUTDOOR_HUMIDITY
wind_entity: sensor.YOUR_WIND_SPEED
weather_entity: weather.YOUR_WEATHER_SERVICE
moon: giant
wind: trees
feels_like: person
```

Only sky and temperature, and events as one line of text:

```yaml
type: custom:mai-ha-landscape-card
temp_entity: sensor.YOUR_OUTDOOR_TEMPERATURE
weather_entity: weather.YOUR_WEATHER_SERVICE
parts: [sun, moon, temperature, forecast]
events: line
```

See an eclipse now, without waiting for the real one:

```yaml
type: custom:mai-ha-landscape-card
temp_entity: sensor.YOUR_OUTDOOR_TEMPERATURE
preview_event: lunar
```

## Options

| Option          | Values                                    | Default       | Description |
| --------------- | ----------------------------------------- | ------------- | ----------- |
| `moon`          | `small`, `big`, `giant`                   | `big`         | How much room the moon takes at night. `giant` adds the phases of the month in a ring around it |
| `events`        | `full`, `join`, `line`                    | `full`        | What an event in the sky does, see [below](#events) |
| `wind`          | `lines`, `stream`, `trees`, `rose`        | `lines`       | Lines in the air, a stream of fine threads over the hills, trees that bend, or a big wind rose |
| `feels_like`    | `globe`, `layer`, `person`, `steps`       | `globe`       | A black globe on the hill, a layer between air and perceived temperature, somebody dressed for it, or what sun, wind and humidity add and take |
| `parts`         | list, see [below](#parts)                 | all           | What the picture shows |
| `plants`        | list, up to 6                             | `[]`          | Your plants, see [below](#plants) |
| `feels_source`  | `sun`, `shade`, `station`                 | `sun`         | What it feels like: in the sun with the black globe, in the shade, or as your station says |
| `globe_size`    | millimeters                               | `60`          | Diameter of your black globe. Ecowitt's has 60 mm, the classic one 150 mm |
| `name`          | text                                      | location name | Another name for the place |
| `show_header`   | boolean                                   | `true`        | `false` hides place and time |
| `height`        | `auto`, or pixels from 200                | `auto`        | `auto` fills the screen at the top of a view. Everywhere else the card is as high as it needs to be |
| `motion`        | `full`, `calm`, `still`                   | `full`        | `calm` moves less, `still` is a picture |
| `units`         | `auto`, `C`, `F`                          | `auto`        | Temperature. `auto` uses the unit of your sensor |
| `wind_units`    | `auto`, `km/h`, `m/s`, `mph`, `kn`, `bft` | `auto`        | Wind. `bft` is Beaufort. Rain and distances follow your sensors |
| `language`      | `auto`, or a [language](../../translations) such as `it` | `auto` | `auto` follows Home Assistant. 12 or 24 hours come from your Home Assistant profile |
| `preview_event` | `none`, `solar`, `lunar`, `aurora`, `iss`, `super`, `pair`, `meteor`, `shine` | `none` | Show the next event of this kind as if it were now |
| `texts`         | object                                    |               | See [below](#texts) |

### `parts`

Leave one out and the picture does without it, even if there is a sensor.

| Part          | Shows |
| ------------- | ----- |
| `sun`         | The sun on its path, sunrise and sunset, UV |
| `moon`        | The moon and all sky events |
| `temperature` | Today, yesterday and the day before |
| `feels_like`  | What it feels like, and why |
| `wind`        | Speed, gusts, direction and the wind rose |
| `rain`        | Now, today, this week and this month |
| `lightning`   | The strikes. On a day without any there is nothing to see |
| `plants`      | How thirsty your plants are |
| `forecast`    | The rest of today and the coming days |

### `plants`

Each one can be just a soil moisture sensor, or a sensor with the options of [the plants card](../plant/options.md#plants): `name`, `plant`, `color`, `place`, `pot_color`, `dry_below`, `thriving_above` and `too_wet_above`. Here everybody stands on the shore, without shelves and cords.

In the settings every plant has a line of its own: open it to change it, move it with the arrows, or take it out with the bin. A new card starts with the soil moisture sensors that it finds, up to 6. To hide all plants at once, take them out of `parts` (**What to show**).

With up to four plants there is room next to them for the next days, the moon and the length of the day. Take `forecast`, `moon` or `sun` out of `parts`, and it leaves the ground, too.

### `events`

| Value  | What happens |
| ------ | ------------ |
| `full` | The event takes over the whole scene. The weather moves to the edge, in short |
| `join` | It joins in at its true place in the sky, everything else stays |
| `line` | One line of text |

| Event            | When |
| ---------------- | ---- |
| `solar`, `lunar` | Eclipses: from an hour before to ten minutes after |
| `super`          | Supermoon: from half an hour before it rises, for about four hours. Then it's one line until it sets |
| `aurora`         | Northern lights: as soon as they can reach your home, and it's dark |
| `iss`            | Space station: from five minutes before a pass until it's gone |
| `pair`           | Two planets less than 1° apart: as long as you can see them |
| `meteor`         | Meteor showers: in the best hours of the night |
| `shine`          | Earthshine on a thin crescent: after sunset or before sunrise |

If two come together, the rarest wins. Under thick clouds or in the rain all but the eclipses stay one line. In the days before, a line tells you what comes next.

### `texts`

Leave a text out to keep the default in the chosen language. The visual editor lists all of them with their default.

| Group      | Keys |
| ---------- | ---- |
| Weather    | `same`, `warmer`, `colder`, `warmer_by`, `colder_by`, `than_yesterday`, `today_span`, `tip_at`, `tip_felt`, `tip_yesterday`, `tip_forecast`, `own_station`, `rain_none`, `rain_now`, `rain_right`, `rate_now`, `rain_total`, `rain_week`, `rain_week_long`, `rain_month`, `away`, `strikes_one`, `strikes_many` |
| Sun, moon  | `sun_sets`, `sun_uv`, `moon_lit`, `lit_rises`, `lit_sets`, `today`, `tomorrow`, `today_at`, `tomorrow_at`, `now_until`, `in_days`, `visible`, `rises_at`, `gone`, `high`, `where`, `look` |
| Sky events | `starts`, `copper`, `light_back`, `over`, `sets`, `from`, `until`, `best_from`, `calm`, `storm`, `no_glasses`, `glasses`, `lie_back`, `moon_wide`, `binoculars`, `note_shadow`, `note_smallest`, `an_hour`, `of_nine`, `above` |

Values you can use inside a text are those already in its default.

The names of the events, the winds and what it feels like come from the other cards. Their keys work here, too: see [moon](../lunar/options.md#texts), [wind](../wind/options.md#texts) and [temperature](../temperature/options.md#texts).
