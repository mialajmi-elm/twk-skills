# Contributing

Keep shared behavior in the [entry point](skills/twk-dev/SKILL.md) and implementation detail in a focused reference. All files needed after installation belong under the skill directory. Use original English explanations, synthetic values and framework-independent examples.

## Evidence and maintenance

Before a release or when the helper changes, check the [official portal](https://devportal.tawakkalna.sa/embedded-services/), method detail pages and target helper. Compare namespace, argument order, permission, payload, error states and environment restrictions. Update affected references with a verified date and direct links. Label conflicts and recommendations. Never infer acceptance criteria from an example. Do not include customer code, partner endpoints, accounts, keys, private profiles or copied SDKs.

## Verification

Use Python 3.9+ and a current Node.js. Run tests only from a trusted checkout because they execute the JavaScript examples in the guides.

```sh
python -m unittest discover -s tests -v
npx skills add . --list
```

For the helper tests, run the following from a trusted project with TypeScript 5.x installed, using the absolute path to this checkout. The compiler is resolved from the current directory. The tests create and remove a temporary fixture without writing into the project.

```sh
node --test /path/to/twk-skills/tests/helper-types.mjs
```

Run the skill-creator quick_validate.py validator on skills/twk-dev if available. For each of codex, claude-code, github-copilot and cursor create a fresh temporary project, then run `npx skills add /absolute/path/to/twk-skills -s twk-dev -a AGENT -y`. Compare installed files with source and start a new session in each available client. Keep installation evidence separate from runtime tests.

Try [these tasks](examples/README.md) with and without explicit invocation. Verify that an authentication issue selects only relevant guides, a payment callback does not authorize fulfillment, and an unrelated CSS task does not need this skill. Record unavailable clients and device checks. Test real applications privately and keep evidence outside this checkout.

## Release

Inspect the staged diff for confidential material and verify the distribution contains only the intended skill. Update the changelog, commit and tag the tested revision with an annotated semantic version starting at v0.1.0. Keep local tags and hosted releases separate. Public distribution requires an owner and licensing decision.
