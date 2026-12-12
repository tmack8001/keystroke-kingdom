# Contributing

Keystroke Kingdom is a game built by a dad and his daughter for kids learning to read and type.
Ideas, bug reports and fixes are welcome; please read this first so your change fits the game.
Everyone taking part is expected to follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## The design rules you cannot trade away

> "The game should only ever stop a player's flow with joy, never with punishment."

1. **The One Rule.** A change that adds a fail state, a countdown, a lost life or a penalty is
   wrong, however well it is built. Survival mode exists, is opt-in only and never the default,
   and even there a wrong key costs nothing.
2. **The wrong-keypress contract.** A wrong key makes a gentle nudge sound, the letter **stays on
   screen and waits**, the mistake is logged quietly, and the right key then advances with no extra
   penalty. It never skips ahead. This comes from watching a real child learn; please open an issue
   and get agreement **before** changing anything about input or feedback. Do not "fix" it.
3. **Nothing leaves the page.** No third-party requests, analytics, CDNs or web fonts; everything
   the page needs lives in this repository. The only personal datum the game stores is a display
   name. See [`.claude/rules/security.md`](.claude/rules/security.md) before adding a DOM sink,
   free-text input, hook or child process.
4. **The published site has no backend.** Anything that needs `/api/*` must fall back silently to
   static content. Never use a root-absolute path (`/x`), which 404s under the project-page prefix.

## Before you start

- **Read [`AGENTS.md`](AGENTS.md)**: the level table, the input contract and the working rules. It is
  written for coding agents and humans alike. The design bible is
  [`.claude/rules/product.md`](.claude/rules/product.md); other rules in `.claude/rules/` load by
  the area you touch (themes, tests, security, playtesting, cinematics).
- **History must be cited.** Cards, cabinet facts and easter eggs come from the research wiki
  (`research/wiki/`, search with `node scripts/wiki-search.mjs "<topic>"`), where every claim carries
  verified sources. Do not add historical facts from memory.
- **Every new asset lives in this repository**, and a third-party library or asset is recorded in
  `js/credits.js` followed by `node scripts/gen-credits.mjs` (which regenerates
  `THIRD-PARTY-NOTICES.md` and `sbom.cdx.json`; `--check` verifies them).
- **Docs carry no volatile totals.** Do not write counts that go stale (tests, cards, words, files,
  screenshots, commits) in READMEs, docs or PR descriptions. Name the command or file that
  generates the truth instead. The structural shape (levels, acts) and per-item identifiers are
  fine.

## Setting up and testing

You need Node.js, Python 3, Go (the version in `go.mod`) and `jq`; Docker and Ollama are optional.
Details are in the [README](README.md#run-it-yourself).

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory .   # the static game, exactly as published
make test-fast            # lint + static + unit + Go; after any js/ or main.go change
make test-integration     # real headless browser; after engine, UI or theme behaviour changes
make test                 # everything; before you open a PR
make static-host-check    # the no-backend, project-page-prefix gate
```

The browser tests, the screenshot and audit scripts and `make wordgen-static-check` find Playwright
through `scripts/kk-playwright.js`. If it cannot find a usable install, run
`npx playwright install chromium`, or point `PLAYWRIGHT_DIR` at your `node_modules/playwright`
directory. CI runs `make test-fast` and the static-host gate on every pull request and push to
`main` (`.github/workflows/`); the browser suite is run by you.

**Tests enforce documented intent, never implementation.** New behaviour comes with a test that
cites a design source (`docs/testing/STRATEGY.md`, `.claude/rules/testing.md`). Show it fail before
your change and pass after. A failing existing test is a design conversation: do not edit it to make
your change pass; raise it in the PR and say which side moved. Player-facing changes are also
**played**, twice, with a look at the result (`.claude/rules/playtest.md`).

## Adding things

| To add | Start with |
|---|---|
| A level or its word bank | `js/levels.js`; the per-act file in `.claude/rules/levels/`; the Word Bank Principle in `AGENTS.md`; then `make gen` (regenerates `js/wordgen-manifest.json`) |
| A theme (a level's canvas scene) | `.claude/rules/theme-authoring.md` (required), `.claude/rules/visual-validation.md`, then the registry in `js/themes/index.js` |
| A history card or easter egg | the research wiki first; `js/history-cards.js`; `.claude/rules/easter-eggs.md` |
| A setting | `js/settings.js` and `docs/features/settings-survival.md`; settings are toggles, never new defaults that punish |
| A cinematic | `.claude/rules/transitions.md` |

Feature reference pages live in `docs/features/`; update the one your change touches.

## Content for a young audience

The audience is early readers, so contributed content is held to a stricter bar than code:

- **Word banks and any text a child reads** must be short, phonetic and kind, spellable with the
  keys unlocked at that level, and free of anything frightening, violent, sexual, mocking or
  commercial. History cards stay in the "curiosity, not crime" framing for anything hacker-related.
- **Generated content is untrusted.** Anything produced by a model passes the validation chain in
  `.claude/rules/security.md` (charset allowlist, length caps, the shared blocklist
  `js/word-blocklist.json`, dedup) and falls back to static content on any failure. Never loosen a
  safety check to get more output. The blocklist may only grow.
- **No personal data.** Do not add features that ask for age, surname, location or contact details,
  and never send the player's name to any endpoint. Examples, screenshots and issue text must not
  contain a real child's name or photo.

## AI-assisted contributions

Coding agents are welcome contributors and read the same rules (`AGENTS.md` is the entry point).
Whoever opens the PR is responsible for it: you must have read the diff, run the tests and played
the change. Agents must not edit tests to force a pass, add uncited history, loosen a safety check,
or add volatile counts to docs; a PR description should say plainly if a change was largely
agent-written and what was and was not verified.

## Pull requests

- Keep a PR to one change, with one or two logical commits, and say in plain words what a player will notice.
- Fill in the PR template. Report checks by name and outcome, not as "N of N".
- `main` is the published site (every merge deploys), so a PR is played before merging.
- By contributing you agree your work is released under the project's [MIT License](LICENSE), and
  that you have the right to contribute it (no copied code or assets under other licences).

For security problems, see [`SECURITY.md`](SECURITY.md) instead of opening an issue.
