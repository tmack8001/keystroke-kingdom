// Enforces: INV-172 — STRATEGY.md §5 "Pausing in the beat between patterns never charges the next prompt".
//
// Design sources:
//   - product.md §1 / §Survival: Survival is "challenging, never cruel"; a quarter is
//     lost only when a prompt the player could see runs out of ITS time. Pause is the
//     one-key way out of any moment (Escape) and must be free.
//   - js/main.js's own contract for the beat: "SURVIVAL: timer stops between patterns —
//     no clock runs during the brief transition". A pause taken in that gap therefore
//     has no pattern clock to freeze.
//
// The defect: the finished pattern's deadline was left in state, so Escape inside the
// ~300-600ms beat froze ITS leftover time; the next prompt (drawn under the pause
// overlay) then inherited that leftover on resume — shortened, or already spent, so a
// quarter could vanish a frame after the child pressed Escape twice.
//
// Real key events, real timing, but NO millisecond-exact assertion: the checks are
// "the next prompt starts (nearly) full" and "no quarter was lost", with margins of
// tens of percent / whole seconds against waits an order of magnitude shorter.

import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { startGame, toLevel, readPrompt, readHUD, press } from '../helpers/game-driver.mjs';

const T = 180_000;
const BEAT_AND_MARGIN_MS = 1000;   // longer than the slowest paced beat

const barPct = (page) => page.evaluate(() => parseFloat(document.getElementById('survival-timer-bar').style.width));

async function startSurvival() {
  const g = await startGame({ settings: { playStyle: 'survival', lives: 3, difficulty: 'novice' } });
  await toLevel(g.page, g.baseUrl, 1);
  return g;
}

// Finish the current prompt, then pause INSIDE the beat, sit through it, and resume.
async function finishPauseInBeatAndResume(page) {
  const { tokens, activeIndex } = await readPrompt(page);
  for (let i = activeIndex; i < tokens.length; i++) await press(page, tokens[i]);
  await page.keyboard.press('Escape');               // inside the beat
  await page.waitForTimeout(BEAT_AND_MARGIN_MS);     // the next prompt is drawn under the overlay
  await page.keyboard.press('Escape');               // resume
}

describe('INV-172 — a pause taken in the beat between patterns is free', () => {
  test('the next prompt starts with its own full clock, not the finished prompt\'s leftover', { timeout: T }, async () => {
    const g = await startSurvival();
    try {
      await g.page.waitForTimeout(3000);             // burn a good share of the first clock
      assert.ok(await barPct(g.page) < 85, 'precondition: the first clock has visibly run down');
      await finishPauseInBeatAndResume(g.page);
      await g.page.waitForTimeout(150);
      const pct = await barPct(g.page);
      assert.ok(pct > 90, `the new prompt resumed on ${pct.toFixed(1)}% of its clock — it inherited the old prompt's leftover`);
      assert.deepEqual(g.consoleErrors, []);
    } finally { await g.stop(); }
  });

  test('finishing a prompt with almost no time left, then pausing in the beat, never costs a quarter', { timeout: T }, async () => {
    const g = await startSurvival();
    try {
      const t0 = Date.now();
      while ((await barPct(g.page)) > 6 && Date.now() - t0 < 30_000) await g.page.waitForTimeout(20);
      assert.ok(await barPct(g.page) <= 6, 'precondition: the clock is nearly spent');
      assert.equal((await readHUD(g.page)).quarters, 3, 'precondition: nothing lost yet');
      await finishPauseInBeatAndResume(g.page);
      await g.page.waitForTimeout(2000);             // far less than a fresh clock, far more than a stale one
      assert.equal((await readHUD(g.page)).quarters, 3, 'a quarter vanished after pausing in the beat');
    } finally { await g.stop(); }
  });

  test('the clock still runs after such a pause (survival is not silently disabled)', { timeout: T }, async () => {
    const g = await startSurvival();
    try {
      await finishPauseInBeatAndResume(g.page);
      await g.page.waitForTimeout(200);
      const a = await barPct(g.page);
      await g.page.waitForTimeout(1500);
      const b = await barPct(g.page);
      assert.ok(b < a, `the bar is frozen (${a.toFixed(1)}% -> ${b.toFixed(1)}%)`);
    } finally { await g.stop(); }
  });

  test('pausing AND resuming inside the beat, with the finished prompt all but spent, costs no quarter', { timeout: T }, async () => {
    // The finished prompt's clock must not be revived by a quick Escape-Escape: there is no live
    // pattern in the beat for it to expire on. The clock must be nearly gone for a revived leftover
    // to expire before the next prompt arrives, so this waits for the last sliver; a run that lost
    // the race to the clock before the prompt was even finished is not a valid sample, and is retried.
    for (let attempt = 0; attempt < 6; attempt++) {
      const g = await startSurvival();
      try {
        const t0 = Date.now();
        while ((await barPct(g.page)) > 1.5 && Date.now() - t0 < 30_000) await g.page.waitForTimeout(10);
        const { tokens, activeIndex } = await readPrompt(g.page);
        for (let i = activeIndex; i < tokens.length; i++) await press(g.page, tokens[i]);
        if ((await readHUD(g.page)).quarters !== 3) continue;   // the clock won before the prompt was done
        await g.page.keyboard.press('Escape');       // inside the beat
        await g.page.keyboard.press('Escape');       // and straight back out, before the next prompt is drawn
        await g.page.waitForTimeout(1500);
        assert.equal((await readHUD(g.page)).quarters, 3, 'reviving the finished prompt\'s clock cost a quarter');
        return;
      } finally { await g.stop(); }
    }
    assert.fail('could not finish a prompt with its clock all but spent in 6 tries');
  });
});
