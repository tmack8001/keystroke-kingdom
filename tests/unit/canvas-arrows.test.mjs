// Canvas hint lines draw ↑ ↓ as triangles centred on the capitals, not as typed glyphs
// whose position depends on whichever font supplies them (Trevor, 2026-12-09).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fillArrowText } from '../../js/ui/canvas-arrows.js';

// A recording context: 10px glyphs, caps ink 8px tall above the alphabetic baseline.
function fakeCtx({ align = 'center' } = {}) {
  const calls = [];
  return {
    calls,
    font: '10px "Press Start 2P", monospace',
    textAlign: align,
    fillText: (t, x, y) => calls.push({ op: 'text', t, x, y, align: undefined }),
    measureText: (t) => ({ width: t.length * 10, actualBoundingBoxAscent: 8, actualBoundingBoxDescent: 0 }),
    beginPath: () => calls.push({ op: 'begin' }),
    moveTo: (x, y) => calls.push({ op: 'move', x, y }),
    lineTo: (x, y) => calls.push({ op: 'line', x, y }),
    closePath: () => {},
    fill: () => calls.push({ op: 'fill' }),
  };
}

test('text with no arrow is passed straight to fillText, unchanged', () => {
  const ctx = fakeCtx();
  fillArrowText(ctx, 'ESC: BACK', 100, 50);
  assert.deepEqual(ctx.calls, [{ op: 'text', t: 'ESC: BACK', x: 100, y: 50, align: undefined }]);
});

test('each ↑ / ↓ becomes one filled triangle and the words are still drawn as text', () => {
  const ctx = fakeCtx();
  fillArrowText(ctx, '↑ ↓ CHOOSE', 200, 60);
  assert.equal(ctx.calls.filter((c) => c.op === 'fill').length, 2);
  const words = ctx.calls.filter((c) => c.op === 'text').map((c) => c.t).join('');
  assert.equal(words, '  CHOOSE');
  assert.ok(!ctx.calls.some((c) => c.op === 'text' && /[↑↓]/.test(c.t)), 'no typed arrow glyph is drawn');
});

test('the context is left as it was found (textAlign is restored)', () => {
  const ctx = fakeCtx({ align: 'center' });
  fillArrowText(ctx, '↑ ↓ CHOOSE', 200, 60);
  assert.equal(ctx.textAlign, 'center');
});

test('a triangle is vertically centred on the capitals, not on the baseline', () => {
  const ctx = fakeCtx();
  fillArrowText(ctx, '↑ GO', 200, 60);
  const ys = ctx.calls.filter((c) => c.op === 'move' || c.op === 'line').map((c) => c.y);
  const centre = (Math.min(...ys) + Math.max(...ys)) / 2;
  // caps ink spans y 52..60 for a baseline of 60 and an 8px cap height → centre 56
  assert.ok(Math.abs(centre - 56) < 0.01, `triangle centre ${centre} should be the caps centre 56`);
});

test('a line with a typed arrow keeps the width it had: the arrow takes one character cell', () => {
  const ctx = fakeCtx({ align: 'center' });
  fillArrowText(ctx, '\u2191 GO', 200, 60);       // 1 cell + ' GO' (3 cells) = 40 wide, so it starts at 180
  const first = ctx.calls.find((c) => c.op === 'text');
  assert.equal(first.x, 190, 'the text after the arrow starts one cell in from the line start');
});

test('the menu cursor \u25B8 is drawn as a triangle and unselected rows line up with it', () => {
  const sel = fakeCtx(), unsel = fakeCtx();
  fillArrowText(sel, '\u25B8  MONACO', 640, 200);
  fillArrowText(unsel, '   MONACO', 640, 200);
  assert.equal(sel.calls.filter((c) => c.op === 'fill').length, 1);
  assert.ok(!sel.calls.some((c) => c.op === 'text' && /\u25B8/.test(c.t)), 'no typed ▸ glyph');
  // 10px cells, centred on x=640. A row with no arrow goes to fillText as-is, anchored at its
  // CENTRE, so its left edge is 640 - width/2; MONACO starts 3 cells after the left edge on
  // BOTH rows.
  const selText = sel.calls.find((c) => c.op === 'text');          // '  MONACO', drawn from its left edge
  const unselLeft = 640 - ('   MONACO'.length * 10) / 2;
  assert.equal(selText.x + 2 * 10, unselLeft + 3 * 10);
});
