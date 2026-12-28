# How it works

[Back to the card](README.md)

- **Intensity:** drizzle under 0.5 mm/h, light up to 2, moderate up to 10, heavy up to 30, very heavy up to 60, and a cloudburst above. Except for the drizzle, these are the steps of the [University of Naples](https://www.meteo.unina.it/images/pdf/Lezione%20Fortelli.pdf). Other countries draw the lines elsewhere.
- **Layers:** the more rain, the thicker the layer, on a logarithmic scale. That's how an hour and a year fit in the same card.
- **Drops and waves:** their number, size and speed follow the intensity. Every drop that lands pushes the water down, and the wave runs to both sides. It's for effect only: the card doesn't count real drops.
- **After the rain:** the card stays wet for two hours, with a last drop now and then. After that it shows how long it has been dry.
- **Chart:** 3 hours in a sudden heavy rain, 24 hours normally, 8 days when it's dry, 30 days when it has been dry for longer. The rain hangs from the top, and the running total rises from the ground.
- **History:** the intensity of the last day comes from the history of your sensor. Days and weeks come from the long-term statistics, which Home Assistant keeps for the daily, weekly, monthly, yearly and total sensors of Ecowitt. A new sensor needs some days to fill the charts.
- **Rain event:** an Ecowitt gauge goes back to zero when the last 24 hours brought less than 2 mm, so one event can hold several showers.
- **Two gauges:** a piezo gauge feels every drop at once, a classic one waits until its little bucket tips. It's normal that they don't agree.
- **Warning bar:** it only knows what your own gauge measures. It's not an official warning.

The card moves only while it's on screen and there is water to move, and stays still if your device asks for reduced motion.
