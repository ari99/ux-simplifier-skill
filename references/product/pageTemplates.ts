/**
 * The five page templates (LX-033). Every `keep` page in
 * `docs/ui/PAGE_DECISIONS.md` names one in its Template column, so layout,
 * button placement and empty, loading and error states match per job.
 */

export const PAGE_TEMPLATES = {
  overview: {
    label: "Overview",
    layout: "Summary cards in priority order, each with one next action; no tab bar.",
  },
  channel: {
    label: "Channel",
    layout: "One tab bar of at most 5 tabs, or the count recorded in PAGE_TAB_EXCEPTIONS, one panel per job; sections inside a panel, never a second tab bar.",
  },
  form: {
    label: "Form or setup",
    layout: "One column, steps in order, one main button at the end; long dialogs keep the confirm button visible.",
  },
  collection: {
    label: "Collection",
    layout: "A list with filters and sorting, and a detail panel for the selected item.",
  },
  report: {
    label: "Report",
    layout: "A date range, then the numbers, each with its source and when it was last updated.",
  },
} as const satisfies Readonly<Record<string, { readonly label: string; readonly layout: string }>>;

export type PageTemplateKey = keyof typeof PAGE_TEMPLATES;

export function isPageTemplateKey(value: string): value is PageTemplateKey {
  return Object.hasOwn(PAGE_TEMPLATES, value);
}
