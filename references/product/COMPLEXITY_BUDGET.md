# Workspace complexity budget

Hard limits for workspace UI. A change that goes over a limit is not done, even if it works.

## Limits

| Area | Limit | How it is checked |
| ---- | ----- | ----------------- |
| Sidebar | At most 5 top-level items, at most 2 levels; Pinned (at most 5, user-chosen) and Recent do not count | CI: `tests/complexity-budget.test.ts` (item count) and `WorkspaceSidebar.test.tsx` (rendered items, no nested menus) |
| Tabs | At most 5 tabs per page, except a page listed in `PAGE_TAB_EXCEPTIONS`; no tab bar inside a tab bar | CI counts tabs per page; nesting is checked in visual review (`lean-ui-gate`, `LX-001`) |
| Buttons | Exactly one filled (primary) button per screen area | Visual review (`lean-ui-gate`) |
| Text | Page intro at most 25 words | Visual review (`lean-ui-gate`); rewrites in `LX-030` |
| Forms | At most 7 visible fields before "More options" | Visual review (`lean-ui-gate`); rewrites in `LX-031` |
| Choice overload | At most 12 visible interactive controls (links, buttons, tabs, fields) inside `main` above the fold; when a page has 2+ visible sections, each section has a heading | Visual review (`lean-ui-gate`) |
| Links | No menu, breadcrumb, search result or in-page link points at a redirect-only URL | CI: every menu destination is checked for a redirect-only page; links resolve through `finalWorkspacePath` (`web/lib/workspaceRouteRedirects.ts`, kept in step with the redirect pages by `tests/workspace-route-redirects.test.ts`); the seed-data crawl `tests/e2e/specs/linkCrawl.spec.ts` fails on any link that redirects, 404s or lands on an "unavailable" page |
| Pages | Every workspace page folder has a row in [`PAGE_DECISIONS.md`](PAGE_DECISIONS.md); every `keep` page names one of the five templates (`web/lib/pageTemplates.ts`, `LX-033`) | CI: missing, extra or invalid rows, and keep rows with no or an unknown template, fail |

The numbers live in code in `web/lib/complexityBudget.ts` (`COMPLEXITY_BUDGET`); the checks are in `web/lib/complexityBudgetChecks.ts`. Change both files and this table together.

## Known debt (shrink-only)

Today's product is over some limits. Each overage is recorded in `web/lib/complexityBudget.ts` with its current value, a reason, and the milestone that removes it. The check fails when:

- the product grows past the recorded value (for example a new sidebar item, a new tab, or a new menu link to a redirect page);
- the product shrinks below it (lower the recorded value in the same change);
- the product is back within the limit (delete the debt entry).

Do not raise a debt value to make a change pass. Remove something instead.

None today. Menu links to redirect pages (`REDIRECT_NAV_LINK_DEBT`) were removed by `LX-023`.

## Tab exceptions

These pages may go over the 5-tab limit, up to the recorded count. A page that is back at 5 tabs or fewer must be removed from the list. Any other page over 5 tabs still fails.

| Page | Max tabs | Reason |
| ---- | -------- | ------ |
| `/integrations` | 7 | Ads, traffic, support, and research are separate connection jobs. |

## Running the check

`npx vitest run tests/complexity-budget.test.ts` (also part of `npm run check`).
