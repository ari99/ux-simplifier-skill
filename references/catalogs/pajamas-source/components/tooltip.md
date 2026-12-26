---
name: Tooltip
description: Tooltips identify elements or provide additional, useful information about the referring elements.
related:
  - popover
  - button
---

## Examples

```vue
<!-- live-example -->
<gl-button v-gl-tooltip title="some tooltip text">Top (default)</gl-button>
<gl-button v-gl-tooltip.left title="some tooltip text">Left</gl-button>
<gl-button v-gl-tooltip.bottom title="some tooltip text">Bottom</gl-button>
<gl-button v-gl-tooltip.right title="some tooltip text">Right</gl-button>
```

[View in Pajamas UI Kit →](https://www.figma.com/file/qEddyqCrI7kPSBjGmwkZzQ/%F0%9F%93%99-Component-library?type=design&node-id=425-142&mode=design)

## Structure

<figure-img alt="Numbered diagram of a tooltip structure" label="Tooltip structure" src="/img/tooltip-structure.svg"></figure-img>

1. **Container**: Wraps the content.
1. **Text**: Concisely describes the referring element or its purpose.
1. **Tip**: Points to the referring element.

## Guidelines

### When to use

- Show the same data in a different format, such as date or timestamps.
- Display a full string of text that is shortened with an ellipsis (`…`).
- Provide context for unlabeled items such as [icon buttons](/components/button), except for [certain cases](#when-not-to-use).

The most common tooltip in GitLab labels an icon-only button. The tooltip alone is not an accessible
name, so set a matching `aria-label` as well.

```vue
<!-- live-example title="Icon-only buttons" -->
<gl-button v-gl-tooltip="'Edit variable'" icon="pencil" aria-label="Edit variable" />
<gl-button
  v-gl-tooltip="'Copy variable value'"
  icon="copy-to-clipboard"
  aria-label="Copy variable value"
/>
<gl-button
  v-gl-tooltip="'Delete variable'"
  icon="remove"
  variant="danger"
  aria-label="Delete variable"
/>
```

### When not to use

- For [icon buttons](/components/button) that may be universally understood, like a closing action using the [`close` icon](/product-foundations/iconography-directory/?q=~close).
- To hold interactive content such as links, buttons, or inputs. Keyboard users can't reach it. Use a [popover](/components/popover) instead.

Consider using a [popover](/components/popover) for the following scenarios:

- Display information required for task completion, such as password formatting hints.
- Display more than a single line of information or dimensional data, such as user name or status.
- Display a sophisticated layout and formatting.
- Offer simple controls and/or actions that are closely tied to the element or object, such as searchable list, links, or buttons.

### Appearance

- By default, tooltips are placed on top of the referring element.
- When there isn’t enough space in the viewport, the tooltip is moved to the side or below as needed.
- If it blocks related content, the preferred tooltip placement can be manually set.
- Should have no space (0px) between themselves and their target.
- Remain in place while the cursor moves within the target.
- Should never obscure the target element.
- Content within a tooltip uses center-alignment.
- Wraps when the content is wider than the max-width.

### Behavior

- Fades in upon hover or focus on the trigger element.
- Remains open until the cursor moves outside of itself or the trigger, or focus is moved away from the trigger.

#### Tooltip delay

Similar to [popovers](/components/popover), a tooltip has a default delay of `500ms` on `show` to help confirm hover intent and ensure that:

- A user doesn’t accidentally hover an element with a tooltip, which might cover an adjacent element they intended to select.
- The UI isn't constantly showing tooltips when a user is moving their mouse over the page.

Overriding the `show` delay for a tooltip is strongly discouraged for the reasons above, but there are useful circumstances for a tooltip to appear instantly. For example, pipeline icons that are visually the same, but have unique tooltip text that a user relies on to determine the pipeline status. Here, a delay would make it cumbersome to decipher the pipeline while hovering from one icon to the next. To shorten the delay in these cases, utilize `ds###` in the tooltip directive, where `###` is the milliseconds of delay.

Here's an example of a tooltip directive with a `0ms` delay (instant) on `show`:

```vue
<!-- live-example title="Instant tooltip (no show delay)" -->
<gl-button v-gl-tooltip.ds0 title="Shows instantly on hover">Instant tooltip</gl-button>
```

### Content

- Should be short and concise. Complete sentences are not required.
- Shouldn’t repeat information that is shown near the referring element.

### Accessibility

- Tooltips should not auto-dismiss as it would violate [WCAG 1.4.13 Content on Hover or Focus](https://www.w3.org/TR/WCAG21/#content-on-hover-or-focus)
- Tooltips can be dismissed with the <kbd>Escape</kbd> key.
- Don't include interactive content, such as links, buttons, or inputs, in a tooltip. Keyboard users can't reach it, which violates [WCAG 2.1.1 Keyboard](https://www.w3.org/WAI/WCAG21/Understanding/keyboard.html). Use a [popover](/components/popover) instead.
- When adding tooltips, ensure that the element with the tooltip can receive focus so a keyboard user can see the tooltip.
- If the element is a static one, such as an icon, enclose it in a button which already is focusable so we don't have to add `tabindex=0` to the icon.

The following code snippet is a good example of an icon with a tooltip.

- It's automatically focusable, as it is a button.
- It's given an accessible name with `aria-label`, as it is a button with no text.

```vue
<!-- live-example title="Icon with a tooltip" -->
<button
  v-gl-tooltip
  class="gl-border-0 gl-bg-transparent gl-p-0 gl-leading-0"
  title="Tooltip text"
  aria-label="Tooltip text"
>
  <gl-icon name="warning" />
</button>
```

## Code reference

### GlTooltip

Use the tooltip directive in most cases; it displays plain text, or sanitized HTML with the
`.html` modifier. Use the tooltip component when you need to render rich, Vue-rendered content
(components, formatted text) via its default slot.

For interactive content, such as links, buttons, or inputs, use [GlPopover](/components/popover) instead.

#### Using the directive

You will need to import and register `GlTooltipDirective` before you can use it.

```vue
<script>
import { GlTooltipDirective } from '@gitlab/ui';

export default {
  directives: {
    GlTooltip: GlTooltipDirective,
  },
};
</script>

<element v-gl-tooltip.bottom title="some tooltip text"> ... </element>
```

##### Directive modifiers

| Modifier                                               | Description                                               |
| ------------------------------------------------------ | --------------------------------------------------------- |
| `.top`, `.bottom`, `.left`, `.right`                   | Placement (default: `top`)                                |
| `.topleft`, `.topright`, `.bottomleft`, `.bottomright` | Deprecated: same as `.top` or `.bottom`                   |
| `.lefttop`, `.leftbottom`, `.righttop`, `.rightbottom` | Deprecated: same as `.left` or `.right`                   |
| `.auto`                                                | Deprecated: same as the default placement                 |
| `.hover`, `.focus`, `.click`                           | Trigger events (default: `hover focus`)                   |
| `.blur`                                                | Deprecated: same as `.focus`                              |
| `.manual`                                              | No trigger: use [`showGlTooltip`](#programmatic-control)  |
| `.d###`                                                | Delay in ms for both show and hide (for example, `.d300`) |
| `.ds###`                                               | Show delay in ms (for example, `.ds0` for instant)        |
| `.dh###`                                               | Hide delay in ms                                          |
| `.o###`                                                | Shift in px along the target's edge (for example, `.o10`) |
| `.html`                                                | Allow HTML content in title (sanitized)                   |
| `.nofade`                                              | Disable fade animation                                    |
| `.noninteractive`                                      | Make tooltip non-interactive                              |

##### Object value

You can also pass an object with options:

```vue
<!-- live-example title="Object value" -->
<gl-button v-gl-tooltip="{ title: 'Shown on the right, instantly', placement: 'right', delay: 0 }">
  Object value
</gl-button>
```

| Key              | Description                                                                                     |
| ---------------- | ----------------------------------------------------------------------------------------------- |
| `title`          | Tooltip text (default: the target's `title` attribute)                                          |
| `id`             | ID of the tooltip element, for [programmatic control](#programmatic-control)                    |
| `placement`      | Placement, like the placement modifiers (default: `top`)                                        |
| `triggers`       | Triggers, like the trigger modifiers (default: `hover focus`)                                   |
| `delay`          | Delay in ms, for both show and hide, or as `{ show, hide }` (default: `{ show: 500, hide: 0 }`) |
| `offset`         | Shift in px along the target's edge (default: `0`)                                              |
| `customClass`    | CSS classes for the tooltip element                                                             |
| `html`           | Allow HTML content in `title` (sanitized)                                                       |
| `disabled`       | Disable the tooltip                                                                             |
| `noFade`         | Disable fade animation                                                                          |
| `noninteractive` | Make tooltip non-interactive                                                                    |

#### Using the component

```vue
<!-- live-example title="Rich content with the component" -->
<gl-button ref="someButton">Component tooltip</gl-button>

<gl-tooltip :target="() => $refs.someButton">
  some <em>rich</em> <strong>tooltip</strong> text
</gl-tooltip>
```

#### Programmatic control

To show or hide a tooltip from code (for example, to dismiss a tooltip after a
button click), call `showGlTooltip` / `hideGlTooltip`. They work for both the
directive and the component, and find a tooltip by either:

- The `id` of its target element.
- The tooltip's own `id`, set with the directive's `id` option
  (`v-gl-tooltip="{ id: 'my-tooltip', title: 'Text' }"`) or the component's `id`
  prop (`<gl-tooltip id="my-tooltip">`). Use this when the target has no `id`.

```js
import { showGlTooltip, hideGlTooltip } from '@gitlab/ui';

// Show or hide a specific tooltip by its target element id or its own id
showGlTooltip('my-button');
hideGlTooltip('my-tooltip');

// Called without an id, they act on every tooltip on the page
hideGlTooltip();
```

#### Under the hood

The tooltip element uses the native [Popover API][Popover API] to render in the browser's
top layer, so it is never clipped by `overflow` or covered by other content.
Positioning is handled by [floating-ui][floating-ui].

<component-api component="GlTooltip"></component-api>

[Popover API]: https://developer.mozilla.org/en-US/docs/Web/API/Popover_API
[floating-ui]: https://floating-ui.com/
