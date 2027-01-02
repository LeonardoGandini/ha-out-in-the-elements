import test from 'node:test';
import assert from 'node:assert/strict';
import { build } from '../build.mjs';
import { near, open, rest, same, station } from './browser.mjs';

const NAMES = ['wind', 'temperature'];
const { registry } = open(build());
const CARD = Object.fromEntries(NAMES.map((n) => [n, registry.get(`mai-ha-${n}-card`)])), LIB = Object.fromEntries(NAMES.map((n) => [n, CARD[n].lib])), A = LIB.wind;
const MIN = 6e4, HOUR = 36e5, DAY = 864e5;

async function draw(name, config = {}, weather = {}, { width = 400, change } = {}) {
  const { hass, now } = station.make(weather), card = new CARD[name]();
  if (change) change(hass);
  card.previewNow = now; card._width = width;
  card.setConfig({ ...LIB[name].findSensors(hass), ...config });
  card.hass = hass;
  for (let i = 0; i < 6; i++) await rest();
  const $ = { ...card.shadowRoot.all, ...card._$ };
  return { card, $, hass, now, text: Object.values($).filter((n) => !n.hidden).map((n) => n.innerHTML).join(' ').replace(/<style>.*?<\/style>/gs, '').replace(/[\u00a0\u202f]/g, ' ') };
}
const step = (card, seconds) => { for (let i = 0; i < seconds * 20; i++) card._paint(1 / 20); };

/* ---- Air ---- */
test('dew point, vapor and wet bulb', () => {
  near(A.dewPoint(20, 50), 9.3, 0.1); near(A.dewPoint(20, 100), 20); near(A.dewPoint(-5, 80), -7.8, 0.3);
  near(A.vapor(20, 100), 23.4, 0.2);
  near(A.wetBulb(20, 50), 13.7, 0.05, 'the example in the paper of Stull');
});

test('perceived temperature', () => {
  const { perceive, radiant, levelOf } = LIB.temperature;
  // A black ball as warm as the air means that nothing else sends heat
  near(radiant(21, 21, 2), 21); near(perceive(21, 50, 2, 21).sun, 0);
  near(radiant(55, 30, 0.3, 0.15), 74.7, 0.5, 'the example in ISO 7726, with a globe of 150 mm');
  // Without a globe it is what you feel in the shade
  const shade = perceive(30, 50, 2); near(shade.feels, 30 + 0.348 * A.vapor(30, 50) - 0.7 * 2 - 4.25); assert.equal(shade.feels, shade.shade); assert.equal(shade.radiant, null);
  // The parts always add up
  for (const [t, rh, v, g] of [[33, 40, 1.5, 47], [-4, 90, 8, -4.5], [12, 60, 0, 25], [21, 55, 3, 30]]) { const p = perceive(t, rh, v, g); near(p.feels, t + p.sun + p.damp + p.wind); near(p.shade, p.feels - p.sun); }
  // More sun, more water and less wind feel warmer
  assert.ok(perceive(25, 50, 2, 40).feels > perceive(25, 50, 2, 30).feels); assert.ok(perceive(25, 80, 2).feels > perceive(25, 40, 2).feels); assert.ok(perceive(25, 50, 6).feels < perceive(25, 50, 1).feels);
  // A clear night sky takes heat
  assert.ok(perceive(8, 80, 1, 6.6).sun < 0);
  // A smaller globe follows the air more, so the same reading means more sun
  assert.ok(radiant(40, 28, 1.5, 0.06) > radiant(40, 28, 1.5, 0.15)); near(radiant(40, 28, 1.5), radiant(40, 28, 1.5, 0.06), 1e-9, "Ecowitt's 60 mm is the default");
  assert.equal(levelOf(-30), 'deadly_cold'); assert.equal(levelOf(20), 'good'); assert.equal(levelOf(35), 'very_hot'); assert.equal(levelOf(60), 'deadly_hot');
});

test('units become °C, m/s and hPa', () => {
  near(A.BASE.temp(68, '°F'), 20); near(A.BASE.temp(20, '°C'), 20); near(A.BASE.speed(36, 'km/h'), 10); near(A.BASE.speed(22.36936, 'mph'), 10); near(A.BASE.speed(19.43844, 'kn'), 10); near(A.BASE.speed(5, 'm/s'), 5);
  near(A.BASE.pressure(29.53, 'inHg'), 1000, 0.1); near(A.BASE.pressure(1000, 'hPa'), 1000); near(A.BASE.deficit(1.2, 'kPa'), 12);
});

