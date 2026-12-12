// Enforces: INV-177 — STRATEGY.md §5 "A riddle never eats or mangles the child's letters
// around an alias arrival" (extends INV-53/INV-55) — product.md §3
// "Reinforce, Don't Punish": a correct answer is never mangled by the game.
// Design source: js/textworld/tileworld.js header — the one-letter compass aliases
// (n/s/e/w) quietly absorb the TAIL of the word they abbreviate, in MOVE mode, so
// typing the whole word 'north' moves once. That tail belongs to the move; it must
// not eat the first key of a riddle ANSWER typed right after arriving next to a
// creature (an answer 'egg' after the alias 'w', whose word tail is 'est').
//
// Observable: the answer box the game DRAWS (a fillText string recorder — strings
// only) and the creature's own authored reward line once the answer is accepted.
// Fixtures are derived from the worlds' own data (creature answers, edges), never
// hard-coded: any (creature, final-step alias) pair whose first authored answer
// starts with the first letter of that alias's compass-word tail is a real hit.
//
// The other half of the same contract: the leftover tail dies WITH the riddle. After
// the riddle is solved, stepped back from, or answered wrongly and left, the next
// letters are movement again (an alias still moves the player), never silently eaten
// as the end of a word the child finished minutes ago. Movement is observed through
// the '@' glyph the game draws (did its drawn position change), never a coordinate value.

import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import {
  startGame, toTextWorldDoor, readScreen, press, typeSequence,
} from '../helpers/game-driver.mjs';
import { installDrawRecorder, captureDrawn, drawnIncludes } from '../helpers/draw-recorder.mjs';
import { buildTileGraph } from '../helpers/tile-graph.mjs';
import { GlimmerDeep, Whisperwood } from '../../js/textworld/tile-worlds.js';
import { buildPool } from '../../js/textworld/riddles.js';

const T = 120_000;
const WORLDS = [{ world: GlimmerDeep, hubIndex: 1 }, { world: Whisperwood, hubIndex: 2 }];
// The aliases and the compass word each abbreviates (tileworld.js's player-facing vocabulary).
const ALIAS = { north: 'n', south: 's', east: 'e', west: 'w' };

const key = (n) => `${n.screen}:${n.r}:${n.c}`;
const near = (a, p) => a.screen === p.screen && Math.max(Math.abs(a.r - p.r), Math.abs(a.c - p.c)) === 1;

// Every (world, creature, final alias step) whose first authored answer starts with
// the first letter of the alias's compass-word tail, with the route to get there.
function candidates() {
  const out = [];
  for (const { world, hubIndex } of WORLDS) {
    const graph = buildTileGraph(world);
    // All nodes reachable from the start, with a path that never comes adjacent to `avoid`.
    const reach = (avoid) => {
      const seen = new Map([[key(graph.start), { node: graph.start, path: [] }]]);
      const q = [graph.start];
      while (q.length) {
        const n = q.shift();
        for (const { dir, node: nx } of graph.neighbors(n)) {
          if (seen.has(key(nx)) || near(nx, avoid)) continue;
          seen.set(key(nx), { node: nx, path: [...seen.get(key(n)).path, dir] });
          q.push(nx);
        }
      }
      return seen;
    };
    for (const npc of world.npcs) {
      const first = buildPool(npc)[0];
      let pos = null;
      for (const [k, slot] of graph.npcByPos) if (slot === npc.slot) { const [s, r, c] = k.split(':').map(Number); pos = { screen: s, r, c }; }
      if (!pos || npc.gate) continue;
      const seen = reach(pos);
      for (const { node: B, path } of seen.values()) {
        for (const { dir, node: A } of graph.neighbors(B)) {
          if (!near(A, pos) || seen.has(key(A))) continue;   // A is adjacent: arriving there opens the riddle
          const tail = dir.slice(1);
          const ans = first.answers.find((a) => a[0] === tail[0]);
          out.push({ world, hubIndex, npc, route: path, lastDir: dir, tailMatch: !!ans, answer: ans || first.answers[0], reward: first.reward });
        }
      }
    }
  }
  return out;
}

