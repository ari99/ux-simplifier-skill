# Source

https://cloudscape.design/components/panel-layout/?tabId=usage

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
Panel layout
Cloudscape Design System
Components
Panel layout
Panel layout

Allows two panels of content to be displayed side by side.

Get design library
Browse code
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
Published: January 6, 2026
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Enable resizability if the user might want to control the relative panel proportions.
Offer an alternative layout for narrow viewports, for example using container queries.
Features
Content areas

A panel layout consists of two content areas: a panel and a main content area.

Main content

The primary content of the panel layout.

Panel

The secondary panel. This can be a fixed size, flexible between minimum and maximum size, or resizable by the user.

Panel variants

The panel has two style variants:

panel: styled as a solid panel with border dividing it from main content.

custom: no styling is applied. You should provide your own styling to distinguish the panel from the main content, for example a container.

Resizability - optional

The panel can have an optional resize handle, allowing the user to resize it between defined limits.

Scrollability - optional

The main and secondary panels become scrollable if their content overflows the available space.

Scrollable panels clip all overflowing content, such as focus rings of interactive elements that are close to panel borders, and constrain the space available for dropdowns. If you use this feature, make sure there is enough padding between such elements and the panel edge, and consider rendering dropdowns inside portals if necessary.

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

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific accessibility guidelines

When scrollability is enabled, make sure that the content in the panels is reachable with the keyboard. If there are no natively focusable elements (for example, links or buttons), you should wrap the contents in an explicitly focusable element. See the playground for examples for how to do this.

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
