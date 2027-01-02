import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { single } from '../build.mjs';

// The card is a plain browser script. Give it the few globals it needs, with a canvas that checks its numbers.
const registry = new Map();
const pen = () => new Proxy({ measureText: () => ({ width: 40 }) }, {
  get: (o, k) => (k in o ? o[k] : (...a) => { for (const v of a) if (typeof v === 'number') assert.ok(Number.isFinite(v), `${String(k)}(${a.join(', ')})`); return k.toString().startsWith('create') ? { addColorStop() {} } : undefined; }),
  set: (o, k, v) => { o[k] = v; return true; },
});
const node = (id) => ({ id, style: {}, dataset: {}, classList: { toggle() {} }, hidden: false, innerHTML: '', width: 0, height: 0, getBoundingClientRect: () => ({ left: 0, top: 0, width: 356, height: 400 }), contains: () => true, append(n) { n.parentNode = this; }, remove() {}, setAttribute(k, v) { this[k] = v; }, getContext() { return (this.g = this.g || pen()); }, addEventListener() {}, querySelector() { return { style: {}, clientWidth: 200, scrollWidth: 240, getBoundingClientRect: () => ({ left: 0, top: 0, width: 300, height: 66 }) }; }, offsetHeight: 89 });
class FakeElement {
  attachShadow() { const all = {}; const get = (k) => (all[k] = all[k] || node(k)); this.shadowRoot = { all, set innerHTML(v) {}, getElementById: get, querySelector: get, addEventListener() {}, append() {} }; return this.shadowRoot; }
  get isConnected() { return true; }
  dispatchEvent() {}
  addEventListener() {}
}
const quiet = { info() {}, warn() {} };
const context = {
  HTMLElement: FakeElement, CustomEvent: class {}, window: { devicePixelRatio: 1 }, console: quiet, Intl, Date, Math, Proxy, Promise, setTimeout, clearTimeout,
  document: { createElement: () => node('copy') }, getComputedStyle: () => ({ fontFamily: 'Roboto' }), matchMedia: () => ({ matches: true }), requestAnimationFrame: () => 0, cancelAnimationFrame() {},
  customElements: { get: (k) => registry.get(k), define: (k, v) => registry.set(k, v) },
};
vm.runInNewContext(single('rain'), context);
const Card = registry.get('mai-ha-rain-card'), L = Card.lib, MIN = 6e4, HOUR = 36e5, DAY = 864e5;
const demo = vm.runInNewContext(`${readFileSync(new URL('../dev/demo/rain.js', import.meta.url), 'utf8')};RainDemo`, { Intl, Date, Math });
const near = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) <= e, `${a} is not close to ${b}`);
const now = Date.UTC(2026, 11, 27, 14, 20);

test('units become millimeters', () => {
  near(L.toMm(1, 'in'), 25.4); near(L.toMm(2, 'in/h'), 50.8); near(L.toMm(3, 'mm'), 3); near(L.toMm(1.2, 'cm'), 12); near(L.toMm(48, 'mm/d'), 2);
});

test('intensity steps', () => {
  for (const [v, key] of [[0.1, 'drizzle'], [0.5, 'light'], [1.9, 'light'], [2, 'moderate'], [10, 'heavy'], [30, 'very_heavy'], [60, 'burst'], [200, 'burst']]) assert.equal(L.levelOf(v), key);
  assert.equal(L.force(0), 0); near(L.force(60), 1); assert.equal(L.force(500), 1);
});

test('slots keep the whole amount, whatever their number', () => {
  const steps = [{ t: 0, v: 0 }, { t: 7 * MIN, v: 6 }, { t: 100 * MIN, v: 0 }, { t: 400 * MIN, v: 2.5 }, { t: 431 * MIN, v: 0 }], total = (6 * 93 + 2.5 * 31) / 60;
  for (const n of [1, 7, 24, 37, 39, 96, 179, 500]) near(L.bins(steps, 0, DAY, n).reduce((a, v) => a + (v * DAY) / n / HOUR, 0), total, 1e-6);
  near(L.amount(steps, 0, DAY), total);
  near(L.amount(steps, 30 * MIN, 60 * MIN), 3);
  // Rain that is still falling counts until now
  near(L.amount([{ t: 0, v: 4 }], 0, HOUR), 4);
});

