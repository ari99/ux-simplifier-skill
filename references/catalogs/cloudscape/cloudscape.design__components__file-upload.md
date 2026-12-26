# Source

https://cloudscape.design/components/file-upload/?tabId=usage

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
File upload
Cloudscape Design System
Components
File uploading components
File upload
File upload

File upload is a form element. Users can use it to select one or multiple local files to upload. The files can then be uploaded upon form submission or processed further in the browser.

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
Published: April 20, 2023
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Use constraint text to indicate the file constraints upfront.
Use last modified date and image thumbnail file metadata sparingly. Use those types of metadata if they are key to compare and distinguish between files.
Use single file upload or multiple files upload appropriate to your use case.
Features
Single file upload

Use to limit the selection to a single file for upload from the user's local drive. The file is displayed as a token and can be removed.

Multiple files upload

Use to allow the selection of multiple files for upload from the user's local drive. The files are displayed as tokens and can be removed individually.

Label

Use the label to describe the file type or its purpose. Follow the guidelines for form field. For example: User data

Description - optional

Use the description to state what the action will do in the context for the form. Follow the guidelines for form field. For example: The files selected will be uploaded to this S3 bucket.

Hint text - optional

Include all constraints that the file must match in the hint text, such as size or file type. Make sure to specify and implement validation for which file types are acceptable. Activate or deactivate non-compliant files in the folder window. Follow the guidelines for form field.

Drag-and-drop

Allows users to drag-and-drop files cross-app to upload single or multiple files.

File metadata

File metadata helps the user to validate and compare the files selected. Choose the most relevant file metadata to display, based on your use case. The types of metadata that can be displayed per file are:

Name - each file name. This should not include path information.

Size - expressed in bytes. For example, KB (kilobyte), MB (megabyte), GB (gigabyte).

Last modified date

Image thumbnail

Token

Tokens display file metadata and allow for individual removal. Tokens stack vertically, aligned with each other, to allow for easy scanning.

Token truncation - optional

By default, all file tokens are visible. When most users will upload a small number of files, but some users will upload many files, you can choose to include token truncation. If you know how many files are typically uploaded, hide file tokens above that number, so most users will see all file tokens. To toggle the visibility of the tokens, users can trigger the show/hide link, which shows or hides them.

Validation

There are two types of validation for the file upload component, which are frequently used together:

File specific validation messages

Show inline file error and warning messages that are related to individual file tokens.

For example: The file size exceeds the limit. Accepted file size is 250 KB max.

Form level validation messages

Show form level errors and warning messages that do not specifically relate to individual file tokens.

For example: The combined file size can not exceed 200 MB.

After selection, the upload of the files is completed only when the user submits the form that contains the file upload component. For detailed information about how to communicate error and success messages after the form submission, see create flow or edit flow.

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
Labels

For example: User data.

Follow the writing guidelines for form field.

Descriptions

For example: The files selected will be uploaded to this S3 bucket.

Follow the writing guidelines for form field.

Hint text

A line of text explaining the requirements of the files.

For example: The file must be .jpg or .png. 500 KB max file size.

Follow the writing guidelines for form field.

Button

Use action verbs that reflect the goal of the selection.

Use the format: Choose file[s]

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific guidelines
Alternative text

Specify alternative text for the remove icon in the tokens.

For example: Remove file.

Or when there are multiple files include the specific file index. For example: Remove file 1.

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
