package main

// Enforces: INV-303 — the Go server sends the SAME Content-Security-Policy that
// index.html's <meta> carries (one source), plus frame-ancestors 'none', nosniff,
// no-referrer and same-origin opener/resource policy, on EVERY response: the page,
// its assets, the themed 404 page and the /api/* JSON. security.md rules 5-6.

import (
	"net/http"
	"net/http/httptest"
	"os"
	"regexp"
	"strings"
	"testing"
)

func directives(policy string) map[string]string {
	out := map[string]string{}
	for _, part := range strings.Split(policy, ";") {
		f := strings.Fields(part)
		if len(f) == 0 {
			continue
		}
		out[strings.ToLower(f[0])] = strings.Join(f[1:], " ")
	}
	return out
}

func TestSecurityHeadersPolicyComesFromIndexMeta(t *testing.T) {
	b, err := content.ReadFile("index.html")
	if err != nil {
		t.Fatal(err)
	}
	meta := metaCSP(string(b))
	if meta == "" {
		t.Fatal("index.html has no CSP <meta>: the header would fall back to fallbackCSP")
	}
	hdr := directives(headerCSP)
	for name, sources := range directives(meta) {
		got, ok := hdr[name]
		if !ok {
			t.Errorf("header CSP drops the meta directive %s", name)
			continue
		}
		if name == "style-src-elem" {
			if !strings.HasPrefix(got, sources) {
				t.Errorf("style-src-elem = %q, want it to start with the meta's %q", got, sources)
			}
			continue
		}
		if got != sources {
			t.Errorf("%s = %q, want the meta's %q", name, got, sources)
		}
	}
	if hdr["frame-ancestors"] != "'none'" {
		t.Errorf("frame-ancestors = %q, want 'none'", hdr["frame-ancestors"])
	}
	for _, body := range inlineStyleBodies(notFoundPage) {
		if !strings.Contains(hdr["style-src-elem"], styleHash(body)) {
			t.Errorf("the 404 page's <style> hash %s is not allowed", styleHash(body))
		}
	}
}

func TestSecurityHeadersOnEveryResponse(t *testing.T) {
	mux := http.NewServeMux()
	mux.HandleFunc("/api/wordgen/health", func(w http.ResponseWriter, r *http.Request) { writeJSON(w, map[string]bool{"ok": true}) })
	mux.Handle("/", themedNotFound(http.FileServer(http.FS(content))))
	srv := httptest.NewServer(securityHeaders(mux))
	defer srv.Close()

	want := map[string]string{
		"Content-Security-Policy":      headerCSP,
		"X-Content-Type-Options":       "nosniff",
		"Referrer-Policy":              "no-referrer",
		"X-Frame-Options":              "DENY",
		"Cross-Origin-Opener-Policy":   "same-origin",
		"Cross-Origin-Resource-Policy": "same-origin",
	}
	for _, c := range []struct {
		path   string
		status int
	}{
		{"/", 200},
		{"/js/main.js", 200},
		{"/css/base.css", 200},
		{"/no-such-level", 404},
		{"/api/wordgen/health", 200},
		{"/api/unregistered", 404},
	} {
		res, err := http.Get(srv.URL + c.path)
		if err != nil {
			t.Fatal(err)
		}
		res.Body.Close()
		if res.StatusCode != c.status {
			t.Errorf("%s: status %d, want %d", c.path, res.StatusCode, c.status)
		}
		for k, v := range want {
			if got := res.Header.Get(k); got != v {
				t.Errorf("%s: %s = %q, want %q", c.path, k, got, v)
			}
		}
		if res.Header.Get("Permissions-Policy") == "" {
			t.Errorf("%s: no Permissions-Policy", c.path)
		}
	}
}

func TestBuildHeaderCSPSplitsStyleHashesOutOfUnsafeInline(t *testing.T) {
	// A meta without style-src-elem: the hash must not land in style-src, where it
	// would silently switch 'unsafe-inline' off for every style attribute.
	got := directives(buildHeaderCSP("default-src 'self'; style-src 'self' 'unsafe-inline'; frame-ancestors *", []string{"'sha256-x'"}))
	if got["style-src"] != "'self' 'unsafe-inline'" {
		t.Errorf("style-src = %q", got["style-src"])
	}
	if got["style-src-elem"] != "'self' 'sha256-x'" {
		t.Errorf("style-src-elem = %q", got["style-src-elem"])
	}
	if got["frame-ancestors"] != "'none'" {
		t.Errorf("frame-ancestors = %q, a meta value must never loosen it", got["frame-ancestors"])
	}
	if p := buildHeaderCSP("", nil); !strings.Contains(p, "script-src 'self'") || !strings.Contains(p, "frame-ancestors 'none'") {
		t.Errorf("fallback policy is not strict: %q", p)
	}
}

// main() builds its mux inline, so the wiring is checked at the source: the server
// must hand every request through securityHeaders.
func TestMainWiresSecurityHeaders(t *testing.T) {
	src, err := os.ReadFile("main.go")
	if err != nil {
		t.Fatal(err)
	}
	if !regexp.MustCompile(`Handler:\s+securityHeaders\(mux\),`).Match(src) {
		t.Error("main.go's http.Server must use `Handler: securityHeaders(mux)`")
	}
}
