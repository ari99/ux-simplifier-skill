---
title: "Link"
description: "Links are used as navigational elements. They navigate users to another location, such as a different site, resource, or section within the same page."
---

## Color

| Element | Property | Color token |
| --- | --- | --- |
| Link | text-color | \n`$link-primary` |
| Icon | svg | \n`$link-primary` |

![Interactive state color](https://origin.carbondesignsystem.com/api/media/file/link-style-color.png)

### Interactive state color

| Element | State | Property | Color token |
| --- | --- | --- | --- |
| Link text | Hover | text-color | `$link-primary-hover` |
|  | Focus | text-color | `$link-primary` |
|  | Active | text-color | `$text-primary` |
|  | Visited | text-color | \n`$link-visited` |
|  | Disabled | text-color | `$text-disabled` |
| Icon | Hover | svg | `$link-primary-hover` |
|  | Focus | svg | `$link-primary` |
|  | Active | svg | `$icon-primary` |
|  | Visited | svg | `$link-visited` |
|  | Disabled | svg | `$icon-disabled` |
| Border | Focus | border | `$focus` |
|  | Active | border | `$focus` |

![Interactive state colors for link](https://origin.carbondesignsystem.com/api/media/file/link-style-interactive-color.png)

## Typography

There are three sizes for links: small, medium, and large.

| Element | Font-size (px/rem) | Font-weight | Type token |
| --- | --- | --- | --- |
| Small | 12 / 0.75 | Regular / 400 | `$helper-text-01` |
| Medium | 14 / 0.875 | Regular / 400 | `$body-compact-01` |
| Large | 16 / 1 | Regular / 400 | `$body-compact-02` |

![Link typography](https://origin.carbondesignsystem.com/api/media/file/link-style-3.png)

## Structure

There are three link sizes—large, medium, and small. However, the width of a link is determined by the length of the link's text.

Links can be grouped vertically or horizontally. The following specs are not developed for the link component but are recommended by design as the proper distance between grouped links.

| Element | Property | px / rem | Spacing token |
| --- | --- | --- | --- |
| Link text | padding-right | 16 / 1 | `$spacing-05` |
|  | padding-bottom | 4 / 0.25 | `$spacing-02` |
|  | padding-bottom | 8 / 0.5 | `$spacing-03` |
| Icon: small and medium link | svg | 16 x 16 | – |
| Icon: large link | svg | 20 x 20 | – |

![Structure and spacing measurements for Link with icon](https://origin.carbondesignsystem.com/api/media/file/link-style-structure.png)

Structure and spacing measurements for Link with icon | px / rem

![Structure and spacing measurements for Link grouping](https://origin.carbondesignsystem.com/api/media/file/link-style-4.png)

Structure and spacing measurements for Link grouping | px

## Size

There are three fixed heights of links—small (16px), medium (18px), and large (22px).

| Size | Height |
| --- | --- |
| Small | 16 / 1 |
| Medium | 18 / 1.125 |
| Large | 22 / 1.375 |

![Sizing applies to both standalone and inline links](https://origin.carbondesignsystem.com/api/media/file/link-style-size.png)

Sizing applies to both standalone and inline links
