import test from 'node:test';
import assert from 'node:assert/strict';
import { DASHBOARD, build } from '../build.mjs';
import { near, rest, same } from './browser.mjs';
import { openPage } from './page.mjs';

const code = build(), home = openPage(code), { Whole } = home.demo, { SCENES, EVENTS } = Whole, MIN = 6e4;
const classOf = (name, page = home) => page.registry.get(`mai-ha-${name}-card`), LIB = Object.fromEntries(DASHBOARD.map((name) => [name, classOf(name).lib]));
const LOOKS = { landscape: { moon: ['big', 'small', 'giant'], events: ['full', 'join', 'line'], wind: ['lines', 'stream', 'trees', 'rose'], feels_like: ['globe', 'layer', 'person', 'steps'] }, dial: { view: ['tilt', 'front'], events: ['full', 'join', 'line'] } };
const words = (card) => { const c = card.shadowRoot.querySelector('canvas'); return [...card.shadowRoot.lines, ...(c.said || []), c.attributes['aria-label'] || ''].join(' ').replace(/[\u00a0\u202f]/g, ' '); };

/* A dashboard with the sensors of a sample. w: the weather, o: place, language, units, plants. gone: sensors that don't exist. box: its place, a height of 0 leaves it to the card. */
async function draw(name, w = {}, config = {}, { o = {}, gone, change, box = [1280, 0], place, layout, page = home } = {}) {
  const Card = classOf(name, page), { hass, now } = page.demo.Whole.make(w, o), card = new Card(); if (change) change(hass); if (gone) for (const id of Object.keys(hass.states)) if (gone.test(id)) delete hass.states[id];
  card.gone = true; card.box = box; card.place = place; card.parentNode = page.root; card.layout = layout; card.previewNow = now; card.setConfig({ ...Card.lib.findSensors(hass), motion: 'still', ...config }); card.hass = hass; card.gone = false; card.connectedCallback(); for (let i = 0; i < 9; i++) await rest();
  return { card, hass, now, D: card.D, K: card.K, V: card.V, scene: card.scene, text: words(card) };
}
const leave = (r) => { r.card.gone = true; r.card.disconnectedCallback(); };
const step = (r, seconds) => { for (let i = 0; i < seconds * 20; i++) { r.card._raf = 0; r.card._paint(1 / 20); } r.text = words(r.card); return r; };
const clean = (r, why) => { assert.ok(!/NaN|undefined|null|Infinity|\[object|\{\w*\}/.test(r.text), `${why}: ${r.text.match(/.{0,50}(NaN|undefined|null|Infinity|\[object|\{\w*\}).{0,50}/)}`); assert.ok(r.scene.h >= 200 && r.scene.w > 200, why); };

/* ---- Sensors and values ---- */
test('finds everything that a station has', () => {
  const s = (k) => `sensor.station_${k}`, { hass } = Whole.make();
  for (const name of DASHBOARD) {
    const { plants, ...rest } = LIB[name].findSensors(hass);
    same(rest, { globe_entity: s('black_globe_temperature'), feels_entity: s('feels_like_temperature'), temp_entity: s('outdoor_temperature'), humidity_entity: s('outdoor_humidity'), wind_entity: s('wind_speed'), direction_entity: s('wind_direction'), gust_entity: s('wind_gust'), rate_entity: s('rain_rate_piezo'), daily_entity: s('daily_rain_piezo'), weekly_entity: s('weekly_rain_piezo'), monthly_entity: s('monthly_rain_piezo'),
      strikes_entity: s('lightning_strikes'), distance_entity: s('lightning_strike_distance'), time_entity: s('last_lightning_strike'), uv_entity: s('uv_index'), weather_entity: 'weather.home', aurora_entity: 'sensor.northern_lights', iss_entity: 'sensor.space_station' });
    assert.equal(plants.length, 4); same(LIB[name].findSensors({ states: {} }), {}); same(LIB[name].findSensors(undefined), {});
  }
});

test('all parts tell what the sensors say', async () => {
  const { D, text } = await draw('landscape'); near(D.temp.now, 22, 0.05); near(D.temp.diff, 3.5, 0.3); assert.ok(D.temp.min < 9 && D.temp.max >= 22); assert.equal(D.temp.humid, 56); near(D.wind.now, 15, 0.1); near(D.wind.gust, 29, 0.1); assert.equal(D.wind.from, 215); near(D.wind.rose.flat().reduce((a, b) => a + b, 0), 1, 1e-6);
  near(D.feels.now, D.temp.now + D.feels.sun + D.feels.wind + D.feels.damp, 1e-6); assert.ok(D.feels.sun > 4); same([D.clock(D.sun.rise), D.clock(D.sun.set), D.moon.name], ['04:41', '21:54', 'Waning crescent']); near(D.moon.lit, 0.21, 0.03); assert.equal(D.bolts.count, 0); assert.equal(D.rain.today, 0);
  same(D.on, { sun: true, moon: true, temp: true, feels: true, wind: true, rain: true, bolts: false, plants: true, ahead: true }); for (const say of ['Edinburgh, 14:30', '22°', '3.5° warmer than yesterday', 'Gentle breeze', 'No rain today', 'UV 5, sets 21:54']) assert.ok(text.includes(say), `${say}: ${text}`);
  const { D: S } = await draw('dial', SCENES.storm); assert.ok(S.rain.now > 20 && S.rain.today > 8 && S.rain.week >= S.rain.today - 0.2); assert.ok(S.bolts.active && S.bolts.count > 40); assert.equal(S.bolts.list.reduce((a, q) => a + q.n, 0), S.bolts.count); assert.equal(S.night, false);
});

test('Fahrenheit, miles and inches are the same weather', async () => {
  const [a, b] = await Promise.all([{}, { us: true }].map((o) => draw('dial', SCENES.storm, {}, { o }))); for (const at of [(D) => D.temp.now, (D) => D.temp.max, (D) => D.feels.now, (D) => D.wind.now / 3, (D) => D.rain.today, (D) => D.rain.month / 10, (D) => D.bolts.last.km, (D) => D.ahead.days[1].hi]) near(at(a.D), at(b.D), 0.6);
  for (const say of ['65.3°', 'mph', ' in ', '3 mi away', '8:45 PM']) assert.ok(b.text.includes(say), `${say}: ${b.text}`); assert.ok(!/km|mm|20:45/.test(b.text));
  const own = await draw('dial', SCENES.storm, { units: 'C', wind_units: 'bft' }, { o: { us: true } }); assert.match(own.text, /18\.5°/); assert.match(own.text, /5 Bft/);
});

/* ---- Every look, in all kinds of weather ---- */
for (const name of DASHBOARD) test(`${name}: every look draws, in every weather and at every size`, async () => {
  const looks = Object.entries(LOOKS[name]), sizes = [[1280, 0], [390, 0], [820, 0], [1600, 0], [600, 0]]; let n = 0;
  for (const [scene, w] of Object.entries(SCENES)) for (let i = 0; i < (name === 'dial' ? 3 : 4); i++) {
    const c = Object.fromEntries(looks.map(([k, list], j) => [k, list[(i + (j ? n : 0) + (j > 2 ? i : 0)) % list.length]])), o = { language: n % 2 ? 'it' : 'en', us: n % 5 === 0, place: n % 3 ? 'edinburgh' : 'milano', dark: n % 4 === 0 }, why = `${name} ${scene} ${Object.values(c)} ${JSON.stringify(o)} ${sizes[n % 5]}`;
    const r = await draw(name, w, c, { o, box: sizes[n % 5] }); clean(r, why); clean(step(r, 0.5), why); assert.ok(r.text.length > 90, why); n++;
  }
});

test('the look of an option is the look on the screen', async () => {
  for (const name of DASHBOARD) for (const [k, list] of Object.entries(LOOKS[name])) for (const value of list) { const { V } = await draw(name, {}, { [k]: value }); for (const v of list) assert.equal(V[v], v === value ? 1 : 0, `${name} ${k} ${value}`); }
  /* What they start with. A change melts from one look into the other. */
  const r = await draw('landscape', SCENES.frost, { motion: 'full' }), { V } = r; same([V.big, V.full, V.lines, V.globe], [1, 1, 1, 1]); assert.equal((await draw('dial')).V.tilt, 1);
  r.card.setConfig({ ...r.card._config, moon: 'giant' }); home.play(0.2); assert.ok(V.giant > 0.1 && V.giant < 0.9, `${V.giant}`); home.play(3); same([V.giant, V.big], [1, 0]); leave(r);
});

/* ---- When something is missing ---- */
const WITHOUT = { temp: /outdoor_temperature|feels_like/, feels: /globe|feels_like|outdoor_humidity/, wind: /wind/, rain: /rain/, bolts: /lightning/, plants: /soil_moisture/, ahead: /^weather/ }, PART = { temp: 'temperature', feels: 'feels_like', wind: 'wind', rain: 'rain', bolts: 'lightning', plants: 'plants', ahead: 'forecast' };
const SAYS = { temp: /colder|Humidity/, feels: /Feels like/, wind: /km\/h/, rain: /mm/, bolts: /strikes|km away/, plants: /Sample 1/, ahead: /° \d+° ?(Tue|Wed)/ };
for (const name of DASHBOARD) test(`${name}: a missing part leaves, and nothing else breaks`, async () => {
  const all = await draw(name, SCENES.storm); for (const [k, say] of Object.entries(SAYS)) assert.match(all.text, say, k); assert.ok(Object.entries(all.K).every(([k, v]) => v === (k === 'sky' ? 0 : 1)), JSON.stringify(all.K));
  for (const [k, gone] of Object.entries(WITHOUT)) {
    /* The sensor is not there, or the part is not wanted */
    for (const r of [await draw(name, SCENES.storm, {}, { gone }), await draw(name, SCENES.storm, { parts: LIB[name].OPTIONS.parts.filter((p) => p !== PART[k]) })]) { clean(step(r, 0.3), `without ${k}`); assert.equal(r.K[k], 0, k); assert.ok(!SAYS[k].test(r.text.replace(/rain|Rain/g, k === 'rain' ? '$&' : '')) || (k === 'rain' && !/\d mm(?!\/h)/.test(r.text)), `${k}: ${r.text.match(SAYS[k])}`); }
  }
  /* Only sun and moon, and then nothing at all */
  const sky = await draw(name, {}, {}, { gone: /./ }); clean(step(sky, 0.3), 'only the sky'); same(Object.entries(sky.K).filter(([, v]) => v).map(([k]) => k), ['sun', 'moon']);
  const none = await draw(name, {}, {}, { gone: /./, change: (h) => { h.config = { time_zone: 'Europe/London' }; } }); assert.equal(none.D, null); assert.equal(none.card._$.msg.hidden, false); assert.match(none.card._$.msg.innerHTML, /Choose your sensors/); assert.equal(none.card._$.stage.hidden, true);
});

test('unavailable values, no history and a failing history', async () => {
  for (const name of DASHBOARD) {
    const off = await draw(name, SCENES.storm, {}, { change: (h) => { for (const [id, s] of Object.entries(h.states)) h.states[id] = { ...s, state: 'unavailable' }; } }); clean(step(off, 0.3), `${name} unavailable`); for (const k of ['temp', 'feels', 'wind', 'plants']) assert.equal(off.K[k], 0, `${name} ${k}`); assert.equal(off.K.bolts, 1, 'the storm of today is in the history');
    const none = await draw(name, SCENES.storm, {}, { change: (h) => { h.callWS = async () => ({}); } }); clean(step(none, 0.3), `${name} no history`); near(none.D.temp.now, 18.5, 0.05); assert.equal(none.D.temp.diff, null); assert.ok(none.K.wind && none.K.rain && none.K.temp);
    const bad = await draw(name, SCENES.storm, {}, { change: (h) => { h.callWS = async () => { throw new Error('no recorder'); }; } }); clean(step(bad, 0.3), `${name} failing history`);
    /* Sensors without statistics: the plain history steps in */
    const plain = await draw(name, SCENES.storm, {}, { change: (h) => { const ask = h.callWS; h.callWS = async (q) => (q.type.startsWith('recorder') ? {} : ask(q)); } }); clean(plain, `${name} history only`); assert.ok(plain.D.temp.days[1].filter((v) => v !== null).length > 90, name); near(plain.D.temp.diff, -4, 0.6);
  }
});

test('perceived temperature: with the globe, without it, or as the station says', async () => {
  const [sun, shade, station] = await Promise.all(['sun', 'shade', 'station'].map((feels_source) => draw('landscape', { temp: 22 }, { feels_source }))); assert.ok(sun.D.feels.sun > 4); assert.equal(shade.D.feels.sun, 0); near(shade.D.feels.now, sun.D.feels.now - sun.D.feels.sun, 1e-6); assert.ok(station.D.feels.station); assert.match(station.text, /station/i);
  const no = await draw('landscape', {}, {}, { gone: /globe/ }); near(no.D.feels.now, shade.D.feels.now, 1e-6); const small = await draw('landscape', {}, { globe_size: 150 }); assert.ok(small.D.feels.sun < sun.D.feels.sun, 'a bigger globe follows the air less, so the same reading means less sun');
});

/* ---- The sky ---- */
const NAMES = { lunar: /Total lunar eclipse/, solar: /Solar eclipse/, aurora: /Northern lights/, iss: /Space station/, super: /Supermoon/, pair: /Venus and Jupiter/, meteor: /Quadrantids/, shine: /Earthshine/ };
for (const name of DASHBOARD) test(`${name}: an event takes over, joins in or stays one line`, async () => {
  for (const id of EVENTS) {
    const full = await draw(name, SCENES[id]), join = await draw(name, SCENES[id], { events: 'join' }), line = await draw(name, SCENES[id], { events: 'line' }); for (const r of [full, join, line]) { assert.equal(r.D.event.id, id); assert.match(r.text, NAMES[id], id); clean(r, id); }
    same([full.scene.E, full.scene.join, join.scene.E, join.scene.join, line.scene.E, line.scene.join], [1, 0, 0, 1, 0, 0], id); assert.equal(full.scene.K ? full.scene.K.plants : 0, 0);
    /* Its own time lapse runs through the whole event */
    const from = full.card.D.event.from; assert.ok(full.card.D.event.to > from); clean(step(full, 6), id);
  }
});

test('nothing takes over what nobody can see', async () => {
  const gray = await draw('dial', { ...SCENES.super, cloud: 95 }); assert.equal(gray.D.event.quiet, true); assert.equal(gray.scene.E, 0); assert.match(gray.text, /Supermoon/); const wet = await draw('dial', { ...SCENES.pair, kind: 'rain' }); assert.equal(wet.scene.E, 0);
  /* An eclipse shows anyway, with a word about the clouds */
  const eclipse = await draw('landscape', { ...SCENES.lunar, cloud: 90 }); assert.equal(eclipse.scene.E, 1); assert.match(eclipse.text, /9\d%|clouds/i);
  const off = await draw('landscape', SCENES.lunar, { parts: ['temperature', 'wind'] }); assert.equal(off.scene.E, 0, 'without the part of the moon there are no events'); assert.ok(!/eclipse/.test(off.text));
  for (const w of [{}, SCENES.heat, SCENES.storm, SCENES.winter, SCENES.frost]) { const { D } = await draw('dial', w); assert.equal(D.event, null, JSON.stringify(w)); assert.match(D.soon ? D.soon.when : 'in 1 days', /today|tomorrow|now|in \d+ days/); }
});

test('northern lights as Kp or in percent, and only at night', async () => {
  const at = (w, unit) => draw('landscape', { ...SCENES.aurora, ...w }, {}, { change: (h) => { if (unit) { const s = h.states['sensor.northern_lights']; h.states['sensor.northern_lights'] = { ...s, state: '64', attributes: { ...s.attributes, unit_of_measurement: '%' } }; } } });
  const kp = await at({}); assert.equal(kp.D.event.level, '7.3'); assert.match(kp.text, /7\.3/); assert.equal((await at({ kp: 2 })).D.event?.id, undefined); assert.equal((await at({ hour: 12 })).D.event, null); const percent = await at({}, true); assert.equal(percent.D.event.level, '64%'); assert.equal(percent.D.event.id, 'aurora');
});

test('the preview in the settings shows every event, whatever the day', async () => {
  for (const name of DASHBOARD) for (const id of EVENTS) { const r = await draw(name, {}, { preview_event: id }, { gone: id === 'iss' ? /space_station/ : undefined }); assert.equal(r.D.trial, true); assert.equal(r.D.event.id, id); assert.equal(r.scene.E, 1); assert.ok(r.D.now >= r.now, id); near(r.D.temp.now, r.D.temp.now); clean(step(r, 1), `${name} ${id}`); }
});

test('an event that is over leaves softly, and the next one comes', async () => {
  const r = await draw('landscape', SCENES.iss, { motion: 'full' }), end = r.D.event.e.end; home.play(1); assert.equal(r.scene.E, 1); r.card.previewNow = end + 5 * MIN; r.card._update(); for (let i = 0; i < 4; i++) await rest(); assert.equal(r.card.D.leaving, true); home.play(0.1); assert.ok(r.card.K.sky < 1 && r.card.K.sky > 0.2); home.play(3); assert.equal(r.card.D.event, null); assert.equal(r.scene.E, 0); clean({ ...r, text: words(r.card) }, 'after the event'); leave(r);
});

/* ---- Forecast ---- */
test('the forecast starts at the value of the station, and shows the next four days', async () => {
  const { D } = await draw('landscape', { temp: 19 }), list = D.ahead.list.map((v, i) => [v, i / 4]).filter(([v]) => v !== null); assert.equal(D.ahead.days.length, 4); same(D.ahead.days.map((d) => d.short), ['Sat', 'Sun', 'Mon', 'Tue']); same(D.ahead.days.map((d) => d.cond).slice(0, 3), ['sunny', 'rainy', 'pouring']);
  assert.ok(list[0][1] >= D.hour); near(list[0][0], 19, 0.4); assert.ok(D.temp.hi >= Math.max(...list.map(([v]) => v)));
  const none = await draw('landscape', { service: null }); assert.equal(none.D.on.ahead, false); assert.equal(none.D.ahead.days.length, 0); let asked = 0; const off = await draw('landscape', {}, { parts: ['temperature', 'sun'] }, { change: (h) => { const ask = h.connection.subscribeMessage; h.connection.subscribeMessage = (...a) => { asked++; return ask(...a); }; } }); assert.equal(asked, 0); assert.equal(off.K.ahead, 0);
});

test('sun and moon go from left to right everywhere on Earth', async () => {
  for (const [name, latitude, longitude, time_zone] of [['Edinburgh', 55.95, -3.19, 'Europe/London'], ['Sydney', -33.87, 151.21, 'Australia/Sydney'], ['Singapore', 1.35, 103.82, 'Asia/Singapore'], ['Nairobi', -1.29, 36.82, 'Africa/Nairobi']]) for (const w of [SCENES.frost, SCENES.summer]) {
    const change = (hass) => { hass.config = { ...hass.config, latitude, longitude, time_zone, location_name: name }; }, dial = await draw('dial', w, {}, { change }), { D, scene } = dial, { way } = D.moon, top = way.reduce((a, p) => (p.el > a.el ? p : a)); clean(dial, name);
    /* The compass of the dial: noon is where the sun is at noon */
    const noon = scene.to(latitude < 0 ? 0 : 180) - scene.shift, east = scene.to(90) - scene.shift, west = scene.to(270) - scene.shift; same([noon, east, west].map(Math.round), [12, 6, 18]);
    const land = await draw('landscape', w, {}, { change }), G = land.scene.G, K = land.K, V = land.V, M = land.D.moon, at = (p) => { Object.assign(M, { azimuth: p.az, height: p.el }); return land.scene.moonAt(G, { ...K, moon: 1 }, { ...V, small: 0, big: 1, giant: 0 }).x / land.scene.w; }, X = way.map(at);
    assert.ok(X.every((x, i) => !i || x > X[i - 1] - 0.004), `${name}: ${X.map((x) => x.toFixed(2)).join(' ')}`); near(at(top), 0.5, 0.06); assert.ok(X[0] > 0.05 && X[0] < 0.4 && X[60] > 0.6 && X[60] < 0.95, name); clean(land, name);
  }
});

/* ---- Its place on the dashboard ---- */
const asks = (r) => r.card._$.card.style.height, look = (r) => { r.card._space(); return r; };
test('as wide and as high as its place', async () => {
  for (const name of DASHBOARD) {
    /* The only card of a view: the rest of the window, below what is already there */
    const page = await draw(name, {}, {}, { place: [0, 56], layout: 'panel' }); same([page.scene.w, page.scene.h, page.scene.z, asks(page)], [1280, 744, 1, '744px']);
    /* In a column it is as high as it needs to be, on a phone it may be longer than the screen */
    const column = await draw(name, {}, {}, { box: [500, 0] }); assert.ok(column.scene.h >= 700 && column.scene.h < 1400, `${column.scene.h}`); assert.equal(asks(column), `${column.scene.h}px`); assert.ok((await draw(name, {}, {}, { box: [390, 0] })).scene.h >= 700);
    const own = await draw(name, {}, { height: '900' }); assert.equal(own.scene.h, 900); assert.equal(asks(own), '900px'); same(own.card.getGridOptions(), { columns: 'full', min_columns: 6, rows: 'auto', min_rows: 6 });
    for (const height of ['tall', 50, -3]) assert.throws(() => own.card.setConfig({ height }), /height: ".+" is not valid/); own.card.setConfig({ height: 'auto' });
  }
});

/* Home Assistant moves every change of a card slowly, edit mode puts a bar below it, a neighbor may be higher, and the box around a card in the gallery is two pixels higher than the card. A card that takes its place for its own height grows for ever, or jumps. */
test('nothing around it can make it grow', async () => {
  for (const name of DASHBOARD) for (const layout of [undefined, 'panel', 'grid']) for (const width of [277, 500, 1280]) {
    const r = await draw(name, {}, {}, { box: [width, 0], layout }), first = asks(r), why = `${name} ${layout} ${width}`; assert.ok(parseFloat(first) >= 600 && parseFloat(first) < 1400, `${why}: ${first}`); assert.equal(r.scene.h * r.scene.z, parseFloat(first), why); assert.ok(!r.card.fits, why);
    const again = [() => r.card._space(), () => { r.card._sized(); home.play(0.05); }, () => r.card._update()];
    for (const h of [40, 300, 760, 911, 1400, 2000, 130, 0]) for (const f of again) { r.card.box = [width, h]; f(); same([asks(r), r.scene.h * r.scene.z], [first, parseFloat(first)], `${why} ${h}`); }
    /* A box that is always a little higher than the card in it */
    for (let i = 0; i < 40; i++) { r.card.box = [width, r.card._$.card.offsetHeight + 2]; again[i % 3](); } assert.equal(asks(r), first, why); assert.equal(r.scene.h * r.scene.z, parseFloat(first), why);
  }
});

test('a hard limit, whatever happens around it', async () => {
  for (const name of DASHBOARD) for (const layout of [undefined, 'panel']) { const page = openPage(code, [1280, 90000]), r = await draw(name, {}, {}, { page, layout }); assert.equal(asks(r), '4000px'); }
  /* Neither can a picture that asks for more and more */
  const r = await draw('dial', {}, {}, { box: [500, 0] }); r.scene.need = () => 1e6; r.card._space(); assert.equal(asks(r), '2000px'); r.scene.need = () => NaN; r.card._space(); assert.equal(asks(r), '600px'); leave(r);
});

test('with nothing to show it is as high as its words', async () => {
  for (const name of DASHBOARD) for (const rows of [undefined, 8]) {
    const grid = rows ? { grid_options: { rows } } : {}, place = { box: [500, rows ? 504 : 0], layout: 'grid' }, full = await draw(name, {}, grid, place), r = await draw(name, {}, grid, { ...place, change: (hass) => Object.assign(hass, { states: {}, config: {} }) });
    assert.ok(!r.card.D && r.card._$.stage.hidden && !r.card._$.msg.hidden, name); assert.equal(asks(r), 'auto', name);
    /* Sensors that come later get their picture */
    r.card.setConfig(full.card._config); r.card.hass = full.card._hass; for (let i = 0; i < 9; i++) await rest(); assert.ok(r.card.D, name); same([asks(r), !!r.card.fits], [asks(full), !!rows], name); assert.ok(rows ? asks(r) === '' : parseFloat(asks(r)) >= 600);
  }
});

test('new values never move the edge of the card', async () => {
  for (const name of DASHBOARD) for (const width of [390, 700, 1280]) {
    const r = await draw(name, SCENES.storm, {}, { box: [width, 0], place: [0, 500] }), { style } = r.card._$.card, id = r.card._config.humidity_entity, seen = []; let now = style.height; Object.defineProperty(style, 'height', { get: () => now, set: (v) => { seen.push(v); now = v; } });
    for (let i = 0; i < 3; i++) { r.card._read = 0; r.card.hass = { ...r.card._hass, states: { ...r.card._hass.states, [id]: { ...r.card._hass.states[id], state: `${60 + i}` } } }; for (let j = 0; j < 3; j++) await rest(); } assert.match(words(r.card), /62%/); same(seen, [], `${name} ${width}`);
  }
});

test('sections: it fits into its rows', async () => {
  for (const name of DASHBOARD) {
    const rows = (n, box, more) => draw(name, {}, { grid_options: { rows: n, columns: 'full' } }, { box, layout: 'grid', ...more }), big = await rows(12, [900, 760]); same([big.scene.h, big.scene.z, asks(big), big.card.fits], [760, 1, '', true]);
    const small = await rows(7, [600, 440]); assert.ok(small.scene.z < 0.8); near(small.scene.h * small.scene.z, 440, 2); assert.match(small.card._$.stage.style.transform, /^scale\(0\.\d+\)$/); same([asks(small), small.card.fits], ['', true]);
    /* Never higher than its rows, also when the box follows the card */
    for (let i = 0; i < 20; i++) { small.card.box = [600, small.card._$.card.offsetHeight + 2]; small.card._sized(); home.play(0.05); } near(small.scene.h * small.scene.z, 440, 2);
    /* When the height of the section doesn't reach it, it counts the rows itself. At least six, that is what it told Home Assistant. */
    for (const [n, height] of [[8, 504], [3, 376]]) { const alone = await rows(n, [600, 0]); assert.equal(asks(alone), `${height}px`); assert.equal(asks(look(alone)), `${height}px`); assert.ok(!alone.card.fits); near(alone.scene.h * alone.scene.z, height, 2); }
    const other = await draw(name, {}, { layout_options: { grid_rows: 8 } }, { box: [600, 0], layout: 'grid' }); other.card.look = { '--row-height': '40px', '--row-gap': '0px' }; other.card.setConfig({ ...other.card._config, layout_options: { grid_rows: 10 } }); assert.equal(asks(other), '400px', 'a theme with rows of its own');
    /* Automatic rows, or another kind of view: as high as it needs to be */
    for (const [n, layout] of [['auto', 'grid'], [8, undefined]]) assert.ok(parseFloat(asks(await draw(name, {}, { grid_options: { rows: n } }, { box: [500, 0], layout }))) >= 700);
  }
});

test('the rest of the window, whatever is around the card', async () => {
  const box = (look, parentNode, scrollTop = 0) => ({ nodeType: 1, look, parentNode, scrollTop }), r = await draw('dial', {}, {}, { place: [0, 56] }), { root } = home; assert.equal(r.scene.h, 744);
  /* What comes below it in the boxes around it. The way up leads through a shadow root and a slot. */
  const view = box({ paddingBottom: '20px', marginBottom: '4px' }, root); r.card.parentNode = box({ borderBottomWidth: '2px' }, { host: { ...box({ paddingBottom: '10px' }), assignedSlot: box({}, view) } }); assert.equal(look(r).scene.h, 744 - 36);
  /* Scrolling doesn't change anything, in the window or in a box of its own */
  root.scrollTop = 300; r.card.place = [0, 56 - 300]; assert.equal(look(r).scene.h, 744 - 36); root.scrollTop = 0; view.scrollTop = 90; r.card.place = [0, 56 - 90]; assert.equal(look(r).scene.h, 744 - 36);
  /* On a phone the window grows while somebody scrolls: the card stays. In the end it is a window like any other. */
  view.scrollTop = 0; r.card.place = [0, 56]; root.scrollTop = 50; root.clientHeight = 860; home.window.innerHeight = 860; home.ears.fire('resize'); assert.equal(r.scene.h, 708); root.scrollTop = 0; home.ears.fire('resize'); assert.equal(r.scene.h, 768); root.clientHeight = home.window.innerHeight = 800;
  /* Further down, or in a narrow column: only what it needs */
  r.card.parentNode = root; r.card.place = [0, 400]; assert.equal(look(r).scene.h, 600); r.card.place = [0, 0]; r.card.box = [700, 0]; assert.ok(look(r).scene.h > 700);
  /* In a dialog, such as the gallery or the settings, the window is not its place: as high as it needs to be. A strange place above the window changes nothing, either. */
  r.card.box = [1280, 0]; assert.equal(look(r).scene.h, 800); r.card.place = [0, -500]; assert.equal(look(r).scene.h, 800); r.card.place = [0, 0];
  for (const around of [box({ position: 'fixed' }, root), { ...box({}, root), localName: 'dialog' }]) { r.card.parentNode = box({}, around); assert.equal(look(r).scene.h, 600); r.card.layout = 'panel'; assert.equal(look(r).scene.h, 800); r.card.layout = undefined; } leave(r);
  /* A window that is a little too low makes everything a little smaller. When it is much too low, the page scrolls. */
  for (const name of DASHBOARD) for (const [height, z] of [[640, 0.95], [570, 0.85], [400, 1]]) { const page = openPage(code, [1366, height]), low = await draw(name, {}, {}, { box: [1366, 0], place: [0, 56], page }); near(low.scene.z, z, 1e-6); near(low.scene.h * low.scene.z, z < 1 ? height - 56 : 600, 2); }
});

test('a scroll bar that comes and goes cannot make it jump for ever', async () => {
  const r = await draw('dial', {}, {}, { box: [500, 0], place: [0, 500] }), at = (w) => { r.card.box = [w, 0]; r.card._space(); return parseFloat(asks(r)); }, wide = parseFloat(asks(r)), seen = Array.from({ length: 12 }, (_, i) => at(i % 2 ? 500 : 485)); assert.ok(seen[0] < wide - 10); same(seen.slice(4), Array(8).fill(wide));
  /* A window of another size starts again, and so does a card that needs much less now */
  home.window.innerWidth = 1290; assert.ok(at(485) < wide - 10); home.window.innerWidth = 1280; leave(r);
});

test('the dial keeps its size on tall screens, whatever the labels do', async () => {
  const tall = openPage(code, [768, 1024]); for (const id of ['summer', 'super', 'iss', 'pair', 'shine']) for (const view of ['front', 'tilt']) for (const events of ['join', 'line']) { const r = await draw('dial', SCENES[id], { view, events }, { box: [768, 0], page: tall }), sizes = new Set(); for (let i = 0; i < 12; i++) { step(r, 0.1); sizes.add(`${r.scene.h} ${r.scene._box}`); } assert.equal(sizes.size, 1, `${id} ${view} ${events}: ${[...sizes]}`); }
});

test('the times of an event stand around the dial, from the phone to the wall', async () => {
  for (const [width, height] of [[390, 844], [610, 900], [1280, 800]]) { const page = openPage(code, [width, height]); for (const id of ['lunar', 'solar', 'super', 'pair', 'meteor', 'shine']) for (const view of ['front', 'tilt']) {
    const { D, scene } = await draw('dial', SCENES[id], { view }, { box: [width, 0], page }), why = `${id} ${view} ${width}`, times = D.event.marks.map(([t]) => D.clock(t)), said = scene.tags.filter((l) => times.includes(l.big)); assert.ok(said.length >= times.length - 1 && said.length > 1, `${why}: ${said.map((l) => l.big)} of ${times}`);
    for (const l of said) { const [x, y, ax, ay] = l.at(); assert.ok(l.over < 3, `${why}: ${l.big} lies on the ring`); assert.ok(x - l.wide * ax >= 0 && x + l.wide * (1 - ax) <= scene.w && y - l.tall * ay >= 0 && y + l.tall * (1 - ay) <= scene.h, `${why}: ${l.big} is cut off`); }
  } }
});

/* ---- Movement ---- */
test('moves only when it may, and gets lighter on a slow device', async () => {
  const count = () => home.page.frames.size, before = count(), still = await draw('dial'); assert.equal(count(), before); const r = await draw('dial', {}, { motion: 'full' }); assert.equal(count(), before + 1); home.play(4, 20); assert.equal(r.card._dots, 1); home.play(9, 120); assert.ok(r.card._dots < 1 && r.card._dots >= 0.4, `${r.card._dots}`); leave(r); assert.equal(count(), before); assert.ok(still.card);
  home.page.still = true; const quiet = await draw('dial', {}, { motion: 'full' }); home.page.still = false; assert.equal(count(), before, 'somebody asked their device for less movement'); assert.ok(quiet.card);
});

test('a finger reads the day, a tap opens the sensor', async () => {
  const at = (r, x, y) => r.card._$.stage.fire('pointermove', null, { clientX: x, clientY: y }), a = await draw('landscape'), tip = a.card.shadowRoot.querySelector('.tip'); assert.equal(tip.hidden, true); at(a, (9 / 24) * 1280, 400); step(a, 0.1); assert.equal(tip.hidden, false); assert.match(tip.lines.join(' '), /° at 09:00.*Felt like.*Yesterday/); at(a, (18 / 24) * 1280, 400); step(a, 0.1); assert.match(tip.lines.join(' '), /° at 18:00Forecast/); a.card._$.stage.fire('pointerleave'); step(a, 0.1); assert.equal(tip.hidden, true);
  const d = await draw('dial'), hub = () => d.scene.hub.lines.join(' '); assert.match(hub(), /14:30 22° Feels like/); at(d, d.scene.cx, d.scene.cy - d.scene.R * 0.7); step(d, 0.1); assert.match(hub(), /^1[12]:\d\d /, 'noon is on top'); at(d, d.scene.cx + d.scene.R * 0.9, d.scene.cy); step(d, 0.1); assert.match(hub(), /^1[78]:\d\d .*Forecast/);
  for (const { card } of [a, d]) { const root = card.shadowRoot, node = root.querySelectorAll('[data-e]').find((n) => /wind/.test(n.dataset.e)); root.fire('click', null, { composedPath: () => [node] }); const e = card.events.at(-1); same([e.type, e.detail], ['hass-more-info', { entityId: node.dataset.e }]); for (const n of root.querySelectorAll('[data-e]')) assert.ok(card._hass.states[n.dataset.e], n.dataset.e); }
});

test('the picture in words, and nothing dangerous in them', async () => {
  const a = await draw('landscape', SCENES.lunar); assert.match(a.card.shadowRoot.querySelector('canvas').attributes['aria-label'], /^Edinburgh, 22:42\. Total lunar eclipse, .+\. Air 1\.5°\. Feels like/);
  for (const name of DASHBOARD) { const bad = await draw(name, SCENES.storm, { name: '<img src=x>', texts: { strikes_many: '<b onclick=x>{n}</b>', force_5: '<i>5</i>' }, plants: [{ entity: 'sensor.sample_1_soil_moisture', name: '<img src=y>' }] }), root = bad.card.shadowRoot; assert.equal(root.querySelector('img'), null); assert.equal(root.querySelectorAll('[onclick]').length, 0); assert.match(bad.text, /<img src=y>/); assert.match(bad.text, /<img src=x>/); }
  const own = await draw('dial', {}, { name: 'Terrace', texts: { rain_none: 'Dry as a bone' } }); assert.match(own.text, /Terrace/); assert.match(own.text, /Dry as a bone/); const none = await draw('dial', {}, { show_header: false }); assert.ok(!/Edinburgh, |July 10/.test(none.text.replace(/Edinburgh, 14:30\. Air.*/, '')));
});

/* ---- Landscape: the ground ---- */
/* Where the plants stand, and who stands next to them. n: how many plants */
async function ground(n, box, { w, c, o, names = [] } = {}) {
  const four = LIB.landscape.findSensors(Whole.make().hass).plants, plants = Array.from({ length: n }, (_, i) => ({ entity: four[i % 4], ...(names[i] ? { name: names[i] } : {}) }));
  const r = await draw('landscape', w, { plants, ...c }, { box, o }), root = r.card.shadowRoot, seen = (k) => k.style.visibility !== 'hidden' && k.style.display !== 'none', edge = (k) => [parseFloat(k.style.left), parseFloat(k.style.left) + k.offsetWidth], G = r.scene.geo(r.K, r.V), [shelf] = root.querySelectorAll('.shelf').filter(seen);
  const labels = root.querySelectorAll('.plant').filter(seen).map(edge), all = shelf ? shelf.children.filter(seen) : []; clean(r, `${n} plants, ${box}`); return { ...r, G, labels, at: labels.map(([a, b]) => (a + b) / 2), shelf: shelf && edge(shelf), all, says: all.map((k) => k.lines.join(' ').replace(/[\u00a0\u202f]/g, ' ')), sky: root.querySelectorAll('.days').filter(seen).length };
}
const DAY = /^\S+° \S+° (Sat|Sun|Mon|Tue|Wed|Thu|Fri)$/;

test('one to four plants stand close together, and others fill the ground next to them', async () => {
  for (const box of [[1184, 844], [1440, 900], [1920, 1024], [2560, 1300]]) for (let n = 1; n < 5; n++) {
    const q = await ground(n, box), why = `${n} plants, ${box}: ${q.at} ${q.says}`, { k, pad } = q.G; assert.equal(q.at.length, n, why); for (let i = 1; i < n; i++) assert.ok(q.at[i] - q.at[i - 1] < 183 * k && q.at[i] - q.at[i - 1] > 78 * k, why); assert.ok(q.at[0] < pad + 62 * k, why);
    /* The next days first, in their order, then the full moon and the light. Everything to the right of the plants and inside of the card. */
    assert.ok(q.shelf[0] > q.labels.at(-1)[1] + 20 && q.shelf[1] <= box[0] - pad + 1, why); const days = q.says.filter((t) => DAY.test(t)); assert.ok(days.length >= 4, why); same(days, q.says.slice(0, days.length), why); same(days.slice(0, 4).map((t) => t.slice(-3)), ['Sat', 'Sun', 'Mon', 'Tue'], why); assert.equal(q.sky, 0, why);
    const more = q.says.slice(days.length); same(more, ['July 29 Full moon', '17 h 13 min Daylight'].slice(0, more.length), why); if (n < 3) assert.ok(more.length > 0, why); assert.ok(days.length === 4 || more.length === 2, `the end of the week comes last: ${why}`);
  }
  /* A tap on a day opens the weather service. The moon and the light have no sensor. */
  const { all, says } = await ground(2, [1440, 900]); same(all.map((k) => k.dataset.e || ''), says.map((t) => (DAY.test(t) ? 'weather.home' : '')));
});

test('five and six plants keep the ground for themselves, and four on a phone', async () => {
  for (const [n, box] of [[5, [1440, 900]], [6, [1440, 900]], [4, [390, 844]], [6, [390, 844]]]) { const q = await ground(n, box), why = `${n} plants, ${box}`, gaps = q.at.slice(1).map((x, i) => x - q.at[i]); assert.equal(q.shelf, undefined, why); assert.equal(q.scene.shelf, null, why); assert.equal(q.at.length, n, why); assert.ok(Math.max(...gaps) - Math.min(...gaps) < 3, `${why}: ${gaps}`); if (box[0] > 1000) assert.equal(q.sky, 1, why); }
});

test('a few plants on a phone: three days, or the moon when there is no room for them', async () => {
  const two = await ground(2, [390, 844]); same(two.says.map((t) => t.slice(-3)), ['Sat', 'Sun', 'Mon']); assert.equal(two.sky, 0); const three = await ground(3, [390, 844]); assert.ok(three.all.length > 0 && !three.says.some((t) => DAY.test(t)), `${three.says}`); assert.equal(three.sky, 1, 'then the days stay in the sky');
  /* The pictures stand above the words, so the ground is a bit higher than with more plants */
  const many = await ground(4, [390, 844]); near(two.G.soil - many.G.soil, 20, 0.01); for (const q of [two, three]) { assert.ok(q.shelf[0] > q.labels.at(-1)[1], `${q.says}`); assert.ok(q.shelf[1] <= 373); }
});

test('only what is wanted stands on the ground, and nothing twice', async () => {
  const parts = (...without) => ({ parts: LIB.landscape.OPTIONS.parts.filter((p) => !without.includes(p)) }), says = async (c, more) => (await ground(2, [1440, 900], { c, ...more })).says.join(', ');
  assert.ok(!/°/.test(await says(parts('forecast')))); assert.ok(!/moon/i.test(await says(parts('moon')))); assert.ok(!/Daylight/.test(await says(parts('sun')))); assert.match(await says(parts('forecast', 'moon')), /^17 h 13 min Daylight$/);
  const none = await ground(2, [1440, 900], { c: parts('forecast', 'moon', 'sun') }); assert.equal(none.shelf, undefined); assert.ok(none.at[1] - none.at[0] < 183 * none.G.k, 'the plants stand close together all the same');
  /* The sky names the moon when it is up. When it isn't, the ground does. */
  const up = await ground(2, [1440, 900], { w: SCENES.frost }); assert.match(up.text, /90% lit/); assert.ok(!/90% W/.test(up.says.join()), `${up.says}`); assert.match(up.says.join(), /January 22 Full moon/); assert.match(await says(parts('forecast'), { w: SCENES.winter }), /^83% Waning gibbous, January 22 Full moon, 7 h 0 min Daylight$/);
  /* The words come in every language, the values in every unit */
  assert.match(await says({}, { w: SCENES.storm, o: { language: 'it' } }), /° Mar, .*28 agosto Luna piena/); assert.match(await says({}, { w: SCENES.heat, o: { us: true } }), /^9\d° \d\d° Thu/);
});

test('long names of plants get more room, and the rest ends with dots', async () => {
  const cuts = (q) => q.card.shadowRoot.querySelectorAll('.plant').map((k) => parseFloat(k.querySelector('span').attributes.style.match(/max-width:(\d+)px/)[1])), names = ['Olive tree by the front door', 'Monstera in the living room'], short = await ground(2, [1440, 900]), long = await ground(2, [1440, 900], { names }), phone = await ground(2, [390, 844], { names });
  assert.ok(long.at[1] - long.at[0] > short.at[1] - short.at[0]); assert.ok(cuts(long).every((c, i) => c >= names[i].length * 7), `${cuts(long)}`); assert.equal(long.sky, 0, 'the days are still on the ground');
  assert.ok(cuts(phone).every((c) => c > 70 && c < 100), `${cuts(phone)}`); assert.equal(phone.says.length, 3); const some = await ground(2, [390, 844], { names: ['Strawberries', 'Peperoncini'] }); assert.ok(cuts(some).every((c) => c > 83), `${cuts(some)}`);
});

/* ---- Settings ---- */
test('plants: a sensor, or a line with more', async () => {
  const [one, two] = ['sensor.sample_1_soil_moisture', 'sensor.sample_2_soil_moisture'], r = await draw('dial', { day: 9 }, { plants: [one, { entity: two, name: 'Chili', plant: 'chili', dry_below: 90 }] }); same(r.D.plants.map((p) => p.name), ['Sample 1', 'Chili']); assert.equal(r.D.plants[1].dry, true); assert.match(r.D.plants[1].svg, /<path/);
  /* A plant on a shelf has a pot here, too, only without the shelf */
  const alone = async (p) => (await draw('dial', { day: 9 }, { plants: [{ entity: one, plant: 'rose', ...p }] })).D.plants[0].svg, pot = await alone({ place: 'pot' }); assert.equal(await alone({ mount: 'shelf' }), pot); assert.notEqual(await alone({}), pot);
  for (const name of DASHBOARD) { const card = new (classOf(name))(); assert.throws(() => card.setConfig({ plants: Array(7).fill(one) }), /plants: 7 are too many/); assert.throws(() => card.setConfig({ plants: one }), /plants: use a list/); assert.throws(() => card.setConfig({ events: 'loud' }), /events: "loud" is not valid\. Use one of: full, join, line/); assert.throws(() => card.setConfig({ parts: ['moon', 'snow'] }), /parts: "snow"/); assert.throws(() => card.setConfig(), /Invalid/); }

});

/* The settings of a card, with Home Assistant around them: what the settings send comes back to them */
function settings(name, hass, config) {
  const type = `custom:mai-ha-${name}-card`, e = new (home.registry.get(`mai-ha-${name}-card-editor`))(), r = { type, e, sent: 0, first: JSON.parse(JSON.stringify({ type, ...(config || classOf(name).getStubConfig(hass)) })), get forms() { return e.children.filter((n) => n.localName === 'ha-form'); } };
  e.dispatchEvent = (ev) => { r.sent++; r.saved = JSON.parse(JSON.stringify(ev.detail.config)); e.setConfig(r.saved); }; e.setConfig(r.first); e.hass = hass; return r;
}
const fieldsOf = (schema) => schema.flatMap((s) => [s, ...fieldsOf(s.schema || [])]), change = (form, o) => form.fire('value-changed', { value: { ...form.data, ...o } });
const labelled = (form, why) => { for (const s of fieldsOf(form.schema)) { if (s.name) { const label = form.computeLabel(s); assert.ok(label && !/undefined|_/.test(label), `${why} ${s.name}: ${label}`); } for (const o of (s.selector && s.selector.select && s.selector.select.options) || []) assert.ok(o.label && !/undefined|_/.test(o.label), `${why} ${s.name}: ${o.value}`); } };

test('the editor saves short YAML', () => {
  for (const name of DASHBOARD) for (const language of ['en', 'it']) {
    const { hass } = Whole.make({}, { language }), r = settings(name, hass), [top, texts] = r.forms; for (const f of r.forms) labelled(f, `${name} ${language}`);
    const known = new Set(r.forms.flatMap((f) => fieldsOf(f.schema)).map((s) => s.name)); for (const k of [...Object.keys(LIB[name].DEFAULTS), ...Object.keys(LIB[name].SENSORS)]) assert.ok(known.has(k) || k === 'plants', `${name} ${k}`);
    change(top, {}); same(r.saved, r.first); change(texts, {}); same(r.saved, r.first); change(top, { height: '900', events: 'join', name: 'Garden' }); same(r.saved, { ...r.first, height: 900, events: 'join', name: 'Garden' });
    /* The second form knows what the first one did, and the other way around */
    const [word] = fieldsOf(texts.schema).filter((s) => s.name && s.name !== 'texts'); change(texts, { texts: { [word.name]: 'Hello' } }); change(top, { height: 'auto' }); same(r.saved, { ...r.first, events: 'join', name: 'Garden', texts: { [word.name]: 'Hello' } });
  }
});

/* The list of plants, as somebody uses it. The plants card has the same one. */
test('plants in the settings: open one, move it, take it out, add another', () => {
  for (const [name, most] of [['landscape', 6], ['dial', 6], ['plant', 5]]) for (const language of ['en', 'it']) {
    const why = `${name} ${language}`, { hass } = Whole.make({}, { language }), r = settings(name, hass), root = r.e.querySelector('.plants').shadowRoot, rows = () => root.querySelectorAll('details'), start = r.first.plants, { plants: _, ...others } = r.first;
    const press = (i, what) => { const button = rows()[i].querySelectorAll('[data-do]').find((n) => n.dataset.do === what); assert.ok(button.attributes.title && button.attributes['aria-label'], why); rows()[i].fire('click', null, { target: { closest: () => button } }); }, add = (entity) => change(root.querySelector('.add ha-form'), { add: entity }), title = () => root.querySelector('.h span').textContent, plants = () => (r.saved.plants || []).map((p) => (typeof p === 'string' ? { entity: p } : p)), ids = () => plants().map((p) => p.entity), entity = (p) => p.entity || p;
    /* Everyone that the card found has a line of its own, closed */
    assert.ok(start.length >= 3, why); assert.equal(rows().length, start.length); assert.equal(title(), `${start.length} / ${most}`); assert.ok(rows().every((d) => !d.open)); for (const d of rows()) labelled(d.querySelector('ha-form'), why); same(rows()[0].querySelector('b').textContent, 'Sample 1'); assert.match(rows()[0].querySelector('small').textContent, /^\d+%, .+, /);
    /* Take one out, move one, give one a name. The rest of the card stays as it is. */
    press(1, 'remove'); const left = start.map(entity).filter((id, i) => i !== 1); same(ids(), left); assert.equal(rows().length, left.length); press(0, 'down'); same(ids(), [left[1], left[0], ...left.slice(2)]); press(1, 'up'); same(ids(), left);
    const form = rows()[0].querySelector('ha-form'); rows()[0].open = true; change(form, { name: 'Basil' }); same(plants()[0], { entity: left[0], name: 'Basil' }); assert.equal(rows()[0].querySelector('b').textContent, 'Basil'); assert.ok(rows()[0].open && rows()[0].querySelector('ha-form') === form, `${why}: the form stays open`);
    /* An empty sensor is nobody's wish: the bin takes a plant out */
    const { sent } = r; change(form, { entity: undefined }); assert.equal(r.sent, sent); const { plants: __, ...same_ } = r.saved; same(same_, others);
    /* One more, open right away. When it's full, the field goes and a line says so. */
    add('sensor.station_outdoor_humidity'); same(ids(), [...left, 'sensor.station_outdoor_humidity']); same(rows().map((d) => !!d.open), [...left.map(() => false), true]); while (ids().length < most) { assert.ok(!root.querySelector('.add').hidden && root.querySelector('.full').hidden, why); add('sensor.station_uv_index'); }
    assert.ok(root.querySelector('.add').hidden && !root.querySelector('.full').hidden, why); assert.match(root.querySelector('.full').lines.join(), new RegExp(`\\b${most}\\b`)); add('sensor.station_uv_index'); assert.equal(ids().length, most);
    /* Without plants it stays without plants, also when somebody opens the settings again */
    while (rows().length) press(0, 'remove'); same(r.saved, name === 'plant' ? { ...others, plants: [] } : others); assert.equal(title(), `0 / ${most}`); const again = settings(name, hass, r.saved); assert.equal(again.e.querySelector('.plants').shadowRoot.querySelectorAll('details').length, 0); assert.equal(again.sent, 0);
  }
});

test('plants in the settings: only what the picture can show', () => {
  const { hass } = Whole.make(), entity = 'sensor.sample_1_soil_moisture', names = (name, p) => fieldsOf(settings(name, hass, { plants: [{ entity, ...p }] }).e.querySelector('.plants').shadowRoot.querySelector('details ha-form').schema).map((s) => s.name).filter(Boolean), line = (name, p) => settings(name, hass, { plants: [{ entity, ...p }] }).e.querySelector('.plants').shadowRoot.querySelector('small').textContent;
  for (const name of DASHBOARD) { const pot = names(name, { plant: 'rose', place: 'pot' }); assert.ok(['entity', 'name', 'plant', 'place', 'color', 'pot_color', 'dry_below'].every((k) => pot.includes(k)), pot.join()); assert.ok(!pot.includes('mount') && !pot.includes('message')); /* Leaves that hang always get a tall vase */ assert.ok(!names(name, { plant: 'ivy' }).includes('place')); assert.match(line(name, { plant: 'ivy' }), /, Ivy, Tall vase$/); }
  assert.ok(['place', 'mount', 'message'].every((k) => names('plant', { plant: 'ivy' }).includes(k))); assert.doesNotMatch(line('plant', { plant: 'ivy' }), /Tall vase/);
});

test('every text has its place in the editor', () => { for (const name of DASHBOARD) assert.deepEqual(Object.values(LIB[name].TEXT_GROUPS).flat().sort(), Object.keys(LIB[name].TEXTS.en).sort()); });

test('they only read, and ask again only every 5 minutes', async () => {
  for (const name of DASHBOARD) {
    const asked = [], r = await draw(name, SCENES.storm, {}, { change: (h) => { const ask = h.callWS; h.callWS = (q) => { asked.push(q.type); return ask(q); }; h.callService = () => { throw new Error('a dashboard never changes anything'); }; } }), first = asked.length; assert.ok(first >= 1 && first <= 3, `${name} ${first}`); assert.ok(asked.every((t) => /^(recorder\/statistics|history\/history)_during_period$/.test(t)), asked.join());
    r.card._update(); r.card.hass = { ...r.hass }; for (let i = 0; i < 4; i++) await rest(); assert.equal(asked.length, first, name); r.card.previewNow = r.now + 6 * MIN; r.card._update(); for (let i = 0; i < 4; i++) await rest(); assert.ok(asked.length > first && asked.length <= first * 2, name);
  }
});

test('new values come in without a new question', async () => {
  const r = await draw('landscape'), id = r.card._config.temp_entity; r.card.previewNow = r.now + MIN; r.card.hass = { ...r.hass, states: { ...r.hass.states, [id]: { ...r.hass.states[id], state: '25.5', last_updated: new Date(r.now + MIN).toISOString() } } }; for (let i = 0; i < 4; i++) await rest(); near(r.card.D.temp.now, 25.5); near(r.card.D.temp.max, 25.5); assert.match(words(r.card), /25\.5°/);
  const plant = r.card._plants[0].entity; r.card.hass = { ...r.card._hass, states: { ...r.card._hass.states, [plant]: { ...r.hass.states[plant], state: '91' } } }; for (let i = 0; i < 4; i++) await rest(); assert.equal(r.card.D.plants[0].wet, 91);
});
