# Source

https://cloudscape.design/components/file-token-group/?tabId=usage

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
File token group
Cloudscape Design System
Components
File uploading components
File token group
File token group

A collection of uploaded files displayed as tokens.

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
Use only when the file upload cannot be used. For example, with prompt input.
Use in combination with file input and file dropzone to configure the file uploading experience for users.
By default, tokens stack vertically to allow for easy scanning. In layouts where more compact, horizontal tokens would be beneficial, use horizontal alignment. For example, in the prompt input.
Features
File metadata

File metadata helps the user to validate and compare the files selected. Choose the most relevant file metadata to display, based on your use case. The types of metadata that can be displayed per file are:

Name (each file name). This should not include path information.

Size (expressed in bytes) - optional

For example, KB (kilobyte), MB (megabyte), GB (gigabyte).

Last modified date - optional

Image thumbnail - optional

Alignment

By default, tokens stack vertically to allow for easy scanning. In instances where compact tokens would be beneficial, horizontal stacking can be used instead.

Token truncation - optional

By default, all file tokens are visible. If you expect the majority of users to upload a small number of files, you can choose to include token truncation. If you know how many files are typically uploaded, hide file tokens above that number. To toggle the visibility of the tokens, users can trigger the show/hide link, which shows or hides the tokens.

States
Invalid

Shows that there is an error with a file that the user has uploaded.

Warning

Indicates a condition regarding a file, which doesn't generate an error, but requires user attention.

Loading

Shows a loading spinner when a file is in the process of being uploaded.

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

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Alternative text

Specify alternative text for the remove icon in the tokens.

For example: Remove file.

When there are multiple files, include the specific file index. For example: Remove file 1.

Announcing files uploading

When uploading files, set the loading property per file token, and use the live region component to announce the loading state. When uploading multiple files, use a single announcement message, for example: "Uploading 2 files".


About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
