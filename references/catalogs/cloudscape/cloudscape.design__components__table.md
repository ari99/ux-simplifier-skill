# Source

https://cloudscape.design/components/table/?tabId=usage

Cloudscape Design System
Get started
Foundation
Components
Patterns
Demos
AI
GitHub 
Components
Action card
AI components
Alert
Anchor navigation
App layout
App layout toolbar
Attribute editor
Autosuggest
Badge
Board components
Box
Breadcrumb group
Button
Button dropdown
Button group
Calendar
Cards
Charts
Charts (Legacy)
Checkbox
Code editor
Code view
Collection preferences
Collection select filter
Column layout
Container
Content layout
Control group
Copy to clipboard
Date input
Date picker
Date range picker
Dialog
Divider
Drawer
Dropdown
Error boundary
Expandable section
File uploading components
Flashbar
Form
Form field
Grid
Header
Help panel
Icon
Icon provider
Input
Item card
Key-value pairs
Link
List
Live region
Modal
Multiselect
Navigable group
Option list
Pagination
Panel layout
Popover
Progress bar
Property filter
Radio button
Radio group
S3 resource selector
Segmented control
Select
Side navigation
Skeleton
Slider
Space between
Spinner
Split panel
Status indicator
Steps
Table
Table atomic components
Tabs
Tag editor
Text content
Text filter
Text area
Tiles
Time input
Toggle
Toggle button
Token
Token group
Tooltip
Top navigation
Tree view
Truncated text
Tutorial components
Wizard
Cloudscape Design System
Components
Table
Cloudscape Design System
Components
Table
Table

Presents data in a two-dimensional table format, arranged in columns and rows in a rectangular form.

