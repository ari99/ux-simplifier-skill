---
title: "Code snippet"
description: "Code snippets are strings or small blocks of reusable code that can be copied and inserted in a code file."
---

## Color

### Single line

| Element | Property | Color token |
| --- | --- | --- |
| Container | background | `$layer` \* |
| Code | text color | `$text-primary` |
| Copy button | See [ghost button - icon only](/building-blocks/core/components/button/specifications#ghost-button-color) |  |
| Container:focus | border | `$focus` |

\* Denotes a contextual color token that will change values based on the layer it is placed on.

![States of a single line codesnippet](https://origin.carbondesignsystem.com/api/media/file/code-snippet-style-color-5.png)

### Multi-line

| Element | Property | Color token |
| --- | --- | --- |
| Container | background | `$layer` \* |
| Code | text color | `$text-primary` |
| Icon | svg | `$icon-primary` |
| Copy button\nSnippet button | See [ghost button - icon only](/building-blocks/core/components/button/specifications#ghost-button-color) |  |
| Container:focus | border | `$focus` |

\* Denotes a contextual color token that will change values based on the layer it is placed on.

![States of a multi-line codesnippet](https://origin.carbondesignsystem.com/api/media/file/code-snippet-style-color-6.png)

States for copy button: active, enabled, hover, focus, disabled

![States for show toggle](https://origin.carbondesignsystem.com/api/media/file/code-snippet-style-color-7.png)

States for show toggle: enabled, hover, focus

### Inline snippet

| Element | Property | Color token |
| --- | --- | --- |
| Container | background-color | `$layer` \* |
| Code | text color | `$text-primary` |
| Container:hover | background-color | `$layer-hover` \* |
| Container:focus | focus | `$focus` |
| Container:active | background-color | `$layer-active` \* |

\* Denotes a contextual color token that will change values based on the layer it is placed on.

![States of an inline codesnippet](https://origin.carbondesignsystem.com/api/media/file/code-snippet-style-color-8.png)

States for inline codesnippet: enabled, hover, active, focus

### Syntax colors

Carbon has defined a set of accessible syntax colors. View an in-context [example](https://codepen.io/team/carbon/full/eKMBLw/) on CodePen.

## Typography

| Element | Font-size (px/rem) | Font-weight | Type token |
| --- | --- | --- | --- |
| Code text | 12 / 0.75 | Regular / 400 | `$code-01` |

## Structure

### Single line

| Element | Property | px / rem | Spacing token |
| --- | --- | --- | --- |
| Container | height | 40 / 3 | – |
|  | max-width | 768 / 48 | – |
|  | padding-right | 48 / 3 | `$spacing-09` |
|  | padding-left | 16 / 1 | `$spacing-05` |

![Structure and spacing measurements for code snippet](https://origin.carbondesignsystem.com/api/media/file/code-snippet-style-4.png)

Structure and spacing measurements for code snippet | px / rem

### Multi-line code snippet

| Element | Property | px / rem | Spacing token |
| --- | --- | --- | --- |
| Container | min-height | 288 / 18 | – |
|  | max-height | Varies based on content | – |
|  | max-width | 768 / 48 | – |
|  | padding | 16 / 1 | `$spacing-05` |
|  | padding-right | 40 / 2.5 | `$spacing-08` |
| Icon | height, width | 16px | – |
| Snippet button | height, width | 40 / 2.5 | – |
| Copy button | height, width | 32 / 2 | – |

![Structure and spacing measurements for multi-line snippet](https://origin.carbondesignsystem.com/api/media/file/code-snippet-style-5.png)

Structure and spacing measurements for multi-line snippet | px / rem

### Inline code snippet

| Element | Property | px / rem | Spacing token |
| --- | --- | --- | --- |
| Container | height | 16 / 1 | – |
|  | width | Varies based on content | – |
|  | border-radius | 2 | - |
| Code | padding-right, padding-left | 8 / 0.5 | `$spacing-03` |

![Structure and spacing measurements for inline code snippet](https://origin.carbondesignsystem.com/api/media/file/code-snippet-style-6.png)

Structure and spacing measurements for inline code snippet | px / rem
