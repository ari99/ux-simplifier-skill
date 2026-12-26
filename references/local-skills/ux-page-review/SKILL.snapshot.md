---
name: ux-page-review
description: Review and fix newly built or changed web UI in a browser, including affected consumers of shared layouts and components. Use after UI work or feature batches, for page cleanup, or when repeated design defects need a shared fix. Check hierarchy, navigation, copy, forms, charts, maps, interaction stability, accessibility, and recovery. Keep fixes bounded; use ux-simplifier for full-product journey or navigation redesign.
---

# UX Page Review

Catch defects before the user has to identify them screen by screen. Review the rendered experience and correct the owning pattern, not just the screenshot.

## Scope and contract

- Start with routes named by the user or touched by the relevant diff, including staged/new files and recent commits when requested. Map changed shared components, shell, navigation metadata, and styles to affected consumers; the impact boundary is wider than the changed filenames.
- Fix defects directly within the requested scope. Preserve capabilities, product behavior, deep links, roles, and server protections. Audit-only requests produce findings; honor any narrower user instruction.
- For repeated symptoms, trace the shared cause and apply a bounded shared fix. Do not expand a local review into a whole-product redesign. If the cause needs a broader journey/IA decision, state the concrete boundary, finish independent fixes, and recommend `ux-simplifier` if available.
- Judge rendered pages. Source inspection cannot establish wrapping, density, containment, focus behavior, layout stability, or where links actually land. Read the visible content and identify the actual jobs; a successful load or clean header does not establish that the page is usable. Apply relevant repeated user corrections across all affected consumers, including uncommitted work from other chats.
- Reuse the existing design/navigation system. Do not introduce a parallel header, menu, theme, or inventory. Never remove a real feature or alter business policy as presentation cleanup.

## Procedure

1. **Map once.** Identify each page's job (overview, setup/form, collection, report, review/action), entry/return path, and affected shared owner. Reuse an existing route ledger. For repeated issues, consult [SHARED_PATTERN_REVIEW.md](SHARED_PATTERN_REVIEW.md) and group findings by cause.
2. **Inspect a batched browser round.** Open changed pages at desktop and narrow width (about 375px; check tighter reflow when relevant). Use realistic populated/empty data and meaningful failed, stale, long-content, or read-only variants. For a shared implementation, inspect representative consumers per meaningful variant rather than mechanically opening hundreds of identical routes.
3. **Exercise behavior.** Read the console, use primary actions safely, verify relevant navigation/deep links and keyboard focus, and test selected/hover/focus states and disclosure expansion. Do not trigger consequential external writes merely to review layout; use fixtures or a safe test environment for those paths.
4. **Fix in one coherent batch.** Repair the owning shell, page composition, component, metadata, or style block. Remove superseded local overrides within scope. Keep useful existing patterns and explicit domain exceptions.
5. **Confirm once.** Reopen affected pages/variants and run relevant repository checks. Repeat affected checks only when a new change or failure warrants it. Shared changes require consumer coverage; do not endlessly polish screenshots.
6. **Report briefly.** State the shared correction, affected pages/families, actual browser/test coverage, and remaining blockers. Separate implemented, browser verified, and participant validated. Identify pages/states not inspected; never imply source-only review was browser verified.

## Checks

### 1. Shared structure and navigation

- A destination has one canonical label/home reused by navigation, heading, breadcrumb, document title, search, recents, pins, and maps. Intentional abbreviations/aliases remain recognizable; stale saved labels should not contradict the current destination.
- Sidebar, area navigation, local tabs, filters, and contextual links have distinct jobs and hierarchy. Parent labels look different from child links; the selected child visibly belongs to its parent. Avoid multiple nearly identical rows of tabs/navigation.
- Detail pages may highlight their containing collection/area rather than need a separate sidebar entry. Preserve direct entry, refresh, Back, query/hash selection, focus targets, and return context.
- A useful hub answers a task or prioritizes work; a redundant link-only page can be consolidated if its destinations stay findable. Do not delete every hub or add search, recents, or breadcrumbs by habit.
- Visibility reflects actual permissions and task relevance. Hiding a link never replaces server authorization.

### 2. Say it once, where it helps

- Use one clear title and concise purpose when needed. Remove duplicate instructions and overlapping summaries; retain task-specific help, prerequisites, blockers, and material consequences.
- Show shared scope/context once at the relevant shell, page, or result-region level. Repeated refresh, product-type, next-step, related-link, or help controls need a task reason, not a blanket ban or fixed placement.
- Do not compensate for unclear structure with more sentences, tooltips, banners, or menus. Keep supporting detail inspectable without making the main task a wall of text.

### 3. Justified inputs and actions

