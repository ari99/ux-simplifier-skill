---
title: "Tag"
description: "Tags help label, categorize, and organize items using descriptive keywords, making content easier to find, filter, and manage."
---

## Color

Read-only, dismissible, and operational variants of tag use [component tokens](https://preview.carbondesignsystem.com/building-blocks/foundations/color/tokens#component-tokens) with values from the IBM Design Language [color palette](https://preview.carbondesignsystem.com/building-blocks/foundations/color/overview). Light themes use step 70 for text and icons, step 40 for borders, and step 20 for backgrounds. Dark themes use step 20 for text and icons, step 50 for borders, and step 70 for backgrounds. The only exception where [core tokens](https://preview.carbondesignsystem.com/building-blocks/foundations/color/tokens#core-tokens) are used are in high contrast and outline styles.

The selectable tag variant only uses core tokens and does not use component tokens.

| Variant | Color | Element | Property | Color token |
| --- | --- | --- | --- | --- |
| Read-only tag | All colors | Text | text-color | See all component [color tokens](https://carbondesignsystem.com/elements/color/tokens) |
|  |  | Icon | icon-color | See all component [color tokens](https://carbondesignsystem.com/elements/color/tokens) |
|  |  | Background | background-color | See all component [color tokens](https://carbondesignsystem.com/elements/color/tokens) |
|  | High contrast | Text | text-color | `$text-inverse` |
|  |  | Icon | icon-color | `$icon-color` |
|  |  | Border | border | `$border-inverse` |
|  |  | Background | background-color | `$background-inverse` |
|  | Outline | Text | text-color | `$text-primary` |
|  |  | Icon | icon-color | `$icon-primary` |
|  |  | Border | border | `$border-inverse` |
|  |  | Background | background-color | `$background` |
| Dismissible tag | All colors | Text | text-color | See all component [color tokens](https://carbondesignsystem.com/elements/color/tokens) |
|  |  | Icon | icon-color | See all component [color tokens](https://carbondesignsystem.com/elements/color/tokens) |
|  |  | Background | background-color | See all component [color tokens](https://carbondesignsystem.com/elements/color/tokens) |
|  | High contrast | Text | text-color | `$text-inverse` |
|  |  | Icon | icon-color | `$icon-color` |
|  |  | Border | border | `$border-inverse` |
|  |  | Background | background-color | `$background-inverse` |
|  | Outline | Text | text-color | `$text-primary` |
|  |  | Icon | icon-color | `$icon-primary` |
|  |  | Border | border | `$border-inverse` |
|  |  | Background | background-color | `$background` |
| Operational tag | All colors | Text | text-color | See all component [color tokens](https://carbondesignsystem.com/elements/color/tokens) |
|  |  | Icon | icon-color | See all component [color tokens](https://carbondesignsystem.com/elements/color/tokens) |
|  |  | Border | border | See all component [color tokens](https://carbondesignsystem.com/elements/color/tokens) |
|  |  | Background | background-color | See all component [color tokens](https://carbondesignsystem.com/elements/color/tokens) |
| Selectable tag |  | Text | text-color | `$text-primary` |
|  |  | Icon | icon-color | `$icon-primary` |
|  |  | Border | border | `$border-inverse` |
|  |  | Background | background-color | `$layer` \* |

![Read-only tag colors](https://origin.carbondesignsystem.com/api/media/file/tag-style-color-read-only.png)

Read-only tag colors

![Dismissible tag colors](https://origin.carbondesignsystem.com/api/media/file/tag-style-color-dismissible.png)

Dismissible tag colors

![Operational tag colors](https://origin.carbondesignsystem.com/api/media/file/tag-style-color-operational.png)

Operational tag colors

![Selectable tag color](https://origin.carbondesignsystem.com/api/media/file/tag-style-color-selectable.png)

Selectable tag color

### Interactive state color

Read-only tag variants do not have interactive state colors because they do not have interactive functionality.

Dismissible and operational tag variants use component tokens for hover states. They use core tokens for focus and disabled states.

The selectable tag variant only uses core tokens and does not use component tokens.

| Variant | Color | State | Element | Property | Color token |
| --- | --- | --- | --- | --- | --- |
| Dismissible tag | All colors | Hover | Background | background-color | See all component [color tokens](https://carbondesignsystem.com/elements/color/tokens) |
|  |  | Focus | Border | border | `$focus` |
|  |  | Disabled | Text | text-color | `$text-disabled` |
|  |  |  | Background | background-color | `$layer` \* |
|  | High contrast | Hover | Background | background-color | `$background-hover` |
|  |  | Focus | Border | border | `$focus` |
|  |  | Disabled | Text | text-color | `$text-disabled` |
|  |  |  | Background | background-color | `$layer` \* |
|  | Outline | Hover | Background | background-color | `$background-hover` |
|  |  | Focus | Border | border | `$focus` |
|  |  | Disabled | Text | text-color | `$text-disabled` |
|  |  |  | Border | border | `$border-disabled` |
|  |  |  | Background | background-color | `$background-disabled` |
| Operational tag | All colors | Hover | Background | background-color | See all component [color tokens](https://carbondesignsystem.com/elements/color/tokens) |
|  |  | Focus | Border | border | `$focus` |
|  |  | Disabled | Text | text-color | `$text-disabled` |
|  |  |  | Border | border | `$border-disabled` |
|  |  |  | Background | background-color | `$layer` \* |
| Selectable tag |  | Hover | Background | background-color | `$layer-hover` \* |
|  |  | Focus | Border | border | `$focus` |
|  |  | Selected | Text | text-color | `$text-inverse` |
|  |  |  | Background | background-color | `$background-inverse` |
|  |  | Disabled | Text | text-color | `$text-disabled` |
|  |  |  | Border | border | `$border-disabled` |
|  |  |  | Background | background-color | `$layer` \* |

![Dismissible tag interactive colors](https://origin.carbondesignsystem.com/api/media/file/tag-style-interactive-color-dismissible.png)

Dismissible tag interactive colors

![Operational tag interactive colors](https://origin.carbondesignsystem.com/api/media/file/tag-style-interactive-color-operational.png)

Operational tag interactive colors

![Selectable tag interactive colors](https://origin.carbondesignsystem.com/api/media/file/tag-style-interactive-color-selectable.png)

Selectable tag interactive colors

## Typography

Tag titles should be concise and describe the tag in a few words or be under 20 characters when possible. Only include long title content in tags when necessary, for instance, for user-defined names or system-generated strings of text.

| Element | Font size (px/rem) | Font weight | Type token |
| --- | --- | --- | --- |
| Title | 12 / 0.75 | Regular / 400 | `$label-01` |

## Structure

There are three fixed heights of tags—large (32px), medium (24px), and small (18px). However, the width of tags can vary based on the length of the title.

| Element | Property | px / rem | Spacing token |
| --- | --- | --- | --- |
| Tag container (lg) | height | 32 / 2 | – |
|  | radius | 16px | – |
|  | padding-left, padding-right | 12 / 0.75 | `$spacing-04` |
| Tag icon (lg) | padding-left (decorative) | 8 / 0.5 | `$spacing-03` |
|  | padding-right (decorative) | 4 / 0.25 | `$spacing-02` |
|  | padding-left (dismissible) | 12 / 0.75 | `$spacing-04` |
|  | padding-right (dismissible) | 8 / 0.5 | `$spacing-03` |
|  | icon | 16px | – |
| Tag container (md) | height | 24 / 1.5 | – |
|  | radius | 16px | – |
|  | padding-left, padding-right | 8 / 0.5 | `$spacing-03` |
| Tag icon (md) | padding-left, padding-right (decorative) | 4 / 0.25 | `$spacing-02` |
|  | padding-left (dismissible) | 8 / 0.5 | `$spacing-03` |
|  | padding-right (dismissible) | 4 / 0.25 | `$spacing-02` |
|  | icon | 16px | – |
| Tag container (sm) | height | 18 / 1.125 | – |
|  | radius | 16px | – |
|  | padding-left, padding-right | 8 / 0.5 | `$spacing-03` |
| Tag icon (sm) | padding-left (dismissible) | 8 / 0.5 | `$spacing-03` |
|  | padding-right (dismissible) | 1 / 0.0625 | – |
|  | icon | 16px | – |

![Structure and spacing measurements of read-only tag | px / rem](https://origin.carbondesignsystem.com/api/media/file/tag-style-structure-read-only.png)

Structure and spacing measurements of read-only tag | px / rem

![Structure and spacing measurements of dismissible tag | px / rem](https://origin.carbondesignsystem.com/api/media/file/tag-style-structure-dismissible.png)

Structure and spacing measurements of dismissible tag | px / rem

![Structure and spacing measurements of operational tag | px / rem](https://origin.carbondesignsystem.com/api/media/file/tag-style-structure-operational.png)

Structure and spacing measurements of operational tag | px / rem

![Structure and spacing measurements of selectable tag | px / rem](https://origin.carbondesignsystem.com/api/media/file/tag-style-structure-selectable.png)

Structure and spacing measurements of selectable tag | px / rem

![Structure and spacing measurements of operational tag tooltip | px / rem](https://origin.carbondesignsystem.com/api/media/file/tag-style-structure-operational-tooltip.png)

Structure and spacing measurements of operational tag tooltip | px / rem

![Structure and spacing measurements of operational tag popover styles | px / rem](https://origin.carbondesignsystem.com/api/media/file/tag-style-structure-operational-popover.png)

Structure and spacing measurements of operational tag popover styles | px / rem

![Recommended structure and spacing measurements between tags in a group | px / rem](https://origin.carbondesignsystem.com/api/media/file/tag-style-structure-group.png)

Recommended structure and spacing measurements between tags in a group | px / rem

## Size

There are three tag sizes—small, medium, and large.

| Element | Size | Height (px/rem) |
| --- | --- | --- |
| Container | Small (sm) | 18 / 1.125 |
|  | Medium (md) | 24 / 1.5 |
|  | Large (lg) | 32 / 2 |

![Small, medium, and large sizes of tag](https://origin.carbondesignsystem.com/api/media/file/tag-style-size.png)

Small, medium, and large sizes of tag

## AI presence

The only style modification an AI variant of the tag has is the addition of the AI label. All other tokens in the component including the same as the non-AI variants. The color of the AI label should match the color of the tag text.

For more information on the AI style elements, see the [Carbon for AI](https://preview.carbondesignsystem.com/building-blocks/foundations/carbon-for-ai) guidelines.

| Element | Property | Value | Spacing token |
| --- | --- | --- | --- |
| AI label (inline) | size | small | – |
|  | padding-right | 4px / 0.25rem | `$spacing-02` |

![Structure and spacing measurements of AI tags | px / rem](https://origin.carbondesignsystem.com/api/media/file/tag-style-structure-ai.png)

Structure and spacing measurements of AI tags | px / rem
