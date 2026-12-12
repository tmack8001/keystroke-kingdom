# Third-party notices

Keystroke Kingdom is released under the MIT License (see [LICENSE](LICENSE)), copyright 2026 tmack8001.
It stands on the work of the open-source projects below. Thank you.

This file is **generated** from [`js/credits.js`](js/credits.js) by `node scripts/gen-credits.mjs` —
the same list the in-game *Settings → Thanks & Credits* screen shows — and a machine-readable
[CycloneDX](https://cyclonedx.org/) software bill of materials is generated beside it as
[`sbom.cdx.json`](sbom.cdx.json). Do not edit either by hand.

Only the **font** is delivered to a player's browser; its licence text ships with it in
[`css/fonts/OFL.txt`](css/fonts/OFL.txt). The game makes no request to any third party: no CDN,
no analytics, no web fonts from another origin.

## The letters you read

| Project | Role | By | Licence |
|---|---|---|---|
| [Press Start 2P](https://github.com/google/fonts/tree/main/ofl/pressstart2p) | the pixel letters on every screen | The Press Start 2P Project Authors | OFL-1.1 ([text](css/fonts/OFL.txt)) |

## The optional local server

| Project | Role | By | Licence |
|---|---|---|---|
| [Go](https://github.com/golang/go) | runs the game on your own computer | The Go Authors | BSD-3-Clause |
| [Ollama](https://github.com/ollama/ollama) | thinks up fresh words on your own computer | Ollama | MIT |
| [distroless](https://github.com/GoogleContainerTools/distroless) | a tiny, safe box to ship the server in | The distroless authors (GoogleContainerTools) | Apache-2.0 |

- **Ollama:** Optional. The game never needs it, and no model weights are included or distributed here.

## The workshop: built and tested with

| Project | Role | By | Licence |
|---|---|---|---|
| [Node.js](https://github.com/nodejs/node) | runs the tests that keep the game honest | Node.js contributors | MIT |
| [Playwright](https://github.com/microsoft/playwright) | plays the game like a robot, to find bugs | Microsoft Corporation | Apache-2.0 |
| [Python](https://github.com/python/cpython) | a quick web server for trying the game out | Python Software Foundation | Python-2.0 |
| [FFmpeg](https://github.com/FFmpeg/FFmpeg) | turns the robot's playthroughs into video | The FFmpeg developers | LGPL-2.1-or-later |
| [jq](https://github.com/jqlang/jq) | reads and checks settings files | Stephen Dolan and contributors | MIT |
| [Git LFS](https://github.com/git-lfs/git-lfs) | keeps the big playthrough video | GitHub, Inc. and Git LFS contributors | MIT |
| [Homebrew](https://github.com/Homebrew/brew) | installs the tools above on a Mac | The Homebrew contributors | BSD-2-Clause |

- **Playwright:** Contains code derived from Puppeteer (Apache-2.0), per Playwright's own NOTICE.
- **FFmpeg:** Used as a separate command-line program only; optional parts are GPL-2.0-or-later (FFmpeg's own LICENSE.md).

## The notebook: research library

| Project | Role | By | Licence |
|---|---|---|---|
| [Dataview (Obsidian plugin) 0.5.68](https://github.com/blacksmithgu/obsidian-dataview) | lists the research notes as tables | Michael Brenan | MIT |
| [Templater (Obsidian plugin) 2.23.1](https://github.com/SilentVoid13/Templater) | stamps out new research pages | SilentVoid13 | AGPL-3.0-only |
| [Smart Connections (Obsidian plugin) 4.5.3](https://github.com/brianpetro/obsidian-smart-connections) | finds related research notes | Jobsi, Inc. | Smart Plugins License Agreement |

## A note on the notebook plugins

The research library is kept as an [Obsidian](https://obsidian.md/) vault. Obsidian itself is
a separate, free, proprietary application and is **not** part of this project. The three
plugins above are listed for completeness and credit; they are tools for the people who
write the notes and are not part of the game a player runs. Each is the property of its authors and
is used under its own licence, which is not changed by this project's MIT License.

## Research images

The images under `research/wiki/media/` illustrate the research notes and are not part of the game
a player runs. Each one is freely licensed (CC BY, CC BY-SA, GFDL, CC0 or public domain), and the
per-file source and licence (with the author, where the source names one) are recorded in the credit block of the wiki page that embeds it
(`research/wiki/**/<page>.md`, checked by `node scripts/wiki-search.mjs --lint`). Screenshots of
copyrighted software are not stored in this repository.

## Trademarks

All product, game and company names are trademarks of their owners. This is a non-commercial educational project, not affiliated with or endorsed by them.
