// The collection gallery's SHELVES — one per card bank.
//
// Enforces: INV-173 (the act shelf waits for Level 15 COMPLETE, as Free Play does) and
//           the collection gallery shows every collectable card (INV-101 in STRATEGY.md is the act-card gate; this test is not under it): no card
// exists in any bank that the gallery cannot show on some shelf. That is the general
// form of the defect this file was written for — the gallery rendered `allCards()`
// (the arcade bank only) while `Slots.collectCardId` happily stored wing and act card
// ids, so eight cards were collectable, counted by the slot picker's ★, and shown on
// no screen in the game, ever.
//
// Design sources: .claude/rules/product.md §History Cards (a browsable gallery with
// `???` silhouettes to tease replay); docs/specs/hardware-wing.md §5.4.4 and
// docs/specs/act-exclusive-cards.md §5.4 (scoped denominators, a shelf per bank, and
// "a shelf appears only once its cards are reachable"); INV-100 (never a blended
// numerator over a single-bank denominator).
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import '../helpers/stubs.mjs';

const REPO = join(dirname(fileURLToPath(import.meta.url)), '..', '..');

const cards = await import('../../js/history-cards.js');
const { collectionShelves } = await import('../../js/ui/screens.js');
const { KEY_CARDS } = await import('../../js/key-cards.js');

// Design moved 2026-10-31: a FOURTH bank (keyboard cards) — docs/specs/semicolon-teaching-beat.md
// §5.1/§5.4 + INV-154 ("its own array... a shelf appears only once its cards are reachable").
const ALL_BANK_CARDS = [...cards.HISTORY_CARDS, ...cards.WING_CARDS, ...cards.ACT_CARDS, ...KEY_CARDS];
const everyId = ALL_BANK_CARDS.map(c => c.id);

// The most-progressed save the game can produce: finished the whole curriculum and
// holding every card there is.
const maxed = () => collectionShelves({ furthestLevel: 25, collectedIds: everyId });

describe('INV-101 — every collectable card is displayable somewhere in the gallery', () => {
  test('a completed save sees every id in some shelf', () => {
    const shown = new Set(maxed().flatMap(s => s.cards.map(c => c.id)));
    const missing = everyId.filter(id => !shown.has(id));
    assert.deepEqual(
      missing, [],
      'these ids can be COLLECTED but never BROWSED — add a shelf for their bank/wing/act'
    );
  });

  test('a card the player HOLDS is shown even if its shelf is not yet reachable', () => {
    // A player can hold a wing/act card and then... well, they cannot un-progress; but a
    // hand-edited or migrated save can. Hiding an earned card is the exact bug being fixed.
    for (const card of [...cards.WING_CARDS, ...cards.ACT_CARDS]) {
      const shelves = collectionShelves({ furthestLevel: 1, collectedIds: [card.id] });
      const shown = shelves.flatMap(s => s.cards.map(c => c.id));
      assert.ok(shown.includes(card.id), `held card ${card.id} was hidden from its owner`);
    }
  });

  test('no card appears on two shelves — one card, one home', () => {
    const shown = maxed().flatMap(s => s.cards.map(c => c.id));
    assert.equal(new Set(shown).size, shown.length, 'a card is double-shelved');
  });
});

describe('shelf counts are scoped to their own shelf — never a blended number (INV-100)', () => {
  test('THE CABINETS shelf agrees with bankProgress("arcade") exactly', () => {
    const held = [...cards.HISTORY_CARDS.slice(0, 5), ...cards.WING_CARDS, ...cards.ACT_CARDS]
      .map(c => c.id);
    const arcade = collectionShelves({ furthestLevel: 25, collectedIds: held })
      .find(s => s.id === 'arcade');
    const prog = cards.bankProgress('arcade', held);
    assert.deepEqual({ found: arcade.found, total: arcade.total }, prog,
      'the arcade shelf must read exactly what bankProgress says — no other bank may leak in');
    assert.equal(arcade.total, cards.HISTORY_CARDS.length);
    assert.equal(arcade.found, 5, 'wing/act ids must not inflate the arcade numerator');
  });

  test('every shelf`s found is counted over that shelf`s OWN cards only', () => {
    const held = everyId;
    for (const shelf of collectionShelves({ furthestLevel: 25, collectedIds: held })) {
      assert.equal(shelf.total, shelf.cards.length, `${shelf.id} total is not its own card count`);
      assert.equal(shelf.found, shelf.cards.length, `${shelf.id} found must reach its own total`);
    }
  });

  test('an id the game no longer knows never inflates any count', () => {
    for (const shelf of collectionShelves({ furthestLevel: 25, collectedIds: ['not-a-real-card'] })) {
      assert.equal(shelf.found, 0, `${shelf.id} counted a stale id`);
    }
  });
});

