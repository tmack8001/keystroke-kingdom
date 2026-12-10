// Enforces: INV-29 (amended), INV-30, INV-31, INV-34
// Static analysis of source files to enforce security rules (security.md),
// language rules (no "semicolon" in player text, no hard-coded ENTER), and
// the theme module contract. No browser, no game imports, pure fs + regex.

import { test } from 'node:test';
import * as assert from 'node:assert';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

// Simple recursive directory walk — no external dependencies
function findFilesMatching(dir, pattern) {
  const results = [];
  const walk = (dir) => {
    try {
      const entries = fs.readdirSync(dir);
      entries.forEach((entry) => {
        const full = path.join(dir, entry);
        const stat = fs.statSync(full);
        if (stat.isDirectory()) {
          walk(full);
        } else if (pattern.test(full)) {
          results.push(full);
        }
      });
    } catch (e) {
      // Ignore unreadable directories
    }
  };
  walk(dir);
  return results;
}

// Utility: strip comments from JS code carefully (line-based // and non-greedy /*...*/)
function stripComments(code) {
  let result = '';
  let i = 0;
  while (i < code.length) {
    // Line comment
    if (code[i] === '/' && code[i + 1] === '/') {
      i += 2;
      while (i < code.length && code[i] !== '\n') i++;
      if (i < code.length) result += '\n'; // preserve line break
      i++;
    }
    // Block comment (non-greedy)
    else if (code[i] === '/' && code[i + 1] === '*') {
      i += 2;
      while (i < code.length - 1) {
        if (code[i] === '*' && code[i + 1] === '/') {
          i += 2;
          break;
        }
        if (code[i] === '\n') result += '\n'; // preserve line breaks within comments
        i++;
      }
    } else {
      result += code[i];
      i++;
    }
  }
  return result;
}

// Utility: read a file, return as string with line numbers
function readFileLines(filePath) {
  return fs.readFileSync(filePath, 'utf8').split('\n');
}

// Utility: find all lines matching a regex, return { line, lineNo, match }
function findMatches(filePath, regex) {
  const lines = readFileLines(filePath);
  const results = [];
  lines.forEach((line, idx) => {
    const match = line.match(regex);
    if (match) {
      results.push({ lineNo: idx + 1, line, match });
    }
  });
  return results;
}

