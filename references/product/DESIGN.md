---
name: Launch Operator
description: A calm operational workspace for running growth work with clear human control.
colors:
  page: "#f3f0ea"
  page-glow: "#e7efe8"
  surface: "#fffdf8"
  ink: "#161513"
  body-copy: "#3d3a35"
  muted: "#5f5a53"
  quiet-ink: "#8a8378"
  border: "#ddd4c6"
  control-border: "#cfc6b8"
  accent: "#1f3d32"
  accent-hover: "#163028"
  on-accent: "#ffffff"
  callout: "#efe8dc"
  danger: "#9b1c1c"
  danger-surface: "#fde8e8"
  warning-surface: "#f4e0c8"
  warning-ink: "#6b3a10"
  success-surface: "#e7efe8"
typography:
  display:
    fontFamily: "Segoe UI, Helvetica Neue, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 700
    lineHeight: 1.1
  headline:
    fontFamily: "Segoe UI, Helvetica Neue, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.85rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Segoe UI, Helvetica Neue, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 650
    lineHeight: 1.35
  subheadline:
    fontFamily: "Segoe UI, Helvetica Neue, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 650
    lineHeight: 1.3
  group-heading:
    fontFamily: "Segoe UI, Helvetica Neue, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "0.05em"
  title-compact:
    fontFamily: "Segoe UI, Helvetica Neue, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 650
    lineHeight: 1.35
  body:
    fontFamily: "Segoe UI, Helvetica Neue, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  body-compact:
    fontFamily: "Segoe UI, Helvetica Neue, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Segoe UI, Helvetica Neue, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 600
    lineHeight: 1.4
  label-compact:
    fontFamily: "Segoe UI, Helvetica Neue, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 600
    lineHeight: 1.4
  navigation:
    fontFamily: "Segoe UI, Helvetica Neue, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.82rem"
    fontWeight: 650
    lineHeight: 1.35
  metadata:
    fontFamily: "Segoe UI, Helvetica Neue, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.4
  caption:
    fontFamily: "Segoe UI, Helvetica Neue, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 400
    lineHeight: 1.4
  eyebrow:
    fontFamily: "Segoe UI, Helvetica Neue, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "0.06em"
  micro:
    fontFamily: "Segoe UI, Helvetica Neue, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.35
  navigation-purpose:
    fontFamily: "Segoe UI, Helvetica Neue, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 400
    lineHeight: 1.35
  stat-label:
    fontFamily: "Segoe UI, Helvetica Neue, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.7rem"
    fontWeight: 700
    lineHeight: 1.35
  section-label:
    fontFamily: "Segoe UI, Helvetica Neue, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.68rem"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "0.06em"
  tiny-label:
    fontFamily: "Segoe UI, Helvetica Neue, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.65rem"
    fontWeight: 700
    lineHeight: 1.3
  chart-annotation:
    fontFamily: "Segoe UI, Helvetica Neue, ui-sans-serif, system-ui, sans-serif"
    fontSize: "9px"
    fontWeight: 600
    lineHeight: 1.2
  help-symbol:
    fontFamily: "Georgia, Times New Roman, serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1
  code:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "0.85rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  subtle: "0.25rem"
  compact: "0.3rem"
  code: "0.35rem"
  tight: "0.4rem"
  control: "0.45rem"
  medium: "0.5rem"
  button: "0.55rem"
  overlay: "0.65rem"
  panel: "0.75rem"
  panel-large: "0.85rem"
  shell: "1rem"
  pill: "999px"
  legacy-eight-px: "8px"
spacing:
  xs: "0.25rem"
  sm: "0.5rem"
  md: "0.75rem"
  lg: "1rem"
  xl: "1.5rem"
  page: "1.75rem"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.control}"
    padding: "0.5rem 0.95rem"
  button-primary-hover:
    backgroundColor: "{colors.accent-hover}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.control}"
    padding: "0.5rem 0.95rem"
  button-secondary:
    backgroundColor: "{colors.callout}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0.5rem 0.95rem"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0.5rem 0.65rem"
  panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "0.9rem 1rem 1rem"
