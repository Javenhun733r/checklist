const test = require('node:test');
const assert = require('node:assert');
const { parseItems } = require('./checklist.js');

test('parseItems keeps valid items and survives bad data', () => {
  const saved = [{ text: 'a', done: true }, { text: 'b', done: false }];
  assert.deepStrictEqual(parseItems(JSON.stringify(saved)), saved);
  assert.deepStrictEqual(parseItems('[null, {"done":true}, {"text":"c"}]'), [{ text: 'c', done: false }]);
  for (const bad of [null, '', '{oops', '{}', '5']) assert.deepStrictEqual(parseItems(bad), []);
});
