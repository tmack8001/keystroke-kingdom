# Security

Keystroke Kingdom is played by children, so we take reports seriously, however small.

## Reporting a problem

Please report privately: use **[Report a vulnerability](https://github.com/tmack8001/keystroke-kingdom/security/advisories/new)**
on this repository's Security tab (GitHub private vulnerability reporting). Do not open a public
issue, discussion or pull request for anything that could hurt a player or a player's machine.

We are a family project, not a company. Expect an acknowledgement within a week, and a fix as
fast as we can manage; we will credit you in the fix unless you would rather we did not. We have
no bug bounty.

## Supported versions

There are no numbered releases. The only supported version is the current `main` branch, which is
what the published game serves. Fixes land on `main`; if you run your own copy (Go binary or
Docker), update to the latest `main` and rebuild.

## What is in scope

- **The published game** (<https://tmack8001.github.io/keystroke-kingdom/>) and the code in this
  repository: `index.html`, `js/`, `css/`, the scripts in `scripts/`, the Docker files, and the
  optional Go server (`main.go`).
- Anything that turns stored or typed data into code (a crafted player name or a tampered saved
  game running as HTML or script), anything that makes the page contact another site, and anything
  that could show a child content past the word blocklist (`js/word-blocklist.json`).
- The optional local server's `/api/*` endpoints: bypassing the same-origin and host checks,
  injecting into the model prompts, or reading anything the server should not return.

## What is out of scope

- **Exposing the optional server beyond loopback on purpose.** The server listens on `127.0.0.1`
  by default. If you set `BIND_ADDR` to a LAN address (or publish the Docker port to the network),
  the unauthenticated `/api/*` endpoints, which proxy to your Ollama, are reachable by everyone on
  that network. The server prints a warning when you do this. Reports that amount to "it is
  reachable when I told it to be" are not vulnerabilities; reports that bypass the default
  protections on a loopback or correctly published setup are.
- Vulnerabilities in Ollama, Go, Docker, GitHub Pages, your browser or your operating system
  (report those upstream), and any model's own behaviour beyond what our validation and
  blocklist are meant to catch (the blocklist is a floor, and reports of words it should catch are
  welcome as ordinary issues unless they show a bypass).
- Someone with local access to a player's browser profile reading or editing that browser's
  `localStorage`: the data is the player's own and never leaves the machine.
- Denial of service against the local server by the machine's own user, and automated scanner
  output without a working demonstration.

## Safe harbor

If you make a good-faith effort to follow this policy (test only your own copy or the public
page as an ordinary visitor, do not access or alter anyone else's data, do not degrade the
service, and give us a reasonable chance to fix a problem before disclosing it), we will not
pursue or support legal action against you for the research. This is a statement of intent by a
hobby project, not legal advice, and it cannot bind GitHub or other third parties.

## What the game does with data

- **No accounts, no ads, no analytics, no tracking.** The page makes no request to any other site,
  not even for its font (a test enforces this: `tests/static/no-third-party-requests.test.mjs`).
- The only personal datum stored is the **display name** the player types, kept in that browser's
  `localStorage`. Nothing leaves the machine. (The optional chat friend also keeps its
  conversation there; see the README's Privacy section.)
- The optional local server's `/api/*` endpoints (word generation, finale stories, chat) run on
  your own machine against a model you configure and never receive the player's name; the
  published game has no backend at all.

The conventions every change must keep are in [`.claude/rules/security.md`](.claude/rules/security.md).
