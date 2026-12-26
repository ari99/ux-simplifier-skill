---
name: Path
description: Paths are horizontal process flows composed of a series of stages.
extendedNotice:
  contactPreset: ux-designers-and-gitlab-ui
related:
  - tabs
---

## Examples

```vue
<!-- live-example title="Path" -->
<script>
export default {
  data() {
    return {
      items: [
        { title: 'Manage', metric: '2h' },
        { title: 'Plan', metric: '1d' },
        { title: 'Create', metric: '3d' },
        { title: 'Verify', metric: '4h' },
        { title: 'Package', metric: '30m' },
        { title: 'Secure', metric: '1h' },
        { title: 'Release', metric: '2d' },
        { title: 'Configure', metric: '45m', disabled: true },
        { title: 'Monitor', metric: '6h' },
        { title: 'Govern', metric: '3h' },
      ],
    };
  },
};
</script>

<template>
  <gl-path :items="items" />
</template>
```

<todo>Add to Pajamas UI Kit.</todo>

## Structure

<todo>Add structure image.</todo>

## Guidelines

### When to use

- When there is a process with unique content at each stage, for example, a [DevOps lifecycle](https://about.gitlab.com/stages-devops-lifecycle/).

### When not to use

- To segment tasks that are related and linear, use a [Multi step form template](/components/form-multi-step) instead.
- To represent percentage of completion or progress of an activity, process, or task, use a [progress bar](/components/progress-bar) instead.

### Variants

1. **Simple Path**: A simple path only contains stages with labels.
1. **Counter Path**: A counter path contains stages with a counter [badge](/components/badge) showing the number of items it contains. If there are any `All`, `Overview`, or `Summary` stages, then the counter of that stage should equal the sum total of all the others. Counters shouldn’t be included if they break this pattern.
1. **Metric Path**: A metric path contains stages with an abbreviated metric, such as `12d` or `1.5h`. The metric can be an integer or float, but should be limited to 5 digits maximum (and fewer when possible). Don’t use multiple metric types on a single path. For example, `1d` and `6kg`.
1. **Combination Path**: Some processes may be more complicated and require a path with a combination of icons, counters, and metrics. An icon can also be used at a specific stage, such as an `Overview`, to make it stand out more. Try to limit path complication by only using necessary attributes.

### Accessibility

#### Keyboarding

| Key            | Action                                                                                                                                                           |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <kbd>Tab</kbd> | When focus is outside of the path, moves focus to the active stage. If focus is on the active stage, moves focus to the content within the content of that stage |
| <kbd>→</kbd>   | Focuses and activates the next stage in the path. If the current tab is the last tab in the tab list, it activates the first tab.                                |
| <kbd>←</kbd>   | Focuses and activates the previous stage in the path. If the current tab is the first tab in the tab list, it activates the last tab.                            |

### GlPath

Use the `default` slot to render custom content, such as a popover, for each path item.

```vue
<!-- live-example title="With popovers" -->
<script>
export default {
  data() {
    return {
      items: [
        { title: 'Manage', metric: '2h' },
        { title: 'Plan', metric: '1d' },
        { title: 'Create', metric: '3d' },
        { title: 'Verify', metric: '4h' },
        { title: 'Package', metric: '30m' },
        { title: 'Secure', metric: '1h' },
        { title: 'Release', metric: '2d' },
        { title: 'Configure', metric: '45m', disabled: true },
        { title: 'Monitor', metric: '6h' },
        { title: 'Govern', metric: '3h' },
      ],
    };
  },
};
</script>

<template>
  <gl-path :items="items">
    <template #default="{ pathItem, pathId }">
      <gl-popover placement="bottom" :target="pathId">
        <template #title>
          {{ pathItem.title }}
        </template>
        {{ pathItem.metric }}
      </gl-popover>
    </template>
  </gl-path>
</template>
```

#### Implemetation

The component should be initialized with an array of data objects. By
default, the first item in the array will be selected. This can be
overridden by passing in an object with the selected property set to
true.

```js
items: [
  {
    title: 'First',
  },
  {
    title: 'Second',
    selected: true
  },
  ...
```

Once an item has been selected the `selected` event will be emitted.
The emitted event will include the entire object at the selected index.

##### Customization

Additional attributes can be configured via the `items` object. Currently
support for `metric` and `icon` are provided. Please see the individual
examples for further information on these.

#### Additional information

A `backgroundColor` property can be specified when using this component
on different colored backgrounds.

<component-api component="GlPath"></component-api>
