/*
 * Shared by the weather cards: wind, temperature, humidity, pressure and feels like.
 * build.mjs puts this file and those cards in one block, so these names stay private to them.
 *
 * Testing project, built with AI. See the README.
 */
const MIN = 6e4, HOUR = 36e5, DAY = 864e5, TAU = Math.PI * 2, RAD = Math.PI / 180;

/* ------------------------------------------------------------------ */
/* Small helpers                                                       */
/* ------------------------------------------------------------------ */
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, ease = (k) => { const c = clamp(k); return c * c * (3 - 2 * c); };
const n1 = (v) => Math.round(v * 10) / 10, known = (v) => v !== null && v !== undefined && !Number.isNaN(v);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const put = (node, html) => { if (node._html !== html) { node._html = html; node.innerHTML = html; } };
const hash = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, k) => { const A = hex(a), B = hex(b); return `#${A.map((v, i) => Math.round(lerp(v, B[i], clamp(k))).toString(16).padStart(2, "0")).join("")}`; };
const rgba = (c, a) => `rgba(${hex(c).join(",")},${Math.round(clamp(a) * 1000) / 1000})`;

/* White or near-black, whichever reads better on a hex color */
function inkOn(color) {
  const [r, g, b] = hex(color).map((v) => v / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)), l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return 1.05 / (l + 0.05) >= (l + 0.05) / 0.06 ? "#ffffff" : "#1c1a14";
}
/* Any CSS color as hex. Unknown colors become the fallback. */
function toHexColor(color, fallback = "#cf3a3a") {
  if (Array.isArray(color)) return `#${color.map((x) => clamp(Math.round(x), 0, 255).toString(16).padStart(2, "0")).join("")}`;
  if (/^#[0-9a-f]{6}$/i.test(color)) return color;
  if (typeof document === "undefined") return fallback;
  const g = document.createElement("canvas").getContext("2d");
  g.fillStyle = "#010203"; g.fillStyle = color;
  return /^#[0-9a-f]{6}$/i.test(g.fillStyle) && g.fillStyle !== "#010203" ? g.fillStyle : fallback;
}
/* A color from a list of [value, color] */
function scale(stops, v) {
  if (v <= stops[0][0]) return stops[0][1];
  for (let i = 1; i < stops.length; i++) if (v <= stops[i][0]) return mix(stops[i - 1][1], stops[i][1], (v - stops[i - 1][0]) / (stops[i][0] - stops[i - 1][0]));
  return stops[stops.length - 1][1];
}

/* ---- Time in the Home Assistant time zone ---- */
/* Letters and line of a bigger title, in pixels */
const PLACE = { medium: { font: 20, line: 26 }, large: { font: 28, line: 34 } };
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

/* ---- The sun: height above the horizon and compass direction, in degrees ---- */
function sunAt(ms, lat, lon) {
  const d = ms / DAY - 10957.5, g = (357.529 + 0.98560028 * d) * RAD, q = 280.459 + 0.98564736 * d, l = (q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * RAD, e = (23.439 - 3.6e-7 * d) * RAD;
  const ra = Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l)), dec = Math.asin(Math.sin(e) * Math.sin(l)), h = ((18.697374558 + 24.06570982441908 * d) * 15 + lon) * RAD - ra, f = lat * RAD;
  return { height: Math.asin(Math.sin(f) * Math.sin(dec) + Math.cos(f) * Math.cos(dec) * Math.cos(h)) / RAD, azimuth: (((Math.atan2(-Math.sin(h), Math.tan(dec) * Math.cos(f) - Math.sin(f) * Math.cos(h)) / RAD) % 360) + 360) % 360 };
}
/* Sky colors by the height of the sun, the same as on the sun card: height, top, horizon */
const SKY = [[-18, "#070b1f", "#18214a"], [-10, "#121a42", "#3f4079"], [-4, "#2a3265", "#c0705a"], [0, "#374a80", "#f0a067"], [6, "#38639d", "#f4cd9c"], [15, "#2667a8", "#a6d2f1"], [90, "#1f5fa3", "#93ccf5"]];
const skyAt = (height) => [1, 2].map((i) => scale(SKY.map((s) => [s[0], s[i]]), height));
const groundOf = (top) => mix(top, "#060d1a", 0.52);
/* The color a weather card ends with. In the plain look, or without its picture, that is the color of the theme. */
const floorOf = ({ _config: c, _view: v }) => (v && !v.calm && c.look !== "plain" ? groundOf(v.sky[0]) : "");

/* ------------------------------------------------------------------ */
/* Units. Inside the cards everything is °C, m/s, hPa, percent.        */
/* ------------------------------------------------------------------ */
const SPEED = { "m/s": 1, "km/h": 3.6, mph: 2.236936, kn: 1.943844, "ft/s": 3.28084 };
const PRESSURE = { hPa: 1, mbar: 1, Pa: 100, kPa: 0.1, mmHg: 0.750062, inHg: 0.02953, psi: 0.0145038 };
const BASE = {
  temp: (v, u) => (/F/.test(u) ? (v - 32) / 1.8 : /K/.test(u) ? v - 273.15 : v),
  speed: (v, u) => v / (SPEED[u] || (/^kt/i.test(u) ? SPEED.kn : /^km/i.test(u) ? 3.6 : /^mi|mph/i.test(u) ? SPEED.mph : 1)),
  pressure: (v, u) => v / (PRESSURE[u] || 1),
  deficit: (v, u) => v / (PRESSURE[u] || PRESSURE.kPa),
  plain: (v) => v,
};

/* ------------------------------------------------------------------ */
/* Air                                                                 */
/* ------------------------------------------------------------------ */
/* Water in the air as pressure, in hPa */
const vapor = (t, rh) => (rh / 100) * 6.105 * Math.exp((17.27 * t) / (237.7 + t));
const dewPoint = (t, rh) => { const k = Math.log(clamp(rh, 1, 100) / 100) + (17.27 * t) / (237.7 + t); return (237.7 * k) / (17.27 - k); };
/* Wet bulb temperature, Stull 2011 */
const wetBulb = (t, rh) => t * Math.atan(0.151977 * Math.sqrt(rh + 8.313659)) + Math.atan(t + rh) - Math.atan(rh - 1.676331) + 0.00391838 * rh ** 1.5 * Math.atan(0.023101 * rh) - 4.686035;