Get design library
Browse code
View in demo
Playground
API
Style
Testing
Usage
On this section
General guidelines
Features
Writing guidelines
Accessibility guidelines
About this page
Published: January 27, 2022
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Header
Consider using a sticky header in your table when it has more than 30 items per page, the values in the table may be ambiguous to users without column headers, users need to take an action on items upon selection, the table has more than five columns, or the columns can be sorted.
Always show the total number of items next to the table title.
Group logically related columns that share a common category or theme. For example, performance metrics, time-period comparisons, or location-based data.
Keep grouped column nesting to a maximum of 3 levels, and up to 9 sub columns.
Use header component to display additional information, such as item counter, info link, action buttons, or description text.
Use a sticky header only in card views and table views.
Columns
Use the first table column for unique identifiers of the items that are represented in the table (for example: name, id, and ARN). Also use the first table column for users to navigate to a details page that shows more information about the item. The first column(s) can be set to sticky so users can reference the row title or item ID when scrolling horizontally.
Use the second column for status when status is relevant, for example Running.
Ensure data symmetry. For example: The order of the columns, after the unique identifier and status columns, should match the order of the inputs in the create flow.
Always set the column width and minimum width properties based on content length. When setting it, avoid text wrapping in more than three rows and too much white space after cell content.
Use column resizing or allow text wrapping to guarantee visibility of content.
When providing a default column sorting, base this on user data. For example: sorting by ascending order for item title or by item creation date.
Use single-column sort as the default. Only use multi-column sort when users need to analyze data across multiple dimensions simultaneously (for example, sort by status then by date within each status).
Preferences
Only use filtering, pagination, and sorting if there are more than five items in the table. When these features are enabled in the table, they should persist when the amount of items in the table changes. For example, if there is no match after filtering, don’t hide sorting and pagination if they are enabled.
Store all the table preferences, including column widths, when the user leaves the page and restore them when the user comes back to the same page.
Set the content density preference to comfortable by default.
If you are providing table preferences by default then always give users the option to manage these via collection preferences. For example: When sticking the first column in a table by default, support this with the collection preferences controls to turn this off.
Cell
Use hyphen (-) for any empty values.
Left-align textual data within table cells that use letters letters (for example: links and paragraphs).
Left-align categorical numeric data within table cells (for example: dates, zip and postal codes, and phone numbers).
Right-align quantitative numeric data within table cells to make them easier to compare and contrast (for example: amounts, measures, and percentages). Format this data so that all are aligned and show the same number of decimal places. This consistency helps users to quickly scan lists and compare values.
Use the primary link variant instead of the secondary link variant in table cells to help users distinguish links from other text content in adjoining cells. 
Inline-edit
Only provide the following input types for inline cell editing: input, autosuggest, select, multiselect, and time input.
When disabling inline editing on a cell, use the disabledReason property to provide the reason it is not editable. For example: You can’t edit the tag value as this is auto generated when created.
We recommend setting a minimum width of 176px to the supported columns for inline edit to ensure the content is always visible on small viewports.
Selection
Only use selection if the user can take action on the items in the collection.
Inactive items should not be selected. A user should always be able to deselect an item.
Always provide information on why inactive items are not selectable. For example: show the status of an item as Pending.
To prevent users from performing actions on items they may not know are selected, reset item selection across pagination, sorting, filtering, page size changes, and collapsing an expandable row.
Always include the number of selected items in the header item counter.
Layout
When used within the app layout, full-page tables must be the first component in the content slot.
Expandable rows
For tables with expandable rows, follow the patterns table with nested resources, or table with grouped resources.
Progressive loading
For tables with multiple levels of progressive loading, uniquely identify each level with a different string. For example, Load more regions and Load more instances.
Use progressive loading on child rows when necessary to avoid slow load times.
Don't
Header
Don’t use sticky header in tables without actions in the header.
Don’t use sticky header for continuous scrolling. We strongly recommend using pagination to give users easy and consistent access to all items without scroll.
Don’t place interactive elements inside table header cells.
Don’t use column groups if your table has a single row of headers with no hierarchical relationships.
Columns
Column resizing applies to all columns. It is not possible to apply it only to a custom number of columns.
Don't provide sticky column(s) where these occupy more than 70% of the available table content area, as this can hinder the readability of the scrollable content area.
Selection
Don't show the number of selected items if nothing has been selected. For example, 0/150 should never be displayed.
Preferences
Don’t use the pagination and preferences slots if the table doesn’t have filtering or header actions. Instead, add pagination and preferences to the actions slot in the header component.
Don't use the content density preference feature if your application already has a global density mode switch.
Layout
Don't expand a table after activating a View all footer link. Instead, navigate to a separate page with the full list of items.
Progressive loading
Don’t set different load sizes on an item-by-item basis. Instead, set one for the table, or one per level.
Don't use progressive loading when pagination will work. Pagination provides several advantages over progressive loading, such as page load time and quicker access to specific items.
Don’t use pagination and progressive loading at the same time, except in tables with expandable rows. In this case, pagination may be applied to the top-level rows, with progressive loading used for nested levels.
Features
Variant

There are three available types of tables:

Container

This table variant has its own visual container with shadows and borders. Use this variant to feature a table in a stand-alone container with its own hierarchy.

For example: when using a table on a details page.

Borderless

Use this variant to place a table inside a container with other content, such as key-value pairs.

Use this variant to display a table without the shadows and borders surrounding a container. Use when placing a table inside another container.

For example: when using a table in a dashboard item, expandable section, modal or within a split panel.

Full page

This variant is for implementing the full page table view pattern. Use it for presenting and managing a table with many columns within a stand-alone page.

We suggest enabling the sticky header and using the "awsui-h1-sticky" variant of the header with this variant, so the title reduces its size on scroll. Refer to the table view demo and the table view pattern for examples in context.

Use this variant in conjunction with the contentType="table" property on the App Layout to maximize the available space.

Header

The header is an area to place descriptive content and actions applicable to the entire items collection. These can include a title, item counter, and action stripe.

Collection title

The collection title is a short noun phrase describing the contents of the collection.

Use the h1 variant of the header component with the full page table.

Use the h2 variant of the header component with the container table.

When embedding multiple tables or other content in a container in such a way that they have the same level of hierarchy, use the h2 variant of the header component for each one. If the embedded content has a parent-child relationship instead, use the h2 variant for the parent followed by smaller headings for the children. Make sure to follow the flow of the content hierarchy.

Item counter

The item counter is a number next to the title that shows the total number of items in a collection, in parentheses.

For example: (150)

If the total number of items is unknown, include a plus sign (+) after the known number, indicating that more items exist.

