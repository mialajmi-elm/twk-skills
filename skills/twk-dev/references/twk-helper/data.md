# Device and user data

Use the narrowest method for the task. Check the category's method detail, declared permission, installed helper namespace and sample response together. For example, the portal lists both TWK.getUserFullName and TWK.V2.getUserFullName. Do not assume every method has both versions or that payloads match. Use [authentication](../authentication.md) for identity.

[Device information](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.getDeviceInfo%28%29) uses **Device Information → Device Specifications**. The payload includes app_language and appearance. Normalize only recognized values.

```js
async function hostTheme(twk, fallback) {
  try {
    const reply = await twk.getDeviceInfo()
    if (reply?.success === false) return fallback
    switch (String(reply?.result?.appearance)) {
      case "1": return "light"
      case "2": return "dark"
      default: return fallback
    }
  } catch {
    return fallback
  }
}
```

For optional styling, keep a valid fallback when the helper is missing or access fails. Check portal configuration for 401 / 1000006. Use a separate error state for required data. Never replace denied identity data with test values. Re-read preferences on resume when following the host.

Verified 2026-12-17 against [Data](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/).
