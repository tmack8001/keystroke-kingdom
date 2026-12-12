#!/usr/bin/env node
// Generates THIRD-PARTY-NOTICES.md and sbom.cdx.json from js/credits.js — the single list the
// in-game THANKS & CREDITS screen also reads — so the three can never disagree.
//
//   node scripts/gen-credits.mjs          write both files
//   node scripts/gen-credits.mjs --check  exit 1 (and say which) if either file is stale
//
// Deterministic on purpose: no timestamp, a fixed serial number. A generated file that changes
// on every run would make `--check` (and the test that calls it) meaningless, and would put noise
// in every diff. The SBOM is CycloneDX 1.5 JSON (https://cyclonedx.org/specification/overview/).

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import {
  PROJECT, TRADEMARK_NOTICE, COMPONENTS, GROUPS, groupedComponents, licenseLabel, bomRef,
} from '../js/credits.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const NOTICES_PATH = join(ROOT, 'THIRD-PARTY-NOTICES.md');
export const SBOM_PATH = join(ROOT, 'sbom.cdx.json');

// Generated once and fixed: the serial identifies THIS bill of materials across versions.
const SERIAL = 'urn:uuid:7d961c78-17e3-418d-b3d5-7df26ac821ec';

const SCOPE = Object.fromEntries(GROUPS.map((g) => [g.id, g.scope]));

export function renderSbom() {
  const components = COMPONENTS.map((c) => {
    const licenses = c.license
      ? [{ license: { id: c.license } }]
      : [{ license: { name: c.licenseName } }];
    const comp = {
      type: c.type,
      'bom-ref': bomRef(c),
      name: c.name,
      ...(c.version ? { version: c.version } : {}),
      author: c.author,
      scope: SCOPE[c.group],
      licenses,
      externalReferences: [{ type: 'vcs', url: c.url }],
      ...(c.sha256 ? { hashes: [{ alg: 'SHA-256', content: c.sha256 }] } : {}),
      properties: [
        { name: 'keystroke-kingdom:role', value: c.role },
        { name: 'keystroke-kingdom:group', value: c.group },
        ...(c.file ? [{ name: 'keystroke-kingdom:file', value: c.file }] : []),
      ],
    };
    return comp;
  });
  const bom = {
    bomFormat: 'CycloneDX',
    specVersion: '1.5',
    serialNumber: SERIAL,
    version: 1,
    metadata: {
      component: {
        type: 'application',
        'bom-ref': 'keystroke-kingdom',
        name: PROJECT.name,
        licenses: [{ license: { id: PROJECT.license } }],
        externalReferences: [{ type: 'vcs', url: PROJECT.url }],
      },
    },
    components,
    // What the game itself depends on: the font a player's browser loads, and the optional local
    // server. The workshop and notebook entries are listed (scope "excluded") but nothing
    // shipped depends on them.
    dependencies: [
      {
        ref: 'keystroke-kingdom',
        dependsOn: COMPONENTS.filter((c) => c.group === 'letters' || c.group === 'server').map(bomRef),
      },
    ],
  };
  return JSON.stringify(bom, null, 2) + '\n';
}

export function renderNotices() {
  const out = [];
  out.push('# Third-party notices');
  out.push('');
  out.push(`${PROJECT.name} is released under the MIT License (see [LICENSE](LICENSE)), copyright ${PROJECT.year} ${PROJECT.holder}.`);
  out.push('It stands on the work of the open-source projects below. Thank you.');
  out.push('');
  out.push('This file is **generated** from [`js/credits.js`](js/credits.js) by `node scripts/gen-credits.mjs` —');
  out.push('the same list the in-game *Settings → Thanks & Credits* screen shows — and a machine-readable');
  out.push('[CycloneDX](https://cyclonedx.org/) software bill of materials is generated beside it as');
  out.push('[`sbom.cdx.json`](sbom.cdx.json). Do not edit either by hand.');
  out.push('');
  out.push('Only the **font** is delivered to a player\'s browser; its licence text ships with it in');
  out.push('[`css/fonts/OFL.txt`](css/fonts/OFL.txt). The game makes no request to any third party: no CDN,');
  out.push('no analytics, no web fonts from another origin.');
  for (const g of groupedComponents()) {
    out.push('');
    out.push(`## ${titleCase(g.heading)}`);
    out.push('');
    out.push('| Project | Role | By | Licence |');
    out.push('|---|---|---|---|');
    for (const c of g.items) {
      const ver = c.version ? ` ${c.version}` : '';
      out.push(`| [${c.name}${ver}](${c.url}) | ${c.role} | ${c.author} | ${licenseCell(c)} |`);
    }
    const notes = g.items.filter((c) => c.note);
    if (notes.length) {
      out.push('');
      for (const c of notes) out.push(`- **${c.name}:** ${c.note}`);
    }
  }
  out.push('');
  out.push('## A note on the notebook plugins');
  out.push('');
  out.push('The research library is kept as an [Obsidian](https://obsidian.md/) vault. Obsidian itself is');
  out.push('a separate, free, proprietary application and is **not** part of this project. The three');
  out.push('plugins above are listed for completeness and credit; they are tools for the people who');
  out.push('write the notes and are not part of the game a player runs. Each is the property of its authors and');
  out.push('is used under its own licence, which is not changed by this project\'s MIT License.');
  out.push('');
  out.push('## Research images');
  out.push('');
  out.push('The images under `research/wiki/media/` illustrate the research notes and are not part of the game');
  out.push('a player runs. Each one is freely licensed (CC BY, CC BY-SA, GFDL, CC0 or public domain), and the');
  out.push('per-file source and licence (with the author, where the source names one) are recorded in the credit block of the wiki page that embeds it');
  out.push('(`research/wiki/**/<page>.md`, checked by `node scripts/wiki-search.mjs --lint`). Screenshots of');
  out.push('copyrighted software are not stored in this repository.');
  out.push('');
  out.push('## Trademarks');
  out.push('');
  out.push(TRADEMARK_NOTICE);
  out.push('');
  return out.join('\n');
}

function licenseCell(c) {
  if (c.licenseFile) return `${licenseLabel(c)} ([text](${c.licenseFile}))`;
  return licenseLabel(c);
}

function titleCase(heading) {
  // "THE WORKSHOP: BUILT AND TESTED WITH" -> "The workshop: built and tested with"
  const s = heading.toLowerCase();
  return s.charAt(0).toUpperCase() + s.slice(1);
}

const wanted = { [NOTICES_PATH]: renderNotices(), [SBOM_PATH]: renderSbom() };

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (process.argv.includes('--check')) {
    const stale = Object.entries(wanted).filter(([path, text]) => {
      try { return readFileSync(path, 'utf8') !== text; } catch (_) { return true; }
    }).map(([path]) => path.replace(ROOT + '/', ''));
    if (stale.length) {
      console.error(`STALE: ${stale.join(', ')} — run: node scripts/gen-credits.mjs`);
      process.exit(1);
    }
    console.log('credits: THIRD-PARTY-NOTICES.md and sbom.cdx.json match js/credits.js');
  } else {
    for (const [path, text] of Object.entries(wanted)) {
      writeFileSync(path, text);
      console.log(`wrote ${path.replace(ROOT + '/', '')}`);
    }
  }
}
