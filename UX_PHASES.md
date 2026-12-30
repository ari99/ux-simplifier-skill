# UX Simplifier Phase Reference

Read one phase immediately before executing it. Do not load this entire file up front.

## Phase 1 — Understand the product
Inspect the actual project before suggesting major changes.

Study:

- routes, pages, layouts, and navigation
- dashboard and primary components
- forms, empty states, and onboarding
- authentication and settings
- important API-backed actions
- existing product copy

Infer the major jobs users are trying to accomplish and identify the 3–5 most important outcomes.

For each outcome identify:

- user starting point and desired result
- existing path and number of steps
- decisions and prerequisites
- confusing terminology and unnecessary detours
- dead ends, missing feedback, and unclear next actions

Build the route-and-workflow ledger once. For each route or shared page family, capture the primary task, role, prerequisites, entry/return paths, and empty, populated, loading, failed, stale, and read-only states where relevant. Include public entry and account/workspace selection when they are part of the requested journey. Record exceptions and reuse this map throughout the pass.

Identify the shared shell, navigation/label model, page families, component/style owners, and existing design authority. Where relevant feedback or recent commits are available, group recurring defects by root cause. Add ownership and meaningful consumers/variants to the same ledger; do not build a separate inventory. Read the diagnosis sections of [SYSTEMIC_UX.md](SYSTEMIC_UX.md) for recurring or template-level problems.

Do not modify code yet.

## Phase 2 — Usability audit
Read [CHECKLIST.md](CHECKLIST.md) once, then apply it. Do not load `evaluate`.

Evaluate as a brand-new user with no codebase or internal terminology knowledge. Apply [PAGE_COMPOSITION.md](PAGE_COMPOSITION.md) before consulting automated scores. Compare intended and actual attention, section order and action scope. Diagnose weak regions even on pages with working controls.

For every major workflow ask:

- Where would I naturally start?
- Is the primary action obvious?
- Do I understand the page and form purpose?
- Do I know what information is expected and why?
- Do I know what happens after submission?
- Are primary actions competing?
- Is internal knowledge required?
- Can I see completed and remaining work?
- Do I know where to go next?
- Can I recover from mistakes?
- Are empty states instructive?

Classify friction as:

- REMOVE
- MERGE
- SIMPLIFY
- RENAME
- REORDER
- AUTOMATE
- DEFAULT
- HIDE UNTIL NEEDED
- EXPLAIN
- KEEP

Read the applicable assessment sections of [NAVIGATION_AND_PAGE_USABILITY.md](NAVIGATION_AND_PAGE_USABILITY.md). Each finding names its location, observed evidence or hypothesis, impact, severity, and proposed correction. Distinguish code review from runtime and participant evidence. Do not score uninspected surfaces.

Walk representative known-item, exploratory, and recovery tasks yourself. Record destination-finding separately from comprehension, completion, time, and recovery. Do not wait for participants. If participant sessions already exist, state their experience, role, fixtures, and sample limits.

Prioritize structural problems above cosmetic ones, preserving patterns that already work.

## Phase 3 — Redesign user journeys
Use the questions below. Do not load `journey`.

For each primary goal, redesign the journey from starting point to successful outcome. Ignore existing page boundaries when necessary.

At every step the user should understand:

1. Where am I?
2. What am I doing here?
3. Why does this matter?
4. What should I do now?
5. What happens afterward?

Reduce unnecessary steps. Combine steps when it improves comprehension. Split screens that create excessive cognitive load.

Automate choices that do not require user judgment. Prefer sensible defaults. Do not expose configuration before it is needed.

The main workflow should feel guided, not like unrelated features. Preserve non-secret drafts and return context when users leave to fix a prerequisite. Distinguish saving, approval, queuing, and execution; retain authoritative server checks and invalidate approvals when the approved payload changes. Return links must be safe in-app destinations and work without analytics.

## Phase 4 — Simplify information architecture
Use the questions below and the navigation sections of [NAVIGATION_AND_PAGE_USABILITY.md](NAVIGATION_AND_PAGE_USABILITY.md). Do not load `information-architecture-navigation`.

