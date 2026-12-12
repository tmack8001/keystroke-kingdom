#!/usr/bin/env node
// Keystroke Kingdom — STATIC-HOST validation gate
//
// The game ships to THREE environments:
//   1. the Go binary            (`./keystroke-kingdom`)      — serves from /
//   2. docker-compose           (the same binary + Ollama)   — serves from /
//   3. a plain static host      (GitHub Pages project page)  — serves from
//      /keystroke-kingdom/, with NO /api/* endpoints at all.
//
// This script is the repeatable gate for #3. It answers one question: "if a
// browser loads index.html from <base>, does every file the page needs come
// back 200?" That covers the two failure modes a static host uniquely has:
//   (a) an ABSOLUTE asset path (`/favicon.ico`) — correct at the site root,
//       404 under a project-page sub-path;
//   (b) a NEW js module that was added to the import graph but never made it
//       into the published tree.
// The missing /api/* endpoints are BY DESIGN here — js/wordgen.js, js/chat.js
// and js/keyboard-story-gen.js all feature-detect and fall back to their static
// pools (.claude/rules/security.md rule 6). A 404 from /api/wordgen/health is
// therefore reported as INFO, never as a failure.
//
// Usage:
//   node scripts/static-host-check.mjs                      # live Pages site
//   node scripts/static-host-check.mjs --url=http://127.0.0.1:8801/keystroke-kingdom/
//   node scripts/static-host-check.mjs --url=http://127.0.0.1:8801/   # root-served
//   node scripts/static-host-check.mjs --url=… --wait=30   # a server was JUST started:
//                                    poll index.html up to 30s before the first real check
//
// Zero dependencies, no browser, no child processes (security.md rules 13-15
// are vacuously satisfied — if that ever changes, use execFileSync with ARRAY
// args and never shell:true).

const DEFAULT_URL = 'https://tmack8001.github.io/keystroke-kingdom/';

const args = process.argv.slice(2);
const urlArg = args.find((a) => a.startsWith('--url='));
const verbose = args.includes('--verbose');
let base = (urlArg ? urlArg.slice('--url='.length) : DEFAULT_URL).trim();
if (!base.endsWith('/')) base += '/';

const waitArg = args.find((a) => a.startsWith('--wait='));
const waitSeconds = waitArg ? Number(waitArg.slice('--wait='.length)) : 0;
if (!Number.isFinite(waitSeconds) || waitSeconds < 0) {
  console.error(`FAIL  --wait must be a number of seconds >= 0: ${waitArg}`);
  process.exit(2);
}

let BASE;
try {
  BASE = new URL(base);
} catch (_) {
  console.error(`FAIL  --url is not a valid URL: ${base}`);
  process.exit(2);
}

// ── readiness (--wait) ───────────────────────────────────────────────────
// A caller that has just spawned the static server (make static-host-check) cannot
// know when it is listening; a fixed `sleep` is flaky on a slow machine. Poll
// index.html until it answers (any HTTP response means the socket is up) or the
// budget runs out, then let the normal checks report the real state.
async function waitForServer(url, seconds) {
  const deadline = Date.now() + seconds * 1000;
  for (;;) {
    try {
      const res = await fetch(url, { method: 'GET', redirect: 'follow' });
      return true;   // ANY answer (a 404 index included) means the socket is up; the checks report the status
    } catch (_) { /* not listening yet */ }
    if (Date.now() >= deadline) return false;
    await new Promise((r) => setTimeout(r, 200));
  }
}
if (waitSeconds > 0) {
  const up = await waitForServer(new URL('index.html', BASE).href, waitSeconds);
  if (!up) console.error(`WARN  server did not answer within ${waitSeconds}s; checking anyway`);
}

const failures = [];
const warnings = [];
const infos = [];
let checked = 0;

