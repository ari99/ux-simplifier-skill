---
name: Combobox
description: A combobox is a panel of options typically opened by a button or text input.
related:
  - dropdown-disclosure
  - button
  - accordion
---

## Examples

```vue
<!-- live-example title="Simple listbox" height="300px" -->
<script>
export default {
  data() {
    return {
      items: [
        { value: 'minimal_access', text: 'Minimal Access' },
        { value: 'guest', text: 'Guest' },
        { value: 'planner', text: 'Planner' },
        { value: 'reporter', text: 'Reporter' },
        { value: 'developer', text: 'Developer' },
        { value: 'maintainer', text: 'Maintainer' },
        { value: 'owner', text: 'Owner', disabled: true },
      ],
      selected: 'developer',
    };
  },
};
</script>

<template>
  <gl-collapsible-listbox v-model="selected" :items="items" />
</template>
```

<note>Listbox styles will be updated to match the UI kit.</note>

[View in Pajamas UI Kit →](https://www.figma.com/file/qEddyqCrI7kPSBjGmwkZzQ/%F0%9F%93%99-Component-library?type=design&node-id=425-14&mode=design)

## Structure

<figure-img alt="Numbered diagram of a combobox widget structure" label="Combobox widget structure" src="/img/dropdown-combobox-structure.svg"></figure-img>

1. **Text input or button**: Triggers the panel to open or close.
1. **Panel**: Wraps the content.
1. **Header** (optional): Provides more context for the options.
1. **Header action** (optional): Changes the selected state of options.
1. **Listbox**: A group of options.
1. **Option**: Item available for selection.
1. **Scrim**: Gradient overlay when items overflow the panel.
1. **Footer** (optional): Contains 2 or less actions related to the options.
1. **Search within** (optional for [collapsible listbox](#variants)): A nested input can limit the number of available options.
1. **Section title** (optional): Groups options under a shared title.
1. **Selected option**: Option in selected state.

## Guidelines

### When to use

- To select options within a listbox ([`role="listbox"`](https://www.w3.org/TR/wai-aria-1.2/#listbox)) of single or multiselect options ([`role="option"`](https://www.w3.org/TR/wai-aria-1.2/#option)).
- For sorting a list (see [reference](#reference)).
- If an option is more than just text. For example, if an avatar or other graphical elements is included as part of the option.

### When not to use

- If you need to solely display a list of actions (semantic buttons or links, not `role="option"`), then use a [disclosure](/components/dropdown-disclosure) instead.
- If a user is selecting a single text option from a group of options within a [form](/patterns/forms), consider using a [select](/components/select), [radio group](/components/radio-button), or [checkboxes](/components/checkbox) instead.
- If you need a way for a user to expand or collapse a content section, use an [accordion](/components/accordion) instead.

### Variants

There are two combobox variants that vary based on how they are triggered, whether through a button or a text input.
See [diagram](/components/dropdown-overview#when-to-use-each-component) for additional help in choosing between them.

- **Collapsible listbox** (`GlCollapsibleListbox`, most common): A button triggers a panel of single or multiselect options.
- **Combobox** (`GlFormCombobox`): A text input triggers a panel of options. An optional button next to the input can also trigger the panel.

#### Trigger buttons

A [button](/components/button) that triggers a combobox comes in a few variants to fit different situations.

- **Dropdown button**: A dropdown button has a [`chevron-down` icon](/product-foundations/iconography-directory?q=~chevron-down) to the right of the text label to indicate it will toggle additional content.
- **Icon dropdown**: An icon button, like one that uses the vertical or horizontal [ellipsis icons](/product-foundations/iconography-directory?q=elli), functions similarly to other trigger buttons with the only difference being only an icon label with no visible text.

### Size

- **Trigger**: The [text input](/components/text-input) or [button](/components/button) width is determined by the properties available for each of those components.
- **Panel**: Has a minimum and maximum width and a maximum height to keep content near the trigger and to keep panels consistent throughout the UI. The height of the panel is initially set to the height of its content (dynamic height) when less than the maximum, but can optionally be set to always use a fixed height. See [fluid width](#fluid-width) and [match trigger width](#match-trigger-width) for guidance on when to allow different panel widths.

#### Fluid width

The `fluid-width` prop adjusts the dropdown panel width based on the content, up to a maximum width. This is useful for a dropdown with variable-length content like usernames, file paths, or user-generated text.

Use it when avoiding truncation is more important than maintaining consistent widths across multiple dropdown components.

#### Match trigger width

The `panelMatchTriggerWidth` prop makes the dropdown panel match the width of its trigger element. This can be useful in focused flows like registration forms, wizards, or full-screen experiences where form fields are large (400-500px) and multiple dropdowns appear in close proximity.

Use it in the rare occasions when visual consistency between the trigger and panel is critical. Avoid using it in constrained spaces, alongside other dropdown size variants, or for secondary UI controls like filters and sort dropdowns.

### Behavior

- By default, the panel opens below the trigger button and is aligned to the left of it.
- The panel can be positioned to the right of the trigger button if it makes more sense in the layout.
- When there isn't enough space in the viewport, the panel uses edge detection to position it above and/or aligned to the right of the trigger button.
- When the panel boundaries don't allow it to flip to the other side of the trigger button because there isn't enough space, it shifts along the x-axis.
- There will always be some padding between the vertical edges of the panel and the vertical edges of the viewport.
- The tip of the panel points at the trigger and is center-aligned with it by default.
- If the content within the panel exceeds the maximum height then a scrim (gradient overlay) appears at the bottom of the panel as an overflow affordance. When a user has scrolled to the bottom of the overflowed content the scrim is removed.
- A panel is closed by clicking outside of it, using the <kbd>Esc</kbd> key, or by focus moving to an element outside of the component.
- Two or less actions that don't scroll can be fixed in a footer at the bottom of a panel. Unlike a header action, a footer action doesn't change the state of the options within the panel.
- Collapsible listbox:
  - An optional text input _within_ the panel can limit available options when a term is entered.
  - For single select:
    - When an option is selected, the panel is closed and the control updated.
    - If `Any` or `All` is included, it should be the first option to indicate that any or all parameters can apply.
  - For multiselect:
    - When one or more options are selected, they can optionally be grouped in a section above unselected options, although they may not be visibly grouped until the selections are applied and the panel is opened again.
    - When one or more options are selected, the panel stays open until the user closes it by one of the available methods. An `Apply` button is not necessary. Depending on the logic, the selection may sync with the database on each selection and update the UI in real-time, or it may sync with the database after the panel is closed and then update the UI.
    - A header action can change per use case. For example, a `Select all` action can change to `Unselect all` after options are selected.
- Combobox:
  - A user can either type a term in the text input or select an available option.
  - The text input can use autocomplete capability based on available options.
  - When an option is selected, the panel is closed and the text input updated with the selection.

A footer action, like a link to manage labels, sits below a header action without changing what's selected:

```vue
<!-- live-example title="Listbox with header and footer actions" height="360px" -->
<script>
export default {
  data() {
    return {
      items: [
        { value: 'bug', text: 'bug' },
        { value: 'feature', text: 'feature' },
        { value: 'documentation', text: 'documentation' },
        { value: 'discussion', text: 'discussion' },
        { value: 'priority::1', text: 'priority::1' },
        { value: 'priority::2', text: 'priority::2', disabled: true },
        { value: 'priority::3', text: 'priority::3', disabled: true },
        { value: 'workflow::in-dev', text: 'workflow::in dev' },
        { value: 'workflow::in-review', text: 'workflow::in review' },
        { value: 'confirmed', text: 'confirmed' },
      ],
      selected: ['feature', 'documentation'],
    };
  },
  methods: {
    onReset() {
      this.selected = [];
    },
  },
};
</script>

<template>
  <gl-collapsible-listbox
    v-model="selected"
    :items="items"
    multiple
    toggle-text="Labels"
    header-text="Assign labels"
    reset-button-label="Clear"
    @reset="onReset"
  >
    <template #footer>
      <gl-collapsible-listbox-footer>
        <gl-collapsible-listbox-footer-button href="#" data-testid="footer-bottom-button">
          Manage labels
        </gl-collapsible-listbox-footer-button>
      </gl-collapsible-listbox-footer>
    </template>
  </gl-collapsible-listbox>
</template>
```

A header action can also select or clear every option at once:

```vue
<!-- live-example title="Listbox with header action" height="360px" -->
<script>
export default {
  data() {
    return {
      items: [
        { value: 'asmith', text: 'Alex Smith' },
        { value: 'priya_k', text: 'Priya Kumar' },
        { value: 'tchen', text: 'Taylor Chen' },
        { value: 'omar_j', text: 'Omar Jackson' },
        { value: 'ldiaz', text: 'Lucia Diaz' },
      ],
      selected: [],
    };
  },
  methods: {
    selectAllItems() {
      this.selected = this.items.map(({ value }) => value);
    },
    onReset() {
      this.selected = [];
    },
  },
};
</script>

<template>
  <gl-collapsible-listbox
    v-model="selected"
    :items="items"
    multiple
    toggle-text="Reviewers"
    header-text="Assign reviewers"
    reset-button-label="Unassign all"
    show-select-all-button-label="Select all"
    @reset="onReset"
    @select-all="selectAllItems"
  />
</template>
```

#### Validation

- Error validation is shown inline and may happen in real-time or on submission if used in a form.
- Real-time validation should help a user understand and remedy the error if possible.
- A validation message should always be visible and not placed in a tooltip. The message is placed directly below the trigger element, similar to [form validation](/patterns/forms/#validation), and both are presented in an error state, which changes the text and border color of the trigger element to red.

### Content

- Placeholder text in an input should only be used for extra, non-essential information when the input purpose is still understood in its absence; it's not a replacement for a visible label. An exception is the [search](/components/search) input, which includes a [`search` icon](/product-foundations/iconography-directory?q=~search) to further clarify its purpose.
- A header can provide context for the list of options.
- Within a listbox:
  - Section titles can categorize options into meaningful groups.
  - Option text should be concise and clearly indicate the choice it represents.
  - When possible, the order of options should follow numeric (`Option 1`, `Option 2`, `Option 3`…), alpha (`Option A`, `Option B`, `Option C`…), or natural (`Option 1–3`, `Option 4–7`, `Option 8–11`…) ordering.
- Actions within a footer should be concise and relate to the options.

### Unavailable options

- Hide an option when:
  - The option will never apply to this user, for example, restricted by their subscription tier or role.
  - The option represents functionality that has been removed.
  - The option is temporarily unavailable because of the current state, for example, conflicts with another field choice, and will become available again when that state changes.
- Disable an option only when a user doesn't need to read or understand the item. Disabled styling uses a text color that fails text contrast requirements, so the content of a disabled item is not reliably perceivable. Do not rely on a disabled item to communicate what it is or why it is unavailable.
- When a user needs to know why an option is unavailable, communicate that information outside the list rather than on the item itself. For example, use a message near the control or help content to explain what is unavailable and what action a user can take.

### Accessibility

- A text input must be clearly labeled and identified.
- See the [WAI-ARIA Combobox documentation](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/) for more details.
- See the [WAI-ARIA Listbox documentation](https://www.w3.org/WAI/ARIA/apg/patterns/listbox/) for more details.
- When options in a panel are filtered, a screen reader should announce how many options are now available via `aria-live`.
- It should be clear for all modalities whether an option is selected or not.

## Code reference

A collapsible listbox is a button that toggles a panel containing a list of options.
It supports single and multi-selection.

**Single-select:** By default, selecting an option will update the toggle label with the choice.
But the custom toggle text can be provided.
When option is selected, the dropdown will be closed and focus set on the toggle button.

**Multi-select:** Selecting an option will not update the toggle, but it can be customized
providing `toggleText` property. Also, selecting or deselecting an item won't close the dropdown.

### Icon-only listbox

Icon-only listboxes must have an accessible name.
You can provide this with the combination of `toggleText` and `textSrOnly` props.

For single-select listboxes `toggleText` will be set to the selected item's `text` property value
by default.

Optionally, you can use `no-caret` to remove the caret and `category="tertiary"` to remove the border.

```vue
<!-- live-example title="With no-caret and sr-only text" height="200px" -->
<script>
export default {
  data() {
    return {
      items: [
        { value: 'morning', text: 'Morning' },
        { value: 'afternoon', text: 'Afternoon' },
        { value: 'evening', text: 'Evening' },
        { value: 'night', text: 'Night' },
      ],
      selected: 'morning',
    };
  },
};
</script>

<template>
  <gl-collapsible-listbox
    v-model="selected"
    icon="clock"
    category="tertiary"
    :items="items"
    :toggle-text="selected"
    no-caret
    text-sr-only
  />
</template>
```

### Labeling the listbox

#### Default toggle

- The `toggleId` prop sets the `id` of the toggle element. The `toggleId` value must match the form group's `labelFor` value to associate the label and toggle correctly.
- Prefer using `toggleId` over `toggleAriaLabelledBy`, as it is more similar to how label elements are associated with other form components.

```vue
<!-- live-example title="Labeled default toggle" height="200px" -->
<script>
export default {
  data() {
    return {
      items: [
        { value: 'jane-doe', text: 'Jane Doe' },
        { value: 'christine-calamary', text: 'Christine Calamary' },
        { value: 'spenser-griffin', text: 'Spenser Griffin' },
      ],
      selected: 'jane-doe',
    };
  },
};
</script>

<template>
  <gl-form-group label="Assignee" label-for="unique-id-form-1">
    <gl-collapsible-listbox :items="items" toggle-id="unique-id-form-1" v-model="selected">
      {{ selected }}
    </gl-collapsible-listbox>
  </gl-form-group>
</template>
```

#### Custom toggle

- Set the `toggleId` as defined in the [Default toggle section](/components/dropdown-combobox#default-toggle)
- Destructure the `accessibilityAttributes` object onto the `#toggle` template
- Bind the accessibility attributes to the first child element in your custom toggle

```vue
<template #toggle="{ accessibilityAttributes }">
  <button v-bind="accessibilityAttributes">// Custom toggle details</button>
</template>
```

```vue
<!-- live-example title="Labeled custom toggle" height="200px" -->
<script>
export default {
  data() {
    return {
      items: [
        { value: 'jane-doe', text: 'Jane Doe' },
        { value: 'christine-calamary', text: 'Christine Calamary' },
        { value: 'spenser-griffin', text: 'Spenser Griffin' },
      ],
      selected: 'jane-doe',
    };
  },
};
</script>

<template>
  <gl-form-group label="Custom assignee" label-for="unique-id-form-2">
    <gl-collapsible-listbox :items="items" toggle-id="unique-id-form-2" v-model="selected">
      <template #toggle="{ accessibilityAttributes }">
        <button
          class="gl-rounded-action gl-border-none gl-bg-strong gl-p-2"
          v-bind="accessibilityAttributes"
        >
          <span class="gl-sr-only"> {{ selected }} </span>
          <gl-avatar :size="32" :entity-name="selected" />
        </button>
      </template>
    </gl-collapsible-listbox>
  </gl-form-group>
</template>
```

### Custom toggle

Override the default toggle button using the `#toggle` scoped slot. Use the `accessibilityAttributes` slot prop to make sure the component is accessible for keyboard and screen reader users. Ensure the `id` prop is placed on a text container inside the `#toggle` slot. The text container must not be the toggle button itself, due to constraints of the `combobox` role that is applied to the button.

```vue
<template #toggle="{ accessibilityAttributes: { id, ...accessibilityAttributes } }">
  <button v-bind="accessibilityAttributes">
    <span :id="id"> // Custom toggle details </span>
  </button>
</template>
```

```vue
<!-- live-example title="Custom toggle text container" height="160px" -->
<script>
export default {
  data() {
    return {
      items: [
        { value: 'jane-doe', text: 'Jane Doe' },
        { value: 'christine-calamary', text: 'Christine Calamary' },
        { value: 'spenser-griffin', text: 'Spenser Griffin' },
      ],
      selected: 'jane-doe',
    };
  },
};
</script>

<template>
  <gl-collapsible-listbox :items="items" v-model="selected">
    <template #toggle="{ accessibilityAttributes: { id, ...accessibilityAttributes } }">
      <button
        class="gl-rounded-action gl-border-none gl-bg-strong gl-p-2"
        v-bind="accessibilityAttributes"
      >
        <span class="gl-sr-only" :id="id"> {{ selected }} </span>
        <gl-avatar :size="32" :entity-name="selected" />
      </button>
    </template>
  </gl-collapsible-listbox>
</template>
```

### Opening the listbox

Listbox will open on toggle button click (if it was previously closed).
On open, `GlCollapsibleListbox` will emit the `shown` event.

### Closing the listbox

The listbox is closed by any of the following:

- pressing <kbd>Esc</kbd>
- clicking anywhere outside the component
- selecting an option in single-select mode

After closing, `GlCollapsibleListbox` emits a `hidden` event.

#### Closing the listbox programmatically

It's possible to close the listbox programmatically by calling the `closeAndFocus` or `close` methods
on the listbox via a template ref. For example:

```js
this.$refs.listbox.closeAndFocus();
```

The `closeAndFocus` method is preferred in most cases, especially when triggering it from some action
within the listbox, because it will move focus back to the listbox trigger.

The `close` method should only be used when closing the listbox and moving the focus to some other element.
For example, closing the listbox to focus a newly revealed text input.

### Selecting items

Set the `v-model` on the listbox to have 2-way data binding for the selected items in the listbox.
Alternatively, you can set `selected` property to the array of selected items
`value` properties (for multi-select) or to the selected item `value` property for a single-select.
On selection the listbox will emit the `select` event with the selected values.

### Resetting the selection

`GlCollapsibleListbox` can render a reset button if the `headerText` and
`resetButtonLabel` props are provided.
When clicking on the reset button, a `reset` event is emitted. It is the consumer's responsibility
to listen to that event and to update the model as needed.

### Setting listbox options

Use the `items` prop to provide options to the listbox. Each item can be
either an option or a group. Below are the expected shapes of these
objects:

```typescript
type Option = {
  value: string | number | null;
  text?: string;
  disabled?: boolean;
};

type Group = {
  text: string;
  options: Array<Option>;
  textSrOnly?: boolean;
};

type ItemsProp = Array<Option> | Array<Group>;
```

#### Options

The `value` property of options must be unique across all options
provided to the listbox, as it's used as a primary key.

The optional `text` property is used to render the default listbox item
template.

Setting `disabled` to `true` prevents the option from being
selected and skips it during keyboard navigation.

If you want to render a custom template for items, use the
`list-item` scoped slot:

```vue
<!-- live-example title="List item with secondary text" height="320px" -->
<script>
export default {
  data() {
    return {
      items: [
        { value: 'accounting', text: 'Accounting', secondaryText: '@accounting' },
        { value: 'finance', text: 'Finance', secondaryText: '@finance' },
        { value: 'legal', text: 'Legal', secondaryText: '@legal' },
        { value: 'marketing', text: 'Marketing', secondaryText: '@marketing' },
        { value: 'sales', text: 'Sales', secondaryText: '@sales' },
      ],
    };
  },
};
</script>

<template>
  <gl-collapsible-listbox :items="items">
    <template #list-item="{ item }">
      <span class="gl-flex gl-items-center">
        <gl-avatar :size="32" class="gl-mr-3" />
        <span class="gl-flex gl-flex-col">
          <span class="gl-whitespace-nowrap gl-font-bold">{{ item.text }}</span>
          <span class="gl-text-subtle"> {{ item.secondaryText }}</span>
        </span>
      </span>
    </template>
  </gl-collapsible-listbox>
</template>
```

Combine the `list-item` slot with multi-select and a reset button to build an assignee picker:

```vue
<!-- live-example title="Listbox with custom list option" height="300px" -->
<script>
export default {
  data() {
    return {
      items: [
        { value: 'asmith', text: 'Alex Smith', secondaryText: '@asmith' },
        { value: 'priya_k', text: 'Priya Kumar', secondaryText: '@priya_k' },
        { value: 'tchen', text: 'Taylor Chen', secondaryText: '@tchen', disabled: true },
        { value: 'omar_j', text: 'Omar Jackson', secondaryText: '@omar_j' },
      ],
      selected: ['asmith'],
    };
  },
  computed: {
    customToggleText() {
      if (this.selected.length === 0) return 'Select assignee(s)';
      if (this.selected.length === 1)
        return this.items.find(({ value }) => value === this.selected[0]).text;
      return `${this.selected.length} assignees`;
    },
  },
  methods: {
    onReset() {
      this.selected = [];
    },
  },
};
</script>

<template>
  <gl-collapsible-listbox
    v-model="selected"
    :items="items"
    :toggle-text="customToggleText"
    multiple
    is-check-centered
    header-text="Select assignees"
    reset-button-label="Unassign"
    @reset="onReset"
  >
    <template #list-item="{ item }">
      <span class="gl-flex gl-items-center">
        <gl-avatar :size="32" :entity-name="item.value" class="gl-mr-3" />
        <span class="gl-flex gl-flex-col">
          <span class="gl-whitespace-nowrap gl-font-bold">{{ item.text }}</span>
          <span class="gl-text-subtle"> {{ item.secondaryText }}</span>
        </span>
      </span>
    </template>
  </gl-collapsible-listbox>
</template>
```

#### Groups

Options can be contained within groups. A group has a required `text`
property, which must be unique across all groups within the listbox, as
it's used as a primary key. It also has a required property `items` that
must be an array of options. Optionally, you can hide the group heading
by setting `textSrOnly` to `true`. In this case the `text` is only used
for accessibility purposes.

Groups can be at most one level deep: a group can only contain options.
Options and groups _cannot_ be siblings. Either all items are options,
or they are all groups.

To render custom group labels, use the `group-label` scoped slot:

```vue
<!-- live-example title="Custom group labels" height="320px" -->
<script>
export default {
  data() {
    return {
      groups: [
        {
          text: 'Branches',
          options: [
            { text: 'main', value: 'main' },
            { text: 'feature-123', value: 'feature-123' },
          ],
        },
        {
          text: 'Tags',
          options: [
            { text: 'v1.0', value: 'v1.0' },
            { text: 'v2.0', value: 'v2.0' },
            { text: 'v2.1', value: 'v2.1' },
          ],
        },
      ],
    };
  },
};
</script>

<template>
  <gl-collapsible-listbox :items="groups">
    <template #group-label="{ group }">
      {{ group.text }} <gl-badge size="sm">{{ group.options.length }}</gl-badge>
    </template>
  </gl-collapsible-listbox>
</template>
```

Selected options can move into their own groups above the rest, as with branches and tags:

```vue
<!-- live-example title="Listbox with groups" height="360px" -->
<script>
export default {
  data() {
    return {
      groups: [
        {
          text: 'Branches',
          options: [
            { text: 'main', value: 'main' },
            { text: 'feature-123', value: 'feature-123' },
          ],
        },
        {
          text: 'Tags',
          options: [
            { text: 'v1.0', value: 'v1.0' },
            { text: 'v2.0', value: 'v2.0' },
            { text: 'v2.1', value: 'v2.1' },
          ],
        },
      ],
      selected: ['v1.0'],
    };
  },
  computed: {
    customToggleText() {
      return this.selected.length ? `${this.selected.length} refs selected` : 'Select refs';
    },
    computedItems() {
      const isSelected = (option) => this.selected.includes(option.value);
      const notSelected = (option) => !isSelected(option);

      return [
        { text: 'Selected branches', options: this.groups[0].options.filter(isSelected) },
        { text: 'Selected tags', options: this.groups[1].options.filter(isSelected) },
        { text: 'Branches', options: this.groups[0].options.filter(notSelected) },
        { text: 'Tags', options: this.groups[1].options.filter(notSelected) },
      ].filter((group) => group.options.length);
    },
  },
};
</script>

<template>
  <gl-collapsible-listbox
    v-model="selected"
    :items="computedItems"
    :toggle-text="customToggleText"
    multiple
  />
</template>
```

#### Dealing with long option texts

- Some options might have long non-wrapping text that would overflow the dropdown maximum width. In
  such cases, it's recommended to override the `#list-item` slot and to truncate the option text using
  `GlTruncate`.
- If the toggle text reflects the selected option text, it might be necessary to truncate
  it too by overriding the `#toggle` slot.

### Search

To filter out items by search query set `searchable` property to `true`.
Listbox will render the search field and will emit `search` event with the `searchQuery` value.
Performing the search is the responsibility of the listbox's consumer component.
When performing search set `searching` prop to `true` - this will render the loader
while search is in progress instead of the list of items.
To update content of the listbox, toggle the `searching` property
and update the `items` property with a new array. Be sure to debounce (or
similar) the `search` event handler to avoid rendering stale results.
To improve the accessibility, provide the `search-summary-sr-only` scoped slot
with a number of found search results text, alternately, you can pass a plural translate function.
An example of the plural translate function can be found [the GitLab Docs internationalization section](https://docs.gitlab.com/ee/development/i18n/externalization.html#plurals)
Screen reader will announce this text when the list is updated.

```vue
<!-- live-example title="Search summary for screen readers" height="280px" -->
<script>
export default {
  data() {
    return {
      items: [
        { value: 'accounting', text: 'Accounting', secondaryText: '@accounting' },
        { value: 'finance', text: 'Finance', secondaryText: '@finance' },
        { value: 'legal', text: 'Legal', secondaryText: '@legal' },
        { value: 'marketing', text: 'Marketing', secondaryText: '@marketing' },
        { value: 'sales', text: 'Sales', secondaryText: '@sales' },
      ],
    };
  },
};
</script>

<template>
  <gl-collapsible-listbox :items="items" searchable>
    <template #search-summary-sr-only> 5 departments found </template>
  </gl-collapsible-listbox>
</template>
```

Debounce the search handler so a fast typist doesn't trigger a request for every keystroke:

```vue
<!-- live-example title="Listbox with search" height="360px" -->
<script>
export default {
  data() {
    return {
      items: [
        { value: 'production', text: 'production' },
        { value: 'staging', text: 'staging' },
        { value: 'canary', text: 'canary' },
        { value: 'review/fix-1420', text: 'review/fix-1420' },
        { value: 'review/feature-988', text: 'review/feature-988' },
        { value: 'review/old-onboarding', text: 'review/old-onboarding', disabled: true },
      ],
      selected: 'production',
      filteredItems: [],
      searchInProgress: false,
      timeoutId: null,
    };
  },
  computed: {
    numberOfSearchResults() {
      return `${this.filteredItems.length} environment${this.filteredItems.length > 1 ? 's' : ''}`;
    },
    customToggleText() {
      const selectedValues = Array.isArray(this.selected) ? this.selected : [this.selected];

      switch (selectedValues.length) {
        case 1:
          return this.items.find(({ value }) => value === selectedValues[0]).text;
        case 0:
          return 'Search for environment';
        default:
          return `Selected ${selectedValues.length} environments`;
      }
    },
  },
  created() {
    this.filteredItems = this.items;
  },
  methods: {
    filterList(searchTerm) {
      if (this.timeoutId) {
        clearTimeout(this.timeoutId);
      }
      this.searchInProgress = true;

      this.timeoutId = setTimeout(() => {
        this.filteredItems = this.items.filter(({ text }) =>
          text.toLowerCase().includes(searchTerm.toLowerCase()),
        );
        this.searchInProgress = false;
      }, 2000);
    },
  },
};
</script>

<template>
  <gl-collapsible-listbox
    v-model="selected"
    :items="filteredItems"
    :toggle-text="customToggleText"
    :searching="searchInProgress"
    header-text="Select environment"
    search-placeholder="Search environments"
    searchable
    @search="filterList"
  >
    <template #search-summary-sr-only> {{ numberOfSearchResults }} </template>
  </gl-collapsible-listbox>
</template>
```

The same pattern works for grouped options:

```vue
<!-- live-example title="Listbox with searchable groups" height="360px" -->
<script>
export default {
  data() {
    return {
      groups: [
        {
          text: 'Branches',
          options: [
            { text: 'main', value: 'main' },
            { text: 'feature-123', value: 'feature-123' },
          ],
        },
        {
          text: 'Tags',
          options: [
            { text: 'v1.0', value: 'v1.0' },
            { text: 'v2.0', value: 'v2.0' },
            { text: 'v2.1', value: 'v2.1' },
          ],
        },
      ],
      selected: 'v1.0',
      filteredGroupOptions: [],
      searchInProgress: false,
      timeoutId: null,
    };
  },
  computed: {
    flattenedOptions() {
      return this.groups.flatMap((group) => group.options);
    },
    customToggleText() {
      const selectedValues = Array.isArray(this.selected) ? this.selected : [this.selected];

      if (selectedValues.length === 1) {
        return this.flattenedOptions.find(({ value }) => value === selectedValues[0]).text;
      }
      return `Selected ${selectedValues.length} refs`;
    },
  },
  created() {
    this.filteredGroupOptions = this.groups;
  },
  methods: {
    filterList(searchTerm) {
      if (this.timeoutId) {
        clearTimeout(this.timeoutId);
      }
      this.searchInProgress = true;

      this.timeoutId = setTimeout(() => {
        this.filteredGroupOptions = this.groups
          .map(({ text, options }) => ({
            text,
            options: options.filter((option) =>
              option.text.toLowerCase().includes(searchTerm.toLowerCase()),
            ),
          }))
          .filter(({ options }) => options.length);

        this.searchInProgress = false;
      }, 2000);
    },
    srOnlyResultsLabel(count) {
      return `${count} branch${count > 1 ? 'es' : ''} or tag${count > 1 ? 's' : ''}`;
    },
  },
};
</script>

<template>
  <gl-collapsible-listbox
    v-model="selected"
    :items="filteredGroupOptions"
    :toggle-text="customToggleText"
    :searching="searchInProgress"
    :sr-only-results-label="srOnlyResultsLabel"
    header-text="Select ref"
    searchable
    @search="filterList"
  />
</template>
```

### Footer

Use `GlCollapsibleListboxFooter` inside the `#footer` slot to add a footer to the listbox. It
renders the divider and spacing. Use `GlCollapsibleListboxFooterButton` for each action. It is a
tertiary, block, left-aligned [button](/components/button) that forwards all attributes and
listeners. Keep a footer to two or fewer actions.

```html
<gl-collapsible-listbox>
  <template #footer>
    <gl-collapsible-listbox-footer>
      <gl-collapsible-listbox-footer-button href="/labels">
        Manage labels
      </gl-collapsible-listbox-footer-button>
    </gl-collapsible-listbox-footer>
  </template>
</gl-collapsible-listbox>
```

- Use the footer only for actions that apply to the whole dropdown, like `Manage` or `Create`.
- Don't put options (`GlListboxItem`) in the footer. The footer renders outside the listbox, so
  screen readers and arrow-key navigation don't treat options there as part of the list. Add
  choices like `All items` to the list itself, for example, as a group.
- The footer always shows a divider above its content, including while the list is loading.

### Split dropdown

See [button group documentation](/components/button-group).

### GlCollapsibleListbox

<component-api component="GlCollapsibleListbox"></component-api>

### GlCollapsibleListboxFooter

<component-api component="GlCollapsibleListboxFooter"></component-api>

### GlCollapsibleListboxFooterButton

<component-api component="GlCollapsibleListboxFooterButton"></component-api>

## Reference

- Why use a listbox for sorting? After much [discussion](https://gitlab.com/gitlab-org/gitlab/-/issues/346804#note_749546915), we determined that this route provides the most consistent implementation while aligning with a user's goal of selecting an option (in this case the option for how they'd like to sort) and having the selected choice reflected in the UI and the control itself.
- [Drop-Down Usability: When You Should (and Shouldn’t) Use Them](https://baymard.com/blog/drop-down-usability), by Baymard Institute
