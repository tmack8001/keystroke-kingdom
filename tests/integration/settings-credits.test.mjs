// Enforces: the open-source thank-you is reachable and honest, and the page keeps to itself.
//
// Design sources (the test asserts what THESE say, never what the code does):
//   - README "License and thanks" + THIRD-PARTY-NOTICES.md: every project the game is built with is
//     credited IN the game, under Settings → THANKS AND CREDITS, from the one list in js/credits.js.
//   - security.md rule 6 + README "It keeps to itself": the page makes NO request to another origin
//     (no CDN, no web font host, no analytics) — a visitor's IP, a child's included, goes nowhere else.
//   - security.md rule 1: the screen is drawn with textContent, so a name can never become markup.
//   - product.md One Rule: a read-only screen that Escape always leaves; nothing here can stop play.
//
// Doctrine (STRATEGY.md §2): reach it through the real keys, assert observable DOM, and do it TWICE.

import { test, describe, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { startGame, coldOpenToTitle, readScreen } from '../helpers/game-driver.mjs';
import { COMPONENTS, PROJECT } from '../../js/credits.js';

const HARD_TIMEOUT = 120000;
const SETTLE = 180;

async function selectSettingsRow(page, label) {
  for (let i = 0; i < 40; i++) {
    const sel = await page.evaluate(() =>
      document.querySelector('#settings-rows .settings-row.selected .settings-row-label')?.textContent || '');
    if (sel === label) return;
    await page.keyboard.press('ArrowDown');
    await page.waitForTimeout(70);
  }
  throw new Error(`settings row not found: ${label}`);
}

async function openCredits(page) {
  await page.keyboard.press('Tab');
  await page.waitForTimeout(SETTLE);
  assert.equal(await readScreen(page), 'settings-screen', 'Tab opened Settings');
  await selectSettingsRow(page, 'THANKS AND CREDITS');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(SETTLE);
  assert.equal(await readScreen(page), 'credits-screen', 'Enter opened THANK YOU');
}

// Settings → title. Tab (and Escape) both save and close Settings, so every test that opens it
// via Tab must leave it first, or its next Tab would close it instead.
async function backToTitle(page) {
  await page.keyboard.press('Escape');
  await page.waitForTimeout(SETTLE);
  assert.equal(await readScreen(page), 'title-screen', 'Escape from Settings returned to the title');
}

describe('THANKS AND CREDITS', () => {
  let g;
  const requests = [];
  before(async () => {
    g = await startGame({ settings: { playerName: 'PARENT' } });
    // Record every request the page makes BEFORE the first navigation.
    g.page.on('request', (r) => requests.push(r.url()));
    await coldOpenToTitle(g.page, g.baseUrl);
  });
  after(async () => { await g.stop(); });

  test('Settings → THANKS AND CREDITS opens the screen and Escape returns to Settings', {
    timeout: HARD_TIMEOUT,
  }, async () => {
    await openCredits(g.page);
    await g.page.keyboard.press('Escape');
    await g.page.waitForTimeout(SETTLE);
    assert.equal(await readScreen(g.page), 'settings-screen', 'Escape went back, never trapped');
    await backToTitle(g.page);
  });

  test('it credits every project in js/credits.js, with its licence, and states the project licence', {
    timeout: HARD_TIMEOUT,
  }, async () => {
    // Second time through the same door: a startling share of bugs only exist on the second run.
    await openCredits(g.page);
    const text = await g.page.evaluate(() => document.getElementById('credits-screen').innerText);
    for (const c of COMPONENTS) {
      assert.ok(text.includes(c.name.toUpperCase()), `${c.name} is credited on screen`);
    }
    assert.ok(text.includes(`${PROJECT.license} LICENSED`), 'the game\'s own licence is stated');
    assert.ok(text.includes('OFL-1.1'), 'the font\'s licence is shown');
    assert.ok(!/https?:|www\.|\.com\b/i.test(text), 'no address is drawn on screen (kids retype what they see)');
    await g.page.keyboard.press('Escape');
    await g.page.waitForTimeout(SETTLE);
    assert.equal(await readScreen(g.page), 'settings-screen');
    await backToTitle(g.page);
  });

  test('the credits screen is read-only: nothing on it is a link, input or button', {
    timeout: HARD_TIMEOUT,
  }, async () => {
    await openCredits(g.page);
    const n = await g.page.evaluate(() =>
      document.querySelectorAll('#credits-screen a, #credits-screen input, #credits-screen button, #credits-screen textarea').length);
    assert.equal(n, 0);
    await g.page.keyboard.press('Escape');
    await g.page.waitForTimeout(SETTLE);
    await backToTitle(g.page);
  });

  test('the pixel font loads from this server, and nothing was requested from any other origin', {
    timeout: HARD_TIMEOUT,
  }, async () => {
    const ok = await g.page.evaluate(async () => {
      await document.fonts.load('10px "Press Start 2P"');
      return document.fonts.check('10px "Press Start 2P"');
    });
    assert.ok(ok, 'Press Start 2P is loaded');
    const origin = new URL(g.baseUrl).origin;
    const foreign = requests.filter((u) => /^https?:/i.test(u) && new URL(u).origin !== origin);
    assert.deepEqual(foreign, [], `the page requested another origin: ${foreign.join(', ')}`);
    assert.ok(requests.some((u) => u.endsWith('/css/fonts/PressStart2P-Regular.ttf')),
      'the font file itself was fetched from the game\'s own server');
  });
});
