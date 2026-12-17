# Authenticate through the host

The service uses Tawakkalna identity. Do not introduce an additional login or registration page. Enable **Other → Generate Access Token** for the registered service. The [generateToken detail](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/function-details?name=TWK.generateToken%28%29) describes a zero-argument call. The sample reads the token inside result.

```js
async function getSessionToken(twk) {
  if (typeof twk?.generateToken !== "function") throw new Error("Host unavailable")
  const response = await twk.generateToken()
  const token = response?.result?.token
  if (response?.success === false || typeof token !== "string" || !token.trim()) {
    throw new Error("Token unavailable")
  }
  return token
}
```

Pass window.TWK at the browser boundary. Handle rejection and unsuccessful responses before protected API calls. Hold the token in memory and send it only to the configured trusted backend using the agreed transport. Confirm the API's actual header contract. Do not infer a header from the portal's TWK-ES-Token label.

**Backend checks.** Use the registered verification material and expected algorithm. Verify signature, expiration, issuer (TWK) and audience (the embedded service ID) before granting access. Derive identity from verified claims and authorize the requested resource. Reject missing, malformed, expired, incorrectly signed or mismatched tokens. Never assume a fixed session lifetime.

**Diagnosis.** A helper 401 with code 1000006 points to portal permission. Check service registration and environment next. A backend 401 after issuance calls for comparing server validation settings with that environment. Do not print the JWT. Coalesce concurrent refreshes and bound retries. Avoid replaying writes on uncertain outcomes.

Verified 2026-12-17 against [Technical](https://devportal.tawakkalna.sa/embedded-services/guides/technical-guides/) and [Data](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/data/).
