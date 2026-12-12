// Enforces: INV-310 — THIRD-PARTY-NOTICES.md §Research images: images under research/wiki/media are
//   freely licensed only. Screenshots of copyrighted software (the Stickybear frames) were removed
//   before the public release and must not return; and no wiki page may embed a media file that is
//   not there (the wiki lint also checks this; this test pins it in the suite).
//
// L0: pure fs + regex, no game imports.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const WIKI = path.join(REPO, 'research', 'wiki');
const MEDIA = path.join(WIKI, 'media');

// Known non-free images, as paths relative to research/wiki/media. Add to this list; never remove.
const DENYLIST = [
  'bear-on-a-blue-screen/stickybear-abc-1982-apple-ii.jpg',
  'bear-on-a-blue-screen/stickybear-numbers-1982-apple-ii.jpg',
  'bear-on-a-blue-screen/stickybear-town-builder-1992-msdos.jpg',
  'stickybear-typing/stickybear-typing-1985-title-and-keyboard.jpg',
  'stickybear-typing/next-key-highlight-2fps-contact-sheet.jpg',
];

function walk(dir, ext, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, ext, out);
    else if (ext.test(e.name)) out.push(full);
  }
  return out;
}

// Pure: every markdown image target under media/ that a page text embeds.
export function mediaEmbeds(text) {
  const out = [];
  for (const m of text.matchAll(/!\[[^\]]*\]\(([^)\s]+)\)/g)) if (m[1].includes('media/')) out.push(m[1]);
  return out;
}

test('no denylisted non-free image is stored under research/wiki/media', () => {
  const present = new Set(walk(MEDIA, /./).map((f) => path.relative(MEDIA, f).split(path.sep).join('/')));
  const found = DENYLIST.filter((f) => present.has(f));
  assert.deepEqual(found, [], `non-free images must not be committed: ${found.join(', ')}`);
});

test('every media embed in a wiki page points at a file that exists', () => {
  const missing = [];
  for (const page of walk(WIKI, /\.md$/)) {
    for (const url of mediaEmbeds(fs.readFileSync(page, 'utf8'))) {
      if (!fs.existsSync(path.resolve(path.dirname(page), url))) {
        missing.push(`${path.relative(REPO, page)} -> ${url}`);
      }
    }
  }
  assert.deepEqual(missing, [], 'broken media embeds');
});

test('the embed detector bites on a dangling embed', () => {
  assert.deepEqual(mediaEmbeds('x ![a](../media/p/f.jpg) y ![b](https://e.com/z.png)'), ['../media/p/f.jpg']);
});