/* Colors for a temperature, from hard frost to a heat wave */
const HEAT = [[-15, "#8a7bf2"], [-6, "#6b97f5"], [0, "#6cbcf6"], [6, "#79d6e4"], [12, "#97e0b4"], [17, "#d3e27f"], [22, "#ffd95e"], [27, "#ffb648"], [32, "#ff873f"], [37, "#f2553c"], [44, "#c23262"]];
const heat = (t) => scale(HEAT, t);

/* ------------------------------------------------------------------ */
/* Lists of readings { t, v, lo, hi }, oldest first                    */
/* ------------------------------------------------------------------ */
/* Averages in n equal slots between a and b. Gaps up to an hour are bridged, longer ones stay null. */
function slots(list, a, b, n, key = "v") {
  const size = (b - a) / n, sum = new Array(n).fill(0), count = new Array(n).fill(0);
  for (const q of list) {
    if (q.t < a || q.t > b || !known(q.v)) continue;
    const i = Math.min(n - 1, Math.floor((q.t - a) / size));
    sum[i] += known(q[key]) ? q[key] : q.v; count[i]++;
  }
  const out = sum.map((s, i) => (count[i] ? s / count[i] : null)), reach = Math.max(2, Math.round(HOUR / size));
  let last = -1;
  out.forEach((v, i) => {
    if (v === null) return;
    if (last >= 0 && i - last > 1 && i - last <= reach) for (let k = last + 1; k < i; k++) out[k] = lerp(out[last], v, (k - last) / (i - last));
    last = i;
  });
  return out;
}
/* The reading closest to a moment, or null when there is none within reach */
function around(list, t, reach = 25 * MIN) {
  const near = list.filter((q) => known(q.v) && Math.abs(q.t - t) <= Math.min(reach, 10 * MIN));
  if (near.length) return near.reduce((s, q) => s + q.v, 0) / near.length;
  let best = null;
  for (const q of list) if (known(q.v) && Math.abs(q.t - t) <= reach && (!best || Math.abs(q.t - t) < Math.abs(best.t - t))) best = q;
  return best ? best.v : null;
}
/* Lowest, highest and average between two moments */
function range(list, a, b) {
  let min = null, max = null, sum = 0, n = 0;
  for (const q of list) {
    if (q.t < a || q.t > b || !known(q.v)) continue;
    const lo = known(q.lo) ? q.lo : q.v, hi = known(q.hi) ? q.hi : q.v;
    if (!min || lo < min.v) min = { v: lo, t: q.t };
    if (!max || hi >= max.v) max = { v: hi, t: q.t };
    sum += q.v; n++;
  }
  return n ? { min, max, mean: sum / n } : null;
}

/* ------------------------------------------------------------------ */
/* Finding sensors: by kind and name, one device at a time             */
/* ------------------------------------------------------------------ */
const nameOf = (s) => `${s.entity_id.split(".")[1] || ""} ${(s.attributes || {}).friendly_name || ""}`.toLowerCase().replace(/[_-]/g, " ");
function fits(s, w) {
  const a = s.attributes || {}, text = nameOf(s);
  if (w.no && w.no.test(text)) return 0;
  const kind = w.kind.includes(a.device_class), said = w.yes.test(text);
  if (w.must ? !said : !kind && !said) return 0;
  if (w.unit && !w.unit.test(a.unit_of_measurement || "")) return 0;
  return 1 + (kind ? 2 : 0) + (said ? 3 : 0) + (w.best && w.best.test(text) ? 2 : 0);
}
function discover(hass, wanted, near) {
  const all = Object.values((hass && hass.states) || {}).filter((s) => s.entity_id.startsWith("sensor.")), device = (s) => (((hass && hass.entities) || {})[s.entity_id] || {}).device_id || "", groups = {};
  for (const s of all) (groups[device(s)] = groups[device(s)] || []).push(s);
  const best = (list, w, taken) => list.filter((s) => !taken.includes(s.entity_id)).map((s) => [fits(s, w), s.entity_id]).filter(([k]) => k).sort((a, b) => b[0] - a[0] || a[1].length - b[1].length)[0];
  const pick = (list, out = {}) => { for (const [key, w] of Object.entries(wanted)) if (!out[key]) { const f = best(list, w, Object.values(out)); if (f) out[key] = f[1]; } return out; };
  const own = Object.values(groups).filter((l) => l.some((s) => s.entity_id === near));
  const lists = (own.length ? own : Object.values(groups)).map((l) => pick(l)), weight = (o) => Object.keys(o).reduce((n, k) => n + (wanted[k].main ? 10 : 1), 0);
  const first = lists.sort((a, b) => weight(b) - weight(a))[0] || {};
  /* A sensor of its own, like a black globe, may sit on another device */
  return Object.keys(first).length ? pick(all, first) : {};
}

