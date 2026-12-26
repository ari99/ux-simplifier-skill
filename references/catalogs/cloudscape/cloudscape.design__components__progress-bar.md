# Source

https://cloudscape.design/components/progress-bar/?tabId=usage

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
Progress bar
Cloudscape Design System
Components
Progress bar
Progress bar

Informs the user about the progress of an operation with a known duration.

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
Use a progress bar for operations longer than 10 seconds with a foreseeable point in time for completion.
If the operation is contextual, place the progress bar in context of the element. If the operation is global or not related to a specific page element, place the progress bar in a flash message.
Display the matching result state once the operation has completed. Follow the guidelines for status indicator.
In case of transient errors, display a button for the user to retry the operation by using the result button.
When using the progress bar within a dismissible flash message, make sure that users understand the status of the operation even after the flash message has been dismissed. To do so, pair the operation with a contextual status indicator in, for example, a table cell or a key-value pair.
For operations on table items, use the progress bar in a flash message and place corresponding status indicators in the table cells.
When the operation is successful and the page reloads, remove the status indicator.
Don't
Don't use a progress bar for indeterminate actions. Instead, use a different feedback mechanism.
Don't use a progress bar for operations that consist of separate manual steps.
Don't use multiple progress bars to communicate the status of one operation.
Don't display the success state before the progress bar has reached 100%.
Features
Label

Short description for the operation in progress.

Description - optional

Use this field to give users more information about the operation. It can also show dynamic information. For example, it could be the name of the file that is currently being uploaded.

Bar

A visual element that displays the relative progress of the operation.

Percent completed

Displays the progress of the operation in percent.

Additional information - optional

Use this field to give users additional information about the operation.

For example: number of steps completed and remaining, time remaining, upload speed.

Result text

Short description of the outcome of the operation.

Result button - optional

A button for when the operation has finished. For example, this could be used for a retry button for a failed operation.

If you place the progress bar in a flash message, use the action button of the flash message rather than the built-in result button functionality.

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

Use complete sentences with periods, where possible. If space is limited, you can use a sentence fragment without a period.

For example:

Uploading file 2 of 5 (305.5 KB/s)

About 5 minutes remaining

Current rate 3MB/s

Uploading file 2 of 5 (305.5 KB/s). About 5 minutes remaining.

Label

Use clear, concise, consistent wording to explain the operation in progress.

Don’t use terminal punctuation.

For example:

Creating a database

Setting up a distribution

Description

Follow the writing guidelines for form field.

Percent completed

Use a numeric value paired with the percent sign (%). Use the format: [numeric value] %

Error and success messages

Follow the writing guidelines for error messages.

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific guidelines
Label

A progress bar should always be accompanied with a label.

Bar

The maximum width of the component should be approximately 800px for
optimal observability.

ARIA live regions

Result states by default sit in an aria-live region to notify screen readers about state changes.


About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
