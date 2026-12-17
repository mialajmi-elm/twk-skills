# WebView compatibility

Tawakkalna hosts the frontend bundle. The partner hosts the backend. Check mobile iOS and Android WebViews, viewport resizing and both orientations. A desktop development server can hide broken asset paths and routing assumptions.

- Inspect the emitted HTML and chunk references at the intended mount path. Check filename case, fonts, CSS URLs, split chunks and any payment return pages. Exercise cold entry, back navigation and resume. If server rewrites are unavailable, use routes compatible with static hosting.
- The technical guide restricts localStorage to getItem and setItem. Check wrappers and libraries for property access, enumeration, clear and removeItem. Keep only non-sensitive preferences there. For an optional preference, use an agreed default value to reset it and tolerate unavailable storage.
- Check third-party code for reliance on popups, downloads, unrestricted browser APIs or remote assets. Defer heavy dependencies. Test any required native feature using its documented helper in the target host.
- For the static resource budget see [release](release.md). Evaluate the actual production output, including lazy chunks.

Verified 2026-12-17 against [Technical](https://devportal.tawakkalna.sa/embedded-services/guides/technical-guides/).
