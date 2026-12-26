---
name: Popover
description: A popover is used to provide supplemental, useful, unique information about an element, including one or multiple actionable elements. It informs the user of additional information within the context of their original view, but without forcing them to act upon it like a modal.
related:
  - /patterns/choosing-a-messaging-pattern
  - tooltip
  - modal
  - drawer
  - /patterns/feature-discovery
  - /patterns/contextual-help
---

## Examples

```vue
<!-- live-example title="Popover" -->
<div style="height:400px;" class="gl-flex gl-justify-center gl-items-center">
  <gl-button id="basic-popover-target">Basic popover</gl-button>
  <gl-popover
    target="basic-popover-target"
    title="Compliance framework"
    placement="top"
    content="Adds this project to the compliance report."
  />
</div>
```

[View in Pajamas UI Kit →](https://www.figma.com/file/qEddyqCrI7kPSBjGmwkZzQ/%F0%9F%93%99-Component-library?type=design&node-id=425-131&mode=design)

## Structure

<figure-img alt="Numbered diagram of a popover structure" label="Popover structure" src="/img/popover-structure.svg"></figure-img>

1. **Container**: Wraps the content.
1. **Title** (optional): Header for the content.
1. **Dismissal** (optional): Icon to dismiss the popover.
1. **Content**: Additional information about an element.
1. **Tip**: Points to the referring element.

## Guidelines

Not sure this is the right pattern? See [choosing a messaging pattern](/patterns/choosing-a-messaging-pattern) to compare the options.

### When to use

- You don't want the user to lose context, but still want to provide additional useful unique information about referring elements.
- It isn't critical for the user to act upon the information.
- You want to give a user a summary of extended information and the option to learn more if needed.

### When not to use

- Consider if placing the content within a popover is needed at all. In many cases the most helpful, and [boring solution](https://handbook.gitlab.com/handbook/values/#boring-solutions), is to have the content inline and visible by default.
- If you're not providing rich markup or actionable items, consider using a [tooltip](/components/tooltip). If the content is longer reference material the user consults while working, and it's too long for a popover, consider a [drawer](/components/drawer). See [contextual help and info](/patterns/contextual-help).
- If you're displaying critical content needed for users to complete a task, consider using a [modal](/components/modal). For feature discovery, don't reach for a popover by default; it's one valid pattern, but a quieter, more implicit option often works better. See [feature discovery](/patterns/feature-discovery).

### Appearance

- When there isn't enough space in the viewport, the popover is moved to the side or below as needed.
- If a popover blocks related content, the placement can be manually set to avoid this.
- To optimize for readability, content within a popover uses left-alignment.
- Be mindful of the popover content that could overflow the viewport, and avoid a popover that flexes 100% of the container width.
- A popover has a default width of `280px`, but it can be adapted to have different sizes, depending on the content being wrapped.

### Behavior

- A popover is opened by clicking on an element that has the sole purpose of triggering it.
- A popover is opened by a user action. Do not show a popover on page load.
- When the popover is visible, the <kbd>Tab</kbd> key moves focus through any interactive elements within it.
- A popover can be dismissed by:
  - Clicking on the close button within it.
  - Clicking outside of it.
  - The <kbd>Tab</kbd> key moving focus to another element.
  - The <kbd>Esc</kbd> key being pressed.

```vue
<!-- live-example title="With close" -->
<div style="height:400px;" class="gl-flex gl-justify-center gl-items-center">
  <gl-button id="popover-close-target">top</gl-button>
  <gl-popover
    target="popover-close-target"
    title="Compliance framework used with Ruby project"
    placement="top"
    triggers="click"
    show-close-button
    content="Adds this project to the compliance report."
  />
</div>
```

### Content

- A popover can contain interactive content such as a [link](/components/link) or [button](/components/button).
- A popover can contain rich content like an [avatar](/components/avatar).
- All copy within a popover should be short, actionable, and use clear language.
- The copy in the header should be shorter and even more concise than the copy in the body of the popover.

Use `triggers="hover focus"` so the popover is reachable by keyboard as well as by pointer, and set
`container` to the trigger's ID so a user can tab into interactive content inside the popover. See
[accessibility](#accessibility) for why both matter.

```vue
<!-- live-example title="With interactive content" -->
<div id="popover-wrapper" style="height:400px;" class="gl-flex gl-justify-center gl-items-center">
  <gl-button id="popover-target" icon="information-o" aria-label="About compliance frameworks" />
  <gl-popover
    target="popover-target"
    container="popover-wrapper"
    title="Compliance framework"
    placement="top"
    triggers="hover focus"
  >
    Applying a compliance framework adds this project to the compliance report and can enforce
    pipeline configuration.
    <gl-link href="#" class="gl-mt-3 gl-block">Learn more</gl-link>
  </gl-popover>
</div>
```

### Placement

- By default, a popover is placed above the referring element.
- Popover edge detection responds to the viewport and not the [panel](/product-foundations/layout/#panel-based-layout) bounds. This means that a popover can overlap multiple panels at once to ensure it's fully visible.

### Accessibility

When a popover is visible:

- The focus can move to the next logical interactive element in the DOM and doesn't loop in the popover.
- The content within is next in the reading order from the trigger element and not appended to the DOM.

To reach interactive elements inside a popover with a keyboard:

- Set an `id` attribute on the interactive element that triggers the popover.
- Reference that `id` as `:container="id"` on `GlPopover`.

## Code reference

### GlPopover

<component-api component="GlPopover"></component-api>
