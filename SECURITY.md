# Security

Keystroke Kingdom is played by children, so we take reports seriously, however small.

## Reporting a problem

Please report privately: use **[Report a vulnerability](https://github.com/tmack8001/keystroke-kingdom/security/advisories/new)**
on this repository's Security tab. Do not open a public issue for anything that could hurt a player.

We are a family project, not a company. Expect an acknowledgement within a week, and a fix as
fast as we can manage; we'll credit you in the fix unless you'd rather we didn't.

## What is in scope

- **The published game** (<https://tmack8001.github.io/keystroke-kingdom/>) and the code in this
  repository: `index.html`, `js/`, `css/`, and the optional Go server (`main.go`).
- Anything that turns stored or typed data into code (a crafted player name or a tampered saved game
  running as HTML or script), anything that makes the page contact another site, and anything that
  could show a child content past the word blocklist (`js/word-blocklist.json`).

## What the game does with data

- **No accounts, no ads, no analytics, no tracking.** The page makes no request to any other site,
  not even for its font (a test enforces this: `tests/static/no-third-party-requests.test.mjs`).
- The only personal datum stored is the **display name** the player types, kept in that browser's
  `localStorage`. Nothing leaves the machine.
- The optional local server's `/api/*` endpoints (word generation, chat) run on your own machine
  against a model you configure; the published game has no backend at all.

The conventions every change must keep are in [`.claude/rules/security.md`](.claude/rules/security.md).
