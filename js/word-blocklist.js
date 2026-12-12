// ─── Kid-safety word blocklist — the SINGLE client-side source of truth ──────
//
// One canonical list of words we never want a child to read in generated/LLM content
// (coda stories, IM-friend chat). It used to be copy-pasted in several places (a story
// list here, a chat list on the server) which drifted — this module is now the ONE
// client source, and the server's Go mirror (main.go `chatWordBlocklist`) is PINNED to
// `BASE_WORDS` by an agreement test (tests/unit/word-blocklist-sync.test.mjs; the L41
// two-language-contract rule: comment both sides + a test asserting identical sets).
//
// TWO layers, and the split is a safety invariant:
//   • BASE_WORDS  — the built-in FLOOR. Immovable. Every consumer always enforces it.
//   • user words  — an ADDITIVE parent/preferences layer (settings.js `blockedWords`).
//     A parent may ADD words; they can NEVER remove a BASE word. This mirrors every
//     other lever in the game (difficulty is additive, Survival is opt-in, the server
//     safety prompt is unremovable): a setting can make things safer, never less safe.
//
// User words are untrusted free text (security.md rule 7): `setUserBlockedWords`
// allowlists each to `[a-z]` only, length-bounds it, dedups, and caps the count, so a
// crafted preferences value can never do anything but add a few literal words to the
// filter. Nothing here is a DOM sink; this module only answers "is this word blocked?".

// The canonical floor is imported from js/word-blocklist.json — the SAME file the Go
// server embeds and unmarshals into `chatWordBlocklist` (main.go). ONE file, both
// languages: edit the lists only in that JSON, never here. Matching is a whole word plus
// its ordinary endings (callers tokenize prose on non-letters first); only the JSON's
// "substrings" match inside a word. The import is defensive: a malformed/empty file
// degrades to an empty floor rather than throwing (a Go test + a JS test gate that the
// shipped file is good).
import blockData from './word-blocklist.json' with { type: 'json' };

export const BASE_WORDS = Object.freeze(
  (blockData && Array.isArray(blockData.words) ? blockData.words : [])
    .map((w) => String(w).toLowerCase().trim())
    .filter(Boolean)
);

const baseSet = new Set(BASE_WORDS);
const list = (k) => (blockData && Array.isArray(blockData[k]) ? blockData[k] : []);

// The word plus its ordinary English endings. Mirrors expandBlockedForms (main.go);
// both languages run tests/fixtures/blocklist-cases.json.
function forms(bad) {
  const out = [bad];
  const add = (stem, ends) => { for (const e of ends) out.push(stem + e); };
  const vowel = (c) => 'aeiou'.includes(c);
  const n = bad.length;
  add(bad, ['s', 'es', 'ed', 'ing', 'er', 'ers', 'y', 'ly', 'ful', 'ness', 'ish', 'ment']);
  if (bad.endsWith('e')) add(bad.slice(0, -1), ['ing', 'ed', 'er', 'ers', 'y', 'ish']);
  if (n >= 3 && vowel(bad[n - 2]) && !vowel(bad[n - 1]) && !vowel(bad[n - 3])) {
    add(bad + bad[n - 1], ['ing', 'ed', 'er', 'ers', 'y']);
  }
  if (bad.endsWith('y')) add(bad.slice(0, -1), ['ies', 'ied']);
  if (bad.endsWith('ie')) add(bad.slice(0, -2), ['ying']);
  return out;
}

const listedForms = new Set([...BASE_WORDS, ...list('extras')].flatMap(forms));
const innocent = new Set(list('innocent'));
const substrings = list('substrings');
const tails = list('tails');
const phrases = list('phrases');
const tlds = new Set(list('tlds'));
const obj = (k) => (blockData && blockData[k] && typeof blockData[k] === 'object' && !Array.isArray(blockData[k]) ? blockData[k] : {});
const foldMap = obj('fold');
const leetMap = obj('leet');
const leetAltMap = obj('leetAlt');
const pairs = (k) => list(k).filter((r) => Array.isArray(r) && r.length === 2);
const stripRanges = pairs('strip');
const alphaRanges = pairs('alphaRanges');

// The additive parent layer — starts empty (default behavior = BASE_WORDS only, so an
// untouched preferences screen changes nothing). Never contains a BASE word redundantly.
let userSet = new Set();
let userForms = new Set();

// Bounds for a single user-added word — a real word, letters only.
const USER_WORD_MIN = 2;
const USER_WORD_MAX = 20;
const USER_WORDS_MAX = 40; // cap the whole list so a huge preferences value can't bloat

