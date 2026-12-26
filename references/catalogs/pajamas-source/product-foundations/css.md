---
name: CSS
description: How to apply gl- utility classes and design tokens so styles stay correct as they change.
related:
  - /product-foundations/design-tokens-using
  - /product-foundations/tailwind-utilities
---

Most styling in the GitLab UI is applied with `gl-` utility classes from a Tailwind CSS preset in which every value is a [design token](/product-foundations/design-tokens). `gl-bg-subtle` resolves to `background-color: var(--gl-background-color-subtle)` rather than a hard-coded color. That indirection is what lets a utility follow the design system through a color mode change or a token update.

Utilities make the right values quick to reach for, but they don't prevent styles that contradict each other, override the design system, or break the next time a token changes. These principles apply to every property. The `Code reference` section of each foundation page applies them to a group of properties: [spacing](/product-foundations/spacing#code-reference), [layout](/product-foundations/layout#code-reference), [typography](/product-foundations/type-fundamentals#code-reference), [headings](/product-foundations/type-headings#code-reference), [color](/product-foundations/color#code-reference), [border](/product-foundations/border#code-reference), and [elevation](/product-foundations/elevation#code-reference).

Two questions cover most review comments:

- **Is it correct?** Does every declaration have an effect, and is it the effect you intended?
- **Does it scale?** Is it still right after a color mode change, a token update, a copy change, or a refactor?

To find what's available, see:

