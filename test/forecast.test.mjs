import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { CARDS, WEATHER, build } from '../build.mjs';
import { near, open, read, rest, same, station } from './browser.mjs';

const { registry, context } = open(build()), Card = registry.get('mai-ha-forecast-card'), L = Card.lib, { Forecast, Say, Heaven, foretell } = L;
const MIN = 6e4, HOUR = 36e5, DAY = 864e5, demo = (name) => vm.runInNewContext(`${read(`../dev/demo/${name.toLowerCase()}.js`)};${name}Demo`, { Intl, Date, Math, customElements: { get: (k) => registry.get(k) } }), D = Object.fromEntries(['Forecast', 'Solar', 'Lunar', 'Rain', 'Lightning', 'Plant'].map((n) => [n.toLowerCase(), demo(n)]));
const PLACES = station.PLACES, clean = (s, why) => assert.ok(!/undefined|NaN|null|\{\w*\}|\[object/.test(s), `${why}: ${String(s).match(/.{0,60}(undefined|NaN|null|\{\w*\}|\[object).{0,30}/)}`), words = (html) => html.replace(/<style>.*?<\/style>/gs, '').replace(/<[^>]*>/g, ' ').replace(/&#39;/g, "'").replace(/[\u00a0\u202f]/g, ' ').replace(/\s+/g, ' ').trim();
/* Long waits don't run here, but a test can ask for them */
const waits = new Set(); context.setTimeout = (f, ms) => { if (ms < 1000) return setTimeout(f, ms); const w = { f, ms }; waits.add(w); return w; }; context.clearTimeout = (w) => { waits.delete(w); clearTimeout(w); };

/* A home with a weather service: `days` and `hours` are the lists as Home Assistant sends them */
function service({ days, hours, halves, attributes = {}, at = Date.UTC(2026, 6, 10, 12), units = {}, tz = 'Europe/London', state = 'sunny' }) {
  const id = 'weather.home', lists = { daily: days, hourly: hours, twice_daily: halves }, asked = [], ears = new Set(), features = (days ? 1 : 0) + (hours ? 2 : 0) + (halves ? 4 : 0);
  const connection = { subscribeMessage: async (tell, q) => { asked.push(q); const ear = () => tell({ type: q.forecast_type, forecast: lists[q.forecast_type] }); ears.add(ear); ear(); return () => ears.delete(ear); } };
  return { at, tz, id, asked, ears, lists, tell: () => ears.forEach((f) => f()), hass: { language: 'en', locale: { language: 'en-GB', number_format: 'language', time_format: '24' }, config: { latitude: 55.95, longitude: -3.19, time_zone: tz, location_name: 'Edinburgh', unit_system: units }, connection, states: { [id]: { entity_id: id, state, attributes: { friendly_name: 'Home', supported_features: features, temperature_unit: '°C', wind_speed_unit: 'km/h', precipitation_unit: 'mm', ...attributes } } } } };
}
async function reader(home) { let told = 0; const f = new Forecast(() => { told++; }); f.watch(home.hass, home.id); await rest(); await rest(); return Object.assign(f, { told: () => told, all: (n = 7) => f.days(home.at, home.tz, n) }); }
const iso = (t) => new Date(t).toISOString().replace('.000Z', '+00:00'), midnight = Date.UTC(2026, 6, 9, 23);

/* ---- Reading ---- */
test('every service ends up in °C, m/s, millimeters and percent', async () => {
  const f = await reader(service({ attributes: { temperature_unit: '°F', wind_speed_unit: 'mph', precipitation_unit: 'in' }, days: [{ datetime: iso(midnight + DAY), condition: 'rainy', temperature: 68, templow: 50, precipitation: 0.5, precipitation_probability: 70, wind_speed: 10, wind_gust_speed: 22.36936, wind_bearing: 'SW', cloud_coverage: 80, uv_index: 4 }] }));
  const d = f.all()[0]; assert.equal(d.i, 1); near(d.hi, 20); near(d.lo, 10); near(d.rain, 12.7); near(d.gust, 10); near(d.wind, 4.4704, 1e-4); same([d.dir, d.chance, d.cloud, d.uv, d.cond], [225, 70, 80, 4, 'rainy']);
});

test('what a service leaves out stays unknown', async () => {
  const f = await reader(service({ days: [{ datetime: iso(midnight + DAY), condition: 'partlycloudy', temperature: 20, precipitation: null, wind_bearing: 'variable' }] })), [d] = f.all();
  same([d.lo, d.rain, d.chance, d.wind, d.gust, d.dir, d.uv, d.cloud], [20, null, null, null, null, null, null, 45]);
  assert.equal((await reader(service({ days: [] }))).all().length, 0); assert.equal(new Forecast(() => {}).days(Date.now(), 'UTC', 7).length, 0);
});

test('a day is the same day, dated at midnight at home or in Greenwich', async () => {
  for (const stamp of [(i) => iso(midnight + i * DAY), (i) => `2026-07-${10 + i}T00:00:00+00:00`, (i) => `2026-07-${10 + i}`, (i) => `2026-07-${10 + i}T12:00:00+01:00`]) {
    const f = await reader(service({ days: [0, 1, 2].map((i) => ({ datetime: stamp(i), temperature: 20 + i, templow: 10 })) })); same(f.all().map((d) => [d.i, d.hi]), [[0, 20], [1, 21], [2, 22]], stamp(1));
  }
  /* West of Greenwich, too */
  const f = await reader(service({ tz: 'America/New_York', days: [0, 1].map((i) => ({ datetime: `2026-07-${10 + i}T00:00:00+00:00`, temperature: 20 + i })) })); same(f.all().map((d) => d.hi), [20, 21]);
});

test('hours add up to days, and fill the gaps of the days', async () => {
  const hours = Array.from({ length: 48 }, (_, i) => { const t = midnight + 12 * HOUR + i * HOUR; return { datetime: iso(t), condition: i === 20 ? 'lightning-rainy' : 'cloudy', temperature: 15 + 5 * Math.sin(((i - 21) / 24) * 2 * Math.PI), precipitation: i > 14 && i < 25 ? 0.4 : 0, wind_speed: 18, wind_gust_speed: i === 30 ? 72 : 36, cloud_coverage: 90 }; });
  const only = await reader(service({ hours, attributes: { temperature: 21 } })), [today, one, ...more] = only.all(); assert.equal(more.length, 0, 'half a day is not a day');
  assert.equal(today.hi, 21, 'it was warmer before'); near(one.hi, 20, 0.2); near(one.lo, 10, 0.2); near(one.rain, 4, 0.01); near(one.gust, 20); assert.equal(one.cond, 'lightning-rainy'); assert.equal(one.hours.length, 24); near(one.cloud, 90);
  const both = await reader(service({ hours, days: [0, 1, 2].map((i) => ({ datetime: iso(midnight + i * DAY), condition: 'rainy', temperature: 25, templow: 11 })) })), day = both.all()[1]; same([day.hi, day.lo, day.cond], [25, 11, 'rainy']); near(day.gust, 20); assert.equal(both.all().length, 3); assert.equal(both.all()[2].rain, null, 'too few hours to know');
});

test('day and night as two entries become one day', async () => {
  const f = await reader(service({ halves: [0, 1].flatMap((i) => [{ datetime: iso(midnight + i * DAY + 6 * HOUR), is_daytime: true, temperature: 22 + i, condition: 'sunny', precipitation: 1, precipitation_probability: 20 }, { datetime: iso(midnight + i * DAY + 18 * HOUR), is_daytime: false, temperature: 9 + i, condition: 'rainy', precipitation: 2, precipitation_probability: 60 }]) }));
  same(f.all().map((d) => [d.hi, d.lo, d.cond, d.rain, d.chance]), [[22, 9, 'sunny', 3, 60], [23, 10, 'sunny', 3, 60]]); assert.equal(f._feeds.twice_daily.list.length, 4);
});

test('one question for all cards, and none when nobody is left', async () => {
  const home = service({ days: [{ datetime: iso(midnight + DAY), temperature: 20 }], hours: [] }), a = await reader(home), b = await reader(home); assert.equal(home.asked.length, 2, 'days and hours'); same(home.asked.map((q) => [q.type, q.forecast_type, q.entity_id]), [['weather/subscribe_forecast', 'daily', home.id], ['weather/subscribe_forecast', 'hourly', home.id]]);
  a.watch(home.hass, home.id); assert.equal(home.asked.length, 2, 'the same question again');
  home.lists.daily = [{ datetime: iso(midnight + DAY), temperature: 26 }]; home.tell(); assert.equal(a.all()[0].hi, 26); assert.equal(b.all()[0].hi, 26); assert.ok(a.told() > 1 && b.told() > 1);
  a.stop(); await rest(); assert.equal(home.ears.size, 2); assert.equal(a.all()[0].hi, 26, 'what was known stays'); b.watch(home.hass, null); await rest(); await rest(); assert.equal(home.ears.size, 0);
});

test('a service that is not ready yet is asked again', async () => {
  const home = service({ days: [{ datetime: iso(midnight + DAY), temperature: 20 }] }), real = home.hass.connection.subscribeMessage; let tries = 0; home.hass.connection.subscribeMessage = async (...a) => { if (!tries++) throw new Error('not found'); return real(...a); };
  const f = await reader(home); assert.equal(f.all().length, 0); assert.ok(f.waiting); f.watch(home.hass, home.id); await rest(); assert.equal(tries, 1, 'not at once');
  const clock = context.Date; class Later extends Date { static now() { return Date.now() + 31e3; } } context.Date = Later; f.watch(home.hass, home.id); context.Date = clock; await rest(); await rest(); assert.equal(tries, 2); assert.equal(f.all().length, 1);
});

test('the line of the temperature has no end where nothing is known', async () => {
  const f = await reader(service({ hours: [0, 1, 2, 3, 12, 13].map((h) => ({ datetime: iso(midnight + h * HOUR), temperature: 10 + h })) })), q = f.line(midnight, midnight + DAY, 25);
  assert.equal(q.length, 25); near(q[2], 12); near(f.line(midnight, midnight + 2 * HOUR, 5)[1], 10.5); assert.equal(q[8], null); near(q[12], 22); assert.equal(q[20], null); same(new Forecast(() => {}).line(0, DAY, 3), [null, null, null]);
});

/* ---- Sun and moon ---- */
test('sun and moon rise and set on time', () => {
  const [lat, lon] = [55.9533, -3.1883], day = (text, tz) => { const from = L.dayStart(Date.parse(`${text}T12:00:00Z`), tz); return { i: 1, from, to: L.dayStart(from + 12 * HOUR, tz, 1), hours: [], cloud: null }; }, at = (ms, text, minutes) => near(ms, Date.parse(`${text.replace(' ', 'T')}Z`), minutes * MIN, text);
  const june = Heaven.day(day('2026-06-21', 'Europe/London'), lat, lon); at(june.rise, '2026-06-21 03:26', 3); at(june.set, '2026-06-21 21:02', 3); assert.equal(june.sun, null, 'no clouds known, no hours of sun');
  /* The same moons as in the tests of the moon card */
  const n = Heaven.night(day('2026-12-27', 'Europe/London'), null, lat, lon); at(n.moonrise, '2026-12-27 20:45', 10); at(n.moonset, '2026-12-28 11:03', 10); near(n.lit, 0.8, 0.08);
  const north = Heaven.day(day('2026-12-21', 'Europe/Oslo'), 78.2, 15.6); assert.equal(north.rise, null); assert.equal(north.long, 0);
});

test('clouds take their part of the sun', () => {
  const from = L.dayStart(Date.UTC(2026, 6, 10, 12), 'Europe/London'), sun = (cloud) => Heaven.day({ i: 1, from, to: from + DAY, hours: [], cloud }, 55.95, -3.19).sun; assert.ok(sun(0) > 16.5); assert.equal(sun(100), 0); near(sun(50), sun(0) / 2, 0.01); assert.ok(Heaven.through(0) === 1 && Heaven.through(100) === 0.25);
});

/* ---- What it says ---- */
const said = async (subject, days, o = {}) => { const home = service({ days: days.map((d, i) => ({ datetime: iso(midnight + i * DAY), condition: 'cloudy', temperature: 20, templow: 10, ...d })), ...o }), f = await reader(home); return foretell(subject, { days: f.all(), say: new Say(home.hass, o.config || {}, f.state, home.tz), now: home.at, lat: 55.95, lon: -3.19 }); };
test('rain: now, later today, or the first wet day', async () => {
  const hour = (h, mm) => ({ datetime: iso(midnight + h * HOUR), condition: mm ? 'rainy' : 'cloudy', temperature: 15, precipitation: mm }), hours = (wet) => Array.from({ length: 24 }, (_, h) => hour(h, wet(h) ? 1.2 : 0));
  assert.equal((await said('rain', [{}, {}], { hours: hours((h) => h > 9 && h < 17) })).title, 'Rain until 17:00'); assert.equal((await said('rain', [{}, {}], { hours: hours((h) => h > 17) })).title, 'Rain from 18:00');
  const r = await said('rain', [{}, {}, { precipitation: 6.4, precipitation_probability: 80 }]); assert.equal(r.title, 'Rain on Sunday'); assert.equal(words(r.line), 'Rain on Sunday, 6.4 mm'); assert.equal(r.day.i, 2);
  assert.equal((await said('rain', [{}, { precipitation: 6.4, precipitation_probability: 20 }])).title, 'No rain tomorrow', 'unlikely'); assert.equal((await said('rain', [{}, { precipitation_probability: 60 }])).title, 'Rain tomorrow', 'only a chance'); assert.equal((await said('rain', [{}, { precipitation: 4, condition: 'snowy' }])).title, 'Snow tomorrow'); assert.equal((await said('rain', [{}, { precipitation: 0.4 }, {}])).title, 'No rain for 2 days');
});

test('warmer, colder or about the same', async () => {
  for (const [t, title] of [[26, 'Much warmer tomorrow'], [22, 'Warmer tomorrow'], [20.5, 'About the same tomorrow'], [18, 'Colder tomorrow'], [12, 'Much colder tomorrow']]) assert.equal((await said('temperature', [{}, { temperature: t }])).title, title);
  assert.equal(words((await said('temperature', [{}, { temperature: 24.2, templow: 12.6 }])).line), 'Tomorrow 24° / 13°'); assert.equal(words((await said('temperature', [{}, { temperature: 20, templow: 10 }], { config: { units: 'F' } })).line), 'Tomorrow 68° / 50°');
  assert.match((await said('all', [{}, { temperature: 24 }])).detail, /Tomorrow 4° warmer/);
});

test('wind, storms, sun and nights', async () => {
  for (const [gust, title, line] of [[20, 'Calm days ahead', 'Tomorrow up to 20 km/h'], [40, 'Windiest tomorrow', 'Tomorrow up to 40 km/h'], [58, 'Strong wind tomorrow', 'Strong wind tomorrow, 58 km/h'], [80, 'Stormy tomorrow', 'Stormy tomorrow, 80 km/h']]) { const w = await said('wind', [{}, { wind_gust_speed: gust }]); assert.equal(w.title, title); assert.equal(words(w.line), line); }
  assert.equal((await said('wind', [{}, { wind_speed: 70 }])).title, 'Stormy tomorrow', 'no gusts, only the wind');
  assert.equal((await said('lightning', [{}, {}, { condition: 'lightning-rainy' }])).title, 'Storms possible on Sunday'); assert.equal((await said('lightning', [{}, {}])).title, 'No storms in sight');
  assert.equal((await said('sun', [{}, { cloud_coverage: 5 }])).title, 'Sunny tomorrow'); assert.equal((await said('sun', [{}, { cloud_coverage: 100 }])).title, 'No sun tomorrow'); assert.equal((await said('sun', [{}, { cloud_coverage: 100 }, { cloud_coverage: 100 }])).title, 'Cloudy for 2 days'); assert.equal((await said('moon', [{ cloud_coverage: 5 }, { cloud_coverage: 5 }])).title, 'Clear sky tonight'); assert.equal((await said('moon', [{ cloud_coverage: 95 }, { cloud_coverage: 95 }])).title, 'Cloudy tonight');
});

test('plants: frost first, then rain', async () => {
  const frost = await said('plants', [{}, { precipitation: 9 }, { templow: -3 }]); assert.equal(words(frost.line), 'Frost on Sunday, \u22123°'); assert.equal(frost.cond, 'frost'); assert.equal((await said('plants', [{}, { templow: 1.6 }])).title, 'Frost possible tomorrow');
  assert.equal((await said('plants', [{}, {}, {}, {}, { templow: -3 }])).title, 'No rain for 4 days', 'four days is too far'); const wet = await said('plants', [{}, { precipitation: 9 }]); assert.equal(wet.title, 'No need to water'); assert.equal(words(wet.line), "9 mm tomorrow, don't water");
});

test('with tomorrow alone nobody counts days', async () => {
  for (const subject of L.OPTIONS.focus) for (const day of [{}, { precipitation: 8, condition: 'rainy', cloud_coverage: 95 }, { cloud_coverage: 5 }]) { const q = await said(subject, [{}, day]), text = `${q.title} ${q.detail} ${words(q.line)}`; clean(text, subject); assert.ok(!/\b1 (days|nights)/.test(text), text); }
});

/* ---- The card ---- */
const DATES = { summer: ['2026-07-10', 14.5], heat: ['2026-08-12', 16.5], storm: ['2026-08-03', 20.75], winter: ['2026-12-27', 14.25], frost: ['2026-12-23', 22] };
function home({ scene = 'summer', lang = 'en', place = 'edinburgh', us = false, dark = false, ...o } = {}) {
  const p = PLACES[place], [date, hour] = DATES[scene], from = L.dayStart(Date.parse(`${date}T12:00:00Z`), p.time_zone), at = from + (o.hour ?? hour) * HOUR;
  return { at, hass: D.forecast.add({ language: lang, locale: { language: lang, number_format: 'language', time_format: us ? '12' : '24' }, config: { ...p, location_name: 'Edinburgh' }, states: {}, themes: { darkMode: dark } }, { scene, at, midnight: from, imperial: us, service: o.service || 'all' }) };
}
async function draw(config = {}, options = {}, width = 400) {
  const { hass, at } = home(options), card = new Card(); if (options.change) options.change(hass); card.previewNow = at; card._width = width; card.setConfig({ ...Card.getStubConfig(hass), ...config }); card.hass = hass; for (let i = 0; i < 4; i++) await rest();
  const $ = { ...card.shadowRoot.all, ...card._$ }; return { card, $, hass, at, text: words(Object.values($).filter((n) => !n.hidden).map((n) => n.innerHTML).join(' ')) };
}
test('every look about everything, in five kinds of weather, with every service', async () => {
  let n = 0;
  for (const focus of L.OPTIONS.focus) for (const look of L.OPTIONS.look) for (const scene of D.forecast.SCENES) {
    const service = D.forecast.SERVICES[n % 4], lang = ['en', 'it'][n % 2], us = n % 3 === 0, width = [400, 290, 520, 352][(n >> 1) % 4], r = await draw({ focus, look, days: [7, 5, 10, 16, 2][n % 5], hours: n % 7 !== 0 }, { scene, lang, us, service, place: n % 2 ? 'milano' : 'edinburgh' }, width), why = `${focus} ${look} ${scene} ${service} ${lang} ${width}`;
    clean(r.text, why); assert.ok(r.card._view && r.card._view.n >= 2, why); assert.ok(r.card._view.labels.every((q) => Number.isFinite(q.x) && Number.isFinite(q.y)), why); assert.equal((r.$[look === 'rows' ? 'list' : 'days'].innerHTML.match(/<button/g) || []).length, r.card._view.n, why);
    /* Every day can be chosen */
    for (const d of r.card._view.m.days) { r.card._choose(d.i); clean(words(r.$.over.innerHTML + r.$.fields.innerHTML + r.$.hd.innerHTML), `${why} day ${d.i}`); assert.equal(r.card._view.m.sel.i, d.i); } n++;
  }
  assert.equal(n, 120);
});

test('it opens on the day of the headline, and goes back to it', async () => {
  const r = await draw({ focus: 'rain' }); assert.match(r.text, /Rain on Sunday/); assert.equal(r.card._view.m.sel.i, 2); assert.match(words(r.$.hd.innerHTML), /6\.4 mm Sunday$/); r.card._choose(4); assert.match(words(r.$.hd.innerHTML), /Tuesday$/); const [wait] = [...waits].filter((w) => w.ms === 5 * MIN).slice(-1); wait.f(); assert.equal(r.card._view.m.sel.i, 2);
  assert.equal((await draw()).card._view.m.sel.i, 1, 'tomorrow'); assert.equal((await draw({ focus: 'moon' }, { scene: 'frost' })).card._view.m.sel.i, 0, 'tonight');
});

test('days without hours show their values', async () => {
  for (const focus of L.OPTIONS.focus) { const r = await draw({ focus }, { service: 'days' }); assert.equal(r.card._view.m.hours, null, focus); assert.ok(r.card._view.m.cells.length >= 3, focus); assert.ok(!r.$.fields.hidden, focus); }
  const far = await draw({ days: 7 }, { service: 'short' }); assert.ok(far.card._view.m.hours); far.card._choose(5); assert.equal(far.card._view.m.hours, null); assert.equal(far.card._view.m.cells.length, 6);
});

test('no service, a silent one, or one that is still thinking', async () => {
  const none = new Card(), { hass, at } = home(); none._width = 400; none.previewNow = at; none.setConfig({}); none.hass = hass; assert.match(none._$.msg.innerHTML, /Choose your weather service/); assert.ok(none._$.scene.hidden);
  assert.match((await draw({}, { change: (h) => { h.connection.subscribeMessage = () => new Promise(() => {}); } })).text, /Waiting for the forecast/); assert.match((await draw({}, { change: (h) => { h.connection.subscribeMessage = async (f) => { f({ forecast: [] }); return () => {}; }; } })).text, /No forecast from this service/); assert.match((await draw({ weather_entity: 'weather.gone' })).text, /No forecast from this service/);
});

test('names and texts can not bring their own code', async () => {
  const evil = '<img src=x onerror=alert(1)>', r = await draw({ name: evil, texts: Object.fromEntries(Object.keys(L.TEXTS.en).map((k) => [k, `${evil} {v}`])) }, { change: (h) => { h.formatEntityState = () => evil; h.states[D.forecast.ID].attributes.attribution = evil; h.states[D.forecast.ID].attributes.friendly_name = evil; } }); for (const n of Object.values(r.$)) assert.ok(!/<img/.test(n.innerHTML), n.innerHTML.slice(0, 200));
});

test('found by itself: the service with days and hours first', () => {
  const s = (entity_id, supported_features) => [entity_id, { entity_id, state: 'sunny', attributes: { supported_features } }], hass = { states: Object.fromEntries([s('sensor.wind', 3), s('weather.old', 0), s('weather.days', 1), s('weather.both', 3), s('weather.hours', 2)]) };
  same(Card.getStubConfig(hass), { weather_entity: 'weather.both' }); same(Card.getStubConfig({ states: {} }), {}); same(Card.getStubConfig(), {});
  const { getEntitySuggestion: offer } = open(build()).window.customCards.find((c) => c.type === 'mai-ha-forecast-card'); same(offer(hass, 'weather.days'), { config: { type: 'custom:mai-ha-forecast-card', weather_entity: 'weather.days' } }); for (const id of ['weather.old', 'sensor.wind', 'weather.gone']) assert.equal(offer(hass, id), null, id);
});

test('the editor has every option and every text, and saves short YAML', () => {
  const E = new (registry.get('mai-ha-forecast-card-editor'))(), { hass } = home(), start = { type: 'custom:mai-ha-forecast-card', weather_entity: D.forecast.ID }; E.setConfig(start); E.hass = hass; const form = E.child, flat = (l) => l.flatMap((s) => [s, ...(s.schema ? flat(s.schema) : [])]);
  for (const focus of L.OPTIONS.focus) { form.fire('value-changed', { value: { ...form.data, focus, flag: 'it' } }); const all = flat(form.schema); for (const k of ['weather_entity', ...Object.keys(L.DEFAULTS)]) assert.ok(all.some((s) => s.name === k), k); for (const s of all) if (s.name || s.title) { const label = form.computeLabel(s); assert.ok(label && !/^_|undefined/.test(label), `${focus} ${s.name} ${label}`); } }
  form.fire('value-changed', { value: { ...form.data, focus: 'all', flag: 'none' } }); same(E.events.at(-1).detail.config, start); form.fire('value-changed', { value: { ...form.data, focus: 'wind', days: 7, texts: { wind_calm: 'Calm' } } }); same(E.events.at(-1).detail.config, { ...start, focus: 'wind', texts: { wind_calm: 'Calm' } });
  same([...Object.values(L.TEXT_GROUPS).flat(), 'no_sensor', 'next', 'back', 'line_temperature', 'line_water'].sort(), Object.keys(L.TEXTS.en).sort());
  for (const [k, v] of [['focus', 'snow'], ['look', 'shiny'], ['wind_units', 'miles']]) assert.throws(() => new Card().setConfig({ [k]: v }), new RegExp(`${k}: "${v}" is not valid`));
});

/* ---- On the back of the other cards ---- */
const ABOUT = { solar: 'sun', lunar: 'moon', temperature: 'temperature', wind: 'wind', rain: 'rain', lightning: 'lightning', plant: 'plants' }, OTHERS = [...CARDS, ...WEATHER].filter((n) => ABOUT[n]);
async function other(name, config = {}, options = {}) {
  const h = home(options), at = h.at, own = { language: 'en', locale: h.hass.locale, dark: false, config: h.hass.config }, make = { solar: () => D.solar.make({ ...own, at, cloud: 0.2 }), lunar: () => D.lunar.make({ ...own, at, cloud: 0.2 }), rain: () => D.rain.make({ season: 'summer', kind: 'rain', rate: 6, minutes: 40, at }), lightning: () => D.lightning.make({ at, day: at - (at % DAY), hour: options.hour ?? 14.5, minute: 60 }), plant: () => ({ now: at, hass: D.plant.hass([40, 50, 60], { now: at, config: own.config }) }) }, d = make[name] ? make[name]() : station.make({ season: 'summer', day: at - (at % DAY), hour: 14.5 });
  const Other = registry.get(`mai-ha-${name}-card`), hass = { ...d.hass, ...h.hass, states: { ...d.hass.states, ...h.hass.states }, callWS: d.hass.callWS, connection: { ...d.hass.connection, ...h.hass.connection } }, card = new Other(), first = Other.getStubConfig ? Other.getStubConfig(hass) : {};
  card.previewNow = at; card._width = 400; card.setConfig({ ...first, ...config }); card.hass = hass; for (let i = 0; i < 6; i++) await rest(); return { card, hass, first, at, turn: card._turn, line: card._turn.line, root: card.shadowRoot, box: card.shadowRoot.all['ha-card'] };
}
const onIt = (r) => (r.box.nodes || []).includes(r.line);
test('the seven cards have a last line about their own subject', async () => {
  assert.equal(OTHERS.length, 7);
  for (const name of OTHERS) {
    const r = await other(name); assert.equal(r.first.weather_entity, D.forecast.ID, `${name}: a new card finds the service`); assert.equal(r.turn.subject, ABOUT[name]); assert.ok(onIt(r), name); clean(words(r.line.innerHTML), name); assert.match(words(r.line.innerHTML), /^\S.*Next days$/, name); assert.match(r.line['aria-label'], /, Next days$/);
    for (const off of [{ forecast: false }, { weather_entity: undefined }]) assert.ok(!onIt(await other(name, off)), `${name} ${Object.keys(off)}`);
    r.card.setConfig({ ...r.first, forecast: false }); assert.ok(!onIt(r), `${name}: switched off later`); r.card.setConfig(r.first); await rest(); assert.ok(onIt(r), `${name}: and on again`);
  }
});

test('a tap turns the card, another one turns it back', async () => {
  for (const name of OTHERS) {
    const r = await other(name, { forecast_days: 5 }), { turn, root } = r, hung = () => (root.nodes || []).filter((n) => n.className === 'other'); r.line.fire('click'); await rest();
    const back = turn.back, c = back._config; assert.ok(turn.on && hung().length === 1 && back instanceof Card, name); same([c.focus, c.weather_entity, c.days], [ABOUT[name], D.forecast.ID, 5], name); same(back.place, { lat: r.hass.config.latitude, lon: r.hass.config.longitude, tz: r.hass.config.time_zone }, name);
    back._sized(400, 420); await rest(); await rest(); clean(words(back._$.hd.innerHTML + back._$.over.innerHTML + back.last.innerHTML), name); assert.match(words(back.last.innerHTML), /^Made-up weather Back to now$/, name); assert.equal(back._view.h, 420 - Forecast.LINE, `${name}: as high as the front`);
    if ('_seen' in r.card) assert.equal(r.card._seen, false, `${name}: the front rests`);
    back.last.fire('click'); assert.ok(!turn.on && hung().length === 0, name); assert.equal([...waits].filter((w) => w.ms === 3 * MIN).length, 0, `${name}: nothing left to wait for`);
  }
});

test('it turns back by itself, with Escape, and when it has to go', async () => {
  const r = await other('rain'), { turn } = r, wait = () => [...waits].filter((w) => w.ms === 3 * MIN); r.line.fire('click'); assert.equal(wait().length, 1); const first = wait()[0]; turn.other.fire('pointerdown'); assert.notEqual(wait()[0], first, 'a touch starts it again'); wait()[0].f(); assert.ok(!turn.on);
  r.line.fire('keydown', null, { key: 'Enter' }); assert.ok(turn.on); turn.other.fire('keydown', null, { key: 'Escape' }); assert.ok(!turn.on); r.line.fire('click'); r.card.setConfig({ ...r.first, forecast: false }); assert.ok(!turn.on && !onIt(r)); r.card.setConfig(r.first); await rest(); r.line.fire('click'); r.card.disconnectedCallback(); assert.ok(!turn.on); assert.equal(wait().length, 0);
  /* A very low card grows for as long as it is turned */
  const low = await other('lightning'); low.card.offsetHeight = 96; low.line.fire('click'); assert.equal(low.card.style.minHeight, '330px'); low.turn.back.last.fire('click'); assert.equal(low.card.style.minHeight, '');
});

test('the back has the look, the language and the units of its front', async () => {
  const back = async (name, config) => { const r = await other(name, config); r.line.fire('click'); const c = r.turn.back._config; r.turn.turn(false, true); return c; };
  assert.equal((await back('wind', { look: 'plain' })).look, 'plain'); assert.equal((await back('wind', {})).look, 'landscape'); assert.equal((await back('wind', { units: 'kn' })).wind_units, 'kn'); assert.equal((await back('temperature', { units: 'F' })).units, 'F'); assert.equal((await back('rain', { units: 'in' })).rain_units, 'in'); assert.equal((await back('lightning', { units: 'mi' })).wind_units, 'mph'); assert.equal((await back('lightning', { look: 'line' })).look, 'plain'); assert.equal((await back('plant', { look: 'plain' })).look, 'plain'); assert.equal((await back('solar', { horizon_style: 'plain' })).look, 'plain'); assert.equal((await back('lunar', { language: 'it' })).language, 'it'); assert.equal((await back('rain', { motion: 'still' })).motion, 'still');
  const named = await back('rain', { name: 'Garden' }), quiet = await back('rain', { name: '' }); same([named.name, named.show_header, quiet.show_header], ['Garden', true, false]);
});

test('the rest of today goes on in dots on the temperature card', async () => {
  const at = async (config) => { const r = await other('temperature', config); return r.card._view.m.ahead; }, on = await at({}); assert.ok(on && on.some((v) => v !== null && Number.isFinite(v))); const off = await at({ forecast: false }); assert.ok(!off || off.every((v) => v === null));
});

test('every card has the forecast in its settings', async () => {
  for (const name of OTHERS) for (const lang of ['en', 'it']) {
    const Editor = registry.get(`mai-ha-${name}-card-editor`), e = new Editor(), { hass, first } = await other(name); e.setConfig({ type: `custom:mai-ha-${name}-card`, ...first }); e.hass = { ...hass, language: lang }; const all = JSON.stringify([e.child, ...Object.values(e)].filter((v) => v && v.schema).map((v) => v.schema)); for (const k of ['weather_entity', 'forecast', 'forecast_days']) assert.ok(all.includes(`"name":"${k}"`), `${name} ${lang} ${k}`);
  }
});

/* ---- The current weather at the top ---- */
test('the current temperature stands at the top, in big', async () => {
  const head = (r) => words(r.$.hd.innerHTML), now = (change) => (hass) => change(Object.values(hass.states).find((s) => /^weather/.test(s.entity_id)));
  const r = await draw({}, { change: now((s) => { s.attributes.temperature = 17.6; s.state = 'rainy'; }) }); assert.match(head(r), /^Edinburgh 14:30 18° Rainy 22° \/ 12° Rain on Sunday/); r.card._choose(3); assert.match(head(r), / 18° Rainy /, 'the same on every day');
  for (const look of ['rows', 'plain']) assert.match(head(await draw({ look }, { change: now((s) => { s.attributes.temperature = 17.6; }) })), / 18° /, look);
  /* Without a value, the closest hour. Without any, the header stays as it was. */
  assert.match(head(await draw({}, { change: now((s) => { delete s.attributes.temperature; s.state = 'unknown'; }) })), /^Edinburgh 14:30 2[12]° \w/);
  assert.match(head(await draw({}, { service: 'days', change: now((s) => { delete s.attributes.temperature; }) })), /tomorrow$/);
  assert.match(head(await draw({ show_current: false })), /^Edinburgh Rain on Sunday .* 14:30 24° tomorrow$/); for (const focus of ['wind', 'rain', 'plants']) assert.ok(!(await draw({ focus })).card._view.m.head.now, focus);
  const tall = (await draw({})).card._view.h; assert.equal(tall - (await draw({ show_current: false })).card._view.h, 84);
  const night = await draw({}, { scene: 'frost', change: now((s) => { s.state = 'partlycloudy'; }) }); assert.equal(night.card._view.m.head.now.cond, 'partlycloudy-night');
});

/* ---- One card per city ---- */
test('the title comes in three sizes, and the clock can be off', async () => {
  const html = (r) => r.$.hd.innerHTML, head = (r) => words(html(r)), all = { calm_elements: ['none', 'lines', 'paper'], look: ['landscape', 'rows', 'plain'] };
  for (const focus of ['all', 'wind']) for (const calm_elements of all.calm_elements) for (const look of all.look) {
    const at = (o) => draw({ focus, calm_elements, look, name: 'Milano', ...o }), why = [focus, calm_elements, look].join(), small = await at({}), same = await at({ title_size: 'small', show_clock: true });
    assert.equal(html(small), html(same), why); assert.match(head(small), /14:30/, why); assert.ok(!html(small).includes('class="place"'), why);
    for (const [title_size, font, more] of [['medium', 20, 12], ['large', 28, 20]]) {
      const r = await at({ title_size }); assert.ok(html(r).startsWith('<div class="place"') && html(r).includes(`font-size:${font}px`), why); assert.match(head(r), /^Milano 14:30 /, why); assert.equal(head(r).split('Milano').length, 2, why);
      if (calm_elements === 'none') assert.equal(r.card._view.h - small.card._view.h, more, why);
      const quiet = await at({ title_size, show_clock: false }); assert.match(head(quiet), /^Milano /, why); assert.ok(!head(quiet).includes('14:30'), why);
    }
    const quiet = await at({ show_clock: false }); assert.ok(head(quiet).startsWith('Milano') && !head(quiet).includes('14:30'), why); if (calm_elements === 'none') assert.equal(quiet.card._view.h, small.card._view.h, why);
  }
  /* Without a title there is nothing to make bigger */
  const none = await draw({ name: '', title_size: 'large' }), off = await draw({ show_header: false, title_size: 'large' }); for (const r of [none, off]) assert.ok(!html(r).includes('class="place"') && !head(r).includes('14:30'));
  assert.ok(!html(await draw({ name: '<b>x', title_size: 'large' })).includes('<b>x')); await assert.rejects(draw({ title_size: 'huge' }), /title_size/);
});

/* ---- Country flags ---- */
test('a flag stands next to the title in every size and look, and only when somebody chose one', async () => {
  const html = (r) => r.$.hd.innerHTML; assert.ok(!html(await draw({})).includes('flag')); for (const flag of ['none', '', null, false]) assert.ok(!html(await draw({ flag })).includes('flag'), String(flag));
  for (const focus of ['all', 'wind']) for (const title_size of ['small', 'medium', 'large']) for (const calm_elements of ['none', 'lines', 'paper']) for (const look of ['landscape', 'plain']) {
    const at = (o) => draw({ focus, title_size, calm_elements, look, name: 'Milano', ...o }), why = [focus, title_size, calm_elements, look].join(), none = await at({}), r = await at({ flag: 'it' }), after = await at({ flag: 'it', flag_side: 'after' });
    assert.match(html(r), /<span class="flag full rectangle before[^"]*" style="--fh:\d+px;--tone:[^"]+"><img src="data:image\/svg[^"]+" alt="Italy"/, why); assert.equal(html(r).split('<img').length, 2, why); assert.equal(words(html(r)), words(html(none)), why);
    assert.ok(html(r).indexOf('<img') < html(r).indexOf('Milano') && html(after).indexOf('<img') > html(after).indexOf('Milano'), why); if (calm_elements === 'none') assert.equal(r.card._view.h, none.card._view.h, why);
  }
  for (const flag_color of ['full', 'soft', 'card']) for (const flag_shape of ['rectangle', 'round']) assert.ok(html(await draw({ flag: 'jp', flag_color, flag_shape })).includes(`class="flag ${flag_color} ${flag_shape} before`));
  for (const [flag, name, lang] of [['IT', 'Italy', 'en'], ['uk', 'United Kingdom', 'en'], ['gb_sct', 'Scotland', 'en'], ['gb-sct', 'Scozia', 'it'], ['jp', 'Giappone', 'it'], ['no', 'Norway', 'en']]) assert.ok(html(await draw({ flag, language: lang })).includes(`alt="${name}"`), flag);
  for (const flag of ['xy', 'italy', 'toString', '<b>']) await assert.rejects(draw({ flag }), /flag: /); await assert.rejects(draw({ flag: 'it', flag_color: 'gray' }), /flag_color/); assert.ok(!html(await draw({ flag: 'it', name: '' })).includes('flag'));
});

test('the flags: all of ISO 3166-1 and four more, small, harmless, with their license', () => {
  const flags = JSON.parse(read('../src/flags/flags.json')), code = build(), E = registry.get('mai-ha-forecast-card-editor'); assert.equal(Object.keys(flags).length, 253); for (const k of ['xk', 'gb-eng', 'gb-sct', 'gb-wls', 'tw', 'ps', 'eh']) assert.ok(flags[k], k);
  for (const [k, v] of Object.entries(flags)) { assert.match(k, /^[a-z]{2}(-[a-z]{3})?$/); assert.match(v, /^(<svg [^]*<\/svg>|UklGR[\w+/]+=*)$/, k); assert.ok(!/<script|<foreignObject|\son\w+=|href="(?!#)/i.test(v) && v.length < 9000, k); }
  assert.ok(code.includes(read('../src/flags/LICENSE').trim()));
  for (const lang of ['en', 'it']) {
    const e = new E(), names = (config) => { e.setConfig({ type: 'custom:mai-ha-forecast-card', ...config }); e.hass = { states: {}, config: {}, language: lang, locale: {} }; return e._form.schema; }, off = names({}), list = off.find((q) => q.name === 'flag').selector.select.options;
    assert.equal(list.length, 254); assert.equal(list[0].value, 'none'); for (const q of list) assert.ok(q.label && !/^[A-Z]{2}$/.test(q.label), q.value); assert.equal(new Set(list.map((q) => q.label)).size, 254);
    assert.ok(!JSON.stringify(off).includes('flag_color')); const on = JSON.stringify(names({ flag: 'jp' })); for (const k of ['flag_color', 'flag_shape', 'flag_side']) assert.ok(on.includes(`"${k}"`), k);
  }
});