test('a spell of rain keeps short breaks and ends at long ones', () => {
  const at = (m) => now + m * MIN, s = L.spell([{ t: at(-300), v: 3 }, { t: at(-280), v: 0 }, { t: at(-90), v: 1 }, { t: at(-60), v: 0 }, { t: at(-40), v: 5 }, { t: at(-10), v: 0 }], now);
  assert.equal(s.start, at(-90)); assert.equal(s.end, at(-10)); assert.equal(s.peak.v, 5); assert.equal(s.peak.t, at(-40));
  assert.equal(L.spell([{ t: at(-30), v: 0 }], now), null);
});

test('what is going on: raining, just stopped, dry', () => {
  const none = { hours: [], days: [] };
  const wet = L.read({ now, rate: 2.4, on: false, steps: [{ t: now - HOUR, v: 2.4 }], ...none });
  assert.ok(wet.raining && wet.wet === 1 && wet.level === 'moderate');
  assert.ok(L.read({ now, rate: 0, on: true, steps: [], ...none }).raining, 'the on/off sensor is enough');
  const stopped = L.read({ now, rate: 0, on: false, steps: [{ t: now - 3 * HOUR, v: 2 }, { t: now - HOUR, v: 0 }], ...none });
  assert.ok(!stopped.raining); near(stopped.wet, 0.5); near(stopped.since, HOUR);
  const hours = [{ t: now - 100 * HOUR, v: 0 }, { t: now - 99 * HOUR, v: 1.2 }, { t: now - 98 * HOUR, v: 0 }], dry = L.read({ now, rate: 0, on: false, steps: [], hours, days: [] });
  assert.ok(dry.exact); near(dry.since, 98 * HOUR); assert.equal(dry.wet, 0);
  const old = L.read({ now, rate: 0, on: false, steps: [], hours: [], days: [{ t: now - 14 * DAY, v: 3 }, { t: now - 13 * DAY, v: 0 }] });
  assert.ok(!old.exact); near(old.since, 13 * DAY);
  assert.equal(L.read({ now, rate: null, on: false, steps: [], ...none }).last, null);
});

test('the chart follows the rain', () => {
  const m = (o) => ({ raining: false, rate: 0, since: Infinity, last: null, ...o });
  assert.equal(L.pickWindow(m({ raining: true, rate: 40, last: { start: now - 30 * MIN, end: now } }), 'auto'), 3);
  assert.equal(L.pickWindow(m({ raining: true, rate: 40, last: { start: now - 5 * HOUR, end: now } }), 'auto'), 24);
  assert.equal(L.pickWindow(m({ raining: true, rate: 1 }), 'auto'), 24);
  assert.equal(L.pickWindow(m({ since: 3 * DAY }), 'auto'), 192);
  assert.equal(L.pickWindow(m({ since: 12 * DAY }), 'auto'), 720);
  assert.equal(L.pickWindow(m({ since: 12 * DAY }), 12), 12);
});

test('warning bar', () => {
  const c = { alert: true, alert_from: 30, alert_color: 'level' };
  assert.equal(L.rainAlert(c, 29), null); assert.equal(L.rainAlert(c, 30).key, 'very_heavy'); assert.equal(L.rainAlert(c, 64).key, 'burst');
  assert.equal(L.rainAlert({ ...c, alert_from: 5 }, 6).key, 'heavy'); assert.equal(L.rainAlert({ ...c, alert: false }, 90), null); assert.equal(L.rainAlert({ ...c, alert_color: 'red' }, 31).bg, '#cf3a3a');
  assert.equal(L.rainAlert({ ...c, alert_from: 0 }, 0), null, 'no bar without rain');
});