describe('a shelf is never shown for cards the player cannot reach', () => {
  test('a mid-curriculum save (level 10) sees ONLY the arcade shelf', () => {
    const shelves = collectionShelves({ furthestLevel: 10, collectedIds: [] });
    assert.deepEqual(shelves.map(s => s.id), ['arcade'],
      'below both gates (act layer L15, THE HARDWARE L20) nothing else may be advertised');
  });

  test('the act layer appears once Level 15 is COMPLETE, not merely reached (INV-173)', () => {
    // furthestLevel is the furthest UNLOCKED level: 15 means Level 14 is cleared and Level 15 is
    // still to play, so Free Play deals no act card yet and the gallery must not advertise a shelf.
    const reachedOnly = collectionShelves({ furthestLevel: cards.ACT_CARD_UNLOCK_LEVEL, collectedIds: [] });
    const earned = collectionShelves({ furthestLevel: cards.ACT_CARD_UNLOCK_LEVEL + 1, collectedIds: [] });
    assert.ok(!reachedOnly.some(s => s.id.startsWith('act:')), 'an act shelf showed before Level 15 was complete');
    if (cards.ACT_CARDS.length) {
      assert.ok(earned.some(s => s.id.startsWith('act:')), 'the act layer did not open once Level 15 was complete');
    }
  });

  test('the gallery and Free Play agree on when the act layer is earned (INV-173)', () => {
    for (let lvl = 1; lvl <= 25; lvl++) {
      const shelf = collectionShelves({ furthestLevel: lvl, collectedIds: [] }).some(s => s.id.startsWith('act:'));
      assert.equal(shelf, cards.actLayerEarned(lvl) && cards.ACT_CARDS.length > 0, `furthestLevel ${lvl}`);
    }
  });

  test('a save that already holds an act card still sees its shelf (never hide what you own)', () => {
    if (!cards.ACT_CARDS.length) return;
    const held = collectionShelves({ furthestLevel: 3, collectedIds: [cards.ACT_CARDS[0].id] });
    assert.ok(held.some(s => s.id === 'act:' + cards.ACT_CARDS[0].act));
  });

  test('WOPR bypass still opens every act shelf', () => {
    if (!cards.ACT_CARDS.length) return;
    const shelves = collectionShelves({ furthestLevel: 1, collectedIds: [], bypass: true });
    assert.ok(shelves.some(s => s.id.startsWith('act:')));
  });

  test('THE HARDWARE shelf appears at level 20 and not at 19', () => {
    const at19 = collectionShelves({ furthestLevel: 19, collectedIds: [] });
    const at20 = collectionShelves({ furthestLevel: 20, collectedIds: [] });
    assert.ok(!at19.some(s => s.id === 'wing:hardware'));
    assert.ok(at20.some(s => s.id === 'wing:hardware'));
  });

  test('an act shelf needs its OWN first cabinet unlocked, not just the layer', () => {
    // Act 5 starts at level 21. At level 16 the layer is earned but Act 5 is not.
    const at16 = collectionShelves({ furthestLevel: 16, collectedIds: [] });
    assert.ok(!at16.some(s => s.id === 'act:5'), 'act 5 advertised before its cabinets exist');
  });

  test('an act with no cards written yet gets no shelf at all', () => {
    const shelves = collectionShelves({ furthestLevel: 25, collectedIds: [] });
    for (let act = 1; act <= 5; act++) {
      const has = shelves.some(s => s.id === 'act:' + act);
      assert.equal(has, cards.cardsForAct(act).length > 0,
        `act ${act}: a shelf must exist exactly when that act has cards`);
    }
  });

  test('the WOPR select bypass opens every shelf, like every other gate in the game', () => {
    const shelves = collectionShelves({ furthestLevel: 1, collectedIds: [], bypass: true });
    assert.ok(shelves.some(s => s.id === 'wing:hardware'));
    if (cards.ACT_CARDS.length) assert.ok(shelves.some(s => s.id.startsWith('act:')));
  });
});