/* ------------------------------------------------------------------ */
/* Drawing                                                             */
/* ------------------------------------------------------------------ */
/* A soft line through points [x, y]. With `on` it continues the current path. */
function curve(g, p, on) {
  if (on) g.lineTo(p[0][0], p[0][1]); else g.moveTo(p[0][0], p[0][1]);
  for (let i = 1; i < p.length - 1; i++) g.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2);
  if (p.length > 1) g.lineTo(p[p.length - 1][0], p[p.length - 1][1]);
}
/* A row of values as pieces of points, split where nothing is known */
function pieces(values, X, Y) {
  const out = []; let now = null;
  values.forEach((v, i) => { if (v === null) { now = null; return; } if (!now) out.push((now = [])); now.push([X(i), Y(v)]); });
  return out.filter((p) => p.length > 1);
}
function fillUnder(g, list, base) {
  for (const p of list) { g.beginPath(); g.moveTo(p[0][0], base); curve(g, p, true); g.lineTo(p[p.length - 1][0], base); g.closePath(); g.fill(); }
}
function stroke(g, list, color, width, dash) {
  g.strokeStyle = color; g.lineWidth = width; g.lineJoin = g.lineCap = "round"; g.setLineDash(dash || []);
  for (const p of list) { g.beginPath(); curve(g, p); g.stroke(); }
  g.setLineDash([]);
}
function paintSky(g, w, h, [top, low]) {
  const s = g.createLinearGradient(0, 0, 0, h);
  s.addColorStop(0, top); s.addColorStop(0.3, mix(top, low, 0.16)); s.addColorStop(1, low);
  g.fillStyle = s; g.fillRect(0, 0, w, h);
}
function stars(g, w, h, alpha, t = 0) {
  if (alpha <= 0.02) return;
  for (let i = 0; i < 38; i++) {
    g.fillStyle = `rgba(255,255,255,${Math.round(alpha * (0.25 + 0.55 * hash(i + 90)) * (0.82 + 0.18 * Math.sin(t * (0.4 + hash(i)) + i)) * 1000) / 1000})`;
    g.beginPath(); g.arc(hash(i) * w, hash(i + 40) * h, 0.6 + hash(i + 70) * 0.8, 0, TAU); g.fill();
  }
}
const dot = (g, x, y, r, color, ring) => { g.fillStyle = color; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); if (ring) { g.strokeStyle = ring; g.lineWidth = 2; g.stroke(); } };

/* ------------------------------------------------------------------ */
/* Page of a card                                                      */
/* ------------------------------------------------------------------ */
const CSS = `
  :host{display:block;font-family:var(--elements-font,inherit)}
  [hidden]{display:none!important}
  ha-card{overflow:hidden;color:var(--primary-text-color);transition:none}
  .alert{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:2px 12px;padding:8px 16px;font-size:14px;line-height:1.4}
  .alert b{display:flex;align-items:center;gap:8px;font-weight:500}.alert span{font-size:13px}.alert svg{flex:none}
  .alert path{fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
  .scene{position:relative;overflow:hidden;color:#fff}.scene.plain{color:var(--primary-text-color)}
  canvas{position:absolute;left:0;top:0;display:block}
  .hd{position:relative;display:flex;justify-content:space-between;gap:12px;padding:16px 16px 0;z-index:1}
  .hd>div{min-width:0}.hd>div+div{text-align:right;flex:none}
  .sub{font-size:13px;line-height:19px}.hd .sub{opacity:.93;text-wrap:balance}
  .big{font-size:26px;font-weight:500;line-height:33px;letter-spacing:-.01em;margin-top:2px;white-space:nowrap}
  .num{font-size:18px;font-weight:500;line-height:30px;margin-top:5px;white-space:nowrap}
  .hd.named{flex-wrap:wrap;gap:0 12px}.hd.named>.place{flex:1 0 100%;text-align:left}.hd.named>.place+div{flex:1 1 0;text-align:left}
  .place{display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin-bottom:5px}.place b{min-width:0;font-weight:600;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.place .sub{flex:none}
  .place b.with{display:flex;align-items:baseline}.with>span:not(.flag){min-width:0;overflow:hidden;text-overflow:ellipsis}.with>.flag{align-self:center}
  ${Flags.CSS}
  .hd.now{display:block}.hd.now>div{text-align:left}.now .row{display:flex;justify-content:space-between;align-items:center;gap:12px}.now .big{font-size:21px;line-height:27px;margin:0}
  .temp{display:flex;align-items:center;gap:12px;height:72px;margin:8px 0 12px}.temp svg{display:block;flex:none}.temp b{font-size:68px;font-weight:400;line-height:72px;letter-spacing:-.035em;font-variant-numeric:tabular-nums}
  .sky{text-align:right;font-size:15px;line-height:20px;overflow:hidden;text-overflow:ellipsis}.small .temp{gap:8px}.small .temp svg{width:56px;height:56px}.small .temp b{font-size:54px}
  .hd .num.tall{font-size:26px;line-height:33px;margin-top:2px;letter-spacing:-.01em}
  .chip{display:inline-block;border-radius:14px;padding:0 10px;margin-top:2px;font-size:17px;line-height:26px;font-weight:500;white-space:nowrap;font-variant-numeric:tabular-nums}
  .strip{position:relative;z-index:1;display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:12px 16px 0;box-sizing:border-box;height:82px;font-size:13px;line-height:19px}
  .strip>div{min-width:0;border-radius:12px;padding:8px 12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background:rgba(255,255,255,.16)}.plain .strip>div{background:color-mix(in srgb,var(--primary-text-color) 7%,transparent)}
  .strip b{display:block;font-size:26px;font-weight:500;line-height:33px;letter-spacing:-.01em;font-variant-numeric:tabular-nums}
  .fields{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px 8px}
  .fields div{font-size:15px;font-weight:500;line-height:21px;font-variant-numeric:tabular-nums;white-space:nowrap}
  .fields span{display:block;font-size:12px;font-weight:400;line-height:17px;overflow:hidden;text-overflow:ellipsis}
  .fields.tight{grid-template-columns:repeat(3,minmax(0,auto));justify-content:space-between}
  .fields.tight div{overflow:hidden;text-overflow:ellipsis}
  .fields.small div{font-size:14px}
  .fields div:nth-child(3n+2){text-align:center}.fields div:nth-child(3n){text-align:right}
  #press{grid-template-columns:auto 1fr auto;gap:0}
  .scene>.fields{position:absolute;left:16px;right:16px;bottom:16px;z-index:1}.scene .fields span{opacity:.88}
  .fields i{display:inline-block;width:14px;height:0;border-top:3px solid;border-radius:2px;margin-right:6px;vertical-align:3px}
  .over span{position:absolute;font-size:12px;line-height:17px;white-space:nowrap;font-variant-numeric:tabular-nums}
  .over .here{font-size:21px;line-height:24px;margin-top:-12px;font-weight:500;letter-spacing:-.01em}.over .here.long{font-size:17px}
  .over .mid{transform:translateX(-50%)}.over .end{transform:translateX(-100%)}.over .up{margin-top:-9px}.over .on{font-weight:500}.over .dim{opacity:.72}
  .over .pill{background:rgba(6,16,32,.5);border-radius:5px;padding:0 6px}.plain .over .pill{background:var(--card-background-color,#fff);padding:0 4px 0 0;color:var(--secondary-text-color)}
  .plain .over .dim,.plain .fields span{opacity:1;color:var(--secondary-text-color)}
  section{padding:12px 16px 14px}
  .line{display:flex;justify-content:space-between;gap:12px;font-size:13px;line-height:19px;color:var(--secondary-text-color)}.line b{font-weight:500;color:var(--primary-text-color)}
  .msg{padding:16px;font-size:14px;line-height:1.45}
  [data-e]{cursor:pointer}:focus-visible{outline:2px solid #8fe0f5;outline-offset:2px}
`;
const BODY = `<ha-card><div class="alert" id="alert" hidden></div><div class="scene" id="scene"><canvas></canvas><div class="hd" id="hd"></div><div class="strip" id="strip" hidden></div><div class="over" id="over" aria-hidden="true"></div><div class="fields" id="fields"></div></div><div class="msg" id="msg" hidden></div></ha-card>`;
const WARNING = '<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M10 2.5l8 14.5H2zM10 8v4M10 14.4v.1"/></svg>';
const ALARM = { yellow: ["#f4c430", "#3d2c00"], orange: ["#f08a3c", "#3f1a00"], red: ["#cf3a3a", "#ffffff"], purple: ["#7e4fc0", "#ffffff"], blue: ["#2f74b5", "#ffffff"] };

