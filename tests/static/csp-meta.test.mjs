// Enforces: INV-300 — security.md rules 5-6: no dynamic code and no external network
// calls, made structural by a Content-Security-Policy that ships IN index.html (GitHub
// Pages cannot send headers). The Go server derives its header from this same tag
// (security_headers.go; TestSecurityHeaders* hold that side).
// Enforces: INV-302 — every <style> block the game injects at runtime is pinned in the
// policy by its sha256, so an edit to one cannot silently drop its styling.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';

const ROOT = new URL('../../', import.meta.url).pathname;
const read = (p) => readFileSync(join(ROOT, p), 'utf8');
const html = read('index.html');
const htmlNoComments = html.replace(/<!--[\s\S]*?-->/g, '');

function cspMetas() {
  return [...htmlNoComments.matchAll(/<meta\b[^>]*http-equiv\s*=\s*["']Content-Security-Policy["'][^>]*>/gi)];
}

function policy() {
  const metas = cspMetas();
  assert.equal(metas.length, 1, 'index.html carries exactly one CSP <meta>');
  const content = metas[0][0].match(/\bcontent\s*=\s*"([^"]*)"/i);
  assert.ok(content, 'the CSP <meta> has a double-quoted content attribute');
  const map = new Map();
  for (const part of content[1].split(';')) {
    const [name, ...sources] = part.trim().split(/\s+/);
    if (!name) continue;
    assert.ok(!map.has(name.toLowerCase()), `directive ${name} appears once`);
    map.set(name.toLowerCase(), sources);
  }
  return map;
}

test('index.html ships a Content-Security-Policy meta before anything it governs', () => {
  const metas = cspMetas();
  assert.equal(metas.length, 1, 'exactly one CSP <meta>');
  // A meta policy only governs what the parser meets AFTER it.
  const at = metas[0].index;
  for (const tag of [/<link\b/i, /<script\b/i, /<style\b/i]) {
    const m = htmlNoComments.search(tag);
    if (m >= 0) assert.ok(at < m, `the CSP <meta> precedes the first ${tag.source}`);
  }
});

test('the policy is strict: same-origin only, no inline script, no eval', () => {
  const p = policy();
  for (const [d, want] of [
    ['default-src', ["'self'"]],
    ['script-src', ["'self'"]],
    ['connect-src', ["'self'"]],
    ['object-src', ["'none'"]],
    ['base-uri', ["'self'"]],
    ['form-action', ["'self'"]],
  ]) {
    assert.deepEqual(p.get(d), want, `${d} is exactly ${want.join(' ')}`);
  }
  for (const [d, sources] of p) {
    for (const s of sources) {
      assert.ok(!/^'unsafe-eval'$|^'wasm-unsafe-eval'$|^'strict-dynamic'$/i.test(s), `${d} never allows ${s}`);
      assert.ok(!/^(\*|https?:|data:|blob:|filesystem:|ws:|wss:)$/i.test(s) && !/:\/\//.test(s),
        `${d} never names another origin or scheme (${s})`);
      if (/^'unsafe-inline'$/i.test(s)) {
        assert.ok(['style-src', 'style-src-attr'].includes(d), `'unsafe-inline' is allowed for styles only, not ${d}`);
      }
    }
  }
});

test('the page sends no referrer', () => {
  assert.match(htmlNoComments, /<meta\s+name\s*=\s*["']referrer["']\s+content\s*=\s*["']no-referrer["']\s*\/?>/i);
});

test('index.html has no inline script or inline event handler', () => {
  for (const m of htmlNoComments.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    assert.match(m[1], /\bsrc\s*=/, 'every <script> loads a file');
    assert.equal(m[2].trim(), '', 'no inline script body');
  }
  assert.doesNotMatch(htmlNoComments, /<[a-z][^>]*\son[a-z]+\s*=/i, 'no on*= handler attributes');
});

function jsFiles(dir) {
  const out = [];
  for (const f of readdirSync(join(ROOT, dir))) {
    const rel = `${dir}/${f}`;
    if (statSync(join(ROOT, rel)).isDirectory()) out.push(...jsFiles(rel));
    else if (f.endsWith('.js')) out.push(rel);
  }
  return out;
}

test('every injected <style> block is pinned in style-src-elem by its sha256', () => {
  const allowed = new Set(policy().get('style-src-elem') || []);
  const blocks = [];
  for (const f of jsFiles('js')) {
    const src = read(f);
    if (!/createElement\(\s*['"]style['"]\s*\)/.test(src)) continue;
    const bodies = [...src.matchAll(/\.textContent\s*=\s*`([\s\S]*?)`/g)].map((m) => m[1]);
    assert.ok(bodies.length > 0, `${f} creates a <style>; its textContent must be one static template literal`);
    for (const body of bodies) {
      assert.ok(!body.includes('${'), `${f}: an injected <style> must be static (no \${…}) so it can be hashed`);
      blocks.push({ f, hash: `'sha256-${createHash('sha256').update(body).digest('base64')}'` });
    }
  }
  for (const { f, hash } of blocks) {
    assert.ok(allowed.has(hash), `${f}'s injected <style> is not in style-src-elem: add ${hash} to the index.html CSP (and drop the stale hash)`);
  }
  // No stale hashes either: each pinned hash belongs to a block that still exists.
  const live = new Set(blocks.map((b) => b.hash));
  for (const s of allowed) {
    if (/^'sha256-/.test(s)) assert.ok(live.has(s), `stale style hash ${s} in style-src-elem`);
  }
});