If the table is in loading state, don't display the item counter.

The number of selected items are listed before number of total items, using a forward slash (/) to separate the two values. Use the format: ([number of selected items]/[number of total items])

For example: (1/150)

The counter slot in the header component is designed to provide counter functionality in this component.

Footer

The footer is an area to place interactive elements relating to the rows above. For example, the details as a hub pattern uses this area for a View all link that navigates a user to a new page where they can view the complete items list.

Sticky header - optional

A sticky header keeps the collection header and features at the top of the page when a user scrolls down the page. Enabling this property lets users perform actions in context, such as using the action stripe, selecting items, sorting and resizing columns in tables, filtering, and using pagination. Use the awsui-h1-sticky header variant when the full page table header is set to sticky. The title size is then automatically reduced on scroll to conserve space.

Sticky header is not supported on mobile viewport sizes.


Features - optional

Features are additional attributes that can be added to support more complex collections, such as those with many items. Features include:

Filtering - Filtering allows users to find a specific item or a subset of items, using one of three filtering mechanisms which are: text filtering, collection select filter, or property filter.

Pagination - Pagination allows users to view a collection page by page. In tables with expandable rows, pagination will only apply to the parent rows.

Sorting - Sorting allows users to re-order table rows based on a specific column.

Preferences - Collection preferences allow users to manage the display of the table for properties such as:

content display (order and visibility of columns)

page size

line wrap

striped rows

content density

sticky columns

Column reordering - optional

With column reordering, users can set their preferred column order for a specific table, to suit the need for comparison and to make faster decisions. This helps to categorize and cluster data in columns-heavy tables. When column groups are used, reordering is scoped to the group level. Users can reorder columns within a group, but cannot move a column out of its group or into a different one. This preserves the logical structure of the grouped data and ensures the group header always reflects its intended columns.

Users are able to customize columns order in the table view via collection preferences.


Column grouping - optional

Column grouping lets you organize related columns under a shared header, creating a hierarchy in the table header. Use it to reduce cognitive load in complex tables where columns have a natural parent–child relationship.

Column resizing - optional

With column resizing, the user can manually resize the column width by dragging the divider on the right of a column header. Users can also reveal, hide, and adjust the content to the screen area.


Column resizing is not supported for touch interactions.

Column headers

The title for the values shown in a given column.

Column width - optional

Columns allow to set width, min-width and max-width. Set the width based on content length to guarantee visibility on content:

Set min-width, if the content may cause table cell overflow on small total table width.

Set the width based on content length to guarantee visibility on content. The table might be automatically adjusted to fill available space and the actual column widths may be different.

Set the max-width if the expected content length is too big and it will push all the following columns out of visible area.

Sticky columns - optional

Sticky columns provide the ability to keep visible column(s) in view when a table is wider than the viewport, for example, to support data comparison across columns. It is possible to define the number of sticky columns, and to provide it by default, depending on your user needs.

Users are able to control what columns should stick in the table view via collection preferences.

Sticky columns are deactivated when the available space for table content is reduced, ensuring that table content is always available.


Selection types - optional

None - default

The component doesn’t provide the ability for users to select any items from the collection.

Multi

Allows multiple items to be selected at a time by using checkboxes for each item.

Includes the ability for users to select groups of items by using shift + click or shift + space to select items between ranges.

Use for collections that support bulk actions.

Single

Allows a single item to be selected by using a radio button in the table row.

Use for collections that don't support bulk actions.

In-context actions - optional

Use for performing actions on a singular item in the respective table rows. Use the inline buttons and inline button dropdowns when featuring actions in a table cell.

For more information refer to in-context actions.


Disabled items - optional

The selection on any item can be inactive. When an item is inactive, a user won't be able to select it.

Inline edit - optional

Inline edit allows customers to edit a cell value. When inline editing is enabled, customers can edit, save, or discard changes. Validation happens per field, make sure to follow the guidelines for validation.

Editable cells are displayed through the hover state, and paired with an icon to display the edit option. An icon indicator is displayed in the column headers of columns with editable cells. 

You can disable inline editing on specific cells within an editable column to prevent users from editing a cell value. For example, due to user permissions.

