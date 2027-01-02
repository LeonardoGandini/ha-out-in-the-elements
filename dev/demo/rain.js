/* A pretend Home Assistant with a rain gauge, for the playground and the pictures. All values are samples. */
const RainDemo = (() => {
  const MIN = 6e4, HOUR = 36e5, DAY = 864e5;
  const PLACES = {
    edinburgh: { latitude: 55.9533, longitude: -3.1883, time_zone: "Europe/London", location_name: "Edinburgh" },
    milano: { latitude: 45.4642, longitude: 9.19, time_zone: "Europe/Rome", location_name: "Milano" },
  };
  /* Rain per day for the 30 days before, and the totals before today */
  const PAST = {
    winter: { now: Date.UTC(2026, 11, 27, 14, 20), place: "edinburgh", days: [0, 0, 0, 4.6, 2.3, 3.3, 0, 0.3, 3.8, 0.4, 0.7, 0, 1.7, 0.6, 1.9, 0, 0, 3.5, 8.4, 0.3, 0, 0, 0, 0, 0, 0.4, 6.8, 1.4, 0, 6.7], year: 714.5 },
    summer: { now: Date.UTC(2026, 7, 19, 15, 40), place: "milano", days: [18.8, 0, 0, 0, 0, 4.4, 0, 0, 0, 0, 0, 19.9, 0, 1.4, 1.7, 0, 3.1, 0, 0, 0, 0, 0, 3.2, 6.5, 28.4, 4.1, 2.2, 0, 0, 0], year: 506.6 },
    spring: { now: Date.UTC(2026, 4, 21, 9, 15), place: "edinburgh", days: [8.2, 2.8, 0.3, 0.7, 1, 0.8, 3, 0, 0, 0, 0, 0, 0, 5.3, 0, 6.8, 6.6, 7.7, 0, 0, 0, 0, 3.6, 8.2, 0, 0, 0, 0, 0, 0], year: 238.4 },
  };
  const hash = (i) => { const x = Math.sin(i * 91.7 + 13.1) * 43758.5453; return x - Math.floor(x); };
  const noise = (t, size) => { const q = t / size, i = Math.floor(q), k = q - i, s = k * k * (3 - 2 * k); return hash(i) * (1 - s) + hash(i + 1) * s; };
  const curve = (list, t) => { for (let i = 1; i < list.length; i++) if (t <= list[i][0]) { const [a, b] = [list[i - 1], list[i]]; return t < a[0] ? 0 : a[1] + ((b[1] - a[1]) * (t - a[0])) / (b[0] - a[0]); } return 0; };
  /* Hours before now, and mm/h. The night and the morning are always the same; the last hour follows the slider. */
  const NIGHT = [[-16.6, 0], [-16.3, 2], [-15.4, 3.4], [-14.1, 2.3], [-13.3, 1.2], [-12.9, 0]], MORNING = [[-7.7, 0], [-7.4, 0.9], [-6.1, 1.7], [-5.2, 4.6], [-4.6, 2.6], [-3.6, 0.7], [-3, 0]];

  /* kind: rain, stopped or dry. at and home move the same rain to another moment and place. */
  function make({ season = "winter", kind = "rain", rate = 1.8, language = "en", inches = false, night = false, minutes = 55, at: moment, home } = {}) {
    /* At night the same rain falls some hours later */
    const S = PAST[kind === "dry" ? "spring" : season], now = moment ?? S.now + (night ? (kind === "dry" ? 12 * HOUR : 5 * HOUR + 10 * MIN) : 0), k = inches ? 1 / 25.4 : 1, digits = inches ? 3 : 1, round = (v, d = digits) => Math.round(v * 10 ** d) / 10 ** d;
    const at = (h) => {
      if (kind === "dry") return 0;
      const wob = 0.62 + 0.76 * noise(h * 60 + 900, 9);
      let v = season === "winter" ? curve(NIGHT, h) + curve(MORNING, h) : curve([[-11.3, 0], [-11, 1.4], [-10.7, 0.8], [-10.4, 0]], h);
      if (kind === "stopped") v += curve([[-2.4, 0], [-2.2, 1.2], [-1.4, 3.6], [-0.8, 1.4], [-0.42, 0.4], [-0.41, 0]], h);
      if (kind === "rain") { const m = minutes / 60; if (h > -m) { const q = Math.min(1, (h + m) / (m * 0.62)), end = Math.min(1, -h / 0.06); v = rate * (0.12 + 0.88 * q * q) * (1 + (wob - 1) * 0.8 * end); return v; } }
      return v * wob;
    };
    const steps = [];
    let old = null;
    for (let t = now - 25 * HOUR; t <= now; t += MIN) { const v = round(at((t - now) / HOUR) * k, inches ? 3 : 1); if (v !== old) steps.push({ t, v }); old = v; }
    const live = kind === "rain" ? round(rate * k, inches ? 3 : 1) : 0, sum = (h) => { let a = 0; for (let t = now - h * HOUR; t < now; t += MIN) a += at((t - now) / HOUR) / 60; return a; };
    const place = PLACES[home || S.place], clock = new Intl.DateTimeFormat("en-GB", { timeZone: place.time_zone, hour: "2-digit", minute: "2-digit" }).format(now).split(":"), since = +clock[0] + clock[1] / 60;
    const hour = sum(1), today = sum(since), h24 = sum(24), midnight = now - since * HOUR;
    /* Week from Monday and month from the first, out of the same list of days */
    const day = new Date(now), weekday = (day.getUTCDay() + 6) % 7, date = day.getUTCDate(), before = (n) => S.days.slice(30 - n).reduce((a, b) => a + b, 0) * (n ? 1 : 0);
    const v = { rate: live, hourly: hour, daily: today, h24, event: kind === "dry" ? 0 : h24, weekly: before(weekday) + today, monthly: before(date - 1) + today, yearly: S.year + today };
    const stat = (id, name, value, unit, cls) => ({ entity_id: id, state: String(value), last_updated: new Date(now).toISOString(), attributes: { friendly_name: name, unit_of_measurement: unit, device_class: cls } });
    const states = {
      "binary_sensor.station_rain_state_piezo": { entity_id: "binary_sensor.station_rain_state_piezo", state: kind === "rain" && rate > 0 ? "on" : "off", attributes: { friendly_name: "Rain State Piezo", device_class: "moisture" } },
      "sensor.station_rain_rate_piezo": stat("sensor.station_rain_rate_piezo", "Rain Rate Piezo", v.rate, inches ? "in/h" : "mm/h", "precipitation_intensity"),
      "sun.sun": { entity_id: "sun.sun", state: night ? "below_horizon" : "above_horizon", attributes: {} },
    };
    for (const [key, name] of [["hourly", "Hourly Rain Piezo"], ["daily", "Daily Rain Piezo"], ["h24", "24h Rain Piezo"], ["event", "Event Rain Piezo"], ["weekly", "Weekly Rain Piezo"], ["monthly", "Monthly Rain Piezo"], ["yearly", "Yearly Rain Piezo"]]) {
      const id = `sensor.station_${name.toLowerCase().replace(/ /g, "_")}`;
      states[id] = stat(id, name, round(v[key] * k), inches ? "in" : "mm", "precipitation");
    }
    const spring = [0, 0, 0, 0, 0, 0, 0.8, 0.9, 0.9, 0.6, 0.3, 0.1, 0, 0, 0, 0.2, 0.4, 0.6, 0.8, 0.8, 0.4, 0.2, 0.1, 0, 0, 0.3, 0.9, 1.3, 1.1, 0.8, 0.3];
    const callWS = async (q) => {
      if (q.type === "history/history_during_period") return { [q.entity_ids[0]]: steps.filter((s) => s.t >= Date.parse(q.start_time)).map((s) => ({ s: String(s.v), lu: s.t / 1000 })) };
      const id = q.statistic_ids[0], out = [];
      if (q.period === "day") { S.days.forEach((d, i) => out.push({ start: midnight - (30 - i) * DAY, change: round(d * k) })); out.push({ start: midnight, change: round(today * k) }); }
      else if (kind === "dry") { const a = Math.floor((now - 192 * HOUR) / HOUR) * HOUR; for (let i = -40; i < 192; i++) out.push({ start: a + i * HOUR, change: round((spring[i] || 0) * k) }); }
      else for (let i = 24; i >= 1; i--) out.push({ start: Math.floor(now / HOUR) * HOUR - i * HOUR, change: round(at(-i + 0.5) * k) });
      /* The days before that, each with a shower or two at its own hours */
      if (q.period !== "day") {
        const first = out[0].start, past = [];
        S.days.forEach((d, i) => { if (d <= 0) return; const t0 = midnight - (30 - i) * DAY, a = Math.floor(hash(i + 2) * 15), n = 2 + Math.floor(hash(i + 7) * 4), two = d > 3, w = Array.from({ length: 24 }, (_, h) => (h >= a && h < a + n ? 0.5 + hash(i * 24 + h) : two && h >= a + n + 3 && h < a + n + 5 ? 0.35 : 0)), all = w.reduce((x, y) => x + y, 0); w.forEach((k2, h) => { const t = t0 + h * HOUR; if (k2 && t < first) past.push({ start: t, change: round((d * k2) / all * k) }); }); });
        out.unshift(...past);
      }
      return { [id]: out };
    };
    return { now, hass: { language, locale: { number_format: "language", time_format: "24" }, config: { ...place, unit_system: { length: inches ? "mi" : "km" } }, states, callWS } };
  }
  return { make, PLACES };
})();
