import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

// The card is a plain browser script. Give it the few globals it needs, with a canvas that checks its numbers and colors.
const registry = new Map();
const checked = (k, a) => { for (const v of a) if (typeof v === 'number') assert.ok(Number.isFinite(v), `${String(k)}(${a.join(', ')})`); };
const color = (v) => { if (typeof v === 'string') assert.ok(/^(#[0-9a-f]{6}|rgba\((\d+,\s*){3}[\d.]+\))$/i.test(v), `color ${v}`); };
const gradient = () => ({ addColorStop(k, c) { assert.ok(k >= 0 && k <= 1, `stop ${k}`); color(c); } });
const pen = () => new Proxy({}, {
  get: (o, k) => (k in o ? o[k] : (...a) => { checked(k, a); return String(k).startsWith('create') ? gradient() : undefined; }),
  set: (o, k, v) => { if (k === 'fillStyle' || k === 'strokeStyle') color(v); if (k === 'globalAlpha') assert.ok(v >= 0 && v <= 1, `alpha ${v}`); o[k] = v; return true; },
});
class Path2D { constructor() { return new Proxy({}, { get: (o, k) => (...a) => checked(k, a) }); } }
const node = (id) => ({ id, style: { setProperty(k, v) { this[k] = v; } }, dataset: {}, hidden: false, innerHTML: '', width: 0, height: 0, setAttribute(k, v) { this[k] = v; }, getContext() { return (this.g = this.g || pen()); }, addEventListener() {}, querySelector() { return { style: {}, clientWidth: 200, scrollWidth: 240 }; }, offsetHeight: 89 });
class FakeElement {
  constructor() { this.style = {}; this.hidden = false; this.events = []; }
  attachShadow() { const all = {}; const get = (k) => (all[k] = all[k] || node(k)); this.shadowRoot = { all, set innerHTML(v) {}, getElementById: get, querySelector: get, addEventListener() {} }; return this.shadowRoot; }
  get isConnected() { return true; }
  toggleAttribute(k, on) { this[k] = on; }
  dispatchEvent(e) { this.events.push(e); }
}
const context = {
  HTMLElement: FakeElement, CustomEvent: class { constructor(type, o) { this.type = type; Object.assign(this, o); } }, Path2D, window: { devicePixelRatio: 1 }, console: { info() {}, warn() {} }, Intl, Date, Math, Proxy, Promise, setTimeout, clearTimeout,
  document: { createElement: () => node('copy') }, getComputedStyle: () => ({ backgroundColor: '#ffffff', color: '#212121' }), matchMedia: () => ({ matches: false }), requestAnimationFrame: () => 0, cancelAnimationFrame() {},
  customElements: { get: (k) => registry.get(k), define: (k, v) => registry.set(k, v) },
};
vm.runInNewContext(readFileSync(new URL('../src/cards/mai-ha-lightning-card.js', import.meta.url), 'utf8'), context);
const Card = registry.get('mai-ha-lightning-card'), L = Card.lib, MIN = 6e4, HOUR = 36e5, DAY = 864e5;
const demo = vm.runInNewContext(`${readFileSync(new URL('../dev/demo/lightning.js', import.meta.url), 'utf8')};LightningDemo`, { Intl, Date, Math });
const near = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) <= e, `${a} is not close to ${b}`), rest = () => new Promise((r) => setTimeout(r, 0));
const now = Date.UTC(2026, 7, 3, 18, 40), same = (a, b) => assert.deepEqual(JSON.parse(JSON.stringify(a)), b);
/* [minutes ago, km, strikes] */
const list = (...l) => l.map(([ago, km, n = 1]) => ({ t: now - ago * MIN, km, n })).sort((a, b) => a.t - b.t);

async function draw(config = {}, options = {}, width = 400) {
  const { hass, now: t } = demo.make(options), card = new Card();
  card.previewNow = t; card._width = width;
  card.setConfig({ ...L.findSensors(hass), ...config });
  card.hass = hass;
  for (let i = 0; i < 8; i++) await rest();
  const $ = card.shadowRoot.all;
  return { card, $, hass, text: Object.values($).filter((n) => !n.hidden).map((n) => n.innerHTML).join(' ').replace(/[\u00a0\u202f]/g, ' ') };
}
const step = (card, seconds) => { for (let i = 0; i < seconds * 30; i++) card._paint(1 / 30); };

test('the counter becomes strikes, also after midnight and after a break', () => {
  const at = (m, v) => ({ t: m * MIN, v }), distance = [at(0, 30), at(10, 12), { t: 20 * MIN + 40, v: 8 }];
  same(L.toStrikes([at(0, 5), at(10, 6), at(20, 9), at(30, null), at(40, 9), at(50, 0), at(60, 2)], distance), [{ t: 10 * MIN, n: 1, km: 12 }, { t: 20 * MIN, n: 3, km: 8 }, { t: 60 * MIN, n: 2, km: 8 }]);
  assert.equal(L.rise(null, 40), 0, 'the first reading is not a strike'); assert.equal(L.rise(12, 0), 0); assert.equal(L.rise(12, 3), 3, 'it started again at midnight'); assert.equal(L.rise(100, 99), 0, 'a small dip is not a new start');
  near(L.toKm(10, 'mi'), 16.09344); near(L.toKm(800, 'm'), 0.8); near(L.toKm(7, 'km'), 7);
});

test('coming closer, moving away, or nothing to say', () => {
  const come = L.drift(list([30, 35], [24, 31], [18, 27], [12, 23], [6, 19], [0, 15]), now);
  assert.equal(come.trend, 1); near(come.speed, 40, 1); near((come.arrival - now) / MIN, 22.5, 1);
  assert.equal(L.drift(list([30, 10], [22, 14], [15, 18], [7, 22], [0, 26]), now).trend, -1);
  for (const none of [[], list([5, 20], [0, 10]), list([5, 20], [3, 14], [0, 10]), list([30, 20], [22, 31], [15, 14], [7, 27], [0, 22]), list([30, 20], [20, 20], [10, 20], [0, 20])]) same(L.drift(none, now), { trend: 0, speed: null, arrival: null });
  // Already here: no arrival time
  assert.equal(L.drift(list([30, 25], [24, 21], [18, 17], [12, 13], [6, 9], [0, 5]), now).arrival, null);
});

test('titles follow the last strike', () => {
  const title = (...s) => L.titleOf(L.read({ now, strikes: list(...s) }));
  assert.equal(title([2, 10]), 'storm_close'); assert.equal(title([2, 24]), 'storm_area'); assert.equal(title([29, 24]), 'storm_area'); assert.equal(title([31, 5]), 'storm_over'); assert.equal(title([181, 5]), 'quiet'); assert.equal(title(), 'quiet');
  assert.equal(title([30, 35], [20, 30], [10, 25], [1, 20]), 'storm_coming'); assert.equal(title([30, 11], [20, 17], [10, 24], [1, 31]), 'storm_leaving');
  const m = L.read({ now, strikes: list([200, 3, 5], [80, 30], [40, 12, 2], [20, 8, 3], [1, 17]), midnight: now - 100 * MIN });
  assert.equal(m.last30, 4); assert.equal(m.today, 7); assert.equal(m.closest, 8); assert.equal(m.storm.n, 7, 'the storm of three hours ago is another one'); near(m.wait, 10);
});

test('the last strike is known without a history too', () => {
  const byTime = L.read({ now, strikes: [], time: now - 26 * HOUR }); assert.ok(byTime.exact); near(byTime.since, 26 * 60);
  const byDay = L.read({ now, strikes: [], days: [{ t: now - 90 * DAY, n: 4 }, { t: now - 10 * DAY, n: 2 }, { t: now - DAY, n: 0 }] }); assert.ok(!byDay.exact && !byDay.active && !byDay.over); near(byDay.since / 1440, 9.5);
  assert.equal(L.read({ now, strikes: [] }).last, null);
});

test('bar on top: red for 30 minutes after a close strike, green only when nothing is near', () => {
  const key = (from, ...s) => (L.stormBar({ alert: true, alert_from: from }, L.read({ now, strikes: list(...s) })) || {}).key;
  assert.equal(key('any', [1, 34]), 'far'); assert.equal(key('any', [1, 20]), 'near'); assert.equal(key('any', [1, 10]), 'close'); assert.equal(key('any', [29, 6], [1, 34]), 'close');
  assert.equal(key('any', [31, 6], [1, 14]), 'near', 'not clear while it strikes within 20 km'); assert.equal(key('any', [31, 6], [1, 34]), 'clear'); assert.equal(key('any', [31, 6]), 'clear'); assert.equal(key('any', [61, 6]), undefined);
  assert.equal(key('any', [30, 11], [20, 13], [10, 16], [1, 19]), 'far', 'it is leaving');
  assert.equal(key('near', [1, 34]), undefined); assert.equal(key('near', [1, 14]), 'near'); assert.equal(key('close', [1, 14]), undefined); assert.equal(key('close', [1, 5]), 'close');
  assert.equal(L.stormBar({ alert: false }, L.read({ now, strikes: list([1, 5]) })), null);
});

test('thunder', () => { assert.equal(L.thunder(1), 3); assert.equal(L.thunder(8), 23); assert.equal(L.thunder(17), null); assert.equal(L.thunder(null), null); });

test('the closest strike of a day is not the value left from the storm before', () => {
  const hours = (...l) => l.map(([n, min, max], i) => ({ t: i * HOUR, n, min, max }));
  assert.equal(L.closestOf(hours([0, 5, 5], [3, 5, 34], [0, 27, 27])), 27, '5 km was the old storm, the last strike was at 27');
  assert.equal(L.closestOf(hours([0, 5, 5], [3, 5, 34], [2, 17, 34], [0, 24, 24])), 17);
  assert.equal(L.closestOf(hours([0, 20, 20], [3, 8, 34], [0, 27, 27])), 8);
  assert.equal(L.closestOf(hours([0, 8, 8], [1, 8, 8], [0, 8, 8])), 8, 'struck at the same distance');
  assert.equal(L.closestOf(hours([0, null, null], [2, 12, 14])), 12); assert.equal(L.closestOf(hours([0, 5, 5])), null); assert.equal(L.closestOf([]), null);
});

test('finds the Ecowitt sensors, one station at a time', () => {
  const s = (id, name, attributes, state = '3') => [id, { entity_id: id, state, attributes: { friendly_name: name, ...attributes } }];
  const station = (p, more = {}) => [s(`sensor.${p}_lightning_strike_distance`, `${p} Lightning strike distance`, { device_class: 'distance', unit_of_measurement: 'km' }), s(`sensor.${p}_lightning_strikes`, `${p} Lightning strikes`, { unit_of_measurement: 'strikes', state_class: 'total_increasing', ...more }), s(`sensor.${p}_last_lightning_strike`, `${p} Last Lightning strike`, { device_class: 'timestamp' })];
  const noise = [s('sensor.gw2000a_wh57_battery', 'GW2000A WH57 Battery', { device_class: 'battery', unit_of_measurement: '%' }), s('sensor.train_distance', 'Train distance', { device_class: 'distance' }), s('sensor.rain', 'Rain', {})];
  same(L.findSensors({ states: Object.fromEntries([...noise, ...station('gw2000a')]) }), { strikes_entity: 'sensor.gw2000a_lightning_strikes', distance_entity: 'sensor.gw2000a_lightning_strike_distance', time_entity: 'sensor.gw2000a_last_lightning_strike' });
  // Another integration that also counts lightning comes second, unless you pick one of its sensors
  const both = { states: Object.fromEntries([s('sensor.blitzortung_lightning_counter', 'Blitzortung Lightning counter', { unit_of_measurement: '↯' }), s('sensor.blitzortung_lightning_distance', 'Blitzortung Lightning distance', { unit_of_measurement: 'km', device_class: 'distance' }), s('sensor.blitzortung_lightning_azimuth', 'Blitzortung Lightning azimuth', { unit_of_measurement: '°' }), ...station('gw2000a')]) };
  assert.equal(L.findSensors(both).strikes_entity, 'sensor.gw2000a_lightning_strikes');
  same(L.suggestion(both, 'sensor.blitzortung_lightning_distance').config, { type: 'custom:mai-ha-lightning-card', strikes_entity: 'sensor.blitzortung_lightning_counter', distance_entity: 'sensor.blitzortung_lightning_distance' });
  assert.equal(L.suggestion(both, 'sensor.nothing'), null); assert.equal(L.suggestion({ states: Object.fromEntries(noise) }, 'sensor.rain'), null); same(L.findSensors({ states: {} }), {}); same(L.findSensors(undefined), {});
});

test('the sun is where it should be', () => {
  near(L.sunHeight(Date.UTC(2026, 5, 21, 11, 25), 45.4642, 9.19), 67.97, 0.5); near(L.sunHeight(Date.UTC(2026, 11, 27, 12, 14), 55.9533, -3.1883), 10.75, 0.5);
  near(L.sunHeight(Date.UTC(2026, 7, 3, 18, 48), 45.4642, 9.19), -0.8, 0.6, 'sunset in Milano on August 3 is at 20:48');
  assert.equal(L.lightOf(60), -60); assert.equal(L.lightOf(0), 70); assert.equal(L.lightOf(-30), 110);
});

test('no more than three flashes in a second', () => {
  /* A flash: the light goes up and down again by more than a tenth */
  const peaks = (light) => { const out = []; let low = 0, high = 0, up = false; for (let t = 0; t < 6; t += 1 / 120) { const a = light(t); if (up) { high = Math.max(high, a); if (a < high - 0.1) { out.push(t); up = false; low = a; } } else { low = Math.min(low, a); if (a > low + 0.1) { up = true; high = a; } } } return out; };
  for (const f of [L.flicker, L.softly, L.afterglow]) { const l = peaks((t) => Math.max(...[0, 0.85, 1.7].map((b) => f(t - b)))); assert.ok(l.length >= 3 && l.every((t, i) => !(l[i + 3] - t < 1)), l.join(', ')); }
});

test('both languages have the same texts, and the editor knows every option', () => {
  const keys = Object.keys(L.TEXTS.en);
  assert.deepEqual(Object.keys(L.TEXTS.it), keys); assert.deepEqual(Object.keys(L.EDITOR.it), Object.keys(L.EDITOR.en));
  assert.deepEqual([...Object.values(L.TEXT_GROUPS).flat(), 'no_sensor'].sort(), [...keys].sort());
  for (const k of keys) assert.deepEqual((L.TEXTS.it[k].match(/\{\w+\}/g) || []).sort(), (L.TEXTS.en[k].match(/\{\w+\}/g) || []).sort(), k);
  for (const lang of ['en', 'it']) { const s = JSON.stringify(L.editorSchema(L.EDITOR[lang], L.TEXTS[lang], true)); for (const k of [...Object.keys(L.DEFAULTS), ...L.ENTITIES, 'name']) assert.ok(s.includes(`"name":"${k}"`), k); assert.ok(!s.includes('undefined') && !/"label":"(field_)?"/.test(s) && !s.includes('{period}'), lang); assert.equal((s.match(/"label"/g) || []).length, Object.values(L.OPTIONS).flat().length + 2 * L.FIELDS.length, lang); }
});

test('the YAML stays short', () => {
  same(L.tidy({ ...L.DEFAULTS, strikes_entity: 'sensor.a', distance_entity: 'sensor.b', time_entity: '', texts: { quiet: '' } }), { strikes_entity: 'sensor.a', distance_entity: 'sensor.b' });
  same(L.tidy({ ...L.DEFAULTS, look: 'flat', alert: true, fields: ['today'], texts: { quiet: 'Zzz' } }), { look: 'flat', fields: ['today'], alert: true, texts: { quiet: 'Zzz' } });
  // An empty title is a choice, so it stays
  same(L.tidy({ ...L.DEFAULTS, name: '' }), { name: '' }); same(L.tidy({ ...L.DEFAULTS, name: null }), {});
});

test('wrong options are refused with a clear message', () => {
  const card = new Card();
  assert.throws(() => card.setConfig({ look: 'shiny' }), /look: "shiny" is not valid\. Use one of: soft, flat, line, stripes/); assert.throws(() => card.setConfig({ fields: ['wind'] }), /fields/); assert.throws(() => card.setConfig(), /Invalid/);
  card.setConfig({ look: '', fields: [] });
});

test('every look draws every moment, at any width', async () => {
  const moments = [{ quiet: true }, { minute: 7 }, { minute: 47, hour: 14, miles: true }, { minute: 66, more: 5 }, { minute: 75, pass: 0, hour: 23.5 }, { minute: 100, language: 'it' }, { minute: 140, hour: 3 }, { minute: 240 }];
  for (const look of L.OPTIONS.look) for (const layout of L.OPTIONS.layout) for (const o of moments) for (const width of [250, 400, 900]) {
    const { card, $, text } = await draw({ look, layout, alert: true, fields: [...L.FIELDS], quiet_fields: [...L.FIELDS] }, o, width), where = `${look} ${layout} ${JSON.stringify(o)}`;
    step(card, 0.3);
    assert.ok(!/undefined|NaN|\{\w+\}|null|Invalid/.test(text), `${where}: ${text.match(/.{0,40}(undefined|NaN|\{\w+\}|null|Invalid).{0,20}/)}`);
    assert.equal($.scene.hidden, layout === 'bolts'); assert.equal($.chart.hidden, layout === 'horizon'); assert.equal($.cap.hidden, layout !== 'both');
  }
});

test('the words match the storm', async () => {
  const has = async (config, options, ...words) => { const { text } = await draw(config, options); const plain = text.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '); for (const w of words) assert.ok(plain.includes(w), `"${w}" is missing in: ${plain}`); return plain; };
  await has({ alert: true }, { minute: 66 }, 'Storm very close', 'Thunder 15 s later', '5 km', 'just now', '13 strikes', 'Strikes today 31', 'Closest today 5 km', 'Last hour and a half', 'Toward you, 30 km/h', 'Stay inside', 'Clear in 30 min');
  await has({ alert: true }, { minute: 47 }, 'Storm coming closer', '14 km', '2 min ago', 'Get ready to go inside', 'Here around 20:50');
  await has({}, { minute: 100, language: 'it' }, 'Il temporale si allontana', 'Tuono troppo lontano', '24 km', '6 min fa', 'Si allontana, 40 km/h');
  await has({}, { minute: 140 }, 'Storm over', 'Last strike at 21:24', '32 strikes', 'in this storm', 'Last 3 hours');
  await has({}, { quiet: true }, 'No lightning', 'Last storm October 4', '84 days', 'without storms', '834 strikes', 'Jul 9', 'Closest 1 km', 'Last 12 months', 'Storm days: 29');
  await has({ language: 'it' }, { quiet: true }, 'Nessun fulmine', 'Ultimo temporale il 4 ottobre', '84 giorni', 'senza temporali', '9 lug');
  await has({}, { minute: 47, miles: true }, '9 mi', '25 mph', '12 mi'); await has({ units: 'km' }, { minute: 47, miles: true }, '14 km', 'km/h');
  await has({ fields: ['today', 'thunder', 'speed', 'arrival', 'last'] }, { minute: 45.9 }, '7 strikes in 30 minutes', 'Thunder 41 s', 'Speed 40 km/h', 'Here around 20:50', 'Last strike 20:24');
  await has({ texts: { storm_close: 'Tutti dentro', now_just: '{distance}, {last30} e {today} oggi' } }, { minute: 66 }, 'Tutti dentro', '5 km, 13 strikes e 31 oggi');
});

test('an empty title takes its whole line away', async () => {
  const head = async (config) => (await draw(config, { minute: 66 })).$.hd.innerHTML;
  for (const config of [{}, { name: 'Roof' }]) { const html = await head(config); assert.ok(html.includes(config.name || 'Milano') && html.includes('20:46') && html.includes('Storm very close')); }
  for (const config of [{ name: '' }, { name: '  ' }, { name: null }, { show_header: false }, { name: 'Roof', show_header: false }]) { const html = await head(config); assert.ok(!/Milano|Roof|20:46/.test(html) && html.includes('Storm very close'), JSON.stringify(config)); }
});

test('nothing is said before the history has answered', async () => {
  const { hass, now: t } = demo.make({ minute: 66, time: false }), card = new Card(); let answer;
  card.previewNow = t; card._width = 400; card.setConfig(L.findSensors(hass)); card.hass = { ...hass, callWS: (q) => (q.type.startsWith('history') ? new Promise((r) => (answer = () => r(hass.callWS(q)))) : hass.callWS(q)) };
  const { body, hd } = card.shadowRoot.all; assert.equal(body.style.opacity, 0); answer(); for (let i = 0; i < 6; i++) await rest(); assert.equal(body.style.opacity, 1); assert.ok(hd.innerHTML.includes('Storm very close'));
});

test('hours and dates follow Home Assistant', async () => {
  const words = async (language, locale, config = {}) => { const { hass, now: t } = demo.make({ minute: 140 }), card = new Card(); card.previewNow = t; card._width = 400; card.setConfig({ ...L.findSensors(hass), ...config }); card.hass = { ...hass, language, locale }; for (let i = 0; i < 8; i++) await rest(); return Object.values(card.shadowRoot.all).map((n) => n.innerHTML).join(' ').replace(/[\u00a0\u202f]/g, ' '); };
  const us = await words('en', { language: 'en', time_format: 'language' }); assert.ok(us.includes('Last strike at 9:24 PM') && us.includes('>8 PM<'), us);
  const gb = await words('en-GB', { language: 'en-GB', time_format: 'language' }); assert.ok(gb.includes('Last strike at 21:24') && gb.includes('>20:00<'));
  assert.ok((await words('en-GB', { language: 'en-GB', time_format: '12' })).includes('at 9:24')); assert.ok((await words('en', { language: 'en', time_format: 'language' }, { language: 'it' })).includes('alle 21:24'));
});

test('strikes that arrive live flash once and stay', async () => {
  const { card } = await draw({}, { minute: 63.6 }), before = card._view.marks.length, held = card._view.newest.id;
  step(card, 1); assert.ok(!card._air.marks.get(held).born.length, 'the history does not flash');
  /* Home Assistant sends the counter first and the distance right after it */
  const later = demo.make({ minute: 64.8 }), D = 'sensor.station_lightning_strike_distance'; card.previewNow = later.now;
  card.hass = { ...later.hass, states: { ...later.hass.states, [D]: card._hass.states[D] } }; card.hass = later.hass;
  const s = card._view.newest; assert.equal(card._view.marks.length, before + 1); assert.equal(s.km, 5); assert.ok(s.fresh);
  card._paint(1 / 60); assert.equal(card._air.struck(s), false); assert.ok(card._air.busy);
  step(card, 0.45); assert.ok(card._air.flashes(s)[0].a > 0.3 && card._air.struck(s)); assert.equal(card._air.marks.get(held).hold < 0.95, true);
  step(card, 6); assert.ok(!card._air.busy, 'it settles'); assert.ok(card._air.hold(s) > 0.9); assert.equal(card._air.hold(card._view.marks.find((q) => q.id === held)), 0);
  /* The history arrives with the same strike: it is not counted twice and does not flash again */
  const count = card._strikes.length; card._key = ''; card._update(); for (let i = 0; i < 8; i++) await rest();
  assert.equal(card._strikes.length, count); step(card, 0.2); assert.ok(!card._air.busy);
});

test('strikes that arrive out of sight do not flash later', async () => {
  const { card } = await draw({}, { minute: 55.5 }), later = demo.make({ minute: 64.8 });
  card._seen = false; card.previewNow = later.now; card.hass = later.hass; card._seen = true;
  assert.ok(!card._view.newest.fresh); step(card, 0.4); assert.ok(card._view.marks.every((s) => !card._air.flashes(s).length));
});

test('a quiet day can be one line, or nothing, but a broken sensor always shows', async () => {
  const row = await draw({ quiet: 'row' }, { quiet: true }); assert.ok(!row.$.row.hidden && row.$.body.hidden && row.text.includes('84 days since the last storm')); assert.ok(!row.card.hidden);
  const gone = await draw({ quiet: 'hidden' }, { quiet: true }); assert.ok(gone.card.hidden); same(gone.card.events.at(-1).detail, { value: false }); assert.equal(gone.card.connectedWhileHidden, true);
  /* The first strike brings it back, and so does editing the dashboard */
  const storm = demo.make({ minute: 7 }); gone.card.previewNow = storm.now; gone.card.forget(); gone.card.hass = storm.hass; for (let i = 0; i < 8; i++) await rest(); assert.ok(!gone.card.hidden && !gone.card.shadowRoot.all.body.hidden);
  const edit = new Card(), q = demo.make({ quiet: true }); edit.preview = true; edit.previewNow = q.now; edit._width = 400; edit.setConfig({ ...L.findSensors(q.hass), quiet: 'hidden' }); edit.hass = q.hass; assert.ok(!edit.hidden);
  const off = { ...q.hass, states: { ...q.hass.states, 'sensor.station_lightning_strikes': { ...q.hass.states['sensor.station_lightning_strikes'], state: 'unavailable' } } }, broken = new Card(); broken.previewNow = q.now; broken._width = 400; broken.setConfig({ ...L.findSensors(q.hass), quiet: 'hidden' }); broken.hass = off;
  assert.ok(!broken.hidden && broken.shadowRoot.all.row.innerHTML.includes('No data'));
});

test('no history, no statistics, or no values do not break the card', async () => {
  const { hass, now: t } = demo.make({ minute: 66 }), all = L.findSensors(hass), dead = (state) => Object.fromEntries(Object.entries(hass.states).map(([k, s]) => [k, { ...s, state }]));
  const day = async (q) => (q.type.startsWith('history') ? hass.callWS(q) : {}), only = async (q) => (q.type.startsWith('history') ? {} : hass.callWS(q));
  for (const broken of [{ ...hass, callWS: async () => { throw new Error('no recorder'); } }, { ...hass, callWS: undefined }, { ...hass, callWS: async () => ({}) }, { ...hass, callWS: day }, { ...hass, callWS: only }, { ...hass, states: dead('unavailable') }, { ...hass, states: dead('unknown') }, { ...hass, config: {} }, { ...hass, states: {} }])
    for (const layout of L.OPTIONS.layout) for (const quiet of L.OPTIONS.quiet) { const card = new Card(); card.previewNow = t; card._width = 400; card.setConfig({ ...all, layout, quiet, alert: true }); card.hass = broken; for (let i = 0; i < 6; i++) await rest(); step(card, 0.1); const html = Object.values(card.shadowRoot.all).map((n) => n.innerHTML).join(' '); assert.ok(!/undefined|NaN|Invalid/.test(html), html.match(/.{0,60}(undefined|NaN|Invalid)/)); }
  /* Without a history the counter still says how many strikes there were today */
  const card = new Card(); card.previewNow = t; card._width = 400; card.setConfig(all); card.hass = { ...hass, callWS: undefined }; assert.ok(card.shadowRoot.all.fields.innerHTML.includes('31'));
  const { text } = await draw({ distance_entity: '' }, {}); assert.ok(text.includes('Choose the strikes sensor'));
});