---

## Read this first (UI changes)

This summary is for any change under `web/`. Read the rest of this file only when the change is UI work.

- Calm, quiet, low-glare. Warm paper surfaces, deep green only for navigation state, links, and primary action.
- Show the current goal and next action before specialist options; put specialist tools behind progressive disclosure (native `details` and `summary`).
- Never hide required setup, errors, or permissions behind a closed disclosure.
- Use semantic tokens from `web/app/globals.css`, not literal colors. Warning, danger, and success colors carry meaning, never decoration.
- Do not add shadows to stable content. Do not use cards as generic page scaffolding.
- Every async view needs explicit loading, error (with in-place retry), empty, permission, and success states. Use the shared `PageLoadingState` and `PageErrorState`.
- Keep keyboard behavior, visible focus, `aria-current`, alerts, and status announcements working. Prefer native form and disclosure semantics.
- Help buttons use `HelpField` with an explicit label association; never place one inside an implicit label.
- Read-only roles may inspect status but are not offered writes the server denies. Server checks stay authoritative.
- Keep missing data distinct from a measured zero or a confirmed empty result.
- A destination keeps one full catalog name in navigation, headings, breadcrumbs, titles, search, Recent, and Pinned.
- Navigation changes (adding, renaming, or moving a page): follow "Navigation IA change process" below and update `web/lib/workspaceNav.ts` and `docs/UX_PAGES_OVERVIEW.md`. Do not add "New" badges or labels to navigation.
- Check long names, empty data, failed requests, viewer permissions, and narrow layouts (860px and below, `minmax(0, 1fr)`).

# Design System: Launch Operator

## Overview

**Creative North Star: "The Calm Control Room"**

Launch Operator should feel quiet, clear, and operationally confident. It is a working environment for making consequential growth decisions, not a decorative analytics showcase. Warm paper neutrals reduce glare, deep green marks deliberate action, and compact but readable structure keeps complex work approachable.

The interface stays calm by presenting the current decision first and moving specialist tools behind progressive disclosure. Human review, permissions, errors, and system status must remain explicit. Visual expression comes from precise hierarchy, restrained color, and dependable interaction states rather than ornamental effects.

**Key Characteristics:**
- Warm, low-glare surfaces with high-contrast text.
- Deep green reserved for navigation state, links, and primary action.
- Progressive disclosure for specialist and secondary controls.
- Compact operational density with generous separation between task groups.
- Explicit loading, error, empty, permission, and success states.

## Colors

The palette combines warm paper neutrals with a restrained evergreen accent and semantic status colors.

### Primary
- **Control Room Green** (`#1f3d32`): Primary actions, links, selected navigation, and focus emphasis.
- **Deep Control Green** (`#163028`): Hover state for primary actions.
- **Clear White** (`#ffffff`): Text and symbols placed on the green accent.

### Neutral
- **Warm Paper** (`#f3f0ea`): Main page background.
- **Soft Paper Glow** (`#e7efe8`): Subtle atmospheric page tint and success surface.
- **Clean Sheet** (`#fffdf8`): Forms, panels, controls, and elevated content.
- **Near Black Ink** (`#161513`): Primary text.
- **Body Charcoal** (`#3d3a35`): Long-form and explanatory copy.
- **Muted Graphite** (`#5f5a53`): Secondary labels and metadata.
- **Quiet Stone** (`#8a8378`): Low-priority group labels.
- **Warm Rule** (`#ddd4c6`): Structural borders and dividers.
- **Control Rule** (`#cfc6b8`): Input and interactive control borders.
- **Canvas Callout** (`#efe8dc`): Quiet notices and secondary hover states.

