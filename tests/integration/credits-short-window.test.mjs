// Enforces: INV-313 — the credits screen's licence and trademark lines stay reachable in a short
// or narrow window (product.md One Rule: a screen never traps the player; Escape still leaves).
//
// The body never scrolls, and the credits list is taller than a 640x400 window (a 1280x800 window
// at 200% zoom), so its last lines were cut off with no way to reach them. The screen now scrolls
// itself; at a roomy size nothing overflows and nothing changes.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { startGame } from '../helpers/game-driver.mjs';

async function openCredits(page, baseUrl) {
  await page.goto(baseUrl);
  await page.waitForSelector('#title-screen:not(.hidden)');
  await page.keyboard.press('Tab');
  for (let i = 0; i < 40; i++) {
    const onCredits = await page.evaluate(() => /THANKS/i.test(
      (document.querySelector('.settings-row.selected, .settings-row.active, .row.selected') || {}).textContent || ''));
    if (onCredits) break;
    await page.keyboard.press('ArrowDown');
  }
  await page.keyboard.press('Enter');
  await page.waitForSelector('#credits-screen:not(.hidden)');
}

async function lastLineReachable(page) {
  return page.evaluate(() => {
    const screen = document.getElementById('credits-screen');
    screen.scrollTop = screen.scrollHeight; // what a wheel or touch scroll to the end does
    const b = document.getElementById('credits-trademark').getBoundingClientRect();
    return { top: b.top, bottom: b.bottom, height: innerHeight, canScroll: screen.scrollHeight > screen.clientHeight };
  });
}

for (const [width, height] of [[1280, 800], [800, 500], [640, 400]]) {
  test(`the trademark line can be brought into view at ${width}x${height}`, async () => {
    const g = await startGame({ viewport: { width, height } });
    try {
      await openCredits(g.page, g.baseUrl);
      const r = await lastLineReachable(g.page);
      assert.ok(r.top >= 0 && r.bottom <= r.height,
        `trademark line at ${r.top}..${r.bottom} must lie inside a ${r.height}px window`);
    } finally { await g.stop(); }
  });
}
