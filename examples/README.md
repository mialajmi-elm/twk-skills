# Try a realistic task

## Build

“Build a Tawakkalna inquiry screen in plain JavaScript using a synthetic reference. Include a mock for tests.”

Expect one entry page, a replaceable host adapter, no automatic mock login, and separate loading, empty, failed and successful outcomes. Exercise the packaged app with a test profile before relying on host identity.

## Integrate and debug

“TWK.getDeviceInfo works in the utility but theme switching fails after returning to the app. What should I check?”

Compare the service permission, received appearance code, resume event and the existing preference. Test light, dark, absent host and malformed payload without printing device information. The [example adapter](../skills/twk-dev/references/twk-helper/data.md) exercises only the theme.

## Review

“A callback page says paid but the backend still says pending. Can we call sendPaymentData?”

Keep the pending state until trusted confirmation. Verify duplicate handling and send analytics only after success. Check that a logging failure cannot trigger a second charge.

## Prepare

“Inspect this Tawakkalna ZIP. Our confirmed archive budget is 2000000 bytes and the entry must be at the root.”

Use the [release guide](../skills/twk-dev/references/release.md) with the archive metric. Report the measured size and missing files separately from manual device checks.
