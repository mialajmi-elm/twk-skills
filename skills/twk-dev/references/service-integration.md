# Expose the typed bridge through a service

Inspect existing providers, adapters and test doubles. Extend the established integration point. When none exists, create one using the project's framework conventions. Keep raw global access inside the adapter. Reuse its methods from feature code.

The [service template](../assets/twk-service.ts) uses the [type modules](type-definitions.md) alongside a lazy host resolver. Call the base methods directly and V2 through service.V2. Use the full template or extract only the required methods with their imports and shared checks. Preserve existing public methods and migrate only affected callers.

- Angular can provide the service through a factory or inject a host provider via an injection token. A bare function constructor parameter needs explicit provider wiring.
- React, Vue and plain web apps can pass a service instance through their existing composition or dependency mechanism. Resolve the host lazily for server rendering and late script loading.
- Use a separate method for version-specific behavior. Do not silently fall back across incompatible versions. Keep method calls bound to their owner and distinguish synchronous void actions from promise responses.

The service checks method availability and reply envelopes, normalizes device appearance, and validates token, permission and liveness results. Other success payloads rely on declarations. Validate feature-critical fields before use, especially when a schema is undocumented. Use TwkErrorReason for local failures and KnownErrorCode or CalendarErrorCode for known platform values. Unexpected codes can occur. For example, a granted value of false is a valid permission decision. A missing host, rejected promise, unsuccessful envelope or malformed payload needs separate handling. Translate failures to the app's error model without logging raw payloads. Keep token validation on the backend.

Test with a synthetic injected host. Verify the operation succeeds, rejects invalid data, preserves denial and handles an unavailable method. Verify the application compiles with its normal configuration and the new types are actually included. Recheck the affected feature in the host when available. Report remaining runtime or version uncertainties.
