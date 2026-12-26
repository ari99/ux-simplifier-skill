# Launch Operator UX before/after scorecard

Measurement date: 2026-12-25. The “Before” column uses the code-verified December 2026 navigation snapshot and page evidence recorded before the simplification work. The “After” column uses executable navigation tests, the LX-002 Playwright fixture report, and recorded `lean-ui-gate` captures.

| Measure | Before | After | Target | Evidence |
|---|---:|---:|---:|---|
| Sidebar items | 9 primary items | 4 regular-customer items; 5 full-access items | 4 regular / 5 full | `docs/NAVIGATION_MAP_FOR_SIMPLIFICATION.md` §15; `tests/e2e/specs/hiddenPages.spec.ts`; `tests/workspace-nav.test.ts` |
| Links visible to a new owner | about 55–60 in Basic mode | 4 top-level sidebar links; Pinned and Recent absent until populated | at most 15 including Pinned | `docs/NAVIGATION_MAP_FOR_SIMPLIFICATION.md` §15; `LX-020` in `docs/milestones/tier-1/LAUNCH_OPERATOR_SIMPLE_PLAN_AND_LAUNCH_UX_MILESTONES.md`; `tests/e2e/specs/hiddenPages.spec.ts` |
| Workspace routes in the menu | 153 workspace routes; about 115 menu links in all modes | 4 regular-customer / 5 full-access top-level destinations | 4 regular / 5 full | `docs/NAVIGATION_MAP_FOR_SIMPLIFICATION.md` §15; `web/lib/workspaceNav/navDataPrimary.ts`; `tests/e2e/specs/hiddenPages.spec.ts` |
| Redirect-only menu destinations | 25 workspace routes described as pure redirects | 0 menu destinations; 31 compatibility redirect mappings remain so old URLs still work | 0 menu destinations | `docs/NAVIGATION_MAP_FOR_SIMPLIFICATION.md` §15; `web/lib/workspaceRouteRedirects.ts`; `tests/workspace-route-redirects.test.ts` |
| Fields and clicks from `/` to a visible plan | not possible in the public flow | 2 fields (`Your website`, `Monthly budget`) + 1 `Plan my launch` click | 2 fields + 1 click | `tests/e2e/specs/publicPlan.spec.ts`; `test-results/e2e/timing-report.md` |
| Clicks from plan to launched | not possible as an end-to-end public flow | 6 measured journey clicks: Launch, Create account, Verify email, Fund and launch, Pay in test mode, Launch funded campaigns | no row target supplied | `tests/e2e/specs/publicPlan.spec.ts`; `tests/e2e/support/launchJourney.ts`; `test-results/e2e/timing-report.json` |
| Time to first text ad | not measured | 2697.1 ms (fixture desktop run) | under 20,000 ms | `test-results/e2e/timing-report.md` |
| Average intro words on kept pages | 34, 31, 29, 21 on the four worst measured folders before cleanup | 15 words average across the measured public-home (20 words) and launch (10 words) snapshots | at most 25 per page | `docs/milestones/tier-1/LAUNCH_OPERATOR_SIMPLE_PLAN_AND_LAUNCH_UX_MILESTONES.md` §2; `docs/ui/review/2026-12-20-home.md`; `docs/ui/review/2026-12-25-lx084-launch-screenshots.md` |
| `lean-ui-gate` average score | no recorded independent average; at least one earlier pass was self-judged | public-home independent average 4.25/5; LX-075 8/8 screenshots pass at 4–5; LX-082 48/48 variants and 32 interactions pass in round 3; LX-084 16/16 launch captures pass | every primary page gate passes | `docs/ui/review/2026-12-20-home.md`; `docs/ui/review/2026-12-24-lx075-results.md`; `docs/ui/review/2026-12-25-lx082-creative-versions.md`; `docs/ui/review/2026-12-25-lx084-launch-screenshots.md` |
| Console errors on the golden path | no recorded golden-path baseline | 0 console errors and 0 failed requests on the 16 LX-084 launch captures and the LX-081 public/pricing/launch capture sets; LX-002 timing fixtures measured stages and click feedback | 0 on the golden path | `docs/ui/review/2026-12-25-lx084-launch-screenshots.md`; `docs/ui/review/2026-12-24-lx081-launch-pricing.md`; `test-results/e2e/timing-report.md` |

## Interpretation

- The public `/` flow is now the measured 2-field/1-click entry to a visible plan.
- The fixture desktop LX-002 run measured text ads in 2697.1 ms and image ads in 2735.1 ms. These are fixture timings, not a claim about live provider latency.
- The LX-002 report also recorded one 264.6 ms feedback failure on “Launch guest plan” while 7 other measured clicks passed. That finding is LX-040 scope and does not change the navigation or field/click counts above.
- Regular-customer and full-access sidebar counts are both below the 5-item ceiling.
- No redirect-only destination is in the customer menu. Old route URLs remain for bookmarks and compatibility, while menu, breadcrumb, search and in-page links resolve to final pages.
