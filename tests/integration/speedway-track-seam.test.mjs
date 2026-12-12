// Enforces: INV-83 / INV-88 (a ghost recorded at another lap length still races at
// the same PACE — never a car that finished long ago and parks, STRATEGY.md §5 "Act 7")
// and theme-authoring.md "Canvas discipline" / track.js's own rule that "a renderer must
// never break the lap": a renderer that throws mid-draw must not leak canvas state
// (an unbalanced save() each frame grows the state stack without bound).
//
// Both drive the REAL js/speedway/track.js in the real browser through its own seam —
// `startTrack(canvas, trackModule)` — with a purpose-built track module. Observable:
// what the scene callback is handed (`ghostProgress`, `ms`) and the canvas save/restore
// balance. No pixel or geometry is read.
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { startGame, slotsSeed } from '../helpers/game-driver.mjs';

const T = 60_000;
const SPLITS = 64;

function ghostFor(keys, ms) {
  return { ms, splits: Array.from({ length: SPLITS }, (_, i) => Math.round((ms * i) / (SPLITS - 1))), keys, acc: 95, at: 1_700_000_000_000 };
}

describe('INV-83/88 — a ghost recorded at another lap length keeps its pace', () => {
  test('at a longer lap (EXPERIENCE 3.5x) the ghost is at the same fraction of the lap it reached at the same pace, not parked early', { timeout: T }, async () => {
    const stored = ghostFor(100, 6000);
    const g = await startGame({
      settings: { winRatio: 3.5 },
      localStorage: {
        'kk-slots': JSON.stringify(slotsSeed({ games: [{
          name: 'OONA', furthestLevel: 25, completed: {}, cards: [],
          speedway: { 'seam-track': { v: 1, last: stored, best: null, laps: 1, chars: 100, cleanBest: 3 } },
        }] })),
      },
    });
    try {
      await g.page.goto(g.baseUrl);
      await g.page.waitForTimeout(500);
      const out = await g.page.evaluate(async (storedGhost) => {
        const Track = await import('/js/speedway/track.js');
        const Ghost = await import('/js/speedway/ghost.js');
        const samples = [];
        const mod = {
          id: 'seam-track', lapChars: 100,
          drawScene(ctx, W, H, s) { if (s.phase === 'racing') samples.push({ ms: s.ms, gp: s.ghostProgress, lapChars: s.lapChars }); },
        };
        Track.startTrack(document.getElementById('invaders-canvas'), mod);
        Track.handleKey({ key: ' ', preventDefault() {} });         // leave the grid
        await new Promise((r) => setTimeout(r, 2500));
        Track.stopTrack();
        // The stored ghost, asked at the time the SAME PACE would have it at this lap's length.
        const rows = samples.filter((x) => x.ms > 500 && x.gp !== null).map((x) => ({
          ...x, expected: Ghost.ghostProgressAt(storedGhost, x.ms * (storedGhost.keys / x.lapChars)),
        }));
        return rows;
      }, stored);
      assert.ok(out.length > 10, 'the lap ran and drew frames with a ghost');
      assert.ok(out[0].lapChars > stored.keys * 2, 'the lap is genuinely longer than the recorded one');
      for (const r of out) {
        assert.ok(Math.abs(r.gp - r.expected) < 0.02, `ghost at ${r.ms} ms should be at ${r.expected.toFixed(3)}, was ${r.gp.toFixed(3)}`);
      }
    } finally { await g.stop(); }
  });
});

describe('a track renderer that throws never leaks canvas state', () => {
  test('save() calls made by a renderer before it throws are unwound — the state stack does not grow frame after frame', { timeout: T }, async () => {
    const g = await startGame();
    try {
      await g.page.goto(g.baseUrl);
      await g.page.waitForTimeout(500);
      const growth = await g.page.evaluate(async () => {
        const Track = await import('/js/speedway/track.js');
        const P = CanvasRenderingContext2D.prototype;
        const origSave = P.save, origRestore = P.restore;
        let depth = 0;
        P.save = function () { depth++; return origSave.call(this); };
        P.restore = function () { depth--; return origRestore.call(this); };
        const mod = { id: 'throwing-track', lapChars: 40, drawScene(ctx) { ctx.save(); ctx.save(); throw new Error('boom'); } };
        const frames = (n) => new Promise((resolve) => { let i = 0; const step = () => (++i >= n ? resolve() : requestAnimationFrame(step)); requestAnimationFrame(step); });
        try {
          Track.startTrack(document.getElementById('invaders-canvas'), mod);
          await frames(5);
          const a = depth;
          await frames(40);
          const b = depth;
          Track.stopTrack();
          return b - a;
        } finally { P.save = origSave; P.restore = origRestore; }
      });
      assert.ok(growth <= 0, `the save stack grew by ${growth} over 40 frames of a throwing renderer`);
    } finally { await g.stop(); }
  });
});
