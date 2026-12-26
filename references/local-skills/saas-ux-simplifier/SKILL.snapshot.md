---
name: saas-ux-simplifier
description: Completes a capability-preserving, full-product UX simplification of subscription software, including activation, workspaces, roles, integrations, billing, entitlements, lifecycle states, retention, and multi-user journeys. Use when simplifying a SaaS or B2B product whose experience depends on recurring value, account setup, connected services, permissions, plans, or collaboration.
---

# SaaS UX Simplifier

## Execution contract
One `/saas-ux-simplifier` invocation is authorization to audit, plan, implement, test, and refine the full SaaS product.

Stay in Agent mode. Do not switch to Plan mode merely because the task is broad. Do not require a Build click. If the session is already in Plan mode, switch to Agent mode before continuing.

Use Plan mode only when the user explicitly requests a plan without implementation. Honor any user pause, stop, or narrowing immediately.

Do not ask how broad the pass should be or offer audit-only, core-loop-only, and full-product choices. Automatically:

1. prioritize setup → first useful result → daily or weekly value
2. cover trust-critical accounts, roles, integrations, billing, entitlements, errors, and recovery
3. continue through the remaining routes, pages, forms, and workflows

Ask only when a decision cannot be safely inferred and would change product policy, remove a real feature, alter pricing or entitlements, risk data loss, or create another irreversible consequence.

## Apply UX Simplifier first
This skill is a SaaS-specific companion to `ux-simplifier`.

1. Locate and read `ux-simplifier/SKILL.md` once.
2. Apply its phases, Agent-mode contract, capability-preservation rules, and token discipline.
3. Add only the applicable SaaS checks from this skill.

If `ux-simplifier` is unavailable, continue with its sequence:

1. understand the product
2. audit usability
3. redesign journeys
4. simplify information architecture
5. design onboarding
6. rewrite UX language
7. create a compact working plan
8. implement
9. visually polish
10. perform a fresh-user walkthrough

## Preserve functionality
Simplify the interface without reducing what the product can do.

- preserve every workflow, action, integration, role, permission, setting, billing operation, entitlement, and lifecycle path
- merge or remove pages only when every capability remains available in a clearer destination
- keep advanced functionality discoverable through progressive disclosure
- preserve compatible links or redirects when routes move
- treat actual capability removal as an optional product decision requiring explicit approval

## SaaS goal
Guide users through:

**Understand the promise → set up only what is necessary → reach first value → connect what comes next → repeat the valuable behavior → understand limits and billing without surprises**

Optimize for both time to first value and time to repeatable value.

Do not improve activation or conversion through hidden costs, forced invitations, obscured cancellation, misleading defaults, or other dark patterns.

## Token-efficient SaaS audit
Build on the generic product map. Do not create a second inventory.

Do not launch one subagent per SaaS domain. Do not have multiple workers inspect the same routes or files. Reuse the generic findings and add a compact SaaS supplement.

Detailed domain guidance is in [SAAS_REFERENCE.md](SAAS_REFERENCE.md). Do not read the whole reference by default.

Search its headings, then read each applicable section once:

- always: `Value loop and roles`, `Activation`, `Ongoing value`
- when tenancy exists: `Account and workspace concepts`
- when connections or imports exist: `Integrations and data readiness`
- when multiple users exist: `Roles, permissions, and collaboration`
- when plans or paid access exist: `Plans, limits, and billing`
- when gated usage exists: `Entitlement and limit states`
- when trials, cancellation, deletion, or recovery exist: `Lifecycle journeys`
- when analytics or success criteria are in scope: `Measurement`
- before implementation: `SaaS additions to the working brief`

Skip sections for capabilities the product does not have. Retain only decisions, risks, and implementation requirements—not copied reference text.

## Required SaaS analysis
Using the product map and applicable reference sections, determine:

### Value loop
- buyer, account creator, administrator, daily user, and result consumer where distinct
- first useful result
- repeatable value
- meaningful activation event
- retained behavior

### Account model
- which user-facing account, workspace, organization, team, project, environment, and role concepts are necessary
- which exposed concepts can be renamed, merged, defaulted, or hidden while preserving behavior
- whether context switching is understandable

