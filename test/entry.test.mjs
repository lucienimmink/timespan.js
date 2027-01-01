import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

const require = createRequire(import.meta.url);
const timespan = require('..');

const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

test('digital', () => {
  assert.equal(timespan(1000), '00:01');
  assert.equal(timespan(MINUTE + 5000), '01:05');
  assert.equal(timespan(HOUR), '01:00:00');
  assert.equal(timespan(DAY + HOUR), '1 day, 01:00:00');
  assert.equal(timespan(DAY + 5 * MINUTE), '1 day, 00:05:00');
});

test('humanized', () => {
  assert.equal(timespan(HOUR, true), '1 hr');
  assert.equal(timespan(30 * 1000, true), '30 secs');
  assert.equal(timespan(500, true), '0 secs');
  assert.equal(timespan(DAY + HOUR, true), '1 day, 1 hr');
});

test('any locale', () => {
  assert.equal(timespan(DAY + HOUR, true, 'nl-NL'), '1 dag, 1 uur');
  // Locales may use non-breaking spaces between number and unit
  const french = timespan(DAY + HOUR, true, 'fr').replace(/\s/g, ' ');
  assert.equal(french, '1 j et 1 h');
});

test('negative and empty values', () => {
  assert.equal(timespan(-5000), '-00:05');
  for (const value of [0, NaN, Infinity, undefined]) {
    assert.equal(timespan(value), '');
  }
});
