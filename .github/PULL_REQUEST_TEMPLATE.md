## What a player will notice

<!-- Plain words. If nothing, say "nothing visible". -->

## What changed and why

## Checks

<!-- Report by check name and outcome at a head SHA, not "N of N". -->

- [ ] Tests: new or changed behaviour has a test of documented intent that failed before the change and passes now
- [ ] `make test-fast` run; `make test-integration` run if engine, UI or themes changed
- [ ] Played twice if player-facing (`.claude/rules/playtest.md`)
- [ ] The One Rule and the wrong-keypress contract are untouched, or the change was agreed in an issue first
- [ ] No volatile totals (test, card, word, file or commit counts) in docs, comments or this description
- [ ] Nothing fetches from another site; works on the static host with no `/api/*`
- [ ] Content for children is cited, kind and passes the blocklist; no personal data added
- [ ] New third-party code or assets are in `js/credits.js` (and `node scripts/gen-credits.mjs` was run)
- [ ] Largely written by an AI agent? Say so above and what was not verified

By submitting you agree your contribution is released under the MIT License.