test('the sun is where it should be', () => {
  const noon = A.sunAt(Date.UTC(2026, 5, 21, 11, 25), 45.4642, 9.19); near(noon.height, 67.97, 0.5); near(noon.azimuth, 180, 2);
  near(A.sunAt(Date.UTC(2026, 11, 27, 12, 14), 55.9533, -3.1883).height, 10.75, 0.5); assert.ok(A.sunAt(Date.UTC(2026, 5, 21, 5), 45.4642, 9.19).azimuth < 90, 'in the morning it is in the east');
});

/* ---- Wind ---- */
test('Beaufort, compass and where the wind came from', () => {
  const W = LIB.wind;
  same([0, 1, 5, 10, 17.5, 25, 33].map(W.beaufort), [0, 1, 3, 5, 8, 10, 12]);
  same([0, 44, 46, 180, 350, 359].map((d) => W.point(d)), [0, 1, 1, 4, 0, 0]); same([11, 12, 349].map((d) => W.point(d, 16)), [0, 1, 0]);
  near(W.meanDirection([350, 10]), 0, 1e-6); near(W.meanDirection([80, 100]), 90); assert.equal(W.meanDirection([0, 180]), null); assert.equal(W.meanDirection([]), null);
  const rose = W.roseOf([0, 0, 90, 180], [5, 5, 5, 0.1]); near(rose[0][1], 2 / 3); near(rose[4][1], 1 / 3); same(rose[8], [0, 0, 0, 0], 'still air has no direction'); same(W.roseOf([0, 0, 0, 0], [1, 5, 10, 20])[0], [0.25, 0.25, 0.25, 0.25], 'four strengths in one petal'); assert.equal(W.roseOf([null], [3]), null);
  const list = (...v) => v.map((x, i) => ({ t: i * 10 * MIN, v: x })), end = 150 * MIN;
  assert.equal(W.trendOf(list(4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 7, 8, 8, 8), end), 1); assert.equal(W.trendOf(list(8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 5, 4, 4, 4), end), -1); assert.equal(W.trendOf(list(5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5), end), 0); assert.equal(W.trendOf([], end), 0);
});

test('the direction of each hour goes around the circle', () => {
  const W = LIB.wind, list = [[0, 350], [1, 10], [3, 90]].map(([h, v]) => ({ t: h * HOUR, v })), d = W.directions(list, 0, 4 * HOUR, 2);
  assert.ok(d[0] < 1e-6 || d[0] > 360 - 1e-6, `350° and 10° make north, not ${d[0]}°`); near(d[1], 90); same(W.directions([], 0, DAY, 3), [null, null, null]);
});

test('what a change of the pressure usually means', () => {
  same([null, 0, 1.5, 3, -1.5, -2, -4.9, -5, -9].map(LIB.wind.comingOf), ['same', 'same', 'same', 'less', 'same', 'more', 'more', 'storm', 'storm']);
});

