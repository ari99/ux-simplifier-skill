# Calibration examples

Real corrections made by hand in a SaaS operator app after earlier UX passes. Each maps to a check in `SKILL.md`. They show the level of judgment expected; they are not copy to reuse.

| Check | What was wrong | What the person asked for |
|---|---|---|
| 1 Say it once | Two explanations of the page on every page; a recalculate button at the top of every page | Calculate on load and cache; keep one explanation |
| 1 | "Ask about this" buttons repeated across pages | Remove repeats; use the sidebar Chat link |
| 1 | Next / Related links at the top of most pages | Keep only where they add value; move to the bottom |
| 1 | Product type repeated under every tab | Show it once |
| 1 | "Business summary" and "Summary" side by side; four repetitive rows | Merge or delete |
| 2 Earn its place | A "This week" page that only pointed to other pages | Fold into the weekly digest or remove |
| 2 | A Launch plan tab nobody could explain | Remove it |
| 2 | Overview pages that only linked to sub-pages | Delete them; the nav is the index |
| 2 | Recent list grew without bound; a "More" control with nothing behind it | Cap at six; hide empty More |
| 3 Fields | Operator access and channel choices inside onboarding | Use defaults; change later in settings |
| 3 | "Goal" required in setup; everyone's goal is the same | Explain or remove; if it only drives suggested budgets, put it there |
| 3 | Two tabs each holding one form field | Combine into one easy-to-read page, required items first |
| 3 | Separate headers for product type and audience; several save buttons | One Save at the bottom; fields on one line |
| 3 | Free-text "Post id to approve" | Pick from drafts; say where the id comes from |
| 3 | "Mint" enabled with an empty required name | Disable until valid; mark required |
| 3 | Contacts step did not say if optional or where emails come from | Say required or optional and where to get the data |
| 4 Plain words | "Data" category, "Channels", "Onboarding", "Data sources", "Mint" | Use plain English the user would choose |
| 4 | "Waiting on Integrations" | Name which integrations |
| 4 | "Not connected" vs "setup needed" for the same state | One consistent term |
| 4 | "Reporting question", "baseline", "visit to signup" unexplained | Plain wording plus a short explanation |
| 4 | Group labels like "Events & customer tracking" looked like links | Style group labels distinctly |
| 5 Explanation | Long explanatory paragraphs in setup and charts | "Way less verbose"; move detail behind an i icon that says what changes |
| 5 | Info icon text that did not say how values would be used | Say what each value changes |
| 5 | "Done when" panel added inline; prerequisites vs account setup confusing | Revert; i icon beside Prerequisites explaining the difference |
| 6 Hierarchy | Label and value rendered as one run of text | Make labels look different from values |
| 6 | Small text in metrics, nobody would read it | Reorganize so the key number leads |
| 6 | Long page with collapsible section hiding required work | Make it its own tab |
| 6 | Filter with no label tying it to what it filters | Add a grouping label |
| 6 | Appearance control took a full row | Compact icon with tooltip |
| 6 | Text touching its button | Fix spacing |
| 7 Data honesty | "This week" showing last week's data | Label the real date range; say if live |
| 7 | Progress number with no formula | Show goal and calculation, concisely |
| 8 Links | Several related-screen links all went to Home | Make each open its own screen |
| 8 | "Open task" opened a list, not the task | Deep link with focus opens the task |
| 8 | A page with no sidebar entry highlighted | Add it to the nav and highlight on visit |
| 8 | A recommendation with no way to act on it | Link to the page that implements it |
| 8 | `Unexpected token 'I'... is not valid JSON` shown on a page | Handle non-JSON failures with a recoverable message |
| 9 Console | Hydration errors from `<h2>` inside `<p>` and `<li>` inside `<li>` | Fix the markup |

## Shared-pattern corrections

These extend the earlier examples; use the main skill's task-based criteria when an older example sounds absolute.

| Symptom | Owning correction | Verify |
|---|---|---|
| Repeated complaints that a tab's content has no clear parent | Fix tab/content composition and semantic grouping in the shared pattern | Nested tabs, selected/focus states, narrow layout, deep entry |
| Heading says “Launch setup” while breadcrumb/Recent says “Strategy” | Reuse canonical destination metadata, including persisted-label migration when appropriate | Navigation, header, breadcrumb, search, recent/pinned links |
| Comparison page presents many charts and repeats the same instructions | Choose inspection vs comparison layout from the task; share scope and definitions | Metric switching, period controls, useful side-by-side evidence, Back/refresh |
| Several empty chart cards repeat one message | Common empty explanation, preserving per-metric causes/sources and zero values | All missing, mixed availability, zero, stale/failure |
| Tabs jump when a next-step disclosure opens or grow on hover | Stabilize the shared controls and interaction styles | Hover, focus, selected state, expansion, long labels, narrow widths |
| Map cards appear detached when filters hide parents | Correct projection/relationship presentation and branch layout without inventing dependencies | Meaningful filters, reachability when required by the model, direction, overlap, reset/start |
| Two map modes duplicate information but disagree on progress | Consolidate modes around authoritative state and preserve useful distinctions | Progress, old links, selection, keyboard equivalent |
| Every fix appends another global CSS override | Repair owning component/token/style block and retire obsolete scoped overrides | Representative consumers and supported themes |
| Milestone is “Done” but comprehension was tested only synthetically | Separate implementation/browser checks from participant validation | Coverage and pending research stated honestly |
