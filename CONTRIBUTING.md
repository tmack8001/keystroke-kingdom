# Contributing

Keystroke Kingdom is a game built by a dad and his daughter for kids learning to read and type.
Ideas, bug reports and fixes are welcome; please read this first so your change fits the game.

## The one rule

> "The game should only ever stop a player's flow with joy, never with punishment."

A change that adds a fail state, a countdown, a lost life or a penalty is wrong, however well it is
built. In particular, **a wrong key never advances**: the game nudges gently, the letter waits, and the
right key then moves on with no extra penalty. This comes from watching a real child learn, so please
open an issue to discuss before changing anything about input or feedback.

## Before you start

- **Read [`AGENTS.md`](AGENTS.md)**: the level table, the input contract and the working rules. It is
  written for coding agents and humans alike. The design bible is
  [`.claude/rules/product.md`](.claude/rules/product.md).
- **History must be cited.** Cards, cabinet facts and easter eggs come from the research wiki
  (`research/wiki/`, search with `node scripts/wiki-search.mjs "<topic>"`), where every claim carries
  verified sources. Please don't add historical facts from memory.
- **Every new asset lives in this repository.** The page must never fetch from another site (kids'
  privacy). If you add a third-party library or asset, record it in `js/credits.js` and run
  `node scripts/gen-credits.mjs`.

## Running and testing

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory .     # the static game, exactly as published
make test-fast                                # lint + static + unit + Go (seconds)
make test                                     # everything, including real-browser tests
node scripts/static-host-check.mjs --url=http://127.0.0.1:8000/   # the no-backend gate
```

The real-browser tests, the screenshot and audit scripts and `make wordgen-static-check` all
resolve Playwright through `scripts/kk-playwright.js`. If it cannot find a usable install, run
`npx playwright install chromium`, or point `PLAYWRIGHT_DIR` at your
`node_modules/playwright` directory. CI runs only the static-host gate above (on pushes to and
PRs against `main`); everything else here is run by you before you open a PR.

New behavior comes with a test of the documented intent (see `docs/testing/STRATEGY.md`), and
player-facing changes are **played**, twice, before they are called done
(`.claude/rules/playtest.md`).

## Pull requests

- Keep a PR to one change, and say in plain words what a player will notice.
- `main` is the published site (every merge deploys), so PRs target a branch and are played before
  merging.
- By contributing you agree your work is released under the project's [MIT License](LICENSE).

For security problems, see [`SECURITY.md`](SECURITY.md) instead of opening an issue.
