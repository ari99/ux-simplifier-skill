---
title: "Structured list"
description: "Structured lists group related content, such as terms and definitions, into a clear format that supports scanning and comprehension."
---

## Live Demo

> [Interactive live demo. View the full demo in a browser or on Storybook.]

## Overview

Structured list displays a simple list with a considerable amount of items in multiple rows. It helps organize and present grouped information into logical and scannable patterns. The content within a structured list can be stacked to create hierarchy within the data. Structured lists can have read-only or selectable rows.

### When to use

- To browse information or select certain information within the group in the simplest form
- To view description and detailed information, present features, or compare pricing plans

### When not to use

- Nesting items is not recommended, as structured lists are used to present simple data. If you have complex content that needs to be shown, consider using a [data table](/building-blocks/core/components/data-table), which supports nesting items and presents a larger set of content.
- If needing to use a list of items in a small or confined space rather than on a full page, consider using a [contained list](/building-blocks/core/components/contained-list) instead.

### Variants

| Variant | Purpose |
| --- | --- |
| [Default](https://carbondesignsystem.com/components/structured-list/guidelines/#default) | Allows the user to quickly browse and view information within a group of data. |
| [Selectable](https://carbondesignsystem.com/components/structured-list/guidelines/#selectable) | Allows the user to select a desired option within a group of data. This variant has an available feature flag. |

### Feature flags

A [feature flag](/building-blocks/core/components/overview/feature-flags) has been added to the selectable variant of structured list to improve accessibility and changes its visual appearance, not its functionality. For code-specific feature flag information, refer to the [Code](/building-blocks/core/components/structured-list/code) tab. The current selectable structured list is not being deprecated, but teams are encouraged to use the feature flag structured list for their products moving forward. Once the next major release (v12) is released in the future, this feature flag will become the default version of the component.

The following are the feature flag changes made to structured list.

- Icons have been changed from checkmark icons to radio button icons and appear in the enabled state instead of only on hover before making a selection.
- Positioning of icons appear on the left of the component instead of on the right.

### Flag enabled

![Selectable structured list with feature flag enabled](https://origin.carbondesignsystem.com/api/media/file/structured-list-usage-feature-flag-enabled.png)

### Flag disabled

![Selectable structured list with feature flag disabled](https://origin.carbondesignsystem.com/api/media/file/structured-list-usage-feature-flag-disabled.png)

## Formatting

### Sizing

The structured list is available in two different height sizes: **default** and **condensed**. The structure list’s width varies based on content and layout.

![Default and condensed height sizes for structured list](https://origin.carbondesignsystem.com/api/media/file/structured-list-usage-sizing.png)

Default and condensed height sizes for structured list

### Alignment

The structured list is available in two alignment styles: **hang** and **flush**. The flush alignment is not offered with selectable functionality.

![Hang and flush alignment for structured list](https://origin.carbondesignsystem.com/api/media/file/structured-list-usage-alignment.png)

Hang and flush alignment for structured list

## Content

### Row text

- A maximum of three paragraphs of text is recommended per row.
- Row text should use sentence-case capitalization.

### Column header titles

- Column header titles should be short and clear, sticking to one or two words that describe the data in that column.
- In cases where a column header title is too long, wrap the text to two lines and truncate the remaining text. The full text should be shown on hover.
- Column header titles should use sentence-case capitalization.

### Further guidance

For further content guidance, see Carbon’s [content guidelines](/building-blocks/foundations/content).

## Default

Default structured lists are used to display simple information to the user. These lists usually consist of read-only information and rows are not selectable.

![Example of default structured list in a UI](https://origin.carbondesignsystem.com/api/media/file/structured-list-usage-default.png)

Example of default structured list in a UI

### Anatomy

![Anatomy of default structured list](https://origin.carbondesignsystem.com/api/media/file/structured-list-usage-default-anatomy.png)

Anatomy of default structured list

1. **Column header**: Displays title text in each column header
2. **Data row**: Contains different types of data in each row. Rows can be modified to have an optional background color

### States

The default structured list has an **enabled** and **skeleton** state and no interactive states because it is not operable by a mouse or keyboard. For more information on default structured list states, see the [Specifications](/building-blocks/core/components/structured-list/specifications) tab.

## Selectable

Selectable structured lists work well for presenting options to a user in an ordered manner to make a selection, such as a set of pricing plans.

Selectable structured list has an available [feature flag](/building-blocks/core/components/overview/feature-flags).

### Flag enabled

![Selectable structured list with feature flag enabled](https://origin.carbondesignsystem.com/api/media/file/structured-list-usage-selectable-flag-enabled.png)

### Flag disabled

![Selectable structured list with feature flag disabled](https://origin.carbondesignsystem.com/api/media/file/structured-list-usage-selectable-flag-disabled.png)

### Anatomy

![Anatomy of selectable structured list with a feature flag](https://origin.carbondesignsystem.com/api/media/file/structured-list-usage-selectable-anatomy.png)

Anatomy of selectable structured list with a feature flag

1. **Column header**: Displays title text in each column header
2. **Data row**: Contains different types of data in each row. Rows can be modified to have a background color
3. **Icon**: An icon to indicate that the row is selectable

### States

The selectable structured list have **enabled**, **hover**, **focus**, **selected**, **disabled**, and **skeleton** states. For more information on selectable structured list states, see the [Specifications](/building-blocks/core/components/structured-list/specifications) tab.

### Interactions

#### Mouse

- The selectable structured list can be operated by a mouse by clicking on an individual row to select or deselect it.
- Rows are unselected by default, and only one row can be selected at a time.
- Product teams can build in logic to provide preselection of a row based on the use case. If multiple row selection is needed, use a [data table](/building-blocks/core/components/data-table) instead.

#### Keyboard

- `Tab` moves focus forward to the next following row.
- `Space` selects a row.
- `Up` and `Down` arrow keys move focus to previous and next rows.

### Clickable areas

The selectable structured list rows are clickable. You can click anywhere on the row to select it.

![Clickable areas of selectable structured list with a feature flag](https://origin.carbondesignsystem.com/api/media/file/structured-list-usage-selectable-clickable-areas.png)

Clickable areas of selectable structured list with a feature flag

## Modifiers

### Background

Structured lists can have a background color option. The background color option is only available for the hang alignment.

![Example of the color background modifier applied to structured list](https://origin.carbondesignsystem.com/api/media/file/structured-list-usage-modifiers.png)

Example of the color background modifier applied to structured list

## Related

- [Accordion](/building-blocks/core/components/accordion)
- [Contained list](/building-blocks/core/components/contained-list)
- [Data table](/building-blocks/core/components/data-table)
- [List](/building-blocks/core/components/list)
