---
title: "Toggletip"
description: "Toggletips display and hide additional information when triggered by a user action and can contain interactive elements."
---

## Color

A toggletip has two states: **open** and **closed**. The open state occurs when a user clicks on or enter the trigger button, while the closed state means the toggletip is hidden.

| Element | Property | Color token |
| --- | --- | --- |
| Trigger button | svg | `$icon-secondary` |
| Container | background-color | `$background-inverse` |
| Text | color | `$text-inverse` |

### Interactive state color

| State | Element | Property | Color token |
| --- | --- | --- | --- |
| Closed: Hover | Trigger button | svg | `$icon-primary` |
| Closed: Focus | Trigger button | svg | `$icon-secondary` |
|  | Border | border | `$focus` |
| Open: Hover | Trigger button | svg | `$icon-primary` |
|  | Border | border | `$focus` |
| Open: Focus | Border | border | `$focus` |

![Toggletip closed and open states with mouse and keyboard interactions](https://origin.carbondesignsystem.com/api/media/file/toggle-tip-style-1.png)

Toggletip in the closed and open states with mouse and keyboard interactions

## Typography

| Element | Font-size (px/rem) | Font-weight | Type token |
| --- | --- | --- | --- |
| Body text | 14px / 0.875rem | Regular / 400 | `$body-01` |

## Structure

All toggletips have a varying height based on the amount of content they contain.

| Element | Property | px / rem | Spacing token |
| --- | --- | --- | --- |
| Container | max-width | 288 / 18 | — |
|  | padding | 16 / 1 | `$spacing-05` |
|  | margin-top | 8 / 0.5 | `$spacing-03` |
| Trigger icon | height, width | 16 / 1 | — |
|  | margin-left | 8 / 0.5 | `$spacing-03` |

![Structure and spacing measurements for toggletip](https://origin.carbondesignsystem.com/api/media/file/toggle-tip-style-2.png)

Structure and spacing measurements for toggletip | px / rem

### Placement

Toggletip directions by default are set to auto. Upon opening, toggletips can detect the edges of the browser to properly be placed in view so the container does not get cutoff. Toggletips can instead use specific directions and may be positioned **top**, **right**, **bottom**, or **left** to the trigger item. Toggletips should be placed at least 16px / 1rem off of the bottom of the page and not bleed off page or behind other content. On mobile, toggletips can only appear below the toggletip UI trigger.

![Placement examples for a toggletip](https://origin.carbondesignsystem.com/api/media/file/toggletip-style-3.png)

Placement examples for toggletip
