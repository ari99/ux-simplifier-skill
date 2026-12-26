# UI gate

A UI change is **not done** until this gate passes, unless the change is copy-only. Code review and unit tests do not count as a visual pass. The agent runs this gate to completion. Do not wait for a human to review screenshots, click through the page, or sign off.

Ordinary runs read this file and [CHECKLIST.md](CHECKLIST.md). Open the live product `DESIGN.md` or complexity budget only when a checklist row needs the actual visual rule or limit. Do not open the saved catalogs, NN/g articles, or the other UI skills.

Limits come from the product complexity budget. Colors, type, and spacing come from `DESIGN.md`. Do not restate or loosen them here.

On Launch Operator, use the seed accounts, ports, and `docs/ui/review/` path below. On another product, follow that product's local browser-testing rule and review folder.

## Triggers

Use this same gate for all three:

1. **After a UI change** — any change under `web/` that affects a page, unless the change is copy-only.
2. **On demand** — the user asks to review a page, pattern, or screenshot.
3. **Existing keep pages** — a pass over the keep pages. That is still this gate, not a second skill.

A change is copy-only when the only page-affecting edits are user-visible words. Layout, class names, structure, state, forms, navigation, and styles are not copy-only. A word-only change in a shared owner is still copy-only.

On a copy-only change: change the words, read the diff, and stop. Do not open the page, start the app, capture screenshots, score the checklist, save a review, or run related unit tests. If a test asserts the old words, update that one test and run that one file.

Do not start `ux-simplifier` for an ordinary page check. Use that skill only for a full-product reorganization.

## Procedure

### 1. Start the app with seed data

Follow the local browser testing rule: Postgres up, `npm run db:setup`, `npm run db:seed`, then `npm run dev` (web on 3000, API on 3001). Check `curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/` returns 200.

For a workspace page, capture the populated workspace by default:

- populated: Team Stats `00000000-0000-4000-8000-000000000101`

Also capture the empty onboarding workspace `00000000-0000-4000-8000-000000000102` only when the change is about empty, first-run, or onboarding state, or when the populated workspace cannot show the changed state.

### 2. Choose the routes

Start from the routes the change touched, or the named review routes.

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

### 3. Capture and run deterministic checks

From the repo root:

```bash
node ~/.cursor/skills/ux-simplifier/scripts/capture.mjs \
  --route / \
  --out docs/ui/review/artifacts/<YYYY-MM-DD>-round<N>

node ~/.cursor/skills/ux-simplifier/scripts/capture.mjs \
  --login 'owner@local.test:Seed-Local-Atlas-2026!' \
  --route /workspaces/00000000-0000-4000-8000-000000000101/<page> \
  --out docs/ui/review/artifacts/<YYYY-MM-DD>-round<N> \
  [--state 'Empty form errors=main form button[type=submit]'] \
  [--flow 'Pick then confirm=main .plan-card -> main .confirm-open'] \
  [--click 'main .button-primary']
```

The old path `~/.cursor/skills/lean-ui-gate/scripts/capture.mjs` still runs the same script for older milestone commands.

The script uses Playwright and axe-core. Ordinary capture writes one full-page PNG per route × phone/desktop, plus one desktop shot of each extra tab. It also writes a `<slug>.checks.json`, prints a Markdown table, and exits 1 when any check fails.

Default signed-in capture is customer view, light theme, widths 375 and 1440. Widen only when the change needs it:

- dark theme: add `--schemes light,dark` for a CSS, theme, or visual-system change
- staff view: add `--views customer,staff` when staff pages, hidden navigation, or staff-only controls changed
- empty workspace: add the onboarding workspace route for an empty or first-run change
- extra tabs: leave tabs on. The script captures extra tabs once, at desktop light, not on every width, theme, or view

Pass `--state` or `--flow` only for safe controls. Never click payment, launch, send, or delete buttons.

Keep the existing deterministic checks: console errors, failed requests, one title, intro length, filled buttons, form fields, guessed values, result place, contrast, focus, overflow, click feedback. Contrast and focus stay in the capture script. Do not add a separate accessibility review.

### 4. Score the screenshots against the checklist

Review each captured screenshot against [CHECKLIST.md](CHECKLIST.md). Judge what is visible. Do not review from source code. Score the dark-theme row only when dark screenshots were captured. On an ordinary light-theme run, record dark theme as not measured.

The checklist includes the screenshot checks the old gate missed: current state, matching actions, success versus blocker, helper clutter, choice status, finished-action destination, page organization, and template match across pages that share that pattern.

Tag every finding as **Blocker** or **Polish**. Any Blocker fails the gate. Any deterministic failure is a Blocker.

The running agent reviews the screenshots and scores the checklist. A separate agent may do that scoring when the host can show it the images. Give any reviewer only the screenshots, the page's job in one sentence, the checklist, and this rubric. It must not see the diff or source.

If a separate image-capable agent is not available, the running agent reviews the screenshots itself as a separate pass. Record `Reviewer: agent`.

Do not pause, skip, or fail the gate because a human has not looked at the page.

### 5. Fix and repeat, at most 3 rounds

Fix the Blockers that belong to the change, including shared-owner fixes, then re-run steps 3 and 4 into a new `round<N>` folder. Stop after round 3 in this session and report what is left.

### 6. Save the review file

Write `docs/ui/review/<YYYY-MM-DD>-<route-slug>.md`. Include:

- routes opened, including any shared-consumer sample
- shared pattern sampled, or `none`
- views, sizes, themes, states, and the artifact folder of each round
- the deterministic table per round
- checklist findings per screenshot (Blocker vs Polish) with evidence
- open blocker count (must be `0` to pass)
- findings: what failed, what was fixed (file), what was deferred
- three separate status lines:
  - **Implemented:** yes/no
  - **Browser checked:** yes/no, with round and date
  - **Tested with people:** yes/no. `no` does not fail the gate.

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
