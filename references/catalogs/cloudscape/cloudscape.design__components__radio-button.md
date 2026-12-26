# Source

https://cloudscape.design/components/radio-button/?tabId=usage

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
Radio button
Cloudscape Design System
Components
Radio button
Radio button

Radio buttons enable users to perform a single selection from a predefined set of options.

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
Published: November 20, 2025
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Use radio buttons when they are visually separated or located in different parts of the UI, but still conceptually linked. Otherwise, use the radio group when possible.
Only set as checked one radio button in the same radio group at a time.
Set either all or none of the radio buttons in a radio group as read-only.
When only two options are provided, use this component when a visible explanation via label and description for both options is needed. Use a toggle or checkbox instead if you need to explain only the active state of a boolean option.
If a radio button is selected and disabled, always disable the other radio buttons in the radio group.
Don't
Don’t use for options that take immediate effect, for example to switch between light and dark mode. Use a toggle instead.
Features
Label - optional

The label of the radio button.

Description - optional

Use the description to provide a broader explanation of the label.

States
Disabled

Use the disabled state when users cannot interact with the radio button and to prevent users from modifying the value.

Read-only

Use the read-only state when the radio button state is not to be modified by the user but they still need to view it.

Writing guidelines
Component-specific guidelines
Label

Do not include links in the label.

Description - optional

Do not include links in the description.

Accessibility guidelines
Component-specific guidelines
Alternative text

Provide a meaningful label for the radio button, and also a description if it’s necessary to fully understand the effects of choosing the option. If you don’t provide a visual label next to the radio button, use the component’s id to associate it to another label semantically for screen reader users.

Labels and descriptions

Radio button labels and descriptions are part of the clickable/focusable area of the control, so they should not contain interactive content (for example, links).

Semantic grouping of radio buttons

Radio buttons that belong to the same radio group should have the same value for the name attribute.

If the radio buttons are displayed next to each other, their common DOM ancestor should be a fieldset or have a value of radiogroup for its role attribute.

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
