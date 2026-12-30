---
name: ux-simplifier
description: Use only when the user specifically asks for ux-simplifier or a full-product UX simplification. Completes it by improving user journeys, navigation, page composition, onboarding, forms, actions, terminology and visual hierarchy. Never start it automatically.
---

# UX Simplifier

## Execution contract
One `/ux-simplifier` invocation is authorization to audit, plan, implement, test, and refine the full product experience.

Stay in Agent mode. Do not switch to Plan mode merely because the task is broad. Phase 7 is the plan; keep it as a compact working checkpoint and continue directly into implementation without waiting for a Build click.

If the session is already in Plan mode, switch to Agent mode before continuing. Use Plan mode only when the user explicitly requests a plan without implementation.

Honor any user pause, stop, correction, or narrowing immediately.

## Default scope
When the user does not provide a narrower scope, simplify the full product.

Do not ask how broad the pass should be or offer audit-only, core-loop-only, and full-product choices. Automatically:

1. prioritize setup → first useful result → repeat use
2. include trust-critical account, permission, billing, error, and recovery states
3. continue through the remaining routes, pages, forms, and workflows

Ask only when a decision cannot be safely inferred and would change product policy, remove a real capability, cause data loss, alter pricing, or create another irreversible consequence.

## Goal
Design the shortest clear path from the user's starting point to their desired outcome.

The user should understand:

1. what the product does
2. what they can accomplish
3. where to start
4. what to do next
5. why each page and form exists
6. what each action does
7. what happens afterward
8. how to reach the main value moment

Treat the current UI as an implementation, not the product specification.

Reduce unnecessary decisions, concepts, detours, fields, and competing actions. Fewer pages or visible options is not inherently better: retain visible choices that help recognition, comparison, and recovery. Use progressive disclosure, sensible defaults, contextual explanation, and concrete outcome-oriented language where they improve the task.

Never add complexity merely to make the product appear sophisticated.

## Preserve capabilities
Simplification means making functionality easier to find, understand, and use. It does not mean reducing what the product can do.

Preserve all existing user capabilities by default, including advanced workflows, settings, permissions, integrations, billing behavior, and recovery paths.

You may remove, merge, hide, or redirect UI only when the same capability remains available clearly elsewhere or the element is genuinely redundant:

- merged pages retain every action
- advanced options remain discoverable when relevant
- reduced form fields are inferred, defaulted, automated, or deferred without eliminating necessary control
- moved routes retain appropriate redirects or compatible entry points
- duplicate controls leave one clear way to perform the action

`DELETE` means delete a redundant destination or presentation, not the underlying capability.

Never remove a real feature or change business behavior without explicit user approval. Present potential capability removal separately as an optional product decision and continue with a capability-preserving simplification.

## Page design

Read [PAGE_COMPOSITION.md](PAGE_COMPOSITION.md) once before assessing or designing pages. Use it to plan the reading order and layout from the user's task, compose every region and critique the result. Apply it even when the user has supplied no examples of what is wrong. An approved template establishes a starting point. Inspect how the actual content fits it.

## Evidence and task outcomes
Separate finding the destination from understanding the page, completing its task, and recognizing the result. A cleaner sidebar or fewer clicks does not establish usability improvement.

Use a shared route-and-workflow ledger with page families, primary tasks, roles, prerequisites, and meaningful states. Convert repeated user corrections from relevant chats and commits into acceptance criteria for every affected page family. In a full-product pass, read each distinct page's rendered content and meaningful peer views; a route smoke test or shared-header check cannot close its page-design review. Preserve working patterns before proposing replacements. Distinguish source-review hypotheses, browser observations, participant findings, and measured outcomes; never invent user failures, whole-product scores, or improvement percentages.

For navigation, page design, and behavioral verification, consult the applicable sections of [NAVIGATION_AND_PAGE_USABILITY.md](NAVIGATION_AND_PAGE_USABILITY.md) during Phases 2–4, 8, and 10. It covers search and wayfinding, page hierarchy, forms, action feedback, reports, collections, continuity, and research limits. Read only the sections needed for the current task. Phase 11 applies the composition guide through [GATE.md](GATE.md) and [CHECKLIST.md](CHECKLIST.md).

