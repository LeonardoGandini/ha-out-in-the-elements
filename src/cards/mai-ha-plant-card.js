/*
 * Elements - Plants
 * Soil moisture of up to five plants on one shared ground, for Home Assistant.
 * No dependencies, no build step: this file is the source.
 *
 * Testing project, built with AI. See the README.
 */
{
  const TAG = "mai-ha-plant-card";
  const MAX = 5;
  const MIN = 6e4, HOUR = 36e5, DAY = 864e5;

  /* ------------------------------------------------------------------ */
  /* Texts, from translations/. Every one can be overridden in the config */
  /* ------------------------------------------------------------------ */
  const { TEXTS, EDITOR, CARD } = wordsOf("plant");
  const TEXT_GROUPS = {
    alert: ["alert_names", "alert_count", "alert_dry", "alert_urgent", "wet_names", "wet_count", "wet_message"],
    title: ["all_happy", "all_fine", "thirsty_one", "thirsty_many", "thirsty_all", "soaked_one", "soaked_many", "detail_many", "detail_wet", "detail_one", "detail_none"],
    state: ["state_withered", "state_wilting", "state_okay", "state_good", "state_thriving", "state_soaked", "state_unknown"],
    watered: ["watered_on", "watered_now", "watered_unknown"],
  };

  const OPTIONS = {
    language: LANGUAGES,
    calm_elements: Calm.LOOKS, forecast_color: Calm.HUES,
    look: ["scene", "plain"],
    ground: ["auto", "soil", "shelf"],
    percent: ["below", "above", "none"],
    states: ["5", "3", "smooth"],
    watered: ["both", "ago", "date", "weekday", "date_time", "calendar", "none"],
    motion: ["full", "still"],
  };
  const DEFAULTS = {
    language: "auto", calm_elements: "none", show_header: true, look: "scene", ground: "auto", percent: "below", states: "5", motion: "full",
    dry_below: 20, thriving_above: 60, too_wet_above: 90, watered: "both", watering_rise: 8,
    alert: true, alert_color: "level", alert_wet: true, alert_wet_color: "blue", forecast: true, forecast_days: 7, forecast_color: "none",
  };
  const FLOWER_COLORS = ["red", "orange", "yellow", "pink", "purple", "blue", "white"], POT_COLORS = ["terracotta", "cream", "white", "indigo", "sage", "yellow", "pink", "black"];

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

  /* White or near-black, whichever reads better on a hex color */
  function inkOn(color) {
    const [r, g, b] = hex(color).map((v) => v / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)), l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    return 1.05 / (l + 0.05) >= (l + 0.05) / 0.06 ? "#ffffff" : "#1c1a14";
  }
  /* Any CSS color as hex, so it can be mixed. Unknown colors become the fallback. */
  function toHexColor(color, fallback = "#cf3a3a") {
    if (Array.isArray(color)) return `#${color.map((x) => clamp(Math.round(x), 0, 255).toString(16).padStart(2, "0")).join("")}`;
    if (/^#[0-9a-f]{6}$/i.test(color)) return color;
    if (typeof document === "undefined") return fallback;
    const g = document.createElement("canvas").getContext("2d");
    g.fillStyle = "#010203"; g.fillStyle = color;
    return /^#[0-9a-f]{6}$/i.test(g.fillStyle) && g.fillStyle !== "#010203" ? g.fillStyle : fallback;
  }
  /* Flower and pot colors by name. Any CSS color works too. */
  const COLORS = { red: "#e0433f", orange: "#f0803c", yellow: "#f9b91c", pink: "#f07fae", purple: "#8b6fd6", blue: "#3373bd", white: "#ffffff", terracotta: "#cf7044", cream: "#f3ede1", indigo: "#2b4c7e", sage: "#8fae8b", black: "#33383b" };


  /* ------------------------------------------------------------------ */
  /* Plants and moisture                                                 */
  /* ------------------------------------------------------------------ */
  /* From dry to happy, with the health that is drawn */
  const HEALTH = { withered: 0, wilting: 0.27, okay: 0.54, good: 0.8, thriving: 1, soaked: 1, unknown: 0.55 };
  const limitsOf = (c, p) => { const num = (v, d) => (v === undefined || v === null || v === "" || Number.isNaN(+v) ? d : +v), dry = clamp(num(p.dry_below, +c.dry_below), 0, 99); const happy = clamp(num(p.thriving_above, +c.thriving_above), dry + 1, 100); return { dry, happy, wet: clamp(num(p.too_wet_above, +c.too_wet_above), happy, 100) }; };

  /* Half of the dry limit is urgent. Between dry and thriving there are two steps. A wet limit of 100 is never passed. */
  function stateOf(value, { dry, happy, wet = 100 }, states = "5") {
    if (value === null) return "unknown";
    if (value > wet) return "soaked";
    if (states === "3") return value < dry ? "wilting" : value < happy ? "okay" : "thriving";
    return value < dry / 2 ? "withered" : value < dry ? "wilting" : value < (dry + happy) / 2 ? "okay" : value < happy ? "good" : "thriving";
  }
  function healthOf(value, limits, states = "5") {
    if (value === null) return HEALTH.unknown;
    if (states === "3") return { wilting: 0.12, okay: 0.66, thriving: 1, soaked: 1 }[stateOf(value, limits, "3")];
    if (states !== "smooth") return HEALTH[stateOf(value, limits)];
    const { dry, happy } = limits, P = [[0, 0], [dry / 2, 0.14], [dry, 0.42], [(dry + happy) / 2, 0.68], [happy, 1], [101, 1]];
    for (let i = 1; i < P.length; i++) if (value <= P[i][0]) { const [a, b] = [P[i - 1], P[i]]; return b[0] === a[0] ? b[1] : lerp(a[1], b[1], (value - a[0]) / (b[0] - a[0])); }
    return 1;
  }

  /* How much of the too wet look: all of it, or little by little with `smooth` */
  const soakOf = (value, { wet }, states = "5") => (value === null || !(value > wet) ? 0 : states === "smooth" ? clamp((value - wet) / Math.min(6, 100 - wet)) : 1);

  /* The last watering in a list of points { t, v }, where a value holds until the next one: the moisture goes up
     by `rise` points or more within three hours. The moment is when it starts to go up. */
  function lastWatering(points, rise = 8, span = 3 * HOUR) {
    let found = null, seen = -1;
    const low = [];
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      /* `low` keeps the lowest points of the last hours, the lowest one first */
      while (low.length && points[low[0] + 1].t < p.t - span) low.shift();
      if (low.length && p.v - points[low[0]].v >= rise) {
        const k = low[0];
        /* Still going up: the same watering */
        if (found && k < seen) { found.to = Math.max(found.to, p.v); found.end = p.t; } else found = { t: points[k + 1].t, from: points[k].v, to: p.v, end: p.t };
        seen = i;
      }
      while (low.length && points[low[low.length - 1]].v >= p.v) low.pop();
      low.push(i);
    }
    return found;
  }

  /* ---- Time in the Home Assistant time zone ---- */
  const FORMATS = {};
  function parts(ms, tz) {
    const f = FORMATS[tz] || (FORMATS[tz] = new Intl.DateTimeFormat("en-US", { timeZone: tz, year: "numeric", month: "numeric", day: "numeric", hourCycle: "h23" }));
    return Object.fromEntries(f.formatToParts(ms).filter((p) => p.type !== "literal").map((p) => [p.type, +p.value]));
  }
  const dayNumber = (ms, tz) => { const p = parts(ms, tz); return Math.round(Date.UTC(p.year, p.month - 1, p.day) / DAY); };
  /* Does this language write 10 PM or 22? Asked once per language. */
  const TWELVE = new Map();
  const twelve = (lang) => {
    if (!TWELVE.has(lang)) TWELVE.set(lang, new Date(2023, 0, 1, 22).toLocaleString(lang).includes("10"));
    return TWELVE.get(lang);
  };

  /* The drawing that fits a name, in English and Italian */
  const GUESS = [
    ["pothos", /pot(h)?os\b|photos\b|scindaps|epipremn|philodendr|filodendr/], ["ivy", /\bivy\b|\bedera\b|\bhedera\b/], ["pearls", /pearls|\bperle\b|senecio/], ["hearts", /of hearts|di cuori|ceropegia/], ["spider", /spider|clorofito|chloroph|falangio/], ["tradescantia", /tradescant|wandering|\bmiseria\b/], ["petunia", /petuni|surfini/], ["fuchsia", /fuchsi|fucsi/],
    ["ponytail", /ponytail|beaucarnea|nolina|mangiafumo/], ["dracaena", /drac(a)?ena/], ["weeping", /weeping|benjamin|piangente/], ["bleeding", /bleeding|dicentra|cuor di maria/],
    ["monstera", /monstera/], ["fern", /fern\b|ferns\b|felc[ei]/], ["snake", /snake|sansev|suocera/], ["tomato", /tomato|pomodor|pepper|peperon|chil[il]/], ["cactus", /cact|succulent|grass[ae]\b|aloe/],
    ["tulip", /tulip/], ["daisy", /dais|margherit|c[h]?amom/], ["sunflower", /sunflower|girasol/], ["lavender", /lavend|lavand/], ["orchid", /orchid/], ["rose", /\bros(e|es|a|aio|ai)\b/],
    ["herb", /basil|\bmint\b|\bmenta\b|parsley|prezzemol|herb|\berb[ae]\b|oregan|thyme|\btimo\b|\bsage\b|salvia|rosemary|rosmarin|coriand/], ["bonsai", /bonsai|\btree\b|alber|olive\b|uliv|oliv[oi]\b|lemon|limon/],
  ];
  const guess = (name) => (GUESS.find(([, test]) => test.test(String(name).toLowerCase())) || ["leafy"])[0];
  /* "Basil Soil Moisture" becomes "Basil" */
  const NOISE = new Set(["soil", "moisture", "humidity", "sensor", "level", "umidità", "umidita", "terreno", "terra", "suolo", "sensore", "del", "della", "of", "the"]);
  function shortName(name) { const left = String(name).split(/[\s_]+/).filter((w) => !NOISE.has(w.toLowerCase())).join(" "); return /\p{L}{2}|\d/u.test(left) ? left : String(name); }

  /* Soil moisture sensors: by class, or by name when they measure in percent */
  function isSoil(s) {
    const a = s.attributes || {}, t = `${s.entity_id} ${a.friendly_name || ""}`.toLowerCase().replace(/[_-]/g, " ");
    if (!s.entity_id.startsWith("sensor.") || /battery|signal|batteria/.test(`${a.device_class} ${t}`)) return false;
    return a.device_class === "moisture" || (a.unit_of_measurement === "%" && /\bsoil|\bterreno|\bsuolo|soilmoisture/.test(t));
  }
  const findSensors = (hass) => Object.values((hass && hass.states) || {}).filter(isSoil).map((s) => s.entity_id);

  /* `plants` can hold sensors alone, or a list of options for each */
  function plantsOf(config) {
    const list = config.plants === undefined || config.plants === null ? [] : config.plants;
    if (!Array.isArray(list)) throw new Error("plants: use a list, one line for each plant");
    if (list.length > MAX) throw new Error(`plants: ${list.length} are too many for one card, the maximum is ${MAX}. Add another card for the others`);
    return list.map((p) => (typeof p === "string" ? { entity: p } : { ...p }));
  }

  /* Banner color: by urgency, always red, or any color */
  const ALERTS = { dry: ["#f4c430", "#3d2c00"], urgent: ["#cf3a3a", "#ffffff"] };
  function wetColors(c) { const bg = toHexColor(COLORS[c.alert_wet_color] || c.alert_wet_color || COLORS.blue, "#2f74b5"); return { bg, ink: inkOn(bg) }; }
  function alertColors(c, urgent) {
    if (!c.alert_color || c.alert_color === "level") { const [bg, ink] = ALERTS[urgent ? "urgent" : "dry"]; return { bg, ink }; }
    const bg = c.alert_color === "red" ? "#cf3a3a" : toHexColor(COLORS[c.alert_color] || c.alert_color);
    return { bg, ink: inkOn(bg) };
  }

  /* ------------------------------------------------------------------ */
  /* Drawing. Every plant is a set of stems and leaves that follow one   */
  /* number, its health: 1 stands up and blooms, 0 hangs and turns brown */
  /* A second one, `soak`, is for too much water: limp and yellow leaves */
  /* ------------------------------------------------------------------ */
  const RAD = Math.PI / 180;
  /* Angles are in degrees from straight up, to the right. `u` runs along the angle, `v` to its right. */
  const from = (x, y, a, u, v = 0) => { const s = Math.sin(a * RAD), c = Math.cos(a * RAD); return [x + u * s + v * c, y - u * c + v * s]; };
  const xy = (p) => `${n1(p[0])} ${n1(p[1])}`;
  /* A soft line through points */
  function soft(pts, start = "M") {
    let d = `${start}${xy(pts[0])}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i - 1] || pts[i], b = pts[i], c = pts[i + 1], e = pts[i + 2] || c;
      d += `C${xy([b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6])} ${xy([c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6])} ${xy(c)}`;
    }
    return d;
  }
  const ramp = (stops, k) => { let i = 1; while (i < stops.length - 1 && k > stops[i][0]) i++; const [a, b] = [stops[i - 1], stops[i]]; return mix(a[1], b[1], clamp((k - a[0]) / (b[0] - a[0]))); };

  const BROWN = "#8b6239", STRAW = "#cba441", LIME = "#a9b53f", DEEP = "#0b4038", SUN = "#d9ee82";

  /* Any angle as -180 to 180 */
  const turned = (a) => ((((a + 180) % 360) + 360) % 360) - 180;

  class Sketch {
    /* `drop` is the room under the rim of the pot, for the plants that hang */
    constructor(health, { seed = 1, color, soak = 0, drop = 60, floor = () => -2 } = {}) {
      this.drop = drop;
      const h = (this.h = clamp(health)), k = (this.soak = clamp(soak));
      this.d = Math.max(Math.pow(1 - h, 1.65), 0.44 * k); this.greens = 0; this.size = lerp(0.88, 1.03, h); this.plump = lerp(0.52, 1, Math.pow(h, 0.75)); this.bloom = clamp((h - 0.08) / 0.85) * (1 - 0.5 * k);
      this.seed = seed; this.color = color; this.floor = floor; this.out = ""; this.top = -20; this.lost = 0;
    }
    see(p, r = 0) { if (p[1] - r < this.top) this.top = p[1] - r; }
    fill(d, color, more = "") { this.out += `<path d="${d}" fill="${color}"${more}/>`; }
    line(d, color, w, more = "") { this.out += `<path d="${d}" fill="none" stroke="${color}" stroke-width="${n1(w)}" stroke-linecap="round" stroke-linejoin="round"${more}/>`; }
    dot(p, r, color) { this.out += `<circle cx="${n1(p[0])}" cy="${n1(p[1])}" r="${n1(r)}" fill="${color}"/>`; }

    /* Greens turn to lime, straw and brown. `tone` makes a leaf darker (below 0) or lighter (above 0). */
    green(base, tone = 0) {
      let c = ramp([[0, BROWN], [0.25, mix(STRAW, base, 0.1)], [0.5, mix(LIME, base, 0.42)], [0.75, mix(base, LIME, 0.14)], [1, base]], this.h);
      /* Too much water: some leaves are pale, some already yellow */
      if (this.soak) c = mix(c, hash(this.greens++ * 1.9 + this.seed) > 0.55 ? "#e3cf58" : "#a9c27a", this.soak * (0.52 + 0.3 * hash(this.greens + this.seed * 3)));
      return tone < 0 ? mix(c, this.h < 0.3 ? "#4a2f1c" : DEEP, -tone) : mix(c, this.h < 0.3 ? "#d9b77c" : SUN, tone);
    }
    /* Petals and fruits keep their color longer, then fade */
    petal(base, tone = 0) {
      const c = mix(ramp([[0, "#8a6547"], [0.25, mix(base, "#b0885a", 0.55)], [0.55, mix(base, "#d8c39a", 0.16)], [0.8, base], [1, base]], this.h), "#c9b99a", 0.42 * this.soak);
      return tone < 0 ? mix(c, "#3d1230", -tone) : mix(c, "#ffffff", tone);
    }
    /* Leaves that are gone when the plant is almost gone */
    keep(i) { const on = this.h > 0.3 || hash(i * 3.7 + this.seed) > (0.3 - this.h) * 1.25; if (!on) this.lost++; return on; }

    /* A stem as a list of points. The drier, the more its end turns to the ground. */
    stem({ x = 0, y = 0, a = 0, len, bend = 0, limp = 1, side, n = 12, lift = 0 }) {
      const end = a + bend, s = side || (a + bend * 0.5 < 0 ? -1 : 1), step = (len * this.size) / n, pts = [];
      let p = [x, y];
      for (let i = 0; i <= n; i++) {
        const q = i / n, ang = a + bend * q + (s * 168 - end) * this.d * limp * Math.pow(q, 1.25);
        pts.push([p[0], p[1], ang, q]);
        const next = from(p[0], p[1], ang, step), low = this.floor(next[0]) - lift * Math.min(1, q * 2);
        p = [next[0], Math.min(next[1], Math.max(low, y))];
      }
      this.see(pts[n]);
      pts.forEach((q) => this.see(q));
      return pts;
    }
    /* An arm that climbs over the rim and hangs. `to` is where it falls, `up` how high it rises first, `len` its part of the way to the ground.
       The drier, the shorter, and the closer to the pot. */
    vine({ x = 0, y: y0 = 0, to, side = to, up = 12, len = 0.8, i = 0, wave = 2, n = 0 }) {
      const h = this.h, s = side < 0 ? -1 : 1, k = 1 - this.d, ph = i * 2.1 + this.seed * 1.3, X = x + (to - x) * lerp(0.8, 1, k), U = up * lerp(0.3, 1, k), end = y0 + Math.max(4, len * (this.drop - y0) * lerp(0.56, 1, Math.sqrt(h))), way = [];
      for (let j = 0; j <= 14; j++) { const t = j / 14, u = 1 - t, b = (p, q, r, v) => u * u * u * p + 3 * u * u * t * q + 3 * u * t * t * r + t * t * t * v; way.push([b(x, lerp(x, X, 0.3), X, X), b(y0, y0 - U * 1.35, y0 - U * 1.3, y0 + 3)]); }
      for (let y = 6; y0 + y <= end; y += 3) way.push([X + s * 2.2 * (y / 60) + wave * Math.sin(y / 13 + ph) * clamp(y / 26), y0 + y]);
      /* On the ground it goes on sideways */
      let over = 0; for (const p of way) if (p[1] > this.drop) { over += p[1] - this.drop; p[1] = this.drop; p[0] += s * Math.min(26, over * 0.5); }
      const far = [0]; for (let j = 1; j < way.length; j++) far.push(far[j - 1] + Math.hypot(way[j][0] - way[j - 1][0], way[j][1] - way[j - 1][1]));
      const all = far[far.length - 1], N = n || Math.max(8, Math.round(all / 6)), pts = [];
      for (let j = 0, m = 0; j <= N; j++) { const f = (all * j) / N; while (m < far.length - 2 && far[m + 1] < f) m++; const q = clamp((f - far[m]) / (far[m + 1] - far[m] || 1)); pts.push([lerp(way[m][0], way[m + 1][0], q), lerp(way[m][1], way[m + 1][1], q), 0, j / N]); }
      let last = s * 40; pts.forEach((p, j) => { const a = pts[Math.max(0, j - 1)], b = pts[Math.min(N, j + 1)]; let ang = Math.atan2(b[0] - a[0], a[1] - b[1]) / RAD; while (ang - last > 180) ang -= 360; while (ang - last < -180) ang += 360; p[2] = last = ang; this.see(p); });
      return pts;
    }
    long(pts) { let l = 0; for (let j = 1; j < pts.length; j++) l += Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]); return l; }
    on(pts, q) { const i = clamp(q) * (pts.length - 1), a = Math.min(pts.length - 2, Math.floor(i)), k = i - a, A = pts[a], B = pts[a + 1]; return [lerp(A[0], B[0], k), lerp(A[1], B[1], k), lerp(A[2], B[2], k)]; }
    /* A long shape along a stem, `w(q)` wide */
    ribbon(pts, w) {
      const L = pts.map((p) => from(p[0], p[1], p[2], 0, -w(p[3]) / 2)), R = pts.map((p) => from(p[0], p[1], p[2], 0, w(p[3]) / 2)).reverse();
      return `${soft(L)}${soft(R, "L")}Z`;
    }
    /* Turns to the ground by `k`. A leaf that would go through the ground lies down on it. */
    hang(p, a, k, len) {
      const s = a < 0 ? -1 : 1;
      a += (s * 172 - a) * clamp(k);
      for (let i = 0; i < 30 && Math.abs(a) > 62; i++) { const t = from(p[0], p[1], a, len); if (t[1] <= this.floor(t[0]) + 1.5) break; a -= s * 5; }
      return a;
    }

    /* One leaf: a flat shape with a darker half */
    leaf(p, a, len, w, { c = "#2f9b57", tone = 0, rib = 0, limp = 0.78, shape = "oval", stripe, lost } = {}) {
      if (lost !== undefined && !this.keep(lost)) return;
      w *= this.plump / 2; len *= lerp(0.86, 1, this.h); a = this.hang(p, a, this.d * limp, len);
      const s = a < 0 ? -1 : 1, curl = s * (0.06 + this.d * 0.3), P = (u, v) => xy(from(p[0], p[1], a, u * len, v * w + u * u * curl * len * 0.5));
      const half = { oval: (k) => `C${P(0.1, 1.05 * k)} ${P(0.55, 1.3 * k)} ${P(1, 0)}`, round: (k) => `C${P(0.02, 1.3 * k)} ${P(0.86, 1.4 * k)} ${P(1, 0)}`, heart: (k) => `C${P(-0.2, 0.7 * k)} ${P(-0.12, 1.5 * k)} ${P(0.3, 1.1 * k)}C${P(0.6, 0.9 * k)} ${P(0.84, 0.32 * k)} ${P(1, 0)}` }[shape];
      const col = this.green(c, tone), back = `Q${P(0.5, 0)} ${P(0, 0)}`;
      this.see(from(p[0], p[1], a, len));
      this.fill(`M${P(0, 0)}${half(-s)}${back}Z`, col);
      this.fill(`M${P(0, 0)}${half(s)}${back}Z`, mix(col, this.h < 0.3 ? "#4a2f1c" : DEEP, 0.24));
      if (rib) this.line(`M${P(0, 0)}Q${P(0.5, 0)} ${P(0.86, 0)}`, stripe || mix(col, SUN, 0.45), rib);
    }
    /* Dry leaves on the ground */
    fallen(c = BROWN, wide = 30) {
      for (let i = 0; i < Math.min(4, Math.ceil(this.lost * 0.7)); i++) {
        const x = (hash(i * 5.1 + this.seed) - 0.5) * 2 * wide, s = i % 2 ? 1 : -1, y = this.floor(x) + 1.4;
        this.fill(`M${xy([x - 5.5 * s, y])}Q${xy([x - 1 * s, y - 4.6])} ${xy([x + 5.5 * s, y - 0.6])}Q${xy([x, y + 1.2])} ${xy([x - 5.5 * s, y])}Z`, mix(c, i % 2 ? "#4a2f1c" : "#d9b77c", 0.22));
      }
    }
    /* A flower seen from the front, at the end of a stem. It turns to the ground with the stem. */
    head(p, r, draw) {
      const tilt = clamp(Math.abs(p[2]) / 150), keep = this.out;
      this.out = ""; draw(r * lerp(0.72, 1, this.h));
      const inner = this.out;
      this.out = `${keep}<g transform="translate(${n1(p[0])} ${n1(p[1])}) rotate(${n1(p[2])}) scale(1 ${n1(lerp(1, 0.62, tilt) * 10) / 10})">${inner}</g>`;
      this.see(p, r);
    }
    /* A ring of petals around 0,0. Dry flowers lose some, the others close. */
    ring(n, r, w, color, { turn = 0, point = 1, gone = 0 } = {}) {
      let d = "";
      for (let i = 0; i < n; i++) {
        if (this.h < 0.45 && hash(i * 2.3 + this.seed + n) < gone * (0.45 - this.h) * 2) continue;
        const a = turn + (i * 360) / n, long = r * (this.h < 0.45 ? lerp(0.72, 1, hash(i + 5)) : 1), P = (u, v) => xy(from(0, 0, a, u * long, v * w * 0.5 * lerp(0.6, 1, this.h)));
        d += `M${P(0.12, 0)}C${P(0.3, -1)} ${P(point ? 0.78 : 1, -1.15)} ${P(1, 0)}C${P(point ? 0.78 : 1, 1.15)} ${P(0.3, 1)} ${P(0.12, 0)}Z`;
      }
      this.fill(d, color);
    }
  }

  /* Back to front, as [angle, length, bend, tone] */
  const KINDS = {
    /* ---- Plants ---- */
    leafy: {
      type: "plant",
      draw(g) {
        const c = "#2a9a5b";
        for (const [a, len, bend, tone] of [[-17, 60, -12, -0.22], [19, 55, 14, -0.22], [1, 84, 4, 0]]) {
          const pts = g.stem({ a, len, bend, limp: 0.72, side: a < 0 ? -1 : 1 }), n = Math.round(len / 11);
          g.line(soft(pts), g.green("#4b8a43", -0.15), 3);
          for (let i = 0; i < n; i++) { const q = lerp(0.24, 0.93, i / (n - 1)), p = g.on(pts, q), s = (i + (a > 0)) % 2 ? 1 : -1; g.leaf(p, p[2] * 0.5 + s * lerp(74, 40, q), lerp(31, 23, q), 17, { c, tone: tone + (i % 3 === 0 ? 0.07 : 0), rib: tone ? 0 : 0.9, lost: i + len }); }
          g.leaf(pts[12], pts[12][2], 24, 13, { c, tone: tone + 0.24 * g.h, rib: tone ? 0 : 0.9 });
        }
      },
    },
    monstera: {
      type: "plant",
      draw(g) {
        const c = "#17855a", split = (p, a, size, tone, lost) => {
          if (!g.keep(lost)) return;
          const len = size * lerp(0.86, 1, g.h), w = size * 0.55 * lerp(0.6, 1, g.plump);
          a = g.hang(p, a, g.d * 0.8, len);
          const s = a < 0 ? -1 : 1, curl = s * (0.04 + g.d * 0.22), P = (u, v) => xy(from(p[0], p[1], a, u * len, v * w + u * u * curl * len));
          /* A wide heart with narrow cuts that point to its middle */
          const side = (k) => `C${P(-0.2, 0.1 * k)} ${P(-0.3, 0.86 * k)} ${P(-0.02, 1 * k)}Q${P(0.08, 1.05 * k)} ${P(0.19, 1.02 * k)}Q${P(0.1, 0.66 * k)} ${P(0.09, 0.36 * k)}Q${P(0.17, 0.72 * k)} ${P(0.3, 0.98 * k)}Q${P(0.38, 0.95 * k)} ${P(0.46, 0.87 * k)}Q${P(0.33, 0.58 * k)} ${P(0.29, 0.3 * k)}Q${P(0.41, 0.6 * k)} ${P(0.56, 0.78 * k)}Q${P(0.64, 0.7 * k)} ${P(0.7, 0.6 * k)}Q${P(0.55, 0.42 * k)} ${P(0.5, 0.24 * k)}Q${P(0.64, 0.42 * k)} ${P(0.78, 0.48 * k)}Q${P(0.94, 0.24 * k)} ${P(1, 0)}`;
          const col = g.green(c, tone), end = `Q${P(0.5, 0)} ${P(0, 0)}Z`;
          g.fill(`M${P(0, 0)}${side(-s)}${end}`, col); g.fill(`M${P(0, 0)}${side(s)}${end}`, mix(col, g.h < 0.3 ? "#4a2f1c" : DEEP, 0.24));
          g.line(`M${P(0, 0)}Q${P(0.5, 0)} ${P(0.86, 0)}`, mix(col, SUN, 0.4), 1.1);
          g.see(from(p[0], p[1], a, len));
        };
        [[-24, 58, -16, 31, -0.26, -44], [23, 60, 14, 31, -0.26, 46], [-3, 66, 5, 36, -0.06, 12], [-38, 30, -26, 29, 0.02, -72], [38, 32, 24, 30, 0.02, 74], [-12, 38, -6, 27, 0.12, -26]].forEach(([a, len, bend, size, tone, turn], i) => {
          const pts = g.stem({ a, len, bend, limp: 0.78 });
          g.line(soft(pts), g.green("#3f8f4f", -0.1), 2.4); split(pts[12], g.h > 0.5 ? turn : lerp(pts[12][2], turn, g.h * 2), size, tone, i + 2);
        });
      },
    },
    fern: {
      type: "plant",
      draw(g) {
        const c = "#46a34a";
        [[-20, 66, -62, -0.24], [19, 68, 60, -0.24], [-7, 78, -30, -0.12], [8, 76, 36, -0.12], [-38, 54, -66, 0], [38, 56, 64, 0], [-1, 78, 12, 0.05], [-54, 36, -50, 0.12], [52, 38, 52, 0.12]].forEach(([a, len, bend, tone], i) => {
          if (i > 3 && !g.keep(i * 1.9)) return;
          const pts = g.stem({ a, len, bend, limp: 0.8, n: 16 }), col = g.green(c, tone), n = 13;
          let d = "";
          for (let k = 0; k < n; k++) {
            const q = lerp(0.16, 0.97, k / (n - 1)), p = g.on(pts, q), long = 13.5 * Math.sin(Math.PI * clamp(lerp(0.2, 0.95, q))) * lerp(0.62, 1, g.h), wide = 2.5 * g.plump;
            for (const s of [-1, 1]) { const b = p[2] + s * lerp(64, 38, q), P = (u, v) => xy(from(p[0], p[1], b, u, v)); d += `M${P(0, 0)}Q${P(long * 0.45, -wide)} ${P(long, 0)}Q${P(long * 0.45, wide)} ${P(0, 0)}Z`; }
          }
          g.fill(d, col); g.line(soft(pts), mix(col, DEEP, 0.2), 1.5);
        });
      },
    },
    snake: {
      type: "plant",
      draw(g) {
        const c = "#1f8060";
        [[-7, 80, -3, 11, -0.24, -7], [8, 88, 3, 11, -0.2, 7], [0, 97, 2, 12, 0, 0], [-15, 60, -9, 11, 0.02, -12], [14, 66, 8, 11, 0.02, 12], [-5, 44, -8, 10, 0.12, -5], [9, 34, 10, 9.5, 0.14, 6]].forEach(([a, len, bend, w, tone, x], i) => {
          const pts = g.stem({ x, a, len, bend, limp: 0.56 + 0.12 * (i % 3), side: a < 0 || (!a && g.seed % 2) ? -1 : 1 }), shape = (k) => (q) => k * lerp(0.62, 1, g.plump) * w * (q < 0.55 ? lerp(0.62, 1, ease(q / 0.55)) : Math.pow(1 - ease((q - 0.55) / 0.45), 0.75)), col = g.green(c, tone);
          g.fill(g.ribbon(pts, shape(1)), g.green("#c9cf6a", tone * 0.6)); g.fill(g.ribbon(pts, shape(0.62)), col);
          let d = "";
          for (let k = 1; k < 7; k++) { const q = k / 8.2, p = g.on(pts, q), r = shape(0.5)(q) / 2; d += `M${xy(from(p[0], p[1], p[2], -1.4, -r))}Q${xy(from(p[0], p[1], p[2], 2.6, 0))} ${xy(from(p[0], p[1], p[2], -1.4, r))}`; }
          g.line(d, mix(col, SUN, 0.28), 1.5);
        });
      },
    },
    herb: {
      type: "plant",
      draw(g) {
        const c = "#3aa84c";
        [[-27, 56, -10, -0.24, -1], [26, 58, 10, -0.24, 1], [-9, 74, -4, -0.06, -1], [13, 68, 6, -0.06, 1], [-46, 34, -18, 0.04, -1], [46, 32, 18, 0.04, 1]].forEach(([a, len, bend, tone, side], i) => {
          const pts = g.stem({ a, len, bend, limp: 0.84, side }), n = Math.max(2, Math.round(len / 21));
          g.line(soft(pts), g.green("#6a9a4a", -0.1), 2.2);
          for (let k = 0; k < n; k++) { const q = lerp(0.4, 0.8, k / (n - 1)), p = g.on(pts, q); for (const s of [-1, 1]) g.leaf(p, p[2] + s * lerp(78, 60, q), lerp(20, 17, q), 14, { c, tone: tone + (k % 2 ? 0.06 : 0), rib: i > 1 ? 0.7 : 0, lost: i * 7 + k * 2 + s }); }
          const p = pts[12];
          for (const s of [-42, 42, 0]) g.leaf(p, p[2] + s, s ? 14 : 15, 10.5, { c, tone: tone + (s ? 0.1 : 0.26) * g.h, rib: i > 1 && !s ? 0.7 : 0 });
        });
      },
    },
    tomato: {
      type: "plant", color: "#e2412f",
      draw(g) {
        const c = "#3a9a4c";
        g.line("M7 0L4 -100", "#c9a36a", 2.6); g.see([4, -101]);
        const pts = g.stem({ x: -2, a: 2, len: 90, bend: 3, limp: 0.36, side: -1 });
        g.line(soft(pts), g.green("#5b9a4a"), 3.2);
        const spray = (q, s, len, tone, i) => {
          const p = g.on(pts, q), b = g.stem({ x: p[0], y: p[1], a: s * 58, len, bend: s * 22, limp: 0.85, side: s, n: 6 });
          if (!g.keep(i)) return;
          g.line(soft(b), g.green("#5b9a4a"), 1.8);
          for (const [k, t] of [[0.45, -1], [0.45, 1], [0.78, -1], [0.78, 1], [1, 0]]) { const w = g.on(b, k); g.leaf(w, w[2] + t * 52, k === 1 ? 17 : 13, 9.5, { c, tone: tone + (k === 1 ? 0.08 : 0) }); }
        };
        spray(0.9, -1, 20, -0.16, 1); spray(0.98, 1, 18, 0.12, 2); spray(0.72, 1, 25, -0.1, 3); spray(0.56, -1, 27, 0.02, 4); spray(0.38, 1, 25, 0.04, 5); spray(0.24, -1, 22, 0.08, 6);
        const ripe = (i) => ramp([[0, "#7d5a34"], [0.3, "#b98a3e"], [0.5, mix("#d9a53a", g.color, 0.35)], [0.74, i % 3 ? g.color : mix(g.color, "#f0a03a", 0.55)], [1, g.color]], g.h);
        [[0.8, -1, 7.2], [0.64, 1, 7.6], [0.45, -1, 8], [0.3, 1, 7.4], [0.6, 1, 6]].forEach(([q, s, r], i) => {
          if (i > 2 && g.h < 0.4) return;
          const p = g.on(pts, q), z = r * lerp(0.62, 1, g.h), at = [p[0] + s * (8 + (i === 4 ? 9 : 0)), p[1] + 9 + g.d * 4];
          g.line(`M${xy(p)}Q${xy([at[0], p[1]])} ${xy([at[0], at[1] - z])}`, g.green("#5b9a4a"), 1.4);
          g.dot(at, z, ripe(i)); g.fill(`M${xy([at[0] + z * 0.35, at[1] - z * 0.93])}A${n1(z)} ${n1(z)} 0 0 1 ${xy([at[0] - z * 0.5, at[1] + z * 0.86])}A${n1(z * 1.5)} ${n1(z * 1.5)} 0 0 0 ${xy([at[0] + z * 0.35, at[1] - z * 0.93])}Z`, mix(ripe(i), "#5a1010", 0.2));
          g.line(`M${xy([at[0] - z * 0.55, at[1] - z * 0.82])}L${xy([at[0], at[1] - z * 0.7])}L${xy([at[0] + z * 0.55, at[1] - z * 0.82])}`, g.green("#2f7f3f"), 1.7);
        });
      },
    },
    cactus: {
      type: "plant", color: "#f2679f",
      draw(g) {
        const c = "#2f9468", w = lerp(17, 27, g.h), col = g.green(c), dark = mix(col, g.h < 0.3 ? "#4a2f1c" : DEEP, 0.26), pale = mix(col, SUN, 0.35);
        const arm = (y, s, out, up) => {
          const r = w * 0.56, drop = g.d * up * 1.25, x = s * (w * 0.5 + out), Y = y - (up - drop);
          const d = `M0 ${n1(y)}H${n1(x - s * 5)}Q${n1(x)} ${n1(y)} ${n1(x)} ${n1(y - 5 * (g.d > 0.8 ? -1 : 1))}V${n1(Y)}`;
          g.line(d, s > 0 ? dark : col, r); if (s < 0) g.line(`M${n1(x)} ${n1(y - 3)}V${n1(Y)}`, pale, 1.2);
          g.see([x, Y], r / 2);
          return [x, Y - r / 2];
        };
        const A = arm(-36, 1, 9, 25), B = arm(-28, -1, 8, 24);
        const pts = g.stem({ a: 0, len: 76, bend: 1, limp: 0.16, side: 1 }), D = soft(pts), top = pts[12];
        g.out += `<path d="${D}" fill="none" stroke="${col}" stroke-width="${n1(w)}"/>`; g.dot(top, w / 2, col);
        /* The darker side, then the ribs */
        g.fill(g.ribbon(pts.map((p) => { const q = from(p[0], p[1], p[2], 0, w * 0.31); return [q[0], q[1], p[2], p[3]]; }), (q) => w * 0.38 * (q > 0.97 ? 0.82 : 1)), dark);
        const cap = from(top[0], top[1], top[2], w * 0.33, w * 0.18); g.fill(`M${xy(from(top[0], top[1], top[2], 0, w * 0.12))}Q${xy(from(top[0], top[1], top[2], w * 0.36, w * 0.12))} ${xy(cap)}Q${xy(from(top[0], top[1], top[2], w * 0.26, w * 0.46))} ${xy(from(top[0], top[1], top[2], 0, w * 0.5))}Z`, dark);
        for (const v of [-0.27, 0]) g.line(soft(pts.slice(1).map((p) => from(p[0], p[1], p[2], 0, w * v))), v ? pale : mix(col, DEEP, 0.12), 1.2);
        let s = "";
        for (let i = 0; i < 9; i++) { const p = g.on(pts, 0.1 + i * 0.1), v = [-0.27, 0.02, 0.3][i % 3] * w, q = from(p[0], p[1], p[2], 0, v); s += `M${xy([q[0] - 1.7, q[1] - 1.5])}L${xy(q)}L${xy([q[0] + 1.7, q[1] - 1.5])}`; }
        g.line(s, "#fff6d8", 0.9, ' opacity=".85"');
        g.see(top, w / 2);
        if (g.h > 0.6) {
          const k = clamp((g.h - 0.6) / 0.4), flower = (p, r) => { g.head([p[0], p[1], 0], r, (z) => { g.ring(9, z, z * 0.62, g.petal(g.color, -0.12)); g.ring(9, z * 0.72, z * 0.5, g.petal(g.color, 0.18), { turn: 20 }); g.dot([0, 0], z * 0.26, "#ffd95e"); }); };
          flower([top[0], top[1] - w / 2 - 1], 6 + 4 * k); if (k > 0.6) { flower([A[0], A[1] + 1], 5.5); flower([B[0], B[1] + 1], 5); }
        }
      },
    },
    bonsai: {
      type: "plant",
      draw(g) {
        const c = "#2b8a55", bark = mix("#7a5236", "#94704a", 1 - g.h), T = [[-3, 1, 4], [2, -14, 26], [9, -28, -8], [5, -42, -38], [-6, -53, -14], [-5, -66, 22]].map((p, i, l) => [...p, i / (l.length - 1)]);
        const sag = g.d * 9, twig = (a, b, w) => g.line(`M${xy(a)}Q${xy([(a[0] + b[0]) / 2, a[1] - 3])} ${xy(b)}`, bark, w);
        const pad = (x, y, w, tone, i) => {
          const col = g.green(c, tone), dark = mix(col, g.h < 0.3 ? "#4a2f1c" : DEEP, 0.26), k = lerp(0.6, 1, g.h), W = (w / 2) * lerp(0.74, 1, g.h), H = w * 0.36 * k, n = 5;
          y += sag;
          /* A flat cloud: bumps above, an almost straight line below */
          const B = [[-0.78, 0.5], [-0.36, 0.95], [0.12, 1.12], [0.55, 0.82], [0.86, 0.42]].map(([u, v]) => [x + u * W, y - v * H]);
          let d = `M${xy([x - W, y])}C${xy([x - W * 1.12, y - H * 0.5])} ${xy([B[0][0] - W * 0.12, B[0][1] - H * 0.2])} ${xy(B[0])}`;
          for (let b = 1; b < 5; b++) { const [p, q] = [B[b - 1], B[b]], e = Math.min(p[1], q[1]) - H * 0.42; d += `C${xy([p[0] + W * 0.02, e])} ${xy([q[0] - W * 0.04, e])} ${xy(q)}`; }
          d += `C${xy([x + W * 1.08, y - H * 0.5])} ${xy([x + W * 1.08, y - H * 0.1])} ${xy([x + W, y])}`;
          const base = `Q${xy([x, y + 5])} ${xy([x - W, y])}Z`;
          if (g.h < 0.32) {
            /* Bare twigs with the last leaves */
            const m = Math.round(w / 6); let t = "";
            for (let q = 0; q < m; q++) { const X = x - W + ((q + 0.5) * 2 * W) / m, Y = y - H * (0.5 + hash(q + i * 9) * 0.9); t += `M${xy([x, y + 2])}Q${xy([(x + X) / 2, y - 1])} ${xy([X, Y])}`; }
            g.line(t, bark, 1.1);
            for (let q = 0; q < m * 2.4 * (0.45 + g.h * 1.8); q++) { const X = x - W + hash(q * 1.7 + i * 5) * 2 * W, Y = y - hash(q * 2.9 + i) * H * 1.35; g.dot([X, Y], 2 + hash(q) * 1.6, mix(col, "#4a2f1c", hash(q + 3) * 0.4)); }
            g.lost++;
          } else {
            g.fill(`${d}${base}`, col); g.fill(`M${xy([x - W, y])}C${xy([x - W * 0.55, y - H * 0.5])} ${xy([x - W * 0.2, y - H * 0.1])} ${xy([x + W * 0.1, y - H * 0.42])}S${xy([x + W * 0.6, y - H * 0.2])} ${xy([x + W * 0.97, y - H * 0.42])}Q${xy([x + W * 1.05, y - H * 0.15])} ${xy([x + W, y])}${base}`, dark);
          }
          g.see([x, y - H * 1.55]);
        };
        twig([7, -34], [26, -44 + sag], 3); twig([2, -46], [-26, -56 + sag], 2.8);
        g.fill(g.ribbon(T, (q) => lerp(13, 3.5, Math.pow(q, 0.7))), bark);
        g.fill(g.ribbon(T.map((p) => { const q = from(p[0], p[1], p[2], 0, lerp(3.4, 0.9, p[3])); return [q[0], q[1], p[2], p[3]]; }), (q) => lerp(6, 1.6, q)), mix(bark, "#3a2418", 0.32));
        g.fill("M-17 1Q-9 -1 -7 -9L-2 -9L-2 1Z", bark); g.fill("M2 1L4 -8Q6 -1 14 1Z", mix(bark, "#3a2418", 0.32));
        pad(28, -43, 38, -0.04, 1); pad(-26, -55, 42, 0.02, 2); pad(1, -70, 48, 0.1, 3);
      },
    },
    /* ---- Hanging plants: long arms over the rim of the pot ---- */
    pothos: {
      type: "plant", trail: true,
      draw(g) {
        const c = "#3a9d52";
        [[-10, -34, 15, 0.7, -0.2], [11, 35, 16, 0.8, -0.2], [-6, -39, 21, 0.96, 0], [7, 40, 20, 0.62, 0.02], [-3, -23, 11, 0.26, 0.08], [5, 21, 11, 0.4, 0.1]].forEach(([x, to, up, len, tone], i) => {
          const pts = g.vine({ x, to, up, len, i }), long = g.long(pts), n = Math.max(3, Math.round(long / 12.5));
          g.line(soft(pts), g.green("#5f9a48", tone - 0.06), 2);
          for (let k = 0; k < n; k++) { const q = lerp(0.2, 0.95, k / (n - 1)), p = g.on(pts, q), s = (k + i) % 2 ? 1 : -1; g.leaf(p, turned(p[2] + s * 50), lerp(19, 13, q), lerp(18, 13, q), { c, tone: tone + (k % 3 ? 0 : 0.1), rib: i > 1 ? 1.1 : 0, shape: "heart", limp: 0.4, lost: i * 11 + k }); }
          const p = pts[pts.length - 1]; g.leaf(p, turned(p[2]), 11, 9, { c, tone: tone + 0.3 * g.h, shape: "heart", limp: 0 });
        });
        [[-70, 21, -0.14], [68, 22, -0.14], [-40, 23, 0], [38, 22, 0.02], [-6, 25, 0.12]].forEach(([a, len, tone], i) => g.leaf([a * 0.12, -2], a, len, 19, { c, tone, rib: 1.1, shape: "heart", limp: 0.62, lost: 90 + i }));
      },
    },
    ivy: {
      type: "plant", trail: true,
      draw(g) {
        const c = "#1f7a4d", star = (p, a, size, tone, lost) => {
          if (!g.keep(lost)) return;
          const len = size * lerp(0.8, 1, g.h), w = len * lerp(0.6, 1, g.plump);
          a = g.hang(p, turned(a), g.d * 0.4, len);
          /* Five points, two on each side and the tip */
          const P = (u, v) => xy(from(p[0], p[1], a, u * len, v * w)), side = (k) => `Q${P(-0.24, 0.2 * k)} ${P(-0.16, 0.56 * k)}Q${P(0.06, 0.52 * k)} ${P(0.17, 0.36 * k)}Q${P(0.3, 0.62 * k)} ${P(0.52, 0.64 * k)}Q${P(0.52, 0.36 * k)} ${P(0.58, 0.24 * k)}Q${P(0.8, 0.16 * k)} ${P(1, 0)}`;
          const s = a < 0 ? -1 : 1, col = g.green(c, tone), all = `M${P(0, 0)}${side(1)}L${P(0, 0)}${side(-1)}Z`;
          g.line(all, g.green("#dbe3a6", tone < 0 ? tone : 0), 1.7); g.fill(all, col); g.fill(`M${P(0, 0)}${side(s)}Z`, mix(col, g.h < 0.3 ? "#4a2f1c" : DEEP, 0.24));
          g.line(`M${P(0.02, 0)}L${P(0.8, 0)}M${P(0.05, 0)}L${P(0.4, 0.46)}M${P(0.05, 0)}L${P(0.4, -0.46)}`, mix(col, SUN, 0.4), 0.7);
          g.see(from(p[0], p[1], a, len));
        };
        [[-11, -31, 12, 0.78, -0.2], [11, 33, 13, 0.9, -0.2], [-7, -39, 18, 0.94, 0], [8, 40, 18, 0.7, 0], [-3, -23, 10, 0.5, 0.06], [2, 6, 8, 0.24, 0.12], [6, 21, 10, 0.42, 0.08]].forEach(([x, to, up, len, tone], i) => {
          const pts = g.vine({ x, to, up, len, i, wave: 2.6 }), n = Math.max(3, Math.round(g.long(pts) / 9.5));
          g.line(soft(pts), g.green("#6a7f4a", tone - 0.1), 1.5);
          for (let k = 0; k < n; k++) { const q = lerp(0.14, 1, k / (n - 1)), p = g.on(pts, q), s = (k + i) % 2 ? 1 : -1, last = k === n - 1; star(p, p[2] + (last ? 0 : s * 62), lerp(13.5, 9.5, q), tone + (last ? 0.2 * g.h : k % 3 ? 0 : 0.08), i * 13 + k); }
        });
        [[-62, 15, -0.1], [60, 15, -0.1], [-26, 17, 0], [28, 16, 0.05], [2, 17, 0.12]].forEach(([a, len, tone], i) => star([a * 0.16, -1], a, len, tone, 120 + i));
      },
    },
    pearls: {
      type: "plant", trail: true,
      draw(g) {
        const c = "#5cab62", beads = (list, tone) => {
          const col = g.green(c, tone), all = (dx, dy, k) => list.map(([x, y, r]) => { const R = n1(r * k); return `M${n1(x + dx * r - R)} ${n1(y + dy * r)}a${R} ${R} 0 1 0 ${n1(R * 2)} 0a${R} ${R} 0 1 0 ${n1(-R * 2)} 0Z`; }).join("");
          g.fill(all(0, 0, 1), mix(col, g.h < 0.3 ? "#4a2f1c" : DEEP, 0.26)); g.fill(all(-0.16, -0.16, 0.8), col); g.fill(all(-0.34, -0.36, 0.24), mix(col, "#f4ffd8", 0.62));
        };
        [[-12, -27, 9, 0.62, -0.2], [12, 28, 9, 0.74, -0.2], [-9, -33, 12, 0.96, -0.08], [9, 34, 12, 0.88, -0.08], [-7, -39, 15, 0.72, 0.04], [7, 40, 15, 0.6, 0.04], [-4, -19, 8, 0.44, 0], [4, 14, 8, 0.6, 0], [-1, -8, 7, 0.68, 0.06], [2, 4, 7, 0.34, 0.1], [6, 23, 9, 0.4, 0.1]].forEach(([x, to, up, len, tone], i) => {
          const pts = g.vine({ x, to, up, len, i, wave: 1.1 }), n = Math.max(3, Math.round(g.long(pts) / 5.6)), list = [];
          g.line(soft(pts), g.green("#6f9a5c", tone - 0.1), 0.9);
          for (let k = 0; k < n; k++) { const q = lerp(0.06, 1, k / (n - 1)), p = g.on(pts, q); if (g.keep(i * 17 + k)) list.push([p[0] + (k % 2 ? 1.3 : -1.3), p[1], lerp(3.5, 2.4, q) * lerp(0.55, 1, g.plump)]); }
          beads(list, tone);
        });
        beads(Array.from({ length: 24 }, (_, i) => { const u = (i % 8) / 7 - 0.5, row = Math.floor(i / 8); return [u * (36 - row * 9) + row, -1 - row * 3.6 * lerp(0.6, 1, g.h) - (0.25 - u * u) * 8, 3.6 * lerp(0.55, 1, g.plump)]; }), 0.05); g.see([0, -16]);
      },
    },
    hearts: {
      type: "plant", trail: true,
      draw(g) {
        const c = "#3c7f69";
        [[-10, -30, 10, 0.84, -0.16], [10, 31, 11, 0.94, -0.16], [-7, -38, 15, 0.97, 0], [7, 39, 15, 0.78, 0], [-3, -21, 9, 0.62, 0.04], [4, 20, 9, 0.7, 0.04], [-1, -8, 8, 0.4, 0.08], [2, 8, 8, 0.54, 0.08]].forEach(([x, to, up, len, tone], i) => {
          const pts = g.vine({ x, to, up, len, i, wave: 1.8 }), n = Math.max(2, Math.round(g.long(pts) / 14));
          g.line(soft(pts), g.petal("#7d3f60", tone), 1.1);
          for (let k = 0; k < n; k++) {
            const q = lerp(0.16, 0.97, k / (n - 1)), p = g.on(pts, q), z = lerp(10.5, 7.5, q);
            for (const s of [-1, 1]) g.leaf(p, turned(p[2] + s * 54), z, z * 1.12, { c: (k + i + (s > 0)) % 5 ? c : "#a8527f", tone, rib: 0.9, shape: "heart", limp: 0.3, lost: i * 9 + k * 2 + (s > 0) });
          }
        });
        [[-66, 13], [64, 13], [-34, 14], [30, 14], [0, 15]].forEach(([a, len], i) => g.leaf([a * 0.14, 0], a, len, len * 1.1, { c, tone: i > 2 ? 0.1 : -0.06, rib: 0.9, shape: "heart", limp: 0.6, lost: 80 + i }));
      },
    },
    spider: {
      type: "plant", trail: true,
      draw(g) {
        const c = "#4aa353", blade = (pts, w, tone) => { const shape = (k) => (q) => k * w * lerp(0.6, 1, g.plump) * Math.pow(Math.sin(Math.PI * clamp(0.22 + q * 0.78)), 0.8) + 0.3; g.fill(g.ribbon(pts, shape(1)), g.green(c, tone)); g.fill(g.ribbon(pts, shape(0.36)), g.green("#eef0bd", Math.min(0, tone))); };
        /* Young plants at the end of long arms */
        [[-5, -37, 27, 0.8, -1], [6, 38, 30, 0.66, 1], [3, 20, 20, 0.86, 1]].forEach(([x, to, up, len, s], i) => {
          const pts = g.vine({ x, to, up, len, i, wave: 1.4 }), p = pts[pts.length - 1];
          g.line(soft(pts), g.green("#c3bd68"), 1.5);
          for (const [b, l, t] of [[-96, 14, -0.16], [96, 14, -0.16], [-58, 18, -0.04], [58, 18, -0.04], [-24, 17, 0.08], [22, 18, 0.08]]) { if (!g.keep(i * 6 + b)) continue; const q = g.stem({ x: p[0], y: p[1], a: b, len: l, bend: b * 0.9, limp: 0.3, n: 6 }); blade(q, 4, t); }
          if (g.h > 0.6) for (const q of [0.62, 0.8]) { const f = g.on(pts, q); g.head([f[0] + s * 3, f[1], 0], 3.4, (z) => { g.ring(6, z, z * 0.6, g.petal("#ffffff")); g.dot([0, 0], z * 0.26, "#ffc62e"); }); }
        });
        [[-9, -37, 19, 0.36, -0.22], [9, 38, 20, 0.34, -0.22], [-6, -30, 25, 0.24, -0.1], [6, 31, 26, 0.22, -0.1], [-4, -39, 31, 0.14, 0], [4, 38, 33, 0.12, 0], [-7, -23, 16, 0.3, 0.04], [7, 24, 16, 0.26, 0.04], [-1, -13, 32, 0.02, 0.06], [2, 14, 35, 0, 0.1], [-2, -10, 14, 0.2, 0.12]].forEach(([x, to, up, len, tone], i) => { if (i < 8 || g.keep(60 + i)) blade(g.vine({ x, to, up, len, i, wave: 0, n: 12 }), 6.4, tone); });
      },
    },
    tradescantia: {
      type: "plant", trail: true,
      draw(g) {
        const c = "#7a4a94", stripe = g.green("#b9d3b4");
        [[-11, -32, 13, 0.6, -0.2], [11, 33, 14, 0.76, -0.2], [-7, -39, 19, 0.86, -0.04], [8, 40, 19, 0.56, -0.04], [-4, -22, 12, 0.46, 0.04], [5, 20, 12, 0.36, 0.06], [0, -4, 9, 0.24, 0.1]].forEach(([x, to, up, len, tone], i) => {
          const pts = g.vine({ x, to, up, len, i, wave: 2 }), n = Math.max(3, Math.round(g.long(pts) / 9));
          g.line(soft(pts), g.green("#9a6a9c", tone), 2);
          for (let k = 0; k < n; k++) { const q = lerp(0.14, 0.96, k / (n - 1)), p = g.on(pts, q), s = (k + i) % 2 ? 1 : -1; g.leaf(p, turned(p[2] + s * 46), lerp(20, 14, q), lerp(12, 9.5, q), { c, tone: tone + (k % 3 ? 0 : 0.07), rib: 1.5, stripe, shape: "round", limp: 0.4, lost: i * 11 + k }); }
          const p = pts[pts.length - 1]; g.leaf(p, turned(p[2]), 14, 9, { c, tone: tone + 0.08, rib: 1.4, stripe, limp: 0 });
        });
        [[-68, 20], [66, 20], [-38, 23], [36, 23], [-4, 24]].forEach(([a, len], i) => g.leaf([a * 0.13, 0], a, len, 13, { c, tone: i * 0.03 - 0.06, rib: 1.6, stripe, limp: 0.6, lost: 90 + i }));
      },
    },
    petunia: {
      type: "flower", color: "#e85a9b", trail: true,
      draw(g) {
        const c = "#4b9d4b", flower = (p, r, tone, lost) => {
          if (g.h < 0.45 && hash(lost * 2.7 + g.seed) > g.h * 1.5) { g.lost++; return; }
          /* A wide trumpet: five soft petals around a pale star */
          g.head([p[0], p[1], 0], r, (z) => { const open = lerp(0.72, 1, g.bloom); z *= open; for (let i = 0; i < 5; i++) g.dot(from(0, 0, i * 72, z * 0.52), z * 0.53, g.petal(g.color, tone - (i === 1 || i === 2 ? 0.16 : 0.03))); g.ring(5, z * 0.86, z * 0.3, g.petal(g.color, 0.5)); g.dot([0, 0], z * 0.25, g.petal(g.color, -0.4)); g.dot([0, 0], z * 0.11, g.h < 0.3 ? "#a07a3a" : "#ffe27a"); });
        };
        const blooms = [];
        [[-11, -32, 13, 0.56, -0.2], [11, 33, 14, 0.72, -0.2], [-7, -40, 19, 0.82, 0], [8, 40, 19, 0.5, 0], [-4, -21, 12, 0.4, 0.05], [5, 18, 12, 0.32, 0.08]].forEach(([x, to, up, len, tone], i) => {
          const pts = g.vine({ x, to, up, len, i, wave: 2.4 }), n = Math.max(3, Math.round(g.long(pts) / 8));
          g.line(soft(pts), g.green("#6a9a4a", tone - 0.05), 1.7);
          for (let k = 0; k < n; k++) { const q = lerp(0.12, 1, k / (n - 1)), p = g.on(pts, q), s = (k + i) % 2 ? 1 : -1; g.leaf(p, turned(p[2] + s * 58), lerp(13, 9.5, q), 8.5, { c, tone: tone + (k % 3 ? 0 : 0.1), limp: 0.4, lost: i * 11 + k }); if (k % 3 === 1) blooms.push([from(p[0], p[1], p[2], 0, s * 3), lerp(9.4, 7, q), i < 2 ? -0.12 : 0.06, i * 7 + k]); }
        });
        [[-64, 17], [62, 17], [-32, 18], [30, 18], [0, 18]].forEach(([a, len], i) => g.leaf([a * 0.15, 0], a, len, 11, { c, tone: i * 0.04 - 0.1, limp: 0.6, lost: 90 + i }));
        blooms.forEach((b) => flower(...b));
        [[-17, -11, 9], [16, -12, 9.4], [0, -17, 10], [-7, -5, 8.6], [9, -3, 8.4]].forEach(([x, y, r], i) => flower([x, y * lerp(0.4, 1, g.h)], r, i % 2 ? 0.1 : 0, 70 + i));
      },
    },
    fuchsia: {
      type: "flower", color: "#e23d6d", trail: true,
      draw(g) {
        const c = "#3f9150", bells = [], bell = (p, z, lost) => {
          if (g.h < 0.45 && hash(lost * 2.7 + g.seed) > g.h * 1.5) { g.lost++; return; }
          z *= lerp(0.72, 1, g.h);
          const open = lerp(0.4, 1, g.bloom), x = p[0], y = Math.min(p[1] + z * 0.5, g.drop - z * 1.8), P = (a, b) => xy([x + a * z, y + b * z]);
          g.line(`M${xy(p)}L${P(0, 0.1)}`, g.petal(g.color, -0.16), 1);
          g.line(`M${P(-0.12, 1)}V${n1(y + z * 1.72)}M${P(0.1, 1)}V${n1(y + z * 1.56)}M${P(0, 1)}V${n1(y + z * 1.95)}`, g.petal(g.color, 0.2), 0.8);
          g.fill(`M${P(-0.26, 0.55)}C${P(-0.5, 0.9)} ${P(-0.46, 1.2)} ${P(-0.34, 1.32)}Q${P(-0.17, 1.2)} ${P(0, 1.36)}Q${P(0.17, 1.2)} ${P(0.34, 1.32)}C${P(0.46, 1.2)} ${P(0.5, 0.9)} ${P(0.26, 0.55)}Z`, g.petal("#6b3fa0", 0.08)); g.fill(`M${P(0.06, 0.55)}L${P(0.08, 1.29)}Q${P(0.2, 1.22)} ${P(0.34, 1.32)}C${P(0.46, 1.2)} ${P(0.5, 0.9)} ${P(0.26, 0.55)}Z`, g.petal("#6b3fa0", -0.2));
          for (const s of [-1, 1]) g.fill(`M${P(0, 0)}C${P(0.2 * s, 0.1)} ${P(0.24 * s, 0.4)} ${P(0.4 * s, 0.6)}Q${P(0.7 * s, 0.86 - 0.16 * open)} ${P((0.5 + 0.44 * open) * s, 0.96 - 0.5 * open)}Q${P(0.72 * s, 1.02 - 0.1 * open)} ${P(0.3 * s, 0.92)}Q${P(0.1 * s, 0.8)} ${P(0, 0.66)}Z`, g.petal(g.color, s < 0 ? 0.12 : -0.1));
          g.fill(`M${P(0, 0.2)}Q${P(0.2, 0.6)} ${P(0, 1.02)}Q${P(-0.2, 0.6)} ${P(0, 0.2)}Z`, g.petal(g.color, 0.24));
        };
        [[-10, -31, 18, 0.5, -0.2], [10, 32, 20, 0.62, -0.2], [-6, -40, 26, 0.68, 0], [7, 40, 27, 0.42, 0], [-3, -20, 18, 0.3, 0.05], [4, 17, 19, 0.22, 0.08]].forEach(([x, to, up, len, tone], i) => {
          const pts = g.vine({ x, to, up, len, i, wave: 1.4 }), n = Math.max(3, Math.round(g.long(pts) / 12));
          g.line(soft(pts), g.petal("#9a5a4a", tone), 1.8);
          for (let k = 0; k < n; k++) { const q = lerp(0.18, 1, k / (n - 1)), p = g.on(pts, q); for (const s of [-1, 1]) g.leaf(p, turned(p[2] + s * 56), lerp(16, 11, q), 9, { c, tone: tone + (k % 2 ? 0 : 0.08), rib: i > 1 ? 0.7 : 0, limp: 0.4, lost: i * 11 + k * 2 + (s > 0) }); if (k % 2 || k === n - 1) bells.push([[p[0] + ((k + i) % 4 < 2 ? -3 : 3), p[1] + 1], i < 2 ? 9 : 11, i * 7 + k]); }
        });
        [[-60, 18], [58, 18], [-28, 21], [26, 21], [0, 22]].forEach(([a, len], i) => g.leaf([a * 0.15, 0], a, len, 11, { c, tone: i * 0.04 - 0.1, rib: 0.7, limp: 0.6, lost: 90 + i }));
        bells.forEach((b) => bell(...b));
      },
    },
    /* ---- Standing plants with hanging leaves ---- */
    ponytail: {
      type: "plant", drape: true,
      draw(g) {
        const c = "#4c9d4a", bark = mix("#8d6b4a", "#94704a", 1 - g.h), y = -50 * g.size;
        const T = [[0, 1, 0], [0, -9, 0], [0.6, -20, 3], [0.4, -34, 0], [0, y, 0]].map((p, i, l) => [...p, i / (l.length - 1)]), fat = (q) => (q < 0.25 ? lerp(19, 23, q * 4) : q < 0.5 ? lerp(23, 9, ease((q - 0.25) * 4)) : lerp(9, 6, (q - 0.5) * 2)) * lerp(0.8, 1, g.plump);
        const fan = (list) => list.forEach(([to, up, len, tone]) => { const pts = g.vine({ x: to * 0.06, y, to, up, len, i: to, wave: 0, n: 14 }); g.fill(g.ribbon(pts, (q) => 3.7 * lerp(0.6, 1, g.plump) * Math.pow(1 - q, 0.55) + 0.4), g.green(c, tone)); });
        fan([[-40, 22, 0.5, -0.26], [41, 23, 0.56, -0.26], [-30, 30, 0.7, -0.2], [31, 31, 0.62, -0.2], [-18, 34, 0.4, -0.2], [19, 35, 0.44, -0.2]]);
        g.fill(g.ribbon(T, fat), bark); g.fill(g.ribbon(T.map((p) => [p[0] + fat(p[3]) * 0.27, p[1], p[2], p[3]]), (q) => fat(q) * 0.46), mix(bark, "#3a2418", 0.3));
        fan([[-37, 28, 0.78, -0.06], [38, 29, 0.72, -0.06], [-26, 34, 0.56, 0], [27, 35, 0.66, 0], [-42, 17, 0.62, 0.06], [43, 18, 0.5, 0.06], [-15, 38, 0.3, 0.04], [16, 38, 0.36, 0.04], [-22, 17, 0.46, 0.12], [23, 18, 0.5, 0.12], [-9, 25, 0.12, 0.16], [10, 26, 0.16, 0.16]]);
      },
    },
    dracaena: {
      type: "plant", drape: true,
      draw(g) {
        const c = "#2f8f52", bark = mix("#a07c55", "#94704a", 1 - g.h);
        [[9, -34, 0.78, -0.16], [-6, -62, 1, 0]].forEach(([x, top, k, shade], i) => {
          const y = top * g.size, X = x * 1.25;
          g.line(`M${xy([x, 1])}L${xy([X, y])}`, bark, 5.4); g.line(`M${xy([x + 1.3, 1])}L${xy([X + 1.3, y])}`, mix(bark, "#3a2418", 0.28), 2.6);
          for (let r = 1; r < 6; r++) g.line(`M${xy([lerp(x, X, r / 6) - 2.4, (y * r) / 6])}h4.8`, mix(bark, "#3a2418", 0.36), 0.8);
          [[-30, 16, 0.42, -0.2], [30, 17, 0.4, -0.2], [-20, 27, 0.4, -0.1], [21, 28, 0.36, -0.1], [-34, 23, 0.26, 0], [34, 24, 0.3, 0], [-11, 34, 0.14, 0.02], [12, 35, 0.12, 0.04], [-22, 11, 0.36, 0.06], [22, 11, 0.38, 0.08], [-3, 26, 0.02, 0.14]].forEach(([to, up, len, tone], j) => {
            if (j > 3 && !g.keep(i * 12 + j)) return;
            const pts = g.vine({ x: X, y, to: X + to * k, side: to, up: up * k, len: len * k, i: j, wave: 0, n: 12 }), w = (z) => (q) => z * 7.4 * k * lerp(0.6, 1, g.plump) * Math.pow(Math.sin(Math.PI * clamp(0.16 + q * 0.84)), 0.75) + 0.3;
            g.fill(g.ribbon(pts, w(1)), g.green(c, tone + shade)); g.fill(g.ribbon(pts, w(0.34)), g.green("#cbd96f", Math.min(0, tone + shade)));
          });
        });
      },
    },
    weeping: {
      type: "plant", drape: true,
      draw(g) {
        const c = "#2c8b50", bark = mix("#7a5a3e", "#94704a", 1 - g.h), y = -66 * g.size, T = [[-1, 1, 0], [2, -18, 4], [-2, -38, -6], [1, y, 6]].map((p, i, l) => [...p, i / (l.length - 1)]);
        const boughs = (list) => list.forEach(([to, up, len, tone, at], i) => {
          const pts = g.vine({ x: 0, y: y * at, to, up, len, i, wave: 1.8 }), n = Math.max(4, Math.round(g.long(pts) / 8));
          g.line(soft(pts), bark, 1.7);
          for (let k = 0; k < n; k++) { const q = lerp(0.2, 1, k / (n - 1)), p = g.on(pts, q), s = (k + i) % 2 ? 1 : -1; g.leaf(p, turned(p[2] + (k === n - 1 ? 0 : s * 44)), lerp(15, 11, q), 8.6, { c, tone: tone + (k % 3 ? 0 : 0.1), rib: tone < -0.1 ? 0 : 0.6, limp: 0.4, lost: i * 13 + k + (tone < -0.1 ? 90 : 0) }); }
        });
        boughs([[-39, 21, 0.66, -0.24, 0.9], [40, 22, 0.72, -0.24, 0.9], [-22, 28, 0.44, -0.2, 1], [23, 28, 0.5, -0.2, 1], [-9, 26, 0.24, -0.2, 1], [10, 27, 0.2, -0.2, 1]]);
        g.fill(g.ribbon(T, (q) => lerp(7.5, 3.4, q)), bark); g.fill(g.ribbon(T.map((p) => [p[0] + lerp(1.9, 0.9, p[3]), p[1], p[2], p[3]]), (q) => lerp(3.6, 1.6, q)), mix(bark, "#3a2418", 0.32));
        boughs([[-31, 27, 0.8, 0, 1], [32, 28, 0.62, 0, 1], [-41, 15, 0.42, 0.05, 0.94], [41, 16, 0.5, 0.05, 0.94], [-16, 24, 0.34, 0.07, 1], [17, 25, 0.4, 0.07, 1], [-3, 17, 0.1, 0.12, 1.06]]);
      },
    },
    bleeding: {
      type: "flower", color: "#e4568d", drape: true,
      draw(g) {
        const c = "#5aa565";
        const heart = (p, z, lost) => {
          if (g.h < 0.45 && hash(lost * 2.7 + g.seed) > g.h * 1.6) { g.lost++; return; }
          z *= lerp(0.7, 1, g.h) * lerp(0.8, 1, g.bloom);
          const x = p[0], y = p[1] + 4, P = (a, b) => xy([x + a * z, y + b * z]), half = (s) => `M${P(0, 0.16)}C${P(0.1 * s, -0.16)} ${P(0.62 * s, -0.14)} ${P(0.6 * s, 0.34)}C${P(0.58 * s, 0.66)} ${P(0.2 * s, 0.8)} ${P(0, 1.06)}Z`;
          g.line(`M${xy(p)}L${P(0, 0.14)}`, g.petal("#a8485f"), 0.9);
          g.fill(`M${P(-0.1, 0.9)}Q${P(-0.26, 1.3)} ${P(0, 1.52)}Q${P(0.26, 1.3)} ${P(0.1, 0.9)}Z`, g.petal("#ffffff"));
          g.fill(half(-1), g.petal(g.color, 0.14)); g.fill(half(1), g.petal(g.color, -0.12));
        };
        /* Low leaves in groups of three */
        [[-62, 34, -0.2], [60, 35, -0.2], [-36, 42, -0.08], [37, 41, -0.08], [-12, 40, 0.02], [15, 36, 0.06], [-74, 22, 0.06], [73, 22, 0.08]].forEach(([a, len, tone], i) => {
          const pts = g.stem({ a, len: len * 0.62, bend: a * 0.3, limp: 0.8, n: 8 }), p = pts[8]; g.line(soft(pts), g.green("#8a7a55"), 1.5);
          for (const s of [-56, 56, 0]) g.leaf(p, p[2] + s, s ? 15 : 19, s ? 11 : 13, { c, tone: tone + (s ? 0 : 0.08), rib: i > 3 ? 0.7 : 0, limp: 0.7, lost: i * 4 + s });
        });
        [[-6, -45, 72, 0.16, -1], [6, 46, 80, 0.2, 1], [-2, -31, 90, 0.02, -1], [3, 27, 56, 0.26, 1]].forEach(([x, to, up, len, s], i) => {
          const pts = g.vine({ x, to, up, len, i, wave: 0, n: 22 }), n = i === 3 ? 5 : 7;
          g.line(soft(pts), g.petal("#a8566a", i === 2 ? -0.1 : 0), 1.9);
          for (let k = 0; k < n; k++) { const q = lerp(0.42, 1, k / (n - 1)); heart(g.on(pts, q), lerp(11.5, 6.5, k / (n - 1)), i * 8 + k); }
        });
      },
    },
    /* ---- Flowers ---- */
    tulip: {
      type: "flower", color: "#e8474c",
      draw(g) {
        const c = "#4fa564", blade = (a, len, bend, w, tone) => { const pts = g.stem({ a, len, bend, limp: 0.7 }); g.fill(g.ribbon(pts, (q) => w * g.plump * Math.sin(Math.PI * clamp(0.18 + q * 0.82)) + 0.4), g.green(c, tone)); };
        const cup = (p, z, tone) => {
          const a = p[2], open = lerp(0.68, 1.12, g.bloom), Z = z * lerp(0.74, 1, g.h), P = (u, v) => xy(from(p[0], p[1], a, u * Z, v * Z * 0.5));
          g.fill(`M${P(0, 0)}C${P(0, 1)} ${P(0.5, 1.1)} ${P(1.02, 0.94 * open)}Q${P(0.8, 0.5)} ${P(0.96, 0)}Q${P(0.8, -0.5)} ${P(1.02, -0.94 * open)}C${P(0.5, -1.1)} ${P(0, -1)} ${P(0, 0)}Z`, g.petal(g.color, -0.2 + tone));
          g.fill(`M${P(0, 0)}C${P(-0.02, -1)} ${P(0.5, -1.2)} ${P(0.98, -0.9 * open)}C${P(0.8, -0.2)} ${P(0.4, 0)} ${P(0, 0)}Z`, g.petal(g.color, 0.06)); g.fill(`M${P(0, 0)}C${P(-0.02, 1)} ${P(0.5, 1.2)} ${P(0.98, 0.9 * open)}C${P(0.8, 0.2)} ${P(0.4, 0)} ${P(0, 0)}Z`, g.petal(g.color, -0.1));
          g.fill(`M${P(0, 0)}C${P(0.1, -0.74)} ${P(0.66, -0.7)} ${P(0.97, 0)}C${P(0.66, 0.7)} ${P(0.1, 0.74)} ${P(0, 0)}Z`, g.petal(g.color, 0.2));
          g.see(from(p[0], p[1], a, Z));
        };
        blade(-24, 52, -20, 12, -0.2); blade(26, 50, 20, 12, -0.2);
        [[-17, 62, 2, 25, -1], [16, 66, 2, 25, 1], [-1, 80, 3, 28, 1]].forEach(([a, len, bend, z, side], i) => { const pts = g.stem({ a, len, bend, limp: 0.96, side, lift: 17 }); g.line(soft(pts), g.green("#5fae5a", i < 2 ? -0.1 : 0), 3.2); cup(pts[12], z, i < 2 ? -0.02 : 0); });
        blade(-9, 46, -22, 13, 0.02); blade(12, 40, 22, 13, 0.1);
      },
    },
    daisy: {
      type: "flower", color: "#ffffff",
      draw(g) {
        const c = "#3f9d50";
        [[-58, 26, -24, -0.2], [58, 26, 24, -0.2], [-34, 32, -20, 0], [36, 32, 20, 0], [-8, 26, -8, 0.06], [14, 28, 10, 0.1]].forEach(([a, len, , tone], i) => g.leaf([0, 0], a, len, 12, { c, tone, lost: i }));
        [[-30, 58, -6, 11.5, -1], [31, 54, 8, 11, 1], [-11, 74, -2, 12.5, -1], [15, 78, 2, 12.5, 1], [2, 54, -2, 12, 1]].forEach(([a, len, bend, r, side], i) => {
          const pts = g.stem({ a, len, bend, limp: 0.98, side, lift: 6 });
          g.line(soft(pts), g.green("#5aa550", i < 2 ? -0.14 : 0), 2.2);
          g.head(pts[12], r, (z) => { const w = g.color === "#ffffff" ? "#dfe6ee" : g.color; g.ring(13, z, z * 0.46, g.petal(w, g.color === "#ffffff" ? 0 : -0.16), { point: 0, gone: 1, turn: 14 }); g.ring(13, z * 0.94, z * 0.44, g.petal(g.color), { point: 0, gone: 1 }); g.dot([0, 0], z * 0.36, ramp([[0, "#5d4228"], [0.4, "#c98f2e"], [1, "#ffc62e"]], g.h)); g.dot([z * 0.08, z * 0.1], z * 0.22, ramp([[0, "#4a3320"], [0.4, "#b07820"], [1, "#eda51c"]], g.h)); });
        });
      },
    },
    sunflower: {
      type: "flower", color: "#fbb917",
      draw(g) {
        const c = "#3f9a4a", pts = g.stem({ a: -2, len: 84, bend: 5, limp: 0.9, side: 1, lift: 14 });
        g.line(soft(pts), g.green("#5a9f48"), 4.6);
        [[0.2, -1, 27, -0.06], [0.33, 1, 30, 0], [0.52, -1, 28, 0.04], [0.68, 1, 23, 0.1]].forEach(([q, s, len, tone], i) => { const p = g.on(pts, q), b = from(p[0], p[1], s * 62, 6); g.line(`M${xy(p)}L${xy(b)}`, g.green("#5a9f48"), 2); g.leaf(b, s * lerp(80, 62, q), len, 21, { c, tone, rib: 1, shape: "heart", lost: i + 3 }); });
        g.head(pts[12], 23, (z) => {
          g.ring(15, z, z * 0.42, g.petal(g.color, -0.16), { turn: 12, gone: 1 }); g.ring(15, z * 0.95, z * 0.4, g.petal(g.color), { gone: 1 });
          g.dot([0, 0], z * 0.47, g.h < 0.3 ? "#4a3423" : "#6b3f1f"); g.dot([0, 0], z * 0.3, g.h < 0.3 ? "#3a281b" : "#4b2a16");
          for (let i = 0; i < 11; i++) g.dot(from(0, 0, i * 32.7, z * 0.385), z * 0.032, "#e0a040");
        });
      },
    },
    lavender: {
      type: "flower", color: "#8b6fd6",
      draw(g) {
        const c = "#7ea67c";
        [[-40, 26], [40, 26], [-24, 32], [26, 32], [-8, 28], [10, 30], [-54, 18], [54, 18]].forEach(([a, len], i) => g.leaf([0, 0], a, len, 5.5, { c, tone: i % 2 ? -0.12 : 0.04, lost: i }));
        [[-34, 64, -8], [33, 62, 9], [-24, 76, -4], [23, 74, 5], [-13, 84, -3], [14, 82, 4], [-4, 74, -2], [5, 90, 1], [-1, 60, 6]].forEach(([a, len, bend], i) => {
          const pts = g.stem({ a, len, bend, limp: 0.88 });
          g.line(soft(pts), g.green("#76a06c", i < 4 ? -0.12 : 0), 1.7);
          const n = 7; let l = "", d = "";
          for (let k = 0; k < n; k++) { const p = g.on(pts, lerp(0.6, 0.97, k / (n - 1))), r = lerp(4, 2.3, k / (n - 1)) * lerp(0.6, 1, g.h); for (const s of [-1, 1]) { const q = from(p[0], p[1], p[2], 0, s * r * 0.72), B = (u, v) => xy(from(q[0], q[1], p[2] + s * 34, u, v)), t = `M${B(-r * 0.8, 0)}Q${B(0, -r)} ${B(r * 1.25, 0)}Q${B(0, r)} ${B(-r * 0.8, 0)}Z`; if (s < 0) l += t; else d += t; } }
          const T = i < 4 ? -0.14 : 0;
          g.fill(d, g.petal(g.color, T - 0.12)); g.fill(l, g.petal(g.color, i < 4 ? 0 : 0.14)); g.dot(from(pts[12][0], pts[12][1], pts[12][2], 1), 1.9 * lerp(0.6, 1, g.h), g.petal(g.color, i < 4 ? 0 : 0.2)); g.see(pts[12], 3);
        });
      },
    },
    rose: {
      type: "flower", color: "#de3667",
      draw(g) {
        const c = "#22804f";
        [[-24, 56, -4, 12, -1, -0.14], [25, 60, 3, 12, 1, -0.14], [0, 80, 3, 15, 1, 0]].forEach(([a, len, bend, r, side, tone], i) => {
          const pts = g.stem({ a, len, bend, limp: 0.84, side, lift: 8 });
          g.line(soft(pts), g.green("#4a8a48", tone), 3);
          let t = ""; for (const q of [0.2, 0.42, 0.62]) { const p = g.on(pts, q); t += `M${xy(from(p[0], p[1], p[2], 0, 1))}L${xy(from(p[0], p[1], p[2], 2.4, 4.2))}`; } g.line(t, g.green("#4a8a48", -0.2), 1.3);
          [[0.3, 1], [0.48, -1], [0.7, 1]].forEach(([q, s], k) => { const p = g.on(pts, q); for (const [b, l] of [[96, 13], [28, 13], [60, 17]]) g.leaf(p, p[2] * 0.4 + s * (i === 1 ? -1 : 1) * b, l, 11, { c, tone: tone + (l > 14 ? 0.05 : -0.05), lost: i * 9 + k * 3 }); });
          g.head(pts[12], r, (z) => {
            const P = (tn) => g.petal(g.color, tn), open = lerp(0.72, 1, g.bloom), Z = z * open;
            g.fill(`M${n1(-z * 0.5)} ${n1(z * 0.4)}L${n1(-z * 0.85)} ${n1(z * 0.92)}L0 ${n1(z * 0.78)}L${n1(z * 0.85)} ${n1(z * 0.92)}L${n1(z * 0.5)} ${n1(z * 0.4)}Z`, g.green("#3c8a45"));
            for (const [b, q, tn] of [[-68, 0.5, -0.16], [68, 0.5, -0.24], [180, 0.36, -0.1], [-128, 0.44, -0.05], [128, 0.44, -0.16], [0, 0.36, -0.2]]) g.dot(from(0, 0, b, Z * q), Z * 0.56, P(tn));
            g.dot([0, -Z * 0.05], Z * 0.6, P(0.04)); g.dot([Z * 0.04, -Z * 0.1], Z * 0.43, P(-0.14)); g.dot([0, -Z * 0.12], Z * 0.3, P(0.16));
            g.line(`M${n1(-Z * 0.13)} ${n1(-Z * 0.1)}a${n1(Z * 0.13)} ${n1(Z * 0.13)} 0 1 1 ${n1(Z * 0.18)} ${n1(Z * 0.1)}`, P(-0.3), z * 0.09);
          });
        });
      },
    },
    orchid: {
      type: "flower", color: "#d96fc4",
      draw(g) {
        const c = "#2f8a55";
        [[-66, 38, 15, -0.12], [64, 40, 15, -0.12], [-40, 34, 15, 0.02], [42, 33, 15, 0.08]].forEach(([a, len, w, tone], i) => g.leaf([0, 0], a, len, w, { c, tone, rib: 0.9, limp: 0.62 }));
        [[-5, 104, -66, -1, 4], [10, 84, 66, 1, 3]].forEach(([a, len, bend, side, n], i) => {
          const pts = g.stem({ a, len, bend, limp: 0.8, side });
          g.line(soft(pts), g.green("#6c8f4a", -0.1), 2.2);
          for (let k = 0; k < n; k++) {
            const q = lerp(0.46, 0.97, k / (n - 1)), p = g.on(pts, q), r = lerp(13.5, 9.5, k / (n - 1));
            if (g.h < 0.4 && k % 2) { g.lost++; continue; }
            const at = [p[0] + side * 1.5, p[1] + r * 0.42, clamp(p[2] * 0.3, -40, 40)];
            g.head(at, r, (z) => {
              g.ring(3, z, z * 0.62, g.petal(g.color, -0.1), { point: 1 });
              for (const s of [-1, 1]) g.fill(`M0 0C${n1(s * z * 0.2)} ${n1(-z * 0.85)} ${n1(s * z * 1.1)} ${n1(-z * 0.75)} ${n1(s * z)} ${n1(-z * 0.05)}C${n1(s * z * 0.9)} ${n1(z * 0.4)} ${n1(s * z * 0.3)} ${n1(z * 0.3)} 0 0Z`, g.petal(g.color, s < 0 ? 0.3 : 0.16));
              g.fill(`M0 ${n1(-z * 0.1)}C${n1(z * 0.32)} ${n1(z * 0.05)} ${n1(z * 0.26)} ${n1(z * 0.5)} 0 ${n1(z * 0.52)}C${n1(-z * 0.26)} ${n1(z * 0.5)} ${n1(-z * 0.32)} ${n1(z * 0.05)} 0 ${n1(-z * 0.1)}Z`, g.petal(g.color, -0.42)); g.dot([0, -z * 0.02], z * 0.13, g.h < 0.3 ? "#a07a3a" : "#ffd95e");
            });
          }
        });
      },
    },
  };

  /* ------------------------------------------------------------------ */
  /* Where a plant stands. Every pot gets darker up to the moisture.     */
  /* ------------------------------------------------------------------ */
  const DRY_SOIL = "#b8895c", WET_SOIL = "#3b2418";
  const soil = (m) => ramp([[0, DRY_SOIL], [0.35, "#8a5f3f"], [1, "#4a2e1f"]], m);
  let clips = 0;
  /* `h` height, `r` half of the opening, `scale` of the plant in it */
  const PLACES = {
    ground: { h: 0, r: 0, scale: 1, draw: (m) => `<path d="M-19 1.5Q-9 -4.4 0 -4.4T19 1.5Z" fill="${soil(m)}"/>` },
    pot: {
      h: 35, r: 23, scale: 0.86, color: "#cf7044",
      draw(m, c) {
        const dark = mix(c, "#4a1c10", 0.24), X = (y) => 14.5 + (y / 27) * 5, y = lerp(1.5, 26, m), damp = `M${-n1(X(0))} 0L${-n1(X(y))} ${-n1(y)}Q${n1(-X(y) / 2)} ${n1(-y - 1.6)} 0 ${-n1(y)}T${n1(X(y))} ${-n1(y)}L${n1(X(0))} 0Z`;
        return `<path d="M-14.5 0L-19.8 -28H19.8L14.5 0Z" fill="${c}"/><path d="M4 0L6 -28H19.8L14.5 0Z" fill="${dark}"/><path d="${damp}" fill="#4a1c10" opacity=".42"/><path d="M-20 -26.5H20L19.5 -23.5H-19.5Z" fill="#4a1c10" opacity=".28"/><rect x="-23" y="-36" width="46" height="10" rx="2" fill="${mix(c, "#ffffff", 0.1)}"/><path d="M7 -36H21A2 2 0 0 1 23 -34V-28A2 2 0 0 1 21 -26H7Z" fill="${dark}"/><path d="M-19.5 -36Q-9 -40 0 -40T19.5 -36Z" fill="${soil(m)}"/>`;
      },
    },
    ceramic: {
      h: 34, r: 21, scale: 0.86, color: "#f3ede1",
      draw(m, c) {
        const id = `mai-pot-${++clips}`, body = "M-12 0C-26 -3 -27 -24 -20 -35H20C27 -24 26 -3 12 0Z", y = lerp(2, 31, m), dark = mix(c, "#24343f", 0.16);
        return `<clipPath id="${id}"><path d="${body}"/></clipPath><g clip-path="url(#${id})"><path d="${body}" fill="${c}"/><rect x="7" y="-36" width="22" height="37" fill="${dark}"/><path d="M-30 1V${-n1(y)}Q-15 ${-n1(y + 3)} 0 ${-n1(y)}T30 ${-n1(y)}V1Z" fill="#2c6f86" opacity=".78"/><path d="M7 1V-40H30V1Z" fill="#0d2f3c" opacity=".14"/></g><rect x="-21.5" y="-36.5" width="43" height="4.4" rx="2.2" fill="${mix(c, "#ffffff", 0.35)}"/><path d="M-18 -36.5Q-9 -40 0 -40T18 -36.5Z" fill="${soil(m)}"/>`;
      },
    },
    glass: {
      h: 36, r: 21, scale: 0.86, color: "#ffffff",
      draw(m, c) {
        const id = `mai-pot-${++clips}`, body = "M-17 0Q-21 0 -21 -4V-31Q-21 -35 -18 -36H18Q21 -35 21 -31V-4Q21 0 17 0Z", y = lerp(3, 32, m), stones = [[-14, -3, 3.6], [-6, -2.6, 3.2], [1.5, -3, 3.7], [9, -2.6, 3.1], [15, -3.2, 3.5]].map(([a, b, r], i) => `<ellipse cx="${a}" cy="${b}" rx="${r + 0.6}" ry="${r}" fill="${i % 2 ? "#d9d4c8" : "#b9b6ad"}"/>`).join("");
        return `<clipPath id="${id}"><path d="${body}"/></clipPath><g clip-path="url(#${id})"><rect x="-22" y="-37" width="44" height="38" fill="${mix(c, "#cfeaf0", 0.5)}" opacity=".5"/><rect x="-22" y="-37" width="44" height="38" fill="#b98c60"/><path d="M-22 1V${-n1(y)}Q-11 ${-n1(y + 3)} 0 ${-n1(y)}T22 ${-n1(y)}V1Z" fill="${WET_SOIL}"/>${stones}<rect x="-17.5" y="-40" width="4" height="34" rx="2" fill="#fff" opacity=".42"/><rect x="-11.6" y="-40" width="1.7" height="28" rx=".8" fill="#fff" opacity=".3"/></g><path d="${body}" fill="none" stroke="#ffffff" stroke-opacity=".75" stroke-width="1.5"/><path d="M-18 -35.6Q-9 -39.6 0 -39.6T18 -35.6Z" fill="${soil(m)}"/><path d="M-20 -36.4H20" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".9"/>`;
      },
    },
    tall: {
      h: 84, r: 21, scale: 0.8, color: "#e9dfcf",
      draw(m, c) {
        const X = (y) => 13 + (y / 84) * 8, y = lerp(3, 78, m), dark = mix(c, "#24343f", 0.2);
        return `<path d="M-13 0L-21 -84H21L13 0Z" fill="${c}"/><path d="M${-n1(X(0))} 0L${-n1(X(y))} ${-n1(y)}Q${n1(-X(y) / 2)} ${n1(-y - 3)} 0 ${-n1(y)}T${n1(X(y))} ${-n1(y)}L${n1(X(0))} 0Z" fill="#2c6f86" opacity=".72"/><path d="M4 0L7 -84H21L13 0Z" fill="${dark}" opacity=".42"/><path d="M-20.4 -78H20.4L20 -75H-20Z" fill="#24343f" opacity=".2"/><rect x="-23" y="-85" width="46" height="7" rx="1.6" fill="${mix(c, "#ffffff", 0.35)}"/><path d="M7 -85H21.4A1.6 1.6 0 0 1 23 -83.4V-79.6A1.6 1.6 0 0 1 21.4 -78H7Z" fill="${dark}"/><path d="M-19.5 -85Q-9 -89 0 -89T19.5 -85Z" fill="${soil(m)}"/>`;
      },
    },
    box: {
      h: 29, r: 33, scale: 0.9, color: "#b98350",
      draw(m, c) {
        const dark = mix(c, "#3a2010", 0.3), y = lerp(4, 25, m);
        return `<path d="M-29 0H-22V-6H-29ZM22 0H29V-6H22Z" fill="${mix(c, "#3a2010", 0.5)}"/><rect x="-33" y="-29" width="66" height="26" rx="1.6" fill="${c}"/><path d="M-33 -4.6V${-n1(y + 1)}Q-16 ${-n1(y + 3)} 0 ${-n1(y + 1)}T33 ${-n1(y + 1)}V-4.6A1.6 1.6 0 0 1 31.4 -3H-31.4A1.6 1.6 0 0 1 -33 -4.6Z" fill="#3a2010" opacity=".4"/><path d="M-33 -20.4H33M-33 -11.6H33" stroke="${dark}" stroke-width="1.3"/><path d="M-27 -29V-3M27 -29V-3" stroke="${mix(c, "#ffffff", 0.22)}" stroke-width="4"/><path d="M-30 -29Q-15 -33 0 -33T30 -29Z" fill="${soil(m)}"/>`;
      },
    },
  };

  /* Ways to hold a pot up. `lift` is the height of its bottom, `back` is behind the pot and `front` before it. `top` is the height of the rail. */
  const WOOD = "#ecd9b4", CORD = "#e6d3ae";
  const MOUNTS = {
    none: { lift: 0, back: () => "", front: () => "" },
    cords: {
      lift: 88,
      back: (P, top) => { const y = -88 - P.h; return `<path d="M0 ${n1(-top)}L${-P.r} ${n1(y + 2)}M0 ${n1(-top)}L${P.r} ${n1(y + 2)}" fill="none" stroke="${CORD}" stroke-width="1.6"/><path d="M0 ${n1(-top - 3)}V${n1(-top + 7)}" stroke="${CORD}" stroke-width="3.4" stroke-linecap="round"/>`; },
      front: (P) => { const y = -88 - P.h, r = P.r; return `<path d="M${-r} ${n1(y + 2)}C${-r} ${n1(y + P.h * 0.7)} ${n1(-r * 0.5)} -86 0 -82M${r} ${n1(y + 2)}C${r} ${n1(y + P.h * 0.7)} ${n1(r * 0.5)} -86 0 -82" fill="none" stroke="${CORD}" stroke-width="1.6"/><path d="M-1.8 -80L-4 -66M0 -80V-63M1.8 -80L4 -66" stroke="${CORD}" stroke-width="1.5" stroke-linecap="round"/><circle cy="-81.5" r="3.2" fill="${CORD}"/>`; },
    },
    shelf: { lift: 88, back: (P) => { const w = P.r + 11; return `<path d="M${-w + 7} -83H${-w + 19}L${-w + 7} -68ZM${w - 7} -83H${w - 19}L${w - 7} -68Z" fill="#123f42"/><rect x="${-w}" y="-88" width="${w * 2}" height="5.4" rx="1" fill="${WOOD}"/><path d="M${-w} -83.4H${w}V-82A1 1 0 0 1 ${w - 1} -81H${-w + 1}A1 1 0 0 1 ${-w} -82Z" fill="#b9a273"/>`; }, front: () => "" },
    stand: { lift: 70, back: (P) => { const w = P.r + 1; return `<path d="M${-w + 7} -66L${-w - 4} 0M${w - 7} -66L${w + 4} 0" stroke="#b98350" stroke-width="4.4" stroke-linecap="round"/><path d="M0 -66V-3" stroke="#8a5c36" stroke-width="4" stroke-linecap="round"/><path d="M${-w + 1} -26H${w - 1}" stroke="#8a5c36" stroke-width="2.6"/><rect x="${-w - 2}" y="-70" width="${w * 2 + 4}" height="6" rx="2" fill="#c8935e"/><path d="M4 -70H${w}A2 2 0 0 1 ${w + 2} -68V-66A2 2 0 0 1 ${w} -64H4Z" fill="#a06f42"/>`; }, front: () => "" },
  };
  /* Where a plant lives when the options don't say it: the hanging ones in a pot on cords, the others in the ground */
  const homeOf = (plant, p = {}) => { const hangs = (KINDS[plant] || KINDS.leafy).trail, place = p.place || (hangs || (p.mount && p.mount !== "none") ? "pot" : "ground"); return { place, mount: place === "ground" ? "none" : p.mount || (hangs && place !== "tall" ? "cords" : "none") }; };
  const mountOf = (p) => MOUNTS[p.mount] || MOUNTS.none;
  /* How high a plant can get, with everything under it */
  const roomFor = (p) => { const P = PLACES[p.place] || PLACES.ground, K = KINDS[p.plant] || KINDS.leafy, up = mountOf(p).lift + P.h; return p.mount === "cords" ? up + (K.trail ? 66 : 112 * P.scale + 14) : up + (K.trail ? 38 : 112) * P.scale; };

  /* Water that the soil can't take: a flat puddle in front of the plant, `w` from 0 to 1 */
  function puddle(x, y, k, w, place = "ground") {
    if (!(w > 0)) return "";
    const r = (place === "ground" ? 33 : PLACES[place].r + 14) * k * lerp(0.3, 1, w), h = 4.6 * k * lerp(0.4, 1, w), P = (a, b) => xy([x + a * r, y + b * h]);
    return `<g opacity="${n1(w * 10) / 10}"><path d="M${P(-1, 0)}C${P(-1, -0.9)} ${P(-0.5, -0.7)} ${P(-0.2, -1)}S${P(0.7, -1)} ${P(0.86, -0.5)}S${P(1.1, 0.6)} ${P(0.62, 0.8)}S${P(0.1, 0.8)} ${P(-0.3, 1.05)}S${P(-1, 0.8)} ${P(-1, 0)}Z" fill="#5fb4d8"/><path d="M${P(-0.62, -0.1)}Q${P(-0.2, -0.62)} ${P(0.22, -0.3)}M${P(0.34, 0.16)}Q${P(0.5, -0.04)} ${P(0.66, 0.08)}" fill="none" stroke="#dff4fb" stroke-width="${n1(1.3 * k)}" stroke-linecap="round"/></g>`;
  }

  /* One plant with its pot, standing on 0,0. `moisture` is 0 to 1. Returns the drawing and the height of its top. */
  function drawPlant({ plant = "leafy", place = "ground", health = 1, soak = 0, moisture = health, color, pot_color, seed = 1, flip = false, mount = "none", rail = 0 }) {
    const K = KINDS[plant] || KINDS.leafy, P = PLACES[place] || PLACES.ground, z = P.scale, M = MOUNTS[mount] || MOUNTS.none, up = M.lift + P.h, deep = up / z - 2;
    const g = new Sketch(health, { seed, soak, color: color ? toHexColor(COLORS[color] || color, K.color) : K.color, drop: Math.max(6, deep), floor: K.trail || K.drape ? () => deep : (x) => (P.h && Math.abs(x) * z > P.r + 1 ? (up - 5) / z : -2) });
    K.draw(g);
    const plantOnly = g.out; g.out = ""; if (!P.h || g.lost > 3) { const f = g.floor; g.floor = () => (P.h ? up / z : 0) - (M.lift ? 2.6 : 1); g.fallen(undefined, P.h ? 40 : 32); g.floor = f; }
    const s = flip ? -1 : 1, pot = P.draw(clamp(moisture), pot_color ? toHexColor(COLORS[pot_color] || pot_color, P.color) : P.color);
    const at = `translate(0 ${n1(-up - (P.h ? 2.4 : 0))}) scale(${n1(s * z * 100) / 100} ${n1(z * 100) / 100})`, held = M.lift ? `<g transform="translate(0 ${-M.lift})">${pot}</g>` : pot;
    return { svg: `${M.back(P, rail || roomFor({ plant, place, mount }))}${held}${M.front(P)}<g transform="${at}">${g.out}<g class="sway">${plantOnly}</g></g>`, top: -up + g.top * z };
  }

  /* ------------------------------------------------------------------ */
  /* The scene: one ground for everybody                                 */
  /* ------------------------------------------------------------------ */
  const SKY = { day: ["#15565c", "#4a9791", "#cfe8dc"], night: ["#0a1a24", "#1b4350", "#4a7f82"] };
  const STRIP = { soil: WET_SOIL, shelf: "#123f42" };

  /* Sizes in card pixels. More plants, smaller plants. */
  function layout({ width, head = 0, plants, percent = "below", ground = "auto", watered = "none" }) {
    const n = Math.max(1, plants.length), garden = ground === "soil" || (ground === "auto" && plants.some((p) => (p.place || "ground") === "ground")), side = 10, slot = (width - side * 2) / n;
    const k = clamp(slot / 94, 0.5, 1.26), rail = Math.max(...plants.map(roomFor), 100), tall = rail * k;
    const base = Math.round(head + tall + (percent === "above" ? 34 : 8)), deep = garden ? 42 : 9, lines = { none: 0, both: slot < 150 ? 2 : 1, date_time: slot < 104 ? 2 : 1, calendar: 2.4 }[watered] ?? 1;
    const strip = Math.round((percent === "below" ? 64 : 44) + (lines ? lines * 16 + 3 : 0));
    return { width, garden, slot, lines, k, rail: plants.some((p) => p.mount === "cords") ? rail : 0, base, deep, strip, line: base + deep, height: base + deep + strip, xs: plants.map((_, i) => side + slot * (i + 0.5)) };
  }
  const surface = (L, x) => L.base + (L.garden ? 2.4 * Math.sin((x / L.width) * 7.5 + 0.6) : 0);

  /* Damp soil rises under every plant as high as its moisture. `list` holds { x, m } of the plants in the ground. */
  function damp(L, list, x) {
    const P = list.length ? list : [{ x: 0, m: 0.42 }];
    let m = P[0].m;
    for (let i = 0; i < P.length; i++) { if (x >= P[i].x) { const q = P[i + 1]; m = q ? lerp(P[i].m, q.m, ease((x - P[i].x) / (q.x - P[i].x))) : P[i].m; } }
    return L.base + 9 + (1 - clamp(m)) * (L.deep - 10) + 0.8 * Math.sin(x * 0.07 + 1);
  }

  function groundSvg(L, plants) {
    const w = L.width, H = L.height, N = Math.max(12, Math.round(w / 8)), X = (i) => (i * w) / N, across = (f) => Array.from({ length: N + 1 }, (_, i) => xy([X(i), f(X(i))])).join("L");
    const pools = plants.map((p) => puddle(p.x, surface(L, p.x) + 3, L.k, p.w, p.place)).join("");
    if (L.rail) { const y = L.base - L.rail * L.k; return `<rect y="${n1(y - 2)}" width="${w}" height="4" fill="${WOOD}"/><rect y="${n1(y + 2)}" width="${w}" height="1.6" fill="#0a2b2e" opacity=".35"/>` + groundSvg({ ...L, rail: 0 }, plants); }
    if (!L.garden) return `<rect y="${n1(L.base)}" width="${w}" height="${H - L.base}" fill="${STRIP.shelf}"/><rect y="${n1(L.base)}" width="${w}" height="6" fill="#ecd9b4"/><rect y="${n1(L.base + 6)}" width="${w}" height="3" fill="#0a2b2e"/>${pools}`;
    const own = plants.filter((p) => p.place === "ground").map((p) => ({ x: p.x, m: p.m, h: p.h, w: p.w, seed: p.seed })), wet = (x) => damp(L, own, x), k = L.k;
    let out = `<path d="M0 ${H}L${across((x) => surface(L, x))}L${w} ${H}Z" fill="${DRY_SOIL}"/><path d="M${across((x) => surface(L, x) + 1)}" fill="none" stroke="#d3a677" stroke-width="2"/>`;
    /* Pebbles, always the same ones */
    for (let i = 0; i < Math.round(w / 34); i++) { const x = (i + 0.2 + 0.6 * hash(i + 3)) * 34, y = L.base + 9 + hash(i + 21) * (L.deep - 12), r = 1.4 + hash(i + 8) * 2.2; out += `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(r * 1.35)}" ry="${n1(r)}" fill="${i % 3 ? "#a3764b" : "#cfa57a"}"/>`; }
    /* Cracks where it is dry */
    for (const p of own) {
      const a = clamp((0.26 - p.m) / 0.16);
      if (a <= 0) continue;
      let d = "";
      for (const [dx, long] of [[-33, 14], [-13, 20], [17, 17], [36, 11]]) { const x = p.x + dx * k, y = surface(L, x), z = long * (0.5 + 0.5 * a); d += `M${xy([x, y])}l${n1(2.4)} ${n1(z * 0.36)}l-4 ${n1(z * 0.3)}l2.2 ${n1(z * 0.34)}M${xy([x - 1.5, y + z * 0.64])}l-4.5 ${n1(z * 0.16)}`; }
      out += `<path d="${d}" fill="none" stroke="#6f492d" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity="${n1(a * 10) / 10}"/>`;
    }
    out += `<path d="M0 ${H}L${across((x) => wet(x) - 6)}L${w} ${H}Z" fill="#7c5335"/><path d="M0 ${H}L${across(wet)}L${w} ${H}Z" fill="${STRIP.soil}"/>`;
    /* Roots go down to the damp part */
    for (const p of own) {
      let d = ""; const y = surface(L, p.x), z = lerp(0.62, 1, p.h) * (L.deep - 8);
      for (const [dx, dy] of [[-17, 0.62], [-8, 0.9], [1, 1], [10, 0.86], [19, 0.58]]) d += `M${xy([p.x + dx * 0.1, y])}C${xy([p.x + dx * 0.16 * k, y + z * dy * 0.45])} ${xy([p.x + dx * k, y + z * dy * 0.4])} ${xy([p.x + dx * k * 1.1, y + z * dy])}`;
      out += `<path d="${d}" fill="none" stroke="${mix("#a57c55", "#f0d3ab", p.h)}" stroke-width="1.3" stroke-linecap="round" opacity=".7"/>`;
      /* Water between the grains, where the soil is full */
      if (p.w > 0) for (let i = 0; i < 11; i++) out += `<circle cx="${n1(p.x + (hash(i + p.seed * 5) - 0.5) * 78 * k)}" cy="${n1(y + 11 + hash(i + 30) * (L.deep - 13))}" r="${n1(1 + hash(i + 60) * 1.3)}" fill="#7cc4e2" opacity="${n1(p.w * 8) / 10}"/>`;
    }
    return out + pools;
  }

  function skySvg(L, night, id) {
    const w = L.width, b = L.base, C = SKY[night ? "night" : "day"], light = night ? 0.09 : 0.2;
    const disc = L.garden ? "" : `<circle cx="${n1(w * 0.76)}" cy="${n1(b - 62)}" r="78" fill="#fff" opacity="${night ? 0.06 : 0.16}"/>`;
    const hills = L.garden ? `<path d="M0 ${b + 6}V${b - 34}C${n1(w * 0.16)} ${b - 58} ${n1(w * 0.32)} ${b - 50} ${n1(w * 0.48)} ${b - 28}S${n1(w * 0.82)} ${b - 46} ${w} ${b - 56}V${b + 6}Z" fill="#fff" opacity="${light}"/><path d="M0 ${b + 6}V${b - 12}C${n1(w * 0.2)} ${b - 20} ${n1(w * 0.36)} ${b - 4} ${n1(w * 0.56)} ${b - 16}S${n1(w * 0.86)} ${b - 34} ${w} ${b - 20}V${b + 6}Z" fill="${night ? "#3b7274" : "#9fd0b8"}" opacity=".6"/>` : "";
    return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C[0]}"/><stop offset=".42" stop-color="${C[1]}"/><stop offset="1" stop-color="${C[2]}"/></linearGradient></defs><rect width="${w}" height="${b + 6}" fill="url(#${id})"/>${disc}${hills}`;
  }

  const CSS = `
    :host{display:block;font-family:var(--elements-font,inherit)}
    [hidden]{display:none!important}
    ha-card{overflow:hidden;color:var(--primary-text-color);transition:none}
    .alert{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:2px 12px;padding:8px 16px;font-size:14px;line-height:1.4}
    .alert b{display:flex;align-items:center;gap:8px;font-weight:500}.alert span{font-size:13px}.alert svg{flex:none}
    .scene{position:relative;overflow:hidden;color:#fff}.plain{color:var(--primary-text-color)}
    .scene>svg{position:absolute;left:0;top:0;display:block}
    .hd{position:relative;padding:16px 16px 0;pointer-events:none}
    .sub{font-size:13px;line-height:19px;opacity:.93}
    .plain .sub{color:var(--secondary-text-color);opacity:1}
    .big{font-size:26px;font-weight:500;line-height:33px;letter-spacing:-.01em;margin-top:2px;white-space:nowrap}
    .tags{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}
    .tag{position:absolute;bottom:0;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding:9px 3px 0;text-align:center;color:#fff;pointer-events:auto;box-sizing:border-box}
    .tag span{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13px;line-height:18px}
    .tag b,.over{font-size:17px;font-weight:500;line-height:24px;font-variant-numeric:tabular-nums;border-radius:12px;padding:0 8px;margin-bottom:2px}
    .tag .when{display:flex;flex-direction:column;align-items:center;margin-top:2px;max-width:100%;font-size:12px;line-height:16px;opacity:.86}.when i{font-style:normal;white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis}.tight .when{font-size:11px;letter-spacing:-.01em}.tight .when svg{display:none}.when svg{vertical-align:-1.5px;margin-right:3px}
    .page{display:grid;width:36px;margin-top:3px;border-radius:5px;overflow:hidden;background:#fff;color:#23302c;text-align:center;font-style:normal}.page i{font-style:normal;background:#5fb4d8;color:#0b2a38;font-size:10px;line-height:13px;font-weight:500}.page em{font-style:normal;font-size:16px;line-height:21px;font-weight:500}
    .over{position:absolute;transform:translate(-50%,-100%);margin:0;background:rgba(255,255,255,.94);color:#123f42;font-size:15px;transition:top .9s ease}
    .plain .over{background:var(--secondary-background-color,#eee);color:var(--primary-text-color)}
    .msg{padding:16px;font-size:14px;line-height:1.45}
    .off{filter:grayscale(1);opacity:.45}
    [data-e]{cursor:pointer}g[data-e]{outline:none}.tag:focus-visible{outline:2px solid #ffd95e;outline-offset:-4px;border-radius:10px}
    .sway{animation:sway 4.6s ease-in-out infinite alternate}
    .drop{opacity:0;animation:fall .95s cubic-bezier(.5,0,.9,.6) 3}
    @keyframes sway{from{transform:rotate(calc(var(--s,1deg)*-1))}to{transform:rotate(var(--s,1deg))}}
    @keyframes fall{0%{transform:translateY(-46px);opacity:0}18%{opacity:1}86%{opacity:1}100%{transform:translateY(0);opacity:0}}
    .still .sway,.still .drop{animation:none}
    @media (prefers-reduced-motion:reduce){.sway,.drop{animation:none}.over{transition:none}}
  `;
  const BODY = `<ha-card><div class="alert" id="alert" role="status" hidden></div><div class="alert" id="wet" role="status" hidden></div><div class="scene" id="scene"><svg id="art" aria-hidden="true"></svg><div class="hd" id="hd"></div><div class="tags" id="tags"></div></div><div class="msg" id="msg" hidden></div></ha-card>`;
  const DROP = `<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M10 1.8C11 5.6 15.8 8.4 15.8 12.6A5.8 5.8 0 0 1 4.2 12.6C4.2 8.4 9 5.6 10 1.8Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M10 7.8v4M10 14.6v.1" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
  const FULL = `<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M10 1.8C10.8 4.9 14.6 7.1 14.6 10.4A4.6 4.6 0 0 1 5.4 10.4C5.4 7.1 9.2 4.9 10 1.8Z" fill="currentColor"/><path d="M1.8 17.4q2.05-1.8 4.1 0t4.1 0t4.1 0t4.1 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
  const SMALL = `<svg viewBox="0 0 8 11" width="8" height="11" aria-hidden="true"><path d="M4 .4C4.6 3 7.4 4.6 7.4 7.2A3.4 3.4 0 0 1 .6 7.2C.6 4.6 3.4 3 4 .4Z" fill="#7cc4e2"/></svg>`;
  /* History goes back ten days in most homes, the hourly statistics much further */
  const RECENT = 10 * DAY, LONG = 60 * DAY;
  let cards = 0;

  /* ------------------------------------------------------------------ */
  /* The card                                                            */
  /* ------------------------------------------------------------------ */
  class MaiHaPlantCard extends HTMLElement {
    constructor() {
      super();
      const root = this.attachShadow({ mode: "open" });
      root.innerHTML = `<style>${CSS}</style>${BODY}`;
      this._$ = Object.fromEntries(["alert", "wet", "scene", "art", "hd", "tags", "msg"].map((k) => [k, root.getElementById(k)]));
      this._width = 0; this._shown = []; this._live = {}; this._poured = {}; this._pour = []; this._id = `mai-plant-sky-${++cards}`;
      const open = (e) => { const n = e.composedPath().find((q) => q.dataset && q.dataset.e); if (n) this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: n.dataset.e } })); };
      root.addEventListener("click", open);
      root.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(e); } });
    }

    /* ---- Home Assistant card API ---- */
    setConfig(config) {
      if (!config) throw new Error("Invalid configuration");
      const check = (key, value, list) => { if (value !== undefined && value !== null && value !== "" && !list.includes(String(value))) throw new Error(`${key}: "${value}" is not valid. Use one of: ${list.join(", ")}`); };
      for (const key of Object.keys(OPTIONS)) check(key, config[key], OPTIONS[key]);
      const plants = plantsOf(config);
      plants.forEach((p) => { check("plant", p.plant, Object.keys(KINDS)); check("place", p.place, Object.keys(PLACES)); check("mount", p.mount, Object.keys(MOUNTS)); });
      const clean = Object.fromEntries(Object.entries(config).filter(([, v]) => v !== undefined && v !== null && v !== ""));
      const ids = (l) => l.map((p) => p.entity).join(), old = this._config;
      /* No title setting means the location name, an empty one means no title */
      this._config = { ...DEFAULTS, ...clean, states: String(clean.states || DEFAULTS.states), name: config.name === null ? "" : config.name, texts: config.texts || {}, plants };
      if (old && ids(old.plants) !== ids(plants)) { this._shown = []; this._pour = []; this.forget(); }
      this._update();
    }

    set hass(hass) {
      const old = this._hass;
      this._hass = hass;
      const ids = [...((this._config || {}).plants || []).map((p) => p.entity), "sun.sun"].filter(Boolean);
      if (!old || old.language !== hass.language || old.config !== hass.config || old.locale !== hass.locale || old.themes !== hass.themes || ids.some((e) => old.states[e] !== hass.states[e])) this._update();
    }

    getCardSize() { return 6; }
    getGridOptions() { return { columns: 12, min_columns: 4, rows: "auto" }; }
    static getStubConfig(hass) { return { plants: findSensors(hass).slice(0, 3).map((entity) => ({ entity })) }; }
    static getConfigElement() { return document.createElement(`${TAG}-editor`); }

    /* ---- Life cycle ---- */
    connectedCallback() {
      this._ro = new ResizeObserver(([e]) => { const w = Math.round(e.contentRect.width); if (w && w !== this._width) { this._width = w; this._update(); } });
      this._ro.observe(this);
      this._timer = setInterval(() => this._update(), 5 * MIN);
      this._update();
    }
    disconnectedCallback() { if (this._ro) this._ro.disconnect(); cancelAnimationFrame(this._raf); this._raf = 0; clearTimeout(this._dry); clearInterval(this._timer); }

    /* ---- Words and numbers ---- */
    _lang() { const c = this._config.language; return languageOf(c && c !== "auto" ? c : this._hass.language); }
    _raw(k) { return this._config.texts[k] || TEXTS[this._lang()][k]; }
    _tr(k, vars) { return this._fill(this._raw(k), vars); }
    _fill(text, vars) { return String(text).replace(/\{(\w+)\}/g, (a, v) => (v in vars ? vars[v] : a)); }
    _percent(v) { return v === null ? "-" : `${Math.round(v)}%`; }
    _title() { const c = this._config; return String((c.name === undefined ? (this._hass.config || {}).location_name : c.name) || "").trim(); }

    _locale() { return localeOf(this._hass, this._lang()); }
    /* 12 or 24 hours, chosen like Home Assistant does. On automatic, a card in a language that writes 22 keeps 24. */
    _ampm() {
      const h = this._hass.locale || {}, f = h.time_format;
      if (f === "12" || f === "24") return f === "12";
      return twelve(f === "system" ? undefined : h.language || this._hass.language || "en") && twelve(this._locale());
    }
    get _tz() { return (this._hass.config || {}).time_zone || Intl.DateTimeFormat().resolvedOptions().timeZone; }
    _time(ms) { const ap = this._ampm(); return new Intl.DateTimeFormat(this._locale(), { hour: ap ? "numeric" : "2-digit", minute: "2-digit", hourCycle: ap ? "h12" : "h23", timeZone: this._tz }).format(ms); }
    _day(ms, o = { month: "short", day: "numeric" }) { return new Intl.DateTimeFormat(this._locale(), { ...o, timeZone: this._tz }).format(ms); }

    /* ---- Last watering ---- */
    /* previewNow lets a demo page fix the clock, forget() drops what was loaded from the history. The playground uses both. */
    _now() { return this.previewNow || Date.now(); }
    forget() { this._key = ""; this._hist = {}; this._old = {}; }
    /* Every new value goes at the end of the list, so a watering shows up without loading anything */
    _note() {
      const c = this._config, now = this._now();
      if (!c || !this._hass) return;
      for (const { entity } of c.plants) {
        const s = entity && this._hass.states[entity], v = s ? parseFloat(s.state) : NaN;
        if (Number.isNaN(v)) continue;
        const L = this._live[entity] || (this._live[entity] = []), t = Math.min(now, Date.parse(s.last_updated || "") || now), last = L[L.length - 1];
        if (!last || last.v !== v) L.push({ t: last ? Math.max(t, last.t + 1) : t, v });
        while (L.length > 2 && L[1].t < now - 6 * HOUR) L.shift();
      }
    }
    /* The history of the last days. For the plants that got no water in it, the hourly averages of two months. */
    async _load() {
      const c = this._config, h = this._hass, now = this._now(), ids = [...new Set(c.plants.map((p) => p.entity).filter((e) => e && h.states[e]))];
      if (c.watered === "none" || !h.callWS || !ids.length) return;
      const key = [ids, c.watering_rise, Math.floor(now / HOUR)].join();
      if (key === this._key) return;
      this._key = key;
      const iso = (t) => new Date(t).toISOString(), soft = (p) => p.catch((err) => { console.warn(`${TAG}: no history available`, err); return null; });
      const list = (rows, t, v) => (rows || []).map((q) => ({ t: t(q), v: v(q) })).filter((q) => q.t && !Number.isNaN(q.v)).sort((a, b) => a.t - b.t);
      const hist = await soft(h.callWS({ type: "history/history_during_period", entity_ids: ids, start_time: iso(now - RECENT), end_time: iso(now), minimal_response: true, no_attributes: true, significant_changes_only: false }));
      if (key !== this._key) return;
      this._hist = Object.fromEntries(ids.map((id) => [id, list(hist && hist[id], (q) => (q.lu || q.lc) * 1000, (q) => parseFloat(q.s))]));
      this._update();
      const more = ids.filter((id) => !this._last(id));
      if (!more.length) return;
      const stats = await soft(h.callWS({ type: "recorder/statistics_during_period", statistic_ids: more, period: "hour", start_time: iso(now - LONG), end_time: iso(now), types: ["mean"] }));
      if (key !== this._key || !stats) return;
      this._old = Object.fromEntries(more.map((id) => [id, list(stats[id], (q) => +q.start, (q) => (q.mean === null || q.mean === undefined ? NaN : +q.mean))]));
      this._update();
    }
    _rise() { return clamp(+this._config.watering_rise || DEFAULTS.watering_rise, 1, 100); }
    _last(id) {
      const H = (this._hist || {})[id] || [], end = H.length ? H[H.length - 1].t : 0, w = lastWatering([...H, ...(this._live[id] || []).filter((q) => q.t > end)], this._rise()) || lastWatering((this._old || {})[id] || [], this._rise());
      return w ? w.t : null;
    }
    /* "3 days ago", "5 hours ago", "just now" */
    _ago(t) {
      const now = this._now(), days = dayNumber(now, this._tz) - dayNumber(t, this._tz), say = (n, unit, o) => { const w = new Intl.RelativeTimeFormat(this._lang(), o).format(-n, unit); return w[0].toUpperCase() + w.slice(1); };
      if (now - t < HOUR) return this._raw("watered_now");
      return days < 1 ? say(Math.max(1, Math.floor((now - t) / HOUR)), "hour") : say(days, "day", days === 1 ? { numeric: "auto" } : undefined);
    }
    /* The line, or the two lines, under the name */
    _when(p) {
      const style = this._config.watered, L = this._L, t = p.watered;
      if (style === "none") return "";
      const box = (...l) => `<div class="when">${l.map((s, i) => `<i>${i ? "" : SMALL}${esc(s)}</i>`).join("")}</div>`;
      if (t === null) return box(this._raw("watered_unknown"));
      const two = (a, b) => (L.lines >= 2 ? box(a, b) : box(`${a}, ${b}`));
      if (style === "calendar") return `<div class="page"><i>${esc(this._day(t, { month: "short" }).replace(".", ""))}</i><em>${parts(t, this._tz).day}</em></div>`;
      if (style === "both") return two(this._ago(t), this._day(t));
      if (style === "date_time") return two(this._day(t), this._time(t));
      return box(style === "ago" ? this._ago(t) : style === "weekday" ? this._day(t, { weekday: "short", month: "short", day: "numeric" }) : this._day(t));
    }

    /* Everything known about each plant */
    _read() {
      const c = this._config, H = this._hass.states;
      return c.plants.map((p, i) => {
        const s = p.entity && H[p.entity], v = s ? parseFloat(s.state) : NaN, value = Number.isNaN(v) ? null : v, limits = limitsOf(c, p);
        const name = p.name || shortName((s && (s.attributes || {}).friendly_name) || p.entity || "?"), plant = p.plant || guess(`${name} ${p.entity || ""}`.replace(/_/g, " "));
        return { ...p, i, name, plant, ...homeOf(plant, p), value, limits, state: stateOf(value, limits, c.states), health: healthOf(value, limits, c.states), soak: soakOf(value, limits, c.states), watered: c.watered === "none" ? null : this._last(p.entity), wet: value !== null && value > limits.wet, dry: value !== null && value < limits.dry, urgent: value !== null && value < limits.dry / 2, seed: i + 1 };
      });
    }

    /* ---- Building the card ---- */
    _update() {
      if (!this._config || !this._hass || !this.isConnected || !this._width) return;
      this._note();
      const c = this._config, $ = this._$, list = this._read(), none = !list.length;
      $.msg.hidden = !none; $.scene.hidden = none;
      if (none) { $.alert.hidden = $.wet.hidden = true; put($.msg, esc(this._raw("no_plants"))); return; }
      this._load();
      const known = list.filter((p) => p.value !== null), dry = list.filter((p) => p.dry), wet = list.filter((p) => p.wet), driest = known.reduce((a, p) => (!a || p.value - p.limits.dry < a.value - a.limits.dry ? p : a), null);
      const names = (l) => { try { return new Intl.ListFormat(this._lang(), { type: "conjunction" }).format(l.map((p) => p.name)); } catch { return l.map((p) => p.name).join(", "); } };
      const wettest = known.reduce((a, p) => (!a || p.value - p.limits.wet > a.value - a.limits.wet ? p : a), null);
      const vars = { count: dry.length, plants: names(dry.length ? dry : list), driest: driest ? driest.name : "-", wettest: wettest ? wettest.name : "-", value: driest ? this._percent(driest.value) : "-" };
      const flood = { ...vars, count: wet.length, plants: names(wet), value: wettest ? this._percent(wettest.value) : "-" };
      const bar = (node, icon, col, title, text) => { node.style.background = col.bg; node.style.color = col.ink; put(node, `<b>${icon}<i style="font-style:normal">${esc(title)}</i></b><span>${esc(text)}</span>`); };

      /* Banner */
      const show = c.alert && dry.length > 0;
      $.alert.hidden = !show;
      if (show) {
        const urgent = dry.some((p) => p.urgent), own = (dry.length === 1 && dry[0].message) || c.alert_message;
        bar($.alert, DROP, alertColors(c, urgent), this._tr(dry.length < 3 ? "alert_names" : "alert_count", vars), own ? this._fill(own, vars) : this._tr(urgent ? "alert_urgent" : "alert_dry", vars));
      }
      $.wet.hidden = !(c.alert_wet && wet.length);
      if (!$.wet.hidden) bar($.wet, FULL, wetColors(c), this._tr(wet.length < 3 ? "wet_names" : "wet_count", flood), c.alert_wet_message ? this._fill(c.alert_wet_message, flood) : this._tr("wet_message", flood));

      /* Summary */
      let title, detail;
      if (list.length === 1) { title = this._tr(`state_${list[0].state}`, { ...vars, plants: list[0].name }); detail = known.length ? this._tr("detail_one", vars) : this._raw("detail_none"); }
      else {
        title = !known.length ? this._raw("all_fine") : dry.length === list.length ? this._raw("thirsty_all") : dry.length ? this._tr(dry.length === 1 ? "thirsty_one" : "thirsty_many", vars) : wet.length ? this._tr(wet.length === 1 ? "soaked_one" : "soaked_many", flood) : this._raw(known.every((p) => p.state === "good" || p.state === "thriving") ? "all_happy" : "all_fine");
        detail = !known.length ? this._raw("detail_none") : wet.length && !dry.length ? this._tr("detail_wet", flood) : this._tr("detail_many", vars);
        if (!known.length) title = "-";
      }
      $.hd.hidden = !c.show_header;
      if (c.show_header) { const t = this._title(); put($.hd, `${t ? `<div class="sub">${esc(t)}</div>` : ""}<div class="big">${esc(title)}</div><div class="sub">${esc(detail)}</div>`); this._fit($.hd.querySelector(".big")); }

      /* Scene */
      Calm.dress(this, this.shadowRoot.querySelector("ha-card"), "plant");
      const w = Math.max(160, this._width - 2), sun = this._hass.states["sun.sun"], night = !!sun && sun.state === "below_horizon", calm = calmOf(c), plain = !!calm || c.look === "plain";
      const L = (this._L = layout({ width: w, head: c.show_header ? $.hd.offsetHeight || 87 : 10, plants: list, percent: c.percent, ground: c.ground, watered: c.watered }));
      /* A calm ground is a line or a pale field, without the soil below */
      if (calm) { L.height += 20 - L.deep; L.deep = 20; L.line = L.base + L.deep; }
      $.scene.className = `scene${plain ? " plain" : ""}${calm || c.motion === "still" ? " still" : ""}${L.slot < 82 ? " tight" : ""}`;
      $.scene.style.height = `${L.height}px`; $.scene.style.background = plain ? "transparent" : SKY[night ? "night" : "day"][0];
      $.art.setAttribute("width", w); $.art.setAttribute("height", L.height); $.art.setAttribute("viewBox", `0 0 ${w} ${L.height}`);
      const frame = [w, L.height, L.base, L.garden, night, plain, calm, list.length].join();
      if (frame !== this._frame || !this._G) {
        this._frame = frame;
        $.art.innerHTML = `${plain ? "" : skySvg(L, night, this._id)}<g id="plants">${list.map((p) => `<g class="spot"></g>`).join("")}</g><g id="ground"></g><g id="water"></g>`;
        const q = (s) => $.art.querySelector(s);
        this._G = { spots: [...($.art.querySelectorAll ? $.art.querySelectorAll(".spot") : [])], ground: q("#ground"), water: q("#water") };
        this._drawn = [];
      }
      list.forEach((p, i) => {
        const g = this._G.spots[i];
        if (!g) return;
        g.setAttribute("transform", `translate(${n1(L.xs[i])} ${n1(surface(L, L.xs[i]) + (p.place === "ground" ? 1 : 2.5))}) scale(${n1(L.k * 100) / 100})`);
        g.setAttribute("class", `spot${p.value === null ? " off" : ""}`);
        if (g.dataset) g.dataset.e = p.entity || "";
      });

      /* Names and percentages */
      const over = c.percent === "above", col = (p) => { if (!p.dry && !p.wet) return ""; if (calm) return ` style="background:none;color:var(--${p.wet ? "wet" : "hot"})"`; const a = p.wet ? wetColors(c) : alertColors(c, p.urgent); return ` style="background:${a.bg};color:${a.ink}"`; };
      put($.tags, list.map((p, i) => `<div class="tag" data-e="${esc(p.entity || "")}" role="button" tabindex="0" aria-label="${esc(`${p.name}, ${this._percent(p.value)}, ${this._tr(`state_${p.state}`, { ...vars, plants: p.name })}${p.watered ? `, ${this._tr("watered_on", { when: `${this._day(p.watered)}, ${this._time(p.watered)}` })}` : ""}`)}" title="${esc(p.name + (p.watered ? `. ${this._tr("watered_on", { when: `${this._day(p.watered)}, ${this._time(p.watered)}` })}` : ""))}" style="left:${n1(L.xs[i] - L.slot / 2)}px;width:${n1(L.slot)}px;height:${L.strip}px">${c.percent === "below" ? `<b${col(p)}>${esc(this._percent(p.value))}</b>` : ""}<span>${esc(p.name)}</span>${this._when(p)}</div>`).join("")
        + (over ? list.map((p, i) => `<div class="over" data-i="${i}"${col(p).replace('style="', `style="left:${n1(L.xs[i])}px;`) || ` style="left:${n1(L.xs[i])}px"`} aria-hidden="true">${esc(this._percent(p.value))}</div>`).join("") : ""));
      const find = (s) => ($.tags.querySelectorAll ? [...$.tags.querySelectorAll(s)] : []);
      this._over = over ? find(".over") : [];
      /* Long words in some languages get smaller letters and no drop in front */
      if (find(".when i").some((n) => n.scrollWidth > n.clientWidth)) $.scene.classList.add("tight");

      this._list = list;
      this._water();
      this._run();
    }

    /* Long titles on narrow cards get smaller letters, and two lines only when nothing else helps */
    _fit(big) {
      big.style.cssText = "";
      const k = big.clientWidth / (big.scrollWidth || 1);
      if (k < 1) big.style.fontSize = `${Math.max(18, Math.floor(26 * k * 2) / 2)}px`;
      if (big.scrollWidth > big.clientWidth + 1) big.style.cssText += ";white-space:normal;line-height:24px";
    }

    /* Somebody is watering right now: a few drops on that plant */
    _water() {
      const now = Date.now(), c = this._config, L = this._L;
      this._list.forEach((p, i) => { const w = lastWatering(this._live[p.entity] || [], this._rise()); if (w && w.t !== this._poured[p.entity] && this._now() - w.end < MIN) { this._poured[p.entity] = w.t; this._pour[i] = now; } });
      if (c.motion === "still" || calmOf(c)) return;
      const on = this._list.filter((p, i) => this._pour[i] && now - this._pour[i] < 3400), key = on.map((p) => `${p.i}:${this._pour[p.i]}`).join();
      if (key === this._raining) return;
      this._raining = key;
      put(this._G.water, on.map((p) => { const x = L.xs[p.i], y = surface(L, x) - (PLACES[p.place].h + mountOf(p).lift) * L.k - 6; return Array.from({ length: 9 }, (_, j) => { const dx = (hash(j + p.i * 7) - 0.5) * 66 * L.k, dy = -hash(j + 40) * 44 * L.k, r = 2.1 + hash(j + 9) * 1.2; return `<g transform="translate(${n1(x + dx)} ${n1(y + dy)})"><path class="drop" style="animation-delay:${n1(hash(j + 3) * 9) / 10}s" d="M0 ${n1(-r * 2.7)}C${n1(r * 0.3)} ${n1(-r * 1.5)} ${n1(r)} ${n1(-r * 0.75)} ${n1(r)} 0A${n1(r)} ${n1(r)} 0 0 1 ${n1(-r)} 0C${n1(-r)} ${n1(-r * 0.75)} ${n1(-r * 0.3)} ${n1(-r * 1.5)} 0 ${n1(-r * 2.7)}Z" fill="${c.look === "plain" ? "#4aa9d6" : "#e4f8fc"}"/></g>`; }).join(""); }).join(""));
      clearTimeout(this._dry);
      if (on.length) this._dry = setTimeout(() => { this._raining = ""; if (this._G) put(this._G.water, ""); }, 4200);
    }

    _still() { return this._config.motion === "still" || !!calmOf(this._config) || (typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion:reduce)").matches); }
    /* Plants move from the old state to the new one in about a second, then the drawing rests */
    _run() {
      const goal = this._list.map((p) => ({ h: p.health, m: p.value === null ? 0.4 : clamp(p.value / 100), w: p.soak }));
      if (this._shown.length !== goal.length) this._shown = goal.map((g) => ({ ...g }));
      if (this._still()) this._shown = goal.map((g) => ({ ...g }));
      this._goal = goal;
      this._start = this._shown.map((g) => ({ ...g })); this._t0 = 0;
      this._paint();
      if (this._raf || !this._moving()) return;
      const step = (ts) => {
        this._raf = 0;
        if (!this.isConnected) return;
        if (!this._t0) this._t0 = ts;
        const k = ease((ts - this._t0) / 1100);
        this._shown = this._goal.map((g, i) => ({ h: lerp(this._start[i].h, g.h, k), m: lerp(this._start[i].m, g.m, k), w: lerp(this._start[i].w, g.w, k) }));
        this._paint();
        if (this._moving()) this._raf = requestAnimationFrame(step);
      };
      this._raf = requestAnimationFrame(step);
    }
    _moving() { return this._goal.some((g, i) => Math.abs(g.h - this._shown[i].h) > 0.001 || Math.abs(g.m - this._shown[i].m) > 0.001 || Math.abs(g.w - this._shown[i].w) > 0.001); }

    _paint() {
      const L = this._L, G = this._G, list = this._list, S = this._shown;
      list.forEach((p, i) => {
        const key = [p.plant, p.place, p.mount, L.rail, p.color, p.pot_color, n1(S[i].h * 100), n1(S[i].m * 100), n1(S[i].w * 100)].join();
        if (this._drawn[i] && this._drawn[i].key === key) return;
        const d = drawPlant({ plant: p.plant, place: p.place, mount: p.mount, rail: L.rail, health: S[i].h, soak: S[i].w, moisture: S[i].m, color: p.color, pot_color: p.pot_color, seed: p.seed, flip: i > 0 && (i % 2 === 1 || i === list.length - 1) });
        this._drawn[i] = { key, top: d.top };
        if (G.spots[i]) { G.spots[i].innerHTML = d.svg; if (G.spots[i].style.setProperty) { G.spots[i].style.setProperty("--s", `${n1(lerp(3, 11, S[i].h)) / 10}deg`); } const s = G.spots[i].querySelector && G.spots[i].querySelector(".sway"); if (s && s.style) s.style.animationDelay = `${-1.3 * i}s`; }
      });
      const key = S.map((s) => n1(s.m * 100) + ":" + n1(s.h * 20) + ":" + n1(s.w * 50)).join() + this._frame + list.map((p) => p.place + (p.dry ? "d" : p.wet ? "w" : "")).join(), calm = calmOf(this._config);
      if (key !== this._soil) { this._soil = key; put(G.ground, calm ? Calm.PICTURES.ground(calm, { L, y: (x) => surface(L, x), plants: list.map((p, i) => ({ x: L.xs[i], m: p.value === null ? 0 : S[i].m, dry: p.dry, wet: p.wet })) }, L.width)[1] : groundSvg(L, list.map((p, i) => ({ place: p.place, x: L.xs[i], m: S[i].m, h: S[i].h, w: S[i].w, seed: p.seed })))); }
      this._over.forEach((n, i) => { n.style.top = `${n1(surface(L, L.xs[i]) + this._drawn[i].top * L.k - 5)}px`; });
    }
  }

  /* ------------------------------------------------------------------ */
  /* Visual editor: a list of plants, and Home Assistant's own forms     */
  /* ------------------------------------------------------------------ */
  const labelsOf = (E, prefix, list) => list.map((value) => ({ value, label: E[prefix + value] }));
  const select = (name, options) => ({ name, selector: { select: { mode: "dropdown", options } } });
  /* Colors: a menu with names, and a color picker for any other color */
  const MENUS = { color: FLOWER_COLORS, pot_color: POT_COLORS, alert_color: ["level", "red", "orange", "blue", "purple"], alert_wet_color: ["blue", "indigo", "purple", "orange", "red"] };
  const isOther = (k, v) => v !== undefined && v !== null && v !== "" && !MENUS[k].includes(v);
  const colorField = (E, k, v) => [select(k, [...MENUS[k], "custom"].map((c) => ({ value: c, label: E[c === "level" ? "level" : k === "alert_color" && c === "red" ? "red" : `c_${c}`] }))), ...(isOther(k, v) ? [{ name: `${k}_rgb`, selector: { color_rgb: {} } }] : [])];
  /* What the form shows for a config, and back */
  function toForm(data) { const out = { ...data }; for (const k of Object.keys(MENUS)) if (isOther(k, data[k])) { out[k] = "custom"; out[`${k}_rgb`] = hex(toHexColor(data[k], COLORS.blue)); } return out; }
  function fromForm(value) { const out = { ...value }; for (const k of Object.keys(MENUS)) { if (out[k] === "custom") out[k] = toHexColor(out[`${k}_rgb`] || COLORS.blue); delete out[`${k}_rgb`]; } return out; }
  const number = (name) => ({ name, selector: { number: { min: 0, max: 100, step: 1, mode: "box", unit_of_measurement: "%" } } });

  function plantSchema(E, p, kind, small = false) {
    const has = KINDS[p.plant || kind] || KINDS.leafy, home = homeOf(p.plant || kind, p), flowers = [...Object.keys(KINDS)];
    return [
      { name: "entity", required: true, selector: { entity: { filter: [{ domain: "sensor" }] } } },
      { name: "name", selector: { text: {} } },
      { type: "grid", name: "", schema: [
        select("plant", [{ value: "auto", label: `${E._auto_kind}: ${E[`k_${kind}`]}` }, ...labelsOf(E, "k_", flowers)]), ...(small && has.trail ? [] : [select("place", labelsOf(E, "p_", Object.keys(PLACES)))]),
        ...(home.place !== "ground" && !small ? [select("mount", labelsOf(E, "m_", Object.keys(MOUNTS)))] : []),
        ...(has.color ? colorField(E, "color", p.color) : []), ...(home.place !== "ground" ? colorField(E, "pot_color", p.pot_color) : []),
      ] },
      { type: "expandable", title: E._own, icon: "mdi:water-percent", schema: [{ type: "grid", name: "", schema: [number("dry_below"), number("thriving_above"), number("too_wet_above")] }] },
      ...(small ? [] : [{ name: "message", selector: { text: {} } }]),
    ];
  }
  const topSchema = () => [{ name: "name", selector: { text: {} } }, { name: "show_header", selector: { boolean: {} } }];
  function editorSchema(E, c = {}) {
    const texts = (group, icon) => ({ type: "expandable", name: "texts", title: E[`_t_${group}`], icon, schema: TEXT_GROUPS[group].map((name) => ({ name, selector: { text: {} } })) });
    return [
      calmForm(E),
      { type: "expandable", title: E._limits, icon: "mdi:water-percent", schema: [{ type: "grid", name: "", schema: [number("dry_below"), number("thriving_above"), number("too_wet_above")] }] },
      { type: "expandable", title: E._watered, icon: "mdi:watering-can-outline", schema: [select("watered", labelsOf(E, "w_", OPTIONS.watered)), { name: "watering_rise", selector: { number: { min: 2, max: 50, step: 1, mode: "slider" } } }] },
      { type: "expandable", title: E._alert, icon: "mdi:alert-outline", schema: [{ name: "alert", selector: { boolean: {} } }, { name: "alert_message", selector: { text: {} } }, ...colorField(E, "alert_color", c.alert_color),
        { name: "alert_wet", selector: { boolean: {} } }, { name: "alert_wet_message", selector: { text: {} } }, ...colorField(E, "alert_wet_color", c.alert_wet_color)] },
      { type: "expandable", title: E._look, icon: "mdi:flower-tulip-outline", schema: [{ type: "grid", name: "", schema: [
        select("states", labelsOf(E, "s_", OPTIONS.states)), select("percent", OPTIONS.percent.map((v) => ({ value: v, label: E[v] }))), select("look", OPTIONS.look.map((v) => ({ value: v, label: E[v] }))), select("ground", labelsOf(E, "g_", OPTIONS.ground)),
        select("motion", OPTIONS.motion.map((v) => ({ value: v, label: E[v === "still" ? "still" : "full"] }))), select("language", LANGUAGES.map((v) => ({ value: v, label: v === "auto" ? E.auto : languageName(v) }))),
      ] }] },
      forecastForm(E),
      texts("alert", "mdi:message-alert-outline"), texts("title", "mdi:format-title"), texts("state", "mdi:sprout-outline"), texts("watered", "mdi:watering-can-outline"),
    ];
  }

  /* One plant from the form: what it would get anyway stays out, and a new plant doesn't keep the old one's home */
  function plantFrom(v, old, kind) {
    const q = { ...v }, name = (p) => (p.plant && p.plant !== "auto" ? p.plant : kind), was = homeOf(name(old), old), first = homeOf(name(old));
    if (name(q) !== name(old)) { if (q.place === was.place && was.place === first.place) delete q.place; if (q.mount === was.mount && was.mount === homeOf(name(old), { place: was.place }).mount) delete q.mount; }
    if (q.mount && q.mount === homeOf(name(q), { place: q.place }).mount) delete q.mount;
    if (q.place && q.place === homeOf(name(q), { mount: q.mount }).place) delete q.place;
    if (homeOf(name(q), q).place === "ground") { delete q.mount; delete q.pot_color; }
    /* A plant that hangs only by its name gets its kind written down, so its own settings always fit it */
    if (KINDS[kind].trail && name(q) === kind && (q.place === "ground" || q.pot_color)) q.plant = kind;
    return q;
  }
  /* Keep the YAML short: drop empty fields and defaults. Only an empty title means something: no title. */
  function tidy(value) {
    const keep = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== "" && v !== null && v !== undefined));
    const { plants, ...rest } = value, config = keep({ ...rest, texts: keep(value.texts || {}) });
    if (!Object.keys(config.texts).length) delete config.texts;
    if (value.name === "") config.name = "";
    for (const [k, v] of Object.entries(DEFAULTS)) if (String(config[k]) === String(v)) delete config[k];
    const list = (plants || []).map((p) => { const q = keep(p); if (q.plant === "auto") delete q.plant; const hangs = KINDS[q.plant || guess(`${q.name || ""} ${q.entity || ""}`.replace(/_/g, " "))].trail; if (q.place === "ground" && !hangs) delete q.place; if (!q.place && !q.mount && !hangs) delete q.pot_color; return q; });
    /* Type first, then the plants, then the rest */
    const { type, name, ...others } = config;
    return { ...(type ? { type } : {}), ...(name !== undefined ? { name } : {}), plants: list, ...others };
  }

  const LIST_CSS = `
    :host{display:block;margin:22px 0 20px}
    .h{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px;font-weight:500;font-size:16px}.h span{font-weight:400;font-size:14px;color:var(--secondary-text-color)}
    details{border:1px solid var(--divider-color,#ddd);border-radius:12px;margin-bottom:8px;overflow:hidden}
    summary{display:flex;align-items:center;gap:10px;padding:4px 8px 4px 12px;min-height:56px;cursor:pointer;list-style:none}summary::-webkit-details-marker{display:none}
    summary svg.mini{width:44px;height:48px;flex:none}summary div{flex:1;min-width:0;line-height:1.35}summary b,summary small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}summary b{font-weight:500}summary small{color:var(--secondary-text-color);font-size:13px}
    summary button{width:40px;height:40px;border:0;border-radius:20px;background:none;color:var(--secondary-text-color);cursor:pointer;padding:9px;flex:none}summary button~button{margin-left:-8px}summary button:hover{background:var(--secondary-background-color,#eee)}summary button[disabled]{opacity:.25;pointer-events:none}
    summary:focus-visible,summary button:focus-visible{outline:2px solid var(--primary-color,#03a9f4);outline-offset:-2px}
    details>ha-form{display:block;padding:4px 12px 14px}.full{font-size:14px;line-height:1.45;color:var(--secondary-text-color);margin:4px 0 0}
  `;
  const ICON = { up: "M11 17V5M5.5 10.5L11 5l5.5 5.5", down: "M11 5v12M5.5 11.5L11 17l5.5-5.5", remove: "M4 6h14M9 6V4h4v2M6 6l1 12h8l1-12M9.5 9.5v5.5M12.5 9.5v5.5" };

  function formIn(host, changed) {
    const f = document.createElement("ha-form");
    f.addEventListener("value-changed", (e) => { e.stopPropagation(); changed(fromForm(e.detail.value)); });
    host.append(f);
    return f;
  }
  /* The plants as a list: open one to change it, move it up or down, or take it out. Landscape and Dial have the same list in their settings. */
  class PlantList {
    /* max: how many there can be. changed(plants): somebody did something with the list. small: the pictures have no shelves, cords and messages, so there is nothing to set. */
    constructor(host, max, changed, small = false) { Object.assign(this, { root: host.attachShadow({ mode: "open" }), max, changed, small, plants: [], count: -1, open: -1 }); }
    _send(plants, open = this.open) { this.open = open; this.changed(plants); }

    show(hass, plants) {
      const { root, max, small } = this, ui = languageOf(hass.language), E = (this.E = EDITOR[ui]), $ = (s) => root.querySelector(s); this.plants = plants;
      if (this.ui !== ui) {
        this.ui = ui; this.count = -1;
        root.innerHTML = `<style>${LIST_CSS}</style><div class="h"><div>${esc(E._plants)}</div><span></span></div><div class="list"></div><div class="add"></div><p class="full" hidden>${esc(E._full.replace("{n}", max))}</p>`;
      }
      /* The rows are made again only when a plant is added, moved or removed */
      if (this.count !== plants.length || this.again) {
        this.count = plants.length; this.again = false; $(".list").innerHTML = "";
        /* A new, empty field for the next plant */
        $(".add").innerHTML = "";
        this.add = formIn($(".add"), (v) => { if (v.add && this.plants.length < max) this._send([...this.plants, { entity: v.add }], this.plants.length); });
        this.add.computeLabel = () => this.E._add; this.add.schema = [{ name: "add", selector: { entity: { filter: [{ domain: "sensor" }] } } }]; this.add.data = {};
        this.rows = plants.map((_, i) => {
          const d = document.createElement("details"), b = (k, off) => `<button type="button" data-do="${k}" aria-label="${esc(E[`_${k}`])}" title="${esc(E[`_${k}`])}"${off ? " disabled" : ""}><svg viewBox="0 0 22 22" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${ICON[k]}"/></svg></button>`;
          d.open = this.open === i;
          d.innerHTML = `<summary><svg class="mini" viewBox="-60 -128 120 132" aria-hidden="true"></svg><div><b></b><small></small></div>${b("up", i === 0)}${b("down", i === plants.length - 1)}${b("remove")}</summary>`;
          d.addEventListener("click", (e) => {
            const n = e.target.closest && e.target.closest("[data-do]");
            if (!n) return;
            e.preventDefault(); e.stopPropagation();
            const next = [...this.plants], to = { up: i - 1, down: i + 1 }[n.dataset.do], [p] = next.splice(i, 1);
            if (to !== undefined) next.splice(to, 0, p);
            this.again = true; this._send(next, -1);
          });
          $(".list").append(d);
          const form = formIn(d, (v) => { const next = [...this.plants]; if (!v.entity) return; next[i] = plantFrom(v, next[i], this.rows[i].kind); this._send(next); });
          form.computeLabel = (s) => (s.name === "name" ? this.E.plant_name : /_rgb$/.test(s.name || "") ? this.E._pick : this.E[s.name] || s.title || s.name);
          return { d, form };
        });
      }
      plants.forEach((p, i) => {
        const r = this.rows[i], s = hass.states[p.entity], auto = shortName((s && (s.attributes || {}).friendly_name) || p.entity || "?"), name = p.name || auto, kind = guess(`${name} ${p.entity || ""}`.replace(/_/g, " ")), v = s ? parseFloat(s.state) : NaN, home = homeOf(p.plant || kind, p);
        r.kind = kind;
        r.d.querySelector("b").textContent = name;
        r.d.querySelector("small").textContent = [Number.isNaN(v) ? "-" : `${Math.round(v)}%`, E[`k_${p.plant || kind}`], E[`p_${small && (KINDS[p.plant || kind] || {}).trail ? "tall" : home.place}`], ...(small || home.mount === "none" ? [] : [E[`m_${home.mount}`]])].join(", ");
        const key = [p.plant || kind, home.place, p.color, p.pot_color].join(), form = [p.plant || kind, home.place, isOther("color", p.color), isOther("pot_color", p.pot_color), kind].join();
        if (r.key !== key) { r.key = key; r.d.querySelector(".mini").innerHTML = drawPlant({ plant: p.plant || kind, place: home.place === "tall" ? "ceramic" : home.place, health: 1, moisture: 0.6, color: p.color, pot_color: p.pot_color }).svg; }
        if (r.shape !== form) { r.shape = form; r.form.schema = plantSchema(E, p, kind, small); }
        r.form.hass = hass; r.form.data = { ...toForm(p), name: p.name || "", plant: p.plant || "auto", ...home };
      });
      $(".h span").textContent = `${plants.length} / ${max}`;
      $(".full").hidden = plants.length < max; $(".add").hidden = plants.length >= max; this.add.hass = hass;
    }
  }

  class MaiHaPlantCardEditor extends HTMLElement {
    setConfig(config) { this._config = { ...config, plants: plantsOf(config) }; this._render(); }
    set hass(hass) { this._hass = hass; this._render(); }
    _place() { return (this._hass.config || {}).location_name || ""; }
    _send(config) {
      this._config = tidy(config);
      this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
      this._render();
    }
    _label(s) { const E = this._E, X = TEXTS[this._ui]; return /_rgb$/.test(s.name || "") ? E._pick : X[s.name] ? s.name.replace(/_/g, " ") : E[s.name] || s.title || s.name; }
    _help(s) { const X = TEXTS[this._ui]; return X[s.name] ? `${this._E._default}: ${X[s.name]}` : Calm.help(this._E, s.name); }

    _render() {
      if (!this._config || !this._hass) return;
      const ui = languageOf(this._hass.language), c = this._config;
      if (this._ui !== ui) {
        this._ui = ui; this._E = EDITOR[ui];
        this.innerHTML = `<div class="top"></div><div class="plants"></div><div class="rest"></div>`;
        const $ = (s) => this.querySelector(s);
        this._top = formIn($(".top"), (v) => { const name = v.name || ""; const next = { ...this._config, ...v, name }; if (name === this._place()) delete next.name; this._send(next); });
        this._plants = new PlantList($(".plants"), MAX, (plants) => this._send({ ...this._config, plants }));
        this._rest = formIn($(".rest"), (v) => { const next = { ...this._config, ...v }; for (const k of ["alert_message", "alert_wet_message"]) if (!(k in v)) delete next[k]; this._send(next); });
        const say = (f) => { f.computeLabel = (s) => this._label(s); f.computeHelper = (s) => this._help(s); };
        [this._top, this._rest].forEach(say);
        this._top.schema = topSchema(); this._colors = "";
      }
      this._plants.show(this._hass, c.plants);
      const data = { ...DEFAULTS, ...c };
      this._top.hass = this._rest.hass = this._hass;
      this._top.data = { name: c.name === undefined ? this._place() : c.name || "", show_header: data.show_header };
      const { plants: _p, name: _n, show_header: _s, type: _t, ...rest } = data;
      const colors = `${isOther("alert_color", c.alert_color)} ${isOther("alert_wet_color", c.alert_wet_color)}`;
      if (colors !== this._colors) { this._colors = colors; this._rest.schema = editorSchema(this._E, c); }
      this._rest.data = { ...toForm(rest), states: String(rest.states), texts: rest.texts || {} };
    }
  }

  /* Home Assistant 2026.6 and later: offered in the card picker when you choose a moisture sensor */
  function suggestion(hass, id) {
    const s = hass.states[id];
    return s && isSoil(s) ? { config: { type: `custom:${TAG}`, ...withWeather(hass, { plants: [{ entity: id }] }) } } : null;
  }

  MaiHaPlantCard.lib = { CARD, MAX, TEXTS, TEXT_GROUPS, EDITOR, OPTIONS, DEFAULTS, KINDS, PLACES, MOUNTS, homeOf, plantFrom, COLORS, FLOWER_COLORS, POT_COLORS, HEALTH, stateOf, healthOf, soakOf, limitsOf, lastWatering, guess, shortName, isSoil, findSensors, plantsOf, alertColors, layout, damp, surface, drawPlant, puddle, inkOn, toHexColor, editorSchema, plantSchema, topSchema, toForm, fromForm, tidy, PlantList, suggestion };

  if (!customElements.get(TAG)) {
    /* The line about frost and rain, and the forecast on the back: src/forecast.js */
    customElements.define(TAG, thumbnail(turning(MaiHaPlantCard, "plants", { floor: (card) => (card._L ? (card._L.garden ? "#3b2418" : "#123f42") : "") })));
    customElements.define(`${TAG}-editor`, signed(MaiHaPlantCardEditor));
    addToPicker(CARD, {
      type: TAG,
      documentationURL: "https://github.com/LeonardoGandini/ha-out-in-the-elements/blob/main/docs/plant/README.md",
      getEntitySuggestion: suggestion,
    });
  }
}
