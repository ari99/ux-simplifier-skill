---
name: lean-ui-gate
description: Visual review gate that can fail. Renders changed pages in both customer and staff views, screenshots them at 375 px and 1440 px in light and dark (plus interactive tab and custom states), runs fixed deterministic checks (console errors, failed requests, one h1, intro words, filled buttons excluding tabs, form fields, guessed values, result places, contrast, keyboard focus, horizontal scroll, click feedback), has a separate read-only reviewer report Blocker vs. Polish findings, fixes and re-runs at most 3 rounds, and saves a review file. Use before marking any UI milestone done in Launch Operator (saas_operator), when a milestone says "passes lean-ui-gate", or when asked to visually review or gate a page.
---

# lean-ui-gate

A page is **not done** until this gate passes. Code review and unit tests do not count as a visual pass. The agent that wrote the UI does not review it.

Limits come from `docs/ui/COMPLEXITY_BUDGET.md` (numbers in `web/lib/complexityBudget.ts`). Colors, type and spacing come from `DESIGN.md`. Do not restate or loosen them here.

## Procedure

### 1. Start the app with seed data

Follow the local browser testing rule (`.cursor/rules/local-browser-testing.mdc`): Postgres up, `npm run db:setup`, `npm run db:seed`, then `npm run dev` (web on 3000, API on 3001). Check `curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/` returns 200.

Pick the routes the change touched. For workspace pages, capture both states:

- populated: Team Stats `00000000-0000-4000-8000-000000000101`
- empty: onboarding workspace `00000000-0000-4000-8000-000000000102`

### 2. Capture and run deterministic checks

From the repo root:

```bash
node ~/.cursor/skills/lean-ui-gate/scripts/capture.mjs \
  --route / \
  --out docs/ui/review/artifacts/<YYYY-MM-DD>-round<N>

node ~/.cursor/skills/lean-ui-gate/scripts/capture.mjs \
  --login 'owner@local.test:Seed-Local-Atlas-2026!' \
  --route /workspaces/00000000-0000-4000-8000-000000000101/<page> \
  --route /workspaces/00000000-0000-4000-8000-000000000102/<page> \
  --out docs/ui/review/artifacts/<YYYY-MM-DD>-round<N> \
  [--state 'Empty form errors=main form button[type=submit]'] \
  [--flow 'Pick then confirm=main .plan-card -> main .confirm-open'] \
  [--click 'main .button-primary']
```

The script uses Playwright (resolved from the repo, else the npx cache; run `npx -y playwright@1.63.0 --version` once if missing) and axe-core from `node_modules`. It writes one full-page PNG per route × view × width × theme (plus interactive states) and a `<slug>.checks.json`, prints a Markdown table, and exits 1 when any check fails.

- **Views:** Signed-in runs capture both `customer` view ("Show hidden pages" off) and `staff` view ("Show hidden pages" on) by default (`--views customer,staff`), and restore the account's original setting at the end. Signed-out runs use `public`.
- **Login redirect detection:** Logins are cached in the temp folder because the API allows 20 logins per 15 minutes. If a non-`/login` route redirects to `/login`, the script drops the cached session, signs in again, and retries once; if it still lands on `/login`, it fails loudly instead of screenshotting `/login`.
- **Interactive states & flows:** After the initial load, the script clicks every visible non-selected tab in `main` (`main [role='tab']`, up to 8; disable with `--no-tabs`) and captures + checks each tab state. Pass repeatable `--state "<name>=<css selector>"` to capture single states (open a dialog, expand a section, submit an empty form to show validation errors). Pass repeatable `--flow "<name>=<step1> -> <step2>"` (CSS selectors or `url:<path>`) to capture multi-step sequences in order without reloading between steps, so the reviewer can compare step `N-1` and step `N` side by side.
- **Theme & dev chrome:** Sets the app theme through the `theme-mode` local storage key and hides the Next.js dev badge.

| Check | Pass when |
|---|---|
| Console errors | 0 (including uncaught page errors) |
| Failed requests | 0 (network failures and HTTP 4xx/5xx) |
| Page title | exactly 1 visible `h1` |
| Intro | first paragraph after the `h1` is at most 25 words |
| Filled buttons | at most 1 filled button inside `main` above the fold (active tabs `[role='tab']` and `[aria-current]` indicators are excluded) |
| Form fields | at most 7 visible fields |
| Guessed values | no visible text box asks for a conversion action, conversion goal, conversion rule, URN, or resource name unless the list could not be loaded and the field has an info icon plus `data-choice-fallback="copy"`; any other visible text box whose label or placeholder asks for an ID has an info icon explaining what the ID is and where to copy it. A dropdown, checkbox list, or radio list passes. |
| Result place | a visible import, pull, upload, or check result says where the saved rows can be seen. If they are on another page, that result region contains a link to it. A count with no destination fails. Capture the finished state with `--state` when the result appears only after the action. |
| Choice overload | at most 12 visible interactive controls (links, buttons, tabs, fields) inside `main` above the fold; when a page has 2+ visible sections, each section has a visible heading |
| Contrast | 0 axe `color-contrast` violations (4.5:1 body text) |
| Keyboard focus | first Tab lands on an element with a visible outline or ring |
| Horizontal scroll | none at 375 px |
| Click feedback | with `--click`, first DOM change within 100 ms of the click (otherwise reported as "not measured") |

