/* A pretend Home Assistant with soil moisture sensors, for the playground and the pictures. All values are samples. */
const PlantDemo = (() => {
  const ids = (plants) => plants.map((_, i) => `sensor.sample_${i + 1}_soil_moisture`);
  const MIN = 6e4, HOUR = 36e5, DAY = 864e5;
  /* `values` holds the moisture of each plant in percent, or null for a sensor that does not answer.
     `days` holds how long ago each one got water: the history is made up so that the card finds it there. */
  function hass(values, { language = "en", locale, night = false, place = "Edinburgh", days = [], now = Date.now(), config } = {}) {
    const states = { "sun.sun": { entity_id: "sun.sun", state: night ? "below_horizon" : "above_horizon", attributes: {} } }, all = ids(values);
    all.forEach((id, i) => { states[id] = { entity_id: id, state: values[i] === null ? "unavailable" : String(values[i]), attributes: { friendly_name: `Sample ${i + 1} Soil Moisture`, unit_of_measurement: "%", device_class: "moisture" } }; });
    /* Moisture at a moment: it dries slowly, then somebody waters and it jumps up */
    const at = (i, t) => {
      const v = values[i], d = days[i] ?? 3, when = now - d * DAY - 4 * MIN, wet = Math.min(100, Math.max(v + 14, 62) + (d < 0.5 ? v - Math.max(v + 14, 62) : 0)), low = Math.max(2, Math.min(wet - 30, 22));
      if (t >= when) return wet + (v - wet) * Math.min(1, (t - when) / Math.max(d * DAY, HOUR));
      return low + (wet - low) * Math.min(1, ((when - t) / (9 * DAY)));
    };
    const line = (i, from, step, make) => { const out = []; if (values[i] === null) return out; const when = now - (days[i] ?? 3) * DAY - 4 * MIN; for (let t = from; t <= now; t += step) { if (t - step < when && t > when) out.push(make(when, at(i, when))); out.push(make(t, at(i, t))); } return out; };
    const callWS = async (q) => {
      const from = Date.parse(q.start_time), old = q.type === "recorder/statistics_during_period";
      return Object.fromEntries((q.entity_ids || q.statistic_ids).map((id) => [id, line(all.indexOf(id), from, old ? HOUR : 2 * HOUR, (t, v) => (old ? { start: t, mean: v } : { s: v.toFixed(1), lu: t / 1000 }))]));
    };
    return { language, locale: locale || { language }, config: config || { location_name: place }, states, callWS };
  }
  /* Seven cards to look at. `m` is the moisture after watering, `d` how fast it dries, `n` the name in English and Italian. */
  const CARDS = [
    { id: "garden", c: {}, plants: [{ n: ["Basil", "Basilico"], plant: "herb", m: 78, d: 0.24 }, { n: ["Tomatoes", "Pomodori"], plant: "tomato", m: 84, d: 0.15 }, { n: ["Lavender", "Lavanda"], plant: "lavender", m: 66, d: 0.05 }, { n: ["Tulips", "Tulipani"], plant: "tulip", m: 80, d: 0.12 }] },
    { id: "balcony", c: { ground: "shelf" }, plants: [{ n: ["Rose", "Rosa"], plant: "rose", place: "pot", m: 86, d: 0.13 }, { n: ["Daisies", "Margherite"], plant: "daisy", place: "box", m: 82, d: 0.32 }, { n: ["Cactus", "Cactus"], plant: "cactus", place: "pot", pot_color: "indigo", m: 62, d: 0.03, dry_below: 8, thriving_above: 30 }] },
    { id: "shelf", c: {}, plants: [{ n: ["Monstera", "Monstera"], plant: "monstera", place: "ceramic", m: 78, d: 0.09 }, { n: ["Fern", "Felce"], plant: "fern", place: "pot", m: 88, d: 0.27 }, { n: ["Snake", "Sansevieria"], plant: "snake", place: "glass", m: 64, d: 0.035 }, { n: ["Orchid", "Orchidea"], plant: "orchid", place: "ceramic", pot_color: "sage", m: 74, d: 0.12 }, { n: ["Bonsai", "Bonsai"], plant: "bonsai", place: "ceramic", pot_color: "indigo", m: 82, d: 0.17 }] },
    { id: "above", c: { percent: "above", name: "" }, plants: [{ n: ["Sunflower", "Girasole"], plant: "sunflower", m: 86, d: 0.2 }, { n: ["Daisies", "Margherite"], plant: "daisy", m: 80, d: 0.1 }, { n: ["Tulips", "Tulipani"], plant: "tulip", color: "yellow", m: 72, d: 0.15 }] },
    { id: "alone", c: {}, plants: [{ n: ["Bonsai", "Bonsai"], plant: "bonsai", place: "ceramic", pot_color: "indigo", m: 84, d: 0.19 }] },
    { id: "plain", c: { look: "plain" }, plants: [{ n: ["Ficus", "Ficus"], plant: "leafy", m: 82, d: 0.11 }, { n: ["Mint", "Menta"], plant: "herb", place: "pot", m: 90, d: 0.3 }] },
    { id: "hanging", c: {}, plants: [{ n: ["Pothos", "Pothos"], plant: "pothos", m: 82, d: 0.12 }, { n: ["Weeping fig", "Ficus piangente"], plant: "weeping", place: "ceramic", m: 78, d: 0.1 }, { n: ["Petunia", "Petunia"], plant: "petunia", mount: "shelf", place: "ceramic", pot_color: "indigo", m: 86, d: 0.2 }, { n: ["Spider plant", "Falangio"], plant: "spider", place: "tall", m: 80, d: 0.09 }] },
  ];
  const after = (p, days) => Math.max(2, Math.round(p.m * Math.exp(-p.d * days)));
  /* What the card needs, without the values that belong to the demo */
  const config = (plants, lang = "en") => plants.map(({ n, m, d, ...p }, i) => ({ entity: ids(plants)[i], name: p.name || (n ? n[lang === "it" ? 1 : 0] : ""), ...p }));
  /* A value that fits a plant somebody is moving by hand */
  const daysFor = (m) => Math.round(Math.max(0, Math.min(13, (84 - m) / 8)) * 10) / 10;
  return { hass, CARDS, after, config, ids, daysFor };
})();
