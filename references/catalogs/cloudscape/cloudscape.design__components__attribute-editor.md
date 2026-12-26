# Source

https://cloudscape.design/components/attribute-editor/?tabId=usage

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
Attribute editor
Cloudscape Design System
Components
Attribute editor
Attribute editor

With the attribute editor, users can create, edit, and delete attributes.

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
Published: May 4, 2020
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Adding and removing an attribute row should always be the result of a user action. Always provide buttons for these actions.
Use attribute editor only in create or edit flows.
When disabling the Add button, always use additional information to communicate the reason for the button to be disabled.
Always provide a label for each attribute definition. Labels are used as accessible names for screen readers and provide visible context.
Always provide a mechanism to unhide the Remove button.
Don't
Don't use Save or Cancel buttons in the attribute editor for creating or editing items. Use these buttons only for the overall create or edit flow.
Don't use additional information to show generic constraints or tips. Instead, use the help panel for this information.
Features
Defining attributes

Users can specify up to six attributes per row. Each attribute is described by a label.

Labels

Attribute labels are visible or hidden depending on the size of the container:

When the attribute editor is in a large container, labels are hidden after the first row.

When the attribute editor is in a small container, labels are visible on every control so that context isn’t only supported by placeholder text.

Follow the guidelines for form field labels.


Info link - optional

Use the info link inform your users about the specific rules and constraints that are applied to keys and values for your application. Follow the guidelines for info link.

Controls

You can edit attribute values using all standard controls including, input, autosuggest, select, multiselect, date picker, button, radio group, and others. By default, controls have columns of equal widths. More complex layouts can be achieved by defining custom widths for each control.

Placeholder

Placeholder text helps users understand what should be entered in a field. It provides additional information for controls when the label is no longer visible. For example: Enter key


Adding attribute rows

By using the Add button, users can add as many attribute rows as they need.

Removing attribute rows

Users can remove attribute rows with the Remove button. When all of the rows are removed, the attribute editor is in an empty state.

The Remove button can be hidden, preventing users from removing rows.

Make sure to include a mechanism to unhide the Remove button.

Constraint text - optional

Constraint text is a line of text explaining the requirements and constraints of the value control.

Constraints can change based on the user’s selection of the key control. Place constraint text below the value control. Follow the constraint guidelines in form field.

If the same constraints apply to all value controls, place constraint text below the value control in last row.

Additional information - optional

Use the additional information text to specify the number of attributes that can be added before reaching a limit. This text is displayed below the Add button.

When the attribute limit is reached, make the Add button inactive.

When the attribute limit is exceeded, disable the Add button and display a message explaining the type of issue that occurred.

Validation

Validation happens per field. Follow the guidelines for validation.

Empty state

An empty state is the state of the attribute editor when all rows are removed.


When a users initiates a creation flow or an editing flow, don't display an empty state by default. Instead, display the first attribute row. This prevents an additional step for the user.

Row actions

When additional in-context actions are needed (for example duplicate, move up, move down), use a button-dropdown with main action. When reducing visual noise and optimizing content density is a priority, use the icon button dropdown .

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

When providing information on the number of available attributes to add use the format: You can add up to [number] more [object(s)].

For example:

You can add up to 30 more headers.

You can add up to 1 more header.

If no attributes have been added, use the format: You can add up to [number] [object(s)].

For example: You can add up to 50 headers.

When the limit for attributes is reached, use the format: You have reached the limit of [number] [object(s)].

For example: You've reached the limit of 50 headers.

Labels

Follow the writing guidelines for form field label.

Info links

Follow the writing guidelines for info links.

Button

For button labels, use one of two formats:

[Verb][object] For example: Add new header

[Verb] For example: Remove

Follow the writing guidelines for button.

Removing attribute rows

When a row is marked for removal, inform the users about the consequences of this action. For example: After you save changes, this header is removed.

Placeholder text

Follow the writing guidelines for placeholder text.

Autosuggest

Follow the writing guidelines for autosuggest.

Select

Follow the writing guidelines for select.

Empty state

Follow the writing guidelines for empty states.



Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific guidelines

When "Add new item" is activated
Set focus into the first newly created field.

When "Remove" is activated
Set focus on the next attribute input in the list, or the last one if there is only one remaining. If the user has just removed the last item, set focus onto the “Add new item” button.

When using custom row actions
Set the focus to an appropriate target after an action is taken. For example, for a "Move down" action in a button dropdown, set the focus onto the button dropdown for the moved item in its new position. For button dropdown with a main action, choose between focus to focus the main action or focusDropdownTrigger to focus the dropdown depending on where the action was triggered from.

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
