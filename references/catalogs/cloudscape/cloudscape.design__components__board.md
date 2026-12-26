# Source

https://cloudscape.design/components/board/?tabId=usage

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
Board
Board item
Items palette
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
Board components
Board
Cloudscape Design System
Components
Board components
Board
Board

Provides the base for a configurable layout, including drag and drop, responsiveness and grid.

Get design library
Browse code
Configurable dashboard demo
Playground
API
Testing
Usage
On this section
General guidelines
Features
Accessibility guidelines
About this page
Published: March 10, 2023
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Don't
Don’t place the board into a side or split panel. Instead, place this in the content region of the app layout. This should only be featured as the primary element on a page.
Don’t place static content in the board layout content area. Instead, use board items and follow the guidelines for configurable dashboards if you are creating a configurable dashboard
Features
Layout

The board layout provides three key types of functionality.

Grid
The layout uses a fluid 4 column grid that allows you to create views where elements can span across 4 columns of the available horizontal space. Columns have a variable width, while space between them (known as the gutter) remains fixed. Use columns and rows to place your content, and create a clear hierarchy that users can browse through.

Responsiveness
The 4 column grid responds to become a 1 column grid on smaller breakpoint with content spanning 100% of the available width.

Drag-and-drop
The drag-and-drop feature provides the ability for users to move, change the size, and add board items to the board layout. For more information, see drag-and-drop.


Follow the guidelines for configurable dashboard for details on how to build a configurable dashboard.


Content

The content area is where board items are featured. The board items hosts different content types such as tables, charts, and lists.

Follow the guidelines for configurable items for details on types of content to feature in a dashboard.


States
Empty state

An empty state occurs when users have deleted all board items, or a configuration is needed in order to display items. Include actions to trigger the population of items in the component. For example: a button that allows new dashboard items to be added.

Follow the guidelines for empty states.

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific guidelines
Alternative text

Set all of liveAnnouncement* values in i18nStrings object to provide texts for announcing reorder and resize interactions. Board item movements will be announced using values from this property.

Provide i18nStrings.navigationAriaLabel and i18nStrings.navigationItemAriaLabel to annotate keyboard navigation helper elements.

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
