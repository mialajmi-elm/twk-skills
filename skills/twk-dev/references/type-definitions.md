# Verify the installed helper before writing feature code

Locate the script actually shipped by the build. Check HTML, asset rules, helper version and bootstrap order. Inspect the JS as text. Distinguish the base object, V2 and separate native interfaces. Use shipped JavaScript for availability, argument handling and return mechanics. Verify payload fields and permissions in the [portal](https://devportal.tawakkalna.sa/embedded-services/) and the relevant method guide. If the sources disagree, identify the version gap. Never fabricate a method, silently replace the SDK or relax the types to make a call compile.

## Find the active declarations

Search the project and dependencies for Window augmentation, global TWK, helper interfaces, module declarations, generated clients and JSDoc. Check the application tsconfig, includes, type roots and imports. A declaration outside the compilation may only need wiring. Inspect the current wrapper and its callers before changing names or optionality.

- **Absent** — Create a project-local declaration in the existing type layout. Start with [twk.d.ts](../assets/types/twk.d.ts), [responses](../assets/types/twk-responses.ts) and [named constants](../assets/types/twk-enums.ts). Copy the referenced type modules together, preserving their relative imports. The [coverage table](helper-coverage.md) maps the 1.14 surface. Window.TWK is partial so older hosts can omit methods. If you trim declarations, trim corresponding service calls and imports together. Use type-only imports for interfaces. Keep runtime constants in real modules.
- **Present** — Reconcile the relevant declarations in place. Preserve compatible exports and namespace structure. Fix source definitions or generator inputs for generated code. Avoid editing dependency files or introducing a second conflicting Window definition. For an explicit full audit cover all available methods and flag unverified ones.
- **JavaScript project** — Use local .d.ts files for editor support and JSDoc imports on the JavaScript adapter. Preserve the build language. Do not add a TypeScript build solely to consume the skill.

## Model finite sets

Export a module-local const object with `as const` and derive its value union with `typeof Name[keyof typeof Name]`. Use the named type in signatures and the object in comparisons. Use a discriminated union for a code that determines the payload, as in [liveness configuration](../assets/types/supported-technologies.ts). Use native boolean for binary decisions. Keep examples such as document categories, locales, currencies and provider-specific errors open unless the contract provides a complete list. Check case and numeric encodings in the installed script. Write JSDoc on exported types and public methods and test rejected values at compile time.

## Compare signatures

From the trusted target project with TypeScript 5.x installed, run the [read-only audit](../scripts/audit-helper-types.mjs) using the actual absolute skill path. The script resolves TypeScript from the working directory.

```sh
node /path/to/twk-dev/scripts/audit-helper-types.mjs path/to/twkhelper.js path/to/twk.d.ts TWK.getDeviceInfo TWK.V2.generateToken
```

Omit method names for an inventory of all detected methods. An intentionally partial declaration will show uncovered methods. Exit 0 means no selected structural differences, 1 means review findings, 2 means unsupported input or tool failure. Do a manual comparison for dynamic or bundled helpers, indirect globals, complex augmentations or unsupported compiler versions. Do not install dependencies just for this check.

Check parameter order, optionality, overloads, nullability, array elements, numeric mappings and actual call sites manually. The audit compares declared parameter counts and detects common untyped returns and explicit payment array guards. It cannot infer payload schemas or guarantee behavior. In the 1.7 and 1.14 four-argument payment wrappers both callback lists are arrays and the return is synchronous void. Other versions may only expose the [native payment bridge](twk-helper/payments.md).

Model resolved success and failure separately when supported. Verify rejection paths and non-JSON results. Prefer unknown with narrowing for uncertain payloads. Then [expose the requested capability](service-integration.md), run the project's type checker and cover invalid inputs with tests.

## Check the official mock profile

Obtain the public JSON from [Testing Tools](https://devportal.tawakkalna.sa/embedded-services/testing-tools/). Keep the file outside version control. From a trusted project with TypeScript 5.x, check it against the installed skill templates using the [offline profile checker](../scripts/audit-mock-profile.mjs).

```sh
node /path/to/twk-dev/scripts/audit-mock-profile.mjs /path/to/mock_profile.json
```

The checker uses raw method JSDoc `@endpoint` tags to pair mock paths with declarations. It normalizes leading slashes, preserves V2, and type-checks each return value in memory, including nested arrays. It reports missing, duplicate and unmapped paths as well as TypeScript diagnostics. Exit 0 indicates compatibility with the tested samples, 1 means findings and 2 means invalid input or setup. The [audit table](helper-coverage.md#mock-profile-audit) records the tested version and exceptions.

When a response is incomplete in the portal, compare all relevant mock rows against the installed helper's exact endpoint. Add a linked `@source` and normalized `@endpoint` to the raw method, service and affected payload types. Mark inferred fields, preserve documented alternatives and leave uncertain fields open. A single mock cannot establish production nullability, permissions or a closed set of values. Never invent a public method solely because a route exists in a mock.
