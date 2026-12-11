// Enforces: INV-96..99 — STRATEGY.md §5; docs/specs/hardware-wing.md §0.5 ("the verb
// is the boot line") and the module header of js/hardware/hub.js; product.md §3
// (the wrong-keypress contract: the expected character STAYS AND WAITS, nothing
// advances, nothing is taken away) and the wings' anti-trap rule (Escape always
// walks out, one level at a time, ending in the arcade); Act 6's TF-T1 lesson
// (a card is credited when the machine wakes, never only on the way out).
//
// js/hardware/hub.js draws only on the canvas, so the observable is the WORDS it
// draws (a fillText string recorder, never a coordinate or pixel), the visible
// screen name, and the `kk-slots` save. The input is real key events through the
// real game, up to the real back-wall door.
import { test, describe, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { startGame, toSelect, walkToWingDoor, readScreen, slotsSeed } from '../helpers/game-driver.mjs';
import { installDrawRecorder, captureDrawn, drawnIncludes } from '../helpers/draw-recorder.mjs';
import { STATIONS } from '../../js/hardware/stations.js';
import { cardsForStation } from '../../js/history-cards.js';

const T = 90_000;
const STATION = STATIONS[0];                         // the first machine on the wall: the cursor starts on it
const LINES = STATION.boot;
// The first thing the machine SAYS in answer to its first line — only ever drawn once that line was entered.
const FIRST_ANSWER = (LINES[0].says || []).find((s) => s.trim());
// The card ids this station can hand over (data, never hard-coded).
const STATION_CARD_IDS = cardsForStation('hardware', STATION.id).map((c) => c.id);

let g;
beforeEach(async () => {
  g = await startGame();
  await installDrawRecorder(g.page);
  await toSelect(g.page, g.baseUrl);
  // A real saved game, so a station card has somewhere to be credited (the wopr bypass creates none).
  await g.page.evaluate((v) => localStorage.setItem('kk-slots', v), JSON.stringify(slotsSeed({ furthestLevel: 25 })));
  await walkToWingDoor(g.page, 'hardware');
  await g.page.keyboard.press('Space');               // through the door: the wing's wall of machines
  await g.page.waitForTimeout(700);
});
afterEach(async () => { await g.stop(); });

const drawn = () => captureDrawn(g.page, 3);
const slotCards = async () => g.page.evaluate(() => {
  try { const s = JSON.parse(localStorage.getItem('kk-slots')); return s.slots[s.active].cards || []; } catch { return null; }
});
const sit = async () => { await g.page.keyboard.press('Space'); await g.page.waitForTimeout(250); };
const typeLine = async (line) => {
  for (const ch of line) { await g.page.keyboard.press(ch === ' ' ? 'Space' : ch); await g.page.waitForTimeout(15); }
  await g.page.waitForTimeout(150);
};
const atMenu = async () => drawnIncludes(await drawn(), 'SIT DOWN');
const wakeIt = async () => { for (const l of LINES) await typeLine(l.type); };

describe('INV-96..99 — the hardware wing\'s input path', () => {
  test('a wrong key at a boot line waits: nothing advances, and the right keys still finish the line', { timeout: T }, async () => {
    assert.ok(await atMenu(), 'the wing opens on its wall of machines');
    await sit();
    assert.ok(!(await atMenu()), 'sitting down leaves the wall');
    // A wrong key before the first character, then a wrong key mid-line.
    const first = LINES[0].type;
    const wrongFor = (ch) => (ch.toUpperCase() === 'Q' ? 'Z' : 'Q');
    await g.page.keyboard.press(wrongFor(first[0]));
    await g.page.keyboard.press('Enter');             // an early Return is ignored too
    await g.page.waitForTimeout(150);
    assert.ok(!drawnIncludes(await drawn(), FIRST_ANSWER), 'a wrong key does not run the line');
    await typeLine(first.slice(0, 3));
    await g.page.keyboard.press(wrongFor(first[3]));
    await g.page.waitForTimeout(100);
    // Everything but the LAST character: had either wrong key been counted, the line would already have run.
    await typeLine(first.slice(3, -1));
    assert.ok(!drawnIncludes(await drawn(), FIRST_ANSWER), 'wrong keys were not counted as characters: the line is still waiting for its last one');
    await typeLine(first.slice(-1));                  // the waiting character was never skipped
    assert.ok(drawnIncludes(await drawn(), FIRST_ANSWER), 'the line runs once it is typed right');
  });

  test('Backspace is free, and lower-case works (these machines shouted)', { timeout: T }, async () => {
    await sit();
    const first = LINES[0].type;
    await typeLine(first.slice(0, 2));
    await g.page.keyboard.press('Backspace');
    await typeLine(first.slice(1).toLowerCase());
    assert.ok(drawnIncludes(await drawn(), FIRST_ANSWER), 'Backspace removed one character and the rest of the line still ran');
  });

  test('Escape walks out one level at a time: station → wall → the arcade', { timeout: T }, async () => {
    await sit();
    await g.page.keyboard.press('Escape'); await g.page.waitForTimeout(250);
    assert.ok(await atMenu(), 'Escape from a machine returns to the wall, not the arcade');
    assert.equal(await readScreen(g.page), null, 'still inside the wing');
    await g.page.keyboard.press('Escape'); await g.page.waitForTimeout(400);
    assert.equal(await readScreen(g.page), 'select-screen', 'Escape from the wall returns to the arcade');
  });

  test('the card is credited the moment the machine wakes — and walking away with Escape keeps it', { timeout: T }, async () => {
    assert.ok(STATION_CARD_IDS.length > 0, 'the first station has cards (else this clause is vacuous)');
    await sit();
    const lastLine = LINES[LINES.length - 1].type;
    for (const l of LINES.slice(0, -1)) await typeLine(l.type);
    assert.deepEqual((await slotCards()).filter((id) => STATION_CARD_IDS.includes(id)), [], 'no card before the machine wakes');
    await typeLine(lastLine);                          // the machine wakes here
    const owned = (await slotCards()).filter((id) => STATION_CARD_IDS.includes(id));
    assert.equal(owned.length, 1, 'exactly one station card is credited at wake, before any reveal');
    // INV-98: the credit rotated on the station's own namespaced key — never on a level's.
    const rotation = await g.page.evaluate(() => { const s = JSON.parse(localStorage.getItem('kk-slots')); return s.slots[s.active].cardRotation; });
    assert.deepEqual(rotation, { [`hw:${STATION.id}`]: 1 }, 'the wing rotates on "hw:<station>" and touches no level key');
    await g.page.keyboard.press('Escape'); await g.page.waitForTimeout(250);
    assert.ok(await atMenu(), 'Escape from the awake machine walks back to the wall');
    assert.deepEqual((await slotCards()).filter((id) => STATION_CARD_IDS.includes(id)), owned, 'the card is kept');
  });

  test('Space/Enter flow: sit down → boot → the card on the way out → back to the wall; Escape from the card goes to the wall', { timeout: T }, async () => {
    await sit();
    await wakeIt();
    await g.page.keyboard.press('Enter'); await g.page.waitForTimeout(250);     // leave the awake machine → the card
    const cardDrawn = await drawn();
    assert.ok(drawnIncludes(cardDrawn, 'FOUND'), `the card is revealed on the way out; drawn: ${JSON.stringify(cardDrawn.slice(0, 6))}`);
    assert.ok(!(await atMenu()));
    await g.page.keyboard.press('x'); await g.page.waitForTimeout(100);          // any other key is harmless
    assert.ok(drawnIncludes(await drawn(), 'FOUND'), 'a stray key does not dismiss the card');
    await g.page.keyboard.press('Space'); await g.page.waitForTimeout(250);
    assert.ok(await atMenu(), 'Space puts the card down and returns to the wall');
    // And Escape from a card also goes to the wall (never traps).
    await sit();
    await wakeIt();
    await g.page.keyboard.press('Space'); await g.page.waitForTimeout(250);
    assert.ok(drawnIncludes(await drawn(), 'FOUND'));
    await g.page.keyboard.press('Escape'); await g.page.waitForTimeout(250);
    assert.ok(await atMenu(), 'Escape from the card returns to the wall');
    assert.deepEqual(g.consoleErrors, []);
  });

  test('the wing re-fits its canvas when the window is resized, so nothing is drawn stretched', { timeout: T }, async () => {
    await sit();
    const fit = () => g.page.evaluate(() => {
      const c = document.getElementById('invaders-canvas');
      const r = c.getBoundingClientRect();
      return { w: c.width, h: c.height, cssW: Math.floor(r.width), cssH: Math.floor(r.height) };
    });
    const before = await fit();
    assert.equal(before.w, before.cssW); assert.equal(before.h, before.cssH);
    await g.page.setViewportSize({ width: 800, height: 900 });
    await g.page.waitForTimeout(500);
    const after = await fit();
    assert.notEqual(after.cssW, before.cssW, 'the viewport really changed');
    assert.equal(after.w, after.cssW, 'canvas backing width follows the displayed width');
    assert.equal(after.h, after.cssH, 'canvas backing height follows the displayed height');
  });
});
