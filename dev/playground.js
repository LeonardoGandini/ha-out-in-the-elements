/* The playground: every card on one page. The cards and their settings are the real ones, only the weather is made up. */
{
  const $ = (id) => document.getElementById(id), HOUR = 36e5, ICONS = document.currentScript.dataset.icons, esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const T = {
    en: { sub: "Weather, sky and garden cards for Home Assistant.", intro: "Pick one, change the weather, try every option.", by: "Human recipe cooked with AI.", place: "Place", units: "Units", dark: "Dark dashboard", time: "Time", options: "Options", reset: "Reset", copy: "Copy YAML", copied: "Copied", select: "Selected, press Ctrl+C", from: "Start from", all: "All cards", fresh: "New", open: "Options", width: "Card width", event: "Jump to", choose: "Choose an event", date: "Date", note: "Put your own sensors in place of the ones that start with YOUR_.", scenes: "Weather", font: "Font: Roboto", theme: "To use this font on every card, add one line to your Home Assistant theme:" },
    it: { sub: "Meteo, cielo e giardino: card per Home Assistant.", intro: "Scegline una, cambia il meteo, prova tutte le opzioni.", by: "Ricetta umana cucinata con l'AI.", place: "Luogo", units: "Unità", dark: "Dashboard scura", time: "Ora", options: "Opzioni", reset: "Ripristina", copy: "Copia lo YAML", copied: "Copiato", select: "Selezionato, premi Ctrl+C", from: "Parti da", all: "Tutte", fresh: "Nuova", open: "Opzioni", width: "Larghezza della card", event: "Vai a", choose: "Scegli un evento", date: "Data", note: "Metti i tuoi sensori al posto di quelli che iniziano con YOUR_.", scenes: "Meteo", font: "Font: Roboto", theme: "Per usare questo font in tutte le card, aggiungi una riga al tuo tema di Home Assistant:" },
  };
  const PLACES = { edinburgh: "Edinburgh", milano: "Milano" }, plain = ["Theme colors", "Colori del tema"];

  /* ---- The cards. Their names come from the cards themselves. looks: name in both languages, and the options of that look ---- */
  const CARDS = [
    { id: "forecast", fresh: true, tall: 512, ctl: ["service"],
      looks: [[["Everything", "Tutto"], {}], [["Rows", "Righe"], { look: "rows" }], [["Rain", "Pioggia"], { focus: "rain" }], [["Wind", "Vento"], { focus: "wind" }], [["Sun", "Sole"], { focus: "sun" }], [["Moon", "Luna"], { focus: "moon" }], [["Storms", "Temporali"], { focus: "lightning" }], [["Plants", "Piante"], { focus: "plants" }], [["Short", "Corta"], { hours: false, days: 5 }], [plain, { look: "plain" }]] },
    { id: "solar", tall: 495, ctl: ["cloud"],
      looks: [[["Horizon", "Orizzonte"], {}], [["Clear sky", "Cielo sereno"], { chart: "clarity", light_style: "sky", uv_style: "scale" }], [["Arc", "Arco"], { chart: "arc", light_style: "rays" }], [plain, { horizon_style: "plain", light_style: "segments" }]] },
    { id: "lunar", tall: 562, ctl: ["event", "date", "cloud", "kp", "iss"],
      looks: [[["Month", "Mese"], {}], [["Week", "Settimana"], { month_style: "week" }], [["Phases", "Fasi"], { month_style: "phases", field_icons: true }], [["Horizon only", "Solo orizzonte"], { month: false }]] },
    { id: "temperature", fresh: true, tall: 575, ctl: ["temp", "humid", "yesterday", "before", "wind", "cloud", "globe"],
      looks: [[["Ridges", "Crinali"], {}], [["Lines", "Linee"], { look: "lines" }], [["Stripes", "Strisce"], { look: "stripes" }], [["Step by step", "Passo per passo"], { steps: true }], [["Last 24 hours", "Ultime 24 ore"], { window: "rolling" }], [["Short", "Corta"], { layout: "none", days: false }], [["Humidity", "Umidità"], { layout: "humidity" }], [plain, { look: "plain" }]] },
    { id: "wind", fresh: true, tall: 655, ctl: ["wind", "gust", "from", "pressure", "trend"],
      looks: [[["Wind rose", "Rosa dei venti"], {}], [["Trail", "Scia"], { rose: "trail" }], [["7 days", "7 giorni"], { window: 168 }], [["Chart only", "Solo grafico"], { layout: "chart" }], [["Rose only", "Solo rosa"], { layout: "rose", fields: [] }], [plain, { look: "plain" }]] },
    { id: "rain", tall: 380, ctl: ["kind", "rate", "minutes"],
      looks: [[["Layers", "Strati"], {}], [["Horizon", "Orizzonte"], { layout: "horizon" }], [["Both", "Entrambi"], { layout: "both" }], [["Dots", "Punti"], { rain_style: "dots" }]] },
    { id: "lightning", tall: 556, ctl: ["storm", "minute", "pass", "more"],
      looks: [[["Soft", "Morbido"], {}], [["Flat", "Piatto"], { look: "flat" }], [["Line", "Linea"], { look: "line" }], [["Stripes", "Strisce"], { look: "stripes" }]] },
    { id: "plant", tall: 400, ctl: ["day", "flood"],
      looks: PlantDemo.CARDS.map((c, i) => [[["Garden", "Orto"], ["Balcony", "Balcone"], ["Shelf", "Mensola"], ["Flower bed", "Aiuola"], ["One alone", "Una sola"], plain, ["Hanging", "Appese"]][i], (lang) => ({ ...c.c, plants: PlantDemo.config(c.plants, lang) })]) },
  ];
  const CARD = Object.fromEntries(CARDS.map((c) => [c.id, c])), tagOf = (id) => `mai-ha-${id}-card`, classOf = (id) => customElements.get(tagOf(id)), named = (id) => classOf(id).lib.CARD[S.lang];

  /* ---- The weather ---- */
  const SCENES = {
    summer: { n: ["Summer afternoon", "Pomeriggio estivo"], w: { date: "2026-07-10", hour: 14.5, season: "summer", cloud: 15, temp: 22, humid: 56, wind: 15, gust: 29, from: 215, pressure: 1010, trend: -0.5, yesterday: -3.5, before: 2, kind: "dry", rate: 20, wet: "summer", storm: false, day: 2 } },
    heat: { n: ["Heat wave", "Ondata di caldo"], w: { date: "2026-08-12", hour: 16.5, season: "heatwave", cloud: 5, temp: 33.5, humid: 43, wind: 6, gust: 14, from: 150, pressure: 1003, trend: -0.5, yesterday: -2, before: -4.5, kind: "dry", rate: 20, wet: "summer", storm: false, day: 8 } },
    storm: { n: ["Thunderstorm", "Temporale"], w: { date: "2026-08-03", hour: 20.75, season: "storm", cloud: 95, temp: 18.5, humid: 88, wind: 38, gust: 71, from: 245, pressure: 988, trend: -6.5, yesterday: 4, before: 6, kind: "rain", rate: 57, minutes: 40, wet: "summer", storm: true, day: 0 } },
    winter: { n: ["Rainy winter day", "Giorno di pioggia"], w: { date: "2026-12-27", hour: 14.25, season: "winter", cloud: 85, temp: 5, humid: 84, wind: 22, gust: 38, from: 235, pressure: 995, trend: -2, yesterday: 2.5, before: -1, kind: "rain", rate: 15, wet: "winter", storm: false, day: 4 } },
    frost: { n: ["Frosty night", "Notte di gelo"], w: { date: "2026-12-23", hour: 22, season: "frost", cloud: 5, temp: -3.5, humid: 88, wind: 4, gust: 7, from: 40, pressure: 1021, trend: 1.5, yesterday: 4, before: 5.5, kind: "dry", rate: 20, wet: "winter", storm: false, day: 5 } },
  };
  const BASE = { service: "all", minutes: 55, minute: 66, pass: 5, more: 2, flood: false, globe: true, kp: 0, iss: false }, weatherOf = (k) => ({ ...BASE, ...SCENES[k].w });
  /* The page itself speaks English and Italian, the cards every language they have */
  const t = () => T[S.lang] || T.en, say = (n) => n[S.lang === "it" ? 1 : 0], num = (v, d = 0, sign) => new Intl.NumberFormat(S.lang, { maximumFractionDigits: d, signDisplay: sign ? "exceptZero" : "auto" }).format(v).replace("-", "\u2212");
  const speed = (v) => (S.us ? `${num(v / 1.609344)} mph` : `${num(v)} km/h`), degrees = (v) => (S.us ? `${num(v * 1.8 + 32)}°F` : `${num(v, 1)}°C`), apart = (v) => `${num(S.us ? v * 1.8 : v, 1, true)}°`, rain = (v) => (v / 100) ** 2 * 80;
  /* Sliders: name, from, to, step, how to write the value. Switches have only a name, choices have a list. */
  const CTL = {
    cloud: [["Clouds", "Nuvole"], 0, 100, 5, (v) => `${v}%`], temp: [["Temperature", "Temperatura"], -15, 42, 0.5, degrees], humid: [["Humidity", "Umidità"], 10, 100, 1, (v) => `${v}%`], yesterday: [["Yesterday", "Ieri"], -12, 12, 0.5, apart], before: [["The day before", "L'altro ieri"], -12, 12, 0.5, apart],
    wind: [["Wind", "Vento"], 0, 110, 1, speed], gust: [["Gusts", "Raffiche"], 0, 150, 1, speed], from: [["Direction", "Direzione"], 0, 355, 5, (v) => `${v}°`], pressure: [["Pressure", "Pressione"], 950, 1045, 1, (v) => (S.us ? `${num(v * 0.02953, 2)} inHg` : `${v} hPa`)], trend: [["Change in 3 hours", "Variazione in 3 ore"], -9, 9, 0.5, (v) => (S.us ? `${num(v * 0.02953, 2, true)} inHg` : `${num(v, 1, true)} hPa`)], globe: [["Black globe sensor", "Sensore a globo nero"]],
    kind: [["Rain", "Pioggia"], [["rain", ["Raining", "Piove"]], ["stopped", ["Just stopped", "Ha appena smesso"]], ["dry", ["Dry", "Asciutto"]]]], rate: [["Rain rate", "Intensità"], 5, 100, 1, (v) => (S.us ? `${num(rain(v) / 25.4, 2)} in/h` : `${num(rain(v), 1)} mm/h`)], minutes: [["Raining for", "Piove da"], 5, 240, 5, (v) => `${v} min`],
    storm: [["Thunderstorm", "Temporale"]], minute: [["Minute of the storm", "Minuto del temporale"], 6, 170, 1, (v) => `${v}`], pass: [["Closest strike", "Fulmine più vicino"], 1, 31, 1, (v) => (S.us ? `${num(v / 1.609344)} mi` : `${v} km`)], more: [["Strikes", "Fulmini"], 1, 8, 1, (v) => `×${v}`],
    day: [["Days without water", "Giorni senza acqua"], 0, 14, 1, (v) => `${v}`], flood: [["Too much water", "Troppa acqua"]], kp: [["Northern lights", "Aurora boreale"], 0, 9, 1, (v) => (v ? `Kp ${v}` : "\u2013")], iss: [["Space station in 10 minutes", "Stazione spaziale tra 10 minuti"]],
    service: [["What the weather service sends", "Cosa manda il servizio meteo"], [["all", ["Everything, ten days", "Tutto, dieci giorni"]], ["short", ["Hours for two days only", "Ore solo per due giorni"]], ["simple", ["Only temperature, wind and rain", "Solo temperatura, vento e pioggia"]], ["days", ["Days without hours", "Giorni senza ore"]]]],
  };

  /* ---- What the page remembers ---- */
  const KEY = "elements-1", fresh = () => ({ lang: classOf("wind").lib.languageOf(navigator.language), place: "edinburgh", us: false, dark: false, font: "", scene: "summer", w: weatherOf("summer"), width: 400, look: {}, cfg: {} });
  let S = fresh(), view = "";
  const take = (old) => { if (old && old.w && old.cfg) S = { ...S, ...old, lang: classOf("wind").lib.languageOf(old.lang), w: { ...S.w, ...old.w } }; };
  try { take(JSON.parse(localStorage.getItem(KEY) || "null")); } catch { /* no storage here */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* no storage here */ } };

  /* ---- A pretend Home Assistant for each card ---- */
  const home = () => StationDemo.PLACES[S.place], memo = {}, once = (name, key, make) => { const k = JSON.stringify(key); if (!memo[name] || memo[name].k !== k) memo[name] = { k, v: make() }; return memo[name].v; };
  const L = (id) => classOf(id).lib, day = () => { const [y, m, d] = S.w.date.split("-").map(Number); return Date.UTC(y, m - 1, d); }, moment = () => Math.round((L("wind").dayStart(day() + 12 * HOUR, home().time_zone) + S.w.hour * HOUR) / 6e4) * 6e4;
  const locale = () => ({ language: S.lang !== "en" ? S.lang : S.us ? "en-US" : "en-GB", number_format: "language", time_format: S.us ? "12" : "24" });
  /* Every home gets the same weather service, so each card knows about tomorrow */
  function sample(id) {
    const d = sensors(id), w = S.w, at = moment();
    return once(`with ${id}`, [S.lang, S.place, S.us, S.dark, at, w, S.look.plant], () => ({ now: d.now, hass: ForecastDemo.add(d.hass, { scene: { heatwave: "heat" }[w.season] || w.season, at, midnight: L("wind").dayStart(at, home().time_zone), service: w.service, cloud: w.cloud / 100, past: 14, imperial: S.us }) }));
  }
  function sensors(id) {
    const w = S.w, at = moment(), all = [S.lang, S.place, S.us, S.dark], own = { language: S.lang, locale: locale(), dark: S.dark, config: home() }, sun = () => L("wind").sunAt(at, home().latitude, home().longitude).height;
    const dressed = (d) => ({ now: d.now, hass: { ...d.hass, language: S.lang, locale: locale(), themes: { darkMode: S.dark } } });
    if (id === "forecast") return { now: at, hass: { language: S.lang, locale: locale(), config: { ...home(), location_name: PLACES[S.place] }, states: {}, themes: { darkMode: S.dark } } };
    if (id === "solar") return once(id, [all, at, w.cloud], () => SolarDemo.make({ ...own, at, cloud: w.cloud / 100 }));
    if (id === "lunar") return once(id, [all, at, w.cloud, w.kp, w.iss], () => LunarDemo.make({ ...own, at, cloud: w.cloud / 100, kp: w.kp, pass: w.iss ? 10 : null }));
    if (id === "rain") return once(id, [all, at, w.kind, w.rate, w.minutes, w.wet], () => dressed(RainDemo.make({ season: w.wet, kind: w.kind, rate: Math.round(rain(w.rate) * 10) / 10, minutes: w.minutes, inches: S.us, night: sun() < -0.8, at, home: S.place })));
    if (id === "lightning") return once(id, [all, at, w.storm, w.minute, w.pass, w.more], () => dressed(LightningDemo.make({ quiet: !w.storm, at, day: day(), hour: w.hour - w.minute / 60, minute: w.minute, pass: w.pass, more: w.more, miles: S.us, place: S.place, dark: S.dark })));
    if (id === "plant") return once(id, [all, at, w.day, w.flood, S.look.plant, sun() < -0.8], () => {
      const extra = PlantDemo.CARDS[0].plants, list = PlantDemo.CARDS[S.look.plant || 0].plants, eight = Array.from({ length: 8 }, (_, i) => list[i] || extra[i % extra.length]);
      return dressed({ now: at, hass: PlantDemo.hass(eight.map((p, i) => (w.flood ? 97 - i : PlantDemo.after(p, w.day))), { night: sun() < -0.8, days: eight.map(() => (w.flood ? 0 : w.day)), now: at, config: { ...home(), location_name: PLACES[S.place] } }) });
    });
    return once("station", [all, at, w], () => StationDemo.make({ season: w.season, day: day(), hour: w.hour, place: S.place, language: S.lang, locale: locale(), imperial: S.us, dark: S.dark, globe: w.globe, days: [0, w.yesterday, w.before, -2], temp: w.temp, humid: w.humid, wind: w.wind / 3.6, gust: Math.max(w.wind, w.gust) / 3.6, from: w.from, cloud: w.cloud / 100, trend: w.trend, pressure: w.pressure }));
  }
  /* The options of a card: yours, or the ones of the look you started from */
  const found = {};
  function config(id) {
    if (S.cfg[id]) return S.cfg[id];
    const more = CARD[id].looks[S.look[id] || 0][1], look = typeof more === "function" ? more(S.lang) : more;
    if (!found[id]) { const { name, plants, entity, ...sensors } = id === "lunar" ? { weather_entity: LunarDemo.ids.weather, aurora_entity: LunarDemo.ids.kp, iss_entity: LunarDemo.ids.iss } : classOf(id).getStubConfig ? classOf(id).getStubConfig(sample(id).hass) : {}; found[id] = sensors; }
    return { ...(id === "solar" ? { name: PLACES[S.place] } : {}), ...found[id], ...look };
  }

  /* ---- Cards on the page ---- */
  const wall = CARDS.map((c) => ({ id: c.id })), main = {};
  function dress(q) {
    const d = sample(q.id), c = config(q.id), key = JSON.stringify(c), first = !q.el;
    if (first) { q.el = document.createElement(tagOf(q.id)); q.el.previewNow = d.now; }
    try { if (q.key !== key) { q.key = key; q.el.setConfig({ type: `custom:${tagOf(q.id)}`, ...structuredClone(c) }); } q.wrong = ""; } catch (e) { q.wrong = e.message; }
    if (q.demo !== d) {
      if (!first) { if (q.el.forget) q.el.forget(); else q.el._histKey = ""; }
      /* Only watering a plant right now counts as watering, not a jump to another day */
      if (q.id === "plant" && (S.w.day || q.at !== d.now)) q.el._live = {};
      q.demo = d; q.at = q.el.previewNow = d.now; q.el.hass = d.hass;
    }
    if (q.el.parentNode !== q.host) q.host.replaceChildren(q.el);
  }
  /* Each card goes to the shortest column */
  function columns() {
    const w = innerWidth, n = w >= 1080 ? 3 : w >= 700 ? 2 : 1;
    if (n === columns.n) return;
    columns.n = n;
    const cols = Array.from({ length: n }, () => ({ h: 0, el: document.createElement("div") }));
    for (const q of wall) {
      const c = CARD[q.id], col = cols.reduce((a, b) => (b.h < a.h - 40 ? b : a)); col.h += c.tall + 80;
      if (!q.box) { q.box = document.createElement("article"); q.box.className = "one"; q.box.innerHTML = `<header><h3></h3><a href="#${c.id}"></a></header><div class="ha"></div>`; q.host = q.box.lastChild; }
      col.el.append(q.box);
    }
    $("cols").replaceChildren(...cols.map((c) => c.el));
  }

  /* ---- Font: one line in the theme changes every card. Any name from Google Fonts works here. ---- */
  const FONTS = ["Atkinson Hyperlegible", "DM Sans", "Figtree", "Fraunces", "Instrument Sans", "Nunito", "Space Grotesk", "Zen Kaku Gothic New"], loaded = new Set();
  const fontName = () => String(S.font || "").replace(/[^\p{L}\d -]/gu, "").trim();
  function font() {
    const name = fontName(), root = document.documentElement.style;
    if (!name) { root.removeProperty("--elements-font"); return again(); }
    root.setProperty("--elements-font", `"${name}", Roboto, sans-serif`);
    if (loaded.has(name)) return again();
    loaded.add(name);
    /* The second one asks for the medium weight, which not every font has */
    for (const more of ["", ":wght@500"]) { const link = document.createElement("link"); link.rel = "stylesheet"; link.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(name).replace(/%20/g, "+")}${more}&display=swap`; link.onload = () => Promise.all([400, 500].map((w) => document.fonts.load(`${w} 16px "${name}"`))).then(again, again); document.head.append(link); }
    again();
  }
  /* Some words are painted, so those cards have to paint them again */
  const again = () => { for (const q of [...wall, main]) if (q.el && q.el.isConnected && q.el._update) q.el._update(); };

  /* ---- YAML ---- */
  const quote = (v) => (typeof v !== "string" ? String(v) : /^[\p{L}_][\p{L}\d_./-]*( [\p{L}\d_./-]+)*$/u.test(v) && !/^(true|false|yes|no|on|off|null|y|n)$/i.test(v) ? v : JSON.stringify(v));
  const yours = (v) => (typeof v === "string" && /^(sensor|binary_sensor|weather)\.[a-z0-9_]+$/.test(v) ? v.replace(/\.(station_|sample_)?(.*)$/, (_, a, b) => `.YOUR_${b.toUpperCase()}`) : v);
  const dump = (o, pad = "") => Object.entries(o).map(([k, v]) => {
    if (Array.isArray(v)) return v.some((q) => q && typeof q === "object") ? `${pad}${k}:\n${v.map((q) => dump(q, `${pad}    `).replace(/^\s+/, `${pad}  - `)).join("\n")}` : `${pad}${k}: [${v.map(quote).join(", ")}]`;
    return v && typeof v === "object" ? `${pad}${k}:\n${dump(v, `${pad}  `)}` : `${pad}${k}: ${quote(yours(v))}`;
  }).join("\n");
  function yaml(id) {
    const lib = L(id) || {}, off = lib.DEFAULTS || {}, { type, name, ...rest } = config(id), c = lib.tidy ? lib.tidy(structuredClone(rest)) : Object.fromEntries(Object.entries(rest).filter(([k, v]) => v !== "" && v !== undefined && JSON.stringify(v) !== JSON.stringify(off[k])));
    delete c.name;
    return dump({ type: `custom:${tagOf(id)}`, ...(name === undefined || name === null ? {} : { name }), ...c });
  }

  /* ---- Drawing the page ---- */
  const seg = (id, name, list, now) => { $(id).innerHTML = list.map(([v, n]) => `<label><input type="radio" name="${name}" id="${name}_${v}" value="${v}"${v === now ? " checked" : ""}><span>${n}</span></label>`).join(""); };
  function speak() {
    document.documentElement.lang = S.lang;
    document.querySelectorAll("[data-t]").forEach((n) => { n.textContent = t()[n.dataset.t]; });
    $("lang").innerHTML = L("wind").OPTIONS.language.slice(1).map((v) => `<option value="${v}"${v === S.lang ? " selected" : ""}>${esc(L("wind").languageName(v))}</option>`).join(""); seg("place", "place", Object.entries(PLACES), S.place); seg("units", "units", [["c", "°C"], ["f", "°F"]], S.us ? "f" : "c");
    $("cards").setAttribute("aria-label", t().all); $("scenes").setAttribute("aria-label", t().scenes); $("note").textContent = t().note; $("font").placeholder = t().font; $("font").setAttribute("aria-label", "Font"); $("fonts").innerHTML = FONTS.map((f) => `<option value="${f}">`).join("");
    $("cards").innerHTML = [{ id: "all", n: [T.en.all, T.it.all] }, ...CARDS].map((c) => `<a href="#${c.id}"><img src="${ICONS}/${c.id === "all" ? "" : `${c.id}/`}icon.svg" alt="" width="62" height="62">${esc(c.id === "all" ? say(c.n) : named(c.id).name)}${c.fresh ? `<em>${t().fresh}</em>` : ""}</a>`).join("");
    $("scenes").innerHTML = Object.entries(SCENES).map(([k, s]) => `<button data-k="${k}">${esc(say(s.n))}</button>`).join("");
    for (const q of wall) if (q.box) { q.box.querySelector("h3").textContent = named(q.id).title; const a = q.box.querySelector("a"); a.textContent = t().open; a.setAttribute("aria-label", `${t().open}: ${named(q.id).title}`); }
  }
  let events = null;
  function controls(id) {
    const box = $("ctl");
    box.innerHTML = `<label class="r wide" for="c_width"><span>${t().width}<output></output></span><input type="range" id="c_width" min="260" max="600" step="4"></label>` + CARD[id].ctl.map((k) => {
      if (k === "date") return `<label for="c_date">${t().date}<input type="date" id="c_date" min="2026-01-02" max="2028-12-30"></label>`;
      if (k === "event") { events = LunarDemo.events(Date.now(), home(), S.lang); const f = new Intl.DateTimeFormat(S.lang, { day: "numeric", month: "short", year: "numeric", timeZone: home().time_zone }); return `<label for="c_event">${t().event}<select id="c_event"><option value="">${t().choose}</option>${events.map((e, i) => `<option value="${i}">${f.format(e.t)}: ${esc(e.name)}</option>`).join("")}</select></label>`; }
      const [n, a, b, s] = CTL[k];
      if (Array.isArray(a)) return `<label for="c_${k}" class="wide">${say(n)}<select id="c_${k}">${a.map(([v, w]) => `<option value="${v}">${say(w)}</option>`).join("")}</select></label>`;
      return a === undefined ? `<label class="tick wide" for="c_${k}"><input type="checkbox" id="c_${k}"> ${say(n)}</label>` : `<label class="r" for="c_${k}"><span>${say(n)}<output></output></span><input type="range" id="c_${k}" min="${a}" max="${b}" step="${s}"></label>`;
    }).join("");
  }
  function values() {
    for (const n of $("ctl").querySelectorAll("[id^=c_]")) {
      const k = n.id.slice(2), v = k === "width" ? S.width : S.w[k];
      if (n.type === "checkbox") n.checked = !!v; else if (k !== "event" && v !== undefined && document.activeElement !== n | n.type === "range") n.value = v;
      const out = n.closest("label").querySelector("output"); if (out) out.textContent = k === "width" ? `${v} px` : CTL[k][4](v);
    }
  }
  let editor = null;
  function edit(id) {
    editor = document.createElement(`${tagOf(id)}-editor`); editor.hass = sample(id).hass; editor.setConfig({ type: `custom:${tagOf(id)}`, ...structuredClone(config(id)) });
    editor.addEventListener("config-changed", (e) => { const { type, ...c } = e.detail.config; S.cfg[id] = structuredClone(c); editor.setConfig(e.detail.config); refresh(); });
    $("ed").replaceChildren(editor);
  }
  /* The card stays in view next to a long list of options, below the weather */
  function stick() { const sky = document.querySelector(".sky"), under = getComputedStyle(sky).position === "sticky" ? sky.offsetHeight : 0; $("hold").style.top = `${Math.min(under + 10, innerHeight - $("hold").offsetHeight - 12)}px`; document.documentElement.style.scrollPaddingTop = `${under + 10}px`; }

  let shown = "";
  function draw() {
    const dark = document.body.classList; dark.toggle("dark", S.dark); $("dark").checked = S.dark; $("hour").value = S.w.hour; if (document.activeElement !== $("font")) $("font").value = S.font;
    $("hourOut").textContent = new Intl.DateTimeFormat(locale().language, { hour: S.us ? "numeric" : "2-digit", minute: "2-digit", hourCycle: S.us ? "h12" : "h23", timeZone: home().time_zone }).format(moment());
    $("scenes").querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.k === S.scene));
    $("cards").querySelectorAll("a").forEach((a) => { if (a.hash.slice(1) === view) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    $("wall").hidden = view !== "all"; $("single").hidden = view === "all";
    if (view === "all") { wall.forEach(dress); shown = ""; save(); return; }
    const c = CARD[view], key = [view, S.lang, S.place, S.us].join();
    if (main.id !== view) { main.id = view; main.el = null; main.key = ""; main.demo = null; main.host = $("host"); }
    main.host.style.maxWidth = `${S.width}px`; dress(main);
    if (shown !== key) { shown = key; $("name").textContent = named(view).title; $("what").textContent = named(view).line; controls(view); $("presets").innerHTML = c.looks.map(([n], i) => `<button data-i="${i}">${esc(say(n))}</button>`).join(""); edit(view); }
    else if (editor) editor.hass = main.demo.hass;
    values();
    $("presets").querySelectorAll("button").forEach((b, i) => b.setAttribute("aria-pressed", !S.cfg[view] && i === (S.look[view] || 0)));
    $("yaml").textContent = main.wrong || yaml(view);
    const own = fontName(); $("fontNote").hidden = !own; $("fontNote").innerHTML = `${esc(t().theme)} <code>elements-font: ${esc(own)}</code>`; save();
  }
  let wait = 0; const refresh = () => { if (!wait) wait = requestAnimationFrame(() => { wait = 0; draw(); }); };

  /* ---- What you can do ---- */
  function route() {
    const id = location.hash.slice(1), next = CARD[id] || id === "all" ? id : S.view && (CARD[S.view] || S.view === "all") ? S.view : "all", bar = document.querySelector(".band");
    if (view && next !== view && scrollY > bar.offsetHeight) scrollTo(0, bar.offsetHeight + 1);
    view = S.view = next; draw();
    const a = $("cards").querySelector("[aria-current]"), nav = $("cards"); if (a) nav.scrollLeft = a.offsetLeft - nav.offsetLeft - (nav.clientWidth - a.clientWidth) / 2;
  }
  addEventListener("hashchange", route); addEventListener("resize", () => { columns(); stick(); });
  $("lang").onchange = (e) => { S.lang = e.target.value; speak(); draw(); };
  $("place").onchange = (e) => { const old = PLACES[S.place]; S.place = e.target.value; for (const c of Object.values(S.cfg)) if (c.name === old) c.name = PLACES[S.place]; draw(); };
  $("units").onchange = (e) => { S.us = e.target.value === "f"; draw(); }; $("dark").onchange = (e) => { S.dark = e.target.checked; draw(); };
  $("font").onchange = (e) => { S.font = e.target.value; font(); draw(); };
  $("scenes").onclick = (e) => { const k = e.target.dataset.k; if (k) { S.scene = k; S.w = { ...weatherOf(k), globe: S.w.globe }; draw(); } };
  $("hour").oninput = (e) => { S.w.hour = +e.target.value; refresh(); };
  $("ctl").oninput = (e) => {
    const n = e.target, k = n.id.slice(2), v = n.type === "checkbox" ? n.checked : n.type === "range" ? +n.value : n.value;
    if (k === "width") S.width = v;
    else if (k === "event") { const q = events[v]; if (!q) return; const p = L("wind").parts(q.t, home().time_zone); S.scene = ""; S.w = { ...S.w, cloud: 0, date: [p.year, p.month, p.day].map((x) => String(x).padStart(2, "0")).join("-"), hour: p.hour + p.minute / 60 }; }
    else if (k === "date" && !v) return;
    else { if (k === "wind") S.w.gust = Math.min(150, Math.round(v * Math.max(1.2, Math.min(2, S.w.gust / Math.max(1, S.w.wind))))); if (k === "gust") S.w.wind = Math.min(S.w.wind, v); S.w[k] = v; S.scene = ""; }
    refresh();
  };
  $("presets").onclick = (e) => { const i = e.target.dataset.i; if (i === undefined) return; delete S.cfg[view]; S.look[view] = +i; draw(); edit(view); };
  $("reset").onclick = () => { delete S.cfg[view]; delete S.look[view]; draw(); edit(view); };
  $("copy").onclick = async () => {
    const b = $("copy"), tell = (s) => { b.textContent = s; $("said").textContent = s; setTimeout(() => { b.textContent = t().copy; }, 2200); };
    try { await navigator.clipboard.writeText($("yaml").textContent); tell(t().copied); } catch { getSelection().selectAllChildren($("yaml")); $("yaml").focus(); tell(t().select); }
  };

  const start = (data) => { take(data && data.S); columns(); speak(); route(); if (S.font) font(); new ResizeObserver(stick).observe($("hold")); };
  const hot = window.claude && window.claude.hot;
  if (hot && hot.snapshot) hot.snapshot(() => ({ S }));
  if (hot && hot.ready) hot.ready(start); else start(hot && hot.data);
}
