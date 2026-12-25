const test = require('node:test');
const assert = require('node:assert/strict');
const validator = require('validator');
test('synthetic email validation', () => {
  assert.equal(validator.isEmail('fixture@example.invalid'),true);
  assert.equal(validator.isEmail('not-an-email'),false);
});
