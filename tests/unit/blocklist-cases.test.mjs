// Enforces: security.md rule 7 — the browser re-check applies the same rule as the server,
// proven on the shared cases both languages run (journal L41).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { hasBlockedWord, isBlockedWord, setUserBlockedWords } from '../../js/word-blocklist.js';

const cases = JSON.parse(readFileSync(new URL('../fixtures/blocklist-cases.json', import.meta.url), 'utf8'));

test('every blocked case is caught in a sentence', () => {
  assert.ok(cases.blocked.length > 0);
  assert.deepEqual(cases.blocked.filter((w) => !hasBlockedWord(`You are ${w}, friend!`)), []);
});

test('no ordinary word is caught', () => {
  assert.ok(cases.allowed.length > 0);
  assert.deepEqual(cases.allowed.filter((w) => isBlockedWord(w)), []);
});

test("a parent's word covers its ordinary endings too", () => {
  setUserBlockedWords(['spinach', 'jump']);
  for (const w of ['spinach', 'jumps', 'jumping', 'jumped']) assert.ok(isBlockedWord(w), w);
  assert.ok(!isBlockedWord('jumbo'));
  setUserBlockedWords([]);
  assert.ok(!isBlockedWord('jumping'));
});
