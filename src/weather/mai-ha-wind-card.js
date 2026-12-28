/*
 * mAI HA Wind Card
 * The wind as it blows now, a wind rose with where it came from, the speed hour by hour,
 * and one small line about the pressure: when it drops, more wind is on its way.
 */
{
  const TEXTS = {
    en: {
      force_0: "Calm", force_1: "Light air", force_2: "Light breeze", force_3: "Gentle breeze", force_4: "Moderate breeze", force_5: "Fresh breeze", force_6: "Strong breeze",
      force_7: "Near gale", force_8: "Gale", force_9: "Strong gale", force_10: "Storm", force_11: "Violent storm", force_12: "Hurricane",
      detail: "From the {from}", detail_up: "From the {from}, picking up", detail_down: "From the {from}, easing", detail_calm: "Lately mostly from the {main}", detail_none: "No direction right now",
      gusts: "gusts {gust}",
      n: "north", ne: "northeast", e: "east", se: "southeast", s: "south", sw: "southwest", w: "west", nw: "northwest",
      field_speed: "Wind", field_gust: "Gusts", field_max: "Max today", field_average: "Average, {time}", field_direction: "Direction", field_main: "Mostly from", field_force: "Beaufort", field_name: "Wind name",
      letters: "N E S W", now: "Now",
      pressure: "Pressure", soon: "Usually means", soon_storm: "A storm", soon_more: "More wind", soon_less: "Calmer weather", soon_same: "No change",
      alert_title: "Strong gusts", alert_msg: "{gust} now. Secure what can fly away.", alert_title_storm: "Storm gusts", alert_msg_storm: "{gust} now. Stay away from trees.", alert_title_drop: "Wind on its way", alert_msg_drop: "Pressure fell {change} in 3 hours.",
      no_sensor: "Choose a wind speed sensor in the card settings.",
    },
    it: {
      force_0: "Calma", force_1: "Bava di vento", force_2: "Brezza leggera", force_3: "Brezza tesa", force_4: "Vento moderato", force_5: "Vento teso", force_6: "Vento fresco",
      force_7: "Vento forte", force_8: "Burrasca", force_9: "Burrasca forte", force_10: "Tempesta", force_11: "Tempesta violenta", force_12: "Uragano",
      detail: "{name} da {from}", detail_up: "{name} da {from}, in aumento", detail_down: "{name} da {from}, in calo", detail_calm: "Ultimamente soprattutto da {main}", detail_none: "Nessuna direzione al momento",
      gusts: "raffiche {gust}",
      n: "nord", ne: "nord-est", e: "est", se: "sud-est", s: "sud", sw: "sud-ovest", w: "ovest", nw: "nord-ovest",
      field_speed: "Vento", field_gust: "Raffiche", field_max: "Massima oggi", field_average: "Media, {time}", field_direction: "Direzione", field_main: "Soprattutto da", field_force: "Beaufort", field_name: "Nome del vento",
      letters: "N E S O", now: "Ora",
      pressure: "Pressione", soon: "Di solito annuncia", soon_storm: "Una tempesta", soon_more: "Più vento", soon_less: "Tempo più calmo", soon_same: "Nessun cambio",
      alert_title: "Raffiche forti", alert_msg: "{gust} adesso. Fissa ciò che può volare.", alert_title_storm: "Raffiche di burrasca", alert_msg_storm: "{gust} adesso. Stai lontano dagli alberi.", alert_title_drop: "Vento in arrivo", alert_msg_drop: "Pressione scesa di {change} in 3 ore.",
      no_sensor: "Scegli un sensore di velocità del vento nelle impostazioni della card.",
    },
  };
  const FORCES = [...Array(13).keys()].map((i) => `force_${i}`), POINTS = ["n", "ne", "e", "se", "s", "sw", "w", "nw"], FIELDS = ["speed", "gust", "max", "average", "direction", "main", "force", "name"];
  /* The names of the Mediterranean wind rose, the same in every language */
  const NAMES = ["Tramontana", "Grecale", "Levante", "Scirocco", "Ostro", "Libeccio", "Ponente", "Maestrale"];
  const GROUPS = {
    wind: [...FORCES, "detail", "detail_up", "detail_down", "detail_calm", "detail_none", "gusts", ...POINTS],
    values: [...FIELDS.map((k) => `field_${k}`), "letters", "now", "pressure", "soon", "soon_storm", "soon_more", "soon_less", "soon_same"],
    alert: ["alert_title", "alert_msg", "alert_title_storm", "alert_msg_storm", "alert_title_drop", "alert_msg_drop"],
  };
  const EDITOR = {
    en: {
      wind_entity: "Wind speed", gust_entity: "Gusts", max_entity: "Strongest gust today (optional)", direction_entity: "Direction", pressure_entity: "Pressure (optional)",
      sky: "Sky", both: "Rose and chart", chart: "Chart only", layout_rose: "Rose only",
      rose: "Wind rose", petals: "Petals: how often it came from each side", trail: "Trail: how it turned, hour by hour", window: "Period", window_12: "12 hours", window_24: "24 hours", window_48: "2 days", window_168: "7 days",
      units_bft: "Beaufort", "units_km/h": "km/h", "units_m/s": "m/s", units_mph: "mph", units_kn: "Knots",
      field_average: "Average", alert_from: "Show it from gusts of (km/h)", drop_from: "Or when the pressure drops by (hPa in 3 hours)", _t_wind: "Wind texts", _t_values: "Names of the values", _t_alert: "Warning texts",
    },
    it: {
      wind_entity: "Velocità del vento", gust_entity: "Raffiche", max_entity: "Raffica più forte di oggi (facoltativa)", direction_entity: "Direzione", pressure_entity: "Pressione (facoltativa)",
      sky: "Cielo", both: "Rosa e grafico", chart: "Solo grafico", layout_rose: "Solo rosa",
      rose: "Rosa dei venti", petals: "Petali: quante volte è arrivato da ogni lato", trail: "Scia: come è girato, ora per ora", window: "Periodo", window_12: "12 ore", window_24: "24 ore", window_48: "2 giorni", window_168: "7 giorni",
      units_bft: "Beaufort", "units_km/h": "km/h", "units_m/s": "m/s", units_mph: "mph", units_kn: "Nodi",
      field_average: "Media", alert_from: "Mostra da raffiche di (km/h)", drop_from: "O quando la pressione scende di (hPa in 3 ore)", _t_wind: "Testi vento", _t_values: "Nomi dei valori", _t_alert: "Testi avviso",
    },
  };
  const OPTIONS = { look: ["sky", "plain"], layout: ["both", "rose", "chart"], rose: ["petals", "trail"], window: [12, 24, 48, 168], motion: MOTIONS, language: LANGUAGES, units: ["auto", "km/h", "m/s", "mph", "kn", "bft"], fields: FIELDS };
  const DEFAULTS = { look: "sky", layout: "both", rose: "petals", window: 24, motion: "full", language: "auto", units: "auto", show_header: true, fields: ["max", "average", "main"], alert: true, alert_from: 62, drop_from: 6, alert_color: "level" };
  const SENSORS = {
    wind_entity: { main: true, base: "speed", kind: ["wind_speed"], yes: /wind ?speed|velocit\S* (del )?vento/, no: /gust|raffic|max|avg|average|media|10 ?m/ },
    direction_entity: { offer: true, kind: ["wind_direction"], yes: /wind (direction|bearing)|direzione/, no: /avg|average|media|10 ?m/ },
    max_entity: { base: "speed", kind: ["wind_speed"], must: true, yes: /(max|daily|giorn).*(gust|raffic)|(gust|raffic).*(max|daily|giorn)/ },
    gust_entity: { offer: true, base: "speed", kind: ["wind_speed"], must: true, yes: /gust|raffic/, no: /max|daily|giorn|10 ?m/ },
    pressure_entity: { base: "pressure", kind: ["pressure", "atmospheric_pressure"], yes: /(abs|rel|assolut|baro|air|atmo).*press|press.*(abs|rel|assolut|atmo)/, best: /abs|assolut/, no: /vpd|deficit|vapou?r|water|acqua|tyre|tire|boiler|caldaia/, unit: /^(hPa|mbar|mmHg|inHg|kPa|Pa)$/ },
  };

  /* ---- Wind ---- */
  const STEPS = [0.3, 1.6, 3.4, 5.5, 8, 10.8, 13.9, 17.2, 20.8, 24.5, 28.5, 32.7];
  const beaufort = (v) => STEPS.filter((s) => v >= s).length;
  const point = (deg, n = 8) => Math.round((((deg % 360) + 360) % 360) / (360 / n)) % n;
  /* 0 to 1, from still air to a storm. It drives everything that moves. */
  const push = (v) => clamp((v / 24) ** 0.72);
  /* The color of a wind speed in m/s, from a breath to a storm */
  const BLOW = [[0, "#d9f1fa"], [3, "#a5e3ee"], [6.5, "#5fcfd6"], [11, "#ffd45e"], [16, "#ff9550"], [22, "#f0525c"], [31, "#b3408f"]], blow = (v) => scale(BLOW, v);
  /* The petals tell four winds apart: up to 12, 29 and 50 km/h, and above */
  const CLASSES = [3.4, 8, 13.9], TONES = [2, 6.5, 11.5, 19].map(blow);
  /* The direction in the middle of a list, going around the circle */
  function meanDirection(list) {
    let x = 0, y = 0;
    for (const d of list) if (d !== null) { x += Math.sin(d * RAD); y += Math.cos(d * RAD); }
    return Math.hypot(x, y) <= 0.02 * list.length ? null : ((Math.atan2(x, y) / RAD) + 360) % 360;
  }
  /* The same for n equal slots between a and b */
  function directions(list, a, b, n) {
    const x = new Array(n).fill(0), y = new Array(n).fill(0), size = (b - a) / n;
    for (const q of list) if (q.t >= a && q.t <= b) { const i = Math.min(n - 1, Math.floor((q.t - a) / size)); x[i] += Math.sin(q.v * RAD); y[i] += Math.cos(q.v * RAD); }
    return x.map((v, i) => (Math.hypot(v, y[i]) < 1e-6 ? null : ((Math.atan2(v, y[i]) / RAD) + 360) % 360));
  }
  /* How long the wind blew from each of 16 directions, 0 to 1, weak winds first. Still air does not count. */
  function roseOf(dirs, speeds) {
    const out = Array.from({ length: 16 }, () => [0, 0, 0, 0]); let n = 0;
    dirs.forEach((d, i) => { const v = speeds[i]; if (d === null || (known(v) && v < 0.5)) return; out[point(d, 16)][known(v) ? CLASSES.filter((c) => v >= c).length : 0]++; n++; });
    return n ? out.map((l) => l.map((v) => v / n)) : null;
  }
  const sum = (l) => l.reduce((a, b) => a + b, 0);
  /* Is it picking up or easing? The last half hour against the two hours before. */
  function trendOf(list, now) {
    const a = range(list, now - 30 * MIN, now), b = range(list, now - 150 * MIN, now - 30 * MIN);
    if (!a || !b || Math.max(a.mean, b.mean) < 2) return 0;
    const k = (a.mean - b.mean) / Math.max(2, b.mean);
    return k > 0.22 ? 1 : k < -0.22 ? -1 : 0;
  }
  /* What a change of the pressure over 3 hours, in hPa, usually brings. A rule of thumb, not a forecast. */
  const comingOf = (d) => (d === null || Math.abs(d) < 1.6 ? "same" : d <= -5 ? "storm" : d < 0 ? "more" : "less");

  /* ---- Air that flows across the card, seen from above, in the true direction. It goes around the rose. ---- */
  class Air {
    constructor() { this.list = []; this.n = 0; this.t = 0; this.k = null; }
    /* Gusts come in soft waves between the wind and its strongest gust */
    beat(dt, wind, gust) {
      const to = push(wind), top = Math.max(to, push(gust)), swing = ease((Math.sin(this.t * 0.55) + Math.sin(this.t * 0.93 + 1.3) + Math.sin(this.t * 1.71 + 0.4)) / 2.4);
      this.t += dt;
      this.k = this.k === null ? to : lerp(this.k, lerp(to * 0.94, top, swing), clamp(dt * 1.6));
      return this.k;
    }
    draw(g, dt, { w, h, k, from, color, words, disc, still }) {
      const a = (from + 180) * RAD, speed = lerp(18, 330, k), many = Math.round(clamp(((w * h) / 1000) * lerp(0.6, 2.3, k), 40, 460)), reach = lerp(34, 190, k), PIECES = 15, PARTS = 5, edge = disc ? (disc.r + 5) ** 2 : 0;
      const field = (x, y) => {
        const b = a + 0.2 * Math.sin(x * 0.011 + y * 0.016 + this.t * 0.13) + 0.1 * Math.sin(x * 0.027 - y * 0.021 + 2 + this.t * 0.07); let u = Math.sin(b), v = -Math.cos(b);
        if (disc) { const dx = x - disc.x, dy = y - disc.y, q = Math.max(1, dx * dx + dy * dy), s = edge / Math.max(edge, q), into = (2 * s * (u * dx + v * dy)) / q; u = u * (1 + s) - into * dx; v = v * (1 + s) - into * dy; }
        return [u, v];
      };
      const born = (q, first) => { const i = ++this.n; q.x = lerp(-0.1, 1.1, hash(i * 1.7)) * w; q.y = lerp(-0.08, 1.08, hash(i * 2.3)) * h; q.age = first ? (still ? 0.3 + 0.4 * hash(i * 3.3) : hash(i * 3.3)) : 0; q.life = lerp(1.5, 3.2, hash(i * 4.1)); q.size = hash(i * 5.9) ** 1.8; return q; };
      while (this.list.length < many) this.list.push(born({}, true));
      this.list.length = many;
      /* Lines of the same strength are drawn together. Each one fades towards its tail. */
      const groups = Array.from({ length: 8 }, () => []);
      for (const q of this.list) {
        const [u, v] = field(q.x, q.y), fast = speed * lerp(0.7, 1.25, q.size); q.x += u * fast * dt; q.y += v * fast * dt; q.age += dt / q.life;
        if (q.age >= 1) born(q);
        if (disc && (q.x - disc.x) ** 2 + (q.y - disc.y) ** 2 < edge) continue;
        const show = Math.sin(clamp(q.age) * Math.PI) * lerp(0.36, 1, q.size) * lerp(0.26, 1, ease((q.y - words + 30) / 44)); if (show < 0.06) continue;
        const line = [[q.x, q.y]], step = (reach * lerp(0.7, 1.2, q.size)) / PIECES;
        for (let i = 0, x = q.x, y = q.y; i < PIECES; i++) { const [p, r] = field(x, y); x -= p * step; y -= r * step; line.push([x, y]); }
        groups[(q.size > 0.45 ? 4 : 0) + Math.min(3, Math.floor(show * 4))].push(line);
      }
      g.lineJoin = "round"; g.lineCap = "butt"; g.setLineDash([]); g.strokeStyle = color;
      groups.forEach((lines, i) => {
        if (!lines.length) return;
        g.lineWidth = i > 3 ? lerp(1.6, 2.2, k) : 1.1;
        for (let part = 0; part < PARTS; part++) {
          g.globalAlpha = (((i % 4) + 0.75) / 4) * 0.92 * (1 - (part + 0.35) / PARTS); g.beginPath();
          for (const l of lines) { g.moveTo(...l[part * 3]); for (let j = 1; j <= 3; j++) g.lineTo(...l[part * 3 + j]); }
          g.stroke();
        }
      });
      g.globalAlpha = 1;
    }
  }

  /* ---- The wind rose ---- */
  const spot = ({ x, y }, deg, d) => [x + d * Math.sin(deg * RAD), y - d * Math.cos(deg * RAD)];
  function face(g, o, { color, back }) {
    if (back) { g.fillStyle = back; g.beginPath(); g.arc(o.x, o.y, o.r, 0, TAU); g.fill(); }
    g.setLineDash([]); g.lineCap = "round"; g.lineWidth = 1;
    for (const k of [0.4, 0.7]) { g.strokeStyle = rgba(color, 0.14); g.beginPath(); g.arc(o.x, o.y, lerp(o.in, o.out, k), 0, TAU); g.stroke(); }
    g.strokeStyle = rgba(color, 0.5); g.lineWidth = 1.5; g.beginPath(); g.arc(o.x, o.y, o.r, 0, TAU); g.stroke();
    for (let i = 0; i < 16; i++) { const [a, b] = spot(o, i * 22.5, o.r), [c, d] = spot(o, i * 22.5, o.r - (i % 4 ? (i % 2 ? 3 : 4.5) : 7)); g.strokeStyle = rgba(color, i % 4 ? 0.4 : 0.9); g.lineWidth = i % 4 ? 1.1 : 1.8; g.beginPath(); g.moveTo(a, b); g.lineTo(c, d); g.stroke(); }
  }
  /* A petal for each direction: its area is the time the wind came from there, its colors how strong it was */
  function petals(g, o, rose, tones) {
    const top = Math.max(...rose.map(sum)), far = (v) => Math.sqrt(o.in ** 2 + (v / top) * (o.out ** 2 - o.in ** 2)), half = 9.2 * RAD;
    rose.forEach((parts, i) => {
      if (sum(parts) < 0.004) return;
      const a = (i * 22.5 - 90) * RAD; let done = 0;
      parts.forEach((v, j) => {
        if (v <= 0) return;
        const from = far(done), to = far(done + v); done += v;
        g.fillStyle = tones[j]; g.beginPath(); g.arc(o.x, o.y, to, a - half, a + half); g.arc(o.x, o.y, from, a + half, a - half, true); g.closePath(); g.fill();
      });
    });
  }
  /* How the direction turned: one arc for every step of time, the oldest in the middle, now at the rim */
  function trail(g, o, path, color) {
    const n = path.length, thick = (o.out + 3 - o.in - 2) / n;
    g.setLineDash([]); g.lineCap = "butt"; g.lineWidth = Math.max(1, thick - 1.4);
    path.forEach((q, i) => {
      if (!q) return;
      const k = (i + 0.5) / n, half = lerp(20, 13, k) * RAD, a = (q.d - 90) * RAD;
      g.strokeStyle = rgba(color(q.v), lerp(0.42, 1, k)); g.beginPath(); g.arc(o.x, o.y, o.in + 2 + thick * (i + 0.5), a - half, a + half); g.stroke();
    });
  }
  /* Where it comes from right now: a pointer at the rim that shivers with the gusts */
  function pointer(g, o, deg, color, edge) {
    const [ax, ay] = spot(o, deg, o.r - 5), side = 11.5, out = o.r + 18, a = deg * RAD, at = (d, s) => [o.x + d * Math.sin(a) + s * Math.cos(a), o.y - d * Math.cos(a) + s * Math.sin(a)];
    g.setLineDash([]); g.lineJoin = "round"; g.beginPath(); g.moveTo(ax, ay); g.lineTo(...at(out, side)); g.lineTo(...at(out - 6, 0)); g.lineTo(...at(out, -side)); g.closePath();
    g.strokeStyle = edge; g.lineWidth = 4; g.stroke(); g.fillStyle = color; g.fill();
  }

  class MaiHaWindCard extends WeatherCard {
    constructor() {
      super(); this._air = new Air();
      const line = document.createElement("div"); line.className = "fields"; line.id = "press"; this._$.scene.append(line); this._$.press = line;
    }
    setConfig(config) { this._air = new Air(); super.setConfig(config); }
    _unit() { const u = this._config.units; if (u !== "auto") return u; const s = this._unitOf(this._config.wind_entity); return SPEED[s] ? s : /^kt/i.test(s) ? "kn" : "km/h"; }
    _speed(v, bare) {
      if (!known(v)) return "-";
      const u = this._unit();
      if (u === "bft") return `${beaufort(v)}${bare ? "" : "\u00a0Bft"}`;
      const k = v * SPEED[u];
      return `${this._number(k, u === "m/s" && k < 10 ? 1 : 0)}${bare ? "" : `\u00a0${u}`}`;
    }
    /* In the unit of the sensor, as people know it */
    _press(v, bare) { const s = this._unitOf(this._config.pressure_entity), u = PRESSURE[s] ? s : "hPa", fine = /inHg|kPa|psi/.test(u); return known(v) ? `${this._number(v * PRESSURE[u], fine ? 2 : bare ? 1 : 0, false, true)}\u00a0${u}` : "-"; }
    want(now) {
      const c = this._config, from = now - c.window * HOUR;
      return [{ id: c.wind_entity, from }, { id: c.gust_entity, from }, { id: c.direction_entity, from, raw: true }, { id: c.pressure_entity, from: Math.max(from, now - 27 * HOUR) }];
    }

    model(now, tz) {
      const c = this._config, speed = this._get("wind_entity");
      if (!c.wind_entity) return null;
      const long = c.window > 48, from = now - c.window * HOUR, winds = this._list("wind_entity").filter((q) => q.t >= from), gusts = this._list("gust_entity").filter((q) => q.t >= from), dirs = this._list("direction_entity").filter((q) => q.t >= from);
      const gust = this._get("gust_entity"), dir = this._get("direction_entity"), v = speed || 0, calm = v < 0.3, n = Math.round(c.window * (long ? 2 : 6)), fine = c.window * (long ? 4 : 12);
      const ws = slots(winds, from, now, n), ds = directions(dirs, from, now, n), rose = roseOf(directions(dirs, from, now, fine), slots(winds, from, now, fine)), all16 = rose && rose.map(sum), main = rose ? all16.indexOf(Math.max(...all16)) * 22.5 : null, today = dayStart(now, tz);
      /* The trail has 12 to 16 rings, whatever the period */
      const steps = { 48: 16, 168: 14 }[c.window] || 12, td = directions(dirs, from, now, steps), tw = slots(winds, from, now, steps), path = td.map((d, i) => { return d === null || (known(tw[i]) && tw[i] < 0.3) ? null : { d, v: known(tw[i]) ? tw[i] : 0 }; });
      if (dir !== null && !calm) path[steps - 1] = { d: dir, v };
      const top = this._get("max_entity"), seen = range(gusts.length ? gusts : winds, today, now), max = Math.max(top ?? -1, seen ? seen.max.v : -1, gust ?? -1, v), all = range(winds, from, now);
      const time = new Intl.NumberFormat(this._lang(), { style: "unit", unit: long ? "day" : "hour", unitDisplay: "narrow" }).format(long ? c.window / 24 : c.window);
      const points = (d) => (d === null ? "" : this._raw(POINTS[point(d)])), vars = { gust: this._speed(gust), wind: this._speed(speed), from: points(dir), name: dir === null ? "" : NAMES[point(dir)], main: points(main), time };
      const way = trendOf(winds, now), detail = calm && main !== null ? "detail_calm" : dir === null ? (c.direction_entity ? "detail_none" : "") : way > 0 ? "detail_up" : way < 0 ? "detail_down" : "detail";
      const letters = this._raw("letters").split(" "), side = (d) => ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"][point(d, 16)].replace(/[NESW]/g, (x) => letters["NESW".indexOf(x)] || x);
      const value = { speed: this._speed(speed), gust: this._speed(gust), max: this._speed(max < 0 ? null : max), average: this._speed(all && all.mean), direction: dir === null ? "-" : `${side(dir)} ${Math.round(dir)}°`, main: main === null ? "-" : side(main), force: `${beaufort(v)}`, name: dir === null ? "-" : NAMES[point(dir)] };
      const id = { speed: c.wind_entity, gust: c.gust_entity, max: c.max_entity || c.gust_entity, average: c.wind_entity, direction: c.direction_entity, main: c.direction_entity, force: c.wind_entity, name: c.direction_entity };
      /* The pressure: where it was 3 hours ago says more than its value */
      const p = this._get("pressure_entity"), plist = p === null ? [] : this._list("pressure_entity"), old = around(plist, now - 3 * HOUR), change = known(old) && known(p) ? p - old : null, line = slots(plist, now - DAY, now, 48); if (known(p)) line[47] = p;
      vars.change = this._press(change === null ? null : Math.abs(change), true);
      const kmh = (gust || 0) * 3.6, strong = c.alert && gust !== null && kmh >= (+c.alert_from || 0) - 0.05, storm = kmh >= 89, drop = c.alert && change !== null && -change >= +c.drop_from, bar = (level, key) => ({ level, title: this._tr(`alert_title${key}`, vars), text: this._tr(`alert_msg${key}`, vars) });
      return {
        now, tz, from, long, speed: v, gust: gust === null ? v * 1.35 : gust, dir, calm, rose, path, ds, ws, gs: slots(gusts, from, now, n, "hi"), letters, here: dir === null ? null : [side(dir), `${Math.round(dir)}°`],
        press: p === null ? null : { line, change, tone: change !== null && change <= -1.6 ? "#ffb37a" : "#cfe6f5", cells: [{ label: this._raw("pressure"), value: this._press(p) }, null, { label: this._raw("soon"), value: this._raw(`soon_${comingOf(change)}`) }] },
        head: { title: this._raw(`force_${beaufort(v)}`), detail: detail && this._tr(detail, vars), num: this._speed(speed), of: gust === null ? "" : this._tr("gusts", { ...vars, gust: this._speed(gust, true) }), id: c.wind_entity, numId: c.gust_entity || c.wind_entity },
        cells: (c.fields || []).map((k) => ({ label: this._tr(`field_${k}`, vars), value: value[k], id: id[k] })),
        alert: strong ? bar(kmh >= 118 ? "purple" : storm ? "red" : kmh >= 75 ? "orange" : "yellow", storm ? "_storm" : "") : drop ? bar(-change >= 10 ? "orange" : "yellow", "_drop") : null,
      };
    }

    plan(m, { w, top, foot, plain }) {
      const c = this._config, round = c.layout !== "chart" && !!c.direction_entity, chart = c.layout !== "rose" || !round, labels = [];
      const r = Math.round(clamp(w * 0.25, 68, 122)), disc = round ? { x: w / 2, y: top + 22 + r, r, in: Math.round(r * 0.36), out: r - 9 } : null;
      const y0 = disc ? disc.y + r + (chart ? 36 : 30) : top + 34, high = chart ? 84 : 0, base = y0 + high, X = (t) => ((t - m.from) / (m.now - m.from)) * w;
      if (disc) {
        /* The pointer takes the place of a letter when the wind comes from there */
        m.letters.slice(0, 4).forEach((l, i) => { const off = m.dir === null || m.calm ? 180 : Math.abs(((m.dir - i * 90 + 540) % 360) - 180); if (off < 17) return; const [x, y] = spot(disc, i * 90, r + 13); labels.push({ x, y, text: l, on: `mid up${i ? "" : " on"}` }); });
        if (m.here) labels.push({ x: disc.x, y: disc.y - 7, text: m.here[0], on: `mid up here${m.here[0].length > 2 ? " long" : ""}` }, { x: disc.x, y: disc.y + 12, text: m.here[1], on: "mid up" });
      }
      /* Round numbers for the scale, in the unit of the card */
      const u = this._unit() === "bft" ? "km/h" : this._unit(), k = SPEED[u], tops = [...m.gs, ...m.ws].filter(known), peak = Math.max(...tops, m.gust, 5) * 1.12, step = [2, 5, 10, 20, 25, 50, 100].find((s) => (peak * k) / s <= 3.4) || 100, Y = (v) => base - (v / peak) * high, lines = [];
      let best = null;
      if (chart) {
        for (let v = step; Y(v / k) > y0 + 7; v += step) lines.push(Y(v / k));
        lines.forEach((y, i) => { labels.push({ x: 16, y, text: `${this._number(step * (i + 1))}${i ? "" : `\u00a0${u}`}`, on: "up pill" }); });
        const day = c.window > 48 ? 24 : c.window > 24 ? 12 : c.window < 24 ? 3 : 6;
        labels.push(...this._hours(m.from, m.now, X, base + 31, m.tz, day, m.now).map((q) => (m.long && !/ on/.test(q.on) ? { ...q, text: this._day(m.from + (q.x / w) * (m.now - m.from), m.tz, { weekday: "short" }) } : q)));
        /* The strongest gust gets its number */
        const i = m.gs.reduce((b, v, j) => (known(v) && (b < 0 || v > m.gs[b]) ? j : b), -1);
        if (i >= 0 && m.gs[i] * 3.6 >= 8) { const x = X(m.from + ((i + 0.5) / m.gs.length) * (m.now - m.from)); if (x > 74) { best = { x: Math.min(x, w - 5), y: Y(m.gs[i]) }; labels.push({ x: clamp(x, 90, w - 22), y: best.y - 14, text: this._speed(m.gs[i], true), on: "mid up on" }); } }
      }
      const below = m.press ? 58 : 0, body = base + (chart ? 57 : 14) + (foot || (chart ? 2 : -14)), sun = this._sun.height;
      return { h: body + below, below, body, y0, base, high, peak, X, Y, lines, labels, disc, chart, best, sky: skyAt(sun), dark: ease((-sun - 2) / 8), plain, top };
    }

    _update() {
      super._update();
      const v = this._view, $ = this._$.press, p = v && v.m.press;
      $.hidden = !p;
      if (!p) return;
      $.classList.toggle("small", this._width < 345);
      put($, p.cells.map((q) => (q ? `<div data-e="${esc(this._config.pressure_entity)}" role="button" tabindex="0"><span>${esc(q.label)}</span>${esc(q.value)}</div>` : "<div></div>")).join(""));
      /* The line of the pressure takes the room between its two values */
      const wide = $.children[1].offsetWidth, x = $.offsetLeft + $.children[1].offsetLeft, half = Math.min(56, wide / 2 - 10), mid = clamp(this._width / 2, x + 10 + half, x + wide - 10 - half);
      this._line = half > 12 ? [mid - half, mid + half] : null;
      this._paint(0);
    }

    draw(g, v, dt) {
      const { w, h, m, base, X, Y, plain, disc } = v, A = this._air, still = this._stillNow(), ink = plain ? this._ink : "#ffffff", ground = plain ? this._paper : groundOf(v.sky[0]), k = A.beat(dt, m.speed, m.gust);
      const n = m.ws.length, at = (i) => X(m.from + ((i + 0.5) / n) * (m.now - m.from)), edge = (list) => list.map((p) => p.map(([x, y], i) => (i === 0 && x < 12 ? [-2, y] : i === p.length - 1 && x > w - 12 ? [w + 2, y] : [x, y])));
      const speeds = edge(pieces(m.ws, at, Y)), gusts = edge(pieces(m.gs, at, Y));

      if (!plain) { paintSky(g, w, base, [mix(v.sky[0], "#0a2238", 0.16), mix(v.sky[0], v.sky[1], 0.5)]); stars(g, w, v.top + 40, v.dark * 0.8, this._clock); }
      if (!m.calm) A.draw(g, dt, { w, h: base, k, from: m.dir === null ? 270 : m.dir, color: plain ? mix(this._paper, "#2f9fc4", 0.75) : "#ffffff", words: v.top - 12, disc, still });

      if (disc) {
        const deep = plain ? this._paper : mix(v.sky[0], "#04101f", 0.5), tones = plain ? ["#9fd6e6", "#36a6bd", "#e0a21b", "#d8583c"] : TONES;
        face(g, disc, { color: ink, back: plain ? this._paper : rgba(deep, 0.62) });
        if (this._config.rose === "trail") trail(g, disc, m.path, (s) => (plain ? tones[CLASSES.filter((q) => s >= q).length] : blow(s))); else if (m.rose) petals(g, disc, m.rose, tones);
        if (!m.here) dot(g, disc.x, disc.y, 3, rgba(ink, 0.7));
        if (m.dir !== null && !m.calm) pointer(g, disc, m.dir + (still ? 0 : 6 * k * Math.sin(A.t * (1.1 + 2.4 * k)) + 3 * Math.sin(A.t * 0.7)), ink, plain ? this._paper : rgba(deep, 0.55));
      }

      if (v.chart) {
        /* The wind in the color of its strength, the gusts as a veil above it */
        const fill = g.createLinearGradient(0, base - v.high, 0, base); for (let i = 0; i <= 8; i++) fill.addColorStop(i / 8, plain ? rgba(mix("#2f9fc4", "#d8583c", clamp((v.peak * (1 - i / 8) - 8) / 12)), 0.42) : rgba(blow(v.peak * (1 - i / 8)), 0.94));
        if (plain) { g.fillStyle = this._paper; fillUnder(g, gusts, base + 1); }
        g.fillStyle = plain ? rgba(ink, 0.08) : rgba("#ffffff", 0.24); fillUnder(g, gusts, base + 1);
        g.strokeStyle = rgba(ink, plain ? 0.18 : 0.26); g.lineWidth = 1; g.setLineDash([2, 4]); for (const y of v.lines) { g.beginPath(); g.moveTo(16, y); g.lineTo(w - 16, y); g.stroke(); } g.setLineDash([]);
        g.fillStyle = fill; fillUnder(g, speeds, base + 1);
        stroke(g, gusts, rgba(ink, plain ? 0.45 : 0.72), 1.2); stroke(g, speeds, plain ? "#2f9fc4" : "#ffffff", 2.2);
        if (v.best) dot(g, v.best.x, v.best.y, 2.8, ink);
      }
      g.fillStyle = ground; g.fillRect(0, base, w, h - base + 2);
      g.fillStyle = rgba(ink, plain ? 0.25 : 0.42); g.fillRect(0, base - 0.5, w, 1);

      /* Arrows along the hours: which way it was blowing, and how hard */
      if (v.chart) {
        const every = Math.max(1, Math.round(n / Math.max(5, Math.floor(w / 30)))), y = base + 16;
        for (let i = Math.floor(every / 2); i < n; i += every) {
          const d = m.ds[i], x = at(i);
          if (d === null || x < 14 || x > w - 14) continue;
          const s = m.ws[i] || 0, size = lerp(5.5, 11, push(s)), a = (d + 180) * RAD, q = (b, l) => [x + l * Math.sin(a + b), y - l * Math.cos(a + b)];
          g.fillStyle = s < 0.5 ? rgba(ink, 0.3) : plain ? ink : blow(s); g.beginPath(); g.moveTo(...q(0, size)); g.lineTo(...q(2.45, size)); g.lineTo(...q(Math.PI, size * 0.3)); g.lineTo(...q(-2.45, size)); g.closePath(); g.fill();
        }
      }

      /* The last 24 hours of the pressure, no more than a hint */
      if (m.press) {
        const y0 = v.body + 11, high = 24, [a, b] = this._line || [0, 0], all = m.press.line.filter(known), lo = Math.min(...all), size = Math.max(4, Math.max(...all) - lo), mid = lo + (Math.max(...all) - lo) / 2, P = pieces(m.press.line, (i) => lerp(a, b, i / 47), (q) => y0 + high / 2 - ((q - mid) / size) * high);
        g.fillStyle = rgba(ink, 0.16); g.fillRect(16, v.body, w - 32, 1);
        if (b) stroke(g, P, plain ? rgba(ink, 0.55) : rgba(m.press.tone, 0.9), 1.8);
        if (b && P.length) { const e = P[P.length - 1], [x, y] = e[e.length - 1]; dot(g, x, y, 3, plain ? ink : m.press.tone); }
      }
    }
  }

  MaiHaWindCard.spec = {
    tag: "mai-ha-wind-card", name: "mAI HA Wind Card", version: "0.1.0", badge: "#bfe6f5", description: "The wind as it blows, a wind rose with where it came from, and a warning before things fly away.",
    texts: TEXTS, groups: GROUPS, editor: EDITOR, options: OPTIONS, defaults: DEFAULTS, sensors: SENSORS,
    form: (p, c, ready) => [
      p.group("_sensors", "mdi:weather-windy", ["wind_entity", "gust_entity", "direction_entity", "max_entity", "pressure_entity"].map(p.sensor), !ready),
      p.group("_look", "mdi:palette-outline", [p.choice("rose"), p.grid(p.choice("window"), p.choice("layout"), p.choice("look"), p.choice("motion"), p.choice("units"), p.choice("language"))], ready),
      p.group("_show", "mdi:format-list-bulleted", [p.many("fields")]),
      p.group("_alert", "mdi:alert-outline", [p.toggle("alert"), p.grid(p.number("alert_from", 10, 200, 1, "km/h"), p.number("drop_from", 1, 20, 0.5, "hPa")), p.choice("alert_color", true)]),
    ],
  };
  register(MaiHaWindCard, { beaufort, point, push, roseOf, meanDirection, directions, trendOf, comingOf, Air, NAMES });
}
