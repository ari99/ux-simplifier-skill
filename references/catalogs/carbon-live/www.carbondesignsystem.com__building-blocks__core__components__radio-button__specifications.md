---
title: "Radio button"
description: "Use radio buttons when you have a group of mutually exclusive choices and only one selection from the group is allowed."
---

## Color

| Element | Property | Color token |
| --- | --- | --- |
| Group label | text color | `$text-secondary` |
| Radio button label | text color | `$text-primary` |
| Radio button (unselected) | border | `$icon-primary` |
|  | background-color | Transparent |
| Radio button (selected) | border | `$icon-primary` |
|  | dot | `$icon-primary` |
| Helper text | text color | `$text-secondary` |

![Radio button states](https://origin.carbondesignsystem.com/api/media/file/radio-button-style-1.png)

Radio button states: unselected (top) and selected (bottom)

### Interactive colors

| State | Element | Property | Color token |
| --- | --- | --- | --- |
| Focus | Radio button | border | `$focus` |
| Disabled | Label | text color | `$text-disabled` |
|  | Radio button | border | `$icon-disabled` |
|  |  | inner fill | `$icon-disabled` |
| Read-only | Label | text color | `$text-primary` |
|  | Radio button | border | `$icon-disabled` |
|  |  | inner fill | `$icon-primary` |
| Error | Label | text color | `$text-primary` |
|  | Radio button | border | `$support-error` |
|  | Error message | text color | `$text-error` |
|  | Error icon | svg | `$support-error` |
| Warning | Label | text color | `$text-primary` |
|  | Radio button | border | `$icon-primary` |
|  | Warning message | text color | `$text-primary` |
|  | Warning icon | svg | `$support-warning` |
|  |  | inner fill | `$black` |

![Examples of interactive radio button states: focus, disabled, read-only, error, and warning](https://origin.carbondesignsystem.com/api/media/file/radio-button-style-2.png)

Selected and unselected radio buttons across focus, disabled, read-only, error, and warning states.

## Typography

Radio button labels should be set in sentence case, with only the first word in a phrase and any proper nouns capitalized.

| Element | Font-size (px/rem) | Font-weight | Type token |
| --- | --- | --- | --- |
| Group label | 12 / 0.75 | Regular / 400 | `$label-01` |
| Radio button label | 14 / 0.875 | Regular / 400 | `$body-compact-01` |
| Helper text | 12 / 0.75 | Regular / 400 | `$helper-text-01` |
| Error message | 12 / 0.75 | Regular / 400 | `$label-01` |
| Warning message | 12 / 0.75 | Regular / 400 | `$label-01` |

## Structure

| Element | Property | px / rem | Spacing token |
| --- | --- | --- | --- |
| Radio button icon | height, width | 20 / 1.25 | – |
|  | margin-right | 8 / 0.5 | `$spacing-03` |
| Dot | height, width | 8 / 0.5 | – |
|  | margin-right | 8 / 0.5 | `$spacing-03` |
| Group label | margin-bottom | 8 / 0.5 | `$spacing-03` |
| Horizontal group item | margin-left | 8 / 0.5 | `$spacing-03` |
| Vertical group item | margin-bottom | 8 / 0.5 | `$spacing-03` |

![Structure and spacing measurements for radio button | px / rem](https://origin.carbondesignsystem.com/api/media/file/radio-button-style-3.png)

Structure and spacing measurements for radio button | px | rem

![Structure and spacing measurements for radio button (with group) | px / rem](https://origin.carbondesignsystem.com/api/media/file/radio-button-style-4.png)

Structure and spacing measurements for radio button | px | rem

## AI presence

The only style modification an AI variant of the radio button has is the addition of the AI label. All other tokens in the component remain the same as the non-AI variants.

For more information on the AI style elements, see the [Carbon for AI](/building-blocks/foundations/carbon-for-ai) guidelines.

| Element | Property | Token / Size |
| --- | --- | --- |
| AI label | size | mini |

![Structure and spacing measurements for radio button with AI presence](https://origin.carbondesignsystem.com/api/media/file/radio-button-style-5.png)

Structure and spacing measurements for radio button with AI presence