test('finds the Ecowitt sensors, and the gauge that measured more', () => {
  const s = (id, name, state, cls = 'precipitation', unit = 'mm') => [id, { entity_id: id, state: String(state), attributes: { friendly_name: name, device_class: cls, unit_of_measurement: unit } }];
  const set = (p, year) => ['Rain Rate', 'Event Rain', 'Hourly Rain', '24h Rain', 'Daily Rain', 'Weekly Rain', 'Monthly Rain', 'Yearly Rain'].map((n) => { const id = `sensor.gw2000a_${n}${p}`.toLowerCase().replace(/ /g, '_'); return s(id, n + p, n.startsWith('Yearly') ? year : 1, n === 'Rain Rate' ? 'precipitation_intensity' : 'precipitation'); });
  const piezo = L.findSensors({ states: Object.fromEntries([...set(' Piezo', 700), ['binary_sensor.gw2000a_rain_state_piezo', { entity_id: 'binary_sensor.gw2000a_rain_state_piezo', state: 'off', attributes: { friendly_name: 'Rain State Piezo' } }]]) });
  assert.deepEqual({ ...piezo }, { rate_entity: 'sensor.gw2000a_rain_rate_piezo', hourly_entity: 'sensor.gw2000a_hourly_rain_piezo', h24_entity: 'sensor.gw2000a_24h_rain_piezo', daily_entity: 'sensor.gw2000a_daily_rain_piezo', event_entity: 'sensor.gw2000a_event_rain_piezo', weekly_entity: 'sensor.gw2000a_weekly_rain_piezo', monthly_entity: 'sensor.gw2000a_monthly_rain_piezo', yearly_entity: 'sensor.gw2000a_yearly_rain_piezo', state_entity: 'binary_sensor.gw2000a_rain_state_piezo' });
  assert.equal(L.findSensors({ states: Object.fromEntries([...set(' Piezo', 300), ...set('', 700)]) }).daily_entity, 'sensor.gw2000a_daily_rain');
  assert.equal(L.findSensors({ states: Object.fromEntries([...set(' Piezo', 900), ...set('', 700)]) }).daily_entity, 'sensor.gw2000a_daily_rain_piezo');
  assert.deepEqual({ ...L.findSensors({ states: Object.fromEntries([s('sensor.living_room_temperature', 'Temperature', 20, 'temperature', '°C'), s('sensor.train_delay', 'Train delay', 3, undefined, 'min')]) }) }, {});
  assert.deepEqual({ ...L.findSensors({ states: {} }) }, {});
  // Picking a sensor of the other gauge brings that gauge
  const two = { states: Object.fromEntries([...set(' Piezo', 900), ...set('', 700)]) };
  assert.equal(L.suggestion(two, 'sensor.gw2000a_rain_rate').config.daily_entity, 'sensor.gw2000a_daily_rain'); assert.equal(L.suggestion(two, 'sensor.gw2000a_rain_rate_piezo').config.daily_entity, 'sensor.gw2000a_daily_rain_piezo');
  // A forecast from another integration stays out, also when it promises more rain, and so does a battery
  const mixed = { states: Object.fromEntries([['sensor.forecast_rain_today', { entity_id: 'sensor.forecast_rain_today', state: '900', attributes: { friendly_name: 'Rain today', device_class: 'precipitation', unit_of_measurement: 'mm' } }], ['binary_sensor.rain_gauge_battery', { entity_id: 'binary_sensor.rain_gauge_battery', state: 'off', attributes: { friendly_name: 'Rain gauge battery', device_class: 'battery' } }], ...set('', 700)]), entities: { 'sensor.forecast_rain_today': { device_id: 'forecast' } } };
  assert.equal(L.findSensors(mixed).daily_entity, 'sensor.gw2000a_daily_rain'); assert.equal(L.findSensors(mixed).state_entity, undefined);
});

test('days start at midnight in the Home Assistant time zone, also when the clock changes', () => {
  const tz = 'Europe/Rome', hours = (t) => (L.dayStart(t, tz, 1) - L.dayStart(t, tz)) / HOUR;
  assert.equal(hours(Date.UTC(2026, 2, 29, 12)), 23); assert.equal(hours(Date.UTC(2026, 9, 25, 12)), 25); assert.equal(hours(now), 24);
  assert.equal(L.dayStart(Date.UTC(2027, 0, 1, 12), tz, -1), Date.UTC(2026, 11, 30, 23));
});