Inventory significant pages, routes, navigation items, sidebar items, tabs, settings sections, dashboards, and major modals.

For each decide:

- KEEP
- MERGE
- MOVE
- HIDE
- DELETE

`DELETE` applies only to a redundant destination or presentation. Preserve the underlying capability in a clearer destination.

Pages should represent meaningful user destinations, not implementation resources or database concepts.

Reduce top-level navigation reasonably. Group features around user intent. Use labels users understand rather than internal nouns.

The dashboard or home screen should answer:

**What should I do next?**

Do not create a wall of equal-weight cards.

Use the navigation and page-hierarchy sections of [NAVIGATION_AND_PAGE_USABILITY.md](NAVIGATION_AND_PAGE_USABILITY.md). Validate label/group changes with failing tasks or other relevant evidence. Keep menu positions stable; make customization user-controlled. Do not impose an arbitrary link count or depth limit as a universal research finding.

Review content within pages as well as routes: main question/task, current status, supporting evidence, controls, and secondary detail. Cover forms, reports, review screens, and collections, not just Home and the sidebar. Do not hide required inputs, blockers, consequences, or essential comparison information.

## Phase 5 — Design onboarding and guidance
Use the questions below. Do not load `onboarding-design`.

Design first run from account creation to the first meaningful result.

Do not create a long feature tour. Prefer learning by doing through:

- setup checklists
- a guided initial workflow
- contextual hints and useful empty states
- progress indicators
- recommended defaults
- examples, templates, or demonstrations
- clear completion states

Every important screen should make the likely next action obvious and show, when relevant:

- what is complete
- what happens next
- why it matters

Never teach future features before they are needed. Optimize time to value.

## Phase 6 — Rewrite UX language
Use the questions below, [CHECKLIST.md](CHECKLIST.md), and the product vocabulary. Do not load `ux-writing`.

Review:

- titles, subtitles, navigation labels, and headings
- descriptions, labels, placeholders, and helper text
- validation messages, buttons, links, and tooltips
- empty states, confirmations, success messages, warnings, and errors

Prefer language describing the user's outcome.

Avoid vague labels such as `Submit`, `Continue`, `Next`, `Proceed`, `Execute`, `Process`, `Manage`, or `Configure` when a specific outcome is possible.

Examples:

- `Submit` → `Create campaign`
- `Continue` → `Connect Stripe`
- `Save` → `Save billing rules`
- `Create` → `Create first report`

Explain why information is requested when it is not obvious. Do not use placeholders as labels.

## Phase 7 — Create the working plan
Before broad changes, create a compact working summary. Do not stop for approval unless it contains an irreversible decision requiring the user.

Include:

### Primary journeys
The 3–5 most important outcomes.

### Navigation
Show `CURRENT → PROPOSED`.

### Page decisions
For meaningful pages show `PAGE → KEEP / MERGE / MOVE / HIDE / DELETE` with a short reason.

For each distinct page, add the intended reading order, the layout that supports it and how it adapts at narrow widths to the same notes. Reuse a family decision where it fits and identify content-specific exceptions. Keeping a route leaves the quality of its contents open for assessment.

### Biggest confusion
Rank only the highest-impact structural problems.

### Onboarding
Summarize the first-run journey.

### Forms and actions
Call out substantial changes, including field correction/input retention, pending and outcome feedback, safe retry, report context, collection filters, and return-to-task behavior. Consult only the applicable page-pattern sections of [NAVIGATION_AND_PAGE_USABILITY.md](NAVIGATION_AND_PAGE_USABILITY.md).

### Simplifications and capability mapping
Identify redundant UI, steps, decisions, and destinations being consolidated or removed. Show where every affected capability remains available.

Removal of interface complexity is a feature. Loss of product capability is not.

### Shared patterns and migration
Name the owning shell/family/component for recurring defects, the representative designs that establish its behavior, affected consumers and exceptions, and migration order. Reuse existing product/design documents; record missing decisions without creating a parallel design system. Consult [SYSTEMIC_UX.md](SYSTEMIC_UX.md) for the applicable contracts.

