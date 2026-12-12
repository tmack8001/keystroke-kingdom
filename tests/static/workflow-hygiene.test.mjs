// CI supply-chain hygiene for a repo that is about to be public: every action is pinned to a
// full commit SHA, every job has a timeout, tokens are read-only and are not left in .git, and
// nothing interpolates attacker-controlled text into a script. Also pins the Makefile `.PHONY`
// list and the Dependabot ecosystems that keep those pins fresh.
// Enforces: INV-306 — docs/testing/STRATEGY.md §5; decision "pin actions by SHA and automate updates"
// (the playbook's pin-actions-and-bases-by-digest-and-automate-updates).
// Zero dependencies: a small line-based reader stands in for a YAML parser, so it only understands the
// plain block style these workflows use. The synthetic cases below prove each rule can fail.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('../../', import.meta.url).pathname;
const WORKFLOWS = join(ROOT, '.github/workflows');

/** Returns a list of human-readable problems for one workflow file's text. */
export function lintWorkflow(text) {
  const problems = [];
  const lines = text.split('\n');
  const code = lines.map((l) => l.replace(/\s+#.*$/, '').replace(/^\s*#.*$/, ''));

  if (!/^permissions:\s*$/m.test(text) || !/^permissions:\s*\n\s+contents:\s*read\s*$/m.test(text)) {
    problems.push('top-level `permissions: contents: read` is missing');
  }
  if (/\bpull_request_target\b/.test(code.join('\n'))) problems.push('uses pull_request_target');
  if (/\$\{\{\s*(github\.event\.|github\.head_ref)/.test(code.join('\n'))) {
    problems.push('interpolates github.event.* or github.head_ref (script injection risk)');
  }
  if (/\bsecrets\./.test(code.join('\n'))) problems.push('reads secrets (review by the owner first)');
  if (!/^concurrency:/m.test(text) || !/cancel-in-progress:\s*true/.test(text)) {
    problems.push('no concurrency group with cancel-in-progress');
  }

  // Every `uses:` of a remote action is pinned to a 40-hex commit SHA.
  code.forEach((l, i) => {
    const m = l.match(/^\s*-?\s*uses:\s*(\S+)/);
    if (!m) return;
    const ref = m[1];
    if (ref.startsWith('./')) return;
    if (!/^[\w.-]+\/[\w./-]+@[0-9a-f]{40}$/.test(ref)) problems.push(`line ${i + 1}: ${ref} is not pinned to a 40-character SHA`);
    if (/^actions\/checkout@/.test(ref)) {
      // the `with:` block of the same step
      let j = i + 1;
      let found = false;
      while (j < code.length && !/^\s*-\s/.test(code[j]) && !/^\S/.test(code[j])) {
        if (/persist-credentials:\s*false/.test(code[j])) found = true;
        j += 1;
      }
      if (!found) problems.push(`line ${i + 1}: checkout without persist-credentials: false`);
    }
  });

  // Every job has timeout-minutes (jobs are the 2-space keys under `jobs:`).
  const start = code.findIndex((l) => /^jobs:\s*$/.test(l));
  if (start < 0) problems.push('no jobs: block');
  else {
    const jobs = [];
    for (let i = start + 1; i < code.length; i += 1) {
      if (/^\S/.test(code[i])) break;
      const m = code[i].match(/^ {2}([\w-]+):\s*$/);
      if (m) jobs.push({ name: m[1], from: i, body: [] });
      else if (jobs.length) jobs[jobs.length - 1].body.push(code[i]);
    }
    if (!jobs.length) problems.push('no jobs found');
    const names = jobs.map((j) => j.name);
    if (new Set(names).size !== names.length) problems.push('duplicate job names');
    for (const j of jobs) {
      if (!j.body.some((l) => /^ {4}timeout-minutes:\s*\d+\s*$/.test(l))) problems.push(`job ${j.name} has no timeout-minutes`);
    }
  }
  return problems;
}

const files = readdirSync(WORKFLOWS).filter((f) => /\.ya?ml$/.test(f));

test('there are workflows to check', () => {
  assert.ok(files.length > 0);
});

for (const f of files) {
  test(`${f}: pinned actions, timeouts, read-only token, no injection`, () => {
    assert.deepEqual(lintWorkflow(readFileSync(join(WORKFLOWS, f), 'utf8')), []);
  });
}

const GOOD = `name: x
on: [push]
permissions:
  contents: read
concurrency:
  group: x-\${{ github.ref }}
  cancel-in-progress: true
jobs:
  a:
    runs-on: ubuntu-latest
    timeout-minutes: 5
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          persist-credentials: false
      - run: echo hi
`;

test('the checker accepts a compliant workflow', () => {
  assert.deepEqual(lintWorkflow(GOOD), []);
});

test('the checker rejects each violation it claims to catch', () => {
  const bad = (from, to) => lintWorkflow(GOOD.replace(from, to));
  assert.match(bad('3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1', 'v4').join(), /not pinned/);
  assert.match(bad('    timeout-minutes: 5\n', '').join(), /no timeout-minutes/);
  assert.match(bad('persist-credentials: false', 'fetch-depth: 0').join(), /persist-credentials/);
  assert.match(bad('  contents: read', '  contents: write').join(), /permissions/);
  assert.match(bad('on: [push]', 'on: [pull_request_target]').join(), /pull_request_target/);
  assert.match(bad('echo hi', 'echo ${{ github.event.pull_request.title }}').join(), /injection/);
  assert.match(bad('cancel-in-progress: true', 'cancel-in-progress: false').join(), /concurrency/);
});

test('Dependabot keeps the pinned actions and the container bases current, weekly', () => {
  const yml = readFileSync(join(ROOT, '.github/dependabot.yml'), 'utf8');
  for (const eco of ['github-actions', 'docker']) {
    const block = yml.split(/^ {2}- package-ecosystem:/m).find((b) => b.trim().startsWith(eco));
    assert.ok(block, `${eco} ecosystem is listed`);
    assert.match(block, /interval:\s*weekly/, `${eco} updates weekly`);
  }
});

test('every Makefile target is declared .PHONY', () => {
  const mk = readFileSync(join(ROOT, 'Makefile'), 'utf8');
  const phony = new Set(mk.match(/^\.PHONY:(?:[^\n]*\\\n)*[^\n]*/m)[0].replace(/\\\n/g, ' ').split(/\s+/).slice(1));
  const targets = [...mk.matchAll(/^([a-z][\w-]*):(?!=)/gm)].map((m) => m[1]);
  const missing = targets.filter((t) => !phony.has(t));
  assert.deepEqual(missing, []);
});
