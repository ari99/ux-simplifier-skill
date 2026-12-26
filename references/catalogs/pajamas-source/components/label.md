---
name: Label
description: Labels are editable objects that allow users to manually categorize other objects, like issues, merge requests, and epics. They have a name, description, and a customizable color. They provide a quick way to recognize which categories the labeled object belongs to.
extendedNotice:
  owners: group::project management
  contacts:
    - text: '#g_project-management on slack'
      url: 'https://gitlab.slack.com/channels/g_project-management'
related:
  - badge
---

## Examples

```vue
<!-- live-example title="Label" -->
<gl-label background-color="#D9C2EE" title="Label title" target="#" />
```

[View in Pajamas UI Kit →](https://www.figma.com/file/qEddyqCrI7kPSBjGmwkZzQ/%F0%9F%93%99-Component-library?type=design&node-id=425-127&mode=design)

## Structure

<todo>Add structure image.</todo>

## Guidelines

### When to use

- To categorize objects like issues, merge requests, and epics with user-defined tags.
- When a user needs to manually organize and filter content by custom categories.
- To visually group related items across different views using a consistent color and name.
- When mutually exclusive categorization is needed, use scoped labels (for example, `workflow::in review` and `workflow::ready for design` cannot coexist on the same object).

### When not to use

- If displaying more generic object metadata that are not categories, consider using [badges](/components/badge).

### Variants

1. **Scoped Labels**: Scoped labels are a unique type of label, characterized by their mutually exclusive behavior. Each scoped label has a `key` and a `value`. An issue, epic, or merge request can only have one scoped label of a specific `key`. For example, if an issue has the label `workflow::ready for design`, it cannot have any other `workflow::` labels at the same time. Applying a second `workflow::` label will automatically replace the former. A scoped label is visually differentiated from a regular label by the contrasting colors on the left and right sides of the label.

```vue
<!-- live-example title="Scoped" -->
<gl-label background-color="#D9C2EE" title="scoped::label" target="#" scoped />
```

### Behavior

- Clicking on a label filters the view, or navigates the user to a list view filtered by that label.
- Users can manually filter lists and other types of views by labels.
- Labels can include a [`close` icon](/product-foundations/iconography-directory/?q=~close) that, when clicked, remove the label from the interface.

A label almost always appears as part of a set on an issue or merge request row rather than on its own. Pass
`description` to give each label a [tooltip](/components/tooltip), and use `size="sm"` in dense lists.

```vue
<!-- live-example title="Label list" -->
<script>
export default {
  data() {
    return {
      labels: [
        {
          id: 1,
          title: 'workflow::in dev',
          color: '#428BCA',
          description: 'Actively being worked on',
          scoped: true,
        },
        {
          id: 2,
          title: 'type::maintenance',
          color: '#A8D695',
          description: 'Reduces technical debt or improves tooling',
          scoped: true,
        },
        {
          id: 3,
          title: 'frontend',
          color: '#D9C2EE',
          description: 'Changes to client-side code',
          scoped: false,
        },
      ],
    };
  },
};
</script>

<template>
  <div class="gl-flex gl-flex-wrap gl-items-center gl-gap-2">
    <gl-label
      v-for="label in labels"
      :key="label.id"
      :background-color="label.color"
      :title="label.title"
      :description="label.description"
      :scoped="label.scoped"
      size="sm"
      target="#"
    />
  </div>
</template>
```

```vue
<!-- live-example title="With close" -->
<gl-label background-color="#D9C2EE" title="Label title" target="#" show-close-button />
```

### Content

#### Description

- A label's description is shown in a [tooltip](/components/tooltip) when hovering or focusing the label.

```vue
<!-- live-example title="With description" -->
<gl-label
  background-color="#D9C2EE"
  title="Label title"
  description="Description text"
  target="#"
/>
```

#### Footer

- In addition to the description, a label may require footer content in the [tooltip](/components/tooltip) shown when hovering or focusing the label. For example, if the label is archived.

```vue
<!-- live-example title="With tooltip footer" -->
<gl-label
  background-color="#D9C2EE"
  title="Label title"
  description="Description text"
  target="#"
  footer="Footer text"
/>
```

### Accessibility

- Label title must be present. Title is the visible text and accessible name.
- Labels that function as links must be unique and descriptive so a screen reader user understands where the link leads.
- When a label includes a close button, the button must have an accessible name (for example, `aria-label="Remove label: Label title"`) so a screen reader user knows which label will be removed.
- A label's description is surfaced in a [tooltip](/components/tooltip). Ensure the tooltip is accessible to keyboard and screen reader users.

#### Keyboard navigation

- Label links can be focused with <kbd>Tab</kbd> and activated with <kbd>Enter</kbd>.
- Close buttons can be focused with <kbd>Tab</kbd> and activated with <kbd>Enter</kbd> or <kbd>Space</kbd>.

## Code reference

### GlLabel

<component-api component="GlLabel"></component-api>
