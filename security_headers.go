package main

// Browser hardening headers for the Go dev/container server.
//
// The published game runs on GitHub Pages, which cannot send response headers, so
// its Content-Security-Policy ships as a <meta http-equiv> in index.html. That tag
// is the ONE source of the policy: this file reads it out of the embedded
// index.html and sends it as a header, adding what a meta tag cannot carry:
//
//   - frame-ancestors 'none' (ignored in a meta policy): no other site may frame
//     the game (clickjacking), with X-Frame-Options: DENY for older browsers;
//   - the sha256 of the themed 404 page's own <style> block (notFoundPage in
//     main.go), so that page keeps its look under the same policy.
//
// Plus the response headers that have no meta equivalent: nosniff, no referrer,
// same-origin opener/resource isolation, and a Permissions-Policy that turns off
// the device features the game never uses. Cross-Origin-Embedder-Policy is NOT
// set: nothing needs cross-origin isolation, and require-corp only adds a way to
// break a future same-origin asset.
//
// Applied to every response (pages, assets, /api/* JSON, the 404 page) by one
// wrapper around the mux in main(): `Handler: securityHeaders(mux)`.

import (
	"crypto/sha256"
	"encoding/base64"
	"net/http"
	"regexp"
	"strings"
)

// fallbackCSP is used only if index.html's CSP <meta> cannot be read (a test pins
// that it can). Strict for scripts and connections; styles stay permissive so the
// page still renders.
const fallbackCSP = "default-src 'self'; script-src 'self'; connect-src 'self'; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'self'; form-action 'self'"

var (
	cspMetaRe     = regexp.MustCompile(`(?is)<meta\s[^>]*http-equiv\s*=\s*"Content-Security-Policy"[^>]*\scontent\s*=\s*"([^"]*)"`)
	htmlCommentRe = regexp.MustCompile(`(?s)<!--.*?-->`)
	styleBlockRe  = regexp.MustCompile(`(?s)<style>(.*?)</style>`)
)

// metaCSP returns the policy in index.html's CSP <meta>, or "" if absent.
func metaCSP(indexHTML string) string {
	html := htmlCommentRe.ReplaceAllString(indexHTML, "")
	m := cspMetaRe.FindStringSubmatch(html)
	if m == nil {
		return ""
	}
	return strings.TrimSpace(m[1])
}

// styleHash is the CSP source expression for one inline <style> body.
func styleHash(body string) string {
	sum := sha256.Sum256([]byte(body))
	return "'sha256-" + base64.StdEncoding.EncodeToString(sum[:]) + "'"
}

// inlineStyleBodies returns the bodies of every <style>…</style> in a page.
func inlineStyleBodies(page string) []string {
	var out []string
	for _, m := range styleBlockRe.FindAllStringSubmatch(page, -1) {
		out = append(out, m[1])
	}
	return out
}

// buildHeaderCSP turns the meta policy into the header policy: it appends the
// extra style hashes to style-src-elem (creating it from style-src when absent)
// and adds frame-ancestors 'none'.
func buildHeaderCSP(meta string, extraStyleHashes []string) string {
	if meta == "" {
		meta = fallbackCSP
	}
	var dirs []string
	var styleSrc []string
	haveElem := false
	for _, part := range strings.Split(meta, ";") {
		part = strings.TrimSpace(part)
		if part == "" {
			continue
		}
		name := strings.ToLower(strings.Fields(part)[0])
		switch name {
		case "frame-ancestors":
			continue // re-added below, always 'none'
		case "style-src":
			styleSrc = strings.Fields(part)[1:]
		case "style-src-elem":
			haveElem = true
			part = strings.Join(append([]string{part}, extraStyleHashes...), " ")
		}
		dirs = append(dirs, part)
	}
	if !haveElem && len(extraStyleHashes) > 0 {
		// Without style-src-elem the hashes would land in style-src, where a hash
		// switches 'unsafe-inline' OFF for style attributes too. Split instead.
		var elem []string
		for _, s := range styleSrc {
			if !strings.EqualFold(s, "'unsafe-inline'") {
				elem = append(elem, s)
			}
		}
		if len(elem) == 0 {
			elem = []string{"'self'"}
		}
		dirs = append(dirs, "style-src-elem "+strings.Join(append(elem, extraStyleHashes...), " "))
	}
	dirs = append(dirs, "frame-ancestors 'none'")
	return strings.Join(dirs, "; ")
}

// headerCSP is computed once from the embedded index.html and the 404 page.
var headerCSP = func() string {
	b, err := content.ReadFile("index.html")
	meta := ""
	if err == nil {
		meta = metaCSP(string(b))
	}
	var hashes []string
	for _, body := range inlineStyleBodies(notFoundPage) {
		hashes = append(hashes, styleHash(body))
	}
	return buildHeaderCSP(meta, hashes)
}()

// securityHeaders sets the hardening headers on every response before the
// wrapped handler runs (so a handler may still override one deliberately).
func securityHeaders(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		h := w.Header()
		h.Set("Content-Security-Policy", headerCSP)
		h.Set("X-Content-Type-Options", "nosniff")
		h.Set("Referrer-Policy", "no-referrer")
		h.Set("X-Frame-Options", "DENY")
		h.Set("Cross-Origin-Opener-Policy", "same-origin")
		h.Set("Cross-Origin-Resource-Policy", "same-origin")
		h.Set("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=(), usb=(), display-capture=()")
		next.ServeHTTP(w, r)
	})
}
