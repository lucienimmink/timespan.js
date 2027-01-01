import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

const require = createRequire(import.meta.url);

test('the package entry exposes the formatter', () => {
  const timespan = require('..');
  assert.equal(timespan(1000), '00:01');
  assert.equal(timespan(3600000), '01:00:00');
});
