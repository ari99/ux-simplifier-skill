# Source

https://cloudscape.design/components/calendar/?tabId=usage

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
Calendar
Cloudscape Design System
Components
Calendar
Calendar

With the calendar component, users can select dates.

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
Published: September 11, 2022
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Only use the calendar when the date picker cannot be used.
Only use the calendar in combination with a date input.
Follow the guidelines for disabled and read-only states.
Features
Embeddable calendar

The embeddable calendar component is a visual grid that allows users to choose a date using a mouse or keyboard.

Each date in the grid can have any of the following states:

Selected: The day or month that has been chosen by the user or provided as a default.

Disabled: Days or months that cannot be selected by the user.

Disabled with reason - You can use a tooltip with disabled days or months to explain why they are unavailable.

Current: The current day or month. This is set by the calendar component.

Inactive: Trailing days of the next or previous month. These dates are set by the date picker component and can be selected by the user.


Granularity

Day picker

Used to select a day within a calendar year by choosing a day from the calendar grid.

Month picker

Used to select a month within a calendar year by choosing a month from the calendar grid.


Selected date

The selected day or month is the currently selected date value. It can be chosen by the user, or you can provide a value as a default. This date appears in the calendar in the selected state.

Disabled date - optional

An disabled date is any dates that cannot be selected by the user. Disabled dates appear in the calendar in the disabled state.

Use disabled dates to reinforce constraints for dates that will not be accepted. For example, if an acceptable date can only be in the future, you could make days or months prior to the current date disabled.

Start of the week - optional

Start of the week determines which day denotes the first day of a week. This value is automatically determined from the locale, so in most cases you don’t need to supply it.

Locale - optional

The locale determines the language used in the calendar, for example month and day-of-week names.

The calendar automatically determines the locale from the page and browser, so in most cases you should not need to supply it.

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

Disabled reasons

Follow the guidelines for short in-context disabled reasons.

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