### Semantic
- **Action Red** (`#9b1c1c`) and **Error Wash** (`#fde8e8`): Errors and destructive conditions.
- **Caution Wash** (`#f4e0c8`) and **Caution Ink** (`#6b3a10`): Warnings requiring attention.
- **Success Wash** (`#e7efe8`): Completed or healthy states.

**The One Accent Rule.** Within a color scheme, its accent is the sole general-purpose accent. Semantic colors communicate status; they do not decorate.

### Modes and color schemes
A compact palette icon with an Appearance accessible name and tooltip in the header contains labeled Theme and Color scheme groups. Choices persist in the browser. The native disclosure closes on outside click or Escape, which returns focus to its trigger; options remain keyboard-accessible and show their selected state.

- **Mode** (`data-theme` on `<html>`): Light, Dark, or System. System, the default, sets no attribute and follows the device setting.
- **Color scheme** (`data-scheme` on `<html>`): Forest (the default and the palette described above), Ocean (blue), or Plum (violet). Forest sets no attribute.

Every color token in `web/app/globals.css` is declared once as `light-dark(light, dark)`, and `color-scheme` selects the side. A scheme overrides the brand and neutral tokens only (page, surfaces, ink, accent, header, borders). Status and data tokens (danger, warning, success, reply, watch, chart) are shared, so status meaning never changes with the scheme. Add a scheme by adding a `:root[data-scheme="…"]` block and an entry in `web/lib/themeMode.ts`. Header theme controls out-rank the global button rules, so hover and pressed states stay legible in every mode and scheme.

## Typography

**Display Font:** Segoe UI (with Helvetica Neue and system sans-serif fallbacks)  
**Body Font:** Segoe UI (with Helvetica Neue and system sans-serif fallbacks)  
**Label/Mono Font:** System monospace only for identifiers, code, and measured technical values.

**Character:** A neutral system sans keeps operational text familiar and fast to scan. Weight, spacing, and placement create hierarchy without introducing a separate display personality.

### Hierarchy
- **Headline** (700, `1.85rem`, 1.2): Page titles; tight `-0.03em` tracking gives them authority without becoming promotional.
- **Title** (650, `1.15rem`, 1.35): Section and panel headings.
- **Body** (400, `1rem`, 1.5): Instructions, descriptions, and primary content; explanatory passages generally stay within 42–46rem.
- **Label** (600, `0.9rem`, 1.4): Form labels and control names. Use the shared `--label-ink` color: deep blue (`#24465c`) in light mode and pale blue (`#c3e0f2`) in dark mode for strong contrast against page and form surfaces.
- **Operational micro-label** (700, `0.68–0.78rem`, tracked uppercase): Rarely used for current location, status groupings, and compact metadata.

**The List Group Rule.** Category headings above task lists, tool directories, hub lists, and task steps use compact uppercase type (0.8125rem, 700 weight, 0.05em tracking) in the semantic label color. Item titles stay in sentence case. Leave more space between groups than between their rows, and omit the first row's divider so a heading cannot read as another item.

**The Plain Language Rule.** Typography supports direct task language. Do not substitute oversized numbers, decorative type, or jargon for a clear heading and next action.

Secondary and onboarding disclosures show a right-aligned chevron pointing down when closed and up when open, with a tinted hover background and visible keyboard focus. Flex layouts must not hide the only expansion indicator.

## Layout

The signed-in workspace uses a two-column shell: a `16.5rem` primary sidebar and a fluid content region. Content pages use `1.75rem` horizontal padding and expand beyond the default `64rem` page width only when the task requires tables, dashboards, or multi-column operational content.

Spacing follows a compact quarter-rem rhythm, with `0.5–0.75rem` inside controls, approximately `1rem` inside panels, and `1.5–2rem` between major task groups. Grids use `minmax()` and `auto-fit` so they collapse according to content rather than fixed device categories.

