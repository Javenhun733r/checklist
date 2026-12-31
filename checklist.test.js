import test from 'node:test';
import assert from 'node:assert';
import { parseItems } from './checklist.js';

test('parseItems keeps valid items and survives bad data', () => {
  const saved = [{ text: 'a', done: true }, { text: 'b', done: false }];
  assert.deepStrictEqual(parseItems(JSON.stringify(saved)), saved);
  assert.deepStrictEqual(parseItems('[null, {"done":true}, {"text":"c"}]'), [{ text: 'c', done: false }]);
  for (const bad of ['', '{oops', '{}', '5']) assert.deepStrictEqual(parseItems(bad), []);
});

test('products appear on first visit only, not after the list is emptied', () => {
  const first = parseItems(null);
  assert.strictEqual(first.length, 12);
  assert.deepStrictEqual(first[0], { text: 'Тарталетки', done: false });
  assert.deepStrictEqual(parseItems('[]'), []);
});
