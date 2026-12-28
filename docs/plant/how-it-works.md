# How it works

[Back to the card](README.md)

- **States:** two limits make five states. With 20 and 60: almost gone below 10, thirsty below 20, doing fine below 40, happy below 60, thriving from there. With three states: thirsty, doing fine, thriving. A third limit, 90, is for too much water.
- **The right limits:** they depend on the plant, the soil and the sensor. A cactus is happy at 10%, a fern is not, and two sensors in the same pot can disagree. Look at the number right before you would water, and use that as the dry limit. 20, 60 and 90 are only a starting point.
- **Shared ground:** the dark soil is the moisture, higher under the plants that have more. Between two plants the line is only drawn: there is no sensor there.
- **Pots:** each pot gets darker from the bottom up to the moisture. When all plants are in pots, the ground becomes a shelf.
- **Driest plant:** the one that is furthest below, or closest to, its own limit. It isn't always the one with the lowest number.
- **Banner:** it follows the sensors, so it goes away by itself when the soil is wet again. It isn't a notification: for your phone, use an automation.
- **Last watering:** the last time the moisture went up by 8 points or more within three hours. The card looks for it in the history of the sensor (usually 10 days) and then in the hourly statistics (2 months), where the time can be off by an hour. No helpers and no buttons to press.
- **Rain counts too:** for a plant in the garden, a good shower is a watering. If small changes of the sensor count as watering, or real ones don't, change the 8 points.
- **No date yet:** the sensor is new, or it never went up enough in the last two months.
- **While you water:** a few drops fall on the plant, and it stands up again.
- **Too wet:** the leaves get limp and yellow, and there is water around the plant. With a dry plant on the same card you see both banners.
- **Sensors that don't answer:** the plant turns gray and shows a dash. It never sets off the banner.
- **Day and night:** the sky follows the sun of your Home Assistant.

The card moves very little, and stays still if your device asks for reduced motion.
