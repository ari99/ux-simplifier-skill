# Source

https://cloudscape.design/components/board-item/?tabId=usage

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
Board item
Cloudscape Design System
Components
Board components
Board item
Board item

A board item is a self-contained user interface (UI) element living within a board.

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
Writing guidelines
Accessibility guidelines
About this page
Published: March 10, 2023
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Design your board item content so that the default is to show all content based on your user needs.
Treat a board item as an executive summary with only the most important information featured as an overview.
Ensure the user is not overwhelmed by information or functionality that could be better supported on a separate page or application.
Don't
Don’t feature more than one action in the header. If you need more actions, place these in an icon dropdown.
Don’t introduce complex interactivity in your board items, such as complex filtering on a table or a graph. Instead, link to a page where users can carry out this action.
Don’t use expandable footers.
Features
Types

There are two types of configuration with a board item. These can be configured to create the items that live within the configurable dashboard layout and item palette.

Dashboard item
This gives the user the ability to move a board item and to increase its size by using the re-size action. Follow the guidelines for dashboard items.

Palette item
When a board item is placed within an item palette the content should be kept to a minimum. Follow the guidelines for configurable dashboard layout.

Sizes

Board items can have different sizes depending on the content they need to represent.

Dashboard items

S - takes up 1 / 4 columns of board layout

M - takes up 2 / 4 columns of board layout

L - takes up 3 / 4 columns of board layout

XL - takes up 4 / 4 columns of board layout

Follow the guidelines for dashboard items and board.

Palette items

Takes up the available width in the item palette. See item palette for more details.

Header

Use the header to display the title of the board item. Additionally, you can include information that applies to the entire content of the item, such as description, counter, or an info link.

Use the h2 variant of the header component for board items.

When combining multiple content types into one board item where it requires additional titles, use the h3 variant of the header component.



Actions - optional

Dashboard item
Add actions as a button or icon button dropdowns if users can perform actions on the underlying content. Feature one key action in the header and then place additional actions in the icon button dropdown.

Normal button - Use this for a key user action that applies to the underlying content.

Icon button dropdown - Sets of actions grouped together under one button. The icon button dropdown is fixed to the top right of the container.

Preferences - Allows users to manage the display of the board item content for properties such as visible or hidden content sections. This action opens the Preferences modal.

Resize - Providing the user with the ability to change the size of the item to show and hide content.

Drag - Allows users to move a board item within the board.

Palette item
Only include a drag action to allow users to add items to the board. Avoid additional actions and other elements to conserve space.

Filtering - optional

Dashboard item
Filtering allows users to find a specific item. Supported filter types are text filtering, select and date or date range picker. For example, filtering all data within a board item content by a date range.

Palette item
Do not include filtering.


Content

Dashboard item
The area for primary container content. Common content types of a container are:

Tables - Display a collection of items in a tabular format.

Board items introduce overflow to ensure table content remains accessible in responsive layouts.

Key-value pairs - Display key-value pairs that can, for example, describe a single items’s configuration.

Charts - Display data visualizations. These can be line, area, or pie charts.

To ensure charts adjust to their container, set the fitHeight property to true. You can use the height property to define the minimum allowed height in pixels.

Lists - Display a list of consecutive items displayed one below the other.

You can feature more than one type of content in a board item. For example, pairing a chart showing cost breakdown over time and a table showing service and cost breakdown.

Palette item
Do not include any real content within an item featured in the palette. Instead provide:

Optional image. For example, a service icon.

Optional description giving an overview of what the widget contains and its benefits.

Footer - optional

Use a footer for secondary content. For example, a view all link that takes the user to a new page with the complete items list.

Item palette
Place tags in the footer indicating what type of content is featured. For example, a table or line chart.


States
Empty state

An empty state occurs when users haven't created an item, have deleted all items, or a configuration is needed in order to display content. Include actions to trigger the population of data in the component. For example, a button that allows for cross-service navigation to set up alarms.

Follow the guidelines for empty states.


Error state

State when a problem occurred fetching items. Provide thorough explanations for errors, suggestions, and actions on how to remedy.

Supported with an alert to notify the user in case of request timed-out or no access.

Loading state

The state when data is loading. Follow the guidelines for loading and refresh.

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
Board item header

Follow the writing guidelines for header.

Text filters

Follow the writing guidelines for text filters.

Board item content

Charts: Follow the writing guidelines for charts.

Tables: Follow the writing guidelines for tables.

Custom messages

Use active voice wherever possible. Use passive voice only to avoid blaming users.

For example:

View details

Preferences

Remove

Follow the writing guidelines for button.

Empty states

Follow the writing guidelines for empty states.

Zero results

Use concise and clear language for your custom message in cases of zero results resulting from the text filter.

Follow the writing guidelines for zero results.

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific guidelines
Alternative text

Provide alternative texts for drag and resize handles using i18nStrings.dragHandleAriaLabel and i18nStrings.resizeHandleAriaLabel.

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
