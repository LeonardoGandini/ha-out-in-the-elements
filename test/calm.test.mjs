// Calm Elements, the looks Lines and Paper: every card draws them in every weather, nothing moves, and switched off all is as before.
import test from 'node:test';
import assert from 'node:assert/strict';
import { build } from '../build.mjs';
import { read, rest } from './browser.mjs';
import { openPage } from './page.mjs';

const home = openPage(build()), { SCENES } = home.demo.Whole, NAMES = ['solar', 'lunar', 'temperature', 'wind', 'rain', 'lightning', 'plant', 'forecast'], LOOKS = ['lines', 'paper'];
const classOf = (name) => home.registry.get(`mai-ha-${name}-card`), svg = (r) => { const n = r.card.shadowRoot.all.find((k) => !k.hidden && k.html && /class="art"|^<svg viewBox="0 0 \d+ \d+" width/.test(k.html)); return n ? n.html.slice(n.html.indexOf('<svg viewBox="0 0')) : ''; };

async function draw(name, scene, config = {}, o = {}, width = 400, change) {
  const Card = classOf(name), { hass, now } = home.demo.Whole.make(SCENES[scene], o), card = new Card(); if (change) change(hass);
  card.box = [width, 0]; card._width = width; card.previewNow = now; card.setConfig({ ...(Card.getStubConfig ? Card.getStubConfig(hass) : {}), ...config }); card.hass = hass;
  for (let i = 0; i < 9; i++) await rest();
  return { card, hass, box: card.shadowRoot.querySelector('ha-card') };
}
const clean = (html, why) => { assert.ok(!/NaN|undefined|null|Infinity|\[object/.test(html), `${why}: ${(html.match(/.{0,80}(NaN|undefined|null|Infinity|\[object).{0,40}/) || [])[0]}`); };

for (const name of NAMES) test(`${name}: both looks draw, in every weather and at every size`, async () => {
  let n = 0;
  for (const calm_elements of LOOKS) for (const scene of Object.keys(SCENES)) {
    const width = [400, 260, 600, 340][n % 4], o = { language: n % 2 ? 'it' : 'en', us: n % 3 === 0, place: n % 5 ? 'edinburgh' : 'milano', dark: n % 4 === 1 }, r = await draw(name, scene, { calm_elements }, o, width), why = `${name} ${calm_elements} ${scene} ${width} ${JSON.stringify(o)}`; n++;
    assert.ok((r.box.dataset.calm || '').includes(calm_elements), why);
    /* Lightning in Lines and the plants are drawn by their cards */
    if (!(name === 'lightning' && calm_elements === 'lines') && name !== 'plant') { assert.match(svg(r), /^<svg viewBox="0 0 \d+ \d+"/, why); assert.ok(svg(r).length > 400, why); }
    clean(r.card.shadowRoot.all.map((k) => `${k.html || ''} ${k.attributes.d || ''} ${k.attributes.style || ''}`).join(' '), why);
    /* Only a night in the sky that somebody opened moves */
    assert.ok(!r.card._raf, `${why}: nothing moves`);
  }
});

test('off by default, and off again all is as before', async () => {
  for (const name of NAMES) {
    assert.equal(classOf(name).lib.DEFAULTS.calm_elements, 'none', name); const r = await draw(name, 'summer'), { _config } = r.card, before = svg(r); assert.ok(!r.box.dataset.calm, name);
    for (const calm_elements of [...LOOKS, 'none']) { r.card.setConfig({ ..._config, calm_elements }); for (let i = 0; i < 5; i++) await rest(); }
    assert.ok(!r.box.dataset.calm, `${name} is still calm`); assert.equal(svg(r), before, `${name} looks different`); assert.ok(!r.card.shadowRoot.all.some((k) => k.names.has('quiet')), name);
    assert.throws(() => new (classOf(name))().setConfig({ calm_elements: 'loud' }), /calm_elements/, name);
  }
});

test('the back of a card has the same look', async () => {
  for (const name of NAMES.filter((k) => k !== 'forecast')) for (const calm_elements of LOOKS) {
    const r = await draw(name, 'winter', { calm_elements, weather_entity: 'weather.home', motion: 'still' }); r.card._turn.turn(true, true); for (let i = 0; i < 5; i++) await rest();
    assert.equal(r.card._turn.back._config.calm_elements, calm_elements, name);
  }
});

test('a sensor without a value leaves no broken picture', async () => {
  for (const name of NAMES) for (const calm_elements of LOOKS) {
    const r = await draw(name, 'summer', { calm_elements }, {}, 400, (hass) => { for (const s of Object.values(hass.states)) if (/^sensor/.test(s.entity_id || 'sensor')) s.state = 'unavailable'; }); clean(svg(r), `${name} ${calm_elements}`);
  }
});

test('the settings offer it first, with a name for every choice, and the docs know it', () => {
  for (const lang of ['en', 'it']) { const E = JSON.parse(read(`../translations/${lang}.json`)).editor.all; for (const k of ['calm_elements', 'calm_elements_none', 'calm_elements_lines', 'calm_elements_paper', 'calm_elements_help']) assert.ok(E[k], `${lang} ${k}`); }
  for (const name of NAMES) assert.match(read(`../docs/${name}/options.md`), /^\| `calm_elements` \| `none`, `lines`, `paper` \| `none` \|/m, name);
});

/* ---- The forecast in color ---- */
const HUES = ['icons', 'warm', 'temperature'], signs = (r) => r.card.shadowRoot.all.find((k) => k.id === 'hd').innerHTML;
test('the forecast in color: only in the calm looks, in every weather', async () => {
  let n = 0;
  for (const calm_elements of LOOKS) for (const forecast_color of HUES) for (const scene of Object.keys(SCENES)) {
    const width = [400, 300, 600][n % 3], focus = ['all', 'temperature', 'wind', 'rain', 'sun', 'moon', 'lightning', 'plants'][n % 8], why = `${calm_elements} ${forecast_color} ${scene} ${focus} ${width}`; n++;
    const r = await draw('forecast', scene, { calm_elements, forecast_color, focus }, { dark: n % 2 === 0 }, width), html = svg(r); clean(html + signs(r), why);
    if (focus !== 'moon') assert.match(html, /var\(--(sun|sunl|cld|rn|sn|wd|fg)\)/, `${why}: colored signs`);
    assert.equal(/id="mai-days"/.test(html), forecast_color !== 'icons' && ['all', 'temperature', 'plants'].includes(focus), `${why}: colored lines`);
  }
  const plain = await draw('forecast', 'summer', { calm_elements: 'lines' }), quiet = svg(plain); assert.ok(!/--(sun|cld|hi)\b/.test(quiet), 'quiet without the option');
  const scene = await draw('forecast', 'summer', { forecast_color: 'warm' }); assert.equal(svg(scene), '', 'nothing for the other looks');
  for (const name of NAMES) { assert.equal(classOf(name).lib.DEFAULTS.forecast_color, 'none', name); assert.throws(() => new (classOf(name))().setConfig({ forecast_color: 'loud' }), /forecast_color/, name); }
});

test('the back of every card takes the colors along', async () => {
  for (const name of NAMES.filter((k) => k !== 'forecast')) {
    const r = await draw(name, 'winter', { calm_elements: 'paper', forecast_color: 'warm', weather_entity: 'weather.home', motion: 'still' }); r.card._turn.turn(true, true); for (let i = 0; i < 5; i++) await rest();
    assert.equal(r.card._turn.back._config.forecast_color, 'warm', name);
  }
});

test('every card offers the colors, in both languages, and the docs know them', () => {
  for (const lang of ['en', 'it']) { const E = JSON.parse(read(`../translations/${lang}.json`)).editor.all; for (const k of ['forecast_color', 'forecast_color_help', ...['none', ...HUES].map((v) => `forecast_color_${v}`)]) assert.ok(E[k], `${lang} ${k}`); }
  for (const name of NAMES) assert.match(read(`../docs/${name}/options.md`), /^\| `forecast_color` \| `none`, `icons`, `warm`, `temperature` \| `none` \|/m, name);
});
