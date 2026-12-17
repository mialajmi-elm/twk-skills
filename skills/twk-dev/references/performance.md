# Measure the embedded experience

Compare the same production configuration before and after a change. Measure transfer and decoded sizes separately, cold start to meaningful content, time waiting for host data and time waiting for partner APIs. Include a constrained mobile network and a warm resume.

The business guide gives a three-second page load as an example. Treat it as a comparison target unless the service has a documented acceptance threshold. Distinguish this from the [resource limit](release.md).

- Large startup bundle → inspect initial dependencies, fonts, images and duplicate locale assets. Load non-critical libraries on demand and remeasure total package size.
- Slow first data → trace token generation and API timing separately. Avoid multiple simultaneous token requests or unnecessary profile lookups.
- Slow return → check duplicate listeners, repeated bridge calls and long-lived media objects.

Use [beta logs](twk-helper/performance-monitoring.md) only where supported. Record device, environment, build and measured delta without personal data.

Verified 2026-12-17 against [Technical](https://devportal.tawakkalna.sa/embedded-services/guides/technical-guides/) and [Business](https://devportal.tawakkalna.sa/embedded-services/guides/business-guides/).
