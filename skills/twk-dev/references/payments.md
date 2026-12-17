# Checkout and return flow

Separate the provider contract, WebView redirection and TWK analytics. Confirm the gateway, supported handoff, test environment and approved callback destinations. Follow the [bridge contract](twk-helper/payments.md) for Tawakkalna-specific calls.

Recommended flow for a partner-managed checkout

1. Create the transaction on the backend with a stable reference. Bind the intended amount, currency and authenticated user there. Disable duplicate submissions.
2. Register supported return routes before leaving the app. Preserve only the minimum opaque correlation information. Avoid sensitive URL parameters.
3. On either callback, a deep link, resume or reload, retrieve authoritative status from the backend. Treat unknown or delayed status as pending. A success URL alone cannot justify fulfillment.
4. Apply completion once per verified transaction. Report successful analytics independently. An analytics failure must never turn into another charge.

Exercise approved, declined, cancelled and pending outcomes using sandbox fixtures. Include duplicate callbacks, expired sessions, an offline return, missing pages and a rejected analytics promise. Check that reported amounts come from the verified transaction.

Verified 2026-12-17 against [Payments](https://devportal.tawakkalna.sa/embedded-services/twk-helper-library/payments/) and [Technical](https://devportal.tawakkalna.sa/embedded-services/guides/technical-guides/).
