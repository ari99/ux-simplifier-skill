# Designing a complete page

Use this reference to decide what goes where before choosing components, then critique the actual render. Apply it at page scale and again inside each distinct section, tab, dialog and expanded view. For a scoped component, include its immediate surroundings. Respect the live product design system, audience and approved direction.

## 1. Compose from the task

Infer priority from the brief, entry point, role, current state and consequences. Use an approved page or the live product design system to establish the visual standard. When priority is uncertain, state the assumption and try the other likely task. Avoid assuming the current first element deserves its place. Finish this sentence in the existing working notes, without putting it on screen.

> Someone arriving from ___ needs to see ___ to decide or do ___. They know they are finished when ___.

Sketch the intended reading order in one line, ignoring the current containers. Read the rendered page independently and compare the two orders. A page can have several useful tasks. Decide which one should lead in this state and how the others become relevant. A returning user may need a result where a first-time user needs a starting point.

For each section, ask what question it answers, what belongs together, why it comes here and what follows. Keep, regroup, reorder, simplify or relocate it on that basis. Preserve the path to every real capability. If a section has no clear purpose, investigate before decorating it. If two sections answer the same question, combine the answer or give each a distinct role.

## 2. Choose the shape that fits the work

Use these as starting points. Follow the product's own templates where defined. A page may combine patterns at different levels.

| User intent | Reading and action order | Design decision |
| --- | --- | --- |
| Understand an offering | Relevant outcome → concrete demonstration → terms or evidence → decision | Show the product or an example where it explains more than prose. Put cost and commitment by the choice. Give visitors a clear entry point without making them read to the end. |
| Resume work or monitor | Current state → most important change or unfinished work → supporting detail | Let urgency and frequency set emphasis. Compress completed work. Give a healthy state a useful summary without inventing warnings or a task. |
| Find, compare or select | Scope and active filters → count and matches → selected item → return | Align comparable attributes in rows. Keep list and detail together when switching often helps. On narrow screens return to the same item, position and filters. |
| Interpret a result | Question and scope → answer → evidence and exceptions → deeper inspection | Choose text for a conclusion, a chart for a pattern and a table for precise comparison. Keep units, uncertainty and freshness where they change interpretation. |
| Configure or create | Prerequisites → related inputs in dependency order → consequence → commit → outcome | A short, coherent job can stay inline. Stage dependent decisions when earlier answers change later work. Group fields by what saves together. |
| Inspect an object or manage settings | Identity and status → current values by topic → relevant actions → history or recovery | Put actions at the scope they affect. Separate independent changes. Keep context visible when editing one part. |
| Review or approve | Proposed change → affected items and impact → targeted corrections → decision and receipt | Make the exact scope and consequences inspectable before commitment. Return from corrections with the updated proposal visible. |
| Learn or troubleshoot | Question or symptom → answer or diagnosis → steps → success check or recovery | Lead with the useful answer. Put examples by the step they explain. Use a navigable outline for long reference material. |

Use proximity when information is needed together, sequence for dependencies, peer views for independent jobs and disclosure for occasional detail. Use a separate focused view when a task needs space or protected attention. Keep essential comparisons, blockers and consequences visible. Include brief guidance where the decision happens. Repeated general explanations compete with the work.

For a redesign, compare the proposed arrangement with a materially different one when the choice matters. Which lets someone see the decision and its evidence together, avoid repeated scanning and recover context on a smaller screen? Prefer the simpler arrangement that meets those needs. Reuse strong existing patterns. A critique can describe the alternative without building it.

## 3. Make the relationships visible

