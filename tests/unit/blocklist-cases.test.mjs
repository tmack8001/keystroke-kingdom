// Enforces: security.md rule 7 — the browser re-check applies the same rule as the server,
// proven on the shared cases both languages run (journal L41); INV-190, INV-191.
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

// Enforces: INV-190 — generated text is rejected however a blocked word, a web, email or
// phone address, or an ask for private details is spelled (the same cases Go runs).
test('every blocked text is caught, however it is spelled', () => {
  assert.ok(cases.blockedText.length > 0);
  assert.deepEqual(cases.blockedText.filter((s) => !hasBlockedWord(s)), []);
});

// Enforces: INV-191 — ordinary text, numbers, dates and markup still pass.
test('ordinary text, numbers and markup are not caught', () => {
  assert.ok(cases.allowedText.length > 0);
  assert.deepEqual(cases.allowedText.filter((s) => hasBlockedWord(s)), []);
});

test("a parent's word covers its ordinary endings too", () => {
  setUserBlockedWords(['spinach', 'jump']);
  for (const w of ['spinach', 'jumps', 'jumping', 'jumped']) assert.ok(isBlockedWord(w), w);
  assert.ok(!isBlockedWord('jumbo'));
  setUserBlockedWords([]);
  assert.ok(!isBlockedWord('jumping'));
});
