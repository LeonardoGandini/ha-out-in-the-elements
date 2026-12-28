/* A pretend Home Assistant for the moon card: clouds, northern lights and a pass of the space station. The moon needs no sensor. */
const LunarDemo = (() => {
  const MIN = 6e4, HOUR = 36e5, DAY = 864e5, ids = { weather: "weather.home", kp: "sensor.northern_lights", iss: "sensor.space_station" };
  /* cloud: 0 to 1, kp: 0 to 9, pass: minutes until the space station comes, or null */
  function make({ at, cloud = 0, kp = 0, pass = null, anchor = at, config, language = "en", locale, dark = false }) {
    const states = { [ids.weather]: { entity_id: ids.weather, state: cloud > 0.6 ? "cloudy" : cloud > 0.2 ? "partlycloudy" : "sunny", attributes: { friendly_name: "Weather", cloud_coverage: Math.round(cloud * 100) } }, [ids.kp]: { entity_id: ids.kp, state: String(kp), attributes: { friendly_name: "Northern lights" } } };
    const start = Math.round(anchor / 1000) + (pass || 0) * 60;
    states[ids.iss] = { entity_id: ids.iss, state: "", attributes: { friendly_name: "Space station", passes: pass === null ? [] : [{ startAz: 255, startEl: 10, startUTC: start, maxAz: 338, maxEl: 62, maxUTC: start + 170, endAz: 74, endEl: 12, endUTC: start + 330 }] } };
    const forecast = []; for (let i = -14; i < 40; i++) forecast.push({ datetime: new Date(at + i * HOUR).toISOString(), condition: "cloudy", cloud_coverage: Math.max(0, Math.min(100, cloud * 100 * (0.75 + 0.45 * Math.sin(i * 0.55 + 1)))) });
    return { now: at, hass: { language, locale: locale || { language, number_format: "language", time_format: "24" }, config, states, themes: { darkMode: dark }, connection: { subscribeMessage: async (send) => { send({ type: "hourly", forecast }); return () => {}; } } } };
  }
  /* The best moment to look at each event of the next two years */
  function events(from, config, lang = "en") {
    const { findEvents, TEXTS, EDITOR } = customElements.get("mai-ha-lunar-card").lib, X = TEXTS[lang], E = EDITOR[lang], it = lang === "it";
    const name = { lunar: (e) => (it ? (e.total ? "Eclissi di luna totale" : "Eclissi di luna parziale") : e.total ? "Total lunar eclipse" : "Partial lunar eclipse"), meteor: (e) => X[`shower_${e.shower}`], pair: (e) => e.planets.map((p) => X[`planet_${p}`]).join(it ? " e " : " and "), occ: (e) => (it ? "La luna copre " : "The moon covers ") + X[`planet_${e.planet}`], season: (e) => (it ? ["Equinozio", "Solstizio"] : ["Equinox", "Solstice"])[e.quarter % 2] };
    const best = { lunar: (e) => Math.min(e.end, Math.max(e.start, e.max)), solar: (e) => e.max, meteor: (e) => e.max, pair: (e) => e.t, shine: (e) => e.t, occ: (e) => e.start - 4 * MIN, season: (e) => e.start + 12 * HOUR };
    return findEvents(from, from + 740 * DAY, config.latitude, config.longitude, config.time_zone).filter((e) => e.id !== "shine" || e.start < from + 40 * DAY)
      .map((e) => ({ id: e.id, t: (best[e.id] || (() => e.start + 75 * MIN))(e), name: (name[e.id] || (() => E[e.id]))(e) }));
  }
  return { make, events, ids };
})();