// ── tiny fetch helper ────────────────────────────────────────────────────
// HEAD first (cheap); some static hosts answer HEAD oddly, so a non-200 HEAD
// is re-tried as a GET before it is called a failure.
async function probe(url) {
  let res;
  try {
    res = await fetch(url, { method: 'HEAD', redirect: 'follow' });
    if (!res.ok) res = await fetch(url, { method: 'GET', redirect: 'follow' });
  } catch (err) {
    return { ok: false, status: 0, error: String(err && err.message ? err.message : err), type: '' };
  }
  return { ok: res.ok, status: res.status, type: res.headers.get('content-type') || '', error: '' };
}

async function getText(url) {
  const res = await fetch(url, { redirect: 'follow' });
  if (!res.ok) return { ok: false, status: res.status, text: '', type: '' };
  return { ok: true, status: res.status, text: await res.text(), type: res.headers.get('content-type') || '' };
}

// A reference is LOCAL (our problem) unless it names another origin.
function isLocalRef(ref) {
  if (!ref) return false;
  const r = ref.trim();
  if (!r) return false;
  if (r.startsWith('#') || r.startsWith('data:') || r.startsWith('mailto:') || r.startsWith('javascript:')) return false;
  if (r.startsWith('//')) return false;              // protocol-relative → external
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(r)) return false; // has a scheme → external
  return true;
}

function record(label, url, res, expectTypeRe) {
  checked++;
  if (!res.ok) {
    failures.push(`${label}  ${url}  → ${res.status || 'NETWORK'} ${res.error}`.trimEnd());
    return false;
  }
  if (expectTypeRe && res.type && !expectTypeRe.test(res.type)) {
    failures.push(`${label}  ${url}  → 200 but Content-Type "${res.type}" is not executable as a module`);
    return false;
  }
  if (verbose) console.log(`  ok  ${res.status}  ${url}`);
  return true;
}

// ── 1. index.html ────────────────────────────────────────────────────────
const indexUrl = new URL('index.html', BASE).href;
console.log(`STATIC HOST CHECK  →  ${BASE.href}`);
console.log('');
console.log('[1/4] index.html');

const indexRes = await getText(indexUrl);
if (!indexRes.ok) {
  console.error(`FAIL  index.html unreachable: ${indexUrl} → ${indexRes.status}`);
  process.exit(1);
}
checked++;
console.log(`  ok  200  ${indexUrl}`);
const html = indexRes.text;

// Also confirm the directory URL itself serves the game (Pages' implicit index).
const dirRes = await probe(BASE.href);
record('  DIRECTORY INDEX', BASE.href, dirRes);

// ── 2. every local asset reference in index.html ─────────────────────────
console.log('[2/4] index.html asset references');
const refs = new Set();
const absoluteRefs = [];
const attrRe = /\b(?:href|src|content|data|poster)\s*=\s*"([^"]*)"|\b(?:href|src|content|data|poster)\s*=\s*'([^']*)'/g;
let m;
while ((m = attrRe.exec(html)) !== null) {
  const ref = m[1] !== undefined ? m[1] : m[2];
  if (!isLocalRef(ref)) continue;
  // `content=` carries plenty of non-URL metadata (viewport, theme-color…).
  // Only treat it as an asset if it looks like a path with a file extension.
  if (!/\.[a-z0-9]{2,5}(\?|#|$)/i.test(ref)) continue;
  if (ref.startsWith('/')) absoluteRefs.push(ref);
  refs.add(ref.split('#')[0]);
}
for (const ref of [...refs].sort()) {
  const url = new URL(ref, indexUrl).href;
  record('  ASSET 404', url, await probe(url));
}
if (absoluteRefs.length) {
  failures.push(
    `  ABSOLUTE PATH in index.html (breaks any non-root host): ${absoluteRefs.join(', ')}`,
  );
}
console.log(`  ${refs.size} local asset reference(s) checked`);

// ── 2b. url(...) references INSIDE the local stylesheets ─────────────────
// index.html's href/src sweep stops at the .css file itself, so a font or image a stylesheet
// pulls in (the self-hosted Press Start 2P, css/fonts/) was invisible to this gate: a font that
// 404s on the published host fails SILENTLY (the browser falls back to monospace and the whole
// game looks wrong). Each url() resolves against ITS stylesheet, exactly as a browser does.
let cssUrls = 0;
for (const ref of [...refs].filter((r) => /\.css(\?|$)/i.test(r)).sort()) {
  const cssUrl = new URL(ref, indexUrl).href;
  const css = await getText(cssUrl);
  if (!css.ok) continue;                       // already reported as an ASSET 404 above
  const urlRe = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^)\s]*))\s*\)/g;
  let um;
  while ((um = urlRe.exec(css.text)) !== null) {
    const u = (um[1] ?? um[2] ?? um[3] ?? '').trim();
    if (!u || u.startsWith('#') || u.startsWith('data:')) continue;
    if (!isLocalRef(u)) {
      failures.push(`  THIRD-PARTY URL in ${ref}: ${u} (the game must not load from another origin)`);
      continue;
    }
    if (u.startsWith('/')) {
      failures.push(`  ABSOLUTE PATH in ${ref}: ${u} (breaks any non-root host)`);
      continue;
    }
    cssUrls++;
    record('  CSS url() 404', new URL(u.split('#')[0], cssUrl).href, await probe(new URL(u.split('#')[0], cssUrl).href));
  }
}
console.log(`  ${cssUrls} url() reference(s) inside local stylesheets checked`);