Supported input types for cell editing are: input, autosuggest, select, multiselect, and time input. When using components with dropdowns, make sure to enable the expandToViewport property to ensure that the component is not constrained by the table's scrollable container. Also make sure to include additional logic to handle updates in sorting, pagination, and filtering as described in the inline edit pattern.

Refer to the demo page for inline edit to see examples in context.

Content density (compact mode) - optional

The table’s content density feature allows users to reduce the space between elements in the table. This helps increase the visibility of large amounts of data, and can be useful when higher information density leads to users making decisions faster. For example, when comparing data across multiple rows. It can be utilized along with the respective collection preference to provide your users with the option of toggling compact mode.

Keyboard navigation - optional

The feature makes all table cells navigable with the keyboard and ensures the entire table has a single tab stop. This allows keyboard users to efficiently navigate past the table without needing to tab through every interactive item.

Only use the following interactive elements in table cells: button, button dropdown, link, checkbox, radio group. Use inline editing to provide more input types like input or select.


Expandable rows - optional

Expandable rows allows users to expand and collapse table rows to reveal one or more nested child rows. Expandable rows are toggled via a caret icon button at the start of the table row. Child rows are required to have the same columns as the parent, although some cells may be left blank or show aggregated data.

The table’s default pagination will only apply to the parent rows. For example, if the table is set to show 10 rows per page, 10 parent rows will be shown per page regardless of the number of descendants of the parent row.

When expanding a parent with many child rows, consider using progressive loading. This will render a set number of rows first, along with a button to load additional rows.

See table with nested resources and table with grouped resources to learn more about how to use the expandable rows feature.

Progressive loading - optional

Progressive loading is a feature in which table rows can be progressively loaded onto a single page. Use this feature when your user needs to see all the data in one view, to compare large data sets, and where context switching between pages creates a cognitive load and prevents easy comparison. For example, loading more child rows in a table with expandable rows.

The feature can be also used to make rows expand asynchronously.

Progressive loading supports the following states:

Pending - used to display the load more button when more items can be loaded.

Loading - used to display the loading indicator when loading more data asynchronously.

Error - used to display the error message when progressive loading failed.

Finished - used to indicate there is no more data to load.

Empty - used to display the empty indicator when a table row successfully expanded but no data is available.

Multi-column sorting

Multi-column sorting allows users to sort by multiple columns simultaneously with explicit priority ordering. This is useful when users need to analyze multi-dimensional data. For example: Grouping by instance type, then rank by highest CPU within each type to find over-provisioned instances.

Each multi sortable column header includes a sort arrow and a dropdown menu with sort actions.

Clicking a sort arrow on an unsorted column replaces all sorting with a single-column sort (ascending).

Shift+Click on a sort arrow adds the column as the next priority level.

The dropdown menu provides explicit actions (Sort ascending, Sort descending, Add to sort, Remove from sort) with context-aware disabled states.

Sorted columns display a numbered priority badge and a directional arrow.

States
Loading

The state of the component while the dataset is being loaded before being displayed. For tables, use skeleton loading to display placeholder rows that match the table's column layout. Use a spinner to indicate progressive loading or loading of expandable rows.

Follow the guidelines for loading states in table and cards.

No match

The state of the collection of items after a user applies a filter that doesn’t return any results. Follow the guidelines for empty states zero results.

Empty

The state of the component when there are no items to display. Follow the guidelines for empty states in table and cards.

Writing guidelines
General writing guidelines

Use sentence case, but continue to capitalize proper nouns and brand names correctly in context.

Use end punctuation, except in headers and buttons. Don’t use exclamation points.

Use present-tense verbs and active voice.

Don't use please, thank you, ellipsis (...), ampersand (&), e.g., i.e., or etc. in writing.

Avoid directional language.

For example: use previous not above, use following not below.

Use device-independent language.

For example: use choose or select not click.

Component-specific guidelines
Table title

Use nouns to describe what the table contains.

For example:

Resources

Distributions

Table description

Description should be brief, concise, and written in plain language, in consideration of content density.

Descriptions should have end punctuation, with the only exception being if a description ends with an external link icon, which should not have a period after it.

Use the description area to provide information with time or monetary implications for the user, or to explain how to interact with or read the data within the table.

