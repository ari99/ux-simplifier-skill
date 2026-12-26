---
name: Disclosure
description: A disclosure widget includes a button that opens a panel of links or actions.
related:
  - dropdown-combobox
  - button
  - accordion
---

## Examples

```vue
<!-- live-example title="Simple disclosure" height="220px" -->
<script>
export default {
  data() {
    return {
      items: [
        {
          text: 'Mark as draft',
          href: 'https://gitlab.com',
          extraAttrs: { target: '_blank', rel: 'nofollow', 'data-method': 'put' },
        },
        {
          text: 'Create new',
          href: 'https://gitlab.com/gitlab-org/gitlab/-/merge_requests/new',
          extraAttrs: { rel: 'nofollow', target: '_blank' },
        },
        { text: 'Edit merge request', href: '#', extraAttrs: { 'data-uuid': '1234' } },
        { text: 'Lock discussion', href: '#' },
        // With vue-router, items can link to routes instead:
        // { text: 'Edit merge request', to: '/edit', extraAttrs: { 'data-uuid': '1234' } },
        // { text: 'Lock discussion', to: { path: '/lock', query: { show: 1234 } } },
        {
          text: 'Close merge request',
          variant: 'danger',
          action: () => {},
          extraAttrs: { rel: 'nofollow', 'data-method': 'put' },
        },
      ],
    };
  },
};
</script>

<template>
  <gl-disclosure-dropdown :items="items" toggle-text="Merge request actions" />
</template>
```

<note>Disclosure styles will be updated to match the UI kit.</note>

