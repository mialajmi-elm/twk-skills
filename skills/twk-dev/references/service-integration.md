# Expose the typed bridge through a service

Inspect existing providers, adapters and test doubles. Extend the established integration point. When none exists, create one using the project's framework conventions. Keep raw global access inside the adapter. Reuse its methods from feature code.

The [service template](../assets/twk-service.ts) demonstrates token, device and camera permission calls. Adapt it with the [types](type-definitions.md) and keep only verified operations, including in the Capabilities selection. Preserve existing public methods and migrate only affected callers.

- Angular can provide the service through a factory or inject a host provider via an injection token. A bare function constructor parameter needs explicit provider wiring.
- React, Vue and plain web apps can pass a service instance through their existing composition or dependency mechanism. Resolve the host lazily for server rendering and late script loading.
- Use a separate method for version-specific behavior. Do not silently fall back across incompatible versions. Keep method calls bound to their owner and distinguish synchronous void actions from promise responses.

Return the useful validated result at the service boundary. For example, a granted value of false is a valid permission decision. A missing host, rejected promise, unsuccessful envelope or malformed payload needs separate handling. Translate failures to the app's error model without logging raw payloads. Keep token validation on the backend.

Test with a synthetic injected host. Verify the operation succeeds, rejects invalid data, preserves denial and handles an unavailable method. Verify the application compiles with its normal configuration and the new types are actually included. Recheck the affected feature in the host when available. Report remaining runtime or version uncertainties.
