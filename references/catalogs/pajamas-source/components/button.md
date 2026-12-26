---
name: Button
description: A button indicates a distinct action and executes a function. Text, icon, or a combination of the two express the action and are supported by the variant and occasionally a tooltip.
figma: https://www.figma.com/file/qEddyqCrI7kPSBjGmwkZzQ/Pajamas-UI-Kit?node-id=425%3A7
related:
  - button-group
  - dropdown-disclosure
  - pagination
  - tooltip
  - spinner
  - badge
  - modal
---

## Examples

```vue
<!-- live-example title="Button" -->
<gl-button>Button</gl-button>
```

[View in Pajamas UI Kit →](https://www.figma.com/file/qEddyqCrI7kPSBjGmwkZzQ/%F0%9F%93%99-Component-library?type=design&node-id=425-7&mode=design)

## Structure

<figure-img alt="Numbered diagram of a button structure" label="Button structure" src="/img/button-structure.svg"></figure-img>

1. **Icon**: Icon indicating or supporting the action.
1. **Label**: Text clarifying the action.
1. **Dropdown**: [`chevron-down` icon](/product-foundations/iconography-directory/?q=~chevron-down) indicating a dropdown menu.
1. **Emoji**: Pictogram character.
1. **Count** or **Badge** (optional): Display the number of items or provide a status related to the action.

## Guidelines

### When to use

- A button (`<button>`) element is used to indicate an action.

### When not to use

- If you are directing a user to a new location, consider using a link (`<a href="">`) element or the [link](/components/link) component, which can also be styled like a button when actions and destinations are present in the same set of controls.

### Categories

Use categories to bring varying action hierarchy and emphasis that guide the user when performing tasks.

Choose a category based on the overall hierarchy on a given page, as well as the individual contexts found within. Defining context depends on the hierarchy of information displayed on the screen, the motivated user flow, and the available tasks. For example, a settings page may have multiple equally important contexts, each requiring its own primary button to complete a task.

Note that contexts may be temporary, such as a modal.

- **Primary**: Provide the strongest visual emphasis to an action with a solid background.
- **Tertiary**: Incorporate a borderless action into the flow that has a background during interaction for affordance.

```vue
<!-- live-example title="Categories" -->
<div class="gl-flex gl-flex-wrap gl-items-center gl-gap-3">
  <gl-button category="primary" variant="confirm">Primary</gl-button>
  <gl-button category="tertiary" variant="confirm">Tertiary</gl-button>
</div>
```

### Variants

Use the visual style (variant) in combination with an icon or label to identify the type of action performed and its importance compared to other actions in the same context.

Too many danger actions in a single view can flip the intended hierarchy. For example, a list of items where each has a danger button can be overwhelming and distracting, especially when that action is repetitive and understood. In cases like these it may be better to use the default variant in order to preserve the intended hierarchy.

- **Default**: Use for an action that doesn’t warrant prominence, typically when a primary variant is already used in the same context.
- **Confirm**: Indicate a positive or negative non-destructive action that is confirmation of what the user desires to take place.
- **Danger**: Highlight an action that is destructive and undoable or has potentially detrimental consequences. In a long list of items where each contains a destructive action, use the `default` variant to avoid having many danger buttons overwhelm the page. Any final confirmation that is destructive must use the `danger` variant (unless a browser dialog is used).
- **Link**: Visually style an action like an anchor link when using a [link](/components/link) isn't possible.

```vue
<!-- live-example title="All variants and categories" -->
<gl-button variant="default">primary default</gl-button>
<gl-button variant="confirm">primary confirm</gl-button>
<gl-button variant="danger">primary danger</gl-button>

<gl-button category="tertiary" variant="default">tertiary default</gl-button>
<gl-button category="tertiary" variant="confirm">tertiary confirm</gl-button>
<gl-button category="tertiary" variant="danger">tertiary danger</gl-button>
```

### Sizes

- **Medium** (default): The medium button size is sufficient in most cases and provides the largest possible click target size.
- **Small**: Decrease the size of a button to prevent it from competing with a primary button, or to decrease the overall size of a group or string of buttons. Although it's possible to use the small size for an icon-only button, using the default medium size is encouraged to provide a larger click target.
- **Block**: Expand the width of a button to fill the parent container which can help provide balance in mobile ([`xs` breakpoint](/product-foundations/layout#breakpoints)) layouts.

```vue
<!-- live-example resizable title="All sizes" -->
<div class="gl-flex gl-flex-wrap gl-items-center gl-gap-3">
  <gl-button size="small">Small button</gl-button>
  <gl-button>Default button</gl-button>
  <gl-button size="small" block>Full width small button</gl-button>
  <gl-button block>Full width button</gl-button>
</div>
```

### States

States change visually and/or programmatically depending on user interaction or a predetermined state. For example, programmatically moving focus to a button in a modal when it opens. This ensures they're accessible and feel reactive for different modalities.

#### Disabled

When an action isn't currently available, choose one of these in order of preference:

- **Preferred**: Avoid a disabled button. Use error messaging, inline validation, or a smart redirect to explain why the action isn't available.
- **Default**: Use `<gl-button disabled>`. The button appears inactive but remains focusable and is announced by assistive technology. Explain why the button is disabled by linking it to existing on-page text with `aria-describedby`. If no such text exists, attach a [tooltip](/components/tooltip) or [popover](/components/popover) directly to the button.
- **Last resort**: Use a native `<button disabled>`. This removes the button from the accessibility tree and tab order entirely. Use this only when that removal is the intended behavior, and document the reason.

```vue
<!-- live-example title="Disabled button" -->
<gl-button disabled>Disabled button</gl-button>
```

#### Loading

Place a button in the loading state with the `loading` property. The loading status is indicated by the use of a [spinner](/components/spinner), and the button is disabled while the state persists.

- For [buttons containing text](#combinations), the spinner is added to the left of the button, before the icon or label.
- For icon buttons, the spinner replaces the icon.
- The button _appears_ disabled and in the loading state `loading`, but remains focusable. In this state:
  - the Vue `click` event is never fired.
  - the default behaviour of native `click` events are prevented, and the events are stopped from bubbling.
  - the `aria-disabled` attribute is set to `true`, and the `disabled` attribute is unset.

```vue
<!-- live-example title="Loading button" -->
<gl-button loading>Loading button</gl-button>
```

```vue
<!-- live-example title="Loading icon button" -->
<gl-button loading icon="retry" aria-label="Retry job" />
```

A destructive action should hold its `loading` state until the request resolves, which also stops a
second click. The text form takes its accessible name from its label. The icon-only form needs an
`aria-label`.

```vue
<!-- live-example title="Destructive actions with loading" -->
<script>
export default {
  data() {
    return {
      deleting: false,
      deletingCompact: false,
    };
  },
  methods: {
    onClick(property) {
      this[property] = true;
      setTimeout(() => {
        this[property] = false;
      }, 1500);
    },
  },
};
</script>

<template>
  <div class="gl-flex gl-flex-col gl-gap-5">
    <div>
      <div class="gl-mb-3 gl-text-sm gl-font-bold">Button with text</div>
      <gl-button :loading="deleting" variant="danger" @click="onClick('deleting')">
        Delete runner
      </gl-button>
    </div>

    <div>
      <div class="gl-mb-3 gl-text-sm gl-font-bold">Icon button</div>
      <gl-button
        v-gl-tooltip="deletingCompact ? '' : 'Delete runner'"
        :loading="deletingCompact"
        icon="remove"
        aria-label="Delete runner"
        variant="danger"
        @click="onClick('deletingCompact')"
      />
    </div>
  </div>
</template>
```

#### Selected

Acts like a toggle that indicates whether or not an option is in a selected state. To indicate to screen readers that the button functions as a toggle, always set `aria-pressed`: `"true"` when selected and `"false"` when not. Without `aria-pressed="false"`, screen readers announce the unselected button as a plain button, not a toggle.

If the button shows or hides content, such as a panel, use `aria-expanded` instead of `aria-pressed`.

```vue
<!-- live-example title="Selected and unselected toggle buttons" -->
<gl-button selected aria-pressed="true">Show blame</gl-button>
<gl-button aria-pressed="false">Show blame</gl-button>
```

### Content

#### Labels

- Use concise language that conveys what happens when the button is activated.
- Use [sentence case](/content/punctuation).
- Try not to use text-only and icon-only buttons in the same context.
- For destructive actions, use clear text and always indicate what is being destroyed. For example, use `Delete page` instead of just `Delete`.
- For buttons that copy content to the clipboard, do not use `…to clipboard`. For example, use `Copy branch name` instead of `Copy branch name to clipboard`.
- Append an ellipsis (`…`) when any of these conditions are met:
  - The action requires additional user input before completion. For example, `Export…` requires format/location selection.
  - It's not obvious from context that additional steps will follow. For example, `Commit changes…` in the single file editor when the surrounding context doesn't clearly indicate a dialog will appear.

#### Icons

Use either an icon or text in buttons, not both, as neither should require the other to be understood. While some buttons combine icon and text, this approach is generally not recommended. [Icon-only buttons](#icon-only-buttons) have additional considerations.

- Only use icons from [GitLab's SVG library](/product-foundations/iconography-directory/).
- Icons use the default size (16×16px).

#### Count

A button can display a numeric count next to the button label. Use the `count-sr-text` prop to provide screen reader context for the count value. For example "pending comments" or "unread notifications" and so on. Counts are intended for quantities and numeric values.

An icon-only button with a count needs an `aria-label` that includes the count, for example "2 merge requests". The `aria-label` replaces the button's content as its accessible name, so screen readers don't announce the visible count or `count-sr-text`.

```vue
<!-- live-example title="Buttons with counts" -->
<div class="gl-flex gl-flex-wrap gl-items-center gl-gap-3">
  <gl-button :count="5">Button with count</gl-button>
  <gl-button variant="confirm" :count="3" count-sr-text="pending comments">Your review</gl-button>
  <gl-button variant="danger" :count="0">Zero count</gl-button>
  <gl-button icon="merge-request" :count="2" aria-label="2 merge requests" />
  <gl-button size="small" :count="99">Small with count</gl-button>
  <gl-button size="small" icon="merge-request" :count="2" aria-label="2 merge requests" />
</div>
```

#### Badges

- A single [badge](/components/badge) can be added to the right of the button label to indicate status or provide additional context beyond simple counts.
- The badge variant should complement the button variant for visual harmony. Note: Not all button and badge combinations work together in all modes.

```vue
<!-- live-example title="Buttons with badges" -->
<script>
export default {
  data() {
    return {
      variants: ['default', 'confirm', 'danger'],
      categories: ['primary', 'secondary', 'tertiary'],
      badgeVariants: {
        default: 'neutral',
        confirm: 'info',
        danger: 'danger',
      },
    };
  },
};
</script>
<template>
  <div class="gl-grid gl-grid-cols-3 gl-gap-y-3 gl-text-center">
    <template v-for="variant in variants">
      <div v-for="category in categories" :key="variant + category">
        <gl-button
          :category="category"
          :variant="variant"
          buttonTextClasses="gl-flex gl-items-center"
        >
          {{ category }} {{ variant }}
          <gl-badge :variant="badgeVariants[variant]" class="gl-ml-2">Badge</gl-badge>
        </gl-button>
      </div>
    </template>
  </div>
</template>
```

```vue
<!-- live-example title="Badge with screen reader text" -->
<gl-button variant="default" buttonTextClasses="gl-flex gl-items-center">
  Button
  <gl-badge variant="neutral" class="gl-ml-2">Ready</gl-badge>
  <span class="gl-sr-only">begin process</span>
</gl-button>
```

### Alignment

Buttons can be aligned left, right, or center depending on the context.
Multiple alignments can be combined within a single screen, but not within an individual context. For example, on a single screen the main content uses left alignment, while the sidebar with multiple settings uses right alignment.

- **Left alignment**: In page content and forms where the content is typically unconstrained other than by the grid layout. In these instances an F-pattern (top to bottom and left to right in a horizontal movement) is common for reading flow, and buttons align with other content on the page like headings, lists, input labels, and form labels. Left alignment is a benefit for [accessibility](/accessibility/best-practices) in many ways, including reading flow, focus order, and page zoom where right-aligned buttons may be initially off screen.
  <grid>
  <figure-img alt="A group of two buttons aligned to the left at the bottom of a form" label="Left-aligned buttons in a form" src="/img/buttons-left-alignment.png" width="332"></figure-img>
  <figure-img alt="A page flow where several sets of buttons are aligned to the left of the page" label="Left-aligned buttons in a page flow" src="/img/buttons-left-alignment-2.png" width="332"></figure-img>
  </grid>
- **Right alignment**: In constrained containers like modals and dialogs, flows that continue in a progressive direction, actions with a global impact, and toolbars. In these instances a Z-pattern (top to bottom and left to right with a diagonal, scanning movement) is common for reading flow. In these instances a user may be taking a progressive action, like affirming a modal, or an action upon a section, like formatting text in a comment.
  <grid>
  <figure-img alt="A group of two buttons aligned to the right in a modal" label="Right-aligned buttons in a modal" src="/img/buttons-right-alignment.png" width="332"></figure-img>
  <figure-img alt="A sidebar with stacked sections of settings where each section has an edit button on the right" label="Right-aligned buttons in a sidebar with multiple settings" src="/img/buttons-right-alignment-2.png" width="332"></figure-img>
  <figure-img alt="A group of two buttons aligned to the top right of a page" label="Right-aligned buttons as global actions" src="/img/buttons-right-alignment-3.png" width="332"></figure-img>
  <figure-img alt="Two unique toolbars with actions above and to the right of the content they act upon" label="Right-aligned buttons in toolbars" src="/img/buttons-right-alignment-4.png" width="332"></figure-img>
  </grid>
- **Center alignment**: Only used for empty states where content is promotional or the actions are the only ones available in context.
  <figure-img alt="Centered buttons at the bottom of empty state content" label="Center-aligned buttons in an empty state" src="/img/buttons-center-alignment.png" width="332"></figure-img>
- **Right to left languages**: Reverse button alignment for right-to-left languages while maintaining the same order.
- **Additional considerations:**
  <grid>
  <do>
  <figure-img class="!gl-my-0" alt="Buttons in a group" label="Keep buttons visually grouped" src="/img/buttons-do-group.svg"></figure-img>
  </do>
  <dont>
  <figure-img class="!gl-my-0" alt="Buttons that should be in a group are separated" label="Separate buttons or mix alignment." src="/img/buttons-dont-separate.svg"></figure-img>
  </dont>
  <do>
  <figure-img class="!gl-my-0" alt="Destructive button separated from other actions" label="Keep destructive buttons separate" src="/img/buttons-with-danger-do-separate.svg"></figure-img>
  </do>
  <dont>
  <figure-img class="!gl-my-0" alt="Destructive button between other buttons" label="Group destructive buttons with confirmation buttons" src="/img/buttons-with-danger-dont-group.svg"></figure-img>
  </dont>
  <do>
  <figure-img class="!gl-my-0" alt="Buttons presented inline" label="Keep buttons inline when space allows" src="/img/buttons-do-inline.svg"></figure-img>
  </do>
  <dont>
  <figure-img class="!gl-my-0" alt="Buttons wrapping to a new line when there’s room to keep them inline" label="Stack buttons vertically if there is space to place them inline" src="/img/buttons-dont-wrap.svg"></figure-img>
  </dont>
  </grid>

### Order

- Affirmative actions are positioned to the outer edge of a container. This means that on left-aligned buttons the affirmative action is the left-most action, and on right-aligned buttons, the affirmative action is the right-most action.
- An affirmative action is something that takes the users further in their journey (for example, `Save` or `Delete`), while a dismissive action takes a user back (for example, `Cancel`). Depending on the context, an affirmative action may be destructive.
  <grid>
  <figure-img alt="Two buttons with the affirmative one on the left" label="Affirmative action on left edge for left alignment" src="/img/buttons-order-left.png" width="332"></figure-img>
  <figure-img alt="Two buttons with the affirmative one on the right" label="Affirmative action on right edge for right alignment" src="/img/buttons-order-right.png" width="332"></figure-img>
  </grid>
- The visual hierarchy is primary buttons on the outer edge, followed by tertiary buttons. When there is more than one primary or tertiary button, confirm or danger variants are on the outer edge of their category.
- One exception to the visual hierarchy is a [more actions](/components/dropdown-disclosure#more-actions-dropdown) dropdown. When using a more actions dropdown, place it on the outer edge.
  <grid>
  <figure-img alt="Button hierarchy from left to right for left alignment" label="Hierarchy from left to right for left alignment" src="/img/buttons-hierarchy-left.png" width="332"></figure-img>
  <figure-img alt="Button hierarchy from right to left for right alignment" label="Hierarchy from right to left for right alignment" src="/img/buttons-hierarchy-right.png" width="332"></figure-img>
  </grid>

Forms use a confirm button for the submit action and a default button to cancel. See
[Form buttons](/patterns/forms#buttons) for additional usage details.

```vue
<!-- live-example title="Form actions" -->
<div class="gl-flex gl-gap-3">
  <gl-button variant="confirm">Save changes</gl-button>
  <gl-button>Cancel</gl-button>
</div>
```

### Combinations

Buttons can contain different content depending on the situation. For example, some buttons only have text, while others only have an icon. A combination may be used when space allows and more emphasis is required. Icons are always positioned to the left of text. Two icons should never be used in the same button, unless it is an icon dropdown.

- **Label**: A button may also be attached to a label, such as a commit SHA.
- **Emoji**: An emoji button allows a user to react to content with an emoji. The button uses the medium (default) size and is displayed with a count of how many times the reaction has been applied. A selected state visually indicates when the current user has added the reaction.

```vue
<!-- live-example title="Icon and text" -->
<gl-button icon="star-o">Icon text</gl-button>
<gl-button size="small" icon="star-o">Icon text</gl-button>
```

```vue
<!-- live-example title="Label button" -->
<gl-button label>Label</gl-button>
<gl-button size="small" label>Label</gl-button>
<gl-button-group>
  <gl-button id="commit-sha-label" class="gl-font-monospace" label> b29cc44d </gl-button>
  <gl-button aria-describedby="commit-sha-label" icon="duplicate" aria-label="Copy commit SHA" />
  <gl-button icon="folder-open" aria-label="Open file" />
</gl-button-group>
```

```vue
<!-- live-example title="Emoji buttons" -->
<gl-button selected>
  <template #emoji>
    <gl-emoji title="thumbs up sign" data-name="thumbsup" data-unicode-version="6.0">👍</gl-emoji>
  </template>
  1
</gl-button>
<gl-button>
  <template #emoji>
    <gl-emoji title="thumbs down sign" data-name="thumbsdown" data-unicode-version="6.0"
      >👎</gl-emoji
    >
  </template>
  0
</gl-button>
```

### Dropdown buttons

- A dropdown button triggers a [dropdown](/components/dropdown-overview) and uses the [`chevron-down` icon](/product-foundations/iconography-directory?q=~chevron-down) to the right of the text label. The chevron is the only icon that should be present with a text label.
- A dropdown button is split when additional related actions are available. The left half displays the default action and the additional related actions are contained within the attached dropdown on the right half. The options available in the dropdown perform the action on click.

```vue
<!-- live-example title="Dropdown button" -->
<div class="gl-h-11">
  <gl-dropdown text="Some dropdown">
    <gl-dropdown-item>Dropdown item</gl-dropdown-item>
  </gl-dropdown>
</div>
```

```vue
<!-- live-example title="Icon dropdown button" -->
<div class="gl-h-11">
  <gl-dropdown icon="download" text="Download" text-sr-only>
    <gl-dropdown-item>Dropdown item</gl-dropdown-item>
  </gl-dropdown>
</div>
```

```vue
<!-- live-example title="Split dropdown button" -->
<div class="gl-h-11">
  <gl-dropdown split text="Some dropdown" category="primary" variant="confirm">
    <gl-dropdown-item>Dropdown item</gl-dropdown-item>
  </gl-dropdown>
</div>
```

### Icon-only buttons

- An icon can be used in place of text.
- Use a [tooltip](/components/tooltip) to provide context, unless the action may be universally understood, like a closing action using the [`close` icon](/product-foundations/iconography-directory?q=~close).
- An icon-only button shouldn't be used to toggle between two states. If the icon and action of the button change after clicking it, it can be difficult to determine if the icon represents the current or future state. For example, a button that uses the [`eye` icon](/product-foundations/iconography-directory?q=~eye) and changes to [`eye-slash` icon](/product-foundations/iconography-directory?q=~eye-slash) when clicked doesn't make it clear on its own whether or not it represents that an object _is_ confidential or _will be_ as a result of clicking. Use a [toggle](/components/toggle) or [checkbox](/components/checkbox) with a label to more clearly indicate alternating states. Note that this scenario is different than an icon-only button with a [selected state](#states), as there the icon doesn't change.

```vue
<!-- live-example title="Icon-only buttons" -->
<gl-button variant="danger" icon="star-o" aria-label="Star icon button" />
<gl-button icon="star-o" aria-label="Star icon button" />
<gl-button size="small" icon="star-o" aria-label="Star icon small button" />
```

### Ellipsis

An ellipsis button is a specific kind of icon-only button that allows for expanding content inline. It can be used when content is hidden for the purpose of not overloading the user or because of initial space constraints. It uses the horizontal ellipsis ([`ellipsis_h`](/product-foundations/iconography-directory/?q=~ellipsis_h)) icon.

Don't use the ellipsis button or the [`ellipsis_h`](/product-foundations/iconography-directory/?q=~ellipsis_h) icon to show a list of actions. Use a [more actions dropdown](/components/dropdown-disclosure#more-actions-dropdown) instead, which uses the vertical ellipsis ([`ellipsis_v`](/product-foundations/iconography-directory/?q=~ellipsis_v)) icon.

```vue
<!-- live-example title="Ellipsis button" -->
<gl-button icon="ellipsis_h" aria-label="Ellipsis button" />
```

### Group

Use a [button group](/components/button-group) to present two to five related actions or options as one set, or to switch between mutually exclusive views of the same content.

With three or more actions, show them in a [disclosure dropdown](/components/dropdown-disclosure) if appropriate for your context. A button group can make it easier to notice and access the actions, but it can also take up unnecessary space in the UI.

### Accessibility

- Maintain parity between focus order and visual order (don't use CSS to reorder buttons).
- A visible focus state must always be present when the element is focused via keyboard or other non-pointer input. Prefer [`:focus-visible`](https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible) (`focus-visible:` in Tailwind) over `:focus` (`focus:`) so the focus ring is suppressed for pointer interactions, matching modern browser behavior. Only fall back to `:focus` when the focus indicator must be shown for every input mode, such as [skip links](/accessibility/keyboard-only#skip-links). Many users benefit from visible focus indicators (like a focus ring), not just keyboard users.
- From [Understanding SC 2.4.7](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html) (for [Focus Visible](https://www.w3.org/TR/WCAG22/#focus-visible) (Level AA)): "People with attention limitations, short term memory limitations, or limitations in executive processes benefit by being able to discover where the focus is located." Matsuko's [Understanding Visible Focus Indicators](https://craftcms.com/blog/understanding-visible-focus-indicators) lists additional examples of users that benefit from visible focus indicators:
  - Users using alternative input devices, such as keyboards and switches.
  - Users with low vision.
  - Users with cognitive disabilities, especially those that affect memory or attention such as dementia and ADHD (Attention-Deficit/Hyperactivity Disorder).
- Icon-only buttons must use `aria-label` to indicate the action.
- When an icon is used with a text label, the icon should be hidden from screen readers with `aria-hidden="true"`.
- Avoid disabled buttons when possible. Keep buttons enabled and use form validation with clear error messages to guide users.
- When a button must be inactive, the `disabled` prop applies `aria-disabled="true"` so keyboard and screen reader users can still reach it. Communicate _why_ the action is unavailable:
  - **Prefer `aria-describedby`** to link the disabled button to on-page text (error message, validation hint, notification). This creates an explicit relationship and helps ensure screen reader users get the same context as visual users.
  - **Use a [tooltip](/components/tooltip) or [popover](/components/popover)** attached directly to the disabled button when no relevant on-page text exists to reference.

```vue
<!-- live-example title="Disabled button with tooltip" -->
<gl-button
  v-gl-tooltip="'You must be a project member to perform this action.'"
  disabled
>Merge</gl-button>
```

## Reference

These variants have been deprecated, don‘t use in production:

- **Secondary**: Previously used as an intermediate emphasis. Use the **primary** category or the **default** button variant where less emphasis is needed.
- **Info**: Activation or informative processes, replaced by **confirm** variant.
- **Success**: Positive actions such as the creation or addition of items, replaced by **confirm** variant.
- **Warning**: Actions that can be undone or rectified but warrant caution, replaced by **confirm** or **default** variant depending on context.

## Code reference

Buttons execute an action, either in the background or foreground of an experience. Different button
categories help guide users through certain actions. Buttons express what action will occur when the
user clicks or touches it either by text, icon, or both. Additional meaning can be derived from the
button variant.

### Button link

A button link is a link that is styled to look like a button, semantically speaking it's a `<a>` tag
with the necessary classes added to make it look like a button, it shares the same functionality as
[`GlLink`](/components/link#gllink).

<note>Setting a `target` attribute without a `href` attribute, will not create any side effects. Without the presence of a `href` attribute, this component will render a `<button>`.</note>

### Icon-only button

Icon-only buttons must have an accessible name.
You can provide one with the `aria-label` attribute, which is read out by screen readers.

```vue
<!-- live-example title="Close icon button" -->
<gl-button icon="close" aria-label="Close" />
```

### Type

You can specify the button's type by setting the prop `type` to `button`, `submit` or `reset`.
The default type is `button`.

Note the `type` prop has no effect when either `href` or `to` props are set.

### Sizing

Specify `small` or `medium` via the `size` prop. Defaults to `medium`.

```vue
<!-- live-example title="Small and medium buttons" -->
<gl-button size="small">Small Button</gl-button>
<gl-button>Default Button (medium)</gl-button>
<gl-button size="medium">Medium Button</gl-button>
```

### Categories

Use the `category` prop to set the button category to `primary` or `tertiary`.
Defaults to `primary`.

### Variants

Use the `variant` prop to set the button variant to `default`, `confirm`, `danger`, or `link`.
Defaults to `default`.

### Block level buttons

Create block level buttons, those that span the full width of a parent, by setting the `block`
prop.

```vue
<!-- live-example title="Block-level button" -->
<gl-button block>Block Level Button</gl-button>
```

### Disabled state

Set the `disabled` prop to render the button in an inactive state. Internally this applies `aria-disabled="true"` rather than the native `disabled` attribute, so the button stays in the tab order, is announced by assistive technology, and can host a tooltip or popover directly. Click and keyboard activation are prevented in JavaScript. `disabled` also works with buttons rendered as `<a>` elements and `<router-link>` (that is, with the `href` or `to` prop set).

When the reason a button is disabled is already shown on the page (an error message, validation hint, or status notification), link the button to that text with `aria-describedby`. Screen readers will announce the linked text along with the button's inactive state, giving non-sighted users the same context sighted users already have.

```vue
<!-- live-example title="Disabled button with help text" -->
<p id="publish-help">Save your draft before publishing.</p>
<gl-button disabled aria-describedby="publish-help">Publish</gl-button>
```

If you specifically need to remove a button from the accessibility tree and tab order, drop down to a native `<button disabled>` instead of `<gl-button>`. `<gl-button>` always uses `aria-disabled` internally and does not expose a way to render a native `disabled` attribute. This should be rare and warrants a clear reason.

### Router link support

Refer to the [Router support](/components/link#router-links) reference docs for
the various supported `<router-link>` related props.

### Accessibility

When the `href` prop is set to `'#'`, `<gl-button>` will render a link (`<a>`) element with attribute
`role="button"` set and appropriate keydown listeners (<kbd>Enter</kbd> and <kbd>Space</kbd>) so
that the link acts like a native HTML `<button>` for screen reader and keyboard-only users. When
disabled, the `aria-disabled="true"` attribute will be set on the `<a>` element.

When the `href` is set to any other value (or the `to` prop is used), `role="button"` will not be
added, nor will the keyboard event listeners be enabled.

### Label button

A label button renders a non-interactive `span` styled as a button. This can be especially useful
when used in a button group to render text-only labels along with actionable buttons. To improve
accessibility, and when applicable, consider using [`aria-describedby`][] to establish a
relationship between the label button and the associated button.

[`aria-describedby`]: https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/ARIA_Techniques/Using_the_aria-describedby_attribute

### Security

This component implements a few security measures to make it as safe as possible by default.
See [SafeLinkDirective docs][] for more details.

#### Linking to an unsafe URL

If you're trying to link to a location considered unsafe by the `SafeLink` directive (when rendering
a download link with a [Data URL][] for example), you'll need to bypass the `href` attribute's
sanitization. This component exposes the `is-unsafe-link` prop for that purpose.

<note>Warning! Only disable URL sanitization when absolutely necessary.</note>

```vue
<!-- live-example title="Unsafe download link" -->
<gl-button
  is-unsafe-link
  download="file.txt"
  href="data:text/plain;charset=utf-8,GitLab%20is%20awesome"
>
  Download
</gl-button>
```

[SafeLinkDirective docs]: https://design.gitlab.com/storybook?path=/docs/directives-safe-link-directive--default
[Data URL]: https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/Data_URIs

### GlButton

<component-api component="GlButton"></component-api>

### Pajamas::ButtonComponent

<lookbook-viewer component="button"></lookbook-viewer>