### Evidence and verification
Distinguish verified issues from hypotheses. Name baseline tasks, affected page families/states, success criteria, and the behavior checks needed. If producing a milestone document, give work items dependencies and observable acceptance criteria; keep implementation status honest.

Continue directly into implementation.

## Phase 8 — Implement
Work systematically through the prioritized plan while preserving all product capabilities.

Use the page plan and [composition guide](PAGE_COMPOSITION.md) to arrange the actual content. For visual redesigns and full-page improvements, apply Impeccable during design and implementation as directed in SKILL.md.

Where appropriate:

- merge pages and redirect redundant routes
- simplify navigation
- establish clear primary actions and hierarchy
- infer, default, automate, or defer form fields without removing necessary control
- move advanced options behind discoverable progressive disclosure
- improve empty, loading, progress, success, and error states
- introduce setup or checklist flows
- eliminate unnecessary decisions

Do not make unrelated architectural rewrites solely for UX cleanup. Keep implementation maintainable.

Implement the shell and representative family patterns first, then migrate consumers in coherent slices. Fix shared ownership rather than adding per-page CSS overrides. Reuse shared page/form/status components and cover meaningful family variants instead of duplicating patterns. Check authorization, payload approval, state retention, and deep links when simplifying presentation. Verify focused behavior after each slice before broad checks.

## Phase 9 — Visual design and polish
Compare the rendered pages with the intended order using the [render critique](PAGE_COMPOSITION.md#4-critique-the-render-independently), live `DESIGN.md` and [CHECKLIST.md](CHECKLIST.md). Reuse the Impeccable guidance for visual design work. Revisit grouping or layout if styling alone cannot solve the issue.

Improve:

- visual hierarchy
- spacing and typography
- grouping, contrast, and alignment
- affordances and interaction states
- responsive behavior
- consistency

Do not reintroduce unnecessary cards, sections, navigation, controls, decorative complexity, information overload, or ambiguous actions.

Make the main answer, object or action visually dominant within its context. Preserve read-only views without manufacturing an action.

## Phase 10 — Fresh-user walkthrough
Reuse [CHECKLIST.md](CHECKLIST.md) from Phase 2. Do not load `evaluate`.

Walk through each major journey as a first-time user.

At every screen verify:

- Is the purpose immediately understandable?
- Can I identify the answer or the next meaningful action without reading every paragraph?
- Is progress visible?
- Are labels understandable without internal knowledge?
- Does every requested input have a reason?
- Is anything unrelated to the task present?
- Can another step, page, field, or decision be removed without losing capability?
- Is feedback clear after every important action?

Use the finding, comprehension, completion, and recovery parts of [NAVIGATION_AND_PAGE_USABILITY.md](NAVIGATION_AND_PAGE_USABILITY.md). Check desktop and narrow layouts, task-state variants, realistic data volume, refresh/Back, validation failure, delayed requests, and safe retry. Contrast and focus stay in the later UI gate. Do not add a separate accessibility review.

Repeat baseline tasks with comparable fixtures and user experience. Report navigation, comprehension, completion, and recovery independently; disclose what was not tested. Fix newly discovered problems and rerun the affected checks.

Inspect desktop and narrow layouts in a batched round, fix the observed defects together, and confirm once; repeat affected checks only when changes or failures justify it. Cover shared consumers, selected/hover/focus states, layout stability, long content, and relevant map/chart variants.

Report implementation and browser verification separately. If people have not tested the page, say so. Do not wait for that testing, and do not mark task comprehension validated by synthetic answers or source-string assertions. Do not stop merely because the application looks better; state the evidence for clearer task completion and any remaining validation gap.

## Phase 11 — UI gate
After the walkthrough, run [GATE.md](GATE.md) with [CHECKLIST.md](CHECKLIST.md) on the pages and shared patterns this pass changed or kept. Sample shared consumers when a failed check or a changed owner is shared. A changed or kept page is not done until that gate passes and the review file is saved.
