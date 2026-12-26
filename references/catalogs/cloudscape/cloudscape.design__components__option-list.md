# Source

https://cloudscape.design/components/option-list/?tabId=usage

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
Option list
Cloudscape Design System
Components
Option list
Option list

With Option list, you can let users choose one or more options from a list.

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
Published: November 18, 2026
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Use an option list to let users choose from a set of options, outside of a form. In forms, use radio group or checkbox instead.
Use an option list when selection is the main purpose. When selection is secondary to presenting content, use list instead.
Order the options by relevance. If there's no clear order, order them alphabetically.
Follow the guidelines for disabled and read-only states.
Don't
Don't place links or buttons inside options. Use list instead.
Don't use an option list in forms. Use radio group when users choose one option, or checkbox when they can choose several.
Features
General controls
Selection type

Single

Users can choose one option. Choosing another option replaces the selection.

Multi

Users can choose several options. Each option shows a checkbox to indicate its selected state.

Custom option rendering - optional

You can customize how options and group headers appear by providing your own rendering function. This allows you to add custom styling, layouts or additional content beyond the standard option format. Only use this if the default features don't fit your needs.

Options
Label

The label is the text displayed to users for each option.

Additional metadata - optional

Each option can show extra information to help users decide. Only use metadata that users can compare across options, such as storage size, RAM or operating costs.

The label tag is displayed on the right side to the label.

Descriptions can add extra information for a user to read and understand. They can also impede decision making if they’re not necessary to the interaction.

Icons are displayed on the left side of the label. View available icons in our iconography article.

Tags are used to display comparable metadata across options.

Groups

Options can be grouped into sections if there are clear categories among them. There can only be one level of nesting.

Disabled reason - optional

You can use a tooltip with a disabled option in the list to explain why this is unavailable.

States
Selected

The whole option is highlighted when it's selected. In multi selection, the checkbox is also checked.

Disabled

You can apply a disabled state to individual options or to a whole group. Users can still move through the list, but they can't select disabled options.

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

Keep option labels concise, typically from one to three words.

Descriptions

Use parallel sentence structure.

For example: All descriptions in the list should start either with verbs or with nouns. Don’t mix the two.

Keep in mind that text can grow by as much as three times its length when it's translated into other languages.

Disabled reasons

Follow the guidelines for short in-context disabled reasons.

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific guidelines
Keyboard interaction

The default keyboard functionality is to focus on the list and highlight the selected option, or the first option if none is selected. Use the up and down keyboard arrows to move the highlight from one option to another.

We support using the home and end keys to travel to the first and last options in the list respectively.

Press the enter or space key to select the highlighted option. In multi selection, pressing the key again deselects it.

When the focus is on the list, using the tab key will move the focus to the next element on the page.

Alternative text

Make sure to assign a label to the option list. If there is a visible element that you can reference by ID, such as the question the options answer, use the ariaLabelledby property. Alternatively, you can use the ariaLabel property to assign a label directly.

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
