# How it works

[Back to the card](README.md)

- **Distance, not direction:** the sensor knows how far a strike was, not where. That's why the landscape goes from now to an hour ago, and never shows a map.
- **Landscape:** the last strike stays lit, a bit weaker as time goes by. Older ones leave a mark: red within 10 km, amber within 20 km, pale beyond.
- **Hanging bolts:** one bolt for every few minutes, as long as the closest strike in it. The longer the bolt, the closer the storm. During a storm it shows the last hour and a half, after it the whole storm.
- **Several strikes at once:** the station sends a report now and then, with the number of strikes and the distance of the last one. Strikes that arrive together get the same distance.
- **Coming or leaving:** a line through the distances of the last 40 minutes. Speed and arrival time are estimates, and the card says nothing when the strikes are too few or too scattered.
- **Thunder:** sound needs about 3 seconds per kilometer. Beyond some 16 km you normally don't hear it.
- **Bar on top:** neutral at first, amber within 20 km, red for 30 minutes after a strike within 10 km, then green when nothing strikes within 20 km. It follows a common safety rule: go inside when the storm is within 10 km, and wait 30 minutes after the last close strike.
- **After the storm:** the clouds leave between 25 and 50 minutes after the last strike. The storm stays on the card for 3 hours, then the last months take its place.
- **History:** the last day comes from the history of your two sensors, the last 12 months from the long-term statistics. A new sensor starts with 30 days and grows to a year.
- **Closest strike of a past day:** the distance sensor keeps its value until the next strike, so the statistics of a day can still hold the storm before. The card sorts that out hour by hour. When a storm lasted less than an hour it isn't always possible, and the real closest strike can be a few kilometers nearer.
- **When the sensor is off:** the card says "No data" instead of "No lightning", and doesn't hide.

The card moves only while it's on screen and there is a storm. It stays still if your device asks for reduced motion, and never flashes more than three times in a second.
