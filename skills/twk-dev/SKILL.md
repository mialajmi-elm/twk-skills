---
name: twk-dev
description: Build, integrate, debug, review and package Tawakkalna embedded services (TWK mini apps). Use for the Tawakkalna WebView, twkHelper.js types and service wrappers, TWK permissions, JWT authentication, payments, emulator issues and submission checks. Skip generic web tasks without a Tawakkalna connection.
---

# Tawakkalna Embedded Services Developer

Identify the requested outcome, existing stack, asset pipeline, helper version and target environment. Distinguish ordinary browser, utility with a mock profile, beta and production. Preserve the application's conventions. For a new app, follow the requested framework or start with plain web assets if none is specified.

Read only the matching guide(s) below. Paths are relative to this skill. Follow a cross-link when that dependency affects the task.

| Task | Start here |
| --- | --- |
| Build or port a service | [Service journey and setup](references/getting-started.md) |
| WebView compatibility, assets, storage | [Technical standards](references/technical-standards.md) |
| Sign-in, token failures | [Authentication](references/authentication.md) |
| Backend requests, CORS | [API integration](references/api-integration.md) |
| Layout, language, appearance | [Design](references/design.md) |
| Permissions, sensitive data | [Security](references/security.md) |
| Checkout and return flow | [Payments](references/payments.md) |
| Load time and bundle cost | [Performance](references/performance.md) |
| Reproduction, mock profiles, device checks | [Testing](references/testing.md) |
| Review against platform guidance | [Compliance](references/compliance.md) |
| Submission or resource sizing | [Release](references/release.md) |

Before adding or changing TWK calls, [check or create the helper declarations](references/type-definitions.md) and [reuse or create a typed service](references/service-integration.md). For a type audit or review, report gaps without editing unless fixes were requested. Keep unrelated methods and features out of scope.

For specific bridge calls, open the relevant contract guide directly. Consult the [coverage table](references/helper-coverage.md) for method availability, argument counts, documented permissions and version conflicts.

Use named const objects with derived value types for documented finite sets. Preserve the wire representation and normalize only at the service boundary. Keep booleans as booleans and allow unlisted values for open-ended examples. Document public methods and exported types with JSDoc, including meaningful parameter, permission, failure and version constraints.

- [Device and user data](references/twk-helper/data.md)
- [Permissions, media and navigation](references/twk-helper/interactive-procedures.md)
- [QR, liveness and pickers](references/twk-helper/supported-technologies.md)
- [Beta event and API logs](references/twk-helper/performance-monitoring.md)
- [Documents, cards and calendar](references/twk-helper/products.md)
- [Payment redirects and analytics](references/twk-helper/payments.md)

Verify exact method spelling, namespace, permission and response against the shipped helper and the linked portal detail before changing integration code. For ambiguous payloads, [check the official mock profile](references/type-definitions.md#check-the-official-mock-profile) and distinguish sample evidence from documented behavior. Resolve differences by version and host. Report missing evidence instead of inventing an API. Keep identity verification server-side and never expose tokens or personal payloads in examples or diagnostics.

Make the requested change or deliver findings for a review. Test the affected success and failure paths. State what ran, what still needs a real WebView or partner configuration, and which platform assumptions remain unverified. A preparation request ends at local validation unless publication was requested.
