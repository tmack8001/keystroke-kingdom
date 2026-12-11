// Enforces: INV-173 — docs/specs/act-exclusive-cards.md §5.2 ("available once Level 15
// is recorded complete"). furthestLevel is the furthest UNLOCKED level, so Level 15 is
// complete exactly when it is past the unlock level.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { actLayerEarned, ACT_CARD_UNLOCK_LEVEL } from '../../js/history-cards.js';

test('the layer is earned only once Level 15 is complete, not merely reached', () => {
  assert.equal(actLayerEarned(ACT_CARD_UNLOCK_LEVEL - 1), false);
  assert.equal(actLayerEarned(ACT_CARD_UNLOCK_LEVEL), false, 'Level 15 unlocked is not Level 15 complete');
  assert.equal(actLayerEarned(ACT_CARD_UNLOCK_LEVEL + 1), true);
  assert.equal(actLayerEarned(25), true);
  for (const junk of [null, undefined, NaN, 'fifteen', {}]) assert.equal(actLayerEarned(junk), false);
});