[View in Pajamas UI Kit →](https://www.figma.com/file/qEddyqCrI7kPSBjGmwkZzQ/%F0%9F%93%99-Component-library?type=design&node-id=425-14&mode=design)

## Structure

<figure-img alt="Numbered diagram of a disclosure widget structure" label="Disclosure widget structure" src="/img/dropdown-disclosure-structure.svg"></figure-img>

1. **Button**: Triggers the panel to open or close.
1. **Panel**: Wraps the content.
1. **Action**: Button or link styled as an option.
1. **Icon**: (optional): Icon indicating or supporting a key action.
1. **Scrim**: Gradient overlay when items overflow the panel.
1. **Header** (optional): Provides more context for the actions.
1. **Custom content** (optional): Custom content included in a slot.

## Guidelines

### When to use

- Use a disclosure dropdown to toggle a panel of links (`<a>`) or actions (`<button>`) that can be performed in a specific context, including the [navigation sidebar](/patterns/navigation-sidebar).
- In the instance where a combination of links and actions are present in the dropdown, a disclosure is preferred over other dropdown options that are more semantically prescriptive.

### When not to use

- If the options within the panel are selectable instead of directly performing an action, refer to the [combobox](/components/dropdown-combobox) component.
- If a user is selecting a single text option from a group of options within a [form](/patterns/forms), consider using a [select](/components/select), [radio group](/components/radio-button), or [checkboxes](/components/checkbox) instead.
- If you need a way for a user to expand or collapse a content section, use an [accordion](/components/accordion) instead.
- With two or fewer links or actions, consider showing them directly as a [button group](/components/button/#group) if appropriate for your context. A disclosure dropdown can help free up space in the UI, but it can also add unnecessary steps to access options. For example, if the only options are **Edit** and **Delete**, you could use a group of [icon-only buttons](/components/button/#icon-only-buttons).
- If there is only ever a single option, display that option directly. For example, if the only option is **Edit**, use a [button](/components/button) instead.
  - An exception applies when a [destructive action](/patterns/destructive-actions) is the only option in a dropdown, either to deliberately increase friction against accidental clicks or to avoid competing with a primary action.

### Trigger button variants

A [button](/components/button) that triggers a dropdown panel comes in a few variants to fit different situations.

- **Dropdown button**: A dropdown button has a [`chevron-down` icon](/product-foundations/iconography-directory?q=~chevron-down) to the right of the text label to indicate it will toggle additional content.
- **Split dropdown button**: A split dropdown button is a [button](/components/button) with two segments. The left text button is for the most common option and an attached dropdown button to the right opens a panel with additional options.
- **Icon dropdown**: An icon button, like one that uses the vertical or horizontal [ellipsis icons](/product-foundations/iconography-directory?q=elli), functions similarly to other trigger buttons with the only difference being only an icon label with no text.

### Size

- **Trigger**: The [button](/components/button) width is determined by its available properties.
- **Panel**: Has a minimum and maximum width and a maximum height to keep content near the trigger button and to keep panels consistent throughout the UI. The height of the panel is initially set to the height of its content (dynamic height) when less than the maximum, but can optionally be set to always use a fixed height. See [Fluid width](#fluid-width) for guidance on when to allow the panel to resize based on content.

#### Fluid width

The `fluid-width` prop is useful for a dropdown with variable-length content like action labels, dynamic menu items, or user-generated text.

Use it when avoiding truncation is more important than maintaining consistent widths across multiple dropdown components.

### Behavior

- By default, the panel opens below the trigger button and is aligned to the left of it.
- The panel can be positioned to the right of the trigger button if it makes more sense in the layout.
- When there isn't enough space in the viewport, the panel uses edge detection to position it above and/or aligned to the right of the trigger button.
- When the panel boundaries don't allow it to flip to the other side of the trigger button because there isn't enough space, it shifts along the x-axis.
- There will always be some padding between the vertical edges of the panel and the vertical edges of the viewport.
- The tip of the panel points at the trigger and is center-aligned with it by default.
- If the content within the panel exceeds the maximum height then a scrim (gradient overlay) appears at the bottom of the panel as an overflow affordance. When a user has scrolled to the bottom of the overflowed content the scrim is removed.
- When a link is selected the user is taken to the destination.
- When an action is selected that impacts the current view, the panel is closed and the action performed.
- When an action option is selected that causes a page refresh or other change of context the panel returns to a closed state.
- All panels can be closed by clicking outside of them, using the <kbd>Esc</kbd> key, or by focus moving to an element outside of the component.
- A limited amount of options that don't scroll can be fixed at the bottom of a dropdown panel.

### Content

- Text should be concise and clearly indicate the link destination or action it performs.
- An icon can be used to help users identify a key action.
- Destructive actions should be the last of the available options.

```vue
<!-- live-example title="With icons" height="380px" -->
<script>
export default {
  data() {
    return {
      items: [
        {
          items: [
            { text: 'Edit', icon: 'pencil' },
            { text: 'Close', icon: 'issue-close' },
            { text: 'Move' },
          ],
        },
        {
          items: [{ text: 'Copy link' }, { text: 'Lock discussion', icon: 'lock' }],
        },
        {
          name: 'Report',
          items: [{ text: 'Report abuse' }],
        },
        {
          items: [{ text: 'Archive' }, { text: 'Delete', icon: 'remove', variant: 'danger' }],
        },
      ],
    };
  },
};
</script>

<template>
  <gl-disclosure-dropdown
    v-gl-tooltip="'More actions'"
    :items="items"
    icon="ellipsis_v"
    toggle-aria-label="More actions for merge request !1234"
    category="tertiary"
    no-caret
  />
</template>
```

### Unavailable actions

- Hide an action when:
  - The action will never apply to this user, for example, restricted by their subscription tier or role.
  - The action represents functionality that has been removed.
  - The action is temporarily unavailable because of the current state, for example, conflicts with another selection, and will become available again when that state changes.
- Disable an action only when a user doesn't need to read or understand the item. Disabled styling uses a text color that fails text contrast requirements, so the content of a disabled item is not reliably perceivable. Do not rely on a disabled item to communicate what it is or why it is unavailable.
- When a user needs to know why an action is unavailable, communicate that information outside the list rather than on the disabled item itself. For example, use a message near the control or help content to explain what is unavailable and what action a user can take.

```vue
<!-- live-example title="Unavailable options" height="220px" -->
<script>
export default {
  data() {
    return {
      items: [
        { text: 'Available', action: () => {} },
        { text: 'Disabled', action: () => {}, disabled: true },
      ],
    };
  },
};
</script>

<template>
  <gl-disclosure-dropdown :items="items" toggle-text="Select option" />
</template>
```

### More actions dropdown

Position the more actions button on the outer edge as an exception to the [standard button order](/components/button#Order).

Use the vertical ellipsis ([`ellipsis_v`](/product-foundations/iconography-directory/?q=~ellipsis_v)) icon, `More actions` for the tooltip text, and use `toggle-aria-label="More actions for ..."` to provide a contextual label.

Don't use the horizontal ellipsis ([`ellipsis_h`](/product-foundations/iconography-directory/?q=~ellipsis_h)) for a more actions dropdown. The horizontal ellipsis already has other meanings: it marks truncated text, it's the icon on the [ellipsis button](/components/button#ellipsis) that reveals hidden content, and when animated it signals [loading](/product-foundations/iconography-animated). The vertical ellipsis keeps the more actions button distinct from all of these.

The vertical ellipsis can look like a drag handle, so keep the two apart:

- Use the [`grip`](/product-foundations/iconography-directory/?q=~grip) icon, not [`ellipsis_v`](/product-foundations/iconography-directory/?q=~ellipsis_v), for [drag handles](/patterns/drag-and-drop).
- Drag handles sit at the start of an item. The more actions button sits on the outer edge, opens a menu, and has a `More actions` tooltip.

```vue
<!-- live-example title="More actions dropdown" height="220px" -->
<script>
export default {
  data() {
    return {
      items: [
        { text: 'Edit', action: () => {} },
        { text: 'Copy link', action: () => {} },
        { text: 'Move', action: () => {} },
        { text: 'Archive', action: () => {} },
        { text: 'Delete', action: () => {}, variant: 'danger' },
      ],
    };
  },
};
</script>

<template>
  <gl-disclosure-dropdown
    v-gl-tooltip="'More actions'"
    :items="items"
    icon="ellipsis_v"
    toggle-aria-label="More actions for merge request !1234"
    category="tertiary"
    no-caret
  />
</template>
```

### Accessibility

- See the [WAI-ARIA Disclosure (Show/Hide) documentation](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/) for more details.
- For disclosures that need an accessible label, use the `toggleAriaLabel` prop. Common use cases include:
  - Repeated disclosures in comment threads.
  - Shorter, less descriptive labels meant to save space.
- For more details, see [WCAG 4.1.2 Name, Role, Value (Level A)](https://www.w3.org/WAI/WCAG21/Understanding/name-role-value.html). For example:

```vue
<!-- live-example title="Toggle with aria label" height="160px" -->
<script>
export default {
  data() {
    return {
      items: [
        { action: () => {}, text: 'Edit' },
        { action: () => {}, text: 'Copy item' },
        { action: () => {}, text: 'Move' },
      ],
    };
  },
};
</script>

<template>
  <gl-disclosure-dropdown
    toggle-aria-label="Merge request actions for !123"
    toggle-text="Merge request actions"
    :items="items"
  />
</template>
```

## Code reference

A disclosure dropdown is a button that toggles a panel containing a list of actions and/or links. Use
[this decision tree](/components/dropdown-overview#when-to-use-each-component)
to make sure this is the right dropdown component for you.

### Icon-only disclosure dropdown

Icon-only disclosure dropdowns must have an accessible name.
You can provide this with the combination of `toggleText` and `textSrOnly` props.

Optionally, you can use `no-caret` to remove the caret and `category="tertiary"` to remove the border.

```vue
<!-- live-example title="Icon-only disclosure dropdown" height="160px" -->
<script>
export default {
  data() {
    return {
      items: [
        { action: () => {}, text: 'Edit comment' },
        { action: () => {}, text: 'Copy link' },
        { action: () => {}, text: 'Delete comment' },
      ],
    };
  },
};
</script>

<template>
  <gl-disclosure-dropdown
    :items="items"
    icon="ellipsis_v"
    toggle-text="More actions for this comment"
    category="tertiary"
    no-caret
    text-sr-only
  />
</template>
```

### Custom toggle

Override the default toggle button using the `#toggle` scoped slot. Use the `accessibilityAttributes` slot prop to make sure the component is accessible for keyboard and screen reader users.

```vue
<template #toggle="{ accessibilityAttributes }">
  <button v-bind="accessibilityAttributes">// Custom toggle details</button>
</template>
```

```vue
<!-- live-example title="Custom toggle" height="160px" -->
<script>
export default {
  data() {
    return {
      users: [
        { username: 'jane-doe', name: 'Jane Doe' },
        { username: 'christine-calamary', name: 'Christine Calamary' },
        { username: 'spenser-griffin', name: 'Spenser Griffin' },
      ],
      selected: 'jane-doe',
    };
  },
  computed: {
    items() {
      return this.users.map((user) => ({
        text: user.name,
        action: () => {
          this.selected = user.username;
        },
      }));
    },
    selectedUser() {
      return this.users.find((user) => user.username === this.selected);
    },
  },
};
</script>

<template>
  <gl-disclosure-dropdown :items="items">
    <template #toggle="{ accessibilityAttributes }">
      <button
        class="gl-rounded-action gl-border-none gl-bg-strong gl-p-2"
        v-bind="accessibilityAttributes"
      >
        <span class="gl-sr-only">Assignee: {{ selectedUser.name }}</span>
        <gl-avatar :size="32" :entity-name="selectedUser.name" />
      </button>
    </template>
  </gl-disclosure-dropdown>
</template>
```

### Opening the disclosure dropdown

Disclosure dropdown will open on toggle button click (if it was previously closed).
On open, `GlDisclosureDropdown` will emit the `shown` event.

### Closing the disclosure dropdown

The disclosure dropdown is closed by any of the following:

- pressing <kbd>Esc</kbd>
- clicking anywhere outside the component
- clicking the action or link inside the dropdown

Before closing, `GlDisclosureDropdown` emits a `before-close` event with these properties:

1. `originalEvent` – the event that triggered closing of the dropdown
2. `preventDefault` – a method which will prevent closing of the dropdown

An example of using this event to prevent the dropdown from closing:

```vue
<gl-disclosure-dropdown @before-close="$event.preventDefault()" />
```

Note that this method will also prevent the dropdown from closing even if the trigger button is clicked.

You can use the `preventDefault` to filter out events that are causing undesired dropdown closing:

```vue
<gl-disclosure-dropdown
  @before-close="
    (e) => {
      ignoreElement.contains(e.originalEvent.target) && e.preventDefault();
    }
  "
/>
```

After closing, `GlDisclosureDropdown` emits a `hidden` event.

#### Closing the disclosure dropdown programmatically

It's possible to close the disclosure dropdown programmatically by calling the `closeAndFocus` or
`close` methods on the disclosure dropdown via a template ref. For example:

```js
this.$refs.disclosureDropdown.closeAndFocus();
```

The `closeAndFocus` method is preferred in most cases, especially when triggering it from some action
within the disclosure dropdown, because it will move focus back to the disclosure dropdown trigger.

The `close` method should only be used when closing the disclosure dropdown and moving the focus to
some other element. For example, closing the disclosure dropdown to focus a newly revealed text input.

#### Focusing the toggle programmatically

Use `closeAndFocus` when the dropdown is open and you want to close it and return focus to the toggle.
When the dropdown is already closed and you need to return focus to the toggle later (for example,
after a separately managed side panel or drawer that the dropdown opened is closed), call the
`focusToggle` method via a template ref:

```js
this.$refs.disclosureDropdown.focusToggle();
```

This focuses the toggle without opening the dropdown.

### Setting disclosure dropdown items

Use the `items` prop to provide actions/links to the disclosure dropdown. Each
item can be either an item or a group. For `Item`s, provide an `href` or `to` string or
[`to` location descriptor object](https://v3.router.vuejs.org/api/#to) to
make them render as links. Otherwise, they will be buttons. Provide an `action`
function to items to be called when they are pressed, or, listen for the
`action` event on the top-level component. Both will receive the given item as
an argument.
A [validation error](https://gitlab.com/gitlab-org/gitlab-ui/-/blob/6cbff4f908b429cc01f17a4cc2868e881db1aa31/src/components/base/new_dropdowns/disclosure/utils.js#L1)
will be triggered if neither field is set.

Below are the expected shapes of these objects:

```typescript
type Item = {
  // The item text
  text: string;
  // href link
  href?: string;
  // or, a Vue router link with `to`
  to?: string;
  // Item action
  action?: (item: Item) => void;
  // Set of extra attributes applied directly to the element
  extraAttrs?: Object;
  // Additional class/classes applied to the item wrapper
  wrapperClass?: string;
};

type Group = {
  // Name of the group, used as a header
  name?: string;
  // Items of the group
  items: Array<Item>;
  // Set of extra attributes applied directly to the element
  extraAttrs?: Object;
};

type ItemsProp = Array<Item> | Array<Group>;
```

#### Actions/links

The `text` property is used to render the default disclosure dropdown item
template. If you want to render a custom template for items, use the
`list-item` scoped slot:

```vue
<gl-disclosure-dropdown :items="items">
  <template #list-item="{ item }">
    <span class="gl-flex gl-items-center gl-justify-between">
      {{item.text}}
      <gl-icon v-if="item.icon" :name="item.icon" />
    </span>
  </template>
</gl-disclosure-dropdown>
```

```vue
<!-- live-example title="Disclosure with custom list item" height="120px" -->
<script>
export default {
  data() {
    return {
      items: [
        {
          text: 'Assigned to you',
          href: 'https://gitlab.com/dashboard/merge_requests?assignee_username=root',
          count: '2',
          extraAttrs: { target: '_blank', rel: 'nofollow' },
        },
        {
          text: 'Review requests from you',
          href: 'https://gitlab.com/dashboard/merge_requests?reviewer_username=root',
          count: 0,
          extraAttrs: { target: '_blank', rel: 'nofollow' },
        },
        {
          text: 'I am only visible on mobile!',
          action: () => {},
          wrapperClass: 'sm:!gl-hidden',
        },
      ],
    };
  },
};
</script>

<template>
  <gl-disclosure-dropdown
    :items="items"
    toggle-text="Merge requests"
    placement="bottom-start"
    class="!gl-block gl-text-center"
  >
    <template #list-item="{ item }">
      <span class="gl-flex gl-items-center gl-justify-between">
        {{ item.text }}
        <gl-badge pill variant="neutral">{{ item.count }}</gl-badge>
      </span>
    </template>
  </gl-disclosure-dropdown>
</template>
```

#### Groups

Actions/links can be contained within groups. A group can have a `name`
property, which will be used as the group header if present.
It also has a required property `items` that must be an array of links/actions.

Groups can be at most one level deep: a group can only contain actions/links.
Items and groups _cannot_ be siblings. Either all items are actions/links,
or they are all groups.

To render custom group labels, use the `group-label` scoped slot:

```vue
<gl-disclosure-dropdown :items="groups">
  <template #group-label="{ group }">
    {{ group.name }} <gl-badge size="sm">{{ group.items.length }}</gl-badge>
  </template>
</gl-disclosure-dropdown>
```

To draw a horizontal line that separates two groups, set the `bordered` property.
By default, the border appears above the group. You can change the border position
using the `border-position` property:

```vue
<gl-disclosure-dropdown>
  <gl-disclosure-dropdown-group bordered border-position="bottom" :group="group" />
</gl-disclosure-dropdown>
```

```vue
<!-- live-example title="Disclosure with groups" height="320px" -->
<script>
export default {
  data() {
    return {
      items: [
        {
          name: 'This project',
          items: [
            {
              text: 'New issue',
              href: 'https://gitlab.com/gitlab-org/gitlab/-/work_items/new',
              extraAttrs: { target: '_blank', rel: 'nofollow' },
            },
            {
              text: 'New merge request',
              href: 'https://gitlab.com/gitlab-org/gitlab/-/merge_requests/new',
              extraAttrs: { target: '_blank', rel: 'nofollow' },
            },
            {
              text: 'New snippet',
              href: 'https://gitlab.com/gitlab-org/gitlab/-/snippets/new',
              extraAttrs: { target: '_blank', rel: 'nofollow' },
            },
          ],
        },
        {
          name: 'GitLab',
          items: [
            {
              text: 'New project',
              href: 'https://gitlab.com/projects/new',
              extraAttrs: { target: '_blank', rel: 'nofollow' },
            },
            {
              text: 'New group',
              href: 'https://gitlab.com/groups/new',
              extraAttrs: { target: '_blank', rel: 'nofollow' },
            },
            {
              text: 'New snippet',
              href: 'https://gitlab.com/snippets/new',
              extraAttrs: { target: '_blank', rel: 'nofollow' },
            },
          ],
        },
      ],
    };
  },
};
</script>

<template>
  <gl-disclosure-dropdown :items="items" icon="plus-square" toggle-text="Create new" text-sr-only />
</template>
```

#### Miscellaneous content

Besides default components, disclosure dropdown can render miscellaneous content inside it.
In this case the user is responsible for handling all events and navigation inside the disclosure.

```vue
<!-- live-example title="Disclosure with complex content" height="400px" -->
<script>
export default {
  data() {
    return {
      groups: [
        {
          items: [
            {
              text: 'Set status',
              href: 'https://gitlab.com',
              icon: 'status_success',
              extraAttrs: { target: '_blank', rel: 'nofollow' },
            },
            {
              text: 'Edit profile',
              href: '#',
              extraAttrs: { target: '_blank', rel: 'nofollow' },
            },
            { text: 'Preferences', href: '#', extraAttrs: { target: '_blank', rel: 'nofollow' } },
          ],
        },
        {
          items: [
            {
              text: 'Sign out',
              action: () => {
                window.confirm('Are you sure?');
              },
            },
          ],
        },
      ],
      newNavigation: true,
      feedBackModalVisible: false,
    };
  },
  methods: {
    closeDropdown() {
      this.$refs.disclosure.closeAndFocus();
    },
    toggleModalVisibility(value) {
      this.feedBackModalVisible = value;
      this.closeDropdown();
    },
    toggleNewNavigation() {
      this.newNavigation = !this.newNavigation;
      setTimeout(() => {
        this.closeDropdown();
      }, 500);
    },
  },
};
</script>

<template>
  <div>
    <gl-disclosure-dropdown
      ref="disclosure"
      icon="plus-square"
      toggle-text="User profile menu"
      text-sr-only
      :auto-close="false"
    >
      <template #toggle="{ accessibilityAttributes }">
        <button
          class="gl-rounded-default gl-border-none gl-bg-strong gl-p-2"
          v-bind="accessibilityAttributes"
        >
          <span class="gl-sr-only"> Orange Fox user's menu </span>
          <gl-avatar :size="32" entity-name="Orange Fox" aria-hidden="true" />
        </button>
      </template>
      <gl-disclosure-dropdown-group>
        <gl-disclosure-dropdown-item @action="closeDropdown">
          <template #list-item>
            <span class="gl-flex gl-flex-col">
              <span class="gl-whitespace-nowrap gl-font-bold">Orange Fox</span>
              <span class="gl-text-subtle">@thefox</span>
            </span>
          </template>
        </gl-disclosure-dropdown-item>
      </gl-disclosure-dropdown-group>
      <gl-disclosure-dropdown-group
        bordered
        border-position="top"
        :group="groups[0]"
        @action="closeDropdown"
      >
        <template #list-item="{ item }">
          <span class="gl-flex gl-items-center gl-justify-between">
            {{ item.text }}
            <gl-icon v-if="item.icon" :name="item.icon" />
          </span>
        </template>
      </gl-disclosure-dropdown-group>
      <gl-disclosure-dropdown-group bordered border-position="top">
        <template #group-label>
          <span class="gl-text-sm">Navigation redesign</span>
          <gl-badge variant="info">Beta</gl-badge>
        </template>
        <gl-disclosure-dropdown-item @action="toggleNewNavigation">
          <div class="gl-new-dropdown-item-content">
            <div class="gl-new-dropdown-item-text-wrapper">
              <gl-toggle label="New navigation" label-position="left" :value="newNavigation" />
            </div>
          </div>
        </gl-disclosure-dropdown-item>
        <gl-disclosure-dropdown-item @action="toggleModalVisibility(true)">
          <template #list-item>Provide feedback</template>
        </gl-disclosure-dropdown-item>
        <gl-disclosure-dropdown-item @action="closeDropdown" variant="danger">
          <template #list-item>Danger item</template>
        </gl-disclosure-dropdown-item>
      </gl-disclosure-dropdown-group>
      <gl-disclosure-dropdown-group
        bordered
        border-position="top"
        :group="groups[1]"
        @action="closeDropdown"
      />
    </gl-disclosure-dropdown>
    <gl-modal
      :visible="feedBackModalVisible"
      modal-id="feedbackModal"
      title="Provide feedback"
      size="sm"
      @change="toggleModalVisibility"
    >
      <gl-form-group label="Tell us what you think" label-for="navigation-feedback">
        <gl-form-textarea id="navigation-feedback" :rows="4" />
      </gl-form-group>
    </gl-modal>
  </div>
</template>
```

#### Dealing with long option texts

- Some options might have long non-wrapping text that would overflow the dropdown maximum width. In
  such cases, it's recommended to override the `#list-item` slot and to truncate the option text using
  `GlTruncate`.
- If the toggle text reflects the selected option text, it might be necessary to truncate
  it too by overriding the `#toggle` slot.

### Split dropdown

See [button group documentation](/components/button-group).

### GlDisclosureDropdown

<component-api component="GlDisclosureDropdown"></component-api>

## Reference

- [Drop-Down Usability: When You Should (and Shouldn’t) Use Them](https://baymard.com/blog/drop-down-usability), by Baymard Institute
- [Link + Disclosure Widget Navigation](https://adrianroselli.com/2019/06/link-disclosure-widget-navigation.html), by Adrian Roselli
