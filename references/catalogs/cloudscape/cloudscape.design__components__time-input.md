# Source

https://cloudscape.design/components/time-input/?tabId=usage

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
Time input
Cloudscape Design System
Components
Time input
Time input

A form element in which a user can enter an absolute time value.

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
Use time input in forms, such as in create flow and edit flow.
Always use placeholder text to show the required input format, and use constraint text to show any constraints.
Follow the guidelines for disabled and read-only states.
Don't
Don't use a time input for fields that require relative timestamps, such as in 30 mins. Instead, use input or select.
Don't add logic for time formatting, rely instead on the default behavior for colon insertion and capped values for hours, minutes and seconds.
Features
Format

Specifies the granularity with which the time should be entered. For example: hh:mm for hours and minutes,
or hh:mm:ss if the user should also enter seconds. Colons are populated automatically and are used to separate the units.

Constraint text - optional

Use constraint text for time input constraints, such as accepted time format. You can use 12 or 24-hours format.
By default the time input is set to 24-hours format. We recommend working with your localization team
to format times tailored to the customer's region.

Placeholder

Use placeholder text to indicate the time format granularity. For example: hh:mm for hours and minutes,
or hh:mm:ss if the user should also enter seconds.

Follow the guidelines for the input component for other features.

States
Disabled

Use the disabled state when users cannot interact with input and to prevent users from modifying the value.

Read-only

Use the read-only state when the input data is not to be modified by the user but they still need to view it.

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
Label

Always include a label to specify what the absolute time value is for.

Use descriptive labels, such as the name of the resource or process.

For example: Maintenance window start time or API expiration.

Don't use timestamp to label fields for time inputs.

Follow the writing guidelines for form field.

Description

Avoid directive text that states the obvious, such as Enter a time.

Follow the writing guidelines for form field.

Constraint text

Show the accepted time format. For uniformity, we recommend to use the 24-hour format.

For example: Use 24-hour format.

Follow the writing guidelines for form field.

Placeholder text

Show the accepted format using lowercase for times.

For example: hh:mm:ss

Follow the writing guidelines for input.

Error text

Follow the general guidelines for validation.

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
