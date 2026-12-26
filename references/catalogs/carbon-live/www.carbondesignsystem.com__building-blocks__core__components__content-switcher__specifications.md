---
title: "Content switcher"
description: "Content switchers allow users to toggle between two or more content sections within the same space on the screen."
---

## Color

Content switchers have two main enabled states: unselected and selected.

### High contrast color

| Type | Element | Property | Color token |
| --- | --- | --- | --- |
| Unselected | Container | background-color | transparent |
|  | Text | text-color | `$text-secondary` |
|  | Icon | svg | `$icon-primary` |
|  | Border | border | `$border-inverse` |
|  | Divider | border | `$border-subtle` \* |
| Selected | Container | background-color | `$layer-selected-inverse` |
|  | Text | text-color | `$text-inverse` |
|  | Icon | svg | `$icon-inverse` |

### Default

![Example of default content switcher high contrast color](https://origin.carbondesignsystem.com/api/media/file/content-switcher-style-high-contrast-text-color-1.png)

### Icon

![Example of icon content switcher high contrast color](https://origin.carbondesignsystem.com/api/media/file/content-switcher-style-high-contrast-icon-color-1.png)

#### High contrast interactive state color

| Type | State | Element | Property | Color token |
| --- | --- | --- | --- | --- |
| Unselected | Hover | Container | background-color | `$background-hover` |
|  |  | Label text | text-color | `$text-primary` |
|  |  | Icon | svg | `$icon-primary` |
|  |  | Border | border | `$border-inverse` |
|  | Focus | Container | background-color | transparent |
|  |  | Label text | text-color | `$text-secondary` |
|  |  | Icon | svg | `$icon-primary` |
|  |  | Border | border | `$focus` |
|  | Disabled | Container | background-color | transparent |
|  |  | Label text | text-color | `$text-disabled` |
|  |  | Icon | text-color | `$icon-disabled` |
|  |  | Border | border | `$border-disabled` |
|  |  | Divider | border | `$border-subtle` \* |
| Selected | Focus | Container | background-color | `$layer-selected-inverse` |
|  |  | Label text | text-color | `$text-inverse` |
|  |  | Icon | svg | `$text-inverse` |
|  |  | Border | inner-border | `$focus-inset` |
|  | Disabled | Container | background-color | `$layer-selected-disabled` |
|  |  | Label text | text-color | `$text-disabled` |
|  |  | Icon | text-color | `$text-disabled` |

### Default

![Example of default content switcher high contrast interactive state color](https://origin.carbondesignsystem.com/api/media/file/content-switcher-style-high-contrast-text-interactive-color-1.png)

### Icon

![Example of icon content switcher high contrast interactive state color](https://origin.carbondesignsystem.com/api/media/file/content-switcher-style-high-contrast-icon-interactive-color-1.png)

### Low contrast color

| Type | Element | Property | Color token |
| --- | --- | --- | --- |
| Unselected | Container | background-color | `$content-switcher-background` |
|  | Text | text-color | `$text-secondary` |
|  | Icon | svg | `$icon-secondary` |
|  | Border | border | `$border-strong` \* |
|  | Divider | border | `$border-strong` \* |
| Selected | Container | background-color | `$content-switcher-selected` |
|  | Text | text-color | `$text-primary` |
|  | Icon | svg | `$icon-primary` |
|  |  |  |  |

### Default

![Example of default content switcher low contrast color](https://origin.carbondesignsystem.com/api/media/file/content-switcher-style-low-contrast-text-color-1.png)

### Icon

![Example of icon content switcher low contrast color](https://origin.carbondesignsystem.com/api/media/file/content-switcher-style-low-contrast-icon-color-1.png)

#### Low contrast interactive state color

| Type | State | Element | Property | Color token |
| --- | --- | --- | --- | --- |
| Unselected | Hover | Container | background-color | `$content-switcher-background-hover` |
|  |  | Text | text-color | `$text-primary` |
|  |  | Icon | svg | `$icon-primary` |
|  | Focus | Border | border | `$focus` |
|  | Disabled | Container | background-color | `$content-switcher-background` |
|  |  | Text | text-color | `$text-disabled` |
|  |  | Icon | text-color | `$icon-disabled` |
|  |  | Border | border | `$border-disabled` |
|  |  | Divider | border | `$border-disabled` |
| Selected | Focus | Container | border | `$focus` |
|  | Disabled | Container | background-color | `$content-switcher-selected` |
|  |  | Text | text-color | `$text-disabled` |
|  |  | Icon | svg | `$icon-disabled` |
|  |  | Border | border | `$border-disabled` |

### Default

![Example of default content switcher low contrast interactive state color](https://origin.carbondesignsystem.com/api/media/file/content-switcher-style-low-contrast-text-interactive-color-1.png)

### Icon

![Example of icon content switcher low contrast interactive state color](https://origin.carbondesignsystem.com/api/media/file/content-switcher-style-low-contrast-icon-interactive-color-1.png)

## Typography

Content switcher label text should be set in sentence case, with only the first word in a phrase and any proper nouns capitalized. The label text should not exceed three words.

### High contrast typography

| Element | Font size (px/rem) | Font weight | Type token |
| --- | --- | --- | --- |
| Text: unselected | 14 / 0.875 | Regular / 400 | `$body-compact-01` |
| Text: selected | 14 / 0.875 | Regular / 400 | `$body-compact-01` |

### Low contrast typography

| Element | Font size (px/rem) | Font weight | Type token |
| --- | --- | --- | --- |
| Text: unselected | 14 / 0.875 | Regular / 400 | `$body-compact-01` |
| Text: selected | 14 / 0.875 | SemiBold / 600 | `$heading-compact-01` |

## Structure

Content switchers must have at least two options for the user to choose from. Each container that makes up the content switcher is equal in size.

| Element | Property | px / rem | Spacing token |
| --- | --- | --- | --- |
| Container | corner radius | 4px | – |
| Label text | padding-left, padding-right | 16 / 1 | `$spacing-05` |
| Icon (sm) | padding-left, padding-right | 8 / 0.5 | `$spacing-03` |
| Icon (md) | padding-left, padding-right | 12 / 0.75 | `$spacing-04` |
| Icon (lg) | padding-left, padding-right | 14 / 0.875 | – |
| Divider | border | 1px | – |

### Default structure

The width of a text container is determined by the length of the longest label text within its content switcher.

![Default content switcher structure and spacing measurements](https://origin.carbondesignsystem.com/api/media/file/content-switcher-style-structure-text-1.png)

Structure and spacing measurements for the text content switcher | px / rem

### Icon structure

The width of an icon container is determined by the fixed size within its content switcher.

![Icon content switcher structure and spacing measurements](https://origin.carbondesignsystem.com/api/media/file/content-switcher-style-structure-icon-1.png)

Structure and spacing measurements for the icon content switcher | px / rem

## Size

There are three content switcher sizes—small (32px), medium (40px), and large (48px).

| Element | Size | Height (px / rem) |
| --- | --- | --- |
| Container | Small (sm) | 32 / 2 |
|  | Medium (md) | 40 / 2.5 |
|  | Large (lg) | 48 / 3 |
| Icon | Small (sm) | 16 / 1 |
|  | Medium (md) | 16 / 1 |
|  | Large (lg) | 20 / 1.25 |

![Default content switcher sizes](https://origin.carbondesignsystem.com/api/media/file/content-switcher-style-size-text-1.png)

Default content switcher sizes | px / rem

![Icon content switcher sizes](https://origin.carbondesignsystem.com/api/media/file/content-switcher-style-size-icon-1.png)

Icon content switcher sizes | px / rem
