---
name: Tabs
description: Tabs divide content into meaningful, related sections.
related:
  - accordion
  - path
---

## Examples

```vue
<!-- live-example title="Tabs" -->
<gl-tabs>
  <gl-tab title="Pipeline">The pipeline passed in 12 minutes.</gl-tab>
  <gl-tab title="Jobs">All 24 jobs succeeded.</gl-tab>
  <gl-tab title="Tests">418 tests ran, none failed.</gl-tab>
</gl-tabs>
```

[View in Pajamas UI Kit →](https://www.figma.com/file/qEddyqCrI7kPSBjGmwkZzQ/%F0%9F%93%99-Component-library?type=design&node-id=425-138&mode=design)

## Structure

<figure-img alt="Numbered diagram of tabs structure" label="Tabs structure" src="/img/tabs-structure.svg"></figure-img>

1. **Tab group**: Contains all tabs.
1. **Tab**: Contains text label and badge.
1. **Active indicator**: Highlights the active tab.
1. **Label**: Text representing the content of the tab panel.
1. **Badge** (optional): Counts the number of items within the tab panel.
1. **Overflow indicator**: Chevron that dynamically appears on either side of the tab group when the combined tab width is greater than the tab group width. Enables scrolling to view tabs that aren't immediately visible.
1. **Tab panel**: Contains the content related to the active tab.

## Guidelines

### When to use

- To show one content section at a time from a larger set of related content.
- When dividing page content into substantial, self-contained sections where each section has its own tab panel and often its own URL state.

### When not to use

- When presenting a filtered view of content, consider using the [filter](/components/filter) component instead.
- If a user needs to change between mutually exclusive views of the same underlying content (for example, list versus board), or to make a small inline selection that updates content locally, consider using a [button group](/components/button-group) instead.
- If content from multiple tabs should be viewed at the same time, consider using an [accordion](/components/accordion) instead.
- If content is part of a flow, consider using the [path](/components/path) component instead.
- Avoid confusing tabs with navigation. Tabs help users remain in the same context; use the [navigation-sidebar](/patterns/navigation-sidebar) for changing context.

### Behavior

- A tab reveals its associated content (tab panel) when activated.
- Only one tab can be active at a given time.
- Tabs may be nested with a maximum nesting of two levels. This pattern should only be considered as a last resort due to the complexity it creates both in code and for the user experience.
- Each tab at the parent level should have its own unique URL. When determining whether to implement unique URLs for child tabs, consider whether or not a user would want to bookmark or link to the tabbed content.
- Tabs should ideally scroll horizontally when adapting to the browser size or when a large number of tab buttons are needed.
  - Currently, due to [technical limitations](#glscrollabletabs), when adding buttons to the tab group, tabs will wrap when they overflow the container.

Tabs manage their own active state by default. Bind `:active` and handle `@click` when the parent
needs to own it instead, which in the product means syncing to the route so each top-level tab has
its own URL. Add `lazy` so an inactive panel does not render, or fetch, until it is opened.

```vue
<!-- live-example title="Controlled tabs" -->
<script>
export default {
  data() {
    return {
      tabs: [
        { name: 'pipeline', title: 'Pipeline' },
        { name: 'jobs', title: 'Jobs', count: 47, countSrText: '47 jobs' },
        { name: 'tests', title: 'Tests', count: 3, countSrText: '3 tests' },
      ],
      currentTab: 'pipeline',
    };
  },
};
</script>

<template>
  <gl-tabs>
    <gl-tab
      v-for="tab in tabs"
      :key="tab.name"
      :title="tab.title"
      :active="currentTab === tab.name"
      :tab-count="tab.count"
      :tab-count-sr-text="tab.countSrText"
      lazy
      @click="currentTab = tab.name"
    >
      Content for the {{ tab.title }} tab.
    </gl-tab>
  </gl-tabs>
</template>
```

### Content

- A text label should be concise and indicate what is in the related tab panel.
- Truncate longer labels, showing the full text in a [tooltip](/components/tooltip).
- Each tab can include a [badge](/components/badge) with a count of how many items the related tab panel contains.
  - If an `All` tab exists, it should have a badge that is the sum of the other tab badges.
  - Tabs with a numeric count should include descriptive text for screen readers to provide context about what's being counted.
- The label + badge (if present) determines individual tab width unless justified tabs are used (see [Alignment](#alignment)).

```vue
<!-- live-example title="With counts" -->
<gl-tabs>
  <gl-tab title="All" :tab-count="42" tab-count-sr-text="42 issues">
    All issues content
  </gl-tab>
  <gl-tab title="Open" :tab-count="15" tab-count-sr-text="15 open issues">
    Open issues content
  </gl-tab>
  <gl-tab title="Closed" :tab-count="1" tab-count-sr-text="1 closed issue">
    Closed issues content
  </gl-tab>
</gl-tabs>
```

### Alignment

- Tabs are left-aligned by default.
- Justified tabs use a fluid width to fill the entire container. Each tab takes up an equal percentage of the container width. Consider using when:
  - There are only 2–3 tabs.
  - The tabs fit horizontally within a mobile viewport without wrapping.
  - The breakpoint is ≤ MD. The exception is tabs in a modal or other constrained container that isn’t relying on breakpoint to determine the width of nested content.

```vue
<!-- live-example title="Justified" -->
<gl-tabs justified>
  <gl-tab title="Write">Write your comment here. Markdown is supported.</gl-tab>
  <gl-tab title="Preview">The rendered preview of your comment.</gl-tab>
</gl-tabs>
```

### Accessibility

- Tabs follow the [WAI-ARIA Authoring Practices 1.1](https://www.w3.org/TR/wai-aria-practices-1.1/#tabpanel) guidelines for functionality.
- Counter badges should include descriptive text for screen reader users to provide context about what's being counted (for example, "15 open issues" instead of just "15").

## Code reference

### GlTabs

Tabs are used to divide content into meaningful, related sections. Tabs allow users to focus on one
specific view at a time while maintaining sight of all the relevant content options available. Each
tab, when active, will reveal it’s own unique content.

#### Tabs with counter badges

Use the `tab-count` prop to display a counter badge next to the tab title, and the
`tab-count-sr-text` prop to give screen readers the full context. When the count changes, update
both props together.

```vue
<!-- live-example title="Counter badges" -->
<script>
export default {
  data() {
    return {
      openCount: 2,
      closedCount: 1,
    };
  },
  computed: {
    openSrText() {
      return this.openCount === 1 ? '1 open issue' : `${this.openCount} open issues`;
    },
    closedSrText() {
      return this.closedCount === 1 ? '1 closed issue' : `${this.closedCount} closed issues`;
    },
  },
  methods: {
    closeIssue() {
      this.openCount -= 1;
      this.closedCount += 1;
    },
  },
};
</script>

<template>
  <gl-tabs>
    <gl-tab title="Open" :tab-count="openCount" :tab-count-sr-text="openSrText">
      <gl-button :disabled="openCount === 0" @click="closeIssue">Close an issue</gl-button>
    </gl-tab>
    <gl-tab title="Closed" :tab-count="closedCount" :tab-count-sr-text="closedSrText">
      Closed issues
    </gl-tab>
  </gl-tabs>
</template>
```

<note>Always provide `tab-count-sr-text` when using `tab-count` to ensure screen readers announce the full context (for example, "15 open issues" instead of just "15").</note>

#### Many tabs

When the tab buttons don't fit in their container, `GlTabs` wraps them onto more lines. Resize
the example to see it. To scroll the tab buttons horizontally instead, use
[`GlScrollableTabs`](#glscrollabletabs).

```vue
<!-- live-example title="Many tabs" resizable -->
<script>
export default {
  data() {
    return {
      tabs: Array.from({ length: 20 }, (_, index) => `Tab ${index + 1}`),
    };
  },
};
</script>

<template>
  <gl-tabs>
    <gl-tab v-for="tab in tabs" :key="tab" :title="tab">Content of {{ tab }}</gl-tab>
  </gl-tabs>
</template>
```

#### Using the component HTML

When you can't use the Vue components, render the same markup and keep the ARIA attributes, the
roving `tabindex` and the keyboard navigation in sync yourself:

```html
<div class="tabs gl-tabs">
  <div class="gl-tabs-wrapper">
    <ul role="tablist" class="nav gl-tabs-nav">
      <li role="presentation" class="nav-item">
        <a
          id="tab-1-button"
          href="#"
          role="tab"
          aria-selected="true"
          aria-controls="tab-1"
          class="nav-link gl-tab-nav-item active gl-tab-nav-item-active"
          >Tab 1</a
        >
      </li>
      <li role="presentation" class="nav-item">
        <a
          id="tab-2-button"
          href="#"
          role="tab"
          tabindex="-1"
          aria-selected="false"
          aria-controls="tab-2"
          class="nav-link gl-tab-nav-item"
          >Tab 2</a
        >
      </li>
    </ul>
  </div>
  <div class="tab-content gl-tab-content">
    <div id="tab-1" role="tabpanel" aria-labelledby="tab-1-button" class="tab-pane active">
      Tab panel 1
    </div>
    <div
      id="tab-2"
      role="tabpanel"
      aria-labelledby="tab-2-button"
      class="tab-pane"
      style="display: none"
    >
      Tab panel 2
    </div>
  </div>
</div>
```

#### Keyboard navigation

When a tab button has focus, the keyboard moves between tabs as the
[WAI-ARIA tabs pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) describes. Only the active
tab button is in the tab sequence, and moving to a tab activates it.

| Keypress                                                                              | Action                            |
| ------------------------------------------------------------------------------------- | --------------------------------- |
| <kbd>Left</kbd> or <kbd>Up</kbd>                                                      | Activate the previous enabled tab |
| <kbd>Right</kbd> or <kbd>Down</kbd>                                                   | Activate the next enabled tab     |
| <kbd>Home</kbd>, <kbd>Shift</kbd>+<kbd>Left</kbd> or <kbd>Shift</kbd>+<kbd>Up</kbd>   | Activate the first enabled tab    |
| <kbd>End</kbd>, <kbd>Shift</kbd>+<kbd>Right</kbd> or <kbd>Shift</kbd>+<kbd>Down</kbd> | Activate the last enabled tab     |
| <kbd>Enter</kbd> or <kbd>Space</kbd>                                                  | Activate the focused tab          |
| <kbd>Tab</kbd>                                                                        | Move focus out of the tab list    |

Set the `no-key-nav` prop to turn off the arrow, <kbd>Home</kbd> and <kbd>End</kbd> keys. Every
enabled tab button is then in the tab sequence, and <kbd>Enter</kbd> or <kbd>Space</kbd> activates
the focused tab.

#### Add controls next to the tabs

Use the `toolbar-start` and `toolbar-end` slots to add your own links, buttons or other controls
before or after the tab list, for example a link that opens another page. The slot content renders
as you write it, at every container width, so you control its layout.

```vue
<!-- live-example title="Controls next to the tabs" resizable -->
<gl-tabs>
  <gl-tab title="Open">Open merge requests</gl-tab>
  <gl-tab title="Merged">Merged merge requests</gl-tab>
  <template #toolbar-end>
    <div class="gl-flex gl-items-center">
      <gl-button href="#" category="tertiary" icon="search">Search</gl-button>
    </div>
  </template>
</gl-tabs>
```

#### Sync the active tab with the URL

Set the `sync-active-tab-with-query-params` prop to store the active tab in a query parameter, so
that users can link to a tab and use the browser history to switch tabs. The parameter is `tab` by
default; use the `query-param-name` prop to change it. Its value is the index of the tab, unless
the tab sets the `query-param-value` prop.

```html
<gl-tabs sync-active-tab-with-query-params query-param-name="view">
  <gl-tab title="Overview" query-param-value="overview">Overview</gl-tab>
  <gl-tab title="Activity" query-param-value="activity">Activity</gl-tab>
</gl-tabs>
```

#### Style the active tab panel

Use the `active-tab-class` prop to add classes to the active tab panel only. Inactive panels are
hidden with an inline `display: none`, so a class with `!important` display utilities, such as
`!gl-flex`, would show every panel if you added it to all of them.

<component-api component="GlTabs"></component-api>

### GlTab

Each `GlTab` renders a tab panel and registers itself with the closest `GlTabs`, which renders
its tab button. Tabs can be added, removed, or re-ordered with `v-if` and `v-for`. Give each tab
a unique `key` when you do.

#### Add custom content to the tab title

Use the `title` slot to render custom content in the tab button. The tab button is a flex
container, so wrap text that mixes inline elements in a single element, such as a `<span>`.
Otherwise the spaces around the inline elements disappear.

```vue
<!-- live-example title="Custom title" -->
<gl-tabs>
  <gl-tab>
    <template #title><span>I'm a <strong>custom</strong> title</span></template>
    Tab contents 1
  </gl-tab>
  <gl-tab title="Tab 2">Tab contents 2</gl-tab>
</gl-tabs>
```

Don't place interactive elements in the `title` slot. The tab button is a link, which can't
contain interactive elements.

#### Apply custom classes to the tab button

Use the `title-item-class` prop to add classes to the `<li>` element, and the `title-link-class`
prop to add classes to the `<a>` element of a tab button. Use the `title-link-attributes` prop to
add attributes to the `<a>` element.

#### Lazy load the tab content

Set the `lazy` prop on a `GlTab` to render its content only while it's active. The content is
destroyed when the tab is deactivated. Set the `lazy` prop on `GlTabs` to make every tab lazy.

```vue
<!-- live-example title="Lazy tabs" -->
<gl-tabs>
  <gl-tab title="Regular tab">I'm always rendered</gl-tab>
  <gl-tab title="Lazy tab" lazy>I'm only rendered while active</gl-tab>
</gl-tabs>
```

#### Disable a tab

Set the `disabled` prop to prevent a tab from being activated. Its tab button stays visible, but
can't be clicked, and keyboard navigation skips it. When the active tab becomes disabled, the
first enabled tab is activated instead.

#### Control the active tab

Use `v-model` on `GlTabs` to control the active tab by its index, or set the `active` prop on a
`GlTab` to activate it. When the tab at the `v-model` index is disabled, the closest enabled tab is
activated instead. A disabled tab ignores its `active` prop.

```html
<script>
  export default {
    data() {
      return { tabIndex: 0 };
    },
  };
</script>

<template>
  <div>
    <gl-tabs v-model="tabIndex">
      <gl-tab title="General">General settings</gl-tab>
      <gl-tab title="Premium" disabled>Premium settings</gl-tab>
      <gl-tab title="Advanced">Advanced settings</gl-tab>
    </gl-tabs>
    <gl-button @click="tabIndex = 2">Show advanced settings</gl-button>
  </div>
</template>
```

<component-api component="GlTab"></component-api>

### GlScrollableTabs

By default, `GlTabs` wraps tab buttons onto more lines when they overflow the container. To
scroll the tab buttons horizontally instead, use `GlScrollableTabs`. It shows scroll buttons at
the start and the end of the tab list while there are more tabs to see, and keyboard navigation
scrolls the focused tab into view. Each tab button keeps the width of its title, so longer titles
stay on one line. Resize the example to see it.

```vue
<!-- live-example title="Scrollable tabs" resizable -->
<script>
export default {
  data() {
    return {
      tabs: [
        'Overview',
        'Activity',
        'Merge requests',
        'Pipelines',
        'CI/CD',
        'Jobs',
        'Environments',
        'Vulnerability report',
        'Dependency list',
        'Security configuration',
        'Releases',
        'Packages and registries',
        'Analytics',
        'Wiki',
        'Snippets',
        'Settings',
      ],
    };
  },
};
</script>

<template>
  <gl-scrollable-tabs>
    <gl-tab v-for="tab in tabs" :key="tab" :title="tab">{{ tab }} content</gl-tab>
  </gl-scrollable-tabs>
</template>
```

`GlScrollableTabs` composes `GlTabs` and passes through every listener and prop, and every slot
except `toolbar-start` and `toolbar-end`. Those two slots hold the scroll buttons, so don't use
them for your own controls. Use the `scroll-left-label` and `scroll-right-label` props to change
the accessible names of the scroll buttons.

<component-api component="GlScrollableTabs"></component-api>
