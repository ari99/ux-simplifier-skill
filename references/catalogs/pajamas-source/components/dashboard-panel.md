---
name: Dashboard panel
description: A dashboard panel displays content and data for analysis and decision-making. It's the basic building blocks of a dashboard, but can also be used on its own. In a customizable dashboard, it can be moved and resized by a user to create their preferred layout.
extendedNotice:
  owners: group::optimize
  contacts:
    - text: '#data-exploration-dashboards'
  url: 'https://gitlab.enterprise.slack.com/archives/C08MY2Z9BPV'
related:
  - /patterns/dashboards
---

A dashboard panel is an **analytics content container**. It is not the same as an application [panel](/product-foundations/layout/#panels-vs-drawers), which is a structural region of GitLab's layout.

## Structure

<figure-img alt="Numbered diagram of a dashboard panel structure" label="Dashboard panel structure" src="/img/dashboard-panel-structure.svg"></figure-img>

1. **Container**: Wraps the dashboard panel content.
1. **Title icon** (optional): In some cases the dashboard panel title can be prefixed with an icon (for example, a severity type or runner status).
1. **Title**: Concisely describes the dashboard panel.
1. **Info icon** (optional): Triggers a popover to add additional context about the data.
1. **Badge** (optional): Communicates additional information (for example, [Beta](/patterns/feature-management/#highlighting-feature-versions) or [Experiment](/patterns/feature-management/#highlighting-feature-versions)).
1. **Configuration menu**: Contains dashboard panel settings and actions.
1. **Subtitle** (optional): Specify the data time range, refresh frequency, and any exclusions (for example, Last 30 days, excludes weekends).
1. **Filter** (optional): Adds refinement options to further narrow data beyond the page-level context.
1. **Visualization**: A graphical representation of query results (for example, a chart, a table, or a list).
1. **Resize**: For user-customizable dashboards, dashboard panels can be resized and repositioned on a dashboard using drag-and-drop.

## Guidelines

### When to use

- For a standardized container for individual results in a [dashboard](/patterns/dashboards), report, or other analytics-focused interface.
- To wrap a single visualization of query results, such as a chart, markdown, single stat, or table.
- Easy integration with `GlDashboardLayout`.

### When not to use

- For simple content grouping without data visualization, consider using a [card](/components/card) instead.
- For content that doesn't require standardized dashboard layout integration.
- For interactive elements that aren't related to data visualization or analytics.

### Content

#### Titles

Keep to one line using sentence fragments:

<grid>
 <do>Pending reviews this week</do>
 <dont>Merge requests that have been open for more than 7 days and are awaiting review</dont>
</grid>

Avoid punctuation except full stops for complete sentences:

<grid>
 <do>Open merge requests by team</do>
 <dont>Open merge requests: sorted by team</dont>
</grid>

<grid>
 <do>Merge requests including drafts</do>
 <dont>Merge requests (including drafts)</dont>
</grid>

<grid>
 <do>Open MRs last 30 days</do>
 <dont>Open MRs - last 30 days</dont>
</grid>

Avoid conversational tone:

<grid>
 <do>Average time to merge</do>
 <dont>How long did merge requests take to merge?</dont>
</grid>

#### Error handling

Communicate why the data cannot be loaded when there is an error.
Don't use an [alert](/components/alert) because a dashboard panel can be small.

```vue
<!-- live-example -->
<div class="gl-flex gl-flex-wrap gl-gap-5">
  <gl-dashboard-panel title="Pending reviews this week">
    <template #body>
      <div class="gl-flex gl-gap-2">
        <gl-icon variant="danger" name="error" class="gl-flex-none" />
        <div class="gl-text-subtle gl-leading-16">
          Failed to load data. <gl-link href="#">See error details</gl-link>.
        </div>
      </div>
    </template>
  </gl-dashboard-panel>
  <gl-dashboard-panel title="Open merge requests by team">
    <template #body>
      <div class="gl-flex gl-gap-2">
        <gl-icon variant="danger" name="error" class="gl-flex-none" />
        <div class="gl-text-subtle gl-leading-16">
          You have insufficient <gl-link href="#">permissions</gl-link> to view this panel.
        </div>
      </div>
    </template>
  </gl-dashboard-panel>
</div>
```

Data might not load for one of the following reasons:

- A higher plan tier is required.
- A page-level filter is applied and no data is available for the selected filter.
- The feature is new and no data exists before a certain time period.
- The user does not have the correct permissions to view the data.
- A network or server error occurred.

### Considerations

#### Maintain simplicity

Limit each dashboard panel to one visualization for better scalability and easier configuration. Multiple visualizations in a single dashboard panel creates cognitive overload, making it harder for a user to quickly extract insights. A single-purpose dashboard panel is easier to understand at a glance, reduces decision fatigue, and allows a user to build their mental model more effectively. From a technical perspective, isolated components are easier to maintain, debug, and update without affecting other visualizations. An isolated component also scales better across different screen sizes and can be more easily rearranged or reused in a different dashboard context.

#### Limit filters

Keep dashboard panel-level filter options minimal. Too many filters create analysis paralysis and increases the likelihood of a user creating a misleading or incorrect data view. Minimal filters reduce cognitive load and help maintain focus on the most important data dimensions. This also improves dashboard performance, since fewer filter combinations result in more predictable query patterns and better caching opportunities. Additionally, minimal dashboard panel-level filter options ensure consistency across user experiences and reduce the risk of a user getting lost in edge-case filter combinations that may not provide meaningful insights.

[View in Pajamas UI Kit →](https://www.figma.com/design/Amn6vBN9edRtuaTgy6ygkl/Patterns-and-Page-Templates?node-id=3058-394)

## Code reference

### GlDashboardPanel

The `GlDashboardPanel` component is a container that can be used in dashboards or other analytics-focused pages. While not opinionated about its contents, it's designed as a container for a single query result visualization. It wraps its content with standardized styling, loading states, actions, and metadata. It does not manage data states and fetching, or handle filter state management.

#### Loading states

A dashboard panel provides built-in loading state management. When content is loading:

- Set the `loading` prop to `true` to show a loading spinner.
- Use `loadingDelayed` and `loadingDelayedText` for long-running operations.
- The dashboard panel handles the visual loading state while your content handles the actual data loading.

#### Filters

The component provides a `#filters` slot for you to render your filters within the dashboard panel layout. It's up to the consumer to manage the state of filters.

#### Footer

The component provides a `#footer` slot for content that belongs below the visualization, such as a link to a more detailed view. The footer renders after the `#body` slot, outside its scroll area, so it stays visible when the visualization fills the dashboard panel. It isn't rendered while the dashboard panel is loading.

#### Basic implementation

```vue
<!-- live-example title="Dashboard panel" -->
<gl-dashboard-panel title="Average time to merge">
  <template #body>
    <span class="gl-text-size-h-display gl-font-bold gl-leading-1">3.2</span>
    <span class="gl-text-subtle">days</span>
  </template>
</gl-dashboard-panel>
```

A panel in a real dashboard usually sets a subtitle describing the time range, an info popover
explaining how the metric is calculated, a filter, and an actions menu, alongside the visualization
in the `#body` slot.

```vue
<!-- live-example title="With subtitle, filter, and actions" -->
<script>
export default {
  data() {
    return {
      range: 'Last 30 days',
      loading: false,
      loadingDelayed: false,
      actions: [
        { text: 'Edit panel', action: () => {} },
        { text: 'Duplicate panel', action: () => {} },
        { text: 'Delete panel', variant: 'danger', action: () => {} },
      ],
      rangeItems: [
        { value: 'Last 7 days', text: 'Last 7 days' },
        { value: 'Last 30 days', text: 'Last 30 days' },
        { value: 'Last 90 days', text: 'Last 90 days' },
      ],
    };
  },
  methods: {
    simulateLoad() {
      this.loading = true;
      this.loadingDelayed = false;
      setTimeout(() => {
        this.loadingDelayed = true;
      }, 2000);
      setTimeout(() => {
        this.loading = false;
        this.loadingDelayed = false;
      }, 4000);
    },
  },
};
</script>

<template>
  <div class="gl-flex gl-flex-col gl-gap-4">
    <gl-dashboard-panel
      title="Average time to merge"
      :subtitle="`${range}, excludes drafts`"
      title-icon="merge-request"
      :loading="loading"
      :loading-delayed="loadingDelayed"
      loading-delayed-text="Still loading…"
      :actions="actions"
      actions-toggle-text="Panel actions"
      class="gl-max-w-62"
    >
      <template #info-popover-title>How this is calculated</template>
      <template #info-popover-content>
        Measured from first commit to merge, across all protected branches.
      </template>
      <template #filters>
        <gl-collapsible-listbox
          v-model="range"
          :items="rangeItems"
          :toggle-text="range"
          size="small"
          toggle-aria-label="Date range"
        />
      </template>
      <template #body>
        <span class="gl-text-size-h-display gl-font-bold gl-leading-1">3.2</span>
        <span class="gl-text-subtle">days</span>
      </template>
    </gl-dashboard-panel>
    <gl-button :disabled="loading" @click="simulateLoad">Simulate loading</gl-button>
  </div>
</template>
```

<component-api component="GlDashboardPanel"></component-api>
