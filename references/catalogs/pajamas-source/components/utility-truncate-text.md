---
name: Truncate Text
description: The truncate text component lets you truncate a large text by number of lines.
---

## Examples

```vue
<!-- live-example title="Truncate text" -->
<gl-truncate-text :lines="2" show-more-text="Show more" show-less-text="Show less">
  <p>
    This release hardens the runner registration flow by removing the legacy
    token endpoint and enforcing the new authentication token format introduced
    in 17.0. Runners registered prior to 17.0 will continue to function without
    interruption, but administrators should plan to re-register all affected
    runners before 19.0 to avoid authentication failures. To re-register, revoke
    the existing runner token in Settings > CI/CD > Runners, generate a new
    registration token, and run gitlab-runner register with the updated
    credentials. Runners using the new format benefit from improved token
    rotation, shorter token lifetimes, and audit log support.
  </p>
</gl-truncate-text>
```

## Code reference

The `GlTruncateText` component lets you truncate a large text by number of lines.
The last line ends with an ellipsis if the text is truncated.
Truncation can be toggled by the **Show more** / **Show less** button.
The button will not be shown when no truncation is necessary.
There is a separate property to set the number of lines initially shown on small screens.
Use the `showMoreText` and `showLessText` properties to provide translated strings.

This component is most often wrapped around server-rendered Markdown, such as a release description
or an issue description. Use `toggleButtonProps` to size the **Show more** button to its
surroundings.

```vue
<!-- live-example title="Wrapping rendered Markdown" -->
<script>
export default {
  toggleButtonProps: { class: '!gl-text-sm' },
  data() {
    return {
      descriptionHtml: `
        <p>This release hardens the runner registration flow and drops the legacy token endpoint.</p>
        <p>Runners registered before 17.0 keep working, but re-register them before 19.0 to pick up
        the new authentication token format.</p>
        <p>Upgrading requires a database migration. Run it during a maintenance window on instances
        with more than 10,000 projects.</p>
      `,
    };
  },
};
</script>

<template>
  <gl-truncate-text
    :lines="2"
    :mobile-lines="4"
    :toggle-button-props="$options.toggleButtonProps"
    show-more-text="Show more"
    show-less-text="Show less"
  >
    <div v-safe-html="descriptionHtml"></div>
  </gl-truncate-text>
</template>
```

### Caveats

When the size of the window is large,
and the text is displayed on a number of lines greater than the value of the `lines` property,
but smaller than the value of the `mobileLines` property,
and the **Show more** button has been clicked to show the entire content of the text,
and the window is resized to a small size,
then instead of disappearing,
the **Show less** button will remain visible and will do nothing when clicked.

### GlTruncateText

<component-api component="GlTruncateText"></component-api>