At `860px` and below, the workspace becomes one column, the sidebar becomes a horizontally scrollable primary navigation strip, contextual navigation stacks, overlays return to document flow, and three-column Home choices become a vertical sequence. Help icons are `1rem` circles with expanded invisible click targets: `1.5rem` for fine pointers and `2.75rem` for coarse pointers.

Product brief actions distinguish “Regenerate from saved pages” (replaces generated text but preserves saved edits and locked sections) from “Fetch website and rebuild brief” (fetches the live site and confirms replacement).
Keep regeneration's description beside its button in a shared action row, wrapping within that group on narrow screens, and associate it with `aria-describedby`.
Tool-directory group jumps highlight the group containing the current route, alongside the current destination. Anchor jumps do not change that route-based highlight. Mark the group with `aria-current="location"` and the destination with `aria-current="page"`, including a blocked current destination.
Setup progress uses the standard “Go-to-market and growth map” destination under Strategy → Launch, not a duplicate link above the directory.
Known incomplete required tools use a subtle warning-surface background tint, including blocked tools. Optional, complete, loading, and unavailable statuses stay neutral; current-page highlighting takes precedence.
The tool directory dismisses on outside pointer interaction or Escape; Escape returns focus to its summary when focus was inside.
Completion labels inside connection category tabs use green Complete and warm Incomplete status badges with their own theme-aware surfaces, retaining readable contrast on a selected tab.
CSV import forms offer header-only downloadable templates and required-column guidance generated from the server's import contracts (including Stripe and PostHog). Import stays disabled until a non-empty selected file finishes loading; stale reads cannot re-enable a replaced or cleared file. Templates are starting points, not sample records; row values are still validated by the importer.
Workspace navigation expands the clicked sidebar branch immediately, before the route resolves. A shared route-loading boundary preserves the workspace shell during cold loads. Setup progress and Continue setup share concurrent API reads instead of issuing duplicate request batches; post-save advancement always requests fresh data.
Continue setup links distinguish the muted, regular-weight action label and required qualifier from the bold, accent-colored destination. The complete phrase remains one accessible link.
The main website is editable in Onboarding and Website pages only. Its display in Revenue tracking links to the main website editor in Website pages, including when the URL is missing.
Hub pages display their description once, directly below the page heading. Setup uses the progress rail's single Continue destination rather than a duplicate guided link or a competing Start here block; the tool directory remains available.
Website pages distinguishes page-only re-crawls from cross-page strategy updates. Each strategy button has adjacent, programmatically associated scope text: saved pages rebuild only the product brief, buyer profiles, and positioning without crawling; whole-website refresh also attempts broader strategy pages and updates product details, business type, and channels, with overwrite confirmation. Neither launches campaigns or changes the live website.
Website-update help uses three short statements: when pages are fetched, what strategy generation changes, and what Exclude/Remove do. The required Main website appears first on its own tinted surface, sharing ProductProfile.productUrl with onboarding. Subpages come from the bounded same-host crawl; existing competitor references sit in a separate disclosure. The main page has no Remove or Exclude controls, and the server enforces that protection. Subpage Edit changes the URL, title, and saved text without changing the live website. Manually edited text is visibly identified, preserved by whole-site crawls, and used only as unverified drafting input. Remove clears saved content while retaining the URL in Removed pages; Re-crawl and restore fetches only that URL, and Restore manually opens its editor.
Connections keeps category tabs and adds provider/import-method subtabs to every category with alternatives. Show one option at a time, preserve input state when switching, and reuse shared keyboard navigation. Required categories show Complete/Incomplete from their slot readiness; optional categories do not imply a launch requirement. “Choose a connection” opens the corresponding slot's option, favoring its current source. Compact overview rows place connection and “Import CSV” buttons together; the CSV button opens the slot's CSV subtab rather than an embedded form. Explain vendor API limitations as vendor limitations, with available automated alternatives and approval requirements.
Product brief sections say “Based on your website” for website-backed text and “Check this draft” when the website could not confirm it, with an instruction to correct inaccuracies. Citations are “Pages used,” not implied proof of unconfirmed statements.

