# How it works

[Back to the card](README.md)

## Where the forecast comes from

- **Your weather service:** the card reads the forecast that Home Assistant already has. It doesn't go online by itself and needs no key.
- **Always the latest:** Home Assistant sends a new forecast as soon as the service has one. Ten cards with the same service ask only once.
- **Days and hours:** most services have both. Some know the hours of the next two days only: the days after that show their values instead of a curve. A service with hours only works too, the card adds them up.
- **What's missing stays out:** not every service sends gusts, clouds or the chance of rain. The card then takes the next best thing, such as the wind for the gusts, or the word "Partly cloudy" for the clouds.

## What the words mean

- **Rain:** a day counts as wet from 1 mm on, unless the chance is below 30%. If the service sends only a chance, it counts from 50%. The title is about the next rain: "Rain until 19:00", "Rain from 16:00", or the first wet day.
- **Warmer or colder:** the highest temperature of tomorrow against today. A difference below 0.75° is "About the same", from 5° on it's "Much warmer" or "Much colder".
- **Wind:** the strongest gusts count. From 50 km/h it's "Strong wind", from 75 it's "Stormy", and "Calm days ahead" means less than 35. Without gusts the wind counts, from 39, 62 and 25 km/h.
- **Sun:** the hours of sun are an estimate, from sunrise to sunset less the clouds of the forecast. The thin line is a day without clouds, the yellow is what probably gets through.
- **Clear nights:** the percentage tells how much of the sky is free of clouds while it's dark. The moon has its real phase, and the small arrow marks the time it rises.
- **Storms:** the days with thunder in the forecast, with their hours if the service knows them.
- **Plants:** frost in the next three days comes first. "Frost possible" starts at 2°, because the ground gets colder than the air. With 5 mm of rain or more, today or tomorrow, you can leave the watering can where it is.

## On the back of the other cards

- **Which cards:** Sun, Moon, Temperature, Wind, Rain, Lightning and Plants. A new card finds your weather service by itself. In a card you already have, choose it in the settings, under **Forecast**.
- **The other side** is this card, about the same thing as the front, with the same language, units, look and height. A very low card grows while it's turned.
- **It opens on the day of the headline.** After "Rain on Sunday" you see the hours of Sunday.
- **Back to now:** tap the line again or press Escape. After three minutes without a touch the card turns back by itself.
- **The rest of today** shows on two fronts, too. On the temperature card the line of today goes on as dots. On the sun card a paler area is the light you can expect.
- **You don't want it?** Turn off the last line in the same place, or leave the weather service empty.

If your device asks for reduced motion, the card changes sides without turning.

A forecast is not a warning. For storms, frost and strong wind, listen to your national weather service.
