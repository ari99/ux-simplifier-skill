# Reference index

Use this pack to improve the UI gate and the automatic UI process. Read local files. Do not download the live catalogs again unless a saved file is empty or missing.

## How to use this pack

1. Start with `product/`. Those are Launch Operator rules.
2. Ordinary page checks use [the live composition guide](../PAGE_COMPOSITION.md), [the checklist](../CHECKLIST.md) and [the gate](../GATE.md).
3. Read the other `local-skills/` folders only when rewriting the checklist or gate.
4. Pull rules from the official catalogs below. Prefer markdown catalogs over live websites.
5. Use open-source skills as summaries, not as the source of truth.
6. Do not reload catalogs or the other UI skills on an ordinary gate run.
7. Snapshot skill files are named `SKILL.snapshot.md` so Cursor does not load them as live skills.

## 1. Product rules

These beat every outside catalog.

| File | What it is |
|---|---|
| `product/DESIGN.md` | Visual system: color, type, spacing |
| `product/COMPLEXITY_BUDGET.md` | Page limits: sidebar, tabs, buttons, intro length, fields |
| `product/complexityBudget.ts` | The same limits in code |
| `product/pageTemplates.ts` | The five page templates |
| `product/PAGE_DECISIONS.md` | Which pages stay, hide, or merge |
| `product/VOCABULARY.md` | Product words |
| `product/SCORECARD.md` | Current UI score notes |

## 2. Local skill snapshots

These folders are the copies saved before the skills were consolidated. Ordinary checks use [`../CHECKLIST.md`](../CHECKLIST.md) and [`../GATE.md`](../GATE.md). Open a snapshot only when rewriting the checklist or gate.

| Folder | What the snapshot is |
|---|---|
| `local-skills/lean-ui-gate/` | Earlier fail-capable gate. Includes `SKILL.snapshot.md` and `scripts/capture.mjs` |
| `local-skills/ux-page-review/` | Earlier page review notes and examples |
| `local-skills/ux-simplifier/` | Full-product simplify skill as it stood when the pack was saved |
| `local-skills/saas-ux-simplifier/` | SaaS simplify skill and `SAAS_REFERENCE.md` |
| `local-skills/evaluate/` | Structured UX evaluation |
| `local-skills/journey/` | Journey design |
| `local-skills/ux-writing/` | Interface writing |
| `local-skills/onboarding-design/` | First-run design |
| `local-skills/information-architecture-navigation/` | Navigation structure |
| `local-skills/impeccable/` | Visual polish skill |

## 3. Official catalogs

Read these when rewriting the gate. Skip accessibility folders.

### Best fit for this operator product

| Folder | Source | Use for |
|---|---|---|
| `catalogs/cloudscape/` | https://cloudscape.design/ | Operator pages, tables, filters, forms, empty and error states |
| `catalogs/pajamas-source/` | https://design.gitlab.com/ | Patterns, components, and product writing. Prefer this over `catalogs/pajamas/` |
| `catalogs/govuk-design-system/` | https://design-system.service.gov.uk/ | Forms, labels, status, task lists, confirmation |
| `catalogs/govuk-content/` | https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/ | Plain writing and A to Z style |
| `catalogs-readable/nhs-design-system/` | https://service-manual.nhs.uk/design-system | Same family as GOV.UK, already converted to readable markdown |
| `catalogs-readable/hmrc-design-system/` | https://design.tax.service.gov.uk/ | Extra task and status patterns |
| `catalogs-readable/dwp-design-system/` | https://design-system.dwp.gov.uk/ | A few extra internal-tool patterns |

### Other official systems

| Folder | Source | Use for |
|---|---|---|
| `catalogs/uswds/` | https://designsystem.digital.gov/ | Component when-to-use guidance in `_components/` and `_patterns/` |
| `catalogs/primer/` | https://primer.style/ | GitHub product UI patterns |
| `catalogs/carbon-live/` | https://carbondesignsystem.com/ | IBM component and guideline markdown. Prefer this over `catalogs/carbon/` |
| `catalogs/atlassian/` | https://atlassian.design/components | Atlassian component usage |
| `catalogs/fluent2/` | https://fluent2.microsoft.design/ | Fluent component usage |
| `catalogs/material3/` | https://m3.material.io/ | Material component and foundation pages |
| `catalogs/apple-hig/` | https://developer.apple.com/design/human-interface-guidelines/ | Layout, navigation, feedback, writing |
| `catalogs/shopify-app-design/` | https://shopify.dev/docs/apps/design | App layout, forms, content |

