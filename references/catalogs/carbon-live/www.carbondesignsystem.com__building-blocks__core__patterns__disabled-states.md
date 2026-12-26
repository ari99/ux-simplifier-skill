---
title: "Disabled states"
description: "A disabled state prevents interaction with a component when permissions, dependencies, or prerequisites are unmet, removing all interactive functionality."
---

## Disabled variations

| Variation | Description |
| --- | --- |
| Default disabled | Cannot be clicked, selected or interacted with. It is not read by a screen reader and takes on the default disabled visual style. |
| Read-only | The user cannot interact with it but content is still readable and accessible to a screen reader. The visual style should contain no interactive indicators such as `$interactive`, hover states, or text embellishments, like underlines. |
| Hidden | The component is completely hidden from view. The user does not know the option is there. |

## Default disabled

A default disabled state is used when a component is temporarily disabled due to dependencies (when one piece of software relies on another one) or pre-requisites. This scenario is a temporary state change that is most commonly triggered by a user’s action or inaction. Once the dependencies have been resolved and/or the pre-requisites have been fulfilled, the default disabled component returns to its enabled state. In a temporarily disabled scenario the component should never fully disappear from the user’s view.

![Default disabled example on the right](https://origin.carbondesignsystem.com/api/media/file/disabled-1.png)

Default disabled menu item example on the right.

### Style

Default disabled states are most commonly styled by a decrease in opacity with no hover state change and `not-allowed` cursor applied. Refer to each individual component for the accurate disabled state.

| Attribute | Default disabled style |
| --- | --- |
| Component | 50% opacity |
| Text | 25% opacity |
| Icons | 50% opacity |
| Hover | None |
| Cursor | `not-allowed` |

![Default disabled style examples](https://origin.carbondesignsystem.com/api/media/file/disabled-2.png)

Default disabled style examples.

### Additional warning

An [inline warning notification](/building-blocks/core/components/notification/guidelines#inline) can be shown in cases where a temporarily disabled item affects multiple items or the primary action of the flow. The notification should describe how the user can enable or re-enable the disabled component.

![Additional warning with default disabled example](https://origin.carbondesignsystem.com/api/media/file/disabled-3.png)

Example of a warning inline notification above a default disabled button.

## Read-only

In scenarios where the content of a disabled component or element is still relevant to the user or important to task completion, then the read-only variation is used. This allows the user to read the information but not interact with or change it. Read-only content should always be accessible to a screen reader.

### Style

The visual style of the read-only states vary by component but should never contain any interactive indicators such as `$interactive` color usage, hover states, or text embellishments, like underlines.

## Hidden

The hidden disabled variation is used when something or someone does not have permission to view, interact with, or take action on an element of the UI. This variation completely hides the component, page, action, etc. from the user’s interface. The only way to enable the hidden element and have it resurfaced on the UI is to change the assigned permission.

For example, when a user is the organization owner they are allowed to add members to the organization. Any users that are not an organization owner would not be shown the “Add member” button on a team directory page. Once the user is made an organization owner, **then and only then** will the button be visible.

![Example of hidden disabled content on the right](https://origin.carbondesignsystem.com/api/media/file/disabled-4.png)

Example of a hidden disabled menu item on the right.
