# UX Simplifier

`ux-simplifier` is a global Agent Skill by `ari99` for turning confusing digital products into clear, goal-oriented experiences.

It focuses first on product structure and task completion:

- user journeys
- information architecture and navigation
- onboarding and next-step guidance
- forms, actions, and feedback
- terminology and UX copy
- progressive disclosure
- page comprehension, reporting, and collection views
- accessible correction, safe retry, and return-to-task continuity
- cognitive-load reduction

Visual polish comes only after the product experience is understandable.

## What it does

The skill inspects an existing application, identifies its most important user outcomes, audits each major workflow as a first-time user, and classifies friction as:

- remove
- merge
- simplify
- rename
- reorder
- automate
- default
- hide until needed
- explain
- keep

For recurring problems, it traces defects to the shared shell, navigation model, page family, component, or style owner. It establishes representative patterns and migrates their consumers, preserving capabilities and deep links instead of accumulating page-specific patches. See [systemic UX guidance](SYSTEMIC_UX.md).

It then redesigns the primary journeys, simplifies navigation and page structure, improves onboarding and UX language, records a concrete working plan, implements within the requested scope, performs a final fresh-user walkthrough, and runs the UI gate on the pages and shared patterns the pass changed or kept.

The detailed [navigation and page-usability reference](NAVIGATION_AND_PAGE_USABILITY.md) covers search and wayfinding, page hierarchy, forms, action states, reports, tables, workflow continuity, accessibility, and evidence limits. Validation separates finding the page from understanding it and completing the task.

The intended experience is:

**See what matters → understand the next action → do it → see the result → know what comes next.**

## When to use it in the SDLC

### Product discovery and definition

Use it while defining the product's primary users, jobs, outcomes, and activation moment. It can prevent internal implementation concepts from becoming the application's information architecture.

Best for:

- framing the 3–5 primary user outcomes
- challenging unnecessary features, pages, and decisions
- designing the shortest path to first value
- establishing user-centered terminology

### UX architecture and prototyping

This is the highest-leverage time to use the skill. Apply it before high-fidelity visual design or substantial implementation.

Best for:

- mapping task flows
- deciding which pages should exist
- simplifying navigation
- designing onboarding
- reducing form fields and choices
- validating that every screen has a clear purpose and next action

### Before implementation

Use it as a structural design review before engineering commits to routes, schemas, and component boundaries.

Its simplification plan provides:

- primary journey definitions
- current-to-proposed navigation
- keep/merge/move/hide/delete decisions for pages
- onboarding recommendations
- forms and actions requiring changes
- an explicit removal list

### During implementation

Use it to implement the prioritized UX plan systematically without broad, unrelated architectural rewrites.

It helps engineers:

- preserve important capabilities while simplifying access
- introduce clear primary actions
- improve empty, loading, success, and error states
- move advanced controls behind progressive disclosure
- make defaults and automation replace unnecessary decisions

### Design and code review

Use the UI gate for a changed page, a keep-page pass, or an on-demand review. Use this skill when the review shows a full-product structure problem.

For a full-product pass, review completed work from the perspective of someone with no product or domain knowledge.

Verify:

- every page has a user-centered reason to exist
- every important context has one obvious primary action
- labels describe outcomes
- forms explain why information is needed
- users can see completion and the next step

### Pre-release and usability testing

Use the fresh-user walkthrough, then the UI gate. The agent finishes that check without waiting for a human review. If people later test the product, use those findings too.

Apply it before launch to check:

- first-run activation
- empty states
- mistake recovery
- permissions and blocked states
- action feedback
- journey completion

### Post-launch optimization

Use it when analytics, support tickets, session recordings, interviews, or usability tests show that users are lost, abandoning flows, or failing to reach value.

Bring evidence such as:

- funnel drop-off
- time-to-value
- failed or repeated actions
- support themes
- search behavior
- usability observations

The skill should simplify the experience in response to evidence, not merely rearrange the interface.

## When not to use it

This skill is not primarily for:

- visual restyling with no workflow problem
- isolated branding work
- backend-only refactoring
- replacing user research
- maximizing feature visibility
- adding more UI to compensate for unclear structure

For a check of pages that just changed, run the UI gate in [GATE.md](GATE.md) with [CHECKLIST.md](CHECKLIST.md), unless the change is copy-only. A copy-only change skips the gate. Do not start this whole-product pass, and do not send that check to `ux-page-review`.

## Checklist and gate

This skill no longer loads `evaluate`, `journey`, `information-architecture-navigation`, `onboarding-design`, `ux-writing`, `impeccable`, or `ux-page-review`.

It uses:

- [CHECKLIST.md](CHECKLIST.md)
- [GATE.md](GATE.md)
- [scripts/capture.mjs](scripts/capture.mjs)

Ordinary page checks read the checklist and gate. Open the live product `DESIGN.md` or complexity budget only when a checklist row needs that rule or limit. The saved catalogs under `references/` were used once to write the checklist. Those snapshot files are not live skills.

## Install

Install globally:

```bash
npx skills add https://github.com/ari99/ux-simplifier-skill --skill ux-simplifier -g -y
```

Verify:

```bash
npx skills list -g
```

## License

MIT. See [LICENSE](LICENSE).
