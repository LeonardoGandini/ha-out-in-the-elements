import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import vm from 'node:vm';
import { CARDS, DASHBOARD, LANGUAGES, WEATHER, build, bundle, hacs, readme, single, words } from '../build.mjs';
import { open, read, rest, same, station } from './browser.mjs';
import { openPage } from './page.mjs';

const ALL = [...CARDS, ...WEATHER, ...DASHBOARD], TAGS = ALL.map((name) => `mai-ha-${name}-card`), HOME = `LeonardoGandini/${bundle.repository}`, RAW = `https://raw.githubusercontent.com/${HOME}/main/`;

/* A pull request may leave this to GitHub, which builds after the merge */
test('dist and the languages in the README are up to date: run node build.mjs after a change', { skip: process.env.DIST === 'later' }, () => {
  assert.equal(read(`../dist/${bundle.file}`), build()); assert.equal(read('../README.md'), readme());
});

test('the Marketplace and the playground find the file', () => {
  assert.equal(read('../hacs.json'), hacs());
  assert.ok(read('../dev/index.html').includes(`"../dist/${bundle.file}"`), 'the playground loads the same file'); assert.equal(bundle.file, `${bundle.repository}.js`);
});

test('one file without imports or exports, as a script and as a module', () => {
  const code = build(); new vm.Script(code); new vm.Script(`(async () => { "use strict";\n${code}\n})`);
  assert.ok(!/^\s*(import|export)\b/m.test(code.replace(/\/\*[\s\S]*?\*\//g, '')));
  for (const tag of TAGS) assert.ok(code.includes(tag), tag);
});

test('every card and its editor, offered once in the card picker', () => {
  const { registry, window } = open(build());
  assert.deepEqual([...registry.keys()].sort(), TAGS.flatMap((t) => [t, `${t}-editor`]).sort());
  same(window.customCards.map((c) => c.type).sort(), [...TAGS].sort()); for (const c of window.customCards) assert.ok(c.name && c.description && c.preview, c.type);
});

test('the settings of every card end with the version, so an old file in a browser shows at once', () => {
  const { registry } = openPage(build());
  for (const name of ALL) {
    const e = new (registry.get(`mai-ha-${name}-card-editor`))(), said = `${bundle.name} ${bundle.version}. Built with Claudio :)`, last = () => e.children.at(-1).textContent, hass = { states: {}, config: {}, language: 'en', locale: {} };
    e.setConfig({ type: `custom:mai-ha-${name}-card` }); assert.equal(e.children.length, 0, name); e.hass = hass; assert.ok(e.children.length > 1, name); assert.equal(last(), said, name);
    /* Once, also after a change and in another language */
    e.hass = { ...hass, language: 'it' }; e.setConfig({ type: `custom:mai-ha-${name}-card`, language: 'it' }); assert.equal(last(), said, name); assert.equal(e.children.filter((n) => n.textContent === said).length, 1, name);
  }
});

test('no trouble next to the single cards you may still have', () => {
  const code = build(), { window } = open(single('solar'), code, code); assert.equal(window.customCards.filter((c) => c.type === 'mai-ha-solar-card').length, 1); assert.equal(window.customCards.length, TAGS.length);
});

test('a weather card from the bundle draws', async () => {
  const { registry } = open(build()), Card = registry.get('mai-ha-temperature-card'), { hass, now } = station.make({ season: 'summer' }), card = new Card();
  card.previewNow = now; card._width = 400; card.setConfig(Card.lib.findSensors(hass)); card.hass = hass; await rest();
  assert.match(card.shadowRoot.all.hd.innerHTML, /22|21\.8/); assert.match(card._$.feels.innerHTML, /2[789]\.?\d?°/);
});

test('every card has its page in docs', () => {
  for (const name of ALL) for (const page of ['README.md', 'options.md', 'how-it-works.md', 'preview.png', 'icon.png']) assert.ok(existsSync(new URL(`../docs/${name}/${page}`, import.meta.url)), `docs/${name}/${page}`);
});

test('no broken links or pictures in the docs', () => {
  const list = (dir) => readdirSync(new URL(`../${dir}`, import.meta.url)).filter((f) => f.endsWith('.md')).map((f) => `${dir}${f}`), pages = ['README.md', 'CONTRIBUTING.md', 'CHANGELOG.md', ...list('docs/'), ...ALL.flatMap((name) => list(`docs/${name}/`))];
  for (const page of pages) for (const [, a, b] of read(`../${page}`).matchAll(/\]\(([^)#\s]+)[^)]*\)|src="([^"]+)"/g)) {
    const to = a || b, own = to.startsWith(RAW) ? new URL(`../${to.slice(RAW.length)}`, import.meta.url) : /^https?:/.test(to) ? null : new URL(to, new URL(`../${page}`, import.meta.url));
    if (own) assert.ok(existsSync(own), `${page}: ${to}`);
  }
  /* The Marketplace shows the README without its folder, so its pictures need their full address */
  for (const [, a, b] of read('../README.md').matchAll(/!\[[^\]]*\]\(([^)\s]+)\)|src="([^"]+)"/g)) assert.match(a || b, /^https:/, `README picture: ${a || b}`);
});

test('the docs of the weather cards and the dashboards know every option, value and text', () => {
  const { registry } = open(build());
  for (const name of [...WEATHER, ...DASHBOARD]) {
    const { OPTIONS, DEFAULTS, SENSORS, TEXTS } = registry.get(`mai-ha-${name}-card`).lib, page = read(`../docs/${name}/options.md`), row = (k) => page.split('\n').find((l) => l.startsWith(`| \`${k}\``));
    for (const k of [...Object.keys(DEFAULTS), ...Object.keys(SENSORS), ...(OPTIONS.fields || []), ...(OPTIONS.parts || [])]) assert.ok(row(k), `${name}: ${k}`);
    for (const [k, v] of Object.entries(DEFAULTS)) { const cell = row(k).split('|')[3].trim(); assert.equal(cell, k === 'parts' ? 'all' : Array.isArray(v) ? `\`[${v.join(', ')}]\`` : `\`${v}\``, `${name}: default of ${k}`); }
    for (const [k, list] of Object.entries(OPTIONS)) if (k !== 'fields' && k !== 'parts') for (const v of k === 'language' ? ['auto'] : list) assert.ok(row(k).split('|')[2].includes(`\`${v}\``), `${name}: ${k} ${v}`);
    for (const k of Object.keys(TEXTS.en)) if (!/^(field_|force_|no_sensor)/.test(k)) assert.ok(page.includes(`\`${k}\``), `${name}: text ${k}`);
  }
});

test('every card has one name and one line, the same in the README, its page and the card picker', () => {
  const table = Object.fromEntries([...read('../README.md').matchAll(/\[\*\*([^*]+)\*\*\]\(docs\/([a-z-]+)\/README\.md\) \| ([^|]+) \|/g)].map((m) => [m[2], { name: m[1], line: m[3].trim() }])), help = `https://github.com/${HOME}/blob/main/docs`;
  const { window, context, registry } = open(build()), entry = (name) => window.customCards.find((q) => q.type === `mai-ha-${name}-card`); assert.deepEqual(Object.keys(table).sort(), [...ALL].sort());
  for (const name of ALL) {
    const { title, ...own } = registry.get(`mai-ha-${name}-card`).lib.CARD.en, c = entry(name); same(own, table[name], name); assert.equal(title, `Elements - ${own.name}`);
    assert.equal(c.name, title); assert.equal(c.description, own.line); assert.equal(c.documentationURL, `${help}/${name}/README.md`); assert.ok(read(`../docs/${name}/README.md`).includes(`\n# ${title}\n`), `docs/${name}`);
  }
  /* The card picker follows the language of Home Assistant, also when it changes later */
  for (const lang of LANGUAGES) { context.document.querySelector = (q) => (q === 'home-assistant' ? { hass: { language: lang } } : null); for (const name of ALL) assert.equal(entry(name).name, `Elements - ${(words(lang).cards || {})[name]?.name || table[name].name}`, `${lang}: ${name}`); }
  context.document.querySelector = () => null; context.document.documentElement = { lang: 'it' }; assert.equal(entry('solar').name, 'Elements - Sole');
});

test('the texts for GitHub fit its limits and carry the signature', () => {
  const { description, subtitle, topics } = bundle; assert.ok(description.length <= 350, 'at most 350 characters'); assert.ok(description.startsWith(`${subtitle}. `)); assert.ok(description.endsWith('Built with Claudio :)'));
  assert.ok(topics.length <= 20, 'at most 20 topics'); assert.equal(new Set(topics).size, topics.length); for (const t of topics) assert.match(t, /^[a-z0-9][a-z0-9-]{0,49}$/);
});

test('the README is short, keeps its disclaimer and knows the name', () => {
  const text = read('../README.md'), page = read('../dev/index.html'); assert.match(text, /\*\*Human Recipe cooked with AI\.\*\* Built with Claudio/); assert.ok(!/```/.test(text), 'code belongs in docs');
  assert.ok(`\n${text}`.includes(`\n# ${bundle.name}\n\n### ${bundle.subtitle}\n`), 'title and subtitle'); assert.ok(page.includes(`<h1>${bundle.name}</h1>`) && page.includes(bundle.subtitle) && page.includes('Built with Claudio'), 'the same in the playground'); assert.ok(text.includes(`repository=${bundle.repository}&`), 'install button');
  for (const name of ALL) assert.ok(text.includes(`(docs/${name}/README.md)`), name);
});

test('one font for all cards, as the docs say', () => {
  assert.match(read('../docs/fonts.md'), /\n {6}elements-font: "/);
  for (const file of [...CARDS.map((name) => `../src/cards/mai-ha-${name}-card.js`), '../src/weather/shared.js', '../src/dashboard/shared.js']) assert.ok(read(file).includes('var(--elements-font,inherit)'), file);
});

/* The box around a card in there gets as high as the card. On a dashboard and next to the settings nothing is cut. */
test('in the card picker every card has the same height, and nowhere else', async () => {
  const page = openPage(build()), { hass, now } = page.demo.Whole.make(), inside = (localName) => ({ nodeType: 11, host: { localName, nodeType: 1, style: {}, scrollTop: 0, parentNode: page.root } });
  for (const tag of TAGS) {
    const Card = page.registry.get(tag), card = new Card(), put = async (parent) => { card.parentNode = parent; card.connectedCallback(); for (let i = 0; i < 5; i++) await rest(); const { maxHeight, maskImage, overflow } = card.style; card.disconnectedCallback(); return [maxHeight, overflow, !!maskImage]; };
    card.box = [283, 0]; card.previewNow = now; card.setConfig({ type: `custom:${tag}`, ...Card.getStubConfig(hass) }); card.hass = hass;
    const whole = DASHBOARD.some((name) => tag === `mai-ha-${name}-card`);
    for (const name of ['hui-card-picker', 'hui-suggestion-card']) same(await put(inside(name)), ['240px', 'hidden', !whole], `${tag} in ${name}`);
    if (whole) assert.equal(card.shadowRoot.querySelector('ha-card').style.height, '240px', tag);
    for (const name of ['hui-card', 'hui-dialog-edit-card']) same(await put(inside(name)), ['', '', false], `${tag} in ${name}`);
    if (whole) assert.ok(parseFloat(card.shadowRoot.querySelector('ha-card').style.height) >= 600, tag);
  }
});
