# Source

https://cloudscape.design/components/slider/?tabId=usage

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
Slider
Cloudscape Design System
Components
Slider
Slider

A slider enables users to select a value within a defined range.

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
Published: April 30, 2024
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Use sliders to adjust values within a defined range, such as storage capacity.
When providing a label for the slider, wrap it in a form field component.
For sliders with large ranges, or where a precise numeric value is required, always include an input (for continuous sliders) or select (for stepped sliders) that also controls the slider value. This helps users choose an exact value and avoid unintended selection. See step 2 of the wizard demo.
In stepped sliders, ensure there is enough space between tick marks. Tick marks are a useful affordance for understanding value increments, but when placed too close together they create clutter and can cause unintended selection.
Add reference values when displaying intermediary values along the slider is helpful. For example, in a slider with values from 0 - 100, it may be helpful to add reference values at 25, 50, and 75.
For ordinal sliders (for example, sliders with ranges in a series like None-Low-Medium-High), every step should have a reference value.
Don't
Don't use reference values to show information that is imperative for a user to make a selection, as they are not always visible on smaller viewports. Instead, use the description field of the form field or the help system. Reference values are meant to show supplementary information only. The only exception to this is the ordinal-value based use case. For example, a stepped slider with the values None, Low, Medium, High.
Don’t use reference labels for small numeric sliders. For example, a slider from 1-5 with reference labels 2, 3, and 4 will clutter the interface.
Features
Min and max

The min and max are the range of values that the slider can be moved between. They are shown at the beginning and the end of the slider. They are numeric by default, but can be formatted to other units or strings.

Steps - optional

Steps are used to indicate the granularity of the value. When a slider is stepped, only values that match the step interval are valid. For example, if a user is only able to control the storage space of a data warehouse in increments of 10 GB, use a step value of 10.

Reference values - optional

Reference values are supplemental labels shown below the slider. These should be used for helping the user choose a selection more quickly in sliders with large ranges or for ordinal sliders. For example, 25%, 50%, 75% or None, Low, Medium, High. These values are numeric by default, but can be formatted to other units or strings.

Tooltip

The slider has a tooltip that shows the value on hover or focus. This guarantees that the user knows exactly what value they have selected at any point.

States
Disabled

Use the disabled state when users cannot interact with the slider and to prevent users from modifying the value.

Invalid

Shows that there is an error with a value that the user entered into the slider.

Read-only

Use the read-only state when the slider is not to be modified by the user but they still need to view it.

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

See form field for guidelines around label, description, and error text when placing the slider inside a form field.

Keep reference label content short. There is not adequate space in the slider for lengthy descriptions. Instead, use the description field of the form field or the help system.

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific guidelines

The slider should have a clear and concise label that accurately describes its purpose.

If using a slider outside of a form field, always provide an ariaLabel. Inside a form field, the slider will automatically receive an ariaLabelledby unless specifically overridden.

Provide an ariaDescription when a slider has formatted reference values. For example, for a slider with reference values of None, Low, Medium, High, provide the ariaDescription "From None to High".

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
