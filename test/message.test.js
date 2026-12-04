const { test } = require('node:test');
const assert = require('node:assert/strict');
const greeting = require('../src/message');

test('returns the greeting', () => {
  assert.equal(greeting(), 'Deliberately broken expectation');
});
