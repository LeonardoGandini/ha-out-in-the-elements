// Checks the files in translations/: node test/translations.mjs
// On GitHub it also marks the lines in the pull request and adds a table to the page of the check.
import { appendFileSync, readFileSync, readdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

/* Values a text can use that the English one does without */
const MORE = { 'texts.wind.detail': ['name'], 'texts.wind.detail_up': ['name'], 'texts.wind.detail_down': ['name'] };
/* Lists in one text: how many pieces, and what stands between them */
const LISTS = { 'texts.solar.points': [8, ','], 'texts.lunar.points': [8, ','], 'texts.wind.letters': [4, ' '] };
const valuesOf = (s) => [...new Set(s.match(/\{\w*\}/g) || [])], isPart = (v) => typeof v === 'object' && v !== null && !Array.isArray(v);

/* The line of every name, and the names that come twice */
function linesOf(text) {
  const line = {}, twice = [], path = []; let n = 1, from = 0, name = '', left = true;
  for (const { 0: c, index } of text.matchAll(/"(?:[^"\\]|\\.)*"|[{}:,]/g)) {
    n += text.slice(from, index).split('\n').length - 1; from = index;
    if (c === '{') { path.push(name); left = true; } else if (c === '}') path.pop(); else if (c === ',') left = true; else if (c === ':') left = false;
    else if (left) { name = JSON.parse(c); const key = [...path.slice(1), name].join('.'); if (key in line) twice.push([key, n]); else line[key] = n; }
  }
  return { line, twice };
}

