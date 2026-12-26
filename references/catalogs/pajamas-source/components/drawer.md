---
name: Drawer
description: A drawer presents context-specific information and/or actions without leaving the current page.
figma: https://www.figma.com/file/qEddyqCrI7kPSBjGmwkZzQ/Component-library?node-id=44560%3A56734
related:
  - modal
  - toast
  - accordion
  - skeleton-loader
  - button
  - /product-foundations/layout
  - /product-foundations/animation-fundamentals
  - /patterns/empty-states
---

## Examples

```vue
<!-- live-example title="Drawer" -->
<script>
export default {
  data() {
    return {
      open: false,
    };
  },
  methods: {
    focusDrawer() {
      this.$refs.drawer.$el.focus();
    },
    closeDrawer() {
      this.open = false;
      this.$refs.trigger.$el.focus();
    },
  },
};
</script>
<template>
  <div>
    <gl-button ref="trigger" @click="open = !open">View runner details</gl-button>
    <gl-drawer
      :open="open"
      ref="drawer"
      tabindex="-1"
      aria-labelledby="runner-drawer-title-1"
      @opened="this.focusDrawer"
      @close="this.closeDrawer"
    >
      <template #title>
        <h2 id="runner-drawer-title-1" class="!gl-mb-0 gl-heading-scale-500">Runner details</h2>
      </template>
      <div tabindex="0">
        <strong class="gl-inline-block gl-mb-2">Tags</strong>
        <div class="gl-flex gl-gap-2">
          <gl-badge variant="neutral">docker</gl-badge>
          <gl-badge variant="neutral">linux-amd64</gl-badge>
        </div>
      </div>
      <div tabindex="0">
        <strong class="gl-inline-block gl-mb-2">Last contact</strong>
        <div class="gl-text-subtle">3 minutes ago</div>
      </div>
      <div tabindex="0">
        <strong class="gl-inline-block gl-mb-2">Configuration</strong>
        <div class="gl-text-subtle">Runs untagged jobs, protected branches only</div>
      </div>
    </gl-drawer>
  </div>
</template>
```

