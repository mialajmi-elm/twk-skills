# Reproduce the failure

From Testing Tools, obtain the Developer Test Utility APK, Mock Profile JSON, JS Helper and optionally the demo ZIP. Record versions. Use the utility on a supported Android device or emulator, configure the target profile and service using its current UI, then run the same build as the failing environment. Compare a minimal demo if the bridge never initializes. Never commit a real user profile.

| Environment | Evidence it can provide |
| --- | --- |
| Browser with a synthetic adapter | Rendering, response parsing, loading, retry, denial and cancellation |
| Developer Test Utility | Helper integration and simulated profile behavior |
| Actual Android and iOS host | Native permission sheets, resume, navigation, callback behavior and rendering |
| Partner backend and portal | Service registration, enabled permissions, token validation and deployed API configuration |

For a white screen inspect the first runtime error, entry path and missing chunks. For an undefined TWK check asset case and script order before testing the host. For a resolved call with no data check success, result and method version. For helper denial check service permission separately from device consent. For network-only failures use [API diagnostics](api-integration.md).

Reproduce with the smallest affected route. Exercise offline recovery, both languages and orientations, theme changes, background/resume and double taps as relevant. Report expected versus actual results by environment. Leave unavailable device checks explicitly unverified.

Verified 2026-12-17 against [Tools](https://devportal.tawakkalna.sa/embedded-services/testing-tools/) and [Technical](https://devportal.tawakkalna.sa/embedded-services/guides/technical-guides/).
