# SaaS UX Simplifier

`saas-ux-simplifier` is an optional companion to `ux-simplifier` for subscription and multi-user software.

It adds focused guidance for:

- activation and time to first value
- repeatable value and retention
- accounts, workspaces, organizations, and teams
- buyer, administrator, and daily-user journeys
- roles, permissions, and invitations
- integrations, imports, synchronization, and data readiness
- plans, usage limits, billing, and entitlements
- trials, upgrades, downgrades, cancellation, and reactivation
- account, workspace, and data lifecycle states

It deliberately does not replace the generic skill. It reads and applies `ux-simplifier` first so SaaS mechanics do not overshadow basic usability.

## When to use it in the SDLC

### Discovery
Define the buyer, administrator, user, first-value event, repeatable-value loop, and recurring behavior that supports retention.

### Product and UX architecture
Use it before implementation to simplify tenancy concepts, setup dependencies, permissions, integrations, navigation, and activation.

### Implementation
Apply it while building onboarding, connection states, collaboration, usage limits, plan gates, and lifecycle flows.

### Pre-release
Walk through trials, payments, permissions, sync failures, blocked actions, cancellation, deletion, and recovery states.

### Post-launch
Use evidence from activation funnels, retention, integration failures, support requests, billing confusion, and usability research to remove friction.

The highest-leverage point is before routes, account models, billing gates, and onboarding flows become expensive to change.

## When to use the generic skill instead

Use only `ux-simplifier` when subscription, account, collaboration, and recurring-value mechanics do not materially shape the experience.

Do not use this companion merely because an application runs in a browser.

## Install

Install both skills globally for Cursor:

```bash
npx skills add https://github.com/OWNER/REPOSITORY --skill ux-simplifier -g -a cursor -y
npx skills add https://github.com/OWNER/REPOSITORY --skill saas-ux-simplifier -g -a cursor -y
```

Verify:

```bash
npx skills list -g
```

## License

MIT. See [LICENSE](LICENSE).
