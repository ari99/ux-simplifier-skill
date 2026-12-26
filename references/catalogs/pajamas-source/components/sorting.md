---
name: Sorting
description: Sorting allows users to quickly re-organize similar content on a long list when the default order may be insufficient for users to scan the data set.
related:
  - dropdown-disclosure
  - dropdown-combobox
  - filter
---

## Examples

```vue
<!-- live-example title="Sorting" height="160px" -->
<script>
export default {
  data() {
    return {
      sortOptions: [
        { value: 'created', text: 'Created date' },
        { value: 'updated', text: 'Updated date' },
        { value: 'milestone', text: 'Milestone due date' },
      ],
      localSortBy: 'created',
      localIsAscending: false,
    };
  },
};
</script>

<template>
  <gl-sorting
    :sort-options="sortOptions"
    :sort-by="localSortBy"
    :is-ascending="localIsAscending"
    @sort-by-change="localSortBy = $event"
    @sort-direction-change="localIsAscending = $event"
  />
</template>
```

[View in Pajamas UI Kit →](https://www.figma.com/design/qEddyqCrI7kPSBjGmwkZzQ/%F0%9F%93%99-Component-library?node-id=123918-16146)

## Structure

<todo>Add structure image.</todo>

## Guidelines

### When to use

- Use the sorting component when the list has pagination and spans multiple pages, as it can make it easier for users to digest and find relevant content.
- A user's sort selections are meant to be persisted. If they make a sort selection and then leave the page, when they return to the page, their previous sort selections will be preserved.
- Sorting can occur in tables and in lists. While sorting in lists relies on the sorting component described on this page, sorting within a table happens in the table header. [See table sorting guidelines](/components/table#ordering-sorting).

### When not to use

- When using the sorting component, make sure the list in the dropdown doesn't contain more than 10 items, otherwise it will create usability problems. [See combobox guidelines](/components/dropdown-combobox).
- If a list is static, easy to search/scan, or where the data set won't grow, the sorting component is unnecessary.

### Appearance

- The sorting component is comprised of two parts: a dropdown, and a sort direction icon button.

### Sizes

Use the `size` prop to render a small variant of the dropdown toggle and sort
direction button, for use in constrained spaces such as a settings drawer.

```vue
<!-- live-example title="Small size" height="160px" -->
<script>
export default {
  data() {
    return {
      sortOptions: [
        { value: 'created', text: 'Created date' },
        { value: 'updated', text: 'Updated date' },
        { value: 'milestone', text: 'Milestone due date' },
      ],
      localSortBy: 'updated',
      localIsAscending: false,
    };
  },
};
</script>

<template>
  <gl-sorting
    size="small"
    :sort-options="sortOptions"
    :sort-by="localSortBy"
    :is-ascending="localIsAscending"
    @sort-by-change="localSortBy = $event"
    @sort-direction-change="localIsAscending = $event"
  />
</template>
```

### Behavior

- The dropdown allows users to choose their sorting criteria, whether it be by label, date, or popularity.
- As soon as an item in the dropdown is selected, the list content re-sorts automatically.
- The sort dropdown allows for sorting by a single selected item.
- The sort direction icon button allows users to change the direction of the sort, from ascending to descending or vice-versa.
- Avoid using invisible attributes for sorting because it lacks visual reinforcement of the user's action, which can be confusing.
- The default sort order on a list is determined by the designer on a page-by-page basis.
- When only one sort option is relevant (for example, a board that only supports manual ordering), you can choose to disable the sorting component with the `disabled` prop instead of hiding it, so users can still see how the list is sorted.

### Accessibility

- The sort dropdown uses a listbox pattern and announces "Sort by" plus the button text.
- The sort direction toggle button must have an accessible name that reflects the current direction and the action it will perform. For example, `Sort ascending` or `Sort descending`. The component automatically generates this label from the current sort direction; use the `sortDirectionToolTip` prop to override it with a custom accessible name.
- When a sort option disables the direction toggle (for example, `Most relevant`), the button is marked `aria-disabled` and retains an accessible name explaining why it is unavailable, so keyboard and screen reader users are informed.
- When the `disabled` prop disables the whole control, the direction toggle's accessible name changes to `Sorting is unavailable for <sort field>` (for example, `Sorting is unavailable for Manual`) instead of describing a direction. Screen reader users learn both that sorting is unavailable and how the list is currently sorted.
- After a sort selection is made and the list re-sorts, announce the change to screen reader users with a live region when the update is not immediately obvious from the surrounding context.
- Keyboard navigation is inherited from `GlCollapsibleListbox`. See [dropdown combobox accessibility guidelines](/components/dropdown-combobox#accessibility).

## Code reference

### GlSorting

The sorting component allows the user to select the field on which they would like to sort a list
and whether to sort in ascending or descending order.

Provide a list of sort options via the `sortOptions` prop with this structure:

```typescript
type sortOptionsProp = Array<{
  value: string;
  text: string;
  directionToggleDisabled?: boolean;
}>;
```

The `value` should be a unique primitive value, and `text` is the user-facing
string for that option.

Set the currently selected sort option by passing a value to the `sortBy` prop.
This should equal one of the `sortOptions` values. The selected sort option is
rendered with a check mark next to it in the dropdown menu.

When the user changes the selected sort option, a `sort-by-change` event is
emitted, with the `value` of the option as the only payload.

The text of the dropdown trigger button is the `text` of the selected sort
option. Pass a string to the `text` prop to override this behavior.

When the user clicks on the sort direction button, a `sort-direction-change`
event is emitted, with a boolean value as its only payload. If the payload is
`true`, the new order is ascending; otherwise it's descending.

The sort direction button's tooltip and `aria-label` are automatically derived
from the current sort direction. Pass a string to the `sortDirectionToolTip`
prop (`String`, default: `null`) to override both with a custom label.

Some sort options have no ascending/descending meaning, such as a "Most
relevant" sort. To disable the sort direction button for these, set
`directionToggleDisabled: true` on the relevant `sortOptions` entries; the
button is then automatically disabled whenever such an option is selected.

When disabled, the button stays visible to avoid layout shifts and focus loss
when switching sort options, but it is marked `aria-disabled`, keeps an
accessible name explaining why it is unavailable, and no longer emits
`sort-direction-change`.

To disable the entire control (dropdown and toggle), set the `disabled` prop (`Boolean`, default: `false`). This is useful when there's only one relevant sort option, such as a board that only supports manual ordering. Instead of hiding the control, keep it visible but disabled so users can see how the list is sorted. While `disabled`, neither `sort-by-change` nor `sort-direction-change` is emitted, and the direction toggle's accessible name always changes to `Sorting is unavailable for <sort field>`, taking precedence over `sortDirectionToolTip`.

A complete implementation example might look like:

```vue
<!-- live-example title="With disabled sort direction" -->
<script>
export default {
  data() {
    const sortOptions = [
      {
        value: 'name',
        text: 'Name',
      },
      {
        value: 'date',
        text: 'Date',
      },
      {
        value: 'relevant',
        text: 'Most relevant',
        directionToggleDisabled: true,
      },
    ];

    return {
      isAscending: false,
      sortBy: sortOptions[0].value,
      sortOptions,
    };
  },
  methods: {
    onSortByChange(value) {
      this.sortBy = value;
      this.sortMyData(this.sortBy, this.isAscending);
    },
    onDirectionChange(isAscending) {
      this.isAscending = isAscending;
      this.sortMyData(this.sortBy, this.isAscending);
    },
    sortMyData(sortBy, isAscending) {
      // Use sortBy and direction to sort your data
    },
  },
};
</script>

<template>
  <gl-sorting
    :sort-options="sortOptions"
    :sort-by="sortBy"
    :is-ascending="isAscending"
    @sort-by-change="onSortByChange"
    @sort-direction-change="onDirectionChange"
  />
</template>
```

<component-api component="GlSorting"></component-api>
