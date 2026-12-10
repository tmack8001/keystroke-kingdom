// The THANKS AND CREDITS list is the single source for the in-game screen, THIRD-PARTY-NOTICES.md
// and sbom.cdx.json. These tests pin that they agree and that the list is honest.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { PROJECT, GROUPS, COMPONENTS, groupedComponents, licenseLabel } from '../../js/credits.js';
import { renderNotices, renderSbom, NOTICES_PATH, SBOM_PATH } from '../../scripts/gen-credits.mjs';

const ROOT = new URL('../../', import.meta.url).pathname;

test('every component names its author, a licence, a source address and a known group', () => {
  const groups = new Set(GROUPS.map((g) => g.id));
  const ids = new Set();
  for (const c of COMPONENTS) {
    assert.ok(c.name && c.role && c.author && c.url, `${c.id}: name, role, author and url are required`);
    assert.ok(c.license || c.licenseName, `${c.id}: needs a licence`);
    assert.ok(groups.has(c.group), `${c.id}: unknown group ${c.group}`);
    assert.match(c.url, /^https:\/\//, `${c.id}: url must be https`);
    assert.ok(!ids.has(c.id), `${c.id}: duplicate id`);
    ids.add(c.id);
  }
});

test('the font a player\'s browser loads is credited, with its licence file present in the repo', () => {
  const font = COMPONENTS.find((c) => c.id === 'press-start-2p');
  assert.ok(font, 'Press Start 2P must be listed');
  assert.equal(font.group, 'letters');
  assert.ok(existsSync(ROOT + font.licenseFile), 'its licence text ships with it');
  assert.ok(existsSync(ROOT + font.file), 'the font file exists');
});

test('the font\'s recorded SHA-256 matches the committed file (it cannot be swapped silently)', async () => {
  const { createHash } = await import('node:crypto');
  const font = COMPONENTS.find((c) => c.id === 'press-start-2p');
  const got = createHash('sha256').update(readFileSync(ROOT + font.file)).digest('hex');
  assert.equal(got, font.sha256);
});

test('THIRD-PARTY-NOTICES.md and sbom.cdx.json are up to date with js/credits.js', () => {
  assert.equal(readFileSync(NOTICES_PATH, 'utf8'), renderNotices(), 'run: node scripts/gen-credits.mjs');
  assert.equal(readFileSync(SBOM_PATH, 'utf8'), renderSbom(), 'run: node scripts/gen-credits.mjs');
});

test('the SBOM is a well-formed CycloneDX 1.5 document naming every component and the project licence', () => {
  const bom = JSON.parse(renderSbom());
  assert.equal(bom.bomFormat, 'CycloneDX');
  assert.equal(bom.specVersion, '1.5');
  assert.match(bom.serialNumber, /^urn:uuid:[0-9a-f-]{36}$/);
  assert.equal(bom.components.length, COMPONENTS.length);
  assert.equal(bom.metadata.component.licenses[0].license.id, PROJECT.license);
  const refs = new Set(bom.components.map((c) => c['bom-ref']));
  for (const d of bom.dependencies) for (const r of d.dependsOn) assert.ok(refs.has(r), `dangling ref ${r}`);
  // only what ships or the optional server is a dependency of the game; tooling is "excluded"
  for (const c of bom.components) {
    const dep = bom.dependencies[0].dependsOn.includes(c['bom-ref']);
    assert.equal(dep, c.scope !== 'excluded', `${c.name}: scope ${c.scope} vs dependency ${dep}`);
  }
});

test('the project is MIT licensed and LICENSE says so', () => {
  assert.equal(PROJECT.license, 'MIT');
  assert.match(readFileSync(ROOT + 'LICENSE', 'utf8'), /^MIT License/);
});

test('grouping keeps every component, in group order', () => {
  const flat = groupedComponents().flatMap((g) => g.items);
  assert.equal(flat.length, COMPONENTS.length);
  assert.ok(licenseLabel(flat[0]).length > 0);
});