[View in Pajamas UI Kit →](https://www.figma.com/file/qEddyqCrI7kPSBjGmwkZzQ/%F0%9F%93%99-Component-library?type=design&node-id=44560-56734&mode=design)

## Structure

<figure-img alt="Numbered diagram of a drawer structure" label="Drawer structure" src="/img/drawer-structure.svg"></figure-img>

1. **Container**: Wraps the content.
1. **Header**: Contains the title, close button, and actions.
1. **Title**: Conveys the purpose of the drawer.
1. **Close button**: Closes the drawer.
1. **Top-level actions** (optional): Buttons or links used to provide explicit action(s) the user can take related to the entire drawer content.
1. **Content**: Contains a wide variety of content types and controls depending on the purpose, related content, and contextual user tasks.
1. **Contextual actions** (optional): Buttons or links used to provide contextual action(s) in relation to the content within the drawer.

## Guidelines

A drawer is a transient side surface for secondary or temporary support. The user's primary task stays in the underlying page, and the drawer can be dismissed without breaking that workflow.

### When to use

- The user's primary task remains on the current page and the drawer provides supporting context.
- The side content is secondary, contextual, or temporary, such as a quick view, quick edit, or supplemental reference and help.
- Make simple, contextual tasks available, for example adding or editing items within forms that would create scrolling or other usability issues if presented inline or in a modal.
- An overlay or push side surface is appropriate, and the experience can be dismissed without disrupting the user's main workflow.

### When not to use

- If the side region is part of the core workspace, coexists with the main content, or supports a persistent, richer, longer-running, or multi-context workflow, use a [panel](/product-foundations/layout/#panel-based-layout) instead.
- If supplemental content isn't suited for small areas or is part of a flow, consider loading a new page or revealing content with an [accordion](/components/accordion) instead.
- A drawer provides contextual information while also keeping the main object in view. If you need to view specific content while only maintaining underlying context, consider using a [modal](/components/modal) instead.
- To confirm an action, consider using a [toast](/components/toast) or [modal](/components/modal) instead.

### Behavior

- The drawer follows the [motion guidelines](/product-foundations/animation-fundamentals) and slides in from the right side of the parent container with a `200ms` (`$gl-transition-duration-medium`) ease-in animation.
- A drawer should never take the user by surprise — let a user’s action open it.
- A drawer can be closed with the close button or the <kbd>Esc</kbd> key.
- When content overflows the drawer height, it scrolls vertically under the header.
- If the content is likely to scroll, consider placing contextual action in a fixed footer. Otherwise, contextual actions should always flow inline with the content.
- If the content within the drawer container exceeds the height, then a scrim (gradient overlay) appears at the bottom of the container as an overflow affordance. The scrim is removed when a user has scrolled to the end of the content.
- The drawer maintains its behavior down to the smallest breakpoint, at which point it takes up the full viewport width.
- The drawer should have a width of `400px`.

### Content

- All copy within a drawer should be short, actionable, and use clear language.
- The drawer should utilize the [skeleton loader](/components/skeleton-loader/) pattern when possible to represent loading content.
- If an empty state is required, please follow the [empty-state](/patterns/empty-states) guidelines.
- If a form is added to the drawer, follow [form](/patterns/forms) guidelines when deciding the layout of components, including [buttons](/components/button).
- Left aligned, except in right-to-left languages where the content is right aligned.
- For drawers that show documentation, the content is stored in a markdown file in the `gitlab` repo.
  For details, see the [contribution documentation](https://docs.gitlab.com/ee/development/documentation/drawers.html).

```vue
<!-- live-example title="Documentation content" -->
<script>
export default {
  data() {
    return {
      open: false,
    };
  },
  methods: {
    focusDrawer() {
      this.$refs.drawer.$el.focus();
    },
    closeDrawer() {
      this.open = false;
      this.$refs.trigger.$el.focus();
    },
  },
};
</script>
<template>
  <div>
    <gl-button ref="trigger" @click="open = !open">Toggle Drawer</gl-button>
    <gl-drawer
      ref="drawer"
      aria-labelledby="runner-drawer-title-2"
      tabindex="-1"
      :open="open"
      header-sticky
      @opened="this.focusDrawer"
      @close="this.closeDrawer"
    >
      <template #title>
        <h2 id="runner-drawer-title-2" class="!gl-mb-0 gl-heading-scale-500">List Settings</h2>
      </template>
      <div>
        <div tabindex="0" class="gl-mb-8">
          <h3 class="gl-heading-3">View jobs in a pipeline</h3>
          <p>
            Pipeline configuration begins with jobs. Jobs are the most fundamental element of a
            .gitlab-ci.yml file.
          </p>
          <p>Jobs are:</p>
          <ul>
            <li>Defined with constraints stating under what conditions they should be executed.</li>
            <li>
              Top-level elements with an arbitrary name and must contain at least the script clause.
            </li>
            <li>Not limited in how many can be defined.</li>
          </ul>
          <p>For example:</p>
          <gl-markdown compact>
            <code>job1: script: "execute-script-for-job1"</code>
            <br />
            <code>job2: script: "execute-script-for-job2"</code>
          </gl-markdown>
        </div>
      </div>
    </gl-drawer>
  </div>
</template>
```

#### Title

- Be brief and keep it to a single line by utilizing a sentence fragment.
- Avoid using punctuation such as periods, commas, or semicolons.
- Use a full stop only when it's a full sentence.
- Title should use a level 2 (`h2`) heading and the `gl-heading-scale-500` [contextual adjustment](/product-foundations/type-headings#contextual-adjustments).

#### Actions

- Left aligned, except in right-to-left languages where they are right aligned and the order is the same. See [button alignment](/components/button#alignment) and [button order](/components/button#order) for more details.

```vue
<!-- live-example title="With actions" -->
<script>
export default {
  data() {
    return {
      open: false,
    };
  },
  methods: {
    focusDrawer() {
      this.$refs.drawer.$el.focus();
    },
    closeDrawer() {
      this.open = false;
      this.$refs.trigger.$el.focus();
    },
  },
};
</script>
<template>
  <div>
    <gl-button ref="trigger" @click="open = !open">Toggle Drawer</gl-button>
    <gl-drawer
      ref="drawer"
      aria-labelledby="runner-drawer-title-3"
      tabindex="-1"
      :open="open"
      @opened="this.focusDrawer"
      @close="this.closeDrawer"
    >
      <template #title>
        <h2 id="runner-drawer-title-3" class="!gl-mb-0 gl-heading-scale-500">
          custom-network-policy multiple lines headline
        </h2>
      </template>
      <template #header>
        <div class="gl-mt-5 gl-flex gl-gap-3">
          <gl-button variant="confirm">Save</gl-button>
          <gl-button @click="open = false">Cancel</gl-button>
        </div>
      </template>
      <div tabindex="0">
        <strong class="gl-inline-block gl-mb-2">Group one</strong>
        <div>Content</div>
      </div>
      <div tabindex="0">
        <strong class="gl-inline-block gl-mb-2">Group two</strong>
        <div>Content</div>
      </div>
      <div tabindex="0">
        <strong class="gl-inline-block gl-mb-2">Group three</strong>
        <div>Content</div>
      </div>
    </gl-drawer>
  </div>
</template>
```

### Placement

- By default, the drawer is on the right side of its parent container and above all [panel](https://design.gitlab.com/product-foundations/layout/#panel-based-layout) or page content.
- If full-width elements exist on the page and you do not want the drawer to cover them, then you may specify the drawer to be embedded and push some or all of the content rather than covering it.

### Accessibility

- Drawer states (expanded/collapsed) should be announced by a screen reader.
- The focus should move to the drawer once opened. An intentional keyboard trap keeps tab order (looped) within the drawer until it is closed. This is so a user cannot focus on anything outside or under the drawer.
- The <kbd>Esc</kbd> key should close the drawer along with activating the close icon button.

## Code reference

```vue
<gl-drawer :open="open" @close="close" @opened="opened">
  <template #header>Your Title</template>
  <template>
    ...children
  </template>
</gl-drawer>
```

- `v-bind:open` will be a boolean you will pass to `gl-drawer` and `@close` is a listener that will be a function that will toggle open to `false`.
- The component emits an `opened` event after the opening animation has finished.
- The drawer is positioned from the top of the viewport. When the app has a fixed header, pass its
  height as `header-height` (for example `'64px'`) so the drawer starts below it, and set `z-index`
  so the drawer stacks above the header. The live examples on this page omit both because the docs
  preview has no header.

### GlDrawer

<component-api component="GlDrawer"></component-api>
