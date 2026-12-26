---
name: Nav item
description: A nav item is an interactive element used to compose navigation links and toggles.
related:
  - link
  - button
---

## Example

```vue
<!-- live-example title="Nav item" -->
<script>
export default {
  data() {
    return {
      isExpanded: false,
    };
  },
};
</script>

<template>
  <nav>
    <ul class="gl-flex gl-flex-col gl-gap-2 gl-m-0 gl-p-0 gl-list-none">
      <li>
        <gl-nav-item href="#">
          <template #icon>
            <gl-avatar :size="24" entity-name="GitLab" shape="rect" />
          </template>
          Project
        </gl-nav-item>
      </li>
      <li>
        <gl-nav-item
          icon="thumbtack"
          is-parent
          :expanded="isExpanded"
          @click="isExpanded = !isExpanded"
          >Pinned</gl-nav-item
        >
        <ul v-if="isExpanded" class="gl-flex gl-flex-col gl-gap-2 gl-m-0 gl-p-0 gl-list-none">
          <li>
            <gl-nav-item href="#" class="gl-pl-8"> Container registry </gl-nav-item>
          </li>
          <li>
            <gl-nav-item href="#" class="gl-pl-8"> Package registry </gl-nav-item>
          </li>
        </ul>
      </li>
      <li>
        <gl-nav-item icon="work-items" href="#" selected>
          Work items
          <template #end>
            <span class="gl-text-sm">2</span>
          </template>
        </gl-nav-item>
      </li>
      <li>
        <gl-nav-item icon="merge-request" href="#">
          Merge requests
          <template #end>
            <span class="gl-text-sm">2</span>
          </template>
        </gl-nav-item>
      </li>
    </ul>
  </nav>
</template>
```

## Structure

<figure-img label="Nav item structure" src="/img/nav-item-structure.svg"></figure-img>

1. **Icon** ([optional](#icon)): Supports or directly communicates the item's meaning.
2. **Label**: Identifies the destination or action. Grows to fill available space.
3. **End** (optional): A count, [badge](/components/badge), or other static-width content.

## Guidelines

### When to use

- For top-level application chrome navigation. Refer to the [navigation sidebar](/patterns/navigation-sidebar) pattern.
- For related links or actions that share a consistent visual hierarchy.

### When not to use

- For inline navigation within body text. Use a [link](/components/link) instead.
- For standalone actions that aren't part of a navigation list. Use a [button](/components/button) instead.

### Behavior

- A nav item renders as an `<a>`, `<router-link>`, or `<button>` depending on the props provided. See [Code reference](#code-reference).
- The `selected` state indicates the user's current location in the navigation. Only one item per list should be selected at a time.
- A selected item changes its background and font weight, and shows an indicator along one edge. The indicator is part of the selected state, not decoration. See [Accessibility](#accessibility).
- A parent item toggles the visibility of its children. The chevron rotates to reflect the expanded state.

#### Icon

- Use an icon to support the meaning of the label or to allow for an icon-only display in condensed views.
- An [avatar](/components/avatar) can be used in place of an icon to represent a user, group, or project.
- An icon is optional, but if any item in a navigation level uses an icon, all items in that level should use one (or an avatar) to maintain visual alignment and consistency.

#### Label

- Use concise, predictable language so a user knows where they will go upon selecting the item.
- Use [sentence case](/content/punctuation).

### Accessibility

- The selected item sets `aria-current="page"` so a screen reader user knows which item is the current location.
- A parent item exposes its expanded state via `aria-expanded`.
- An icon-only nav item must provide an `aria-label` to communicate its purpose.

#### Selected indicator

The selected indicator makes the selected state visible to users with low vision. `aria-current` only helps screen reader users.

- The selected background has less than 3:1 contrast against the surface behind it, and it's the same color as the hover background. On its own, it doesn't meet [WCAG 1.4.11 Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).
- The indicator has at least 3:1 contrast against the surface behind it in light mode, dark mode, and every theme.
- An icon-only nav item has no label, so there's no change in font weight. Without the indicator, the background color is the only visual cue, which doesn't meet [WCAG 1.4.1 Use of Color](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html).
- Keep the indicator in all navigation, including secondary navigation like a settings sidebar. A user needs to find their current location at every level.
- Don't hide the indicator unless the selected state has another visual cue with at least 3:1 contrast against adjacent colors.
- Leave enough space around the nav item for the indicator, because it sits outside the item's edge.

## Code reference

### GlNavItem

#### Router link

Provide the `to` prop to render a [Vue Router](https://router.vuejs.org/) link. See the [link router support](/components/link#router-links) reference for supported values.

```vue
<gl-nav-item :to="{ name: 'dashboard' }">Dashboard</gl-nav-item>
```

#### Button

When neither `href` nor `to` is set, `GlNavItem` falls back to a `<button>` element. Combine with `is-parent` to render a chevron icon that toggles between collapsed and expanded children. Listen to the `click` event and pass the current state via the `expanded` prop. The `is-parent` prop renders a chevron icon and sets `aria-expanded` on the `<button>`.

```vue
<!-- live-example title="Is expandable" -->
<script>
export default {
  data() {
    return {
      isExpanded: false,
    };
  },
};
</script>

<template>
  <gl-nav-item is-parent :expanded="isExpanded" @click="isExpanded = !isExpanded"
    >Parent item</gl-nav-item
  >
</template>
```

#### Indicator position and visibility

A selected nav item shows an indicator along its `left` edge by default. Use `indicator-position` to place it on the `left`, `right`, or `bottom` edge, closest to the edge of the surrounding container. The indicator sits outside the item, so leave enough space around it.

Set `:show-indicator="false"` to hide the indicator. Only hide it when the selected state has another visual cue with at least 3:1 contrast against adjacent colors. See [Accessibility](#accessibility).

```vue
<!-- live-example title="Indicator position" -->
<div class="gl-flex gl-flex-col gl-gap-5 gl-p-4">
  <gl-nav-item icon="work-items" href="#" selected>Left (default)</gl-nav-item>
  <gl-nav-item icon="work-items" href="#" selected indicator-position="right">Right</gl-nav-item>
  <gl-nav-item icon="work-items" href="#" selected indicator-position="bottom">Bottom</gl-nav-item>
</div>
```

#### Custom slot content

The `icon` and `end` slots accept appropriate content such as a [`GlIcon`](/product-foundations/iconography-directory), [`GlAvatar`](/components/avatar), or [`GlBadge`](/components/badge).

```vue
<!-- live-example title="Custom slot content" -->
<gl-nav-item href="#">
  <template #icon>
    <gl-avatar :size="24" entity-name="GitLab" shape="rect" />
  </template>
  GitLab
  <template #end>
    <gl-badge>2</gl-badge>
  </template>
</gl-nav-item>
```

<component-api component="GlNavItem"></component-api>
