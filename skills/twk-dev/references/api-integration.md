# Trace the request across the WebView boundary

Use HTTPS with trusted certificates and TLS 1.2 or later. Restrict production CORS to trusted origins. The guide identifies 127.0.0.1 for the WebView. Capture the actual Origin including scheme and port on the supported host before configuring an exact allowlist. The loopback origin is distinct from the partner API destination. Never reflect arbitrary origins or allow a production wildcard.

| Observation | Next check |
| --- | --- |
| No outgoing request | Helper loaded, token available, correct environment and API base |
| TLS failure | Certificate chain, hostname, device trust and TLS support |
| OPTIONS fails | Gateway and backend allow the exact origin, method and requested headers. Ensure preflight can complete without a bearer token |
| Actual request returns 401 or 403 | [Token validation](authentication.md), service audience and resource authorization |
| Error visible only as a network failure | Check CORS headers on error responses as well as successful ones |
| Timeout after a write | Query the existing operation by reference before resubmitting |

Test trusted and rejected origins independently of authentication. CORS alone cannot establish identity. Limit diagnostics to route templates, status, timing and non-sensitive correlation IDs. Use a bounded retry for transient safe reads and a clear user recovery state.

Verified 2026-12-17 against [Technical](https://devportal.tawakkalna.sa/embedded-services/guides/technical-guides/).
