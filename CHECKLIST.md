# UI checklist

Use this checklist with [GATE.md](GATE.md) only for visual reviews or rechecks the user asks for. Other work skips screenshots. On a scoped visual change, judge only the changed region on the default screenshots; skip section 5 and [PAGE_COMPOSITION.md](PAGE_COMPOSITION.md). Use PAGE_COMPOSITION.md for a redesign or explicit page review. When a row names `DESIGN.md` or the complexity budget, open the live product file, not the saved copy under `references/`. Use the local rubric for scoring. Refer to the archived catalogs only during skill maintenance.

Local product rules win first. Then operator-page, form, and status rules. Skip accessibility-only rules.

Mark: **page-local** means judge the opened page. **shared** means the same rule must also hold on sampled consumers of that pattern.

## 1. Page composition within the product design system

Judge the composition before counting controls. Compare each rendered region with the purpose and surrounding content. Apply the same judgment to secondary views. A failure that obscures the purpose, relationships, decision or next action is a Blocker.

| Scope | Check | Pass when |
| --- | --- | --- |
| page-local | Focus and sequence | The most prominent content answers the current question or starts the task. Headings and key values lead naturally to the conclusion or final action. |
| page-local | Choice of layout | The arrangement supports reading, comparison, selection or input as needed. Items used together stay together. Independent tasks are distinguishable. |
| shared | Hierarchy and grouping | Type, spacing, contrast and boundaries show parent, child and peer relationships. Labels, hints, status and controls have clear owners. |
| shared | Alignment and rhythm | Comparable items share edges and visual weight. Spacing groups related items and separates tasks. Content width suits the material. No repeated distracting gaps, collisions or awkward wraps. |
| page-local | Adaptation | At each reviewed size the reading order, important pairs and action scope survive reflow, real content and relevant state changes. |

### Product conventions

| Scope | Check | Pass when |
| --- | --- | --- |
| shared | Visual system | Color, type, and spacing match `DESIGN.md`. When dark screenshots were captured, dark theme is actually dark and readable. |
| shared | Complexity budget | Sidebar, tabs, one filled button, intro length, form fields, above-fold controls, and redirect links stay inside the recorded limits. |
| shared | Page template | A `keep` page uses its recorded template: overview, channel, form, collection, or report. Layout, main button, and empty/loading/error states match other pages of that template. |
| shared | Words | Customer labels use the product vocabulary and sentence case. One idea keeps one name. |
| page-local | Page job | The page has one job. A first-time user can say where they are, what the page is for, and what to do next. |

## 2. Operator pages

| Scope | Check | Pass when |
| --- | --- | --- |
| shared | Status | Current state is visible in words, not color alone. Connected, not set up, failed, and waiting are distinct. |
| shared | Empty and zero | An empty list or dashboard says what is missing and offers the next action. A filter with no matches is not shown as “never created”. Missing data is not shown as zero. |
| shared | Helper clutter | A helper, banner, or side panel does not take the page or compete with the main task. |
| shared | One primary action | One action looks primary in a screen area. Secondary actions do not compete. |
| shared | Organization | Sections have owners and headings. The page is not a pile of equal cards, repeated titles, or competing explanations. |

## 3. Forms, labels, status, confirmation

| Scope | Check | Pass when |
| --- | --- | --- |
| shared | Reading and editing | The current state is clear. Each change has an identifiable target. Help supports the decision or input it explains. |
| shared | Form ownership | Even with wrapped labels, each field, hint, error and save action clearly belongs to one task. Cancel or back returns to the expected context. |
| shared | Labels | Every field has a visible label. A placeholder is not the label. Optional fields say optional. |
| shared | Ask once | The form asks only for what this task needs, and does not ask again for a value already saved. |
| shared | Errors | An error sits with the field, says what is wrong, and says how to fix it. A success is not styled or worded as a blocker. |
| shared | Guessed values | The user is not asked to invent a provider ID, conversion name, URN, or resource name. Choices belong in a list. A copy-only ID has a hint that says where to find it. |
| shared | Confirmation | After a finished action, the page says what happened, what was saved, and where to see it. A count with no destination fails. |

## 4. Page-state rules that keep getting missed

| Scope | Check | Pass when |
| --- | --- | --- |
| shared | Current state | The screen shows the current state before the user acts. |
| shared | Matching actions | Connect, Edit, Reconnect, and Disconnect match that state. A connected item does not still offer Connect as the main action. Disconnect shows only when connected. |
| shared | Connected screen | After connect, the original empty form is gone. Edit or Reconnect can bring the saved values back. Disconnect returns the empty form. |
| shared | Choice rows | Each choice shows status, value, and purpose. The user does not have to open it to learn whether it is ready. |
| shared | Result place | An import, pull, upload, or check result names the destination. If the rows are on another page, the result contains a link there. |

## 5. Whole-page design and rechecks

Apply to each requested page in a redesign or whole-page review.

| Scope | Check | Pass when |
| --- | --- | --- |
| page-local | Reading order | Opening, middle and ending each serve the task. Important results, context and actions stay together. Repeated explanations and unrelated setup do not bury them. |
| page-local | Secondary views | Tabs, disclosures, dialogs and detail views that change the task are easy to find and coherent when opened. Check the way back. |
| page-local | Combined views | Related panels that stay open have been inspected together through the last action. Exclusive views have been checked in sequence. The task hierarchy still holds at phone, desktop and reported widths. |
| page-local | Real content | Long lists stay navigable, labels and values read together on narrow screens, and missing data is explained. Trace surprising counts, grouping or time ranges before treating them as design or data defects. |
| page-local | Evidence | Every required state in the inventory has current screenshot evidence and a concrete visual judgment. Any gap is a Blocker. Current evidence supports the stated scope after relevant edits. |

## How to score

- A failed row is a **Blocker** when it weakens hierarchy, comprehension, task completion or recovery. Repeated visual defects that obscure relationships count even when clicks work. Reserve **Polish** for isolated cosmetic details.
- On a scoped visual change, record Polish and do not fix it in this pass. A complexity-budget failure is a Blocker only when this change added the extra fields, buttons, or controls.
- A shared Blocker is not closed until the original page and the sampled consumers pass.
- Do not raise a product limit to make a page pass.
