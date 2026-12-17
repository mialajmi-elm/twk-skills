# Beta monitoring

The portal describes TWK.generalLog and TWK.apiLog for beta services. Gate them by the actual environment and feature availability. Catch rejections without interrupting the main operation or recursively logging failures.

[generalLog](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/performance-monitoring/function-details?name=TWK.generalLog%28%29) takes positional event name, type and message. Use the [module constants](../../assets/types/twk-enums.ts) for severity and HTTP methods. A synthetic example is `await TWK.generalLog("SearchReady", LogType.Info, "Results rendered")` inside a guarded beta logging function.

For [apiLog](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/performance-monitoring/function-details?name=TWK.apiLog%28%29), verify positional arguments, method encoding and timestamps against the shipped helper. Construct safe fields from an allowlist. Omit raw headers, query values and payloads. Skip logging if the required fields cannot be supplied safely.

If calls fail, verify beta eligibility and helper version. Test that disabled or rejected logging leaves authentication, checkout and navigation working.

Verified 2026-12-17 against [Monitoring](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/performance-monitoring/).
