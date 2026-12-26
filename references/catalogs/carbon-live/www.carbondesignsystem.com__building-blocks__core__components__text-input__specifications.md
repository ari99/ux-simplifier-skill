---
title: "Text input"
description: "Text inputs enable users to enter free-form text for short and long-form entries, supporting a wide range of data input needs."
---

## Color

### Text input color

| Element | Property | Color token |
| --- | --- | --- |
| Label | text-color | `$text-secondary` |
| Field text | text-color | `$text-primary` |
| Placeholder text | text-color | `$text-placeholder` |
| Helper text | text-color | `$text-helper` |
| Field | background-color | `$field` \* |
|  | border-bottom | `$border-strong` \* |

### Default

![test input color fixed](https://origin.carbondesignsystem.com/api/media/file/text-input-style-color-fixed.png)

### Fluid

![text input color fluid](https://origin.carbondesignsystem.com/api/media/file/text-input-style-color-fluid.png)

#### Interactive state color

| State | Element | Property | Color token |
| --- | --- | --- | --- |
| Focus | Field | border | `$focus` |
| Invalid | Field | border | `$support-error` |
|  | Error message | text-color | `$text-error` |
|  | Error icon | svg | `$support-error` |
| Warning | Warning message | text-color | `$text-primary` |
|  | Warning icon | svg | `$support-warning` |
| Disabled | Field | background | `$field` \* |
|  | Field (default) | border-bottom | transparent |
|  | Field (fluid) | border-bottom | `$border-subtle` \* |
|  | Field text | text-color | `$text-disabled` |
| Read-only | Field (default) | background | transparent |
|  | Field (fluid) | background | `$field` \* |
|  | Field text (default) | text-color | `$text-primary` |
|  | Field text (fluid) | text-color | `$text-secondary` |
|  | Field | border-bottom | `$border-subtle` \* |

### Default

![Examples of text input states in the default style](https://origin.carbondesignsystem.com/api/media/file/text-input-style-states-fixed.png)

### Fluid

![Examples of text input states in the fluid style](https://origin.carbondesignsystem.com/api/media/file/text-input-style-states-fluid.png)

### Password input color

| Element | Property | Color token |
| --- | --- | --- |
| Label | text-color | `$text-secondary` |
| Field text | text-color | `$text-primary` |
| Placeholder text | text-color | `$text-placeholder` |
| Helper text | text-color | `$text-helper` |
| Field | background-color | `$field` \* |
|  | border-bottom | `$border-strong` \* |
| View icon | svg | `$icon-primary` |

### Default

![Example of an enabled password input in the default style](https://origin.carbondesignsystem.com/api/media/file/text-input-password-style-color-fixed-1.png)

### Fluid

![Example of an enabled password input in the fluid style](https://origin.carbondesignsystem.com/api/media/file/text-input-password-style-color-fluid-1.png)

#### Interactive state color

| State | Element | Property | Color token |
| --- | --- | --- | --- |
| Hover | View icon | svg | `$icon-primary` |
| Focus | Field | border | `$focus` |
| Invalid | Field | border | `$support-error` |
|  | Error message | text-color | `$text-error` |
|  | Error icon | svg | `$support-error` |
| Warning | Warning message | text-color | `$text-primary` |
|  | Warning icon | svg | `$support-warning` |
| Disabled | Field | background | `$field` \* |
|  | Field (default) | border-bottom | transparent |
|  | Field (fluid) | border-bottom | `$border-subtle` \* |
|  | Field text | text-color | `$text-disabled` |
| Read-only | Field (default) | background | transparent |
|  | Field (fluid) | background | `$field` \* |
|  | Field text (default) | text-color | `$text-primary` |
|  | Field text (fluid) | text-color | `$text-secondary` |
|  | Field | border-bottom | `$border-subtle` \* |
|  | View icon | svg | `$icon-primary` |

### Default

![Examples of password input states in the default style](https://origin.carbondesignsystem.com/api/media/file/text-input-password-style-states-fixed.png)

### Fluid

![Examples of text input states in the fluid style](https://origin.carbondesignsystem.com/api/media/file/text-input-password-style-states-fluid.png)

### Text area color

| Element | Property | Color token |
| --- | --- | --- |
| Label | text-color | `$text-secondary` |
| Field text | text-color | `$text-primary` |
| Placeholder text | text-color | `$text-placeholder` |
| Helper text | text-color | `$text-helper` |
| Field | background-color | `$field` \* |
|  | border-bottom | `$border-strong` \* |

### Default

![Example of an enabled text area in the default style](https://origin.carbondesignsystem.com/api/media/file/text-area-style-color-fixed-1.png)

### Fluid

![Example of an enabled text area in the fluid style](https://origin.carbondesignsystem.com/api/media/file/text-area-style-color-fluid-1.png)

#### Interactive state color

| State | Element | Property | Color token |
| --- | --- | --- | --- |
| Focus | Field | border | `$focus` |
| Invalid | Field | border | `$support-error` |
|  | Error message | text-color | `$text-error` |
|  | Error icon | svg | `$support-error` |
| Warning | Warning message | text-color | `$text-primary` |
|  | Warning icon | svg | `$support-warning` |
| Disabled | Field | background | `$field` \* |
|  | Field (default) | border-bottom | transparent |
|  | Field (fluid) | border-bottom | `$border-subtle` \* |
|  | Field text | text-color | `$text-disabled` |
| Read-only | Field (default) | background | transparent |
|  | Field (fluid) | background | `$field` \* |
|  | Field text (default) | text-color | `$text-primary` |
|  | Field text (fluid) | text-color | `$text-secondary` |
|  | Field | border-bottom | `$border-subtle` \* |

### Default

![Examples of text area states in the default style](https://origin.carbondesignsystem.com/api/media/file/text-area-style-states-fixed-1.png)

### Fluid

![Examples of text area states in the fluid style](https://origin.carbondesignsystem.com/api/media/file/text-area-style-states-fluid-1.png)

## Typography

Text input labels and field text should be set in sentence case, with only the first word in a phrase and any proper nouns capitalized. Text input labels should be three words or less.

| Element | Font-size (px/rem) | Font-weight | Type token |
| --- | --- | --- | --- |
| Label | 12 / 0.75 | Regular / 400 | `$label-01` |
| Field text | 14 / 0.875 | Regular / 400 | `$body-compact-01` |
| Helper text | 12 / 0.75 | Regular / 400 | `$helper-text-01` |
| Invalid and warning message | 12 / 0.75 | Regular / 400 | `$label-01` |

## Structure

### Default text input structure

| Element | Property | px / rem | Spacing token |
| --- | --- | --- | --- |
| Label | margin-bottom | 8 / 0.5 | `$spacing-03` |
| Helper text | margin-top | 4 / 0.25 | `$spacing-02` |
| Field text | padding-left, padding-right | 16 / 1 | `$spacing-05` |
| Field | border-bottom | 1px | – |
| Focus | border | 2px | – |
| Invalid | border | 2px | – |

![Structure and spacing measurements for default text input](https://origin.carbondesignsystem.com/api/media/file/text-input-style-structure-fixed.png)

Structure and spacing measurements for default text input | px / rem

### Fluid text input structure

| Element | Property | px / rem | Spacing token |
| --- | --- | --- | --- |
| Label | padding-bottom | 4 / 0.25 | `$spacing-02` |
| Field | height | 64 / 4 | `$spacing-10` |
|  | padding-left, padding-right | 16 / 1 | `$spacing-05` |
|  | padding-top, padding-bottom | 13 / 0.8125 | – |
|  | border-bottom | 1px | – |
| Focus | border | 2px | – |
| Invalid | border | 2px | – |

![Structure and spacing measurements for fluid text input](https://origin.carbondesignsystem.com/api/media/file/text-input-style-structure-fluid.png)

Structure and spacing measurements for fluid text input | px / rem

### Default password input structure

| Element | Property | px / rem | Spacing token |
| --- | --- | --- | --- |
| Label | margin-bottom | 8 / 0.5 | `$spacing-03` |
| Helper text | margin-top | 4 / 0.25 | `$spacing-02` |
| Field text | padding-left, padding-right | 16 / 1 | `$spacing-05` |
| Field | border-bottom | 1px | – |
| Focus | border | 2px | – |
| Invalid | border | 2px | – |
| View icon | padding-left, padding-right | 16 / 1 | `$spacing-05` |
| State icon | padding-left | 16 / 1 | `$spacing-05` |
|  | padding-right | 8 / 0.5 | `$spacing-03` |

![Structure and spacing measurements for default password input](https://origin.carbondesignsystem.com/api/media/file/text-input-password-style-structure-fixed.png)

Structure and spacing measurements for default password input | px / rem

### Fluid password input structure

| Element | Property | px / rem | Spacing token |
| --- | --- | --- | --- |
| Label | margin-bottom | 8 / 0.5 | `$spacing-03` |
| Helper text | margin-top | 4 / 0.25 | `$spacing-02` |
| Field text | padding-left, padding-right | 16 / 1 | `$spacing-05` |
| Field | border-bottom | 1px | – |
| Focus | border | 2px | – |
| Invalid | border | 2px | – |
| View icon | padding-left, padding-right | 16 / 1 | `$spacing-05` |
| State icon | padding-left, padding-right | 16 / 1 | `$spacing-05` |

![Structure and spacing measurements for fluid password input](https://origin.carbondesignsystem.com/api/media/file/text-input-password-style-structure-fluid.png)

Structure and spacing measurements for fluid password input | px / rem

### Default text area structure

| Element | Property | px / rem | Spacing token |
| --- | --- | --- | --- |
| Label | margin-bottom | 8 / 0.5 | `$spacing-03` |
| Field | height | varies | – |
|  | padding-left, padding-right | 16 / 1 | `$spacing-05` |
|  | padding-top, padding-bottom | 11 / 0.6875 | – |
|  | border-bottom | 1px | – |
| Focus | border | 2px | – |
| Helper text | margin-top | 4 / 0.25 | `$spacing-02` |

![Structure and spacing measurements for default text area](https://origin.carbondesignsystem.com/api/media/file/text-area-style-structure-fixed.png)

Structure and spacing measurements for default text area | px / rem

### Fluid text area structure

| Element | Property | px / rem | Spacing token |
| --- | --- | --- | --- |
| Label | margin-bottom | 4 / 0.25 | `$spacing-02` |
| Field | height | varies | – |
|  | padding-left, padding-right | 16 / 1 | `$spacing-05` |
|  | padding-top, padding-bottom | 11 / 0.6875 | – |
|  | border-bottom | 1px | – |
| Focus | border | 2px | – |

![Structure and spacing measurements for fluid text area](https://origin.carbondesignsystem.com/api/media/file/text-area-style-structure-fluid.png)

Structure and spacing measurements for fluid text area | px / rem

## Size

These sizes apply only to the default style of text and password input.

| Element | Size | Height (px / rem) |
| --- | --- | --- |
| Text input | Extra small (xs) | 24 / 1.5 |
|  | Small (sm) | 32 / 2 |
|  | Medium (md) | 40 / 2.5 |
|  | Large (lg) | 48 / 3 |

![text input style size](https://origin.carbondesignsystem.com/api/media/file/text-input-style-size-1.png)

Default text input sizes | px / rem

![Sizes for password input](https://origin.carbondesignsystem.com/api/media/file/password-input-style-size-1.png)

Default password text input sizes | px / rem

## AI presence

The following are the unique styles applied to the component when the AI label is present. Unless specified, all other tokens in the component remain the same as the non-AI variant. For more information on the AI style elements, see the [Carbon for AI](https://carbondesignsystem.com/guidelines/carbon-for-ai/) guidelines.

| Element | Property | Token / Size |
| --- | --- | --- |
| Linear gradient | start | `$ai-aura-start-sm` |
|  | stop | `$ai-aura-stop` |
| Field | border-bottom | `$ai-border-strong` |
|  | background color | `$field`\* |
| AI label | size | mini |

### Default

![Default text input and text area AI example](https://origin.carbondesignsystem.com/api/media/file/text-input-text-area-ai-presence-ai-revert-default.png)

### Fluid

![Fluid text input and text area AI example](https://origin.carbondesignsystem.com/api/media/file/text-input-text-area-ai-presence-ai-revert-fluid.png)
