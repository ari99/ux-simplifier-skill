# Source

https://cloudscape.design/components/tooltip/?tabId=usage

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
Tooltip
Cloudscape Design System
Components
Tooltip
Tooltip

Displays text when users hover over or focus on an element.

Get design library
Browse code
Playground
API
Style
Testing
Usage
On this section
General guidelines
Features
Accessibility guidelines
About this page
Published: January 28, 2026
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Use tooltips to provide brief, supplementary, and non-essential information. Users should be able to complete related tasks without viewing tooltip content.
Use tooltips for clarification of icons, truncated text, or complex terminology.
When possible, position tooltips in a way that doesn’t block other interactive elements on the page.
Don't
Don’t place interactive content inside of a tooltip. If you need to display interactive content, use a popover instead.
Don’t place redundant information or instructions inside tooltips that are already present on the element
Features
Content area

Use the content area for supplementary information about the trigger element, such as additional context, or metadata.

Position

Defines where the tooltip will open in reference to its trigger. The tooltip can be placed in four positions: to the right, left, top, or bottom of the trigger. The tooltip defaults to showing to the top of its trigger.

If the tooltip does not fit on the screen using the set position, it will automatically reposition itself so the entire tooltip is shown in the viewport. In small viewports, the tooltip will shrink to fit the available viewport width.

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific guidelines

The tooltip trigger element must be focusable and support both keyboard and pointer interaction. Users must be able to:

Show the tooltip via keyboard focus or pointer hover

Hide the tooltip via keyboard blur, pointer leave, or the Escape key

Tooltip content is not exposed to assistive technologies by default. The trigger element must therefore provide an accessible name or description that matches the tooltip content:

Elements without visible labels
Use aria-label on the trigger element. The label serves as the primary accessible name and must match the tooltip text.

Elements with visible labels
Use aria-describedby on the trigger element to reference a description element that:

Remains in the DOM at all times

Contains the same text as the tooltip

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