### Setup and readiness
- prerequisites to first value
- what can be defaulted, automated, demonstrated, deferred, delegated, or removed from setup
- whether integrations distinguish authentication, syncing, readiness, staleness, and failure

### Collaboration and permissions
- whether roles explain outcomes rather than permission internals
- invitation, acceptance, expired-link, removal, transfer, and last-administrator states
- blocked-action explanations and recovery

### Billing and entitlements
- plan, usage, limits, charges, upgrade, downgrade, cancellation, and access consequences
- available, approaching-limit, limit-reached, grace, payment-problem, downgraded, and restored states where applicable
- whether billing-provider implementation details leak into the UI

### Lifecycle
- applicable trial, payment recovery, cancellation, reactivation, export, deletion, dormant-return, and reconnection journeys
- timing, consequences, reversibility, retained data, and next actions

## Working brief
Add only applicable SaaS decisions to the generic compact brief:

- value loop and activation
- role-specific journeys
- account-model simplifications
- setup dependencies
- integration readiness
- billing and entitlement states
- lifecycle risks
- capability-preservation mapping

Do not produce a second standalone audit. Do not stop after the brief; continue directly into implementation unless user approval is required for an irreversible decision.

## Full-product completion gate
Prioritization controls implementation order, not final scope. Finishing the core loop does not complete this skill.

Maintain one route-and-workflow ledger from the shared product map. Group truly repetitive surfaces, but account for every user-facing route, page, form, modal, major component state, and workflow with exactly one disposition:

- `changed and verified`
- `reviewed — no change needed`
- `blocked — reason and remaining work`
- `approval required — irreversible product decision`

Before reporting completion:

1. Finish setup → first value → repeat value first.
2. Finish all safely inferable trust-critical improvements across accounts, roles, invitations, integrations, billing, entitlements, lifecycle, errors, and recovery.
3. Continue through every remaining ledger item; do not stop because the highest-priority slice passes.
4. Apply every dependent skill at its required phase. Reading a dependency without applying its workflow does not count.
5. Consume every delegated audit or review result before finalizing the working brief or implementation. Do not send the final response while a scoped subagent is still running or before incorporating its findings.
6. Revisit the ledger after implementation and identify any newly exposed states or routes.
7. Verify each changed surface and every top-level journey. For repeated pages sharing one implementation, verify the shared behavior plus at least one representative per meaningful variant, role, plan, and lifecycle state.
8. Perform the fresh-user walkthrough across public entry, account creation, first workspace, activation, daily/weekly value, collaboration, billing/limits, integration failure/recovery, and applicable cancellation/export/deletion paths.
9. Run appropriate type, lint, unit, integration, and browser checks. Fix discovered regressions before completion.
10. In the final response, state ledger coverage and list any unresolved blockers. Never call the pass complete when only prioritized or representative surfaces were implemented.

The pass may end incomplete only when the user pauses or narrows it, an irreversible decision needs approval, or a definitive external blocker prevents further work. Continue all independent ledger items despite one blocked item.

## Critical rules
1. Stay in Agent mode unless the user explicitly asks for plan-only work.
2. First value matters more than setup completion.
3. Repeatable value matters more than feature discovery.
4. Preserve every existing product capability by default.
5. Do not require invitations before they create real value.
6. Do not expose billing-provider or entitlement implementation details.
7. Explain limits before users hit them.
8. Make charges and consequences explicit.
9. Keep cancellation understandable and accessible.
10. Distinguish cancellation, workspace deletion, and account deletion.
11. Explain blocked actions in terms of role, plan, or readiness.
12. Do not show empty dashboards without a useful next action.
13. Do not call an integration ready until required data is usable.
14. Hide multi-workspace complexity until it exists.
15. Preserve trust over short-term conversion.
16. Remove or hide backend terminology while preserving behavior.
17. Read each relevant skill or reference section at most once per run.
18. Reuse one product map; do not repeat exploration by phase.
19. Prioritization is sequencing, not permission to omit the rest of the product.
20. Do not finalize before all delegated findings are received and incorporated.
21. Do not claim full completion without a closed route-and-workflow ledger.
