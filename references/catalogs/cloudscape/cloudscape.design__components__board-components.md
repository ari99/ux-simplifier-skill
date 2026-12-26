# Source

https://cloudscape.design/components/board-components/?tabId=usage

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
Cloudscape Design System
Components
Board components
Board components

Made up of three components that work together to allow users to interact with, move, and configure a board layout.

Configurable dashboard demo
On this page
Related components
Guidance on creating a configurable dashboard
How components work together
About this page
Published: March 10, 2023
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
Related components
Board
Provides the base for a configurable layout, including drag and drop, responsiveness and grid.
Board item
A board item is a self-contained user interface (UI) element living within a board.
Items palette
Provides the ability to add board items to a board layout when combined with discreet split panel.
Guidance on creating a configurable dashboard

For information about how to design and build a configurable dashboard experience using board components, see Service dashboard, Configurable dashboard and Dashboard items patterns.

How components work together

Configurable dashboard pattern consists of three components, board, board item and items palette.

Essentially, this pattern is a board component that contains board items within it. Individual board item components should be used for each content type you want to display on the board. These board item components are configurable (resizable and draggable).

The items palette component provides the ability to add new content types to the board via drag-and-drop. Items palette content should also be featured in the board item component. For the best experience, we recommend using the split panel component, in discreet mode.

For an example of a configurable dashboard built using board items, see this demo.

A
B
C
D
About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
