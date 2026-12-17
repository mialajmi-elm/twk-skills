# Design for the host

Use the portal's design sections for branding, accessibility, content, spacing, icons, typography, navigation, installation, loading and empty states. Check the relevant detail before quoting metrics or prescribing a font. The business guide recommends a service-specific mark, both languages and light and dark modes.

- Read [host preferences](twk-helper/data.md) where authorized. Set document language and direction together. Use logical CSS properties and isolate mixed-direction references with bdi. Mirror directional controls while preserving meaningful symbols and numeric identifiers.
- Check navigation against host chrome, safe areas, keyboard overlap, rotation and text enlargement. Preserve the user's place after returning from another screen.
- Use semantic controls, visible focus, accessible names and status announcements. Verify contrast for both themes, including dialogs, loading and error states. Test the actual payment surface separately.
- Distinguish no results from failed retrieval. Offer a relevant action, avoid repeated announcements and keep entered values after recoverable failures.

Exercise Arabic RTL and English LTR with long strings on small screens, then switch appearance during background/resume. Record any states tested only in browser simulation.

Verified 2026-12-17 against [Design](https://devportal.tawakkalna.sa/embedded-services/guides/design-guides/) and [Business](https://devportal.tawakkalna.sa/embedded-services/guides/business-guides/).
