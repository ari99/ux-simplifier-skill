# Source

https://cloudscape.design/components/key-value-pairs/?tabId=usage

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
Key-value pairs
Cloudscape Design System
Components
Key-value pairs
Key-value pairs

Key-value pairs are lists of properties (labels) followed by their corresponding values.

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
Published: July 10, 2024
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
If the label isn't sufficiently describable in a single line, provide the user with assistance with an info link that opens the help panel with more information.
Use hyphen (-) for any empty values.
Place a title above groupings of similar key-value pairs to help the user understand the relationship of the group of pairs.
Values may contain icons. Acceptable icons are status indicators and the external link icon. Status indicators are left-aligned, and external link icons are to the right of the end of the text.
Don't
Don't collapse or truncate data using ellipses (...) or other characters; always show the full string for both label and value.
Don't use key-value pairs to display read-only controls in forms. Instead, follow the guidelines for disabled and read-only states.
Features
Layout

The layout is based on our column layout, and can have between one and four columns. The types of layout are:


Default layout: Key-value pairs are displayed without any additional visual grouping.

Group layout: Multiple key-value pairs can be visually grouped within columns.

Combined layout: Both default and group layouts can be utilized within the same area, providing flexibility in data presentation.

Label

A descriptor used for the key-value pair property (label) that identifies the corresponding value.

Value

The value of key-value pairs can be any elements, but recommended patterns include:


Text string or number: For example, the distribution ID.

Status indicator: For example, to show the status of a task, failed or successful.

Link: For example, linking to a resource to view more details.

Copy to clipboard: For example, copying a ARN. Use inline copy to clipboard variant to enable users to quickly copy a string of text.

Progress bar: When using a progress bar to inform users of an operation within a value, ensure only one label is used, either on the key-value pairs or on the progress bar component.

Info link - optional

Next to the label, an additional info link can be displayed to provide further information. Follow the guidelines for info link.

States
Loading

The state of the value while the data is being loaded before being displayed. Follow the guidelines for spinner.

Empty

The state of the component when there is no value to display. Use hyphen (-) for any empty values.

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

Keep labels concise, at most 1-3 words.

Titles

Place a title above groupings of similar key-value pairs to help the user understand the relationship of the group of pairs.

Follow the writing guidelines for header.

Links

Follow the writing guidelines for link.

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific guidelines
KeyValuePairs

Wrap interactive values within Info link keys in a Box component with a padding set to top: "xxs" to meet minimum click target requirements, preventing accidental mis-clicks.

Icons

Follow the accessibility guidelines for icon.

Links

Follow the accessibility guidelines for link.

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