## Elevation & Depth

The system is mostly flat. Borders, surface tone, and spacing define structure. Small `0 1px 0` shadows may separate stable panels from the page, while larger soft shadows are reserved for overlays, dialogs, authentication shells, and temporary tool directories.

### Shadow Vocabulary
- **Panel Hairline** (`0 1px 0 rgba(22, 21, 19, 0.03–0.04)`): Minimal separation for stable cards and lists.
- **Overlay Lift** (`0 18px 38px rgba(22, 21, 19, 0.16)`): Tool directories and floating operational surfaces.
- **Dialog Lift** (`0 16px 40px rgba(22, 21, 19, 0.18)`): Focused modal or dialog content.

**The Flat-by-Default Rule.** Stable content uses borders and tonal layering. Noticeable shadows indicate temporary elevation or protected focus.

## Shapes

Controls use a restrained `0.4–0.55rem` radius. Operational panels use `0.75–0.85rem`; large shells may use `1rem`. Pills (`999px`) are reserved for compact navigation, tabs, roles, and status-like controls. One-pixel warm borders are the default separator. Avoid nesting rounded panels when spacing or a divider communicates the relationship more clearly.

## Components

### Buttons
- **Shape:** Compact rounded rectangle (`0.45rem`) with `0.5rem 0.95rem` padding.
- **Primary:** Control Room Green background, white text, matching border.
- **Hover / Focus:** Deepen the green on hover; retain visible browser-compatible focus indication.
- **Secondary:** Canvas Callout background, Near Black Ink, and Control Rule border distinguish actions from Clean Sheet input fields. Hover blends 16% accent into the surface and uses an accent border in both themes. Secondary action links use the same treatment; specialized tabs, help icons, and calendar controls retain their own styles.
- **Keyboard focus:** Buttons, links, and disclosure summaries use a two-pixel accent outline with a two-pixel offset.
- **Metric help:** Place dashboard metric info buttons in the top-right corner of their cards, reserving heading space so text and help targets do not overlap.
- **Results:** Overview, Product, and This week share section navigation, including their tool pages. Overview owns the full metrics view (date range, data mode, and dashboard tabs); Home shows only a short headline summary linking to it. Show stored metrics with the reporting period, data mode, and source; distinguish unavailable values from measured zero. Product opens its tool directory at the top. This week shows current performance, human-review work, and accepted moves without inventing recommendations or executing work.
- **Sidebar depth:** Keep the nine primary destinations visible (Admin appears only for operators with Advanced mode). Nest the active area's hubs beneath their parent, then reveal only the current hub's immediate tools. Indentation and a one-pixel guide identify ancestry; preserve motion and role filtering and the same hierarchy on mobile.
- **Automatic funnel:** Read-only acquisition analysis loads automatically for all workspace members, including viewers. Cache calculations for at most one minute, recheck membership before serving cached data, and show failures with a retry instead of disguising them as empty data.
- **Disabled:** Preserve the label, reduce opacity to `0.65`, and use a non-action cursor.

### Tabs and Compact Navigation
- Use pill-shaped buttons with roving keyboard focus.
- Page sections and nested views use tab rows attached to their content panels. Nested tabs are smaller, with a clear top marker on the selected view; unselected tabs stay flat. Keep each row on one horizontally scrollable line at narrow widths. Input-method switches such as Upload file / Paste text remain segmented controls.
- Primary navigation names user goals: Home, Growth map, Next steps, Chat, Grow, Results, and Setup.

### Cards / Containers
- **Corner Style:** `0.75rem` for operational panels and `1rem` for high-level shells.
- **Background:** Clean Sheet on Warm Paper.
- **Shadow Strategy:** Flat by default; optional Panel Hairline only.
- **Border:** One-pixel Warm Rule.
- **Internal Padding:** Approximately `0.9–1.2rem`.

