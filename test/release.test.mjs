import test from 'node:test';
import assert from 'node:assert/strict';
import { bundle } from '../build.mjs';
import { doubled, highest, newer, nextNumber, notesOf, number } from '../release.mjs';
import { read } from './browser.mjs';

test('numbers go up, the last part first', () => {
  assert.ok(newer('0.2.10', '0.2.9')); assert.ok(newer('1.0.0', '0.99.99')); assert.ok(!newer('0.2.0', '0.2.0')); assert.ok(!newer('0.2.9', '0.10.0'));
  assert.equal(highest(['0.2.9', '0.10.0', '0.2.10']), '0.10.0'); assert.equal(highest([]), null);
  assert.equal(nextNumber('0.2.0', []), '0.2.0', 'the first one'); assert.equal(nextNumber('0.2.0', ['0.2.0']), '0.2.1'); assert.equal(nextNumber('0.2.1', ['0.2.0', '0.2.9', '0.2.10']), '0.2.11', 'a number is never used twice');
  assert.equal(nextNumber('0.3.0', ['0.2.0', '0.2.1']), '0.3.0', 'raised by hand'); assert.equal(nextNumber('0.3.0', ['0.2.0', '0.3.0']), '0.3.1');
});

test('"Next" becomes the number and the date, and the notes of the release', () => {
  const top = "# What's new\n\nHello.\n\n", old = '## 0.2.0, December 29, 2026\n\n- **Plants:** old.\n';
  assert.equal(number(`${top}## Next\n\n- **Wind:** one.\n- Two.\n\n${old}`, '0.2.1', 'January 2, 2027'), `${top}## 0.2.1, January 2, 2027\n\n- **Wind:** one.\n- Two.\n\n${old}`);
  assert.equal(number(`${top}${old}\n## Next\n- Below.`, '0.2.1', 'today'), `${top}## 0.2.1, today\n\n- Below.\n\n${old}`, 'also in the wrong place');
  for (const none of [`${top}${old}`, `${top}## Next\n\n${old}`]) assert.equal(number(none, '0.2.1', 'today', ['Add German', 'Fix the sun', 'Add German']), `${top}## 0.2.1, today\n\n- Add German\n- Fix the sun\n\n${old}`, 'nobody wrote anything');
  assert.match(number(top, '0.2.1', 'today'), /\n- Small repairs\n$/);
  const log = number(`${top}## Next\n\n- New.\n\n${old}`, '0.2.1', 'today'); assert.equal(notesOf(log, '0.2.1'), '- New.'); assert.equal(notesOf(log, '0.2.0'), '- **Plants:** old.'); assert.equal(notesOf(log, '0.2'), '');
});

test('only a title that repeats the number of its tag gets corrected', () => {
  const list = [['v0.6.4', 'v0.6.4'], ['v0.6.3', '0.6.3'], ['v0.6.2', 'Feels like, next to the real one'], ['v0.6.1', ''], ['beta', 'eta'], ['v0.2.0', '0.2.0']].map(([tagName, name]) => ({ tagName, name })); assert.deepEqual(doubled(list), ['v0.6.3', 'v0.2.0']); assert.deepEqual(doubled([]), []);
});

test('the changelog has something about this version', () => {
  const log = read('../CHANGELOG.md'); assert.match(bundle.version, /^\d+\.\d+\.\d+$/); assert.match(log, /^# What's new\n/);
  assert.ok(notesOf(log, bundle.version) || /^## Next\n\n- /m.test(log), bundle.version); assert.ok(!/[–—]/.test(log), 'no long dashes');
  const all = [...log.matchAll(/^## (.*)$/gm)].map((m) => m[1]); for (const [i, title] of all.entries()) assert.match(title, i ? /^\d+\.\d+\.\d+, [A-Z][a-z]+ \d+, \d{4}$/ : /^(Next|\d+\.\d+\.\d+, [A-Z][a-z]+ \d+, \d{4})$/);
});
