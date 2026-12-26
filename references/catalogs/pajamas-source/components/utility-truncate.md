---
name: Truncate
description: The truncate component lets you truncate long texts with ellipsis.
---

## Examples

```vue
<!-- live-example title="Truncate" resizable -->
<gl-truncate
  text="app/assets/javascripts/vue_shared/components/projects/settings/access_tokens/access_token_table_row_actions.vue"
/>
```

## Where to truncate: start, middle or end?

The `position` prop controls whether the ellipsis is at the `start`, `middle` or `end` of a long string when truncated. By default, the ellipsis position is at the `end`.

In general, truncate the least distinctive part of a string if the shape of the data is known in advance. If the distinctive text is at the beginning, truncate the end; if every item in a list begins the same way and the distinctive text is always at the end, truncate the beginning; and when in doubt use middle, because it keeps both ends.

For example, truncate file paths from the `middle`, so the top level directory and the filename at the end are most likely to show. Truncate from the `end` when the start of the string is what distinguishes it, such as a branch name.

```vue
<!-- live-example title="Truncating paths and refs" resizable -->
<div class="gl-flex gl-flex-col gl-gap-3">
  <gl-truncate
    position="middle"
    with-tooltip
    text="app/assets/javascripts/vue_shared/components/filtered_search_bar/tokens/user_token.vue"
  />
  <gl-truncate
    position="end"
    with-tooltip
    text="renovate/gitlab-org-gitlab-ui-monorepo-with-peer-dependency-updates"
  />
</div>
```

## Truncating after multiple lines

The `lines` prop sets how many lines the text can wrap onto before it's truncated with an ellipsis at the end. By default, text is truncated on a single line. Multiple lines are only supported when `position` is `end`.

Use multiple lines for short, descriptive text, such as a description, where showing more of the text helps users understand it. If users need a way to read the full text in place, use [truncate text](/components/utility-truncate-text) instead.

Make sure the text has a line height from the [type scale](/product-foundations/type-fundamentals), such as `gl-leading-16` with `gl-text-sm`. With a line height of `1`, the bottoms of letters are clipped, and the text is reported as truncated even when it fits.

```vue
<!-- live-example title="Truncating after two lines" resizable="0" -->
<gl-truncate
  :lines="2"
  with-tooltip
  text="Merge requests merged in the last 30 days across all projects in this group, excluding merge requests created by bots"
/>
```

## Code reference

### GlTruncate

<component-api component="GlTruncate"></component-api>
