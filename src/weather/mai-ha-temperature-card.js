/*
 * mAI HA Temperature Card
 * Two values, kept apart: the air, compared with yesterday and the day before, and what it feels like,
 * from sun (black globe), wind and humidity.
 */
{
  const TEXTS = {
    en: {
      much_warmer: "Much warmer today", warmer: "Warmer today", same: "Like yesterday", colder: "Colder today", much_colder: "Much colder today",
      damper: "More humid today", drier: "Drier today",
      level_freezing: "Freezing", level_cold: "Cold", level_chilly: "Chilly", level_mild: "Mild", level_warm: "Warm", level_hot: "Hot",
      detail_more: "{diff} more than yesterday at this time", detail_less: "{diff} less than yesterday at this time", detail_same: "The same as yesterday at this time", detail_none: "No values from yesterday yet",
      note_air: "air", note_humidity: "humidity {humidity}", note_max: "max {max}",
      feels_like: "Feels like", feels_deadly_cold: "Dangerous cold", feels_very_cold: "Very cold", feels_cold: "Cold", feels_chilly: "Chilly", feels_cool: "Cool", feels_good: "Comfortable", feels_warm: "Warm", feels_hot: "Hot", feels_very_hot: "Very hot", feels_deadly_hot: "Dangerous heat",
      sun_adds: "the sun adds {n}", sky_takes: "the clear sky takes {n}", wind_takes: "the wind takes {n}", damp_adds: "humidity adds {n}", dry_takes: "dry air takes {n}", why_none: "About the same as the air", why_colder: "{n} colder than the air", why_warmer: "{n} warmer than the air", why_station: "As your station works it out",
      step_air: "Air", step_sun: "Sun", step_sky: "Night sky", step_humidity: "Humidity", step_wind: "Wind",
      day_0: "Today", day_1: "Yesterday", day_2: "{weekday}", last_0: "Last 24 h", last_1: "24 h before", last_2: "48 h before",
      humidity: "Humidity {humidity}", dew: "dew point {dew}",
      field_min: "Lowest today", field_max: "Highest today", field_average: "Average today", field_dew: "Dew point", field_humidity: "Humidity", field_yesterday: "Yesterday now", field_before: "{weekday} now",
      field_shade: "Feels, in the shade", field_sun: "Feels, in the sun", field_feels_max: "Felt at most", field_feels_min: "Felt at least", field_globe: "Black globe", field_wbgt: "WBGT", field_radiant: "Radiant heat", field_station: "Station says", field_wind: "Wind",
      now: "Now",
      alert_title: "Heat stress", alert_msg: "Drink, slow down. {shade} in the shade.", alert_title_cold: "Bitter cold", alert_msg_cold: "Cover your hands and face.", alert_title_frost: "Frost risk", alert_msg_frost: "{temperature} now. Cover the plants.",
      no_sensor: "Choose a temperature sensor in the card settings.",
    },
    it: {
      much_warmer: "Oggi molto più caldo", warmer: "Oggi più caldo", same: "Come ieri", colder: "Oggi più freddo", much_colder: "Oggi molto più freddo",
      damper: "Oggi più umido", drier: "Oggi più secco",
      level_freezing: "Sotto zero", level_cold: "Freddo", level_chilly: "Fresco", level_mild: "Mite", level_warm: "Caldo", level_hot: "Molto caldo",
      detail_more: "{diff} in più di ieri a quest'ora", detail_less: "{diff} in meno di ieri a quest'ora", detail_same: "Uguale a ieri a quest'ora", detail_none: "Ancora nessun valore di ieri",
      note_air: "aria", note_humidity: "umidità {humidity}", note_max: "massima {max}",
      feels_like: "Percepita", feels_deadly_cold: "Freddo pericoloso", feels_very_cold: "Molto freddo", feels_cold: "Freddo", feels_chilly: "Freddino", feels_cool: "Fresco", feels_good: "Piacevole", feels_warm: "Tiepido", feels_hot: "Caldo", feels_very_hot: "Molto caldo", feels_deadly_hot: "Caldo pericoloso",
      sun_adds: "il sole aggiunge {n}", sky_takes: "il cielo sereno toglie {n}", wind_takes: "il vento toglie {n}", damp_adds: "l'umidità aggiunge {n}", dry_takes: "l'aria secca toglie {n}", why_none: "Più o meno come l'aria", why_colder: "{n} più freddo dell'aria", why_warmer: "{n} più caldo dell'aria", why_station: "Calcolata dalla tua stazione",
      step_air: "Aria", step_sun: "Sole", step_sky: "Cielo notturno", step_humidity: "Umidità", step_wind: "Vento",
      day_0: "Oggi", day_1: "Ieri", day_2: "{weekday}", last_0: "Ultime 24 h", last_1: "24 h prima", last_2: "48 h prima",
      humidity: "Umidità {humidity}", dew: "punto di rugiada {dew}",
      field_min: "Minima oggi", field_max: "Massima oggi", field_average: "Media oggi", field_dew: "Punto di rugiada", field_humidity: "Umidità", field_yesterday: "Ieri a quest'ora", field_before: "{weekday} a quest'ora",
      field_shade: "Percepita all'ombra", field_sun: "Percepita al sole", field_feels_max: "Percepita massima", field_feels_min: "Percepita minima", field_globe: "Globo nero", field_wbgt: "WBGT", field_radiant: "Calore radiante", field_station: "Per la stazione", field_wind: "Vento",
      now: "Ora",
      alert_title: "Stress da caldo", alert_msg: "Bevi, rallenta. {shade} all'ombra.", alert_title_cold: "Freddo pungente", alert_msg_cold: "Copri mani e viso.", alert_title_frost: "Rischio gelo", alert_msg_frost: "{temperature} adesso. Copri le piante.",
      no_sensor: "Scegli un sensore di temperatura nelle impostazioni della card.",
    },
  };
  /* Up to which perceived temperature each word goes. Close to the classes of thermal stress used in Europe (UTCI). */
  const FEELS = [[-27, "deadly_cold"], [-13, "very_cold"], [0, "cold"], [9, "chilly"], [16, "cool"], [26, "good"], [30, "warm"], [35, "hot"], [41, "very_hot"], [Infinity, "deadly_hot"]];
  const FIELDS = ["min", "max", "average", "dew", "humidity", "yesterday", "before", "shade", "sun", "feels_max", "feels_min", "globe", "wbgt", "radiant", "station", "wind"];
  const GROUPS = {
    words: ["much_warmer", "warmer", "same", "colder", "much_colder", "damper", "drier", "level_freezing", "level_cold", "level_chilly", "level_mild", "level_warm", "level_hot", "detail_more", "detail_less", "detail_same", "detail_none", "note_air", "note_humidity", "note_max"],
    feels: ["feels_like", ...FEELS.map(([, k]) => `feels_${k}`), "sun_adds", "sky_takes", "wind_takes", "damp_adds", "dry_takes", "why_none", "why_colder", "why_warmer", "why_station", "step_air", "step_sun", "step_sky", "step_humidity", "step_wind"],
    values: ["day_0", "day_1", "day_2", "last_0", "last_1", "last_2", "humidity", "dew", ...FIELDS.map((k) => `field_${k}`), "now"],
    alert: ["alert_title", "alert_msg", "alert_title_cold", "alert_msg_cold", "alert_title_frost", "alert_msg_frost"],
  };
  const EDITOR = {
    en: {
      temp_entity: "Temperature", humidity_entity: "Humidity", wind_entity: "Wind speed", globe_entity: "Black globe temperature (BGT)", feels_entity: "Feels like of your station (optional)", wbgt_entity: "WBGT (optional)", globe_size: "Size of the globe (mm)",
      feels: "Feels like", feels_sun: "In the sun, with the black globe", feels_shade: "In the shade", feels_station: "As my station says", feels_none: "Hidden", steps: "Show how it adds up: sun, humidity, wind",
      ridges: "Ridges", lines: "Lines", stripes: "Stripes", layout: "Chart", both: "Temperature and humidity", temperature: "Temperature only", humidity: "Humidity only", none: "No chart",
      window: "Compare", window_day: "Midnight to midnight", window_rolling: "The last 24 hours", units_C: "Celsius", units_F: "Fahrenheit", days: "The three days, with lowest and highest",
      field_before: "Two days ago now", heat_from: "Heat from (°C, perceived)", cold_from: "Cold from (°C, perceived)", frost: "Warn about frost, too", frost_from: "Frost from (°C, air)",
      _feels: "Feels like", _t_words: "Title texts", _t_feels: "Texts for feels like", _t_values: "Names of the values", _t_alert: "Warning texts",
    },
    it: {
      temp_entity: "Temperatura", humidity_entity: "Umidità", wind_entity: "Velocità del vento", globe_entity: "Temperatura del globo nero (BGT)", feels_entity: "Percepita della stazione (facoltativa)", wbgt_entity: "WBGT (facoltativo)", globe_size: "Diametro del globo (mm)",
      feels: "Percepita", feels_sun: "Al sole, con il globo nero", feels_shade: "All'ombra", feels_station: "Come dice la stazione", feels_none: "Nascosta", steps: "Mostra come si arriva al valore: sole, umidità, vento",
      ridges: "Crinali", lines: "Linee", stripes: "Strisce", layout: "Grafico", both: "Temperatura e umidità", temperature: "Solo temperatura", humidity: "Solo umidità", none: "Nessun grafico",
      window: "Confronta", window_day: "Da mezzanotte a mezzanotte", window_rolling: "Le ultime 24 ore", units_C: "Celsius", units_F: "Fahrenheit", days: "I tre giorni, con minima e massima",
      field_before: "Due giorni fa a quest'ora", heat_from: "Caldo da (°C, percepiti)", cold_from: "Freddo da (°C, percepiti)", frost: "Avvisa anche per il gelo", frost_from: "Gelo da (°C, aria)",
      _feels: "Percepita", _t_words: "Testi del titolo", _t_feels: "Testi della percepita", _t_values: "Nomi dei valori", _t_alert: "Testi avviso",
    },
  };
  const OPTIONS = {
    feels: ["sun", "shade", "station", "none"], look: ["ridges", "lines", "stripes", "plain"], layout: ["both", "temperature", "humidity", "none"], window: ["day", "rolling"], motion: MOTIONS, language: LANGUAGES, units: ["auto", "C", "F"],
    fields: FIELDS,
  };
  const DEFAULTS = { feels: "sun", steps: false, globe_size: 60, look: "ridges", layout: "both", window: "day", motion: "full", language: "auto", units: "auto", show_header: true, days: true, fields: [], alert: true, heat_from: 35, cold_from: -13, frost: false, frost_from: 3, alert_color: "level" };
  const OUT = /outdoor|outside|estern/;
  const SENSORS = {
    globe_entity: { offer: true, base: "temp", kind: [], must: true, yes: /black ?globe|globe ?temp|\bbgt\b|globo/, no: /wbgt|wet/ },
    wbgt_entity: { base: "temp", kind: [], must: true, yes: /wbgt|wet ?bulb ?globe/ },
    feels_entity: { base: "temp", kind: ["temperature"], must: true, yes: /feels|apparent|percepi/, no: /indoor/ },
    temp_entity: { main: true, base: "temp", kind: ["temperature"], yes: /outdoor temp|outside temp|temperatur\S* (estern|outdoor)|^temp/, best: OUT, no: /indoor|intern|dew|rugiada|feels|apparent|percepi|chill|heat index|globe|globo|bgt|wbgt|soil|suolo|water|acqua|\bch ?\d|cpu|wet ?bulb/ },
    humidity_entity: { main: true, kind: ["humidity"], yes: /outdoor hum|outside hum|umidit\S* estern/, best: OUT, no: /indoor|intern|soil|suolo|leaf|\bch ?\d/ },
    wind_entity: { base: "speed", kind: ["wind_speed"], yes: /wind ?speed|velocit\S* (del )?vento/, no: /gust|raffic|max|avg|average|media|10 ?m/ },
  };
  const LEVELS = [[0, "freezing"], [7, "cold"], [13, "chilly"], [19, "mild"], [26, "warm"], [Infinity, "hot"]];
  const WET = [[20, "#d8f3f8"], [45, "#9fe2ee"], [65, "#5fbdd3"], [82, "#2787a5"], [100, "#0f4d68"]];
  const N = 96, HUM = "#74cfe2", WARM = "#e4632c", COOL = "#2389b3", COLD = "#8fb6ff", LIGHT = "#fff3c4", GLOBE = "#0c111a";

  /* The three days to compare, today first: from, to */
  const daysOf = (now, tz, rolling) => [0, 1, 2].map((i) => (rolling ? [now - (i + 1) * DAY, now - i * DAY] : [dayStart(now, tz, -i), dayStart(now, tz, -i) + DAY]));
  /* Which word fits a difference in °C (or in percent for the humidity) */
  const compare = (d, wet) => (d === null ? null : wet ? (d >= 4 ? "damper" : d <= -4 ? "drier" : "same") : d >= 5 ? "much_warmer" : d >= 0.8 ? "warmer" : d <= -5 ? "much_colder" : d <= -0.8 ? "colder" : "same");

  /* ---- Perceived temperature ---- */
  const SIGMA = 5.67e-8, ZERO = 273.15;
  /* The heat that comes from everything around (sun, sky, walls), as a temperature. ISO 7726, black globe of `size` meters: Ecowitt's has 0.06, the one in the standard 0.15. */
  function radiant(globe, air, wind, size = 0.06) {
    const h = Math.max(1.4 * (Math.abs(globe - air) / size) ** 0.25, (6.3 * wind ** 0.6) / size ** 0.4);
    return Math.max(0, (globe + ZERO) ** 4 + (h / (0.95 * SIGMA)) * (globe - air)) ** 0.25 - ZERO;
  }
  /* Steadman's apparent temperature, the formula of the Australian weather service: air + humidity + wind + sun.
     A person takes in about half of what a black ball does: skin and clothes reflect some, and one side is always turned away. */
  function perceive(t, rh, wind, globe = null, size = 0.06) {
    const damp = 0.348 * vapor(t, rh) - 4.25, air = -0.7 * wind, tr = globe === null ? null : radiant(globe, t, wind, size);
    const sun = tr === null ? 0 : (0.7 * 0.5 * SIGMA * ((tr + ZERO) ** 4 - (t + ZERO) ** 4)) / (wind + 10);
    return { feels: t + damp + air + sun, shade: t + damp + air, sun, damp, wind: air, radiant: tr };
  }
  const levelOf = (v) => FEELS.find(([k]) => v < k)[1];

  /* Air that flows from the left around a ball. The lines are short pieces of the way the air takes. */
  class Flow {
    constructor() { this.list = []; this.n = 0; }
    draw(g, dt, { w, x0, y0, y1, cx, cy, r, wind, color, still }) {
      const force = clamp(wind / 12), speed = lerp(9, 170, force ** 0.7), many = Math.round(clamp(lerp(11, 40, force ** 0.8) * ((w - x0) / 220), 9, 60)), reach = lerp(24, 120, force), R = r + 5;
      const field = (x, y) => { const a = x - cx, b = y - cy, q = Math.max(R * R, a * a + b * b), k = (R * R) / (q * q); return [1 - k * (a * a - b * b), -2 * k * a * b]; };
      const born = (q, first) => { const i = ++this.n; q.x = lerp(x0, w * (first ? 1.1 : 0.9), hash(i * 1.7)); q.y = lerp(y0, y1, (i * 0.618) % 1); q.age = first ? (still ? 0.5 : hash(i * 3.1)) : 0; q.life = lerp(2.2, 4.4, hash(i * 4.7)); q.size = lerp(0.6, 1.25, hash(i * 5.3)); return q; };
      while (this.list.length < many) this.list.push(born({}, true));
      this.list.length = many; g.lineCap = "round"; g.lineJoin = "round"; g.setLineDash([]);
      for (const q of this.list) {
        const [u, z] = field(q.x, q.y); q.x += u * speed * q.size * dt; q.y += z * speed * q.size * dt; q.age += dt / q.life;
        if (q.age >= 1 || q.x > w + reach) born(q);
        if (Math.hypot(q.x - cx, q.y - cy) < R + 1) continue;
        g.strokeStyle = rgba(color, Math.sin(clamp(q.age) * Math.PI) * lerp(0.14, 0.46, (q.size - 0.6) / 0.65)); g.lineWidth = 0.8 + q.size * 0.7;
        g.beginPath(); g.moveTo(q.x, q.y);
        for (let i = 0, x = q.x, y = q.y; i < 12; i++) { const [a, b] = field(x, y), l = Math.hypot(a, b) || 1; x -= ((a / l) * reach * q.size) / 12; y -= ((b / l) * reach * q.size) / 12; if (x < x0) break; g.lineTo(x, y); }
        g.stroke();
      }
    }
  }

  const PART = `.feels{position:absolute;left:0;right:0;bottom:0;z-index:1;box-sizing:border-box;padding:0 16px;display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;column-gap:16px}
  .feels .big{white-space:normal;line-height:29px;margin:1px 0 3px}.feels .sub{opacity:.94;text-wrap:balance}
  .feels .globe{display:grid;place-items:center;color:#fff;font-weight:500;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
  .feels .steps{grid-column:1/-1;display:grid;grid-auto-flow:column;grid-auto-columns:auto;justify-content:space-between;gap:8px;align-self:start;font-size:15px;font-weight:500;line-height:20px;font-variant-numeric:tabular-nums}.feels .steps span{display:block;font-size:12px;font-weight:400;line-height:16px;opacity:.86}`;

  class MaiHaTemperatureCard extends WeatherCard {
    constructor() {
      super(); this._flow = new Flow();
      const style = document.createElement("style"), part = document.createElement("div");
      style.textContent = PART; part.className = "feels"; part.id = "feels"; this.shadowRoot.append(style); this._$.scene.append(part); this._$.feels = part;
    }

    /* The history of the temperature and the humidity, and of the wind and the globe when the highest or lowest felt value is shown */
    want(now, tz) {
      const c = this._config, from = daysOf(now, tz, c.window === "rolling")[2][0], today = dayStart(now, tz), felt = (c.fields || []).some((k) => /^feels_/.test(k));
      return [{ id: c.temp_entity, from }, { id: c.humidity_entity, from }, ...(felt ? ["wind_entity", "globe_entity"].map((k) => ({ id: c[k], from: today })) : [])];
    }

    /* What it feels like now: value, word, reasons */
    _felt(now, tz, t, rh) {
      const c = this._config, wind = this._get("wind_entity"), globe = this._get("globe_entity"), said = this._get("feels_entity"), size = clamp(+c.globe_size || 60, 20, 400) / 1000, P = known(t) && known(rh) ? perceive(t, rh, wind || 0, globe, size) : null;
      const station = known(said) && (c.feels === "station" || !P), shade = c.feels === "shade", value = station ? said : P ? (shade ? P.shade : P.feels) : null, sun = P && !shade ? P.sun : 0, whole = (v) => this._diff(Math.abs(v), 0, false);
      /* The two things that matter most, in words */
      const parts = P && !station ? [[sun, "sun_adds", "sky_takes"], [P.wind, "", "wind_takes"], [P.damp, "damp_adds", rh < 45 ? "dry_takes" : ""]].map(([v, up, down]) => ({ v: Math.abs(v), k: v > 0 ? up : down })).filter((q) => q.k && q.v >= 0.95).sort((a, b) => b.v - a.v).slice(0, 2).map((q) => this._tr(q.k, { n: whole(q.v) })).join(", ") : "";
      const why = station ? this._raw("why_station") : parts ? parts[0].toUpperCase() + parts.slice(1) : value === null ? "" : Math.abs(value - t) < 0.95 ? this._raw("why_none") : this._tr(value < t ? "why_colder" : "why_warmer", { n: whole(value - t) });
      const step = (k, v) => ({ label: this._raw(`step_${k}`), value: this._diff(v, 1) }), steps = P && !station ? [{ label: this._raw("step_air"), value: this._deg(t) }, ...(shade || !known(globe) ? [] : [step(sun < 0 ? "sky" : "sun", sun)]), step("humidity", P.damp), ...(c.wind_entity ? [step("wind", P.wind)] : [])] : [];
      /* The highest and lowest felt value of today, only when somebody asks for it */
      let low = value, high = value;
      if (P && (c.fields || []).some((k) => /^feels_/.test(k))) {
        const from = dayStart(now, tz), n = Math.max(4, Math.round((now - from) / (15 * MIN))), row = (k) => slots(this._list(k), from, now, n), H = row("humidity_entity"), W = row("wind_entity"), G = row("globe_entity");
        row("temp_entity").forEach((v, i) => { if (v === null || H[i] === null || (c.globe_entity && !shade && G[i] === null)) return; const p = perceive(v, H[i], W[i] || 0, shade ? null : G[i], size).feels; low = Math.min(low, p); high = Math.max(high, p); });
      }
      return { value, P, wind: wind || 0, globe, said, why, steps, low, high, word: known(value) ? this._raw(`feels_${levelOf(value)}`) : "-", gain: P && known(globe) && !shade && !station ? clamp((P.radiant - t) / 52, -0.4, 1) : 0, id: station ? c.feels_entity : c.globe_entity || c.feels_entity || c.temp_entity };
    }

    model(now, tz) {
      const c = this._config, onlyWet = c.layout === "humidity" || !c.temp_entity, onlyTemp = c.layout === "temperature" || !c.humidity_entity, bare = c.layout === "none";
      if (!c.temp_entity && !c.humidity_entity) return null;
      const days = daysOf(now, tz, c.window === "rolling"), T = this._list("temp_entity"), H = this._list("humidity_entity"), t = this._get("temp_entity"), h = this._get("humidity_entity"), F = c.temp_entity ? this._felt(now, tz, t, h) : null, felt = F && c.feels !== "none" && known(F.value) ? F : null;
      const cut = (list, v) => days.map(([a, b], i) => { const s = slots(list.filter((q) => q.t <= now), a, b, N); if (i === 0 && known(v)) { const k = Math.min(N - 1, Math.floor(((now - a) / (b - a)) * N)); s[k] = v; for (let j = k + 1; j < N; j++) s[j] = null; } return s; });
      const temps = cut(T, t), wets = cut(H, h), R = days.map(([a, b]) => range(T, a, Math.min(b, now))), W = days.map(([a, b]) => range(H, a, Math.min(b, now)));
      const old = onlyWet ? around(H, now - DAY) : around(T, now - DAY), older = onlyWet ? around(H, now - 2 * DAY) : around(T, now - 2 * DAY), here = onlyWet ? h : t, diff = known(old) && known(here) ? here - old : null;
      const wet = (v) => (known(v) ? `${this._number(v)}%` : "-"), word = compare(diff, onlyWet), gap = diff === null ? "" : onlyWet ? wet(Math.abs(diff)) : this._diff(Math.abs(diff), 1, false), weekday = this._day(now - 2 * DAY, tz, { weekday: "long" });
      const flat = diff !== null && (onlyWet ? Math.abs(diff) < 0.5 : Math.abs(this._isF() ? diff * 1.8 : diff) < 0.05), top = R[0] ? Math.max(R[0].max.v, t ?? -99) : t, low = R[0] ? Math.min(R[0].min.v, t ?? 99) : t, P = F && F.P, dew = known(t) && known(h) ? this._deg(dewPoint(t, h)) : "-";
      const vars = { diff: gap, weekday, temperature: this._deg(t), humidity: wet(h), max: this._deg(top), dew, shade: this._deg(P && P.shade) };
      const round = this._width < 350 ? 0 : 1, span = (r, f) => (r ? `${f(r.min.v)} – ${f(r.max.v)}` : "-"), names = days.map((d, i) => this._tr(`${c.window === "rolling" ? "last" : "day"}_${i}`, vars));
      const speed = () => { const u = this._unitOf(c.wind_entity), s = SPEED[u] ? u : "km/h"; return F && c.wind_entity && known(this._get("wind_entity")) ? `${this._number(F.wind * SPEED[s], s === "m/s" ? 1 : 0)}\u00a0${s}` : "-"; }, wbgt = this._get("wbgt_entity") ?? (P && known(F.globe) ? 0.7 * wetBulb(t, h) + 0.2 * F.globe + 0.1 * t : null);
      const value = { min: this._deg(low), max: this._deg(top), average: this._deg(R[0] && R[0].mean), dew, humidity: wet(h), yesterday: onlyWet ? wet(old) : this._deg(old), before: onlyWet ? wet(older) : this._deg(older), shade: vars.shade, sun: this._deg(P && known(F.globe) ? P.feels : null), feels_max: this._deg(F && F.high), feels_min: this._deg(F && F.low), globe: this._deg(F && F.globe), wbgt: this._deg(wbgt), radiant: this._deg(P && P.radiant, 0), station: this._deg(F && F.said), wind: speed() };
      const id = onlyWet ? c.humidity_entity : c.temp_entity, ids = { humidity: c.humidity_entity, dew: c.humidity_entity, sun: c.globe_entity, feels_max: c.globe_entity, feels_min: c.globe_entity, globe: c.globe_entity, radiant: c.globe_entity, wbgt: c.wbgt_entity, station: c.feels_entity, wind: c.wind_entity };
      /* The three days double as the legend, so each one gets the color of its line */
      const plain = c.look === "plain", ink = plain ? this._ink : "#ffffff", lines = [plain ? (onlyWet ? COOL : WARM) : onlyWet ? HUM : heat(t ?? 10), rgba(ink, plain ? 0.6 : 0.78), rgba(ink, 0.42)];
      const feels = felt && felt.value, hot = known(feels) && feels >= +c.heat_from, cold = known(feels) && feels <= +c.cold_from, frost = c.frost && known(t) && t <= +c.frost_from;
      const bar = (level, key) => ({ level, title: this._tr(`alert_title${key}`, vars), text: this._tr(`alert_msg${key}`, vars) });
      return {
        now, tz, days, temps, wets, t, h, onlyWet, onlyTemp, bare, names, felt,
        head: {
          title: word ? this._raw(word) : known(t) ? this._raw(`level_${LEVELS.find(([k]) => t <= k)[1]}`) : "-", detail: diff === null ? this._raw("detail_none") : this._tr(flat ? "detail_same" : diff > 0 ? "detail_more" : "detail_less", vars),
          num: onlyWet ? wet(h) : this._deg(t, 1, true), of: onlyWet ? (known(t) ? this._deg(t, 1, true) : "") : felt ? this._raw("note_air") : known(h) ? this._tr("note_humidity", vars) : this._tr("note_max", vars), id,
        },
        legend: c.days && !bare ? names.map((label, i) => ({ label, color: c.look === "stripes" ? null : lines[i], dotted: i === 2 && c.look !== "ridges", value: onlyWet ? span(W[i], wet) : span(R[i], (v) => this._deg(v, round)), id })) : [],
        extra: (c.fields || []).map((k) => ({ label: this._tr(`field_${k}`, vars), value: value[k], id: ids[k] || id })),
        wetNow: known(h) ? this._tr("humidity", vars) : "", dewNow: known(t) && known(h) ? this._tr("dew", vars) : "",
        alert: c.alert && (hot || cold) ? (hot ? bar(feels >= 46 ? "purple" : feels >= 38 ? "red" : "orange", "") : bar(feels <= -27 ? "purple" : "blue", "_cold")) : frost ? bar(t <= 0 ? "blue" : "yellow", "_frost") : null,
        get cells() { return [...this.legend, ...this.extra]; },
      };
    }

    /* Room for a chart between the lowest and highest value of the three days */
    _scale(rows, least, pad) {
      const all = rows.flat().filter(known);
      if (!all.length) return { lo: 0, hi: 1 };
      const a = Math.min(...all), b = Math.max(...all), size = Math.max(least, b - a), mid = (a + b) / 2, lo = Math.min(a, mid - size / 2), hi = Math.max(b, mid + size / 2);
      return { lo: lo - size * pad, hi: hi + size * 0.12 };
    }

    plan(m, { w, top, foot, plain }) {
      const c = this._config, sun = this._sun.height, sky = skyAt(sun), dark = ease((-sun - 2) / 8), look = c.look, stripes = look === "stripes", labels = [], n = N, rolling = c.window === "rolling", end = rolling ? w - 11 : w, X = (i) => (rolling && i >= n - 1 ? end : ((i + 0.5) / n) * end), two = !m.onlyTemp && !m.onlyWet, strips = [];
      let y = top + (m.bare ? 8 : stripes ? 16 : 12), main = null, second = null;
      const [a, b] = m.days[0], nowX = ((m.now - a) / (b - a)) * end;
      if (m.bare) { /* Only the values */ }
      else if (stripes) {
        const row = (list, high, color, kind) => list.forEach((values, i) => { strips.push({ y, high, values, color, kind, i }); y += high + (kind === "wet" ? 2 : 3); });
        if (!m.onlyWet) row(m.temps, 34, heat, "temp");
        if (!m.onlyTemp) { if (!m.onlyWet) y += 5; row(m.wets, m.onlyWet ? 34 : 13, (v) => scale(WET, v), "wet"); }
        y -= 2;
      } else {
        const chart = (list, y0, high, least, pad, kind) => {
          const s = this._scale(list, least, pad); if (kind === "wet") { s.hi = Math.min(s.hi, 104); s.lo = Math.max(0, s.lo); }
          const Y = (v) => y0 + high - ((v - s.lo) / (s.hi - s.lo)) * high, f = kind === "temp" && this._isF(), out = f ? (v) => v * 1.8 + 32 : (v) => v, back = f ? (v) => (v - 32) / 1.8 : (v) => v, L = out(s.lo), T = out(s.hi), step = [1, 2, 5, 10, 20, 25, 50].find((q) => (T - L) / q <= high / 26) || 50, lines = [];
          for (let v = Math.ceil(L / step) * step; v <= T; v += step) { const at = Y(back(v)); if (at > y0 + 8 && at < y0 + high - 14 && (kind !== "wet" || v <= 100)) { lines.push(at); labels.push({ x: 16, y: at, text: kind === "wet" ? `${v}%` : `${this._number(v)}°`, on: "up pill" }); } }
          return { list, y0, high, base: y0 + high, Y, lines, kind, s };
        };
        const wet = m.onlyWet;
        main = chart(wet ? m.wets : m.temps, y, two ? 126 : 150, wet ? 24 : 6, wet ? 0.25 : 0.2, wet ? "wet" : "temp"); y = main.base;
        if (two) { labels.push({ x: 16, y: y + 9, text: m.wetNow, on: "on" }, { x: w - 16, y: y + 9, text: m.dewNow, on: "end dim" }); second = chart(m.wets, y + 26, 54, 30, 0.12, "wet"); second.lines = []; labels.splice(0, labels.length, ...labels.filter((q) => !(q.y > second.y0 && /pill/.test(q.on)))); y = second.base; }
      }
      if (!m.bare) labels.push(...(rolling ? this._hours(a, b, (t) => ((t - a) / (b - a)) * end, y + 7, m.tz, 6, m.now) : [6, 12, 18].map((h) => ({ x: (h / 24) * w, y: y + 7, text: this._time(a + h * HOUR, m.tz, true), on: "mid dim" }))));
      if (stripes) strips.forEach((r) => { if (r.kind === "wet" && !m.onlyWet) return; const first = r.values.find(known); labels.push({ x: 16, y: r.y + r.high / 2, text: m.names[r.i], on: "up on", color: first === undefined ? undefined : inkOn(r.color(first)) }); });
      const body = y + (m.bare ? (foot ? 12 : 0) : 32) + (foot || (m.bare ? 8 : 2));
      /* The part for what it feels like, below everything else: a flat field in the color of the heat */
      let part = null;
      if (m.felt) {
        const r = w < 340 ? 40 : 46, steps = c.steps && m.felt.steps.length > 1 ? 50 : 0, warm = heat(m.felt.value), tone = plain ? mix(this._paper, warm, 0.24) : mix(warm, "#0b1838", 0.52 * dark);
        const high = Math.max(2 * r + 26, this._words || 0);
        part = { y: body, h: high + steps, r, cx: w - 16 - r, cy: body + high / 2, steps, tone, ink: plain ? this._ink : inkOn(tone), up: sun > -0.8 };
      }
      return { h: body + (part ? part.h : 0), below: part ? part.h : 0, top, sky, dark, look, plain, labels, strips, main, second, nowX, rolling, base: y, X, part };
    }

    _update() {
      super._update();
      const v = this._view, $ = this._$.feels, F = v && v.part && v.m.felt;
      $.hidden = !F;
      if (!F) return;
      const { h, r, steps, ink } = v.part, text = this._deg(F.value);
      $.style.cssText = `height:${h}px;color:${ink};grid-template-rows:${h - steps}px${steps ? ` ${steps}px` : ""}`; $.dataset.e = F.id || ""; $.setAttribute("role", "button"); $.setAttribute("tabindex", "0");
      put($, `<div><div class="sub">${esc(this._raw("feels_like"))}</div><div class="big">${esc(F.word)}</div><div class="sub">${esc(F.why)}</div></div><div class="globe" style="width:${2 * r}px;height:${2 * r}px;font-size:${Math.round(r * (text.length > 5 ? 0.5 : 0.57))}px"><span style="padding-left:.2em">${esc(text)}</span></div>`
        + (steps ? `<div class="steps">${F.steps.map((q) => `<div><span>${esc(q.label)}</span>${esc(q.value)}</div>`).join("")}</div>` : ""));
      /* Words on more lines need a higher part */
      const words = $.firstElementChild.offsetHeight + 24, was = this._words;
      this._words = words;
      if (words !== was && Math.max(2 * r + 26, words) + steps !== h) this._update();
    }

    draw(g, v, dt) {
      const { w, h, m, plain, look, X } = v, ink = plain ? this._ink : "#ffffff", ground = plain ? this._paper : groundOf(v.sky[0]), edge = v.main ? v.main.base : m.bare && !m.cells.length ? h : v.base;
      if (!plain) { paintSky(g, w, edge, m.bare ? [v.sky[0], mix(v.sky[0], v.sky[1], 0.35)] : v.sky); stars(g, w, v.top + 30, v.dark, this._clock); }
      g.fillStyle = ground; g.fillRect(0, edge, w, h);
      if (look === "stripes" && v.strips.length) this._stripes(g, v); else for (const c of [v.main, v.second]) if (c) this._chart(g, v, c, X, ink);
      if (v.part) this._part(g, v, dt);
    }

    _stripes(g, v) {
      const { w, h } = v; g.fillRect(0, v.strips[0].y - 3, w, h);
      for (const r of v.strips) {
        const n = 48, size = w / n;
        for (let i = 0; i < n; i++) {
          const a = r.values[i * 2], b = r.values[i * 2 + 1], q = known(a) && known(b) ? (a + b) / 2 : known(a) ? a : b;
          g.fillStyle = known(q) ? r.color(q) : rgba("#ffffff", 0.06); g.fillRect(i * size - 0.3, r.y, size + 0.6, r.high);
        }
        if (r.i === 0) { const x = clamp(v.nowX, 2, w - 2); g.fillStyle = "#ffffff"; g.fillRect(x - 1, r.y - 2, 2, r.high + 4); }
      }
    }

    _chart(g, v, c, X, ink) {
      const { w, m, plain, look } = v, beat = 0.5 + 0.5 * Math.sin(this._clock * 1.6);
      const wet = c.kind === "wet", small = c === v.second, [today, before, older] = c.list.map((l) => pieces(l, X, c.Y).map((p) => { const q = p.slice(); if (q[0][0] < 8) q.unshift([-2, q[0][1]]); if (q[q.length - 1][0] > w - 14 && (look === "ridges" || !v.rolling)) q.push([w + 2, q[q.length - 1][1]]); return q; }));
      const now = wet ? m.h : m.t, end = known(now) ? [v.nowX, c.Y(now)] : null;
      if (end && today.length && !v.rolling) { const l = today[today.length - 1]; if (Math.abs(l[l.length - 1][0] - end[0]) < 24) { while (l.length > 1 && l[l.length - 1][0] > end[0] - 1) l.pop(); l.push(end); } }
      const main = plain ? (wet ? COOL : WARM) : wet ? HUM : null, tint = (alpha) => { if (main) return rgba(main, alpha); const q = g.createLinearGradient(0, c.y0, 0, c.base); for (let i = 0; i <= 6; i++) q.addColorStop(i / 6, rgba(heat(lerp(c.s.hi, c.s.lo, i / 6)), alpha)); return q; };
      g.save(); g.beginPath(); g.rect(0, c.y0 - 8, w, c.high + 8); g.clip();
      if (look === "ridges") {
        g.fillStyle = plain ? rgba(ink, 0.07) : small ? rgba(HUM, 0.13) : rgba("#ffffff", 0.16); fillUnder(g, older, c.base + 1);
        g.fillStyle = plain ? rgba(ink, 0.1) : small ? rgba(HUM, 0.2) : rgba("#ffffff", 0.24); fillUnder(g, before, c.base + 1);
        g.fillStyle = tint(small ? 0.72 : 0.9); fillUnder(g, today, c.base + 1);
      }
      g.strokeStyle = rgba(ink, plain ? 0.16 : 0.24); g.lineWidth = 1; g.setLineDash([2, 4]); for (const y of c.lines) { g.beginPath(); g.moveTo(16, y); g.lineTo(w - 16, y); g.stroke(); } g.setLineDash([]);
      const thin = look === "ridges" ? 1.3 : 1.7;
      stroke(g, older, rgba(ink, plain ? 0.42 : 0.5), thin, look === "ridges" ? null : [1, 4.5]);
      stroke(g, before, rgba(ink, plain ? 0.6 : 0.78), thin);
      stroke(g, today, look === "ridges" && !plain ? "#ffffff" : tint(1), small ? 2 : 2.6);
      if (end) {
        g.strokeStyle = rgba(ink, 0.6); g.lineWidth = 1.4; g.setLineDash([1.5, 3.5]); g.beginPath(); g.moveTo(end[0], end[1]); g.lineTo(end[0], c.base); g.stroke(); g.setLineDash([]);
        const x = clamp(end[0], 8, w - 8), tone = main || heat(now);
        g.fillStyle = rgba(plain ? tone : "#ffffff", 0.22 * (1 - beat)); g.beginPath(); g.arc(x, end[1], 6 + 6 * beat, 0, TAU); g.fill();
        dot(g, x, end[1], small ? 3.6 : 4.8, plain ? tone : "#ffffff", plain ? this._paper : null); if (!plain) dot(g, x, end[1], small ? 2 : 2.8, tone);
      }
      g.restore();
      g.fillStyle = rgba(ink, plain ? 0.22 : 0.42); g.fillRect(0, c.base - 0.5, w, 1);
    }

    /* The black globe: as much sun on it as it gets now, and as much wind around it */
    _part(g, v, dt) {
      const { w, m, plain } = v, { y, h, r, cx, cy, tone, ink, up } = v.part, F = m.felt, gain = Math.max(0, F.gain), t = this._clock, hot = heat(Math.min(39, known(F.globe) ? F.globe : F.value));
      g.save(); g.beginPath(); g.rect(0, y, w, h + 2); g.clip();
      g.fillStyle = tone; g.fillRect(0, y, w, h + 2);
      const sx = cx - Math.max(118, w * 0.33), sy = y + 3, dx = cx - sx, dy = cy - sy, far = Math.hypot(dx, dy), nx = -dy / far, ny = dx / far, sunny = up && gain > 0.03;
      if (sunny) {
        const beam = g.createLinearGradient(sx, sy, cx, cy), soft = 0.97 + 0.03 * Math.sin(t * 1.1); beam.addColorStop(0, rgba(LIGHT, 0.2 + 0.65 * gain)); beam.addColorStop(1, rgba(LIGHT, 0.06 + 0.4 * gain));
        g.fillStyle = beam; g.beginPath(); g.moveTo(sx + nx * 17, sy + ny * 17); g.lineTo(cx + nx * r, cy + ny * r); g.lineTo(cx - nx * r, cy - ny * r); g.lineTo(sx - nx * 17, sy - ny * 17); g.closePath(); g.fill();
        dot(g, sx, sy, 28 * soft, rgba(LIGHT, 0.2 + 0.3 * gain)); dot(g, sx, sy, 18, mix(tone, "#fff3b8", 0.5 + 0.5 * gain));
      }
      if (F.wind >= 0.2) this._flow.draw(g, dt, { w, x0: cx - r - clamp(w * 0.2, 46, 120), y0: y - 4, y1: y + h - v.part.steps + 4, cx, cy, r, wind: F.wind, color: ink, still: this._stillNow() });
      /* The heat it gives back, or the cold of a clear night */
      for (let i = 2; i > 0; i--) dot(g, cx, cy, r + i * (2 + 5 * Math.abs(F.gain)) * (1 + 0.12 * Math.sin(t * 1.1 - i * 0.8)), rgba(F.gain >= 0 ? LIGHT : COLD, 0.1 + 0.2 * Math.abs(F.gain)));
      dot(g, cx, cy, r, GLOBE);
      g.save(); g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.clip();
      const lx = sunny ? cx - (dx / far) * r * 0.9 : cx - r * 0.4, ly = sunny ? cy - (dy / far) * r * 0.9 : cy - r * 0.95, lit = g.createRadialGradient(lx, ly, 0, lx, ly, r * (sunny ? 1.25 : 1.1)), glow = sunny ? hot : "#7f95c4", strong = sunny ? 0.25 + 0.7 * gain : 0.26;
      lit.addColorStop(0, rgba(glow, strong)); lit.addColorStop(0.5, rgba(glow, strong * 0.4)); lit.addColorStop(1, rgba(glow, 0)); g.fillStyle = lit; g.fillRect(cx - r, cy - r, r * 2, r * 2);
      g.restore();
      if (plain) { g.strokeStyle = rgba("#ffffff", 0.18); g.lineWidth = 1; g.beginPath(); g.arc(cx, cy, r - 0.5, 0, TAU); g.stroke(); }
      if (v.part.steps) { g.fillStyle = rgba(ink, 0.16); g.fillRect(16, y + h - v.part.steps - 1, w - 32, 1); }
      g.restore();
    }
  }

  MaiHaTemperatureCard.spec = {
    tag: "mai-ha-temperature-card", name: "mAI HA Temperature Card", version: "0.1.0", badge: "#ffd95e", description: "Is it warmer than yesterday? And what does it really feel like out there? Best with a black globe.",
    texts: TEXTS, groups: GROUPS, editor: EDITOR, options: OPTIONS, defaults: DEFAULTS, sensors: SENSORS,
    form: (p, c, ready) => [
      p.group("_sensors", "mdi:thermometer", ["temp_entity", "humidity_entity", "wind_entity", "globe_entity", "feels_entity", "wbgt_entity"].map(p.sensor), !ready),
      p.group("_feels", "mdi:sun-thermometer-outline", [p.choice("feels"), p.toggle("steps"), p.number("globe_size", 20, 400, 1, "mm")], ready),
      p.group("_look", "mdi:palette-outline", [p.grid(p.choice("look"), p.choice("layout"), p.choice("window"), p.choice("units"), p.choice("motion"), p.choice("language"))], ready),
      p.group("_show", "mdi:format-list-bulleted", [p.toggle("days"), p.many("fields")]),
      p.group("_alert", "mdi:alert-outline", [p.toggle("alert"), p.grid(p.number("heat_from", 20, 60, 1, "°C"), p.number("cold_from", -50, 10, 1, "°C")), p.toggle("frost"), p.grid(p.number("frost_from", -10, 10, 0.5, "°C"), p.choice("alert_color", true))]),
    ],
  };
  register(MaiHaTemperatureCard, { daysOf, compare, radiant, perceive, levelOf });
}
