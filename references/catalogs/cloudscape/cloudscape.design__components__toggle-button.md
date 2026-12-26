# Source

https://cloudscape.design/components/toggle-button/?tabId=usage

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
Toggle button
Cloudscape Design System
Components
Toggle button
Toggle button

Enables user to toggle between two actions / states.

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
Published: August 2, 2024
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Use to immediately trigger binary, mutually exclusive actions like saving or favoriting.
Always use an icon. Use an outline icon for the not pressed state, and switch to filled icon for pressed state.
Maintain a consistent button label for all button states. For example: Save for both the pressed label and not pressed label.
Don't
Don’t use a toggle button for actions that affect system-wide settings, such as turning a group of elements on or off, or UI such as light mode or dark mode. Instead, use toggle.
Don’t use a toggle button to change the way a piece of content or data is formatted on the page. Instead use segmented control.
Don’t use for options that require descriptions to understand the implications of both the pressed and not pressed states. Use a radio group or tiles instead.
Don't use a toggle button in a form. Follow selection in forms guidelines.
Features
Variant

There are two types of toggle buttons:


Normal toggle button: The normal toggle button features an icon and an optional label. Use this when a standalone icon is not clear enough for users.

For example: a heart icon with label Save.

Icon toggle button: A toggle button that features an icon only with no button border. These buttons should be clear enough without text. If you feel like the icon can't clearly convey it's use without text, use the normal toggle button instead with a supporting label.

For example: a toggle button for favoriting a menu item with the star and star-filled icon.

Icons

Icons are used to reinforce toggle button states by using both outline and filled versions.

For example: a toggle button that has been pressed could be represented by the star-filled icon, while a toggle button that has not been pressed could be represented by the star icon. Follow the guidelines for iconography.

Disabled reason - optional

You can use a tooltip with disabled toggle button to explain why the action is unavailable.

States
Pressed

Use the pressed state to communicate that the button’s action is activated. Selecting a toggle button in its pressed state returns button to a not pressed state.

Not pressed

Use the not pressed state to communicate that the button’s action is not activated. Selecting a toggle button in its not pressed state turns toggle button to a pressed state.

Loading

When a toggle button is selected, a loading state may be used to inform users of a pending request. In this scenario, the loading state informs users about the pending request by swapping icon with spinner and disabling the toggle button until the request is complete.

Disabled

Use the disabled state to prevent the user from initiating an action, or when a user still needs to perform an action to activate an item.

You can use a tooltip with disabled toggle button to explain why the action is unavailable.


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

Maintain a consistent button label for all button states.

For example: Save for both the pressed label and not pressed label.

Follow writing guidelines for button.

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific guidelines
Alternative text

Provide alternative text with the ariaLabelproperty if there is no button text or if you are conveying additional information through means other than text.

The accessible button name should be unique on the page whenever possible. For example a repeated favorite button should indicate what a user is favoriting. In cases where this is not possible, be sure that there is an additional mechanism for disambiguation, such as a named group.

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
