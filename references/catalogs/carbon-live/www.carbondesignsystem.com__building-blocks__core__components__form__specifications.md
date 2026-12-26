---
title: "Form"
description: "A form is a group of related input controls that lets users provide data or configure options within a structured interface."
---

## Color

Refer to the [text input](/building-blocks/core/components/text-input/guidelines), [dropdown](/building-blocks/core/components/dropdown/guidelines), [checkbox](/building-blocks/core/components/checkbox/guidelines), [radio button](/building-blocks/core/components/radio-button/guidelines), [toggle](/building-blocks/core/components/toggle/guidelines), and [button](/building-blocks/core/components/button/guidelines) pages for specific typography details on each component.

![Example of form fields in the two colors](https://origin.carbondesignsystem.com/api/media/file/form-style-3.png)

Example of form color

## Typography

Form headings and labels should be set in sentence case with the first letter of the first word capitalized. Refer to the [text input](/building-blocks/core/components/text-input/guidelines), [dropdown](/building-blocks/core/components/dropdown/guidelines), [checkbox](/building-blocks/core/components/checkbox/guidelines), [radio button](/building-blocks/core/components/radio-button/guidelines), [toggle](/building-blocks/core/components/toggle/guidelines), and [button](/building-blocks/core/components/button/guidelines) pages for specific typography details on each component.

| Element | Font-size (px/rem) | Font-weight | Type token |
| --- | --- | --- | --- |
| Heading | 28 / 1.75 | Regular / 400 | `$heading-03` |
| Label | 12 / 0.75 | Regular / 400 | `$label-01` |
| Field text | 14 / 0.875 | Regular / 400 | `$body-compact-01` |
| Helper text | 12 / 0.75 | Regular / 400 | `$helper-text-01` |
| Error message | 12 / 0.75 | Regular / 400 | `$label-01` |

## Structure

Forms are made up of several different components. The order in which these elements are arranged is flexible and by default the vertical spacing between elements follow the guidelines below. The vertical spacing in a default form can be adjusted to be smaller than the default depending on the use case or layout.

Forms can be one column or two. The width of each column varies based on the content and layout of the design. On mobile, forms can only have one column.

### Recommended for default forms

| Element | Property | px / rem | Spacing token |
| --- | --- | --- | --- |
| Form items | margin-bottom | 32 / 2 | `$spacing-07` |
| Title area | margin-bottom | 40 / 2.5 | `$spacing-08` |
| Gutter between items | – | 32 / 2 | `$spacing-07` |
| Buttons | margin-top | 48 / 3 | `$spacing-09` |

![Structure and spacing measurements for a double column form ](https://origin.carbondesignsystem.com/api/media/file/form-style-1.png)

Structure and spacing measurements for a double column form | px / rem

### Recommended for fluid forms

| Element | Property | px / rem | Spacing token |
| --- | --- | --- | --- |
| Form items | margin-bottom | 0 px | – |
| Title area | margin-bottom | 40 / 2.5 | `$spacing-08` |
| Gutter between items | – | 1 px | – |
| Buttons | margin-top | 48 / 3 | `$spacing-09` |

![Structure and spacing measurements for a single column form](https://origin.carbondesignsystem.com/api/media/file/form-style-4.png)

Structure and spacing measurements for a double column fluid form | px / rem

## AI presence

The following are the unique styles applied to the component when the AI label is present. Unless specified, all other tokens in the component remain the same as the non-AI variant. The AI styling spec of individual components inside of the form can be found on their respective style tabs.

For more information on the AI style elements, see the [Carbon for AI](https://carbondesignsystem.com/guidelines/carbon-for-ai/) guidelines.

| Element | Property | Token / Size |
| --- | --- | --- |
| Form:background | background-color | `$layer` \* |
|  | box-shadow | `$ai-drop-shadow` |
|  | inner-shadow | `$ai-inner-shadow` |
| Linear gradient:background | start | `$ai-aura-start-sm` |
|  | stop | `$ai-aura-stop` |
| Linear gradient:border | top | `$ai-border-start` |
|  | bottom | `$ai-border-end` |
| AI label | size | large |

![Form AI presence](https://origin.carbondesignsystem.com/api/media/file/form-style-presence.png)

Structure and spacing measurements for an AI form.
