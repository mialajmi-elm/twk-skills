# Interactive procedures

Separate portal authorization for a feature from user/device permission. Request access in context after a user action. Prevent duplicate starts while the native UI is open and restore focus when it returns.

For [camera access](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/interactive-procedures/function-details?name=TWK.askCameraPermission%28%29), call TWK.askCameraPermission() and inspect result.granted. A resolved promise alone does not grant access. If false, explain how to enable camera access in settings and allow cancellation. Call TWK.getCameraPhoto only after checking the installed capture signature and permission.

Choose single versus multiple gallery selection deliberately. Distinguish file handles from Base64 content before reading, check type and size, and avoid storing media after use. Handle user cancellation separately from a host error when the contract allows.

For TWK.openUrl, first resolve the [telephone and mail code conflict](../helper-coverage.md) on the target host. For TWK.openUrl, TWK.openService or TWK.openScreen, verify allowed destinations, supported arguments and return behavior. Never forward a token in a URL. Test denial, cancellation, repeated taps and return after suspension.

Verified 2026-12-17 against [Interactive procedures](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/interactive-procedures/).
