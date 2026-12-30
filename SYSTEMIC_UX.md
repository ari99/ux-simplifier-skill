# Fix recurring UX problems at their source

Read when multiple pages repeat a problem, a template or navigation redesign is requested, or earlier cleanup passes keep needing corrections. Use it with the existing phase reference; do not start another audit or inventory.

## Diagnose the right layer

Inspect available recent diffs, commits, user feedback, and prior findings relevant to the product. Use connected conversation history only when available and relevant; do not depend on it or scan unrelated personal history. Group recurring symptoms rather than treating every screenshot as a new problem.

For each group record a compact chain:

`evidence → user task affected → owning layer → consumers/variants → correction → verification`

Typical owners:

- **Product/journey:** duplicate destinations, setup mixed with daily work, several competing sources of next steps. Resolve capabilities and task sequence before reorganizing a menu.
- **Information architecture:** unclear parent, labels that vary between surfaces, internal tools mixed with customer work. Define canonical destinations and relationships before choosing navigation controls.
- **Shell:** sidebar, area navigation, breadcrumbs, banners, titles, pins, and related links compete to explain the same location. Give each layer one purpose and render shared context once where useful.
- **Page family:** reports repeat instructions, forms scatter one-field settings into tabs, reviews hide consequences. Fix the reusable page composition rather than only its header.
- **Component/tokens:** inconsistent tab containment, hover movement, unreadable secondary text, repeated empty charts. Repair the primitive and check its consumers.
- **Domain exception:** a specialized task needs genuinely different behavior. Keep an explicit exception instead of forcing the template or adding global CSS.

Line counts, route counts, and component-library choice are clues, not proof of poor UX. Do not rewrite the backend, replace a library, or buy a template merely because the frontend is large.

## Establish a usable product contract

Reuse existing product/design documentation and code. Capture only missing decisions in the project's established location: primary users and outcomes, task groups, canonical vocabulary, role differences, page families, shared patterns, and exceptions. Do not require particular filenames or duplicate an existing source of truth.

Design rules need an implementation owner and observable examples. “Keep things clear” is insufficient. Prefer “one report scope toolbar controls this result region; metric source details remain available without repeating the period under every chart.”

Keep one current ledger, not parallel inventories. Add shared owner, consumers/variants, and migration status to it. It should make broad work easier, not become a second product.

## Navigation contract

- Distinguish daily destinations, setup, settings, specialist diagnostics, and internal administration according to actual tasks and roles. Do not impose a particular SaaS menu, item count, or product lifecycle on every application.
- Decide one canonical home, parent, and label per destination. Reuse these for sidebar, headings, document titles, breadcrumbs, search, recents, pins, maps, and contextual links. Permit intentional short labels/aliases with a clear mapping; migrate stale persisted labels when appropriate.
- Treat route hierarchy, navigation hierarchy, task dependencies, and map connections as different relationships. A prerequisite is not automatically a breadcrumb parent; cross-links are not duplicate destinations.
- Main navigation moves between destinations; local tabs switch peer views of a destination; filters change the current view. Make selected state and parent/child containment unambiguous. Avoid stacks of similar-looking navigation bars.
- A detail page can be reached through its collection or a deep link without having its own sidebar entry. Highlight the containing area and offer an appropriate return path.
- Keep useful recognition and comparison choices visible. Do not compensate for unclear organization with another hub, orientation banner, command palette, or map. Retain these when they solve a real task.
- Role-aware visibility uses authoritative roles and preserves server enforcement. A collapsed “Advanced” group is not an authorization boundary.
- Preserve bookmarks, query/hash links, focus targets, Back/refresh behavior, and safe return context through mergers and redirects.

## Build complete page families

Start with the smallest representative set that exercises materially different behavior. Establish the shell and family patterns there, then migrate all in-scope consumers in coherent batches. Do not declare a whole-product pass complete after the exemplars.

Use [PAGE_COMPOSITION.md](PAGE_COMPOSITION.md) to design the reading order, layout, interaction and responsive behavior of each family. The following contracts describe the content to support.

| Family | Reusable contract |
|---|---|
| Overview | Current outcome/status, prioritized next work, supporting summary; avoid duplicating the entire inbox or analytics screen |
| Setup/form | Required inputs and prerequisites, optional detail, save/validation feedback, safe correction and return |
| Collection | Scope/filter toolbar, result count, rows or cards chosen for the task, detail/return continuity |
| Report | Question and answer, common period/units/freshness, evidence and drill-down, secondary methodology |
| Review/approval | Actual proposed change, consequences/costs, edit path, correct approval/queue/execution state |

Reuse existing primitives and introduce composition components only for actual repeated decisions. Allow content slots and meaningful variants rather than one giant conditional component. Update existing design rules with the new implementation; do not add a parallel header or menu system.

## Specific recurring failures to catch