/* ---- Finding sensors ---- */
const sensor = (id, name, device_class, unit, device = 'gw') => ({ id, device, s: { entity_id: id, state: '5', attributes: { friendly_name: name, device_class, unit_of_measurement: unit } } });
const home = (...l) => ({ states: Object.fromEntries(l.map((q) => [q.id, q.s])), entities: Object.fromEntries(l.map((q) => [q.id, { device_id: q.device }])) });
const ECOWITT = [
  sensor('sensor.gw2000a_outdoor_temperature', 'GW2000A Outdoor Temperature', 'temperature', '°C'), sensor('sensor.gw2000a_indoor_temperature', 'GW2000A Indoor Temperature', 'temperature', '°C'), sensor('sensor.gw2000a_dewpoint', 'GW2000A Dewpoint', 'temperature', '°C'),
  sensor('sensor.gw2000a_indoor_dewpoint', 'GW2000A Indoor Dewpoint', 'temperature', '°C'), sensor('sensor.gw2000a_feels_like_temperature', 'GW2000A Feels like temperature', 'temperature', '°C'), sensor('sensor.gw2000a_wind_chill', 'GW2000A Wind chill', 'temperature', '°C'),
  sensor('sensor.gw2000a_humidity', 'GW2000A Humidity', 'humidity', '%'), sensor('sensor.gw2000a_indoor_humidity', 'GW2000A Indoor humidity', 'humidity', '%'), sensor('sensor.gw2000a_soil_moisture_1', 'GW2000A Soil moisture 1', 'moisture', '%'),
  sensor('sensor.gw2000a_wind_speed', 'GW2000A Wind speed', 'wind_speed', 'km/h'), sensor('sensor.gw2000a_wind_gust', 'GW2000A Wind gust', 'wind_speed', 'km/h'), sensor('sensor.gw2000a_max_daily_gust', 'GW2000A Max daily gust', 'wind_speed', 'km/h'), sensor('sensor.gw2000a_wind_direction', 'GW2000A Wind direction', 'wind_direction', '°'), sensor('sensor.gw2000a_wind_direction_10m_avg', 'GW2000A Wind direction 10m avg', 'wind_direction', '°'),
  sensor('sensor.gw2000a_absolute_pressure', 'GW2000A Absolute pressure', 'pressure', 'hPa'), sensor('sensor.gw2000a_relative_pressure', 'GW2000A Relative pressure', 'pressure', 'hPa'), sensor('sensor.gw2000a_outdoor_vpd', 'GW2000A Vapour pressure deficit', 'pressure', 'kPa'),
];
const GLOBE = [sensor('sensor.wn38_black_globe_temperature', 'WN38 Black Globe Temperature', 'temperature', '°C', 'globe'), sensor('sensor.wn38_wbgt', 'WN38 WBGT', 'temperature', '°C', 'globe')];
const OTHERS = [sensor('sensor.fridge_temperature', 'Fridge Temperature', 'temperature', '°C', 'fridge'), sensor('sensor.bathroom_humidity', 'Bathroom Humidity', 'humidity', '%', 'bath'), sensor('sensor.boiler_pressure', 'Boiler Pressure', 'pressure', 'bar', 'boiler'), sensor('sensor.phone_battery', 'Phone', 'battery', '%', 'phone')];

test('finds the Ecowitt sensors among all the others', () => {
  const all = home(...OTHERS, ...ECOWITT, ...GLOBE), id = (k) => `sensor.gw2000a_${k}`;
  same(LIB.wind.findSensors(all), { wind_entity: id('wind_speed'), direction_entity: id('wind_direction'), max_entity: id('max_daily_gust'), gust_entity: id('wind_gust'), pressure_entity: id('absolute_pressure') });
  // The globe is a device of its own
  same(LIB.temperature.findSensors(all), { temp_entity: id('outdoor_temperature'), humidity_entity: id('humidity'), wind_entity: id('wind_speed'), feels_entity: id('feels_like_temperature'), globe_entity: 'sensor.wn38_black_globe_temperature', wbgt_entity: 'sensor.wn38_wbgt' });
  // The names that Home Assistant's own Ecowitt integration gives them, all on one station
  const own = home(...OTHERS, ...ECOWITT, sensor('sensor.weather_station_wet_bulb_globe_temperature', 'Weather Station Wet Bulb Globe Temperature', 'temperature', '°C'), sensor('sensor.weather_station_black_globe_temperature', 'Weather Station Black Globe Temperature', 'temperature', '°C'));
  same(LIB.temperature.findSensors(own), { temp_entity: id('outdoor_temperature'), humidity_entity: id('humidity'), wind_entity: id('wind_speed'), feels_entity: id('feels_like_temperature'), globe_entity: 'sensor.weather_station_black_globe_temperature', wbgt_entity: 'sensor.weather_station_wet_bulb_globe_temperature' });
  for (const n of NAMES) { same(LIB[n].findSensors({ states: {} }), {}); same(LIB[n].findSensors(undefined), {}); }
  same(LIB.wind.findSensors(home(...OTHERS)), {}); same(LIB.temperature.findSensors(home(...OTHERS.slice(3))), {});
});

