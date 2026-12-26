# Review shared causes, not just changed files

Use when a diff changes shared UI or multiple complaints repeat. Keep the review within the requested feature/page scope plus the consumers needed to verify a shared fix.

## Fast ownership trace

1. Group relevant observations: unclear containment, duplicate context, label drift, clutter, unstable interaction, missing state, or broken relationship.
2. Follow each symptom from rendered element to page composition, shared shell/component, canonical metadata, and applicable CSS/tokens. Inspect computed styles or the CSS cascade where available.
3. Find consumers with targeted references/searches. Select meaningful variants: different page family, theme, long content, narrow layout, role, nested tab/disclosure, or data state. Do not build a second whole-product inventory.
4. Correct the shared owner when its contract is wrong. Keep a domain-specific exception when necessary; do not broaden selectors until one screenshot looks right.
5. Remove obsolete overrides within scope and verify the original failure plus other affected variants. Record unverified consumers and actual blockers.

Example: if tabs appear unrelated to their content on several pages, inspect the tab shell and each page's use of it before adding borders to every page. Check navigation-vs-local-tab differences, semantic relationships, selected/focus states, and deep linking after the fix.

## Shell and page-family checks

Separate destination navigation, page identity, peer views, result filters, primary content, supporting evidence, and secondary actions. Each region has a clear owner. Adding another header, card, banner, or explanation often masks an ownership problem.

A shared header is not a complete page template. When repeated defects come from content arrangement, improve an existing reusable composition or introduce a small family pattern for actual consumers: overview, setup/form, collection, report, review/action. Preserve domain content and meaningful differences. Do not make one giant template with dozens of unrelated switches.

If coherent repair requires changing the product's main journeys or deciding where capabilities belong across unrelated areas, describe the required broader simplification. Finish bounded fixes first; do not automatically replace the application's information architecture during a page review.

## Repeated charts and explanations

- Determine whether the task is inspection or comparison before choosing one-chart-at-a-time, a grid, or a table.
- Share common date range, filter scope, units, and freshness where they really apply. Keep differing scopes explicit and per-metric definitions accessible.
- When every chart lacks readings for the same reason, use a common explanation with a compact metric list if useful. Do not collapse distinct errors into a generic empty state.
- Retain measured zero, partial samples, sources, and meaningful accessible alternatives. Verify populated, zero, missing, and failed fixtures separately when behavior changes.

## Stable interactions

Inspect hover/selected/focus styles as well as expanded and loading states. Watch for scale transforms, border-width changes, font-weight wrapping, conditional controls inserted into a shared row, and content-driven toolbar repositioning. Move variable content below a stable control region or reserve appropriate space. A screenshot of only the resting state misses this defect.

## Maps: check the model before the layout

A process can have parallel starts, feedback loops, or several prerequisites. A navigation tree has a canonical parent; a dependency graph may not. Use the actual model and user task, not a universal “one root” rule.

- If the product defines one start, assert that invariant and reachability across meaningful filters. Otherwise show multiple starts accurately.
- If filters remove connecting nodes, choose an honest behavior: preserve necessary context, show omitted relationships explicitly, or identify the filtered boundary. Never invent prerequisite edges solely to connect the picture.
- If using a display spanning tree, distinguish display parents from real dependencies and keep omitted edges inspectable. “Show all connections” must not silently change the underlying workflow.
- Keep related nodes near each other, direction predictable, labels legible, and primary parent/connector paths clear. Check overlap and connector ambiguity with realistic branches and long labels.
- Test relevant filters, expanded forms, supported orientations, pan/zoom, resize, and reset/fit/start controls. Maintain selection/context when feasible. Include a keyboard-accessible list or other equivalent task path.
- If two visual modes convey the same information, consolidate them while preserving useful data and deep links; do not add another toggle to explain the first two.

## Content migration checks

Read the page, not only its shell. Separate independent jobs before shortening their instructions. Keep the report's main answer visible initially and put optional methodology behind disclosure. Use tabs for peer jobs, a selector for a long list of independent providers/drafts, and simultaneous views when comparison requires them. Preserve unsaved inputs, form/heading links, keyboard access, history, and refresh. Inspect each new panel after migration; old disclosure styles can accidentally hide non-disclosure content.

Use realistic collection volume and long labels. Search must reach records outside the current page; paging or selection must retain edits and expose scope/counts. Check shrinkable grid/form columns and wrapping buttons at narrow widths. Remove generic arrival/next-step boilerplate while retaining task-specific blockers and recovery links.

Verify actions under a read-only role as well as an authorized role. Navigation visibility alone misses editable forms that the server rejects. Preserve distinct connection, approval, and execution permissions.

## Completion evidence

Record the original defect, shared owner, affected families/variants, correction, and actual checks (default content, peer views, narrow layout, role/data state, and task behavior separately) in the existing working brief or concise final report. Avoid another report artifact unless the work needs one.

A route that loads is not a completed content review. Do not infer all consumer interactions were verified from one shared component check. Recheck fresh-load console output separately from historical hot-reload errors. Implementation tests, rendered walkthroughs, and participant studies answer different questions. Do not call a milestone “usability validated” because source checks passed or simulated users supplied answers. A blocked study does not prevent fixing observable defects; report the remaining evidence gap.

These instructions make the skill proactive when selected after UI work. They do not install IDE hooks, guarantee invocation on every edit, or grant authority for publishing, production writes, or unrelated redesign.

## Action prerequisites

Check permission and readiness separately. A role-level `canWrite` or `canApprove` flag may say nothing about whether a draft, winner, running test, eligible audience, or exact approval exists. Offer creation/setup as the next step; withhold target-dependent mutations until an eligible saved target exists. Keep the blocker and a useful prerequisite link visible. Read source collections rather than inferring draft availability from an empty execution history. Treat failed prerequisite reads as unknown, not empty.

Match approval to the selected target and configuration, including scope and consequential options. Changing them must not retain an unrelated approval; reload readiness from the server when available. Do not invent a winning variant from a leaderboard or weaken server guards to enable the UI. Test empty, draft, approved, stale/changed, and read-only states, plus a ready state proving the action remains reachable.
