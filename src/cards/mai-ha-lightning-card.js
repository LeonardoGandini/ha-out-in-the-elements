/*
 * mAI HA Lightning Card
 * The storm around your home, drawn from two numbers: strikes and distance. For Home Assistant.
 * No dependencies, no build step: this file is the source.
 *
 * Testing project, built with AI. See the README.
 */
{
  const VERSION = "0.1.0";
  const TAG = "mai-ha-lightning-card";
  const MIN = 6e4, HOUR = 36e5, DAY = 864e5;

  /* ------------------------------------------------------------------ */
  /* Texts. Every key can be overridden in the card config under `texts` */
  /* ------------------------------------------------------------------ */
  const TEXTS = {
    en: {
      storm_close: "Storm very close",
      storm_coming: "Storm coming closer",
      storm_leaving: "Storm moving away",
      storm_area: "Storm in the area",
      storm_over: "Storm over",
      quiet: "No lightning",
      offline: "No data",
      detail_count: "{last30} in 30 minutes",
      detail_thunder: "Thunder {thunder} later",
      detail_far: "Thunder too far to hear",
      detail_last_today: "Last strike at {last}",
      detail_last: "Last storm {date}",
      detail_none: "Nothing measured so far",
      detail_offline: "The sensor is not answering",
      now_ago: "{min} min ago",
      now_just: "just now",
      now_storm: "in this storm",
      now_today: "today",
      now_quiet: "without storms",
      strikes_one: "{n} strike",
      strikes_many: "{n} strikes",
      chart_90: "Last hour and a half",
      chart_hours: "Last {hours} hours",
      chart_days: "Storm days: {days}",
      drift_in: "Toward you, {speed}",
      drift_out: "Moving away, {speed}",
      period_30: "Last 30 days",
      period_90: "Last 3 months",
      period_365: "Last 12 months",
      axis_60: "1 hour ago",
      axis_30: "30 min",
      axis_now: "Now",
      axis_today: "Today",
      field_last30: "Last 30 min",
      field_today: "Strikes today",
      field_closest: "Closest today",
      field_thunder: "Thunder",
      field_speed: "Speed",
      field_arrival: "Here around",
      field_last: "Last strike",
      field_year: "{period}",
      field_days: "Storm days",
      field_peak_day: "Stormiest day",
      field_year_closest: "Closest",
      thunder_far: "Too far",
      alert_far: "Keep an eye on it",
      alert_near: "Get ready to go inside",
      alert_close: "Stay inside",
      alert_clear: "All clear",
      alert_arrival: "Here around {arrival}",
      alert_wait: "Clear in {wait} min",
      alert_clear_msg: "30 min without a close strike",
      line_quiet: "{days} since the last storm",
      no_sensor: "Choose the strikes sensor and the distance sensor in the card settings",
    },
    it: {
      storm_close: "Temporale vicinissimo",
      storm_coming: "Temporale in arrivo",
      storm_leaving: "Il temporale si allontana",
      storm_area: "Temporale in zona",
      storm_over: "Temporale finito",
      quiet: "Nessun fulmine",
      offline: "Nessun dato",
      detail_count: "{last30} in 30 minuti",
      detail_thunder: "Tuono dopo {thunder}",
      detail_far: "Tuono troppo lontano",
      detail_last_today: "Ultimo fulmine alle {last}",
      detail_last: "Ultimo temporale il {date}",
      detail_none: "Nessuna misura finora",
      detail_offline: "Il sensore non risponde",
      now_ago: "{min} min fa",
      now_just: "adesso",
      now_storm: "in questo temporale",
      now_today: "oggi",
      now_quiet: "senza temporali",
      strikes_one: "{n} fulmine",
      strikes_many: "{n} fulmini",
      chart_90: "Ultima ora e mezza",
      chart_hours: "Ultime {hours} ore",
      chart_days: "Giorni di temporale: {days}",
      drift_in: "Verso di te, {speed}",
      drift_out: "Si allontana, {speed}",
      period_30: "Ultimi 30 giorni",
      period_90: "Ultimi 3 mesi",
      period_365: "Ultimi 12 mesi",
      axis_60: "1 ora fa",
      axis_30: "30 min",
      axis_now: "Ora",
      axis_today: "Oggi",
      field_last30: "Ultimi 30 min",
      field_today: "Fulmini oggi",
      field_closest: "Più vicino oggi",
      field_thunder: "Tuono",
      field_speed: "Velocità",
      field_arrival: "Qui verso le",
      field_last: "Ultimo fulmine",
      field_year: "{period}",
      field_days: "Giorni di temporale",
      field_peak_day: "Giorno peggiore",
      field_year_closest: "Più vicino",
      thunder_far: "Troppo lontano",
      alert_far: "Tienilo d'occhio",
      alert_near: "Preparati a rientrare",
      alert_close: "Resta al chiuso",
      alert_clear: "Via libera",
      alert_arrival: "Qui verso le {arrival}",
      alert_wait: "Via libera tra {wait} min",
      alert_clear_msg: "30 min senza fulmini vicini",
      line_quiet: "{days} dall'ultimo temporale",
      no_sensor: "Scegli il sensore dei fulmini e quello della distanza nelle impostazioni della card",
    },
  };

  const TEXT_GROUPS = {
    storm: ["storm_close", "storm_coming", "storm_leaving", "storm_area", "storm_over", "quiet", "offline", "detail_count", "detail_thunder", "detail_far", "detail_last_today", "detail_last", "detail_none",
      "detail_offline", "now_ago", "now_just", "now_storm", "now_today", "now_quiet", "strikes_one", "strikes_many", "drift_in", "drift_out", "line_quiet"],
    values: ["field_last30", "field_today", "field_closest", "field_thunder", "thunder_far", "field_speed", "field_arrival", "field_last", "field_year", "field_days", "field_peak_day", "field_year_closest",
      "chart_90", "chart_hours", "chart_days", "period_30", "period_90", "period_365", "axis_60", "axis_30", "axis_now", "axis_today"],
    alert: ["alert_far", "alert_near", "alert_close", "alert_clear", "alert_arrival", "alert_wait", "alert_clear_msg"],
  };

  /* Labels used in the visual editor */
  const EDITOR = {
    en: {
      name: "Title (empty = no title)", language: "Language", units: "Units", auto: "Same as Home Assistant", km: "Kilometers", mi: "Miles",
      strikes_entity: "Number of strikes", distance_entity: "Distance of the last strike", time_entity: "Time of the last strike (optional)",
      look: "Look", soft: "Soft", flat: "Flat", line: "Line", stripes: "Stripes",
      layout: "Layout", both: "Horizon and hanging bolts", horizon: "Horizon only", bolts: "Hanging bolts only",
      light: "Light", sun: "Follow the sun", day: "Always day", sunset: "Always sunset", night: "Always night",
      motion: "Motion", full: "Full", calm: "Calm, for wall tablets", still: "None",
      quiet: "When there is no storm", card: "Whole card, with the last months", row: "One line", hidden: "Hide the card",
      show_header: "Show title and time", fields: "Values during a storm", quiet_fields: "Values on quiet days",
      alert: "Show a bar on top", alert_from: "Show it", any: "With every storm", near: "From 20 km", close: "From 10 km",
      _sensors: "Sensors", _look: "Look", _show: "What to show", _alert: "Bar on top", _t_storm: "Storm texts", _t_values: "Names of the values", _t_alert: "Bar texts", _default: "Default",
      f_year: "Strikes, last 12 months", f_year_closest: "Closest, last 12 months",
    },
    it: {
      name: "Titolo (vuoto = nessun titolo)", language: "Lingua", units: "Unità", auto: "Come Home Assistant", km: "Chilometri", mi: "Miglia",
      strikes_entity: "Numero di fulmini", distance_entity: "Distanza dell'ultimo fulmine", time_entity: "Ora dell'ultimo fulmine (facoltativa)",
      look: "Aspetto", soft: "Morbido", flat: "Piatto", line: "Linea", stripes: "Strisce",
      layout: "Disposizione", both: "Orizzonte e fulmini appesi", horizon: "Solo orizzonte", bolts: "Solo fulmini appesi",
      light: "Luce", sun: "Segui il sole", day: "Sempre giorno", sunset: "Sempre tramonto", night: "Sempre notte",
      motion: "Movimento", full: "Completo", calm: "Calmo, per tablet a muro", still: "Nessuno",
      quiet: "Quando non c'è temporale", card: "Card intera, con gli ultimi mesi", row: "Una riga", hidden: "Nascondi la card",
      show_header: "Mostra titolo e ora", fields: "Valori durante il temporale", quiet_fields: "Valori nei giorni tranquilli",
      alert: "Mostra una barra in alto", alert_from: "Mostrala", any: "A ogni temporale", near: "Da 20 km", close: "Da 10 km",
      _sensors: "Sensori", _look: "Aspetto", _show: "Cosa mostrare", _alert: "Barra in alto", _t_storm: "Testi temporale", _t_values: "Nomi dei valori", _t_alert: "Testi barra", _default: "Predefinito",
      f_year: "Fulmini, ultimi 12 mesi", f_year_closest: "Più vicino, ultimi 12 mesi",
    },
  };

  const OPTIONS = {
    language: ["auto", "en", "it"],
    units: ["auto", "km", "mi"],
    look: ["soft", "flat", "line", "stripes"],
    layout: ["both", "horizon", "bolts"],
    light: ["sun", "day", "sunset", "night"],
    motion: ["full", "calm", "still"],
    quiet: ["card", "row", "hidden"],
    alert_from: ["any", "near", "close"],
  };
  const FIELDS = ["last30", "today", "closest", "thunder", "speed", "arrival", "last", "year", "days", "peak_day", "year_closest"];
  const ENTITIES = ["strikes_entity", "distance_entity", "time_entity"];
  /* The sensor that opens when you tap a value */
  const ENTITY = { closest: "distance_entity", thunder: "distance_entity", speed: "distance_entity", arrival: "distance_entity", year_closest: "distance_entity", last: "time_entity" };

  const DEFAULTS = {
    language: "auto", units: "auto", look: "soft", layout: "both", light: "sun", motion: "full", quiet: "card", show_header: true,
    fields: ["last30", "today", "closest"], quiet_fields: ["year", "peak_day", "year_closest"],
    alert: false, alert_from: "any",
  };

  /* ------------------------------------------------------------------ */
  /* Small helpers                                                       */
  /* ------------------------------------------------------------------ */
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, ease = (k) => { const c = clamp(k); return c * c * (3 - 2 * c); };
  const n1 = (v) => Math.round(v * 10) / 10;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const put = (node, html) => { if (node._html !== html) { node._html = html; node.innerHTML = html; } };
  const hash = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const mix = (a, b, k) => { const A = hex(a), B = hex(b); return `#${A.map((v, i) => Math.round(lerp(v, B[i], clamp(k))).toString(16).padStart(2, "0")).join("")}`; };
  const rgba = (c, a) => `rgba(${hex(c).join(",")},${clamp(a).toFixed(3)})`;
  /* Value from a table of pairs, [[0, 10], [5, 30]] */
  const table = (l, v) => { let i = 1; while (i < l.length - 1 && l[i][0] < v) i++; const [a, u] = l[i - 1], [b, w] = l[i]; return lerp(u, w, clamp((v - a) / (b - a))); };
  /* Color from a table of pairs, [[0, "#ffffff"], [60, "#000000"]] */
  const along = (l, v) => { let i = 1; while (i < l.length - 1 && l[i][0] < v) i++; const [a, u] = l[i - 1], [b, w] = l[i]; return mix(u, w, (v - a) / (b - a)); };
  const brightness = (c) => { const [r, g, b] = hex(c).map((v) => v / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };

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

  /* How high the sun is, in degrees. Good to about half a degree, plenty for the color of a sky. */
  function sunHeight(ms, lat, lon) {
    const R = Math.PI / 180, d = ms / DAY - 10957.5, a = (357.529 + 0.98560028 * d) * R, L = (280.459 + 0.98564736 * d + 1.915 * Math.sin(a) + 0.02 * Math.sin(2 * a)) * R, e = 23.439 * R;
    const ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L)), dec = Math.asin(Math.sin(e) * Math.sin(L)), h = ((280.46062 + 360.98564737 * d + lon) % 360) * R - ra;
    return Math.asin(Math.sin(lat * R) * Math.sin(dec) + Math.cos(lat * R) * Math.cos(dec) * Math.cos(h)) / R;
  }
  /* Light of the scene: -60 at midday, 0 in the evening, 70 at sunset, 110 at night */
  const lightOf = (height) => table([[-90, 110], [-7, 110], [0, 70], [11, 0], [28, -60], [90, -60]], height);
  const LIGHTS = { day: -60, sunset: 62, night: 110 };

  /* ------------------------------------------------------------------ */
  /* The storm, out of two numbers                                       */
  /* ------------------------------------------------------------------ */
  /* Close means 10 km. After a close strike the danger lasts 30 minutes. */
  const CLOSE = 10, NEAR = 20, WAIT = 30, OVER = 180;

  const toKm = (v, unit = "") => v * ({ mi: 1.609344, m: 0.001, ft: 0.0003048, yd: 0.0009144, nmi: 1.852 }[unit.toLowerCase()] || 1);

  /* Strikes between two readings of the counter. A much lower reading means that it started again from zero, as Ecowitt does at midnight. */
  const rise = (was, is) => (was === null || is === was ? 0 : is > was ? is - was : is < was * 0.9 ? is : 0);
  const valueAt = (list, t) => { let v = null; for (const q of list) { if (q.t > t) break; v = q.v; } return v; };
  /* History of the counter and of the distance, as a list of strikes { t, n, km }. The distance can arrive a moment after the counter. */
  function toStrikes(count, distance) {
    const out = [];
    let was = null;
    for (const q of count) {
      if (q.v === null) continue;
      const n = rise(was, q.v);
      if (n > 0) out.push({ t: q.t, n, km: valueAt(distance, q.t + 3e3) });
      was = q.v;
    }
    return out;
  }
  const total = (list) => list.reduce((a, s) => a + s.n, 0);
  const nearest = (list) => { const l = list.filter((s) => s.km !== null).map((s) => s.km); return l.length ? Math.min(...l) : null; };

  /* Is it coming closer, and how fast? A straight line through the distances of the last 40 minutes, where recent strikes count more.
     With too few strikes, or distances all over the place, it says nothing. */
  function drift(strikes, now) {
    const p = strikes.filter((s) => s.km !== null && now - s.t < 40 * MIN).map((s) => ({ x: (s.t - now) / MIN, y: s.km })), none = { trend: 0, speed: null, arrival: null }, n = p.length;
    if (n < 3 || p[n - 1].x - p[0].x < 8) return none;
    p.forEach((q) => (q.w = Math.pow(0.5, -q.x / 11)));
    const W = p.reduce((a, q) => a + q.w, 0), many = (W * W) / p.reduce((a, q) => a + q.w * q.w, 0), mean = (k) => p.reduce((a, q) => a + q.w * q[k], 0) / W, x = mean("x"), y = mean("y");
    const wide = p.reduce((a, q) => a + q.w * (q.x - x) ** 2, 0) / W, slope = p.reduce((a, q) => a + q.w * (q.x - x) * (q.y - y), 0) / W / wide, here = y - slope * x;
    const miss = p.reduce((a, q) => a + q.w * (q.y - here - slope * q.x) ** 2, 0) / W, error = Math.sqrt(miss / wide / Math.max(1, many - 2)), speed = Math.abs(slope) * 60, sure = Math.abs(slope) / Math.max(error, 1e-6);
    if (speed < 5 || sure < 1.8) return none;
    const trend = slope < 0 ? 1 : -1, clear = n >= 4 && sure > 2.6 && speed <= 120, minutes = here / Math.abs(slope);
    return { trend, speed: clear ? speed : null, arrival: clear && trend > 0 && here > CLOSE && minutes <= 120 ? now + minutes * MIN : null };
  }

  /* What is going on. `last` is the last strike that is known, `exact` tells if its time is known or only its day. */
  function read({ now, strikes, days = [], time = null, midnight = now - DAY }) {
    let last = strikes.length ? strikes[strikes.length - 1] : null, exact = true;
    if (time !== null && (!last || time > last.t + HOUR)) last = { t: time, n: 0, km: null };
    const day = [...days].reverse().find((d) => d.n > 0);
    if (!last && day) { last = { t: day.t + DAY / 2, n: day.n, km: null }; exact = false; }
    const ago = (s) => Math.max(0, now - s.t) / MIN, since = last ? ago(last) : Infinity, recent = strikes.filter((s) => ago(s) < WAIT), active = exact && since < WAIT;
    /* This storm, or the last one: strikes with less than an hour between them */
    let i = strikes.length - 1;
    while (i > 0 && strikes[i].t - strikes[i - 1].t <= HOUR) i--;
    const own = i >= 0 ? strikes.slice(i) : [], storm = own.length ? { start: own[0].t, end: own[own.length - 1].t, n: total(own), km: nearest(own) } : null;
    const near = own.filter((s) => s.km !== null && s.km <= CLOSE).pop(), wait = near ? WAIT - ago(near) : 0, today = strikes.filter((s) => s.t >= midnight), way = active ? drift(strikes, now) : { trend: 0, speed: null, arrival: null };
    return { now, last, exact, since, active, over: exact && !active && since < OVER, storm, last30: total(recent), today: total(today), closest: nearest(today), wait: Math.max(0, wait), clear: !!near && wait <= 0 && wait > -WAIT, ...way };
  }
  const titleOf = (m) => (m.active ? (m.last.km !== null && m.last.km <= CLOSE ? "storm_close" : m.trend > 0 ? "storm_coming" : m.trend < 0 ? "storm_leaving" : "storm_area") : m.over ? "storm_over" : "quiet");
  /* Seconds between the flash and the thunder. Beyond some 16 km nobody hears it. */
  const thunder = (km) => (km === null || km > 16 ? null : Math.round(km * 2.915));

  /* Bar on top: neutral, amber within 20 km, red for 30 minutes after a strike within 10 km, then green once nothing strikes within 20 km */
  const BARS = { far: ["#3b4a63", "#ffffff"], near: ["#f6b024", "#2a1d00"], close: ["#cf3520", "#ffffff"], clear: ["#1f7a4d", "#ffffff"] };
  function stormBar(c, m) {
    if (!c.alert) return null;
    const near = m.active && m.last.km !== null && m.last.km <= NEAR, key = m.wait > 0 ? "close" : near ? (m.trend < 0 ? "far" : "near") : m.clear ? "clear" : m.active ? "far" : null, from = { any: ["far", "near", "close", "clear"], near: ["near", "close", "clear"], close: ["close", "clear"] }[c.alert_from] || [];
    return key && from.includes(key) ? { key, bg: BARS[key][0], ink: BARS[key][1] } : null;
  }

  /* The distance sensor keeps its value until the next strike. So the lowest value of a day, or of an hour, can still be the one of the storm before.
     `rows` are hours in order, { t, n, min, max }. An hour without strikes tells which value was waiting there. */
  function closestOf(rows) {
    let best = null;
    rows.forEach((r, i) => {
      if (!(r.n > 0) || r.min === null) return;
      const before = rows[i - 1], after = rows[i + 1], held = before && r.t - before.t <= 1.5 * HOUR && !(before.n > 0) ? before.max : null;
      let km = r.min;
      if (held !== null && Math.abs(r.min - held) < 0.05 && r.max > held + 0.05) km = after && !(after.n > 0) && after.min !== null && after.t - r.t <= 1.5 * HOUR ? Math.min(r.max, after.min) : r.max;
      best = best === null ? km : Math.min(best, km);
    });
    return best;
  }

  /* Sensors by name. One device at a time, the one that has both; Ecowitt counts in "strikes" and comes first. `near` asks for the device of a given sensor. */
  function findSensors(hass, near) {
    const text = (s) => `${s.entity_id} ${(s.attributes || {}).friendly_name || ""}`.toLowerCase().replace(/[_-]/g, " "), of = (s, k) => String((s.attributes || {})[k] || "").toLowerCase();
    const list = Object.values((hass && hass.states) || {}).filter((s) => s.entity_id.startsWith("sensor.") && /lightning|thunder|fulmin/.test(text(s)) && !/batter|signal|azimuth|energy/.test(text(s) + of(s, "device_class")));
    const is = {
      time_entity: (s) => of(s, "device_class") === "timestamp",
      distance_entity: (s) => of(s, "device_class") === "distance" || (/distan/.test(text(s)) && /^(km|mi|m)$/.test(of(s, "unit_of_measurement"))),
      strikes_entity: (s) => of(s, "unit_of_measurement") === "strikes" || (/total/.test(of(s, "state_class")) || /count|number|strikes|numero|fulmini/.test(text(s))),
    };
    const device = (s) => (((hass && hass.entities) || {})[s.entity_id] || {}).device_id || s.entity_id.split(".")[1].split("_")[0], groups = {};
    for (const s of list) (groups[device(s)] = groups[device(s)] || []).push(s);
    const pick = (l) => { const out = {}; for (const k of ["time_entity", "distance_entity", "strikes_entity"]) { const s = l.find((q) => !Object.values(out).includes(q.entity_id) && is[k](q)); if (s) out[k] = s.entity_id; } return out; };
    const score = (o) => (o.strikes_entity && o.distance_entity ? 4 : 0) + (o.strikes_entity && of(hass.states[o.strikes_entity], "unit_of_measurement") === "strikes" ? 2 : 0) + (o.time_entity ? 1 : 0);
    const own = Object.values(groups).filter((l) => l.some((s) => s.entity_id === near)), best = (own.length ? own : Object.values(groups)).map(pick).sort((a, b) => score(b) - score(a))[0] || {};
    return Object.fromEntries(ENTITIES.filter((k) => best[k]).map((k) => [k, best[k]]));
  }

  /* ------------------------------------------------------------------ */
  /* Drawing. Every look has a landscape and a chart, and they share     */
  /* these shapes. W is the width of the card that is being drawn, UP    */
  /* the room above the picture when the title needs a second line.      */
  /* ------------------------------------------------------------------ */
  const TAU = Math.PI * 2, HY = 192, SCENE = 308;
  let W = 400, UP = 0;
  /* Distance to pixels. On the ground: far strikes sit at the horizon, close ones at our feet. In the sky: far clouds hang low over the horizon. */
  const GROUND = [[0, 88], [5, 72], [10, 53], [20, 31], [30, 17], [40, 7], [70, 0]], SKY = [[0, 150], [5, 104], [10, 76], [20, 45], [30, 27], [40, 14], [70, 3]];
  const onGround = (km) => HY + table(GROUND, km), inClouds = (km) => HY - table(SKY, km), LAYERS = [40, 30, 20, 10, 5];
  /* A bolt starts inside its cloud, but never behind the title */
  const fromCloud = (km) => Math.max(94, inClouds(km) - 5);
  const layerOf = (km) => (km > 30 ? 0 : km > 20 ? 1 : km > 10 ? 2 : km > 5 ? 3 : 4);
  /* The last hour goes from left to right, the house stands after "now" */
  const nowX = () => W - 78, hourX = (minutes) => nowX() - (minutes / 60) * (nowX() - 40);

  const shade = (g, x0, y0, x1, y1, stops) => { const q = g.createLinearGradient(x0, y0, x1, y1); for (const [k, c] of stops) q.addColorStop(clamp(k), c); return q; };
  const disc = (g, x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); g.fill(); };
  const glow = (g, x, y, r, c, a, flat = 1) => { if (r <= 0 || a <= 0.005) return; g.save(); g.translate(x, y); g.scale(1, flat); const q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, rgba(c, a)); q.addColorStop(0.35, rgba(c, a * 0.42)); q.addColorStop(1, rgba(c, 0)); g.fillStyle = q; g.fillRect(-r, -r, r * 2, r * 2); g.restore(); };
  const poly = (g, p, c, w, dash = []) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = "round"; g.lineJoin = "round"; g.setLineDash(dash); g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); g.setLineDash([]); };
  /* The first part of a line, k from 0 to 1 */
  const part = (p, k) => { if (k >= 1) return p; const n = (p.length - 1) * k, i = Math.floor(n), f = n - i, q = p.slice(0, i + 1); if (p[i + 1]) q.push([lerp(p[i][0], p[i + 1][0], f), lerp(p[i][1], p[i + 1][1], f)]); return q; };
  /* No stars behind the words, where they look like dirt */
  const stars = (g, n, a, h) => { for (let i = 0; i < n; i++) if (hash(i + 3) * h > 92 || (hash(i) * W > 225 && hash(i) * W < W - 110)) disc(g, hash(i) * W, hash(i + 3) * h, hash(i + 7) > 0.88 ? 1.25 : 0.75, rgba("#ffffff", a * (0.3 + 0.7 * hash(i + 9)))); };
  const house = (g, x, y, s, wall, light, warm) => {
    g.fillStyle = wall; g.beginPath(); g.moveTo(x - 13 * s, y); g.lineTo(x - 13 * s, y - 13 * s); g.lineTo(x - 16 * s, y - 13 * s); g.lineTo(x, y - 25 * s); g.lineTo(x + 6 * s, y - 20.4 * s); g.lineTo(x + 6 * s, y - 25 * s); g.lineTo(x + 10 * s, y - 25 * s); g.lineTo(x + 10 * s, y - 17.4 * s); g.lineTo(x + 16 * s, y - 13 * s); g.lineTo(x + 13 * s, y - 13 * s); g.lineTo(x + 13 * s, y); g.fill();
    if (warm) glow(g, x, y - 7 * s, 26 * s, light, 0.5 * warm);
    g.fillStyle = light; g.fillRect(x - 8.5 * s, y - 10.5 * s, 6 * s, 6 * s); g.fillRect(x + 2.5 * s, y - 10.5 * s, 6 * s, 6 * s);
  };

  /* A row of round cloud bellies that drifts and starts again */
  const bumps = (seed, a, b) => { const l = []; let x = 0, i = 0; while (x < 2600) { const w = lerp(a, b, hash(seed * 37 + i)); l.push([x + w / 2, w]); x += w * 0.76; i++; } return { l, long: x }; };
  /* `from`: where it starts to show, because the next cloud covers everything above */
  const belly = (B, y, k, shift, from = -90) => { const p = new Path2D(); p.rect(-20, from, W + 40, Math.max(0, y - from)); for (const [q, w] of B.l) { const x = (((q + shift) % B.long) + B.long) % B.long - 90; if (x > W + 80 || x < -80) continue; p.moveTo(x + w / 2 + 1, y - 1); p.ellipse(x, y - 1, w / 2 + 1, w * k, 0, 0, Math.PI); p.closePath(); } return p; };
  /* Height of a row of clouds: st goes from 0, all gone, to 1, all in place. The first one comes first and leaves last. */
  const row = (k, st) => lerp(-50, inClouds(LAYERS[k]), ease(st * 1.3 - (4 - k) * 0.075)), above = (k, st) => (k < 4 ? row(k + 1, st) - 3 : -90);
  const ridge = (y, a, f, s) => (x) => y - a * (0.62 * Math.sin(x * f + s) + 0.38 * Math.sin(x * f * 2.3 + s * 2.1));
  const land = (fn, h) => { const p = new Path2D(); p.moveTo(-10, h + 10); for (let x = -10; x <= W + 15; x += 5) p.lineTo(x, fn(x)); p.lineTo(W + 15, h + 10); p.closePath(); return p; };
  const HILLS = [[40, 1.6, 0.05, 1], [30, 2.4, 0.036, 2.4], [20, 3.6, 0.026, 4.1], [10, 5, 0.018, 0.6], [5, 5.5, 0.012, 3.3]].map(([km, a, f, s]) => ridge(onGround(km), a, f, s));
  /* The hill we live on, always under the house on the right */
  const home = (x) => SCENE - 22 - 20 * ease((x - W + 250) / 230) - 2 * Math.sin((x - W + 400) * 0.02);

  /* A strike stands on the first hill that would not cover its mark, or in front of our own hill. -1: older than an hour. */
  const place = (s) => { s.x = hourX(s.age); if (s.age > 62) return (s.layer = -1); const y = onGround(s.km) + 3; let k = layerOf(s.km); while (k < 4 && y > HILLS[k + 1](s.x)) k++; return (s.layer = y > home(s.x) ? 5 : k); };

  /* Zigzag with clean corners from the cloud to the ground, and a branch of it */
  const zigzag = (seed, x0, y0, x1, y1) => { const L = Math.max(4, y1 - y0), n = Math.round(clamp(L / 21, 3, 7)), amp = clamp(L * 0.085, 2.4, 11), s = hash(seed * 3.7) < 0.5 ? 1 : -1, p = [[x0, y0]]; for (let i = 1; i < n; i++) { const k = i / n + (hash(seed + i * 7) - 0.5) * (0.36 / n); p.push([lerp(x0, x1, k) + s * (i % 2 ? 1 : -1) * amp * lerp(0.65, 1.15, hash(seed + i * 3)), y0 + L * k]); } p.push([x1, y1]); return p; };
  const twig = (p) => { const i = Math.max(1, Math.floor(p.length * 0.42)), a = p[i], b = p[p.length - 1], L = (b[1] - p[0][1]) * 0.34, d = a[0] > (p[i - 1] || a)[0] ? 1 : -1; return [a, [a[0] + d * L * 0.42, a[1] + L * 0.34], [a[0] + d * L * 0.3, a[1] + L * 0.52], [a[0] + d * L * 0.72, a[1] + L]]; };
  /* Hanging bolt as one line, with the little step back that makes it read as lightning */
  const jag = (x, y0, y1, a, step) => { const L = y1 - y0, n = Math.max(1, Math.round(L / step)), p = [[x + a * 0.6, y0]]; for (let i = 1; i < n; i++) { const y = y0 + (L * i) / n; p.push([x - a, y + 2.4], [x + a * 0.95, y - 2.4]); } p.push([x, y1]); return p; };
  /* Solid bolt: slanted pieces with a notch between them and a sharp tip */
  const solid = (g, x, y0, y1, w, c, pieces) => { const L = y1 - y0, n = pieces || clamp(Math.round(L / 34), 1, 5); if (L <= 0) return; g.fillStyle = c; g.beginPath(); for (let i = 0; i < n; i++) { const end = i === n - 1, wa = w * (1 - (i / n) * 0.55), wb = end ? 0.3 : w * (1 - ((i + 1) / n) * 0.55), oa = wa * 0.4, ob = end ? 0 : -wb * 0.4, ya = y0 + (L * i) / n - (i ? w * 0.42 : 0), yb = y0 + (L * (i + 1)) / n + (end ? 0 : w * 0.42); g.moveTo(x + oa - wa / 2, ya); g.lineTo(x + oa + wa / 2, ya); g.lineTo(x + ob + wb / 2, yb); g.lineTo(x + ob - wb / 2, yb); g.closePath(); } g.fill(); };
  /* What stays after a strike: a straight trace that fades upward, taller when it was closer */
  const stem = (g, x, y, h, c, a, w) => { if (a <= 0.02) return; g.fillStyle = shade(g, 0, y - h, 0, y, [[0, rgba(c, 0)], [1, rgba(c, a)]]); g.fillRect(x - w / 2, y - h, w, h); };
  const stemOf = (km) => table(SKY, km) * 0.55 + table(GROUND, km) * 0.5;

  /* Light after a strike, q seconds after it. The bolt flickers once, the sky only fades: never more than three flashes in a second. */
  const flicker = (q) => (q < 0 ? 0 : q < 0.1 ? 0.35 : q < 0.17 ? 1 : q < 0.23 ? 0.5 : q < 0.32 ? 0.95 : Math.exp(-(q - 0.32) * 2.6));
  const softly = (q) => (q < 0 ? 0 : q < 0.5 ? ease(q / 0.5) : Math.exp(-(q - 0.5) * 1.6));
  const afterglow = (q) => (q < 0.08 ? 0 : q < 0.14 ? (q - 0.08) / 0.06 : Math.exp(-(q - 0.14) * 2.4));

  /* What moves: the clouds, the flash of new strikes, the bolts that grow. `still` jumps straight to the end. */
  class Air {
    constructor() { this.t = 0; this.cover = null; this.clear(); }
    clear() { this.marks = new Map(); this.slots = new Map(); this.edge = null; this.mode = ""; }
    step(dt, v, { still, calm }) {
      this.t += dt; this.calm = calm;
      let busy = false;
      const fast = (k) => (still ? 1 : 1 - Math.exp(-dt * k)), go = (from, to, k, near) => { const n = lerp(from, to, fast(k)); if (Math.abs(n - to) <= near) return to; busy = true; return n; };
      /* Clouds roll in within some seconds when a storm begins */
      this.cover = this.cover === null || still ? v.cover : go(this.cover, v.cover, 0.9, 0.004);
      /* The last strike stays lit, a bit weaker as time goes by. When a new one comes, it leaves only its trace. */
      const ids = new Set();
      for (const s of v.marks) {
        ids.add(s.id);
        const to = s === v.newest ? lerp(0.95, 0.4, clamp(s.age / WAIT)) * (1 - ease((s.age - WAIT) / 10)) : 0;
        let q = this.marks.get(s.id);
        if (!q) this.marks.set(s.id, (q = { hold: s.fresh && !still ? 0 : to, born: [], fresh: !!s.fresh && !still }));
        if (s.fresh > (q.n || 0)) { q.n = s.fresh; if (!still) for (let i = 0; i < Math.min(3, s.flashes); i++) q.born.push(this.t + 0.3 + i * 0.85); }
        q.born = q.born.filter((b) => this.t - b < 4);
        if (q.born.length) busy = true;
        /* The bolt that stays lit takes over once it has struck */
        if (!q.born.length || this.t - q.born[q.born.length - 1] > 0.3) q.hold = go(q.hold, to, 2.6, 0.01);
      }
      for (const id of [...this.marks.keys()]) if (!ids.has(id)) this.marks.delete(id);
      const c = v.chart;
      if (c) {
        if (this.mode !== c.mode) { this.mode = c.mode; this.slots.clear(); this.edge = null; }
        const keep = new Set();
        for (const s of c.slots) {
          keep.add(s.id);
          let q = this.slots.get(s.id);
          if (!q) this.slots.set(s.id, (q = { y: s.fresh && !still ? c.top : s.y, pop: 0, n: 0 }));
          /* The chart waits for the flash in the landscape */
          if (s.fresh > q.n) { q.n = s.fresh; if (!still) q.wait = this.t + 0.3; }
          if (q.wait) { if (this.t < q.wait) { busy = true; continue; } q.wait = 0; q.pop = 1; }
          q.y = go(q.y, s.y, 13, 0.4); q.pop = go(q.pop, 0, 2.4, 0.02);
        }
        for (const id of [...this.slots.keys()]) if (!keep.has(id)) this.slots.delete(id);
        if (c.edge) { if (!this.edge || this.edge.length !== c.edge.length) this.edge = c.edge.slice(); else for (let i = 0; i < c.edge.length; i++) this.edge[i] = go(this.edge[i], c.edge[i], 2.6, 0.3); }
      }
      this.busy = busy;
    }
    /* Every flash of a strike that is running, and how bright its lasting bolt is */
    flashes(s) { const q = this.marks.get(s.id), on = this.calm ? softly : flicker; return q.born.map((b, i) => ({ q: this.t - b, a: on(this.t - b), sky: this.calm ? softly(this.t - b) * 0.5 : afterglow(this.t - b), dx: i === q.born.length - 1 ? 0 : -14 - hash(s.seed + i * 5) * 56 })); }
    hold(s) { return this.marks.get(s.id).hold; }
    /* The mark on the ground comes with the bolt, not before it */
    struck(s) { const q = this.marks.get(s.id); return !(q.fresh && q.born.length && this.t < q.born[0] + 0.1); }
    /* The strongest light of the moment, for a cloud that lights up */
    light(v, from = 0) { let a = 0; for (const s of v.marks) if (layerOf(s.km) >= from) for (const f of this.flashes(s)) a = Math.max(a, f.sky); return a; }
    slot(s) { return this.slots.get(s.id) || { y: s.y, pop: 0 }; }
  }

  const LOOKS = {};
  const byDistance = (km, close, near, far) => (km !== null && km <= CLOSE ? close : km !== null && km <= NEAR ? near : far);

  /* ---- Soft: gradients, round clouds, glowing bolts. Colors follow the light, from midday to night ---- */
  {
    const C = {
      top: [[-60, "#5d7f9f"], [0, "#4a78a6"], [45, "#3f5f94"], [75, "#2c3873"], [110, "#141b48"]], mid: [[-60, "#b9c4cd"], [0, "#c3c6cf"], [45, "#c9a3b0"], [75, "#8d6594"], [110, "#363f7c"]], low: [[-60, "#eee9d6"], [0, "#ffe2a6"], [45, "#ffc08a"], [75, "#ef8d78"], [110, "#6a639c"]],
      near: [[-60, "#4a5c77"], [0, "#46557f"], [45, "#353f72"], [75, "#242b5c"], [110, "#12173a"]], land: [[-60, "#22384a"], [0, "#22304a"], [45, "#1c2747"], [75, "#161d3c"], [110, "#0c1129"]], haze: [[-60, "#7f9fbe"], [0, "#6a80b8"], [45, "#6a70b8"], [110, "#6a70b8"]],
      clearTop: [[-60, "#1b5b99"], [0, "#22558f"], [45, "#2d4c88"], [75, "#28316b"], [110, "#0d1338"]], clearMid: [[-60, "#7db4e0"], [0, "#93b7d3"], [45, "#c39db4"], [75, "#8d6594"], [110, "#2f3873"]], clearLow: [[-60, "#dcebf0"], [0, "#ffe9bd"], [45, "#ffc592"], [75, "#ef9478"], [110, "#5d5891"]],
    };
    const tone = (km) => byDistance(km, "#ff6a52", "#ffc24d", "#c9c1ff"), at = (k, v) => along(C[k], v.light), warm = "#ffd58a";
    const clouds = LAYERS.map((_, k) => bumps(k + 3, [9, 14, 24, 44, 78][k], [17, 27, 46, 84, 140][k])), front = bumps(21, 34, 78), back = bumps(33, 26, 60);
    /* The violet edge keeps the bolt visible on a bright sky */
    const glowing = (g, p, w, a) => { g.save(); g.globalCompositeOperation = "lighter"; for (const [m, q] of [[7, 0.1], [3.6, 0.2]]) poly(g, p, rgba("#9d8fff", a * q), w * m); g.restore(); poly(g, p, rgba("#7b6cf2", a * 0.55), w + 1.8); poly(g, p, rgba("#ffffff", a), w); };
    LOOKS.soft = {
      ground: (v) => at("land", v), edge: "rgba(255,255,255,.16)",
      top(g, v, A, K) {
        const st = A.cover, both = (a, b) => mix(at(a, v), at(b, v), ease(st)), sky = both("clearTop", "top"), mid = both("clearMid", "mid"), low = both("clearLow", "low"), near = at("near", v), soil = at("land", v), haze = at("haze", v), night = ease((v.light - 70) / 40);
        g.fillStyle = shade(g, 0, 0, 0, HY + 6, [[0, sky], [0.42, mix(sky, mid, lerp(0.26, 0.7, st))], [lerp(0.82, 0.6, st), mid], [1, low]]); g.fillRect(0, -UP, W, SCENE + UP);
        const calm = 1 - ease(st * 1.6);
        if (night * calm > 0.02) stars(g, Math.round(W / 5), night * calm, HY - 18);
        if (v.sun !== null && calm > 0.02) { const s = v.sunAt; g.save(); g.globalCompositeOperation = "lighter"; glow(g, s.x, s.y, 74, "#fff0c8", 0.34 * calm); g.restore(); disc(g, s.x, s.y, 11, rgba("#fff8e6", calm)); }
        const strikes = (k) => {
          for (const s of v.marks) {
            if (s.layer !== k) continue;
            const x = s.x, y1 = onGround(s.km), w = clamp(8.5 / s.km + 0.55, 0.9, 2.5), hold = A.hold(s), old = A.struck(s) ? clamp(1 - s.age / 60) ** 1.1 * (1 - clamp(hold * 0.8)) : 0, p = K.bolt(s);
            if (old > 0.02) { stem(g, x, y1, stemOf(s.km), "#dcd6ff", old * 0.6, 1.1 + w * 0.25); disc(g, x, y1, 1.8 + w * 0.6 + Math.min(1.2, (s.n - 1) * 0.15), rgba(tone(s.km), old * 1.5)); }
            g.save(); g.translate(x, 0);
            const strike = (a, q, sky) => {
              if (sky > 0.02) { const r = clamp(700 / s.km, 34, 165); g.globalCompositeOperation = "lighter"; glow(g, p[0][0], p[0][1] + 8, r, "#cfc6ff", sky * 0.75, 0.6); glow(g, 0, y1, r * 0.5, "#cfc6ff", sky * 0.5, 0.4); g.globalCompositeOperation = "source-over"; }
              if (a > 0.02) { glowing(g, part(p, q / 0.1), w, a); if (p.length > 5 && q > 0.06) poly(g, twig(p), rgba("#ffffff", a * 0.75), w * 0.6); }
            };
            if (hold > 0.02) { strike(hold, 9, hold * 0.22); disc(g, 0, y1, 2.2 + w * 0.5, tone(s.km)); }
            for (const f of A.flashes(s)) { g.save(); g.translate(f.dx, 0); strike(f.a, f.q, f.sky); g.restore(); }
            g.restore();
          }
        };
        LAYERS.forEach((km, k) => {
          const c = mix(mix(mid, low, 0.55), near, [0.1, 0.32, 0.56, 0.8, 1][k]), y = row(k, st);
          if (st > 0.01 && y > -40) { const down = [3, 5, 8, 15, 26][k], up = [13, 18, 31, 28, 60][k]; g.fillStyle = shade(g, 0, y - up, 0, y + down, [[0, mix(c, near, [0.42, 0.5, 0.55, 0.6, 0.2][k])], [1, mix(c, k > 3 ? mid : low, [0.42, 0.38, 0.34, 0.34, 0.24][k])]]); g.fill(belly(clouds[k], y, 0.25, A.t * [0.4, 0.7, 1.2, 2, 3.2][k] + k * 90, above(k, st))); }
          const hill = mix(mix(low, haze, 0.72), soil, [0.1, 0.3, 0.52, 0.74, 0.9][k]), yk = onGround(km); g.fillStyle = shade(g, 0, yk - 4, 0, yk + [12, 18, 28, 30, 40][k], [[0, hill], [1, mix(hill, soil, 0.5)]]); g.fill(K.hills[k]);
          if (night * calm > 0.02 && k < 4) for (let i = 0; i < 7; i++) { const x = (hash(i + k * 31) * 0.5 + hash(k + 90) * 0.5) * (W - 90) + 30; disc(g, x, HILLS[k](x) + 3 + hash(i + k * 17) * [3, 5, 9, 12][k], 0.7 + k * 0.12, rgba("#ffd9a0", 0.75 * night * calm)); }
          strikes(k);
        });
        g.fillStyle = soil; g.fill(K.home); strikes(5); house(g, W - 34, home(W - 34) + 1, 0.92, mix(soil, "#000000", 0.45), warm, lerp(0.35, 0.8, ease((v.light + 20) / 90)));
      },
      low(g, v, A, K) {
        const c = v.chart, { top, gy, h, big } = c, near = at("near", v), low = at("low", v), soil = at("land", v), fl = big ? A.light(v) : 0;
        if (big) {
          const up = mix(at("top", v), near, 0.35); g.fillStyle = shade(g, 0, 0, 0, gy, [[0, up], [0.45, mix(up, at("mid", v), 0.55)], [1, mix(at("mid", v), low, 0.7)]]); g.fillRect(0, -UP, W, h + UP);
          if (fl > 0.02) { g.save(); g.globalCompositeOperation = "lighter"; glow(g, c.nowX, top, 240, "#b9aeff", fl * 0.5, 0.6); g.restore(); }
          for (const q of c.lines) poly(g, [[0, q.y], [W, q.y]], `rgba(255,255,255,${q.km === CLOSE ? 0.6 : 0.32})`, 1.1, [3, 5]);
        } else {
          for (const q of c.lines) poly(g, [[0, q.y], [W, q.y]], rgba("#ff6a52", 0.75), 1.1, [3, 5]);
          poly(g, [[0, top], [W, top]], "rgba(255,255,255,.38)", 1.2);
          if (!c.year) poly(g, [[c.nowX, top + 2], [c.nowX, gy]], "rgba(255,255,255,.18)", 1);
        }
        for (const s of c.slots) {
          const q = A.slot(s), color = tone(s.km), p = jag(s.x, top - (big ? 6 : 0), q.y, c.wave, big ? 21 : 15), w = 1.5 + Math.min(big ? 1.5 : 1, s.n * (c.year ? 0.02 : 0.35));
          if (q.y < top + 2) continue;
          if (q.pop > 0.02) { g.save(); g.globalCompositeOperation = "lighter"; for (const [e, a] of [[9, 0.12], [5, 0.2]]) poly(g, p, rgba(color, a * q.pop), w + e); g.restore(); }
          poly(g, p, mix(color, "#ffffff", 0.12 + q.pop * 0.88), w);
          if (big) glow(g, s.x, q.y, 9 + q.pop * 16, color, 0.4 + q.pop * 0.3);
          disc(g, s.x, q.y, 1.9 + q.pop * 1.6, mix(color, "#ffffff", 0.35 + q.pop * 0.6));
        }
        if (!big) return;
        g.fillStyle = mix(near, low, 0.22 + fl * 0.3); g.fill(belly(back, top, 0.2, A.t * 1.4 + 40));
        g.fillStyle = shade(g, 0, 0, 0, top + 8, [[0, mix(near, "#0b1030", 0.25)], [1, mix(near, "#b9aeff", 0.06 + fl * 0.3)]]); g.fill(belly(front, top - 8, 0.2, A.t * 2.2));
        g.fillStyle = mix(soil, low, 0.24); g.fill(K.far); g.fillStyle = soil; g.fill(K.here); house(g, c.homeX, K.floor(c.homeX) + 1, 0.8, mix(soil, "#000000", 0.45), warm, 0.6);
      },
    };
  }

  /* ---- Flat: solid layers, no gradients and no glow. In the chart the cloud itself comes down as the storm gets closer ---- */
  {
    const DAYS = ["#f6f0da", "#d3e5d8", "#9cc8c1", "#5f9fa6", "#367888", "#1e5469", "#103a4c"], NIGHTS = ["#3b7385", "#326779", "#29596b", "#214c5e", "#1a4051", "#143444", "#0e2836"];
    const dark = (v) => ease((v.light - 55) / 60), ink = (k, v) => mix(DAYS[k], NIGHTS[k], dark(v)), tone = (km, v) => byDistance(km, "#ff5f3f", "#ffcb2e", dark(v) > 0.3 ? "#fffaf0" : "#1e5469");
    const clouds = LAYERS.map((_, k) => bumps(k + 8, [10, 16, 26, 48, 84][k], [18, 28, 48, 88, 150][k])), low = bumps(43, 40, 74);
    LOOKS.flat = {
      ground: (v) => ink(6, v), edge: "rgba(255,255,255,.14)",
      top(g, v, A, K) {
        const st = A.cover, calm = 1 - ease(st * 1.6), light = LAYERS.map((_, k) => A.light(v, k)), lit = (k) => light[k], tint = (k, c) => mix(c, "#fffbe8", lit(k) * (k > 3 ? 0.18 : 0.32)), clear = mix("#2c7387", "#123b4d", dark(v));
        /* The pale sky of a storm only shows once the first cloud is behind the title */
        g.fillStyle = tint(0, mix(ink(0, v), clear, 1 - ease((st - 0.55) / 0.35))); g.fillRect(0, -UP, W, SCENE + UP);
        if (calm > 0.02) {
          stars(g, Math.round(W / 8), dark(v) * calm, HY - 22);
          if (v.sun !== null) [[62, 3], [45, 2], [30, 1], [16, 0]].forEach(([r, k]) => disc(g, v.sunAt.x, v.sunAt.y, r * v.sunAt.r, rgba(ink(k, v), calm)));
        }
        const strikes = (k) => {
          for (const s of v.marks) {
            if (s.layer !== k) continue;
            const back = ink(Math.min(6, k + 1), v), x = s.x, y0 = fromCloud(s.km), y1 = onGround(s.km), w = clamp(34 / s.km + 3, 4.2, 11), color = tone(s.km, v), hold = A.hold(s), keep = clamp(1 - s.age / 60) ** 1.1;
            const strike = (a, q) => { if (a <= 0.02) return; const grow = ease(q / 0.14); g.save(); g.globalAlpha = clamp(a); if (grow < 1) { g.beginPath(); g.rect(-W, 0, W * 3, lerp(y0, y1 + 2, grow)); g.clip(); } solid(g, 0, y0, y1 + 1, w, color, clamp(Math.round((y1 - y0) / 32), 2, 5)); g.restore(); }, there = A.struck(s);
            if (there) g.fillStyle = rgba(mix(ink(6, v), back, 0.35), 0.55 * keep * (1 - clamp(hold))); if (there) g.fillRect(x - 0.75, y1 - stemOf(s.km), 1.5, stemOf(s.km));
            g.save(); g.translate(x, 0); if (hold > 0.02) strike(hold > 0.35 ? 1 : hold / 0.35, 9); for (const f of A.flashes(s)) { g.save(); g.translate(f.dx, 0); strike(f.a > 0.3 ? 1 : f.a / 0.3, f.q); g.restore(); } g.restore();
            if (there) disc(g, x, y1, 1.9 + w * 0.22 + Math.min(1.2, (s.n - 1) * 0.15), mix(back, color, 0.25 + keep * 0.8));
          }
        };
        LAYERS.forEach((km, k) => {
          const y = row(k, st);
          if (st > 0.01 && y > -40) { g.fillStyle = tint(k, ink(k + 1, v)); g.fill(belly(clouds[k], y, 0.2, A.t * [0.4, 0.7, 1.2, 2, 3.2][k] + k * 70, above(k, st))); }
          g.fillStyle = tint(k, mix(ink(k + 1, v), ink(6, v), 0.12)); g.fill(K.hills[k]);
          strikes(k);
        });
        g.fillStyle = ink(6, v); g.fill(K.home); strikes(5); house(g, W - 34, home(W - 34) + 1, 0.92, mix("#f6f0da", "#9fc4c0", dark(v) * 0.5), "#ff7a4d", 0);
      },
      low(g, v, A, K) {
        const c = v.chart, { top, gy, h, big } = c, E = c.edge && (A.edge || c.edge), fl = A.light(v), k = big ? 1 : 0.62, edge = (x, off) => { if (!E) return top + off; const q = clamp((x + 10) / 4, 0, E.length - 1.001), i = Math.floor(q); return Math.min(gy - 12, lerp(E[i], E[i + 1], q - i) + off); };
        g.fillStyle = mix(ink(1, v), "#fffbe8", 0.35 * (1 - dark(v)) + fl * 0.4); g.fillRect(0, -UP, W, h + UP);
        for (const q of c.lines) poly(g, [[0, q.y], [W, q.y]], rgba(mix(ink(5, v), ink(1, v), 0.3), q.km === CLOSE ? 0.75 : 0.35), 1.2, q.km === CLOSE ? [5, 4] : []);
        const cloud = (off, shift) => { const p = new Path2D(), long = low.long * k; p.moveTo(-10, -90); p.lineTo(W + 10, -90); p.lineTo(W + 10, edge(W + 10, off)); for (let x = W + 10; x >= -10; x -= 4) p.lineTo(x, edge(x, off)); p.closePath(); for (const [q, wide] of low.l) { const w = wide * k, x = (((q * k + shift) % long) + long) % long - 60; if (x > W + 50 || x < -50) continue; const y = edge(x, off) - 3 * k, z = Math.atan2(edge(x + 12, off) - edge(x - 12, off), 24); p.moveTo(x + w * 0.52 * Math.cos(z), y + w * 0.52 * Math.sin(z)); p.ellipse(x, y, w * 0.52, w * 0.2, z, 0, TAU); } return p; };
        g.fillStyle = ink(big ? 3 : 4, v); g.fill(cloud(9 * k, A.t * 0.9 + 25));
        for (const s of c.slots) {
          const q = A.slot(s), color = s.km !== null && s.km <= NEAR ? tone(s.km, v) : mix(ink(4, v), "#ffffff", q.pop * 0.6), w = Math.min(c.pitch * (E ? 0.62 : 0.8), (6.4 + Math.min(3, s.n * (c.year ? 0.05 : 1))) * (big ? 1 : 0.78)) + q.pop * 2.5 * k;
          if (!E) { solid(g, s.x, top - 6 * k, q.y, w, color, big ? 0 : 2); continue; }
          const y0 = edge(s.x, 0), long = (big ? 44 : 23) * clamp((q.y - top) / Math.max(1, s.y - top)) + q.pop * 8 * k;
          if (long > 4) solid(g, s.x, y0 - 6 * k, Math.min(gy + 4, y0 + long), w, color, 2);
        }
        g.fillStyle = mix(big ? ink(5, v) : ink(6, v), "#ffffff", big ? fl * 0.12 : 0); g.fill(cloud(0, A.t * 1.5));
        g.fillStyle = ink(6, v); if (!big) { g.fillRect(0, gy, W, h - gy); return; }
        g.fill(K.here); house(g, c.homeX, K.floor(c.homeX) + 1, 0.86, ink(6, v), "#ffcb2e", 0);
      },
    };
  }

  /* ---- Line: thin strokes in the colors of the theme ---- */
  {
    const tone = (T, km) => byDistance(km, T.hot, T.mid, T.far), clouds = LAYERS.map((_, k) => bumps(k + 14, [11, 17, 28, 50, 92][k], [18, 28, 46, 84, 140][k])), front = bumps(51, 34, 70);
    const home2 = (g, x, y, s, T) => { const p = new Path2D(`M${x - 12 * s} ${y}V${y - 13 * s}H${x - 15 * s}L${x} ${y - 25 * s}L${x + 15 * s} ${y - 13 * s}H${x + 12 * s}V${y}`); g.fillStyle = T.bg; g.fill(p); g.fillStyle = T.win; g.fillRect(x - 6.5 * s, y - 10 * s, 5 * s, 5 * s); g.fillRect(x + 1.5 * s, y - 10 * s, 5 * s, 5 * s); g.strokeStyle = T.ink; g.lineWidth = 1.7; g.lineJoin = "round"; g.lineCap = "round"; g.stroke(p); };
    const ring = (g, x, y, a, b, c, w) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, TAU); g.stroke(); };
    LOOKS.line = {
      ground: () => "", edge: "var(--divider-color)",
      top(g, v, A, K) {
        const T = v.theme, st = A.cover, calm = 1 - ease(st * 1.6); g.fillStyle = T.bg; g.fillRect(0, -UP, W, SCENE + UP);
        if (calm > 0.02) {
          g.save(); g.globalAlpha = calm;
          if (v.sun !== null) { const s = v.sunAt; ring(g, s.x, s.y, 11, 11, T.mid, 1.8); for (let i = 0; i < 12; i++) { const a = (i * TAU) / 12; poly(g, [[s.x + Math.cos(a) * 16, s.y + Math.sin(a) * 16], [s.x + Math.cos(a) * 20.5, s.y + Math.sin(a) * 20.5]], T.mid, 1.6); } }
          else for (let i = 0; i < W / 40; i++) { const x = ((i + 0.2 + 0.6 * hash(i + 2)) * W) / Math.floor(W / 40 + 1), y = 104 + hash(i + 3) * 66, r = hash(i + 7) > 0.6 ? 3.4 : 2.2, c = mix(T.bg, T.ink, 0.45 + 0.3 * hash(i + 9)); poly(g, [[x - r, y], [x + r, y]], c, 1.3); poly(g, [[x, y - r], [x, y + r]], c, 1.3); }
          g.restore();
        }
        const strikes = (k) => {
          for (const s of v.marks) {
            if (s.layer !== k) continue;
            const x = s.x, y1 = onGround(s.km), p = K.bolt(s), keep = clamp(1 - s.age / 60), color = tone(T, s.km), wide = clamp(8 / s.km + 0.8, 1.1, 2.4), hold = A.hold(s), dot = 1.3 + wide * 0.7 + Math.min(1.2, (s.n - 1) * 0.15);
            const there = A.struck(s);
            if (there && hold < 0.98) stem(g, x, y1, stemOf(s.km), color, keep * 0.75 * (1 - hold), 1.3);
            g.save(); g.translate(x, 0);
            const strike = (a, q) => { if (a <= 0.02) return; g.save(); g.globalAlpha = clamp(a); poly(g, part(p, q / 0.12), color, wide * (1 + a * 0.35)); if (q > 0.1 && p.length > 5) poly(g, twig(p), color, wide * 0.7); g.restore(); };
            if (hold > 0.02) strike(hold > 0.4 ? 1 : hold / 0.4, 9);
            for (const f of A.flashes(s)) { g.save(); g.translate(f.dx, 0); strike(f.a, f.q); if (f.q > 0.12) { g.globalAlpha = clamp(f.a); ring(g, 0, y1, 5 + (1 - f.a) * 16, 2 + (1 - f.a) * 5, color, 1.2); } g.restore(); }
            if (there) { g.globalAlpha = clamp(0.3 + keep * 0.9); disc(g, 0, y1, dot + 0.8, T.bg); disc(g, 0, y1, dot, color); }
            g.restore();
          }
        };
        LAYERS.forEach((km, k) => {
          const c = mix(T.soft, T.ink, [0, 0.12, 0.3, 0.6, 1][k]), y = row(k, st), w = [0.9, 1, 1.2, 1.5, 1.8][k];
          if (st > 0.01 && y > -40) { const b = belly(clouds[k], y, 0.2, A.t * [0.4, 0.7, 1.2, 2, 3][k] + k * 70); g.strokeStyle = c; g.lineWidth = w * 2; g.stroke(b); g.fillStyle = mix(T.bg, T.soft, [0.1, 0.16, 0.22, 0.3, 0.42][k] * (T.dark ? 0.7 : 1)); g.fill(b); }
          g.fillStyle = T.bg; g.fill(K.hills[k]); g.strokeStyle = c; g.lineWidth = w; g.stroke(K.hills[k]);
          strikes(k);
        });
        g.fillStyle = T.bg; g.fill(K.home); g.strokeStyle = T.ink; g.lineWidth = 1.8; g.stroke(K.home); strikes(5); home2(g, W - 34, home(W - 34), 0.95, T);
      },
      low(g, v, A, K) {
        const c = v.chart, T = v.theme, { top, gy, h, big } = c; g.fillStyle = T.bg; g.fillRect(0, -UP, W, h + UP);
        for (const q of c.lines) poly(g, [[0, q.y], [W, q.y]], q.km === CLOSE ? T.hot : T.soft, 1, q.km === CLOSE ? [4, 4] : []);
        if (!big) poly(g, [[0, top], [W, top]], T.soft, 1.2);
        for (const s of c.slots) {
          const q = A.slot(s), color = tone(T, s.km), r = 2 + Math.min(big ? 3 : 1.4, s.n * (c.year ? 0.03 : 0.8)) * (big ? 1 : 0.7);
          if (q.y < top + 2) continue;
          poly(g, jag(s.x, top - (big ? 2 : 0), q.y, c.wave, big ? 22 : 15), color, 1.6 + q.pop); disc(g, s.x, q.y, r + 1.6, T.bg); disc(g, s.x, q.y, r, color);
          if (q.pop > 0.06) { g.save(); g.globalAlpha = q.pop; ring(g, s.x, q.y, r + 3 + (1 - q.pop) * 11, r + 3 + (1 - q.pop) * 11, color, 1.4); g.restore(); }
        }
        if (!big) { if (!c.year) poly(g, [[c.nowX, top + 2], [c.nowX, gy]], T.soft, 1); return; }
        const b = belly(front, top - 6, 0.2, A.t * 1.6); g.strokeStyle = T.ink; g.lineWidth = 3.6; g.stroke(b); g.fillStyle = mix(T.bg, T.soft, T.dark ? 0.3 : 0.42); g.fill(b);
        poly(g, [[0, gy], [W, gy]], T.ink, 1.8); home2(g, c.homeX, gy, 0.86, T);
      },
    };
  }

  /* ---- Stripes: no clouds and no hills, every stripe is 5 km ---- */
  {
    const RAMP = ["#ffd6a3", "#f7a884", "#de8390", "#b76ca0", "#8a5fae", "#6352a8", "#453f92", "#2e3177", "#1e2460"], ink = (i, v) => mix(RAMP[i], "#0a0f33", ease((v.light - 60) / 60) * 0.5), tone = (km) => byDistance(km, "#ff6448", "#ffc13d", "#ffffff"), base = (v) => mix(ink(8, v), "#070a26", 0.45), EDGES = [45, 40, 35, 30, 25, 20, 15, 10, 5];
    LOOKS.stripes = {
      ground: base, edge: "rgba(255,255,255,.14)",
      top(g, v, A) {
        const st = A.cover, calm = 1 - ease(st * 1.2), hit = EDGES.map(() => 0);
        for (const s of v.marks) for (const f of A.flashes(s)) { const i = clamp(Math.floor((45 - s.km) / 5), 0, 8); hit[i] = Math.max(hit[i], f.sky); }
        const rows = EDGES.map((km, i) => { const c = ink(i, v), bright = i > 4 ? "#bdb6ff" : "#fff3d8"; return { up: mix(mix(c, bright, hit[i] * (i > 6 ? 0.4 : 0.6)), ink(Math.max(0, i - 2), v), calm * (i > 5 ? 0.45 : 0.75)), down: mix(mix(c, "#070a26", 0.34), bright, hit[i] * (i > 6 ? 0.4 : 0.6)), y: inClouds(km), z: onGround(km) }; });
        g.fillStyle = ink(0, v); g.fillRect(0, -UP, W, SCENE + UP);
        for (const r of rows) { g.fillStyle = r.up; g.fillRect(0, -UP, W, r.y + UP); }
        if (calm > 0.02) { stars(g, Math.round(W / 9), ease((v.light - 75) / 30) * calm, inClouds(20)); if (v.sun !== null) disc(g, v.sunAt.x, v.sunAt.y, 15, rgba("#fff3dc", calm)); }
        for (const r of rows) { g.fillStyle = r.down; g.fillRect(0, r.z, W, SCENE - r.z); }
        for (const s of [...v.marks].sort((a, b) => b.km - a.km)) {
          if (s.layer < 0) continue;
          const x = s.x, y0 = fromCloud(s.km), y1 = onGround(s.km), w = clamp(34 / s.km + 3, 4.2, 11), hold = A.hold(s), keep = clamp(1 - s.age / 60) ** 1.1, r = (2 + w * 0.26 + Math.min(1.2, (s.n - 1) * 0.15)) * 1.25;
          const strike = (a, q) => { if (a <= 0.02) return; const grow = ease(q / 0.14); g.save(); g.globalAlpha = clamp(a); if (grow < 1) { g.beginPath(); g.rect(-W, 0, W * 3, lerp(y0, y1 + 2, grow)); g.clip(); } solid(g, 0, y0, y1 + 1, w, s.km > 30 && v.light < 70 ? "#5a3a96" : "#ffffff", clamp(Math.round((y1 - y0) / 32), 2, 5)); g.restore(); }, there = A.struck(s);
          if (there) { g.fillStyle = rgba("#ffffff", 0.42 * keep * (1 - clamp(hold))); g.fillRect(x - 0.9, y1 - stemOf(s.km), 1.8, stemOf(s.km)); }
          g.save(); g.translate(x, 0); if (hold > 0.02) strike(hold > 0.4 ? 1 : hold / 0.4, 9); for (const f of A.flashes(s)) { g.save(); g.translate(f.dx, 0); strike(f.a > 0.3 ? 1 : f.a / 0.3, f.q); g.restore(); }
          if (there) { g.fillStyle = rgba(tone(s.km), 0.25 + keep * 0.9); g.beginPath(); g.moveTo(0, y1 - r); g.lineTo(r, y1); g.lineTo(0, y1 + r); g.lineTo(-r, y1); g.fill(); }
          g.restore();
        }
        house(g, W - 34, SCENE - 34, 0.92, "#ffffff", "#ff8a5c", 0);
      },
      low(g, v, A) {
        const c = v.chart, { top, gy, h, big } = c, n = big ? 8 : 4, step = (gy - top) / n, km = 40 / n, hit = Array(n).fill(0);
        for (const s of v.marks) for (const f of A.flashes(s)) for (let i = 0; i < clamp(Math.ceil((40 - s.km) / km), 1, n); i++) hit[i] = Math.max(hit[i], f.sky);
        g.fillStyle = base(v); g.fillRect(0, -UP, W, h + UP);
        for (let i = 0; i < n; i++) { g.fillStyle = mix(mix(ink(7, v), ink(5, v), 0.1 + (i / n) * 0.44), "#ffffff", hit[i] * 0.16); g.fillRect(0, top + i * step + 0.75, W, step - 1.5); }
        const y20 = top + (gy - top) * 0.5, y10 = top + (gy - top) * 0.75;
        for (const s of c.slots) {
          const q = A.slot(s), y1 = q.y; if (y1 < top + 2) continue;
          const z = (y) => clamp((y - top) / (y1 - top)), lit = (color) => mix(color, "#ffffff", q.pop), fill = g.createLinearGradient(0, top, 0, y1);
          for (const [a, color] of [[0, "#c5bdff"], [z(y20), "#8f82f2"], [z(y20) + 1e-4, "#ffc13d"], [z(y10), "#ffc13d"], [z(y10) + 1e-4, "#ff6448"], [1, "#ff6448"]]) if (a <= 1) fill.addColorStop(a, lit(color));
          solid(g, s.x, top, y1, Math.min(c.pitch * 0.62, 5 + Math.min(4, s.n * (c.year ? 0.05 : 1.1))) * (big ? 1 : 0.85) + q.pop * 2, fill, big ? 0 : clamp(Math.round((y1 - top) / 20), 1, 3));
        }
        g.fillStyle = base(v); for (let i = 0; i <= n; i++) g.fillRect(0, top + i * step - 0.9, W, 1.8); g.fillRect(0, gy, W, h);
        if (big) house(g, c.homeX, gy, 0.86, "#ffffff", "#ff8a5c", 0);
      },
    };
  }

  const CSS = `
    :host{display:block;font-family:var(--elements-font,inherit)}
    [hidden]{display:none!important}
    ha-card{overflow:hidden;color:var(--primary-text-color)}
    .bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:2px 12px;padding:8px 16px;font-size:14px;line-height:20px}
    .bar b{display:flex;align-items:center;gap:10px;font-weight:500}.bar span{font-size:13px}svg{flex:none}
    .body,.row{transition:opacity .2s}
    .body{position:relative;display:flex;flex-direction:column;color:var(--ink);--ink:#fff;--dim:rgba(255,255,255,.88)}
    .line{--ink:var(--primary-text-color);--dim:var(--secondary-text-color)}
    .hd{position:absolute;left:0;right:0;top:0;z-index:1;display:flex;justify-content:space-between;gap:12px;padding:16px 16px 0}
    .hd>div{min-width:0}.hd>div+div{text-align:right;flex:none}
    .sub{font-size:13px;line-height:19px}
    .big{font-size:26px;font-weight:500;line-height:33px;letter-spacing:-.01em;margin-top:2px;white-space:nowrap}
    .num{font-size:18px;font-weight:500;line-height:30px;margin-top:5px;white-space:nowrap}
    .scene,.chart{position:relative;overflow:hidden}.chart.whole{order:-1}
    canvas{display:block}
    .mk{position:absolute;transform:translate(-50%,-50%);font-size:12px;line-height:14px;white-space:nowrap}
    .mk.at{transform:translateY(-50%);font-size:11px}.mk.now{font-weight:500}
    .soft .scene .at{text-shadow:0 0 2px rgba(18,20,46,.85),0 0 4px rgba(18,20,46,.85)}.soft .chart .at{text-shadow:0 0 2px var(--ground),0 0 3px var(--ground),0 0 4px var(--ground),0 0 5px var(--ground)}.soft .chart:not(.whole) .at{color:#ffb3a5}
    .flat .at,.stripes .scene .at{border-radius:4px;padding:1px 6px;font-weight:500;background:rgba(16,58,76,.94)}.stripes .scene .at{background:rgba(12,14,48,.72)}
    .line .at{background:var(--paper);padding:0 4px;margin-left:-4px;color:var(--dim)}.chart .at{font-weight:500}.line .chart .mk{color:var(--dim)}.line .chart .now{color:var(--ink)}.line .chart .hot{color:var(--hot)}
    .fields{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px 8px;padding:10px 16px 12px}
    .fields div{font-size:15px;font-weight:500;line-height:20px;font-variant-numeric:tabular-nums}
    .fields span{display:block;font-size:12px;font-weight:400;line-height:16px;color:var(--dim)}
    .fields div:nth-child(3n+2){text-align:center}.fields div:nth-child(3n){text-align:right}
    .cap{display:flex;justify-content:space-between;gap:12px;padding:10px 16px 6px;border-top:1px solid var(--edge);font-size:13px;line-height:19px}
    .row{display:flex;align-items:center;gap:10px;padding:12px 16px;font-size:13px;line-height:19px}
    .row b{font-size:15px;font-weight:500;white-space:nowrap}.row span{margin-left:auto;text-align:right;color:var(--secondary-text-color)}
    .msg{padding:16px;font-size:14px;line-height:1.45}
    [data-e]{cursor:pointer}:focus-visible{outline:2px solid #8f82f2;outline-offset:2px}
  `;
  const BODY = `<ha-card><div class="bar" id="bar" hidden></div><div class="row" id="row" hidden></div><div class="body" id="body"><div class="hd" id="hd"></div><div class="scene" id="scene"><canvas id="sky"></canvas><div id="skyMarks"></div></div><div class="fields" id="fields"></div><div class="cap" id="cap"></div><div class="chart" id="chart"><canvas id="bolts"></canvas><div id="boltMarks"></div></div></div><div class="msg" id="msg" hidden></div></ha-card>`;
  const BOLT = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M7,2V13H10V22L17,10H13L17,2H7Z"/></svg>`;

  /* Any CSS color as hex. A see-through one lies on `under`. */
  function toHex(color, under) {
    if (/^#[0-9a-f]{6}$/i.test(color || "")) return color;
    const g = document.createElement("canvas").getContext("2d");
    g.fillStyle = "#010203"; g.fillStyle = color || "#010203";
    const c = String(g.fillStyle), q = (c.match(/[\d.]+/g) || []).map(Number);
    if (/^#[0-9a-f]{6}$/i.test(c)) return c === "#010203" ? under : c;
    return q.length === 4 ? mix(under, `#${q.slice(0, 3).map((v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, "0")).join("")}`, q[3]) : under;
  }

  /* The closest strike of a past day never changes, so it is worked out once for all cards on the page */
  const CLOSEST = new Map();

  /* Strikes in the landscape: one mark per minute and distance */
  function marksOf(strikes, now) {
    const by = new Map();
    for (const s of strikes) {
      if (s.km === null || now - s.t > 64 * MIN) continue;
      const id = `${Math.floor(s.t / MIN)} ${n1(s.km)}`, m = by.get(id) || { id, t: s.t, km: Math.max(1, s.km), n: 0, fresh: 0, flashes: 0, seed: Math.floor(s.t / 1000) % 99991 };
      m.n += s.n;
      if (s.live && now - s.t < 2 * MIN) { m.fresh = s.live; m.flashes = s.n; }
      by.set(id, m);
    }
    return [...by.values()];
  }

  /* The chart: one bolt per slot of time, as long as the closest strike in it. Minutes during a storm, days when it is quiet. */
  function slotsOf(list, { from, now, size, X, Y, origin = 0 }) {
    const by = new Map();
    for (const s of list) {
      if (s.t < from || !(s.n > 0)) continue;
      const k = Math.floor((s.t - origin) / size), b = by.get(k) || { id: k, x: X(Math.min(now, origin + (k + 0.5) * size)), km: null, n: 0, fresh: 0 };
      b.n += s.n; if (s.km !== null) b.km = b.km === null ? s.km : Math.min(b.km, s.km);
      if (s.live && now - s.t < 2 * MIN) b.fresh = s.live;
      by.set(k, b);
    }
    return [...by.values()].map((b) => ({ ...b, y: Y(b.km === null ? 34 : b.km) }));
  }

  /* ------------------------------------------------------------------ */
  /* The card                                                            */
  /* ------------------------------------------------------------------ */
  class MaiHaLightningCard extends HTMLElement {
    constructor() {
      super();
      const root = this.attachShadow({ mode: "open" });
      root.innerHTML = `<style>${CSS}</style>${BODY}`;
      this._$ = Object.fromEntries(["bar", "row", "body", "hd", "scene", "sky", "skyMarks", "fields", "cap", "chart", "bolts", "boltMarks", "msg"].map((k) => [k, root.getElementById(k)]));
      this._$.card = root.querySelector("ha-card");
      this._width = 0; this._seen = true; this._air = new Air(); this._serial = 0; this._answered = false; this._since = Date.now();
      /* Home Assistant keeps the card alive while it hides itself */
      this.connectedWhileHidden = true;
      this.forget();
      const open = (e) => { const n = e.composedPath().find((q) => q.dataset && q.dataset.e); if (n) this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: n.dataset.e } })); };
      root.addEventListener("click", open);
      root.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(e); } });
    }

    /* ---- Home Assistant card API ---- */
    setConfig(config) {
      if (!config) throw new Error("Invalid configuration");
      const check = (key, value, list) => { if (value !== undefined && value !== null && value !== "" && !list.includes(value)) throw new Error(`${key}: "${value}" is not valid. Use one of: ${list.join(", ")}`); };
      for (const key of Object.keys(OPTIONS)) check(key, config[key], OPTIONS[key]);
      for (const key of ["fields", "quiet_fields"]) [].concat(config[key] || []).forEach((f) => check(key, f, FIELDS));
      const clean = Object.fromEntries(Object.entries(config).filter(([, v]) => v !== undefined && v !== null && v !== "")), old = this._config;
      /* No title setting means the location name, an empty one means no title */
      this._config = { ...DEFAULTS, ...clean, name: config.name === null ? "" : config.name, texts: config.texts || {} };
      if (!old || ["look", "layout"].some((k) => old[k] !== this._config[k])) { this._air.clear(); this._kitKey = ""; }
      if (!old || ENTITIES.some((k) => old[k] !== this._config[k])) this.forget();
      this._update();
    }

    set hass(hass) {
      const old = this._hass, c = this._config || {};
      this._hass = hass;
      this._listen();
      if (!old || old.language !== hass.language || old.config !== hass.config || old.locale !== hass.locale || old.themes !== hass.themes || ENTITIES.some((k) => c[k] && old.states[c[k]] !== hass.states[c[k]])) this._update();
    }

    getCardSize() { const c = this._config || DEFAULTS; return { both: 10, horizon: 7, bolts: 7 }[c.layout]; }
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
      this._late = setTimeout(() => this._update(), 1600);
      this._update();
    }
    disconnectedCallback() {
      if (this._ro) this._ro.disconnect();
      if (this._io) this._io.disconnect();
      clearInterval(this._timer); clearTimeout(this._late); cancelAnimationFrame(this._raf);
      this._raf = 0;
    }

    /* ---- Data ---- */
    /* previewNow lets a demo page fix the clock, forget() drops what was loaded. Home Assistant uses neither. */
    get _now() { return this.previewNow || Date.now(); }
    forget() { this._past = []; this._live = []; this._end = 0; this._loaded = false; this._days = []; this._first = null; this._count = null; this._key = this._yearKey = ""; }
    get _tz() { return (this._hass.config || {}).time_zone || Intl.DateTimeFormat().resolvedOptions().timeZone; }
    _state(key) { const id = this._config && this._config[key]; return (id && this._hass && this._hass.states[id]) || null; }
    _value(key) { const s = this._state(key), v = s ? parseFloat(s.state) : NaN; return Number.isNaN(v) ? null : key === "distance_entity" ? toKm(v, (s.attributes || {}).unit_of_measurement) : v; }
    get _strikes() { return this._live.length ? [...this._past, ...this._live] : this._past; }

    /* Strikes that arrive while the card is open. The distance can follow a moment after the counter. */
    _listen() {
      const s = this._state("strikes_entity"), v = this._value("strikes_entity"), when = (q) => Date.parse(q.last_updated || q.last_changed || "") || this._now;
      if (v !== null) {
        const n = rise(this._count, v);
        /* Only what somebody can see flashes. Otherwise all the strikes in between would flash together later. */
        if (n > 0) this._live.push({ t: when(s), n, km: this._value("distance_entity"), live: this._seen && !document.hidden ? ++this._serial : 0 });
        this._count = v;
      }
      const last = this._live[this._live.length - 1], d = this._state("distance_entity");
      if (last && d && Math.abs(when(d) - last.t) < 3e3) last.km = this._value("distance_entity");
    }

    async _load() {
      const c = this._config, h = this._hass, now = this._now, tz = this._tz, a = c.strikes_entity, b = c.distance_entity, unit = ((this._state("distance_entity") || {}).attributes || {}).unit_of_measurement;
      if (!h.callWS || !a || !b) return;
      const iso = (t) => new Date(t).toISOString(), ask = (q) => Promise.resolve(h.callWS(q)).catch((err) => { console.warn(`${TAG}: no history available`, err); return null; });
      const statistics = (period, from, to) => ask({ type: "recorder/statistics_during_period", statistic_ids: [a, b], period, start_time: iso(from), end_time: iso(to), types: ["change", "min", "max"], units: { distance: "km" } });
      const rows = (r) => { const by = new Map(); for (const [id, set] of [[a, (o, q) => (o.n = Math.max(0, Math.round(q.change || 0)))], [b, (o, q) => { o.min = q.min ?? null; o.max = q.max ?? null; }]]) for (const q of (r && r[id]) || []) { const t = +q.start, o = by.get(t) || { t, n: 0, min: null, max: null }; set(o, q); by.set(t, o); } return [...by.values()].sort((x, y) => x.t - y.t); };

      /* The last 25 hours, strike by strike */
      const key = [a, b, Math.floor(now / ((this._strikes.length ? 5 : 30) * MIN))].join();
      if (key !== this._key) {
        this._key = key;
        ask({ type: "history/history_during_period", entity_ids: [a, b], start_time: iso(now - 25 * HOUR), end_time: iso(now), minimal_response: true, no_attributes: true, significant_changes_only: false }).then((r) => {
          this._answered = true;
          if (!r || !r[a] || key !== this._key) return this._update();
          const list = (id, f) => (r[id] || []).map((q) => { const v = parseFloat(q.s); return { t: Math.round((q.lu || q.lc) * 1000), v: Number.isNaN(v) ? null : f(v) }; }).filter((q) => q.t).sort((x, y) => x.t - y.t);
          const count = list(a, (v) => v);
          this._past = toStrikes(count, list(b, (v) => toKm(v, unit)));
          this._end = count.length ? count[count.length - 1].t : 0;
          /* Strikes that came in after the last line of the history stay. The others are in it, but the card saw their distance first. */
          for (const s of this._live) { const same = this._past.find((q) => Math.abs(q.t - s.t) < 50); if (same) { same.live = s.live; if (s.km !== null) same.km = s.km; } }
          this._live = this._live.filter((s) => s.t > this._end + 1);
          this._loaded = true;
          this._update();
        });
      }

      /* A year, day by day. Only on days when the distance is in doubt it looks at the hours. */
      const yearKey = [a, b, Math.floor(now / HOUR)].join();
      if (yearKey === this._yearKey) return;
      this._yearKey = yearKey;
      const list = rows(await statistics("day", dayStart(now, tz, -365), now));
      if (yearKey !== this._yearKey || !list.length) return;
      this._first = list[0].t;
      const midnight = dayStart(now, tz), stormy = list.map((d, i) => ({ d, before: list[i - 1] })).filter(({ d }) => d.n > 0 && d.t < midnight);
      this._days = stormy.map(({ d }) => ({ t: d.t, n: d.n, km: d.min }));
      this._update();
      await Promise.all(stormy.map(async ({ d, before }, i) => {
        if (d.min === null || (before && !(before.n > 0) && before.max !== null && d.min < before.max - 0.05)) return;
        const id = `${b} ${d.t}`;
        if (!CLOSEST.has(id)) CLOSEST.set(id, statistics("hour", d.t - HOUR, dayStart(d.t + 12 * HOUR, tz, 1)).then((r) => closestOf(rows(r).map((q) => (q.t < d.t ? { ...q, n: 0 } : q)))));
        const km = await CLOSEST.get(id);
        if (km !== null && this._days[i] && this._days[i].t === d.t) this._days[i] = { ...this._days[i], km };
      }));
      this._update();
    }

    /* ---- Words and numbers ---- */
    _lang() { const c = this._config.language, l = c && c !== "auto" ? c : this._hass.language || "en"; return l.startsWith("it") ? "it" : "en"; }
    /* English (GB) keeps its own way of writing, unless the card speaks another language */
    _locale() { const l = (this._hass.locale || {}).language || this._hass.language || ""; return l.startsWith(this._lang()) ? l : this._lang(); }
    /* 12 or 24 hours, chosen like Home Assistant does. On automatic, a card in Italian keeps 24. */
    _ampm() {
      const h = this._hass.locale || {}, f = h.time_format;
      if (f === "12" || f === "24") return f === "12";
      return twelve(f === "system" ? undefined : h.language || this._hass.language || "en") && twelve(this._locale());
    }
    _raw(k) { return this._config.texts[k] || TEXTS[this._lang()][k]; }
    _tr(k, vars = {}) { return this._raw(k).replace(/\{(\w+)\}/g, (a, v) => (v in vars ? vars[v] : a)); }
    _number(v) {
      const f = (this._hass.locale || {}).number_format, loc = { comma_decimal: "en-US", decimal_comma: "de", space_comma: "fr", quote_decimal: "de-CH" }[f] || this._locale();
      return new Intl.NumberFormat(loc, { maximumFractionDigits: 0, useGrouping: f === "none" ? false : "always" }).format(v);
    }
    _miles() {
      const u = this._config.units, s = this._state("distance_entity");
      return u === "mi" || (u !== "km" && (s ? String((s.attributes || {}).unit_of_measurement || "").toLowerCase() === "mi" : ((this._hass.config || {}).unit_system || {}).length === "mi"));
    }
    _distance(km, unit) { return km === null || km === undefined ? "-" : `${this._number(this._miles() ? km / 1.609344 : km)}\u00a0${unit || (this._miles() ? "mi" : "km")}`; }
    /* Rounded to 5, because it is an estimate */
    _speed(v) { return v === null ? "-" : this._distance((Math.round((this._miles() ? v / 1.609344 : v) / 5) * 5 || 5) * (this._miles() ? 1.609344 : 1), this._miles() ? "mph" : "km/h"); }
    _count30(n) { return this._tr(n === 1 ? "strikes_one" : "strikes_many", { n: this._number(n) }).replace(" ", "\u00a0"); }
    /* "16:30" or "4:30 PM". On the axis "4 PM" is enough. */
    _time(ms, tz, axis) { const ap = this._ampm(); return new Intl.DateTimeFormat(this._locale(), { hour: ap ? "numeric" : "2-digit", ...(ap && axis ? {} : { minute: "2-digit" }), hourCycle: ap ? "h12" : "h23", timeZone: tz }).format(ms); }
    _day(ms, tz, o = { month: "short", day: "numeric" }) { return new Intl.DateTimeFormat(this._locale(), { ...o, timeZone: tz }).format(ms); }
    _daysLong(n) { return new Intl.NumberFormat(this._lang(), { style: "unit", unit: "day", unitDisplay: "long" }).format(n); }

    /* ---- Building the card ---- */
    _update() {
      if (!this._config || !this._hass || !this.isConnected) return;
      const c = this._config, $ = this._$, now = this._now, tz = this._tz, none = !c.strikes_entity || !c.distance_entity;
      $.msg.hidden = !none;
      if (none) { this._hide(false); [$.bar, $.row, $.body].forEach((n) => (n.hidden = true)); this._view = null; put($.msg, esc(this._raw("no_sensor"))); return; }
      this._load();

      const midnight = dayStart(now, tz), stamp = this._state("time_entity"), time = stamp ? Date.parse(stamp.state) : NaN, off = (s) => !s || s.state === "unavailable";
      const m = read({ now, strikes: this._strikes, days: this._days, time: Number.isNaN(time) ? null : time, midnight }), offline = off(this._state("strikes_entity")) || off(this._state("distance_entity"));
      /* Without a history the counter itself knows today, because Ecowitt starts it again at midnight */
      if (!this._loaded && !m.today) m.today = this._value("strikes_entity") || 0;
      /* Nothing is said before the history has answered, or the card would open with "No lightning" in the middle of a storm */
      const wait = !this._answered && !!this._hass.callWS && Date.now() - this._since < 1500;
      $.body.style.opacity = $.row.style.opacity = wait ? 0 : 1;
      /* A quiet day can be one line, or nothing at all. While you edit the dashboard, or when the sensor is off, it stays. */
      const calm = !m.active && !m.over, small = calm && c.quiet !== "card";
      this._hide(small && c.quiet === "hidden" && !offline && !this.preview);
      if (this.hidden) { this._view = null; return; }

      const Y = this._year(m, now, tz, midnight), L = m.last, gone = L ? dayNumber(now, tz) - dayNumber(L.t, tz) : 0, sound = L && m.active ? thunder(L.km) : null;
      const vars = {
        name: this._title(), time: this._time(now, tz), last30: this._count30(m.last30), today: this._number(m.today), closest: this._distance(m.closest), distance: L ? this._distance(L.km) : "-",
        last: L && m.exact ? this._time(L.t, tz) : "-", date: L ? this._day(L.t, tz, { month: "long", day: "numeric" }) : "-", min: Math.max(1, Math.floor(m.since)), thunder: sound === null ? "-" : `${sound}\u00a0s`,
        speed: this._speed(m.speed), arrival: m.arrival ? this._time(Math.round(m.arrival / (5 * MIN)) * 5 * MIN, tz) : "-", wait: Math.max(1, Math.ceil(m.wait)), days: this._number(Y.days), period: this._raw(`period_${Y.span}`),
      };
      const title = offline ? "offline" : titleOf(m), titleText = this._tr(title, vars), fields = (calm ? c.quiet_fields : c.fields) || [];
      const detail = offline ? "detail_offline" : m.active ? (L.km === null || !fields.includes("last30") ? "detail_count" : sound === null ? "detail_far" : "detail_thunder") : !L ? "detail_none" : m.exact && (gone === 0 || m.over) ? "detail_last_today" : "detail_last", detailText = this._tr(detail, vars);
      let num = "", of = "";
      if (m.active && L.km !== null) { num = vars.distance; of = this._tr(m.since < 1 ? "now_just" : "now_ago", vars); }
      else if (m.over && m.storm) { num = this._count30(m.storm.n); of = this._tr("now_storm", vars); }
      else if (L && gone > 0) { num = this._daysLong(gone); of = this._tr("now_quiet", vars); }
      else if (L && m.today) { num = this._count30(m.today); of = this._tr("now_today", vars); }

      const bar = offline ? null : stormBar(c, m);
      $.bar.hidden = !bar;
      if (bar) {
        $.bar.style.background = bar.bg; $.bar.style.color = bar.ink;
        const side = bar.key === "close" ? "alert_wait" : bar.key === "clear" ? "alert_clear_msg" : m.arrival ? "alert_arrival" : "";
        put($.bar, `<b>${BOLT}${esc(this._tr(`alert_${bar.key}`, vars))}</b>${side ? `<span>${esc(this._tr(side, vars))}</span>` : ""}`);
      }

      const tap = (id) => (id ? ` data-e="${esc(id)}" role="button" tabindex="0"` : ""), head = this._title();
      $.row.hidden = !small; $.body.hidden = small;
      if (small) {
        this._view = null;
        put($.row, `${BOLT}<b${tap(c.strikes_entity)}>${esc(titleText)}</b><span>${esc(!offline && L && gone > 0 ? this._tr("line_quiet", { ...vars, days: this._daysLong(gone) }) : detailText)}</span>`);
        return;
      }
      if (!this._width) return;
      put($.hd, `<div${tap(c.strikes_entity)}>${head ? `<div class="sub">${esc(head)}</div>` : ""}<div class="big">${esc(titleText)}</div><div class="sub">${esc(detailText)}</div></div>`
        + `<div${num ? tap(c.distance_entity) : ""}>${head ? `<div class="sub">${esc(vars.time)}</div>` : ""}${num ? `<div class="num">${esc(num)}</div><div class="sub">${esc(of)}</div>` : ""}</div>`);
      this._fit($.hd.querySelector(".big"));

      const shown = { ...vars, thunder: !m.active ? "-" : sound === null ? (L.km === null ? "-" : this._raw("thunder_far")) : vars.thunder, last: gone > 0 && L ? this._day(L.t, tz) : vars.last, year: this._count30(Y.n), peak_day: Y.peak ? this._day(Y.peak.t + 12 * HOUR, tz) : "-", year_closest: this._distance(Y.km) };
      $.fields.hidden = !fields.length;
      put($.fields, fields.map((k) => `<div${tap(c[ENTITY[k]] || c.strikes_entity)}><span>${esc(this._tr(`field_${k}`, vars))}</span>${esc(shown[k])}</div>`).join(""));

      const v = this._geometry(m, Y, now, tz, calm);
      $.cap.hidden = c.layout !== "both";
      if (c.layout === "both") put($.cap, calm ? `<div>${esc(vars.period)}</div><div>${esc(this._tr("chart_days", vars))}</div>` : `<div>${esc(v.chart.hours === 1.5 ? this._raw("chart_90") : this._tr("chart_hours", { hours: v.chart.hours }))}</div><div>${m.speed !== null ? esc(this._tr(m.trend > 0 ? "drift_in" : "drift_out", vars)) : ""}</div>`);
      for (const [node, words] of [[$.sky, [titleText, detailText, num && `${num} ${of}`]], [$.bolts, [calm ? `${vars.period}, ${this._tr("chart_days", vars)}` : titleText]]]) { node.setAttribute("role", "img"); node.setAttribute("aria-label", words.filter(Boolean).join(", ")); }
      this._view = v;
      this._paint(0);
      this._run();
    }

    /* The location name when nobody chose a title. An empty title takes its whole line away, time included. */
    _title() {
      const c = this._config;
      return c.show_header ? String((c.name === undefined ? (this._hass.config || {}).location_name : c.name) || "").trim() : "";
    }

    /* Hiding, the way Home Assistant's own cards do it */
    _hide(on) {
      if (!!this.hidden === on) return;
      this.style.display = on ? "none" : ""; this.toggleAttribute("hidden", on);
      this.dispatchEvent(new CustomEvent("card-visibility-changed", { bubbles: true, composed: true, detail: { value: !on } }));
    }

    /* Long titles on narrow cards get smaller letters, and two lines only when nothing else helps */
    _fit(big) {
      big.style.cssText = "";
      const k = big.clientWidth / (big.scrollWidth || 1);
      if (k < 1) big.style.fontSize = `${Math.max(19, Math.floor(26 * k * 2) / 2)}px`;
      if (big.scrollWidth > big.clientWidth + 1) big.style.cssText += ";white-space:normal;line-height:24px";
    }

    /* The last months: 30 days, 90 or a year, whatever the station has already seen */
    _year(m, now, tz, midnight) {
      const age = this._first === null ? 0 : (now - this._first) / DAY, span = age <= 31 ? 30 : age <= 92 ? 90 : 365, from = dayStart(now, tz, -span), today = m.today > 0 && (this._loaded || m.exact) ? [{ t: midnight, n: m.today, km: m.closest }] : [];
      const list = [...this._days.filter((d) => d.t >= from && d.t < midnight), ...today];
      return { span, from, list, days: list.length, n: total(list), km: nearest(list), peak: list.reduce((a, d) => (!a || d.n > a.n ? d : a), null) };
    }

    _theme() {
      const s = getComputedStyle(this._$.card), dark = !!(this._hass.themes || {}).darkMode, under = dark ? "#1c1c1c" : "#ffffff", bg = toHex(s.backgroundColor, under), night = brightness(bg) < 0.3, ink = toHex(s.color, night ? "#e1e1e1" : "#212121");
      return { bg, ink, dark: night, soft: mix(bg, ink, 0.25), far: night ? "#a79eff" : "#7468ee", mid: night ? "#ffb938" : "#d98a00", hot: night ? "#ff6a52" : "#e4412b", win: "#ffc53d" };
    }

    /* Everything the drawing needs, worked out once per update */
    _geometry(m, Y, now, tz, calm) {
      const c = this._config, $ = this._$, w = $.body.clientWidth || this._width - 2, where = this._hass.config || {}, height = where.latitude === undefined ? 40 : sunHeight(now, where.latitude, where.longitude), light = LIGHTS[c.light] ?? lightOf(height);
      W = w;
      /* On clear days the sun stands as high as it really is, squeezed below the title */
      const up = c.light === "day" ? 40 : c.light === "sunset" ? 2 : c.light === "night" ? -20 : height, r = Math.min(1, w / 400), v = { w, light, m, top: c.layout !== "bolts", sun: up > -1 ? up : null, sunAt: { x: w / 2, y: HY - 6 - 48 * clamp(up / 45), r }, cover: m.exact ? 1 - ease((m.since - 25) / 25) : 0, marks: marksOf(this._strikes, now), theme: this._theme(), chart: null, up: clamp(($.hd.offsetHeight || 89) - 89, -19, 80) };
      for (const s of v.marks) s.age = Math.max(0, now - s.t) / MIN;
      v.newest = v.marks.reduce((a, s) => (!a || s.t >= a.t ? s : a), null);

      let room = v.up;
      const label = (text, x, y, cls = "") => `<div class="mk ${cls}" style="left:${n1(x)}px;top:${n1(y + room)}px">${esc(text)}</div>`, distance = (km, x, y, hot) => label(this._distance(km), x, y, hot ? "at hot" : "at");
      $.scene.hidden = !v.top;
      if (v.top) put($.skyMarks, calm || !v.marks.some((s) => s.age < 62) ? "" : [40, 20, 10, 5].map((km) => distance(km, 16, onGround(km))).join("") + `<div class="mk at" style="left:16px;top:${SCENE - 14 + v.up}px;font-size:12px;background:none;padding:0;margin:0;font-weight:400;text-shadow:none;color:inherit">${esc(this._raw("axis_60"))}</div>` + label(this._raw("axis_30"), hourX(30), SCENE - 14) + label(this._raw("axis_now"), nowX(), SCENE - 14, "now"));

      $.chart.hidden = c.layout === "horizon";
      if (c.layout !== "horizon") {
        const big = c.layout === "bolts", flat = c.look === "flat", stripes = c.look === "stripes", top = big ? 90 : flat ? 8 : 5, gy = big ? 252 : 76, h = big ? 294 : 104, right = w - (big ? 54 : 38), left = 16, low = flat && !big && !calm, pad = big ? (flat ? 10 : 14) : low ? 0 : 8, floor = low ? gy - 14 : gy, wide = right - left;
        const yOf = stripes ? (km) => Math.max(top + (gy - top) * 0.075, top + ((40 - Math.min(40, km)) / 40) * (gy - top)) : (km) => floor - (Math.min(40, km) / 40) ** 0.8 * (floor - top - pad);
        let from, size, list, hours = 0, origin = 0, ticks = [];
        if (calm) {
          const days = [1, 2, 3, 4, 7, 14].find((d) => (wide / Y.span) * d >= 6) || 14;
          from = Y.from; size = days * DAY; list = Y.list.map((d) => ({ ...d, t: d.t + DAY / 2 })); origin = from;
        } else {
          hours = m.active ? 1.5 : [1.5, 3, 6, 12, 24].find((q) => now - (m.storm ? m.storm.start : m.last.t) <= q * HOUR) || 24;
          from = now - hours * HOUR; size = ([1, 2, 3, 4, 5, 10, 15, 20, 30, 60].find((q) => (wide / (hours * 60)) * q >= 14) || 60) * MIN; list = this._strikes;
        }
        const X = (t) => right - ((now - t) / (now - from)) * wide, slots = slotsOf(list, { from: calm ? from : from - size, now, size, X, Y: yOf, origin }), pitch = (wide / (now - from)) * size;
        const lines = (stripes ? [] : c.look === "line" && big ? [30, 20, CLOSE] : big || flat ? [20, CLOSE] : [CLOSE]).map((km) => ({ km, y: yOf(km) }));
        room = big ? v.up : 0;
        v.chart = { big, top, gy, h, up: room, nowX: right, homeX: w - 25, slots, pitch, wave: Math.min(big ? 3.9 : 3, pitch * 0.25), lines, year: calm, hours, mode: `${calm} ${hours} ${size} ${big} ${w}` };
        /* During a storm the cloud of the flat look hangs as low as the storm is close */
        if (flat && !calm) v.chart.edge = Array.from({ length: Math.ceil((w + 24) / 4) + 1 }, (_, i) => { const x = Math.min(right, i * 4 - 10); let a = 0, b = 1e-4; for (const s of slots) { const e = Math.exp(-(((s.x - x) / 28) ** 2)); a += e * (40 - Math.min(40, s.km === null ? 34 : s.km)); b += e; } return Math.max(big ? top - 6 : top, yOf(40 - a / Math.max(b, 0.8))); });

        const axis = big ? gy + 26 : gy + 14, out = (stripes ? (big ? [30, 20, 10] : [20, 10]).map((km) => [km, yOf(km) - (big ? 7 : 6)]) : lines.map((q) => [q.km, q.y - (flat ? 0 : big ? 9 : 8)])).filter(([km]) => big || km === CLOSE).map(([km, y]) => distance(km, 16, y, km === CLOSE));
        if (calm) ticks = this._dates(Y, now, tz, X, right);
        else if (hours === 1.5) ticks = [[this._raw("axis_60"), X(now - HOUR)], [this._raw("axis_30"), X(now - 30 * MIN)]];
        else { const step = { 3: 1, 6: 2, 12: 3, 24: 6 }[hours]; for (let t = dayStart(from, tz); t < now; t += HOUR) if (t > from && parts(t, tz).hour % step === 0 && X(t) > 24 && X(t) < right - 46) ticks.push([this._time(t, tz, true), X(t)]); }
        put($.boltMarks, out.join("") + ticks.map(([s, x]) => label(s, x, axis)).join("") + (calm && Y.span === 365 ? "" : label(this._raw(calm ? "axis_today" : "axis_now"), right, axis, "now")));
        $.chart.style.height = `${h + room}px`; $.chart.className = `chart${big ? " whole" : ""}`;
      }
      $.body.className = `body ${c.look}`;
      const look = LOOKS[c.look];
      const ground = look.ground(v);
      $.body.style.background = ground; $.body.style.setProperty("--ground", ground || v.theme.bg); $.body.style.setProperty("--edge", look.edge); $.body.style.setProperty("--paper", v.theme.bg); $.body.style.setProperty("--hot", v.theme.dark ? "#ff8a73" : "#c4301b");
      return v;
    }

    /* Months under a year, dates under less */
    _dates(Y, now, tz, X, right) {
      const out = [];
      if (Y.span === 365) {
        const p = parts(Y.from, tz);
        for (let i = 0; i <= 12; i++) { const a = Math.max(Y.from, wallTime(p.year, p.month + i, 1, 0, tz)), b = Math.min(now, wallTime(p.year, p.month + i + 1, 1, 0, tz)); if (b - a > 14 * DAY) out.push([this._day((a + b) / 2, tz, { month: "narrow" }), X((a + b) / 2)]); }
        return out;
      }
      const every = Y.span === 30 ? 7 : 21;
      for (let i = every; i < Y.span; i += every) { const t = dayStart(now, tz, -i) + 12 * HOUR; if (X(t) > 34 && X(t) < right - 34) out.push([this._day(t, tz), X(t)]); }
      return out;
    }

    /* ---- Drawing ---- */
    /* Shapes that stay the same as long as the card has this size */
    _kit(v) {
      const key = `${v.w} ${this._config.look} ${v.chart ? v.chart.h : 0}`;
      if (key !== this._kitKey) {
        const gy = v.chart ? v.chart.gy : 0, flat = this._config.look === "flat", floor = flat ? ridge(gy + 6, 4, 0.014, 1) : ridge(gy + 9, 4, 0.012, 5), bolts = new Map();
        this._kitKey = key;
        this._shapes = { hills: HILLS.map((f) => land(f, SCENE)), home: land(home, SCENE), floor, here: land(floor, v.chart ? v.chart.h : 0), far: land(ridge(gy + 1, 5, 0.017, 2), v.chart ? v.chart.h : 0),
          bolt: (s) => { if (bolts.size > 300) bolts.clear(); if (!bolts.has(s.id)) bolts.set(s.id, zigzag(s.seed + 11, (hash(s.seed + 60) - 0.5) * 26, fromCloud(s.km), 0, onGround(s.km))); return bolts.get(s.id); } };
      }
      return this._shapes;
    }
    _pen(canvas, w, h, up) {
      const d = clamp(window.devicePixelRatio || 1, 1, 2), a = Math.round(w * d), b = Math.round((h + up) * d);
      if (canvas.width !== a || canvas.height !== b) { canvas.width = a; canvas.height = b; canvas.style.width = `${w}px`; canvas.style.height = `${h + up}px`; }
      const g = canvas.getContext("2d");
      UP = up; g.setTransform(d, 0, 0, d, 0, up * d); g.clearRect(0, -up, w, h + up);
      return g;
    }
    _paint(dt) {
      const v = this._view, A = this._air, c = this._config, now = this._now;
      if (!v) return;
      W = v.w;
      for (const s of v.marks) { s.age = Math.max(0, now - s.t) / MIN; place(s); }
      A.step(dt, v, { still: this._stillNow(), calm: c.motion === "calm" });
      const K = this._kit(v), look = LOOKS[c.look];
      if (v.top) look.top(this._pen(this._$.sky, v.w, SCENE, v.up), v, A, K);
      /* The small chart only moves when something happens in it */
      if (v.chart && (!dt || A.busy || v.chart.big || c.look === "flat")) look.low(this._pen(this._$.bolts, v.w, v.chart.h, v.chart.up), v, A, K);
    }

    _stillNow() { return this._config.motion === "still" || (this._quiet && this._quiet.matches); }
    /* Moves only while the card is on screen and there is a storm. A calm sky stands still. */
    _run() {
      if (!this._view || !this.isConnected || this._stillNow() || this._raf || !this._seen) return;
      let last = 0;
      const step = (ts) => {
        const A = this._air;
        if (!this._view || !this._seen || !this.isConnected || this._stillNow() || (!A.busy && !(A.cover > 0.01))) { this._raf = 0; return; }
        this._raf = requestAnimationFrame(step);
        /* Clouds are slow, so they get few frames. A flash gets all of them. */
        const calm = this._config.motion === "calm", wait = A.busy ? (calm ? 40 : 14) : calm ? 125 : 48;
        if (!last) last = ts - 16;
        if (ts - last < wait) return;
        const dt = Math.min(0.15, (ts - last) / 1000);
        last = ts;
        this._paint(dt);
      };
      this._raf = requestAnimationFrame(step);
    }
  }

  /* ------------------------------------------------------------------ */
  /* Visual editor, built on Home Assistant's own form                   */
  /* ------------------------------------------------------------------ */
  function editorSchema(E, X, ready) {
    const sensor = (name, more = {}) => ({ name, selector: { entity: { filter: [{ domain: "sensor", ...more }] } } }), toggle = (name) => ({ name, selector: { boolean: {} } });
    const choice = (name) => ({ name, selector: { select: { mode: "dropdown", options: OPTIONS[name].map((value) => ({ value, label: name === "language" && value !== "auto" ? { en: "English", it: "Italiano" }[value] : E[value] })) } } });
    const many = (name) => ({ name, selector: { select: { multiple: true, mode: "dropdown", options: FIELDS.map((value) => ({ value, label: E[`f_${value}`] || X[`field_${value}`] })) } } });
    const texts = (group, icon) => ({ type: "expandable", name: "texts", title: E[`_t_${group}`], icon, schema: TEXT_GROUPS[group].map((name) => ({ name, selector: { text: {} } })) });
    return [
      { name: "name", selector: { text: {} } },
      toggle("show_header"),
      { type: "expandable", title: E._sensors, icon: "mdi:flash", expanded: !ready, schema: [sensor("strikes_entity"), sensor("distance_entity"), sensor("time_entity", { device_class: "timestamp" })] },
      { type: "expandable", title: E._look, icon: "mdi:palette", expanded: ready, schema: [{ type: "grid", name: "", schema: ["look", "layout", "light", "motion", "language", "units"].map(choice) }] },
      { type: "expandable", title: E._show, icon: "mdi:format-list-bulleted", schema: [many("fields"), choice("quiet"), many("quiet_fields")] },
      { type: "expandable", title: E._alert, icon: "mdi:alert-outline", schema: [toggle("alert"), choice("alert_from")] },
      texts("storm", "mdi:weather-lightning"), texts("values", "mdi:format-text"), texts("alert", "mdi:alert-outline"),
    ];
  }

  /* Keep the YAML short: drop empty fields and defaults. Only an empty title means something: no title. */
  function tidy(value) {
    const keep = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== "" && v !== null && v !== undefined)), config = keep({ ...value, texts: keep(value.texts || {}) });
    if (!Object.keys(config.texts).length) delete config.texts;
    if (value.name === "") config.name = "";
    for (const [k, v] of Object.entries(DEFAULTS)) if (JSON.stringify(config[k]) === JSON.stringify(v)) delete config[k];
    return config;
  }

  class MaiHaLightningCardEditor extends HTMLElement {
    setConfig(config) { this._config = config; this._render(); }
    set hass(hass) { this._hass = hass; this._render(); }
    _place() { return (this._hass.config || {}).location_name || ""; }
    _render() {
      if (!this._config || !this._hass) return;
      const lang = (this._hass.language || "en").startsWith("it") ? "it" : "en";
      if (!this._form) {
        this._form = document.createElement("ha-form");
        this._form.addEventListener("value-changed", (e) => {
          e.stopPropagation();
          /* Home Assistant sends nothing for an emptied field */
          const value = { ...e.detail.value, name: e.detail.value.name || "" };
          if (value.name === this._place()) delete value.name;
          this._config = tidy(value);
          this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
          this._render();
        });
        this.append(this._form);
        /* The sections that are open at the start stay the same for the whole visit */
        this._ready = !!(this._config.strikes_entity && this._config.distance_entity);
      }
      if (lang !== this._made) {
        const E = EDITOR[lang], X = TEXTS[lang];
        this._made = lang;
        this._form.schema = editorSchema(E, X, this._ready);
        this._form.computeLabel = (s) => E[s.name] || (X[s.name] ? s.name.replace(/_/g, " ") : s.title || s.name);
        this._form.computeHelper = (s) => (X[s.name] ? `${E._default}: ${X[s.name]}` : undefined);
      }
      this._form.hass = this._hass;
      const data = { ...DEFAULTS, ...this._config };
      this._form.data = { ...data, name: data.name === undefined ? this._place() : data.name || "", texts: data.texts || {} };
    }
  }

  /* Home Assistant 2026.6 and later: offered in the card picker when you choose a lightning sensor */
  function suggestion(hass, id) {
    const found = findSensors(hass, id);
    if (!hass.states[id] || !Object.values(found).includes(id) || !found.strikes_entity || !found.distance_entity) return null;
    return { config: { type: `custom:${TAG}`, ...found } };
  }

  MaiHaLightningCard.lib = { VERSION, TEXTS, TEXT_GROUPS, EDITOR, OPTIONS, FIELDS, ENTITIES, DEFAULTS, LOOKS, toKm, rise, toStrikes, drift, read, titleOf, thunder, stormBar, closestOf, findSensors, marksOf, slotsOf, sunHeight, lightOf, dayStart, dayNumber, parts, flicker, softly, afterglow, editorSchema, tidy, suggestion };

  if (!customElements.get(TAG)) {
    customElements.define(TAG, MaiHaLightningCard);
    customElements.define(`${TAG}-editor`, MaiHaLightningCardEditor);
    window.customCards = window.customCards || [];
    window.customCards.push({
      type: TAG, name: "mAI HA Lightning Card", preview: true,
      description: "The storm around your home, strike by strike, and whether it's coming or leaving.",
      documentationURL: "https://github.com/LeonardoGandini/ha-out-in-the-elements/blob/main/docs/lightning/README.md",
      getEntitySuggestion: suggestion,
    });
    console.info(`%c mAI HA Lightning Card %c ${VERSION} `, "background:#ffc24d;color:#1c1230", "background:#1c1230;color:#fff");
  }
}