// Sanitize + install the parent-added words (untrusted free text → allowlist). Each
// entry is lowercased and stripped to `[a-z]` only (callers match per letter-token, so
// letters are the only meaningful content), length-bounded, deduped, and the list is
// capped. Anything malformed is dropped. Additive ONLY: BASE_WORDS is never affected.
// Idempotent; safe to call on boot and on every settings change.
export function setUserBlockedWords(words) {
  const next = new Set();
  for (const raw of Array.isArray(words) ? words : []) {
    const w = String(raw == null ? '' : raw).toLowerCase().replace(/[^a-z]/g, '');
    if (w.length < USER_WORD_MIN || w.length > USER_WORD_MAX) continue;
    if (baseSet.has(w)) continue;          // already in the floor — no need to store
    next.add(w);
    if (next.size >= USER_WORDS_MAX) break;
  }
  userSet = next;
  userForms = new Set([...next].flatMap(forms));
}

// One letters-only token against the floor, the extras, the never-innocent substrings
// and the parent's words. Mirrors blockedToken (main.go).
function blockedToken(w) {
  if (baseSet.has(w) || userForms.has(w)) return true;
  if (substrings.some((s) => w.includes(s))) return true;
  return listedForms.has(w) && !innocent.has(w);
}

// blockedToken, plus a stretched spelling ("fuuuck": a run of three or more of one
// letter, which no English word has, read as one or two; "shiit": a doubled a, i or
// u, which few English words have, read as one) and a compound whose head is blocked
// and whose tail is a listed compound ending ("dickface", "gunman"). Mirrors
// blockedTokenExt (main.go).
function blockedTokenExt(w) {
  if (blockedToken(w)) return true;
  if (innocent.has(w)) return false; // a listed ordinary word is never read as a respelling
  if (/(.)\1\1/.test(w)) {
    if (blockedToken(w.replace(/(.)\1{2,}/g, '$1')) || blockedToken(w.replace(/(.)\1{2,}/g, '$1$1'))) return true;
  }
  if (/aa|ii|uu/.test(w) && blockedToken(w.replace(/(a|i|u)\1+/g, '$1'))) return true;
  for (const t of tails) {
    for (const end of [t, t + 's']) {
      if (w.length - end.length >= 3 && w.endsWith(end) && blockedToken(w.slice(0, -end.length))) return true;
    }
  }
  return false;
}

// Lowercase, drop invisible and combining marks, and map lookalike or decorated letters
// to a-z (Cyrillic "а", "ü", fullwidth, circled, mathematical letters). Mirrors
// foldForScan (main.go).
function foldForScan(text) {
  let out = '';
  for (const ch of String(text == null ? '' : text).toLowerCase()) {
    const cp = ch.codePointAt(0);
    if (stripRanges.some(([a, b]) => cp >= a && cp <= b)) continue;
    const r = alphaRanges.find(([a, b]) => cp >= a && cp <= b);
    if (r) { out += String.fromCharCode(97 + ((cp - r[0]) % 26)); continue; }
    out += Object.prototype.hasOwnProperty.call(foldMap, ch) ? foldMap[ch] : ch;
  }
  return out;
}

