// Enforces: INV-173 — STRATEGY.md §5 "The act-card layer opens when Level 15 is COMPLETE".
//
// Design sources:
//   - docs/specs/act-exclusive-cards.md §5.2: "The layer is available to a save once
//     Level 15 is recorded complete (`getProgress().completed['15']`)… Before that:
//     `pickGuaranteedActCard` is never called, no act card is injected."
//   - §5.6 / §0: the layer ANNOUNCES itself once, at the Level 15 completion
//     (FULL KEYBOARD UNLOCKED). Free Play must not hand out act cards before the
//     announcement that tells the player they exist.
//
// The defect: the gate was `furthestLevel >= 15`, but `furthestLevel` is the furthest
// UNLOCKED level, so clearing Level 14 already satisfied it — one level early.
// Observable: the prompt stream of a real Free Play session (an act card's word is
// guaranteed into the first few patterns when the layer is live).

import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { startGame, toSelect, readPrompt, press, slotsSeed } from '../helpers/game-driver.mjs';
import { ACT_CARDS, cardsForAct } from '../../js/history-cards.js';

const T = 180_000;
const upTo = (n) => Object.fromEntries(Array.from({ length: n }, (_, i) => [String(i + 1), true]));

function seed(furthestLevel, completed) {
  return {
    'kk-slots': JSON.stringify(slotsSeed({
      games: [{ name: 'OONA', furthestLevel, completed, nameMoment: null, textWorlds: {}, cards: [], cardRotation: {} }],
      active: 0,
    })),
    'kk-settings': JSON.stringify({ playerName: 'OONA' }),
  };
}

async function toFreePlay(page, baseUrl) {
  await toSelect(page, baseUrl);
  await page.waitForTimeout(250);
  await page.keyboard.press('f');
  await page.waitForTimeout(250);
  await page.keyboard.press('Enter');      // focused (Act 1) cabinet
  await page.waitForTimeout(350);
  await page.keyboard.press('Enter');      // name -> ready (or straight to ready for a saved game)
  await page.waitForTimeout(350);
  await page.keyboard.press('Space');      // ready -> preview (or the game)
  await page.waitForTimeout(350);
  await page.keyboard.press('Space');
  await page.waitForTimeout(900);
}

// The first few DISTINCT patterns the player is shown, typed through.
async function firstPatterns(page, count = 6) {
  const seen = [];
  for (let guard = 0; seen.length < count && guard < 400; guard++) {
    const { tokens, activeIndex } = await readPrompt(page);
    if (activeIndex < 0 || !tokens.length) { await page.waitForTimeout(100); continue; }
    const w = tokens.join('');
    if (seen[seen.length - 1] !== w) seen.push(w);
    for (let i = activeIndex; i < tokens.length; i++) {
      await press(page, tokens[i]);
      await page.waitForTimeout(30);
    }
    await page.waitForTimeout(120);
  }
  return seen;
}

const actWords = () => new Set(cardsForAct(1).map((c) => c.word.toLowerCase()));

describe('INV-173 — Free Play act cards wait for Level 15 to be completed', () => {
  test('a save that has only cleared Level 14 (Level 15 merely unlocked) gets no act card', { timeout: T }, async () => {
    assert.ok(ACT_CARDS.length > 0, 'fixture sanity: act cards exist');
    const g = await startGame({ localStorage: seed(15, upTo(14)) });
    try {
      await toFreePlay(g.page, g.baseUrl);
      const seen = await firstPatterns(g.page);
      const hit = seen.filter((w) => actWords().has(w.toLowerCase()));
      assert.deepEqual(hit, [], `an act card was served before Level 15 was completed; patterns: ${seen.join(' | ')}`);
    } finally { await g.stop(); }
  });

  test('a save that completed Level 15 does get its guaranteed act card (the layer is open)', { timeout: T }, async () => {
    const g = await startGame({ localStorage: seed(16, upTo(15)) });
    try {
      await toFreePlay(g.page, g.baseUrl);
      const seen = await firstPatterns(g.page);
      assert.ok(seen.some((w) => actWords().has(w.toLowerCase())),
        `the layer is open but no act word arrived; patterns: ${seen.join(' | ')}`);
    } finally { await g.stop(); }
  });
});
