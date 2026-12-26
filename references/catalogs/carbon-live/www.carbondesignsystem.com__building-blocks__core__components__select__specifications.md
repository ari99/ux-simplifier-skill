---
title: "Select"
description: "Select allows users to choose a single option from a list of values, helping ensure accurate input and consistent data selection."
---

## Color

| Element | Property | Color token |
| --- | --- | --- |
| Field | background | `$field` \* |
|  | border-bottom | `$border-strong` \* |
| Inline select | background | transparent |
| Label | text color | `$text-secondary` |
| Field text | text color | `$text-primary` |
| Helper text | text color | `$text-helper` |
| Icon | fill | `$icon-primary` |

### Default

![Enabled state of default select](https://origin.carbondesignsystem.com/api/media/file/select-style-enabled-default.png)

### Fluid

![Enabled state of fluid select](https://origin.carbondesignsystem.com/api/media/file/select-style-enabled-fluid.png)

### Interactive states

| State | Element | Property | Color token |
| --- | --- | --- | --- |
| Hover | Field | background-color | `$field-hover` \* |
| Focus | Field | border | `$focus` |
| Invalid | Field | border | `$support-error` |
|  | Error message | text-color | `$text-error` |
|  | Error icon | fill | `$support-error` |
| Warning | Warning message | text-color | `$text-primary` |
|  | Warning icon | fill | `$support-warning` |
| Disabled | Field | background-color | `$field` \* |
|  |  | border-bottom (default) | transparent |
|  |  | border-bottom (fluid) | `$border-subtle` \* |
|  | Label | text-color | `$text-disabled` |
|  | Input text | text-color | `$text-disabled` |
|  | Chevron icon | fill | `$icon-disabled` |
| Read-only | Field | background-color (default) | transparent |
|  |  | background-color (fluid) | `$field` \* |
|  |  | border-bottom | `$border-subtle` \* |
|  | Label | text-color | `$text-secondary` |
|  | Input text | text-color (default) | `$text-primary` |
|  |  | text-color (fluid) | `$text-secondary` |
|  | Chevron icon | fill | `$icon-disable` |

### Default

![Interactive states of default select](https://origin.carbondesignsystem.com/api/media/file/select-style-interactive-states-default.png)

### Fluid

![Interactive states of fluid select](https://origin.carbondesignsystem.com/api/media/file/select-style-interactive-states-fluid.png)

## Typography

Select text should be set in sentence case, with only the first word in a phrase and any proper nouns capitalized. Select text should be three words or less.

| Element | Font-size (px/rem) | Font-weight | Type token |
| --- | --- | --- | --- |
| Label | 12 / 0.75 | Regular / 400 | `$label-01` |
| Field text | 14 / 0.875 | Regular / 400 | `$body-compact-01` |
| Helper text | 12 / 0.75 | Regular / 400 | `$helper-text` |
| Warning message | 12 / 0.75 | Regular / 400 | `$label-01` |
| Error message | 12 / 0.75 | Regular / 400 | `$label-01` |

## Structure

### Default select

| Element | Property | px / rem | Spacing token |
| --- | --- | --- | --- |
| Label | margin-bottom | 8 / 0.5 | `$spacing-03` |
| Input text | padding-left | 16 / 1 | `$spacing-05` |
| Helper text | margin-top | 4 / 0.25 | `$spacing-02` |
| Field | padding-left | 16 / 1 | `$spacing-05` |
|  | padding-right | 48 / 3 | `$spacing-09` |
|  | border-bottom | 1px | – |
| Chevron icon | padding-left, padding-right | 16 / 1 | `$spacing-05` |
| State icon | padding-left, padding-right | 16 / 1 | `$spacing-05` |

![Structure and spacing measurements for default select](https://origin.carbondesignsystem.com/api/media/file/select-style-structure-default.png)

Structure and spacing measurements for default select | px / rem

### Default inline select

| Element | Property | px / rem | Spacing token |
| --- | --- | --- | --- |
| Input text | padding-left | 16 / 1 | `$spacing-05` |
|  | padding-right | 8 / 0.5 | `$spacing-03` |
| Chevron icon | padding-right | 16 / 1 | `$spacing-05` |
|  | padding-left | 8 / 0.5 | `$spacing-03` |

![Structure and spacing measurements for default inline select | px / rem](https://origin.carbondesignsystem.com/api/media/file/select-style-structure-inline.png)

### Fluid select

| Element | Property | px / rem | Spacing token |
| --- | --- | --- | --- |
| Label | margin-bottom | 4 / .25 | `$spacing-02` |
| Input text | padding-left | 16 / 1 | `$spacing-05` |
| Helper text | margin-top | 4 / .25 | `$spacing-02` |
| Field | padding-left | 16 / 1 | `$spacing-05` |
|  | padding-right | 48 / 3 | `$spacing-09` |
|  | border-bottom | 1px | – |
| Chevron icon | padding-left, padding-right | 16 / 1 | `$spacing-05` |
| State icon | padding-left, padding-right | 16 / 1 | `$spacing-05` |

![Structure and spacing measurements for fluid select](https://origin.carbondesignsystem.com/api/media/file/select-style-structure-fluid.png)

Structure and spacing measurements for fluid select | px / rem

## Size

### Default select

| Element | Size | Height (px / rem) |
| --- | --- | --- |
| Field | Extra small (xs) | 24 / 1.5 |
|  | Small (sm) | 32 / 2 |
|  | Medium (md) | 40 / 2.5 |
|  | Large (lg) | 48 / 3 |

![Sizes for default select](https://origin.carbondesignsystem.com/api/media/file/select-style-size-default-1.png)

Sizes for default select: extra small, small, medium, and large | px / rem

![Sizes for inline select](https://origin.carbondesignsystem.com/api/media/file/select-style-size-inline-1.png)

Sizes for default inline select: extra small, small, medium, large | px / rem

### Fluid select

| Element | Size | Height (px / rem) |
| --- | --- | --- |
| Field | Default | 64 / 4 |

![Sizes for inline select](https://origin.carbondesignsystem.com/api/media/file/select-style-size-fluid.png)

Size for fluid select | px / rem

## AI presence

The following are the unique styles applied to the components when the AI label is present. Unless specified, all other tokens in the components remain the same as the non-AI variants.

For more information on the AI style elements, see the [Carbon for AI](/building-blocks/foundations/carbon-for-ai) guidelines.

| Element | Property | Token / Size |
| --- | --- | --- |
| Linear-gradient | start | `$ai-aura-start-sm` |
|  | stop | `$ai-aura-stop` |
| Field | border-bottom | `$ai-border-strong` |
|  | background color | `$field` \* |
| AI label | size | mini |

### Default

![Structure and spacing measurements for default select with AI](https://origin.carbondesignsystem.com/api/media/file/select-AI-default-style.png)

### Fluid

![Structure and spacing measurements for fluid select with AI](https://origin.carbondesignsystem.com/api/media/file/select-AI-fluid-style.png)
