---
title: "UI shell left panel"
description: "The left panel is part of the Carbon UI shell, providing shared interaction patterns that create a consistent experience across products."
---

## Live demo

> [Interactive live demo. View the full demo in a browser or on Storybook.]

## Overview

The UI shell is made up of three components: The [header](/building-blocks/core/components/ui-shell-header), the left panel, and the [right panel](/building-blocks/core/components/ui-shell-right-panel/guidelines). All three can be used independently, but the components were designed to work together.

| Shell UI component |  |
| --- | --- |
| Header | The highest level of navigation. The header can be used on its own for simple products or be used to trigger the left and right panels. |
| Left panel | An optional panel that is used for a product’s navigation. |
| Right panel | An optional panel that shows additional system level actions or content associated with a system icon in the header. |

![UI shell components.](https://origin.carbondesignsystem.com/api/media/file/shell-usage-1.png)

UI shell components

## Anatomy

The left panel contains secondary navigation and is positioned below the header and fixed to the left. Both links and sub-menus can be used in the side-nav and may be mixed together.

![Left panel with nested sub-menus.](https://origin.carbondesignsystem.com/api/media/file/left-panel-usage-1.png)

Left panel with nested sub-menus.

## Behavior

Use the left panel if there are more than five secondary navigation items, or if you expect a user to switch between secondary items frequently. Sub-menus are denoted with a chevron and expand when clicked, pushing the other items down in the panel. To collapse the sub-menu, the user must again click the menu header in the left panel.

The left panel does not support three tiers of navigation. If you have additional content to display beneath a sub-menu, use tabs within the page.
