# Source

https://cloudscape.design/components/control-group/?tabId=usage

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
Control group
Cloudscape Design System
Components
Control group
Control group

With the control group, users can enter one value or condition that's made up of several related controls.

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
Published: October 30, 2026 | Last updated: October 15, 2026
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Use a control group when several controls together define one value or condition. For example, a filter clause made of a property, an operator, and a value.
Group only the controls that are needed to define that value or condition.
Always provide one visible label that names the group as a whole.
To show validation messages, wrap the control group inside a form field.
To let users edit a list of attributes such as tags, use the attribute editor with includes validation for each field.
Don't
Don't use controls other than input, autosuggest, select, multiselect with inline tokens, and segmented control.
Don't use a control group to place unrelated fields in one row. Use separate form fields instead.
Don't use read only controls within the control group.
Don't mark individual controls as invalid or in warning. Use form field validation to apply it to the whole group instead.
Features
Controls

A control group combines related controls into one unit, which appear visually attached to each other. You can use these controls: input, autosuggest, select, multiselect, and segmented control.

Label - optional

A label associated with the control group, for example "Metric".

Form field label
When used in forms, wrap the control group in a form field. This provides a label above the controls along with a description and validation.

Inline label
When used as a filter, use the inlineLabelText property to display a label inline. This helps to minimize the vertical space.

Button - optional

An icon button displayed after the controls. Use it for an action that applies to the whole group. For example, a remove icon that deletes a filter clause.

Direction

Control group component supports two directions: horizontal and vertical. By default, the controls stack vertically when there isn't enough horizontal space, for example on small screens. You can also set the control group to always stack, for example, to keep the same layout across several control groups on a page, via direction property.

States
Validation

Use validation to display error or warning messages. Validation applies to the control group, wrap the control group in a form field. Refer to validation guidelines for further details on its usage in forms.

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

Use a noun or a short noun phrase that describes the value or condition as a whole.

For example: Filter, Metric, Aggregation

Follow the writing guidelines for form field labels.

Placeholder text

Use placeholder text to give context to each control.

For example: Choose a property, Enter a value

Follow the writing guidelines for placeholder text.

Error text

Write one error message for the whole control group.

If one control causes the error, name that control.

For example: Value is required.

If a combination of values causes the error, explain which combination isn't valid.

For example: The operator isn't supported for this property.

Follow the writing guidelines for form field error text.

Controls

Follow the writing guidelines for input, autosuggest, select, multiselect, and segmented control.

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific guidelines

A control group displays only one visible label. Give each control its own ARIA label that describes its purpose.

For example: Property, Operator, Value

If the control group has no visible label, give the group an ARIA label.

Give the icon button an ARIA label that describes the action. If several control groups on a page have the same button, make each ARIA label unique.

For example: Remove filter 1, Remove filter 2

When the button removes a control group, move focus to a logical next element. For example, the first control of the next group, or the button that adds a new group.

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
