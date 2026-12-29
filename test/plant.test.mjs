import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { single } from '../build.mjs';

// The card is a plain browser script. Give it the few globals it needs.
const registry = new Map();
const node = (id) => ({ id, style: { setProperty() {} }, dataset: {}, hidden: false, innerHTML: '', setAttribute(k, v) { this[k] = v; }, addEventListener() {}, offsetHeight: 87, clientWidth: 200, scrollWidth: 240,
  querySelector(s) { return ((this.kids = this.kids || {})[s] = this.kids[s] || node(s)); },
  querySelectorAll(s) { const n = (this.innerHTML.match(new RegExp(`class="${s.slice(1)}"`, 'g')) || []).length; this.lists = this.lists || {}; if (!this.lists[s] || this.lists[s].length !== n) this.lists[s] = Array.from({ length: n }, (_, i) => node(`${s}${i}`)); return this.lists[s]; } });
class FakeElement {
  attachShadow() { const all = {}; const get = (k) => (all[k] = all[k] || node(k)); this.shadowRoot = { all, set innerHTML(v) {}, getElementById: get, querySelector: get, addEventListener() {} }; return this.shadowRoot; }
  get isConnected() { return true; }
  dispatchEvent() {}
}
const context = {
  HTMLElement: FakeElement, CustomEvent: class {}, window: {}, console: { info() {}, warn() {} }, Intl, Date, Math, setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {}, Promise, matchMedia: () => ({ matches: true }), requestAnimationFrame: () => 0, cancelAnimationFrame() {},
  customElements: { get: (k) => registry.get(k), define: (k, v) => registry.set(k, v) },
};
vm.runInNewContext(single('plant'), context);
const Card = registry.get('mai-ha-plant-card'), L = Card.lib;
const demo = vm.runInNewContext(`${readFileSync(new URL('../dev/demo/plant.js', import.meta.url), 'utf8')};PlantDemo`, { Math, Date });
const MIN = 6e4, HOUR = 36e5, DAY = 864e5;
const limits = { dry: 20, happy: 60 }, plain = (v) => JSON.parse(JSON.stringify(v));