const EDGE_PUNCT = /^[.,!?;:"'()[\]{}<>]+|[.,!?;:"'()[\]{}<>]+$/g;
const APOSTROPHES = /['‘’`]/;
// Not leetspeak: a number with a short unit or plural ("45s", "0.45s", "1980s"), or a
// code or version that carries a digit no letter looks like ("win32", "#c98a55").
const NUMBER_WITH_UNIT = /^[0-9]{2,}[a-z]{0,4}$/;
const NOT_LEET = (core) => /[2689]/.test(core) || NUMBER_WITH_UNIT.test(core.replace(/[^a-z0-9]+/g, ''));

// Every string a scan must test, from folded text: each letter token; single letters
// spelled out with at most a few spaces or marks between them ("f u c k", "f.u.c.k");
// a word split by dots or dashes into short pieces ("sh.it", "fu-ck"); a leetspeak word
// ("sh1t", "a55"); and masked words with a star between letters ("f*ck"), returned
// separately as patterns. Mirrors scanCandidates (main.go).
function scanCandidates(folded) {
  const tokens = [];
  const masks = [];
  let spelled = '';
  let end = -1;
  for (const m of folded.matchAll(/[a-z]+/g)) {
    const t = m[0];
    tokens.push(t);
    const gap = end < 0 ? '' : folded.slice(end, m.index);
    const joins = spelled !== '' && [...gap].length <= 3 && !/[0-9]/.test(gap);
    if (t.length === 1 && (spelled === '' || joins)) {
      spelled += t;
    } else {
      if (spelled.length >= 3) tokens.push(spelled);
      spelled = t.length === 1 ? t : '';
    }
    end = m.index + t.length;
  }
  if (spelled.length >= 3) tokens.push(spelled);
  for (const chunk of folded.split(/[\s\u0085]+/)) {
    if (!chunk) continue;
    for (const piece of chunk.split(APOSTROPHES)) {
      const letters = piece.split(/[^a-z]+/).filter(Boolean);
      if (letters.length >= 2 && letters.every((t) => t.length <= 2)) tokens.push(letters.join(''));
    }
    const core = chunk.replace(EDGE_PUNCT, '');
    if (/[a-z]/.test(core) && !NOT_LEET(core) && [...core].some((c) => leetMap[c] !== undefined)) {
      for (const lm of [leetMap, { ...leetMap, ...leetAltMap }]) {
        const mapped = [...core].map((c) => (lm[c] !== undefined ? lm[c] : c)).join('');
        tokens.push(...mapped.split(/[^a-z]+/).filter(Boolean));
      }
    }
    const masked = /[0-9]/.test(chunk) ? '' : core.replace(/[^a-z*]+/g, '').replace(/^\*+|\*+$/g, '');
    if (/[a-z]\*+[a-z]/.test(masked)) masks.push(masked);
  }
  return { tokens, masks };
}

// A masked word ("f*ck", "s**t") matches when some blocked word of the same length
// agrees on every shown letter.
function maskBlocked(mask) {
  const pool = [...baseSet, ...listedForms, ...substrings, ...userForms];
  return pool.some((w) => w.length === mask.length && !innocent.has(w)
    && [...mask].every((c, i) => c === '*' || c === w[i]));
}

// A web address, an email address or a phone number (kids retype what they see, so
// generated text never carries one: security.md rule 6), or a request for a child's
// private details (rule 8). Mirrors contactOrPrivateAsk (main.go).
function contactOrPrivateAsk(folded) {
  if (folded.includes('://') || folded.includes('www.')) return true;
  for (const chunk of folded.split(/[\s\u0085]+/)) {
    const core = chunk.replace(EDGE_PUNCT, '');
    const at = core.indexOf('@');
    if (at > 0 && /[a-z0-9]/.test(core[at - 1]) && /[a-z0-9]/.test(core[at + 1] || '') && core.indexOf('.', at) > at) return true;
    const labels = core.split('.');
    if (labels.length >= 2 && tlds.has(labels[labels.length - 1])
      && labels.slice(0, -1).every((l) => /^[a-z0-9-]+$/.test(l))) return true;
  }
  // A phone number: digit groups joined by at most two of "+-.() " at a time, all
  // groups at most four long, one exactly three, seven to fifteen digits in all
  // ("555-1234", "(555) 123-4567", "+1 555 123 4567"); or one unbroken run of 10 or 11
  // digits that is not binary. A big number ("1000000") is not one, and ". " ends a
  // number, so dates, years and lists ("2026-07-13", "1981-1986", "1, 2, 3") are not.
  if (phoneGroups(folded).some(isPhoneShape)) return true;
  const words = ` ${(folded.match(/[a-z]+/g) || []).join(' ')} `;
  return phrases.some((p) => words.includes(` ${p} `));
}

// The digit groups of each number-like run in text. Mirrors phoneGroups (main.go).
function phoneGroups(text) {
  const runs = [];
  let groups = [];
  let cur = '';
  let sep = '';
  const close = () => {
    if (cur !== '') groups.push(cur);
    if (groups.length) runs.push(groups);
    groups = []; cur = ''; sep = '';
  };
  for (const c of text) {
    if (c >= '0' && c <= '9') {
      if (sep !== '') {
        if (sep.length > 2 || (sep.includes('.') && sep.includes(' '))) close(); else { groups.push(cur); cur = ''; }
        sep = '';
      }
      cur += c;
    } else if (cur !== '' && '+-.() '.includes(c)) {
      sep += c;
    } else {
      close();
    }
  }
  close();
  return runs;
}

function isPhoneShape(groups) {
  const total = groups.reduce((n, g) => n + g.length, 0);
  if (groups.length === 1) return (total === 10 || total === 11) && /[2-9]/.test(groups[0]);
  return total >= 7 && total <= 15 && groups.every((g) => g.length <= 4) && groups.some((g) => g.length === 3);
}

// The one question every consumer asks of a single word. True when `word` (one
// tokenized word) is blocked by the built-in floor OR the parent's additions, including
// its stretched and compound spellings. Pure given the installed user layer; with no
// user words set (the default) it depends on the JSON only, so unit tests stay
// deterministic.
export function isBlockedWord(word) {
  return blockedTokenExt(String(word == null ? '' : word).toLowerCase());
}

// True when any word in a run of generated text is blocked, or the text carries a web,
// email or phone address or asks for a child's private details. The text is folded
// (see foldForScan) and then every candidate from scanCandidates is checked; this is the
// shared idiom for scanning a generated word, sentence or chat reply. It only answers
// yes or no: it never changes the text a child sees or types.
export function hasBlockedWord(text) {
  const folded = foldForScan(text);
  const { tokens, masks } = scanCandidates(folded);
  return tokens.some((t) => t && blockedTokenExt(t)) || masks.some(maskBlocked) || contactOrPrivateAsk(folded);
}

// Introspection for a future preferences UI / tests — the count of currently-active
// parent additions (never exposes or lets anything mutate the floor).
export function userBlockedWordCount() {
  return userSet.size;
}
