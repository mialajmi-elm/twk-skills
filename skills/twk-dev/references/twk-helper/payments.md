# Two different payment interfaces

The [redirection guide](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/payments/function-details?name=setPaymentConfiguration%28%29) labels the operation setPaymentConfiguration. Its JavaScript sample calls PaymentConfigInterface.paymentConfig with a JSON string and expects no return value. Verify this bridge on the target host before enabling the flow. The JS 1.14 wrapper TWK.setPaymentConfiguration accepts two string arrays followed by the two page names. Prefer that wrapper when available. Use the [payment types](../../assets/types/payments.ts) for direct bridge integration.

```js
function configureReturn(bridge, successUrl, failureUrl) {
  if (typeof bridge?.paymentConfig !== "function") throw new Error("Redirect bridge unavailable")
  bridge.paymentConfig(JSON.stringify({
    callbackSuccessUrlList: [successUrl],
    callbackFailureUrlList: [failureUrl],
    successPageName: "paid.html",
    failurePageName: "failed.html"
  }))
}
```

Use trusted, distinct callback configuration and replace the example filenames with real emitted pages. Check both redirect matches on device. The names do not prove payment status.

[sendPaymentData](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/payments/function-details?name=TWK.sendPaymentData%28%29) records successful payment analytics only. After trusted confirmation, pass the positive numeric paid amount and ISO 4217 currency code, for example `await TWK.sendPaymentData(49.99, "SAR")`. Inspect success and handle rejection separately. Never use this call to charge, verify, refund or retry a payment. See [checkout flow](../payments.md).

Verified 2026-12-17 against [Payments](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/payments/).
