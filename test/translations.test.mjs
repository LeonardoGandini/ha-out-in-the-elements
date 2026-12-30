import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { CARDS, DASHBOARD, LANGUAGES, WEATHER, build, words } from '../build.mjs';
import { check, load } from './translations.mjs';
import { open, read, rest, station } from './browser.mjs';

const files = load(), clone = (o) => JSON.parse(JSON.stringify(o)), json = (o) => JSON.stringify(o, null, 2);
/* German as a copy of the English file, after a change to its words or to its text */
const german = (change = () => {}, text = (t) => t) => { const o = words('en'); o.language = 'Deutsch'; change(o); return { 'en.json': files['en.json'], 'de.json': text(json(o)) }; };
const lineOf = (text, part) => text.split('\n').findIndex((l) => l.includes(part)) + 1;

test('every file in translations/ fits', () => {
  const { notes, table } = check(files); assert.deepEqual(notes.filter((n) => n.stop), [], 'node test/translations.mjs shows where');
  assert.deepEqual(table.map((r) => r.file), LANGUAGES.map((l) => `${l}.json`)); assert.equal(LANGUAGES[0], 'en'); assert.equal(table[0].missing.length, 0);
  /* The cards don't use long dashes in the two languages that the project looks after */
  for (const l of ['en', 'it']) assert.ok(!/\u2014/.test(files[`${l}.json`]), l);
});

test('a file with a few words is fine, and the table says how far it is', () => {
  const few = { language: 'Deutsch', cards: { solar: { name: 'Sonne' } }, texts: { solar: { sky_clear: 'Klarer Himmel', sky_night: '' } } }, { notes, table } = check({ 'en.json': files['en.json'], 'de.json': json(few) });
  assert.deepEqual(notes, []); assert.equal(table[1].texts, 0); assert.equal(table[1].editor, 0); assert.equal(table[1].cards, Math.floor(100 / Object.values(words('en').cards).flatMap(Object.values).length)); assert.ok(table[1].missing.some(([k]) => k === 'texts.solar.sky_night') && !table[1].missing.some(([k]) => k === 'texts.solar.sky_clear'));
  const copy = check(german((o) => { o.texts.solar.sky_clear = 'Klarer Himmel'; })).table[1], all = Object.values(words('en')).flatMap((p) => (typeof p === 'object' ? Object.values(p).flatMap(Object.keys) : [])).length;
  assert.deepEqual([copy.cards, copy.texts, copy.editor, copy.same], [100, 100, 100, all - 1]);
  /* Windows adds its own line ends and marks */
  assert.deepEqual(check(german(undefined, (t) => `\uFEFF${t.replace(/\n/g, '\r\n')}\r\n`)).notes, []);
});