// ── 3. the ES-module import graph ────────────────────────────────────────
// A static regex crawl from the page's module entry points reaches every file
// the browser will ever request — INCLUDING lazily-loaded ones.
//
// This comment used to read "No dynamic import() exists in js/ (verified
// 2026-09-11)". That assumption was invalidated on 2026-09-13 when the Act 7
// wing was attached with a deliberate lazy `import('./speedway/hub.js')` — so a
// bonus wing failing to load can never abort main.js and brick all 25 levels on
// the published static host. Good decision, but it silently made an entire
// module subtree INVISIBLE to this gate: the very failure class this script
// exists to catch (journal F26 — a file that exists locally but was never
// committed is a live 404 for every player).
// Dynamic specifiers are now crawled too. A literal `import('...')` is
// resolvable; a computed one (a template literal or a variable) is NOT, and is
// reported as a warning rather than silently skipped, because an unresolvable
// specifier is exactly where an uncommitted file would hide.
console.log('[3/4] ES module import graph');
const entryPoints = new Set(['js/main.js']);
const scriptRe = /<script\b[^>]*type\s*=\s*["']module["'][^>]*>/gi;
let sm;
while ((sm = scriptRe.exec(html)) !== null) {
  const src = /\bsrc\s*=\s*["']([^"']+)["']/.exec(sm[0]);
  if (src && isLocalRef(src[1])) entryPoints.add(src[1]);
}

const seen = new Set();
const queue = [...entryPoints].map((e) => new URL(e, indexUrl).href);
let moduleCount = 0;
// `import x from 'y'` / `export … from 'y'` / bare `import 'y'` — plus the
// `with { type: 'json' }` attribute form used by js/word-blocklist.js.
const specRe = /(?:^|[\s;}])(?:import|export)\s[^'"();]*?from\s*["']([^"']+)["']|(?:^|[\s;}])import\s*["']([^"']+)["']/g;
// Lazy/dynamic: `import('./x.js')` — literal specifiers only.
const dynRe = /\bimport\s*\(\s*["']([^"']+)["']\s*\)/g;
// A computed dynamic import we cannot resolve — warn, never skip silently.
const dynComputedRe = /\bimport\s*\(\s*(?!["'])[^)]*\)/g;

while (queue.length) {
  const url = queue.shift();
  if (seen.has(url)) continue;
  seen.add(url);
  const isJson = /\.json(\?|#|$)/.test(url);
  const res = await getText(url);
  moduleCount++;
  if (!res.ok) {
    checked++;
    failures.push(`  MODULE 404  ${url}  → ${res.status}`);
    continue;
  }
  const typeRe = isJson ? /json/i : /javascript|ecmascript/i;
  record('  MODULE', url, { ok: true, status: res.status, type: res.type, error: '' }, typeRe);
  if (isJson) continue;
  let im;
  specRe.lastIndex = 0;
  while ((im = specRe.exec(res.text)) !== null) {
    const spec = im[1] !== undefined ? im[1] : im[2];
    if (!isLocalRef(spec)) continue;
    if (spec.startsWith('/')) {
      failures.push(`  ABSOLUTE import specifier in ${url}: '${spec}' (breaks any non-root host)`);
      continue;
    }
    queue.push(new URL(spec, url).href);
  }
  // Lazily-imported modules are requested by the browser too, so they must be
  // reachable on the published host exactly like statically-imported ones.
  dynRe.lastIndex = 0;
  while ((im = dynRe.exec(res.text)) !== null) {
    const spec = im[1];
    if (!isLocalRef(spec)) continue;
    if (spec.startsWith('/')) {
      failures.push(`  ABSOLUTE dynamic import in ${url}: '${spec}' (breaks any non-root host)`);
      continue;
    }
    queue.push(new URL(spec, url).href);
  }
  // A computed specifier cannot be resolved statically. Surface it — an
  // uncommitted file behind one would otherwise be invisible here.
  dynComputedRe.lastIndex = 0;
  while ((im = dynComputedRe.exec(res.text)) !== null) {
    warnings.push(`  UNRESOLVABLE dynamic import in ${url}: ${im[0].slice(0, 60)} — this gate cannot follow a computed specifier; verify that target by hand`);
  }
}
console.log(`  ${moduleCount} module file(s) reachable`);

// ── 4. the /api/* endpoints are EXPECTED to be absent ────────────────────
console.log('[4/4] /api/* absence (by design on a static host)');
for (const apiPath of ['api/wordgen/health', 'api/chat', 'api/keyboard-story']) {
  const url = new URL(apiPath, BASE).href;
  const res = await probe(url);
  if (res.ok) {
    infos.push(`  INFO  ${url} → ${res.status} (a backend IS present here; static fallback untested)`);
  } else {
    infos.push(`  INFO  ${url} → ${res.status || 'unreachable'} — EXPECTED, client falls back to static pools`);
  }
}
// Regression probe, NOT the client's path. The three clients (js/wordgen.js,
// js/chat.js, js/keyboard-story-gen.js) use RELATIVE endpoint constants
// ('api/wordgen/health', …), so their requests stay INSIDE the project-page
// prefix — verified 2026-09-11. They used to be root-absolute, which escaped the
// prefix to the DOMAIN root: harmless in isolation (it 404s either way), but on a
// shared user.github.io that is a path this game does not own, so a sibling
// project serving /api/* would have been talked to by mistake. We still probe the
// domain root purely to report what lives there, so that if someone ever
// re-introduces an absolute path this line makes the difference visible.
const rootProbe = new URL('/api/wordgen/health', BASE).href;
if (rootProbe !== new URL('api/wordgen/health', BASE).href) {
  const res = await probe(rootProbe);
  infos.push(`  INFO  ${rootProbe} → ${res.status || 'unreachable'} — domain root, OUTSIDE our prefix. The clients use relative paths and never request this; probed only so a regression to absolute paths is visible here.`);
}
for (const line of infos) console.log(line);
for (const w of warnings) console.log(`  WARN ${w.trim()}`);

// ── summary ──────────────────────────────────────────────────────────────
console.log('');
if (failures.length) {
  console.log(`FAIL  ${failures.length} problem(s) across ${checked} checked resource(s):`);
  for (const f of failures) console.log(f);
  console.log('');
  console.log('A 404 here means the published site is broken for every player.');
  process.exit(1);
}
console.log(`PASS  ${checked} resource(s) all 200 (${moduleCount} ES modules, ${refs.size} index.html assets).`);
console.log('      No /api/* backend — the designed static-pool fallback path.');
process.exit(0);
