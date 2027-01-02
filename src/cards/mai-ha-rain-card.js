/*
 * Elements - Rain
 * Rain now, the last hours and every total of your weather station, for Home Assistant.
 * No dependencies, no build step: this file is the source.
 *
 * Testing project, built with AI. See the README.
 */
{
  const TAG = "mai-ha-rain-card";
  const MIN = 6e4, HOUR = 36e5, DAY = 864e5;

  /* ------------------------------------------------------------------ */
  /* Texts, from translations/. Every one can be overridden in the config */
  /* ------------------------------------------------------------------ */
  const { TEXTS, EDITOR, CARD } = wordsOf("rain");

  const TEXT_GROUPS = {
    rain: ["rain_drizzle", "rain_light", "rain_moderate", "rain_heavy", "rain_very_heavy", "rain_burst", "rain_stopped", "dry_for", "dry_unknown",
      "detail_since", "detail_today", "detail_hour", "detail_stopped", "detail_last", "detail_last_today", "detail_last_day", "detail_none", "now_peak", "now_today"],
    values: ["field_rate", "field_hour", "field_today", "field_h24", "field_event", "field_last_event", "field_week", "field_month", "field_year", "field_total", "field_peak", "short_days", "short_hours",
      "days_title", "days_wet", "axis_now", "axis_today"],
    alert: ["alert_title", "alert_heavy", "alert_heavy_msg", "alert_very_heavy", "alert_very_heavy_msg", "alert_burst", "alert_burst_msg"],
  };

  const OPTIONS = {
    language: LANGUAGES,
    calm_elements: Calm.LOOKS, forecast_color: Calm.HUES,
    units: ["auto", "mm", "in"],
    layout: ["layers", "both", "horizon"],
    rain_style: ["drops", "drip", "dots", "lines"],
    motion: ["full", "calm", "still"],
  };
  const FIELDS = ["rate", "hour", "today", "h24", "event", "week", "month", "year", "total", "peak"];
  const ROWS = ["hour", "today", "h24", "event", "week", "month", "year", "total"];
  const WINDOWS = ["auto", 3, 12, 24, 72, 192];
  /* Which sensor holds which value */
  const ENTITY = { rate: "rate_entity", hour: "hourly_entity", today: "daily_entity", h24: "h24_entity", event: "event_entity", week: "weekly_entity", month: "monthly_entity", year: "yearly_entity", total: "total_entity" };
  const ENTITIES = [...Object.values(ENTITY), "state_entity"];

  const DEFAULTS = {
    language: "auto", calm_elements: "none", units: "auto", layout: "layers", rain_style: "drops", reflection: false, motion: "full", window: "auto", show_header: true,
    fields: ["hour", "today", "h24"], days: true, totals: true,
    alert: true, alert_from: 30, alert_color: "level", touch_values: true, forecast: true, forecast_days: 7, forecast_color: "none",
  };

  /* ------------------------------------------------------------------ */
  /* Small helpers                                                       */
  /* ------------------------------------------------------------------ */
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, ease = (k) => { const c = clamp(k); return c * c * (3 - 2 * c); };
  const n1 = (v) => Math.round(v * 10) / 10;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const put = (node, html) => { if (node._html !== html) { node._html = html; node.innerHTML = html; } };
  const hash = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const random = (seed) => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const mix = (a, b, k) => { const A = hex(a), B = hex(b); return `#${A.map((v, i) => Math.round(lerp(v, B[i], clamp(k))).toString(16).padStart(2, "0")).join("")}`; };
  const rgba = (c, a) => `rgba(${hex(c).join(",")},${a})`;

  /* White or near-black, whichever reads better on a hex color */
  function inkOn(color) {
    const [r, g, b] = hex(color).map((v) => v / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)), l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    return 1.05 / (l + 0.05) >= (l + 0.05) / 0.06 ? "#ffffff" : "#1c1a14";
  }
  /* Any CSS color as hex, so the text on it can be chosen. Unknown colors become red. */
  function toHexColor(color, fallback = "#cf3a3a") {
    if (Array.isArray(color)) return `#${color.map((x) => clamp(Math.round(x), 0, 255).toString(16).padStart(2, "0")).join("")}`;
    if (/^#[0-9a-f]{6}$/i.test(color)) return color;
    if (typeof document === "undefined") return fallback;
    const g = document.createElement("canvas").getContext("2d");
    g.fillStyle = "#010203"; g.fillStyle = color;
    return /^#[0-9a-f]{6}$/i.test(g.fillStyle) && g.fillStyle !== "#010203" ? g.fillStyle : fallback;
  }

  /* ---- Time in the Home Assistant time zone ---- */
  const FORMATS = {};
  function parts(ms, tz) {
    const f = FORMATS[tz] || (FORMATS[tz] = new Intl.DateTimeFormat("en-US", { timeZone: tz, year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", hourCycle: "h23" }));
    return Object.fromEntries(f.formatToParts(ms).filter((p) => p.type !== "literal").map((p) => [p.type, +p.value]));
  }
  /* Clock time to milliseconds. Days are allowed to run over: day 0 is the last day of the month before. */
  function wallTime(y, m, d, h, tz) {
    const guess = Date.UTC(y, m - 1, d, h), off = (t) => { const p = parts(t, tz); return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - t; };
    const once = guess - off(guess);
    return guess - off(once);
  }
  /* Does this language write 10 PM or 22? Asked once per language. */
  const TWELVE = new Map();
  const twelve = (lang) => {
    if (!TWELVE.has(lang)) TWELVE.set(lang, new Date(2023, 0, 1, 22).toLocaleString(lang).includes("10"));
    return TWELVE.get(lang);
  };
  const dayStart = (ms, tz, add = 0) => { const p = parts(ms, tz); return wallTime(p.year, p.month, p.day + add, 0, tz); };
  const dayNumber = (ms, tz) => { const p = parts(ms, tz); return Math.round(Date.UTC(p.year, p.month - 1, p.day) / DAY); };

  /* ------------------------------------------------------------------ */
  /* Rain                                                                */
  /* ------------------------------------------------------------------ */
  /* Millimeters, or millimeters per hour, from any unit Home Assistant uses for rain */
  function toMm(v, unit = "") {
    const u = unit.toLowerCase(), k = u.startsWith("in") ? 25.4 : u.startsWith("cm") ? 10 : 1;
    return (v * k) / (/\/d/.test(u) ? 24 : 1);
  }

  /* Intensity steps in mm/h: debole, moderata, forte, molto forte, nubifragio (University of Naples), plus drizzle */
  const LEVELS = [{ key: "drizzle", from: 0 }, { key: "light", from: 0.5 }, { key: "moderate", from: 2 }, { key: "heavy", from: 10 }, { key: "very_heavy", from: 30 }, { key: "burst", from: 60 }];
  const levelOf = (rate) => LEVELS.filter((l) => rate >= l.from).pop().key;
  /* 0 to 1, from the first drops to a cloudburst. It drives colors, waves and the number of drops. */
  const force = (rate) => clamp(Math.log10(1 + rate) / Math.log10(61));

  const ALERTS = { heavy: ["#f4c430", "#3d2c00"], very_heavy: ["#f08a3c", "#3f1a00"], burst: ["#cf3a3a", "#ffffff"] };
  function rainAlert(c, rate) {
    if (!c.alert || rate === null || rate <= 0 || rate < (+c.alert_from || 0)) return null;
    const l = levelOf(rate), key = l === "burst" || l === "very_heavy" ? l : "heavy";
    if (!c.alert_color || c.alert_color === "level") return { key, bg: ALERTS[key][0], ink: ALERTS[key][1] };
    const bg = c.alert_color === "red" ? "#cf3a3a" : toHexColor(c.alert_color);
    return { key, bg, ink: inkOn(bg) };
  }

  /* History is a list of steps { t, v }: the value v holds from t until the next step.
     Average of the steps in n equal slots between a and b. */
  function bins(steps, a, b, n) {
    const out = new Array(n).fill(0), size = (b - a) / n;
    steps.forEach((s, i) => {
      if (!(s.v > 0)) return;
      const to = Math.min(b, i + 1 < steps.length ? steps[i + 1].t : b);
      let t = Math.max(a, s.t);
      for (let k = clamp(Math.floor((t - a) / size), 0, n - 1); t < to && k < n; k++) {
        const edge = k === n - 1 ? to : Math.min(to, a + (k + 1) * size);
        if (edge > t) { out[k] += s.v * (edge - t); t = edge; }
      }
    });
    return out.map((v) => v / size);
  }
  const amount = (steps, a, b) => (bins(steps, a, b, 1)[0] * (b - a)) / HOUR;

  /* The rain that is falling, or the last one: start, end and peak. Short breaks belong to it. */
  function spell(steps, now, gap = 45 * MIN) {
    let start = null, end = null, peak = null;
    for (let i = steps.length - 1; i >= 0; i--) {
      if (!(steps[i].v > 0)) continue;
      const to = Math.min(now, i + 1 < steps.length ? steps[i + 1].t : now);
      if (end === null) end = to;
      else if (start - to > gap) break;
      start = steps[i].t;
      if (!peak || steps[i].v > peak.v) peak = { v: steps[i].v, t: steps[i].t };
    }
    return start === null ? null : { start, end, peak };
  }
  /* Totals per hour or per day become steps too, so every chart reads the same kind of list */
  const asSteps = (list, size) => list.flatMap((q, i) => (i + 1 < list.length && list[i + 1].t <= q.t + size ? [{ t: q.t, v: (q.v * HOUR) / size }] : [{ t: q.t, v: (q.v * HOUR) / size }, { t: q.t + size, v: 0 }]));

  /* What is going on, from everything that is known. `wet` goes from 1 to 0 in the two hours after the rain. */
  function read({ now, rate, on, steps, hours, days }) {
    const raining = rate > 0 || !!on, r = Math.max(rate || 0, raining ? 0.1 : 0);
    let last = spell(steps, now), exact = true;
    if (!last && !raining) {
      const s = spell(asSteps(hours, HOUR), now, 3 * HOUR);
      if (s) last = s;
      else { const d = [...days].reverse().find((q) => q.v > 0); if (d) { last = { start: d.t, end: d.t + DAY, peak: null }; exact = false; } }
    }
    const since = raining ? 0 : last ? Math.max(0, now - last.end) : Infinity;
    return { raining, rate: r, level: raining ? levelOf(r) : null, force: raining ? force(r) : 0, last, exact, since, wet: raining ? 1 : clamp(1 - since / (2 * HOUR)) };
  }

  /* Hours to show: short in a sudden downpour, longer when it has been dry for a while */
  function pickWindow(m, choice) {
    if (+choice) return +choice;
    if (m.raining && m.rate >= 10 && m.last && m.last.end - m.last.start < 2 * HOUR) return 3;
    if (m.raining || m.since < 20 * HOUR) return 24;
    return m.since < 7.2 * DAY ? 192 : 720;
  }

  /* Rain sensors by name. One device and one gauge at a time: the most complete set, then the one that measured more.
     `near` asks for the set that a given sensor belongs to. */
  function findSensors(hass, near) {
    const all = Object.values((hass && hass.states) || {}), text = (s) => `${s.entity_id} ${(s.attributes || {}).friendly_name || ""}`.toLowerCase().replace(/[_-]/g, " ");
    const rainy = all.filter((s) => s.entity_id.startsWith("sensor.") && (/precipitation/.test((s.attributes || {}).device_class || "") || /\brain|\bpioggia|\bpiogge/.test(text(s))));
    const tests = {
      rate_entity: (s, t) => (s.attributes || {}).device_class === "precipitation_intensity" || /rate|intensit/.test(t),
      hourly_entity: (s, t) => /hourly|last hour|orari|ultima ora/.test(t), h24_entity: (s, t) => /24 ?h|h24|24 ?ore/.test(t), daily_entity: (s, t) => /daily|today|giornalier|oggi/.test(t),
      event_entity: (s, t) => /event/.test(t), weekly_entity: (s, t) => /week|settiman/.test(t), monthly_entity: (s, t) => /month|mensil|mese/.test(t), yearly_entity: (s, t) => /year|annual|anno/.test(t), total_entity: (s, t) => /total/.test(t),
    };
    const pick = (list) => {
      const out = {};
      for (const [key, test] of Object.entries(tests)) { const s = list.find((q) => !Object.values(out).includes(q.entity_id) && (key === "rate_entity" || (q.attributes || {}).device_class !== "precipitation_intensity") && test(q, text(q))); if (s) out[key] = s.entity_id; }
      return out;
    };
    const device = (s) => (((hass && hass.entities) || {})[s.entity_id] || {}).device_id || "", groups = {};
    for (const s of rainy) { const k = `${device(s)}|${/piezo/.test(text(s))}`; (groups[k] = groups[k] || []).push(s); }
    const fell = (o) => ["yearly_entity", "monthly_entity", "weekly_entity", "daily_entity"].reduce((a, k) => a + (o[k] ? parseFloat(hass.states[o[k]].state) || 0 : 0), 0), full = (o) => Math.min(4, Object.keys(o).length);
    const own = Object.values(groups).filter((l) => l.some((s) => s.entity_id === near));
    const best = (own.length ? own : Object.values(groups)).map(pick).sort((a, b) => full(b) - full(a) || fell(b) - fell(a) || Object.keys(b).length - Object.keys(a).length)[0] || {};
    const state = all.find((s) => s.entity_id.startsWith("binary_sensor.") && !/battery|connectivity|problem|update/.test((s.attributes || {}).device_class || "") && /\brain|\bpioggia/.test(text(s)));
    return state ? { ...best, state_entity: state.entity_id } : best;
  }

  /* ------------------------------------------------------------------ */
  /* Drawing. Flat shapes only: the wet feeling comes from how they move */
  /* ------------------------------------------------------------------ */
  const TAU = Math.PI * 2, ICE = "#e4f8fc", AQUA = "#6fdcf0", LAYER = ["#9fe2ee", "#6cc3d6", "#1f7793", "#145c78", "#0b3a52", "#082c40", "#06202f", "#041721"];
  const LOOK = { dry: ["#1c5794", "#5e9dd2", "#143a5e"], rain: ["#2b4757", "#7290a0", "#1b333f"], burst: ["#23233f", "#5a5a80", "#191a30"], night: ["#0b1a2c", "#24405a", "#0a1624"] };

  /* Sky at the top, sky at the horizon and ground */
  function colors(m, dark) {
    const k = m.raining ? ease((m.force - 0.42) / 0.55) : 0;
    return LOOK.dry.map((c, i) => mix(mix(mix(LOOK.rain[i], LOOK.burst[i], k), c, m.raining ? 0 : 1 - m.wet), LOOK.night[i], dark ? 0.55 : 0));
  }

  /* Round below, pointed above. x, y is the center of the round part. */
  function drop(g, x, y, r, long = 2.7) {
    g.moveTo(x, y - r * long);
    g.bezierCurveTo(x + r * 0.3, y - r * 1.5, x + r, y - r * 0.75, x + r, y);
    g.arc(x, y, r, 0, Math.PI);
    g.bezierCurveTo(x - r, y - r * 0.75, x - r * 0.3, y - r * 1.5, x, y - r * long);
  }
  const dot = (g, x, y, r) => { g.moveTo(x + r, y); g.arc(x, y, r, 0, TAU); };

  /* The rhythm of a drip: it grows, lets go at 0.8 and pulls back. */
  const beat = (i, t, f, slow = 1) => (t / (lerp(1.9, 0.75, f) * slow * (0.8 + 0.4 * hash(i))) + hash(i + 9)) % 1;
  const swell = (k) => (k < 0.8 ? ease(k / 0.8) : 1 - ease((k - 0.8) / 0.14));

  /* A water surface seen from the side: every drop that lands sends a small wave to both sides */
  class Water {
    constructor() { this.n = 0; }
    fit(w) { const n = Math.max(24, Math.round(w / 4) + 1); this.w = w; if (n !== this.n) { this.n = n; this.h = new Float32Array(n); this.v = new Float32Array(n); } }
    hit(x, power) {
      const c = (x / this.w) * (this.n - 1);
      for (let i = Math.max(0, Math.ceil(c - 5)); i <= Math.min(this.n - 1, c + 5); i++) this.v[i] += power * Math.exp(-((i - c) ** 2) / 2.6);
    }
    step(dt) {
      const { h, v, n } = this;
      for (let left = Math.min(dt, 0.1); left > 1e-4; left -= 1 / 90) {
        const d = Math.min(left, 1 / 90);
        for (let i = 0; i < n; i++) v[i] += (780 * ((i ? h[i - 1] : h[i]) + (i < n - 1 ? h[i + 1] : h[i]) - 2 * h[i]) - 9 * h[i] - 2.3 * v[i]) * d;
        for (let i = 0; i < n; i++) h[i] = clamp(h[i] + v[i] * d, -11, 11);
      }
    }
    at(x) { const c = clamp(x / this.w, 0, 0.9999) * (this.n - 1), i = Math.floor(c); return lerp(this.h[i], this.h[i + 1], c - i); }
  }

  /* The intensity chart hangs from a line. Four ways to draw the same values: `len` in pixels per column. */
  const CHART = {
    lines(g, s) {
      g.beginPath();
      s.len.forEach((l, i) => { if (l) { const x = (i + 0.5) * s.p; g.moveTo(x, s.top); g.lineTo(x, s.top + l); } });
      g.strokeStyle = rgba(ICE, 0.95); g.lineWidth = Math.min(2.2, s.p * 0.46); g.lineCap = "round"; g.stroke();
    },
    /* A string with a drop at its end. More rain, longer string and bigger drop. */
    drops(g, s) {
      g.beginPath();
      s.len.forEach((l, i) => { if (l) { const x = (i + 0.5) * s.p; g.moveTo(x, s.top); g.lineTo(x, s.top + l - 3); } });
      g.strokeStyle = rgba(ICE, 0.42); g.lineWidth = 1; g.stroke();
      g.beginPath();
      s.len.forEach((l, i) => { if (l) { const r = s.size(l), k = s.bulge(i); drop(g, (i + 0.5) * s.p, s.top + l + k * 2.5, r * (1 + 0.22 * k), 2.5); } });
      g.fillStyle = rgba(ICE, 0.97); g.fill();
    },
    /* Falling dots, small above and bigger below. The last columns move. */
    dots(g, s) {
      g.beginPath();
      s.len.forEach((l, i) => {
        if (!l) return;
        const gap = 7.2, x = (i + 0.5) * s.p, live = s.live(i), off = live ? (s.t * 26 * (0.8 + 0.4 * hash(i)) + hash(i) * gap) % gap : hash(i) * 2.4;
        for (let y = off + 2; y <= l + 0.5; y += gap) dot(g, x, s.top + y, lerp(0.8, Math.min(2.9, s.p * 0.37), clamp(y / Math.max(l, 22))));
      });
      g.fillStyle = rgba(ICE, 0.95); g.fill();
    },
    /* One body of water with rounded drips. Neighbors flow into each other near the line. */
    drip(g, s) {
      const r = s.p * 0.31, c = s.p / 2 - r, y0 = s.top, n = s.len.length, L = (i) => (i < 0 || i > n ? 0 : i === n ? L(n - 1) : s.len[i] ? Math.max(s.len[i], 4) + s.bulge(i) * 3.5 : 0);
      g.beginPath();
      for (let i = 0; i < n; i++) {
        const l = L(i);
        if (!l) continue;
        const x = (i + 0.5) * s.p, a = L(i - 1), b = L(i + 1), left = a ? Math.min(a, l) * 0.46 : 0, right = b ? Math.min(b, l) * 0.46 : 0, tip = r * (1 + 0.28 * s.bulge(i)), low = y0 + Math.max(l - tip, 1);
        /* Each drip closes on its own; the notches between two drips are round */
        const up = y0 + left, vp = y0 + right;
        g.moveTo(x - s.p / 2 - (a ? 0 : 3), y0 - 0.5);
        if (a) g.lineTo(x - s.p / 2, up); else g.quadraticCurveTo(x - r, y0, x - r, y0 + Math.min(5, l * 0.5));
        if (a) g.quadraticCurveTo(x - r, up, x - r, Math.min(low, up + c * 2.2));
        g.lineTo(x - tip, low); g.arc(x, low, tip, Math.PI, 0, true); g.lineTo(x + r, Math.min(low, vp + c * 2.2));
        if (b) { g.quadraticCurveTo(x + r, vp, x + s.p / 2, vp); g.lineTo(x + s.p / 2, y0 - 0.5); } else { g.lineTo(x + r, y0 + Math.min(5, l * 0.5)); g.quadraticCurveTo(x + r, y0, x + s.p / 2 + 3, y0 - 0.5); }
        g.closePath();
      }
      g.fillStyle = s.color; g.fill();
    },
  };
  const PITCH = { lines: 3.7, drops: 9, dots: 7.4, drip: 9.6 };

  /* Everything that moves: falling drops, splashes, rings and beads. Positions are in card pixels. */
  class Rain {
    constructor() { this.water = new Water(); this.clear(); }
    clear() { this.fall = []; this.splash = []; this.rings = []; this.beads = []; this.t = 0; this.debt = 0; this.rand = random(11); this.film = []; }

    /* o: { w, start, floor(x, z), force, wet, raining, calm, style, layers, tilt, dim, tips, slow, edge } */
    step(dt, o) {
      const { rand, water } = this, f = o.force;
      this.t += dt;
      water.fit(o.w);
      /* New drops */
      const busy = o.few || 1, speedy = lerp(190, 440, f), many = o.raining ? ((3.2 + 5 * f + 17 * f * f) * (o.w / 354) * busy * (o.calm ? 0.55 : 1) * speedy) / o.drop : 0;
      this.debt += many * dt;
      while (this.debt > 1) {
        this.debt -= 1;
        const r = lerp(1.6, 3.5, clamp(f * 0.6 + rand() * 0.5)), speed = speedy * (0.82 + rand() * 0.36);
        this.fall.push({ x: rand() * (o.w + (o.tilt ? 60 : 0)), y: o.start - rand() * 24, v: speed, r, a: o.dim || 1, z: rand() });
      }
      /* The live end of the chart lets go of a drop now and then */
      for (const q of o.tips || []) {
        if (beat(q.i, this.t - dt, f, o.slow) < 0.8 && beat(q.i, this.t, f, o.slow) >= 0.8) this.fall.push({ x: q.x, y: q.y + 3, v: 40, r: lerp(1.9, 3, f), a: 1, g: 620, z: rand() });
      }
      /* After the rain, the last drops */
      if (!o.raining && o.wet > 0 && rand() < dt * 0.55 * o.wet) this.fall.push({ x: 16 + rand() * (o.w - 32), y: o.start, v: 20, r: 2.3, a: 0.9, g: 520, z: rand() });

      for (const d of this.fall) {
        if (d.g) d.v = Math.min(520, d.v + d.g * dt);
        d.y += d.v * dt;
        if (o.tilt) d.x -= d.v * dt * 0.176;
        const y = o.floor(d.x, d.z);
        if (d.y >= y) {
          d.dead = true;
          if (d.x < 0 || d.x > o.w) continue;
          water.hit(d.x, d.r * d.r * lerp(9, 17, f) * (d.g ? 1.5 : 1));
          this.rings.push({ x: d.x, y, r: 1, a: d.a });
          const n = o.soft ? (rand() < 0.3 ? 1 : 0) : d.r > 1.9 || d.g ? 2 + (rand() < f ? 1 : 0) : rand() < 0.4 ? 1 : 0;
          for (let i = 0; i < n; i++) this.splash.push({ x: d.x, y: y - 1, y0: y, vx: (rand() - 0.5) * lerp(70, 120, f), vy: -lerp(62, 135, f) * (0.6 + rand() * 0.6), r: 0.8 + rand() * 0.7 });
        }
      }
      this.fall = this.fall.filter((d) => !d.dead).slice(-160);
      for (const s of this.splash) { s.vy += 560 * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.dead = s.vy > 0 && s.y > s.y0; }
      this.splash = this.splash.filter((s) => !s.dead).slice(-90);
      for (const q of this.rings) { q.r += dt * 26; q.a -= dt * 1.15; }
      this.rings = this.rings.filter((q) => q.a > 0).slice(-40);
      water.step(dt);
      if (o.style === "dots" && o.layers) this.stepBeads(dt, o);
    }

    /* Flat beads on the sky. They grow, and when they are heavy enough they run down into the water. */
    stepBeads(dt, o) {
      const { rand, beads } = this, most = Math.round((o.raining ? 26 + 40 * o.force : 30 * o.wet) * (o.w / 354));
      if (o.raining && beads.length < most && rand() < dt * lerp(7, 34, o.force)) beads.push({ x: 6 + rand() * (o.w - 12), y: 6 + rand() * (o.edge - 14), r: 0.9, max: 1.7 + Math.pow(rand(), 1.7) * lerp(3.4, 4.6, o.force), v: 0 });
      for (const b of beads) {
        if (b.trail) { b.r -= dt * 0.42; if (b.r < 0.35) b.dead = true; continue; }
        if (!b.v && b.r < b.max) b.r += dt * lerp(0.9, 3.4, o.force) * (o.raining ? 1 : 0);
        if (!b.v && b.r > 4 && rand() < dt * lerp(0.3, 0.9, o.force)) { b.v = 12; b.mark = b.y; }
        if (b.v) {
          b.v = Math.min(lerp(75, 190, o.force), b.v + dt * lerp(60, 210, o.force)); b.y += b.v * dt; b.x += Math.sin(b.y * 0.11 + b.max * 9) * dt * 9;
          if (b.y - b.mark > 9 + 7 * hash(b.mark)) { b.mark = b.y; b.r = Math.max(2.8, b.r - 0.14); beads.push({ x: b.x, y: b.y - b.r * 2.4, r: 1.5, trail: true }); }
          for (const c of beads) if (c !== b && !c.dead && !c.v && Math.hypot(c.x - b.x, c.y - b.y) < c.r + b.r) { c.dead = true; b.r = Math.min(5.6, Math.hypot(b.r, c.r * 0.7)); }
          const y = o.floor(b.x);
          if (b.y > y) { b.dead = true; this.water.hit(clamp(b.x, 0, o.w), b.r * b.r * 9); }
        } else if (!o.raining) { b.r -= dt * (o.wet ? 0.05 : 6); if (b.r < 0.5) b.dead = true; }
      }
      this.beads = beads.filter((b) => !b.dead).slice(-150);
    }
  }

  /* The top edge of the card when it drips: a thin film with a few slow drips. `room` says how low they may go. */
  const filmDrips = (w, room, t, f) => Array.from({ length: Math.round(w / 23) }, (_, i) => { const x = (i + 0.5 + 0.55 * (hash(i + 40) - 0.5)) * (w / Math.round(w / 23)), long = lerp(5, room(x), 0.35 + 0.65 * hash(i + 70)); return { i: i + 200, x, y: lerp(4, long, swell(beat(i + 200, t, f, 2.6))) }; });
  function film(g, w, list, r) {
    g.beginPath(); g.moveTo(-2, -2); g.lineTo(-2, 3);
    for (const d of list) {
      const low = Math.max(3.6, d.y), side = r * 2.3;
      g.lineTo(d.x - side, 3); g.quadraticCurveTo(d.x - r, 3, d.x - r, Math.max(3.4, low - r * 0.4)); g.lineTo(d.x - r, low); g.arc(d.x, low, r, Math.PI, 0, true); g.lineTo(d.x + r, Math.max(3.4, low - r * 0.4)); g.quadraticCurveTo(d.x + r, 3, d.x + side, 3);
    }
    g.lineTo(w + 2, 3); g.lineTo(w + 2, -2); g.closePath(); g.fill();
  }

  const CSS = `
    :host{display:block;font-family:var(--elements-font,inherit)}
    [hidden]{display:none!important}
    ha-card{overflow:hidden;color:var(--primary-text-color);transition:none}
    .alert{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:2px 12px;padding:8px 16px;font-size:14px;line-height:1.4}
    .alert b{display:flex;align-items:center;gap:8px;font-weight:500}.alert span{font-size:13px}.alert svg{flex:none}
    .alert path{fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
    .scene{position:relative;overflow:hidden;color:#fff}
    canvas{position:absolute;left:0;top:0;display:block}
    .hd{position:relative;display:flex;justify-content:space-between;gap:12px;padding:16px 16px 0}
    .hd>div{min-width:0}.hd>div+div{text-align:right;flex:none}
    .sub{font-size:13px;line-height:19px}.hd .sub{opacity:.93}
    .big{font-size:26px;font-weight:500;line-height:33px;letter-spacing:-.01em;margin-top:2px;white-space:nowrap}
    .num{font-size:18px;font-weight:500;line-height:30px;margin-top:5px;white-space:nowrap}
    .fields{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px 8px}
    .fields div{font-size:15px;font-weight:500;line-height:21px;font-variant-numeric:tabular-nums}
    .fields span{display:block;font-size:12px;font-weight:400;line-height:17px}
    .fields div:nth-child(3n+2){text-align:center}.fields div:nth-child(3n){text-align:right}
    .scene .fields{position:absolute;left:16px;right:16px;bottom:16px}.scene .fields span{opacity:.88}
    .row{position:absolute;left:16px;right:16px;display:flex;justify-content:space-between;align-items:baseline;gap:12px;line-height:26px}
    .row span{font-size:13px}.row b{font-size:18px;font-weight:500;font-variant-numeric:tabular-nums}
    section{padding:12px 16px 14px}section+section{margin:0 16px;padding:12px 0 14px;border-top:1px solid var(--divider-color)}
    section .fields span{color:var(--secondary-text-color)}
    .line{display:flex;justify-content:space-between;gap:12px;font-size:13px;line-height:19px;color:var(--secondary-text-color)}.line b{font-weight:500;color:var(--primary-text-color)}
    section svg{display:block;width:100%;margin-top:6px;overflow:visible}
    section text{font-size:12px;fill:var(--secondary-text-color);font-family:inherit}section text.on{fill:var(--primary-text-color);font-weight:500}
    .wet{fill:var(--rain-color,#2389b3)}.none{fill:var(--secondary-text-color);opacity:.45}.ring{fill:none;stroke:var(--primary-text-color);stroke-width:1.5}
    .msg{padding:16px;font-size:14px;line-height:1.45}
    [data-e]{cursor:pointer}:focus-visible{outline:2px solid #8fe0f5;outline-offset:2px}
  `;
  const BODY = `<ha-card><div class="alert" id="alert" hidden></div><div class="scene" id="scene"><canvas></canvas><div class="hd" id="hd"></div><div id="rows"></div><div class="fields" id="fields"></div></div><section id="days"></section><section id="totals"></section><div class="msg" id="msg" hidden></div></ha-card>`;

  /* Rows of the layers when the config has none. On the horizon the first layer is always the chart itself. */
  const ROW_DEFAULTS = { layers: ["hour", "today", "week", "month", "year"], both: ["week", "month", "year"], horizon: [] };
  const rowsOf = (c) => (Array.isArray(c.rows) ? c.rows : ROW_DEFAULTS[c.layout]);
  const thick = (v) => 27 + 15.5 * Math.log10(1 + v);

  /* ------------------------------------------------------------------ */
  /* The card                                                            */
  /* ------------------------------------------------------------------ */
  class MaiHaRainCard extends HTMLElement {
    constructor() {
      super();
      const root = this.attachShadow({ mode: "open" });
      root.innerHTML = `<style>${CSS}</style>${BODY}`;
      this._$ = Object.fromEntries(["alert", "scene", "hd", "rows", "fields", "days", "totals", "msg"].map((k) => [k, root.getElementById(k)]));
      this._$.canvas = root.querySelector("canvas"); this._$.card = root.querySelector("ha-card");
      this._width = 0; this._hist = []; this._hours = []; this._days = []; this._key = ""; this._seen = true; this._rain = new Rain();
      this._reader = new Reader(this, () => this._timelines(), () => EDITOR[this._lang()].timeline);
      const open = (e) => { const n = e.composedPath().find((q) => q.dataset && q.dataset.e); if (n) this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: n.dataset.e } })); };
      root.addEventListener("click", open);
      root.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(e); } });
    }

    /* ---- Home Assistant card API ---- */
    setConfig(config) {
      if (!config) throw new Error("Invalid configuration");
      const check = (key, value, list) => { if (value !== undefined && value !== null && value !== "" && !list.map(String).includes(String(value))) throw new Error(`${key}: "${value}" is not valid. Use one of: ${list.join(", ")}`); };
      for (const key of Object.keys(OPTIONS)) check(key, config[key], OPTIONS[key]);
      check("window", config.window, WINDOWS);
      [].concat(config.fields || []).forEach((f) => check("fields", f, FIELDS));
      [].concat(config.rows || []).forEach((f) => check("rows", f, ROWS));
      const clean = Object.fromEntries(Object.entries(config).filter(([, v]) => v !== undefined && v !== null && v !== ""));
      const old = this._config;
      /* No title setting means the location name, an empty one means no title */
      this._config = { ...DEFAULTS, ...clean, name: config.name === null ? "" : config.name, texts: config.texts || {} };
      if (!old || old.layout !== this._config.layout || old.rain_style !== this._config.rain_style) this._rain.clear();
      if (!old || ENTITIES.some((k) => old[k] !== this._config[k])) this.forget();
      this._update();
    }

    set hass(hass) {
      const old = this._hass, c = this._config || {};
      this._hass = hass;
      const ids = [...ENTITIES.map((k) => c[k]), "sun.sun"].filter(Boolean), s = c.rate_entity && hass.states[c.rate_entity];
      /* Keep the chart going between two loads of the history */
      if (s && (!old || old.states[c.rate_entity] !== s)) { const t = Date.parse(s.last_updated || s.last_changed || "") || this._now, v = this._mm(c.rate_entity); if (v !== null && (!this._hist.length || t > this._hist[this._hist.length - 1].t)) this._hist.push({ t, v }); }
      if (!old || old.language !== hass.language || old.config !== hass.config || old.locale !== hass.locale || old.themes !== hass.themes || ids.some((e) => old.states[e] !== hass.states[e])) this._update();
    }

    getCardSize() { const c = this._config || DEFAULTS; return c.layout === "horizon" ? 7 + (c.days ? 2 : 0) + (c.totals ? 1 : 0) : 8; }
    getGridOptions() { return { columns: 12, min_columns: 6, rows: "auto" }; }
    static getStubConfig(hass) { return findSensors(hass); }
    static getConfigElement() { return document.createElement(`${TAG}-editor`); }

    /* ---- Life cycle ---- */
    connectedCallback() {
      this._ro = new ResizeObserver(([e]) => { const w = Math.round(e.contentRect.width); if (w && w !== this._width) { this._width = w; this._update(); } });
      this._ro.observe(this);
      this._io = new IntersectionObserver((l) => { this._seen = l[l.length - 1].isIntersecting; this._run(); });
      this._io.observe(this);
      this._quiet = matchMedia("(prefers-reduced-motion:reduce)");
      this._timer = setInterval(() => this._update(), MIN);
      this._update();
    }
    disconnectedCallback() {
      if (this._ro) this._ro.disconnect();
      if (this._io) this._io.disconnect();
      this._reader.stop(); clearInterval(this._timer); cancelAnimationFrame(this._raf);
      this._raf = 0;
    }

    /* ---- Data ---- */
    /* previewNow lets a demo page fix the clock, forget() drops the history it has loaded. Home Assistant uses neither. */
    get _now() { return this.previewNow || Date.now(); }
    forget() { this._key = ""; this._hist = []; this._hours = []; this._days = []; this._month = []; }
    get _tz() { return (this._hass.config || {}).time_zone || Intl.DateTimeFormat().resolvedOptions().timeZone; }
    _unitOf(id) { const s = id && this._hass.states[id]; return (s && (s.attributes || {}).unit_of_measurement) || ""; }
    _mm(id) {
      const s = id && this._hass && this._hass.states[id], v = s ? parseFloat(s.state) : NaN;
      return Number.isNaN(v) ? null : Math.max(0, toMm(v, this._unitOf(id)));
    }

    /* The last 25 hours of intensity from the history, and the rain per hour and per day from the long-term statistics */
    async _load() {
      const c = this._config, h = this._hass, now = this._now, tz = this._tz, rate = c.rate_entity, sum = c.daily_entity || c.yearly_entity || c.monthly_entity || c.weekly_entity || c.total_entity;
      if (!h.callWS || (!rate && !sum)) return;
      const key = [rate, sum, Math.floor(now / (5 * MIN))].join();
      if (key === this._key) return;
      this._key = key;
      const iso = (t) => new Date(t).toISOString(), soft = (p) => p.catch((err) => { console.warn(`${TAG}: no history available`, err); return null; });
      const stats = (period, start) => soft(h.callWS({ type: "recorder/statistics_during_period", statistic_ids: [sum], period, start_time: iso(start), end_time: iso(now), types: ["change"] }));
      const [hist, hours, days] = await Promise.all([
        rate ? soft(h.callWS({ type: "history/history_during_period", entity_ids: [rate], start_time: iso(now - 25 * HOUR), end_time: iso(now), minimal_response: true, no_attributes: true, significant_changes_only: false })) : null,
        sum ? stats("hour", now - 31 * DAY) : null,
        sum ? stats("day", dayStart(now, tz, -30)) : null,
      ]);
      if (key !== this._key) return;
      const list = (r, id) => ((r && r[id]) || []).map((q) => ({ t: +q.start, v: Math.max(0, toMm(q.change || 0, this._unitOf(id).split("/")[0])) })).filter((q) => q.t);
      if (hist && hist[rate]) {
        const u = this._unitOf(rate), got = hist[rate].map((q) => { const v = parseFloat(q.s); return { t: (q.lu || q.lc) * 1000, v: Number.isNaN(v) ? 0 : Math.max(0, toMm(v, u)) }; }).filter((q) => q.t).sort((a, b) => a.t - b.t);
        const end = got.length ? got[got.length - 1].t : 0;
        this._hist = [...got, ...this._hist.filter((q) => q.t > end)];
      }
      if (hours) { this._month = list(hours, sum); this._hours = this._month.filter((q) => q.t >= now - 10 * DAY - HOUR); }
      if (days) this._days = list(days, sum);
      this._update();
    }

    /* Every value in millimeters. A missing sensor is worked out from the history when that is possible. */
    _values(m, now, tz) {
      const c = this._config, get = (k) => this._mm(c[ENTITY[k]]), H = this._hist, covers = (list, a) => list.length && list[0].t <= a + HOUR;
      const sum = (list, a) => (covers(list, a) ? list.filter((q) => q.t >= a - MIN).reduce((s, q) => s + q.v, 0) : null), p = parts(now, tz), weekday = (new Date(Date.UTC(p.year, p.month - 1, p.day)).getUTCDay() + 6) % 7;
      const last = m.last, fromHours = last && m.exact ? amount(H.length && last.start >= H[0].t ? H : asSteps(this._hours, HOUR), last.start, last.end) : last ? sum(this._days.filter((q) => q.t === last.start), last.start) : null;
      const event = get("event");
      return {
        rate: m.raining ? m.rate : 0,
        hour: get("hour") ?? (covers(H, now - HOUR) ? amount(H, now - HOUR, now) : null),
        h24: get("h24") ?? (covers(H, now - DAY) ? amount(H, now - DAY, now) : sum(this._hours, now - DAY)),
        today: get("today") ?? sum(this._hours, dayStart(now, tz)),
        event: (m.raining || m.since < 6 * HOUR) && event ? event : fromHours,
        week: get("week") ?? sum(this._days, dayStart(now, tz, -weekday)),
        month: get("month") ?? sum(this._days, dayStart(now, tz, 1 - p.day)),
        year: get("year"), total: get("total"), peak: last && last.peak ? last.peak.v : null,
      };
    }

    /* ---- Words and numbers ---- */
    _lang() { const c = this._config.language; return languageOf(c && c !== "auto" ? c : this._hass.language); }
    _locale() { return localeOf(this._hass, this._lang()); }
    /* 12 or 24 hours, chosen like Home Assistant does. On automatic, a card in a language that writes 22 keeps 24. */
    _ampm() {
      const h = this._hass.locale || {}, f = h.time_format;
      if (f === "12" || f === "24") return f === "12";
      return twelve(f === "system" ? undefined : h.language || this._hass.language || "en") && twelve(this._locale());
    }
    _raw(k) { return this._config.texts[k] || TEXTS[this._lang()][k]; }
    _tr(k, vars) { return this._raw(k).replace(/\{(\w+)\}/g, (a, v) => (v in vars ? vars[v] : a)); }
    _number(v, digits = 0) {
      const f = (this._hass.locale || {}).number_format, loc = { comma_decimal: "en-US", decimal_comma: "de", space_comma: "fr", quote_decimal: "de-CH" }[f] || this._locale();
      return new Intl.NumberFormat(loc, { maximumFractionDigits: digits, useGrouping: f === "none" ? false : "always" }).format(v);
    }
    _inches() { const c = this._config, u = c.units; return u === "in" || (u !== "mm" && ENTITIES.some((k) => k !== "state_entity" && c[k] && this._unitOf(c[k]).toLowerCase().startsWith("in"))); }
    _rainText(v, unit = "") {
      if (v === null || v === undefined) return "-";
      return this._inches() ? `${this._number(v / 25.4, 2)}${unit === null ? "" : `\u00a0in${unit}`}` : `${this._number(v, v >= 99.95 ? 0 : 1)}${unit === null ? "" : `\u00a0mm${unit}`}`;
    }
    /* "16:30" or "4:30 PM". On the axis "4 PM" is enough. */
    _time(ms, tz, axis) { const ap = this._ampm(); return new Intl.DateTimeFormat(this._locale(), { hour: ap ? "numeric" : "2-digit", ...(ap && axis ? {} : { minute: "2-digit" }), hourCycle: ap ? "h12" : "h23", timeZone: tz }).format(ms); }
    _day(ms, tz, o = { month: "short", day: "numeric" }) { return new Intl.DateTimeFormat(this._locale(), { ...o, timeZone: tz }).format(ms); }
    _unit(n, unit) { return new Intl.NumberFormat(this._lang(), { style: "unit", unit, unitDisplay: "long" }).format(n); }
    /* "6 days", "5 hours" */
    _long(ms) { return ms >= DAY ? this._unit(Math.floor(ms / DAY), "day") : ms >= HOUR ? this._unit(Math.floor(ms / HOUR), "hour") : this._unit(Math.max(1, Math.floor(ms / MIN)), "minute"); }
    /* "6 d 17 h" */
    _short(ms) { const d = Math.floor(ms / DAY), h = Math.floor((ms % DAY) / HOUR); return this._raw(d ? "short_days" : "short_hours").replace("{days}", d).replace("{hours}", h); }

    /* ---- Building the card ---- */
    _update() {
      if (!this._config || !this._hass || !this.isConnected || !this._width) return;
      const c = this._config, $ = this._$, now = this._now, tz = this._tz, none = !c.rate_entity && !c.daily_entity, calm = calmOf(c);
      Calm.dress(this, this.shadowRoot.querySelector("ha-card"), "rain");
      this._font = "";
      $.msg.hidden = !none;
      if (none) { [$.alert, $.scene, $.days, $.totals].forEach((n) => (n.hidden = true)); put($.msg, esc(this._raw("no_sensor"))); return; }
      $.scene.hidden = false;
      this._load();

      const state = c.state_entity && this._hass.states[c.state_entity], sun = this._hass.states["sun.sun"], rate = this._mm(c.rate_entity);
      const m = read({ now, rate, on: state && state.state === "on", steps: this._hist, hours: this._hours, days: this._days });
      const v = this._values(m, now, tz), p = parts(now, tz), month = this._day(now, tz, { month: "long" }), L = m.last;
      const vars = {
        name: c.name || (this._hass.config || {}).location_name || "", time: this._time(now, tz), rate: this._rainText(m.raining ? m.rate : 0, "/h"), month: month[0].toUpperCase() + month.slice(1), year: p.year,
        peak: v.peak === null ? "-" : this._rainText(v.peak, null), peak_time: L && L.peak ? this._time(L.peak.t, tz) : "-", start: L ? this._time(L.start, tz) : "-", end: L ? this._time(L.end, tz) : "-", date: L ? this._day(L.start, tz) : "-",
        ...Object.fromEntries(["hour", "today", "h24", "event", "week", "total"].map((k) => [k, this._rainText(v[k])])),
      };

      /* Title, one line of detail, and the number on the right */
      let title, detail, num = "", of = "";
      if (m.raining) {
        const strong = m.rate >= 10 && v.hour !== null;
        title = this._tr(`rain_${m.level}`, vars); detail = this._tr(strong ? "detail_hour" : L ? "detail_since" : "detail_today", vars);
        if (rate) { num = vars.rate; of = L && L.peak && now - L.peak.t > 4 * MIN && L.peak.v > m.rate * 1.05 ? this._tr("now_peak", vars) : v.today !== null ? `${vars.today} ${this._tr("now_today", vars)}` : ""; }
      } else if (L && m.exact && m.since < 2 * HOUR) {
        title = this._tr("rain_stopped", vars); detail = this._tr("detail_stopped", vars);
        if (v.today !== null) { num = vars.today; of = this._tr("now_today", vars); }
      } else if (L) {
        title = this._tr("dry_for", { ...vars, time: this._long(m.since) });
        detail = this._tr(!m.exact ? "detail_last_day" : dayNumber(L.end, tz) === dayNumber(now, tz) ? "detail_last_today" : "detail_last", { ...vars, date: this._day(m.exact ? L.end : L.start, tz) });
      } else { title = this._tr("dry_unknown", vars); detail = this._tr("detail_none", vars); }

      const tap = (id) => (id ? ` data-e="${esc(id)}" role="button" tabindex="0"` : ""), head = this._title();
      put($.hd, `<div${tap(c.rate_entity || c.daily_entity)}>${head ? `<div class="sub">${esc(head)}</div>` : ""}<div class="big">${esc(title)}</div><div class="sub">${esc(detail)}</div></div>`
        + `<div>${head ? `<div class="sub">${esc(vars.time)}</div>` : ""}${num ? `<div class="num">${esc(num)}</div><div class="sub">${esc(of)}</div>` : ""}</div>`);

      this._fit($.hd.querySelector(".big"));

      const alert = rainAlert(c, m.raining ? rate : null);
      $.alert.hidden = !alert;
      if (alert) {
        $.alert.style.background = alert.bg; $.alert.style.color = alert.ink;
        put($.alert, `<b><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M10 2.5l8 14.5H2zM10 8v4M10 14.4v.1"/></svg>${esc(this._tr("alert_title", { ...vars, level: this._tr(`alert_${alert.key}`, vars) }))}</b><span>${esc(this._tr(`alert_${alert.key}_msg`, vars))}</span>`);
      }

      const name = (k) => this._tr(k === "event" && !m.raining && m.since > 2 * HOUR ? "field_last_event" : `field_${k}`, vars), shown = (k) => (k === "peak" || k === "rate" ? this._rainText(v[k], "/h") : this._rainText(v[k]));
      const cells = (list) => list.map((k) => `<div${tap(c[ENTITY[k]])}><span>${esc(name(k))}</span>${esc(shown(k))}</div>`).join("");
      const quiet = calm ? this._calm(m, v, now, tz, name, shown) : null;
      if (calm) { put($.rows, ""); Calm.show($.scene, Calm.svg("rain", calm, quiet, this._width, [title, detail, num && `${num} ${of}`].filter(Boolean).join(", ")).html); } else Calm.show($.scene, "");
      const view = calm ? null : this._geometry(m, v, now, tz, { name, shown, tap });
      const fields = c.layout === "horizon" ? c.fields || [] : [];
      $.fields.hidden = !fields.length;
      if (fields.length) put($.fields, cells(fields));
      const below = c.layout === "horizon";
      $.days.hidden = !(below && c.days && this._days.length); $.totals.hidden = !(below && c.totals);
      if (!$.days.hidden) put($.days, this._strip(now, tz));
      if (!$.totals.hidden) put($.totals, `<div class="fields">${cells(["week", "month", "year"])}</div>`);

      $.canvas.setAttribute("role", "img"); $.canvas.setAttribute("aria-label", [title, detail, num && `${num} ${of}`].filter(Boolean).join(", "));
      this._view = view; this._quietData = quiet;
      this._frozen = false;
      if (!this._stillNow()) this._paint(m.wet > 0 && !this._rain.t ? 1.6 : 0);
      this._run();
      this._reader.refresh();
    }

    /* The location name when nobody chose a title. An empty title takes its whole line away, time included. */
    _title() {
      const c = this._config;
      return c.show_header ? String((c.name === undefined ? (this._hass.config || {}).location_name : c.name) || "").trim() : "";
    }

    /* Long titles on narrow cards get smaller letters, and two lines only when nothing else helps */
    _fit(big) {
      big.style.cssText = "";
      const k = big.clientWidth / (big.scrollWidth || 1);
      if (k < 1) big.style.fontSize = `${Math.max(19, Math.floor(26 * k * 2) / 2)}px`;
      if (big.scrollWidth > big.clientWidth + 1) big.style.cssText += ";white-space:normal;line-height:24px";
    }

    /* The last 30 days, one drop per day. The rounder and bigger, the more it rained. */
    _strip(now, tz) {
      const w = Math.max(200, this._width - 34), y = 31, first = dayNumber(now, tz) - 29, by = new Map(this._days.map((d) => [dayNumber(d.t + HOUR, tz), d.v]));
      const today = this._mm(this._config.daily_entity);
      if (today !== null) by.set(first + 29, today);
      const X = (i) => 9 + (i * (w - 18)) / 29, size = (v) => clamp(2.2 * Math.sqrt(v), 1.7, 10.5);
      let out = "", wet = 0;
      this._strips = { w, y, days: [] };
      for (let i = 0; i < 30; i++) {
        const v = by.get(first + i) || 0, x = n1(X(i)), r = size(v), q = (k) => n1(r * k);
        this._strips.days.push({ x: +x, v, r, t: dayStart(now, tz, i - 29) });
        if (v >= 0.05) { wet++; out += `<path class="wet" d="M${x} ${n1(y - r * 2.05)}C${n1(+x + r * 0.32)} ${n1(y - r * 1.25)} ${n1(+x + r)} ${n1(y - r * 0.72)} ${n1(+x + r)} ${y}A${q(1)} ${q(1)} 0 1 1 ${n1(+x - r)} ${y}C${n1(+x - r)} ${n1(y - r * 0.72)} ${n1(+x - r * 0.32)} ${n1(y - r * 1.25)} ${x} ${n1(y - r * 2.05)}Z"/>`; }
        else out += `<circle class="none" cx="${x}" cy="${y}" r="1.5"/>`;
        if (i === 29 && v < 0.05) out += `<circle class="ring" cx="${x}" cy="${y}" r="5"/>`;
      }
      for (let i = 0; i < 27; i += 7) { const t = dayStart(now, tz, i - 29) + 12 * HOUR, d = parts(t, tz).day; out += `<text x="${i ? n1(X(i)) : 0}" y="62" text-anchor="${i ? "middle" : "start"}">${esc(!i || d <= 7 ? this._day(t, tz) : d)}</text>`; }
      out += `<text class="on" x="${w}" y="62" text-anchor="end">${esc(this._raw("axis_today"))}</text>`;
      const label = this._tr("days_wet", { days: wet });
      return `<div class="line"><span>${esc(this._raw("days_title"))}</span><b>${esc(label)}</b></div><svg viewBox="0 0 ${w} 66" role="img" aria-label="${esc(`${this._raw("days_title")}, ${label}`)}">${out}</svg>`;
    }

    /* Everything the drawing needs, worked out once per update */
    _geometry(m, v, now, tz, { name, shown, tap }) {
      const c = this._config, $ = this._$, w = this._width - 2, head = $.hd.offsetHeight || 89, sun = this._hass.states["sun.sun"], g = { w, m, layout: c.layout, style: c.rain_style, col: colors(m, sun && sun.state === "below_horizon"), head };
      const rows = [];
      if (c.layout !== "layers") {
        const span = pickWindow(m, c.window) * HOUR, from = now - span, L = c.layout === "both" ? 76 : 86, V = c.layout === "both" ? 50 : 56;
        const steps = span <= 25 * HOUR ? this._hist : span <= 240 * HOUR ? asSteps(this._hours, HOUR) : asSteps(this._days, DAY), n = Math.max(12, Math.round(w / PITCH[c.rain_style])), p = w / n;
        const rate = bins(steps, from, now, n), top = head + 13, peak = Math.max(...rate), full = Math.max(peak, span <= 25 * HOUR ? 8 : span <= 240 * HOUR ? 2.5 : 0.4);
        const sum = rate.reduce((a, q) => a + q, 0) * (span / n / HOUR), rise = V * clamp(Math.sqrt(sum / 18), sum ? 0.42 : 0, 1);
        g.base = top + L + (c.layout === "both" ? 8 + V : 74); g.top = top; g.p = p; g.span = span; g.from = from; g.now = now; g.tz = tz; g.steps = steps;
        g.len = rate.map((q) => (q > 0.02 ? Math.max(4, L * Math.sqrt(q / full)) : 0));
        /* The running total, as height over the ground, in steps of 4 pixels */
        const k = Math.max(24, Math.round(w / 4) + 1), fine = bins(steps, from, now, (k - 1) * 2), raw = [0];
        let acc = 0;
        fine.forEach((q, i) => { acc += q; if (i % 2) raw.push(acc); });
        const soft = raw.map((_, i) => { let s = 0, u = 0; for (let j = -3; j <= 3; j++) { const q = clamp(i + j, 0, raw.length - 1), a = 4 - Math.abs(j); s += raw[q] * a; u += a; } return s / u; });
        g.rise = soft.map((q) => (acc ? (q / acc) * rise : 0));
        g.live = (i) => m.raining && g.len[i] > 0 && i >= n - Math.max(3, Math.round(58 / p));
        g.tips = g.len.map((l, i) => ({ i, x: (i + 0.5) * p, y: top + l })).filter((q) => g.live(q.i));
        /* Peak label, only where it doesn't touch the falling drops */
        const best = rate.indexOf(peak);
        if (m.raining && span === DAY && best < n - Math.round(76 / p) && peak > 0.5 && m.last && m.last.peak && Math.abs(m.last.peak.t - (from + ((best + 0.5) * span) / n)) < 1.5 * HOUR) g.peak = { x: clamp((best + 0.5) * p, 18, w - 18), y: top + g.len[best] + 17, text: this._rainText(m.last.peak.v, null) };
        /* Dry spell, measured like on a drawing */
        if (!m.raining && m.exact && m.last && span >= 72 * HOUR && m.since < span) { const a = ((m.last.end - from) / span) * w + 6; if (w - 16 - a > 90) g.gap = { a, b: w - 16, text: this._short(m.since) }; }
        g.ticks = this._ticks(from, now, span, w, tz);
        /* The history rounds: three hours never show less than the last hour does */
        g.sum = span === DAY && v.h24 !== null ? v.h24 : Math.max(sum, v.hour || 0);
        /* Waves need more water above the hours */
        g.dip = Math.round(7 * m.force);
      }
      if (c.layout === "horizon") {
        const lines = Math.ceil((c.fields || []).length / 3);
        g.h = g.base + 24 + (lines ? lines * 48 + 14 : 6);
      } else {
        /* Each row keeps its own color, also when the ones above are empty and stay out */
        const both = c.layout === "both", list = rowsOf(c).map((k, i) => ({ k, color: Math.min(LAYER.length - 1, both ? i + 2 : i) })).filter(({ k }) => v[k] !== null && v[k] !== undefined && (v[k] >= 0.05 || k === "year"));
        let y = both ? g.base + 25 + g.dip : head + (m.raining || m.wet > 0.02 ? 66 : 80);
        g.edges = [];
        const add = (label, value, h, id, color) => { const ink = color < 2 ? "#0a2a36" : "#ffffff"; rows.push(`<div class="row" style="top:${n1(y + h / 2 - 13 + 1)}px;color:${ink}"${tap(id)}><span>${esc(label)}</span><b>${esc(value)}</b></div>`); };
        if (both) {
          const days = g.span / DAY;
          add(days >= 2 ? this._unit(Math.round(days), "day") : this._unit(Math.round(g.span / HOUR), "hour"), this._rainText(g.sum), 26, c.h24_entity || c.rate_entity, 0);
          y += 32;
        } else if (!m.raining && m.wet < 0.02 && v.event) {
          /* The mark that the last rain left */
          g.mark = y - 38;
          rows.push(`<div class="row" style="top:${y - 32}px"><span>${esc(name("event"))}</span><b>${esc(shown("event"))}</b></div>`);
        }
        g.edge = both ? null : y;
        list.forEach(({ k, color }, i) => {
          /* The first layer needs room for its waves */
          const swellRoom = !both && !i ? 11 * m.force : 0, h = thick(v[k]) + swellRoom;
          g.edges.push({ y, color: LAYER[color] }); add(name(k), shown(k), h + swellRoom * 0.7, c[ENTITY[k]], color); y += h;
        });
        g.h = Math.round(y + 5);
        if (!both && !g.edges.length) g.h = g.edge + 10;
      }
      put($.rows, rows.join(""));
      $.scene.style.height = `${Math.round(g.h)}px`;
      $.scene.style.background = c.layout === "horizon" ? g.col[2] : g.edges && g.edges.length ? g.edges[g.edges.length - 1].color : g.col[0];
      return g;
    }

    /* For the calm looks: the rain of the last day as drops, and the sums below it */
    _calm(m, v, now, tz, name, shown) {
      const known = (q) => q !== null && q !== undefined, c = this._config, W = this._width, span = (c.window === "auto" || c.layout === "layers" ? 24 : +c.window) * HOUR, from = now - span, steps = span <= 25 * HOUR ? this._hist : span <= 240 * HOUR ? asSteps(this._hours, HOUR) : asSteps(this._days, DAY), n = Math.max(12, Math.round(W / 14)), rate = bins(steps, from, now, n);
      const row = (k) => ({ label: name(k), value: shown(k), id: c[ENTITY[k]] }), rows = c.layout === "horizon" ? [] : rowsOf(c).filter((k) => known(v[k]) && (v[k] >= 0.05 || k === "year")).map(row);
      if (c.layout === "both") { const sum = span === DAY && known(v.h24) ? v.h24 : Math.max((rate.reduce((a, q) => a + q, 0) * span) / n / HOUR, v.hour || 0), days = span / DAY; rows.unshift({ label: days >= 2 ? this._unit(Math.round(days), "day") : this._unit(Math.round(span / HOUR), "hour"), value: this._rainText(sum), id: c.h24_entity || c.rate_entity }); }
      /* What the last rain left */
      if (c.layout === "layers" && !m.raining && m.wet < 0.02 && v.event && !rowsOf(c).includes("event")) rows.unshift(row("event"));
      /* The last drop falls now, and has room for it */
      const X = (x) => 10 + (x * (W - 20)) / W;
      return { from, now, tz, span, steps, drops: rate.map((q, i) => ({ x: X(((i + 0.5) / n) * W), v: q })), hours: this._ticks(from, now, span, W, tz).filter((q) => q.x > 24).map((q) => ({ ...q, x: X(q.x) })), rows };
    }

    /* ---- Values on the timeline: src/touch.js ---- */
    /* The chart with its drops, or the drops of a calm look, and the last 30 days */
    _timelines() {
      const { _view: v, _quietData: q, _$: $ } = this, out = [], calm = calmOf(this._config);
      if (calm && q && $.scene._art && q.drops.some((d) => d.v > 0.02)) {
        const top = Math.max(2, ...q.drops.map((d) => d.v)), paper = calm === "paper", n = q.drops.length, size = (d) => (paper ? 2.4 + Math.sqrt(d.v / top) * 6 : 3.4), low = (d) => (paper ? 26 : 30 + Math.sqrt(d.v / top) * 50);
        out.push({ node: $.scene._art.firstElementChild, w: this._width, x0: 0, x1: this._width, y0: 2, y1: paper ? 62 : 110, stops: q.drops.map((d, i) => ({ x: d.x, i })), read: ({ x, i }) => { const d = q.drops[i], wet = d.v > 0.02; return { ...this._moment(q, q.from + (i * q.span) / n, q.from + ((i + 1) * q.span) / n), marks: wet ? Reader.drop(x, low(d), size(d) * 1.35, "var(--c)") : Reader.line(x, paper ? 20 : 24, paper ? 40 : 92) }; } });
      } else if (v && v.len) {
        const n = v.len.length, full = Math.max(...v.len, 1);
        out.push({ node: $.canvas, w: v.w, x0: 0, x1: v.w, y0: v.top - 2, y1: v.base + 24, ink: "#ffffff", stops: v.len.map((l, i) => ({ x: (i + 0.5) * v.p, i })), read: ({ x, i }) => {
          const l = v.len[i], r = lerp(3.4, 6.2, l / full);
          return { ...this._moment(v, v.from + (i * v.span) / n, v.from + ((i + 1) * v.span) / n), marks: l ? `<path d="M${n1(x)} ${n1(v.top)}V${n1(v.top + l - r)}" style="fill:none;stroke:currentColor;stroke-width:1.6"/>${Reader.drop(x, v.top + l, r, "#ffd45e")}` : Reader.line(x, v.top, v.base) };
        } });
      }
      if (!$.days.hidden && this._strips) {
        const { w, days, y } = this._strips;
        out.push({ node: $.days.querySelector("svg"), w, x0: 0, x1: w, y0: 2, y1: 66, stops: days.map((d, i) => ({ x: d.x, i })), read: ({ x, i }) => { const d = days[i]; return { ...this._dayRain(d.t, d.v), marks: d.v >= 0.05 ? Reader.drop(x, y, d.r * 1.2, "var(--rain-color,#2389b3)") : Reader.ring(x, y, 6) }; } });
      }
      return out;
    }
    /* One drop of a chart: when it rained hardest in it, how hard, from when to when, and how much came down */
    _moment({ steps, now, tz, span }, a, b) {
      const long = { weekday: "short", month: "short", day: "numeric" }, dry = this._raw("dry_unknown"), word = (rate) => this._raw(`rain_${levelOf(rate)}`), clock = (from, to) => (to - from < MIN ? this._time(from, tz) : `${this._time(from, tz)} \u2013 ${this._time(to, tz)}`);
      if (span > 25 * HOUR) {
        /* From the statistics: whole hours, or whole days */
        const days = span > 240 * HOUR, size = days ? DAY : HOUR, list = days ? this._days : this._hours, mid = (a + b) / 2, own = list.filter((q) => q.t + size / 2 >= a && q.t + size / 2 < b), got = (own.length ? own : list.filter((q) => q.t <= mid && q.t + size > mid)).filter((q) => q.v >= 0.05);
        if (days) return { title: this._day(got.length ? got[0].t + HOUR : mid, tz, long), value: got.length ? this._rainText(got.reduce((s, q) => s + q.v, 0)) : dry, notes: got.length ? [this._hoursOf(got[0].t, tz)] : [] };
        if (!got.length) return { title: `${this._day(mid, tz, long)}, ${this._time(Math.floor(mid / HOUR) * HOUR, tz)}`, value: dry };
        return { title: `${this._day(got[0].t, tz, long)}, ${clock(got[0].t, got[got.length - 1].t + HOUR)}`, value: this._rainText(got.reduce((s, q) => s + q.v, 0)) };
      }
      let peak = null, from = null, to = null;
      steps.forEach((s, i) => {
        const t0 = Math.max(a, s.t), t1 = Math.min(b, i + 1 < steps.length ? steps[i + 1].t : now);
        if (!(s.v > 0) || t1 <= t0) return;
        if (from === null) from = t0;
        to = t1; if (!peak || s.v > peak.v) peak = { t: t0, v: s.v };
      });
      if (!peak) return { title: this._time((a + b) / 2, tz), value: dry };
      const sum = amount(steps, a, Math.min(b, now));
      return { title: this._time(peak.t, tz), value: this._rainText(peak.v, "/h"), notes: [word(peak.v), `${clock(from, to)}${sum >= 0.05 ? `, ${this._rainText(sum)}` : ""}`] };
    }
    /* When it rained on a day: up to two stretches, with more of them the first and the last hour. Empty without hourly statistics. */
    _hoursOf(day, tz) {
      const end = dayStart(day + 2 * HOUR, tz, 1), list = [];
      for (const q of this._month) if (q.t >= day && q.t < end && q.v >= 0.05) { const old = list[list.length - 1]; if (old && q.t - old[1] <= HOUR) old[1] = q.t + HOUR; else list.push([q.t, q.t + HOUR]); }
      const say = ([a, b]) => `${this._time(a, tz)} \u2013 ${this._time(b, tz)}`;
      return !list.length ? "" : list.length > 2 ? say([list[0][0], list[list.length - 1][1]]) : list.map(say).join(", ");
    }
    _dayRain(t, v) {
      const tz = this._tz, wet = v >= 0.05, best = wet ? this._month.filter((q) => q.t >= t && q.t < dayStart(t + 2 * HOUR, tz, 1)).reduce((a, q) => (!a || q.v > a.v ? q : a), null) : null;
      return { title: this._day(t + 12 * HOUR, tz, { weekday: "short", month: "short", day: "numeric" }), value: wet ? this._rainText(v) : this._raw("dry_unknown"), notes: wet ? [this._hoursOf(t, tz), best && best.v >= 0.05 ? `${this._raw("field_peak")} ${this._time(best.t, tz)}, ${this._rainText(best.v)}` : ""] : [] };
    }

    _ticks(from, now, span, w, tz) {
      const out = [], X = (t) => ((t - from) / span) * w, hours = span / HOUR, step = hours <= 4 ? 1 : hours <= 14 ? 3 : hours <= 30 ? 6 : 0;
      if (step) {
        let t = dayStart(from, tz);
        for (; t < now; t += HOUR) if (t > from && parts(t, tz).hour % step === 0) out.push({ x: X(t), text: this._time(t, tz, true) });
      } else {
        const every = hours <= 80 ? 1 : hours <= 240 ? 2 : 7;
        for (let i = 0, n = 0; i <= 31; i++) { const t = dayStart(from, tz, i); if (t < from || t > now) continue; if (n++ % every === 0) { const d = parts(t + HOUR, tz).day; out.push({ x: X(t), text: out.length && d > every ? String(d) : this._day(t + HOUR, tz) }); } }
      }
      /* Leave room for "Now" and for the edge of the card */
      return out.filter((q) => q.x < w - 58 && q.x > 4);
    }

    /* ---- Drawing ---- */
    _paint(dt) {
      const v = this._view;
      if (!v) return;
      const { w, h, m, col } = v, C = this._$.canvas, d = Math.min(2, window.devicePixelRatio || 1), a = Math.round(w * d), b = Math.round(h * d);
      if (C.width !== a || C.height !== b) { C.width = a; C.height = b; C.style.width = `${w}px`; C.style.height = `${h}px`; }
      const g = C.getContext("2d"), R = this._rain, c = this._config, f = m.force, horizon = v.layout === "horizon", layers = v.layout === "layers", wetGround = horizon && c.reflection && m.wet > 0;
      if (!this._font) this._font = getComputedStyle(this).fontFamily || "sans-serif";
      g.setTransform(d, 0, 0, d, 0, 0);

      /* The surface where drops land */
      R.water.fit(w);
      const wave = (0.7 + 5.2 * f) * m.wet, bed = (x) => { const q = clamp(x / w, 0, 0.9999) * (v.rise.length - 1), i = Math.floor(q); return lerp(v.rise[i], v.rise[i + 1], q - i); };
      const sway = (x, i) => wave * (1 - i * 0.15) * Math.sin(x * (TAU / [118, 148, 177, 236, 354, 420][i % 6]) + (i % 2 ? -1 : 1) * R.t * (0.55 + 1.3 * f) + i * 1.7);
      /* Crests may rise, troughs stay shallow: the first line of text is always under water */
      const push = (x) => { const q = R.water.at(x); return q > 0 ? q / (1 + q / 8) : q; };
      const surface = layers ? (x) => v.edge + sway(x, 0) + push(x) : horizon ? (x) => { const q = bed(x); return v.base - q + R.water.at(x) * clamp(q / 9); } : (x) => v.base - bed(x) + sway(x, 0) * 0.3 + R.water.at(x) * 0.8;
      const floor = wetGround ? (x, z) => v.base + 3 + z * 30 : (x) => surface(x);
      const drips = layers && v.style === "drip" && (m.raining || m.wet > 0), list = drips ? filmDrips(w, this._room(v), R.t, f) : null;
      const o = { w, floor, force: f, wet: m.wet, raining: m.raining, calm: c.motion === "calm", style: v.style, layers, tilt: layers && v.style === "lines", start: layers ? -6 : v.top + 2, dim: layers ? 1 : 0.62, edge: v.edge, drop: layers ? v.edge : v.base - v.top, soft: wetGround,
        few: layers ? (v.style === "dots" ? 0.22 : v.style === "drip" ? 0.4 : 1.25) : wetGround ? 1.15 : 0.6, tips: drips ? (m.raining ? list : []) : layers ? [] : v.tips, slow: drips ? 2.6 : 1 };
      for (let left = dt; left > 1e-4; left -= 1 / 40) R.step(Math.min(left, 1 / 40), o);

      /* Sky */
      const low = horizon ? v.base : layers ? v.edge : v.base, sky = g.createLinearGradient(0, 0, 0, low);
      sky.addColorStop(0, col[0]); sky.addColorStop(1, layers ? mix(col[0], col[1], 0.4) : col[1]); g.fillStyle = sky; g.fillRect(0, 0, w, h);
      if (layers && v.style === "dots") this._drawBeads(g, R, v);
      if (drips) { g.fillStyle = rgba(LAYER[0], 0.96 * clamp(m.wet * 3)); film(g, w, list, lerp(2.6, 3.4, f)); }
      if (v.mark) { g.strokeStyle = "rgba(255,255,255,.8)"; g.lineWidth = 1.4; g.lineCap = "round"; g.setLineDash([2, 5]); g.beginPath(); g.moveTo(0, v.mark); g.lineTo(w, v.mark); g.stroke(); g.setLineDash([]); }

      const trace = (y) => { let x0 = -6, y0 = y(0); for (let x = 0; x <= w + 11; x += 6) { const y1 = y(clamp(x, 0, w)); g.quadraticCurveTo(x0, y0, (x0 + x) / 2, (y0 + y1) / 2); x0 = x; y0 = y1; } };
      const shape = (y) => { g.beginPath(); g.moveTo(-8, h + 2); g.lineTo(-8, y(0)); trace(y); g.lineTo(w + 8, h + 2); g.closePath(); };
      if (!wetGround) this._drawFall(g, R, v);
      if (!layers) {
        /* The running total rises like water */
        if (horizon && v.rise.some((q) => q > 0)) {
          g.save(); g.beginPath(); g.rect(0, 0, w, v.base); g.clip();
          shape(surface); g.fillStyle = rgba(AQUA, 0.42); g.fill();
          g.beginPath(); g.moveTo(-8, surface(0)); trace(surface); g.strokeStyle = "#a8effa"; g.lineWidth = 2; g.lineJoin = "round"; g.stroke();
          g.restore();
        }
        g.strokeStyle = "rgba(255,255,255,.34)"; g.lineWidth = 1; g.beginPath(); g.moveTo(0, v.top); g.lineTo(w, v.top); g.stroke();
        const swells = (i) => (v.live(i) && !this._stillNow() ? swell(beat(i, R.t, f)) : v.live(i) ? 0.6 : 0), full = Math.max(...v.len, 1);
        CHART[v.style](g, { color: horizon ? "#8be6f5" : LAYER[0], len: v.len, p: v.p, top: v.top, t: R.t, live: v.live, bulge: swells, size: (l) => lerp(1.5, Math.min(3.9, v.p * 0.42), l / full) });
        if (v.gap) {
          const y = v.top + 32, mid = (v.gap.a + v.gap.b) / 2;
          this._text(g, v.gap.text, mid, y + 4.5, 13, "center", "#ffffff", 500);
          const half = g.measureText(v.gap.text).width / 2 + 9;
          g.strokeStyle = "rgba(255,255,255,.85)"; g.lineWidth = 1.2; g.beginPath();
          for (const [x1, x2] of [[v.gap.a, mid - half], [mid + half, v.gap.b]]) { g.moveTo(x1, y); g.lineTo(x2, y); }
          for (const x of [v.gap.a, v.gap.b]) { g.moveTo(x, y - 5); g.lineTo(x, y + 5); }
          g.stroke();
        }
        if (v.peak) this._text(g, v.peak.text, v.peak.x, v.peak.y, 12, "center", "#ffffff", 500);
      }
      if (horizon) {
        g.fillStyle = col[2]; g.fillRect(0, v.base, w, h - v.base);
        if (wetGround) this._mirror(g, v, R, d);
        g.strokeStyle = "rgba(255,255,255,.75)"; g.lineWidth = 1.2; g.beginPath(); g.moveTo(0, v.base); g.lineTo(w, v.base);
        for (const q of v.ticks) { g.moveTo(q.x, v.base); g.lineTo(q.x, v.base + 5); }
        g.stroke();
        this._axis(g, v, v.base + 18, "#ffffff");
        if (wetGround) this._drawFall(g, R, v);
      } else {
        if (!layers) { shape(surface); g.fillStyle = LAYER[0]; g.fill(); this._axis(g, v, v.base + 19 + v.dip, "#0a2a36"); }
        v.edges.forEach((e, i) => { const k = layers ? i : i + 1; shape((x) => e.y + sway(x, k) + push(x) * Math.pow(0.42, k)); g.fillStyle = e.color; g.fill(); });
      }
      /* Splashes, over the water */
      g.fillStyle = rgba(ICE, 0.95); g.beginPath();
      for (const s of R.splash) dot(g, s.x, s.y, s.r);
      g.fill();
    }

    _text(g, s, x, y, size, align, color, weight = 400) { g.font = `${weight} ${size}px ${this._font}`; g.textAlign = align; g.fillStyle = color; g.fillText(s, x, y); }
    _axis(g, v, y, color) {
      g.globalAlpha = 0.9;
      for (const q of v.ticks) this._text(g, q.text, Math.max(16 + (q.text.length > 5 ? 18 : 10), q.x), y, 12, "center", color);
      g.globalAlpha = 1;
      this._text(g, this._raw("axis_now"), v.w - 16, y, 12, "right", color, 500);
    }

    /* How low the drips on the top edge may go without touching the first line of text */
    _room(v) {
      const title = this._title(), long = (s) => s.length * 7 + 22;
      if (!title) return () => 13;
      const left = long(title), right = v.w - long(this._time(this._now, this._tz));
      return (x) => (x < left || x > right ? 12 : 27);
    }

    /* Behind the words the water is faint, below them it comes into full color */
    _behind(y, head) { return lerp(0.14, 0.95, ease((y - head + 8) / 26)); }

    _drawFall(g, R, v) {
      const layers = v.layout === "layers", behind = this._behind;
      for (const q of R.fall) {
        const a = q.a * (layers ? behind(q.y, v.head) : clamp((q.y - v.top + 4) / 10));
        if (a <= 0.01) continue;
        g.beginPath();
        if (v.style === "lines") { const l = lerp(11, 24, v.m.force) * (q.g ? 0.5 : 1), dx = layers ? l * 0.176 : 0; g.moveTo(q.x + dx, q.y - l); g.lineTo(q.x, q.y); g.strokeStyle = rgba(ICE, a); g.lineWidth = q.r * 0.68; g.lineCap = "round"; g.stroke(); continue; }
        if (v.style === "dots") dot(g, q.x, q.y, q.r); else drop(g, q.x, q.y, q.r, 2.5 + (q.v / 430) * 0.9);
        g.fillStyle = rgba(ICE, a); g.fill();
      }
    }

    _drawBeads(g, R, v) {
      for (const b of R.beads) {
        g.fillStyle = rgba(ICE, this._behind(b.y, v.head) * (b.v ? 0.8 : 0.36));
        g.beginPath(); if (b.v) drop(g, b.x, b.y, b.r, 2.2); else dot(g, b.x, b.y, b.r); g.fill();
      }
    }

    /* Wet ground: the picture above the horizon, upside down, broken by the drops that land */
    _mirror(g, v, R, d) {
      const deep = Math.min(92, v.h - v.base), k = 0.5, src = deep / k, M = this._copy || (this._copy = document.createElement("canvas")), s = d / 2, mw = Math.max(1, Math.round(v.w * s)), mh = Math.max(1, Math.round(src * s));
      if (M.width !== mw || M.height !== mh) { M.width = mw; M.height = mh; }
      const q = M.getContext("2d");
      q.clearRect(0, 0, mw, mh); q.drawImage(this._$.canvas, 0, (v.base - src) * d, v.w * d, src * d, 0, 0, mw, mh);
      /* In whole screen pixels, so that no seams show between the slices */
      const far = 1 + v.m.force * 1.5, y0 = Math.round(v.base * d), step = Math.max(2, Math.round(1.5 * d)), rows = Math.round(deep * d);
      g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
      for (let y = 0; y < rows; y += step) {
        const down = y / d, off = (Math.sin(down * 0.5 + R.t * 3.1) * (0.4 + down * 0.03) + Math.sin(down * 0.19 - R.t * 1.7) * down * 0.022) * far * d;
        g.globalAlpha = 0.62 * v.m.wet * Math.pow(1 - y / rows, 1.15);
        g.save(); g.translate(0, y0 + y + step); g.scale(1, -1); g.drawImage(M, 0, Math.max(0, mh - ((y + step) / rows) * mh), mw, Math.max(1, (step / rows) * mh), off - 3 * d, 0, (v.w + 6) * d, step); g.restore();
      }
      g.restore(); g.save();
      g.lineWidth = 1.3; g.strokeStyle = ICE;
      for (const r of R.rings) { g.globalAlpha = clamp(r.a) * 0.6; g.beginPath(); g.ellipse(r.x, r.y, r.r + 1, (r.r + 1) * 0.3, 0, 0, TAU); g.stroke(); }
      g.restore();
    }

    _stillNow() { return this._config.motion === "still" || (this._quiet && this._quiet.matches); }
    /* Moves only while the card is on screen and there is something to move */
    _run() {
      const v = this._view;
      if (!v || !this.isConnected) return;
      if (this._stillNow()) {
        /* One quiet moment of the same rain */
        if (!this._frozen) { this._frozen = true; this._rain.clear(); this._rain.water.n = 0; this._paint(v.m.wet > 0 ? 2.5 : 0); }
        return;
      }
      if (this._raf || !this._seen) return;
      let last = 0;
      const step = (ts) => {
        const q = this._view, R = this._rain;
        if (!this._seen || !this.isConnected || this._stillNow()) { this._raf = 0; return; }
        if (!q.m.raining && !q.m.wet && !R.fall.length && !R.beads.length && !R.water.h.some((x) => Math.abs(x) > 0.05)) { this._raf = 0; return; }
        this._raf = requestAnimationFrame(step);
        const wait = this._config.motion === "calm" ? 40 : 14;
        if (!last) last = ts - 16;
        if (ts - last < wait) return;
        const dt = Math.min(0.1, (ts - last) / 1000);
        last = ts;
        this._paint(dt);
      };
      this._raf = requestAnimationFrame(step);
    }
  }

  /* ------------------------------------------------------------------ */
  /* Visual editor, built on Home Assistant's own form                   */
  /* ------------------------------------------------------------------ */
  /* Only what the chosen layout uses. With the sensors in place, the look comes first. */
  function editorSchema(E, X, c = {}) {
    const layout = c.layout || DEFAULTS.layout, horizon = layout === "horizon", ready = !!(c.rate_entity || c.daily_entity);
    const sensor = (name) => ({ name, selector: { entity: { filter: [{ domain: "sensor" }] } } }), toggle = (name) => ({ name, selector: { boolean: {} } });
    const choice = (name, list, own) => ({ name, selector: { select: { mode: "dropdown", custom_value: !!own, options: list.map((value) => ({ value: String(value), label: name === "language" && value !== "auto" ? languageName(value) : name === "window" ? E[`w_${value}`] : E[value] })) } } });
    const many = (name, list) => ({ name, selector: { select: { multiple: true, mode: "dropdown", options: list.map((value) => ({ value, label: { month: E.monthly_entity, year: E.yearly_entity }[value] || X[`field_${value}`] })) } } });
    const texts = (group, icon) => ({ type: "expandable", name: "texts", title: E[`_t_${group}`], icon, schema: TEXT_GROUPS[group].map((name) => ({ name, selector: { text: {} } })) });
    return [
      { name: "name", selector: { text: {} } },
      calmForm(E),
      toggle("show_header"), touchForm(),
      { type: "expandable", title: E._sensors, icon: "mdi:weather-pouring", expanded: !ready, schema: [sensor("rate_entity"), { name: "state_entity", selector: { entity: { filter: [{ domain: "binary_sensor" }] } } }, ...["hourly_entity", "daily_entity", "h24_entity", "event_entity", "weekly_entity", "monthly_entity", "yearly_entity", "total_entity"].map(sensor)] },
      { type: "expandable", title: E._look, icon: "mdi:water", expanded: ready, schema: [{ type: "grid", name: "", schema: [choice("layout", OPTIONS.layout), choice("rain_style", OPTIONS.rain_style), choice("motion", OPTIONS.motion), ...(layout === "layers" ? [] : [choice("window", WINDOWS)]), choice("language", OPTIONS.language), choice("units", OPTIONS.units)] }, ...(horizon ? [toggle("reflection")] : [])] },
      { type: "expandable", title: E._show, icon: "mdi:format-list-bulleted", schema: horizon ? [many("fields", FIELDS), toggle("days"), toggle("totals")] : [many("rows", ROWS)] },
      { type: "expandable", title: E._alert, icon: "mdi:alert-outline", schema: [toggle("alert"), { type: "grid", name: "", schema: [{ name: "alert_from", selector: { number: { min: 0, max: 100, step: 1, mode: "box" } } }, choice("alert_color", ["level", "red"], true)] }] },
      forecastForm(E),
      texts("rain", "mdi:weather-rainy"), texts("values", "mdi:format-text"), texts("alert", "mdi:alert-outline"),
    ];
  }

  /* Keep the YAML short: drop empty fields and defaults. Only an empty title means something: no title. */
  function tidy(value) {
    const keep = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== "" && v !== null && v !== undefined)), config = keep({ ...value, texts: keep(value.texts || {}) });
    if (!Object.keys(config.texts).length) delete config.texts;
    if (value.name === "") config.name = "";
    if (config.window !== undefined && config.window !== "auto") config.window = +config.window;
    for (const [k, v] of Object.entries(DEFAULTS)) if (JSON.stringify(config[k]) === JSON.stringify(v)) delete config[k];
    if (JSON.stringify(config.rows) === JSON.stringify(ROW_DEFAULTS[config.layout || DEFAULTS.layout])) delete config.rows;
    return config;
  }

  class MaiHaRainCardEditor extends HTMLElement {
    setConfig(config) { this._config = config; this._render(); }
    set hass(hass) { this._hass = hass; this._render(); }
    _place() { return (this._hass.config || {}).location_name || ""; }
    _render() {
      if (!this._config || !this._hass) return;
      const lang = languageOf(this._hass.language);
      if (!this._form) {
        this._form = document.createElement("ha-form");
        this._form.addEventListener("value-changed", (e) => {
          e.stopPropagation();
          const value = { ...e.detail.value }, was = { ...DEFAULTS, ...this._config };
          /* A new layout starts with its own rows */
          if (value.layout !== was.layout) delete value.rows;
          /* Home Assistant sends nothing for an emptied field */
          value.name = value.name || "";
          if (value.name === this._place()) delete value.name;
          this._config = tidy(value);
          this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
          this._render();
        });
        this.append(this._form);
      }
      const key = `${lang} ${this._config.layout || DEFAULTS.layout}`;
      if (key !== this._made) {
        const E = EDITOR[lang], X = TEXTS[lang];
        /* The sections that are open at the start stay the same for the whole visit */
        this._start = this._start || { rate_entity: this._config.rate_entity, daily_entity: this._config.daily_entity };
        this._made = key;
        this._form.schema = editorSchema(E, X, { layout: this._config.layout, ...this._start });
        this._form.computeLabel = (s) => E[s.name] || (X[s.name] ? s.name.replace(/_/g, " ") : s.title || s.name);
        this._form.computeHelper = (s) => (X[s.name] ? `${E._default}: ${X[s.name]}` : Calm.help(E, s.name));
      }
      this._form.hass = this._hass;
      const data = { ...DEFAULTS, ...this._config };
      this._form.data = { ...data, name: data.name === undefined ? this._place() : data.name || "", rows: rowsOf(data), window: String(data.window), texts: data.texts || {} };
    }
  }

  /* Home Assistant 2026.6 and later: offered in the card picker when you choose a rain sensor */
  function suggestion(hass, id) {
    const s = hass.states[id], found = findSensors(hass, id);
    if (!s || !/^(sensor|binary_sensor)\./.test(id) || !Object.values(found).includes(id)) return null;
    return { config: { type: `custom:${TAG}`, ...withWeather(hass, found) } };
  }

  /* The color at the lower end of the card: the ground, the deepest layer of water, or the card itself below the fields */
  function floorOf({ _view: v, _$: $ }) {
    if (!v || !$.days.hidden || !$.totals.hidden) return "";
    return v.layout === "horizon" ? v.col[2] : v.edges && v.edges.length ? v.edges[v.edges.length - 1].color : v.col[0];
  }

  MaiHaRainCard.lib = { CARD, TEXTS, TEXT_GROUPS, EDITOR, OPTIONS, FIELDS, ROWS, WINDOWS, ENTITY, ENTITIES, DEFAULTS, ROW_DEFAULTS, toMm, levelOf, force, rainAlert, bins, amount, spell, asSteps, read, pickWindow, findSensors, dayStart, dayNumber, parts, inkOn, editorSchema, tidy, suggestion, Water, Rain };

  if (!customElements.get(TAG)) {
    /* The line about the next rain, and the forecast on the back: src/forecast.js */
    customElements.define(TAG, thumbnail(turning(MaiHaRainCard, "rain", { floor: floorOf, units: (card) => ({ rain_units: card._inches() ? "in" : "mm" }) })));
    customElements.define(`${TAG}-editor`, signed(MaiHaRainCardEditor));
    addToPicker(CARD, {
      type: TAG,
      documentationURL: "https://github.com/LeonardoGandini/ha-out-in-the-elements/blob/main/docs/rain/README.md",
      getEntitySuggestion: suggestion,
    });
  }
}
