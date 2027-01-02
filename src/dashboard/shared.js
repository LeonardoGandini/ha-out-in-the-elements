/*
 * Shared by the dashboards: Landscape and Dial. Both show the whole weather station and the sky in one picture.
 * They stand on the weather cards (src/weather/shared.js), and take what the other cards can calculate and draw from LIB.
 * build.mjs puts these files in a block of their own, inside the one of the weather cards.
 *
 * Testing project, built with AI. See the README.
 */

/* ------------------------------------------------------------------ */
/* Drawing                                                             */
/* ------------------------------------------------------------------ */
const disc = (g, x, y, r, color) => { g.fillStyle = color; g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); g.fill(); };
function stars(g, w, h, alpha, t, n = 90) {
  if (alpha <= 0.02) return;
  for (let i = 0; i < n; i++) {
    g.fillStyle = rgba("#ffffff", alpha * (0.25 + 0.6 * hash(i + 90)) * (0.82 + 0.18 * Math.sin(t * (0.4 + hash(i)) + i)));
    g.beginPath(); g.arc(hash(i) * w, hash(i + 40) * h, 0.7 + hash(i + 70) * 0.9, 0, TAU); g.fill();
  }
}
/* The moon, flat: a dark disc and its bright part. lit 0 to 1, tilt in degrees from "bright on the right". */
function moonDisc(g, x, y, r, { lit, tilt = 0, on = "#fbe7ae", off = "#39407e" }) {
  if (off) disc(g, x, y, r, off);
  g.save(); g.translate(x, y); g.rotate(tilt * RAD); g.fillStyle = on; g.beginPath(); g.arc(0, 0, r, -Math.PI / 2, Math.PI / 2);
  if (lit < 0.995) g.ellipse(0, 0, r * Math.abs(1 - 2 * lit), r, 0, Math.PI / 2, lit < 0.5 ? -Math.PI / 2 : Math.PI * 1.5, lit < 0.5); else g.arc(0, 0, r, Math.PI / 2, Math.PI * 1.5);
  g.fill(); g.restore();
}
/* A bolt like the one on the icon of the lightning card, h tall, its tip on x, y */
function bolt(g, x, y, h, color) {
  const P = [[402, 42], [306, 172], [370, 172], [352, 254], [452, 120], [388, 120]], k = h / 212;
  g.fillStyle = color; g.beginPath(); P.forEach(([a, b], i) => g[i ? "lineTo" : "moveTo"](x + (a - 352) * k, y + (b - 254) * k)); g.closePath(); g.fill();
}
/* Petals of the wind rose. rose: 16 directions, 4 strengths each, together 1. */
const TONES = ["#c4edf5", "#5fcfd6", "#ffcf5a", "#f8743f"];
function petals(g, x, y, r0, r1, rose, tones = TONES, half = 9.2) {
  const sum = (l) => l.reduce((a, b) => a + b, 0), top = Math.max(...rose.map(sum)), far = (v) => Math.sqrt(r0 ** 2 + (v / top) * (r1 ** 2 - r0 ** 2));
  rose.forEach((parts, i) => {
    const a = (i * 22.5 - 90) * RAD, h = half * RAD; let done = 0;
    if (sum(parts) >= 0.004) parts.forEach((v, j) => { if (v <= 0) return; const from = far(done), to = far(done + v); done += v; g.fillStyle = tones[j]; g.beginPath(); g.arc(x, y, to, a - h, a + h); g.arc(x, y, from, a + h, a - h, true); g.closePath(); g.fill(); });
  });
}
/* Where the wind comes from, as an arrow on the edge pointing inwards */
function pointer(g, x, y, r, deg, size, color) {
  const a = (deg - 90) * RAD, at = (d, side) => [x + d * Math.cos(a) - side * Math.sin(a), y + d * Math.sin(a) + side * Math.cos(a)];
  g.fillStyle = color; g.beginPath(); g.moveTo(...at(r, 0)); g.lineTo(...at(r + size * 1.5, size * 0.78)); g.lineTo(...at(r + size * 1.08, 0)); g.lineTo(...at(r + size * 1.5, -size * 0.78)); g.closePath(); g.fill();
}
/* A canvas that fits its box. DPR: how many dots the screen has for each pixel, fewer on slow devices. */
let DPR = 1;
function fit(canvas, w, h) {
  const W = Math.max(1, Math.round(w * DPR)), H = Math.max(1, Math.round(h * DPR));
  if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
  const g = canvas.getContext("2d"); g.setTransform(DPR, 0, 0, DPR, 0, 0); return g;
}

function glow(g, x, y, r, c, a) {
  if (r <= 0 || a <= 0.004) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, rgba(c, a)); q.addColorStop(0.3, rgba(c, a * 0.45)); q.addColorStop(0.62, rgba(c, a * 0.12)); q.addColorStop(1, rgba(c, 0));
  g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2);
}
/* The full moon as a flat drawing: one light color, the seas in two darker tones, a few bright craters. The seas are where they really are
   (north up, x, y, half width, half height, turn, on a disc with radius 160). Soft spots are added up and cut at a level, so that they melt into each other. */
const SEAS = [[-92, -30, 30, 50, 0.2], [-84, 22, 26, 34, -0.3], [-104, -62, 18, 26, 0.5], [-42, -66, 43, 36, 0], [-14, -58, 22, 20, 0], [30, -54, 27, 23, 0.3], [56, -16, 33, 23, 0.35], [36, -8, 20, 15, 0], [76, -2, 20, 18, 0], [105, -46, 14, 18, 0.2],
  [88, 24, 17, 27, 0.2], [62, 34, 13, 13, 0], [4, -24, 14, 9, 0.2], [-48, 2, 28, 18, 0], [-24, 40, 28, 20, 0.2], [-46, 46, 22, 18, 0], [-76, 58, 15, 16, 0], [-34, -114, 38, 3.4, -0.1], [22, -113, 34, 3.4, 0.14]];
const FACES = {};
function moonFace(size) {
  const n = size > 260 ? 1000 : 300; if (FACES[n]) return FACES[n];
  const make = (w) => { const c = document.createElement("canvas"); c.width = c.height = w; return [c, c.getContext("2d", { willReadFrequently: true })]; }, [spots, s] = make(320), [c, g] = make(n), k = n / 320;
  s.translate(160, 160); s.globalCompositeOperation = "lighter";
  for (const [x, y, a, b, turn] of SEAS) { s.save(); s.translate(x, y); s.rotate(turn); s.scale(a * 1.75, b * 1.75); const q = s.createRadialGradient(0, 0, 0, 0, 0, 1); for (let i = 0; i <= 6; i++) q.addColorStop(i / 6, rgba("#ffffff", 0.62 * (1 - (i / 6) ** 2) ** 2)); s.fillStyle = q; s.fillRect(-1, -1, 2, 2); s.restore(); }
  g.imageSmoothingQuality = "high"; g.drawImage(spots, 0, 0, n, n); const im = g.getImageData(0, 0, n, n), d = im.data, A = hex("#f8eed4"), B = hex("#dfd2b1"), C = hex("#cdbd98"), soft = 255 * (n > 500 ? 0.012 : 0.03), step = (v, at) => clamp((v - 255 * at + soft) / (2 * soft));
  for (let i = 0; i < n * n; i++) { const v = d[i * 4 + 3], one = step(v, 0.215), two = step(v, 0.53); for (let j = 0; j < 3; j++) d[i * 4 + j] = lerp(lerp(A[j], B[j], one), C[j], two); d[i * 4 + 3] = 255; }
  g.putImageData(im, 0, 0); g.scale(k, k); g.translate(160, 160);
  for (const [x, y, r, a] of [[-14, 108, 7, 0.9], [-54, -14, 5.5, 0.85], [-98, -12, 3.6, 0.8], [-116, -46, 3.2, 0.9], [40, 92, 5, 0.35], [70, 74, 7, 0.3], [18, 72, 6, 0.28], [-44, 92, 6, 0.3], [6, 128, 6, 0.3], [96, 74, 5, 0.3]]) disc(g, x, y, r, `rgba(255,251,240,${a})`);
  g.globalCompositeOperation = "destination-in"; disc(g, 0, 0, 159.5, "#000000"); return (FACES[n] = c);
}
/* The moon as it stands in the sky. lit 0 to 1, tilt: where the light comes from, face: how far its north is turned from straight up.
   off: color of the dark side (null: none), shine: light from Earth on it, tint: multiplied over the bright side */
