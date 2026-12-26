# Source

https://cloudscape.design/components/items-palette/?tabId=usage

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
Items palette
Cloudscape Design System
Components
Board components
Items palette
Items palette

Provides the ability to add board items to a board layout when combined with discreet split panel.

Get design library
Browse code
Configurable dashboard demo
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
Do
Include the item palette in the discreet split panel.
Features

The item palette is placed within the discreet split panel to provide the ability for users to add items to a board layout.

Content area

The content area houses palette items that can be added into the board layout. These provide users the details of the board item and the ability to drag it onto the board. Follow the guidelines for board items.

States
Empty state

A palette's empty state occurs when there are no board items available. Include actions to trigger the creation or processes to make items available. For example, a button that allows users to create a board item.

Follow the guidelines for empty states.


Error state

When a problem occurs fetching items show an error alert.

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
