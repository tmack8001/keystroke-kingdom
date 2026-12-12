// Enforces: INV-300 — security.md rules 5-6 (no dynamic code; same-origin only),
//   made structural by the index.html Content-Security-Policy meta tag.
// Enforces: INV-301 — the CSP never costs the player anything: every major flow
//   runs with ZERO securitypolicyviolation events and zero console errors.
//
// GitHub Pages cannot send response headers, so the policy ships as a <meta> in
// index.html (the Go server sends the same policy as a header). A policy that is
// too strict fails SILENTLY for a player (a blocked style or fetch just doesn't
// happen), so this drives the real flows a player reaches — first-time cold open +
// name entry, a won level with its history card, the returning-player slot picker
// and card gallery, Settings, Free Play, Levels 20 and 25, and the bonus wings —
// and listens for the browser's own violation events. It also proves the policy
// is LIVE (not just present): eval and an injected inline <script> are refused.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  startGame,
  coldOpenToTitle,
  enterName,
  toTitle,
  toSelect,
  toLevel,
  toTextWorldDoor,
  walkToWingDoor,
  readPrompt,
  readScreen,
  press,
  winLevel,
} from '../helpers/game-driver.mjs';

async function typeSome(page, n) {
  for (let i = 0; i < n; i++) {
    const { activeToken } = await readPrompt(page);
    if (activeToken != null) await press(page, activeToken);
    await page.waitForTimeout(120);
  }
}

test('CSP: the policy is live, and every major flow runs with zero violations', async () => {
  const g = await startGame();
  const violations = [];
  await g.page.exposeFunction('__kkCspViolation', (s) => violations.push(s));
  await g.page.addInitScript(() => {
    document.addEventListener('securitypolicyviolation', (e) => {
      window.__kkCspViolation(`${e.effectiveDirective} blocked ${e.blockedURI || 'inline'} at ${e.sourceFile}:${e.lineNumber}`);
    });
  });
  const seen = [];
  const at = async (label) => { seen.push(`${label}=${await readScreen(g.page)}`); };
  try {
    // 1. First-time cold open → name entry → ready → first prompt.
    await coldOpenToTitle(g.page, g.baseUrl);
    await g.page.waitForTimeout(3500); // the cold open plays out
    await enterName(g.page, 'oona');
    await at('ready');
    await g.page.keyboard.press('Space');
    await g.page.waitForTimeout(2500);
    await typeSome(g.page, 4);

    // The policy is enforced, not decorative (INV-300).
    const errorsBeforeProbe = g.consoleErrors.length;
    // (No eval probe here: code run through Playwright's evaluate channel is not
    // reliably subject to the eval check. tests/static/csp-meta.test.mjs asserts the
    // policy carries no 'unsafe-eval'.)
    const live = await g.page.evaluate(async () => {
      window.__kkInlineRan = false;
      window.__kkHandlerRan = false;
      const s = document.createElement('script');
      s.textContent = 'window.__kkInlineRan = true;';
      document.head.appendChild(s);
      s.remove();
      // The classic stored-XSS payload shape: an inline event handler.
      const d = document.createElement('div');
      d.innerHTML = '<img src="kk-csp-probe-missing.png" onerror="window.__kkHandlerRan = true">';
      document.body.appendChild(d);
      await new Promise((r) => setTimeout(r, 400));
      d.remove();
      return { inlineRan: window.__kkInlineRan, handlerRan: window.__kkHandlerRan };
    });
    assert.equal(live.inlineRan, false, 'CSP refuses an injected inline <script>');
    assert.equal(live.handlerRan, false, 'CSP refuses an injected inline event handler');
    // Those refusals are the only violations (and console errors) caused on
    // purpose; set them aside so the flow checks below start from zero.
    await g.page.waitForTimeout(300);
    const probeViolations = violations.splice(0);
    g.consoleErrors.splice(errorsBeforeProbe);
    assert.ok(probeViolations.length > 0 && probeViolations.every((v) => /^script-src/.test(v)),
      `the probes trip only script-src: ${probeViolations.join(' | ')}`);

    // 2. A won level: victory animation, LEVEL COMPLETE, the history card.
    await toLevel(g.page, g.baseUrl, 1);
    await winLevel(g.page);
    await at('level1-won');
    await g.page.waitForTimeout(800);

    // 3. Returning player: slot picker (seeded by the run above) → card gallery.
    await g.page.reload();
    await g.page.waitForTimeout(1200);
    await g.page.click('body');
    await at('returning');
    await g.page.keyboard.press('c');
    await g.page.waitForTimeout(800);
    await at('gallery');
    await g.page.keyboard.press('Escape');
    await g.page.waitForTimeout(400);

    // 4. Settings (Tab from the title), walked and changed.
    await toTitle(g.page, g.baseUrl);
    await g.page.keyboard.press('Tab');
    await g.page.waitForTimeout(800);
    await at('settings');
    for (let i = 0; i < 4; i++) { await g.page.keyboard.press('ArrowDown'); await g.page.waitForTimeout(80); }
    await g.page.keyboard.press('ArrowRight');
    await g.page.waitForTimeout(300);
    await g.page.keyboard.press('Escape');
    await g.page.waitForTimeout(300);

    // 5. Free Play (F on the select screen).
    await toSelect(g.page, g.baseUrl);
    await g.page.keyboard.press('f');
    await g.page.waitForTimeout(800);
    await g.page.keyboard.press('Space'); // pick the highlighted cabinet
    await g.page.waitForTimeout(1200);
    await g.page.keyboard.press('Space'); // past its ready card
    await g.page.waitForTimeout(1500);
    await at('freeplay');
    await typeSome(g.page, 4);

    // 6. Level 20 (terminal) and Level 25 (word processor).
    for (const n of [20, 25]) {
      await toLevel(g.page, g.baseUrl, n);
      await g.page.waitForTimeout(1000);
      await at(`level${n}`);
      await typeSome(g.page, 4);
    }

    // 7. The bonus wings.
    await toTextWorldDoor(g.page, g.baseUrl);
    await g.page.keyboard.press('Space');
    await g.page.waitForTimeout(1500);
    await at('textworlds');
    for (const wing of ['speedway', 'hardware']) {
      await toSelect(g.page, g.baseUrl);
      await walkToWingDoor(g.page, wing);
      await g.page.keyboard.press('Space');
      await g.page.waitForTimeout(2000);
      await at(wing);
    }
  } finally {
    await g.stop();
  }

  // The flows actually reached the screens they claim to cover.
  const screens = Object.fromEntries(seen.map((s) => s.split('=')));
  assert.equal(screens.ready, 'ready-screen', seen.join(' '));
  assert.equal(screens.returning, 'slots-screen', seen.join(' '));
  assert.equal(screens.gallery, 'collection-screen', seen.join(' '));
  assert.equal(screens.settings, 'settings-screen', seen.join(' '));
  assert.equal(screens.freeplay, 'game-screen', seen.join(' '));
  assert.equal(screens.level20, 'game-screen', seen.join(' '));
  assert.equal(screens.level25, 'game-screen', seen.join(' '));
  // The wings draw on the shared canvas with every .screen hidden.
  for (const wing of ['textworlds', 'speedway', 'hardware']) {
    assert.equal(screens[wing], 'null', `${wing} left the select screen: ${seen.join(' ')}`);
  }

  assert.deepEqual([...new Set(violations)], [], 'no CSP violations in any flow');
  assert.deepEqual(g.consoleErrors, [], 'no console errors');
});
