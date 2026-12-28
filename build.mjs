// Puts every card into one file: node build.mjs
// With the playground as a website in site/: node build.mjs --site
// The name, the version and the texts for GitHub live in bundle.json. The README repeats the name and the subtitle, and a test checks it.
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, unlinkSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
export const bundle = JSON.parse(read('bundle.json'));

/* Cards that are complete on their own, in the order of the card picker */
export const CARDS = ['solar', 'lunar', 'rain', 'lightning', 'plant'];
/* Cards that share src/weather/shared.js */
export const WEATHER = ['temperature', 'wind'];

export function build() {
  const weather = ['shared.js', ...WEATHER.map((name) => `mai-ha-${name}-card.js`)].map((file) => read(`src/weather/${file}`).trim()).join('\n\n');
  return [
    `/*! ${bundle.name} ${bundle.version}. ${bundle.subtitle}. Testing project, built with AI: AI cooked, human recipe. Built with Claudio :) MIT license. */`,
    ...CARDS.map((name) => read(`src/cards/mai-ha-${name}-card.js`).trim()),
    `{\n${weather}\n}`,
  ].join('\n\n') + '\n';
}
export const hacs = () => `${JSON.stringify({ name: bundle.name, filename: bundle.file, homeassistant: bundle.homeassistant }, null, 2)}\n`;

const here = (path) => new URL(path, import.meta.url);

/* The playground without its repo around it */
function site() {
  rmSync(here('site/'), { recursive: true, force: true });
  cpSync(here('dev/'), here('site/'), { recursive: true });
  cpSync(here('dist/'), here('site/dist/'), { recursive: true });
  for (const path of ['', ...[...CARDS, ...WEATHER].map((name) => `${name}/`)]) { mkdirSync(here(`site/icons/${path}`), { recursive: true }); cpSync(here(`docs/${path}icon.svg`), here(`site/icons/${path}icon.svg`)); }
  writeFileSync(here('site/index.html'), read('dev/index.html').replace('"../dist/', '"dist/').replace('data-icons="../docs"', 'data-icons="icons"'));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const dist = here('dist/'), code = build();
  /* A renamed bundle leaves no old file behind */
  for (const file of readdirSync(dist)) if (file.endsWith('.js') && file !== bundle.file) unlinkSync(new URL(file, dist));
  writeFileSync(new URL(bundle.file, dist), code);
  writeFileSync(here('hacs.json'), hacs());
  writeFileSync(here('dev/index.html'), read('dev/index.html').replace(/"\.\.\/dist\/[^"]+"/, `"../dist/${bundle.file}"`));
  if (process.argv.includes('--site')) site();
  console.log(`dist/${bundle.file} ${bundle.version}, ${Math.round(code.length / 1024)} KB`);
}
