/*
 * Elements - Forecast
 * The next days from the weather service in your Home Assistant, and the chosen day hour by hour.
 * With `focus` it is about one thing only. That is also what the other cards have on their back.
 */
{
  const { TEXTS, EDITOR, CARD } = wordsOf("forecast"), WINDS = wordsOf("wind").TEXTS, { SNOW, STORM, LINE } = Forecast;
  const OPTIONS = {
    calm_elements: Calm.LOOKS, forecast_color: Calm.HUES, look: ["landscape", "rows", "plain"], focus: ["all", "temperature", "wind", "rain", "sun", "moon", "lightning", "plants"], title_size: ["small", "medium", "large"], flag_color: ["full", "soft", "card"], flag_shape: ["rectangle", "round"], flag_side: ["before", "after"], motion: MOTIONS, language: LANGUAGES,
    units: ["auto", "C", "F"], wind_units: ["auto", "km/h", "m/s", "mph", "kn", "bft"], rain_units: ["auto", "mm", "in"],
  };
  const DEFAULTS = { calm_elements: "none", forecast_color: "none", look: "landscape", focus: "all", days: 7, hours: true, show_current: true, motion: "full", language: "auto", units: "auto", wind_units: "auto", rain_units: "auto", show_header: true, title_size: "small", show_clock: true, flag: "none", flag_color: "full", flag_shape: "rectangle", flag_side: "before" };

  /* The texts that can be changed. `next`, `back`, line_temperature and line_water belong to the last line of the other cards. */
  const GROUPS = {
    rain: ["rain_from", "rain_until", "rain_day", "snow_from", "snow_until", "snow_day", "dry", "dry_days", "dry_until", "rain_total", "rain_most", "rain_chance"],
    temperature: ["much_warmer", "warmer", "same", "colder", "much_colder", "up_to", "diff_more", "diff_less", "diff_same", "warmest", "coldest", "all_more", "all_less", "all_same"],
    wind: ["wind_storm", "wind_strong", "wind_most", "wind_calm", "gusts", "winds"],
    sun: ["sun_day", "sun_some", "sun_none", "sun_most", "sun_no", "line_sun", "uv_up"],
    moon: ["night_clear", "night_some", "night_cloudy", "night_best", "night_first", "nights"],
    lightning: ["storm_day", "storm_time", "storm_none", "storm_days"],
    plants: ["frost_day", "frost_maybe", "frost_low", "water_none", "water_rain"],
    values: Object.keys(TEXTS.en).filter((k) => k.startsWith("field_")),
    words: ["today", "tomorrow", "tonight", "on", "sun_hours", "wait", "none"],
  };
  /* The ones a card can use depend on what it is about */
  const SAYS = { all: ["rain", "temperature"], plants: ["plants", "rain"], lightning: ["lightning", "wind"] };

  /* For each focus: the room under the horizon, what the hours can't do without, and the values of a day that has no hours */
  const KINDS = {
    all: { under: 78, needs: "temp", facts: ["rain", "chance", "gust", "sun", "uv", "dir"] },
    temperature: { under: 12, needs: "temp", facts: ["high", "low", "sun", "rain", "gust", "cloud"] },
    wind: { under: 52, needs: "wind", facts: ["wind", "gust", "dir", "high", "low", "rain"] },
    rain: { under: 12, needs: "rain", facts: ["rain", "chance", "gust", "high", "low", "sun"] },
    sun: { under: 12, needs: "cloud", facts: ["sunrise", "sunset", "long", "sun", "uv", "cloud"] },
    moon: { under: 30, needs: "cloud", facts: ["moonrise", "moonset", "lit", "dark", "light", "clear"] },
    lightning: { under: 52, needs: "wind", facts: ["rain", "chance", "gust", "high", "low", "wind"] },
    plants: { under: 70, needs: "temp", facts: ["rain", "chance", "low", "high", "sun", "gust"] },
  };
  const WARM = ["all", "temperature", "plants"], BLOWS = ["wind", "lightning"], GROUND = { rain: "#0a2f45", plants: "#33201a", moon: "#0a1024" };
  const NIGHT = ["#0a0f26", "#1c2550"], SUN = "#ffd45a", COLD = "#bfe6ff", SIGNS = 60, HOURS = 142;

  const PART = `
  .days{position:absolute;left:0;right:0;z-index:2;display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);padding:0 8px}
  .days button,.list button{all:unset;box-sizing:border-box;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
  .days button{display:flex;flex-direction:column;align-items:center;padding-top:7px;border-radius:10px;font-size:13px;line-height:18px}
  .days button[aria-pressed=true]{background:rgba(255,255,255,.15);font-weight:500}.plain .days button[aria-pressed=true]{background:color-mix(in srgb,currentColor 8%,transparent)}
  .days button:focus-visible,.list button:focus-visible{outline:2px solid #8fe0f5;outline-offset:-2px}
  .scene svg .c{fill:#fff}.scene svg .l{fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round}.plain svg .c{fill:#a9b7c4}.plain svg .l{stroke:#8d9dab}.plain svg .m{fill:#8f9bd8}
  .list{position:absolute;left:0;right:0;z-index:2}
  .list button{display:grid;grid-template-columns:60px 28px 66px 36px minmax(36px,1fr) 42px;align-items:center;width:100%;padding:0 16px;font-size:14px;line-height:20px;font-variant-numeric:tabular-nums}
  .list.one button{grid-template-columns:60px 28px 62px minmax(36px,1fr) 76px}
  .list button[aria-pressed=true]{background:rgba(255,255,255,.12)}.plain .list button[aria-pressed=true]{background:color-mix(in srgb,currentColor 8%,transparent)}
  .list b{font-weight:500}.list .r{color:#8fe0f5;padding-left:9px;font-size:13px;white-space:nowrap}.list .r svg{width:7px;height:6px;margin-right:4px;fill:currentColor;vertical-align:1px}.list .n{text-align:right;font-weight:500;white-space:nowrap}.list .lo{opacity:.8;font-weight:400;padding-right:9px}
  .list i{position:relative;height:7px;border-radius:4px;background:rgba(255,255,255,.16)}.list i s{position:absolute;top:0;bottom:0;border-radius:4px}
  .over .sm{font-size:11px}
  .back{height:100%;display:flex;flex-direction:column;box-sizing:border-box}.back .scene{flex:1 1 auto}.last{flex:none}.last .from{font-size:12px;opacity:.8}
  `;

  /* ---- Shapes ---- */
  /* A line through every point that never overshoots (Fritsch-Carlson). Works in both directions. */
  function smooth(g, p, on) {
    const n = p.length, d = [], m = [];
    for (let i = 0; i < n - 1; i++) d.push((p[i + 1][1] - p[i][1]) / (p[i + 1][0] - p[i][0]));
    for (let i = 0; i < n; i++) m.push(i === 0 ? d[0] || 0 : i === n - 1 ? d[n - 2] || 0 : d[i - 1] * d[i] <= 0 ? 0 : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i]));
    if (on) g.lineTo(p[0][0], p[0][1]); else g.moveTo(p[0][0], p[0][1]);
    for (let i = 1; i < n; i++) { const h = (p[i][0] - p[i - 1][0]) / 3; g.bezierCurveTo(p[i - 1][0] + h, p[i - 1][1] + m[i - 1] * h, p[i][0] - h, p[i][1] - m[i] * h, p[i][0], p[i][1]); }
  }
  function area(g, p, base, color) { if (p.length < 2) return; g.fillStyle = color; g.beginPath(); smooth(g, p); g.lineTo(p[p.length - 1][0], base); g.lineTo(p[0][0], base); g.closePath(); g.fill(); }
  function trace(g, p, color, width) { if (p.length < 2) return; g.strokeStyle = color; g.lineWidth = width; g.lineCap = g.lineJoin = "round"; g.beginPath(); smooth(g, p); g.stroke(); }
  /* Points to where the wind goes, like on the wind card */
  function arrow(g, x, y, from, r, color) {
    g.save(); g.translate(x, y); g.rotate((from + 180) * RAD); g.fillStyle = color; g.beginPath(); g.moveTo(0, -r); g.lineTo(r * 0.72, r * 0.8); g.lineTo(0, r * 0.38); g.lineTo(-r * 0.72, r * 0.8); g.closePath(); g.fill(); g.restore();
  }
  /* A flat bolt with its foot at x, y */
  function bolt(g, x, y, h, color) {
    const k = h / 100; g.fillStyle = color; g.beginPath();
    [[14, -100], [-22, -44], [0, -44], [-12, 0], [26, -60], [4, -60], [30, -100]].forEach(([a, b], i) => (i ? g.lineTo(x + a * k, y + b * k) : g.moveTo(x + a * k, y + b * k)));
    g.closePath(); g.fill();
  }
  /* The moon in its phase: age 0 is new, 180 is full. South of the equator it stands the other way around. */
  function disc(g, x, y, r, age, south) {
    const k = Math.cos(age * RAD);
    g.fillStyle = "#3a4478"; g.beginPath(); g.arc(x, y, r + 0.8, 0, TAU); g.fill();
    g.save(); g.translate(x, y); if ((age < 180) === south) g.scale(-1, 1);
    g.fillStyle = "#f3f1e4"; g.beginPath(); g.arc(0, 0, r, -Math.PI / 2, Math.PI / 2); g.ellipse(0, 0, Math.abs(k) * r, r, 0, Math.PI / 2, -Math.PI / 2, k > 0); g.fill(); g.restore();
  }

  class MaiHaForecastCard extends WeatherCard {
    constructor() {
      super(); this._picked = null;
      const style = document.createElement("style"); style.textContent = PART; this.shadowRoot.append(style);
      for (const k of ["days", "list"]) {
        const d = document.createElement("div"); d.className = k; this._$.scene.append(d); this._$[k] = d;
        d.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) this._choose(+b.dataset.i); });
        /* These are real buttons: the keys of the card around them would get in their way */
        d.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") e.stopPropagation(); });
      }
    }
    static getStubConfig(hass) { return withWeather(hass, {}); }
    disconnectedCallback() { super.disconnectedCallback(); clearTimeout(this._later); }

    setConfig(config) { Flags.check(config && config.flag); super.setConfig(config); }
    /* In the color of the card, the flag is drawn from that color to white, or from black to it where everything else is dark */
    _flag(high, plain, calm) {
      const c = this._config, night = calm ? this._$.card.dataset.calm.includes(" night") : plain && inkOn(this._paper) === "#ffffff", tone = calm ? "var(--c)" : plain ? (night ? "#a0b7cb" : "#5a7389") : "#1f5a9e";
      return Flags.html(c.flag, { high, color: c.flag_color, shape: c.flag_shape, side: c.flag_side, tone, night, light: night || (!plain && !calm), name: Flags.nameOf(c.flag, this._lang(), EDITOR[this._lang()]) });
    }

    /* On the back of another card: as high as its front, with a line that leads back */
    asBack(go) { this.last = lastLine(this.shadowRoot, go); this._$.card.classList.add("back"); this._$.card.append(this.last); }
    _sized(w, h) { if (w && (w !== this._width || (this.last && h !== this._high))) { this._width = w; this._high = h; this._update(); } }
    /* The front may be about another place than the home */
    get _tz() { return (this.place && this.place.tz) || super._tz; }
    get _spot() { const p = this.place || {}, h = this._hass.config || {}; return { lat: p.lat ?? h.latitude, lon: p.lon ?? h.longitude }; }
    get _sun() { const { lat, lon } = this._spot; return known(lat) ? sunAt(this._now, lat, lon) : { height: 30, azimuth: 180 }; }
    get _count() { return clamp(Math.round(+this._config.days) || 7, 2, 16); }
    want() { return []; }

    /* A chosen day stays for a few minutes, then it is the day of the headline again */
    _choose(i) { this._picked = i; clearTimeout(this._later); this._later = setTimeout(() => { this._picked = null; this._update(); }, 5 * MIN); this._update(); }

    model(now, tz) {
      const c = this._config, F = this._forecast, f = c.focus, id = c.weather_entity, { lat, lon } = this._spot;
      if (!id) return null;
      const say = (this._say = new Say(this._hass, c, F.state, tz)), D = F.days(now, tz, this._count);
      if (!D.some((d) => d.i)) return { days: [], waiting: F.waiting, head: { id, title: say.raw(F.waiting ? "wait" : "none") } };
      const next = (d) => D.find((q) => q.i === d.i + 1), night = (d) => Heaven.night(d, next(d), lat, lon), sky = (d) => Heaven.day(d, lat, lon), told = foretell(f, { days: D, say, now, lat, lon, narrow: this._width < 350 }), sel = D.find((d) => d.i === this._picked) || told.day;
      const num = { all: () => say.temp(sel.hi), wind: () => say.speed(sel.gust ?? sel.wind), rain: () => (known(sel.rain) ? say.water(sel.rain) : say.percent(sel.chance)), sun: () => { const s = sky(sel); return s ? say.hours(s.sun ?? s.long) : "-"; }, moon: () => { const q = night(sel); return q ? say.percent((q.clear ?? q.lit) * 100) : "-"; } };
      num.temperature = num.all; num.plants = () => (sel.lo <= 2 ? say.temp(sel.lo) : num.rain()); num.lightning = num.wind;
      const m = { now, tz, days: D, sel, at: D.indexOf(sel), night, sky, head: { ...told, id, num: num[f](), of: f === "moon" && !sel.i ? say.raw("tonight") : say.day(sel) } };
      if (c.show_current && !this.last && (f === "all" || f === "temperature")) m.head.now = this._here(now, D[0], say);
      m.hours = c.hours ? this._hoursOf(m, f) : null;
      /* The calm looks draw the hours of the weather only. For the sun and the moon they have the values. */
      if (calmOf(c) && (f === "sun" || f === "moon")) m.hours = null;
      if (c.hours && !m.hours) m.cells = this._facts(m, f);
      return m;
    }
    /* The weather right now, as the service tells it. Without it, the closest hour. On the back of a card it's missing: its front knows better. */
    _here(now, today, say) {
      const F = this._forecast, { state, attributes: a = {} } = F.state || {}, near = F.hours.filter((q) => known(q.temp) && Math.abs(q.t - now) <= 1.5 * HOUR).sort((p, q) => Math.abs(p.t - now) - Math.abs(q.t - now))[0], temp = Forecast.read([{ datetime: new Date(now).toISOString(), temperature: a.temperature }], a, F._system)[0].temp ?? (near && near.temp);
      if (!known(temp)) return null;
      const told = state && !["unknown", "unavailable"].includes(state) ? state : near && near.cond, cond = told === "partlycloudy" && this._sun.height < -0.8 ? "partlycloudy-night" : told;
      return { temp: say.temp(temp), cond, sky: say.sky(cond), range: today && !today.i && today.sure ? `${say.temp(today.hi)} / ${say.temp(today.lo)}` : "", color: this._color };
    }
    get _color() { const v = this._config.forecast_color; return v === "none" ? "" : v; }
    /* The hours of the chosen day, when the service knows them. For the moon it is the night that follows. */
    _hoursOf({ days, sel, night, sky }, f) {
      if (f === "moon") { const n = night(sel), all = days.filter((d) => d.i === sel.i || d.i === sel.i + 1).flatMap((d) => d.hours).filter((q) => n && known(q.cloud) && q.t >= n.set - HOUR && q.t <= n.rise + HOUR); return n && all.length >= Math.min(8, (n.rise - n.set) / HOUR - 1) ? all : null; }
      if (f === "sun") { const s = sky(sel), all = s && s.rise ? sel.hours.filter((q) => known(q.cloud) && q.t >= s.rise - HOUR && q.t <= s.set + HOUR) : []; return all.length >= (sel.i ? Math.min(8, s.long - 1) : 2) ? all : null; }
      const need = KINDS[f].needs, all = sel.hours.filter((q) => known(q[need]) || (need === "wind" && known(q.gust)));
      return all.length >= (sel.i ? 18 : 4) ? all : null;
    }
    /* Six values about the day for services without its hours */
    _facts({ sel: d, night, sky }, f) {
      const say = this._say, n = f === "moon" ? night(d) || {} : {}, s = sky(d) || {}, point = known(d.dir) ? WINDS[say.lang][["n", "ne", "e", "se", "s", "sw", "w", "nw"][Math.round((((d.dir % 360) + 360) % 360) / 45) % 8]] : null, of = (v, make) => (known(v) ? make(v) : null), time = (v) => say.time(v), percent = (v) => say.percent(v), temp = (v) => say.temp(v), speed = (v) => say.speed(v);
      const all = {
        high: temp(d.hi), low: temp(d.lo), rain: of(d.rain, (v) => say.water(v)), chance: of(d.chance, percent), wind: of(d.wind, speed), gust: of(d.gust, speed), dir: point, sun: of(s.sun, (v) => say.hours(v)), uv: of(d.uv, (v) => say.number(v)), cloud: of(d.cloud, percent),
        sunrise: of(s.rise, time), sunset: of(s.set, time), long: of(s.long, (v) => say.hours(v)), moonrise: of(n.moonrise, time), moonset: of(n.moonset, time), lit: of(n.lit, (v) => percent(v * 100)), dark: of(n.from, time), light: of(n.to, time), clear: of(n.clear, (v) => percent(v * 100)),
      };
      const keys = [...new Set([...KINDS[f].facts, "high", "low", "rain", "wind", "cloud"])].filter((k) => all[k] !== null).slice(0, 6);
      return keys.map((k) => ({ label: say.raw(`field_${k}`), value: all[k] }));
    }

    plan(m, { w, top, plain }) {
      const c = this._config, say = this._say, f = c.focus, D = m.days, n = D.length, rows = c.look === "rows", fill = this.last ? (this._$.card.clientHeight || this._high || 400) - LINE : 0, labels = [], y0 = top + 6, row = 38;
      const height = f === "moon" ? -20 : this._sun.height, [high, low] = f === "moon" ? NIGHT : skyAt(height), sky = [high, mix(low, high, 0.5)], ground = plain ? this._paper : GROUND[f] || groundOf(high), dark = ease((-height - 2) / 8);
      const under = KINDS[f].under + ((f === "rain" && D.some((d) => known(d.chance))) || (f === "sun" && D.some((d) => d.uv >= 1)) ? 18 : 0), v = { f, rows, plain, sky, ground, dark, labels, top, y0, row, n, under, line: null };
      let chart = f === "all" ? 122 : 116, zone = c.hours && (n || m.waiting) ? HOURS : 0;
      const total = () => y0 + (rows ? row * (n || this._count) + 8 : SIGNS + chart + under) + (zone || 6);
      if (!n && !m.waiting) return { ...v, h: fill || top + 24 };
      if (fill) {
        if (zone && total() > fill + 40) { zone = 0; m.hours = m.cells = null; this._$.fields.hidden = true; }
        const free = fill - total();
        if (zone) { const z = clamp(free * 0.42, -22, 120); zone += z; chart += free - z; } else chart = Math.max(48, chart + free);
      }
      const cw = (w - 16) / (n || 1), X = (i) => 8 + (i + 0.5) * cw, cy = y0 + SIGNS, base = cy + chart, small = cw < 40 ? "sm " : "", every = cw < 21 ? 2 : 1;
      Object.assign(v, { cw, X, cy, base, chart, h: Math.round(fill || total()), below: zone ? Math.max(0, (zone - HOURS) / 2) : 0 });
      if (!n) return v;
      /* A label for every day, or for every second one when they would touch */
      const each = (make) => D.forEach((d, i) => { if (i % every === 0) [].concat(make(d, i) || []).forEach((q) => labels.push({ x: X(i), ...q, on: `${small}mid up ${q.on || ""}` })); });
      const wet = (d) => (d.rain || 0) >= 0.1, blow = (d) => d.gust ?? d.wind ?? 0;
      /* On a steep slope a number moves a little further away from its line */
      const lean = (get, i) => Math.min(13, (Math.abs(v.Y(get(D[i + 1] || D[i])) - v.Y(get(D[i - 1] || D[i]))) / cw) * 5);
      if (!rows) {
        if (WARM.includes(f)) {
          const lo = Math.min(...D.map((d) => d.lo)), hi = Math.max(...D.map((d) => d.hi)), size = Math.max(8, hi - lo), room = chart - 50;
          v.Y = (t) => cy + 23 + room / 2 - ((t - (hi + lo) / 2) / size) * room; v.lo = lo; v.hi = hi;
          each((d, i) => [{ y: Math.max(cy + 6, v.Y(d.hi) - 12 - lean((q) => q.hi, i)), text: say.temp(d.hi), on: "on" }, { y: Math.min(base - 8, v.Y(d.lo) + 13 + lean((q) => q.lo, i)), text: say.temp(d.lo), ...(f === "plants" && d.lo <= 1 ? { on: "on", color: plain && inkOn(this._paper) !== "#ffffff" ? "#2b76a5" : COLD } : {}) }]);
        }
        if (BLOWS.includes(f)) {
          const t = Math.max(9, ...D.map(blow)); v.Y = (q) => base - (q / t) * (chart - 30) * (f === "wind" ? 1 : 0.62); v.tall = chart - 36;
          each((d, i) => {
            const q = [], storm = f === "lightning" && Forecast.stormOf(d);
            if (known(d.gust ?? d.wind)) q.push({ y: storm ? base - v.tall - 14 : Math.max(cy + 9, v.Y(blow(d)) - 11 - lean(blow, i)), text: say.speed(blow(d), true), on: storm ? "on" : f === "wind" ? "" : "dim" });
            if (f === "wind" && known(d.wind)) q.push({ y: base + 36, text: say.speed(d.wind, true), on: "on" });
            if (f === "lightning") q.push({ y: base + 36, text: wet(d) ? say.water(d.rain, true) : "\u2013", on: wet(d) ? "on" : "dim" });
            return q;
          });
        }
        if (f === "rain" || f === "all" || f === "plants") {
          /* A service without amounts shows how likely it is */
          const sums = D.some((d) => known(d.rain)), amount = (d) => (sums ? d.rain || 0 : (d.chance || 0) / 10), t = Math.max(sums ? 8 : 10, ...D.map(amount)), deep = { rain: chart - 28, all: 30, plants: 40 }[f];
          v.amount = amount; v.deep = (q) => Math.sqrt(q / t) * deep;
          each((d) => {
            const r = amount(d) >= 0.1, text = !r ? "\u2013" : sums ? say.water(d.rain, true) : say.percent(d.chance);
            return [{ y: f === "rain" ? base - v.deep(amount(d)) - 12 : base + deep + 13, text, on: r ? "on" : "dim" }, ...(f === "rain" && sums && known(d.chance) ? [{ y: base + 17, text: say.percent(d.chance), on: "dim" }] : [])];
          });
        }
        if (f === "all") each((d) => known(d.wind) && { x: X(D.indexOf(d)) + (known(d.dir) ? 6 : 0), y: base + 65, text: say.speed(d.wind, true) });
        if (f === "sun") {
          const S = D.map(m.sky); v.long = Math.max(1, ...S.map((s) => (s ? s.long : 0))); v.peak = Math.max(1, ...S.map((s) => (s ? Heaven.clear(s.best) : 0)));
          each((d, i) => [{ y: cy + 8, text: S[i] && known(S[i].sun) ? say.hours(S[i].sun) : "\u2013", on: "on" }, ...(known(d.uv) && under > 20 ? [{ y: base + 17, text: cw < 38 ? say.number(d.uv) : `UV ${say.number(d.uv)}`, on: "dim" }] : [])]);
        }
        if (f === "moon") {
          v.R = Math.min(13, cw * 0.32); v.Y = (q) => base - v.R - 6 - (q ?? 0.5) * (chart - 2 * v.R - 30);
          each((d) => { const q = m.night(d); return q ? [...(known(q.clear) ? [{ y: v.Y(q.clear) - v.R - 11, text: say.percent(q.clear * 100), on: "on" }] : []), ...(q.moonrise && cw > (say.time(q.moonrise).length > 5 ? 58 : 44) ? [{ x: X(D.indexOf(d)) + 5, y: base + 17, text: say.time(q.moonrise), on: "dim", rise: X(D.indexOf(d)) - (say.time(q.moonrise).length > 5 ? 23 : 16) }] : [])] : null; });
        }
      }
      if (zone) this._zone(m, v, w, v.h - zone, zone);
      return v;
    }

    /* The name of a day at the top of its column, `cw` pixels wide */
    _short(d, cw, narrow) { const say = this._say, moon = this._config.focus === "moon", s = d.i === 0 && !narrow ? say.raw(moon ? "tonight" : "today") : say.name(d.from + 12 * HOUR, { weekday: cw < 34 ? "narrow" : "short" }); return s[0].toUpperCase() + s.slice(1); }

    /* For the calm looks: two values a day as lines, or one as bars, and the chosen day below */
    calm(m, look) {
      const say = this._say, f = this._config.focus, D = m.days, n = D.length, W = this._width, cw = W / (n || 1), south = this._spot.lat < 0, H = m.hours;
      if (!n) return null;
      const sums = D.some((d) => known(d.rain)), amount = (d) => (sums ? d.rain || 0 : (d.chance || 0) / 10), water = (d) => { const r = amount(d) >= 0.1; return { wet: r ? amount(d) : 0, note: !r ? "\u2013" : sums ? say.water(d.rain, true) : say.percent(d.chance) }; }, uv = D.some((d) => d.uv >= 1), chance = sums && D.some((d) => known(d.chance));
      const one = (d) => {
        if (WARM.includes(f)) return { a: d.hi, b: d.lo, top: say.temp(d.hi), low: say.temp(d.lo), ...(f === "temperature" ? {} : water(d)) };
        if (BLOWS.includes(f)) { const both = known(d.gust) && known(d.wind) && f === "wind"; return { a: d.gust ?? d.wind, b: both ? d.wind : null, top: known(d.gust ?? d.wind) ? say.speed(d.gust ?? d.wind, true) : "", low: both ? say.speed(d.wind, true) : "", ...(f === "wind" ? {} : water(d)) }; }
        if (f === "rain") return { a: amount(d), top: water(d).note, note: chance && known(d.chance) ? say.percent(d.chance) : "" };
        if (f === "sun") { const s = m.sky(d) || {}; return { a: s.sun || 0, top: known(s.sun) ? say.hours(s.sun) : "\u2013", note: uv && known(d.uv) ? (cw < 48 ? say.number(d.uv) : `UV ${say.number(d.uv)}`) : "" }; }
        const q = m.night(d) || {}, age = q.age ?? 0;
        return { a: q.clear ?? 0, top: known(q.clear) ? say.percent(q.clear * 100) : "", note: q.moonrise && cw > 46 ? say.time(q.moonrise) : "", moon: { lit: (1 - Math.cos(age * RAD)) / 2, tilt: age > 180 !== south ? 180 : 0 } };
      };
      const g = (k) => k.gust ?? k.wind, get = WARM.includes(f) ? (k) => k.temp : BLOWS.includes(f) ? g : (k) => k.rain || 0, top = H && H.reduce((a, b) => (get(b) > get(a) ? b : a)), v = top && get(top), name = say.name(m.sel.from + 12 * HOUR, { weekday: "long", day: "numeric", month: "long" }), from = m.sel.from, to = m.sel.to;
      const data = {
        days: D.map((d) => ({ name: this._short(d, cw, cw < (f === "moon" ? 56 : 46)), cond: f === "moon" ? (m.night(d) || {}).cond || "clear-night" : d.cond, ...one(d) })), bars: { rain: 8, sun: 4, moon: 1 }[f], at: m.at, high: 88, color: this._color, night: Calm.isNight(this), deg: WARM.includes(f), kind: { sun: "solar", moon: "lunar" }[f] || f, snow: (cond) => SNOW.test(cond || ""),
        hours: H && {
          title: name[0].toUpperCase() + name.slice(1), sky: W > 340 ? say.sky(m.sel.cond) : "", from, to, now: m.now, list: H.map((k) => ({ t: k.t + HOUR / 2, v: get(k), wet: f === "temperature" || f === "wind" ? 0 : k.rain || 0 })), bars: f === "rain", zero: BLOWS.includes(f), size: WARM.includes(f) ? 6 : BLOWS.includes(f) ? 9 : 2,
          marks: [6, 12, 18].map((h) => { const t = from + (h / 24) * (to - from); return [t, say.time(t, true)]; }),
          best: f === "rain" && v < 0.05 ? null : [top.t + HOUR / 2, v, WARM.includes(f) ? say.temp(v) : BLOWS.includes(f) ? say.speed(v) : say.water(v)], none: f === "rain" && v < 0.05 ? say.text("dry", { when: say.when(m.sel) }) : "",
        },
      };
      if (this.last) {
        /* On the back of a card the picture takes the room that is there */
        const fill = (this._$.card.clientHeight || this._high || 400) - LINE - (this._$.hd.offsetHeight || 90) - (m.cells ? this._$.fields.offsetHeight || 0 : 0), tall = () => Calm.svg("forecast", look, data, W).H;
        let more = fill - tall();
        if (more < -30 && data.hours) { data.hours = null; more = fill - tall(); }
        if (more < -30 && m.cells) { more += this._$.fields.offsetHeight || 0; this._$.fields.hidden = true; }
        data.high = clamp(data.high + more, 48, 260);
      }
      return data;
    }

    /* The lower part: the hours of the chosen day, or its values */
    _zone(m, v, w, y, zone) {
      const say = this._say, f = v.f, d = m.sel, L = v.labels, H = m.hours, name = f === "moon" && !d.i ? say.raw("tonight") : say.name(d.from + 12 * HOUR, { weekday: "long", day: "numeric", month: "long" }), sky = say.sky(f === "moon" ? (m.night(d) || {}).cond : d.cond);
      v.line = y;
      L.push({ x: 16, y: y + 19, text: name[0].toUpperCase() + name.slice(1), on: "up on" });
      if (sky && w > 340) L.push({ x: w - 16, y: y + 19, text: sky, on: "end up dim" });
      if (!H) return;
      const y1 = y + 34, base = y + zone - 30, high = base - y1, mid = (q) => q.t + HOUR / 2, best = (get, sign = 1) => H.reduce((a, b) => (get(b) * sign > get(a) * sign ? b : a)), at = (x, room = 24) => clamp(x, room, w - room), hour = (t) => { const text = say.time(t, f !== "sun" && f !== "moon"); L.push({ x: at(q.x(t), text.length > 5 ? 36 : 28), y: base + 7, text, on: "mid dim" }); };
      const q = (v.hours = { y: y1, base, high, H, from: d.from, to: d.to, x: (t) => ((t - q.from) / (q.to - q.from)) * w, wet: Math.max(2, ...H.map((k) => k.rain || 0)) });
      if (f === "sun" || f === "moon") {
        const s = f === "sun" ? m.sky(d) : m.night(d), a = f === "sun" ? s.rise : s.set, b = f === "sun" ? s.set : s.rise, more = Math.max(HOUR, (b - a) * 0.09), { lat, lon } = this._spot;
        q.from = a - more; q.to = b + more;
        if (f === "sun") { q.y2 = (t, k = 1) => base - (Heaven.clear(Heaven.sun(t, lat, lon)) / Math.max(1, Heaven.clear(s.best))) * k * (high - 6); for (const t of [a, s.noon, b]) hour(t); }
        else {
          const up = (t) => Heaven.moon(t, lat, lon).height, step = (q.to - q.from) / 60, list = Array.from({ length: 61 }, (_, i) => up(q.from + i * step)), peak = Math.max(20, ...list);
          q.way = list.map((k, i) => (k > -0.8 ? [(i / 60) * w, base - (Math.max(0, k) / peak) * (high - 20)] : null)); q.age = s.age;
          const set = [s.moonrise, s.moonset].filter((t) => t && t > q.from && t < q.to), clear = set.every((t) => Math.abs(q.x(t) - q.x(s.mid)) > 50);
          for (const t of set) hour(t);
          if (clear) hour(s.mid);
        }
        return;
      }
      if (WARM.includes(f)) {
        const lo = Math.min(...H.map((k) => k.temp)), hi = Math.max(...H.map((k) => k.temp)), size = Math.max(6, hi - lo); q.lo = lo; q.hi = hi; q.y2 = (t) => base - 14 - ((t - lo) / size) * (high - 34);
        for (const k of new Set([best((k) => k.temp), best((k) => k.temp, -1)])) L.push({ x: at(q.x(mid(k))), y: q.y2(Math.max(...H.filter((o) => Math.abs(o.t - k.t) <= 2.5 * HOUR).map((o) => o.temp))) - 12, text: say.temp(k.temp), on: "mid up on" });
      } else if (BLOWS.includes(f)) {
        const g = (k) => k.gust ?? k.wind, k = best(g); q.y2 = (t) => base - (t / Math.max(9, g(k))) * (high - 20);
        L.push({ x: at(q.x(mid(k))), y: q.y2(g(k)) - 11, text: say.speed(g(k)), on: "mid up on" });
      } else {
        const k = best((o) => o.rain || 0); q.y2 = (r) => base - Math.max(2, Math.sqrt(r / q.wet) * (high - 18));
        L.push((k.rain || 0) >= 0.05 ? { x: at(q.x(mid(k))), y: q.y2(k.rain) - 11, text: say.water(k.rain), on: "mid up on" } : { x: w / 2, y: base - high / 2, text: say.text("dry", { when: say.when(d) }), on: "mid up dim" });
      }
      for (const h of [6, 12, 18]) hour(d.from + (h / 24) * (d.to - d.from));
    }

    _update() {
      const root = this.shadowRoot, held = root.activeElement && root.activeElement.dataset && root.activeElement.dataset.i;
      super._update();
      const v = this._view, $ = this._$, ok = !!v && v.n > 0, say = this._say;
      if (!v) { if (this.last && this._hass && this._config) this.last.paint("", this._raw("back"), "", this._width); return; }
      if (v.calm) {
        /* The picture shows the days, clear buttons over it choose one */
        const D = v.m.days, name = (d) => say.name(d.from + 12 * HOUR, { weekday: "long", day: "numeric", month: "long" }), top = v.art ? this._$.scene._art.offsetTop || 0 : 0;
        $.days.hidden = !v.art; $.list.hidden = true;
        if (v.art) { $.days.style.top = `${top}px`; $.days.style.height = `${v.art.day}px`; put($.days, D.map((d) => `<button type="button" data-i="${d.i}" aria-pressed="${d === v.m.sel}" aria-label="${esc([name(d), say.sky(d.cond), `${say.temp(d.hi)} / ${say.temp(d.lo)}`].filter(Boolean).join(", "))}"></button>`).join("")); this._hold($.days, held); }
        if (this.last) { const a = (this._forecast.state || {}).attributes || {}; this.last.paint(`<span class="say from">${esc(a.attribution || a.friendly_name || "")}</span>`, say.raw("back"), "", this._width); }
        return;
      }
      $.days.hidden = !ok || v.rows; $.list.hidden = !ok || !v.rows; $.scene.style.background = v.plain ? "" : v.ground;
      if (this.last) { const a = (this._forecast.state || {}).attributes || {}; this.last.paint(`<span class="say from">${esc(a.attribution || a.friendly_name || "")}</span>`, say.raw("back"), v.plain ? "" : v.ground, this._width); }
      if (!ok) return;
      const m = v.m, f = v.f, short = (d, narrow) => (d.i === 0 && !narrow ? say.raw(f === "moon" ? "tonight" : "today") : say.name(d.from + 12 * HOUR, { weekday: v.cw < 34 && !v.rows ? "narrow" : "short" })), up = (s) => s[0].toUpperCase() + s.slice(1), cond = (d) => (f === "moon" ? (m.night(d) || {}).cond || "clear-night" : d.cond);
      const said = (d) => [say.name(d.from + 12 * HOUR, { weekday: "long" }), say.sky(cond(d)), `${say.temp(d.hi)} / ${say.temp(d.lo)}`, known(d.rain) && `${say.raw("field_rain")} ${say.water(d.rain)}`, known(d.wind) && `${say.raw("field_wind")} ${say.speed(d.wind)}`].filter(Boolean).join(", ");
      const attrs = (d) => `type="button" data-i="${d.i}" aria-pressed="${d === m.sel}" aria-label="${esc(said(d))}"`, box = v.rows ? $.list : $.days;
      if (v.rows) { $.list.style.top = `${v.y0}px`; $.list.className = `list${WARM.includes(f) ? "" : " one"}`; const R = this._rows(m, v); put($.list, m.days.map((d, i) => `<button ${attrs(d)} style="height:${v.row}px"><b>${esc(up(short(d)))}</b>${weatherSign(cond(d), 26)}${R[i]}</button>`).join("")); }
      else { $.days.style.top = `${v.y0}px`; $.days.style.height = `${v.base + v.under - v.y0 - 3}px`; put($.days, m.days.map((d) => `<button ${attrs(d)}><span>${esc(up(short(d, v.cw < (f === "moon" ? 52 : 44))))}</span>${weatherSign(cond(d), Math.max(14, Math.min(30, v.cw - 6)))}</button>`).join("")); }
      this._hold(box, held);
    }
    /* The button that had the focus keeps it */
    _hold(box, held) { if (held === undefined || held === null || !box.querySelector) return; const b = box.querySelector(`[data-i="${held}"]`); if (b && b.focus && b !== this.shadowRoot.activeElement) b.focus({ preventScroll: true }); }
    /* Look `rows`: a small text, a bar and a value for each day */
    _rows(m, v) {
      const say = this._say, f = v.f, D = m.days, share = (q, all) => `${n1(clamp(q / (all || 1)) * 100)}%`, bar = (...parts) => `<i>${parts.map(([a, b, color]) => `<s style="left:${a};width:${b};background:${color}"></s>`).join("")}</i>`, one = (small, line, value) => `<span class="r">${esc(small)}</span>${line}<span class="n">${esc(value)}</span>`, rain = (d) => ((d.rain || 0) >= 0.1 ? say.water(d.rain) : !known(d.rain) && d.chance >= 20 ? say.percent(d.chance) : "");
      if (WARM.includes(f)) { const lo = Math.min(...D.map((d) => d.lo)), size = Math.max(1, Math.max(...D.map((d) => d.hi)) - lo); return D.map((d) => `<span class="r">${esc(rain(d))}</span><span class="n lo">${say.temp(d.lo)}</span>${bar([share(d.lo - lo, size), `max(7px,${share(d.hi - d.lo, size)})`, `linear-gradient(90deg,${heat(d.lo)},${heat((d.lo + d.hi) / 2)},${heat(d.hi)})`])}<span class="n">${say.temp(d.hi)}</span>`); }
      if (BLOWS.includes(f)) { const t = Math.max(9, ...D.map((d) => d.gust ?? d.wind ?? 0)); return D.map((d) => one(rain(d), bar(["0", share(d.gust ?? 0, t), rgba("#7fdcf3", 0.45)], ["0", share(d.wind ?? 0, t), "#7fdcf3"]), say.speed(d.gust ?? d.wind))); }
      if (f === "rain") { const t = Math.max(8, ...D.map((d) => d.rain || 0)); return D.map((d) => one(known(d.chance) ? say.percent(d.chance) : "", bar(["0", known(d.rain) ? share(d.rain, t) : share(d.chance || 0, 100), "#5cc4e0"]), known(d.rain) ? say.water(d.rain) : say.percent(d.chance))); }
      if (f === "sun") { const S = D.map(m.sky), t = Math.max(1, ...S.map((s) => (s ? s.long : 0))); return D.map((d, i) => one(known(d.uv) ? `UV ${say.number(d.uv)}` : "", bar(["0", share(S[i] ? S[i].long : 0, t), rgba(SUN, 0.3)], ["0", share((S[i] || {}).sun || 0, t), SUN]), say.hours((S[i] || {}).sun))); }
      return D.map((d) => { const q = m.night(d) || {}; return one(q.moonrise ? say.time(q.moonrise) : "", bar(["0", share(q.clear || 0, 1), "#cfd6ff"]), known(q.clear) ? say.percent(q.clear * 100) : "-").replace('<span class="r">', `$&${q.moonrise ? '<svg viewBox="0 0 7 6" aria-hidden="true"><path d="M3.5 0L7 6H0z"/></svg>' : ""}`); });
    }

    /* Only waves and stars move. Everything else is painted once. */
    _stillNow() { const v = this._view; return super._stillNow() || !v || v.plain || v.rows || !(v.f === "moon" || (v.f === "rain" && v.n && v.m.days.some((d) => v.amount(d) >= 0.1))); }

    draw(g, v) {
      const { w, h, m, plain, f, base } = v, t = this._clock, K = plain ? { ink: this._ink, water: "#2f9fc4", snow: "#a9c4d4", wind: "#2389b3", gust: rgba("#2389b3", 0.22), breeze: rgba("#2389b3", 0.6), line: "#2389b3", sun: "#f3bd3b", moon: "#7d8cd6", path: "#7d8cd6", shade: rgba(this._ink, 0.12) } : { ink: "#ffffff", water: "#5cc4e0", snow: "#f2f7ff", wind: "#7fdcf3", gust: rgba("#ffffff", 0.24), breeze: rgba("#a8e6f2", 0.78), line: "#ffffff", sun: SUN, moon: "#cfd6ff", path: "#f3f1e4", shade: rgba("#ffffff", 0.13) };
      const edge = v.rows || !base ? h : base;
      v.K = K;
      g.fillStyle = v.ground; g.fillRect(0, 0, w, h);
      if (!plain) { paintSky(g, w, edge, edge === h ? [v.sky[0], mix(v.sky[0], v.sky[1], 0.3)] : v.sky); if (f !== "moon" || v.rows) stars(g, w, v.top + 30, v.dark, t); }
      if (!v.n) return;
      if (!v.rows) {
        if (WARM.includes(f)) this._warmth(g, v, K);
        if (BLOWS.includes(f)) this._blow(g, v, K);
        if (f === "sun") this._light(g, v, K);
        if (f === "moon") this._nights(g, v, K, t);
        if (v.deep) this._water(g, v, K, t);
        if (f === "all") m.days.forEach((d, i) => known(d.dir) && arrow(g, v.X(i) - Math.min(10, v.cw * 0.25), base + 65, d.dir, 5.5, K.wind));
        g.fillStyle = rgba(K.ink, plain ? 0.22 : 0.42); g.fillRect(0, base - 0.5, w, 1);
        /* Frost lies on the ground */
        if (f === "plants") m.days.forEach((d, i) => { if (d.lo > 1) return; g.strokeStyle = plain ? "#8cc7e6" : COLD; g.lineWidth = 3; g.lineCap = "round"; g.setLineDash([]); g.beginPath(); g.moveTo(v.X(i) - v.cw * 0.32, base); g.lineTo(v.X(i) + v.cw * 0.32, base); g.stroke(); });
      }
      if (v.line !== null) { g.fillStyle = rgba(K.ink, 0.18); g.fillRect(16, v.line + 0.5, w - 32, 1); }
      if (v.hours) this._hourly(g, v, K);
    }
    /* From edge to edge: the first and the last day reach the border of the card */
    _wide(v, get) { const p = v.m.days.map((d, i) => [v.X(i), get(d)]); return [[-4, p[0][1]], ...p, [v.w + 4, p[p.length - 1][1]]]; }
    _warmth(g, v, K) {
      const hi = this._wide(v, (d) => v.Y(d.hi)), lo = this._wide(v, (d) => v.Y(d.lo)), q = g.createLinearGradient(0, v.Y(v.hi), 0, v.Y(v.lo) + 0.1);
      for (let i = 0; i <= 6; i++) q.addColorStop(i / 6, heat(lerp(v.hi, v.lo, i / 6)));
      if (!v.plain) area(g, lo, v.base, rgba(v.sky[0], 0.34));
      g.fillStyle = q; g.beginPath(); smooth(g, hi); smooth(g, lo.slice().reverse(), true); g.closePath(); g.globalAlpha = 0.92; g.fill(); g.globalAlpha = 1;
      if (!v.plain) trace(g, hi, "#ffffff", 2.2);
    }
    _blow(g, v, K) {
      const G = this._wide(v, (d) => v.Y(d.gust ?? d.wind ?? 0)), W = this._wide(v, (d) => v.Y(d.wind ?? 0)), storm = v.f === "lightning";
      area(g, G, v.base, K.gust);
      if (!storm) { area(g, W, v.base, K.breeze); trace(g, W, K.line, 2.2); }
      trace(g, G, storm ? rgba(K.line, 0.7) : K.line, storm ? 1.6 : 1.2);
      v.m.days.forEach((d, i) => {
        if (storm && Forecast.stormOf(d)) bolt(g, v.X(i), v.base - 3, v.tall, K.sun);
        if (known(d.dir)) arrow(g, v.X(i), v.base + 16, d.dir, 7, K.wind);
      });
    }
    /* The rain stands on the horizon, or sinks into the ground under the temperatures */
    _water(g, v, K, t) {
      const down = v.f !== "rain", wide = Math.min(down ? (v.f === "plants" ? 32 : 26) : 34, v.cw - 6);
      v.m.days.forEach((d, i) => {
        const q = v.amount(d), e = Math.max(3, v.deep(q)), x = v.X(i) - wide / 2;
        if (q < 0.1) return;
        g.fillStyle = SNOW.test(d.cond || "") ? K.snow : K.water; g.beginPath();
        if (down) g.roundRect(x, v.base, wide, e, [0, 0, 6, 6]);
        else { g.moveTo(x, v.base); for (let k = 0; k <= 8; k++) g.lineTo(x + (k / 8) * wide, v.base - e + (e > 8 ? 1.4 * Math.sin(k * 0.95 + t * 1.8 + i) : 0)); g.lineTo(x + wide, v.base); g.closePath(); }
        g.fill();
      });
    }
    /* A hill for every day: the thin line is a day without clouds, the yellow is what probably gets through */
    _light(g, v, K) {
      const { lat, lon } = this._spot, high = v.chart - 26, px = (v.cw - 5) / v.long;
      v.m.days.forEach((d, i) => {
        const s = v.m.sky(d); if (!s || s.best < 0) return;
        const a = s.rise ?? d.from, b = s.set ?? d.to, x = (t) => v.X(i) + ((t - (a + b) / 2) / HOUR) * px, clear = [], light = [];
        for (let k = 0; k <= 24; k++) { const at = lerp(a, b, k / 24), c = Heaven.clear(Heaven.sun(at, lat, lon)) / v.peak, cloud = Heaven.cloud(d, at); clear.push([x(at), v.base - c * high]); light.push([x(at), v.base - c * high * (cloud === null ? 0 : Heaven.through(cloud))]); }
        area(g, clear, v.base, K.shade); if (known(s.sun)) area(g, light, v.base, K.sun); trace(g, clear, rgba(K.ink, 0.55), 1.3);
      });
    }
    /* Every night has its moon. The clearer the sky, the higher it stands, and the more stars there are. */
    _nights(g, v, K, t) {
      const { lat } = this._spot, D = v.m.days, N = D.map((d) => v.m.night(d));
      if (!v.plain) for (let i = 0; i < 90; i++) {
        const x = hash(i) * v.w, y = hash(i + 40) * (v.base - 14), n = N[clamp(Math.floor((x - 8) / v.cw), 0, D.length - 1)], c = y < v.cy - 20 ? 0.6 : n ? n.clear ?? 0.5 : 0, a = clamp((c - 0.15) * 1.2) * (0.25 + 0.6 * hash(i + 90)) * (0.8 + 0.2 * Math.sin(t * (0.4 + hash(i)) + i));
        if (a > 0.03) { g.fillStyle = rgba("#ffffff", a); g.beginPath(); g.arc(x, y, 0.6 + hash(i + 70) * 0.8, 0, TAU); g.fill(); }
      }
      N.forEach((n, i) => {
        if (!n) return;
        const x = v.X(i), y = v.Y(n.clear), c = g.createLinearGradient(0, y, 0, v.base), wide = v.R * 1.7;
        c.addColorStop(0, rgba(K.moon, 0.5)); c.addColorStop(1, rgba(K.moon, 0.06));
        g.fillStyle = c; g.fillRect(x - wide / 2, y, wide, v.base - y);
        disc(g, x, y, v.R, n.age, lat < 0);
      });
      /* The small arrow says that the moon comes up at that time */
      for (const q of v.labels) if (q.rise) { g.fillStyle = rgba(K.ink, 0.72); g.beginPath(); g.moveTo(q.rise, v.base + 13.5); g.lineTo(q.rise + 3.4, v.base + 20); g.lineTo(q.rise - 3.4, v.base + 20); g.closePath(); g.fill(); }
    }

    /* The chosen day, hour by hour */
    _hourly(g, v, K) {
      const { m, w, plain, f } = v, q = v.hours, H = q.H, step = q.x(q.from + HOUR), mid = (k) => q.x(k.t + HOUR / 2), { lat, lon } = this._spot;
      /* The curve goes on to the border when the hours do */
      const edges = (get) => { const l = H.map((k) => [mid(k), get(k)]); if (l[0][0] < step) l.unshift([-4, l[0][1]]); if (l[l.length - 1][0] > w - step) l.push([w + 4, l[l.length - 1][1]]); return l; };
      const bars = (high) => { for (const k of H) if ((k.rain || 0) >= 0.05) { const e = Math.max(2, Math.sqrt(k.rain / q.wet) * high); g.fillStyle = SNOW.test(k.cond || "") ? K.snow : K.water; g.beginPath(); g.roundRect(q.x(k.t) + 1.5, q.base - e, Math.max(1, step - 3), e, [3, 3, 0, 0]); g.fill(); } };
      if (WARM.includes(f)) {
        const p = edges((k) => q.y2(k.temp)), c = g.createLinearGradient(0, q.y + 10, 0, q.base), l = g.createLinearGradient(0, q.y + 10, 0, q.base - 10);
        for (let i = 0; i <= 5; i++) { c.addColorStop(i / 5, rgba(heat(lerp(q.hi, q.lo - 1, i / 5)), lerp(0.62, 0.12, i / 5))); l.addColorStop(i / 5, heat(lerp(q.hi, q.lo, i / 5))); }
        area(g, p, q.base, c); trace(g, p, l, 2.4);
        if (f !== "temperature") bars(q.high * 0.42);
      } else if (BLOWS.includes(f)) {
        const G = edges((k) => q.y2(k.gust ?? k.wind)), W = H.every((k) => known(k.wind)) ? edges((k) => q.y2(k.wind)) : [];
        area(g, G, q.base, plain ? K.gust : rgba("#ffffff", 0.16));
        if (f === "wind") { area(g, W, q.base, plain ? rgba("#2389b3", 0.55) : rgba("#7fdcf3", 0.6)); trace(g, W, plain ? K.line : "#c9f2fa", 2); }
        else { bars(q.high * 0.5); trace(g, G, rgba(K.line, 0.6), 1.6); for (const k of H) if (STORM.test(k.cond || "")) bolt(g, mid(k), q.base - 4, 26, K.sun); }
      } else if (f === "rain") bars(q.high - 18);
      else if (f === "sun") {
        const clear = [], light = [], day = m.sel, s = m.sky(day);
        for (let i = 0; i <= 48; i++) { const t = lerp(s.rise, s.set, i / 48), x = q.x(t); clear.push([x, q.y2(t)]); light.push([x, q.y2(t, Heaven.through(Heaven.cloud(day, t)))]); }
        area(g, clear, q.base, K.shade); area(g, light, q.base, K.sun); trace(g, clear, rgba(K.ink, 0.55), 1.4);
      } else {
        /* The way of the moon through the night, and the clouds that hang into it */
        const way = []; let now = null;
        for (const p of q.way) { if (!p) { now = null; continue; } if (!now) way.push((now = [])); now.push(p); }
        for (const p of way) { area(g, p, q.base, rgba(K.moon, 0.14)); trace(g, p, K.path, 2); }
        const all = way.flat().filter((p) => p[0] > 14 && p[0] < w - 14), peak = all.length ? all.reduce((a, b) => (b[1] < a[1] ? b : a)) : null, c = H.map((k) => [mid(k), q.y - 2 + (k.cloud / 100) * (q.high - 8)]);
        c.unshift([-4, c[0][1]]); c.push([w + 4, c[c.length - 1][1]]);
        area(g, c, q.y - 2, plain ? rgba("#8d9dab", 0.36) : rgba("#8e9bc4", 0.36));
        if (peak) disc(g, peak[0], peak[1], 9, q.age, lat < 0);
      }
      g.fillStyle = rgba(K.ink, 0.3); g.fillRect(0, q.base - 0.5, w, 1);
      /* What is already behind you */
      if (m.now < q.to && q.x(m.now) > 8) {
        /* The line for now starts below a number that is in its way */
        const x = q.x(m.now), way = v.labels.filter((l) => l.y > q.y && l.y < q.base && Math.abs(l.x - x) < l.text.length * 3.5 + 5), y = Math.max(q.y + 4, ...way.map((l) => l.y + 10));
        g.fillStyle = rgba(v.rows && !plain ? v.sky[0] : v.ground, 0.62); g.fillRect(0, q.y - 2, x, q.high + 1); g.fillStyle = K.ink; g.fillRect(x - 1, y, 2, Math.max(0, q.base - y));
      }
    }
  }

  const weather = { name: "weather_entity", selector: { entity: { filter: [{ domain: "weather" }] } } };
  MaiHaForecastCard.spec = {
    tag: "mai-ha-forecast-card", card: CARD, texts: TEXTS, groups: GROUPS, says: ({ focus }) => [...(SAYS[focus] || [focus]), "values", "words"], editor: EDITOR, options: OPTIONS, defaults: DEFAULTS, sensors: {},
    form: (p, data) => [p.choice("title_size"), p.toggle("show_clock"), Flags.form(p.E, p.lang), ...(Flags.code(data.flag) ? [p.grid(p.choice("flag_color"), p.choice("flag_shape"), p.choice("flag_side"))] : []), colorForm(p.E), p.toggle("show_current"), weather, p.choice("focus"), p.group("_look", "mdi:palette-outline", [p.choice("look"), p.number("days", 2, 16, 1), p.toggle("hours"), p.choice("motion"), p.choice("language")]), p.group("_units", "mdi:ruler", [p.grid(p.choice("units"), p.choice("wind_units"), p.choice("rain_units"))])],
  };
  /* Home Assistant offers the card for every weather service that has a forecast */
  const suggestion = (hass, id) => { const s = hass.states[id]; return s && id.startsWith("weather.") && ((s.attributes || {}).supported_features || 0) & 7 ? { config: { type: "custom:mai-ha-forecast-card", weather_entity: id } } : null; };
  register(MaiHaForecastCard, { suggestion, Forecast, Say, Heaven, foretell, weatherSign, withWeather, KINDS });
}
