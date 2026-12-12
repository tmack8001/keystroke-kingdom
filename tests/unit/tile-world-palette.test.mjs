// Enforces: INV-54 — STRATEGY.md §5 (tile-world data integrity: everything the
// renderer meets is declared) and theme-authoring/visual-validation readability:
// a world's palette must DEFINE every colour the tile renderer reads. A trailing `//`
// comment once swallowed `floor`, `wall` and `friend` into a comment, so both worlds
// quietly fell back to hard-coded colours.
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import '../helpers/stubs.mjs';
import { GlimmerDeep, Whisperwood, TILE_PALETTE_KEYS } from '../../js/textworld/tile-worlds.js';

const SRC = readFileSync(join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'js', 'textworld', 'tileworld.js'), 'utf8');
const HEX = /^#[0-9a-f]{6}$/i;

describe('INV-54 — every tile world palette defines every key the renderer reads', () => {
  // The consumer's own contract: every `PAL.<key>` the renderer reads is a declared key.
  const readByRenderer = [...new Set([...SRC.matchAll(/\bPAL\.([a-z]+)/g)].map((m) => m[1]))];

  test('the declared key list covers every PAL.<key> tileworld.js reads', () => {
    assert.ok(readByRenderer.length > 0);
    for (const k of readByRenderer) assert.ok(TILE_PALETTE_KEYS.includes(k), `renderer reads PAL.${k} but it is not a declared palette key`);
  });

  for (const world of [GlimmerDeep, Whisperwood]) {
    test(`${world.title}: palette defines every declared key as a colour`, () => {
      for (const k of TILE_PALETTE_KEYS) {
        assert.match(String(world.palette[k]), HEX, `${world.id}.palette.${k} must be a #rrggbb colour (not swallowed by a comment)`);
      }
    });
  }
});
