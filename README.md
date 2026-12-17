# TWK Skills

An independent toolkit for developers building embedded services inside Tawakkalna. The first skill, [twk-dev](skills/twk-dev/SKILL.md), covers new builds, integration, debugging, review and submission preparation across web frameworks. The guides are in English and cover Arabic and English application behavior.

## Typed integrations

Ask "Add camera permission handling to my Tawakkalna app" or "Audit my TWK declarations against the installed helper." For implementation tasks, twk-dev checks for active declarations and a service, then creates or corrects the affected contracts. Review requests produce findings only.

The [type guide](skills/twk-dev/references/type-definitions.md) includes a read-only audit for projects with TypeScript 5.x. The [service guide](skills/twk-dev/references/service-integration.md) covers adaptation and testing. The [coverage table](skills/twk-dev/references/helper-coverage.md) maps 74 portal entries and seven additional methods to the 81 JavaScript 1.14 bindings. The TypeScript service supports hosts exposing a subset. Named values and JSDoc are included. Check the methods and payloads for your actual host.

See the [35-endpoint mock audit](skills/twk-dev/references/helper-coverage.md#mock-profile-audit) and [offline profile check](skills/twk-dev/references/type-definitions.md#check-the-official-mock-profile). JSDoc links sample-backed fields to their source. Keep mock profiles out of production builds.

## Install

Use a current Node.js installation with npx and Git. Run from the project that should receive the skill. Choose one source. Replace OWNER, HOST and GROUP with the actual repository details after hosting. No public repository is assumed.

```sh
# Local sibling checkout
npx skills add ../twk-skills --list
npx skills add ../twk-skills --skill twk-dev

# GitHub, public or private
npx skills add OWNER/twk-skills --skill twk-dev

# Private Git server using your configured SSH credentials
npx skills add ssh://git@HOST/GROUP/twk-skills.git --skill twk-dev

# Pin a published GitHub release
npx skills add OWNER/twk-skills@v0.1.0 --skill twk-dev
```

Interactive sessions can prompt for agents. Automated sessions may detect the current agent. For an explicit project install, use the first command below. The second makes it available across projects for your user.

```sh
npx skills add ../twk-skills -s twk-dev -a codex claude-code github-copilot cursor
npx skills add OWNER/twk-skills -s twk-dev -a codex claude-code github-copilot cursor -g
```

The [CLI](https://github.com/vercel-labs/skills/blob/main/docs/commands.md) handles [agent locations](https://github.com/vercel-labs/skills/blob/main/docs/agents.md). No project-specific generator is required. Start a fresh agent session after installation.

## Try it

In Codex, try `$twk-dev diagnose why TWK.generateToken fails only in beta`. In Claude Code, try `/twk-dev review our embedded service before submission`. In Cursor or Copilot, describe the Tawakkalna task or select the skill using the client's skill controls. See [worked scenarios](examples/README.md).

## Maintenance

```sh
npx skills list
npx skills check
npx skills update twk-dev
npx skills remove twk-dev
```

Omitting the skill name can update other installed skills. To change just this pinned version, repeat the versioned add command with the desired tag. For a global installation use `npx skills list -g` and `npx skills remove twk-dev -g`. For local copies refresh from the checkout with the original add command.

See [contributing](CONTRIBUTING.md) and [release history](CHANGELOG.md). The names `twk-review`, `twk-release` and `twk-migrate` are reserved for possible future workflows. Only twk-dev ships today.
