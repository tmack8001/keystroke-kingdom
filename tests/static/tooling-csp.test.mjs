// Enforces: INV-314 — dev tooling that injects page content must bypass the page CSP.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

function walk(dir, out = []) {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.(m?js)$/.test(n)) out.push(p);
  }
  return out;
}

test('every script that injects style or script into the page launches with bypassCSP', () => {
  const offenders = [];
  for (const dir of ['docs', 'scripts']) {
    for (const f of walk(dir)) {
      const src = readFileSync(f, 'utf8');
      if (/\.(addStyleTag|addScriptTag)\(/.test(src) && !/bypassCSP\s*:\s*true/.test(src)) offenders.push(f);
    }
  }
  assert.deepEqual(offenders, [], 'these inject into the page but never set bypassCSP: true');
});
