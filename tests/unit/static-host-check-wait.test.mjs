// Enforces: INV-178 — STRATEGY.md §5 "The static-host gate waits for a socket, not for a good page".
// The static-host gate must not depend on a fixed `sleep` after the
// caller spawns the server (make static-host-check was flaky on slow machines).
// `--wait=<s>` makes the script poll until the host answers. Design source:
// scripts/static-host-check.mjs header ("a server was JUST started").
import { test } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import net from 'node:net';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const SCRIPT = fileURLToPath(new URL('../../scripts/static-host-check.mjs', import.meta.url));

const FILES = {
  '/': ['text/html', '<!doctype html><script type="module" src="js/main.js"></script>'],
  '/index.html': ['text/html', '<!doctype html><script type="module" src="js/main.js"></script>'],
  '/js/main.js': ['text/javascript', 'export {};'],
};

function freePort() {
  return new Promise((resolve) => {
    const s = net.createServer().listen(0, '127.0.0.1', () => {
      const { port } = s.address();
      s.close(() => resolve(port));
    });
  });
}

function runScript(args) {
  return new Promise((resolve) => {
    const p = spawn(process.execPath, [SCRIPT, ...args], { stdio: ['ignore', 'pipe', 'pipe'] });
    let out = '';
    p.stdout.on('data', (d) => (out += d));
    p.stderr.on('data', (d) => (out += d));
    p.on('close', (code) => resolve({ code, out }));
  });
}

// Starts listening only after delayMs, like a slow python3 -m http.server.
function lateServer(port, delayMs) {
  const srv = http.createServer((req, res) => {
    const f = FILES[req.url.split('?')[0]];
    if (!f) { res.writeHead(404).end(); return; }
    res.writeHead(200, { 'content-type': f[0] }).end(req.method === 'HEAD' ? undefined : f[1]);
  });
  const t = setTimeout(() => srv.listen(port, '127.0.0.1'), delayMs);
  return () => { clearTimeout(t); srv.close(); srv.closeAllConnections?.(); };
}

test('without --wait a not-yet-listening server fails the gate (the old make behavior)', async () => {
  const port = await freePort();
  const stop = lateServer(port, 1500);
  try {
    const r = await runScript([`--url=http://127.0.0.1:${port}/`]);
    assert.notEqual(r.code, 0);
  } finally { stop(); }
});

test('--wait polls until a late server answers, then passes', async () => {
  const port = await freePort();
  const stop = lateServer(port, 1500);
  try {
    const r = await runScript([`--url=http://127.0.0.1:${port}/`, '--wait=20']);
    assert.equal(r.code, 0, r.out);
    assert.match(r.out, /PASS/);
  } finally { stop(); }
});

test('--wait counts ANY HTTP answer as up: a 404 index is reported at once, not after the whole budget', async () => {
  const port = await freePort();
  const srv = http.createServer((req, res) => { res.writeHead(404).end(); });
  await new Promise((r) => srv.listen(port, '127.0.0.1', r));
  try {
    const t0 = Date.now();
    const r = await runScript([`--url=http://127.0.0.1:${port}/`, '--wait=60']);
    assert.notEqual(r.code, 0, 'the 404 index is still a failed gate');
    assert.doesNotMatch(r.out, /did not answer within/, 'a socket that answers is "up"');
    assert.ok(Date.now() - t0 < 30000, 'it did not burn the --wait budget polling a live socket');
  } finally { srv.close(); srv.closeAllConnections?.(); }
});

test('--wait rejects a non-numeric value', async () => {
  const r = await runScript(['--url=http://127.0.0.1:9/', '--wait=abc']);
  assert.equal(r.code, 2);
});
