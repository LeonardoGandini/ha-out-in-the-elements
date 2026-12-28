# How it works

[Back to the card](README.md)

- **Words:** the Beaufort scale, from the wind speed and not from the gusts.
- **Air:** the lines flow in the true direction, with north on top. Stronger wind means faster, longer lines and more of them, and gusts come in waves. In a calm nearly nothing moves.
- **Arrow on the rose:** it sits on the side the wind comes from and points the way it blows. The letters in the middle say the same: "SW, 235°" comes from the southwest.
- **Petals:** each one is one of 16 directions. A bigger petal means more time, and its colors how strong the wind was: up to 12, 29 and 50 km/h, and above. Still air doesn't count.
- **Trail:** the same hours in order. The oldest is inside, now is outside, so you see how the wind turned.
- **Chart:** the filled part is the wind, the veil above it the gusts, with the strongest one marked. The small arrows below show where it blew at that time.
- **Picking up or easing:** the last half hour against the two hours before.
- **Strongest gust today:** the highest of what your station says and what Home Assistant has seen.
- **Pressure:** the value alone says little, what counts is how it changes. The line shows the last 24 hours, the words what a change over 3 hours usually brings: a storm from 5 hPa down, more wind from 1.6 down, calmer weather from 1.6 up. A rule of thumb, not a forecast. Absolute or sea level makes no difference here.
- **Warning bar:** it starts at 62 km/h, where the Beaufort scale says "gale". From 89 km/h it warns of storm gusts. A drop of 6 hPa in 3 hours is rare, and often a sign of strong wind.
- **History:** from the 5-minute statistics of Home Assistant, plus every new value while you watch. The direction always comes from its history, so a week of it needs a recorder that keeps a week.

The card moves only while it's on screen, and stays still if your device asks for reduced motion.
