# UI checklist

Ordinary page checks read this file and [GATE.md](GATE.md), unless the change is copy-only. A copy-only change skips the gate. When a row names `DESIGN.md` or the complexity budget, open the live product file, not the saved copy under `references/`. Do not open the saved catalogs, NN/g articles, or the other UI skills during a gate run.

Local product rules win first. Then operator-page, form, and status rules. Skip accessibility-only rules.

Mark: **page-local** means judge the opened page. **shared** means the same rule must also hold on sampled consumers of that pattern.

## 1. Product rules first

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

## How to score

- Any failed row is a **Blocker** unless the row is clearly cosmetic and the task still works. Cosmetic leftovers are **Polish**.
- A shared Blocker is not closed until the original page and the sampled consumers pass.
- Do not raise a product limit to make a page pass.
