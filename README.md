# Keystroke Kingdom

A love letter to 70s–90s arcade culture and the kids discovering keyboards for the first
time. Adaptive, pressure-free typing practice that grows with early readers. Built by a
dad and his daughter, Oona.

A child walks into a 1979 arcade. Every cabinet is a typing level; every level teaches two
keys and one chapter of gaming history. The graphics grow from 1976 black-and-white blocks
to modern particle light as the keyboard unlocks — because typing unlocks the world.

## ▶ Play it

**<https://tmack8001.github.io/keystroke-kingdom/>**

Free, in your browser, nothing to install. No account, no ads, no cost — to you or to us.
Open it, press Space, and type.

It keeps to itself: the page loads everything from this repository — even its font — and makes no
request to any other site, so nobody learns who is playing. Saved games stay in your own browser.

Best on a real keyboard at a desktop-sized window (the game is built around ten fingers on
home row; touch keyboards and small screens aren't supported yet). Sound is on by default —
click once if your browser is holding audio back, or turn it off in Settings (**Tab**).

> **It is the whole game, not a demo.** All 25 levels, all the cinematics, Free Play, the
> history cards, the save slots, Act 6's text worlds, and Level 25's "MY STORY" finale all
> run on the published build. See [What the published build does differently](#what-the-published-build-does-differently)
> for the optional extras a local server adds.

## Privacy

- **Nothing leaves your browser.** No accounts, no ads, no analytics, no cookies, no tracking,
  no telemetry. The page loads everything from this repository (even its font) and makes no
  request to any other site; a test enforces it (`tests/static/no-third-party-requests.test.mjs`).
- **Saved games live in your browser's `localStorage`** (keys starting `kk-`: progress, saved
  games, settings, collected cards, and the optional chat friends). The only personal datum the
  game asks for is a display name, and it can be a made-up one. Clearing site data, or the
  in-game erase options, removes everything.
- **The optional local server** (Go binary or Docker) talks only to the Ollama you point it at
  (`127.0.0.1` by default), never to the internet, and never sends the player's name. See
  [Optional: Ollama](#optional-ollama-a-local-language-model).
- GitHub Pages, which hosts the published copy, keeps ordinary web-server logs under GitHub's
  own policy; this project never sees them.

## The one rule
> "The game should only ever stop a player's flow with joy, never with punishment."

No lives. No timers. A wrong key means the letter gently waits. (An opt-in SURVIVAL mode
with classic NOVICE/ARCADE/EXPERT tiers exists for those who want 1979 rules — even there,
wrong keys cost nothing.)

## What's in the game
- **25 levels** across 5 acts — Arcade → Computer Wing → Basement → Command Center →
  Full Circle — each an era-faithful recreation of a classic game (Breakout 1976 …
  Pokémon, GoldenEye, FF7 … a word processor)
- **Act-transition cinematics** — the Mystery Cabinet reveal, the Basement trapdoor,
  the Command Center staircase, Full Circle
- **Free Play** — any cabinet, full keyboard, real sentences, live WPM
- **History cards** — computing-history moments (Ada Lovelace to `hello world`, plus a
  1970s–90s hacker-culture layer and a secret card): hidden across the levels and
  picked up off the arcade floor as you type their names, with the secret ones findable only by knowing the
  magic word. Each play guarantees one — a collect-them-all loop with a browsable gallery
- **Save slots** — a separate saved game (and name, and card collection) per player, as
  many as your family needs
- **Act 6 — Text Worlds** — a hidden bonus wing: typed-command adventures, ASCII tile
  worlds with riddle creatures, a world-maker, and a friend to talk to
- **More bonus wings** — beyond Act 6, further hidden wings sit behind the select-screen
  doors (a ghost-lap speedway, a tour of the hardware the games ran on). Their reference pages
  are in `docs/features/`.
- **Settings** (press Tab) — Adventure vs Survival, difficulty and word-length levers that
  let the game age with the player, hints, sound, CRT effect, and more
- **A hidden hacker-culture layer** — the title screen listens for old magic. Try the
  browser console.

## Run it yourself

You can run your own copy three ways; all serve the same game, and only the first has no
backend (see the table below). Clone first (`git clone https://github.com/tmack8001/keystroke-kingdom`).
`docs/keystroke_kingdoms.mov` is a demo film stored in Git LFS; without `git lfs` you get a
small pointer file in its place, which nothing else depends on.

**What you need**

| To do this | You need |
|---|---|
| Just play a local copy | Python 3 (any recent one) **or** any static file server |
| Run the Go server (adds the optional `/api/*` extras) | Go 1.26.2 or newer (the version `go.mod` pins) |
| Run the tests | Node.js (CI uses 24), Go, `jq`, and for the browser tests Playwright with Chromium (see [CONTRIBUTING.md](CONTRIBUTING.md)) |
| Docker route | Docker with Compose |
| Local word generation (optional) | [Ollama](https://ollama.com) with a model pulled |

### 1. Static server (no Go, no install)

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory .
```
Then open <http://127.0.0.1:8000/>. This is exactly the shape of the published site: no
backend, so the optional extras step aside (details below).

### 2. Go server

```bash
go build -o keystroke-kingdom . && ./keystroke-kingdom
```
Serves the game on an automatically chosen loopback port and prints the URL (it also writes
`.dev-url`, and opens a browser tab when you run it from a real terminal; `KK_NO_OPEN=1`
suppresses the tab). `make run` does the same through `scripts/dev.sh`. The binary embeds all
assets, so **rebuild after any js/css change** or the server keeps serving the old code.

The server is configured only by environment variables:

| Variable | Effect | Default |
|---|---|---|
| `PORT` | fixed port (container mode: no `.dev-url`, no browser tab) | auto-picked |
| `BIND_ADDR` | interface to listen on (an IP or host name, no port) | `127.0.0.1` |
| `ALLOWED_HOSTS` | extra host names `/api/*` will answer to (comma-separated) | none |
| `OLLAMA_HOST` | where your Ollama listens | `127.0.0.1:11434` |
| `OLLAMA_MODEL` | model used for generation | `llama3.2` |
| `KK_NO_OPEN` | set to anything to never open a browser tab | unset |

**Keep `BIND_ADDR` on loopback unless you mean it.** The `/api/*` endpoints are unauthenticated
and talk to your local Ollama, so binding to `0.0.0.0` or a LAN address makes them reachable by
everyone on that network (the server prints a warning when you do). Serving only the game to
other people is better done with option 1 or a static host.

Pure browser tech: ES modules + Canvas + WebAudio, no frameworks, no build step beyond Go.
Because there is no build step, the repo root *is* the deployable site: GitHub Pages serves
this branch directly, so every push to `main` publishes.

### 3. Docker
See [Docker](#docker-portable-server) below.

### What the published build does differently

There are three ways this game runs, and only the third has no backend:

| Environment | Serves from | Backend | Notes |
|---|---|---|---|
| Go binary (`./keystroke-kingdom`) | site root `/` | yes (`/api/*`) | the dev/contributor path |
| Docker (`docker compose --profile game…`) | site root `/` | yes (`/api/*`) | portable server, optional Ollama sidecar |
| **GitHub Pages / any static host** | sub-path `/keystroke-kingdom/` | **none** | what players get; every push to `main` deploys |

On a static host the two optional, LLM-backed extras quietly step aside:

- **Word generation** falls back to the curated static word pools. Those pools are the
  winnability floor by design — generation only ever *augments* them, so nothing about a
  level changes except that you may see a repeated word sooner.
- **Level 25's "MY STORY" coda** uses its mandatory static story bank (a bank of stories that
  each use all 26 letters), so the finale — the typo→Backspace beat and the Hacker
  Manifesto capstone — plays in full.
- **Act 6's "A Friend to Talk To"** naps: the friend answers in its scripted offline mode,
  the child can keep typing, and the transcript still persists.

The design goal is no errors, no loading pause and no dead ends. What is checked, and by what:

- **On every pull request against `main` and every push to it**, two workflows run:
  `test-fast` (`make test-fast`: lint, static and unit tests, Go tests; no browser) and
  `static-host-check` (`node scripts/static-host-check.mjs`, no browser involved), which checks: every local asset
  `index.html` references and every ES module in the import graph returns 200 with a
  module-capable content type, no root-absolute path escapes the site, and a missing
  `/api/*` endpoint is reported as expected INFO rather than a failure. The workflow checks
  both the project-page sub-path and the site root, and asserts `.nojekyll` is present.
- **Not in CI, run by hand:** the real-browser suite (`make test-integration`) and
  `make wordgen-static-check` (`scripts/wordgen-static-check.mjs`)
  loads the page in a real headless browser with no backend and checks for console errors
  and repeated wordgen requests. That is the check behind the "no errors" claim; the latter needs a
  local Playwright install (see `CONTRIBUTING.md`).

*Honest limits:* the automated gates cannot hear and do not drive the whole game. Audio, the
Act 2→3 and Act 3→4 cinematics, the natural level-by-level unlock ladder (test runs use the
`wopr` shortcut), and mobile/small-viewport layouts are **not** covered by the automated
gate — a human should spot-check those on the live site.

## Dev loop
A `Makefile` wraps the everyday commands (run `make` or `make help` to list them):

| Target | Does |
|---|---|
| `make setup` | macOS/Homebrew only: `brew bundle` (see `Brewfile`) + `ollama pull` the word-gen model; elsewhere install the tools in the table above yourself |
| `make build` | regenerate the wordgen manifest, then compile the Go server |
| `make run` | (re)start the local dev server (`scripts/dev.sh`) |
| `make lint` | `node --check` all JS, validate `settings.json`, `bash -n` hooks, wiki lint |
| `make test-fast` | the quick gate — lint + static + unit + `go test ./...`, no browser |
| `make test-integration` | behavior tests in a real headless browser (self-served) |
| `make test` | everything — quick gate + integration + a single-level recorder smoke |
| `make screenshots` / `make film` | regenerate captures / re-record the playthrough |
| `make wordgen-check` | curl + pretty-print the `/api/wordgen` endpoints |

Before publishing, also run the static-host gate (CI runs it for you on pushes to and PRs
against `main`). It serves the repo under the `/keystroke-kingdom/` prefix, as Pages does:

```bash
make static-host-check
```

### Optional: Ollama (a local language model)

[Ollama](https://ollama.com) is a free program that runs a language model on your own computer.
The game **never needs it**. If the Go server (option 2 or 3) can reach one, it powers three
extras: fresh level-appropriate words (`ollama pull llama3.2`, override with `OLLAMA_MODEL`),
the longer stories of Level 25's finale, and the replies of "A Friend to Talk To" in Act 6.
Without it every one of them falls back to built-in content, silently.

What it does and does not do:

- Every generated word and story passes a server-side validation chain (charset limited to the
  keys the level has unlocked, length caps, a profanity/unsafe blocklist in
  `js/word-blocklist.json`, dedup) before it is shown; a failure drops it and the static pool
  plays instead. Generated text is only ever drawn as text, never interpreted as markup.
- Requests carry level and length constraints, never the player's name or anything that
  identifies them. The friend chat sends the made-up friend's description and the conversation so
  far to *your own* Ollama and nowhere else; those transcripts stay in that browser's
  `localStorage` and can be erased with the friend's "forget" option.
- **This is purely additive:** on any static host with no Ollama the game plays its static pools
  with no errors and no loading pause (feature-detected via `api/wordgen/health`; the client
  falls back in `js/wordgen.js`).

### Docker (portable server)
The whole game is one static binary with every asset embedded, so the image is tiny and
fully portable — build once, run anywhere:

```bash
make docker-build        # multi-stage build → distroless image
make docker-run          # http://localhost:8080, wired to the host's Ollama
```

Or with compose profiles:

```bash
docker compose --profile game up           # game only (static word pools)
docker compose --profile game-ollama up    # game + an Ollama sidecar
# one-time model pull into the ollama volume:
docker compose --profile game-ollama exec ollama ollama pull llama3.2
```

Inside a container the image sets `PORT=8080` and `BIND_ADDR=0.0.0.0` itself (port mapping
needs a non-loopback bind inside the container); who can reach it is decided by how you publish
the port, and the commands above publish it to `127.0.0.1` only. Only if you want word generation
do you also need `OLLAMA_HOST` (`host.docker.internal:11434` on Docker
Desktop to reach the host's Ollama, which on Linux also needs `--add-host=host.docker.internal:host-gateway`; `ollama:11434` service-to-service in compose). No
Ollama reachable → the same silent static fallback as everywhere else.

The server's `/api/*` answers only the game's own page, reached as `localhost`, an IP address or a
`*.local` name. If you serve it under another hostname, list it in `ALLOWED_HOSTS` (comma-separated).
Do not expose the port to an untrusted network (see [SECURITY.md](SECURITY.md)).

## Project map
| Where | What |
|---|---|
| `js/levels.js` | The curriculum — keys, drills, word banks per level |
| `js/main.js` | Engine: input contract, screens, survival wrapper |
| `js/themes/` | One canvas mini-scene per level (era-faithful) |
| `js/ui/` | HUD, ANSI keyboard guide, preview, cabinet art, screens |
| `AGENTS.md` | Entry point for coding agents (points at the rules below) |
| `CONTRIBUTING.md` · `SECURITY.md` · `CODE_OF_CONDUCT.md` | How to help, how to report a vulnerability privately, how we treat each other |
| `.claude/rules/` | The design bible — product, tech, levels, transitions, easter eggs |
| `docs/ROADMAP.md` | Living backlog — where we're going |
| `docs/features/` | Per-surface reference pages for the code as built |
| `docs/specs/` | Product specs / ADRs for proposed work |
| `research/` | Background research: pedagogy, hacker culture, game history |
| `docs/screenshots/` | Canonical per-level captures (`node docs/screenshots/capture-all.js`) |
| `docs/a11y/` | Reusable contrast audit + baselines |
| `scripts/static-host-check.mjs` | The published-site gate (assets + module graph, no browser) |
| `LICENSE` · `THIRD-PARTY-NOTICES.md` · `sbom.cdx.json` | MIT licence; the open-source projects the game stands on; a CycloneDX bill of materials (generated from `js/credits.js` by `node scripts/gen-credits.mjs`) |
| `css/fonts/` | The Press Start 2P pixel font and its licence (SIL OFL 1.1), served from here, never from a CDN |

## Reading the research notes in Obsidian

`research/` reads fine as plain Markdown. To browse it as an [Obsidian](https://obsidian.md/) vault,
open the repository folder and, under *Settings → Community plugins*, install **Dataview**,
**Templater** and **Smart Connections**. The vault already lists them; their code is not included
here, because it belongs to their authors.

## License and thanks

Keystroke Kingdom is released under the [MIT License](LICENSE). The pixel font is
[Press Start 2P](https://github.com/google/fonts/tree/main/ofl/pressstart2p) under the SIL Open
Font License 1.1 (its text is in [`css/fonts/OFL.txt`](css/fonts/OFL.txt)).

The game stands on a lot of free work. Everyone it is built, run and tested with is credited in
[THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md), in a machine-readable software bill of
materials ([`sbom.cdx.json`](sbom.cdx.json), CycloneDX 1.5), and in the game itself:
**Settings (Tab) → THANKS AND CREDITS**. All three are generated from one list, `js/credits.js`,
so they cannot drift apart (`node scripts/gen-credits.mjs --check`).

All product, game and company names are trademarks of their owners. This is a non-commercial
educational project, not affiliated with or endorsed by them.

*This is a living project. Built with love by a dad and his daughter.*