## System-first simplification
When feedback repeats across pages or a broad cleanup is requested, fix the owning pattern instead of accumulating screenshot-specific patches. Read [SYSTEMIC_UX.md](SYSTEMIC_UX.md) during diagnosis and implementation. It covers shell/navigation contracts, complete page families, migration, chart and map clarity, stable interaction states, CSS ownership, and honest verification.

- Use relevant recent changes and feedback when available; group recurring defects by shared cause.
- Reuse the product map and existing design guidance. Associate each defect with a journey, navigation model, shell, family, component, or genuine domain exception.
- Establish representative designs, implement the shared correction, and migrate all in-scope consumers. A component library or new theme cannot resolve an unclear product structure.
- Keep one canonical destination/label model and one owner for shared context. Preserve deep links, capabilities, permissions, and workflow protections.
- Verify the shared change across meaningful consumers and states. Distinguish implemented, browser verified, and participant validated; never substitute source-string tests or synthetic checks for user evidence.

## Token and context discipline
Minimize repeated context without skipping work:

- create one shared product map and reuse it across all phases
- search broadly first, then read focused files and sections
- do not reread unchanged files or repeat route, form, and copy inventories
- do not launch a separate subagent for every phase
- if delegation helps, partition non-overlapping scopes and request compact structured findings
- never have multiple workers inspect the same files
- do not paste skill text, raw searches, full files, or long audit prose into chat
- group repeated findings and identical instances while retaining distinct page judgments
- maintain one compact working brief containing journeys, major friction, page decisions, capability mapping, and implementation order
- implement coherent slices and run focused checks before broad verification
- report decisions and outcomes, not an exploration transcript

Spend tokens resolving uncertainty and implementing improvements, not repeatedly describing the product.

