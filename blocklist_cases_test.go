package main

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"os"
	"testing"
)

// Enforces: security.md rule 7 — every generated surface (wordgen words, chat replies,
// coda stories) applies ONE rule, and the Go and JS halves agree on the shared cases.
func TestSharedBlocklistCases(t *testing.T) {
	raw, err := os.ReadFile("tests/fixtures/blocklist-cases.json")
	if err != nil {
		t.Fatal(err)
	}
	var cases struct {
		Blocked, Allowed         []string
		BlockedText, AllowedText []string
	}
	if err := json.Unmarshal(raw, &cases); err != nil {
		t.Fatal(err)
	}
	if len(cases.Blocked) == 0 || len(cases.Allowed) == 0 || len(cases.BlockedText) == 0 || len(cases.AllowedText) == 0 {
		t.Fatal("empty fixture")
	}
	// Enforces: INV-190 — generated text is rejected however a blocked word, a web,
	// email or phone address, or an ask for private details is spelled.
	for _, s := range cases.BlockedText {
		if !isBlocked(s) {
			t.Errorf("wordgen lets %q through", s)
		}
		if chatOutputOK(s) {
			t.Errorf("chat/story lets %q through", s)
		}
	}
	// Enforces: INV-191 — ordinary text, numbers, dates and markup still pass.
	for _, s := range cases.AllowedText {
		if isBlocked(s) {
			t.Errorf("wordgen blocks ordinary text %q", s)
		}
		if !chatOutputOK(s) {
			t.Errorf("chat/story blocks ordinary text %q", s)
		}
	}
	for _, w := range cases.Blocked {
		if !isBlocked(w) {
			t.Errorf("wordgen lets %q through", w)
		}
		if chatOutputOK("You are " + w + ", friend!") {
			t.Errorf("chat/story lets %q through", w)
		}
	}
	for _, w := range cases.Allowed {
		if isBlocked(w) {
			t.Errorf("wordgen blocks ordinary word %q", w)
		}
		if !chatOutputOK("I like the " + w + " today.") {
			t.Errorf("chat/story blocks ordinary word %q", w)
		}
	}
}

// Enforces: security.md rule 8 — only the game's own page, on a name that cannot be
// DNS-rebound, may reach the local model.
func TestLocalOnlyGuard(t *testing.T) {
	h := localOnly(func(w http.ResponseWriter, _ *http.Request) { w.WriteHeader(http.StatusOK) })
	for _, c := range []struct {
		host, site string
		want       int
	}{
		{"localhost:8080", "same-origin", 200},
		{"127.0.0.1:8080", "none", 200},
		{"[::1]:8080", "", 200},
		{"192.168.1.20:8080", "same-origin", 200},
		{"familymac.local:8080", "", 200},
		{"evil.example", "same-origin", 403},
		{"localhost:8080", "cross-site", 403},
		{"localhost:8080", "same-site", 403},
	} {
		req := httptest.NewRequest("GET", "/api/keyboard-story", nil)
		req.Host = c.host
		if c.site != "" {
			req.Header.Set("Sec-Fetch-Site", c.site)
		}
		rec := httptest.NewRecorder()
		h(rec, req)
		if rec.Code != c.want {
			t.Errorf("host %q site %q: got %d, want %d", c.host, c.site, rec.Code, c.want)
		}
	}
}
