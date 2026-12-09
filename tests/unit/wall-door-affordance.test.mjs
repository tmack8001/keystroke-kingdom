// A bonus act's entry door is set dressing, never a target. It must SAY it is the door
// (Trevor, 2026-12-09: the Act 7 "THE BACK ROOM" tile looked like a pickable cabinet).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const art = readFileSync(new URL('../../js/ui/cabinet-art.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../../css/screens.css', import.meta.url), 'utf8');

test('the wall door is labelled as the door you came in by, not given a machine-like name', () => {
  const block = art.slice(art.indexOf('select-wall-door'), art.indexOf('select-wall-door') + 900);
  assert.match(block, /label:\s*'THE DOOR'/);
  assert.match(block, /arrow:\s*'left'/);
  assert.match(block, /YOU CAME IN THIS WAY/);
  assert.doesNotMatch(block, /label:\s*wing\.door\.label/, 'must not reuse the wing\'s own name');
});

test('the wall door stays non-interactive and is visually set apart from the machines', () => {
  const rule = css.slice(css.indexOf('.select-wall-door {'), css.indexOf('.select-wall-door {') + 700);
  assert.match(rule, /pointer-events:\s*none/);
  assert.match(rule, /border-right:/);
  assert.match(rule, /transform:\s*scale\(/);
});

test('nav markers are CSS-drawn triangles, never typed glyphs that sit off-centre', () => {
  assert.match(css, /\.tri-up\b/);
  assert.match(css, /\.tri-down\b/);
  assert.match(css, /\.tri-left\b/);
  // The act lines, the door and the gallery markers must not type ▲ ▼ ◀ into their text.
  const act = art.slice(art.indexOf('function navLine'));
  assert.doesNotMatch(act, /`[▲▼]\s+ACT/, 'act lines must go through navLine');
  assert.doesNotMatch(art, /\\u25C0/, 'the door label must not type a ◀');
});
