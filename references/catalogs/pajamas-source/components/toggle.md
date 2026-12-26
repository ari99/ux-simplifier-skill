---
name: Toggle
description: A toggle is a visual switch which acts as a boolean.
related:
  - checkbox
  - radio-button
  - button-group
---

## Examples

```vue
<!-- live-example title="Toggle" -->
<script>
export default {
  data() {
    return {
      toggleValue: true,
    };
  },
};
</script>

<template>
  <gl-toggle
    v-model="toggleValue"
    label="Enable notifications"
    label-id="notifications-toggle"
    help="Get notified about activity on this project."
  />
</template>
```

[View in Pajamas UI Kit →](https://www.figma.com/file/qEddyqCrI7kPSBjGmwkZzQ/%F0%9F%93%99-Component-library?type=design&node-id=425-140&mode=design)

## Structure

<figure-img alt="Numbered diagram of a toggle structure" label="Toggle structure" src="/img/toggle-structure.svg"></figure-img>

1. **Label**: Describes the control when the toggle is on.
1. **Description**: (optional) Provides more context for the label.
1. **Switch**: Visual indication of whether the toggle is on or off.
1. **Body**: Containing body for the switch to move on and off.
1. **Help text**: Clarifies the outcome of changing the toggle state.

## Guidelines

### When to use

- There's a binary choice for enabling a setting ([ux-research#1215](https://gitlab.com/gitlab-org/ux-research/-/issues/1215#note_492752885)). For examples, choices that follow a boolean relationship like on/off, true/false, enable/disable, or activate/deactivate.
- The item being toggled has a default state. For example, notifications default to off for a merge request you haven't participated in.
- The result of changing the toggle state is immediately effective and there's **no need** for an additional action to apply or save a change.

### When not to use

- A submit button is needed to apply or save a selection.
- When the setting exists within a form that has other elements, like text inputs or checkboxes, that need to be saved or submitted.
- Two choices don't map to a boolean relationship like on/off.
- There are more than two choices.
- If multiple items can be selected, including nested items, and the result of the selection has to be saved or submitted, consider using a [checkbox](/components/checkbox) instead.
- If only one item can be selected and the result of the selection has to be saved or submitted, consider using a [radio button](/components/radio-button) instead.
- If making a selection from a list of items, consider using a [combobox](/components/dropdown-combobox) instead.
- If changing the content view or presentation in the context of that content, consider using a [button group](/components/button-group) instead.

### Appearance

- Toggle labels are set in bold, positioned above the element by default.
- The label can be positioned to the left if only a single toggle is being used.
- The description sits below the label.

```vue
<!-- live-example title="Label positioned left" -->
<script>
export default {
  data() {
    return {
      toggleValue: true,
    };
  },
};
</script>

<template>
  <gl-toggle
    v-model="toggleValue"
    label="Enable Service Desk"
    label-id="service-desk-toggle"
    label-position="left"
    help="Provide support without giving people access to your instance."
  />
</template>
```

### Behavior

- Consider providing feedback of the toggle state change by using a [toast](/components/toast).
- Use the `disabled` prop when a setting isn't available to change, such as when it's enforced by a top-level group.
- Use the `is-loading` prop while a change is being saved. The toggle stays disabled until the request completes.

```vue
<!-- live-example title="Disabled Toggle" -->
<script>
export default {
  data() {
    return {
      toggleValue: true,
    };
  },
};
</script>

<template>
  <gl-toggle
    v-model="toggleValue"
    disabled
    label="Require two-factor authentication"
    label-id="disabled-toggle"
    help="Enforced by your top-level group."
  />
</template>
```

```vue
<!-- live-example title="Loading Toggle" -->
<script>
export default {
  data() {
    return {
      toggleValue: true,
    };
  },
};
</script>

<template>
  <gl-toggle
    v-model="toggleValue"
    is-loading
    label="Enable Auto DevOps"
    label-id="loading-toggle"
    help="Automatically build, test, and deploy your application."
  />
</template>
```

### Content

#### Label

- Concisely describe what the control does when the toggle is on.

#### Description

- Optional: Provides more context for the label.
- Only available using a vertical layout.

#### Help text

- Clarifies the outcome of changing the toggle state.
- Only available using a vertical layout.

### Accessibility

- The `gl-toggle` component requires an `id`, which is used in the `aria-labeledby` attribute value.
- Use `aria-describedby` to associate the description and help text with the toggle for a screen reader user.

#### Toggle with label

```vue
<gl-toggle v-model="notifications" :label="__('Notifications')" />
```

#### Toggle with hidden label

```vue
<gl-toggle v-model="notifications" :label="__('Notifications')" label-position="hidden" />
```

## Code reference

### GlToggle

<component-api component="GlToggle"></component-api>