Original NHS, HMRC, and DWP source files are still in `catalogs/`. Use `catalogs-readable/` when reading them.

## 4. Research and writing

| Folder | Source | Use for |
|---|---|---|
| `catalogs/nngroup/` | https://www.nngroup.com/articles/web-ux-study-guide/ | Full NN/g study-guide set saved from the linked articles |
| `catalogs/laws-of-ux/` | https://lawsofux.com/ | Hick, Miller, Fitts, and the other named laws |
| `catalogs/microsoft-writing/` | https://learn.microsoft.com/en-us/style-guide/ | Product writing, minus the long A to Z term list |
| `catalogs/vercel-guidelines/` | https://vercel.com/design/guidelines | Short web interface checklist |
| `catalogs/baymard-free/` | https://baymard.com/blog | Free form and checkout articles only |

NN/g starting pages:

- `catalogs/nngroup/www.nngroup.com__articles__web-ux-study-guide.md`
- `catalogs/nngroup/www.nngroup.com__articles__design-pattern-guidelines.md`
- `catalogs/nngroup/www.nngroup.com__articles__ux-writing-study-guide.md`
- `catalogs/nngroup/www.nngroup.com__articles__ia-study-guide.md`
- `catalogs/nngroup/www.nngroup.com__articles__ux-basics-study-guide.md`
- `catalogs/nngroup/www.nngroup.com__articles__psychology-study-guide.md`
- `catalogs/nngroup/www.nngroup.com__articles__ten-usability-heuristics.md`
- `catalogs/nngroup/www.nngroup.com__articles__designing-ai-study-guide.md`

## 5. Open-source skills

These were copied for extraction. Do not install them, and do not reload them on ordinary page checks.

| Folder | Source |
|---|---|
| `open-source-skills/govuk-design-system-skills/` | https://github.com/philsherry/govuk-design-system-skills |
| `open-source-skills/dembrandt-skills/` | https://github.com/dembrandt/dembrandt-skills |
| `open-source-skills/intent/` | https://github.com/ghaida/intent |
| `open-source-skills/frontend-agent-skills/` | https://github.com/hueyexe/frontend-agent-skills |
| `open-source-skills/grain-ux-skill/` | https://github.com/pango-gy/grain-ux-skill |
| `open-source-skills/jakubkrehel-skills/` | https://github.com/jakubkrehel/skills |
| `open-source-skills/vercel-agent-skills/` | https://github.com/vercel-labs/agent-skills |
| `open-source-skills/ux-heuristics/` | https://github.com/sanmidable/ux-heuristics |
| `open-source-skills/ux-writing-skill/` | https://github.com/content-designer/ux-writing-skill |
| `open-source-skills/impeccable-upstream/` | https://github.com/pbakaus/impeccable |
| `open-source-skills/laws-of-ux-skills/` | collected Laws of UX skill pack |

Useful skill files to open first:

- `open-source-skills/dembrandt-skills/skills/operational-expert-tool-ui/SKILL.snapshot.md`
- `open-source-skills/dembrandt-skills/skills/form-design/SKILL.snapshot.md`
- `open-source-skills/dembrandt-skills/skills/nielsen-usability-heuristics/SKILL.snapshot.md`
- `open-source-skills/frontend-agent-skills/forms-inputs-checkout/SKILL.snapshot.md`
- `open-source-skills/frontend-agent-skills/interaction-patterns-components/SKILL.snapshot.md`
- `open-source-skills/jakubkrehel-skills/skills/interface-review/SKILL.snapshot.md`
- `open-source-skills/vercel-agent-skills/skills/web-design-guidelines/SKILL.snapshot.md`
- `open-source-skills/govuk-design-system-skills/govuk-design-system/`

## 6. What was left out

- Accessibility catalogs and accessibility-only pages
- WCAG, ARIA, Inclusive Components
- Paid Baymard research
- Design-system directory sites
- Installing more skills into Cursor

## 7. Machine notes

- `sources.json` is the first collection manifest
- `render-report.json` is the browser-render report
- Live site copies can include leftover page chrome. Prefer `catalogs-readable/`, git markdown catalogs, `carbon-live/`, and `pajamas-source/`
- Empty USWDS placeholder files from the source repo were removed
- Material, Atlassian, and Cloudscape usage pages were re-rendered and now contain the page text
