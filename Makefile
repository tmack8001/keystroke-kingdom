# Keystroke Kingdom — dev loop
# Portable macOS make; no exotic features. `make` (or `make help`) lists targets.

OLLAMA_MODEL ?= llama3.2
BINARY       := keystroke-kingdom
SMOKE_PORT   := 8137
STATIC_HOST_PORT ?= 8809
SMOKE_URL    := http://127.0.0.1:$(SMOKE_PORT)

# Keep the machine awake for the duration of long browser/recorder runs. macOS
# suspend kills headless Chromium mid-run and the suite stalls silently (no error,
# just hangs) — a repeat foot-gun. `caffeinate -i CMD` runs CMD, prevents idle
# sleep only while it runs, and exits with CMD's status (so `make` still sees
# failures). Empty on systems without caffeinate, so the targets stay portable.
# `-i` alone was not enough (2026-11-08): with the display/system allowed to idle,
# tests took 450-1000 s each (one file 1026 s vs 46 s) and failed on timeouts. `-dimsu`
# also holds the display, disk and system awake and asserts user activity.
CAFFEINATE := $(shell command -v caffeinate >/dev/null 2>&1 && echo "caffeinate -dimsu")

.DEFAULT_GOAL := help

## help: list available targets
help:
	@echo "Keystroke Kingdom — make targets:"
	@grep -E '^## ' $(MAKEFILE_LIST) | sed 's/^## /  /'

## gen: regenerate the embedded wordgen levels manifest from js/levels.js
gen:
	node scripts/gen-wordgen-manifest.mjs

## build: compile the Go dev server (embeds index.html, css/, js/ at build time)
build: gen
	go build -o $(BINARY) .

## run: build and (re)start the local dev server (scripts/dev.sh)
run: gen
	scripts/dev.sh

