# Review with evidence

Set the scope to the requested feature or release. Identify the commit or artifact, service environment and available evidence. Read only the applicable references.

| Area | Evidence |
| --- | --- |
| Service journey | Complete outcome, privacy notice, no separate signup, [design states](design.md) |
| Access | [JWT checks](authentication.md), [permission inventory](security.md), [HTTPS and CORS](api-integration.md) |
| WebView | [Storage and assets](technical-standards.md), [device results](testing.md) |
| Payment if present | [Verified status and duplicate handling](payments.md) |
| Submission | [Measured artifact and configured limits](release.md) |

Lead with actionable findings ordered by impact. For each, include file and line or reproducible observation, source link, classification (documented requirement, recommendation or local convention), user impact, fix and retest. Track pass, fail, unverified and not applicable separately. Escalate demonstrated credential exposure or unauthorized access ahead of presentation improvements.

Example: a production wildcard CORS header observed on the partner API conflicts with the technical guide. Recommend an exact trusted allowlist and a denied-origin test. If only the frontend is available, mark server CORS unverified. Do not infer failure from missing backend code.

Finish with open portal or device checks and a scoped readiness assessment. Only the platform can grant approval.

Verified 2026-12-17 against [Technical](https://devportal.tawakkalna.sa/embedded-services/guides/technical-guides/) and [Business](https://devportal.tawakkalna.sa/embedded-services/guides/business-guides/) and [Design](https://devportal.tawakkalna.sa/embedded-services/guides/design-guides/).
