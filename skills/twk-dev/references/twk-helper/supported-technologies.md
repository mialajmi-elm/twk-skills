# Scanning, liveness and pickers

For [QR scanning](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/supported-technologies/function-details?name=TWK.scanCode%28%29) enable **Procedures → Scanning Code**. Call TWK.scanCode() without arguments. Check for rejection, unsuccessful response and an absent or empty result.value. A 401 / 1000006 points to the service permission. A poor scan needs a retry with better positioning.

Treat decoded text as untrusted. For an inquiry reference, validate the expected format and submit to the authorized backend. Never navigate to arbitrary scanned URLs. Test malformed values, cancellation and denial.

The category also lists camera, gallery and file liveness checks, passport MRZ scanning and a map picker. Confirm the approved purpose, availability and method-specific contract before using any of them. Do not infer liveness from a successful file selection or log biometric inputs.

Verified 2026-12-17 against [Supported technologies](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/supported-technologies/).
