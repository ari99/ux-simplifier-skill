/**
 * Complexity limits for workspace UI (LX-000). The human-readable version is
 * `docs/ui/COMPLEXITY_BUDGET.md`; keep both in step.
 *
 * Debt entries record where today's product is over a limit. They may only
 * shrink: the check fails when the product grows past an entry, and when an
 * entry is no longer needed (so it gets deleted instead of lingering).
 */

export const COMPLEXITY_BUDGET = {
  sidebarMaxTopLevelItems: 5,
  sidebarMaxLevels: 2,
  pageMaxTabs: 5,
  pageIntroMaxWords: 25,
  formMaxVisibleFields: 7,
  primaryButtonsPerArea: 1,
  controlsAboveFoldMax: 12,
} as const;

export interface ComplexityBudgetDebt {
  readonly reason: string;
  /** Milestone that must remove this entry. */
  readonly retiredBy: string;
}

export interface ComplexityBudgetCountDebt extends ComplexityBudgetDebt {
  /** Today's measured value; the check fails above it and when it drops. */
  readonly current: number;
}

export const SIDEBAR_TOP_LEVEL_DEBT: ComplexityBudgetCountDebt | undefined = undefined;

export const SIDEBAR_LEVEL_DEBT: ComplexityBudgetCountDebt | undefined = undefined;

/** Workspace page paths whose tab bar is over the tab limit. */
export const PAGE_TAB_DEBT: Readonly<Record<string, ComplexityBudgetCountDebt>> = {};

export interface PageTabException {
  /** Highest tab count this page may use. */
  readonly maxTabs: number;
  readonly reason: string;
}

/**
 * Pages allowed more tabs than `pageMaxTabs`. A page within the normal limit
 * must not stay listed. Other pages still fail above 5 tabs.
 */
export const PAGE_TAB_EXCEPTIONS: Readonly<Record<string, PageTabException>> = {
  "/integrations": {
    maxTabs: 7,
    reason: "Ads, traffic, support, and research are separate connection jobs.",
  },
};

/** Menu paths that still open a redirect-only page (links resolve through `finalWorkspacePath`). */
export const REDIRECT_NAV_LINK_DEBT: Readonly<Record<string, ComplexityBudgetDebt>> = {};
