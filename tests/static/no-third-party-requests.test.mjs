// PRIVACY: the game page must never ask another origin for anything. A <link> to a web-font CDN
// sends every visitor's IP address (children's included) to a third party on every page load.
// It shipped once (Press Start 2P via Google Fonts) and was removed 2026-12-09; this is the guard.
// Enforces: security.md rule 6 (no external network calls from game code) and the README's
// "no account, no ads" promise.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('../../', import.meta.url).pathname;
const read = (p) => readFileSync(join(ROOT, p), 'utf8');

// A load, as opposed to an <a href> that merely names an address.
const LOADERS = /<(?:link|script|img|source|iframe|video|audio|embed|object)\b[^>]*?\b(?:href|src|data|poster)\s*=\s*["']((?:https?:)?\/\/[^"']+)["'][^>]*>/gi;

test('index.html loads nothing from another origin', () => {
  const html = read('index.html').replace(/<!--[\s\S]*?-->/g, '');
  const loads = [];
  for (const m of html.matchAll(LOADERS)) {
    // <a href> and similar navigations are not loads; the regex above only matches loaders.
    if (/^<link\b/i.test(m[0]) && /\brel\s*=\s*["'](?:canonical|alternate|author|license)["']/i.test(m[0])) continue;
    loads.push(m[1]);
  }
  assert.deepEqual(loads, [], `index.html requests third-party origins: ${loads.join(', ')}`);
});

test('no stylesheet imports or url()s from another origin', () => {
  const bad = [];
  for (const f of readdirSync(join(ROOT, 'css'))) {
    if (!f.endsWith('.css')) continue;
    const css = read(`css/${f}`).replace(/\/\*[\s\S]*?\*\//g, '');
    for (const m of css.matchAll(/@import\s+(?:url\()?\s*["']?((?:https?:)?\/\/[^"')\s]+)/gi)) bad.push(`${f}: @import ${m[1]}`);
    for (const m of css.matchAll(/url\(\s*["']?((?:https?:)?\/\/[^"')\s]+)/gi)) bad.push(`${f}: url(${m[1]})`);
  }
  assert.deepEqual(bad, []);
});

test('the pixel font is served from this repo, with its licence beside it', () => {
  assert.ok(existsSync(join(ROOT, 'css/fonts/PressStart2P-Regular.ttf')), 'the font file is committed');
  const lic = read('css/fonts/OFL.txt');
  assert.match(lic, /SIL OPEN FONT LICENSE Version 1\.1/);
  assert.match(lic, /Press Start 2P Project Authors/);
  assert.match(read('css/base.css'), /@font-face\s*\{[^}]*Press Start 2P[^}]*url\(\s*['"]?fonts\/PressStart2P-Regular\.ttf/s);
});

test('game JS contains no hard-coded third-party host to fetch from', () => {
  const hits = [];
  const walk = (dir) => {
    for (const name of readdirSync(join(ROOT, dir))) {
      const rel = `${dir}/${name}`;
      const st = statSync(join(ROOT, rel));
      if (st.isDirectory()) { if (name !== 'vendor') walk(rel); continue; }
      if (!name.endsWith('.js')) continue;
      const src = read(rel);
      // fetch(...), import(...) and new URL(...) of an absolute http(s) address
      for (const m of src.matchAll(/\b(?:fetch|import|XMLHttpRequest\.open|sendBeacon)\s*\(\s*[`"'](https?:\/\/[^`"']+)/g)) hits.push(`${rel}: ${m[1]}`);
    }
  };
  walk('js');
  assert.deepEqual(hits, []);
});
