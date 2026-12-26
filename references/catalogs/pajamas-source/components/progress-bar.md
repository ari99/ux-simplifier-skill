---
name: Progress bar
description: A progress bar indicates a percentage of completion.
related:
  - spinner
  - skeleton-loader
---

## Examples

```vue
<!-- live-example title="Progress bar" resizable -->
<gl-progress-bar :value="30" aria-label="Storage used" />
```

[View in Pajamas UI Kit →](https://www.figma.com/file/qEddyqCrI7kPSBjGmwkZzQ/%F0%9F%93%99-Component-library?type=design&node-id=425-132&mode=design)

## Structure

<figure-img alt="Numbered diagram of progress bar structure" label="Progress bar structure" src="/img/progress-bar-structure.svg"></figure-img>

1. **Progress indicator**: Solid shape indicating the current percent of completion.
1. **Track**: Background indicating the available space the progress indicator can fill.

## Guidelines

### When to use

- To represent percentage of completion or progress of an activity, process, or task.

### When not to use

- To indicate that content is loading, use a [skeleton loader](/components/skeleton-loader) or [spinner](/components/spinner) instead.
- To segment tasks that are related and linear, use a [Multi step form template](/components/form-multi-step) instead.

### Behavior

The progress indicator is a static representation of progress at a given point of time and doesn't animate.

### Content

- The progress bar component should be supported by visible text indicating what the bar is for, and the units of progress represented. See [Reference](#reference) for additional considerations.
- The `aria-label` or `aria-labelledby` content should also clarify the purpose of the progress bar.

A progress bar has no visible label of its own, so give it an `aria-label` describing what is
progressing, and pair it with visible text stating the same thing. The `default` variant, which
uses a neutral color, suits most progress bars. Use a semantic `variant` when the value carries
meaning, such as a quota approaching its limit.

```vue
<!-- live-example title="With labels and variants" resizable -->
<div class="gl-flex gl-flex-col gl-gap-5">
  <div>
    <div class="gl-mb-3 gl-flex gl-items-center gl-justify-between gl-text-sm">
      <span>Recent objects</span>
      <span class="gl-text-subtle">1.2 GiB of 4 GiB (30%)</span>
    </div>
    <gl-progress-bar aria-label="Recent objects storage used" :value="30" variant="success" />
  </div>

  <div>
    <div class="gl-mb-3 gl-flex gl-items-center gl-justify-between gl-text-sm">
      <span>Stale objects</span>
      <span class="gl-text-subtle">3.4 GiB of 4 GiB (85%)</span>
    </div>
    <gl-progress-bar aria-label="Stale objects storage used" :value="85" variant="warning" />
  </div>
</div>
```

### Accessibility

- Progress bars aren't focusable elements, but they can be accessed with a screen reader's read/browse mode.
- Use the HTML `<progress>` element in conjunction with either `aria-label` or `aria-labelledby`.
- The WAI-ARIA [`progressbar`](https://www.w3.org/TR/wai-aria-1.1/#progressbar) role can also be used.

## Reference

Although browser support is good for `<progress>`, screen readers handle them inconsistently. You may want to consider hiding it from screen readers and relying on visible text instead. For more details, read Scott O'Hara's post, [Styles Progress Bar](https://scottaohara.github.io/a11y_styled_form_controls/src/progress-bar/).

## Code reference

### GlProgressBar

#### Value

The `value` prop can be a Number or String. If not given, it will default to `0`.

#### Variants

The following variants are available:

1. 'default' (neutral, used when no `variant` is set)
2. 'info'
3. 'success'
4. 'warning'
5. 'danger'

The 'primary' variant is deprecated. It renders the same as 'info', so use 'info' instead.

#### Maximum

A custom maximum can be set with the `max` prop. If not given, it will default to `100`.

#### Width and Height

`GlProgressBar` always expands to the maximum width of its parent container.

Prefer the default height (`1rem`). When the layout calls for a different height, pass any valid
CSS value to the `height` prop as a String, for example `'0.5rem'`. Common values:

- `0.25rem` in dense or compact layouts where space is limited, such as a table row or a narrow sidebar widget.
- `0.5rem` for most progress indicators in standard page content.
- `1rem` when the progress bar is the primary focal point of the view, such as an onboarding flow or a dedicated progress page.

<component-api component="GlProgressBar"></component-api>

### Pajamas::ProgressComponent

<lookbook-viewer component="progress"></lookbook-viewer>