test('is offered for its own sensors only', () => {
  const all = home(...OTHERS, ...ECOWITT, ...GLOBE);
  for (const k of ['wind_speed', 'wind_gust', 'wind_direction']) assert.equal(LIB.wind.suggestion(all, `sensor.gw2000a_${k}`).config.type, 'custom:mai-ha-wind-card', k); assert.equal(LIB.wind.suggestion(all, 'sensor.gw2000a_absolute_pressure'), null); assert.equal(LIB.wind.suggestion(all, 'sensor.gw2000a_outdoor_temperature'), null); assert.equal(LIB.wind.suggestion(all, 'sensor.nothing'), null);
  assert.equal(LIB.temperature.suggestion(all, 'sensor.wn38_black_globe_temperature').config.globe_entity, 'sensor.wn38_black_globe_temperature');
});

/* ---- Every version of every card ---- */
const LOOKS = {
  wind: { look: ['sky', 'plain'], layout: ['both', 'rose', 'chart'], rose: ['petals', 'trail'], window: [12, 24, 48, 168], units: ['auto', 'km/h', 'm/s', 'mph', 'kn', 'bft'] },
  temperature: { look: ['ridges', 'lines', 'stripes', 'plain'], feels: ['sun', 'shade', 'station', 'none'], feels_place: ['bottom', 'line', 'pair'], steps: [true, false], layout: ['both', 'temperature', 'humidity', 'none'], days: [true, false], window: ['day', 'rolling'], units: ['auto', 'C', 'F'] },
};
const clean = (r, why) => { assert.ok(!/NaN|undefined|null|Infinity|\[object|\{\w+\}/.test(r.text), `${why}: ${r.text}`); assert.ok(r.card._view && r.card._view.h > 60 && r.card._view.h < 900, `${why}: height ${r.card._view && r.card._view.h}`); };

for (const name of NAMES) test(`${name}: every option draws, in both languages`, async () => {
  const all = LIB[name].OPTIONS.fields, seasons = Object.keys(station.SEASONS); let n = 0;
  for (const [key, list] of Object.entries(LOOKS[name])) for (const value of list) for (const look of key === 'look' ? [value] : LOOKS[name].look) {
    const language = n % 2 ? 'it' : 'en', season = seasons[n % seasons.length], hour = [14.5, 0.1, 6.4, 21.7, 23.95][n % 5], why = `${name} ${key}=${value} ${look} ${language} ${season} ${hour}`; n++;
    const r = await draw(name, { look, [key]: value, fields: all }, { season, language, hour, place: n % 3 ? 'edinburgh' : 'milano', imperial: n % 7 === 0 }, { width: [400, 300, 560][n % 3] });
    clean(r, why); step(r.card, 1.5); assert.ok(r.$.canvas['aria-label'].length > 3, why);
  }
});

test('all seasons and hours', async () => {
  for (const name of NAMES) for (const season of Object.keys(station.SEASONS)) for (const hour of [0, 8, 17.6]) clean(await draw(name, {}, { season, hour }), `${name} ${season} ${hour}`);
});

/* ---- When something is missing ---- */
test('without sensors there is a message, not a broken card', async () => {
  for (const name of NAMES) { const r = await draw(name, {}, {}, { change: (h) => { h.states = {}; } }); assert.equal(r.$.msg.hidden, false, name); assert.match(r.$.msg.innerHTML, /Choose/, name); assert.equal(r.$.scene.hidden, true); }
});

test('unavailable values, no history and a failing history', async () => {
  for (const name of NAMES) {
    const off = await draw(name, { fields: LIB[name].OPTIONS.fields }, {}, { change: (h) => { for (const s of Object.values(h.states)) s.state = 'unavailable'; h.callWS = async () => ({}); } }); clean(off, `${name} unavailable`); step(off.card, 0.5);
    const none = await draw(name, { fields: LIB[name].OPTIONS.fields }, {}, { change: (h) => { h.callWS = async () => ({}); } }); clean(none, `${name} no history`); step(none.card, 0.5);
    const bad = await draw(name, {}, {}, { change: (h) => { h.callWS = async () => { throw new Error('no recorder'); }; } }); clean(bad, `${name} failing history`);
    // Sensors without statistics: the plain history steps in
    const plain = await draw(name, {}, {}, { change: (h) => { const ask = h.callWS; h.callWS = async (q) => (q.type.startsWith('recorder') ? {} : ask(q)); } }); clean(plain, `${name} history only`); assert.ok(Object.values(plain.card._past).some((l) => l.length > 100), name);
  }
});

test('feels like works without the globe, and says so in its parts', async () => {
  const none = await draw('temperature', { fields: ['sun', 'shade', 'globe', 'radiant'], steps: true }, { season: 'summer', globe: false }); clean(none, 'no globe');
  assert.ok(!/>Sun</.test(none.$.feels.innerHTML), 'no sun without a globe'); assert.match(none.$.fields.innerHTML, /in the sun<\/span>-/); assert.match(none.$.feels.innerHTML, /Feels like/);
  const sun = await draw('temperature', { steps: true }, { season: 'summer' }); assert.match(sun.$.feels.innerHTML, />Sun</); assert.match(sun.$.feels.innerHTML, />Air</); assert.match(sun.$.feels.innerHTML, /The sun adds/);
  const night = await draw('temperature', { steps: true }, { season: 'frost', hour: 23 }); assert.match(night.$.feels.innerHTML, />Night sky</);
  const wind = await draw('temperature', { wind_entity: undefined }, {}); clean(wind, 'no wind');
  /* Cold air holds little water: no part to name at 88%, but it is not "the same as the air" either */
  const cold = await draw('temperature', {}, { season: 'frost', hour: 22, temp: -3.5, humid: 88, wind: 1.1, gust: 2 }); assert.match(cold.$.feels.innerHTML, /\d° colder than the air/);
});

test('feels like can stand next to the air', async () => {
  const at = { season: 'summer', temp: 22 }, [bottom, line, pair] = await Promise.all(['bottom', 'line', 'pair'].map((feels_place) => draw('temperature', { feels_place }, at)));
  const strip = (r) => r.card.shadowRoot.getElementById('strip');
  assert.ok(strip(bottom).hidden && strip(line).hidden); assert.equal(strip(pair).hidden, false); assert.equal(bottom.$.feels.hidden, false); assert.doesNotMatch(bottom.$.hd.innerHTML, /chip/);
  assert.match(line.$.hd.innerHTML, /22\u00a0°C<\/div><div class="chip"[^>]*>feels 2[6-9](\.\d)?°/); assert.match(strip(pair).innerHTML, /Air<b>22°<\/b>.*Feels like<b>2[6-9](\.\d)?°/); assert.doesNotMatch(pair.$.hd.innerHTML, /22/);
  for (const r of [line, pair]) { assert.equal(r.$.feels.hidden, true); assert.ok(r.card._view.h < bottom.card._view.h); }
  /* Without a value to show, the card is as it was */
  for (const more of [{ feels: 'none' }, { layout: 'humidity' }]) for (const feels_place of ['line', 'pair']) { const r = await draw('temperature', { feels_place, ...more }, at); assert.ok(strip(r).hidden); assert.doesNotMatch(r.$.hd.innerHTML, /chip/); }
});

test('air and feels like are two values in two places', async () => {
  const both = await draw('temperature', {}, { season: 'summer', temp: 22 }); assert.match(both.$.hd.innerHTML, /22\u00a0°C/); assert.match(both.$.feels.innerHTML, /class="globe"[^>]*><span[^>]*>2[6-9](\.\d)?°/); assert.equal(both.$.feels.hidden, false);
  const off = await draw('temperature', { feels: 'none' }, { season: 'summer' }); assert.equal(off.$.feels.hidden, true); assert.ok(off.card._view.h < both.card._view.h - 100);
  const dry = await draw('temperature', { humidity_entity: undefined, feels_entity: undefined }, { season: 'summer' }); clean(dry, 'no humidity');
});

test('the wind card works with the wind alone', async () => {
  const alone = await draw('wind', { gust_entity: undefined, max_entity: undefined, direction_entity: undefined, pressure_entity: undefined, fields: LIB.wind.OPTIONS.fields }, { season: 'storm' }); clean(alone, 'speed only');
  assert.equal(alone.$.press.hidden, true); assert.equal(alone.card._view.disc, null, 'no rose without a direction');
  const full = await draw('wind', {}, { season: 'storm' }); assert.equal(full.$.press.hidden, false); assert.match(full.$.press.innerHTML, /hPa/); assert.match(full.$.press.innerHTML, /Usually means<\/span>A storm/); assert.ok(full.card._view.disc.r > 60);
});

/* ---- Behavior ---- */
test('an empty title takes the whole line away', async () => {
  for (const name of NAMES) {
    const full = await draw(name), none = await draw(name, { name: '' }), own = await draw(name, { name: 'Garden' }), off = await draw(name, { show_header: false });
    assert.match(full.$.hd.innerHTML, /Edinburgh/); assert.match(full.$.hd.innerHTML, /14:30/); assert.match(own.$.hd.innerHTML, /Garden/);
    for (const r of [none, off]) { assert.ok(!/Edinburgh|14:30/.test(r.$.hd.innerHTML), name); near(full.card._view.h - r.card._view.h, 19, 0.5, name); }
  }
});

test('Italian, imperial and own words', async () => {
  const it = await draw('wind', {}, { language: 'it', season: 'storm' }); assert.match(it.text, /Burrasca|Vento/); assert.match(it.text, /Raffiche|raffiche/);
  const f = await draw('temperature', {}, { imperial: true }); assert.match(f.text, /°F/); const c = await draw('temperature', { units: 'C' }, { imperial: true }); assert.ok(!/°F/.test(c.text));
  const inches = await draw('wind', {}, { imperial: true }); assert.match(inches.text, /inHg/); assert.match(inches.text, /30\.06|30\.0\d|29\.\d\d/); assert.match(inches.text, /mph/);
  const own = await draw('wind', { texts: { field_max: 'Máxima' } }); assert.match(own.text, /Máxima/);
  const evil = await draw('wind', { name: '<img src=x>', texts: { field_max: '<b>x</b>' } }); assert.ok(!/<img|<b>x/.test(evil.text));
});

test('warnings come when they should, and can be turned off', async () => {
  const bar = async (name, config, weather) => { const r = await draw(name, config, weather); return r.$.alert.hidden ? '' : r.$.alert.innerHTML; };
  assert.equal(await bar('wind', {}, { season: 'summer' }), ''); assert.match(await bar('wind', { alert_from: 50 }, { season: 'storm' }), /gusts/i); assert.equal(await bar('wind', { alert: false }, { season: 'storm' }), '');
  assert.match(await bar('wind', { alert_from: 200, drop_from: 4 }, { season: 'storm' }), /Wind on its way/); assert.match(await bar('wind', { alert_from: 200, drop_from: 4 }, { season: 'storm' }), /fell \d\.\d.hPa in 3 hours/); assert.equal(await bar('wind', { alert_from: 200, drop_from: 9 }, { season: 'storm' }), '');
  assert.equal(await bar('temperature', {}, { season: 'summer' }), ''); assert.equal(await bar('temperature', {}, { season: 'frost' }), ''); assert.match(await bar('temperature', { frost: true }, { season: 'frost' }), /Frost risk/);
  assert.match(await bar('temperature', {}, { season: 'heatwave' }), /Heat stress/); assert.match(await bar('temperature', { cold_from: 0 }, { season: 'frost' }), /cold/i); assert.equal(await bar('temperature', { alert: false }, { season: 'heatwave' }), '');
});

test('today, yesterday and the day before are compared at the same time of day', async () => {
  const warm = await draw('temperature', {}, { days: [0, -5, 2, 0] }), cold = await draw('temperature', {}, { days: [0, 5, 2, 0] });
  assert.match(warm.$.hd.innerHTML, /armer today/); assert.match(warm.$.hd.innerHTML, /more than yesterday/); assert.match(cold.$.hd.innerHTML, /older today/);
  assert.match(warm.$.fields.innerHTML, /Today/); assert.match(warm.$.fields.innerHTML, /Yesterday/); assert.match(warm.$.fields.innerHTML, /Wednesday/, 'July 10, 2026 is a Friday');
});

test('days that are 23 or 25 hours long', () => {
  const { dayStart } = A, spring = Date.UTC(2026, 2, 29, 12), autumn = Date.UTC(2026, 9, 25, 12);
  assert.equal(dayStart(spring, 'Europe/London', 1) - dayStart(spring, 'Europe/London'), 23 * HOUR); assert.equal(dayStart(autumn, 'Europe/London', 1) - dayStart(autumn, 'Europe/London'), 25 * HOUR);
  assert.equal(dayStart(Date.UTC(2026, 0, 1, 12), 'Asia/Tokyo'), Date.UTC(2025, 11, 31, 15));
});

test('gaps up to an hour are bridged, longer ones stay open', () => {
  const list = [0, 1, 2, 9, 10].map((h) => ({ t: h * HOUR, v: h }));
  const s = A.slots(list, 0, 12 * HOUR, 48); assert.ok(s[2] !== null && s[6] !== null); assert.equal(s[20], null); near(s[2], 0.5, 1e-6); same(A.slots([], 0, DAY, 3), [null, null, null]);
});

/* ---- Editor and YAML ---- */
test('every text has its place in the editor', () => {
  for (const name of NAMES) assert.deepEqual([...Object.values(LIB[name].TEXT_GROUPS).flat(), 'no_sensor'].sort(), Object.keys(LIB[name].TEXTS.en).sort(), name);
});

test('the editor knows every option', () => {
  for (const name of NAMES) for (const lang of ['en', 'it']) {
    const L = LIB[name], forms = L.OPTIONS.look.map((look) => JSON.stringify(L.form(lang, { look }))), all = forms.join();
    for (const k of [...Object.keys(L.DEFAULTS), ...Object.keys(L.SENSORS)]) if (k !== 'show_header') assert.ok(all.includes(`"name":"${k}"`), `${name} ${k}`);
    assert.ok(!all.includes('undefined') && !/"(label|title)":"(field_|_)?"/.test(all) && !/"(label|title)":"[a-z_]+_[a-z]*"/.test(all), `${name} ${lang} ${all.match(/"(label|title)":"[a-z_]+_[a-z]*"/)}`);
  }
});

test('the editor saves short YAML', () => {
  for (const name of NAMES) {
    const Editor = registry.get(`mai-ha-${name}-card-editor`), e = new Editor(), { hass } = station.make(), found = LIB[name].findSensors(hass);
    e.setConfig({ type: `custom:mai-ha-${name}-card`, ...found }); e.hass = hass;
    const form = e.child; assert.ok(form.schema.length > 4, name); for (const s of form.schema) if (s.name) assert.ok(form.computeLabel(s), `${name} ${s.name}`);
    form.fire('value-changed', { value: { ...form.data } }); same(e.events.at(-1).detail.config, { type: `custom:mai-ha-${name}-card`, ...found }, name);
    form.fire('value-changed', { value: { ...form.data, name: undefined } }); assert.equal(e.events.at(-1).detail.config.name, '', 'an emptied title is a choice');
    form.fire('value-changed', { value: { ...form.data, name: 'Edinburgh', look: 'plain' } }); same(e.events.at(-1).detail.config, { type: `custom:mai-ha-${name}-card`, ...found, look: 'plain' }, name);
  }
});

test('wrong options are refused with a clear message', () => {
  for (const name of NAMES) { const card = new CARD[name](); assert.throws(() => card.setConfig({ look: 'shiny' }), /look: "shiny" is not valid\. Use one of: /); assert.throws(() => card.setConfig({ fields: ['nothing'] }), /fields/); assert.throws(() => card.setConfig(), /Invalid/); card.setConfig({ look: '', fields: [] }); }
});

test('the cards only read, and ask again only every 5 minutes', async () => {
  for (const name of NAMES) {
    const asked = [], r = await draw(name, {}, {}, { change: (h) => { const ask = h.callWS; h.callWS = (q) => { asked.push(q.type); return ask(q); }; h.callService = () => { throw new Error('a weather card never changes anything'); }; } }), first = asked.length;
    assert.ok(first >= 1 && first <= 3, `${name} ${first}`); assert.ok(asked.every((t) => /^(recorder\/statistics|history\/history)_during_period$/.test(t)), asked.join());
    r.card._update(); r.card.hass = { ...r.hass }; await rest(); assert.equal(asked.length, first, name);
    r.card.previewNow = r.now + 6 * MIN; r.card._update(); await rest(); assert.ok(asked.length > first, name);
  }
});

test('new values keep the chart going between two loads', async () => {
  const r = await draw('wind'), id = r.card._config.wind_entity, before = r.card._list('wind_entity').length, t = r.now + 2 * MIN;
  r.card.previewNow = t; r.card.hass = { ...r.hass, states: { ...r.hass.states, [id]: { ...r.hass.states[id], state: '36', last_updated: new Date(t).toISOString() } } };
  const list = r.card._list('wind_entity'); assert.ok(list.length > before); near(list.at(-1).v, 10);
});
