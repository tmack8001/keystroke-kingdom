// Enforces: INV-311 — visual-validation.md "What a Passing Screenshot Looks Like" (the letter
// prompt and the keyboard guide are visible), product.md One Rule
//
// The game screen was laid out for a 1280x800 window. In a shorter one (800x500, or a 1280x800
// window at 200% zoom, which the page sees as 640x400) the prompt panel, the gap and the keyboard
// guide stacked taller than the window: the active letter sat at the very top edge with the
// "TYPE THE LETTER" label above it, out of sight, and the guide was cut off at the bottom. In a
// phone-width window a long prompt ran off both sides. The body never scrolls (overflow hidden),
// so anything outside the window cannot be reached at all.
//
// Each case boots the real game into a level through the select screen and reads the rectangles
// the player actually sees. Sizes are window sizes, not implementation constants.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { startGame, toLevel, readPrompt, press } from '../helpers/game-driver.mjs';

// Rectangles of the visible game-screen surfaces, plus the window and the page's scroll width.
async function readLayout(page) {
  return page.evaluate(() => {
    const rect = (el) => {
      if (!el) return null;
      const b = el.getBoundingClientRect();
      return { left: b.left, top: b.top, right: b.right, bottom: b.bottom };
    };
    const letters = [...document.querySelectorAll('#prompt-sequence .prompt-letter')];
    return {
      label: rect(document.querySelector('#game-screen .prompt-label')),
      active: rect(document.querySelector('#prompt-sequence .prompt-letter.active')),
      letters: letters.map(rect),
      guide: rect(document.getElementById('keyboard-guide')),
      vw: window.innerWidth,
      vh: window.innerHeight,
      scrollWidth: document.documentElement.scrollWidth,
    };
  });
}

// Half a pixel of slack for sub-pixel rounding at the window edge.
const EPS = 0.5;
function assertInside(r, vw, vh, what) {
  assert.ok(r, `${what} is rendered`);
  assert.ok(
    r.left >= -EPS && r.top >= -EPS && r.right <= vw + EPS && r.bottom <= vh + EPS,
    `${what} lies inside the ${vw}x${vh} window (got left ${r.left}, top ${r.top}, right ${r.right}, bottom ${r.bottom})`,
  );
}

// Level 1 opens with the first-prompt home-row diagram (the tallest prompt panel); Level 7 is a
// plain one. 640x400 is a 1280x800 window at 200% zoom.
for (const [w, h] of [[800, 500], [640, 400]]) {
  for (const level of [1, 7]) {
    test(`INV-311: at ${w}x${h} the Level ${level} prompt (label and letter) and keyboard guide are fully on screen`, async () => {
      const g = await startGame({ viewport: { width: w, height: h } });
      try {
        await toLevel(g.page, g.baseUrl, level);
        const l = await readLayout(g.page);
        assertInside(l.label, l.vw, l.vh, 'the TYPE THE LETTER label');
        assertInside(l.active, l.vw, l.vh, 'the active prompt letter');
        assertInside(l.guide, l.vw, l.vh, 'the keyboard guide');
        assert.ok(l.scrollWidth <= l.vw, `no horizontal overflow (scrollWidth ${l.scrollWidth} <= ${l.vw})`);
        assert.deepEqual(g.consoleErrors, [], 'no console errors');
      } finally {
        await g.stop();
      }
    });
  }
}

// A phone-width window. Level 13's intro drills end on a nine-key prompt ("rice,core"), the
// longest a player meets in their first minute there; type through the drills to reach it.
test('INV-311: at 390x844 the page is never wider than the window, even with a long prompt', async () => {
  const g = await startGame({ viewport: { width: 390, height: 844 } });
  try {
    await toLevel(g.page, g.baseUrl, 13);
    let l = await readLayout(g.page);
    assert.ok(l.scrollWidth <= l.vw, `no horizontal overflow on arrival (scrollWidth ${l.scrollWidth} <= ${l.vw})`);
    assertInside(l.guide, l.vw, l.vh, 'the keyboard guide');

    const LONG = 9;
    let reached = false;
    for (let i = 0; i < 120 && !reached; i++) {
      const p = await readPrompt(g.page);
      if (p.tokens.length >= LONG && p.activeIndex === 0) { reached = true; break; }
      if (p.activeToken == null) { await g.page.waitForTimeout(150); continue; }
      await press(g.page, p.activeToken);
      await g.page.waitForTimeout(60);
    }
    assert.ok(reached, `a prompt of at least ${LONG} keys appeared`);
    await g.page.waitForTimeout(200);
    l = await readLayout(g.page);
    assert.ok(l.scrollWidth <= l.vw, `no horizontal overflow with a long prompt (scrollWidth ${l.scrollWidth} <= ${l.vw})`);
    l.letters.forEach((r, i) => assertInside(r, l.vw, l.vh, `prompt letter ${i + 1} of ${l.letters.length}`));
    assert.deepEqual(g.consoleErrors, [], 'no console errors');
  } finally {
    await g.stop();
  }
});