function bigMoon(g, x, y, r, { lit = 1, tilt = 0, face = 0, off = null, shine = 0, tint = null, alpha = 1 } = {}) {
  if (r < 1) return; const pic = moonFace(r * 2 * DPR), put = () => { g.save(); g.rotate(face * RAD); g.imageSmoothingQuality = "high"; g.drawImage(pic, -r, -r, r * 2, r * 2); g.restore(); };
  g.save(); g.translate(x, y); g.globalAlpha *= alpha; if (off) disc(g, 0, 0, r - 0.4, off);
  if (shine > 0.01 && lit < 0.99) { g.save(); g.globalAlpha *= shine; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.clip(); put(); g.globalAlpha = 1; g.globalCompositeOperation = "multiply"; disc(g, 0, 0, r, "#8fa9dc"); g.restore(); }
  if (lit > 0.004) { g.save(); g.beginPath(); if (lit < 0.995) { const a = tilt * RAD; g.save(); g.rotate(a); g.arc(0, 0, r, -Math.PI / 2, Math.PI / 2); g.ellipse(0, 0, r * Math.abs(1 - 2 * lit), r, 0, Math.PI / 2, lit < 0.5 ? -Math.PI / 2 : Math.PI * 1.5, lit < 0.5); g.restore(); } else g.arc(0, 0, r, 0, TAU);
    g.clip(); put(); if (tint) { g.globalCompositeOperation = "multiply"; disc(g, 0, 0, r + 1, tint); } g.restore(); }
  g.restore();
}
/* Earth's shadow on the moon. sx, sy: middle of the shadow from the middle of the moon, U: its size, all in moon radii. Gives back how deep the moon is in it. */
function shadowed(g, x, y, r, { sx, sy, U = 2.7, face = 0 }) {
  const far = Math.hypot(sx, sy), all = ease((U - 0.35 - far) / 1.1), cx = sx * r, cy = sy * r;
  g.save(); g.translate(x, y); g.beginPath(); g.arc(0, 0, r, 0, TAU); g.clip(); g.save(); g.rotate(face * RAD); g.imageSmoothingQuality = "high"; g.drawImage(moonFace(r * 2 * DPR), -r, -r, r * 2, r * 2); g.restore();
  /* The dim ring around the shadow, then the shadow: almost black beside a bright moon, copper once the moon is inside */
  g.globalCompositeOperation = "multiply"; const dim = g.createRadialGradient(cx, cy, r * U, cx, cy, r * (U + 1.6)); dim.addColorStop(0, "rgba(92,74,84,.6)"); dim.addColorStop(1, "rgba(92,74,84,0)"); g.fillStyle = dim; g.beginPath(); g.rect(-r - 1, -r - 1, r * 2 + 2, r * 2 + 2); g.arc(cx, cy, r * U, 0, TAU, true); g.fill();
  const q = g.createRadialGradient(cx, cy, r * Math.max(0, U - 2.5), cx, cy, r * U); for (const [at, dark, copper] of [[0, "#331a20", "#a63a20"], [0.45, "#351b21", "#cf5429"], [0.82, "#3a1f25", "#f58b4c"], [1, "#44282e", "#ffd2a0"]]) q.addColorStop(at, mix(dark, copper, all));
  g.beginPath(); g.arc(cx, cy, r * U, 0, TAU); g.fillStyle = q; g.fill(); g.restore(); return all;
}
/* A bright planet: a point with four thin rays */
function spark(g, x, y, r, c, t = 0) {
  glow(g, x, y, r * 7, c, 0.5); const k = 1 + 0.14 * Math.sin(t * 3); g.fillStyle = rgba(c, 0.85); g.beginPath();
  for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2, l = r * 4.2 * k; g.moveTo(x + r * 0.42 * Math.cos(a + 1.57), y + r * 0.42 * Math.sin(a + 1.57)); g.lineTo(x + l * Math.cos(a), y + l * Math.sin(a)); g.lineTo(x + r * 0.42 * Math.cos(a - 1.57), y + r * 0.42 * Math.sin(a - 1.57)); } g.fill(); disc(g, x, y, r, "#ffffff");
}
/* A curve in the sky with two colors: what is over and what is to come */
const dotted = (g, p, color, w = 1.5, dash = [1, 7]) => { if (p.length < 2) return; g.strokeStyle = color; g.lineWidth = w; g.lineCap = "round"; g.setLineDash(dash); g.beginPath(); curve(g, p); g.stroke(); g.setLineDash([]); };

/* ------------------------------------------------------------------ */
/* What a dashboard is made of                                         */
/* ------------------------------------------------------------------ */
/* The parts: the names in the settings, and the short ones in the code */
const PARTS = { sun: "sun", moon: "moon", temperature: "temp", feels_like: "feels", wind: "wind", rain: "rain", lightning: "bolts", plants: "plants", forecast: "ahead" };
/* The day in quarter hours, and how many plants fit side by side */
const N = 96, MOST = 6;
/* Clouds in percent for the states of a weather entity, for those that don't give a number */
const CLOUDS = { "clear-night": 0, sunny: 0, windy: 20, partlycloudy: 45, "windy-variant": 60, cloudy: 90, lightning: 90, fog: 95, rainy: 95, "lightning-rainy": 95, snowy: 95, "snowy-rainy": 95, hail: 95, pouring: 100 };
/* Events that can take over the scene, the rarest first */
const EVENTS = ["solar", "lunar", "aurora", "iss", "super", "pair", "meteor", "shine"], SIDES = ["n", "ne", "e", "se", "s", "sw", "w", "nw"];
BASE.rain = LIB.rain.toMm; BASE.far = LIB.lightning.toKm;

/* The sensors: names as in the cards of their own */
const { wind_entity, direction_entity, gust_entity } = LIB.wind.SENSORS, { globe_entity, feels_entity, temp_entity, humidity_entity } = LIB.temperature.SENSORS, AIR = { globe_entity, feels_entity, temp_entity, humidity_entity, wind_entity, direction_entity, gust_entity };
const quiet = (w = {}) => ({ kind: w.kind || [], yes: w.yes || /$^/, ...(w.base ? { base: w.base } : {}) }), RAIN = { base: "rain" };
const DASH = {
  /* No main sensor: Home Assistant would offer a whole dashboard for every single one */
  sensors: Object.fromEntries(Object.entries({ ...AIR, rate_entity: RAIN, daily_entity: RAIN, weekly_entity: RAIN, monthly_entity: RAIN, strikes_entity: {}, distance_entity: { base: "far" }, time_entity: {}, uv_entity: {}, weather_entity: {}, aurora_entity: {}, iss_entity: {} }).map(([k, w]) => [k, quiet(w)])),
  options: { language: LANGUAGES, units: ["auto", "C", "F"], wind_units: ["auto", "km/h", "m/s", "mph", "kn", "bft"], motion: MOTIONS, parts: Object.keys(PARTS), feels_source: ["sun", "shade", "station"], preview_event: ["none", ...EVENTS] },
  defaults: { language: "auto", units: "auto", wind_units: "auto", motion: "full", parts: Object.keys(PARTS), events: "full", feels_source: "sun", globe_size: 60, height: "auto", show_header: true, preview_event: "none", plants: [] },
};
/* Everything that Home Assistant knows and a dashboard can show */
function findAll(hass) {
  const states = Object.values((hass && hass.states) || {}), one = (test) => (states.find((s) => test(s, s.attributes || {})) || {}).entity_id, { rate_entity, daily_entity, weekly_entity, monthly_entity } = LIB.rain.findSensors(hass);
  const found = {
    ...discover(hass, AIR), rate_entity, daily_entity, weekly_entity, monthly_entity, ...LIB.lightning.findSensors(hass),
    uv_entity: one((s, a) => /^sensor\./.test(s.entity_id) && (a.unit_of_measurement === "UV index" || /uv_index|uv_radiation/.test(s.entity_id))), weather_entity: withWeather(hass).weather_entity || one((s) => /^weather\./.test(s.entity_id)),
    aurora_entity: one((s) => /^sensor\..*(aurora|northern_lights|kp_index|k_index)/.test(s.entity_id)), iss_entity: one((s, a) => /^sensor\./.test(s.entity_id) && Array.isArray(a.passes)), plants: LIB.plant.findSensors(hass).slice(0, MOST),
  };
  return Object.fromEntries(Object.entries(found).filter(([, v]) => v && v.length));
}
/* The plants: sensors, or a line with all that the plants card knows about them */
function plantsOf(config) {
  const list = config.plants || [];
  if (!Array.isArray(list)) throw new Error("plants: use a list, one line for each plant");
  if (list.length > MOST) throw new Error(`plants: ${list.length} are too many for one picture, the maximum is ${MOST}`);
  return list.map((p) => (typeof p === "string" ? { entity: p } : { ...p })).filter((p) => p.entity);
}

