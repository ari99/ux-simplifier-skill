# UI gate

Run this gate only when the user specifically asks for a visual review, page review, redesign check or recheck, or names this gate or its skill. A code change, however visual, never triggers it, and neither does milestone or project text. When the gate does run, the reviewed work is **not done** until it passes. A code-review request such as `/check-changes-twice` does not run this gate. Code review and unit tests do not count as a visual pass. Do not wait for a human to review screenshots, click through the page, or sign off.

There are two paths:

- **Scoped visual change** is for a requested check of a specific change. It is a short regression check of the changed customer routes.
- **Whole-page review** runs only when the user asked to review a page, redesign, “all” or “each” page, or a fresh recheck.

Read this file once. On a scoped change, read [CHECKLIST.md](CHECKLIST.md) only for the changed region. Read [PAGE_COMPOSITION.md](PAGE_COMPOSITION.md) for a redesign, an explicit page review, or a composition finding. Apply the checklist within the requested scope. For a design review, establish the visual standard from the live product guidance and relevant approved examples. Consult the complexity budget for specific limits. During scoring, use the live local rubric. Reserve the archived catalogs for skill maintenance and Impeccable for design work.

Limits come from the product complexity budget. Colors, type, and spacing come from `DESIGN.md`. Do not restate or loosen them here.

On Launch Operator, use the seed accounts, ports, and `docs/ui/review/` path below. On another product, follow that product's local browser-testing rule and review folder.

## Triggers

The user asking is the only trigger, for example:

1. **A page, pattern, or screenshot** the user asks to review.
2. **A change** the user asks to check visually.
3. **Existing keep pages** — a requested pass over the keep pages. That is still this gate, not a second skill.

Otherwise skip this gate. Do not open the page, start the app, capture screenshots, score the checklist, or save a review. Word-only copy changes also skip related unit tests. If a test asserts the old words, update that one test and run that one file. Other changes still run the relevant tests.

Do not start `ux-simplifier` for an ordinary page check. Use that skill only for a full-product reorganization.

## Procedure

### 1. Start the app with seed data

If `http://localhost:3000/` and `http://localhost:3001/` already return 200, keep the running app. Do not reseed unless the changed page needs fixture data the running seed does not show.

Otherwise follow the local browser testing rule: Postgres up, `npm run db:setup`, `npm run db:seed`, then `npm run dev` (web on 3000, API on 3001). Check `curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/` returns 200.

For a workspace page, capture the populated workspace by default:

- populated: Team Stats `00000000-0000-4000-8000-000000000101`

Also capture the empty onboarding workspace `00000000-0000-4000-8000-000000000102` only when the change is about empty, first-run, or onboarding state, or when the populated workspace cannot show the changed state. Changing onboarding files is not by itself a first-run change.

### 2. Choose the routes

Start from the routes whose appearance changed or the requested review scope. For an explicit review, assess the current UI even if there is no diff. For review-only requests, report findings without editing the app.

**Scoped visual change.** This is the default after an ordinary implementation. Capture and review only the customer-visible routes whose appearance changed, plus one shared-consumer sample when a shared owner changed. Use one capture command for that whole set. Use the default customer view, light theme, and 375 and 1440 screenshots. Look at the changed region. Stop on automated check failures and obvious layout breaks in that region.

Skip a hidden staff route when any customer-visible or public route also changed. Open a hidden route, in staff view, only when that hidden page is itself the change, or when the user asked to cover staff pages. Do not capture the customer “page is hidden” notice.

Open extra states only for controls the change added, removed, or restyled. Do not open More options, Budget and fees, or every closed disclosure to be complete. Do not inventory closed panels, do not recapture unaffected routes, and do not treat capture leads as required states. After a fix, recapture only the routes whose rendering changed. On a resumed chat, reuse the existing artifact folder and re-check only routes that changed after the last look.

Do not start a second live click-through after the screenshots. The screenshot review is the browser check. Open the page live only when a changed control’s behavior cannot be seen in the default screenshot.