const MOTIONS = ["full", "calm", "still"];
/* Forms and hand-written YAML may send "24" where the list of options has 24 */
const asListed = (list, v) => { const one = (x) => { const k = (list || []).find((o) => String(o) === String(x)); return k === undefined ? x : k; }; return Array.isArray(v) ? v.map(one) : one(v); };

/* ------------------------------------------------------------------ */
/* The card every weather card starts from.                            */
/* A card brings its `spec` and these methods:                         */
/*   want(now, tz)   which history it needs                            */
/*   model(now, tz)  every number and word, null without its sensors   */
/*   plan(m)         height of the scene and the labels on it          */
/*   draw(g, v, dt)  one picture of the scene                          */
/*   calm(m, look)   what its picture in src/calm.js needs, or null     */
/*   timelines(v)    where its values can be read: src/touch.js         */
/* ------------------------------------------------------------------ */
class WeatherCard extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = `<style>${CSS}</style>${BODY}`;
    this._$ = Object.fromEntries(["alert", "scene", "hd", "over", "fields", "msg"].map((k) => [k, root.getElementById(k)]));
    this._$.canvas = root.querySelector("canvas"); this._$.card = root.querySelector("ha-card");
    this._width = 0; this._seen = true; this._clock = 0; this.forget();
    this._forecast = new Forecast(() => this._update());
    this._reader = new Reader(this, () => (this._view && this.timelines ? this.timelines(this._view) : []), () => this.constructor.spec.editor[this._lang()].timeline);
    const open = (e) => { const n = e.composedPath().find((q) => q.dataset && q.dataset.e); if (n) this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: n.dataset.e } })); };
    root.addEventListener("click", open);
    root.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(e); } });
  }

  /* ---- Home Assistant card API ---- */
  setConfig(config) {
    if (!config) throw new Error("Invalid configuration");
    const { options, defaults, sensors } = this.constructor.spec, old = this._config;
    const check = (key, value, list) => { if (value !== undefined && value !== null && value !== "" && !list.map(String).includes(String(value))) throw new Error(`${key}: "${value}" is not valid. Use one of: ${list.join(", ")}`); };
    for (const [key, list] of Object.entries(options)) [].concat(config[key] === undefined || config[key] === null ? [] : config[key]).forEach((v) => check(key, v, list));
    const clean = Object.fromEntries(Object.entries(config).filter(([, v]) => v !== undefined && v !== null && v !== "").map(([k, v]) => [k, asListed(options[k], v)]));
    /* No title setting means the location name, an empty one means no title */
    this._config = { ...defaults, ...clean, name: config.name === null ? "" : config.name, texts: config.texts || {} };
    if (!old || Object.keys(sensors).some((k) => old[k] !== this._config[k])) this.forget();
    this._watch(); this._update();
  }

  set hass(hass) {
    const old = this._hass, c = this._config || {}, ids = [...Object.keys(this.constructor.spec.sensors), "weather_entity"].map((k) => c[k]).filter(Boolean);
    this._hass = hass; this._watch();
    /* Keep the chart going between two loads of the history */
    for (const [id, list] of Object.entries(this._live)) {
      const s = hass.states[id];
      if (!s || (old && old.states[id] === s)) continue;
      const v = parseFloat(s.state);
      if (!Number.isNaN(v)) list.push({ t: Date.parse(s.last_updated || s.last_changed || "") || this._now, v: this._base(id, v) });
    }
    if (!old || ["language", "config", "locale", "themes"].some((k) => old[k] !== hass[k]) || ids.some((e) => old.states[e] !== hass.states[e])) this._update();
  }

  getCardSize() { return Math.max(4, Math.round(((this._view || {}).h || 340) / 50)); }
  getGridOptions() { return { columns: 12, min_columns: 6, rows: "auto" }; }
  static getStubConfig(hass) { return discover(hass, this.spec.sensors); }
  static getConfigElement() { return document.createElement(`${this.spec.tag}-editor`); }

  /* ---- Life cycle ---- */
  connectedCallback() {
    this._ro = new ResizeObserver(([e]) => this._sized(Math.round(e.contentRect.width), Math.round(e.contentRect.height)));
    this._ro.observe(this);
    this._io = new IntersectionObserver((l) => { this._seen = l[l.length - 1].isIntersecting; this._run(); });
    this._io.observe(this);
    this._quiet = matchMedia("(prefers-reduced-motion:reduce)");
    this._timer = setInterval(() => this._update(), MIN);
    this._watch(); this._update();
  }
  disconnectedCallback() {
    this._forecast.stop();
    if (this._ro) this._ro.disconnect();
    if (this._io) this._io.disconnect();
    this._reader.stop(); clearInterval(this._timer); cancelAnimationFrame(this._raf);
    this._raf = 0;
  }

  _sized(w) { if (w && w !== this._width) { this._width = w; this._update(); } }

  /* ---- Data ---- */
  /* The forecast, for cards with a weather service: this._forecast.days(now, tz, n), .hours and .line(). See src/forecast.js. */
  _watch() { const c = this._config; if (c && this._hass && this.isConnected) this._forecast.watch(this._hass, c.forecast === false ? null : c.weather_entity); }
  /* previewNow lets a demo page fix the clock, forget() drops the history it has loaded. Home Assistant uses neither. */
  get _now() { return this.previewNow || Date.now(); }
  forget() { this._key = ""; this._past = {}; this._live = {}; }
  get _tz() { return (this._hass.config || {}).time_zone || Intl.DateTimeFormat().resolvedOptions().timeZone; }
  get _sun() { const p = this._hass.config || {}; return known(p.latitude) ? sunAt(this._now, p.latitude, p.longitude) : { height: 30, azimuth: 180 }; }
  _unitOf(id) { const s = id && this._hass && this._hass.states[id]; return (s && (s.attributes || {}).unit_of_measurement) || ""; }
  _kindOf(id) { const c = this._config, e = Object.entries(this.constructor.spec.sensors).find(([k]) => c[k] === id); return e ? e[1].base || "plain" : "plain"; }
  _base(id, v) { return BASE[this._kindOf(id)](v, this._unitOf(id)); }
  /* The value of a sensor now, in the unit the card works with */
  _get(key) {
    const id = this._config[key], s = id && this._hass.states[id], v = s ? parseFloat(s.state) : NaN;
    return Number.isNaN(v) ? null : this._base(id, v);
  }
  /* Its history, in the same unit. What arrived after the last load is added at the end. */
  _list(key) {
    const id = this._config[key], past = this._past[id] || [], end = past.length ? past[past.length - 1].t : -Infinity;
    return [...past, ...(this._live[id] || []).filter((q) => q.t > end)];
  }

  /* Averages every 5 minutes (every hour for long charts) from the statistics. Sensors without statistics give their history. */
  async _load(now, tz) {
    const h = this._hass, want = this.want(now, tz).filter((q) => q.id && h.states[q.id]);
    if (!h.callWS || !want.length) return;
    const early = Math.min(...want.map((q) => q.from)), every = (now - early > 4 * DAY ? 30 : 5) * MIN, key = JSON.stringify([want.map((q) => [q.id, Math.round((now - q.from) / HOUR), q.raw]), Math.floor(now / every)]);
    if (key === this._key) return;
    this._key = key;
    const iso = (t) => new Date(t).toISOString(), soft = (p) => p.catch((err) => { console.warn(`${this.constructor.spec.tag}: no history available`, err); return null; });
    const ids = (l) => [...new Set(l.map((q) => q.id))], from = (l) => Math.min(...l.map((q) => q.from)), long = now - from(want) > 4 * DAY;
    const stats = async (l) => {
      const r = l.length && (await soft(h.callWS({ type: "recorder/statistics_during_period", statistic_ids: ids(l), period: long ? "hour" : "5minute", start_time: iso(from(l)), end_time: iso(now), types: ["mean", "min", "max"] })));
      return Object.fromEntries(Object.entries(r || {}).map(([id, list]) => { const b = (v) => (known(v) ? this._base(id, v) : null); return [id, list.map((q) => ({ t: +q.start + (long ? HOUR : 5 * MIN) / 2, v: b(q.mean), lo: b(q.min), hi: b(q.max) })).filter((q) => q.t && known(q.v))]; }));
    };
    const history = async (l) => {
      const r = l.length && (await soft(h.callWS({ type: "history/history_during_period", entity_ids: ids(l), start_time: iso(from(l)), end_time: iso(now), minimal_response: true, no_attributes: true, significant_changes_only: false })));
      return Object.fromEntries(Object.entries(r || {}).map(([id, list]) => [id, this._even(id, list, now)]));
    };
    const [a, b] = await Promise.all([stats(want.filter((q) => !q.raw)), history(want.filter((q) => q.raw))]);
    const rest = await history(want.filter((q) => !q.raw && !(a[q.id] && a[q.id].length)));
    if (key !== this._key) return;
    this._past = { ...a, ...b, ...rest };
    for (const q of want) this._live[q.id] = this._live[q.id] || [];
    this._update();
  }
  /* The history only has changes: a value holds until the next one. This reads it every 5 minutes. */
  _even(id, list, now) {
    const q = list.map((s) => ({ t: (s.lu || s.lc) * 1000, v: parseFloat(s.s) })).filter((s) => s.t).sort((x, y) => x.t - y.t), out = [];
    for (let t = q.length ? q[0].t : now, i = 0; t < now; t += 5 * MIN) {
      while (i + 1 < q.length && q[i + 1].t <= t) i++;
      if (q[i] && !Number.isNaN(q[i].v)) out.push({ t, v: this._base(id, q[i].v) });
    }
    return out;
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
  _raw(k) { return this._config.texts[k] || this.constructor.spec.texts[this._lang()][k] || ""; }
  _tr(k, vars = {}) { return this._raw(k).replace(/\{(\w+)\}/g, (a, v) => (v in vars ? vars[v] : a)); }
  _number(v, digits = 0, sign, exact) {
    const f = (this._hass.locale || {}).number_format, loc = { comma_decimal: "en-US", decimal_comma: "de", space_comma: "fr", quote_decimal: "de-CH" }[f] || this._locale();
    return new Intl.NumberFormat(loc, { maximumFractionDigits: digits, minimumFractionDigits: exact ? digits : 0, useGrouping: f === "none" || exact ? false : "always", signDisplay: sign ? "exceptZero" : "negative" }).format(v).replace(/^-/, "\u2212");
  }
  _time(ms, tz, axis) { const ap = this._ampm(); return new Intl.DateTimeFormat(this._locale(), { hour: ap ? "numeric" : "2-digit", ...(ap && axis ? {} : { minute: "2-digit" }), hourCycle: ap ? "h12" : "h23", timeZone: tz }).format(ms); }
  _day(ms, tz, o = { month: "short", day: "numeric" }) { const s = new Intl.DateTimeFormat(this._locale(), { ...o, timeZone: tz }).format(ms); return s[0].toUpperCase() + s.slice(1); }
  /* Fahrenheit when the card or the sensor asks for it */
  _isF() { const u = this._config.units; return u === "F" || (u !== "C" && /F/.test(this._unitOf(this._config[Object.keys(this.constructor.spec.sensors).find((k) => this.constructor.spec.sensors[k].base === "temp" && this._config[k])]))); }
  _deg(v, digits = 1, unit) { return known(v) ? `${this._number(this._isF() ? v * 1.8 + 32 : v, digits)}${unit ? `\u00a0°${this._isF() ? "F" : "C"}` : "°"}` : "-"; }
  _diff(v, digits = 1, sign = true) { return known(v) ? `${this._number(this._isF() ? v * 1.8 : v, digits, sign)}°` : "-"; }

  /* ---- Building the card ---- */
  _update() {
    if (!this._config || !this._hass || !this.isConnected || !this._width) return;
    const c = this._config, $ = this._$, now = this._now, tz = this._tz, look = getComputedStyle($.card), plain = c.look === "plain";
    this._ink = toHexColor(look.color, "#212121"); this._paper = toHexColor(look.backgroundColor, "#ffffff");
    const m = this.model(now, tz), tap = (id) => (id ? ` data-e="${esc(id)}" role="button" tabindex="0"` : "");
    $.msg.hidden = !!m; $.scene.hidden = !m;
    if (!m) { $.alert.hidden = true; put($.msg, esc(this._raw("no_sensor"))); this._view = null; return; }
    this._load(now, tz);
    const calm = calmOf(c), kind = this.constructor.spec.tag.slice(7, -5);
    Calm.dress(this, $.card, kind);
    $.scene.classList.toggle("plain", plain || !!calm);

    /* A bigger name of the place has a line of its own, and the clock can be off. Only the forecast card has these two options. */
    const head = this._title(), h = m.head, size = (head && PLACE[c.title_size]) || null, clock = head && c.show_clock !== false ? esc(this._time(now, tz)) : "";
    const flag = head ? this._flag(size ? Math.round(size.font * 0.82) : 12, plain, calm) : "", after = flag && c.flag_side === "after", name = after ? `${esc(head)}${flag}` : `${flag}${esc(head)}`;
    const named = after ? `<span>${esc(head)}</span>${flag}` : `${flag}<span>${esc(head)}</span>`;
    const place = size ? `<div class="place"${tap(h.id)}><b${flag ? ' class="with"' : ""} style="font-size:${size.font}px;line-height:${size.line}px">${flag ? named : esc(head)}</b>${clock && `<span class="sub">${clock}</span>`}</div>` : "";
    put($.hd, place + `<div${tap(h.id)}>${head && !size ? `<div class="sub">${name}</div>` : ""}<div class="big">${esc(h.title)}</div><div class="sub">${esc(h.detail || "")}</div></div>`
      + `<div${tap(h.numId || h.id)}>${head && !size ? `<div class="sub">${clock || "&nbsp;"}</div>` : ""}${h.num ? `<div class="num${h.chip ? " tall" : ""}">${esc(h.num)}</div>${h.chip || `<div class="sub">${esc(h.of || "")}</div>`}` : ""}</div>`);
    /* Something that stands between the headline and the picture, and is as high as it says */
    const strip = this.shadowRoot.getElementById("strip"); strip.hidden = !h.strip; put(strip, h.strip ? h.strip.html : "");
    /* With the current weather, everything stands below it: see the forecast card */
    $.hd.classList.toggle("named", !!size && !h.now); $.hd.classList.toggle("now", !!h.now); $.hd.classList.toggle("small", this._width < 345);
    if (h.now) put($.hd, `${place}<div${tap(h.id)}>${head && !size ? `<div class="row sub"><span>${name}</span><span>${clock}</span></div>` : ""}<div class="row"><div class="temp">${calm ? Calm.sign(h.now.cond, 72, calm, h.now.color) : weatherSign(h.now.cond, 72)}<b>${esc(h.now.temp)}</b></div><div class="sky">${esc(h.now.sky)}<div class="sub">${esc(h.now.range)}</div></div></div><div class="big">${esc(h.title)}</div><div class="sub">${esc(h.detail || "")}</div></div>`);
    this._fit($.hd.querySelector(".big"), h.now ? 21 : 26);
    if (size) { const b = $.hd.querySelector(".place b"), word = b.querySelector("span:not(.flag)") || b, k = word.clientWidth / (word.scrollWidth || 1); if (k < 1) { const px = Math.max(16, Math.floor(size.font * k * 2) / 2), sign = b.querySelector(".flag"); b.style.fontSize = `${px}px`; if (sign) sign.style.setProperty("--fh", `${Math.round(px * 0.82)}px`); } }

    $.alert.hidden = !m.alert;
    if (m.alert) {
      const own = c.alert_color && c.alert_color !== "level" ? (c.alert_color === "red" ? ALARM.red[0] : toHexColor(c.alert_color)) : null, [bg, ink] = own ? [own, inkOn(own)] : ALARM[m.alert.level];
      $.alert.style.background = bg; $.alert.style.color = ink;
      put($.alert, `<b>${WARNING}${esc(m.alert.title)}</b><span>${esc(m.alert.text)}</span>`);
    }

    const cells = m.cells || [];
    $.fields.hidden = !cells.length; $.fields.classList.toggle("small", this._width < 345); $.fields.classList.remove("tight");
    if (cells.length) put($.fields, cells.map((q) => `<div${tap(q.id)}><span>${q.color ? `<i style="border-color:${q.color}${q.dotted ? `;border-top:${calm ? "2px dashed" : "3px dotted"} ${q.color}` : ""}"></i>` : ""}${esc(q.label)}</span>${esc(q.value)}</div>`).join(""));
    /* A long value gets more room than its neighbors */
    if ([...$.fields.children].some((n) => n.scrollWidth > n.clientWidth + 1)) $.fields.classList.add("tight");

    if (calm) {
      /* A calm look is drawn once and stands still. The words around it are the same. Its layout comes first: some pictures measure it. */
      $.scene.classList.toggle("quiet", true);
      const data = this.calm(m, calm), art = data && Calm.svg(kind, calm, data, this._width, [h.title, h.detail, h.num && `${h.num} ${h.of || ""}`].filter(Boolean).join(", "));
      put($.over, ""); Calm.show($.scene, art && art.H ? art.html : "", true);
      this._view = { calm, m, art, data, w: this._width, h: $.scene.offsetHeight || 340, plain: true };
      if (this.timelines) this._reader.refresh();
      return;
    }
    Calm.show($.scene, "");
    /* Two big numbers on the right can be higher than the headline, and can leave it less room */
    const top = Math.max((head ? 103 : 84) + (size ? size.line + 5 - 19 : 0) + (h.now ? 84 : 0), h.chip ? $.hd.offsetHeight + 12 : 0) + (h.strip ? h.strip.h : 0);
    const v = this.plan(m, { w: this._width, top, foot: cells.length ? Math.ceil(cells.length / 3) * 48 - 10 + 16 : 0, plain });
    this._view = { ...v, w: this._width, m, plain };
    $.scene.style.height = `${v.h}px`; $.fields.style.bottom = `${16 + (v.below || 0)}px`;
    put($.over, (v.labels || []).map((q) => `<span class="${q.on || ""}" style="left:${n1(q.x)}px;top:${n1(q.y)}px${q.color ? `;color:${q.color}` : ""}">${esc(q.text)}</span>`).join(""));
    $.canvas.setAttribute("role", "img"); $.canvas.setAttribute("aria-label", [h.title, h.detail, h.num && `${h.num} ${h.of || ""}`].filter(Boolean).join(", "));
    this._paint(0);
    this._run();
    if (this.timelines) this._reader.refresh();
  }

  /* A flag next to the title, `high` pixels tall: the forecast card has one */
  _flag() { return ""; }
  /* The location name when nobody chose a title. An empty title takes its whole line away, time included. */
  _title() {
    const c = this._config;
    return c.show_header ? String((c.name === undefined ? (this._hass.config || {}).location_name : c.name) || "").trim() : "";
  }
  /* Long titles on narrow cards get smaller letters, and two lines only when nothing else helps */
  _fit(big, size) {
    big.style.cssText = "";
    const k = big.clientWidth / (big.scrollWidth || 1);
    if (k < 1) big.style.fontSize = `${Math.max(size * 0.73, Math.floor(size * k * 2) / 2)}px`;
    if (big.scrollWidth > big.clientWidth + 1) big.style.cssText += ";white-space:normal;line-height:24px";
  }
  /* Hours below a chart that goes from a to b: every 6 hours, fewer on narrow cards */
  _hours(a, b, X, y, tz, step = 6, now) {
    const out = [], first = dayStart(a, tz), narrow = this._width < 330;
    for (let i = 0; i <= 60; i++) {
      const p = parts(first, tz), t = wallTime(p.year, p.month, p.day, i * step * (narrow ? 2 : 1), tz);
      if (t < a - MIN || t > b + MIN) continue;
      const x = X(t);
      if (now && x > X(now) - 68) continue;
      if (x >= 30 && x <= this._width - 30) out.push({ x, y, text: this._time(t, tz, true), on: "mid dim" });
    }
    if (now) out.push({ x: this._width - 16, y, text: this._raw("now"), on: "end on" });
    return out;
  }

  /* ---- Painting ---- */
  _paint(dt) {
    const v = this._view, C = this._$.canvas;
    if (!v || v.calm) return;
    const d = clamp(window.devicePixelRatio || 1, 1, 2), a = Math.round(v.w * d), b = Math.round(v.h * d), g = C.getContext("2d");
    if (C.width !== a || C.height !== b) { C.width = a; C.height = b; C.style.width = `${v.w}px`; C.style.height = `${v.h}px`; }
    this._clock += dt;
    g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, v.w, v.h);
    this.draw(g, v, dt);
  }
  _stillNow() { return this._config.motion === "still" || (this._quiet && this._quiet.matches); }
  _run() {
    if (!this._view || this._view.calm || !this.isConnected || this._raf || !this._seen || this._stillNow()) return;
    let last = 0;
    const step = (ts) => {
      if (!this._view || this._view.calm || !this._seen || !this.isConnected || this._stillNow()) { this._raf = 0; return; }
      this._raf = requestAnimationFrame(step);
      const calm = this._config.motion === "calm";
      if (!last) last = ts - 16;
      if (ts - last < (calm ? 40 : 14)) return;
      const dt = Math.min(0.1, (ts - last) / 1000);
      last = ts;
      this._paint(calm ? dt * 0.55 : dt);
    };
    this._raf = requestAnimationFrame(step);
  }
}