describe('INV-177 — a riddle answer typed right after arriving by a compass alias is never mangled', () => {
  const all = candidates();
  // One per alias letter, so each tail ('orth', 'outh', 'ast', 'est') is exercised where the data allows.
  const picked = [];
  for (const c of [...all].filter((x) => x.tailMatch).sort((a, b) => b.answer.length - a.answer.length)) if (!picked.some((p) => p.lastDir === c.lastDir)) picked.push(c);
  // Arriving by 'w' leaves the tail 'est', whose letters are themselves aliases ('e', 's'): the case
  // where a stale tail visibly eats a move. The shortest route keeps the test quick.
  const westCase = [...all].filter((x) => x.lastDir === 'west').sort((a, b) => a.route.length - b.route.length)[0];

  test('the worlds contain real cases (so this is not a vacuous test)', () => {
    assert.ok(picked.length >= 1, 'at least one creature whose first answer starts with an alias tail letter');
    assert.ok(westCase, 'at least one creature reachable by a final west step');
  });

  async function arrive(c) {
    const g = await startGame();
    await installDrawRecorder(g.page);
    await g.page.addInitScript(() => {          // remember where the player glyph was last drawn (compared, never asserted as a value)
      const C = window.CanvasRenderingContext2D;
      const orig = C.prototype.fillText;
      C.prototype.fillText = function (t, x, y, ...r) { if (t === '@') window.__kkAt = `${Math.round(x)},${Math.round(y)}`; return orig.call(this, t, x, y, ...r); };
    });
    await toTextWorldDoor(g.page, g.baseUrl);
    await g.page.keyboard.press('Space');
    await g.page.waitForTimeout(400);
    for (let n = 0; n < c.hubIndex; n++) { await g.page.keyboard.press('ArrowDown'); await g.page.waitForTimeout(120); }
    await g.page.keyboard.press('Enter');
    await g.page.waitForTimeout(500);
    assert.equal(await readScreen(g.page), null, 'a text world owns the canvas');
    for (const dir of c.route) { await press(g.page, ALIAS[dir]); await g.page.waitForTimeout(40); await g.page.keyboard.press('Space'); await g.page.waitForTimeout(40); }
    await press(g.page, ALIAS[c.lastDir]);
    await g.page.waitForTimeout(150);
    return g;
  }

  for (const c of picked) {
    test(`${c.world.id}: finishing the whole compass word typed after arriving ('${c.lastDir}') is not a wrong guess, and the next real answer still solves`, { timeout: T }, async () => {
      // Guards the one place the tail is handled (the Return that submits it). It does not fail on the
      // pre-wave code, where the tail was eaten silently; it fails on a naive fix that stops eating it
      // and then scores it as a guess ("Not quite"), which is the regression this wave could introduce.
      const g = await arrive(c);
      try {
        await typeSequence(g.page, c.lastDir.slice(1));
        await g.page.keyboard.press('Enter');
        await g.page.waitForTimeout(250);
        const after = await captureDrawn(g.page, 4);
        assert.ok(!drawnIncludes(after, 'Not quite') && !drawnIncludes(after, 'So close'), 'the leftover word is not scored as an answer');
        assert.ok(drawnIncludes(after, '> '), 'the riddle is still open, with an empty box');
        await typeSequence(g.page, c.answer);
        await g.page.keyboard.press('Enter');
        await g.page.waitForTimeout(250);
        const solved = await captureDrawn(g.page, 4);
        assert.ok(!drawnIncludes(solved, 'Not quite'), 'the real answer after the tail is accepted');
        if (c.reward) assert.ok(drawnIncludes(solved, c.reward.slice(0, 24)), 'the creature\'s reward line is shown');
      } finally { await g.stop(); }
    });
    test(`${c.world.id}: arriving next to creature ${c.npc.slot} by '${ALIAS[c.lastDir]}' then typing "${c.answer}" fills the box with "${c.answer}" and is accepted`, { timeout: T }, async () => {
      const g = await arrive(c);
      try {
        await typeSequence(g.page, c.answer);
        const drawn = await captureDrawn(g.page, 4);
        assert.ok(drawnIncludes(drawn, `> ${c.answer}`) && !drawn.some((s) => s === `> ${c.answer.slice(1)}`),
          `the answer box should read "> ${c.answer}"; drawn: ${JSON.stringify(drawn.filter((s) => s.startsWith('>')))}`);

        await g.page.keyboard.press('Enter');
        await g.page.waitForTimeout(250);
        const after = await captureDrawn(g.page, 4);
        assert.ok(!drawnIncludes(after, 'Not quite'), 'a correct answer is not told "Not quite"');
        if (c.reward) assert.ok(drawnIncludes(after, c.reward.slice(0, 24)), 'the creature\'s own reward line is shown');
        assert.deepEqual(g.consoleErrors, []);
      } finally { await g.stop(); }
    });
  }

  // After the riddle is gone, the tail ('est') must be gone too: 'e' is east again.
  const at = (page) => page.evaluate(() => window.__kkAt);
  async function leaves(how) {
    const c = westCase;
    const g = await arrive(c);
    try {
      await g.page.waitForTimeout(100);
      await how(g, c);
      await g.page.waitForTimeout(250);
      const before = await at(g.page);
      assert.ok(before, 'the player glyph is being drawn');
      await press(g.page, 'e');                  // the east alias: a real step back the way we came
      await g.page.waitForTimeout(250);
      assert.notEqual(await at(g.page), before, "'e' after leaving the riddle must move the player (the stale 'est' tail ate it)");
      // and the rest of the old tail is not lying in wait either: 's' (south) and 't' are ordinary again.
      assert.deepEqual(g.consoleErrors, []);
    } finally { await g.stop(); }
  }
  test('after the riddle is SOLVED, the arrival tail is gone: an alias still moves', { timeout: T }, async () => {
    await leaves(async (g, c) => { await typeSequence(g.page, c.answer); await g.page.keyboard.press('Enter'); });
  });
  test('after SPACE steps back from the riddle, the arrival tail is gone: an alias still moves', { timeout: T }, async () => {
    await leaves(async (g) => { await g.page.keyboard.press('Space'); });
  });
  test('after a WRONG answer and then stepping back, the arrival tail is gone: an alias still moves', { timeout: T }, async () => {
    await leaves(async (g) => {
      await typeSequence(g.page, 'zzq'); await g.page.keyboard.press('Enter'); await g.page.waitForTimeout(150);
      await g.page.keyboard.press('Space');
    });
  });
  test('after a WRONG answer and then SOLVING it, the arrival tail is gone: an alias still moves', { timeout: T }, async () => {
    await leaves(async (g, c) => {
      await typeSequence(g.page, 'zzq'); await g.page.keyboard.press('Enter'); await g.page.waitForTimeout(150);
      await typeSequence(g.page, c.answer); await g.page.keyboard.press('Enter');
    });
  });
});
