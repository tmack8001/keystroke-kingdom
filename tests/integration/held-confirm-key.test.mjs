// Enforces: INV-174 — STRATEGY.md §5 "A held Space/Enter advances one screen, never a chain".
//
// Design sources:
//   - product.md §3 "Reinforce, Don't Punish" as amended 2026-10-30 ("Holding a key
//     down is ONE press") and INV-135: the keyboard's auto-repeat is not the child
//     pressing again. INV-135 covers typed tokens and the cinematics; the same must
//     hold for the screens a child advances with the thumb.
//   - levels/onboarding.md §Design Rules: "Space confirms/advances everywhere except
//     the name field" — one press, one step. A held thumb that races title -> picker ->
//     ready -> preview -> straight into play skips the screens the child was meant to see.
//
// "Held" is a real held key: Playwright's keyboard.down() on a key already down
// emits keydown with repeat=true — what the OS auto-repeat does. Assertions are on
// WHICH SCREEN is showing after a long hold, never on timing.

import { test, describe, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { startGame, readScreen, slotsSeed } from '../helpers/game-driver.mjs';

const T = 120_000;
const REPEATS = 30;

async function boot() {
  const g = await startGame({
    localStorage: {
      'kk-slots': slotsSeed({ games: [{ name: 'OONA', furthestLevel: 3, completed: { 1: true, 2: true } }], active: 0 }),
      'kk-settings': { playerName: 'OONA' },
    },
  });
  await g.page.goto(g.baseUrl);
  await g.page.waitForTimeout(800);
  await g.page.click('body');
  return g;
}

async function hold(page, key, repeats = REPEATS, gapMs = 30) {
  await page.keyboard.down(key);                        // the real first keydown
  for (let i = 1; i < repeats; i++) {                   // auto-repeat: repeat=true
    await page.waitForTimeout(gapMs);
    await page.keyboard.down(key);
  }
  await page.keyboard.up(key);
  await page.waitForTimeout(200);
}

describe('INV-174 — a held confirm key is ONE press on the advance-by-Space screens', () => {
  let g;
  before(async () => { g = await boot(); });
  after(async () => { await g.stop(); });

  for (const key of [' ', 'Enter']) {
    const label = key === ' ' ? 'Space' : 'Enter';
    test(`holding ${label} on the attract title opens the picker and stops there`, { timeout: T }, async () => {
      await g.page.keyboard.press('Escape');             // picker -> attract title (or no-op on boot order)
      await g.page.waitForTimeout(300);
      if ((await readScreen(g.page)) !== 'title-screen') {
        await g.page.keyboard.press('Escape');
        await g.page.waitForTimeout(300);
      }
      assert.equal(await readScreen(g.page), 'title-screen');
      await hold(g.page, key);
      assert.equal(await readScreen(g.page), 'slots-screen',
        `a held ${label} chained past the picker`);
    });
  }

  test('holding Space on the picker resumes ONE game (ready) and does not chain into play', { timeout: T }, async () => {
    assert.equal(await readScreen(g.page), 'slots-screen');
    await hold(g.page, ' ');
    assert.equal(await readScreen(g.page), 'ready-screen');
  });

  test('holding Space on READY opens the keyboard preview and stops there', { timeout: T }, async () => {
    await hold(g.page, ' ');
    assert.equal(await readScreen(g.page), 'keyboard-preview-screen');
  });

  test('discrete presses still advance every screen (the guard is for repeats only)', { timeout: T }, async () => {
    await g.page.keyboard.press(' ');
    await g.page.waitForTimeout(500);
    assert.equal(await readScreen(g.page), 'game-screen');
    assert.deepEqual(g.consoleErrors, []);
  });
});

describe('INV-174 — and on the arcade select screen', () => {
  test('holding Space on a cabinet opens READY and stops there', { timeout: T }, async () => {
    const g = await boot();
    try {
      await g.page.keyboard.press(' ');                  // picker -> ready
      await g.page.waitForTimeout(400);
      await g.page.keyboard.press('Escape');             // ready -> arcade (levels/onboarding.md)
      await g.page.waitForTimeout(400);
      assert.equal(await readScreen(g.page), 'select-screen');
      await hold(g.page, ' ');
      assert.equal(await readScreen(g.page), 'ready-screen', 'a held Space chained past READY');
    } finally { await g.stop(); }
  });
});

describe('INV-174 — and an auto-repeat arriving ON the select screen', () => {
  test('a repeated Space/Enter that lands on the arcade select screen does not open READY', { timeout: T }, async () => {
    const g = await boot();
    try {
      await g.page.keyboard.press(' ');                  // picker -> ready
      await g.page.waitForTimeout(400);
      await g.page.keyboard.press('Escape');             // ready -> arcade
      await g.page.waitForTimeout(400);
      assert.equal(await readScreen(g.page), 'select-screen');
      // The first event the select screen sees is already an auto-repeat (the key was pressed on the
      // screen before, and is still held as this one appears): there is no discrete press to move it.
      for (const key of [' ', 'Enter']) {
        await g.page.evaluate((k) => document.dispatchEvent(new KeyboardEvent('keydown', { key: k, repeat: true, bubbles: true, cancelable: true })), key);
        await g.page.waitForTimeout(300);
        assert.equal(await readScreen(g.page), 'select-screen', `a repeated ${key === ' ' ? 'Space' : 'Enter'} opened READY`);
      }
      await g.page.keyboard.press(' ');                  // a discrete press still does
      await g.page.waitForTimeout(400);
      assert.equal(await readScreen(g.page), 'ready-screen');
    } finally { await g.stop(); }
  });
});

describe('INV-174 — and in the name field', () => {
  test('holding Enter on the attract title of a machine with no saves stops at name entry, creating no game', { timeout: T }, async () => {
    const g = await startGame({});
    try {
      await g.page.goto(g.baseUrl);
      await g.page.waitForTimeout(800);
      await g.page.click('body');
      assert.equal(await readScreen(g.page), 'title-screen');
      await hold(g.page, 'Enter');
      assert.equal(await readScreen(g.page), 'title-screen',
        'the title is still the screen: name entry is a field on it');
      assert.ok(await g.page.isVisible('#player-name-input'), 'the name field is showing, waiting for the child');
      const saved = await g.page.evaluate(() => localStorage.getItem('kk-slots'));
      const games = saved ? (JSON.parse(saved).slots || []).length : 0;
      assert.equal(games, 0, 'a held Return confirmed a default name the child never saw');
      await g.page.keyboard.press('Enter');              // a discrete Return still confirms
      await g.page.waitForTimeout(500);
      assert.equal(await readScreen(g.page), 'ready-screen');
    } finally { await g.stop(); }
  });
});