Item counter

When no items are selected, only display the total number of items in the collection, in parentheses.

For example: (340)

If the total number of items is unknown and you only know a subset, include a plus sign (+) after the known number, in parentheses.

For example: (1000+)

When at least one item is selected, use the format: ([number of selected items]/[number of total items])

For example: (1/500)

Column headers

Begin column headings with nouns when possible.

Keep text brief:

Try to use only one or two words, so column width is as narrow as possible. This is to ensure readability of table data.

Include timezone for absolute timestamps in column header instead of inside each table cell to reduce visual noise caused by content repetition. 

Each column heading must describe the content in the column.

Table cells

Avoid inserting admonitions (such as Note, Important, and Warning) in table cells.

Loading state

When the table is in a loading state, make sure to add a loading text as well.

Follow the guidelines for loading and refreshing.

Empty states

For both the general table empty state and progressive loading row empty state, use this text: No [item(s)]

For example: No distributions

Follow the writing guidelines for empty states in table and cards.

Sort actions

Use verb phrases for sort menu items.

For example: Sort ascending, Sort descending, Add to sort (ascending), Remove from sort

Keep sort action labels concise — use one line per action.

Use parentheses for sort direction qualifiers in compound actions.

For example: Add to sort (descending)

Use sentence case for all sort menu items.

When a sort action is disabled, provide a reason.

For example: This column is already sorted. Use the sort arrow to change direction.

For example: Only one column is sorted. Click another column to replace the sort.

Sort announcements

When sort state changes, announce the full sort configuration.

For example: Sorted by Status ascending (primary), Date descending (secondary)

When a sort is removed, announce the remaining sort state.

For example: Removed Date from sort. Sorted by Status ascending

When all sorts are cleared, announce the reset.

For example: Sort cleared

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific guidelines
Keyboard navigation

For tables with interactive content (for example links, or buttons), or interactive features such as inline cell editing or column sorting, provide keyboard navigation capabilities with enableKeyboardNavigation=true.

Alternative text for sorting

Provide alternative text for all column headers through the ariaLabel property on the columnDefinitions according to the alternative text guidelines.

For example: Creation date unsorted or Creation date sorted ascending

Alternative text for selection

Provide alternative text for row selection controls (for single, multi, or group selection) through allItemsSelectionLabel and itemSelectionLabel.

Alternative text for inline edit

Provide alternative text for all inline edit buttons (edit, submit, cancel) through the ariaLabels properties activateEditLabel, submitEditLabel, and cancelEditLabel. Follow the guidelines for alternative text in button. 

Provide alternative text for all inputs through the ariaLabel and errorIconAriaLabel properties within the editConfig property in columnDefinitions.

Provide alternative text for the edit icon in the header of editable columns through the editIconAriaLabel property within the editConfig property in columnDefinitions.

Alternative text for repeated controls

Tables often contain controls that are repeated in every row. Make sure these controls have a unique and meaningful name. For example repeated delete buttons may have an aria-label such as Delete [name of thing being deleted].

Single-select table actions

When using selectionType="single" do not use the change of selected radio buttons to trigger an action. There must be an additional control to trigger the action. For example, do not open a details panel on radio button change, instead include a dedicated details button in the row.

Live regions

Announcing changes to pagination: supply text via the renderAriaLive property to announce changes to visible items.

For example:

renderAriaLive: ({ firstIndex, lastIndex, totalItemsCount }) =>
    `Displaying items ${firstIndex} to ${lastIndex} of ${totalItemsCount}`


Announcing changes in tables with expandable rows: supply text via the renderAriaLive property and use visibleItemsCount argument to highlight the difference in the number of visible rows when a row gets expanded or collapsed or when progressive loading is used. Keep in mind that in tables with expandable rows the firstIndex, lastIndex, and totalItemsCount reflect the top-level items only.

For example:

renderAriaLive: ({ firstIndex, lastIndex, totalItemsCount, visibleItemsCount }) =>
    `Displaying regions ${firstIndex} to ${lastIndex} of ${totalItemsCount}, 
    ${visibleItemsCount} entities visible`


Announcing changes due to refresh: you should use the live region component to announce changes due to clicking a 'Refresh' button.

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