function draw(config, values, options = {}, width = 356) {
  const card = new Card(), plants = config.plants.map((p, i) => ({ entity: `sensor.sample_${i + 1}_soil_moisture`, ...p }));
  card._width = width; card.setConfig({ ...config, plants }); card.hass = demo.hass(values, options);
  const $ = card.shadowRoot.all, art = [...card._G.spots, card._G.ground].map((n) => n.innerHTML).join('');
  return { card, $, art, words: ['alert', 'wet', 'hd', 'tags', 'msg'].map((k) => ($[k] && !$[k].hidden ? $[k].innerHTML : '')).join(' ').replace(/<svg.*?<\/svg>/g, '').replace(/<[^>]+>/g, ' ').replace(/&#39;/g, "'").replace(/\s+/g, ' ') };
}

test('five states, from the two limits', () => {
  for (const [v, s] of [[0, 'withered'], [9.9, 'withered'], [10, 'wilting'], [19.9, 'wilting'], [20, 'okay'], [39, 'okay'], [40, 'good'], [59, 'good'], [60, 'thriving'], [100, 'thriving'], [null, 'unknown']]) assert.equal(L.stateOf(v, limits), s, String(v));
  for (const [v, s] of [[5, 'wilting'], [19, 'wilting'], [20, 'okay'], [59, 'okay'], [60, 'thriving']]) assert.equal(L.stateOf(v, limits, '3'), s, String(v));
});

test('more water never makes a plant look worse', () => {
  for (const states of L.OPTIONS.states) for (const lim of [limits, { dry: 0, happy: 1 }, { dry: 8, happy: 30 }, { dry: 99, happy: 100 }]) {
    let old = 0;
    for (let v = 0; v <= 100; v += 0.5) { const h = L.healthOf(v, lim, states); assert.ok(h >= old - 1e-9 && h <= 1, `${states} ${v}`); old = h; }
    assert.equal(old, 1);
  }
});

test('a plant can have its own limits', () => {
  const c = { dry_below: 20, thriving_above: 60, too_wet_above: 90 };
  assert.deepEqual(plain(L.limitsOf(c, {})), { ...limits, wet: 90 });
  assert.deepEqual(plain(L.limitsOf(c, { dry_below: 8, thriving_above: 30 })), { dry: 8, happy: 30, wet: 90 });
  assert.deepEqual(plain(L.limitsOf(c, { dry_below: 70 })), { dry: 70, happy: 71, wet: 90 }, 'never upside down');
  assert.deepEqual(plain(L.limitsOf(c, { dry_below: 0 })), { dry: 0, happy: 60, wet: 90 });
  assert.deepEqual(plain(L.limitsOf(c, { too_wet_above: 45, thriving_above: 50 })), { dry: 20, happy: 50, wet: 50 }, 'too wet is never below thriving');
});

test('every plant draws in every state and every place, without broken numbers', () => {
  assert.equal(Object.keys(L.KINDS).length, 26);
  for (const plant of Object.keys(L.KINDS)) for (const place of Object.keys(L.PLACES)) for (const health of [0, 0.1, 0.27, 0.31, 0.54, 0.8, 1]) for (const seed of [1, 4]) {
    const d = L.drawPlant({ plant, place, health, moisture: health, seed, color: '#4d86d6', pot_color: '#2b4c7e', flip: seed === 4 });
    assert.ok(!/NaN|undefined|Infinity|null/.test(d.svg), `${plant} ${place} ${health}: ${(d.svg.match(/.{0,40}(NaN|undefined|Infinity|null)/) || [])[0]}`);
    assert.ok(d.top < -14 && d.top > -200, `${plant} ${place} ${health}: ${d.top}`);
  }
  // Healthy plants stand taller than dry ones. The hanging ones get longer instead
  for (const plant of Object.keys(L.KINDS)) if (!L.KINDS[plant].trail) assert.ok(L.drawPlant({ plant, health: 1 }).top < L.drawPlant({ plant, health: 0 }).top - 5, plant);
});

test('too wet is a state of its own', () => {
  const lim = { ...limits, wet: 90 };
  for (const states of L.OPTIONS.states) { assert.equal(L.stateOf(90, lim, states), 'thriving'); assert.equal(L.stateOf(91, lim, states), 'soaked'); assert.equal(L.soakOf(90, lim, states), 0); assert.ok(L.soakOf(96, lim, states) === 1); }
  assert.equal(L.stateOf(100, { ...lim, wet: 100 }), 'thriving', '100 turns it off'); assert.ok(L.soakOf(92, lim, 'smooth') > 0 && L.soakOf(92, lim, 'smooth') < 1);
  for (const plant of Object.keys(L.KINDS)) for (const place of Object.keys(L.PLACES)) for (const soak of [0.3, 1]) { const d = L.drawPlant({ plant, place, soak, health: 1, moisture: 1 }), dry = L.drawPlant({ plant, place, health: 1, moisture: 1 }); assert.ok(!/NaN|undefined/.test(d.svg + L.puddle(10, 5, 1, soak, place)), plant); assert.notEqual(d.svg.replace(/mai-pot-\d+/g, ''), dry.svg.replace(/mai-pot-\d+/g, '')); }
  assert.equal(L.puddle(1, 1, 1, 0), '');
});

test('the blue banner, alone or with the other one', () => {
  const plants = [{ name: 'Basil' }, { name: 'Mint' }, { name: 'Rose' }], bar = (v, c = {}, o = {}) => draw({ plants, ...c }, v, o);
  let q = bar([95, 50, 70]); assert.ok(/Too wet: Basil Let it dry/.test(q.words) && /1 plant is too wet Wettest: Basil, 95%/.test(q.words) && q.$.alert.hidden, q.words);
  q = bar([95, 5, 97]); assert.ok(!q.$.alert.hidden && !q.$.wet.hidden && /Needs water: Mint/.test(q.words) && /Too wet: Basil and Rose/.test(q.words) && /1 plant is thirsty/.test(q.words));
  assert.ok(bar([95, 50, 70], { alert_wet: false }).$.wet.hidden); assert.ok(!bar([95, 5, 70], { alert: false }).$.wet.hidden);
  assert.ok(/Stop, Basil has 95%/.test(bar([95, 5, 70], { alert_wet_message: 'Stop, {wettest} has {value}' }).words));
  assert.ok(/Troppa acqua: Basil Lascia asciugare/.test(bar([95, 50, 70], {}, { language: 'it' }).words));
  assert.ok(/3 plants are too wet/.test(bar([95, 95, 95]).words)); assert.ok(/All happy/.test(bar([95, 50, 70], { too_wet_above: 100 }).words));
});

test('finds the last watering in a list of points', () => {
  const at = (h, v) => ({ t: h * HOUR, v }), last = (l, r) => L.lastWatering(l, r), t = (l, r) => (last(l, r) || { t: null }).t;
  assert.equal(last([]), null); assert.equal(last([at(0, 40)]), null);
  // Drying and noise are not watering
  assert.equal(last(Array.from({ length: 300 }, (_, i) => at(i, 80 - i * 0.2 + (i % 2 ? 2 : -2)))), null);
  // One jump, also after a long silence of the sensor
  assert.equal(t([at(0, 40), at(30, 22), at(80, 60), at(90, 58)]), 80 * HOUR);
  // Slow soaking counts from its start, and stays one watering
  assert.equal(t([at(0, 30), at(10, 25), at(10.5, 29), at(11, 34), at(11.5, 41), at(12, 52), at(12.8, 60), at(20, 58)]), 10.5 * HOUR); assert.equal(last([at(10, 25), at(10.5, 29), at(11, 34), at(12, 52)]).to, 52);
  // The last one wins
  assert.equal(t([at(0, 20), at(1, 60), at(50, 25), at(51, 70), at(99, 40)]), 51 * HOUR);
  // A slow rise over a day is the weather, not the can. The limit can be changed.
  assert.equal(last(Array.from({ length: 48 }, (_, i) => at(i, 30 + i * 0.5))), null); assert.equal(t([at(0, 30), at(1, 35)], 8), null); assert.equal(t([at(0, 30), at(1, 35)], 5), HOUR);
});

async function water(config, values, options) {
  const { card } = draw(config, values, options); for (let i = 0; i < 6; i++) await new Promise((r) => setImmediate(r));
  return { card, tags: card.shadowRoot.all.tags.innerHTML.replace(/<svg.*?<\/svg>/g, '').replace(/<[^>]+>/g, ' ').replace(/[\u00a0\u202f]/g, ' ').replace(/\s+/g, ' ') };
}

test('every style shows the right day, in both languages', async () => {
  const plants = [{ name: 'A' }, { name: 'B' }], o = (language) => ({ days: [3, 25], language }), day = (n, lang, opt = { month: 'short', day: 'numeric' }) => new Intl.DateTimeFormat(lang, opt).format(Date.now() - n * DAY - 4 * MIN);
  const show = async (watered, lang = 'en') => (await water({ plants, watered }, [50, 40], o(lang))).tags;
  let s = await show('both'); assert.ok(s.includes(`3 days ago, ${day(3, 'en')}`) && s.includes('25 days ago'), s);
  assert.ok((await show('both', 'it')).includes(`3 giorni fa, ${day(3, 'it')}`)); s = await show('ago'); assert.ok(s.includes('3 days ago') && !s.includes(day(3, 'en')));
  s = await show('date'); assert.ok(s.includes(day(3, 'en')) && !s.includes('ago')); assert.ok((await show('weekday')).includes(day(3, 'en', { weekday: 'short', month: 'short', day: 'numeric' })));
  assert.ok(new RegExp(`${day(3, 'en')}, \\d+:\\d\\d [AP]M`).test(await show('date_time'))); assert.ok(new RegExp(`${day(3, 'it')}, \\d\\d:\\d\\d`).test(await show('date_time', 'it')));
  assert.ok((await show('calendar')).includes(` ${day(3, 'en', { day: 'numeric' })} `)); s = await show('none'); assert.ok(!/ago|date/.test(s), s);
  assert.ok((await water({ plants }, [50, 40], { days: [0, 1] })).tags.includes('Just now')); assert.ok((await water({ plants }, [50, 40], { days: [0, 1], language: 'it' })).tags.includes('Ieri'));
});

test('no history, or a broken one, only means no date', async () => {
  for (const callWS of [undefined, async () => { throw new Error('no recorder'); }, async () => ({}), async () => null]) {
    const { card } = draw({ plants: [{ name: 'A' }] }, [50]); card.forget(); card.hass = { ...demo.hass([50]), callWS, language: 'en' };
    for (let i = 0; i < 6; i++) await new Promise((r) => setImmediate(r));
    assert.ok(card.shadowRoot.all.tags.innerHTML.includes('No date yet'));
  }
});

test('a watering that happens now shows up at once', async () => {
  const { card } = draw({ plants: [{ name: 'A' }] }, [20]), pour = (v) => { const h = demo.hass([v]); delete h.callWS; card.hass = h; };
  pour(23); assert.ok(card.shadowRoot.all.tags.innerHTML.includes('No date yet')); pour(45); assert.ok(card.shadowRoot.all.tags.innerHTML.includes('Just now'));
});

test('the drawing fits the name, in both languages', () => {
  for (const [name, kind] of [['Kitchen basil', 'herb'], ['Basilico', 'herb'], ['Menta', 'herb'], ['Rosmarino', 'herb'], ['Rosa', 'rose'], ['Rose bush', 'rose'], ['Pomodori', 'tomato'], ['Cherry tomatoes', 'tomato'], ['Lavanda', 'lavender'], ['Girasole', 'sunflower'], ['Margherite', 'daisy'], ['Sansevieria', 'snake'], ['Felce', 'fern'], ['Ulivo', 'bonsai'], ['Orchidea', 'orchid'], ['Tulipani', 'tulip'], ['Pianta grassa', 'cactus'], ['Monstera', 'monstera'], ['Ficus', 'leafy'], ['Sensor 3', 'leafy']]) assert.equal(L.guess(name), kind, name);
  for (const [name, short] of [['Basil Soil Moisture', 'Basil'], ['Umidità terreno Rosa', 'Rosa'], ['Soil Moisture 1', '1'], ['Soil Moisture', 'Soil Moisture']]) assert.equal(L.shortName(name), short);
});

test('finds soil sensors, and leaves the others alone', () => {
  const s = (id, a) => ({ entity_id: id, state: '40', attributes: a });
  assert.ok(L.isSoil(s('sensor.gw2000a_soil_moisture_1', { device_class: 'moisture', unit_of_measurement: '%' })));
  assert.ok(L.isSoil(s('sensor.vaso', { friendly_name: 'Umidità terreno', unit_of_measurement: '%', device_class: 'humidity' })));
  for (const q of [s('sensor.bathroom', { device_class: 'humidity', unit_of_measurement: '%' }), s('sensor.soil_battery', { device_class: 'battery', unit_of_measurement: '%' }), s('binary_sensor.leak', { device_class: 'moisture' }), s('sensor.soil_temperature', { device_class: 'temperature', unit_of_measurement: '°C' })]) assert.ok(!L.isSoil(q), q.entity_id);
  const hass = demo.hass([10, 20, 30, 40]);
  assert.equal(Card.getStubConfig(hass).plants.length, 3);
  assert.equal(L.suggestion(hass, 'sensor.sample_2_soil_moisture').config.plants[0].entity, 'sensor.sample_2_soil_moisture'); assert.equal(L.suggestion(hass, 'sun.sun'), null);
});

test('at most five plants, and clear messages for mistakes', () => {
  const set = (c) => () => new Card().setConfig(c);
  assert.throws(set({ plants: Array(6).fill('sensor.a') }), /6 are too many/); assert.throws(set({ plants: 'sensor.a' }), /use a list/);
  assert.throws(set({ plants: [{ entity: 'sensor.a', plant: 'oak' }] }), /plant: "oak" is not valid/); assert.throws(set({ plants: [{ entity: 'sensor.a', place: 'roof' }] }), /place/); assert.throws(set({ look: 'neon', plants: [] }), /look/);
  set({ plants: Array(5).fill('sensor.a'), states: 3 })();
});

test('every card draws in both languages, at any width, with 1 to 5 plants', () => {
  const all = Object.keys(L.KINDS);
  for (const language of ['en', 'it']) for (const width of [200, 356, 700]) for (let n = 1; n <= 5; n++) for (const percent of L.OPTIONS.percent) for (const look of L.OPTIONS.look) for (const ground of L.OPTIONS.ground) for (const watered of ['both', 'calendar', 'none']) {
    const plants = Array.from({ length: n }, (_, i) => ({ plant: all[(i * 3 + n) % all.length], place: Object.keys(L.PLACES)[i % 5], name: `P${i}` }));
    const { card, art, words } = draw({ plants, percent, look, ground, watered }, [4, 15, null, 45, 96].slice(0, n), { language, night: n % 2 === 0 }, width);
    assert.ok(!/undefined|NaN|\{\w+\}/.test(art + words), `${n} ${width} ${words}`);
    assert.ok(card._L.height > 130 && card._L.height < 520, String(card._L.height));
  }
});

test('the banner names the dry plants', () => {
  const plants = [{ name: 'Basil' }, { name: 'Mint' }, { name: 'Rose' }], bar = (v, c = {}, o = {}) => draw({ plants, ...c }, v, o);
  assert.ok(bar([40, 50, 70]).$.alert.hidden, 'nobody is dry'); assert.ok(bar([4, 50, 70], { alert: false }).$.alert.hidden);
  let q = bar([15, 50, 70]); assert.ok(/Needs water: Basil/.test(q.words) && /Time to water/.test(q.words)); assert.equal(q.$.alert.style.background, '#f4c430');
  q = bar([5, 12, 70]); assert.ok(/Basil and Mint/.test(q.words) && /Water now/.test(q.words) && /2 plants are thirsty/.test(q.words)); assert.equal(q.$.alert.style.background, '#cf3a3a');
  q = bar([5, 12, 1]); assert.ok(/3 plants need water/.test(q.words) && /All thirsty/.test(q.words));
  assert.ok(/Serve acqua: Basil e Mint/.test(bar([5, 12, 70], {}, { language: 'it' }).words));
  assert.ok(/Ask Anna about Basil, 5%/.test(bar([5, 12, 70], { alert_message: 'Ask Anna about {driest}, {value}' }).words));
  assert.equal(bar([15, 50, 70], { alert_color: 'red' }).$.alert.style.background, '#cf3a3a'); assert.equal(bar([15, 50, 70], { alert_color: '#123456' }).$.alert.style.color, '#ffffff');
  // The message of a plant is used when only that plant is dry
  const own = [{ name: 'Basil', message: 'Half a glass' }, { name: 'Mint' }];
  assert.ok(/Half a glass/.test(draw({ plants: own, alert_message: 'Hello' }, [5, 50]).words)); assert.ok(/Hello/.test(draw({ plants: own, alert_message: 'Hello' }, [5, 5]).words));
});

test('names cannot break the page', () => {
  const { $ } = draw({ plants: [{ name: '<img src=x onerror=alert(1)>', message: '<b>x</b>' }] }, [3]);
  assert.ok(!/<img|<b>x/.test($.tags.innerHTML + $.alert.innerHTML + $.hd.innerHTML));
});

test('one plant alone, titles, and sensors that do not answer', () => {
  assert.ok(/Thriving Soil moisture 88%/.test(draw({ plants: [{ name: 'Rose' }] }, [88]).words));
  assert.ok(/In gran forma Umidità del terreno 88%/.test(draw({ plants: [{ name: 'Rosa' }] }, [88], { language: 'it' }).words));
  assert.ok(/Edinburgh/.test(draw({ plants: [{}] }, [50]).words)); for (const c of [{ name: '' }, { name: null }]) assert.ok(!/Edinburgh/.test(draw({ plants: [{}], ...c }, [50]).words));
  assert.ok(draw({ plants: [{}], show_header: false }, [50]).$.hd.hidden);
  const off = draw({ plants: [{ name: 'A' }, { name: 'B' }] }, [null, null]); assert.ok(/No values from the sensors/.test(off.words) && off.$.alert.hidden);
  const card = new Card(); card._width = 356; card.setConfig({}); card.hass = demo.hass([]); assert.ok(/Add your first plant/.test(card.shadowRoot.all.msg.innerHTML));
});

test('damp soil is higher where there is more moisture', () => {
  const S = L.layout({ width: 356, plants: [{}, {}], percent: 'below' }), list = [{ x: S.xs[0], m: 0.1 }, { x: S.xs[1], m: 0.9 }];
  assert.ok(L.damp(S, list, S.xs[1]) < L.damp(S, list, S.xs[0]) - 20); assert.ok(S.garden); assert.ok(!L.layout({ width: 356, plants: [{ place: 'pot' }] }).garden);
});

test('the editor knows every text and every option', () => {
  assert.deepEqual([...Object.values(L.TEXT_GROUPS).flat(), 'no_plants'].sort(), Object.keys(L.TEXTS.en).sort());
  for (const lang of Object.keys(L.TEXTS)) {
    const all = JSON.stringify([L.topSchema(), L.editorSchema(L.EDITOR[lang]), L.plantSchema(L.EDITOR[lang], { place: 'pot' }, 'rose')]);
    for (const k of [...Object.keys(L.DEFAULTS), 'name', 'alert_message', 'alert_wet_message', 'entity', 'plant', 'place', 'mount', 'color', 'pot_color', 'message']) assert.ok(all.includes(`"name":"${k}"`), k);
    assert.ok(!all.includes('undefined'));
    for (const k of [...L.FLOWER_COLORS, ...L.POT_COLORS]) assert.ok(L.EDITOR[lang][`c_${k}`] && L.COLORS[k], k);
    for (const k of Object.keys(L.KINDS)) assert.ok(L.EDITOR[lang][`k_${k}`]); for (const k of Object.keys(L.PLACES)) assert.ok(L.EDITOR[lang][`p_${k}`]); for (const k of Object.keys(L.MOUNTS)) assert.ok(L.EDITOR[lang][`m_${k}`]);
  }
});

test('colors in the editor: names in a menu, a picker for the others', () => {
  const E = L.EDITOR.en, names = (p) => JSON.stringify(L.plantSchema(E, p, 'rose'));
  assert.ok(!names({ color: 'red' }).includes('color_rgb')); assert.ok(names({ color: '#aabbcc' }).includes('"color_rgb"') && names({ place: 'pot', pot_color: '#aabbcc' }).includes('"pot_color_rgb"'));
  assert.deepEqual(plain(L.toForm({ color: '#aabbcc', alert_color: 'level' })), { color: 'custom', color_rgb: [170, 187, 204], alert_color: 'level' });
  assert.deepEqual(plain(L.fromForm({ color: 'custom', color_rgb: [170, 187, 204], alert_color: 'level' })), { color: '#aabbcc', alert_color: 'level' }); assert.equal(L.fromForm({ color: 'custom' }).color, L.COLORS.blue);
});

test('hanging plants, and pots that hang', () => {
  assert.deepEqual(plain(L.homeOf('pothos')), { place: 'pot', mount: 'cords' }); assert.deepEqual(plain(L.homeOf('fern')), { place: 'ground', mount: 'none' }); assert.deepEqual(plain(L.homeOf('fern', { mount: 'stand' })), { place: 'pot', mount: 'stand' });
  assert.deepEqual(plain(L.homeOf('ivy', { place: 'ground', mount: 'cords' })), { place: 'ground', mount: 'none' }); assert.equal(L.homeOf('ivy', { mount: 'none' }).mount, 'none');
  for (const plant of Object.keys(L.KINDS)) for (const mount of Object.keys(L.MOUNTS)) for (const place of Object.keys(L.PLACES).slice(1)) for (const health of [0, 0.3, 1]) {
    const d = L.drawPlant({ plant, place, mount, health, moisture: health, seed: 2, rail: 230 }); assert.ok(!/NaN|undefined|Infinity|null/.test(d.svg), `${plant} ${mount} ${place} ${health}`);
  }
  /* A pot in the air needs more room, and only cords need the rail */
  const size = (mount) => L.layout({ width: 356, plants: [{ plant: 'pothos', place: 'pot', mount }] }); assert.ok(size('cords').base > size('shelf').base && size('shelf').base > size('none').base); assert.ok(size('cords').rail > 0 && size('stand').rail === 0);
  for (const [name, kind] of [['Edera', 'ivy'], ['String of Pearls', 'pearls'], ['Collana di cuori', 'hearts'], ['Spider plant', 'spider'], ['Pothos', 'pothos'], ['Fucsia', 'fuchsia'], ['Tulip pot', 'tulip'], ['Rose', 'rose']]) assert.equal(L.guess(name), kind, name);
});

test('the form leaves out what a plant gets anyway', () => {
  const f = (v, old, kind = 'leafy') => plain(L.plantFrom(v, old, kind)), e = 'sensor.a';
  assert.deepEqual(f({ entity: e, plant: 'pothos', place: 'pot', mount: 'cords' }, { entity: e, plant: 'pothos' }), { entity: e, plant: 'pothos' });
  assert.deepEqual(f({ entity: e, plant: 'pothos', place: 'ground', mount: 'none' }, { entity: e, plant: 'fern' }), { entity: e, plant: 'pothos' }, 'a new plant gets its own home');
  assert.deepEqual(f({ entity: e, plant: 'fern', place: 'pot', mount: 'cords' }, { entity: e, plant: 'pothos' }), { entity: e, plant: 'fern' });
  assert.deepEqual(f({ entity: e, plant: 'pothos', place: 'pot', mount: 'none' }, { entity: e, plant: 'pothos' }), { entity: e, plant: 'pothos', mount: 'none' });
  assert.deepEqual(f({ entity: e, plant: 'auto', place: 'ground', mount: 'cords', pot_color: 'red' }, { entity: e }, 'ivy'), { entity: e, plant: 'ivy', place: 'ground' });
  assert.deepEqual(f({ entity: e, plant: 'fern', place: 'ceramic', mount: 'stand', pot_color: 'sage' }, { entity: e, plant: 'fern', place: 'ceramic' }), { entity: e, plant: 'fern', place: 'ceramic', mount: 'stand', pot_color: 'sage' });
  assert.deepEqual(plain(L.tidy({ plants: [{ entity: e, plant: 'ivy', place: 'ground' }, { entity: e, plant: 'fern', place: 'ground' }] })).plants, [{ entity: e, plant: 'ivy', place: 'ground' }, { entity: e, plant: 'fern' }]);
});

test('the YAML stays short', () => {
  const t = (v) => plain(L.tidy(v));
  assert.deepEqual(t({ ...L.DEFAULTS, type: 'x', plants: [{ entity: 'sensor.a', name: '', plant: 'auto', place: 'ground', pot_color: 'cream' }], texts: { all_fine: '' } }), { type: 'x', plants: [{ entity: 'sensor.a' }] });
  assert.deepEqual(t({ ...L.DEFAULTS, name: '', states: '3', plants: [] }), { name: '', plants: [], states: '3' });
  assert.deepEqual(t({ plants: [{ entity: 'sensor.a', dry_below: 0, place: 'pot', pot_color: 'cream' }] }), { plants: [{ entity: 'sensor.a', dry_below: 0, place: 'pot', pot_color: 'cream' }] });
});
