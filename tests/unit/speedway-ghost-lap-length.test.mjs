// Enforces: INV-83 — STRATEGY.md §5 "Act 7 — THE SPEEDWAY"; spec
// docs/specs/act7-speed-racing.md §5.5 (race YOUR LAST RUN; "FASTER THAN LAST TIME"
// is only ever shown when TRUE and has no opposite) and INV-88 (EXPERIENCE scales the
// ROAD — a longer lap is MORE play, never a penalty). A lap is N characters, and N is
// not constant across laps (the EXPERIENCE tier; the word draw), so "faster" must be
// judged at the same length: a lap three and a half times longer is not "slower" for
// being long, and a lap at a lower tier is not a "new best" for being short.
// Pure logic over localStorage: unit-level (stubs.mjs only).
import { test, describe, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { installLocalStorageStub, resetStubs } from '../helpers/stubs.mjs';
import * as Slots from '../../js/slots.js';
import * as Ghost from '../../js/speedway/ghost.js';

const SPLITS = 64;
// A lap of `keys` characters at `msPerKey` per character, finishing at keys*msPerKey.
function lap(keys, msPerKey, at) {
  const ms = Math.round(keys * msPerKey);
  return { ms, splits: Array.from({ length: SPLITS }, (_, i) => Math.round((ms * i) / (SPLITS - 1))), keys, acc: 95, at };
}
const commit = (g) => Ghost.commitLap('t', g, { chars: g.keys, cleanRun: 5 });

beforeEach(() => { installLocalStorageStub(); Slots.createSlot('OONA'); });
afterEach(() => { resetStubs(); });

describe('INV-83/88 — laps of different lengths are compared at the same length', () => {
  test('a longer lap driven at a better pace is FASTER than last time (never a silent non-result)', () => {
    commit(lap(100, 600, 1_000));                       // 60 000 ms
    const r = commit(lap(350, 550, 2_000));             // 192 500 ms — longer, but quicker per letter
    assert.ok(r.improvedMs > 0, `a better pace must be recognised; improvedMs=${r.improvedMs}`);
  });

  test('a longer lap at a WORSE pace is not "faster" — and nothing is ever negative', () => {
    commit(lap(100, 600, 1_000));
    const r = commit(lap(350, 700, 2_000));
    assert.equal(r.improvedMs, 0);
    assert.equal(r.isBest, false);
    assert.ok(r.improvedMs >= 0);
  });

  test('a shorter lap is not "faster" merely for being short', () => {
    commit(lap(350, 600, 1_000));
    const r = commit(lap(100, 650, 2_000));             // 65 000 ms < 210 000 ms, but a slower pace
    assert.equal(r.improvedMs, 0, 'a short lap at a slower pace is not an improvement');
  });

  test('NEW BEST is judged per letter too, across tiers', () => {
    commit(lap(100, 600, 1_000));
    const second = commit(lap(100, 500, 2_000));        // genuinely better at the same length
    assert.equal(second.isBest, true);
    const third = commit(lap(350, 450, 3_000));         // 157 500 ms: > 50 000 ms absolute, but the best pace yet
    assert.equal(third.isBest, true, 'a longer lap at the best pace yet is a new best');
    const fourth = commit(lap(100, 480, 4_000));        // 48 000 ms: beats the old absolute best, but is slower per letter than lap 3
    assert.equal(fourth.isBest, false, 'a short lap that is slower per letter than the best is not a new best');
  });

  test('equal-length laps behave exactly as before (absolute difference)', () => {
    commit(lap(120, 500, 1_000));
    const r = commit(lap(120, 450, 2_000));
    assert.equal(r.improvedMs, 120 * 500 - 120 * 450);
  });

  test('an old record whose ghost has no recorded length is compared in absolute time, as before', () => {
    const noLen = lap(100, 600, 1_000); noLen.keys = 0;
    commit(noLen);
    const r = commit(lap(350, 100, 2_000));             // 35 000 ms < 60 000 ms
    assert.ok(r.improvedMs > 0 && r.improvedMs <= 60_000);
    assert.doesNotThrow(() => commit(lap(100, 600, 3_000)));
  });
});

describe('INV-83/88 — a ghost recorded at another lap length still races sensibly', () => {
  test('scaleGhostToLength keeps the same lap fractions at the same pace', () => {
    const g = lap(100, 600, 1_000);
    const s = Ghost.scaleGhostToLength(g, 350);
    assert.equal(s.keys, 350);
    for (const f of [0.1, 0.5, 0.9]) {
      const t = g.ms * f;
      assert.ok(Math.abs(Ghost.ghostProgressAt(g, t) - Ghost.ghostProgressAt(s, t * 3.5)) < 0.01);
    }
    assert.equal(g.keys, 100, 'the stored ghost is not mutated');
  });

  test('a ghost with no length, or an impossible target length, comes back untouched; the ratio is bounded', () => {
    const noLen = { ...lap(100, 600, 1), keys: 0 };
    assert.equal(Ghost.scaleGhostToLength(noLen, 350), noLen);
    const g = lap(100, 600, 1);
    for (const bad of [0, -5, NaN, Infinity, undefined, null]) assert.equal(Ghost.scaleGhostToLength(g, bad), g);
    assert.equal(Ghost.scaleGhostToLength(null, 10), null);
    const huge = Ghost.scaleGhostToLength(g, 1e12);
    assert.ok(Number.isFinite(huge.ms) && huge.ms > 0 && huge.ms < g.ms * 1000);
  });
});
