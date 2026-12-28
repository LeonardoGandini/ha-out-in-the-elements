/* A pretend Home Assistant with sensors for sun, light and UV, for the playground. All values are samples. */
const SolarDemo = (() => {
  const RAD = Math.PI / 180, ids = { radiation: "sensor.station_solar_radiation", lux: "sensor.station_solar_lux", uv: "sensor.station_uv_index" };
  /* at: the moment, cloud: 0 to 1, config: the home of the pretend Home Assistant */
  function make({ at, cloud = 0.2, config, language = "en", locale, dark = false }) {
    const { elevation, clearSky } = customElements.get("mai-ha-solar-card").lib, clear = 1 - 0.8 * cloud ** 1.25;
    /* Broken clouds change the light more than a clear or a gray sky */
    const share = (t) => Math.max(0.08, Math.min(1.02, clear * (1 + (1 - clear) * 0.55 * Math.sin(t / 21e5) * Math.sin(t / 93e4 + 1))));
    const read = (t) => {
      const el = elevation(t, config.latitude, config.longitude), rad = clearSky(el) * share(t), lux = el > -0.8 ? Math.max(400, rad * 119) : 400 * 10 ** (Math.max(el, -18) * 0.345);
      return { radiation: Math.round(rad * 10) / 10, lux: lux < 10 ? Math.round(lux * 10) / 10 : Math.round(lux), uv: Math.floor(10.5 * Math.max(0, Math.sin(el * RAD)) ** 2.42 * share(t) + 0.3) };
    };
    const now = read(at), state = (key, name, unit, kind) => [ids[key], { entity_id: ids[key], state: String(now[key]), last_updated: new Date(at).toISOString(), attributes: { friendly_name: name, unit_of_measurement: unit, ...(kind ? { device_class: kind } : {}) } }];
    const states = Object.fromEntries([state("radiation", "Solar Radiation", "W/m²", "irradiance"), state("lux", "Solar Lux", "lx", "illuminance"), state("uv", "UV Index", "UV index")]);
    const callWS = async (q) => { const out = [], end = Date.parse(q.end_time); for (let t = Date.parse(q.start_time); t < end - 3e5; t += 3e5) out.push({ s: String(read(t).radiation), lu: t / 1000 }); return { [ids.radiation]: out }; };
    return { now: at, hass: { language, locale: locale || { language, number_format: "language", time_format: "24" }, config, states, themes: { darkMode: dark }, callWS } };
  }
  return { make, ids };
})();
