/*
 * Calm Elements: two quiet looks for every card. Lines draws each picture in thin strokes, Paper cuts it out of flat, pale shapes.
 * Both use the colors of the theme and nothing in them moves.
 * build.mjs puts this file in front of all cards. A card hands over what it knows, and gets its picture back.
 */
const { Calm, calmOf, calmForm, colorForm } = (() => {
  const LOOKS = ["none", "lines", "paper"], HUES = ["none", "icons", "warm", "temperature"], RAD = Math.PI / 180, TAU = Math.PI * 2;
  /* The chosen look, "" for the picture that a card has by itself */
  const calmOf = (config) => { const v = config && config.calm_elements; return v === "lines" || v === "paper" ? v : ""; };
  /* The choice in the visual editor, the same in all cards. Its line of help comes with it: src/words.js. */
  const calmForm = (E) => ({ name: "calm_elements", selector: { select: { mode: "dropdown", options: LOOKS.map((value) => ({ value, label: E[`calm_elements_${value}`] })) } } });
  /* Colors for the forecast in these two looks: only its weather signs, or its lines, too. In the settings of every card that knows the forecast. */
  const colorForm = (E) => ({ name: "forecast_color", selector: { select: { mode: "dropdown", options: HUES.map((value) => ({ value, label: E[`forecast_color_${value}`] })) } } });

  /* ---- Colors: --c is the card's own color, --i the text, --m quiet text, --l hairlines, --b the card, --p what is really behind a word ---- */
  const I = "var(--i)", M = "var(--m)", L = "var(--l)", B = "var(--b)", C = "var(--c)", HOT = "var(--hot)", RAIN = "var(--wet)";
  const COLORS = { solar: ["#b87a00", "#edb440"], lunar: ["#665fc4", "#aaa4f5"], temperature: ["#cc5327", "#ff9569"], wind: ["#16807f", "#5fc6c0"], rain: ["#2f78c4", "#74b4f2"], lightning: ["#7a5fd0", "#b3a0f7"], plant: ["#3d8547", "#83c48a"], forecast: ["#5a7389", "#a0b7cb"] };
  const ON = "[data-calm~=on]", CSS = `
    ha-card${ON}{--b:var(--ha-card-background,var(--card-background-color,#fff));--p:var(--b);--i:var(--primary-text-color,#212121);--m:var(--secondary-text-color,#6b6b6b);--l:color-mix(in srgb,var(--i) 20%,var(--b));--hot:#c93a22;--wet:${COLORS.rain[0]};--lit:#f4d98c;--bright:var(--b);--dull:color-mix(in srgb,var(--m) 9%,var(--b));--shade:color-mix(in srgb,var(--c) 52%,var(--b));background:var(--p);color:var(--i);--dim:var(--m);--ink:var(--i)}
    ha-card[data-calm~=night]{--hot:#ff8068;--wet:${COLORS.rain[1]};--lit:#f1e0ad;--bright:color-mix(in srgb,var(--c) 46%,var(--b));--dull:var(--b);--shade:color-mix(in srgb,var(--c) 30%,var(--b))}
    ${Object.entries(COLORS).map(([k, [day, night]]) => `ha-card[data-calm~=${k}]{--c:${day}}ha-card[data-calm~=${k}][data-calm~=night]{--c:${night}}`).join("")}
    ha-card[data-calm~=paper]{--p:color-mix(in srgb,var(--c) 7%,var(--b))}
    ${ON} .scene.quiet{display:flex;flex-direction:column;color:var(--i);background:none;height:auto}
    ${ON} .scene.quiet[hidden]{display:none}
    ${ON} .quiet>canvas,${ON} .quiet>.over{display:none}${ON} .quiet>.hd{position:relative;inset:auto;color:var(--i);padding-bottom:12px}
    ${ON} .quiet .sub,${ON} .quiet .fields span,${ON}>.fields span{color:var(--m);opacity:1}
    ${ON} .quiet>.hd:empty{display:none}${ON} .art{order:1}${ON} .art svg{display:block;position:static;margin:0;width:100%;max-width:none;height:auto;overflow:hidden}
    ${ON} .art [data-e]:focus-visible{outline:2px solid var(--c);outline-offset:-2px}
    ${ON} .quiet>.fields{order:2;position:static;padding:12px 16px 14px}
    ${ON} .pill{background:none!important;color:inherit!important;padding:0;min-width:0}
    ${ON} .quiet>#press{border-top:1px solid var(--l)}${ON} .quiet>#press svg{display:block;margin:6px auto 0;max-width:112px;width:100%}
    ${ON} .quiet>.feels{position:relative;order:3;border-top:1px solid var(--l);padding:12px 16px 14px}${ON} .feels .globe{border-radius:50%;color:var(--i);text-shadow:none;border:2px solid var(--c)}${ON} .feels .steps{margin-top:12px}
    ha-card[data-calm~=paper] .feels .globe{border-color:transparent;background:color-mix(in srgb,var(--c) 42%,var(--b))}
    ${ON} .quiet>.days{padding:0}${ON} .quiet>.days button[aria-pressed]{background:none}
    ${ON} .sub{color:var(--m)}ha-card[data-calm~=paper] .body>.hd{position:relative;inset:auto;padding-bottom:8px}
    [data-calm~=plant] .tag{color:var(--i)}[data-calm~=plant] .over{background:var(--p)!important}
    [data-calm~=lines] #plants :is(path,circle,ellipse,rect,polygon){fill:var(--b)!important;stroke:color-mix(in srgb,var(--i) 78%,var(--b))!important;stroke-width:.8px!important;opacity:1!important}[data-calm~=lines] #plants [fill=none]{fill:none!important}[data-calm~=lines] #plants [clip-path*=mai-pot]{clip-path:none!important}[data-calm~=lines] #plants [clip-path*=mai-pot]>:not(:first-child){display:none}
    [data-calm~=paper] #plants :is(path,circle,ellipse,rect,polygon){fill:color-mix(in srgb,var(--c) 62%,var(--b))!important}[data-calm~=paper] #plants [fill=none]{fill:none!important;stroke:color-mix(in srgb,var(--c) 62%,var(--b))!important}
    ha-card[data-calm~=rain]{--rain-color:color-mix(in srgb,var(--c) 62%,var(--b))}
    ha-card${ON}{--sun:#f3ab1d;--sunl:#e08c00;--cld:#b4c4d3;--cldl:#7c92a7;--cldd:#7c92a7;--rn:#2f86d6;--sn:#54afe2;--mn:#837cdb;--wd:#2b9c98;--fg:#93a5b5;--hi:#e2652a;--lo:#3a86d0}
    ha-card[data-calm~=night]{--sun:#ffc642;--sunl:#ffc642;--cld:#8ea3b8;--cldl:#a5b8ca;--cldd:#667b90;--rn:#68b2f6;--sn:#a5dbf8;--mn:#f0dfae;--wd:#6bcdc7;--fg:#a3b3c2;--hi:#ff9558;--lo:#6fb3f3}
    .art text{font-family:inherit;font-variant-numeric:tabular-nums}
  `;

  /* ---- Strokes and shapes, as SVG ---- */
  const known = (v) => v !== null && v !== undefined && !Number.isNaN(v), clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), r1 = (v) => Math.round(v * 10) / 10, last = (p) => p[p.length - 1];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])), hash = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const tone = (k, c = C) => `color-mix(in srgb,${c} ${k}%,var(--b))`;
  const path = (d, c = I, w = 1.4, dash = "") => (d ? `<path d="${d}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round${dash ? `;stroke-dasharray:${dash}` : ""}"/>` : "");
  const fill = (d, c) => (d ? `<path d="${d}" style="fill:${c}"/>` : ""), line = (x0, y0, x1, y1, c = L, w = 1, dash) => path(`M${r1(x0)} ${r1(y0)}L${r1(x1)} ${r1(y1)}`, c, w, dash);
  const dot = (x, y, r, f = C, s = "none", w = 0) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" style="fill:${f};stroke:${s};stroke-width:${w}"/>`;
  /* `halo` keeps a word readable on a line */
  const text = (x, y, s, a = "start", c = M, size = 12, weight = 400, halo) => `<text x="${r1(x)}" y="${r1(y)}" text-anchor="${a}" style="fill:${c};font-size:${size}px;font-weight:${weight}${halo ? ";paint-order:stroke;stroke:var(--p);stroke-width:5px;stroke-linejoin:round" : ""}">${esc(s)}</text>`;
  /* A word that opens a sensor */
  const tap = (id, x, y, w, h, body) => (id ? `<g data-e="${esc(id)}" role="button" tabindex="0"><rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" style="fill:transparent"/>${body}</g>` : body);
  const smooth = (p) => { if (p.length < 2) return ""; let d = `M${r1(p[0][0])} ${r1(p[0][1])}`; for (let i = 1; i < p.length - 1; i++) d += `Q${r1(p[i][0])} ${r1(p[i][1])} ${r1((p[i][0] + p[i + 1][0]) / 2)} ${r1((p[i][1] + p[i + 1][1]) / 2)}`; return `${d}L${r1(last(p)[0])} ${r1(last(p)[1])}`; };
  const under = (p, y) => (p.length > 1 ? `${smooth(p)}L${r1(last(p)[0])} ${y}L${r1(p[0][0])} ${y}Z` : "");
  const wave = (w, y, a, len, s = 0) => smooth(Array.from({ length: Math.ceil(w / 8) + 2 }, (_, i) => [i * 8 - 4, y + a * Math.sin(((i * 8) / len) * TAU + s)])), land = (w, y, a, len, s, h, c) => fill(`${wave(w, y, a, len, s)}V${h}H-4Z`, c);
  const at = (x, y, r, deg) => [x + r * Math.sin(deg * RAD), y - r * Math.cos(deg * RAD)], xy = (p) => p.map(r1).join(" ");
  const arc = (x, y, r, a, b) => `M${xy(at(x, y, r, a))}A${r1(r)} ${r1(r)} 0 ${b - a > 180 ? 1 : 0} 1 ${xy(at(x, y, r, b))}`;
  const petal = (x, y, r0, r, a, h) => `M${xy(at(x, y, r0, a - h))}L${xy(at(x, y, r, a - h))}A${r1(r)} ${r1(r)} 0 0 1 ${xy(at(x, y, r, a + h))}L${xy(at(x, y, r0, a + h))}A${r1(r0)} ${r1(r0)} 0 0 0 ${xy(at(x, y, r0, a - h))}Z`;
  const drop = (x, y, s) => `M${r1(x)} ${r1(y - s * 1.7)}C${r1(x + s * 0.5)} ${r1(y - s * 0.8)} ${r1(x + s)} ${r1(y - s * 0.4)} ${r1(x + s)} ${r1(y + s * 0.2)}A${r1(s)} ${r1(s)} 0 1 1 ${r1(x - s)} ${r1(y + s * 0.2)}C${r1(x - s)} ${r1(y - s * 0.4)} ${r1(x - s * 0.5)} ${r1(y - s * 0.8)} ${r1(x)} ${r1(y - s * 1.7)}Z`;
  const bolt = (x, y0, y1, a, step) => { const n = Math.max(1, Math.round((y1 - y0) / step)); let d = `M${r1(x + a * 0.6)} ${r1(y0)}`; for (let i = 1; i < n; i++) { const y = y0 + ((y1 - y0) * i) / n; d += `L${r1(x - a)} ${r1(y + 2)}L${r1(x + a)} ${r1(y - 2)}`; } return `${d}L${r1(x)} ${r1(y1)}`; };
  const cloud = (x, y, s) => `M${r1(x - 14 * s)} ${r1(y + 7 * s)}A${r1(7 * s)} ${r1(7 * s)} 0 0 1 ${r1(x - 11 * s)} ${r1(y - 6 * s)}A${r1(10 * s)} ${r1(10 * s)} 0 0 1 ${r1(x + 7 * s)} ${r1(y - 8 * s)}A${r1(7.6 * s)} ${r1(7.6 * s)} 0 0 1 ${r1(x + 12 * s)} ${r1(y + 7 * s)}Z`;
  const rays = (x, y, r, c = C, w = 1.6, n = 12) => Array.from({ length: n }, (_, i) => line(...at(x, y, r, (i * 360) / n), ...at(x, y, r * 1.28, (i * 360) / n), c, w)).join("");
  /* The bright part of the moon, lit on the right before it tilts */
  const lune = (x, y, r, { lit, tilt = 0 }, style) => { const k = r1(r * Math.abs(1 - 2 * lit)); return `<path transform="translate(${r1(x)} ${r1(y)}) rotate(${r1(tilt)})" d="M0 ${r1(-r)}A${r1(r)} ${r1(r)} 0 0 1 0 ${r1(r)}A${k} ${r1(r)} 0 0 ${lit < 0.5 ? 0 : 1} 0 ${r1(-r)}Z" style="${style}"/>`; };
  const moonLine = (x, y, r, m, w = 1.5) => dot(x, y, r, "var(--dull)") + lune(x, y, r, m, "fill:var(--bright)") + dot(x, y, r, "none", C, w) + lune(x, y, r, m, `fill:none;stroke:${C};stroke-width:${r1(w * 0.8)}`);
  const moonFlat = (x, y, r, m) => dot(x, y, r, "var(--shade)") + lune(x, y, r, m, "fill:var(--lit)");
  /* Weather signs as strokes, for every kind of weather in Home Assistant */
  const KIND = { sunny: "sun", "clear-night": "moon", partlycloudy: "part", "partlycloudy-night": "half", fog: "fog", windy: "wind", "windy-variant": "wind", rainy: "rain", pouring: "rain", snowy: "snow", "snowy-rainy": "snow", hail: "snow", lightning: "storm", "lightning-rainy": "storm", frost: "frost" };
  function sign(cond, x, y, s = 1, w = 1.5) {
    const k = KIND[cond] || "cloud", flat = (list) => list.map(([a, b, c]) => line(x + a * s, y + c * s, x + b * s, y + c * s, I, w)).join(""), crescent = (cx, cy, r) => path(`${arc(cx, cy, r, 35, 235)}A${r1(r * 0.86)} ${r1(r * 0.86)} 0 0 0 ${xy(at(cx, cy, r, 35))}Z`, I, w);
    if (k === "sun") return dot(x, y, 5 * s, "none", I, w) + rays(x, y, 8 * s, I, w, 8);
    if (k === "moon") return crescent(x, y, 8 * s);
    if (k === "part") return path(arc(x + 5 * s, y - 5 * s, 6 * s, -48, 118), I, w) + path(cloud(x - 2 * s, y + 3 * s, 0.66 * s), I, w);
    if (k === "half") return crescent(x + 7 * s, y - 6 * s, 5 * s) + path(cloud(x - 2 * s, y + 3 * s, 0.66 * s), I, w);
    if (k === "fog") return flat([[-9, 7, -5], [-7, 10, 0], [-10, 6, 5]]);
    if (k === "wind") return path(`M${xy([x - 10 * s, y - 2 * s])}h${r1(13 * s)}a${r1(3.2 * s)} ${r1(3.2 * s)} 0 1 0 ${r1(-3 * s)} ${r1(-4.4 * s)}M${xy([x - 10 * s, y + 3 * s])}h${r1(17 * s)}a${r1(3 * s)} ${r1(3 * s)} 0 1 1 ${r1(-3 * s)} ${r1(4 * s)}`, I, w);
    if (k === "frost") return [0, 60, 120].map((a) => line(...at(x, y, 8 * s, a), ...at(x, y, 8 * s, a + 180), I, w)).join("");
    const body = path(cloud(x, y - (k === "cloud" ? 0 : 2 * s), 0.72 * s), I, w), low = y + 7.5 * s;
    if (k === "rain") return body + [-5, 0, 5].map((d) => line(x + d * s, low, x + (d - 1.6) * s, low + 5 * s, I, w)).join("");
    if (k === "snow") return body + [-5, 0, 5].map((d) => dot(x + d * s, low + 2.5 * s, 1.2 * s, I)).join("");
    if (k === "storm") return body + path(`M${xy([x + 1.5 * s, low - 2 * s])}L${xy([x - 2 * s, low + 3 * s])}H${r1(x + 2 * s)}L${xy([x - s, low + 8 * s])}`, I, w);
    return body;
  }
  /* The same signs in color: `paper` as flat shapes, otherwise as strokes with a touch of color inside */
  function hue(cond, x, y, s = 1, paper = false) {
    const k = KIND[cond] || "cloud", w = paper ? 2.1 * Math.max(1, s * 0.8) : 1.6 * Math.max(1, s * 0.72), P = (n) => `var(--${n})`, soft = (n) => `color-mix(in srgb,var(--${n}) 20%,var(--b))`;
    const shape = (d, f, l) => `<path d="${d}" style="${paper ? `fill:${P(f)}` : `fill:${soft(f)};stroke:${P(l || f)};stroke-width:${r1(w)};stroke-linejoin:round`}"/>`, ball = (cx, cy, r) => (paper ? dot(cx, cy, r, P("sun")) : dot(cx, cy, r, soft("sun"), P("sunl"), r1(w)));
    const shine = (cx, cy, r, c, from = 0, n = 8, of = 8) => Array.from({ length: n }, (_, i) => line(...at(cx, cy, r, from + (i * 360) / of), ...at(cx, cy, r + 3 * s, from + (i * 360) / of), P(c), r1(w))).join("");
    const crescent = (cx, cy, r) => { const k = r / 7.6, q = (a, b) => `${r1(cx + (a - 11.9) * k)} ${r1(cy + (b - 12.1) * k)}`; return shape(`M${q(19, 14.6)}A${r1(r)} ${r1(r)} 0 1 1 ${q(10.2, 4.9)}A${r1(6.6 * k)} ${r1(6.6 * k)} 0 0 0 ${q(19, 14.6)}Z`, "mn"); }, puff = (cx, cy, z, dark) => shape(cloud(cx, cy, z), dark ? "cldd" : "cld", "cldl"), flat = (list, c) => list.map(([a, b, h]) => line(x + a * s, y + h * s, x + b * s, y + h * s, P(c), r1(w))).join("");
    if (k === "sun") return ball(x, y, (paper ? 5.6 : 5) * s) + shine(x, y, 8 * s, paper ? "sun" : "sunl");
    if (k === "moon") return crescent(x, y, 8.2 * s);
    if (k === "part") return ball(x + 5 * s, y - 4.6 * s, 4.6 * s) + shine(x + 5 * s, y - 4.6 * s, 6.6 * s, paper ? "sun" : "sunl", -45, 5) + puff(x - 1.6 * s, y + 3.2 * s, 0.65 * s);
    if (k === "half") return crescent(x + 6 * s, y - 5 * s, 6 * s) + puff(x - 1.6 * s, y + 3.2 * s, 0.65 * s);
    if (k === "fog") return flat([[-9, 7, -5], [-7, 10, 0], [-10, 6, 5]], "fg");
    if (k === "wind") return path(`M${xy([x - 10 * s, y - 2 * s])}h${r1(13 * s)}a${r1(3.2 * s)} ${r1(3.2 * s)} 0 1 0 ${r1(-3 * s)} ${r1(-4.4 * s)}M${xy([x - 10 * s, y + 3 * s])}h${r1(17 * s)}a${r1(3 * s)} ${r1(3 * s)} 0 1 1 ${r1(-3 * s)} ${r1(4 * s)}`, P("wd"), r1(w));
    if (k === "frost") return [0, 60, 120].map((a) => line(...at(x, y, 8 * s, a), ...at(x, y, 8 * s, a + 180), P("sn"), r1(w))).join("");
    const body = puff(x, y - (k === "cloud" ? 0 : 3 * s), 0.7 * s, k === "storm" || cond === "pouring"), low = y + 6 * s, fall = (list, h) => list.map((d) => line(x + d * s, low, x + (d - h * 0.32) * s, low + h * s, P("rn"), r1(w))).join("");
    if (k === "rain") return body + (cond === "pouring" ? fall([-6, -2, 2, 6], 6) : fall([-4.6, 0.6, 5.8], 5));
    if (k === "snow") return body + [[-5, 1], [0, 4], [5, 1]].map(([d, h], i) => (cond === "snowy-rainy" && i === 1 ? fall([0.6], 5) : dot(x + d * s, low + (h + 0.6) * s, 1.5 * s, P("sn")))).join("");
    if (k === "storm") return body + (cond === "lightning-rainy" ? fall([-6, 6.6], 4.4) : "") + `<path d="M${xy([x + 1.8 * s, low - 4.4 * s])}L${xy([x - 3.2 * s, low + 2.4 * s])}H${r1(x)}L${xy([x - 1.4 * s, low + 7.4 * s])}L${xy([x + 4 * s, low + 0.2 * s])}H${r1(x + 0.9 * s)}Z" style="fill:${P("sun")};stroke:${paper ? "none" : P("sunl")};stroke-width:1;stroke-linejoin:round"/>`;
    return body;
  }
  /* How warm it is, as a color */
  const HEAT = [[-10, "#5b62cf", "#8f95f5"], [0, "#2f86d6", "#68b2f6"], [8, "#1f9d9a", "#5fd0c6"], [14, "#62a63a", "#9ad66b"], [19, "#dca010", "#ffd04a"], [25, "#e8762a", "#ff9e55"], [32, "#d43d2c", "#ff7463"]];
  /* Values of a scale between two heights, with at least `min` between its ends */
  const scaleY = (lists, top, low, min = 1) => { const a = lists.flat().filter(known), lo = a.length ? Math.min(...a) : 0, hi = a.length ? Math.max(...a) : 1, s = Math.max(min, hi - lo); return Object.assign((v) => low - ((v - lo) / s) * (low - top), { lo, hi }); };
  /* A row of values as pieces, split where nothing is known */
  const pieces = (list, X, Y) => { const out = []; let now = null; (list || []).forEach((v, i) => { if (!known(v)) { now = null; return; } if (!now) out.push((now = [])); const x = X(i); now.push([x < 3 ? 0 : x, Y(v)]); }); return out.filter((p) => p.length > 1); };
  const all = (list, make) => list.map(make).join(""), end = (p, r = 4.5) => dot(...p, r + 2.5, "var(--p)") + dot(...p, r);
  /* Hours and other words below a picture: { x, text, on }, as the cards make them for their own pictures */
  const below = (list, y, c = M) => all(list || [], (q) => text(q.x, y, q.text, /end/.test(q.on) ? "end" : "middle", / on/.test(q.on) ? I : c));

  /* ------------------------------------------------------------------ */
  /* The pictures. Each one gets what its card knows and the width, and  */
  /* returns its height and its shapes.                                  */
  /* ------------------------------------------------------------------ */
  const PICTURES = {
    /* way: the sun over 24 hours as [0 to 1, height], now: the same for this moment, top: how high it gets, gray: how cloudy it is, 0 to 1, times: sunrise and sunset */
    solar(look, { way, now, top, gray, times, tall = 0 }, W) {
      const paper = look === "paper", y0 = paper ? 122 : 114, H = paper ? 170 : 172, k = (84 / Math.max(20, top)) * (1 - tall) + ((76 + 8 * clamp(top / 60, 0, 1)) / Math.max(1, top)) * tall, deep = Math.min(-1, ...way.map((q) => q[1])), Y = (v) => (v < 0 ? (paper ? y0 : y0 + 28 * (Math.sin((v / deep) * 1.57) * (1 - tall) + (1 - Math.exp((v * k) / 28)) * tall)) : y0 - v * k), p = way.map(([x, v]) => [x * W, Y(v)]), here = [now[0] * W, Y(now[1])], done = [...p.filter((q) => q[0] < here[0]), here];
      const words = (c) => all(times, (q) => text(clamp(q.x * W, 44, W - 44), H - (paper ? 12 : 4), q.text, "middle", c, 13));
      if (paper) return [H, fill(under(p, y0), tone(16)) + fill(under(done, y0), tone(30)) + (now[1] > -4 ? dot(here[0], y0 - now[1] * k, 24, tone(85)) : "") + fill(`M0 ${y0}H${W}V${H}H0Z`, tone(24)) + land(W, 144, 5, 260, 1, H, tone(38)) + (gray > 0.5 ? fill(cloud(W * 0.68, 42, 2.3), tone(24, M)) + fill(cloud(W * 0.3, 60, 1.6), tone(16, M)) : "") + words(I)];
      return [H, path(smooth(p), L, 1.6) + (gray > 0.5 ? path(cloud(W * 0.2, 32, 1.7), M, 1.3) + path(cloud(W * 0.8, 24, 1.3), L, 1.3) : "") + path(smooth(done), C, 2.2) + line(0, y0, W, y0, I, 1.5) + path(wave(W, y0 + 13, 2, 150), M, 1) + path(wave(W, y0 + 25, 2.4, 190, 2), L, 1) + (now[1] > -0.8 ? line(...here, here[0], y0, C, 1.2, "1 5") + dot(...here, 18, "var(--p)") + dot(...here, 10, B, C, 2) + rays(...here, 15) : dot(...here, 6, B, C, 2)) + words(M)];
    },
    /* moon: { lit, tilt }, week: the next nights with { name, text, mark }, empty without them */
    lunar(look, { moon, week, red }, W) {
      const paper = look === "paper", r = paper ? 54 : 50, n = week.length, s = (W - 32) / Math.max(1, n), x = (i) => 16 + s * (i + 0.5), y = paper ? 60 : 56;
      const nights = (y1) => { const dots = (q, i, h) => (q.mark ? dot(x(i), h, 2.4, C) : ""); return all(week, paper
        ? (q, i) => text(x(i), y1 + 10, q.name, "middle", i ? M : I) + moonFlat(x(i), y1 + 32, Math.min(13, s * 0.36), q) + text(x(i), y1 + 63, q.text, "middle", M) + dots(q, i, y1 + 72)
        : (q, i) => text(x(i), y1 + 24, q.name, "middle", i ? M : I, 12, i ? 400 : 500) + moonLine(x(i), y1 + 47, Math.min(11, s * 0.32), q, i ? 1.2 : 1.8) + text(x(i), y1 + 77, q.text, "middle", M) + dots(q, i, y1 + 86)); };
      const stars = paper || !moon ? "" : all([...Array(9).keys()], (i) => { const a = 20 + hash(i + 3) * (W - 40), b = 8 + hash(i + 8) * 100, q = hash(i) > 0.5 ? 3.4 : 2.3; return Math.abs(a - W / 2) < 72 ? "" : line(a - q, b, a + q, b, M, 1.2) + line(a, b - q, a, b + q, M, 1.2); });
      if (!moon && !n) return [0, ""];
      if (!moon) return paper ? [80, nights(14)] : [94, nights(2)];
      const full = paper ? moonFlat(W / 2, y, r, moon) : moonLine(W / 2, y, r, moon, 2), top = stars + (red ? `<g style="${paper ? "--lit" : "--bright"}:color-mix(in srgb,#c2583a ${paper ? 60 : 32}%,var(--b))">${full}</g>` : full);
      if (!n) return [y + r + 10, top];
      return paper ? [210, top + nights(134)] : [218, top + line(0, 126, W, 126) + nights(126)];
    },
    /* days: today, yesterday and the day before, X: their places, ahead: the rest of today, now: [x, value], marks: [value, text], notes: two words below the chart */
    temperature(look, { days, X, ahead, now, marks, hours, notes }, W) {
      const at = X; X = (i) => (at(i) > W - 4 ? W : at(i));
      const paper = look === "paper", top = paper ? 26 : 16, low = 124, some = days && days.some((l) => l.some(known)), Y = some ? scaleY([...days, ahead || []], top, low, days.min || 4) : null;
      let H = 0, out = "";
      if (some) {
        const [a, b, c] = days.map((l) => pieces(l, X, Y)), here = now && [clamp(now[0], 6, W - 6), Y(now[1])], next = pieces(ahead, X, Y), join = here && a.length ? [...a.slice(0, -1), [...last(a).filter((q) => q[0] < here[0] - 1), here]] : a, rest = here && next.length ? [[here, ...next[0].filter((q) => q[0] > here[0] + 2)], ...next.slice(1)] : next;
        if (paper) { H = 168; const right = here && here[0] > W - 70; out = all(b, (p) => fill(under(p, H - 22), tone(12))) + all(rest, (p) => fill(under(p, H - 22), tone(20))) + all(join, (p) => fill(under(p, H - 22), tone(42))) + fill(`M0 ${H - 22}H${W}V${H}H0Z`, tone(12)) + (here ? dot(...here, 7, tone(90)) + text(here[0] + (right ? -12 : 12), here[1] - 10, now[2], right ? "end" : "start", I, 15, 500, true) : "") + below(hours, H - 7, I); }
        else { H = 158; const list = marks(Y.lo, Y.hi).map(([v, s]) => [Y(v), s]); out = all(list, ([y]) => line(50, y, W, y)) + all(c, (p) => path(smooth(p), L, 1.6)) + all(b, (p) => path(smooth(p), M, 1.3, "4 4")) + all(rest, (p) => path(smooth(p), C, 1.4, "1 5")) + all(join, (p) => path(smooth(p), C, 2.6)) + (here ? end(here) : "") + all(list, ([y, s]) => text(16, y + 4, s, "start", M, 12, 400, true)) + below(hours, 152); }
      }
      if (notes && notes.length) { out += text(16, H + 16, notes[0], "start", I, 13) + (notes[1] ? text(W - 16, H + 16, notes[1], "end", M, 13) : ""); H += 26; }
      return [H, out];
    },
    /* rose: 16 shares, from: degrees or null, letters: N E S W, side: the direction in letters, winds and gusts: rows of values, best: [index, text] */
    wind(look, { rose, from, letters, side, winds, gusts, X, best, hours }, W) {
      const paper = look === "paper", R = paper ? 84 : 74, x = W / 2, y = paper ? 98 : 98; let H = 0, out = "";
      if (letters) {
        const top = Math.max(0.01, ...(rose || [])), in_ = side.length > 2 ? 27 : 24;
        H = paper ? 196 : 198;
        if (!paper && from !== null) out += all([...Array(13).keys()], (i) => { const a = (from + 180) % 360, l = 34 + hash(i) * 40, u = Math.sin(a * RAD), v = -Math.cos(a * RAD), sx = hash(i + 5) * W, sy = 10 + hash(i + 31) * 180, m = [sx + u * l * 0.5, sy + v * l * 0.5]; return Math.hypot(m[0] - x, m[1] - y) < R + 40 ? "" : path(`M${xy([sx, sy])}Q${xy([m[0] - v * 7, m[1] + u * 7])} ${xy([sx + u * l, sy + v * l])}`, L, 1.5); });
        out += paper ? dot(x, y, R, tone(13)) : dot(x, y, R, "none", M, 1.3) + dot(x, y, R * 0.62, "none", L, 1);
        if (!paper) out += all(letters, (s, i) => { const [a, b] = at(x, y, R + 15, i * 90); return from !== null && Math.abs(((from - i * 90 + 540) % 360) - 180) < 16 ? "" : text(a, b + 4, s, "middle"); });
        out += all(rose || [], (v, i) => { if (v < 0.01) return ""; const d = petal(x, y, in_, in_ + Math.sqrt(v / top) * (R - in_ - 8), i * 22.5, paper ? 9.6 : 8.5); return paper ? fill(d, tone(52)) : `<path d="${d}" style="fill:${tone(14)};stroke:${C};stroke-width:1.5;stroke-linejoin:round"/>`; });
        if (from !== null) out += paper ? fill(`M${[at(x, y, R - 8, from), at(x, y, R + 12, from - 9), at(x, y, R + 12, from + 9)].map(xy).join("L")}Z`, tone(95)) : fill(`M${[at(x, y, R - 5, from), at(x, y, R + 12, from - 8), at(x, y, R + 8, from), at(x, y, R + 12, from + 8)].map(xy).join("L")}Z`, I);
        out += text(x, y + 5, side, "middle", I, side.length > 2 ? 14 : 16, 500);
      }
      if (winds) {
        const y0 = H + (best ? 22 : 8), base = y0 + 46, Y = scaleY([winds, gusts, [0]], y0, base, 5), p = pieces(winds, X, Y), g = pieces(gusts, X, Y);
        out += paper ? all(g, (q) => fill(under(q, base + 22), tone(12))) + all(p, (q) => fill(under(q, base + 22), tone(34))) : all(g, (q) => path(smooth(q), M, 1.1)) + all(p, (q) => path(smooth(q), C, 2)) + (p.length ? end([Math.min(W - 6, last(last(p))[0]), last(last(p))[1]], 3.6) : "") + line(0, base + 1, W, base + 1);
        if (best) out += text(clamp(X(best[0]), 24, W - 24), Y(gusts[best[0]]) - 7, best[1], "middle", I, 12, 500, true);
        H = base + 22; out += below(hours, H - 5, paper ? I : M);
      }
      return [H, out];
    },
    /* drops: { x, v } in mm/h, rows: { label, value, id }, hours below the drops */
    rain(look, { drops, hours, rows }, W) {
      const paper = look === "paper", wet = drops.filter((q) => q.v > 0.02), top = Math.max(2, ...wet.map((q) => q.v)), high = (v) => Math.sqrt(v / top); let H = 0, out = "";
      if (!paper && wet.length) { out = path(`M0 14${"q23 13 46 0".repeat(Math.ceil(W / 46))}`, I, 1.6); H = 34; }
      if (wet.length) {
        if (paper) { out += all(wet, (q) => fill(drop(q.x, 26, 2.4 + high(q.v) * 6), tone(62))) + below(hours, 58); H = 66; }
        else { out += all(wet, (q) => { const y = 30 + high(q.v) * 50; return line(q.x, 23, q.x, y - 6, C, 1.5) + `<path d="${drop(q.x, y, 3.4)}" style="fill:${B};stroke:${C};stroke-width:1.6"/>`; }) + below(hours, 106); H = 116; }
      }
      const n = rows.length, step = paper ? 42 : 34, full = H + 6 + n * step + (paper && n ? 2 : 0), shade = [14, 26, 38, 48, 56, 62, 68, 74];
      out += all(rows, (q, i) => { const y = H + 8 + i * step; return tap(q.id, 0, y + 3, W, step - 3, paper ? land(W, y, 4, 150 + i * 60, i * 2.2, full, tone(shade[i])) + text(16, y + 28, q.label, "start", I, 14) + text(W - 16, y + 28, q.value, "end", I, 16, 500) : path(wave(W, y, Math.max(1, 3 - i * 0.6), 120 + i * 50, i * 2), i ? (i > 1 ? L : M) : C, i ? 1.4 : 2.2) + text(16, y + 23, q.label, "start", M, 13) + text(W - 16, y + 23, q.value, "end", I, 15, 500)); });
      return [full, out];
    },
    /* Only Paper: in Lines the card has its own line look. km: [distance, text], strikes: { x, km } with x from 0 to 1, storm: is there one now */
    lightning(look, { km, strikes, storm, hours }, W) {
      const H = hours.length ? 186 : 168, X = (x) => 64 + x * (W - 94), Y = (k) => 44 + (1 - Math.min(1, Math.sqrt(k / 45))) * 92, hill = (k, a) => land(W, Y(k), 3, 170 + k * 6, k, H, tone(a)), e = storm && strikes.length ? last(strikes) : null;
      return [H, (storm ? fill(`${wave(W, 22, 7, 120)}V-9H-4Z`, tone(34)) : "") + hill(40, 9) + hill(20, 16) + hill(10, 26) + hill(5, 38) + all(km, ([k, s]) => text(16, Y(k) + 16, s, "start", I)) + all(strikes, (s) => dot(X(s.x), Y(s.km), 3.6, s === e ? HOT : s.km <= 10 ? tone(70, HOT) : tone(80))) + (e ? path(bolt(X(e.x), 22, Y(e.km), 6, 22), HOT, 3.4) : "") + all(hours, (q) => text(X(q.x), H - 8, q.text, q.end ? "end" : "middle", I))];
    },
    /* days: { name, cond, a, b, top, low, wet, amount, note, moon }: a and b are its two values, top and low the same as text.
       bars: one value that starts at zero. at: the chosen day. high: the room for the chart. hours: the chosen day with { title, sky, list, wet, marks, best }. */
    forecast(look, { days, bars, at: sel, high, hours, snow, color, night, deg, kind }, W) {
      const paper = look === "paper", n = days.length, s = W / n, x = (i) => s * (i + 0.5), every = s < 24 ? 2 : 1, small = s < 40, y0 = color ? 92 : 84, y1 = y0 + high, two = !bars && days.some((d) => known(d.b)), pick = (d) => [d.a, two ? d.b : null], Y = bars ? scaleY([days.map((d) => d.a), [0]], y0, y1, bars) : scaleY(days.map(pick), y0, y1 - (two || paper ? 20 : 0), 6), k = Math.min(1.1, s / 34), foot = y1 + 14, notes = days.some((d) => d.note);
      const word = (i, y, t, c = I, size = 14, w = 400, halo) => (t && i % every === 0 ? text(x(i), y, t, "middle", c, small ? 11 : size, w, halo && i !== sel) : ""), wide = (key) => { const p = days.map((d, i) => [x(i), known(d[key]) ? Y(d[key]) : null]).filter((q) => q[1] !== null); return p.length ? [[0, p[0][1]], ...p, [W, last(p)[1]]] : []; };
      /* With colored lines, degrees are warm and cold, and everything else has the color of its own card */
      const full = color && color !== "icons", warm = full && deg, scale = warm && color === "temperature", own = full && !deg && COLORS[kind] ? COLORS[kind][night ? 1 : 0] : null;
      /* A gradient that follows the degrees between two values */
      const heat = (id, Yv, a, b) => { const lo = Math.min(a, b) - 0.5, hi = Math.max(a, b) + 0.5, stops = [lo, ...HEAT.map((h) => h[0]).filter((t) => t > lo && t < hi), hi], mixAt = (t) => { const i = Math.max(1, HEAT.findIndex((h) => h[0] >= t)), j = t > 32 ? HEAT.length - 1 : i, [p, q] = [HEAT[j - 1], HEAT[j]], k = clamp((t - p[0]) / (q[0] - p[0])), n = night ? 2 : 1; return `color-mix(in srgb,${q[n]} ${Math.round(k * 100)}%,${p[n]})`; }; return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${r1(Yv(lo))}" y2="${r1(Yv(hi))}">${stops.map((t) => `<stop offset="${(((t - lo) / (hi - lo)) * 100).toFixed(1)}%" style="stop-color:${mixAt(t)}"/>`).join("")}</linearGradient>`; };
      const temps = warm ? days.flatMap((d) => [d.a, d.b]).filter(known) : [], C = own || "var(--c)", tone = (k, c = C) => `color-mix(in srgb,${c} ${k}%,var(--b))`;
      const HI = scale ? "url(#mai-days)" : warm ? "var(--hi)" : C, LO = scale ? "url(#mai-days)" : warm ? "var(--lo)" : M;
      let out = sel >= 0 ? `<rect x="${r1(s * sel + 1)}" y="0" width="${r1(s - 2)}" height="${foot + (!notes ? 4 : "wet" in days[0] ? 40 : 22)}" rx="10" style="fill:${tone(paper ? 13 : 8, paper ? C : I)}"/>` : "";
      if (scale) out = heat("mai-days", Y, Math.min(...temps), Math.max(...temps)) + out;
      if (warm && !scale) out = `<linearGradient id="mai-days" x1="0" x2="0" y1="0" y2="1"><stop offset="0" style="stop-color:var(--hi)"/><stop offset="1" style="stop-color:var(--lo)"/></linearGradient>` + out;
      out += all(days, (d, i) => word(i, 17, d.name, i === sel ? I : M, 13, i === sel ? 500 : 400) + (d.moon ? (paper ? moonFlat : moonLine)(x(i), 42, Math.min(11, s * 0.34), d.moon) : color ? hue(d.cond, x(i), 45, Math.min(1.5, s / 32), paper) : sign(d.cond, x(i), 41, k)));
      if (bars) out += all(days, (d, i) => { const y = known(d.a) ? Y(d.a) : y1; return (y1 - y > 1 ? (paper ? `<rect x="${r1(x(i) - Math.min(11, s * 0.3))}" y="${r1(y)}" width="${r1(Math.min(22, s * 0.6))}" height="${r1(y1 - y)}" rx="${r1(Math.min(6, (y1 - y) / 2))}" style="fill:${tone(i === sel ? 78 : 44)}"/>` : line(x(i), y1, x(i), y, C, 1.6) + dot(x(i), y, 3.4, B, C, 1.6)) : dot(x(i), y1 - 2, 1.6, M)) + word(i, y - 9, d.top, I, 14, 500); }) + (paper ? "" : line(0, y1, W, y1));
      else if (paper) out += all(days, (d, i) => { if (!known(d.a)) return ""; const a = Y(d.a), b = Math.max(known(d.b) ? Y(d.b) : a, a + 18), w = Math.min(18, s * 0.5); return `<rect x="${r1(x(i) - w / 2)}" y="${r1(a)}" width="${r1(w)}" height="${r1(b - a)}" rx="${r1(w / 2)}" style="${warm ? `fill:url(#mai-days);opacity:${i === sel ? 1 : 0.82}` : `fill:${tone(i === sel ? 78 : 40)}`}"/>` + word(i, a - 7, d.top, I, 14, 500) + word(i, b + 16, d.low, M, 13); });
      else out += path(smooth(wide("a")), HI, warm ? 2.8 : 2.4) + path(smooth(wide("b")), LO, warm ? 2 : 1.4) + all(days, (d, i) => (known(d.a) ? word(i, Y(d.a) - 9, d.top, I, 14, 500, true) : "") + (known(d.b) ? word(i, Y(d.b) + 18, d.low, M, 13, 400, true) : ""));
      const wet = (d, i) => { const icy = snow(d.cond), r = 2.4 + Math.min(5, Math.sqrt(d.wet || 0) * 1.4); return !d.wet ? dot(x(i), foot + 4, 1.4, M) : icy ? dot(x(i), foot + 4, r, paper ? (color ? "var(--sn)" : tone(50, M)) : B, paper ? "none" : color ? "var(--sn)" : M, paper ? 0 : 1.4) : paper ? fill(drop(x(i), foot + 5, r), tone(60, RAIN)) : `<path d="${drop(x(i), foot + 5, r)}" style="fill:${B};stroke:${RAIN};stroke-width:1.5"/>`; };
      if (notes) out += all(days, (d, i) => ("wet" in d ? wet(d, i) : "") + word(i, "wet" in d ? foot + 30 : foot + 8, d.note, d.wet || !("wet" in d) ? I : M, 13));
      const day = foot + (notes ? ("wet" in days[0] ? 42 : 24) : 4);
      let H = day;
      if (hours) {
        const { from, to, list, marks, best } = hours, X = (t) => ((t - from) / (to - from)) * W, top = H + 58, base = top + 48, V = scaleY([list.map((q) => q.v), hours.zero ? [0] : []], top, base - (hours.zero ? 0 : 8), hours.size), p = list.map((q) => [X(q.t), V(q.v)]), rain = list.filter((q) => q.wet >= 0.05), most = Math.max(2, ...rain.map((q) => q.wet)), step = X(from + 36e5);
        if (p.length && p[0][0] < step) p.unshift([0, p[0][1]]); if (p.length && last(p)[0] > W - step) p.push([W, last(p)[1]]);
        out += line(0, H + 2, W, H + 2) + text(16, H + 25, hours.title, "start", I, 13, 500) + (hours.sky ? text(W - 16, H + 25, hours.sky, "end", M, 13) : "") + (hours.none ? text(W / 2, base - 18, hours.none, "middle", M, 13) : "");
        const vals = list.map((q) => q.v).filter(known); if (scale && vals.length) out += heat("mai-hours", V, Math.min(...vals), Math.max(...vals));
        const CH = scale ? "url(#mai-hours)" : warm ? "var(--hi)" : C;
        const water = (h, a) => all(rain, (q) => { const e = Math.max(2, Math.sqrt(q.wet / most) * h); return `<rect x="${r1(X(q.t) - step / 2 + 1)}" y="${r1(base - e)}" width="${r1(Math.max(1, step - 2))}" height="${r1(e)}" rx="1.5" style="fill:${tone(a, RAIN)}"/>`; });
        out += hours.bars ? water(46, paper ? 60 : 45) : paper ? (warm ? `<path d="${under(p, base)}" style="fill:${CH};opacity:${night ? 0.55 : 0.45}"/>` : fill(under(p, base), tone(34))) + water(24, 62) : water(24, 45) + path(smooth(p), CH, warm ? 2.6 : 2);
        if (hours.now > from && hours.now < to) out += line(X(hours.now), top - 6, X(hours.now), base, I, 1.4);
        out += line(0, base, W, base) + (best ? text(clamp(X(best[0]), 26, W - 26), (hours.bars ? base - Math.max(2, Math.sqrt(best[1] / most) * 46) : V(best[1])) - 8, best[2], "middle", I, 13, 500, true) : "") + all(marks, ([t, w]) => text(X(t), base + 17, w, "middle"));
        H = base + 26;
      }
      return [H, out, day];
    },
    /* The ground under the plants of the plants card, which draws them itself. L: its layout, plants: { x, m, dry, wet } */
    ground(look, { L: q, y, plants }, W) {
      const rail = q.rail ? r1(q.base - q.rail * q.k) : 0, hang = rail ? line(0, rail, W, rail, look === "paper" ? tone(45) : I, look === "paper" ? 4 : 1.6) : "", edge = Array.from({ length: Math.ceil(W / 8) + 1 }, (_, i) => [i * 8, y(i * 8)]);
      if (look === "paper") return [q.height, hang + fill(under(edge, q.height), tone(20))];
      const long = Math.min(60, q.slot * 0.6), bar = (p) => { const x = p.x - long / 2, h = q.base + 15; return line(x, h, x + long, h, L, 5) + (p.m > 0 ? line(x, h, x + Math.max(0.5, long * p.m), h, p.dry ? HOT : p.wet ? RAIN : C, 5) : ""); };
      return [q.height, hang + path(smooth(edge), I, 1.6) + all(plants, bar)];
    },
  };

  /* Is the text light, so the card is dark? The theme says it in any color that CSS knows. */
  function isNight(card) {
    const s = getComputedStyle(card), color = String((s.getPropertyValue && s.getPropertyValue("--primary-text-color")) || s.color || "").trim(), h = /^#([0-9a-f]{3,8})$/i.exec(color), rgb = h ? (h[1].length < 6 ? [...h[1]].slice(0, 3).map((c) => parseInt(c + c, 16)) : [0, 2, 4].map((i) => parseInt(h[1].slice(i, i + 2), 16))) : /^rgb/i.test(color) ? (color.match(/[\d.]+/g) || []).slice(0, 3).map(Number) : null;
    return rgb && rgb.length === 3 ? 0.3 * rgb[0] + 0.59 * rgb[1] + 0.11 * rgb[2] > 140 : !!((card._hass && card._hass.themes) || {}).darkMode;
  }

  const Calm = {
    /* The options of a card with the ones that a calm look brings along */
    quiet: (config, own) => (calmOf(config) ? { ...config, ...own } : config),
    LOOKS, HUES, COLORS, PICTURES, isNight,
    /* One weather sign on its own, for the current weather */
    sign: (cond, size, look, color) => `<svg viewBox="-14 -14 28 28" width="${size}" height="${size}" aria-hidden="true">${color ? hue(cond, 0, 0, 1.12, look === "paper") : sign(cond, 0, 0, 1.12, 1.2)}</svg>`,
    /* Where a strike stands on the hills of Paper */
    strike: (s, W) => ({ x: 64 + s.x * (W - 94), y: 44 + (1 - Math.min(1, Math.sqrt(s.km / 45))) * 92 }),
    /* A picture as SVG */
    svg(name, look, data, width, label = "") { const W = Math.max(160, Math.round(width)), [h, body, day] = PICTURES[name](look, data, W), H = Math.ceil(h); return { H, day, html: `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"${label ? ` role="img" aria-label="${esc(label)}"` : ""}>${body}</svg>` }; },
    /* A small line without words, 112 pixels wide */
    trail(list) {
      const Y = scaleY([list], 5, 23, 4), p = pieces(list, (i) => 4 + (i / (list.length - 1)) * 104, Y);
      return `<svg viewBox="0 0 112 28">${all(p, (q) => path(smooth(q), M, 1.6))}${p.length ? dot(...last(last(p)), 3) : ""}</svg>`;
    },
    /* The line of help below the choice in the visual editor */
    help: (E, name) => (["calm_elements", "forecast_color", "flag", "flag_color"].includes(name) ? E[`${name}_help`] : undefined),
    /* What the page needs to know about a card in one of the two looks, as the attribute data-calm */
    mark(card, name) {
      const root = card.shadowRoot, look = calmOf(card._config);
      if (!look) return "";
      if (!root._calm) { root._calm = true; const s = document.createElement("style"); s.textContent = CSS; root.append(s); }
      return `on ${look} ${name}${isNight(card) ? " night" : ""}`;
    },
    /* Dresses the ha-card of a card, and puts the picture into its scene. Without a picture everything goes back to how it was. */
    dress(card, box, name) { const v = Calm.mark(card, name); if ((box.dataset.calm || "") !== v) box.dataset.calm = v; return !!v; },
    show(scene, html, on = !!html) {
      let art = scene._art;
      scene.classList.toggle("quiet", on);
      if (on) scene.style.height = scene.style.background = "";
      if (!html && !art) return;
      if (!art) { art = scene._art = document.createElement("div"); art.className = "art"; scene.append(art); }
      art.hidden = !html;
      if (html && art._html !== html) { art._html = html; art.innerHTML = html; }
    },
  };
  return { Calm, calmOf, calmForm, colorForm };
})();
