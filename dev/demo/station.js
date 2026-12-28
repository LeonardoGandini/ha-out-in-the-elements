/* A pretend Home Assistant with an Ecowitt-like weather station: wind, temperature, humidity, pressure and a black globe.
   For the playground, the tests and the pictures. The weather is made up, but it always ends with the values you ask for. */
const StationDemo = (() => {
  const MIN = 6e4, HOUR = 36e5, DAY = 864e5, RAD = Math.PI / 180;
  const PLACES = {
    edinburgh: { latitude: 55.9533, longitude: -3.1883, time_zone: "Europe/London", location_name: "Edinburgh" },
    milano: { latitude: 45.4642, longitude: 9.19, time_zone: "Europe/Rome", location_name: "Milano" },
  };
  /* Middle of the day in UTC for a few days of 2026, and the usual weather of that day */
  const SEASONS = {
    winter: { day: Date.UTC(2026, 11, 27), temp: 5.2, humid: 84, wind: 6, from: 235, cloud: 0.7, trend: -1.8, pressure: 1003 },
    spring: { day: Date.UTC(2026, 3, 18), temp: 12.4, humid: 62, wind: 4, from: 280, cloud: 0.35, trend: 0.9, pressure: 1014 },
    summer: { day: Date.UTC(2026, 6, 10), temp: 21.8, humid: 56, wind: 2.6, from: 205, cloud: 0.15, trend: -0.4, pressure: 1018 },
    heatwave: { day: Date.UTC(2026, 7, 3), temp: 33.4, humid: 43, wind: 1.6, from: 150, cloud: 0.05, trend: -0.7, pressure: 1011 },
    frost: { day: Date.UTC(2026, 0, 9), temp: -3.6, humid: 88, wind: 1.1, from: 40, cloud: 0.1, trend: 1.3, pressure: 1029 },
    storm: { day: Date.UTC(2026, 9, 22), temp: 9.6, humid: 91, wind: 14.5, from: 245, cloud: 1, trend: -5.2, pressure: 978 },
  };
  const hash = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const soft = (x, seed = 0) => { const i = Math.floor(x), f = x - i, k = f * f * (3 - 2 * f); return hash(i + seed) * (1 - k) + hash(i + 1 + seed) * k; };
  const steam = (t, rh) => (rh / 100) * 6.105 * Math.exp((17.27 * t) / (237.7 + t)), dewOf = (t, rh) => { const k = Math.log(rh / 100) + (17.27 * t) / (237.7 + t); return (237.7 * k) / (17.27 - k); };
  function sunHeight(ms, lat, lon) {
    const d = ms / DAY - 10957.5, g = (357.529 + 0.98560028 * d) * RAD, l = (280.459 + 0.98564736 * d + 1.915 * Math.sin(g)) * RAD, dec = Math.asin(Math.sin(23.439 * RAD) * Math.sin(l)), ra = Math.atan2(Math.cos(23.439 * RAD) * Math.sin(l), Math.cos(l));
    return Math.asin(Math.sin(lat * RAD) * Math.sin(dec) + Math.cos(lat * RAD) * Math.cos(dec) * Math.cos(((18.697374558 + 24.06570982441908 * d) * 15 + lon) * RAD - ra)) / RAD;
  }

  /* Hours between a time zone and UTC on a given day */
  const offset = (ms, tz) => { const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric" }).formatToParts(ms).map((q) => [q.type, +q.value])); return (Date.UTC(p.year, p.month - 1, p.day, p.hour) - ms) / 36e5; };

  /* hour: local time. wind and gusts in m/s, `from` in degrees, trend in hPa over 3 hours, cloud 0 to 1. Everything has a value for the season when you leave it out. */
  function make({ season = "summer", hour = 14.5, language = "en", locale, place = "edinburgh", imperial = false, dark = false, globe = true, days = [0, -3.4, 1.8, -2], ...own } = {}) {
    const W = { ...SEASONS[season], ...Object.fromEntries(Object.entries(own).filter(([, v]) => v !== undefined && v !== null)) }, P = PLACES[place];
    const shift = offset(W.day + 12 * HOUR, P.time_zone), midnight = W.day - shift * HOUR, now = Math.round((midnight + hour * HOUR) / MIN) * MIN;
    const local = (t) => (((t - midnight) / HOUR) % 24 + 24) % 24, swing = (2.2 + 5.2 * (1 - W.cloud)) * (/winter/.test(season) ? 0.55 : 1);
    const daily = (t) => Math.cos(((local(t) - 15) / 24) * 2 * Math.PI) + 0.18 * Math.cos(((local(t) - 13) / 12) * 2 * Math.PI);
    /* Each day has its own level, with a soft change around midnight */
    const level = (t) => { const x = (midnight + 12 * HOUR - t) / DAY, i = Math.max(0, Math.floor(x)), f = clamp((x - i - 0.25) / 0.5, 0, 1), k = f * f * (3 - 2 * f); return x < 0 ? days[0] : (days[i] ?? 0) * (1 - k) + (days[i + 1] ?? 0) * k; };
    const rawT = (t) => level(t) + swing * daily(t) + (soft(t / (1.7 * HOUR), 11) - 0.5) * 1.5 * (0.4 + W.cloud) + (soft(t / (12 * MIN), 23) - 0.5) * 0.35, temp = (t) => W.temp + rawT(t) - rawT(now);
    const rawD = (t) => (soft(t / (9 * HOUR), 31) - 0.5) * 5 + level(t) * 0.55, dewNow = dewOf(W.temp, W.humid), dew = (t) => Math.min(temp(t) - Math.min(W.temp - dewNow, 0.4 + 0.9 * soft(t / (3 * HOUR), 37)), dewNow + rawD(t) - rawD(now));
    const humid = (t) => clamp((steam(dew(t), 100) / steam(temp(t), 100)) * 100, 4, 100);
    const shape = (t) => (season === "storm" ? 0.35 + 0.75 * Math.exp(-(((t - now - 1.5 * HOUR) / (7 * HOUR)) ** 2)) : 0.72 + 0.28 * daily(t)) * (0.7 + 0.6 * soft(t / (50 * MIN), 41)) * (0.9 + 0.2 * soft(t / (7 * MIN), 43));
    const wind = (t) => Math.max(0, (W.wind * shape(t)) / shape(now)), gust = (t) => (known(W.gust) ? (wind(t) * W.gust) / Math.max(0.1, W.wind) : wind(t) * (1.3 + 0.35 * soft(t / (21 * MIN), 47)) + 0.4);
    const turn = (t) => { const ago = (now - t) / HOUR; return -78 * (1 / (1 + Math.exp((9 - ago) * 1.6))) + (soft(t / (70 * MIN), 53) - 0.5) * 46 + (soft(t / (9 * MIN), 59) - 0.5) * 24; }, from = (t) => ((W.from + turn(t) - turn(now)) % 360 + 360) % 360;
    const w = (2 * Math.PI) / (46 * HOUR), press = (t) => W.pressure + (W.trend / (w * 3 * HOUR)) * Math.sin(w * (t - now)) - (season === "storm" ? -11 : 4) * (1 - Math.cos(w * (t - now))) + (soft(t / (2.2 * HOUR), 61) - soft(now / (2.2 * HOUR), 61)) * 0.5 + (soft(t / (33 * HOUR), 71) - 0.5) * 17 * clamp((now - t) / DAY - 0.8, 0, 1);
    const light = (t) => { const s = Math.sin(sunHeight(t, P.latitude, P.longitude) * RAD); return s <= 0 ? 0 : 1080 * s ** 1.18 * (1 - W.cloud * (0.55 + 0.35 * soft(t / (35 * MIN), 67))); };
    /* A ball of 60 mm, like Ecowitt's: the sun warms it, a clear night cools it, the wind brings it back to the air */
    const ball = (t) => temp(t) + (light(t) ? light(t) * 0.33 : -26 * (1 - W.cloud)) / (5.5 + (6.3 * Math.max(0.3, wind(t)) ** 0.6) / 0.06 ** 0.4);
    const damp = (t) => { const T = temp(t), r = humid(t); return T * Math.atan(0.151977 * Math.sqrt(r + 8.313659)) + Math.atan(T + r) - Math.atan(r - 1.676331) + 0.00391838 * r ** 1.5 * Math.atan(0.023101 * r) - 4.686035; };
    const feels = (t) => { const T = temp(t), v = wind(t) * 3.6; return T <= 10 && v > 4.8 ? 13.12 + 0.6215 * T - 11.37 * v ** 0.16 + 0.3965 * T * v ** 0.16 : T >= 26 ? T + 0.33 * (steam(T, humid(t)) - 14) : T; };
    const C = (f) => (imperial ? (t) => f(t) * 1.8 + 32 : f), M = (f) => (imperial ? (t) => f(t) * 2.236936 : (t) => f(t) * 3.6), H = (f) => (imperial ? (t) => f(t) * 0.02953 : f);
    const deg = imperial ? "°F" : "°C", speed = imperial ? "mph" : "km/h", hpa = imperial ? "inHg" : "hPa", p = imperial ? 2 : 1;
    const top = (f, a, b) => { let m = 0; for (let t = a; t <= b; t += 5 * MIN) m = Math.max(m, f(t)); return m; };
    /* id: name, value at a moment, decimals, unit, device class */
    const S = {
      outdoor_temperature: ["Outdoor Temperature", C(temp), 1, deg, "temperature"], outdoor_humidity: ["Outdoor Humidity", humid, 0, "%", "humidity"], dewpoint: ["Dewpoint", C(dew), 1, deg, "temperature"],
      feels_like_temperature: ["Feels Like Temperature", C(feels), 1, deg, "temperature"], outdoor_vpd: ["Outdoor Vapour Pressure Deficit", (t) => (steam(temp(t), 100) - steam(temp(t), humid(t))) / 10, 2, "kPa", "pressure"],
      wind_speed: ["Wind Speed", M(wind), 1, speed, "wind_speed"], wind_gust: ["Wind Gust", M(gust), 1, speed, "wind_speed"], max_daily_gust: ["Max Daily Gust", (t) => top(M(gust), midnight, t), 1, speed, "wind_speed"],
      wind_direction: ["Wind Direction", from, 0, "°", "wind_direction"], wind_direction_10m_avg: ["Wind Direction 10m Avg", from, 0, "°", "wind_direction"],
      absolute_pressure: ["Absolute Pressure", H(press), p, hpa, "pressure"], relative_pressure: ["Relative Pressure", H((t) => press(t) + 8.4), p, hpa, "pressure"],
      solar_radiation: ["Solar Radiation", light, 1, "W/m²", "irradiance"], indoor_temperature: ["Indoor Temperature", C((t) => 20.6 + 0.5 * daily(t)), 1, deg, "temperature"], indoor_humidity: ["Indoor Humidity", () => 47, 0, "%", "humidity"],
      ...(globe ? { black_globe_temperature: ["Black Globe Temperature", C(ball), 1, deg, "temperature"], wet_bulb_globe_temperature: ["Wet Bulb Globe Temperature", C((t) => 0.7 * damp(t) + 0.2 * ball(t) + 0.1 * temp(t)), 1, deg, "temperature"] } : {}),
    };
    const id = (k) => `sensor.station_${k}`, at = (k, t) => { const [, f, d] = S[k]; return Math.round(f(t) * 10 ** d) / 10 ** d; }, stamp = new Date(now).toISOString();
    const states = Object.fromEntries(Object.entries(S).map(([k, [name, , , unit, kind]]) => [id(k), { entity_id: id(k), state: String(at(k, now)), last_updated: stamp, last_changed: stamp, attributes: { friendly_name: name, unit_of_measurement: unit, device_class: kind, state_class: "measurement" } }]));
    const hass = {
      language, locale: locale || { language: language === "it" ? "it" : "en-GB", number_format: "language", time_format: "language" }, config: { ...P }, states, themes: { darkMode: dark },
      entities: Object.fromEntries(Object.keys(states).map((e) => [e, { device_id: "station" }])),
      callWS: async (q) => {
        const a = Date.parse(q.start_time), b = Date.parse(q.end_time), key = (e) => e.replace("sensor.station_", ""), out = {};
        if (q.type === "recorder/statistics_during_period") {
          const step = q.period === "hour" ? HOUR : 5 * MIN;
          for (const e of q.statistic_ids) {
            const k = key(e);
            if (!S[k] || k.startsWith("wind_direction")) continue;
            out[e] = [];
            for (let t = Math.ceil(a / step) * step; t + step <= b; t += step) { const l = [0.1, 0.5, 0.9].map((x) => at(k, t + x * step)); out[e].push({ start: t, mean: (l[0] + l[1] + l[2]) / 3, min: Math.min(...l), max: Math.max(...l) }); }
          }
        } else if (q.type === "history/history_during_period") for (const e of q.entity_ids) { const k = key(e); if (S[k]) { out[e] = []; for (let t = a; t < b; t += 5 * MIN) out[e].push({ s: String(at(k, t)), lu: t / 1000 }); } }
        return out;
      },
    };
    return { now, hass, midnight };
  }
  const known = (v) => v !== null && v !== undefined;
  return { make, SEASONS, PLACES };
})();
