// Enforces: INV-312 — a game that cannot start says so, calmly, instead of a dead title card.
//   product.md One Rule ("only ever stop a player's flow with joy, never with punishment"):
//   a title card that says "PRESS SPACE OR ENTER" and then ignores every key is a stop
//   with no explanation. If the module graph fails to load (a 404 on a static host, a
//   parse error, a throw while a module evaluates), the title screen shows a readable
//   message (js/boot-guard.js); a JS-disabled visitor sees a <noscript> message. The
//   message never appears on a healthy boot, never while modules are still loading
//   (a slow connection is not a failure), and never for an error later in play.
//   security.md rule 6: the messages name no address to retype.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { startGame, readScreen } from '../helpers/game-driver.mjs';

const FAILURE_TEXT = /ARCADE COULD NOT LOAD/;

/** What a player can see of the boot-failure message ('' when hidden). */
async function visibleFailure(page) {
  return page.evaluate(() => {
    const el = document.getElementById('boot-failure');
    return el && el.offsetParent !== null ? el.innerText : '';
  });
}

/** Whether the "press a key" prompt is on screen. */
async function promptVisible(page) {
  return page.evaluate(() => {
    const el = document.getElementById('insert-coin');
    return !!el && el.offsetParent !== null;
  });
}

async function cspWatch(page) {
  const violations = [];
  await page.exposeFunction('__kkBootCsp', (s) => violations.push(s));
  await page.addInitScript(() => {
    document.addEventListener('securitypolicyviolation', (e) => {
      window.__kkBootCsp(`${e.effectiveDirective} ${e.blockedURI || 'inline'}`);
    });
  });
  return violations;
}

test('a core module that 404s leaves a readable message on the title, not a dead card', async () => {
  const g = await startGame();
  try {
    const violations = await cspWatch(g.page);
    await g.page.route('**/js/levels.js', (r) => r.fulfill({ status: 404, contentType: 'text/plain', body: 'not found' }));
    await g.page.goto(g.baseUrl);
    await g.page.waitForLoadState('load');
    await g.page.waitForTimeout(400);
    assert.equal(await readScreen(g.page), 'title-screen');
    assert.match(await visibleFailure(g.page), FAILURE_TEXT, 'the failure message is visible');
    assert.equal(await promptVisible(g.page), false, 'the press-a-key prompt that cannot work is gone');
    assert.deepEqual(violations, [], 'no CSP violation');
  } finally {
    await g.stop();
  }
});

test('a module that throws while it evaluates shows the same message', async () => {
  const g = await startGame();
  try {
    await g.page.route('**/js/credits.js', async (r) => {
      const res = await r.fetch();
      await r.fulfill({ response: res, body: `${await res.text()}\nthrow new Error('boot-failure test');\n` });
    });
    await g.page.goto(g.baseUrl);
    await g.page.waitForLoadState('load');
    await g.page.waitForTimeout(400);
    assert.match(await visibleFailure(g.page), FAILURE_TEXT);
  } finally {
    await g.stop();
  }
});

test('a module that fails to parse shows the same message', async () => {
  const g = await startGame();
  try {
    await g.page.route('**/js/levels.js', (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: 'export const = ;' }));
    await g.page.goto(g.baseUrl);
    await g.page.waitForLoadState('load');
    await g.page.waitForTimeout(400);
    assert.match(await visibleFailure(g.page), FAILURE_TEXT);
  } finally {
    await g.stop();
  }
});

test('a healthy boot shows no message, keeps its prompt, and answers Space', async () => {
  const g = await startGame();
  try {
    const violations = await cspWatch(g.page);
    await g.page.goto(g.baseUrl);
    await g.page.evaluate(() => localStorage.clear());
    await g.page.reload();
    await g.page.waitForLoadState('load');
    await g.page.waitForTimeout(400);
    assert.equal(await visibleFailure(g.page), '', 'no failure message on a healthy boot');
    assert.equal(await promptVisible(g.page), true, 'the title prompt is shown');
    assert.deepEqual(g.consoleErrors, [], 'a healthy boot logs no errors');
    // A runtime error AFTER boot is not a boot failure: the message must stay away.
    await g.page.evaluate(() => { setTimeout(() => { throw new Error('later, in play'); }, 0); });
    await g.page.waitForTimeout(200);
    assert.equal(await visibleFailure(g.page), '', 'a later error never shows the boot message');
    await g.page.click('body');
    await g.page.keyboard.press('Space');
    await g.page.waitForTimeout(500);
    const nameShown = await g.page.evaluate(() => {
      const el = document.getElementById('name-setup');
      return !!el && el.offsetParent !== null;
    });
    assert.ok(nameShown, 'Space opens name entry: the game booted');
    assert.deepEqual(violations, [], 'no CSP violation');
  } finally {
    await g.stop();
  }
});

test('a slow module is not a failure: no message while it loads, a working game after', async () => {
  const g = await startGame();
  try {
    let release;
    const held = new Promise((ok) => { release = ok; });
    await g.page.route('**/js/levels.js', async (r) => { await held; await r.continue(); });
    await g.page.goto(g.baseUrl, { waitUntil: 'domcontentloaded' }).catch(() => {});
    await g.page.waitForTimeout(2500);
    assert.equal(await visibleFailure(g.page), '', 'no message while a module is still loading');
    release();
    await g.page.waitForLoadState('load');
    await g.page.waitForTimeout(400);
    assert.equal(await visibleFailure(g.page), '', 'no message once it arrives');
    assert.equal(await promptVisible(g.page), true);
  } finally {
    await g.stop();
  }
});

test('with JavaScript off, the title says the arcade needs it (noscript)', async () => {
  const g = await startGame();
  const ctx = await g.browser.newContext({ javaScriptEnabled: false, viewport: { width: 1280, height: 800 } });
  try {
    const page = await ctx.newPage();
    await page.goto(g.baseUrl);
    const notice = page.locator('#noscript-notice');
    assert.ok(await notice.isVisible(), 'the noscript message is visible');
    const visible = await notice.innerText();
    assert.match(visible, /JAVASCRIPT/);
    assert.doesNotMatch(visible, /https?:|www\.|\.com\b/i, 'no address to retype');
  } finally {
    await ctx.close();
    await g.stop();
  }
});
