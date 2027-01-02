/*
 * The forecast of Home Assistant, for every card: reading it, putting it into words, and turning a card to see the next days.
 * build.mjs puts this file in front of all cards. Only the names in the next lines leave it.
 */
const { Forecast, Say, Heaven, foretell, lastLine, turning, forecastForm, withWeather, weatherSign } = (() => {
  const MIN = 6e4, HOUR = 36e5, DAY = 864e5, RAD = Math.PI / 180;
  const known = (v) => v !== null && v !== undefined && !Number.isNaN(v), clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k;
  const num = (v) => (v === null || v === undefined || v === "" || Number.isNaN(+v) ? null : +v), first = (...v) => { const k = v.find(known); return k === undefined ? null : k; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])), put = (node, html) => { if (node._html !== html) { node._html = html; node.innerHTML = html; } };
  const sum = (list) => { const k = list.filter(known); return k.length ? k.reduce((a, b) => a + b, 0) : null; }, top = (list) => { const k = list.filter(known); return k.length ? Math.max(...k) : null; };

  /* ---- Time in the Home Assistant time zone ---- */
  const FORMATS = {};
  function parts(ms, tz) {
    const f = FORMATS[tz] || (FORMATS[tz] = new Intl.DateTimeFormat("en-US", { timeZone: tz, year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", hourCycle: "h23" }));
    return Object.fromEntries(f.formatToParts(ms).filter((p) => p.type !== "literal").map((p) => [p.type, +p.value]));
  }
  function dayStart(ms, tz, add = 0) {
    const n = parts(ms, tz), guess = Date.UTC(n.year, n.month - 1, n.day + add), off = (t) => { const p = parts(t, tz); return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - t; }, once = guess - off(guess);
    return guess - off(once);
  }

  /* ------------------------------------------------------------------ */
  /* Reading. Inside the cards everything is °C, m/s, mm and percent.    */
  /* ------------------------------------------------------------------ */
  const SPEED = { "m/s": 1, "km/h": 3.6, mph: 2.236936, kn: 1.943844, "ft/s": 3.28084 }, MM = { mm: 1, cm: 10, in: 25.4 };
  const POINTS = "N NNE NE ENE E ESE SE SSE S SSW SW WSW W WNW NW NNW".split(" ");
  /* How much of the sky a word covers, for services that only send the word */
  const CLOUDS = { "clear-night": 0, sunny: 0, windy: 20, partlycloudy: 45, "windy-variant": 60, exceptional: 60, cloudy: 90, lightning: 90, fog: 95, rainy: 95, "lightning-rainy": 95, snowy: 95, "snowy-rainy": 95, hail: 95, pouring: 100 };
  const WET = /rain|pour|snow|hail/, SNOW = /snow/, STORM = /lightning/;

  /* A list from Home Assistant, oldest first. What the service leaves out stays null. */
  function read(list, a = {}, system = {}) {
    const f = /F/.test(a.temperature_unit || system.temperature || ""), speed = SPEED[a.wind_speed_unit] || SPEED[system.wind_speed] || SPEED["km/h"], mm = MM[a.precipitation_unit] || MM[system.accumulated_precipitation] || 1;
    const as = (v, make) => { const n = num(v); return n === null ? null : make(n); }, T = (v) => as(v, (n) => (f ? (n - 32) / 1.8 : n)), W = (v) => as(v, (n) => n / speed), side = (v) => first(num(v), POINTS.includes(String(v).toUpperCase()) ? POINTS.indexOf(String(v).toUpperCase()) * 22.5 : null);
    return (list || []).map((q) => ({
      iso: q.datetime, t: Date.parse(q.datetime), temp: T(q.temperature), low: T(q.templow), cond: q.condition || null, rain: as(q.precipitation, (n) => n * mm), chance: num(q.precipitation_probability),
      wind: W(q.wind_speed), gust: W(q.wind_gust_speed), dir: side(q.wind_bearing), cloud: num(q.cloud_coverage), uv: num(q.uv_index), night: q.is_daytime === false,
    })).filter((q) => q.t).sort((x, y) => x.t - y.t);
  }
  /* Some services date a day at midnight UTC, others at midnight at home. Both mean the same day. */
  function dateOf(q, tz) {
    const m = /^(\d{4})-(\d\d)-(\d\d)(T00:00(:00)?(\.0+)?(Z|\+00:00)?)?$/.exec(q.iso), p = m ? { year: +m[1], month: +m[2], day: +m[3] } : parts(q.t, tz);
    return `${p.year}-${p.month}-${p.day}`;
  }

  /* One subscription for all cards that look at the same service. Home Assistant sends the forecast again whenever the service has a new one. */
  const LINKS = new WeakMap();
  function listen(link, id, kind, ear) {
    const all = LINKS.get(link) || new Map(), key = `${kind} ${id}`;
    LINKS.set(link, all);
    let f = all.get(key);
    if (!f) {
      f = { list: null, failed: 0, ears: new Set() };
      all.set(key, f);
      const tell = (list) => { f.list = list; [...f.ears].forEach((call) => call()); };
      f.off = Promise.resolve().then(() => link.subscribeMessage((m) => tell((m && m.forecast) || []), { type: "weather/subscribe_forecast", forecast_type: kind, entity_id: id }));
      /* While Home Assistant starts, the service may not be there yet: the cards ask again a little later */
      f.off.catch(() => { f.failed = Date.now(); if (all.get(key) === f) all.delete(key); });
    }
    f.ears.add(ear);
    return { get list() { return f.list; }, get failed() { return f.failed; }, stop() { f.ears.delete(ear); if (f.ears.size || all.get(key) !== f) return; all.delete(key); f.off.then((off) => off && off()).catch(() => {}); } };
  }

  /* The forecast of one weather entity.
       days(now, tz, n)          [{ i, from, to, cond, hi, lo, rain, chance, wind, gust, dir, cloud, uv, hours }] from today on, [] while nothing is known. `i` counts the days from today.
       hours                     [{ t, temp, cond, rain, chance, wind, gust, dir, cloud, uv }]
       line(from, to, n, key)    n values at equal steps, both ends included, null where nothing is known */
  class Forecast {
    /* `tell` runs when something new has arrived */
    constructor(tell) { this._tell = () => { this._memo = {}; tell(); }; this._feeds = {}; this._old = {}; this._memo = {}; this._key = ""; this.state = null; }

    /* Cards call this with every new state and every new setting, so it looks first whether anything is different */
    watch(hass, id) {
      const s = (id && hass && hass.states[id]) || null, can = s ? +(s.attributes || {}).supported_features || 0 : 0, link = hass && hass.connection, bad = Object.values(this._feeds).some((f) => f.failed && Date.now() - f.failed > 3e4);
      if (s !== this.state) { this.state = s; this._memo = {}; }
      this._system = ((hass && hass.config) || {}).unit_system || {};
      const kinds = link && link.subscribeMessage ? [can & 1 ? "daily" : can & 4 ? "twice_daily" : "", can & 2 ? "hourly" : ""].filter(Boolean) : [], key = `${id} ${kinds}`;
      if (key === this._key && link === this._link && !bad) return;
      if (id !== this._id) this._old = {};
      this.stop();
      this._key = key; this._link = link; this._id = id;
      for (const kind of kinds) this._feeds[kind] = listen(link, id, kind, this._tell);
      if (Object.values(this._feeds).some((f) => f.list)) this._tell();
    }
    /* What was known stays until the next answer, for example when a dashboard moves its cards around */
    stop() {
      for (const [kind, f] of Object.entries(this._feeds)) { if (f.list && f.list.length) this._old[kind] = f.list; f.stop(); }
      this._feeds = {}; this._key = "";
    }
    /* Nothing has arrived yet, but something will */
    get waiting() { const f = Object.values(this._feeds); return !!f.length && f.every((q) => q.list === null) && !Object.keys(this._old).length; }

    _list(kind) { const f = this._feeds[kind]; return this._memo[kind] || (this._memo[kind] = read((f && f.list) || this._old[kind], (this.state || {}).attributes, this._system)); }
    get hours() { return this._memo.hours || (this._memo.hours = this._list("hourly").map((q) => ({ ...q, cloud: first(q.cloud, CLOUDS[q.cond]) }))); }

    /* What the daily forecast leaves out comes from its hours, also when a service has only hours */
    days(now, tz, n = 7) {
      const memo = `days ${Math.floor(now / MIN)} ${tz} ${n}`;
      if (this._memo[memo]) return this._memo[memo];
      const by = {}, out = [], hourly = this.hours, here = read([{ datetime: new Date(now).toISOString(), temperature: ((this.state || {}).attributes || {}).temperature }], (this.state || {}).attributes, this._system)[0].temp;
      for (const q of this._list("daily")) by[dateOf(q, tz)] = q;
      /* Day and night as two entries */
      for (const q of this._list("twice_daily")) {
        const k = dateOf(q, tz), d = by[k] || { hot: null, low: null, rain: null, chance: null, gust: null };
        by[k] = { ...(q.night && d.iso ? d : { ...d, ...q }), hot: q.night ? d.hot : q.temp, low: q.night ? q.temp : d.low, rain: sum([d.rain, q.rain]), chance: top([d.chance, q.chance]), gust: top([d.gust, q.gust]) };
      }
      for (let i = 0; i < n; i++) {
        const from = dayStart(now, tz, i), to = dayStart(now, tz, i + 1), p = parts(from, tz), d = by[`${p.year}-${p.month}-${p.day}`] || {}, hours = hourly.filter((q) => q.t >= from && q.t < to), last = hours[hours.length - 1];
        /* A few hours don't say how a whole day will be. Today only has what is left of it. */
        const whole = !!last && last.t >= to - 4 * HOUR && (i === 0 || hours[0].t <= from + 4 * HOUR), list = (k) => (whole ? hours.map((q) => q[k]) : []), temps = list("temp").filter(known);
        const told = first("hot" in d ? d.hot : d.temp), hi = first(told, temps.length ? Math.max(...temps, ...(i ? [] : [here]).filter(known)) : null, i ? null : here, d.low);
        if (hi === null) { if (i) break; continue; }
        const lo = first(d.low, temps.length ? Math.min(...temps) : null, hi), noon = hours.find((q) => q.t >= from + 12 * HOUR) || last || {}, storm = whole && hours.find((q) => STORM.test(q.cond || "")), rain = first(d.rain, sum(list("rain"))), day = hours.filter((q) => q.t >= from + 7 * HOUR && q.t < from + 19 * HOUR).map((q) => q.cloud).filter(known);
        out.push({
          i, from, to, sure: i > 0 || told !== null, hi: Math.max(hi, lo), lo: Math.min(hi, lo), rain, chance: first(d.chance, top(list("chance"))), wind: first(d.wind, top(list("wind"))), gust: first(d.gust, top(list("gust"))), dir: first(d.dir, noon.dir), uv: first(d.uv, top(list("uv"))),
          cond: d.cond || (storm ? storm.cond : rain >= 1 ? (hours.find((q) => WET.test(q.cond || "")) || {}).cond || "rainy" : noon.cond) || null, cloud: null, hours,
        });
        const o = out[out.length - 1]; o.cloud = first(d.cloud, day.length > 2 ? sum(day) / day.length : null, CLOUDS[o.cond]);
      }
      return (this._memo[memo] = out);
    }

    line(from, to, n, key = "temp") {
      const H = this.hours.filter((q) => known(q[key])), out = [];
      for (let k = 0, i = 0; k < n; k++) {
        const t = from + ((to - from) * k) / Math.max(1, n - 1);
        while (i < H.length && H[i].t < t) i++;
        const a = H[i - 1], b = H[i];
        out.push(a && b && b.t - a.t <= 6 * HOUR + MIN ? lerp(a[key], b[key], (t - a.t) / (b.t - a.t)) : b && b.t - t <= HOUR ? b[key] : a && t - a.t <= HOUR ? a[key] : null);
      }
      return out;
    }
  }

  /* ------------------------------------------------------------------ */
  /* Sun, moon and how much of them the clouds leave                     */
  /* ------------------------------------------------------------------ */
  const sin = (d) => Math.sin(d * RAD), cos = (d) => Math.cos(d * RAD), DARK = -6, EDGE = -0.833;
  /* The way of the sun and the moon on one date never changes, so it is worked out once for all cards */
  const DATES = new Map(), once = (key, make) => { if (!DATES.has(key)) { if (DATES.size > 200) DATES.clear(); DATES.set(key, make()); } return DATES.get(key); };
  const century = (ms) => (ms / DAY - 10957.5) / 36525;
  /* Height above the horizon in degrees, from the place in the sky */
  function height(ms, lat, lon, lam, bet = 0) {
    const T = century(ms), ob = 23.4393 - 0.013 * T, ra = Math.atan2(sin(lam) * cos(ob) - Math.tan(bet * RAD) * sin(ob), cos(lam)) / RAD, dec = Math.asin(sin(bet) * cos(ob) + cos(bet) * sin(ob) * sin(lam)) / RAD;
    return Math.asin(clamp(sin(lat) * sin(dec) + cos(lat) * cos(dec) * cos(280.46061837 + 360.98564736629 * (T * 36525) + lon - ra), -1, 1)) / RAD;
  }
  const sunLam = (T) => { const M = 357.529 + 35999.05 * T; return 280.459 + 36000.77 * T + 1.915 * sin(M) + 0.02 * sin(2 * M); };
  const Heaven = {
    sun: (ms, lat, lon) => height(ms, lat, lon, sunLam(century(ms))),
    /* Low precision series of the Astronomical Almanac, as on the sun card */
    moon(ms, lat, lon) {
      const T = century(ms), lam = 218.32 + 481267.881 * T + 6.29 * sin(135 + 477198.87 * T) - 1.27 * sin(259.3 - 413335.36 * T) + 0.66 * sin(235.7 + 890534.22 * T) + 0.21 * sin(269.9 + 954397.74 * T) - 0.19 * sin(357.5 + 35999.05 * T) - 0.11 * sin(186.5 + 966404.03 * T);
      const bet = 5.13 * sin(93.3 + 483202.02 * T) + 0.28 * sin(228.2 + 960400.89 * T) - 0.28 * sin(318.3 + 6003.15 * T) - 0.17 * sin(217.6 - 407332.21 * T), age = (((lam - sunLam(T)) % 360) + 360) % 360, el = height(ms, lat, lon, lam, bet);
      return { height: el - 0.95 * cos(el), age, lit: (1 - cos(bet) * cos(age)) / 2 };
    },
    /* Radiation on flat ground under a cloudless sky in W/m² (Haurwitz), and what clouds leave of it (Kasten and Czeplak) */
    clear: (el) => { const s = sin(el); return s > 0 ? 1098 * s * Math.exp(-0.059 / s) : 0; },
    through: (cloud) => 1 - 0.75 * clamp((cloud || 0) / 100) ** 3.4,
    /* First moment between a and b when f passes `level`, going up (1) or down (-1) */
    cross(f, a, b, level, way) {
      const step = 10 * MIN;
      for (let t = a, was = f(a); t < b; t += step) {
        const is = f(t + step);
        if ((was - level) * way < 0 && (is - level) * way >= 0) return t + (step * (level - was)) / (is - was);
        was = is;
      }
      return null;
    },
    /* Clouds at a moment, from the hours around it or from the day */
    cloud(d, t) {
      let a = null, b = null;
      for (const q of d.hours) if (known(q.cloud)) { if (q.t <= t) a = q; else { b = q; break; } }
      if (a && b && b.t - a.t <= 6 * HOUR) return lerp(a.cloud, b.cloud, (t - a.t) / (b.t - a.t));
      const q = [a, b].find((k) => k && Math.abs(k.t - t) <= 3 * HOUR);
      return q ? q.cloud : d.cloud;
    },
    /* Sunrise, sunset and noon of a day, how long the sun could shine and how long it probably does, in hours */
    day(d, lat, lon) {
      if (d.sky || !known(lat)) return d.sky || null;
      const way = once(`day ${d.from} ${lat} ${lon}`, () => {
        const f = (t) => Heaven.sun(t, lat, lon), up = [];
        let noon = d.from, best = -99;
        for (let t = d.from; t < d.to; t += 15 * MIN) { const el = f(t); if (el > best) { best = el; noon = t; } if (el > EDGE) up.push(t); }
        return { rise: Heaven.cross(f, d.from, d.to, EDGE, 1), set: Heaven.cross(f, d.from, d.to, EDGE, -1), noon, best, long: up.length / 4, up };
      });
      const left = way.up.map((t) => Heaven.cloud(d, t));
      return (d.sky = { ...way, sun: !left.length || left.includes(null) ? null : left.reduce((a, c) => a + (1 - c / 100) / 4, 0) });
    },
    /* The night after a day: when it is dark, how clear it is (0 to 1), and the moon in it */
    night(d, next, lat, lon) {
      if (d.dark || !known(lat)) return d.dark || null;
      const n = once(`night ${d.from} ${lat} ${lon}`, () => {
        const f = (t) => Heaven.sun(t, lat, lon), g = (t) => Heaven.moon(t, lat, lon).height, noon = d.from + 12 * HOUR, mid = noon + DAY / 2, find = (level) => [Heaven.cross(f, noon, mid + 3 * HOUR, level, -1), Heaven.cross(f, mid - 3 * HOUR, noon + DAY, level, 1)], [a, b] = find(DARK), [set, rise] = find(EDGE);
        return { from: a ?? set ?? mid - 4 * HOUR, to: b ?? rise ?? mid + 4 * HOUR, set: set ?? mid - 5 * HOUR, rise: rise ?? mid + 5 * HOUR, mid, moonrise: Heaven.cross(g, noon, noon + DAY, EDGE, 1), moonset: Heaven.cross(g, noon, noon + DAY, EDGE, -1), ...Heaven.moon(mid, lat, lon) };
      }), seen = [];
      for (let t = n.from; t <= n.to; t += 30 * MIN) seen.push(Heaven.cloud(t < d.to || !next ? d : next, t));
      const c = seen.filter(known), wet = [...d.hours, ...(next ? next.hours : [])].find((q) => q.t >= n.from && q.t <= n.to && WET.test(q.cond || "")), clear = c.length ? 1 - sum(c) / c.length / 100 : null;
      return (d.dark = { ...n, clear, cond: clear === null ? null : wet ? wet.cond : clear >= 0.7 ? "clear-night" : clear >= 0.35 ? "partlycloudy-night" : "cloudy" });
    },
  };

  /* ------------------------------------------------------------------ */
  /* Words and numbers, in the language and the units of a card          */
  /* ------------------------------------------------------------------ */
  const { TEXTS } = wordsOf("forecast"), TWELVE = new Map();
  /* Does this language write 10 PM or 22? Asked once per language. */
  const twelve = (lang) => { if (!TWELVE.has(lang)) TWELVE.set(lang, new Date(2023, 0, 1, 22).toLocaleString(lang).includes("10")); return TWELVE.get(lang); };
  const BFT = [0.3, 1.6, 3.4, 5.5, 8, 10.8, 13.9, 17.2, 20.8, 24.5, 28.5, 32.7];
  class Say {
    /* `o` holds language, units, wind_units, rain_units and texts, `state` is the weather entity */
    constructor(hass, o = {}, state = null, tz = "UTC") {
      const a = (state && state.attributes) || {}, u = (hass.config || {}).unit_system || {}, wish = (v) => (v && v !== "auto" ? v : ""), wind = wish(o.wind_units) || a.wind_speed_unit || u.wind_speed;
      this.hass = hass; this.state = state; this.tz = tz; this.lang = languageOf(wish(o.language) || hass.language); this.locale = localeOf(hass, this.lang); this.own = o.texts || {};
      this.F = /F/.test(wish(o.units) || a.temperature_unit || u.temperature || ""); this.wind = wind === "bft" || SPEED[wind] ? wind : "km/h"; this.inch = (wish(o.rain_units) || a.precipitation_unit || u.accumulated_precipitation) === "in";
    }
    raw(k) { return this.own[k] || TEXTS[this.lang][k] || ""; }
    text(k, vars = {}) { return this.raw(k).replace(/\{(\w+)\}/g, (all, v) => (v in vars ? vars[v] : all)); }
    /* The same for the page, with the numbers in `bold` standing out */
    html(k, vars = {}, bold = {}) { return esc(this.raw(k)).replace(/\{(\w+)\}/g, (all, v) => (v in bold ? `<b>${esc(bold[v])}</b>` : v in vars ? esc(vars[v]) : all)); }
    number(v, digits = 0) {
      const f = (this.hass.locale || {}).number_format, loc = { comma_decimal: "en-US", decimal_comma: "de", space_comma: "fr", quote_decimal: "de-CH" }[f] || this.locale;
      return new Intl.NumberFormat(loc, { maximumFractionDigits: digits, useGrouping: f === "none" ? false : "always", signDisplay: "negative" }).format(v).replace(/^-/, "\u2212");
    }
    temp(v) { return known(v) ? `${this.number(this.F ? v * 1.8 + 32 : v)}°` : "-"; }
    diff(v) { return `${this.number(Math.abs(this.F ? v * 1.8 : v))}°`; }
    speed(v, bare) { if (!known(v)) return "-"; if (this.wind === "bft") return `${BFT.filter((s) => v >= s).length}${bare ? "" : "\u00a0Bft"}`; return `${this.number(v * SPEED[this.wind], this.wind === "m/s" && v < 9.95 ? 1 : 0)}${bare ? "" : `\u00a0${this.wind}`}`; }
    water(v, bare) { return known(v) ? `${this.number(this.inch ? v / 25.4 : v, this.inch ? 2 : v < 9.95 ? 1 : 0)}${bare ? "" : `\u00a0${this.inch ? "in" : "mm"}`}` : "-"; }
    percent(v) { return known(v) ? `${this.number(v)}%` : "-"; }
    hours(v) { return known(v) ? this.text("sun_hours", { n: this.number(v) }).replace(" ", "\u00a0") : "-"; }
    /* 12 or 24 hours, chosen like Home Assistant does. On automatic, a card in a language that writes 22 keeps 24. */
    time(ms, axis) {
      if (!known(ms)) return "-";
      const h = this.hass.locale || {}, f = h.time_format, ap = f === "12" || f === "24" ? f === "12" : twelve(f === "system" ? undefined : h.language || this.hass.language || "en") && twelve(this.locale);
      return new Intl.DateTimeFormat(this.locale, { hour: ap ? "numeric" : "2-digit", ...(ap && axis ? {} : { minute: "2-digit" }), hourCycle: ap ? "h12" : "h23", timeZone: this.tz }).format(ms);
    }
    /* What Home Assistant calls a kind of weather: "Partly cloudy" */
    sky(cond) { const h = this.hass; try { return (cond && this.state && h.formatEntityState && h.formatEntityState(this.state, cond.replace("y-night", "y"))) || ""; } catch { return ""; } }
    name(ms, o) { return new Intl.DateTimeFormat(this.locale, { ...o, timeZone: this.tz }).format(ms); }
    /* "tomorrow", "Friday", and with its date when a week isn't enough */
    day(d) { return d.i < 2 ? this.raw(d.i ? "tomorrow" : "today") : this.name(d.from + 12 * HOUR, d.i > 6 ? { weekday: "short", day: "numeric", month: "short" } : { weekday: "long" }); }
    when(d) { return d.i < 2 ? this.day(d) : this.text("on", { day: this.day(d) }); }
  }

  /* ------------------------------------------------------------------ */
  /* What to say about the next days                                     */
  /* ------------------------------------------------------------------ */
  /* A day counts as wet from one millimeter on, unless that is unlikely */
  const isWet = (d) => (known(d.rain) ? d.rain >= 1 && (!known(d.chance) || d.chance >= 30) : known(d.chance) ? d.chance >= 50 : WET.test(d.cond || ""));
  const falls = (q) => (known(q.rain) ? q.rain >= 0.2 : known(q.chance) ? q.chance >= 60 : WET.test(q.cond || ""));
  /* The next rain or snow: when it stops or starts today, otherwise the first wet day */
  function nextRain(D, now) {
    const today = D.find((d) => !d.i), H = today ? today.hours.filter((q) => q.t + HOUR > now) : [], left = sum(H.map((q) => q.rain));
    if (H.length && falls(H[0])) { const i = H.findIndex((q, k) => !falls(q) && (!H[k + 1] || !falls(H[k + 1]))); if (i > 0) return { key: "until", d: today, t: H[i].t, rain: null, cond: H[0].cond || today.cond }; }
    else { const q = H.find(falls); if (q && (left === null || left >= 0.5)) return { key: "from", d: today, t: q.t, rain: left, cond: q.cond || today.cond }; }
    const d = D.find((q) => q.i && isWet(q));
    return d ? { key: "day", d, rain: d.rain, cond: d.cond } : null;
  }
  /* The storm of a day: from the first hour to the end of the last one, when the hours know it */
  function stormOf(d) {
    const H = d.hours.filter((q) => STORM.test(q.cond || ""));
    return H.length || STORM.test(d.cond || "") ? { d, from: H.length ? H[0].t : null, to: H.length ? H[H.length - 1].t + HOUR : null } : null;
  }

  /* Title and detail for the head of the forecast, `day` for the day they are about, `line` for the last line of a card (as HTML), and the weather of the sign next to it */
  function foretell(subject, { days: D, say, now, lat, lon, narrow }) {
    const next = D.filter((d) => d.i), one = next[0], today = D.find((d) => !d.i) || one, n = next.length, most = (f, list = next) => list.reduce((a, b) => ((f(b) ?? -99) > (f(a) ?? -99) ? b : a));
    const t = (k, d, vars) => say.text(k, { n, ...(d ? { when: say.when(d), day: say.day(d) } : {}), ...vars }), and = (html, v) => (v ? `${html}, <b>${esc(v)}</b>` : html), join = (...list) => list.filter(Boolean).join(", "), cap = (s) => s[0].toUpperCase() + s.slice(1);
    /* Tomorrow against today, unless today is only known from this moment on */
    const diff = one.hi - today.hi, same = Math.abs(diff) < 0.75, blind = !today.sure || today === one;

    /* Rain: the same words on the forecast, the rain and the plants card */
    const R = nextRain(D, now), wet = R ? { title: t(`${SNOW.test(R.cond || "") ? "snow" : "rain"}_${R.key}`, R.d, { time: R.t ? say.time(R.t) : "" }), cond: R.cond || "rainy", day: R.d } : { title: n > 1 ? t("dry_days") : t("dry", one), cond: one.cond, day: one };
    wet.line = and(esc(wet.title), R && R.rain >= 0.5 ? say.water(R.rain) : "");
    const total = sum(next.map((d) => d.rain)), wettest = most((d) => d.rain);
    wet.detail = total >= 0.5 && n > 1 ? join(say.text("rain_total", { v: say.water(total), n }), R && wettest !== R.d && wettest.i > 1 && !narrow && t("rain_most", wettest)) : R ? (known(R.d.chance) ? say.text("rain_chance", { v: say.percent(R.d.chance) }) : "") : t("dry_until", next[n - 1]);

    if (subject === "temperature") {
      const cold = most((d) => -d.lo), warm = most((d) => d.hi), [k, d] = one.hi - cold.lo > warm.hi - one.hi ? ["coldest", cold] : ["warmest", warm], change = blind ? "" : same ? say.raw("diff_same") : say.text(diff > 0 ? "diff_more" : "diff_less", { diff: say.diff(diff) });
      return { title: blind ? say.text("up_to", { v: say.temp(one.hi) }) : say.raw(same ? "same" : diff >= 5 ? "much_warmer" : diff > 0 ? "warmer" : diff > -5 ? "colder" : "much_colder"), detail: join(change, d.i > 1 && !(narrow && change) && t(k, d)), line: say.html("line_temperature", { low: say.temp(one.lo) }, { high: say.temp(one.hi) }), cond: one.cond, day: one };
    }
    if (subject === "wind") {
      /* Gusts of 75, 50 and 35 km/h, or a steady wind of 62, 39 and 25 */
      const key = next.some((d) => known(d.gust)) ? "gust" : "wind", d = most((q) => q[key]), v = d[key], force = (key === "gust" ? [9.7, 13.9, 20.8] : [7, 10.8, 17.2]).filter((q) => v >= q).length, title = t(["wind_calm", "wind_most", "wind_strong", "wind_storm"][force], d);
      return { title, detail: known(v) ? say.text(key === "gust" ? "gusts" : "winds", { v: say.speed(v) }) : "", line: force > 1 ? and(esc(title), say.speed(v)) : known(one[key]) ? say.html("up_to", {}, { v: say.speed(one[key]) }) : esc(title), cond: force > 1 ? "windy" : one.cond, day: force ? d : one };
    }
    if (subject === "sun") {
      const S = (d) => { const q = Heaven.day(d, lat, lon); return q && q.sun !== null ? q : null; }, share = (d) => { const q = S(d); return q ? q.sun / q.long : null; }, d = next.find((q) => share(q) >= 0.6), best = most(share), some = share(best) >= 0.3, uv = top(next.map((q) => q.uv)), a = S(one), longest = most((q) => (S(q) || {}).sun);
      const title = d ? t("sun_day", d) : some ? t("sun_some", best) : n > 1 ? t("sun_none") : t("sun_no", one), line = a && (a.sun >= 0.5 ? ["line_sun", {}, { v: say.hours(a.sun) }] : ["sun_no", { when: say.when(one) }]);
      return { title, detail: join(some && longest.i > 1 && longest !== d ? t("sun_most", longest) : a && !(d === one && a.sun < 0.5) ? say.text(line[0], { ...line[1], ...line[2] }) : "", uv >= 1 && !narrow && say.text("uv_up", { v: say.number(uv) })), line: line ? say.html(...line) : esc(title), cond: one.cond, day: d || (some ? best : one) };
    }
    if (subject === "moon") {
      const N = (d) => Heaven.night(d, D.find((q) => q.i === d.i + 1), lat, lon), clear = (d) => (N(d) || {}).clear, v = clear(today) ?? null, best = most(clear, D), title = v === null ? (D.length > 1 ? say.text("nights", { n: D.length }) : cap(say.day(today))) : say.raw(v >= 0.7 ? "night_clear" : v >= 0.35 ? "night_some" : "night_cloudy");
      return { title, detail: v === null ? "" : best !== today ? (clear(best) >= 0.35 ? t("night_best", best) : "") : v >= 0.35 && D.length > 1 ? say.text("night_first", { n: D.length }) : "", line: esc(title), cond: (N(today) || {}).cond || "clear-night", day: today };
    }
    if (subject === "lightning") {
      const s = D.map(stormOf).find((q) => q && (q.d.i || q.to === null || q.to > now)), v = s && s.d.gust;
      return s ? { title: t("storm_day", s.d), detail: s.from !== null ? say.text("storm_time", { from: say.time(Math.max(s.from, now)), to: say.time(s.to) }) : known(v) ? say.text("gusts", { v: say.speed(v) }) : "", line: esc(t("storm_day", s.d)), cond: s.d.cond || "lightning", day: s.d } : { title: say.raw("storm_none"), detail: n > 1 ? t("storm_days") : t("dry_until", one), line: esc(say.raw("storm_none")), cond: one.cond, day: one };
    }
    if (subject === "plants") {
      const soon = next.slice(0, 3), sure = soon.find((d) => d.lo < 0.5), frost = sure || soon.find((d) => d.lo <= 2), icy = frost && t(sure ? "frost_day" : "frost_maybe", frost), soaked = [today, one].find((d) => d.rain >= 5 && isWet(d));
      if (frost) return { title: icy, detail: say.text("frost_low", { v: say.temp(frost.lo) }), line: and(esc(icy), say.temp(frost.lo)), cond: "frost", day: frost };
      if (soaked) return { title: say.raw("water_none"), detail: t("water_rain", soaked, { v: say.water(soaked.rain) }), line: say.html("line_water", { when: say.when(soaked) }, { v: say.water(soaked.rain) }), cond: soaked.cond, day: soaked };
    }
    return subject === "all" ? { ...wet, day: one, detail: blind ? say.text("up_to", { v: say.temp(one.hi) }) : same ? say.raw("all_same") : say.text(diff > 0 ? "all_more" : "all_less", { diff: say.diff(diff) }) } : wet;
  }

  /* ------------------------------------------------------------------ */
  /* Weather signs: flat, one or two shapes                              */
  /* ------------------------------------------------------------------ */
  const CLOUD = "M7.2 19h10.3a4.3 4.3 0 0 0 .5-8.57A6.2 6.2 0 0 0 6.2 11.6 3.75 3.75 0 0 0 7.2 19z", RISEN = "M7.2 15.5h10.3a4.3 4.3 0 0 0 .5-8.57A6.2 6.2 0 0 0 6.2 8.1 3.75 3.75 0 0 0 7.2 15.5z", SUN = "#ffd45a", MOON = "#e9ecff", BLUE = "#7fdcf3";
  const cloud = `<path class="c" d="${RISEN}"/>`, drops = (n, long) => `<path d="${Array.from({ length: n }, (_, i) => `M${12.6 + (i - (n - 1) / 2) * 4} 18l${-long * 0.36} ${long}`).join("")}" stroke="${BLUE}" stroke-width="1.9" stroke-linecap="round" fill="none"/>`, flakes = (list) => list.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.35" class="c"/>`).join("");
  const SIGNS = {
    sunny: `<circle cx="12" cy="12" r="6.6" fill="${SUN}"/>`, "clear-night": `<path class="m" d="M19 14.6A7.6 7.6 0 1 1 10.2 4.9a6.2 6.2 0 0 0 8.8 9.7z" fill="${MOON}"/>`,
    partlycloudy: `<circle cx="15.6" cy="8.6" r="5" fill="${SUN}"/><path class="c" d="${CLOUD}"/>`, "partlycloudy-night": `<path class="m" d="M20.6 9.8A5.6 5.6 0 1 1 14 2.9a4.6 4.6 0 0 0 6.6 6.9z" fill="${MOON}"/><path class="c" d="${CLOUD}"/>`, cloudy: `<path class="c" d="${CLOUD}" transform="translate(0 -2)"/>`,
    fog: '<path class="l" d="M4.5 8.5h15M7 12.5h12.5M4.5 16.5h11"/>', windy: '<path class="l" d="M4 9.5h10.2a2.6 2.6 0 1 0-2.4-3.6M4 13h13.6a2.5 2.5 0 1 1-2.4 3.4M4 16.5h6.5"/>',
    rainy: cloud + drops(2, 3.6), pouring: cloud + drops(4, 4.6), snowy: cloud + flakes([[8.4, 19], [12.4, 21.4], [16.4, 19]]), "snowy-rainy": cloud + drops(1, 3.6) + flakes([[8.2, 19.6], [16.6, 19.6]]), hail: cloud + flakes([[8.4, 19], [12.4, 21.4], [16.4, 19]]), lightning: `${cloud}<path d="M13.4 13.4l-3.6 5h3l-1.4 4.4 4.6-6h-3l1.6-3.4z" fill="${SUN}"/>`,
  };
  /* Not a kind of weather in Home Assistant: a warning for the plants */
  SIGNS.frost = '<path d="M12 4v16M5.1 8l13.8 8M5.1 16l13.8-8" stroke="#8fcdf0" stroke-width="2.2" stroke-linecap="round" fill="none"/>';
  Object.assign(SIGNS, { "lightning-rainy": SIGNS.lightning, "windy-variant": SIGNS.windy, exceptional: SIGNS.cloudy });
  const weatherSign = (cond, size = 24) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true">${SIGNS[cond] || SIGNS.cloudy}</svg>`;

  /* ------------------------------------------------------------------ */
  /* The last line of a card, and the turn                               */
  /* ------------------------------------------------------------------ */
  const LINE = 50, LOW = 330, STAY = 3 * MIN;
  const CSS = `
    .last{all:unset;position:relative;box-sizing:border-box;display:flex;align-items:center;gap:10px;width:100%;height:${LINE}px;padding:0 16px;font-size:14px;line-height:20px;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
    .last::before{content:"";position:absolute;left:0;right:0;top:0;height:1px;background:currentColor;opacity:.16}
    .last:focus-visible{outline:2px solid #8fe0f5;outline-offset:-3px}.last[hidden]{display:none}
    .last b{font-weight:500}.last svg{flex:none;display:block;margin:0}.last .say{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.last .go{margin-left:auto;display:flex;align-items:center;gap:7px;font-weight:500;white-space:nowrap}
    .last .c{fill:var(--sign,#fff)}.last .l{fill:none;stroke:var(--sign,#fff);stroke-width:2;stroke-linecap:round}.last.light .m{fill:#8f9bd8}
    .last.narrow .go span{display:none}
    :host{position:relative}.other{position:absolute;inset:0;z-index:2}.other>*{height:100%}
  `;
  const TURN = '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 7.5A6.3 6.3 0 0 1 14.6 6M15 10.5A6.3 6.3 0 0 1 3.4 12M14.9 2.6V6.2h-3.6M3.1 15.4v-3.6h3.6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const styled = (root) => { const s = document.createElement("style"); s.textContent = CSS; root.append(s); };

  /* The line itself: a button. `paint(html, floor, width)` fills it. `floor` is the color the card ends with, as hex, "" for the color of the theme. */
  function lastLine(root, go) {
    const b = document.createElement("button"), run = (e) => { e.preventDefault(); e.stopPropagation(); go(); };
    if (!root._last) { root._last = true; styled(root); }
    b.type = "button"; b.addEventListener("click", run);
    /* The cards listen for keys, too: this one stays here */
    b.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") run(e); });
    b.paint = (say, words, floor, width) => {
      b.setAttribute("aria-label", [say.replace(/<[^>]*>/g, ""), words].filter(Boolean).join(", ").replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"'));
      const [r, g, q] = floor ? [1, 3, 5].map((i) => parseInt(floor.slice(i, i + 2), 16)) : [0, 0, 0], light = !floor || 0.3 * r + 0.59 * g + 0.11 * q > 150;
      b.className = `last${light ? " light" : ""}${width < 330 ? " narrow" : ""}`;
      b.style.background = floor || "none"; b.style.color = floor ? (light ? "#0d2230" : "#ffffff") : ""; b.style.setProperty("--sign", floor ? (light ? "#5f7f92" : "#ffffff") : "#a3b3c2");
      put(b, `${say}<span class="go"><span>${esc(words)}</span>${TURN}</span>`);
    };
    return b;
  }

  class Turn {
    constructor(card, subject, o) {
      Object.assign(this, { card, subject, o, on: false });
      /* Weather cards bring their own forecast. The others get one here. */
      this.own = !(card._forecast instanceof Forecast);
      this.reader = this.own ? new Forecast(() => (o.ahead ? card._draw() : this.draw())) : card._forecast;
    }
    get wanted() { const c = this.card._config; return !!(c && c.weather_entity && c.forecast !== false && this.card._hass); }
    watch() { const c = this.card; if (this.own && c.isConnected && c._hass) this.reader.watch(c._hass, this.wanted ? c._config.weather_entity : null); }
    stop() { if (this.own) this.reader.stop(); if (this.on) this.turn(false, true); }
    get place() { const c = this.card, h = c._hass.config || {}, p = c._place ? c._place() : {}; return { lat: p.lat ?? h.latitude, lon: p.lon ?? h.longitude, tz: p.tz || h.time_zone || Intl.DateTimeFormat().resolvedOptions().timeZone }; }
    get now() { return this.card.previewNow || Date.now(); }
    /* The clouds at a moment of the next days, for cards that draw them on their front. null: nobody knows. */
    cloud(t) { const d = this.wanted && this.reader.days(this.now, this.place.tz, 3).find((q) => t >= q.from && t < q.to); return d ? Heaven.cloud(d, t) : null; }
    get units() { return this.o.units ? this.o.units(this.card) : {}; }

    /* The last line says what comes next */
    draw() {
      const { card, reader } = this, root = card.shadowRoot, box = root.querySelector("ha-card");
      if (!this.wanted || !box) { if (this.line) this.line.remove(); if (this.on) this.turn(false, true); return; }
      const c = card._config, { lat, lon, tz } = this.place, say = new Say(card._hass, { language: c.language, ...this.units }, reader.state, tz), days = reader.days(this.now, tz, clamp(Math.round(+c.forecast_days) || 7, 2, 16)), told = days.some((d) => d.i) ? foretell(this.subject, { days, say, now: this.now, lat, lon }) : null;
      this.line = this.line || lastLine(root, () => this.turn(true));
      this.line.paint(`${told ? weatherSign(told.cond) : ""}<span class="say">${told ? told.line : esc(say.raw(reader.waiting ? "wait" : "none"))}</span>`, say.raw("next"), this.o.floor && !calmOf(card._config) ? this.o.floor(card) || "" : "", card._width || 400);
      if (this.o.edge) { this.line.style.margin = `${this.o.edge}px ${-this.o.edge}px ${-this.o.edge}px`; this.line.style.width = `calc(100% + ${2 * this.o.edge}px)`; }
      if (this.line.parentNode !== box) box.append(this.line);
      if (this.on) this.show();
    }

    /* The other side: the forecast card, as high as this one */
    show() {
      const { card, back } = this, c = card._config, plain = this.o.plain ? this.o.plain(card) : c.look === "plain", title = card._place ? card._place().title : card._title();
      const config = { type: "custom:mai-ha-forecast-card", weather_entity: c.weather_entity, focus: this.subject, calm_elements: calmOf(c) || "none", forecast_color: c.forecast_color || "none", look: plain ? "plain" : "landscape", days: c.forecast_days, language: c.language, motion: ["calm", "still"].includes(c.motion) ? c.motion : "full", name: title || "", show_header: !!title && c.show_header !== false, ...this.units }, key = JSON.stringify(config);
      back.previewNow = card.previewNow; back.place = this.place;
      if (key !== this.key) { this.key = key; back.setConfig(config); }
      back.hass = card._hass;
    }
    turn(on, fast) {
      const { card } = this, root = card.shadowRoot, front = root.getElementById("out") || root.querySelector("ha-card");
      if (on === this.on || (on && !customElements.get("mai-ha-forecast-card"))) return;
      this.on = on; clearTimeout(this.timer);
      if (on) {
        /* Turned again before the last turn has finished */
        if (this.other) this.other.remove();
        this.key = "";
        this.other = document.createElement("div"); this.other.className = "other"; this.back = document.createElement("mai-ha-forecast-card"); this.back.asBack(() => this.turn(false));
        /* It goes back by itself when nobody touches it anymore */
        const wait = () => { clearTimeout(this.timer); this.timer = setTimeout(() => this.turn(false), STAY); };
        for (const k of ["pointerdown", "keydown"]) this.other.addEventListener(k, (e) => { wait(); if (e.key === "Escape") { e.stopPropagation(); this.turn(false); } });
        /* A very low card grows for as long as it is turned */
        if (card.offsetHeight < LOW) card.style.minHeight = `${LOW}px`;
        this.show(); this.other.append(this.back); root.append(this.other); wait();
      }
      const gone = this.other, done = () => { if (!on) { gone.remove(); card.style.minHeight = ""; if (card._run && card._view) card._run(); } }, focus = (node) => node && node.focus && node.focus({ preventScroll: true });
      flip(this, on ? front : gone, on ? gone : front, on ? 1 : -1, fast || !card.isConnected || card._config.motion === "still" || matchMedia("(prefers-reduced-motion:reduce)").matches, () => { if (!fast) focus(on ? this.back.last : this.line); }, done);
    }
  }
  /* One side turns away, then the other one turns up. At rest nothing stays behind: no transforms, no hidden buttons to reach. */
  function flip(turn, from, to, way, still, half, done) {
    const run = (turn.run = (turn.run || 0) + 1), see = (node, on) => { node.style.visibility = on ? "" : "hidden"; node.inert = !on; };
    const spin = (node, a, b, ms, easing, then) => { const q = node.animate([a, b].map((deg) => ({ transform: `perspective(1400px) rotateY(${deg}deg)` })), { duration: ms, easing }); turn.spin = q; q.onfinish = () => { if (run === turn.run) then(); }; };
    if (turn.spin) { turn.spin.cancel(); turn.spin = null; }
    turn.card.style.zIndex = "";
    see(from, false); see(to, true);
    if (still || !from.animate) { half(); done(); return; }
    from.style.visibility = ""; to.style.visibility = "hidden";
    turn.card.style.zIndex = "1";
    spin(from, 0, 90 * way, 230, "cubic-bezier(.5,0,.9,.6)", () => { see(from, false); see(to, true); half(); spin(to, -90 * way, 0, 330, "cubic-bezier(.1,.5,.3,1)", () => { turn.spin = null; turn.card.style.zIndex = ""; done(); }); });
  }

  /* Gives a card its last line and the forecast on its back. The card itself knows nothing about it. About a card it needs to know:
       floor(card)    the color its picture ends with, as hex, "" for the color of the theme
       plain(card)    whether it has the look of the theme, then its back has it, too
       units(card)    the units it shows, for the numbers of the forecast
       edge           how far it keeps its content away from its border, in pixels
       ahead          true when its front shows something of the forecast, too: then it is drawn again with every new one */
  function turning(Card, subject, o = {}) {
    const draw = Card.prototype._draw ? "_draw" : "_update";
    class Turning extends Card {
      constructor() {
        super();
        this._turn = new Turn(this, subject, o);
        /* What nobody sees doesn't move */
        if (this._seen !== undefined) { let seen = this._seen; Object.defineProperty(this, "_seen", { get: () => seen && !this._turn.on, set: (v) => { seen = v; } }); }
      }
      static getStubConfig(hass) { return withWeather(hass, super.getStubConfig(hass)); }
      setConfig(config) { super.setConfig(config); this._turn.watch(); }
      get hass() { return this._hass; }
      set hass(hass) { super.hass = hass; this._turn.watch(); if (this._turn.on) this._turn.back.hass = hass; }
      connectedCallback() { super.connectedCallback(); this._turn.watch(); }
      disconnectedCallback() { super.disconnectedCallback(); this._turn.stop(); }
      getCardSize() { return super.getCardSize() + (this._turn.wanted ? 1 : 0); }
      [draw]() {
        const t = this._turn, held = t && t.line && this.shadowRoot.activeElement === t.line;
        super[draw]();
        if (!t || !this._config || !this._hass || !this.isConnected || !this._width) return;
        t.draw();
        if (held) t.line.focus({ preventScroll: true });
      }
    }
    return Turning;
  }

  /* ------------------------------------------------------------------ */
  /* Settings                                                            */
  /* ------------------------------------------------------------------ */
  /* A new card starts with the first weather service that has a forecast, days and hours before days only */
  function withWeather(hass, config = {}) {
    const can = (s) => (+(s.attributes || {}).supported_features || 0) & 7, worth = (s) => (can(s) & 5 ? 1 : 0) + (can(s) & 2 ? 1 : 0);
    const found = Object.values((hass && hass.states) || {}).filter((s) => s.entity_id.startsWith("weather.") && can(s)).sort((a, b) => worth(b) - worth(a))[0];
    return found && !config.weather_entity ? { ...config, weather_entity: found.entity_id } : config;
  }
  /* The part of the visual editor that all cards share */
  const forecastForm = (E, ...more) => ({ type: "expandable", title: E._forecast, icon: "mdi:weather-partly-rainy", schema: [
    { name: "weather_entity", selector: { entity: { filter: [{ domain: "weather" }] } } }, { name: "forecast", selector: { boolean: {} } }, { name: "forecast_days", selector: { number: { min: 2, max: 16, step: 1, mode: "box" } } }, colorForm(E), ...more,
  ] });

  Object.assign(Forecast, { read, isWet, nextRain, stormOf, SNOW, STORM, LINE });
  return { Forecast, Say, Heaven, foretell, lastLine, turning, forecastForm, withWeather, weatherSign };
})();
