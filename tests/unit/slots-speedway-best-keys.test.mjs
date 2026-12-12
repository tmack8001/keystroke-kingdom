// Enforces: INV-176 — docs/testing/STRATEGY.md §5 (speedway best carries its lap length).
// A NEW BEST is only fair between laps of the same length, so the keepsake best keeps an
// optional `keys` (integer, within the ghost's own keystroke bound). security.md rule 4:
// storage is untrusted — a bad `keys` is omitted, never a reason to lose the best, and a
// save written before `keys` existed loads unchanged.
import { test, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { installLocalStorageStub, resetStubs } from '../helpers/stubs.mjs';
import * as Slots from '../../js/slots.js';

beforeEach(() => installLocalStorageStub());
afterEach(() => resetStubs());

function withBest(best) {
  localStorage.setItem('kk-slots', JSON.stringify({
    v: 1, active: 0, slots: [{ name: 'OONA', speedway: { monaco: { v: 1, best } } }],
  }));
  return Slots.readSpeedway('monaco');
}

test('a best with keys keeps them', () => {
  assert.deepEqual(withBest({ ms: 61000, at: 5, keys: 120 }).best, { ms: 61000, at: 5, keys: 120 });
});

test('an old-shape best (no keys) loads unchanged, with no keys field', () => {
  assert.deepEqual(withBest({ ms: 61000, at: 5 }).best, { ms: 61000, at: 5 });
});

test('tampered keys are dropped without losing the best', () => {
  for (const keys of [-1, 1e9, 'lots', NaN, {}, [], 1.5e7]) {
    const b = withBest({ ms: 61000, at: 5, keys }).best;
    assert.ok(b && b.ms === 61000, `best survived keys=${String(keys)}`);
    assert.equal('keys' in b, false, `keys=${String(keys)} must be omitted`);
  }
});

test('writeSpeedway round-trips keys on the best', () => {
  localStorage.setItem('kk-slots', JSON.stringify({ v: 1, active: 0, slots: [{ name: 'OONA' }] }));
  Slots.writeSpeedway('monaco', { best: { ms: 50000, at: 9, keys: 88 } });
  assert.equal(Slots.readSpeedway('monaco').best.keys, 88);
});