## Checklist and gate
For a requested visual redesign or full-page design improvement, apply the installed Impeccable design guidance to each in-scope page during design and implementation. Include the [UI gate’s state inventory](GATE.md#state-inventory) in the route ledger before design. Reuse it and the screenshots for verification. Keep workflow-only simplification and ordinary checks focused on the local references below.

Do not load `evaluate`, `journey`, `information-architecture-navigation`, `onboarding-design`, `ux-writing`, or `ux-page-review` as additional checks.

Use these local files instead:

- [CHECKLIST.md](CHECKLIST.md) for the page and shared-pattern rules
- [GATE.md](GATE.md) for the pass/fail browser check

Read [CHECKLIST.md](CHECKLIST.md) during the audit and reuse it later. Read [GATE.md](GATE.md) when running the UI gate. Do not open the saved catalogs on ordinary work. Use the catalogs only when maintaining the live references. Snapshot files under `references/` are not live skills.

This skill remains the full-product reorganization job. Ordinary UI edits use the gate, not this skill.

## Required process
Run all phases in order. Do not jump to visual redesign.

Detailed instructions are in [UX_PHASES.md](UX_PHASES.md). Do not read the whole reference up front. Search its headings and read one phase immediately before executing it.

1. **Understand the product** — build the shared map; do not edit yet.
2. **Usability audit** — apply the checklist and the phase questions; classify friction.
3. **Redesign journeys** — use the phase questions; optimize the primary outcomes.
4. **Simplify information architecture** — decide keep, merge, move, hide, or delete presentation.
5. **Design onboarding** — optimize time to first value.
6. **Rewrite UX language** — make purpose, actions, and consequences explicit.
7. **Create the working plan** — compact decisions and capability mapping; do not stop unless approval is genuinely required.
8. **Implement** — make the prioritized changes while preserving functionality.
9. **Refine the rendered design** — compare the result with the intended composition and the live design system. Rework weak structure where needed.
10. **Fresh-user walkthrough** — reuse the checklist; fix remaining friction.
11. **UI gate** — run [GATE.md](GATE.md) on the pages and shared patterns this pass changed or kept. A changed or kept page is not done until that gate passes.

## Full-product completion gate
Prioritization controls implementation order, not final scope. Completing the core journey does not complete this skill.

Maintain one route-and-workflow ledger from the shared product map. Group truly repetitive surfaces, but account for every user-facing route, page, form, modal, major state, and workflow with exactly one disposition:

- `changed and verified`
- `reviewed — no change needed`
- `blocked — reason and remaining work`
- `approval required — irreversible product decision`

Before reporting completion:

1. Complete the primary setup → first value → repeat value journeys first.
2. Continue through every remaining ledger item; do not stop because the prioritized slice passes.
3. Apply the checklist at each required phase. Reading the checklist without applying it does not count.
4. Consume every delegated audit or review result before finalizing the working brief or implementation. Do not send the final response while scoped subagents are still running or before incorporating their findings.
5. Revisit the ledger after implementation for newly exposed routes, states, permissions, and recovery paths.
6. Verify every changed surface and top-level journey. Sample repeated instances for shared behavior only. Inspect the entire rendered content of each distinct page requested, including its meaningful secondary views.
7. Perform the fresh-user walkthrough across public entry, account creation, onboarding, first value, repeat use, settings, permissions, errors, empty states, and recovery.
8. Run the UI gate as part of this requested pass, including kept pages in the requested scope. Do not wait for a human review or sign-off.
9. Run appropriate type, lint, unit, integration, and browser checks; fix regressions before completion. Verify finding, comprehension, task completion, and recovery separately. A missing participant study does not block completion.
10. In the final response, state ledger coverage and unresolved blockers. Never call the pass complete when only prioritized or representative surfaces were implemented.

The pass may end incomplete only when the user pauses or narrows it, an irreversible decision needs approval, or a definitive external blocker prevents further work. Continue all independent ledger items despite one blocked item.

## Critical rules
1. Stay in Agent mode unless the user explicitly asks for plan-only work.
2. UX structure comes before visual design.
3. User goals come before existing routes.
4. Remove interface complexity before adding UI.
5. Preserve every existing product capability by default.
6. Make the primary task obvious; read-only pages need a clear decision or useful drill-down, not an invented primary button.
7. Use progressive disclosure for advanced features.
8. Prefer defaults and automation to unnecessary questions.
9. Do not expose implementation concepts unnecessarily.
10. Buttons describe outcomes.
11. Forms make their purpose and scope clear through labels, grouping and concise help where needed.
12. Empty states tell users what to do.
13. Every workflow has an obvious completion state.
14. Every successful action makes the next step clear.
15. Do not turn onboarding into a slideshow.
16. Do not solve structural problems with tooltips.
17. Do not compensate for unclear structure with more menus; add search or contextual links only when they solve a demonstrated finding or return task.
18. Do not preserve pages merely because they exist.
19. Do not visually polish a fundamentally confusing workflow.
20. Optimize for successful task completion, not feature visibility.
21. Read each relevant file, skill, and reference section at most once unless it changes.
22. When uncertain ask: "What is the smallest amount the user needs to understand right now?"
23. Prioritization is sequencing, not permission to omit the rest of the product.
24. Do not finalize before all delegated findings are received and incorporated.
25. Do not claim full completion without a closed route-and-workflow ledger.

## After the pass
Use [GATE.md](GATE.md) later only when the user asks for a review or recheck, including shared consumers where relevant. Do not send that work to `ux-page-review`. Repeated failures across unrelated families, duplicate product concepts, or competing shell/navigation systems warrant another systemic pass; do not keep patching each page or restart a whole-product audit for a bounded component fix.

Do not add pages or navigation that exist only to orient (hub pages that only list sub-pages, duplicate summaries, banners repeated on every page) unless a demonstrated task needs them.

## Desired outcome
The product should guide the user without feeling restrictive.

A first-time user should progress toward value without documentation:

**See what matters → understand the next action → do it → see the result → know what comes next.**