/* What stops a file from being JSON, and where */
function trouble(text) {
  const lines = text.split('\n'), word = /^\s*"(?:[^"\\]|\\.)*"\s*:\s*(?:"(?:[^"\\]|\\.)*"|\{(?:\s*\})?)\s*,?\s*$/;
  for (const [i, l] of lines.entries()) {
    if (!l.trim()) continue;
    if (!word.test(l) && !/^\s*[{}]\s*,?\s*$/.test(l)) return [i + 1, 'Something is off with the quotes or the colon here. The line should look like this: "name": "text",'];
    const next = lines.slice(i + 1).find((q) => q.trim()) || '', comma = /,\s*$/.test(l);
    if (!comma && !/\{\s*$/.test(l) && /^\s*"/.test(next)) return [i + 1, 'The comma at the end of this line is missing.'];
    if (comma && /^\s*\}/.test(next)) return [i + 1, 'The last line of a part has no comma at the end.'];
  }
  return [lines.length, 'The brackets do not match. Compare the end of the file with en.json.'];
}

const nameOf = (code) => { try { return Intl.getCanonicalLocales(code)[0] === code && new Intl.DisplayNames(['en'], { type: 'language', fallback: 'none' }).of(code); } catch { return null; } };

/* files: { "en.json": "…", "it.json": "…" }. Gives back what is wrong, line by line, and how far each language is. */
export function check(files) {
  const notes = [], table = [], names = new Map(), en = JSON.parse(files['en.json']);
  for (const file of Object.keys(files).sort((a, b) => (b === 'en.json') - (a === 'en.json') || (a < b ? -1 : 1))) {
    const text = files[file].replace(/^\uFEFF/, ''), wrong = (line, say) => notes.push({ file, line, say, stop: true });
    if (!/\.json$/.test(file) || !nameOf(file.slice(0, -5))) { wrong(1, 'Name the file after the code of its language, for example de.json, fr.json or pt-BR.json.'); continue; }
    let own; try { own = JSON.parse(text); } catch { wrong(...trouble(text)); continue; }
    if (!isPart(own)) { wrong(1, 'Start with a copy of en.json.'); continue; }
    const { line, twice } = linesOf(text), missing = [];
    for (const [key, n] of twice) wrong(n, `"${key.split('.').pop()}" is here twice. Only one can stay.`);
    if (typeof own.language !== 'string' || !/^[\p{L}\p{M}\p{N} ().,'’·-]{2,40}$/u.test(own.language)) wrong(line.language || 1, 'The file starts with the name of your language, the way you write it: "language": "Deutsch",');
    else if (names.has(own.language)) wrong(line.language, `"${own.language}" is already the name of ${names.get(own.language)}. Write the name of your language, the way you write it.`);
    else names.set(own.language, file);
    for (const k of Object.keys(own)) if (!(k in en)) wrong(line[k], `en.json has no "${k}" here. Leave the names on the left as they are.`);
    const row = { language: own.language, file, missing, same: 0 };
    for (const part of ['cards', 'texts', 'editor']) {
      const cards = isPart(own[part]) ? own[part] : {}; let all = 0, done = 0;
      if (own[part] !== undefined && !isPart(own[part])) wrong(line[part], `"${part}" holds one part for each card. Compare it with en.json.`);
      for (const card of Object.keys(cards)) if (!Object.hasOwn(en[part], card)) wrong(line[`${part}.${card}`], `en.json has no "${card}" here. Leave the names on the left as they are.`);
      for (const [card, words] of Object.entries(en[part])) {
        const mine = isPart(cards[card]) ? cards[card] : {}, at = (k) => line[`${part}.${card}.${k}`];
        if (cards[card] !== undefined && !isPart(cards[card])) wrong(line[`${part}.${card}`], `"${card}" holds one text for each name. Compare it with en.json.`);
        for (const k of Object.keys(mine)) if (!Object.hasOwn(words, k)) wrong(at(k), `en.json has no "${k}" here. Leave the names on the left as they are.`);
        for (const [k, english] of Object.entries(words)) {
          const key = `${part}.${card}.${k}`, t = mine[k]; all++;
          if (t === undefined || t === '') { missing.push([key, english]); continue; }
          if (typeof t !== 'string') { wrong(at(k), 'This should be a text between straight quotes.'); continue; }
          done++; if (t === english && file !== 'en.json') row.same++;
          const known = valuesOf(english), odd = valuesOf(t).filter((v) => !known.includes(v) && !(MORE[key] || []).includes(v.slice(1, -1))), gone = known.filter((v) => !t.includes(v)), [many, between] = LISTS[key] || [];
          if (/[<>]/.test(t)) wrong(at(k), 'Texts can\'t have < or > in them.');
          if (odd.length) wrong(at(k), `The card doesn't know ${odd.join(' and ')} here. ${known.length ? `It knows ${known.join(', ')}.` : 'This text has no values in curly brackets.'}`);
          else if (/[{}]/.test(t.replace(/\{\w+\}/g, ''))) wrong(at(k), 'One of the curly brackets has no partner.');
          else if (gone.length) notes.push({ file, line: at(k), stop: false, say: `${gone.join(' and ')} ${gone.length > 1 ? 'are' : 'is'} missing. The card puts a value there.` });
          if (many && t.split(between).length !== many) wrong(at(k), `This is a list of ${many}, with ${between === ',' ? 'commas' : 'spaces'} between them: ${english}`);
        }
      }
      row[part] = Math.floor((done / all) * 100);
    }
    table.push(row);
  }
  return { notes, table };
}

const FOLDER = new URL('../translations/', import.meta.url);
export const load = () => Object.fromEntries(readdirSync(FOLDER).filter((f) => !f.startsWith('.')).map((f) => [f, readFileSync(new URL(f, FOLDER), 'utf8')]));

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { notes, table } = check(load()), stop = notes.some((n) => n.stop), order = notes.sort((a, b) => b.stop - a.stop), word = (n) => `${n.stop ? '✗' : '!'} translations/${n.file}, line ${n.line}: ${n.say}`;
  const wide = Math.max(...table.map((r) => r.language.length));
  for (const r of table) console.log(`${r.language.padEnd(wide)}  ${r.file.padEnd(12)} names ${String(r.cards).padStart(3)}%  cards ${String(r.texts).padStart(3)}%  settings ${String(r.editor).padStart(3)}%${r.same ? `  ${r.same} texts the same as in English` : ''}`);
  for (const n of order) console.log(word(n));
  if (process.env.GITHUB_ACTIONS) for (const n of order) console.log(`::${n.stop ? 'error' : 'warning'} file=translations/${n.file},line=${n.line},title=Translation::${n.say.replace(/%/g, '%25')}`);
  if (process.env.GITHUB_STEP_SUMMARY) {
    const plain = (s) => String(s).replace(/[&<>|`]/g, (c) => `&#${c.charCodeAt(0)};`);
    appendFileSync(process.env.GITHUB_STEP_SUMMARY, [
      '## Translations', '', '| Language | File | In the card picker | On the cards | In the settings | Same as in English |', '| --- | --- | --- | --- | --- | --- |', ...table.map((r) => `| ${plain(r.language)} | ${r.file} | ${r.cards}% | ${r.texts}% | ${r.editor}% | ${r.file === 'en.json' ? '' : r.same} |`), '',
      ...(order.length ? [stop ? '### Please fix' : '### Please have a look', '', ...order.map((n) => `- **${plain(n.file)}, line ${n.line}:** ${plain(n.say)}`), ''] : ['Everything fits.', '']),
      ...table.filter((r) => r.missing.length).flatMap((r) => [`<details><summary>${plain(r.language)}: ${r.missing.length} texts still show in English</summary>`, '', ...r.missing.map(([k, v]) => `- \`${k}\`: ${plain(v)}`), '', '</details>', '']),
    ].join('\n'));
  }
  if (!stop) console.log('Everything fits.');
  process.exitCode = stop ? 1 : 0;
}
