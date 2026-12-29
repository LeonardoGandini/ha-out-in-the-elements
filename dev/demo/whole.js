/* The whole weather station in one pretend Home Assistant, put together from the other samples. For the dashboards, the playground, the tests and the pictures. */
const WholeDemo = (() => {
  const MIN = 6e4, HOUR = 36e5, rate = (v) => Math.round((v / 100) ** 2 * 800) / 10;
  /* What the weather is made of, in the units of the sliders in the playground. rate is a share of a cloudburst, day counts the days since somebody watered the plants,
     iss the minutes until the space station comes, service what the weather service sends (null: no forecast). */
  const WEATHER = { date: "2026-07-10", hour: 14.5, season: "summer", cloud: 15, temp: 22, humid: 56, wind: 15, gust: 29, from: 215, pressure: 1010, trend: -0.5, yesterday: -3.5, before: 2, kind: "dry", rate: 20, minutes: 55, wet: "summer", storm: false, minute: 66, pass: 5, more: 2, day: 2, flood: false, globe: true, kp: 0, iss: false, service: "all" };
  /* Weather to show, and nights with something in the sky: only what is different from the summer afternoon above */
  const calm = (o) => ({ season: "frost", cloud: 6, temp: 1.5, humid: 82, wind: 9, gust: 17, from: 250, pressure: 1019, trend: 0.5, yesterday: 3, before: 4, wet: "winter", day: 4, ...o });
  const SCENES = {
    summer: {},
    heat: { date: "2026-08-12", hour: 16.5, season: "heatwave", cloud: 5, temp: 33.5, humid: 43, wind: 6, gust: 14, from: 150, pressure: 1003, yesterday: -2, before: -4.5, day: 8 },
    storm: { date: "2026-08-03", hour: 20.75, season: "storm", cloud: 95, temp: 18.5, humid: 88, wind: 38, gust: 71, from: 245, pressure: 988, trend: -6.5, yesterday: 4, before: 6, kind: "rain", rate: 57, minutes: 40, storm: true, day: 0 },
    winter: { date: "2026-12-27", hour: 14.25, season: "winter", cloud: 85, temp: 5, humid: 84, wind: 22, gust: 38, from: 235, pressure: 995, trend: -2, yesterday: 2.5, before: -1, kind: "rain", rate: 15, wet: "winter", day: 4 },
    frost: { date: "2027-01-19", hour: 22, season: "frost", cloud: 5, temp: -3.5, humid: 88, wind: 4, gust: 7, from: 40, pressure: 1021, trend: 1.5, yesterday: 4, before: 5.5, wet: "winter", day: 5 },
    lunar: calm({ date: "2029-12-20", hour: 22.7 }),
    solar: calm({ date: "2026-08-12", hour: 19.08, season: "summer", temp: 18, humid: 63, wind: 11, gust: 21, from: 240, pressure: 1014, trend: 0.2, yesterday: 2, before: -1, wet: "summer", day: 3 }),
    aurora: calm({ kp: 7.3, date: "2027-01-11", hour: 22.5, temp: -2, wind: 8, gust: 14, from: 340 }),
    iss: calm({ iss: -1.7, date: "2027-03-10", hour: 19.2, season: "winter", temp: 6, wind: 13, gust: 24, from: 260, cloud: 16, yesterday: -2, before: 1 }),
    super: calm({ date: "2027-01-22", hour: 17.75, temp: 3, wind: 6, gust: 11, from: 310, cloud: 14 }),
    pair: calm({ date: "2028-11-10", hour: 6.75, temp: 5, wind: 7, gust: 12, from: 180, cloud: 14 }),
    meteor: calm({ date: "2027-01-04", hour: 3.5, temp: -1, wind: 5, gust: 9, from: 20 }),
    shine: calm({ date: "2027-04-08", hour: 20.6, season: "winter", temp: 8, wind: 12, gust: 20, from: 200, cloud: 12, yesterday: -1, before: 1 }),
  }, EVENTS = Object.keys(SCENES).slice(5);
  const lib = () => customElements.get("mai-ha-wind-card").lib, dayOf = (w) => { const [y, m, d] = w.date.split("-").map(Number); return Date.UTC(y, m - 1, d); }, momentOf = (w, place) => Math.round((lib().dayStart(dayOf(w) + 12 * HOUR, StationDemo.PLACES[place].time_zone) + w.hour * HOUR) / MIN) * MIN;

  /* One sample for each card, all of the same moment */
  function makers(w, { place = "edinburgh", us = false, dark = false, language = "en", locale = { language, number_format: "language", time_format: us ? "12" : "24" }, plants = PlantDemo.CARDS[0].plants } = {}) {
    const config = StationDemo.PLACES[place], day = dayOf(w), at = momentOf(w, place), night = lib().sunAt(at, config.latitude, config.longitude).height < -0.8, cloud = w.cloud / 100, own = { at, language, locale, dark, config }, dressed = (d) => ({ now: d.now, hass: { ...d.hass, language, locale, themes: { darkMode: dark } } });
    return {
      station: () => StationDemo.make({ season: w.season, day, hour: w.hour, place, language, locale, imperial: us, dark, globe: w.globe, days: [0, w.yesterday, w.before, -2], temp: w.temp, humid: w.humid, wind: w.wind / 3.6, gust: Math.max(w.wind, w.gust) / 3.6, from: w.from, cloud, trend: w.trend, pressure: w.pressure }),
      solar: () => SolarDemo.make({ ...own, cloud }),
      lunar: () => LunarDemo.make({ ...own, cloud, kp: w.kp, pass: w.iss === true ? 10 : w.iss || null }),
      rain: () => dressed(RainDemo.make({ season: w.wet, kind: w.kind, rate: rate(w.rate), minutes: w.minutes, inches: us, night, at, home: place })),
      lightning: () => dressed(LightningDemo.make({ quiet: !w.storm, at, day, hour: w.hour - w.minute / 60, minute: w.minute, pass: w.pass, more: w.more, miles: us, place, dark })),
      plant: () => dressed({ now: at, hass: PlantDemo.hass(plants.map((p, i) => (w.flood ? 97 - i : PlantDemo.after(p, w.day))), { night, days: plants.map(() => (w.flood ? 0 : w.day)), now: at, config }) }),
    };
  }

  /* All of them in one: every sensor answers from the sample it comes from */
  function join(all) {
    const list = Object.values(all), states = Object.assign({}, ...list.map((d) => d.hass.states)), { station, lunar, rain, lightning } = all;
    const callWS = async (q) => {
      const ids = q.entity_ids || q.statistic_ids || [], old = /^history/.test(q.type), out = {};
      for (const d of list) {
        const own = ids.filter((id) => d.hass.states[id]); if (!own.length || !d.hass.callWS) continue;
        /* The rain gauge knows its history step by step; the averages of 5 minutes come from there */
        if (d === rain && !old) { for (const id of own.filter((k) => /rate/.test(k))) { const steps = Object.values(await d.hass.callWS({ ...q, type: "history/history_during_period", entity_ids: [id], start_time: new Date(Date.parse(q.start_time) - HOUR).toISOString() }))[0], from = Date.parse(q.start_time); let i = 0; out[id] = []; for (let t = Math.ceil(from / 3e5) * 3e5; t + 3e5 <= Date.parse(q.end_time); t += 3e5) { while (i + 1 < steps.length && steps[i + 1].lu * 1000 <= t + 15e4) i++; const v = +steps[i].s; out[id].push({ start: t, mean: v, min: v, max: v }); } } continue; }
        if (d === lightning) { if (old) { const r = await d.hass.callWS({ ...q, entity_ids: Object.keys(d.hass.states).slice(0, 2) }); for (const id of own) if (r[id]) out[id] = r[id]; } continue; }
        Object.assign(out, await d.hass.callWS(d === station ? q : { ...q, ...(old ? { entity_ids: own } : { statistic_ids: own }) }));
      }
      return out;
    };
    return { now: station.now, midnight: station.midnight, hass: { ...station.hass, states, callWS, ...(lunar ? { connection: lunar.hass.connection } : {}) } };
  }
  /* w: what is different from a summer afternoon, o: place, us, dark, language, plants */
  function make(w = {}, o = {}) {
    const all = { ...WEATHER, ...w }, d = join(Object.fromEntries(Object.entries(makers(all, o)).map(([k, f]) => [k, f()])));
    return all.service ? { ...d, hass: ForecastDemo.add(d.hass, { scene: { heatwave: "heat", spring: "summer" }[all.season] || all.season, at: d.now, midnight: d.midnight, service: all.service, cloud: all.cloud / 100, past: 14, imperial: o.us }) } : d;
  }
  return { make, makers, join, momentOf, dayOf, rate, WEATHER, SCENES, EVENTS };
})();
