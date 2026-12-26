# Source

https://cloudscape.design/components/modal/?tabId=usage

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
Modal
Cloudscape Design System
Components
Modal
Modal

A user interface element subordinate to an application's main window. It prevents interaction with the main page content, but keeps it visible with the modal as a child window in front of it.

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
Use an action button to act on the entire contents of a modal. For example: Save, Delete, Done, Cancel.
Use a flash message to confirm the result of committing modal data.
Use a modal primarily to confirm or cancel a choice. For example, deleting a resource.
Keep the text short and interactions to a minimum. Try to avoid scrolling content.
When the modal content can change dynamically, consider using top positioning or a custom size to prevent layout shifts.
Don't
Avoid tabs, or expanded sections in modal which overload the interface.
Never launch another modal from within a modal.
Do not chain together a sequence of modals. Instead of using a sequence of modals with multiple steps over multiple pages, use the multipage create flow.
Features
Overlay

A modal will tint the outlying content areas to indicate that they are blocked from user interaction.

Header

Provides a short summary of the requested user action.

Content

The area for modal content. Common content types of a modal are:

Alert and description to inform the consequences of the user actions, for example, in delete pattern to provide details of a delete action and in communicating unsaved changes to communicate unsaved changes.

Input fields and simple selects to create resource, for example, in create resource flow.

Tiles and description to facilitate comparison, for example, in density settings to compare content density modes and in split panel to compare display modes.

Checkboxes, radio groups, and toggles to change preference settings, for example, in collection preferences for table and cards.

Dismiss button - optional

Allows the user to dismiss the modal. Dismissing via the X icon is the same as canceling when more than one input or action is present in the dialog box. Hide it with hideDismissButton when the user must resolve the modal through one of the footer actions.

Scrolling content area

A scrolling viewport for content that overflows the visible area.

Footer

An area at the bottom of the dialog box for actions, such as Cancel, Create, Delete, or Save.

While form controls may be placed within the content area, actions that commit or cancel an operation should always be placed in the footer area.

Size

Sets the width of the modal. The default is medium. Max varies to fit the largest size. Other sizes (small/medium/large/x-large/xx-large) are fixed width. If the predefined sizes don't work for your use case, you can also set a custom width and height.

Position

Controls the vertical positioning of the modal. The default is center. Use value top to anchor the modal at a fixed distance from the top.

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
Header

Start with an active verb, where possible.

Don’t use terminal punctuation (period, colon, or similar).

For example: Delete channel

Description

Use one or two short sentences that describe the task. Use active voice instead of passive voice.

Keep text concise and to the point, because text can grow by as much as three times its size when it is translated into other languages.

Button

Don’t include Yes for buttons that confirm an action

For example: in a modal that prompts users to confirm a system reboot, use Reboot

Follow the writing guidelines for button.

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific guidelines
Roles and landmarks

The modal component comes with its own role attribute set to alert in order to announce it to screen readers. Don't add any additional roles yourself.

Alternative text

Provide alternative text for the X close icon according to the alternative text guidelines using closeLabel property.

For example: Close

Keyboard interaction

The default keyboard functionality is to focus the modal Close button when the modal is opened.

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
