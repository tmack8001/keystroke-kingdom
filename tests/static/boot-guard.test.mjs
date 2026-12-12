// Enforces: INV-312 — a game that cannot start says so (product.md One Rule), with no
//   inline script (security.md rule 5, INV-300), fixed text via textContent (rules 1-2)
//   and no address to retype (rule 6). The browser behaviour is held by
//   tests/integration/boot-failure-visible.test.mjs; this holds the page's shape.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('../../', import.meta.url).pathname;
const read = (p) => readFileSync(join(ROOT, p), 'utf8');
const html = read('index.html').replace(/<!--[\s\S]*?-->/g, '');
const guard = read('js/boot-guard.js');
const NO_ADDRESS = /https?:|www\.|\.(com|org|net|io)\b/i;

test('index.html has a <noscript> message that names no address', () => {
  const blocks = [...html.matchAll(/<noscript\b[^>]*>([\s\S]*?)<\/noscript>/gi)].map((m) => m[1]);
  assert.ok(blocks.length >= 1, 'a <noscript> block exists');
  const text = blocks.join(' ').replace(/<[^>]+>/g, ' ');
  assert.match(text, /JAVASCRIPT/i, 'it says the game needs JavaScript');
  assert.doesNotMatch(text, NO_ADDRESS, 'no address for a child to retype');
  assert.doesNotMatch(blocks.join(' '), /<(script|style|link)\b/i, 'no script, style or stylesheet inside it');
});

test('index.html has no inline script and no inline event handler', () => {
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    assert.match(m[1], /\bsrc\s*=/, 'every <script> loads a file');
    assert.equal(m[2].trim(), '', 'no inline script body');
  }
  assert.doesNotMatch(html, /<[a-z][^>]*\son[a-z]+\s*=/i, 'no on*= handler attributes');
});

test('the boot guard is a classic script that runs before the module entry point', () => {
  const scripts = [...html.matchAll(/<script\b([^>]*)>/gi)].map((m) => m[1]);
  const guardAt = scripts.findIndex((a) => /\bsrc\s*=\s*["']js\/boot-guard\.js["']/.test(a));
  const mainAt = scripts.findIndex((a) => /\bsrc\s*=\s*["']js\/main\.js["']/.test(a));
  assert.ok(guardAt >= 0, 'js/boot-guard.js is loaded');
  assert.ok(mainAt > guardAt, 'it comes before js/main.js');
  assert.doesNotMatch(scripts[guardAt], /type\s*=\s*["']module["']|\b(async|defer)\b/i,
    'classic and synchronous, so it runs even when the module graph cannot');
  assert.match(html, /id\s*=\s*["']boot-failure["']/, 'the message container exists');
});

test('the boot guard writes fixed text only, with no dynamic code, timer or network', () => {
  const code = guard.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
  assert.doesNotMatch(code, /innerHTML|outerHTML|insertAdjacentHTML|document\.write/, 'textContent only');
  assert.doesNotMatch(code, /\beval\s*\(|new Function\s*\(/, 'no dynamic code');
  assert.doesNotMatch(code, /\bsetTimeout\b|\bsetInterval\b/, 'no timer decides a failure (a slow load is not one)');
  assert.doesNotMatch(code, /\bfetch\s*\(|XMLHttpRequest|sendBeacon|import\s*\(/, 'no network');
  assert.match(code, /textContent/, 'the message is set via textContent');
  assert.doesNotMatch(code, NO_ADDRESS, 'no address in the message');
  assert.doesNotMatch(code, /\bENTER\b|\bRETURN\b/, 'names no key (key labels belong in data-enter-key spans)');
});