test('the editor knows every text and every option', () => {
  assert.deepEqual([...Object.values(L.TEXT_GROUPS).flat(), 'no_sensor'].sort(), Object.keys(L.TEXTS.en).sort());
  const schema = (lang, layout) => JSON.stringify(L.editorSchema(L.EDITOR[lang], L.TEXTS[lang], { layout })), names = L.OPTIONS.layout.map((l) => schema('en', l)).join();
  for (const k of [...Object.keys(L.DEFAULTS), ...L.ENTITIES, 'rows', 'name']) assert.ok(names.includes(`"name":"${k}"`), k);
  assert.ok(!names.includes('undefined') && !Object.keys(L.TEXTS).some((lang) => L.OPTIONS.layout.some((l) => schema(lang, l).includes('undefined'))));
  assert.ok(schema('en', 'horizon').includes('"fields"') && !schema('en', 'layers').includes('"fields"') && !schema('en', 'horizon').includes('"rows"'));
});

test('the YAML stays short', () => {
  assert.deepEqual({ ...L.tidy({ ...L.DEFAULTS, rate_entity: 'sensor.a', hourly_entity: '', texts: { rain_light: '' }, rows: ['hour', 'today', 'week', 'month', 'year'] }) }, { rate_entity: 'sensor.a' });
  assert.deepEqual({ ...L.tidy({ ...L.DEFAULTS, layout: 'both', window: '12', rows: ['today'] }) }, { layout: 'both', window: 12, rows: ['today'] });
  // An empty title is a choice, so it stays
  assert.deepEqual({ ...L.tidy({ ...L.DEFAULTS, name: '' }) }, { name: '' });
});

test('wrong options are refused with a clear message', () => {
  const card = new Card();
  assert.throws(() => card.setConfig({ layout: 'circle' }), /layout: "circle" is not valid/);
  assert.throws(() => card.setConfig({ rows: ['century'] }), /rows/);
  assert.throws(() => card.setConfig({ window: 5 }), /window/);
  card.setConfig({ window: '24' });
});

test('waves stay small and calm down', () => {
  const w = new L.Water(); w.fit(354);
  for (let i = 0; i < 400; i++) { if (i % 2) w.hit((i * 37) % 354, 160); w.step(1 / 60); assert.ok(w.h.every((v) => Number.isFinite(v) && Math.abs(v) <= 11)); }
  for (let i = 0; i < 600; i++) w.step(1 / 60);
  assert.ok(w.h.every((v) => Math.abs(v) < 0.05));
});

async function draw(config, options, width = 356) {
  const { hass, now: t } = demo.make(options), card = new Card();
  card.previewNow = t; card._width = width;
  card.setConfig({ ...L.findSensors(hass), ...config });
  card.hass = hass;
  await new Promise((r) => setTimeout(r, 0)); await new Promise((r) => setTimeout(r, 0));
  return { card, $: card.shadowRoot.all, text: Object.values(card.shadowRoot.all).map((n) => n.innerHTML).join(' ') };
}

test('every look draws in every weather, both languages, at any width', async () => {
  const weather = [{ kind: 'dry' }, { kind: 'stopped' }, { kind: 'rain', rate: 0.3 }, { kind: 'rain', rate: 1.8, language: 'it' }, { kind: 'rain', rate: 14, night: true }, { kind: 'rain', rate: 64, season: 'summer', minutes: 48, language: 'it' }, { kind: 'rain', rate: 5, inches: true }];
  for (const layout of L.OPTIONS.layout) for (const rain_style of L.OPTIONS.rain_style) for (const w of weather) for (const reflection of layout === 'horizon' ? [false, true] : [false]) for (const width of [252, 356, 700]) {
    const { card, text } = await draw({ layout, rain_style, reflection }, w, width);
    for (let i = 0; i < 40; i++) card._paint(1 / 30);
    assert.ok(!/undefined|NaN|\{\w+\}|null/.test(text), `${layout} ${rain_style} ${JSON.stringify(w)}: ${text.match(/.{0,40}(undefined|NaN|\{\w+\}|null).{0,20}/)}`);
    assert.ok(card._view.h > 150 && card._view.h < 700);
  }
});