Only pass `--click`, `--state`, or `--flow` for safe controls (opens a panel, switches a view, validates an empty form). Never click payment, launch, send, or delete buttons.

### 3. Independent reviewer findings

Use the first reviewer your host supports. Give it only the screenshots, the page's job in one sentence, and this rubric. It must not see the diff or source. Ask for a Markdown list/table of findings back.

1. **Cursor:** a fresh `Task` with `subagent_type: "explore"` (no edit tools), PNGs passed as `file_attachments`.
2. **GitHub Copilot (app, CLI, or VS Code agent):** a fresh sub-agent through the host's sub-agent/task tool (read-only or explore type if offered), told to view the PNG paths with its file/image viewer and nothing else.
3. **No sub-agent tool, or the reviewer cannot see images:** review the screenshots yourself as a separate pass. Before starting, stop looking at source or the diff, open each PNG with your image viewer, and score only what is visible. Record `Reviewer: self (no independent reviewer available on <host>)` in the review file. The owner approved this fallback on 2026-12-24 because they do not do visual reviews; it still fails on any Blocker.

Never skip the review or close a milestone Blocked only because the review "needs a person": one of the three options above always applies.

Review each screenshot for **visual** and **usability** criteria:

**Visual**
- **Hierarchy**: the eye lands on the page title, then the one main action.
- **Density**: short intro, no walls of text, no repeated titles or explanations.
- **Consistency**: matches `DESIGN.md` tokens and the rest of the app; dark theme is actually dark and readable.
- **Clear next step**: a first-time user can say what to do next.

**Usability**
- **Where am I? (Trunk test)**: a first-time user dropped onto the screenshot cold can tell the app name, the page name, and the current navigation section.
- **Scannable**: the main points are visible without reading paragraphs; no filler "happy talk" or instructions explaining how to use a control that should be self-explanatory.
- **Looks clickable**: links, tabs, and actions look clickable, and non-clickable labels or badges do not look like buttons.
- **Plain words**: labels use plain user language (no internal jargon) and stay consistent across pages.
- **Clear errors and feedback**: in empty-form, tab, and interactive states, errors sit near the field and say how to fix the problem, and the page confirms what happened after an action.
- **Recognition over recall** (for `--flow` sequences): compare step `N-1` and step `N` side by side; list any fact the user has to remember from the earlier screen to make a decision on the later screen. Missing context that a decision depends on (for example, "Approve" with no plan name on screen) is a **Blocker**; otherwise **Polish**.
- **Guessed values**: a first-time user must not have to invent or remember a provider ID, resource name, URN, conversion action, conversion goal, or conversion rule. If the screenshot shows a blank text box for one of those, that is a **Blocker**, even when the label is spelled correctly. Choices belong in a dropdown or checkbox list. If the value can only be copied from another product, the field needs an info icon that says what it is and where to find it.
- **Result place**: after an import, pull, upload, or check, the screenshot must say what was saved and where to see it. A message such as "Finished", "Imported 6 records", or "Read 4 rows and imported 6 records" with no destination and no link is a **Blocker**. If the rows are on the same page, the message must say they are on this page. Field counts and contrast do not catch a finished action that leaves the user with nowhere to look.

For deeper usability problems uncovered by a Blocker, point to `evaluate`, `information-architecture-navigation`, `ux-page-review`, or `ux-writing` rather than expanding this rubric.

Tag every finding as either:

- **Blocker** — breaks the page's job, hides or obscures the main action, shows broken layout/overflow/unreadable text, or leaves a first-time user stuck.
- **Polish** — minor visual or copy improvement that does not block a user from understanding or completing the task.

Every finding needs concrete evidence quoted or described from the screenshot (for example: `"two identical 'URL + Fund launch' titles at the top"`). **Any Blocker fails the gate.** Polish findings are recorded for follow-up but do not fail the gate. Any deterministic failure counts as a Blocker regardless of reviewer findings.

### 4. Fix and repeat, at most 3 rounds

Fix the Blockers that belong to the change, then re-run steps 2 and 3 into a new `round<N>` folder. Stop after round 3 in this session and report what is left (a later session may run 3 more rounds; earlier sessions' rounds do not use up this session's). A finding that belongs to a later milestone is recorded with that milestone's ID, not fixed here.

### 5. Save the review file

Write `docs/ui/review/<YYYY-MM-DD>-<route-slug>.md` (one per route, or one per batch named after the main route). Include:

- routes, views, sizes, themes, states and the artifact folder of each round;
- the deterministic table per round (paste the script output);
- reviewer findings per screenshot (Blocker vs. Polish) with evidence;
- open blocker count (must be `0` to pass);
- findings: what failed, what was fixed (file), what was deferred (milestone ID);
- three separate status lines, never merged:
  - **Implemented:** yes/no
  - **Browser checked:** yes/no, with round and date
  - **Tested with people:** yes/no (only `LX-003` sessions count)

Artifacts (PNGs, JSON) go under `docs/ui/review/artifacts/`; the review file links to them.

## Rules

- Do not mark a UI milestone done on a failing gate (any deterministic failure or any open Blocker). Do not raise a limit to pass; remove something instead.
- Do not review from source code. Review from screenshots.
- Report "not measured" honestly (for example click feedback without a safe selector); never fill a check with a guess.
- A correctly labeled text box can still fail. Count fields and check contrast do not catch a field that asks the user to guess a provider ID or conversion name. The guessed-values check and the reviewer rubric both have to look for that.