- [Tailwind utilities reference](/product-foundations/tailwind-utilities#utilities-reference) for every generated utility.
- [Tailwind overview](/product-foundations/tailwind-utilities) for the preset's scales, grouped by property.
- [Design token directory](/product-foundations/design-tokens-directory) for every token, searchable by value.

## Use the highest level of abstraction that solves the problem

Styling has a cost at every level: a component encapsulates a decision, a utility applies one, and bespoke CSS commits you to maintaining one. Start at the top of this list and move down only when the level above can't do the job:

1. **A component.** `@gitlab/ui` components already carry the design system's spacing, color, typography, and states. Prefer a component prop or slot over restyling a component from the outside.
1. **Utility classes in the template.** For layout and one-off styling around components.
1. **Utility classes in a stylesheet** with [`@apply`](#apply-utilities-in-a-stylesheet-only-when-necessary), when the same combination is repeated or when a selector is unavoidable, such as styling generated content.
1. **A [design token custom property](#reach-for-a-token-when-no-utility-exists)**, when no utility exposes the value you need.
1. **Bespoke CSS**, as a last resort. Bespoke CSS is where design debt accumulates: it isn't covered by the token system, so it won't follow a mode change or a design system migration.

<do>

Use the component's API:

```vue
<!-- live-example expanded title="Component variant" -->
<gl-button category="secondary" variant="danger">Delete</gl-button>
```

</do>

<dont>

Restyle a component to reach the same result:

```vue
<!-- live-example expanded title="Restyled component" -->
<gl-button class="!gl-border-red-500 !gl-bg-transparent !gl-text-red-500">Delete</gl-button>
```

</dont>

The override reimplements a variant the component already has, but only for one state. It has no `:hover`, `:focus`, or `:active` colors, it uses [deprecated color scale utilities](/product-foundations/color#use-semantic-color-utilities) that don't respond to dark mode, and it needs `!` to win against the component's own styles.

## Apply utilities in the template

Utilities belong in the markup by default, so the style is visible where the element is.

<do>

```vue
<!-- live-example expanded title="Utilities in the template" -->
<div class="gl-flex gl-items-center gl-gap-3 gl-p-5">
  <gl-icon name="merge-request" />
  <span>Update runner registration</span>
  <gl-badge>Draft</gl-badge>
</div>
```

</do>

<dont>

```vue
<div class="issue-row">…</div>
```

```scss
.issue-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 16px;
}
```

</dont>

The second example adds a selector to maintain and hard-codes three values the [spacing scale](/product-foundations/spacing#design-tokens) already provides. A reader has to open another file to find out what `.issue-row` does.

### Apply utilities in a stylesheet only when necessary

When you can't put a class on the element — generated content, third-party markup — or when a component's own stylesheet is the right home for a repeated combination, use `@apply` so the values still come from tokens.

```scss
.md h1 {
  @apply gl-heading-1;
}
```

Follow the [SCSS style guide](https://docs.gitlab.com/ee/development/fe_guide/style/scss.html#2-apply-utility-classes-in-component-classes-when-necessary) for when a component class is warranted. Keep `@apply` to utilities. Don't mix a long `@apply` list with hand-written declarations for the same properties, because the resolution order between them isn't obvious.

## Inherit design decisions instead of repeating them

A [semantic design token](/product-foundations/design-tokens#semantic-design-tokens) says what a value is _for_. A constant says what the value _is_. Styles built on semantic tokens keep working when the design system changes, because the decision lives in the token rather than in your class attribute.

<do>

```vue
<!-- live-example expanded color-mode="dark" title="Semantic tokens" -->
<div class="gl-bg-subtle gl-p-4 gl-text-subtle">Updated 2 hours ago</div>
```

</do>

<dont>

```vue
<!-- live-example expanded color-mode="dark" title="Constants" -->
<div class="gl-bg-neutral-10 gl-p-4 gl-text-gray-500">Updated 2 hours ago</div>
```

</dont>

Both examples are previewed in dark mode. The second is fixed in place: it stays light, it doesn't move when the neutral ramp is retuned, and its intent is invisible to the next person, because nothing records whether `neutral-10` was chosen as "a subtle surface" or "that specific gray".

Color scale utilities such as `gl-text-gray-500`, `gl-bg-white`, and `gl-border-blue-500` are deprecated. In SCSS, the `@gitlab/no-gl-deprecated-design-tokens` stylelint rule reports them. See [color](/product-foundations/color#code-reference) for the semantic alternatives.

Semantic naming also means matching intent, not appearance. Use `gl-text-danger` because the text reports a failure, not because you want red text. In another mode, or after a token change, `danger` may not be the red you had in mind.

### Don't use arbitrary values

The same rule applies to values that aren't colors. Tailwind accepts arbitrary values such as `gl-mt-[13px]`, and the `tailwindcss/no-arbitrary-value` ESLint rule rejects them.

<do>

```vue
<div class="gl-mt-3">…</div>
```

</do>

<dont>

```vue
<div class="gl-mt-[13px]">…</div>
```

</dont>

An arbitrary value opts out of the scale for one element. It won't move with the scale, nothing else on the page can match it, and `13px` isn't a [spacing](/product-foundations/spacing#design-tokens) value at all. If the scale has no value for your case, report the gap rather than working around it.

## Style the property that produces the effect

Utilities are quick to add, so it's common to add one that can't do anything in its context. The result isn't a broken layout — it's a class attribute that misdescribes the element and misleads whoever reads it next.

<dont>

```vue
<!-- live-example expanded title="Utilities with no effect" -->
<span class="gl-sr-only gl-font-bold">3 open issues</span>
<div class="gl-gap-3">
  <gl-badge>Draft</gl-badge>
  <gl-badge variant="warning">Blocked</gl-badge>
</div>
```

</dont>

`gl-sr-only` removes the element from the visual layout, so `gl-font-bold` styles something no one sees. `gl-gap-3` applies only to a flex or grid container, so a plain `<div>` ignores it and the spacing silently doesn't happen.

<do>

```vue
<!-- live-example expanded title="Utilities that apply" -->
<span class="gl-sr-only">3 open issues</span>
<div class="gl-flex gl-gap-3">
  <gl-badge>Draft</gl-badge>
  <gl-badge variant="warning">Blocked</gl-badge>
</div>
```

</do>

Before adding a utility, check that its property applies to the element in the state you're styling. Each foundation page lists the common cases under common pitfalls in its `Code reference` section.

## Declare each property once

Two utilities for the same property don't resolve in the order you wrote them. Tailwind emits utilities in a fixed order, and the one that appears later in the compiled stylesheet wins no matter where it sits in the class attribute.

<dont>

```vue
<!-- live-example expanded title="Conflicting margin utilities" -->
<div class="gl-border gl-border-dashed">
  <div class="gl-m-0 gl-m-4 gl-bg-strong gl-p-3">Margin</div>
</div>
```

</dont>

The dashed border marks the parent, so the space around the child is the margin that won: `12px`, not `0`. `gl-m-0` is emitted before `gl-m-4`, and swapping the two class names changes nothing — Prettier sorts them for you anyway. Nothing in the markup tells you which value applies, which is why conflicting utilities are worth removing even when the rendered result happens to be the one you wanted.

The same trap applies to shorthand and longhand (`gl-m-0` and `gl-mt-5`), to two variants of the same property (`gl-items-start gl-items-center`), and to display (`gl-flex gl-hidden`). Keep one declaration per property, and use the longhand you need.

Where the [Tailwind CSS ESLint plugin](https://github.com/francoismassart/eslint-plugin-tailwindcss) is configured with `tailwindcss/no-contradicting-classname`, it reports these. Don't rely on it: it can't see class names built at runtime, and it isn't enabled in every project.

## Keep specificity low

Every `!` and every descendant selector is a constraint on the next change. `!` in particular removes the ability to override a style from a more specific context later.

- Reach for a component prop before a class, and a class before a selector.
- Don't style a component's inner elements by their class names. `.gl-button .gl-icon { … }` depends on markup the component is free to change.
- Use `!gl-*` only to opt out of a style the design system applied for you, most often a margin a `gl-heading-*` class sets. The `!` goes before the prefix: `!gl-mb-0`, not `gl-!mb-0`.

```vue
<!-- live-example expanded title="Opting out of a heading margin" -->
<div class="gl-border gl-border-dashed">
  <h2 class="gl-heading-2 !gl-mb-0">Section title</h2>
</div>
```

Don't use `!` to win against a component's internal styles. That override survives only until the component's CSS changes, and it hides a missing component API. [Open an issue](https://gitlab.com/gitlab-org/gitlab-services/design.gitlab.com/-/work_items) instead.

## Let the parent own the space between its children

An element that carries its own outer margin can only be used in the arrangement that margin was chosen for. Moving spacing to the container makes the child reusable and the layout's rhythm visible in one place.

<do>

```vue
<!-- live-example expanded title="Space owned by the container" -->
<div class="gl-flex gl-flex-col gl-gap-3">
  <gl-alert :dismissible="false">Pipeline #1234 passed.</gl-alert>
  <gl-alert :dismissible="false" variant="warning">Runner is offline.</gl-alert>
</div>
```

</do>

<dont>

```vue
<!-- live-example expanded title="Space owned by each child" -->
<div class="gl-border gl-border-dashed">
  <gl-alert :dismissible="false" class="gl-mb-3">Pipeline #1234 passed.</gl-alert>
  <gl-alert :dismissible="false" class="gl-mb-3" variant="warning">Runner is offline.</gl-alert>
</div>
```

</dont>

The dashed border shows the trailing margin the second example leaves below the last item. It also repeats the value on every child, and needs a `!gl-mb-0` exception the moment one child is conditional. See [spacing](/product-foundations/spacing#prefer-gap-over-margins-between-siblings).

## Build up, not down

Styles apply from the smallest viewport up. Write the small-screen style as the base and add `min-width` variants for larger viewports: `sm:` from `576px`, `md:` from `768px`, `lg:` from `992px`, and `xl:` from `1200px`.

<do>

```vue
<!-- live-example expanded title="Min-width variant" -->
<div class="gl-grid gl-grid-cols-1 gl-gap-3 md:gl-grid-cols-2">
  <div class="gl-bg-strong gl-p-4">Pipelines</div>
  <div class="gl-bg-strong gl-p-4">Jobs</div>
</div>
```

</do>

<dont>

```vue
<!-- live-example expanded title="Max-width variant" -->
<div class="gl-grid gl-grid-cols-2 gl-gap-3 max-md:gl-grid-cols-1">
  <div class="gl-bg-strong gl-p-4">Pipelines</div>
  <div class="gl-bg-strong gl-p-4">Jobs</div>
</div>
```

</dont>

Mixing both directions makes the effective value at a given width hard to work out. The `@gitlab/tailwind-no-max-width-media-queries` ESLint rule reports `max-*` variants, and the `@gitlab/no-gl-media-breakpoint-down` stylelint rule reports `gl-media-breakpoint-down` in SCSS.

For content whose available width doesn't track the viewport, such as anything inside a panel, prefer a container query over a breakpoint. See [media and container queries](/product-foundations/layout#media-and-container-queries).

## Use variants for state and color mode

Use a variant rather than a second selector for interactive states. `hover:`, `focus:`, `active:`, `disabled:`, and `group-hover:` are all available.

```vue
<!-- live-example expanded title="Hover variant" -->
<ul class="gl-m-0 gl-list-none gl-p-0">
  <li class="gl-rounded-base gl-p-3 hover:gl-bg-subtle">Update runner registration</li>
  <li class="gl-rounded-base gl-p-3 hover:gl-bg-subtle">Resolve merge conflicts</li>
</ul>
```

A `dark:` variant is available, but needing it usually means a semantic token isn't being used. Read [dark mode overrides](/product-foundations/design-tokens-using#dark-mode-overrides) before adding one: only override a semantic token with a specific color token, never with another semantic token.

<do>

```vue
<div class="gl-bg-subtle dark:gl-bg-neutral-900">…</div>
```

</do>

<dont>

```vue
<div class="gl-bg-subtle dark:gl-bg-section">…</div>
```

</dont>

Overriding one semantic token with another means the element expresses two different intents depending on the mode, and it won't pick up a change to either token.

## Reach for a token when no utility exists

Every design token is available as a CSS custom property on `:root`, including [contextual tokens](/product-foundations/design-tokens#contextual-design-tokens) that aren't exposed as utilities:

```css
.custom-element {
  color: var(--gl-button-default-primary-foreground-color-default);
}
```

Read the tokens; don't redefine them. Assigning to a `--gl-*` custom property in your own stylesheet changes it for everything below that element, including components you didn't intend to touch.

If no token fits either, don't invent a value inline. Follow [bespoke solutions](/product-foundations/design-tokens-using#bespoke-dark-mode-solutions) to declare your own custom properties in one place, with an owner, so the decision is visible and can be migrated later.

## Write complete class names

Tailwind generates CSS by scanning source files for complete class names. A name assembled at runtime is never found, so the utility isn't in the bundle and the style silently doesn't apply.

<do>

```javascript
const variantClass = {
  info: 'gl-text-status-info',
  danger: 'gl-text-status-danger',
};
```

</do>

<dont>

```javascript
const variantClass = `gl-text-status-${variant}`;
```

</dont>

Map each state to a complete class name. The `@gitlab/tailwind-no-interpolation` and `@gitlab/vue-tailwind-no-interpolation` ESLint rules report interpolated utilities.