### Inputs / Fields
- **Style:** Clean Sheet background, Control Rule border, `0.45rem` radius, full available width.
- **Focus:** Preserve a strong visible focus indicator and accent relationship.
- **Error / Disabled:** Errors use Action Red and `role="alert"`; disabled controls remain legible and visibly inactive.

### Navigation
- Grow opens with named channel choices and one-line descriptions. Keep the full catalog under All tools by channel. Do not present an arbitrary tool as a universal next step. A tool's requirement names its scope, such as Required for cold email; contacts may come from connected Clay or Apollo search, or an optional CSV import.
- A destination uses the same full catalog name in navigation, headings, breadcrumbs, document titles, search, Recent, and Pinned. Basic and Advanced modes change visibility, not names. Saved Recent and Pinned labels resolve against the current catalog; former abbreviations remain search aliases.
- The header uses a dark evergreen field with light text.
- Workspace navigation keeps the nine primary destinations visible (Home, Growth map, Next steps, Chat, Grow, Launch, Results, Setup, Admin). Admin is for operators only and stays out of the founder/Basic sidebar. Specialist routes stay in contextual directories.
- Current location is explicit. Active links use the accent fill and `aria-current="page"`. Selected navigation descriptions use the full on-accent foreground. Hover and keyboard focus preserve that contrast and override generic button styles.
- At widths up to 860px, page search stays visible beside a Menu disclosure so pages start near the top. Nested destinations, pins, and customization remain inside the menu. Escape closes it and returns focus; choosing a destination closes it. Desktop keeps the sidebar visible. Keep search and shortcut dialogs outside the collapsible content so keyboard search works while the menu is closed.
- Tool-directory rows show completion separately from requirement. Requirements reuse `web/lib/setupProgressRail.ts` for go-to-market steps and the server's `src/validationAndReleaseChecks/gtmCompleteness/catalog.ts` for the current plan; `web/lib/workspaceToolStatus.ts` combines these sources without its own required-step list. Both required and optional assets say “Complete” or “Incomplete”; saved drafts needing confirmation or approval stay incomplete with an explicit note. Product brief also needs non-empty website-backed facts, using the same predicate as Positioning; locking a hypothesis alone cannot make it complete in the directory. Missing prerequisites say “Missing prerequisite” and link to their destination using its exact navigation label and capitalization. Keep the blocked destination disabled, but prerequisite links independently actionable. Optional assets may be skipped, account tools say “As needed,” and failed reads say “Status unavailable,” never “Incomplete.” Progress reloads automatically each time the directory opens. Show “Try again” only after a load failure, not a routine refresh action.
- Revenue tracking separates AI assistant, Manual setup, GitHub setup, and Verify setup using the shared accessible page tabs. Default to AI assistant; keep the prompt, implementation instructions, and automation controls in separate panels, and matching results and recovery links in Verify setup. Each setup method links to verification without presenting alternative methods as consecutive required steps.
- Revenue tracking requires known Product events and Revenue sources from Connections, including API versus CSV. The same source configuration drives manual instructions, AI/GitHub prompts, and the three-source check. CSV setup describes individual event/customer exports, not API syncs; aggregate exports cannot verify customer identity. Missing selections block directory navigation and direct setup pages with a Connections link. Verification only counts successful imports from the selected providers and methods and never carries completion forward to a missing or failing source configuration.
- `web/lib/workspaceToolDependencies.ts` defines navigation prerequisites matching the backend's generation checks. Dependent destinations remain unavailable while checks load or prerequisites are missing, with a visible reason and `aria-disabled`. Do not infer dependencies from menu position or the setup rail's recommended order.

