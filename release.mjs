// Gives main its next number: node release.mjs
// GitHub runs this after the tests, for every push to main. The number is the one in bundle.json when that one is new, otherwise the last one
// goes up at the end: 0.2.0, 0.2.1, 0.2.2. The cards are built with it, and the release that comes out shows up in the Marketplace (HACS).
// What stands under "Next" in CHANGELOG.md becomes its notes.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const here = (path) => new URL(path, import.meta.url), read = (path) => readFileSync(here(path), 'utf8');

/* ---- Numbers ---- */
export function newer(a, b) {
  const [x, y] = [a, b].map((v) => v.split('.').map(Number)), i = x.findIndex((n, k) => n !== y[k]);
  return i >= 0 && x[i] > y[i];
}
export const highest = (list) => list.reduce((a, b) => (a === null || newer(b, a) ? b : a), null);
/* taken: the numbers that are out already */
export function nextNumber(version, taken) {
  const last = highest(taken);
  if (last === null || newer(version, last)) return version;
  const [a, b, c] = last.split('.').map(Number);
  return `${a}.${b}.${c + 1}`;
}

/* ---- What's new ---- */
/* The top of the page, then one piece for each version */
const pieces = (log) => log.split(/^(?=## )/m), body = (piece) => piece.replace(/^## .*(\n|$)/, '').trim();
/* "Next" gets its number and the date. When nobody wrote anything there, the titles of the commits have to do. */
export function number(log, version, date, titles = []) {
  const [top, ...rest] = pieces(log), i = rest.findIndex((piece) => /^## next\s*$/im.test(piece.split('\n')[0])), next = i < 0 ? '' : body(rest.splice(i, 1)[0]);
  const notes = next || [...new Set(titles)].map((title) => `- ${title}`).join('\n') || '- Small repairs';
  return `${[top.trimEnd(), `## ${version}, ${date}\n\n${notes}`, ...rest.map((piece) => piece.trimEnd())].join('\n\n')}\n`;
}
export const notesOf = (log, version) => { const piece = pieces(log).find((p) => p.startsWith(`## ${version},`)); return piece ? body(piece) : ''; };

/* ---- On GitHub ---- */
/* HACS writes the title of a release behind its tag when the two differ ("v0.6.1 - 0.6.1"). These have their number as title, as all did up to 0.6.3. */
export const doubled = (releases) => releases.filter(({ tagName, name }) => tagName === `v${name}`).map(({ tagName }) => tagName);

function release() {
  const run = (command, ...args) => execFileSync(command, args, { cwd: here('./'), encoding: 'utf8', maxBuffer: 2 ** 28, stdio: ['ignore', 'pipe', 'inherit'] }), git = (...args) => run('git', ...args).trim();
  const taken = () => git('tag', '--list', 'v*').split('\n').filter((tag) => /^v\d+\.\d+\.\d+$/.test(tag)).map((tag) => tag.slice(1)), main = () => git('ls-remote', 'origin', 'refs/heads/main').split(/\s/)[0], start = git('rev-parse', 'HEAD');
  /* Somebody pushed again in the meantime? Then the run of that push takes care of everything. */
  if (main() === start) {
    const last = highest(taken()), version = nextNumber(JSON.parse(read('bundle.json')).version, taken()), tag = `v${version}`, date = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date());
    const titles = git('log', '--no-merges', '--format=%s', last === null ? 'HEAD' : `v${last}..HEAD`).split('\n').filter((title) => title && !/^(Build the cards|Version \d)/.test(title));
    writeFileSync(here('bundle.json'), read('bundle.json').replace(/("version":\s*")[^"]*/, `$1${version}`));
    writeFileSync(here('CHANGELOG.md'), number(read('CHANGELOG.md'), version, date, titles));
    run(process.execPath, 'build.mjs');
    git('add', '--all', 'dist', 'dev/index.html', 'hacs.json', 'README.md', 'bundle.json', 'CHANGELOG.md');
    git('-c', 'user.name=github-actions[bot]', '-c', 'user.email=41898282+github-actions[bot]@users.noreply.github.com', 'commit', '--message', `Version ${version}`);
    git('tag', tag);
    try { git('push', '--atomic', 'origin', 'HEAD:main', tag); } catch (error) { if (main() === start) throw error; git('tag', '--delete', tag); }
  }
  /* The release of the newest number. It may be missing from an earlier run that got stuck right here, so everything comes from the tag. */
  const version = highest(taken()), tag = `v${version}`, { file } = JSON.parse(run('git', 'show', `${tag}:bundle.json`)), path = join(mkdtempSync(join(tmpdir(), 'cards-')), file);
  try { return `${run('gh', 'release', 'view', tag, '--json', 'url', '--jq', '.url').trim()} is out already.`; } catch { /* not yet */ }
  for (const old of doubled(JSON.parse(run('gh', 'release', 'list', '--limit', '200', '--json', 'tagName,name'))).reverse()) run('gh', 'release', 'edit', old, '--title', old);
  writeFileSync(path, run('git', 'show', `${tag}:dist/${file}`));
  return run('gh', 'release', 'create', tag, path, '--verify-tag', '--title', tag, '--notes', notesOf(run('git', 'show', `${tag}:CHANGELOG.md`), version) || version).trim();
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) console.log(release());