test('the words match the weather', async () => {
  const has = async (config, options, ...words) => { const { text } = await draw(config, options); for (const w of words) assert.ok(text.replace(/\u00a0/g, ' ').includes(w), `"${w}" is missing in: ${text.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')}`); };
  await has({}, { kind: 'rain', rate: 1.8 }, 'Light rain', '1.8 mm/h', 'Last hour', 'Today', 'This week', 'December', '2026');
  await has({ layout: 'both' }, { kind: 'rain', rate: 64, season: 'summer', minutes: 48 }, 'Cloudburst', '64 mm/h, extreme', 'Risk of flooding', '3 hours', 'over the last hour');
  await has({}, { kind: 'dry' }, 'Dry for 6 days', 'Last rain on May 14', 'Last event', 'May');
  await has({ layout: 'horizon' }, { kind: 'stopped' }, 'Rain stopped', 'At 13:5', 'Last 30 days', 'rain on');
  await has({ layout: 'horizon' }, { kind: 'dry', language: 'it' }, 'Asciutto da 6 giorni', 'Ultima pioggia il 14 mag', 'Ultimi 30 giorni', 'Maggio');
  await has({}, { kind: 'rain', rate: 1.8, inches: true }, '0.07 in/h');
  await has({ units: 'mm' }, { kind: 'rain', rate: 1.8, inches: true }, 'mm/h');
  await has({ texts: { rain_light: 'Piove, governo ladro', now_peak: 'max {peak}, {week} this week' } }, { kind: 'rain', rate: 1.8 }, 'Piove, governo ladro', 'max 1.9, 26.9 mm this week');
});

test('a drop tells its exact time, and a day its hours', async () => {
  const at = async (config, options) => { const { card, $ } = await draw(config, options); $.scene._art = { firstElementChild: node('art') }; return card._timelines().map((z) => ({ ...z, said: z.stops.map((s) => z.read(s)) })); }, flat = (r) => JSON.stringify(r.said).replace(/\u00a0/g, ' ');
  const [chart, days] = await at({ layout: 'horizon' }, { kind: 'rain', rate: 1.8 });
  assert.equal(days.stops.length, 30); assert.ok(chart.stops.length > 30);
  for (const q of [...chart.said, ...days.said]) assert.ok(q.title && q.value && !/undefined|NaN|null|\{\w+\}/.test(JSON.stringify(q)), JSON.stringify(q));
  // The last drop is the rain of now; between two showers it was dry; a wet day has its hours and its heaviest one
  assert.match(chart.said.at(-1).value.replace(/\u00a0/g, ' '), /^1\.[89] mm\/h$/); assert.equal(chart.said[0].value, 'No rain'); assert.match(chart.said.find((q) => q.value !== 'No rain').title, /^\d\d:\d\d$/);
  const wet = days.said.find((q) => q.value.startsWith('8.4')); assert.match(wet.title, /Dec/); assert.match(wet.notes[0], /^\d\d:00 \u2013 \d\d:00/); assert.match(wet.notes[1], /^Peak \d\d:00, /);
  // A drop is as long as the time it stands for, and none is hidden: together they hold all the rain of the day
  const sum = chart.said.reduce((s, q) => s + +((q.notes || [])[1] || '').split(', ').pop().replace(/[^\d.]/g, '') * (/, /.test((q.notes || [])[1] || '') ? 1 : 0), 0); near(sum, 17.4, 1.2);
  // Longer charts come from the statistics, in hours and in days
  for (const window of [72, 192]) assert.ok(/mm/.test(flat((await at({ layout: 'horizon', window }, { kind: 'rain' }))[0])), window);
  for (const calm_elements of ['lines', 'paper']) assert.ok(flat((await at({ calm_elements }, { kind: 'rain', rate: 1.8 }))[0]).includes('mm/h'), calm_elements);
  assert.ok(flat((await at({ layout: 'horizon', language: 'it' }, { kind: 'rain', rate: 1.8, inches: true }))[0]).includes('in/h'));
  assert.equal((await at({}, { kind: 'rain' })).length, 0, 'the layers have no timeline');
});

test('an empty title takes its whole line away', async () => {
  const head = async (config) => {
    const { hass, now: t } = demo.make({ kind: 'dry' }), card = new Card();
    card.previewNow = t; card._width = 356; card.setConfig({ ...L.findSensors(hass), ...config }); card.hass = hass;
    await new Promise((r) => setTimeout(r, 0)); await new Promise((r) => setTimeout(r, 0));
    return card.shadowRoot.all.hd.innerHTML;
  };
  for (const config of [{}, { name: 'Roof' }]) { const html = await head(config); assert.ok(html.includes(config.name || 'Edinburgh') && html.includes('10:15') && html.includes('Dry for 6 days')); }
  for (const config of [{ name: '' }, { name: '  ' }, { name: null }, { show_header: false }, { name: 'Roof', show_header: false }]) { const html = await head(config); assert.ok(!/Edinburgh|Roof|10:15/.test(html) && html.includes('Dry for 6 days'), JSON.stringify(config)); }
});