### Disclosures
- Sidebar channel groups use sentence-case text, a full-row target, and a right-aligned chevron. Keep them transparent at rest; hover and focus indicate interaction without boxed uppercase headers.
- Results keeps date and data filters directly beneath its metrics heading, with a short scope description. Show period and data availability beside the controls; comparison, freshness, units, and a single evidence link belong in Data details and sources. Describe funnel losses with counts and named customer actions.
- Use native `details` and `summary` for optional settings, analytics details, and tool directories.
- Keep required next actions outside closed disclosures.
- Deep links into disclosed content must open the containing disclosure and bring the target into view.

### Async States
- Loading copy names the content being loaded.
- Errors explain the failed content and expose an in-place retry when recovery is possible.
- Success messages use status announcements without stealing focus.
- Empty states explain what is missing and identify the next useful action.
- Full-page loading and recoverable error states use the shared `PageLoadingState` and `PageErrorState` primitives.
- Fields with help use `HelpField` from `inbox/InboxHelpTip`: an explicit label points to the input, and the help button sits beside the label. Never put a help button inside an implicit field label; it can steal the input's accessible name. Custom compound fields must provide the same explicit association.

## Navigation IA change process

When adding, renaming, or moving a workspace page, follow the checklist in `docs/UX_PAGES_OVERVIEW.md` §13 (IA change process). That section covers placement, labels, keywords, page chrome, empty states, CI structure checks, when a tree test is required, and the short D1–D11 / P1–P9 rules. Label vocabulary: `docs/navigation/label-vocabulary.md`. Nav source of truth: `web/lib/workspaceNav.ts`. Do not invent a parallel menu or a second header system.

## Do's and Don'ts

### Do:
- **Do** keep the current goal and next action visible before specialist options.
- **Do** update `workspaceNav.ts` and the UX pages overview when primary items or hubs change; run nav structure checks.
- **Do** use semantic tokens from `web/app/globals.css` instead of literal colors in components.
- **Do** preserve keyboard behavior, focus visibility, `aria-current`, alerts, and status announcements.
- **Do** use native disclosure and form semantics before custom interaction code.
- **Do** verify long names, empty data, failed requests, viewer permissions, and narrow layouts.

### Don't:
- **Don't** restore a page catalog as primary navigation; specialist routes belong behind progressive disclosure.
- **Don't** turn Home into an inbox or dense analytics wall.
- **Don't** use cards as generic page scaffolding when a divider or simple section is clearer.
- **Don't** use semantic warning, danger, or success colors decoratively.
- **Don't** add shadows to stable content merely to make it feel designed.
- **Don't** hide required setup, errors, or permissions behind a closed disclosure.

### Work and recommendations
- AI prepares analysis, findings, and draft changes from available workspace evidence. Recommendations must offer that preparation directly instead of assigning generic research to founders. Reserve human actions for specific approvals, account access, missing inputs, and decisions; never label preparation as completed external execution.
- Business summary shows the narrative and supporting metrics, then links to the centralized Next steps page. Growth recommendations live under AI work there; each recommendation is h3 and prepared emails are an indented h4 subgroup. Concerns use Needs attention.
- Next steps at `/inbox` owns AI work, Your decisions, Scheduled, and Setup. Your decisions is the default so existing task links retain their meaning. Results and Summary link to the queue. Home shows a small preview of the highest-priority work and links to the full queue. Growth map describes stages and links to Setup; old Setup coach bookmarks redirect there.
- Action tracking owns accepted work. Action report, Action tracking, and Follow-up share `ActionWorkflowNav`, sourced from the navigation catalog.
- This week keeps its distinct week-to-date metric summary and links to the action workflow. Overview focuses on measurement.
- Results section navigation owns Product and This week links; the overview comparison shortcut must not repeat those destinations.

