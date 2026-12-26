---
title: "Inline loading"
description: "The inline loading component provides visual feedback to indicate that data is being processed and a task is in progress."
---

## Color

| Class | Property | Color token |
| --- | --- | --- |
| `.cds--loading__background` | stroke | `$border-subtle` \* |
| `.cds--loading__stroke` | stroke | `$border-interactive` |
| `.cds--inline-loading__text` | color | `$text-secondary` |
| `status: finished` | svg | `$support-success` |
| `status: finished` | svg | `$support-error` |

![Example of inline loading states](https://origin.carbondesignsystem.com/api/media/file/inline-loading-states-style.png)

## Typography

Text should be set in sentence case, with only the first word in a phrase and any proper nouns capitalized.

| Element | Font-size (px/rem) | Font-weight | Type token |
| --- | --- | --- | --- |
| Text | 14 / 0.75 | Regular / 400 | `$body-compact-01` |

## Structure

| Class | Property | px / rem | Spacing token |
| --- | --- | --- | --- |
| Spinner | width, height | 16 / 1 | – |
| Checkmark | width, height | 16 / 1 | – |

![Inline loading spinner structure measurements](https://origin.carbondesignsystem.com/api/media/file/inline-loading-style-1.png)

### Placement

The inline loading component should appear during any user action loading. If button is used to trigger the action, the inline loading component should replace that button.

![Inline loading spinner in context example](https://origin.carbondesignsystem.com/api/media/file/inline-loading-style-3.png)

Structure measurements for small and large loading spinner | px / rem
