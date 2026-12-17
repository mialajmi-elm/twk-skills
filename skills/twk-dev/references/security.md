# Check access and privacy

For each helper or backend field record purpose, minimum necessary data, portal declaration, device consent if applicable, destination, retention and denial behavior. Remove unjustified requests. The technical guide requires declaration of data and device access in the service's Permissions configuration, justification, encryption in transit and at rest, and auditing of sensitive access.

Show privacy information before access. Treat permission refusal as a supported state. Disable only the action that depends on it when possible. Avoid collecting a complete profile to obtain one display field.

Review production assets for secrets, debugging fixtures and source maps. Trace tokens and personal payloads through storage, exception handling, query strings, analytics and request interceptors. Record audit events with controlled access and minimal identifiers. Exclude tokens, raw documents, images, payment data and full request bodies from developer logs.

Verify [server-side identity](authentication.md) and [transport controls](api-integration.md). Test denied access, an expired session and cross-account resource isolation using synthetic fixtures. Mark backend or portal controls unknown when evidence is unavailable.

Verified 2026-12-17 against [Technical](https://devportal.tawakkalna.sa/embedded-services/guides/technical-guides/) and [Business](https://devportal.tawakkalna.sa/embedded-services/guides/business-guides/).