describe('garbage in never throws and never over-reports (security.md rule 4)', () => {
  for (const bad of [undefined, null, {}, { furthestLevel: NaN, collectedIds: 'nope' },
    { furthestLevel: '25', collectedIds: [null, 7, {}] }]) {
    test(`tolerates ${JSON.stringify(bad)}`, () => {
      const shelves = collectionShelves(bad);
      assert.ok(Array.isArray(shelves) && shelves.length >= 1, 'the arcade shelf always exists');
      for (const s of shelves) assert.ok(s.found >= 0 && s.found <= s.total);
    });
  }
});

// ── The two tables screens.js restates from cabinet-art.js (journal L41) ──────
// Neither BACK_WALL_DOORS nor ACTS is exported, so the gallery keeps its own copy
// of a wing's unlock level and the act names. That is allowed only if something
// fails loudly when they drift. This is that something.
describe('L41 — the gallery`s copies of cabinet-art facts stay in agreement', () => {
  const cabinetArt = readFileSync(join(REPO, 'js', 'ui', 'cabinet-art.js'), 'utf8');
  const screensSrc = readFileSync(join(REPO, 'js', 'ui', 'screens.js'), 'utf8');

  test('THE HARDWARE`s shelf unlock level matches its door in BACK_WALL_DOORS', () => {
    const door = /id:\s*'hardware'[\s\S]{0,1400}?unlockLevel:\s*(\d+)/.exec(cabinetArt);
    assert.ok(door, 'could not find the hardware door`s unlockLevel in cabinet-art.js');
    const shelf = /wing:\s*'hardware'[^}]*unlockLevel:\s*(\d+)/.exec(screensSrc);
    assert.ok(shelf, 'could not find the hardware shelf`s unlockLevel in screens.js');
    assert.equal(shelf[1], door[1],
      'the gallery would show (or hide) THE HARDWARE shelf at a different level than its door opens');
  });

  test('the shelf act names match ACTS', () => {
    const table = /const ACTS = \[([\s\S]*?)\n\];/.exec(cabinetArt);
    assert.ok(table, 'could not find ACTS in cabinet-art.js');
    const names = [...table[1].matchAll(/name:\s*'([^']+)'/g)].map(m => m[1]);
    assert.equal(names.length, 5);
    const shelfNames = /const ACT_NAMES = \[([^\]]*)\]/.exec(screensSrc);
    assert.ok(shelfNames, 'could not find ACT_NAMES in screens.js');
    const mine = [...shelfNames[1].matchAll(/'([^']+)'/g)].map(m => m[1]);
    assert.deepEqual(mine, names, 'a shelf heading names an act differently than the select screen does');
  });
});

// ── THE KEYBOARD shelf (fourth bank) ───────────────────────────────────────────
// Enforces: INV-154 / INV-162 — docs/specs/semicolon-teaching-beat.md §5.4: "The KEYBOARD
// shelf is visible once furthestLevel >= min(KEY_CARDS.level), or under bypass"; counts are
// scoped to the shelf's own bank (INV-100).
describe('INV-154/162 — THE KEYBOARD shelf appears at its first card`s level, counting only itself', () => {
  const firstLevel = Math.min(...KEY_CARDS.map(c => c.level));
  const keyShelf = (opts) => collectionShelves(opts).find(s => s.id === 'keyboard');

  test('hidden the level before, shown at its level', () => {
    assert.equal(keyShelf({ furthestLevel: firstLevel - 1, collectedIds: [] }), undefined);
    assert.ok(keyShelf({ furthestLevel: firstLevel, collectedIds: [] }));
  });

  test('the WOPR bypass opens it, like every other gate', () => {
    assert.ok(keyShelf({ furthestLevel: 1, collectedIds: [], bypass: true }));
  });

  test('a held keyboard card is shown even below the gate (hiding an earned card is the bug)', () => {
    assert.ok(keyShelf({ furthestLevel: 1, collectedIds: [KEY_CARDS[0].id] }));
  });

  test('its found / total counts keyboard cards only', () => {
    const held = [...cards.HISTORY_CARDS.slice(0, 3).map(c => c.id), KEY_CARDS[0].id];
    const s = keyShelf({ furthestLevel: 25, collectedIds: held });
    assert.deepEqual({ found: s.found, total: s.total }, { found: 1, total: KEY_CARDS.length });
  });
});
