# How it works

[Back to the card](README.md)

## Air

- **The answer in the title:** now against yesterday at the same time. Up to 0.8° is "Like yesterday", from 5° on it's "Much warmer" or "Much colder". For the humidity the limit is 4%.
- **Colors:** each color is always the same temperature, from purple in the frost to red in a heat wave. A cold day and a hot day never look alike.
- **Three days:** today, yesterday and the day before, from midnight to midnight. With the last 24 hours, each line starts at the same time of day as now.
- **The rest of today:** with a weather service the line of today goes on as dots, from its [forecast](../forecast/how-it-works.md). In the stripes the hours to come are paler.
- **Stripes:** one stripe for each day and each half hour. The thin ones are the humidity.
- **Humidity and dew point:** the humidity says how full the air is for its temperature. The dew point says how much water it really holds: from about 16° on, it feels sticky.
- **Frost warning:** it starts a few degrees above zero because the ground gets colder than the air at the height of your sensor.

## Feels like

- **Why it's another number:** a thermometer in the shade knows nothing about the sun on your skin or the wind on your face. You do.
- **The formula:** the apparent temperature of R. G. Steadman, in the version the Australian weather service uses. It starts from the air, adds the humidity and the sun, and takes away the wind.
- **Black globe:** a black ball takes in the heat of the sun, the ground and the walls, and the wind cools it. From its temperature, the air and the wind the card works out the radiant heat, with the formula of the ISO 7726 standard.
- **The sun on you:** you take in about half of what a black ball does, because skin and clothes reflect some of it and one side is always turned away. That half is an estimate.
- **Size of the globe:** the card expects a ball of 60 mm, like the one of the Ecowitt WN38. A small ball loses its heat to the wind faster than a big one. If yours is bigger, set the size in the options, or the sun counts too much.
- **On a clear night** the globe gets colder than the air, because it loses heat to the sky. The card calls that "Night sky".
- **Humidity in winter:** the steps can show a minus even at 90%. Cold air holds very little water, and dry air dries your skin and cools you.
- **Shade:** the same sum without the sun. This is also what you get without a black globe.
- **Words:** from "Dangerous cold" to "Dangerous heat", close to the classes of thermal stress used in Europe (UTCI).
- **WBGT:** from your station if it has one. If not, 70% wet bulb, 20% black globe and 10% air.
- **As my station says:** many stations use wind chill when it's cold and heat index when it's hot, and nothing in between. Neither knows about the sun.

## History

It comes from the 5-minute statistics of Home Assistant, plus every new value while you watch. A sensor without statistics works too: the card reads its history. A new sensor starts with today and grows to three days.

The warnings are general guidance, not medical advice. The card moves only while it's on screen, and stays still if your device asks for reduced motion.
