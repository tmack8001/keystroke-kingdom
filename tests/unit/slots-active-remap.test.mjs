// Enforces: INV-175 — js/slots.js header ("independent saved games… no returning
// player ever loses their game") and security.md rule 4 ("localStorage is untrusted
// input… tolerate garbage"): garbage tolerance must never silently switch WHOSE game
// is active. The active pointer names a game; dropping an unreadable game before it
// must shift the pointer, not leave it aimed at the neighbour.
import { test, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { installLocalStorageStub, resetStubs } from '../helpers/stubs.mjs';
import * as Slots from '../../js/slots.js';

beforeEach(() => installLocalStorageStub());
afterEach(() => resetStubs());

const put = (v) => localStorage.setItem('kk-slots', JSON.stringify(v));
const game = (name, furthestLevel) => ({ name, furthestLevel, completed: {} });

test('an unreadable game BEFORE the active one does not move the active pointer onto its neighbour', () => {
  put({ v: 1, active: 1, slots: [null, game('B', 7), game('C', 3)] });
  assert.equal(Slots.activeName(), 'B');
  assert.equal(Slots.getActive(), 0, 'B is now the first readable game');
  assert.equal(Slots.getProgress().furthestLevel, 7);
});

test('the active game itself being unreadable leaves no active game (never a neighbour)', () => {
  put({ v: 1, active: 1, slots: [game('A', 2), 'junk', game('C', 3)] });
  assert.equal(Slots.getActive(), null);
  assert.equal(Slots.activeName(), null);
});

test('a healthy store is unchanged', () => {
  put({ v: 1, active: 1, slots: [game('A', 2), game('B', 7)] });
  assert.equal(Slots.activeName(), 'B');
  assert.equal(Slots.getActive(), 1);
});