**Whole-page and multi-page requests.** Use this only when the user asked to review a page, redesign, “all” or “each” page, or a fresh recheck. For visual redesigns, apply Impeccable during design, then verify that work here. Build one coverage table before capture and reuse it in the saved review. Reconcile the project’s visible navigation and route inventory with the user's requested audience, pages and exclusions. Include alternate destinations reached through tabs or query parameters, signed-in landing pages and relevant empty or populated variants. Track distinct pages separately from URLs, fixture variants and redirects. A user screenshot identifies a concern within the stated scope. It does not narrow a broader request. Pass `--inventory` on capture for this pass.

For “all”, “each” or a fresh recheck, open every distinct requested page in this pass. Shared-consumer sampling below covers additional regression checks or identical repeated instances only. Preserve this inventory across pauses. Turn repeated feedback into a concrete check on each affected page.

Widen when any of these is true:

- a failed checklist row is marked **shared**
- the diff changes a shared owner
- a user correction is a product-wide pattern

Shared owners include the workspace layout, `web/lib/FormField.tsx`, `WorkspacePageHeader`, navigation metadata, styles, status labels, and the five templates in `web/lib/pageTemplates.ts`.

For a shared issue:

1. Find the other keep pages that use that owner or template.
2. Open representative consumers: one other page in the same family, plus a different family when the shared owner appears there.
3. Do not open every keep page on an ordinary UI change.
4. If the same defect appears on those consumers, fix the shared owner, then recheck the original page and the sampled consumers.
5. Record any consumer left unchecked.

The gate may flag that a shared pattern is wrong across the product. It does not start a whole-site redesign during an ordinary page change. Full-product journey or sidebar reorganization stays in `ux-simplifier`.

#### State inventory

For whole-page work, start with the visible controls on each rendered page. List the distinct views they reveal **before** deciding what to capture. Add children as each tab, disclosure, editor, menu or detail view opens. Include controls below the fold, inside scroll regions and at narrow widths. Group only genuinely identical instances with the same content structure and behavior. Preserve distinct tasks even if they use the same component.

- For adjacent panels that can stay open, include a realistic combined state. Open the explanation, then the related settings and other independent actions without closing earlier panels. Inspect the resulting layout through its last control. One such sequence can cover each step. Skip unrelated permutations.
- For exclusive panels, switch between them or open, cancel and return for each. Verify what stays visible and where focus returns. Inspect validation and recovery with safe fixtures when relevant.
- Reproduce a reported failure at the supplied width and carry the same test to affected views in scope. After a redesign, follow the same tasks through their replacement controls. Record why any prior combination is now impossible.
- Never activate a consequential action for coverage. Record genuinely unavailable required states as blocked. Honor audience and scope exclusions.

### 3. Capture and run deterministic checks

From the repo root, capture every in-scope route in one command:

```bash
node ~/.cursor/skills/ux-simplifier/scripts/capture.mjs \
  --route / \
  --out docs/ui/review/artifacts/<YYYY-MM-DD>-round<N>

node ~/.cursor/skills/ux-simplifier/scripts/capture.mjs \
  --login 'owner@local.test:Seed-Local-Atlas-2026!' \
  --route /workspaces/00000000-0000-4000-8000-000000000101/<page> \
  --route /workspaces/00000000-0000-4000-8000-000000000101/<other-page> \
  --out docs/ui/review/artifacts/<YYYY-MM-DD>-round<N> \
  [--state-for '/workspaces/.../<page>::Empty form errors=main form button[type=submit]'] \
  [--flow-for '/workspaces/.../<page>::Pick then confirm=main .plan-card -> main .confirm-open'] \
  [--click-for '/workspaces/.../<page>::main .button-primary']
```

The old path `~/.cursor/skills/lean-ui-gate/scripts/capture.mjs` still runs the same script for older milestone commands.

The script uses Playwright and axe-core. Ordinary capture writes one full-page PNG per route × phone/desktop. It also writes a `<slug>.checks.json`, prints a Markdown table, and exits 1 when any check fails.

Default signed-in capture is customer view, light theme, widths 375 and 1440. Widen only when the change needs it:

- dark theme: add `--schemes light,dark` for a CSS, theme, or visual-system change
- staff view: add `--views staff` for a hidden page that is itself the change, or when the user asked to cover staff pages. Do not add staff view for a customer-page change that also touched a hidden file
- empty workspace: add the onboarding workspace route for an empty or first-run change
- extra tabs: add `--tabs` when the change affects tabs. Whole-page `--inventory` enables tab capture by default. Tabs are captured once, at desktop light, not on every width, theme, or view; use `--no-tabs` to override when the required states are captured another way.

With multiple `--route` values, use `--state-for '/route::Name=selector'`, `--flow-for '/route::Name=selector -> selector'`, or `--click-for '/route::selector'` to bind each interaction to its exact route, including any query string or fragment. The script rejects unscoped `--state`, `--flow`, or `--click` on a multi-route command. Do not retry the same selector on unrelated routes.

For a whole-page pass, also capture the reported viewport when known. Compare the actual tabs and disclosures with the captured states. Use explicit routes or safe selectors at phone, desktop and reported widths. Each `--state` starts over. Use one `--flow 'Review=... -> ... -> ...'` for a sequence and confirm that the intended panels actually coexist in the last image. Separate images of isolated panels cannot prove that. Check nested scroll regions and lazy-loaded content in the browser. Use safe fixtures where possible. Record unavailable states without making live changes.

On a whole-page pass, reconcile the script’s `--inventory` leads and per-image `metrics.reviewControls` with the inventory. These hints use visible semantic controls only. Check custom controls, nested views, repeated labels and dialog triggers manually. Resolve prompts with evidence or an explicit scope or exclusivity reason. On a scoped visual change, those leads are optional unless the change altered that control. Inventory leads add no clicks beyond the tab capture described above. A successful script exit only covers automated checks.

Pass `--state` or `--flow` only for safe controls. Never click payment, launch, send, or delete buttons.

Keep the existing deterministic checks: console errors, failed requests, one title, intro length, filled buttons, form fields, guessed values, result place, contrast, focus, overflow, click feedback. Contrast and focus stay in the capture script. Do not add a separate accessibility review.

On a scoped change, a complexity-budget failure is a Blocker only when this change added the extra fields, buttons, or controls. Record a pre-existing over-limit page and leave it. Do not open a disclosure to recount fields.

### 4. Score the screenshots against the checklist

**Scoped visual change.** Inspect each captured screenshot once. Judge the changed region at 375 and 1440. A Blocker is a failed automated check caused by this change, a broken or unreadable changed region, a wrong changed value, or a missing heading the change introduced. Record polish and pre-existing issues outside the changed region. Do not fix polish, do not score section 5 of the checklist, and do not run a composition critique.