/* ------------------------------------------------------------------ */
/* The visual editor, made from the spec                               */
/* ------------------------------------------------------------------ */
/* Keep the YAML short: drop empty fields and defaults. Only an empty title means something: no title. */
function tidyConfig({ defaults, options }, value) {
  const keep = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== "" && v !== null && v !== undefined).map(([k, v]) => [k, asListed(options[k], v)])), config = keep({ ...value, texts: keep(value.texts || {}) });
  if (!Object.keys(config.texts).length) delete config.texts;
  if (value.name === "") config.name = "";
  for (const [k, v] of Object.entries(defaults)) if (JSON.stringify(config[k]) === JSON.stringify(v)) delete config[k];
  return config;
}
/* The pieces every form is made of */
function formParts(spec, lang) {
  const E = spec.editor[lang], X = spec.texts[lang], label = (name, v) => (name === "language" && v !== "auto" ? languageName(v) : E[`${name}_${v}`] || E[v] || X[`field_${v}`] || String(v));
  const pick = (list) => list.map((v) => ({ value: String(v), label: v }));
  return {
    E, X, lang,
    sensor: (name) => ({ name, selector: { entity: { filter: [{ domain: "sensor" }] } } }),
    toggle: (name) => ({ name, selector: { boolean: {} } }),
    number: (name, min, max, step, unit) => ({ name, selector: { number: { min, max, step, mode: "box", ...(unit ? { unit_of_measurement: unit } : {}) } } }),
    choice: (name, own) => ({ name, selector: { select: { mode: "dropdown", custom_value: !!own, options: pick(spec.options[name] || ["level", "red"]).map((o) => ({ ...o, label: label(name, o.label) })) } } }),
    many: (name) => ({ name, selector: { select: { multiple: true, mode: "dropdown", options: pick(spec.options[name]).map((o) => ({ ...o, label: label(name, o.label) })) } } }),
    grid: (...schema) => ({ type: "grid", name: "", schema }),
    group: (title, icon, schema, expanded) => ({ type: "expandable", title: E[title] || title, icon, expanded: !!expanded, schema }),
    words: (group, icon) => ({ type: "expandable", name: "texts", title: E[`_t_${group}`], icon, schema: spec.groups[group].map((name) => ({ name, selector: { text: {} } })) }),
  };
}
function editorOf(Card) {
  const S = Card.spec;
  return class extends HTMLElement {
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
          const value = { ...e.detail.value };
          /* Home Assistant sends nothing for an emptied field */
          value.name = value.name || "";
          if (value.name === this._place()) delete value.name;
          this._config = tidyConfig(S, value);
          this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
          this._render();
        });
        this.append(this._form);
      }
      const data = { ...S.defaults, ...this._config }, key = [lang, data.look, data.layout, data.focus, !!Flags.code(data.flag)].join();
      if (key !== this._made) {
        const p = formParts(S, lang), { E, X } = p;
        this._made = key;
        /* Sensors are open at the start only when some are missing */
        this._ready = this._ready === undefined ? Object.entries(S.sensors).every(([k, w]) => !w.main || this._config[k]) : this._ready;
        this._form.schema = [{ name: "name", selector: { text: {} } }, calmForm(E), p.toggle("show_header"), ...("touch_values" in S.defaults ? [touchForm()] : []), ...S.form(p, data, this._ready), ...(S.focus ? [forecastForm(E)] : []), ...(S.says ? S.says(data) : Object.keys(S.groups)).map((g) => p.words(g, "mdi:format-text"))];
        this._form.computeLabel = (s) => E[s.name] || (X[s.name] ? s.name.replace(/_/g, " ") : s.title || s.name);
        this._form.computeHelper = (s) => (X[s.name] ? `${E._default}: ${X[s.name]}` : Calm.help(E, s.name));
      }
      this._form.hass = this._hass;
      const text = Object.fromEntries(Object.entries(S.options).filter(([k]) => !Array.isArray(data[k])).map(([k]) => [k, String(data[k])]));
      this._form.data = { ...data, ...text, name: data.name === undefined ? this._place() : data.name || "", texts: data.texts || {} };
    }
  };
}

