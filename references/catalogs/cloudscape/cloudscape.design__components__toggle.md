# Source

https://cloudscape.design/components/toggle/?tabId=usage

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
Toggle
Cloudscape Design System
Components
Toggle
Toggle

Toggles enable users to turn an option on or off, and can result in an immediate change.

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
Writing guidelines
Accessibility guidelines
About this page
Published: May 4, 2020
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Use for an option that takes effect immediately, for example toggling versioning on an S3 bucket to enable or disable the storage of multiple versions of objects.
Use for options that turn a group of elements on or off, for example progressive disclosure of form elements.
Use when a description of the selected (on/activated/enabled) state is sufficient to understand the implications of the option. Use tiles or a radio group if you need to explicitly describe both the on and off states, for example to describe cost or performance implications.
Follow the guidelines for selection in forms.
Don't
Don’t change the label depending on the switch state. Use a radio group instead, and display labels and description for both states.
Don't use a toggle for options that are activated at form submission, such as an acknowledgement of EULA or Terms and Conditions. In this case, use a checkbox.
Don’t use for options that require descriptions to understand the implications of both the on and off states. Use radio group or tiles instead.
Don’t label a toggle as optional. When the user submits a form with a toggle, they make a binary choice for that option, either on or off.
Don’t use a toggle to turn groups of options on and off that contain other toggles. Instead, use checkbox, radio group, or tiles for the group of sub-elements.
Don’t hide the label for toggles in read-only state.
Features
Label - optional

A short description of the toggle.


Description - optional

A description can be used to define or provide additional context on the toggle.

States
Disabled

Use the disabled state when users cannot interact with the toggle and to prevent users from modifying the value.

Read-only

Use the read-only state when the toggle is not to be modified by the user but they still need to view it.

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
Labels

Follow the guidelines for selection in forms.

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific guidelines
Alternative text

Provide a meaningful label for toggles through the label property.

The label should not change when the toggle state changes.

Follow the guidelines for associating multiple toggles with a single form field and to point to hint and error text, in the API section.


About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
