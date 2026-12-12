// Enforces: INV-305 — security.md rule 4: "localStorage is untrusted input … `kk-slots`
// is the reference implementation: … a malformed slot reads as EMPTY (never crashes
// the picker)". A store tampered into a very long list of games is still a picker a
// child can use: it boots, every keypress is answered in bounded time (no hang), and
// the real games in it keep their progress.
//
// The bound is deliberately loose (seconds, not milliseconds): it separates "answers"
// from "freezes", which is what a player sees, and survives a loaded machine.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { startGame, readScreen } from '../helpers/game-driver.mjs';

const GAMES = 20000; // far past any family; the cost must grow with the list, not its square
const BOUND_MS = 15000;

test('a kk-slots tampered into a huge list still boots to a responsive picker', async () => {
  const real = { name: 'OONA', furthestLevel: 12, completed: { 1: true }, cards: ['ada'] };
  const slots = [real, ...Array.from({ length: GAMES }, () => ({}))];
  const g = await startGame({ localStorage: { 'kk-slots': JSON.stringify({ v: 1, active: 0, slots }) } });
  try {
    const t0 = Date.now();
    await g.page.goto(g.baseUrl, { timeout: 120000 });
    await g.page.waitForFunction(() => {
      const s = [...document.querySelectorAll('.screen')].find((el) => !el.classList.contains('hidden'));
      return s && s.id === 'slots-screen';
    }, null, { timeout: 120000 });
    const bootMs = Date.now() - t0;
    assert.ok(bootMs < BOUND_MS, `the picker appears in bounded time (took ${bootMs}ms)`);

    for (const key of ['ArrowDown', 'ArrowDown', 'ArrowUp']) {
      const t = Date.now();
      await g.page.keyboard.press(key);
      await g.page.evaluate(() => 1); // the main thread answers again
      const ms = Date.now() - t;
      assert.ok(ms < BOUND_MS, `${key} is answered in bounded time (took ${ms}ms)`);
    }
    assert.equal(await readScreen(g.page), 'slots-screen');
    const first = await g.page.evaluate(() => document.querySelector('#slots-list .slot-name')?.textContent);
    assert.equal(first, 'OONA', 'the real game is still the first row');
    const kept = await g.page.evaluate(() => JSON.parse(localStorage.getItem('kk-slots')).slots[0]);
    assert.equal(kept.furthestLevel, 12, 'the real game keeps its progress');
    assert.deepEqual(kept.cards, ['ada'], 'the real game keeps its cards');
  } finally {
    await g.stop();
  }
  assert.deepEqual(g.consoleErrors, []);
});