## lint: syntax-check all JS, validate settings.json, bash -n hooks, wiki lint
lint:
	@echo "→ node --check on js + scripts"
	@find js -name '*.js' -print0 | xargs -0 -n1 node --check
	@find scripts -name '*.js' -print0 | xargs -0 -n1 node --check
	@find scripts -name '*.mjs' -print0 | xargs -0 -n1 node --check
	@echo "→ jq validate .claude/settings.json"
	@jq empty .claude/settings.json
	@echo "→ bash -n on hook scripts"
	@for f in scripts/*.sh; do bash -n "$$f"; done
	@echo "→ wiki-search --lint"
	@node scripts/wiki-search.mjs --lint
	@echo "lint OK"

## test-static: L0 invariant tests — security greps, language rules, theme contract
test-static:
	@echo "→ node --test tests/static (L0 invariants)"
	@node --test "tests/static/*.test.mjs"

## test-unit: L0 + L1 — static invariants + data/logic unit tests
test-unit: test-static
	@echo "→ node --test tests/unit (L1 data & logic)"
	@node --test "tests/unit/*.test.mjs"

## test-go: L3 — Go server tests (wordgen validation chain)
test-go:
	@echo "→ go test ./... (wordgen validation chain)"
	@go test ./...

## test-integration: L2 — behavioral tests in a real headless browser (self-served)
# Serial on purpose: 3 concurrent chromiums starve renders past the driver's grace
# windows (4 flaky fails on 2026-07-12; green serially). Re-parallelize only after
# the driver-hardening follow-ups in docs/testing/FINDINGS.md land.
test-integration:
	@echo "→ node --test tests/integration (L2 behavior, serial — see comment)"
	@$(CAFFEINATE) node --test --test-concurrency=1 "tests/integration/*.test.mjs"

## static-host-check: verify the PUBLISHED static build (GitHub Pages shape)
##   The game is live at https://tmack8001.github.io/keystroke-kingdom/ — a project page,
##   so it is served under a /keystroke-kingdom/ PREFIX with NO /api/* backend. Those are
##   the two dimensions in which it differs from the Go binary and Docker, and every
##   static-host-only bug lives in one of them (see .claude/rules/visual-validation.md).
##   This simulates that shape locally: root-absolute paths fail, and /api/* 404s are
##   reported as expected INFO. Override the target with URL=… to check the live site.
##   STATIC_HOST_HEAD=1 serves `git archive HEAD` instead of the working tree, so an
##   uncommitted file cannot mask a 404 on the published site.
static-host-check:
	@echo "→ static-host gate (project-page prefix shape)"
	@if [ -n "$(URL)" ]; then \
		node scripts/static-host-check.mjs --url=$(URL); \
	else \
		PFX=$$(mktemp -d) || exit 1; \
		SRV=; \
		trap 'if [ -n "$$SRV" ]; then kill $$SRV >/dev/null 2>&1 || true; wait $$SRV >/dev/null 2>&1 || true; fi; rm -rf "$$PFX"' EXIT; \
		trap 'exit 130' INT TERM; \
		if [ -n "$(STATIC_HOST_HEAD)" ]; then \
			echo "  serving a clean export of HEAD (committed files only)"; \
			mkdir -p "$$PFX/keystroke-kingdom" && git archive -o "$$PFX/head.tar" HEAD && tar -x -f "$$PFX/head.tar" -C "$$PFX/keystroke-kingdom" && rm -f "$$PFX/head.tar" || exit 1; \
		else \
			ln -sfn "$$PWD" "$$PFX/keystroke-kingdom"; \
			UNTRACKED=$$(git ls-files --others --exclude-standard -- index.html js css 2>/dev/null); \
			if [ -n "$$UNTRACKED" ]; then \
				echo "  WARNING: untracked files are being served, so this can pass while the published site 404s:"; \
				echo "$$UNTRACKED" | sed 's/^/    /'; \
				echo "  commit/add them, or run: make static-host-check STATIC_HOST_HEAD=1"; \
			fi; \
		fi; \
		python3 -m http.server $(STATIC_HOST_PORT) --bind 127.0.0.1 --directory "$$PFX" >/dev/null 2>&1 & \
		SRV=$$!; \
		node scripts/static-host-check.mjs --wait=30 --url=http://127.0.0.1:$(STATIC_HOST_PORT)/keystroke-kingdom/; \
		RC=$$?; \
		exit $$RC; \
	fi

## test-fast: the quick gate — lint + static + unit + go (no browser)
test-fast: lint test-unit test-go

## test: everything — quick gate + integration + a single-level recorder smoke
test: test-fast test-integration
	@echo "→ recorder smoke: single-level=1 steady against a static server"
	@python3 -m http.server $(SMOKE_PORT) --bind 127.0.0.1 --directory . >/dev/null 2>&1 & \
		SRV=$$!; \
		sleep 1; \
		DEV_URL=$(SMOKE_URL) $(CAFFEINATE) node scripts/record-playthrough.js \
			--single-level=1 --profile=steady --out=/tmp/kk-smoke.mov; \
		RC=$$?; \
		kill $$SRV 2>/dev/null; \
		if [ $$RC -ne 0 ]; then echo "recorder smoke FAILED (exit $$RC)"; exit $$RC; fi; \
		echo "recorder smoke OK"

## screenshots: regenerate all docs/screenshots (needs a running server / DEV_URL)
screenshots:
	$(CAFFEINATE) node docs/screenshots/capture-all.js

## film: re-record the full kid-profile playthrough film
# WARNING: record only from a SETTLED tree (see swarm-playbook §6). Needs a
# running dev server; pass DEV_URL or start `make run` first.
film:
	$(CAFFEINATE) node scripts/record-playthrough.js --profile=kid --out=docs/keystroke_kingdoms.mov

## wordgen-check: curl + pretty-print the two /api/wordgen endpoints (needs `make run`)
wordgen-check:
	@URL=$$(cat .dev-url 2>/dev/null); \
		if [ -z "$$URL" ]; then echo "No .dev-url — run 'make run' first."; exit 1; fi; \
		echo "→ $$URL/api/wordgen/health"; \
		curl -s "$$URL/api/wordgen/health" | jq .; \
		echo "→ $$URL/api/wordgen?level=3&prefetch=1 (warms cache)"; \
		curl -s "$$URL/api/wordgen?level=3&prefetch=1" | jq .; \
		echo "→ $$URL/api/wordgen?level=3 (reads cache — may be empty until model finishes)"; \
		curl -s "$$URL/api/wordgen?level=3" | jq .

## wordgen-static-check: prove a static-hosted page boots with wordgen silent
wordgen-static-check:
	node scripts/wordgen-static-check.mjs

## test-browser-smoke: the browser checks CI runs (.github/workflows/browser-smoke.yml)
# A small subset of the integration suite chosen for stability (real key events, no timing
# thresholds), plus the static-host boot check. The full suite is `make test-integration`.
BROWSER_SMOKE_TESTS := tests/integration/smoke.test.mjs tests/integration/input-contract.test.mjs \
	tests/integration/saved-game-routes.test.mjs tests/integration/name-field-and-prompts.test.mjs
test-browser-smoke: wordgen-static-check
	@echo "→ node --test (browser smoke subset, serial)"
	@node --test --test-concurrency=1 $(BROWSER_SMOKE_TESTS)

## setup: install brew deps and pull the Ollama model ($(OLLAMA_MODEL))
setup:
	brew bundle
	ollama pull $(OLLAMA_MODEL)

## docker-build: build the portable server image (multi-stage, distroless runtime)
docker-build:
	docker build -t keystroke-kingdom .

## docker-run: run the image port-mapped, wired to the HOST machine's Ollama
docker-run:
	docker run --rm -p 127.0.0.1:8080:8080 -e OLLAMA_HOST=host.docker.internal:11434 keystroke-kingdom

## docker-compose-up: game-only profile (PROFILE=game-ollama for the LLM stack)
docker-compose-up:
	docker compose --profile $(or $(PROFILE),game) up --build

.PHONY: help gen build run lint test test-static test-unit test-go test-integration test-fast test-browser-smoke \
	static-host-check \
	screenshots film wordgen-check wordgen-static-check setup \
	docker-build docker-run docker-compose-up
