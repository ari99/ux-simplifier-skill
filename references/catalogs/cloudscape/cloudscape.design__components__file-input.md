# Source

https://cloudscape.design/components/file-input/?tabId=usage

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
File dropzone
File token group
File input
File upload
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
File uploading components
File input
Cloudscape Design System
Components
File uploading components
File input
File input

A trigger that allows users to select one or more files to upload.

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
Published: November 13, 2024
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Use only when the file upload can’t be used. For example, in prompt input.
Use in combination with file token group and file dropzone to build a custom file uploading experience for users.
Use paginated tables to display large number of files, or a folder containing several files.
When allowing users to upload files, consider browser performance and usability. If multiple files are uploaded, consider batching or staggering uploads to improve user experience.
Don't
Don’t use without having a representation of the uploaded files, such as the file token group or table with file data, in close proximity.
Don’t use without a file dropzone.
Features
Variant

There are two types of file inputs:

Button - Button file inputs have text and should be used in most cases.

For example, inside a file dropzone: Choose files

Icon - Icon file inputs do not have accompanying text. Use when space does not allow for a button file input.

For example, in the secondary actions slot of a prompt input

Single file upload

Use to limit the selection to a single file for upload. Any additional file will replace the existing file.

Multiple files upload

Use to allow the selection of multiple files for upload. Additional files will be added to existing files.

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
Button

Use action verbs that reflect the goal of the selection.

Use this text: Choose file (single) or Choose files (multiple)

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific guidelines

By default, the file input’s text will be used as the aria label. If you are using the icon variant and the component does not have visible text, define a separate aria label.

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
