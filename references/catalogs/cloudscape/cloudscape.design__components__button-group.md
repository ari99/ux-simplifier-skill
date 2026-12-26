# Source

https://cloudscape.design/components/button-group/?tabId=usage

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
Button group
Cloudscape Design System
Components
Button group
Button group

Enable users to perform an action from a group of buttons.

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
Published: June 18, 2024
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Display buttons for frequently performed actions as standalone items in the button group. Move other actions to the overflow menu.
Group related actions within the button group. This helps users distinguish between actions that are related to each other and standalone.
Use button group component in the generative AI chat bubbles.
Don't
Avoid adding arbitrary information in the action popovers. Use them to display success and error states only.
Avoid placing actions that require feedback via a popover in the overflow menu. Instead display these in the visible button group. For example, copy to clipboard action should be visible and not placed in the overflow menu.
Features
Icon buttons

Display icon buttons to enable users to perform specific actions. The icons used for buttons should be easy to understand without visible labels.

Toggle buttons

Display toggle buttons to immediately trigger binary, mutually exclusive actions and persist the action performed. For example, use a toggle button for thumbs up and down feedback actions.

Overflow menu

Display additional actions in an icon button dropdown. Actions in the dropdown do not support feedback via a popover.

Tooltip

Display the label associated with the action of a visible icon button in the tooltip.

Popover - optional

Display feedback associated with the action performed by the user in a popover using status indicators. For example, successfully copied content to the clipboard.

Grouped buttons - optional

Within the button group component, buttons for actions that are related to each other can be grouped. These groups are displayed with dividers to distinguish them from other actions.

Disabled reason - optional

You can use a tooltip with disabled icon buttons, toggle buttons or icon button dropdown to explain why the action is unavailable.

States
Disabled

Display a button in disabled state to prevent users from being able to act on it.

Loading

Display the button in loading state to inform users that the action is in-progress.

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
Button labels

Follow the writing guidelines for buttons.

Popover

Follow the writing guidelines for popover.

Toggle button

Follow the writing guidelines for toggle button.


Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific guidelines

Provide text for every button, group, and dropdown in the button group to ensure all elements have an accessible name.

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