**Whole-page review.** Start with the checklist composition rows. On a redesign or explicit page review, also use the [render critique](PAGE_COMPOSITION.md#4-critique-the-render-independently). Compare what should lead with what actually draws attention. Trace the reading order and judge the content, grouping, alignment and transitions in the changed regions. Identify the weakest region and explain what needs changing or why it holds up. Record all findings even if one is enough to fail the page. Do this without waiting for a user to identify defects.

Inspect each captured screenshot once at readable scale. For a whole-page pass, inspect each page from the opening through the middle to the final controls and footer, and inspect the inside of expanded sections that the inventory requires. Scroll or use overlapping crops when a full-page image is too small. If a sticky header, overlay or crop covers a region, inspect that region separately. Judge the sequence, grouping and next action before consulting automated results. A capture count, contact sheet, shared shell or detector pass alone cannot establish visual quality.

A visual hierarchy that sends attention to the wrong task, obscures the answer or makes ownership unclear is a **Blocker**, even when every control works. Judge combined views to the same standard. During a whole-page implementation pass, fix all identified in-scope issues, including visual polish, and verify each correction. A complete screenshot inventory alone cannot establish design quality.

Review each captured screenshot against [CHECKLIST.md](CHECKLIST.md) within the path above. Judge what is visible. Do not review from source code. Score the dark-theme row only when dark screenshots were captured. On an ordinary light-theme run, record dark theme as not measured.

The checklist includes the screenshot checks the old gate missed: current state, matching actions, success versus blocker, helper clutter, choice status, finished-action destination, page organization, and template match across pages that share that pattern.

Tag every finding as **Blocker** or **Polish**. Any Blocker fails the gate. Any deterministic failure caused by this change is a Blocker.

The running agent reviews the screenshots and scores the checklist. A separate agent may do that scoring when the host can show it the images. Give any reviewer only the screenshots, the page's job in one sentence, the composition guide when the path uses it, the checklist and this rubric. It must not see the diff or source.

If a separate image-capable agent is not available, the running agent reviews the screenshots itself as a separate pass. Record `Reviewer: agent`.

Do not pause, skip, or fail the gate because a human has not looked at the page.

### 5. Fix and repeat

**Scoped visual change: at most 2 rounds.** Round 1 captures the in-scope routes. If a Blocker remains, batch the in-scope fixes, then round 2 recaptures only the routes that failed or were edited. After round 2, save `Pass: no` and stop. Do not start round 3.

**Whole-page review: at most 3 rounds.** When implementation is requested, batch the design corrections and in-scope fixes, then repeat steps 3 and 4 in a new `round<N>` folder. Reserve the final round for verification. Reopen affected pages and states after the last change to their rendering, including shared changes. A prior pass is baseline evidence only. Stop after round 3 and report unresolved or unverified items.

Missing required page or state evidence blocks a whole-scope pass. Continue with reachable pages and record the gap. Never count an uninspected capture as reviewed or claim a later visual edit was verified by an earlier screenshot.

### 6. Save the review file

Write `docs/ui/review/<YYYY-MM-DD>-<route-slug>.md`. Include:

- routes opened, including any shared-consumer sample
- for a scoped visual change, one short finding per changed route. Skip the whole-page coverage tables unless the user asked for a page review or redesign
- for whole-page work, a coverage table using the columns below. Distinguish changed and verified, inspected and kept, sampled, blocked and pending recheck. List exclusions separately. Reconcile the final summary with these rows
- shared pattern sampled, or `none`
- views, sizes, themes, states, and the artifact folder of each round
- the deterministic table per round
- checklist findings per screenshot (Blocker vs Polish) with evidence
- open blocker count (must be `0` to pass)
- findings: what failed, what was fixed (file), what was deferred
- three separate status lines:
  - **Implemented:** yes/no
  - **Browser checked:** yes/no, with round and date. A scoped screenshot review is a browser check.
  - **Tested with people:** yes/no. `no` does not fail the gate.

For whole-page coverage, fill one row per distinct page. Use the finding column to identify the intended focus, the weakest region and a concrete fix or reason to keep it. Include a below-fold observation when the page scrolls. A generated list of URLs does not fill this table. These tables are not required for a scoped visual change.

| Page and route | Widths | Sections inspected through the end | States opened | Design finding and fix or reason to keep | Disposition | Current evidence |
| --- | --- | --- | --- | --- | --- | --- |

Under each page with additional states, reconcile the inventory using the rows below. Add rows during discovery, including separate rows for combined states. Group widths only when each has an identifiable image and the same finding. Reference exact files or an unambiguous filename pattern and step. Record what was visible after opening, beyond the control label.

| Page / parent view | Required state or sequence | Widths inspected | Screenshot evidence | Visual finding | Verified, blocked, pending or excluded with reason |
| --- | --- | --- | --- | --- | --- |

Before passing, compare required rows against inspected evidence at each required width. A missing, blocked, pending or visually failed required state blocks the page and the whole-scope pass. Do not convert an unchecked state into an exclusion. Report partial coverage precisely.

End the file with this exact block so the automatic check can read it:

```
## Gate result
- Pass: yes
- Open blockers: 0
- Routes opened: <comma-separated routes>
- Shared sample: <pattern and consumer routes, or none>
```

Use `Pass: no` when any Blocker remains.

Artifacts go under `docs/ui/review/artifacts/`.

## Rules

- Do not mark UI work done on a failing gate.
- Do not wait for a human review, click-through, or sign-off to finish this gate.
- Do not review from source code. Review from screenshots.
- Report "not measured" honestly.
- Do not load the other UI skills to finish this gate.
- A correctly labeled text box can still fail if the user must guess a provider ID or conversion name.
- A finished action with no destination fails even when field counts and contrast pass.
- A scoped change stops after 2 rounds. Do not keep capturing leftover pages.