/* Makes the card known to Home Assistant. With `focus` in its spec it also gets a last line about tomorrow, and the forecast on its back. */
function register(Card, lib) {
  const S = Card.spec;
  /* Home Assistant 2026.6 and later: offered in the card picker when you choose one of its sensors */
  const suggestion = lib.suggestion || ((hass, id) => {
    const s = hass.states[id], found = discover(hass, S.sensors, id), offer = Object.entries(S.sensors).filter(([, w]) => w.main || w.offer).map(([k]) => found[k]);
    return s && offer.includes(id) ? { config: { type: `custom:${S.tag}`, ...(S.focus ? withWeather(hass, found) : found) } } : null;
  });
  Card.lib = LIB[S.tag.slice(7, -5)] = { CARD: S.card, TEXTS: S.texts, TEXT_GROUPS: S.groups, EDITOR: S.editor, OPTIONS: S.options, DEFAULTS: S.defaults, SENSORS: S.sensors, tidy: (v) => tidyConfig(S, v), findSensors: (hass, near) => discover(hass, S.sensors, near), suggestion, form: (lang, data = {}) => [calmForm(S.editor[lang]), ...("touch_values" in S.defaults ? [touchForm()] : []), ...S.form(formParts(S, lang), { ...S.defaults, ...data }, true), ...(S.focus ? [forecastForm(S.editor[lang])] : [])], sunAt, slots, range, around, vapor, dewPoint, wetBulb, heat, BASE, dayStart, parts, inkOn, languageName, languageOf, ...lib };
  if (customElements.get(S.tag)) return;
  customElements.define(S.tag, thumbnail(S.focus ? turning(Card, S.focus.about, S.focus) : Card, S.whole));
  customElements.define(`${S.tag}-editor`, signed((S.editorOf || editorOf)(Card)));
  addToPicker(S.card, { type: S.tag, documentationURL: `https://github.com/LeonardoGandini/ha-out-in-the-elements/blob/main/docs/${S.tag.slice(7, -5)}/README.md`, getEntitySuggestion: suggestion });
}
