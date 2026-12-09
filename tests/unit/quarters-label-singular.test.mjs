// Survival HUD: one coin must not sit under a plural label (persona playtest 2026-11-07).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const hud = readFileSync(new URL('../../js/ui/hud.js', import.meta.url), 'utf8');
const html = readFileSync(new URL('../../index.html', import.meta.url), 'utf8');

test('the quarters HUD label is its own element, so renderQuarters can singularise it', () => {
  assert.match(html, /id="hud-quarters-label">QUARTERS</);
});

test('renderQuarters reads QUARTER for a single coin and QUARTERS otherwise', () => {
  assert.match(hud, /hud-quarters-label/);
  assert.match(hud, /total === 1 \? 'QUARTER' : 'QUARTERS'/);
});