### Provider workflows
- `ConversionUploadControls` owns the common draft notice, upload button, and blocking reasons for Google, Microsoft, LinkedIn, and Meta. Provider pages own their mapping fields, approval forms, and requests.
- `ConversionUploadSummary` renders the common recorded result for Google, Microsoft, and LinkedIn; Meta retains its distinct match breakdown.
- `ProviderInstructions` renders provider-authored numbered steps in supplied order across ad actions, conversions, kits, exclusions, and lead imports. Do not maintain separate copies of this list markup or its instruction type.
- Provider action and conversion pages reuse `PageLoadingState` and `PageErrorState`; optional loading titles preserve the page context.

- Growth checks belongs to Grow as its own hub (not under Cold email or any channel). Partner reports is a Reports tab within Partners and affiliates, with the old URL redirecting to that tab.
- Setup at `/configure` uses `SetupAreaTabs`: Connections & tracking, Go-to-market, Account, and Checklist. Show one category at a time with plain tool rows; keep the checklist in its tab and omit the duplicate directory bar on this landing page. Preserve role-filtered navigation, advanced tools, and saved tab/section links.
- Setup's sidebar shows Go-to-market planning directly at `/channel-settings`, without a Go-to-market expander or overview link. `/strategy` redirects there; other strategy tools remain available in Setup and advanced navigation.
- Form status belongs directly under Grow in both navigation modes. Its map uses a compact progress row and an Explore selector with Current step, Fit map, and Options; layout/filter settings stay inside Options.
- Workspace task pages use the sidebar for navigation. Do not append automatic Next/Related footers or generic shortcut strips. Keep links that resolve a prerequisite, error, review, or concrete task action.
- Results places the reporting form's requirement/completion status at the right edge of the Metrics and trends heading row. Sidebar section toggles use the same foreground color as other navigation labels.
- Server-side tracking uses Overview, Install tracking, Collection settings, and Consent & events tabs. Overview owns delivery counts and the next setup action; installation details, key rotation notes, optional custom domains, and protocol explanations use local disclosures. Keep delivery pauses, blockers, consent rules, permissions, and form values intact across tabs.
- Results period totals follow the reporting filter. Current-month budget pacing is separately labelled and collapsed; live freshness and work counts retain their current-status meaning.
- Google Tag Manager lives under Connections & tracking with Connection, Health report, and Container plan tabs. Keep credentials out of reports, show missing measurements explicitly, and separate manual JSON export from guarded live publishing.

### Task-focused page composition

- Separate peer jobs such as results, configuration, creation, and delivery with `TaskSections`. Keep form panels mounted so switching views preserves drafts. Preserve hash links, legacy field/heading targets, and Back/refresh behavior. Use a labeled select for a long set of independent providers or drafts; retain simultaneous results when comparison is the task.
- Large collections need visible scope and count, search, and bounded pages. Keep saved and unsaved edits independent of the current slice. Reports show a useful answer initially; do not close every result section.
- Shared headers do not add arrival-history banners or generic next-step shortcuts. Keep actual prerequisite, recovery, consequence, and approval information at the relevant action.
- Sidebar task groups reveal the current route's group. Manual expansion is scoped to the current destination so navigation cannot strand the new page in a collapsed group.
- Role-specific forms follow established role rules or authoritative capability flags. Read-only users can inspect status without being offered writes that the server denies.
- Grid children and forms must shrink at narrow widths (`minmax(0, 1fr)` / `min-width: 0`); long buttons wrap within their container. Verify populated content and expanded panels, not just empty pages.

### Action availability

- Permission and readiness are separate. Approval, publish, upload, assignment, and execution controls require a saved eligible target and the appropriate current state. Keep creation/setup available and show a concrete prerequisite or recovery path instead of a premature mutation button.
- Use stored exact approval readiness for billing actions, including the selected price and existing-customer scope. Publishing follows draft selection → approval → execution; changing draft/channel/mode requires approval of that configuration. Server checks remain authoritative.
- An empty history does not imply there is no draft. Read the source collection; keep missing/failed prerequisite data distinct from a confirmed empty result. Never infer a winning experiment from a conversion-rate maximum.