test('hours and dates follow Home Assistant', async () => {
  const words = async (language, locale, config = {}) => {
    const { hass, now: t } = demo.make({ kind: 'stopped' }), card = new Card();
    card.previewNow = t; card._width = 356; card.setConfig({ ...L.findSensors(hass), layout: 'horizon', ...config }); card.hass = { ...hass, language, locale };
    await new Promise((r) => setTimeout(r, 0)); await new Promise((r) => setTimeout(r, 0));
    return `${Object.values(card.shadowRoot.all).map((n) => n.innerHTML).join(' ')} ${card._view.ticks.map((q) => q.text).join(' ')}`.replace(/[\u00a0\u202f]/g, ' ');
  };
  const us = await words('en', { language: 'en', time_format: 'language' }), gb = await words('en-GB', { language: 'en-GB', time_format: 'language' }), it = await words('it', { language: 'it', time_format: 'language' });
  assert.ok(us.includes('At 1:56 PM') && us.includes('6 AM') && us.includes('Dec 5'), us.slice(-300));
  assert.ok(gb.includes('At 13:56') && gb.includes('06:00') && gb.includes('5 Dec'));
  assert.ok(it.includes('Alle 13:56') && it.includes('5 dic'));
  assert.ok((await words('en-GB', { language: 'en-GB', time_format: '12' })).includes('At 1:56'));
  // The card in another language keeps the 24 hours of Home Assistant, and Italian always has them
  assert.ok((await words('en', { language: 'en', time_format: 'language' }, { language: 'it' })).includes('Alle 13:56'));
  assert.ok((await words('it', { language: 'it', time_format: 'language' }, { language: 'en' })).includes('At 13:56'));
});

test('works with the rain rate alone, and with the daily sensor alone', async () => {
  for (const keep of ['rate_entity', 'daily_entity']) for (const layout of L.OPTIONS.layout) for (const kind of ['rain', 'stopped', 'dry']) {
    const { hass, now: t } = demo.make({ kind }), all = L.findSensors(hass), card = new Card();
    card.previewNow = t; card._width = 356; card.setConfig({ [keep]: all[keep], layout }); card.hass = hass;
    await new Promise((r) => setTimeout(r, 0)); await new Promise((r) => setTimeout(r, 0));
    for (let i = 0; i < 10; i++) card._paint(1 / 30);
    assert.ok(!/undefined|NaN/.test(Object.values(card.shadowRoot.all).map((n) => n.innerHTML).join(' ')), `${keep} ${layout} ${kind}`);
  }
  const { text } = await draw({ rate_entity: '', daily_entity: '' }, {}); assert.ok(text.includes('Choose the rain rate'));
});

test('no history, or sensors that are not available, do not break the card', async () => {
  const { hass, now: t } = demo.make({ kind: 'rain' });
  for (const broken of [{ ...hass, callWS: async () => { throw new Error('no recorder'); } }, { ...hass, callWS: undefined }, { ...hass, callWS: async () => ({}) }, { ...hass, states: Object.fromEntries(Object.entries(hass.states).map(([k, s]) => [k, { ...s, state: 'unavailable' }])) }]) {
    for (const layout of L.OPTIONS.layout) {
      const card = new Card(); card.previewNow = t; card._width = 356; card.setConfig({ ...L.findSensors(hass), layout }); card.hass = broken;
      await new Promise((r) => setTimeout(r, 0)); card._paint(1 / 30);
      assert.ok(!/undefined|NaN/.test(Object.values(card.shadowRoot.all).map((n) => n.innerHTML).join(' ')));
    }
  }
});

test('suggested in the card picker for rain sensors only', () => {
  const { hass } = demo.make({});
  assert.equal(L.suggestion(hass, 'sensor.station_daily_rain_piezo').config.type, 'custom:mai-ha-rain-card');
  assert.equal(L.suggestion(hass, 'sun.sun'), null); assert.equal(L.suggestion(hass, 'sensor.nothing'), null);
});
