/* A pretend Home Assistant with a lightning sensor, for the playground, the tests and the pictures. The storm and the year are made up. */
const LightningDemo = (() => {
  const MIN = 6e4, HOUR = 36e5, DAY = 864e5;
  const PLACES = {
    milano: { latitude: 45.4642, longitude: 9.19, time_zone: "Europe/Rome", location_name: "Milano" },
    edinburgh: { latitude: 55.9533, longitude: -3.1883, time_zone: "Europe/London", location_name: "Edinburgh" },
  };
  const hash = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const lerp = (a, b, k) => a + (b - a) * k;
  /* The distances that the sensor knows */
  const STEPS = [1, 5, 6, 8, 10, 12, 14, 17, 20, 24, 27, 31, 34, 37, 40], snap = (d) => STEPS.reduce((a, b) => (Math.abs(b - d) < Math.abs(a - d) ? b : a));
  /* A storm of an hour and 40 minutes: it comes from 39 km, passes and leaves. m: minutes, km: distance, n: strikes in that report */
  const PATH = (m, pass) => (m < 64 ? lerp(39, pass, ((m - 6) / 58) ** 0.85) : lerp(pass, 34, ((m - 64) / 42) ** 1.1));
  const storm = (pass) => { const out = []; let m = 6, i = 0; while (m < 106) { const near = Math.exp(-(((m - 62) / 27) ** 2)); out.push({ m, km: snap(PATH(m, pass) + (hash(i + 3) - 0.5) * 4), n: 1 }); m += lerp(6, 1.5, near) * (0.55 + 0.9 * hash(i + 50)); i++; } return out; };
  const STORM = storm(5);
  /* Eleven strikes in the early morning of the same day, far away */
  const MORNING = [0, 7, 11, 18, 21, 26, 33, 35, 41, 50, 58].map((m, i) => ({ m, km: snap(30 - 8 * Math.sin(i / 3)), n: 1 }));
  /* Milano, days with lightning until December 27: day of the year, strikes, closest and farthest km. Day 215 is the storm above. */
  const YEAR = [[-22, 3, 34], [92, 6, 24], [104, 12, 17], [118, 4, 31], [127, 22, 12], [128, 9, 20], [139, 31, 8], [146, 14, 14], [155, 40, 6], [158, 18, 10], [163, 55, 5], [170, 26, 12], [171, 61, 1], [178, 12, 24], [186, 35, 8], [190, 88, 1], [197, 20, 14], [201, 47, 5], [205, 15, 20], [211, 29, 10], [215, 43, 5], [222, 64, 5], [229, 17, 17], [234, 38, 8], [241, 11, 27], [247, 24, 12], [252, 52, 6], [259, 9, 31], [266, 19, 14], [277, 13, 20]];

  /* Hours between a time zone and UTC on a given day */
  const offset = (ms, tz) => { const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric" }).formatToParts(ms).map((q) => [q.type, +q.value])); return (Date.UTC(p.year, p.month - 1, p.day, p.hour) - ms) / 36e5; };
  /* minute: how far into the storm, or null for a quiet day in December. `hour`: when the storm starts, local time. `pass`: how close it comes, in km. `more`: strikes in each report. */
  function make({ pass = 5, minute = 66, quiet = minute === null, hour = 19 + 40 / 60, language = "en", miles = false, place = "milano", dark = false, more = 1, time = true, at = null, day = Date.UTC(2026, 7, 3) } = {}) {
    const P = PLACES[place], shift = place === "milano" ? 2 : 1, midnight = day - offset(day + 12 * HOUR, P.time_zone) * HOUR, date = Math.round((day - Date.UTC(2026, 0, 0)) / DAY), start = midnight + hour * HOUR, now = quiet ? at ?? Date.UTC(2026, 11, 27, 16, 5) : start + minute * MIN;
    const own = [...MORNING.map((s) => ({ ...s, t: midnight + 5.2 * HOUR + s.m * MIN })), ...(pass === 5 ? STORM : storm(pass)).map((s) => ({ ...s, n: Math.max(1, Math.round(s.n * more)), t: start + s.m * MIN }))].filter((s) => s.t <= now), unit = miles ? "mi" : "km", out = (km) => (miles ? Math.round(km * 0.6213712) : km);
    const dayOf = (n) => Date.UTC(2026, 0, n) - (n > 87 && n < 298 ? shift : shift - 1) * HOUR;
    const today = quiet ? 0 : own.reduce((a, s) => a + s.n, 0), before = at && YEAR.filter((y) => dayOf(y[0]) + 17 * HOUR < at).pop(), last = quiet ? (before ? { t: dayOf(before[0]) + 16.2 * HOUR, km: snap(before[2] + 7) } : { t: Date.UTC(2026, 9, 4, 15, 12), km: 27 }) : own[own.length - 1] || { t: midnight - 4 * DAY, km: 10 };
    const state = (id, name, value, more, t) => ({ entity_id: id, state: String(value), last_updated: new Date(t).toISOString(), last_changed: new Date(t).toISOString(), attributes: { friendly_name: name, ...more } });
    const states = {
      "sensor.station_lightning_strikes": state("sensor.station_lightning_strikes", "Lightning strikes", today, { unit_of_measurement: "strikes", state_class: "total_increasing" }, quiet ? now - 17 * HOUR : last.t),
      "sensor.station_lightning_strike_distance": state("sensor.station_lightning_strike_distance", "Lightning strike distance", out(last.km), { unit_of_measurement: unit, device_class: "distance", state_class: "measurement" }, last.t),
      ...(time ? { "sensor.station_last_lightning_strike": state("sensor.station_last_lightning_strike", "Last Lightning strike", new Date(last.t).toISOString(), { device_class: "timestamp" }, last.t) } : {}),
    };
    const callWS = async (q) => {
      if (q.type === "history/history_during_period") {
        const from = Date.parse(q.start_time), [a, b] = q.entity_ids; let n = 0;
        if (quiet) return { [a]: [{ s: "0", lu: from / 1000 }], [b]: [{ s: String(out(27)), lu: from / 1000 }] };
        return { [a]: [{ s: "0", lu: from / 1000 }, ...own.map((s) => ({ s: String((n += s.n)), lu: s.t / 1000 }))], [b]: [{ s: String(out(10)), lu: from / 1000 }, ...own.map((s) => ({ s: String(out(s.km)), lu: (s.t + 20) / 1000 }))] };
      }
      /* The distance sensor keeps its value until the next strike, so quiet days show the one from before */
      const [a, b] = q.statistic_ids, from = Date.parse(q.start_time), A = [], B = [];
      if (q.period === "day") {
        let held = 20;
        for (let n = -40; dayOf(n) < now; n++) {
          const y = YEAR.find((d) => d[0] === n), t = dayOf(n), far = y ? Math.min(40, y[2] + 14) : held;
          if (t >= from && !(quiet ? false : n > date)) { A.push({ start: t, change: y ? y[1] : 0 }); B.push({ start: t, min: Math.min(held, y ? y[2] : held), max: Math.max(held, far) }); }
          if (y) held = far;
        }
      } else {
        const day = YEAR.find((d) => Math.abs(dayOf(d[0]) - from - HOUR) < HOUR), i = YEAR.indexOf(day), held = i > 0 ? Math.min(40, YEAR[i - 1][2] + 14) : 20, far = day ? Math.min(40, day[2] + 14) : held;
        for (let h = 0; h < 25; h++) { const t = from + h * HOUR; A.push({ start: t, change: day && h === 16 ? day[1] : 0 }); B.push({ start: t, min: h < 16 ? held : h === 16 && day ? Math.min(held, day[2]) : far, max: h < 16 ? held : h === 16 ? Math.max(held, far) : far }); }
        /* One hour later the storm still goes on, now without the old value */
        if (day) { A[16].change = Math.ceil(day[1] / 2); A[17].change = Math.floor(day[1] / 2); B[17] = { start: B[17].start, min: day[2], max: far }; }
      }
      return { [a]: A, [b]: B };
    };
    return { now, start, hass: { language, locale: { language, number_format: "language", time_format: "24" }, themes: { darkMode: dark }, config: { ...P, unit_system: { length: miles ? "mi" : "km" } }, states, callWS } };
  }
  return { make, storm, PLACES, STORM, YEAR };
})();
