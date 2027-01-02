// Puts every card into one file: node build.mjs
// With the playground as a website in site/: node build.mjs --site
// The name, the version and the texts for GitHub live in bundle.json. The README repeats the name and the subtitle, and a test checks it.
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, unlinkSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const here = (path) => new URL(path, import.meta.url), read = (path) => readFileSync(here(path), 'utf8');
export const bundle = JSON.parse(read('bundle.json'));

/* Cards that are complete on their own, in the order of the card picker */
export const CARDS = ['solar', 'lunar', 'rain', 'lightning', 'plant'];
/* Cards that share src/weather/shared.js */
export const WEATHER = ['temperature', 'wind', 'forecast'];
/* The whole station in one picture. They use the calculations and drawings of all the others. */
export const DASHBOARD = ['landscape', 'dial'];

/* Every language with a file in translations/, English first */
export const LANGUAGES = readdirSync(here('translations/')).filter((file) => file.endsWith('.json')).map((file) => file.slice(0, -5)).sort((a, b) => (b === 'en') - (a === 'en') || (a < b ? -1 : 1));
export const words = (language) => JSON.parse(read(`translations/${language}.json`).replace(/^\uFEFF/, ''));
const everyWord = () => Object.fromEntries(LANGUAGES.map((language) => [language, words(language)]));

/* The flags of flag-icons, with the license that has to stay with them */
const flags = () => `/* FLAGS are from flag-icons 7.10.0, https://github.com/lipis/flag-icons, made smaller.\n\n${read('src/flags/LICENSE').trim()}\n*/\nconst FLAGS = ${read('src/flags/flags.json').trim()};`;

/* The words of all languages, the calm looks and the forecast in front, everything in one block: nothing leaks into the page, and the same strict rules everywhere */
const block = (all, ...parts) => [
  '(() => {\n"use strict";',
  `const BUNDLE = ${JSON.stringify({ name: bundle.name, version: bundle.version })};`,
  `const WORDS = {\n${Object.entries(all).map(([language, own]) => `${JSON.stringify(language)}: ${JSON.stringify(own)},`).join('\n')}\n};`,
  read('src/words.js').trim(), read('src/calm.js').trim(), read('src/touch.js').trim(), read('src/room.js').trim(), read('src/forecast.js').trim(), flags(), read('src/flags.js').trim(), '/* What each card can calculate and draw: the dashboards use it */\nconst LIB = {};', ...parts, '})();',
].join('\n\n') + '\n';
const source = (name) => {
  const code = read(`src/cards/mai-ha-${name}-card.js`).trim(), shared = code.replace(/^( *\w+Card\.lib = )\{/m, `$1LIB.${name} = {`);
  if (shared === code) throw new Error(`mai-ha-${name}-card.js has no line "…Card.lib = {", the dashboards need it`);
  return shared;
};

export function build(all = everyWord()) {
  const files = (folder, list) => list.map((file) => read(`src/${folder}/${file}`).trim()).join('\n\n'), own = (names) => names.map((name) => `mai-ha-${name}-card.js`);
  const weather = `${files('weather', ['shared.js', ...own(WEATHER)])}\n\n{\n${files('dashboard', ['shared.js', 'sky.js', 'wind.js', 'feels.js', ...own(DASHBOARD)])}\n}`;
  return `/*! ${bundle.name} ${bundle.version}. ${bundle.subtitle}. Testing project, human recipe cooked with AI. Built with Claudio :) MIT license. */\n\n${block(all, ...CARDS.map(source), `{\n${weather}\n}`)}`;
}
/* One of the CARDS on its own, for the tests */
export const single = (name) => block(everyWord(), source(name));
export const hacs = () => `${JSON.stringify({ name: bundle.name, filename: bundle.file, homeassistant: bundle.homeassistant }, null, 2)}\n`;

/* The README names the languages, each the way it calls itself */
export const readme = () => read('README.md').replace(/(<!-- languages -->)[^]*?(<!-- \/languages -->)/, (all, from, to) => `${from}${Object.values(everyWord()).map((w) => w.language).join(', ')}${to}`);

/* The playground without its repo around it */
function site() {
  rmSync(here('site/'), { recursive: true, force: true });
  cpSync(here('dev/'), here('site/'), { recursive: true });
  cpSync(here('dist/'), here('site/dist/'), { recursive: true });
  for (const path of ['', ...[...CARDS, ...WEATHER, ...DASHBOARD].map((name) => `${name}/`)]) { mkdirSync(here(`site/icons/${path}`), { recursive: true }); cpSync(here(`docs/${path}icon.svg`), here(`site/icons/${path}icon.svg`)); }
  writeFileSync(here('site/index.html'), read('dev/index.html').replace('"../dist/', '"dist/').replace('data-icons="../docs"', 'data-icons="icons"'));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const dist = here('dist/'), code = build();
  /* A renamed bundle leaves no old file behind */
  for (const file of readdirSync(dist)) if (file.endsWith('.js') && file !== bundle.file) unlinkSync(new URL(file, dist));
  writeFileSync(new URL(bundle.file, dist), code);
  writeFileSync(here('hacs.json'), hacs());
  writeFileSync(here('README.md'), readme());
  writeFileSync(here('dev/index.html'), read('dev/index.html').replace(/"\.\.\/dist\/[^"]+"/, `"../dist/${bundle.file}"`));
  if (process.argv.includes('--site')) site();
  console.log(`dist/${bundle.file} ${bundle.version}, ${Math.round(code.length / 1024)} KB`);
}