test('mistakes are found, with their line', () => {
  const one = (all, say, part, stop = true) => { const { notes } = check(all), text = all[Object.keys(all)[1]]; assert.equal(notes.length, 1, JSON.stringify(notes)); assert.match(notes[0].say, say); assert.equal(notes[0].stop, stop); if (part) assert.equal(notes[0].line, lineOf(text, part), notes[0].say); };
  one(german((o) => { o.texts.solar.sky_cleer = 'Klar'; }), /en\.json has no "sky_cleer"/, 'sky_cleer');
  one(german((o) => { o.texts.sonne = {}; }), /en\.json has no "sonne"/, 'sonne'); one(german((o) => { o.more = 1; }), /en\.json has no "more"/, '"more"');
  one(german((o) => { o.texts.solar.detail_night = 'Sonnenaufgang um {aufgang}'; }), /doesn't know \{aufgang\} here\. It knows \{sunrise\}\./, '{aufgang}');
  one(german((o) => { o.texts.solar.detail_night = 'Sonnenaufgang um {sunrise'; }), /has no partner/, 'Sonnenaufgang'); one(german((o) => { o.texts.solar.sky_clear = 'Klar {'; }), /has no partner/, 'Klar {');
  one(german((o) => { o.texts.solar.detail_night = 'Sonnenaufgang'; }), /\{sunrise\} is missing/, 'Sonnenaufgang', false);
  one(german((o) => { o.texts.solar.sky_clear = '<b>Klar</b>'; }), /< or >/, '<b>'); one(german((o) => { o.editor.all.name = 5; }), /between straight quotes/, '"name": 5');
  one(german((o) => { o.texts.solar.points = 'N,O,S,W'; }), /list of 8, with commas/, 'N,O,S,W'); one(german((o) => { o.texts.wind.letters = 'N,O,S,W'; }), /list of 4, with spaces/, 'N,O,S,W');
  one(german((o) => { o.language = 'English'; }), /already the name of en\.json/, '"language"'); one(german((o) => { delete o.language; }), /starts with the name of your language/); one(german((o) => { o.language = '[Deutsch](https://example.com)'; }), /starts with the name/, '"language"'); one(german((o) => { o.texts.solar = 'Sonne'; }), /holds one text for each name/, '"solar": "Sonne"'); one(german((o) => { o.cards.sun = { name: 'Sonne' }; }), /en\.json has no "sun"/, '"sun"');
  one(german(undefined, (t) => t.replace('"sky_cloudy":', '"sky_clear": "Klar",\n      "sky_cloudy":')), /here twice/);
  one(german(undefined, (t) => t.replace('"Cloudy",', '"Cloudy"')), /comma at the end of this line is missing/, '"Cloudy"'); one(german(undefined, (t) => t.replace('"Cloudy"', '“Cloudy”')), /quotes or the colon/, '“Cloudy”');
  one(german(undefined, (t) => t.replace(/"\n(\s*\}\n\s*\}\n\})/, '",\n$1')), /has no comma at the end/); one(german(undefined, (t) => t.trimEnd().slice(0, -1)), /brackets do not match/);
  for (const name of ['german.json', 'DE.json', 'xx.json', 'de.txt', 'pt-br.json']) { const { 'de.json': text, ...rest } = german(); one({ ...rest, [name]: text }, /code of its language/); }
  for (const name of ['pt-BR.json', 'zh-Hans.json', 'es-419.json', 'nb.json', 'gsw.json', 'en-GB.json']) { const { 'de.json': text, ...rest } = german(); assert.deepEqual(check({ ...rest, [name]: text }).notes, [], name); }
});

test('the closest language wins, and missing words show in English', () => {
  const part = (all) => ({ all: { name: 'Title', auto: 'Same' }, solar: { auto: 'Auto', sun: 'Sun' }, ...all }), W = {
    en: { language: 'English', texts: { solar: { a: 'One', b: 'Two' } }, editor: part() }, it: { language: 'Italiano', texts: { solar: { a: 'Uno', b: '' } }, editor: { all: { name: 'Titolo', auto: 'Come' } } },
    'pt-BR': { language: 'Português (Brasil)' }, 'pt-PT': { language: 'Português' }, 'zh-Hans': { language: '简体中文' }, de: { language: 'Deutsch' },
  };
  const w = vm.runInNewContext(`const BUNDLE = {}, WORDS = ${JSON.stringify(W)};\n${read('../src/words.js')}\n({ LANGUAGES, languageName, languageOf, localeOf, wordsOf })`, { Intl, console: { info() {} } });
  assert.deepEqual([...w.LANGUAGES], ['auto', ...Object.keys(W)]); assert.equal(w.languageName('zh-Hans'), '简体中文');
  for (const [wish, code] of Object.entries({ it: 'it', 'it-CH': 'it', IT: 'it', en: 'en', 'en-GB': 'en', 'de-AT': 'de', pt: 'pt-BR', 'pt-PT': 'pt-PT', 'pt-AO': 'pt-BR', 'zh-CN': 'zh-Hans', zh: 'zh-Hans', 'zh-Hant': 'en', 'zh-TW': 'en', fr: 'en', fil: 'en', '': 'en', 'no idea': 'en', constructor: 'en' })) assert.equal(w.languageOf(wish), code, wish);
  assert.equal(w.languageOf(undefined), 'en'); assert.equal(w.languageOf(null), 'en');
  const { TEXTS, EDITOR } = clone(w.wordsOf('solar'));
  assert.deepEqual(TEXTS.it, { a: 'Uno', b: 'Two' }); assert.deepEqual(TEXTS.de, { a: 'One', b: 'Two' });
  /* "auto" means something of its own on this card, so the shared Italian word doesn't fit */
  assert.deepEqual(EDITOR.it, { name: 'Titolo', auto: 'Auto', sun: 'Sun' }); assert.deepEqual(EDITOR.de, { name: 'Title', auto: 'Auto', sun: 'Sun' });
  const locale = (language, own, lang) => w.localeOf({ language, locale: own && { language: own } }, lang);
  assert.equal(locale('en', 'en-GB', 'en'), 'en-GB'); assert.equal(locale('en', 'en-GB', 'it'), 'it'); assert.equal(locale('fr', 'fr', 'en'), 'en'); assert.equal(locale('de-AT', undefined, 'de'), 'de-AT'); assert.equal(locale('zh-Hant', undefined, 'zh-Hans'), 'zh-Hans');
});

test('one more file, and every card speaks and offers that language', async () => {
  const all = Object.fromEntries(LANGUAGES.map((l) => [l, words(l)])), mark = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'object' ? mark(v) : k === 'points' || k === 'letters' ? v : `¡${v}`]));
  const { registry } = open(build({ ...all, tlh: { ...mark(words('en')), language: 'tlhIngan Hol' } }));
  for (const name of [...CARDS, ...WEATHER, ...DASHBOARD]) { const { TEXTS, OPTIONS } = registry.get(`mai-ha-${name}-card`).lib; assert.deepEqual([...OPTIONS.language], ['auto', ...LANGUAGES, 'tlh'], name); for (const [k, v] of Object.entries(TEXTS.tlh)) assert.ok(v.startsWith('¡') || k === 'points' || k === 'letters', `${name}: ${k}`); }
  const Card = registry.get('mai-ha-wind-card'), { hass, now } = station.make({ season: 'storm' }), card = new Card();
  card.previewNow = now; card._width = 400; card.setConfig(Card.lib.findSensors(hass)); card.hass = { ...hass, language: 'tlh' }; await rest(); assert.match(card.shadowRoot.all.hd.innerHTML, /¡/);
  const Editor = registry.get('mai-ha-wind-card-editor'), editor = new Editor(); editor.setConfig({}); editor.hass = { ...hass, language: 'tlh' };
  assert.equal(editor.child.computeLabel({ name: 'show_header' }), '¡Show title and time'); assert.ok(JSON.stringify(editor.child.schema).includes('"label":"tlhIngan Hol"'));
});
