/* A pretend weather service, the way Home Assistant hands it to a card. Each day is written by hand, the hours follow from it. */
const ForecastDemo = (() => {
  const HOUR = 36e5, DAY = 24 * HOUR, ID = "weather.home", MAKER = "Made-up weather";
  /* high, low, rain in mm, from which hour, for how many hours, wind and gusts in km/h, direction, clouds, condition */
  const DAYS = {
    summer: [[22.4, 12, 0, 0, 0, 16, 30, 215, 0.2, "sunny"], [24.1, 13.2, 0, 0, 0, 12, 24, 190, 0.1, "sunny"], [19.2, 13.6, 6.4, 13, 8, 24, 43, 230, 0.9, "rainy"], [16.1, 11.4, 11.8, 2, 14, 33, 58, 250, 1, "pouring"], [16.4, 10.2, 1.2, 9, 3, 27, 46, 285, 0.6, "partlycloudy"], [18.3, 9.1, 0, 0, 0, 17, 30, 300, 0.3, "partlycloudy"], [20.6, 10.3, 0, 0, 0, 11, 21, 270, 0.1, "sunny"], [21.2, 12.4, 3.1, 16, 3, 14, 34, 200, 0.7, "lightning-rainy"], [18.2, 12, 0.4, 7, 2, 19, 33, 260, 0.8, "cloudy"], [18.8, 11.2, 0, 0, 0, 15, 27, 280, 0.4, "partlycloudy"]],
    heat: [[33.9, 19.6, 0, 0, 0, 8, 17, 150, 0.05, "sunny"], [35.4, 20.8, 0, 0, 0, 9, 21, 160, 0.05, "sunny"], [36.2, 22.1, 0, 0, 0, 12, 27, 180, 0.2, "sunny"], [31.3, 20.4, 12.6, 16, 5, 26, 79, 240, 0.7, "lightning-rainy"], [24.8, 16.2, 3.4, 2, 5, 23, 44, 280, 0.8, "rainy"], [24.1, 14.3, 0, 0, 0, 16, 29, 300, 0.4, "partlycloudy"], [26.7, 14.8, 0, 0, 0, 11, 21, 260, 0.1, "sunny"], [28.9, 16.1, 0, 0, 0, 9, 19, 200, 0.1, "sunny"], [30.2, 17.7, 0, 0, 0, 10, 22, 180, 0.2, "sunny"], [27.1, 18, 4.4, 14, 4, 18, 49, 230, 0.7, "lightning-rainy"]],
    storm: [[22.9, 16.2, 14.2, 18, 5, 38, 71, 245, 1, "lightning-rainy"], [18.4, 12.6, 3.2, 3, 5, 34, 57, 265, 0.7, "rainy"], [17.2, 10.8, 0, 0, 0, 26, 44, 290, 0.4, "partlycloudy"], [18.9, 9.6, 0, 0, 0, 14, 25, 310, 0.2, "sunny"], [22.3, 11.1, 7.2, 15, 4, 19, 62, 200, 0.6, "lightning-rainy"], [20.8, 13.9, 0, 0, 0, 13, 26, 250, 0.4, "partlycloudy"], [20.1, 14.2, 8.8, 5, 9, 25, 47, 225, 1, "pouring"], [17.8, 12.1, 2.1, 10, 4, 28, 48, 255, 0.8, "rainy"], [18, 10.9, 0, 0, 0, 18, 31, 280, 0.4, "partlycloudy"], [19.4, 10.4, 0, 0, 0, 12, 22, 240, 0.2, "sunny"]],
    winter: [[5.4, 2.8, 7.4, 8, 11, 22, 38, 235, 1, "rainy"], [4.2, 0.6, 5.8, 2, 7, 27, 47, 290, 0.7, "rainy"], [2.1, -2.3, 0, 0, 0, 13, 24, 330, 0.1, "sunny"], [1.2, -4.4, 0, 0, 0, 6, 12, 20, 0.4, "fog"], [2.6, -2.8, 5.2, 9, 8, 18, 34, 120, 1, "snowy"], [7.3, 0.9, 13.1, 1, 15, 44, 82, 230, 1, "pouring"], [8.4, 4.1, 5.6, 6, 7, 39, 74, 250, 0.9, "windy"], [6.2, 2.7, 0.6, 11, 2, 25, 43, 275, 0.6, "partlycloudy"], [5.1, 1.2, 0, 0, 0, 14, 26, 300, 0.5, "cloudy"], [5.8, 1.9, 3.3, 14, 6, 21, 39, 225, 0.9, "rainy"]],
    frost: [[-0.6, -5.8, 0, 0, 0, 6, 11, 40, 0.05, "sunny"], [0.9, -7.2, 0, 0, 0, 5, 10, 60, 0.15, "sunny"], [0.4, -5.6, 4.6, 11, 9, 14, 29, 110, 0.95, "snowy"], [2.6, -1.4, 6.8, 1, 11, 24, 46, 200, 1, "snowy-rainy"], [5.9, 1.3, 2.4, 8, 5, 28, 52, 240, 0.8, "rainy"], [4.2, 0.1, 0, 0, 0, 17, 33, 290, 0.4, "partlycloudy"], [2.3, -3.2, 0, 0, 0, 9, 17, 330, 0.1, "sunny"], [1.7, -4.4, 0, 0, 0, 6, 13, 20, 0.3, "partlycloudy"], [3.1, -2.2, 0, 0, 0, 12, 23, 180, 0.7, "cloudy"], [5, 0.8, 3.9, 9, 7, 26, 48, 230, 1, "rainy"]],
  };
  const UV = { summer: 6.8, heat: 7.6, storm: 6.4, winter: 0.7, frost: 0.7 };
  /* What a service sends: everything, the hours of two days only, the hours with nothing but warmth and rain, or no hours at all */
  const SERVICES = ["all", "short", "simple", "days"];
  const hash = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }, n1 = (v) => Math.round(v * 10) / 10, clamp = (v) => Math.max(0, Math.min(1, v));

  /* at: now. midnight: the start of today. cloud: how it looks right now, 0 to 1. past: how many hours behind us are in the list. */
  function make({ scene = "summer", at, midnight, service = "all", cloud, past = 0, imperial = false }) {
    const list = DAYS[scene], daily = [], hourly = [], iso = (t) => new Date(t).toISOString().replace(".000Z", "+00:00"), T = (v) => n1(imperial ? v * 1.8 + 32 : v), W = (v) => n1(imperial ? v / 1.609344 : v), R = (v) => (imperial ? Math.round((v / 25.4) * 1000) / 1000 : Math.round(v * 100) / 100), chance = (mm, i) => (mm ? Math.min(95, Math.round(45 + mm * 5)) : Math.round(hash(i + 3) * 12));
    for (let i = -1; i < list.length; i++) {
      const d = list[Math.max(0, i)], [hi, lo, mm, a, len, wind, gust, dir, cover, cond] = d, next = list[i + 1] || d, from = midnight + i * DAY;
      if (i >= 0) daily.push({ datetime: iso(from), condition: cond, temperature: T(hi), templow: T(lo), precipitation: R(mm), wind_speed: W(wind), wind_bearing: dir, ...(service === "simple" ? {} : { precipitation_probability: chance(mm, i), wind_gust_speed: W(gust), cloud_coverage: Math.round(cover * 100), uv_index: n1(UV[scene] * (1 - 0.65 * cover)) }) });
      const shape = Array.from({ length: 24 }, (_, h) => (h >= a && h < a + len ? 0.35 + Math.sin(((h - a + 0.5) / len) * Math.PI) * (0.7 + 0.6 * hash(h + i * 24)) : 0)), sum = shape.reduce((x, y) => x + y, 0) || 1;
      for (let h = 0; h < 24; h++) {
        /* Coldest at six in the morning, warmest at three, and down again to the evening before the next low */
        const t = from + h * HOUR, late = (a, b) => b + 0.28 * (a - b), before = i > 0 ? late(list[i - 1][0], lo) : late(hi, lo), [q0, q1, u] = h < 6 ? [before, lo, h / 6] : h < 15 ? [lo, hi, (h - 6) / 9] : [hi, late(hi, next[1]), (h - 15) / 9], warm = q0 + ((q1 - q0) * (1 - Math.cos(u * Math.PI))) / 2, k = Math.min(1, (0.62 + 0.38 * Math.sin(((h - 7) / 24) * 2 * Math.PI)) * (0.88 + 0.24 * hash(h + i * 31))), r = i < 0 ? 0 : mm * (shape[h] / sum);
        /* From how it is now to how the day will be */
        const near = cloud === undefined ? 0 : clamp(1.6 - Math.abs(t - at) / (7 * HOUR)), wave = clamp((h > 17 ? (cover * (24 - h) + next[8] * (h - 17)) / 7 : cover) * (0.75 + 0.45 * Math.sin((h + i * 24) * 0.55 + 1)) + (r > 0.05 ? 0.4 : 0)), c = wave * (1 - near) + (cloud || 0) * (0.8 + 0.3 * Math.sin(h * 0.55 + 1)) * near;
        if (t < at - HOUR * (1 + past) || (service === "short" && t > at + 48 * HOUR) || service === "days") continue;
        hourly.push({ datetime: iso(t), condition: r > 0.05 ? cond : c > 0.7 ? "cloudy" : c > 0.3 ? "partlycloudy" : h < 6 || h > 20 ? "clear-night" : "sunny", temperature: T(warm), precipitation: R(r), ...(service === "simple" ? {} : { precipitation_probability: r > 0.05 ? chance(mm, i) : 5, wind_speed: W(wind * k), wind_gust_speed: W(gust * k), wind_bearing: dir, cloud_coverage: Math.round(clamp(c) * 100) }) });
      }
    }
    return { daily: daily.slice(0, service === "simple" ? 7 : 8 + 2 * (service === "all")), hourly };
  }
  /* What Home Assistant calls each kind of weather */
  const NAMES = {
    en: { sunny: "Sunny", "clear-night": "Clear, night", partlycloudy: "Partly cloudy", cloudy: "Cloudy", fog: "Fog", rainy: "Rainy", pouring: "Pouring", snowy: "Snowy", "snowy-rainy": "Snowy, rainy", "lightning-rainy": "Lightning, rainy", windy: "Windy" },
    it: { sunny: "Soleggiato", "clear-night": "Sereno, notte", partlycloudy: "Parzialmente nuvoloso", cloudy: "Nuvoloso", fog: "Nebbia", rainy: "Piovoso", pouring: "Piogge intense", snowy: "Nevoso", "snowy-rainy": "Nevoso, piovoso", "lightning-rainy": "Temporale, piovoso", windy: "Ventoso" },
  };
  /* Adds the service to a pretend Home Assistant */
  function add(hass, o) {
    const data = make(o), us = !!o.imperial, hour = data.hourly.reduce((a, b) => (!a || Math.abs(Date.parse(b.datetime) - o.at) < Math.abs(Date.parse(a.datetime) - o.at) ? b : a), null), now = hour || data.daily[0];
    const state = { entity_id: ID, state: now.condition, attributes: { friendly_name: "Home", attribution: MAKER, supported_features: o.service === "days" ? 1 : 3, temperature: now.temperature, ...(o.cloud === undefined ? {} : { cloud_coverage: Math.round(o.cloud * 100) }), temperature_unit: us ? "°F" : "°C", wind_speed_unit: us ? "mph" : "km/h", precipitation_unit: us ? "in" : "mm" } };
    return { ...hass, states: { ...hass.states, [ID]: state }, formatEntityState: (s, cond = s.state) => (NAMES[hass.language] || NAMES.en)[cond] || cond, connection: { subscribeMessage: async (tell, q) => { tell({ type: q.forecast_type, forecast: data[q.forecast_type] || [] }); return () => {}; } } };
  }
  return { add, make, ID, SERVICES, SCENES: Object.keys(DAYS) };
})();
