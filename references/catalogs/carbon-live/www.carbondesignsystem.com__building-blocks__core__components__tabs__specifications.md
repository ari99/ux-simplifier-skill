---
title: "Tabs"
description: "Tabs are used to organize related content. They allow the user to navigate between groups of information that appear within the same context."
---

## Color

### Line tab color

\* Denotes a contextual color token that will change values based on the layer it is placed on.

| Type | Element | Property | Color token |
| --- | --- | --- | --- |
| Unselected | Tab | background-color | transparent |
|  |  | border-bottom | `$border-subtle` \* |
|  | Label | text-color | `$text-secondary` |
|  | Icon | svg | `$icon-secondary` |
| Selected | Label | text-color | `$text-primary` |
|  | Icon | svg | `$icon-primary` |
|  | Tab | border-bottom | `$border-interactive` |

![Example of selected and unselected line tabs.](https://origin.carbondesignsystem.com/api/media/file/tab-style-1.png)

Example of selected and unselected line tabs.

### Line tab interactive state color

| State | Element | Property | Color token |
| --- | --- | --- | --- |
| Hover | Label | text-color | `$text-primary` |
|  | Icon | svg | `$icon-primary` |
|  | Tab | border-bottom | `$border-strong` |
| Focus | Tab: unselected | border | `$focus` |
|  | Tab: selected | border | `$focus` |
| Disabled | Label | text-color | `$text-disabled` |
|  | Icon | svg | `$icon-disabled` |
|  | Tab | background-color | transparent |
|  |  | border-bottom | `$border-disabled` |

![Examples of hover, unselected focus, selected focus, and disabled states for line tabs.](https://origin.carbondesignsystem.com/api/media/file/tab-style-2.png)

Examples of hover, unselected focus, selected focus, and disabled states for line tabs.

### Line tab scrollable states

| State | Element | Property | Color token |
| --- | --- | --- | --- |
| Enabled | Icon | svg | `$icon-primary` |
|  | Button | linear-gradient | `$background` to 100% transparent, 8px |
|  |  | background-color | `$background` |
| Hover | Button | background-color | `$background-hover` |
| Active | Button | background-color | `$background-active` |

![Examples of enabled, hover, and active states for scrollable line tabs.](https://origin.carbondesignsystem.com/api/media/file/tab-style-3.png)

Examples of enabled, hover, and active states for scrollable line tabs.

### Dismissible line tab color

| Type | Element | Property | Color token |
| --- | --- | --- | --- |
| Unselected | Tab | background-color | transparent |
|  |  | border-bottom | `$border-subtle` \* |
|  | Label | text-color | `$text-secondary` |
|  | Icon | svg | `$icon-secondary` |
| Selected | Label | text-color | `$text-primary` |
|  | Icon | svg | `$icon-primary` |
|  | Tab | border-bottom | `$border-interactive` |

![Example of selected and unselected dismissible line tabs.](https://origin.carbondesignsystem.com/api/media/file/tab-style-4.png)

Example of selected and unselected dismissible line tabs.

### Dismissible line tab interactive state

| State | Element | Property | Color token |
| --- | --- | --- | --- |
| Hover | Label | text-color | `$text-primary` |
|  | Icon | svg | `$icon-primary` |
|  |  | background-color | `$background-hover` |
|  | Tab | border-bottom | `$border-strong` \* |
| Focus | Tab: unselected | border | `$focus` |
|  | Tab: selected | border | `$focus` |
| Disabled | Label | text-color | `$text-disabled` |
|  | Icon | svg | `$icon-disabled` |
|  | Tab | background-color | transparent |
|  |  | border-bottom | `$border-disabled` |

![Examples of unselected close hover, unselected hover, unselected focus, and disabled states for dismissible line tabs.](https://origin.carbondesignsystem.com/api/media/file/tab-style-5.png)

Examples of unselected close hover, unselected hover, unselected focus, and disabled states for dismissible line tabs.

![Examples of selected close hover and selected focus states for dismissible contained tabs.](https://origin.carbondesignsystem.com/api/media/file/tab-style-12.png)

Examples of selected close hover and selected focus states for dismissible line tabs.

### Contained tab color

\* Denotes a contextual color token that will change values based on the layer it is placed on.

| Type | Element | Property | Color token |
| --- | --- | --- | --- |
| Unselected | Tab | background-color | `$layer-accent` \* |
|  |  | border-right | `$border-strong` \* |
|  | Label | text-color | `$text-secondary` |
|  | Secondary label | text-color | `$text-secondary` |
|  | Icon | svg | `$icon-secondary` |
| Selected | Tab | background-color | `$layer` \* |
|  |  | border-top | `$border-interactive` |
|  | Label | text-color | `$text-primary` |
|  | Secondary label | text-color | `$text-primary` |
|  | Icon | svg | `$icon-primary` |

![Examples of selected and unselected contained tabs.](https://origin.carbondesignsystem.com/api/media/file/tab-style-7.png)

Examples of selected and unselected contained tabs.

### Contained tab interactive state color

| State | Element | Property | Color token |
| --- | --- | --- | --- |
| Hover | Tab | background-color | `$layer-accent-hover` \* |
|  | Label | text-color | `$text-primary` |
|  | Secondary label | text-color | `$text-primary` |
|  | Icon | svg | `$icon-primary` |
| Focus | Tab | border | `$focus` |
| Disabled | Label | text-color | `$text-on-color-disabled` |
|  | Secondary label | text-color | `$text-on-color-disabled` |
|  | Icon | svg | `$icon-on-color-disabled` |
|  | Tab | background-color | `$button-disabled` |

![Examples of hover, unselected focus, selected focus, and disabled states for contained tabs.](https://origin.carbondesignsystem.com/api/media/file/tab-style-8.png)

Examples of hover, unselected focus, selected focus, and disabled states for contained tabs.

### Contained tab scrollable states

| State | Element | Property | Color token |
| --- | --- | --- | --- |
| Enabled | Icon | svg | `$icon-secondary` |
|  | Button | background-color | `$layer-accent` \* |
| Hover | Button | background-color | `$layer-accent-hover` \* |
|  | Icon | svg | `$icon-primary` |
| Active | Button | background-color | `$layer-accent-active` \* |

![Examples of enabled, hover, and active states for contained scrollable tabs.](https://origin.carbondesignsystem.com/api/media/file/tab-style-9.png)

Examples of enabled, hover, and active states for contained scrollable tabs.

### Dismissible contained tab color

| Type | Element | Property | Color token |
| --- | --- | --- | --- |
| Unselected | Tab | background-color | `$layer-accent` \* |
|  |  | border-right | `$border-strong` \* |
|  | Label | text-color | `$text-secondary` |
|  | Icon | svg | `$icon-secondary` |
|  | Dismissible icon | svg | `$icon-secondary` |
| Selected | Tab | background-color | `$layer` \* |
|  |  | border-top | `$border-interactive` |
|  | Label | text-color | `$text-primary` |
|  | Icon | svg | `$icon-primary` |
|  | Dismissible icon | svg | `$icon-primary` |

![Examples of selected and unselected dismissible contained tabs.](https://origin.carbondesignsystem.com/api/media/file/tab-style-10.png)

Examples of selected and unselected dismissible contained tabs.

### Dismissible contained tab interactive state color

| State | Element | Property | Color token |
| --- | --- | --- | --- |
| Hover | Tab | background-color | `$layer-accent-hover` \* |
|  | Label | text-color | `$text-primary` |
|  | Icon | svg | `$icon-primary` |
|  | Dismissible icon | svg | `$icon-primary` |
|  | Dismissible icon: selected | background-color | `$layer-hover` \* |
|  | Dismissible icon: unselected | background-color | `$layer-accent-hover` \* |
| Focus | Tab | border | `$focus` |
| Disabled | Label | text-color | `$text-on-color-disabled` |
|  | Icon | svg | `$icon-on-color-disabled` |
|  | Tab | background-color | `$button-disabled` |

![Examples of unselected close hover, unselected hover, unselected focus, and disabled states for dismissible contained tabs.](https://origin.carbondesignsystem.com/api/media/file/tab-style-11.png)

Examples of unselected close hover, unselected hover, unselected focus, and disabled states for dismissible contained tabs.

![Examples of selected close hover and selected focus states for dismissible contained tabs.](https://origin.carbondesignsystem.com/api/media/file/tab-style-12.png)

Examples of selected close hover and selected focus states for dismissible contained tabs.

### Vertical tab color

| Type | Element | Property | Color token |
| --- | --- | --- | --- |
| Unselected | Tab | background-color | `$layer` \* |
|  |  | border-bottom, border-right, border-left | `$border-subtle` \* |
|  | Label | text-color | `$text-secondary` |
|  | Extended background | background-color | `$layer` \* |
|  |  | border-right | `$border-subtle` \* |
| Selected | Tab | background-color | `$layer` \* |
|  |  | border-bottom | `$border-subtle` \* |
|  |  | border-left | `$border-interactive` \* |
|  | Label | text-color | `$text-primary` |
| tab panel | background | background-color | `$layer` \* |

![Examples of selected and unselected vertical tabs.](https://origin.carbondesignsystem.com/api/media/file/tab-style-20.png)

Examples of selected and unselected vertical tabs.

### Vertical tab interactive state color

| State | Element | Property | Color token |
| --- | --- | --- | --- |
| Hover | Label | text-color | `$text-primary` |
|  | Tab | background-color | `$layer-hover` \* |
| Focus | Tab: unselected | border | `$focus` |
|  | Label: unselected | text-color | `$text-secondary` |
|  | Tab: selected | border | `$focus` |
|  | Label: selected | text-color | `$text-primary` |
| Disabled | Label | text-color | `$text-on-color-disabled` |

![Examples of hover, unselected focus, selected focus, and disabled states for vertical tabs.](https://origin.carbondesignsystem.com/api/media/file/tab-style-21.png)

Examples of hover, unselected focus, selected focus, and disabled states for vertical tabs.

## Typography

Tab labels should be set in sentence case, and should not exceed three words.

| Element | Font-size (px/rem) | Font-weight | Type token |
| --- | --- | --- | --- |
| Label: unselected | 14 / 0.875 | Regular / 400 | `$body-compact-01` |
| Label: selected | 14 / 0.875 | SemiBold / 600 | `$heading-compact-01` |
| Secondary label | 12 / 0.75 | Regular / 400 | `$label-01` |

## Structure

### Line tab structure

| Element | Property | px / rem | Spacing token |
| --- | --- | --- | --- |
| Tab | height | 40 / 2.5 | – |
|  | border-bottom | 2px | – |
|  | width | auto-width | – |
|  | margin-left | 1px | – |
| Label | padding-left, padding-right | 16 / 1 | `$spacing-05` |
|  | padding-top, padding-bottom | 8 / 0.5 | `$spacing-03` |
| Icon | padding-right | 16 / 1 | `$spacing-05` |
|  | padding-left | 8 / 0.5 | `$spacing-03` |
|  | svg | 16 x 16 | – |
| Scrollable icon | svg | 16 x 16 | – |

![Structure and spacing measurements for line tabs | px / rem](https://origin.carbondesignsystem.com/api/media/file/tab-style-27.png)

Structure and spacing measurements for line tabs | px / rem

### Line tab icon-only modifier

| Element | Property | px / rem | Spacing token |
| --- | --- | --- | --- |
| Tab (sm) | height, width | 32 / 2 | – |
|  | svg | 16 x 16 | – |
| Tab (md) | height, width | 40 / 2.5 | – |
|  | svg | 16 x 16 | – |
| Tab (lg) | height, width | 48 / 3 | – |
|  | svg | 20 x 20 | – |

![Structure and spacing measurements for icon-only line tabs | px / rem](https://origin.carbondesignsystem.com/api/media/file/tab-style-26.png)

Structure and spacing measurements for icon-only line tabs | px / rem

### Dismissible line tab structure

| Element | Property | px / rem | Spacing token |
| --- | --- | --- | --- |
| Tab | height | 40 / 2.5 | – |
|  | border-bottom | 2px | – |
|  | width | auto-width | – |
|  | margin-left | 1px | – |
| Label | padding-left, padding-right | 16 / 1 | `$spacing-05` |
|  | padding-top, padding-bottom | 8 / 0.5 | `$spacing-03` |
| Dismissible icon | padding-right | 16 / 1 | `$spacing-05` |
|  | padding-left | 8 / 0.5 | `$spacing-03` |
|  | svg | 16 x 16 | – |
| Icon | padding-right | 8 / 0.5 | `$spacing-03` |
|  | padding-left | 16 / 1 | `$spacing-05` |
|  | svg | 16 x 16 | – |

![Structure and spacing measurements for dismissible line tabs without icons (top) and with icons (bottom) | px / rem](https://origin.carbondesignsystem.com/api/media/file/tab-style-25.png)

Structure and spacing measurements for dismissible line tabs without icons (top) and with icons (bottom) | px / rem

### Contained tab structure

| Element | Property | px / rem | Spacing token |
| --- | --- | --- | --- |
| Tab | height | 40 / 2.5 | – |
|  | border-top | 2px | – |
|  | width | auto-width, grid | – |
| Label | padding-left, padding-right | 16 / 1 | `$spacing-05` |
| Icon | padding-right | 16 / 1 | `$spacing-05` |
|  | padding-left | 16 / 1 | `$spacing-05` |
|  | svg | 16 x 16 | – |
| Tab | border-right | 1px | – |
| Scrollable icon | svg | 16 x 16 | – |
| Scrollable button | border-right, border-left | 1px | – |

![Structure and spacing measurements for contained tabs | px / rem](https://origin.carbondesignsystem.com/api/media/file/tab-style-24.png)

Structure and spacing measurements for contained tabs | px / rem

### Contained tab icon-only modifier

| Element | Property | px / rem | Spacing token |
| --- | --- | --- | --- |
| Tab (lg) | height, width | 48 / 3 | – |
|  | svg | 20 x 20 | – |

![Structure and spacing measurements for icon-only contained tabs | px / rem](https://origin.carbondesignsystem.com/api/media/file/tab-style-23.png)

Structure and spacing measurements for icon-only contained tabs | px / rem

### Dismissible contained tab structure

| Element | Property | px / rem | Spacing token |
| --- | --- | --- | --- |
| Tab | height | 40 / 2.5 | – |
|  | border-top | 2px | – |
|  | width | auto-width, grid | – |
| Label | padding-left, padding-right | 16 / 1 | `$spacing-05` |
| Dismissible icon | padding-right | 16 / 1 | `$spacing-05` |
|  | padding-left | 8 / .5 | `$spacing-03` |
|  | svg | 16 x 16 | – |
| Icon | padding-right | 8 / .5 | `$spacing-03` |
|  | padding-left | 16 / 1 | `$spacing-05` |
|  | svg | 16 x 16 | – |
| Tab | border-right | 1px | – |

![Structure and spacing measurements for dismissible contained tabs without icons (top) and with icons (bottom) | px / rem](https://origin.carbondesignsystem.com/api/media/file/tab-style-19.png)

Structure and spacing measurements for dismissible line tabs without icons (top) and with icons (bottom) | px / rem

### Vertical tab structure

| Element | Property | px / rem | Spacing token |
| --- | --- | --- | --- |
| Tab | height | 64 / 4 | – |
|  | border-left | 3 px | – |
| Tab: unselected | border-bottom, border-right | 1 px | – |
| Tab: selected | border-bottom | 1 px | – |
| Label | padding-left, padding-right | 16 / 1 | `$spacing-05` |
| Extended background | border-right | 1 px | – |

![Structure and spacing measurements for vertical tabs without overflow (left) and with overflow (right) | px / rem](https://origin.carbondesignsystem.com/api/media/file/tab-style-28.png)

Structure and spacing measurements for vertical tabs without overflow (left) and with overflow (right) | px / rem

## Size

### Line tab size

There are two height sizes of line tabs with text: small and medium. The icon-only line tabs have an additional large size.

| Element | Size | Height (px/rem) |
| --- | --- | --- |
| Container | Small (sm) | 32 / 2 |
|  | Medium (md) | 40 / 2.5 |
|  | Large (lg) | 48 / 3 |

![Sizes for line tabs with text: small and medium | px / rem](https://origin.carbondesignsystem.com/api/media/file/tab-style-line-sizing-text.png)

Sizes for line tabs with text: small and medium | px / rem

![Sizes for icon-only line tabs: small, medium, and large | px / rem](https://origin.carbondesignsystem.com/api/media/file/tab-style-line-sizing-icon-1.png)

Sizes for icon-only line tabs: small, medium, and large | px / rem

### Contained tab size

There are three height sizes of contained tabs with text: small, medium, and large. The icon-only contained tabs have the same sizes.

| Element | Size | Height (px/rem) |
| --- | --- | --- |
| Container | Small (sm) | 32 / 2 |
|  | Medium (md) | 40 / 2.5 |
|  | Large (lg) | 48 / 3 |

![Sizes for contained tabs with text: small, medium, and large | px / rem](https://origin.carbondesignsystem.com/api/media/file/tab-style-contained-sizing-text-1.png)

Sizes for contained tabs with text: small, medium, and large | px / rem

![Sizes for icon-only contained tabs: small, medium, and large | px / rem](https://origin.carbondesignsystem.com/api/media/file/tab-style-contained-sizing-icon-1.png)

Sizes for icon-only contained tabs: small, medium, and large | px / rem

### Vertical tab size

There are four height sizes of vertical tabs: small, medium, large, and extra large.

| Element | Size | Height (px/rem) |
| --- | --- | --- |
| Container | Small (sm) | 32 / 2 |
|  | Medium (md) | 40 / 2.5 |
|  | Large (lg) | 48 / 3 |
|  | Extra large (xl) | 64 / 4 |

![Sizes for vertical tabs: small, medium, large, extra large | px / rem](https://origin.carbondesignsystem.com/api/media/file/tab-style-vertical-sizing-2.png)

Sizes for vertical tabs: small, medium, large, extra large | px / rem