/* ------------------------------------------------------------------ */
/* Words and numbers, safe to put into a page                          */
/* ------------------------------------------------------------------ */
const say = (text, vars = {}) => esc(text).replace(/\{(\w+)\}/g, (a, k) => (k in vars ? vars[k] : a)), big = (s) => s && s[0].toUpperCase() + s.slice(1);
/* The other way round, for words that are painted */
const plain = (s) => String(s).replace(/<[^>]*>/g, "").replace(/&(amp|lt|gt|quot|#39);/g, (a, k) => ({ amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'" })[k]);
class Words {
  constructor(card) { this.card = card; }
  /* Words of the dashboards, and words that another card has already */
  t(k, vars) { return say(this.card._raw(k), vars); }
  of(id, k, vars) { return say(this.card._config.texts[k] || LIB[id].TEXTS[this.card._lang()][k] || "", vars); }
  num(v, digits = 0) { return this.card._number(v, digits); }
  /* A temperature, and the difference between two */
  deg(v, digits = 1) { return this.card._deg(v, digits); }
  gap(v, digits = 1) { return this.card._diff(Math.abs(v), digits, false); }
  /* Wind comes in km/h */
  get wind() { const c = this.card, u = c._config.wind_units, s = c._unitOf(c._config.wind_entity); return u !== "auto" ? u : SPEED[s] ? s : /^kt/i.test(s) ? "kn" : "km/h"; }
  speed(v, bare) { const u = this.wind, n = u === "bft" ? `${LIB.wind.beaufort(v / 3.6)}` : this.num((v / 3.6) * SPEED[u], u === "m/s" && v < 36 ? 1 : 0); return bare ? n : `${n}\u00a0${this.windUnit}`; }
  get windUnit() { return this.wind === "bft" ? "Bft" : this.wind; }
  force(v) { return this.of("wind", `force_${LIB.wind.beaufort(v / 3.6)}`); }
  /* Rain comes in mm, distances in km. Inches and miles when the sensors use them. */
  get inches() { const c = this.card; return ["daily_entity", "rate_entity", "weekly_entity", "monthly_entity"].some((k) => /^in/i.test(c._unitOf(c._config[k]))); }
  mm(v, more = "") { return this.inches ? `${this.num(v / 25.4, 2)}\u00a0in${more}` : `${this.num(v, v < 10 ? 1 : 0)}\u00a0mm${more}`; }
  get miles() { return /^mi/i.test(this.card._unitOf(this.card._config.distance_entity)) || (this.card._hass.config || {}).unit_system?.length === "mi"; }
  km(v) { return this.miles ? `${this.num(v / 1.609344)}\u00a0mi` : `${this.num(v)}\u00a0km`; }
  /* A direction, as the moon card and the wind card write it */
  side(az) { return this.of("lunar", `dir_${SIDES[LIB.wind.point(az)]}`); }
  from(D) { return this.of("wind", SIDES[LIB.wind.point(D.wind.from)]); }
  wind_from(D) { return D.wind.known ? this.of("wind", "detail", { from: this.from(D), name: LIB.wind.NAMES[LIB.wind.point(D.wind.from)] }) : ""; }
  gusts(D) { return known(D.wind.gust) ? big(this.of("wind", "gusts", { gust: this.speed(D.wind.gust) })) : ""; }
  humid(D) { return known(D.temp.humid) ? this.of("temperature", "humidity", { humidity: `${this.num(D.temp.humid)}%` }) : ""; }
  feels(D) { return this.of("temperature", `feels_${LIB.temperature.levelOf(D.feels.now)}`); }
  /* The two things that matter most for what the temperature feels like */
  why(D) {
    const F = D.feels, T = (k, v) => this.of("temperature", k, { n: this.gap(v, 0) }), d = F.now - D.temp.now; if (F.station) return this.of("temperature", "why_station");
    const list = [[F.sun, "sun_adds", "sky_takes"], [F.wind, "", "wind_takes"], [F.damp, "damp_adds", D.temp.humid < 45 ? "dry_takes" : ""]].map(([v, up, down]) => ({ v: Math.abs(v), k: v > 0 ? up : down })).filter((q) => q.k && q.v >= 0.95).sort((a, b) => b.v - a.v).slice(0, 2).map((q) => T(q.k, q.v)).join(", ");
    return list ? big(list) : Math.abs(d) < 0.95 ? this.of("temperature", "why_none") : T(d < 0 ? "why_colder" : "why_warmer", d);
  }
  /* Warmer or colder than yesterday, in one line */
  diff(D) { const d = D.temp.diff; return !known(d) ? "" : Math.abs(d) < 0.5 ? this.t("same") : this.t(d > 0 ? "warmer" : "colder", { n: this.gap(d) }); }
  strikes(n) { return this.t(n === 1 ? "strikes_one" : "strikes_many", { n: this.num(n) }); }
  /* Lightning in up to three lines, the first one big: how far while the storm is there, how many once it is over */
  bolts(D, all = true) {
    const B = D.bolts, last = this.of("lightning", "detail_last_today", { last: D.clock(B.last.t) }), list = B.active ? [B.last.known ? this.t("away", { distance: this.km(B.last.km) }) : this.strikes(B.count), this.of("lightning", B.word), B.last.known ? this.strikes(B.count) : last] : [this.strikes(B.count), last];
    return list.slice(0, all ? 3 : 2);
  }
  /* When the sun and the moon come and go. Not every day has a sunset, not everybody a UV sensor. */
  sun(D) { const S = D.sun, time = known(S.set) && S.set > D.now ? D.clock(S.set) : "", uv = known(S.uv) ? this.num(S.uv) : ""; return time ? this.t(uv ? "sun_uv" : "sun_sets", { uv, time }) : uv ? `${this.of("solar", "uv_label")} ${uv}` : ""; }
  /* How much of the moon is lit, and when it goes or comes */
  lit(D, all) { const M = D.moon, n = Math.round(M.lit * 100); return all && M.next ? this.t(M.next.up ? "lit_rises" : "lit_sets", { n, time: D.clock(M.next.t) }) : this.t("moon_lit", { n }); }
  moon(up, t) { return `${this.of("lunar", up ? "field_moonrise" : "field_moonset")} ${this.card._time(t, this.card._tz)}`; }
  /* The next full moon, or the next new one when it is full now */
  month(D) { const M = D.moon, dark = M.lit > 0.985, when = dark ? M.fresh : M.full; return when ? this.of("lunar", dark ? "month_new" : "month_full", { date: D.dayOf(when.t ?? when) }) : ""; }
  /* The picture in words, for people who don't see it */
  aloud(D, K) { return plain([[D.place, D.time].filter(Boolean).join(", "), D.event && K.sky * K.moon > 0.5 ? `${D.event.name}, ${D.event.at(D.now).line}` : "", K.temp > 0.5 && `${this.of("temperature", "step_air")} ${this.deg(D.temp.now)}`, K.feels > 0.5 && `${this.of("temperature", "feels_like")} ${this.deg(D.feels.now)}`, K.wind > 0.5 && `${this.force(D.wind.now)}, ${this.speed(D.wind.now)}`, K.rain > 0.5 && known(D.rain.today) && (D.rain.today > 0.05 ? this.t("rain_total", { n: this.mm(D.rain.today) }) : this.t("rain_none")), K.bolts > 0.5 && this.strikes(D.bolts.count), K.moon > 0.5 && D.moon.height > 0 && `${D.moon.name}, ${this.lit(D)}`].filter(Boolean).join(". ")); }
  /* The weather in one line, for the bottom of an event: [name, value, sensor] */
  brief(D, K, wide = true) {
    const c = this.card._config, R = D.rain, rain = R.now ? [this.t("rain_right"), this.mm(R.now, "/h"), c.rate_entity] : known(R.week) ? [wide ? this.t("rain_week_long") : this.of("rain", "field_week"), this.mm(R.week), c.weekly_entity] : known(R.today) ? [this.of("rain", "field_today"), this.mm(R.today), c.daily_entity] : null;
    return [K.temp > 0.5 && [this.humid(D) || this.of("temperature", "step_air"), this.deg(D.temp.now), c.temp_entity], K.feels > 0.5 && [this.of("temperature", "feels_like"), this.deg(D.feels.now), c.globe_entity], K.wind > 0.5 && [(wide && this.wind_from(D)) || (D.wind.known ? big(this.from(D)) : this.force(D.wind.now)), this.speed(D.wind.now), c.wind_entity], K.rain > 0.5 && rain].filter(Boolean);
  }
}

/* ------------------------------------------------------------------ */
/* The sky                                                             */
/* ------------------------------------------------------------------ */
const wrap180 = (d) => ((((d + 180) % 360) + 360) % 360) - 180;
/* Where a direction lies on the way across the sky, from 0 to 1: a quarter for east, three quarters for west. What is highest in the north, as the sun is in the other half of the world, goes from left to right, too. */
const along = (az, north) => (north ? 180 - wrap180(az) : az) / 360;
/* Height and direction of a point among the stars: right ascension and declination in degrees */
function starAt(ms, lat, lon, ra, dec) {
  const H = (280.46061837 + 360.98564736629 * (ms / DAY - 10957.5) + lon - ra) * RAD, f = lat * RAD, d = dec * RAD, el = Math.asin(Math.sin(f) * Math.sin(d) + Math.cos(f) * Math.cos(d) * Math.cos(H));
  return { el: el / RAD, az: (Math.atan2(-Math.cos(d) * Math.sin(H), Math.sin(d) * Math.cos(f) - Math.cos(d) * Math.cos(H) * Math.sin(f)) / RAD + 360) % 360 };
}
function planetAt(name, ms, lat, lon) {
  const L = LIB.lunar, p = L.planetGeo(name, L.centuries(ms)), ob = 23.4367 * RAD, l = p.lam * RAD, b = p.bet * RAD, dec = Math.asin(Math.sin(b) * Math.cos(ob) + Math.cos(b) * Math.sin(ob) * Math.sin(l)), ra = Math.atan2(Math.sin(l) * Math.cos(ob) - Math.tan(b) * Math.sin(ob), Math.cos(l));
  return starAt(ms, lat, lon, ra / RAD, dec / RAD);
}
/* The way of the moon from rising to setting, for the night it is up now or comes up next */
function nightOf(now, lat, lon) {
  const L = LIB.lunar, turns = L.moonTimes(now - 26 * HOUR, now + 40 * HOUR, lat, lon), up = L.moonEl(now, lat, lon) > -0.833, rise = up ? turns.filter((q) => q.up && q.t <= now).pop() : turns.find((q) => q.up && q.t > now), set = rise && turns.find((q) => !q.up && q.t > rise.t);
  if (!set) return { north: lat < 0 }; const way = Array.from({ length: 61 }, (_, i) => { const t = lerp(rise.t, set.t, i / 60), m = L.moon(t, lat, lon); return { t, az: m.az, el: m.el }; }), top = way.reduce((a, q) => (q.el > a.el ? q : a));
  return { rise: rise.t, set: set.t, way, north: Math.cos(top.az * RAD) > 0 };
}
/* When an event is worth the whole picture: from, to. An eclipse gets an hour before it starts, a pass of the space station five minutes. */
function timesOf(e) {
  if (e.id === "aurora") return [-Infinity, Infinity]; if (e.id === "iss") return [e.start - 5 * MIN, e.end + 20e3];
  if (e.id === "lunar") return [Math.max(e.u1, e.start) - HOUR, Math.min(e.u4, e.end) + 10 * MIN]; if (e.id === "solar") return [e.start - HOUR, e.end + 10 * MIN];
  return [e.start - (e.id === "super" ? 30 * MIN : 0), e.end];
}

/* An event as the dashboards draw it. from and to: the stretch of time that a time lapse shows. begin: from then on it is really there.
   at(t): everything that changes with the time. marks: the moments worth a word. Every text is safe to put into a page. */
function eventOf(e, { now, lat, lon, tz, W, clock }) {
  const L = LIB.lunar, moon = (t) => L.moon(t, lat, lon), own = (k, v) => W.of("lunar", k, v), id = e.id, height = (v) => W.t("high", { height: Math.round(v) }), where = (az, el) => W.t("where", { direction: W.side(az), height: Math.round(el) }), look = (az, el) => W.t("look", { direction: W.side(az), height: Math.round(el) }), all = { id, uid: e.uid, e, color: L.COLORS[id] };
  if (id === "aurora") return { ...all, name: own(lat < 0 ? "ev_aurora_south" : "ev_aurora"), from: now - 90 * MIN, to: now + 150 * MIN, begin: -Infinity, best: now, live: true, kp: (e.level / e.max) * 9, need: (e.needed / e.max) * 9, level: e.max > 9 ? `${W.num(e.level)}%` : W.num(e.level, 1), percent: e.max > 9, look: { az: lat < 0 ? 170 : 350, el: 25 }, marks: [],
    facts: [own("aurora_a", { level: e.max > 9 ? `${W.num(e.level)}%` : W.num(e.level, 1), needed: e.max > 9 ? `${W.num(e.needed)}%` : W.num(e.needed) }), own("aurora_b", { direction: own(lat < 0 ? "dir_s" : "dir_n") })], at: (t) => ({ line: W.t("visible"), power: 0.75 + 0.25 * Math.sin((t - now) / (17 * MIN)) }) };
  if (id === "iss") {
    const v = ([az, el]) => [Math.cos(el * RAD) * Math.sin(az * RAD), Math.cos(el * RAD) * Math.cos(az * RAD), Math.sin(el * RAD)], [A, M, B] = [v(e.from), v(e.top), v(e.to)], c = M.map((m, i) => 2 * m - (A[i] + B[i]) / 2), side = (p) => W.side(p[0]);
    const way = (k) => { const p = A.map((a, i) => (1 - k) ** 2 * a + 2 * k * (1 - k) * c[i] + k * k * B[i]), n = Math.hypot(...p) || 1; return { az: (Math.atan2(p[0], p[1]) / RAD + 360) % 360, el: Math.asin(clamp(p[2] / n, -1, 1)) / RAD }; };
    return { ...all, name: own("ev_iss"), from: e.start - 20e3, to: e.end + 20e3, begin: e.start - 20e3, best: e.max, start: e.start, end: e.end, way, look: { az: way(0.5).az, el: 40 }, facts: [own("iss_a", { minutes: Math.max(1, Math.round((e.end - e.start) / MIN)), height: Math.round(e.top[1]) }), own("iss_ground", { from: side(e.from), to: side(e.to) })], marks: [[e.start, big(side(e.from))], [e.max, height(e.top[1])], [e.end, big(side(e.to))]],
      at: (t) => { const k = clamp((t - e.start) / (e.end - e.start)), p = way(k); return { k, ...p, on: t >= e.start && t <= e.end, line: t < e.start ? W.t("rises_at", { time: clock(e.start) }) : t > e.end ? W.t("gone") : where(p.az, p.el) }; } };
  }
  const best = clamp(e.max || e.t, e.start, e.end), m0 = moon(best), pad = (e.end - e.start) * 0.06, base = { ...all, best, start: e.start, end: e.end, begin: e.start, from: e.start - pad, to: e.end + pad }, even = (a, b) => (n) => Array.from({ length: n }, (_, i) => lerp(a, b, i / (n - 1)));
  if (id === "lunar") {
    const spot = (t) => { const d = e.sep(t), q = Math.sqrt(Math.max(0, d * d - e.low * e.low)) * (t < e.max ? -1 : 1), m = moon(t), a = m.face * RAD; return { sx: q * Math.cos(a) - e.low * Math.sin(a), sy: q * Math.sin(a) + e.low * Math.cos(a), U: e.umbra, face: m.face, az: m.az, el: m.el }; };
    return { ...base, name: own(e.total ? "ev_lunar_total" : "ev_lunar_partial"), begin: Math.max(e.u1, e.start), from: e.u1 - 12 * MIN, to: e.u4 + 12 * MIN, look: { az: m0.az, el: m0.el }, facts: [look(m0.az, m0.el), W.t("no_glasses")], marks: [[e.u1, W.t("starts")], [e.u2, W.t("copper")], [e.u3, W.t("light_back")], [e.u4, W.t("over")]].filter((q) => q[0]), row: even(e.u1, e.u4), note: W.t("note_shadow"),
      at: (t) => ({ ...spot(t), line: t < e.u1 ? own("lunar_before", { start: clock(e.u1) }) : t > e.u4 ? own("lunar_after", { end: clock(e.u4) }) : e.u2 && t >= e.u2 && t <= e.u3 ? own("lunar_total", { total_end: clock(e.u3) }) : own(t < e.max ? "lunar_in" : "lunar_out"), dark: ease(1.6 - Math.max(0, e.sep(t) - e.umbra + 1)) }) };
  }
  if (id === "solar") {
    const spot = (t) => { const b = L.bite(t, lat, lon); return { bx: b.x, by: -b.y, k: b.k, covered: b.covered, el: b.el }; }, sun = sunAt(best, lat, lon);
    return { ...base, name: own("ev_solar"), look: { az: sun.azimuth, el: sun.height }, facts: [look(sun.azimuth, sun.height), W.t("glasses")], marks: [[e.start, W.t("starts")], [best, `${Math.round(e.covered * 100)}%`], [e.end, W.t("over")]], row: even(e.start, e.end),
      at: (t) => { const b = spot(t); return { ...b, dark: ease((b.covered - 0.35) / 0.65), line: t < e.start ? own("solar_before", { start: clock(e.start) }) : t > e.end ? own("solar_after", { end: clock(e.end) }) : own("solar_during", { covered: Math.round(b.covered * 100) }) }; } };
  }
  if (id === "super") {
    const here = moon(clamp(now, e.start, e.end));
    return { ...base, name: own("ev_super"), best: Math.min(e.start + 2.1 * HOUR, (e.start + e.end) / 2), long: 34, from: e.start - 10 * MIN, to: e.end + 5 * MIN, look: { az: here.az, el: here.el }, small: e.km / e.far.km, facts: [own("super_a", { percent: Math.round((e.far.km / e.km - 1) * 100) }), W.t("away", { distance: W.km(e.km) })], marks: [[e.start, own("label_rises")], [(e.start + e.end) / 2, own("label_top")], [e.end, W.t("sets")]], span: [e.start, e.end], note: W.t("note_smallest"),
      at: (t) => { const m = moon(t); return { ...m, line: t < e.start ? W.t("rises_at", { time: clock(e.start) }) : where(m.az, Math.max(0, m.el)) }; } };
  }
  if (id === "shine") return { ...base, name: own("ev_shine"), from: e.start, to: e.end, look: { az: e.az, el: 12 }, facts: [own("shine_a"), W.t("moon_lit", { n: Math.round(m0.lit * 100) })], marks: [[e.start, W.t("from")], [e.end, W.t("until")]], at: (t) => ({ ...moon(t), line: own(e.evening ? "shine_evening" : "shine_morning", { direction: W.side(e.az) }) }) };
  if (id === "meteor") {
    const hours = Array.from({ length: 29 }, (_, i) => { const t = e.night.dusk + ((e.night.dawn - e.night.dusk) * i) / 28; return { t, rate: e.rate(t) }; });
    return { ...base, name: own(`shower_${e.shower}`), from: e.start - 2 * HOUR, to: e.end + 0.5 * HOUR, hours, look: { az: 45, el: 45 }, facts: [own("meteor_b", { rate: Math.round(e.best), moon_lit: Math.round(e.lit * 100) }), W.t("lie_back")], marks: [[e.start, W.t("best_from")], [e.end, W.t("until")]], span: [hours[0].t, hours[28].t], at: (t) => ({ ...starAt(t, lat, lon, ...e.radiant), rate: e.rate(t), line: own("meteor_a", { start: clock(e.start), end: clock(e.end) }) }) };
  }
  const [p, q] = e.planets;
  return { ...base, name: own("ev_pair", { planet1: own(`planet_${p}`), planet2: own(`planet_${q}`) }), names: [own(`planet_${p}`), own(`planet_${q}`)], from: e.start, to: e.end, look: { az: e.az, el: 20 }, facts: [own("pair_a", { separation: W.num(e.sep, 1) }), W.t("moon_wide"), W.t("binoculars")], marks: [[e.start, W.t("from")], [e.end, W.t("until")]], sep: e.sep,
    at: (t) => ({ a: planetAt(p, t, lat, lon), b: planetAt(q, t, lat, lon), line: own(e.evening ? "pair_evening" : "pair_morning", { direction: W.side(e.az), start: clock(e.start), end: clock(e.end) }) }) };
}
/* The next thing worth a look, for one line of text */
function soonOf(list, { now, tz, W, clock }) {
  const e = list.filter((q) => q.end > now && q.start < now + 10 * DAY).sort((a, b) => a.start - b.start)[0]; if (!e) return null;
  const L = LIB.lunar, own = (k, v) => W.of("lunar", k, v), planet = (k) => own(`planet_${k}`), days = L.dayNumber(e.allDay ? e.t : e.start, tz) - L.dayNumber(now, tz), time = clock(e.start);
  const name = { lunar: () => own(e.total ? "ev_lunar_total" : "ev_lunar_partial"), meteor: () => own(`shower_${e.shower}`), pair: () => own("ev_pair", { planet1: planet(e.planets[0]), planet2: planet(e.planets[1]) }), occ: () => own("ev_occ", { planet: planet(e.planet) }), season: () => own(`ev_season_${["spring", "summer", "autumn", "winter"][e.quarter]}`) }[e.id];
  return { id: e.id, color: L.COLORS[e.id], name: name ? name() : own(`ev_${e.id}`), when: e.allDay && days <= 1 ? W.t(days < 1 ? "today" : "tomorrow") : e.start <= now ? W.t("now_until", { time: clock(e.end) }) : days === 0 ? W.t("today_at", { time }) : days === 1 ? W.t("tomorrow_at", { time }) : W.t("in_days", { n: days }) };
}


/* ------------------------------------------------------------------ */
/* The card every dashboard starts from. It brings a Scene:            */
/*   new Scene(host, card)  builds its page inside host                */
/*   data(D)                takes new values                           */
/*   need(w, room, K)       the height it needs for a width            */
/*   size(w, h)             takes its size                             */
/*   frame(dt, K, V)        one picture. K: how much of each part is   */
/*                          there (0 to 1), V: the same for each look  */
/* ------------------------------------------------------------------ */
/* No card is ever higher than this, whatever happens around it */
const LIMIT = 4000;
/* In the card picker it is a small picture of the wide layout, drawn this wide */
const WIDE = 860;
const STAGE = `
  :host{display:block;font-family:var(--elements-font,inherit)}:host([fits]),:host([fits]) ha-card{height:100%}:host([thumb]){height:${THUMB}px}:host([thumb]) ha-card{width:${WIDE}px;transform-origin:0 0}
  *{box-sizing:border-box;min-width:0}[hidden]{display:none!important}
  ha-card{position:relative;display:block;overflow:hidden;transition:none}
  .stage{position:absolute;left:0;top:0;right:0;bottom:0;overflow:hidden;transform-origin:0 0;color:#fff;background:#0b1a38}
  .stage p,.stage h1,.stage h2,.stage h3{margin:0;font-weight:400}
  .msg{padding:16px;font-size:14px;line-height:1.45}
  [data-e]{cursor:pointer}:focus-visible{outline:2px solid #8fe0f5;outline-offset:2px}
  .days svg{display:block;width:28px;height:28px;margin:0 0 2px -3px}.days .c{fill:#fff}.days .l{fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round}
`;
/* Round corners, for tablets that are too old to know them */
const pill = (g, x, y, w, h, r) => (g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h));
const tap = (id) => (id ? ` data-e="${esc(id)}" role="button" tabindex="0"` : "");
class Dashboard extends WeatherCard {
  constructor() {
    super();
    const root = this.shadowRoot, { Scene } = this.constructor;
    root.innerHTML = `<style>${STAGE}${Scene.CSS}</style><ha-card><div class="stage" id="stage"></div><div class="msg" id="msg" hidden></div></ha-card>`;
    this._$ = { card: root.querySelector("ha-card"), stage: root.getElementById("stage"), msg: root.getElementById("msg") };
    this.W = new Words(this); this._memo = {}; this._read = 0; this._pace = []; this._dots = 1; this.scene = new Scene(this._$.stage, this);
  }

  /* ---- Home Assistant card API ---- */
  setConfig(config) {
    const plants = plantsOf(config || {}), { height } = config || {};
    if (known(height) && height !== "" && height !== "auto" && !(+height >= 200)) throw new Error(`height: "${height}" is not valid. Use auto, or a number of pixels from 200`);
    this._plants = plants; this._read = 0; super.setConfig(config); this._space();
  }
  set hass(hass) {
    const old = this._hass; super.hass = hass;
    if (old && (this._plants || []).some((p) => old.states[p.entity] !== hass.states[p.entity])) this._update();
  }
  /* A dashboard is as wide as it can be */
  getGridOptions() { return { columns: "full", min_columns: 6, rows: "auto", min_rows: 6 }; }
  static getStubConfig(hass) { return findAll(hass); }

  /* Home Assistant says what kind of place it is: "panel", "grid" for the sections, or nothing */
  get layout() { return this._layout; }
  set layout(v) { if (v !== this._layout) { this._layout = v; this._space(); } }

  /* ---- Life cycle ---- */
  connectedCallback() {
    this._place = null; this.toggleAttribute("thumb", !!this._thumb); this._$.card.style.transform = ""; super.connectedCallback(); this._ro.observe(this._$.card);
    /* On a phone the window gets higher while somebody scrolls down. That is no reason to change anything. */
    this._again = () => { const p = this._place; if (!p || p.view !== window.innerWidth || !document.documentElement.scrollTop) this._space(); };
    window.addEventListener("resize", this._again); this._space();
    /* What is above the card may still be on its way */
    this._looks = [300, 1500].map((ms) => setTimeout(() => this._space(), ms));
  }
  disconnectedCallback() { super.disconnectedCallback(); window.removeEventListener("resize", this._again); (this._looks || []).forEach(clearTimeout); clearTimeout(this._late); this._late = 0; cancelAnimationFrame(this._soon); }
  _watch() { const c = this._config; if (c && this._hass && this.isConnected) this._forecast.watch(this._hass, c.parts.includes("forecast") ? c.weather_entity : null); }

  /* ---- Its size ----
     The card says how high it is, in pixels, and nothing around it can change that. The number comes from its width, the window, its place on the page
     and the settings, never from the height that it has at the moment, and never from "100%": the card gallery, edit mode and the sections make their boxes
     as high as the card, plus a border or a bar. A card that follows its box there grows and grows. Only in a section with a fixed number of rows ("fits")
     the box has a height of its own: the card fills it, but never gets higher than these rows. */
  _sized() { cancelAnimationFrame(this._soon); this._soon = requestAnimationFrame(() => { const p = this._place; if (!p || this._thumb || p.w !== this._$.card.clientWidth) return this._space(); p.h = 0; this._show(); }); }
  _show() { if (this.D) { this._paint(0); this._run(); } else this._update(); }
  _space() {
    const { card } = this._$, c = this._config, w = card.clientWidth; if (!c || !w || !this.isConnected) return;
    const small = this._thumb ? this.clientWidth / card.offsetWidth : 0; if (this._thumb && !small) return; if (small) card.style.transform = `scale(${small})`;
    const own = small ? Math.round(THUMB / small) : +c.height || 0, rows = own ? 0 : this._rows(), view = window.innerWidth, at = [view, window.innerHeight, own, rows].join(), now = Date.now(), old = this._place && this._place.at === at ? this._place : { since: now, turns: 0, hold: 0 }, { last } = old;
    const p = (this._place = { ...old, at, view, w, own, rows, h: 0, edge: card.offsetHeight - card.clientHeight, fill: own || rows ? 0 : this._rest(w) });
    /* A scroll bar takes some of the width. That may change the height, and that may take the scroll bar away again, many times in a second: then the card stays as high as it was. */
    if (old.w && old.w !== w) {
      const back = last && last.w === w && last.fill === p.fill && Math.abs(old.w - w) <= 20 && now - old.since < 400;
      Object.assign(p, { since: now, turns: back ? old.turns + 1 : 0, last: { w: old.w, tall: old.tall, fill: old.fill } }); if (p.turns > 2) p.hold = Math.max(old.tall, last.tall);
    }
    this._width = w; this._show();
  }
  /* A section with a fixed number of rows: this high */
  _rows() {
    const c = this._config, n = +((c.grid_options || {}).rows ?? (c.layout_options || {}).grid_rows); if (this.layout !== "grid" || !(n > 0)) return 0;
    const css = getComputedStyle(this), px = (name, or) => { const v = parseFloat(css.getPropertyValue(name)); return Number.isNaN(v) ? or : v; }, gap = px("--row-gap", 8); return Math.round(Math.max(n, this.getGridOptions().min_rows) * (px("--row-height", 56) + gap) - gap);
  }
  /* The rest of the window below its upper edge, when it stands at the top of a view and goes nearly from side to side. The way up leads out of every shadow root.
     In a dialog, such as the gallery or the settings, the window is not its place. */
  _rest(w) {
    const page = document.documentElement, tall = Math.min(page.clientHeight, LIMIT); let top = this.getBoundingClientRect().top, under = 0;
    for (let n = this; (n = n.assignedSlot || n.parentNode || n.host);) if (n.nodeType === 1) {
      const s = getComputedStyle(n); if (this.layout !== "panel" && (n.localName === "dialog" || s.position === "fixed")) return 0;
      top += n.scrollTop; for (const k of ["paddingBottom", "borderBottomWidth", "marginBottom"]) under += parseFloat(s[k]) || 0;
    }
    return top < tall * 0.35 && w > page.clientWidth * 0.6 ? Math.max(0, Math.floor(tall - Math.max(0, top) - under)) : 0;
  }
  _measure() {
    const p = this._place, { scene } = this, { card, stage } = this._$; if (!p) return;
    /* Its height. With rows the section gives it (0 here). If that doesn't reach the card, it takes the same number itself. */
    let tall = p.own || (p.alone ? p.rows : 0);
    if (!p.own && !p.rows) {
      const need = Math.min(LIMIT / 2, Math.ceil(scene.need(p.w, Math.max(0, p.fill - p.edge)) + p.edge)) || 600;
      /* On a wide screen that is only a little too low, everything gets a little smaller instead of scrolling */
      tall = Math.max(p.fill, p.w >= 820 && p.fill > need * 0.85 ? 0 : need, need > p.hold - 60 ? p.hold : 0);
    }
    if (tall !== p.tall) { p.tall = tall; p.h = 0; Object.assign(card.style, tall ? { height: `${tall}px`, maxHeight: "" } : { height: "", maxHeight: `${p.rows}px` }); this.toggleAttribute("fits", !tall); }
    /* What is left of it for the picture, inside of the border */
    if (!p.h) { p.h = card.clientHeight; if (p.rows && !p.alone && p.h < 40) { p.alone = true; return this._measure(); } }
    const H = Math.max(p.h, 200), z = this._zoom(p.w, H), W = Math.round(p.w / z), h = Math.round(H / z);
    if (W !== scene.w || h !== scene.h || z !== scene.z) {
      this._view = { h: p.h }; this._pace = []; scene.z = z; stage.style.setProperty("--vw", `${W / 100}px`); stage.style.setProperty("--vh", `${h / 100}px`);
      Object.assign(stage.style, z < 1 ? { right: "auto", bottom: "auto", width: `${W}px`, height: `${h}px`, transform: `scale(${p.w / W})` } : { right: "", bottom: "", width: "", height: "", transform: "" }); scene.size(W, h);
    }
    scene.lay();
  }
  /* A place with a fixed height that is too small for everything: the whole picture gets smaller, instead of words on top of each other */
  _zoom(w, h) {
    const key = `${w} ${h}`, fits = (z) => { const H = Math.round(h / z); return this.scene.need(Math.round(w / z), H) <= H + 2; }, old = this._zoomed; if (old && old.key === key && fits(old.z)) return old.z;
    let z = 1; while (z > 0.4 && !fits(z)) z = Math.round((z - 0.05) * 100) / 100; this._zoomed = { key, z }; return z;
  }

  /* ---- What it has to load. The strikes and their distance are steps, not averages. ---- */
  want(now, tz) {
    const c = this._config, on = (k) => c.parts.includes(k), early = Math.min(dayStart(now, tz), now - DAY) - 15 * MIN, list = [], add = (key, from, raw) => { if (c[key]) list.push({ id: c[key], from, raw }); };
    if (on("temperature") || on("feels_like")) add("temp_entity", dayStart(now, tz, c.preview_event === "none" ? -2 : -3) - (c.preview_event === "none" ? 15 * MIN : 0));
    if (on("feels_like")) { if (c.feels_source === "station") add("feels_entity", early); add("humidity_entity", early); if (!on("wind")) add("wind_entity", early); if (c.feels_source === "sun") add("globe_entity", early); }
    if (on("wind")) { add("wind_entity", early); add("direction_entity", now - DAY, true); }
    if (on("rain")) add("rate_entity", early);
    if (on("lightning")) { add("strikes_entity", early, true); add("distance_entity", early, true); }
    return list;
  }
  _even(id, list, now) {
    const c = this._config; if (id !== c.strikes_entity && id !== c.distance_entity) return super._even(id, list, now);
    return list.map((s) => ({ t: (s.lu || s.lc) * 1000, v: parseFloat(s.s) })).filter((s) => s.t).map((s) => ({ t: s.t, v: Number.isNaN(s.v) ? null : this._base(id, s.v) }));
  }
  /* Things that change slowly are worked out once */
  _once(name, key, make) { const m = this._memo[name]; if (m && m.key === key) return m.value; const value = make(); this._memo[name] = { key, value }; return value; }

  /* ---- All values, in °C, km/h, mm and km ---- */
  model(real, tz) {
    const c = this._config, W = this.W, S = this._hass.states, L = LIB.lunar, P = this._hass.config || {}, home = known(P.latitude) && known(P.longitude), lat = home ? P.latitude : 50, lon = home ? P.longitude : 10;
    const clock = (t) => (known(t) ? this._time(t, tz) : ""), trial = home && c.preview_event !== "none" ? this._once("trial", [c.preview_event, L.dayNumber(real, tz), lat, lon, tz, c.iss_entity].join(), () => this._trial(c.preview_event, real, lat, lon, tz)) : null, now = trial ? trial.at : real;
    const midnight = dayStart(now, tz), next = dayStart(now, tz, 1), step = (next - midnight) / N, hourOf = (t) => ((t - midnight) / (next - midnight)) * 24, today = parts(now, tz), at = (o) => hourOf(wallTime(today.year, today.month, today.day, o, tz)), grid = (f) => Array.from({ length: N + 1 }, (_, i) => f(midnight + i * step, i));
    /* A trial shows a night of its own, with the weather of the last days at the same hour */
    const back = trial ? Math.ceil((now - real) / DAY) * DAY : 0, list = (key) => (back ? this._list(key).map((q) => ({ ...q, t: q.t + back })) : this._list(key)), live = (key) => { const v = this._get(key); return back && known(v) ? around(list(key), now) ?? v : v; };
    const day = (l, n = 0) => { const a = n ? dayStart(now, tz, -n) : midnight, b = n ? dayStart(now, tz, 1 - n) : next, half = (b - a) / N / 2; return slots(l, a - half, b + half, N + 1).map((v, i) => (!n && a + i * step > now ? null : v)); };

    /* Temperature: today, yesterday and the day before. Without a sensor the hills are only hills. */
    const T = list("temp_entity"), said = live("feels_entity"), t = live("temp_entity"), rh = live("humidity_entity"), air = known(t), wave = (n) => (_, i) => 5 + 2.4 * Math.sin((i / N) * TAU * 1.3 + n * 1.9) + 1.1 * Math.sin((i / N) * TAU * 3.1 + n);
    const days = air ? [0, 1, 2].map((n) => day(T, n)) : [0, 1, 2].map((n) => grid(wave(n)).map((v, i) => (!n && midnight + i * step > now ? null : v))), here = air ? t : known(said) ? said : days[0].filter(known).pop();
    if (days[0].filter(known).length < 2) days[0] = grid((q) => (q <= now ? here : null));
    const old = air ? around(T, now - DAY, 40 * MIN) : null, span = air ? range(T, midnight, now) : null, ahead = trial ? null : this._ahead(real, tz, step, here), all = [...days.flat(), ...(ahead ? ahead.list : []), here].filter(known);

    /* What it feels like: with the black globe, without it, or as the station says */
    const F = LIB.temperature, speed = live("wind_entity"), globe = c.feels_source === "sun" ? live("globe_entity") : null, size = clamp(+c.globe_size || 60, 20, 400) / 1000, felt = air && known(rh) ? F.perceive(t, rh, speed || 0, globe, size) : null, station = known(said) && (c.feels_source === "station" || !felt);
    const V = day(list("wind_entity")), feels = station ? day(list("feels_entity")) : felt ? (([H, G]) => days[0].map((v, i) => (!known(v) || !known(H[i]) || (known(globe) && !known(G[i])) ? null : F.perceive(v, H[i], V[i] || 0, known(globe) ? G[i] : null, size).feels)))([day(list("humidity_entity")), known(globe) ? day(list("globe_entity")) : null]) : grid(() => null);
    const feel = station ? { now: said, sun: 0, wind: 0, damp: 0, station } : felt ? { now: felt.feels, sun: felt.sun || 0, wind: felt.wind || 0, damp: felt.damp || 0 } : { now: here, sun: 0, wind: 0, damp: 0 };

    /* Wind of now, and the wind rose of the last 24 hours */
    const gust = live("gust_entity"), dir = live("direction_entity"), B = LIB.wind, n = 144, rose = known(speed) && c.direction_entity ? B.roseOf(B.directions(list("direction_entity").filter((q) => known(q.v)), now - DAY, now, n), slots(list("wind_entity"), now - DAY, now, n)) : null;

    /* Rain: the quarter hours of today, and the totals */
    const R = list("rate_entity"), wet = slots(R, midnight, next, N).map((v, i) => (midnight + i * step > now ? null : v)), rate = live("rate_entity"), sum = c.rate_entity && R.length ? (wet.reduce((a, v) => a + (v || 0), 0) * step) / HOUR : null, fell = this._get("daily_entity") ?? sum, week = this._get("weekly_entity"), month = this._get("monthly_entity");

    /* Lightning: the strikes of today */
    const Z = LIB.lightning, time = S[c.time_entity] ? Date.parse(S[c.time_entity].state) : NaN, hits = c.strikes_entity ? Z.toStrikes(list("strikes_entity"), list("distance_entity")).filter((q) => q.t <= now) : [], storm = Z.read({ now, strikes: hits, time: Number.isNaN(time) ? null : time + back, midnight }), bolts = hits.filter((q) => q.t >= midnight).map((q) => ({ t: q.t, n: q.n, km: q.km ?? 20 })), last = hits[hits.length - 1];

    const cloud = this._cloud(rate > 0, storm.active), H = sunAt(now, lat, lon), place = [lat, lon].join(), soon = `${Math.floor(now / (10 * MIN))},${place}`, turn = (from, to, up) => {
      /* The next time that the sun crosses the horizon in one direction */
      for (let a = from; a < to; a += 15 * MIN) if (sunAt(a, lat, lon).height < -0.833 === up && sunAt(a + 15 * MIN, lat, lon).height < -0.833 !== up) { let b = a + 15 * MIN; for (let j = 0; j < 12; j++) { const q = (a + b) / 2; if (sunAt(q, lat, lon).height < -0.833 === up) a = q; else b = q; } return b; }
      return null;
    }, sun = this._once("sun", `${midnight},${place}`, () => { const path = grid((q) => sunAt(q, lat, lon).height), rise = turn(midnight, next, true), set = turn(midnight, next, false); return { path, rise, set, noon: known(rise) && known(set) && set > rise ? (rise + set) / 2 : midnight + path.indexOf(Math.max(...path)) * step }; }), again = this._once("again", soon, () => (H.height < -0.8 ? turn(now, now + 26 * HOUR, true) : null));
    const m = L.moon(now, lat, lon), moon = this._once("moon", soon, () => ({ ...nightOf(now, lat, lon), next: L.moonTimes(now, now + 30 * HOUR, lat, lon)[0] })), ring = this._once("ring", `${Math.floor(now / HOUR)}`, () => ({
      month: Array.from({ length: 31 }, (_, i) => { const q = L.moon(now + (i - 15) * DAY, lat, lon); return { off: i - 15, lit: q.lit, up: q.age < 180 }; }), full: L.phases(now - DAY / 2, now + 31 * DAY, 180)[0], fresh: L.phases(now - DAY / 2, now + 31 * DAY, 0)[0],
    }));
    const about = { now, lat, lon, tz, W, clock }, events = home ? this._once("events", `${Math.floor(now / (6 * HOUR))},${place},${tz}`, () => { const a = Math.floor(now / (6 * HOUR)) * 6 * HOUR; return L.findEvents(a - 1.2 * DAY, a + 10.5 * DAY, lat, lon, tz); }) : [], hit = trial ? trial.e : home ? this._hit(events, now, H.height, lat, lon) : null, event = hit ? eventOf(hit, about) : null;
    if (event) { event.quiet = !trial && ((!/solar|lunar/.test(event.id) && (cloud >= 0.85 || rate > 0)) || (event.id === "super" && now > event.start + 4 * HOUR)); event.veil = !trial && cloud >= 0.6 ? W.of("lunar", "cloud_note", { clouds: Math.round(cloud * 100) }) : ""; }

    const plants = this._garden(), title = esc(this._title()), date = (o, q = now) => esc(this._day(q, tz, o)), on = { sun: home, moon: home, temp: air, feels: known(felt || said ? feel.now : null), wind: known(speed), rain: [rate, fell, week, month].some(known), bolts: bolts.length > 0, plants: plants.length > 0, ahead: !!ahead };
    if (!Object.values(on).some(Boolean)) return null;
    return {
      now, trial: !!trial, midnight, step, hour: hourOf(now), hourOf, at, night: home ? H.height < -0.8 : false, south: lat < 0, cloud, place: title, time: clock(now), clock, half: this._ampm(), date: date({ weekday: "long", month: "long", day: "numeric" }), month: date({ month: "long" }), dayOf: (q) => date({ month: "long", day: "numeric" }, q), axis: (o) => esc(this._time(wallTime(today.year, today.month, today.day, o, tz), tz, true)), on, plants, event,
      sun: { ...sun, again, height: home ? H.height : 30, uv: this._get("uv_entity") }, sunAt: (q) => sunAt(q, lat, lon).height, moon: { height: m.el, azimuth: m.az, lit: m.lit, tilt: m.tilt, face: m.face, age: m.age, name: W.of("lunar", L.moonPhase(m.age)), ...moon, ...ring }, soon: event || !home ? null : soonOf(events, about, lat),
      temp: { now: here, days, lo: Math.min(...all), hi: Math.max(...all), diff: known(old) ? t - old : null, max: span ? Math.max(span.max.v, t) : here, min: span ? Math.min(span.min.v, t) : here, humid: rh }, feels: { ...feel, list: feels }, ahead: ahead || { list: grid(() => null), days: [], later: [] },
      wind: { now: (speed || 0) * 3.6, gust: known(gust) ? gust * 3.6 : null, blow: Math.max(known(gust) ? gust : (speed || 0) * 1.5, speed || 0) * 3.6, from: known(dir) ? dir : 270, known: known(dir), rose },
      rain: { now: rate || 0, list: wet, today: fell, week, month, deep: Math.max(month ?? 0, (week ?? 0) * (known(month) ? 1 : 2.5), (fell ?? 0) * (known(week) || known(month) ? 1 : 6)) },
      bolts: { list: bolts, near: bolts.filter((q) => now - q.t <= HOUR), count: bolts.reduce((a, q) => a + q.n, 0), last: last ? { t: last.t, km: last.km ?? 20, known: known(last.km) } : null, active: storm.active, word: Z.titleOf(storm) },
    };
  }
  /* Clouds from 0 to 1 */
  _cloud(raining, storm) { const s = this._hass.states[this._config.weather_entity], v = s ? (s.attributes || {}).cloud_coverage : null, k = known(v) && !Number.isNaN(+v) ? +v : s ? CLOUDS[s.state] : undefined; return known(k) ? clamp(k / 100) : storm ? 0.95 : raining ? 0.9 : 0.25; }
  _garden() {
    const G = LIB.plant, S = this._hass.states;
    return this._plants.map((p, i) => {
      const s = S[p.entity], v = s ? parseFloat(s.state) : NaN; if (Number.isNaN(v)) return null;
      const name = p.name || G.shortName((s.attributes || {}).friendly_name || p.entity), kind = p.plant && p.plant !== "auto" ? p.plant : G.guess(`${name} ${p.entity}`.replace(/_/g, " ")), limits = G.limitsOf(G.DEFAULTS, p), health = G.healthOf(v, limits, "smooth"), hangs = (G.KINDS[kind] || {}).trail;
      /* Everybody stands here. Leaves that hang get a tall vase. */
      const look = { plant: kind, place: hangs ? "tall" : G.homeOf(kind, p).place, mount: "none", health, moisture: clamp(v / 100), color: p.color, pot_color: p.pot_color, seed: i + 3, flip: i % 2 > 0 };
      return { id: p.entity, name: esc(name), wet: clamp(v, 0, 100), dry: v < limits.dry, svg: this._once(`plant ${i}`, JSON.stringify(look), () => G.drawPlant(look).svg) };
    }).filter(Boolean);
  }
  /* The forecast: the rest of today, and the days after it. null without one. It starts from what the station says now,
     and comes to its own values within six hours: no service knows your garden as well as you do. */
  _ahead(now, tz, step, here) {
    const f = this._forecast, days = f.days(now, tz, 8).filter((d) => d.i); if (!days.length) return null;
    const a = dayStart(now, tz), list = f.line(a, dayStart(now, tz, 1), N + 1), [first] = f.line(now, now + HOUR, 2), gap = known(first) && known(here) ? here - first : 0;
    const week = days.map((d) => ({ cond: d.cond, hi: d.hi, lo: d.lo, mm: d.rain, short: esc(this._day(d.from + 12 * HOUR, tz, { weekday: "short" })) }));
    return { list: list.map((v, i) => { const t = a + i * step; return t < now || !known(v) ? null : v + gap * (1 - ease((t - now) / (6 * HOUR))); }), days: week.slice(0, 4), later: week.slice(4) };
  }
  /* What can be seen right now, or in a moment */
  _hit(events, now, sun, lat, lon) {
    const c = this._config, S = this._hass.states, L = LIB.lunar, list = [...events], s = S[c.aurora_entity], v = s ? parseFloat(s.state) : NaN, pass = S[c.iss_entity] && L.nextPass((S[c.iss_entity].attributes || {}).passes, now - 20e3);
    if (!Number.isNaN(v)) { const percent = /%/.test((s.attributes || {}).unit_of_measurement || ""), needed = percent ? 20 : L.kpNeeded(lat, lon); if (v >= needed && sun < -6) list.push({ id: "aurora", uid: "aurora", level: v, needed, max: percent ? 100 : 9 }); }
    if (pass) list.push(pass);
    for (const id of EVENTS) { const e = list.find((q) => { if (q.id !== id) return false; const [a, b] = timesOf(q); return now >= a && now <= b; }); if (e) return e; }
    return null;
  }
  /* For the preview in the settings: the next time that an event happens */
  _trial(id, now, lat, lon, tz) {
    const L = LIB.lunar, dark = () => { for (let t = now; t < now + 26 * HOUR; t += 10 * MIN) if (sunAt(t, lat, lon).height < -9) return t; return now; };
    if (id === "aurora") { const needed = L.kpNeeded(lat, lon); return { e: { id, uid: id, level: Math.min(9, needed + 1.3), needed, max: 9 }, at: dark() + HOUR }; }
    if (id === "iss") { const s = this._hass.states[this._config.iss_entity], t = dark(), e = (s && L.nextPass((s.attributes || {}).passes, now)) || { id, uid: id, start: t, max: t + 170e3, end: t + 330e3, from: [258, 10], top: [338, 62], to: [74, 12] }; return { e, at: e.max }; }
    for (let a = now; a < now + 2600 * DAY; a += 200 * DAY) { const e = L.findEvents(a, a + 200 * DAY, lat, lon, tz, [id]).find((q) => q.end > now); if (e) return { e, at: id === "super" ? Math.min(e.start + 2.1 * HOUR, (e.start + e.end) / 2) : id === "shine" ? lerp(e.start, e.end, 0.35) : clamp(e.max || e.t, e.start, e.end) }; }
    return null;
  }

  /* ---- Building it ---- */
  _update() {
    if (!this._config || !this._hass || !this.isConnected || !this._width) return;
    /* A station sends its values one after the other: take them together */
    const wait = this.D ? 250 - (Date.now() - this._read) : 0; if (wait > 0 && wait <= 250) { this._late = this._late || setTimeout(() => { this._late = 0; this._update(); }, wait); return; }
    this._read = Date.now(); const now = this._now, tz = this._tz, D = (this.D = this.model(now, tz)), $ = this._$;
    $.msg.hidden = !!D; $.stage.hidden = !D; $.stage.classList.toggle("quiet", this._stillNow()); this._load(now, tz); if (!D) { put($.msg, esc(this._raw("no_sensor"))); $.card.style.height = "auto"; if (this._place) this._place.tall = -1; return; }
    /* An event that is over, or has to make room for the next one, leaves softly */
    const was = this._shown; if (was && this.K && this.K.sky > 0 && !D.trial && !was.trial && (!D.event || D.event.uid !== was.event.uid)) { D.then = D.event; D.event = was.event; D.leaving = true; } this._shown = D.event ? { event: D.event, trial: D.trial } : null;
    const to = this._aims(), first = !this.K; if (first) { this.K = { ...to.K }; this.V = { ...to.V }; }
    this.scene.data(D); this._measure(); this._paint(0); this._run(); this._$.stage.querySelector("canvas").setAttribute("aria-label", this.W.aloud(D, to.K));
  }
  /* Where every part and every look is going: 1 or 0 */
  _aims() {
    const c = this._config, D = this.D, { LOOKS } = this.constructor, K = Object.fromEntries(Object.entries(PARTS).map(([name, k]) => [k, c.parts.includes(name) && D.on[k] ? 1 : 0])), V = {}; K.sky = D.event && !D.leaving ? 1 : 0;
    for (const [option, looks] of Object.entries(LOOKS)) { const pick = option === "events" && D.event && D.event.quiet ? "line" : c[option]; for (const k of looks) V[k] = k === pick ? 1 : 0; }
    return { K, V };
  }
  _paint(dt) {
    const { D, scene, K, V } = this; if (!D || !scene.w || (!dt && this._raf)) return;
    /* Parts and looks come and go softly, the others take their room */
    const to = this._aims(), soft = dt ? 1 - Math.exp(-dt * 7) : 1; for (const [now, aim] of [[K, to.K], [V, to.V]]) for (const k in aim) now[k] = Math.abs(aim[k] - now[k]) < 0.004 ? aim[k] : lerp(now[k], aim[k], soft);
    if (D.leaving && !K.sky) { D.event = D.then || null; D.leaving = false; this._shown = D.event ? { event: D.event, trial: false } : null; scene.data(D); if (!dt) return this._paint(0); }
    this._measure(); DPR = clamp(window.devicePixelRatio || 1, 1, 2) * this._dots; scene.frame(dt, K, V);
    /* The words on this picture may need more room, or less */
    this._measure(); if (!scene._key) scene.frame(0, K, V); if (dt) this._ease();
  }
  /* A slow device gets fewer dots instead of a stuttering picture */
  _ease() {
    const now = Date.now(), p = this._pace; p.push(now); if (p.length < 60) return; const each = (now - p[0]) / (p.length - 1); this._pace = [];
    if (each > (this._config.motion === "calm" ? 75 : 48) && each < 400 && (window.devicePixelRatio || 1) * this._dots > 0.8) { this._dots *= 0.75; scene_fresh(this.scene); }
  }
}
const scene_fresh = (scene) => scene.size(scene.w, scene.h);

/* ------------------------------------------------------------------ */
/* Settings                                                            */
/* ------------------------------------------------------------------ */
/* What both dashboards ask for, one group for each part of the weather. looks: the choices of the dashboard itself. */
const formOf = (looks) => (p, c, ready) => {
  const all = (...names) => names.map((k) => p.sensor(`${k}_entity`)), sky = { name: "weather_entity", selector: { entity: { filter: [{ domain: "weather" }] } } };
  return [
    p.group("_look", "mdi:palette", [p.grid(...looks.map((k) => p.choice(k)), p.choice("motion"), p.choice("language")), { name: "height", selector: { text: {} } }], ready),
    p.group("_show", "mdi:format-list-bulleted", [p.many("parts"), p.choice("preview_event")]),
    p.group("parts_temperature", "mdi:thermometer", [...all("temp", "humidity", "globe", "feels"), p.choice("feels_source"), ...(c.feels_source === "sun" ? [p.number("globe_size", 20, 400, 1, "mm")] : []), p.choice("units")], !ready),
    p.group("parts_wind", "mdi:weather-windy", [...all("wind", "gust", "direction"), p.choice("wind_units")], !ready),
    p.group("parts_rain", "mdi:weather-rainy", all("rate", "daily", "weekly", "monthly"), !ready),
    p.group("parts_lightning", "mdi:flash", all("strikes", "distance", "time")),
    p.group("_sky", "mdi:weather-night", [sky, ...all("uv", "aurora", "iss")]),
  ];
};
/* Two forms, and between them the plants: the same list as in the settings of the plants card */
const editorFor = (Card) => class extends HTMLElement {
  setConfig(config) { this._config = { ...config, plants: plantsOf(config) }; this._render(); }
  set hass(hass) { this._hass = hass; this._render(); }
  _place() { return (this._hass.config || {}).location_name || ""; }
  /* A form always sends everything that it knows, the defaults too */
  _changed(value) { const v = { ...value, name: value.name || "", plants: this._config.plants }; if (v.name === this._place()) delete v.name; if (+v.height) v.height = +v.height; this._send(v); }
  _send(value) {
    const { plants } = LIB.plant.tidy({ plants: value.plants }), config = tidyConfig(Card.spec, { ...value, plants: plants.map((p) => (Object.keys(p).length === 1 ? p.entity : p)) });
    this.setConfig(config); this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }
  _render() {
    if (!this._config || !this._hass) return;
    const S = Card.spec, lang = languageOf(this._hass.language), c = this._config, data = { ...S.defaults, ...c }, key = [lang, data.feels_source].join();
    if (!this._forms) {
      const form = () => { const f = document.createElement("ha-form"); f.addEventListener("value-changed", (e) => { e.stopPropagation(); this._changed(e.detail.value); }); return f; }, box = document.createElement("div");
      this._forms = [form(), form()]; box.className = "plants"; for (const n of [this._forms[0], box, this._forms[1]]) this.append(n); this._plants = new LIB.plant.PlantList(box, MOST, (plants) => this._send({ ...this._config, plants }), true);
    }
    if (key !== this._made) {
      const p = formParts(S, lang), { E, X } = p; this._made = key; this._ready = this._ready === undefined ? !!(c.temp_entity || c.wind_entity) : this._ready;
      this._forms[0].schema = [{ name: "name", selector: { text: {} } }, p.toggle("show_header"), ...S.form(p, data, this._ready)]; this._forms[1].schema = Object.keys(S.groups).map((g) => p.words(g, "mdi:format-text"));
      for (const f of this._forms) { f.computeLabel = (s) => E[s.name] || (X[s.name] ? s.name.replace(/_/g, " ") : s.title || s.name); f.computeHelper = (s) => (X[s.name] ? `${E._default}: ${X[s.name]}` : undefined); }
    }
    this._plants.show(this._hass, c.plants);
    const text = Object.fromEntries(Object.keys(S.options).filter((k) => !Array.isArray(data[k])).map((k) => [k, String(data[k])]));
    for (const f of this._forms) { f.hass = this._hass; f.data = { ...data, ...text, height: String(data.height), name: data.name === undefined ? this._place() : data.name || "", texts: data.texts || {} }; }
  }
};
/* The words that both dashboards share. The names of sensors, parts and events come from the other cards. */
const { TEXTS, EDITOR } = wordsOf("dashboard");
for (const lang of Object.keys(EDITOR)) {
  const E = Object.assign({}, ...["solar", "lunar", "rain", "lightning", "temperature", "wind"].map((k) => wordsOf(k).EDITOR[lang])), name = (k) => LIB[k].CARD[lang].name, X = LIB.lunar.TEXTS[lang];
  EDITOR[lang] = {
    ...E, parts_sun: name("solar"), parts_temperature: name("temperature"), parts_feels_like: LIB.temperature.TEXTS[lang].feels_like, parts_wind: name("wind"), parts_rain: name("rain"), parts_lightning: name("lightning"), parts_plants: name("plant"),
    feels_source_sun: E.feels_sun, feels_source_shade: E.feels_shade, feels_source_station: E.feels_station, ...Object.fromEntries(["solar", "super", "shine", "aurora", "iss"].map((k) => [`preview_event_${k}`, X[`ev_${k}`]])), preview_event_lunar: X.ev_lunar_total, ...EDITOR[lang],
  };
}
const textsLike = (test) => Object.keys(TEXTS.en).filter((k) => test.test(k)), GROUPS = {
  weather: textsLike(/^(same|warmer|colder|than|today_span|tip|own|rain|rate|away|strikes)/), sky: textsLike(/^(sun|moon_lit|lit|today$|today_at|tomorrow|now|in_|visible|rises|gone|high|where|look)/),
};
GROUPS.events = Object.keys(TEXTS.en).filter((k) => !GROUPS.weather.includes(k) && !GROUPS.sky.includes(k));
/* looks: the choices that only this dashboard has */
const specOf = (id, tag, looks, defaults) => ({ tag, whole: true, card: wordsOf(id).CARD, texts: TEXTS, groups: GROUPS, editor: EDITOR, options: { ...looks, ...DASH.options }, defaults: { ...defaults, ...DASH.defaults }, sensors: DASH.sensors, form: formOf(Object.keys(looks)), editorOf: editorFor });
