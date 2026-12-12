// Enforces: INV-190 — a generated L25 coda sentence is rejected however a blocked word or
// a web address is spelled inside the story charset (letters, space, . , ' -), and the
// static story bank still passes the same check (security.md rule 7; product.md §Level 25).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateStorySentence, validateGeneratedStory, STATIC_STORIES } from '../../js/keyboard-story.js';

test('a generated sentence is rejected however a blocked word is spelled', () => {
  for (const s of [
    'Then the f-u-c-k bird sang.',
    'The fox said sh.it and ran.',
    'The f u c k i n g fox ran.',
    'The fuuuuck tree was tall.',
    'Visit www.example.com for more.',
    'Go to kids.example.com now.',
    'The fox drank whisky by the pond.',
    'How old are you, little fox.',
  ]) assert.equal(validateStorySentence(s), null, s);
});

test('ordinary story sentences still pass', () => {
  for (const s of ["The fox ran to the shell beach.", "We'll have a grape picnic.", 'A-B-C, the class sang.']) {
    assert.equal(validateStorySentence(s), s, s);
  }
});

test('every static story still passes the generated-story check', () => {
  assert.ok(STATIC_STORIES.length > 0);
  for (const st of STATIC_STORIES) assert.ok(validateGeneratedStory(st), st.base);
});
