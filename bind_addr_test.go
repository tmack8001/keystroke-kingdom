package main

import "testing"

// Enforces: .claude/rules/security.md rule 6 — "Every external endpoint gets a
// sane loopback default plus an operator-controlled env override". The server's
// unauthenticated /api/* endpoints must not listen on the LAN unless the operator
// asks (BIND_ADDR), including in container mode (PORT set).

func TestListenAddrDefaultsToLoopback(t *testing.T) {
	cases := []struct{ port, host, want string }{
		{"", "", "127.0.0.1:0"},             // dev: loopback, auto port
		{"8080", "", "127.0.0.1:8080"},      // PORT alone must NOT mean all interfaces
		{"8080", "0.0.0.0", "0.0.0.0:8080"}, // explicit operator choice (the Docker image)
		{"8080", "::1", "[::1]:8080"},
		{"8080", "[::1]", "[::1]:8080"}, // the bracketed form isLoopbackHost accepts must not double up
		{"", "0.0.0.0", "0.0.0.0:0"},
	}
	for _, c := range cases {
		if got := listenAddr(c.port, c.host); got != c.want {
			t.Errorf("listenAddr(%q,%q) = %q, want %q", c.port, c.host, got, c.want)
		}
	}
}

func TestIsLoopbackHost(t *testing.T) {
	for _, h := range []string{"", "localhost", "LOCALHOST", "127.0.0.1", "127.1.2.3", "::1", "[::1]"} {
		if !isLoopbackHost(h) {
			t.Errorf("isLoopbackHost(%q) = false, want true", h)
		}
	}
	for _, h := range []string{"0.0.0.0", "::", "192.168.1.5", "example.com"} {
		if isLoopbackHost(h) {
			t.Errorf("isLoopbackHost(%q) = true, want false", h)
		}
	}
}