- **Unclear containment:** use heading levels, grouping, indentation, borders, and spacing so content visibly belongs to its parent. Tabs are appropriate for independent peer tasks, not as a universal fix for density. Keep information needed for a decision/comparison together.
- **Clutter and repeated explanation:** centralize shared context and shorten visible copy. Keep required help, consequences, and blockers near their action. Tooltips supplement clear structure; they do not replace it.
- **Chart overload:** use an overview and a focused metric selector when users inspect metrics individually; retain simultaneous charts when comparison requires them. Share applicable range/unit context. Distinguish missing, zero, stale, partial, filtered-out, and failed data. Consolidate identical empty messages without hiding per-metric causes or sources.
- **Unstable controls:** reserve a stable toolbar region. Test selected/hover/focus/pending states, disclosure expansion, and long labels. Hover must not change layout dimensions or move neighboring controls; avoid scale effects on navigation and form controls.
- **Maps without clear relationships:** state whether the visualization is a hierarchy, sequence, dependency graph, or diagnostic catalog. Only require one root when the model really has one. Preserve valid prerequisites and cycles; a chosen display parent must not invent a dependency. Keep related branches near one another, show direction/parent clearly, avoid overlaps and ambiguous connectors, and provide reset/fit/start recovery and an accessible list or equivalent. Check meaningful filters, orientation, expansion, and narrow layouts.
- **CSS drift:** trace computed styles and competing selectors before adding overrides. Repair the owning token/component/style block, remove superseded rules within scope, and check meaningful variants. Avoid append-only global CSS and broad selectors that accidentally alter other pages.

## Content and task composition

Inspect the work being combined on every in-scope page before changing copy. Results, setup, creation, delivery, and history may be independent peer jobs. Separate those jobs using the existing tab/section pattern; keep prerequisites, blockers, approval consequences, and the evidence needed for the current decision visible. Do not turn every heading into a tab or hide every report section. The initial report view must answer its main question.

A provider selector can focus independent connection forms; a table or side-by-side view may be necessary for comparisons. Preserve inputs and drafts across selection, old heading/form anchors, shared URLs, keyboard focus, Back, and reload. After migration, inspect every new panel for actual visible content: obsolete disclosure CSS can hide a section even when its source and tests look correct.

Inspect realistic collection volume. A page with dozens of review forms or long generated drafts needs search, paging, or focused selection where appropriate. Search covers the whole collection, counts describe the active scope, and edits survive moving between slices. Avoid obscuring cross-record comparisons or consequential batch actions.

Remove automatic arrival banners, generic next-step prose, repeated instructions, and duplicate shortcut strips when they add no task value. Keep concrete prerequisite and recovery links. A shared header correction does not finish the content redesign of its consumers.

## Verification and honest completion

Use three distinct evidence levels:

1. **Static/implementation checks:** contracts, types, lint, source invariants. Useful, but not evidence that a person understands the screen.
2. **Rendered behavior:** desktop and narrow layouts, real controls, keyboard/focus, screenshots, console, long content, relevant data/role states, deep links and return paths. Compare before/after when evaluating a visual defect.
3. **Participant/task evidence:** unassisted task completion, comprehension, errors, recovery, and feedback from actual users. Synthetic walkthroughs are heuristic evidence only.

Use behavior tests for important shared interactions and regressions; do not merely assert that a component name or phrase exists. Visual snapshots help detect unintended change but do not prove usability. Do not add brittle copy tests or exhaustive tests for trivial reversible cosmetic edits.

After building, inspect desktop/narrow variants in one batched round, fix observed defects together, and confirm once. Reopen affected checks when a new failure or change warrants it; avoid unbounded polishing loops. Shared changes need consumer/variant coverage, not only the initial screenshot.

For each ledger item, distinguish default content inspection, meaningful tabs/disclosures, narrow layout, role/data states, and task completion. Do not stamp every route verified after a shared-shell change. In broad passes, account for all distinct pages; representative sampling applies to genuinely shared behavior, not unrelated page content. Resume unfinished work from the existing diff and evidence before declaring a new pass complete.

Test role-specific actions, not only menu visibility. Read-only users should not receive credential or mutation forms the server refuses; preserve authoritative server guards and differences between approval and connection-management permissions. Use safe fixtures for review, and name unavailable provider or consequential-write states explicitly.

For narrow overflow, inspect intrinsic grid/form sizing, shrinkable children, and long action labels before adding page overrides. Check expanded and populated content. Read console errors from a fresh load separately from historical development hot-reload noise.

Track implementation and validation separately. “Implemented; browser verified; participant validation pending” is valid. Do not mark usability validated because a milestone, checklist, source test, or synthetic study passed. A missing participant study does not prevent fixing an evident defect or completing engineering work, but the evidence gap must remain visible.

Close with affected patterns and consumers, preserved capabilities, actual checks, and unresolved exceptions. If runtime access is unavailable, complete safe source work and disclose rendered verification as pending rather than inventing browser results.

## Action prerequisites

Check permission and readiness separately. A role-level `canWrite` or `canApprove` flag may say nothing about whether a draft, winner, running test, eligible audience, or exact approval exists. Offer creation/setup as the next step; withhold target-dependent mutations until an eligible saved target exists. Keep the blocker and a useful prerequisite link visible. Read source collections rather than inferring draft availability from an empty execution history. Treat failed prerequisite reads as unknown, not empty.

Match approval to the selected target and configuration, including scope and consequential options. Changing them must not retain an unrelated approval; reload readiness from the server when available. Do not invent a winning variant from a leaderboard or weaken server guards to enable the UI. Test empty, draft, approved, stale/changed, and read-only states, plus a ready state proving the action remains reachable.