- Trace required fields to their actual use. Infer/default/defer values when safe and retain necessary user control; do not hide consequential configuration just because it has a default.
- Mark required/optional inputs, explain unfamiliar sources and formats, and use a picker/prefill for internal record IDs where possible. Credentials and identifiers users truly must supply need clear sourcing instructions.
- Group small related forms when they belong to one task; keep separate saves when they represent independent operations. Do not impose a field-count threshold, universal one-Save rule, or wizard.
- Keep visible labels and essential examples/help. Placeholders alone are not sufficient. On invalid submit, explain the correction, reveal the field, preserve safe input, and move focus appropriately. Avoid unexplained disabled submit buttons.
- Primary actions describe outcomes. Read-only pages need a clear answer or drill-down, not a fabricated primary button. Saving, approval, queuing, and execution remain distinct.

### 4. Plain, consistent words

- Replace unexplained internal nouns, enums, raw errors, vague labels, and developer jargon. Familiar domain/vendor terms are fine when they identify what the user actually uses; do not ban words such as “channels” or “data sources” universally.
- Name the specific prerequisite, object, or action when it reduces ambiguity. Explain whether inputs/work are required, optional, inferred, or prepared automatically.
- Reuse state vocabulary and canonical page names. Fix the label owner and its consumers rather than renaming only the visible heading.
- Buttons, links, group headings, and labels communicate their role without relying only on color, arrows, or icons.

### 5. Hierarchy and interaction stability

- Make section ownership clear through semantic heading levels, grouping, spacing, and restrained boundaries. Important content must stay readable, including secondary nav text on hover/selection and in supported themes.
- Choose tabs for independent peer views, disclosure for secondary detail, and adjacent content for comparison. Do not automatically turn long pages into tabs, hide required review evidence, or nest expanders to disguise density.
- Controls visibly belong to the content they affect. Shared filters stay with their result region, and scope survives supported drill-down/return paths.
- Selected, hover, focus, pending, and expanded states must not resize controls or displace neighboring toolbars. Check borders, font weight, transforms, reserved space, wrapping, long names, and asynchronous content.
- Keep controls usable at narrow widths and zoom. Do not hide essential values/actions or force one-line fields when they need to wrap.

### 6. Reports and charts

- Show applicable range, units, comparison, and freshness once per shared scope; identify exceptions locally. Keep metric definitions/sources available without repeating identical paragraphs on every chart.
- Distinguish measured zero, missing, stale, partial, filtered-out, failed, and planning/generated content. A missing reading must not become a zero bar or misleading total.
- Consolidate identical empty messages while retaining metric-specific causes and recovery. Prefer a focused metric selector when inspecting individually; keep simultaneous evidence when the task needs comparison.
- Keep controls and terminology concrete. A summary should help answer the user's question, not become a grid of equally prominent cards and unexplained statistics.

### 7. Maps and flows

- Clarify whether the view shows sequence, hierarchy, dependencies, or diagnostics. Do not conflate navigation parents, display parents, and prerequisites or require one root for every graph.
- Verify relationship direction, parent clarity, branch proximity, overlaps, connector routing, and recovery (fit/reset/start as appropriate). Filters and expansion must not silently strand nodes or falsify relationships.
- Offer accessible equivalent content and meaningful keyboard operation. See [SHARED_PATTERN_REVIEW.md](SHARED_PATTERN_REVIEW.md) for model-specific checks.

### 8. Links, states, and recovery

- Links open the named destination; focused item links reveal the item, including collapsed/tabbed content. No silent fallback to Home. Recommendations lead to the relevant action or prerequisite.
- Differentiate first-use, empty, loading, no matches, failure, and completion. Consolidate repeated messages without hiding distinct causes. Give a useful role-aware next step.
- Preserve drafts and supported view state across correction, Back, refresh, and prerequisite round trips. Keep state scoped to the right workspace/account.
- Pending feedback prevents duplicate submissions. Uncertain external outcomes require authoritative state checks before retry. Preserve approvals, spending caps, consent, audit, and idempotency guards.

### 9. Markup, console, and evidence

- Check console and network failures after load and relevant interactions; fix introduced hydration, nesting, duplicate-ID, key, and request errors. Report unrelated failures separately instead of claiming a clean console.
- Check semantic headings, labels, keyboard reachability, visible/unobscured focus, tab/disclosure behavior, contrast, status announcements, and narrow/zoomed layout. Automated accessibility checks alone cannot establish conformance.
- Use behavior tests for meaningful shared interactions and regressions. Source-string assertions only verify implementation presence, and snapshots only detect visual change; neither proves understandable UX. Avoid brittle copy tests or test expansion for trivial cosmetic edits.
- Synthetic walkthroughs are heuristic evidence, not participant validation. Keep pending user research separate from completed implementation and browser checks.

## Calibration

[EXAMPLES.md](EXAMPLES.md) records earlier corrections. Read it when a judgment is unclear. Treat its counts, placement choices, and language as contextual examples, not universal rules or copy to reuse.