test('INV-31: security greps — no eval, new Function, string setTimeout/setInterval in js/', (t) => {
  const jsFiles = findFilesMatching(`${REPO}/js`, /\.js$/).filter((f) => !f.endsWith('/themes/index.js'));
  const issues = [];

  jsFiles.forEach((file) => {
    const code = fs.readFileSync(file, 'utf8');
    const stripped = stripComments(code);

    // Check for eval(
    const evalMatches = findMatches(file, /\beval\s*\(/);
    evalMatches.forEach((m) => {
      issues.push(`${path.relative(REPO, file)}:${m.lineNo}: contains eval()`);
    });

    // Check for new Function(
    const funcMatches = findMatches(file, /\bnew\s+Function\s*\(/);
    funcMatches.forEach((m) => {
      issues.push(`${path.relative(REPO, file)}:${m.lineNo}: contains new Function()`);
    });

    // Check for string-form setTimeout/setInterval (first arg is a quoted string)
    // Pattern: setTimeout/setInterval followed by ( and a quoted string
    const stringTimerMatches = findMatches(
      file,
      /\b(setTimeout|setInterval)\s*\(\s*["'`]/
    );
    stringTimerMatches.forEach((m) => {
      issues.push(
        `${path.relative(REPO, file)}:${m.lineNo}: string-form ${m.match[1]}()`
      );
    });
  });

  assert.equal(issues.length, 0, `Security violations found:\n${issues.join('\n')}`);
});

test('INV-31: no playerName + innerHTML/insertAdjacentHTML/outerHTML/document.write in js/', (t) => {
  const jsFiles = findFilesMatching(`${REPO}/js`, /\.js$/);
  const issues = [];

  jsFiles.forEach((file) => {
    const lines = readFileLines(file);
    lines.forEach((line, idx) => {
      const lineNo = idx + 1;
      // Check if line mentions playerName (case-insensitive)
      if (/\bplayerName\b/i.test(line)) {
        // Check if it also has dangerous sinks on the same line
        if (/\b(innerHTML|insertAdjacentHTML|outerHTML|document\.write)\b/i.test(line)) {
          issues.push(
            `${path.relative(REPO, file)}:${lineNo}: playerName with innerHTML/insertAdjacentHTML/outerHTML/document.write`
          );
        }
      }
    });
  });

  assert.equal(issues.length, 0, `DOM sink violations found:\n${issues.join('\n')}`);
});

test('INV-31: no external network calls (http/https literals) in js/', (t) => {
  const jsFiles = findFilesMatching(`${REPO}/js`, /\.js$/);
  const issues = [];

  jsFiles.forEach((file) => {
    const lines = readFileLines(file);
    lines.forEach((line, idx) => {
      const lineNo = idx + 1;
      // Strip comments from this line
      const beforeComment = line.split('//')[0];
      // Look for http:// or https:// as a string literal (not in comments)
      if (/https?:\/\/(?!localhost|127\.0\.0\.1)/.test(beforeComment)) {
        // Allow /api/* same-origin paths
        if (!/["']\/api\//.test(beforeComment)) {
          issues.push(
            `${path.relative(REPO, file)}:${lineNo}: external URL literal: ${line.trim()}`
          );
        }
      }
    });
  });

  assert.equal(issues.length, 0, `External network calls found:\n${issues.join('\n')}`);
});

test('INV-31: no eval in scripts/*.sh', (t) => {
  const shFiles = findFilesMatching(`${REPO}/scripts`, /-hook\.sh$/);
  const issues = [];

  shFiles.forEach((file) => {
    const lines = readFileLines(file);
    lines.forEach((line, idx) => {
      const lineNo = idx + 1;
      if (/\beval\b/.test(line)) {
        issues.push(`${path.relative(REPO, file)}:${lineNo}: contains eval`);
      }
    });
  });

  assert.equal(issues.length, 0, `Shell eval violations found:\n${issues.join('\n')}`);
});

// Enforces: INV-29 (amended 2026-10-31) — product.md §"The Key Names" (Trevor): the name is
// taught at Level 13; docs/specs/semicolon-teaching-beat.md §10. The WORD is withheld from
// every surface except the ONE allowlisted teaching module. The `;` GLYPH is never
// restricted (INV-140).
const WORD_ALLOWLIST = ['js/key-cards.js'];   // Phase 1: exactly this one file.

test('INV-29: the word is nowhere in index.html (comments included)', () => {
  const html = fs.readFileSync(`${REPO}/index.html`, 'utf8');
  const hits = html.split('\n')
    .map((l, i) => (/semicolon/i.test(l) ? `index.html:${i + 1}` : null)).filter(Boolean);
  assert.equal(hits.length, 0, `the word appears in index.html:\n${hits.join('\n')}`);
});

test('INV-29: in js/** the word appears in comment-free source ONLY in the allowlisted teaching file', () => {
  const issues = [];
  findFilesMatching(`${REPO}/js`, /\.js$/).forEach((file) => {
    const rel = path.relative(REPO, file);
    if (WORD_ALLOWLIST.includes(rel)) return;
    const code = stripComments(fs.readFileSync(file, 'utf8'));
    code.split('\n').forEach((line, idx) => {
      if (/semicolon/i.test(line)) issues.push(`${rel}:${idx + 1}: ${line.trim().slice(0, 100)}`);
    });
  });
  assert.equal(issues.length, 0,
    `the word leaked outside the allowlist ${JSON.stringify(WORD_ALLOWLIST)}:\n${issues.join('\n')}`);
});

test('INV-29: the allowlist is exactly one existing file in Phase 1, and it really is where the word lives', () => {
  assert.equal(WORD_ALLOWLIST.length, 1);
  const code = stripComments(fs.readFileSync(`${REPO}/${WORD_ALLOWLIST[0]}`, 'utf8'));
  assert.ok(/semicolon/i.test(code), 'the teaching module must be the one place the word is spelled');
});

test('INV-30: hard-coded ENTER display strings must use [data-enter-key] in index.html', (t) => {
  const htmlContent = fs.readFileSync(`${REPO}/index.html`, 'utf8');
  const issues = [];

  // Find lines with the word ENTER (uppercase, display context)
  const lines = htmlContent.split('\n');
  lines.forEach((line, idx) => {
    const lineNo = idx + 1;
    // Match ENTER as a standalone word (not part of a longer identifier).
    // AGENTS.md's rule targets ENTER "as a key-press instruction" — the key
    // LABEL ("PRESS ENTER", "[ENTER]"). ENTER as the plain verb followed by an
    // object ("ENTER YOUR NAME") is ordinary language, not a key reference —
    // triaged 2026-07-12 (ex-TF-1, dismissed as a test misreading of the doc).
    if (/\bENTER\b/.test(line) && !/\bENTER\s+[A-Z]/.test(line)) {
      // Check if it's wrapped in a [data-enter-key] element
      if (!/data-enter-key/.test(line)) {
        // Likely a violation unless it's in a comment
        if (!line.trim().startsWith('<!--')) {
          issues.push(
            `index.html:${lineNo}: ENTER not wrapped in [data-enter-key]: ${line.trim()}`
          );
        }
      }
    }
  });

  assert.equal(issues.length, 0, `Hard-coded ENTER strings found:\n${issues.join('\n')}`);
});

test('INV-30: ENTER display strings in js/ must use data-enter-key markup or be e.key handlers', (t) => {
  const jsFiles = findFilesMatching(`${REPO}/js`, /\.js$/);
  const issues = [];

  jsFiles.forEach((file) => {
    const lines = readFileLines(file);
    lines.forEach((line, idx) => {
      const lineNo = idx + 1;
      const beforeComment = line.split('//')[0];

      // Look for "ENTER" in string literals (quoted form)
      if (/"ENTER"|'ENTER'|`ENTER`/.test(beforeComment)) {
        // Exception: e.key === 'Enter' comparisons are fine
        if (/e\.key\s*===?\s*['"]Enter['"]/.test(beforeComment)) {
          return; // OK
        }
        // Exception: "Enter" as a key token is OK
        if (/'Enter'\b|"Enter"\b/.test(beforeComment) && !/ENTER/.test(beforeComment)) {
          return; // OK
        }
        // Exception: the platform-swap mechanism itself — AGENTS.md's rule says
        // main.js "replaces all [data-enter-key] elements with RETURN on Mac,
        // ENTER elsewhere"; the swapper line must contain both label literals.
        // Triaged 2026-07-12 (ex-TF-2, dismissed — this line IS the rule's fix).
        if (/['"`]RETURN['"`]/.test(beforeComment) && /['"`]ENTER['"`]/.test(beforeComment)) {
          return; // OK
        }
        // Otherwise, must contain data-enter-key markup
        if (!/data-enter-key/.test(beforeComment)) {
          issues.push(
            `${path.relative(REPO, file)}:${lineNo}: "ENTER" without data-enter-key`
          );
        }
      }
    });
  });

  // TF-3 FIXED 2026-07-13: keyboard-preview.js now uses the platform ternary
  // (both 'RETURN' and 'ENTER' literals on one line — the sanctioned swap form).
  assert.equal(
    issues.length,
    0,
    `ENTER display strings without data-enter-key found:\n${issues.join('\n')}`
  );
});

test('INV-34: theme contract — all themes export start, stop, keystroke, miss, patternComplete, victory', (t) => {
  const themeDir = `${REPO}/js/themes`;
  const themeFiles = fs
    .readdirSync(themeDir)
    .filter((f) => f.endsWith('.js') && f !== 'index.js')
    .map((f) => path.join(themeDir, f));

  const requiredExports = ['start', 'stop', 'keystroke', 'miss', 'patternComplete', 'victory'];
  const issues = [];

  themeFiles.forEach((file) => {
    const code = fs.readFileSync(file, 'utf8');
    const found = new Set();

    // Match export function <name> or export const <name>
    const exportRegex = /export\s+(function|const)\s+([a-zA-Z_$][a-zA-Z0-9_$]*)\b/g;
    let match;
    while ((match = exportRegex.exec(code)) !== null) {
      found.add(match[2]);
    }

    // Also check for export { ... } forms
    const namedExportRegex = /export\s*\{([^}]+)\}/;
    const namedMatch = code.match(namedExportRegex);
    if (namedMatch) {
      const exports = namedMatch[1].split(',').map((e) => e.trim().split(' as ')[0]);
      exports.forEach((e) => found.add(e));
    }

    // Check for missing exports
    const missing = requiredExports.filter((exp) => !found.has(exp));
    if (missing.length > 0) {
      issues.push(
        `${path.relative(REPO, file)}: missing exports: ${missing.join(', ')}`
      );
    }
  });

  // TF-4 FIXED 2026-07-13: pacman.js gained its miss() (ghost double-take flinch).
  assert.equal(
    issues.length,
    0,
    `Theme contract violations found:\n${issues.join('\n')}`
  );
});

// ── INV-93 — a cabinet's displayed YEAR is the game's release year ───────────
// Ground truth is the curriculum's own assignment table in
// `.claude/rules/levels.md`, never cabinet-art.js itself (STRATEGY.md §2).
//
// This exists because four of Act 1's five cabinets shipped the wrong year. The
// wrong values were `.claude/rules/tech.md`'s Era Progression table — the GRAPHICS
// FIDELITY target per level ("Atari 1977", "NES 1985", "SNES 1991") — not the
// game's release year. Two tables of year-shaped numbers for the same levels, and
// `era:` was filled from the wrong one. The select screen read "LEVEL 3 · 1985"
// under a Pac-Man cabinet for months.
test('INV-93: every cabinet\'s era matches the curriculum assignment table\'s year', () => {
  const table = fs.readFileSync(path.join(REPO, '.claude/rules/levels.md'), 'utf8');
  const art = fs.readFileSync(path.join(REPO, 'js/ui/cabinet-art.js'), 'utf8');

  // "| 3 | The Arcade | S, L | Pac-Man | Namco | 1980 | [act1.md](...) |"
  const expected = new Map();
  for (const line of table.split('\n')) {
    const cells = line.split('|').map((c) => c.trim());
    if (cells.length < 8) continue;
    const level = Number(cells[1]);
    const year = cells[6];
    if (!Number.isInteger(level) || level < 1 || level > 25) continue;
    if (!/^\d{4}$/.test(year)) continue;   // L20/L24/L25 are free-form by design
    expected.set(level, year);
  }
  assert.ok(expected.size >= 20,
    `parsed only ${expected.size} dated rows from levels.md — the table shape changed`);

  // CABINET_DATA[n] = { label, keys, era: 'YYYY', ... }
  const drawn = new Map();
  for (const m of art.matchAll(/\n {2}(\d+): \{\n(?:.*\n)*?\s{4}era: '([^']+)',/g)) {
    drawn.set(Number(m[1]), m[2]);
  }
  assert.ok(drawn.size >= 20,
    `parsed only ${drawn.size} cabinets from cabinet-art.js — CABINET_DATA's shape changed`);

  const wrong = [];
  for (const [level, year] of expected) {
    if (!drawn.has(level)) continue;       // a level with no cabinet art yet
    if (drawn.get(level) !== year) wrong.push(`L${level}: draws ${drawn.get(level)}, table says ${year}`);
  }
  assert.deepStrictEqual(wrong, [],
    'a cabinet is displaying a year the curriculum table does not agree with:\n  ' + wrong.join('\n  '));
});

// ── INV-94 — a saved game is never silently duplicated ──────────────────────
// `Slots.getActive()` returns an INDEX or null. Index 0 — the first save every
// family makes — is FALSY, so `if (Slots.getActive())` silently does nothing for
// the single most common case in the game. This is a static check because the
// bug is a *shape* (truthiness where a boundary is meant), and the shape is what
// must never come back: a playtest reproduced the real consequence in 2026-09-13
// (type the documented `joshua` egg after naming yourself → a second identical
// slot, and Space resumes the empty orphan).
test('INV-94: slot-existence checks compare against null, never truthiness', () => {
  const main = fs.readFileSync(path.join(REPO, 'js/main.js'), 'utf8');
  const offenders = [];
  for (const m of main.matchAll(/^.*getActive\(\).*$/gm)) {
    const line = m[0];
    if (/getActive\(\)\s*(!==|===)\s*null/.test(line)) continue;   // correct form
    if (/^\s*(\/\/|\*)/.test(line)) continue;                       // a comment
    offenders.push(line.trim());
  }
  assert.deepStrictEqual(offenders, [],
    'getActive() returns a slot INDEX; index 0 is falsy, so it must be compared to null:\n  '
    + offenders.join('\n  '));
});

// Enforces: INV-105 — docs/testing/STRATEGY.md §5; .claude/rules/security.md rule 7
//   ("the floor has ONE definition and every consumer reads it").
//
// The curriculum is hand-written, which is exactly why nobody was checking it: every other
// blocklist test guards a GENERATED path. On 2026-09-15 this found Level 6 `dead`, Level 7
// `drug` and Level 17 `gun47` already shipping as lesson content for a five-year-old.
test('INV-105: no curriculum pool/intro token is a word on the safety floor', async () => {
  const floor = new Set(
    JSON.parse(fs.readFileSync(path.join(REPO, 'js/word-blocklist.json'), 'utf8')).words,
  );
  assert.ok(floor.size >= 10, 'fixture sanity: the safety floor loaded');
  const { LEVELS } = await import(path.join(REPO, 'js/levels.js'));

  const offenders = [];
  for (let lvl = 1; lvl <= 25; lvl += 1) {
    const entry = LEVELS[lvl];
    if (!entry) continue;
    for (const field of ['pool', 'intro']) {
      for (const item of entry[field] || []) {
        // Pool entries are per-character token arrays (['d','e','a','d']); intro entries
        // may be either. Join, then split on letters so a mixed token like `gun47` is
        // still caught by its letter part — the same tokenisation main.go's isBlocked uses.
        const word = Array.isArray(item) ? item.join('') : String(item);
        for (const tok of word.toLowerCase().match(/[a-z]+/g) || []) {
          if (floor.has(tok)) offenders.push(`L${lvl} ${field} ${JSON.stringify(word)} → "${tok}"`);
        }
      }
    }
  }
  assert.deepStrictEqual(offenders, [],
    'these curriculum words are on the js/word-blocklist.json safety floor:\n  '
    + offenders.join('\n  '));
});
