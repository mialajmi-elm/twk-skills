# Build a complete journey

Identify the outcome before choosing screens. An inquiry might start with a reference, fetch a result and offer a relevant action. A transaction needs submission, status and an eventual output. An informational journey may need no personal data. Map each requested field to its purpose and portal permission. Include privacy information before data access.

1. Inspect the build manifest, entry HTML, network client, routes and environment selection. For a new service, establish an HTML entry, mobile viewport, a single application bootstrap and an HTTPS API boundary. Keep server-only configuration on the partner backend.
2. Obtain the official JS helper from Testing Tools. Copy it as a static asset without changing its filename or case. For a project that emits this layout, load scripts in order.

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
<script defer src="./twkhelper/twkhelper.js"></script>
<script defer src="./app.js"></script>
```

3. Wrap the host in one adapter so tests can inject synthetic responses. Gate protected requests on [authentication](authentication.md). Provide an actionable unavailable state outside the host. Never ship simulated identities.
4. Build one vertical slice including loading, empty, denied and retry states. Check [WebView constraints](technical-standards.md), then [test](testing.md) the built output with a mock profile and on device. Record unresolved service ID, permissions and API configuration separately from code defects.

Verified 2026-12-17 against [Business](https://devportal.tawakkalna.sa/embedded-services/guides/business-guides/) and [Technical](https://devportal.tawakkalna.sa/embedded-services/guides/technical-guides/) and [Tools](https://devportal.tawakkalna.sa/embedded-services/testing-tools/).
