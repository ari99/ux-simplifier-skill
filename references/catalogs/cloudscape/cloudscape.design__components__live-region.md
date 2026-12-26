# Source

https://cloudscape.design/components/live-region/?tabId=usage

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
Live region
Cloudscape Design System
Components
Live region
Live region

A non-visual component used to announce page changes to assistive technology.

Get design library
Browse code
Playground
API
Testing
Usage
On this section
General guidelines
Writing guidelines
Accessibility guidelines
About this page
Published: October 23, 2024
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Provide a clear and succinct message for the live announcement (1-2 sentences).
Consult the development and accessibility guidelines for the relevant component on when to use the live region alongside Cloudscape components.
Don't
Don’t place interactive elements including links or buttons inside the live region component. Move focus to the interactive element instead.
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

Use clear and concise sentences (1-2 sentences).

Accessibility guidelines

Don’t place interactive elements including links or buttons inside the live region component. Live announcements are made without any page context, so screen readers users wouldn't have details on how to locate interactive elements placed inside the live region.

Only place text or non-semantic elements (such as div or span) when using the children slot. Elements labelled using aria-label, aria-labelledby, or alt will not be included in the announcement message.

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
