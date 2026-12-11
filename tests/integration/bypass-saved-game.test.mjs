// Enforces: INV-171 — STRATEGY.md §5 "A WOPR/joshua bypass never forks a saved game".
//
// Design sources (what these assert, never what the code does):
//   - js/slots.js header + product.md §Save Slots: a saved game is the family's
//     progress; "no returning player ever loses their game". A second game that
//     nobody asked for is a silent progress fork (journal: the index-0 `joshua`
//     fork, INV-94, was the same defect for the active-slot-0 case).
//   - .claude/rules/levels/onboarding.md §Which game is playing: on the picker's
//     ＋ NEW GAME row "the active game is left as it was" — so a save list with NO
//     active game is a legal state (a fresh legacy migration; the active game just
//     erased), and the WOPR/joshua bypass must not answer it by inventing a game.
//
// The defect: `ensureGameForBypass()` only asked "is any game ACTIVE?". With saves
// present and none active it created a second, empty "PLAYER ONE" game, made it
// active, and put the secret card into IT.
//
// Real key events through the real screens; `kk-slots` seeded to reach the state
// (testing.md rule 6); observable = the persisted list of games.

import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { startGame, readScreen, slotsSeed } from '../helpers/game-driver.mjs';

const SETTLE = 700;
const T = 120_000;
const SECRET_CARD = 'wargames-joshua';

async function tap(page, key, ms = 140) { await page.keyboard.press(key); await page.waitForTimeout(ms); }
const stored = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('kk-slots')));

async function boot(localStorage) {
  const g = await startGame({ localStorage });
  await g.page.goto(g.baseUrl);
  await g.page.waitForTimeout(SETTLE);
  await g.page.click('body');
  return g;
}

// Picker -> cursor onto the NEW GAME row (one past the last game) -> Escape: the
// documented way to reach the attract title WITHOUT adopting any game.
async function toTitleWithNoActiveGame(page, gameCount) {
  assert.equal(await readScreen(page), 'slots-screen', 'saves exist: the picker is the front door');
  for (let i = 0; i < gameCount; i++) await tap(page, 'ArrowDown');
  await tap(page, 'Escape', 300);
  assert.equal(await readScreen(page), 'title-screen');
  assert.equal((await stored(page)).active, null, 'precondition: saves exist but none is active');
}

describe('INV-171 — typing joshua never forks a saved game', () => {
  test('one saved game, none active (right after a legacy migration): joshua credits THAT game, creates none', { timeout: T }, async () => {
    const g = await boot({
      'kk-progress': { furthestLevel: 12, completed: { 1: true, 2: true, 3: true } },
      'kk-cards': [1, 2],
      'kk-settings': { playerName: 'OONA' },
    });
    try {
      await toTitleWithNoActiveGame(g.page, 1);
      for (const c of 'joshua') await tap(g.page, c);
      const s = await stored(g.page);
      assert.equal(s.slots.length, 1, `a duplicate game was created: ${JSON.stringify(s.slots.map((x) => [x.name, x.furthestLevel]))}`);
      assert.equal(s.slots[0].furthestLevel, 12, 'the family\'s game is untouched');
      assert.ok(s.slots[0].cards.includes(SECRET_CARD), 'the secret card lands in the only game, never lost');
      assert.deepEqual(g.consoleErrors, []);
    } finally { await g.stop(); }
  });

  test('several saved games, none active: joshua invents no game and credits none (no guessing whose it is)', { timeout: T }, async () => {
    const games = [
      { name: 'OONA', furthestLevel: 12 },
      { name: 'DAD', furthestLevel: 5 },
    ];
    const g = await boot({ 'kk-slots': slotsSeed({ games, active: null }) });
    try {
      await toTitleWithNoActiveGame(g.page, games.length);
      for (const c of 'joshua') await tap(g.page, c);
      const s = await stored(g.page);
      assert.deepEqual(s.slots.map((x) => x.name), ['OONA', 'DAD'], 'no third game appeared');
      assert.ok(s.slots.every((x) => !(x.cards || []).includes(SECRET_CARD)), 'no family member was silently credited');
      assert.deepEqual(g.consoleErrors, []);
    } finally { await g.stop(); }
  });

  test('a brand-new machine still gets its one game from joshua on the cold open', { timeout: T }, async () => {
    const g = await boot({});
    try {
      assert.equal(await readScreen(g.page), 'title-screen');
      for (const c of 'joshua') await tap(g.page, c);
      const s = await stored(g.page);
      assert.equal(s.slots.length, 1, 'no saves at all: the bypass creates the one game its progress lands in');
      assert.equal(s.active, 0);
      assert.ok(s.slots[0].cards.includes(SECRET_CARD));
    } finally { await g.stop(); }
  });
});