- **Attention.** Identify what should be seen first, next and last. Use position, space, scale and contrast deliberately. Reserve strong emphasis for the most important information or action in that area. A read-only answer can be the focal point. If the shell, a badge or a minor control wins, rebalance it.
- **Grouping.** Place headings closer to the content they introduce than to the preceding block. Keep labels, values, units, status, help and actions visually attached to their owner. Give different tasks more separation than items within a task. Use a boundary when spacing alone leaves ownership ambiguous. Equal containers imply equal importance.
- **Geometry.** Establish common text edges and consistent columns for comparable values and actions. Use a comfortable reading width for prose, enough width for data, and field widths that suit their values. Check baselines, uneven wrapping, accidental gaps and disconnected buttons. Let real content determine where a row breaks.
- **Rhythm and density.** Give recurring roles consistent type, line spacing, controls and interaction cues. Use quieter treatment for secondary details while keeping them readable. Compress repetitive scanning work. Give unfamiliar choices room. Remove redundant framing before reducing type or cramming controls together.
- **Visual character.** Carry forward the product's distinctive typography, palette and image treatment. Give illustrations, previews, charts and icons a specific purpose. Choose their scale and crop so they support the focal point. Test whether removing a visual would lose meaning, orientation or intended character.
- **Continuity.** Put page controls with the view they govern and local controls with the affected item. Keep the result or feedback at the point of action. End when the question is answered, the work is complete or the next destination is clear. Check the transition between sections and the last row as carefully as the opening.
- **Adaptation.** Plan the single-column order first. Add a second pane when users need its context while working. At intermediate and narrow sizes, preserve meaningful pairs, action scope, reading and keyboard order. Check real long values, sparse and dense content, expansion, errors and role changes that alter the layout.

## 4. Critique the render independently

1. **Scan without body copy.** Read only headings, prominent values and action labels. What actually gets attention? Do those elements communicate the intended order and scope? Then read the copy to catch omissions, contradictions and repetition.
2. **Inspect each region and its neighbors.** At readable scale, trace each heading to its end, each action to its target and each value to its context. Include the middle, boundaries, final controls and alternate states. Check for repeated defects across the page, including its shell. Identify the weakest area even if the page functions. Explain why it works or make a concrete correction. Continue through the remaining areas.
3. **Walk the task.** Follow a realistic case through the decision, outcome and return. Try a materially different state. Verify the new arrangement on the rendered screen at supported sizes. Check that simplifying one area did not push the problem into another.
4. **Decide from evidence.** A working click path can still fail design review. Fix misleading visual priority, ambiguous grouping, disjointed reading order or repeated distracting misalignment. Distinguish isolated cosmetic details. When fixes are requested, address all in-scope findings and recheck the result. On a review-only request, report them without edits. Keep successful designs when the evidence supports them. Use the existing review record and [gate](GATE.md) for coverage.

## Worked decisions

**A booking list.** A search box in the header, a large welcome panel, identical booking cards and a detached cancel button make finding tomorrow's reservation difficult. Bring date scope and search to the list. Show time, guest and status in comparable columns. Put cancellation on the selected booking with its consequence visible. On a phone, keep time and guest together and restore the filtered list on return. Preserve the compact list if scanning it already works.

**A delivery form.** A short form can still be hard to use when the charge sits in a distant summary and delivery choices appear as equal promotional tiles. Show cost and arrival together per option, then the updated total beside confirmation. Keep address correction local. On a narrow screen, confirm that the total still precedes the action and a long address cannot separate an option from its price.

## Maintenance sources

The live product design system takes precedence. This guide distills the saved [Primer layout foundations](references/catalogs/primer/content/foundations/layout.mdx), [GOV.UK layout](references/catalogs/govuk-design-system/src/styles/layout/index.md), [Material list and detail](references/catalogs/material3/m3.material.io__foundations__layout__canonical-examples__list-detail.md), [supporting panes](references/catalogs/material3/m3.material.io__foundations__layout__canonical-examples__supporting-pane.md), [Cloudscape contextual actions](references/catalogs/cloudscape/cloudscape.design__patterns__general__actions__incontext-actions.md) and [NN/g heading scans](references/catalogs/nngroup/www.nngroup.com__articles__layer-cake-pattern-scanning.md). Use the [source index](references/INDEX.md) when revising guidance. Routine reviews use this guide directly.
