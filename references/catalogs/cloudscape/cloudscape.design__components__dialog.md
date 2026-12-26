# Source

https://cloudscape.design/components/dialog/?tabId=usage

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
Dialog
Cloudscape Design System
Components
Dialog
Dialog

With Dialog, you can present a non-modal interaction.

Get design library
Browse code
Looking for a blocking interaction?
Use Modal when users must complete or dismiss an interaction before returning to the page.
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
Published: September 22, 2026
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Use a dialog to ask a user for a response, input, or decision when the rest of the page can stay available. If the user must respond before continuing, use a modal instead.
Place the dialog next to the content it refers to. For example, above the prompt input when a generative AI response needs authorization or additional information from a user.
Don't
Don't use a dialog to display an item or artifact that doesn't request anything from the user.
Don't chain a sequence of dialogs or launch a dialog from within a dialog. If a dialog contains a multi-step flow, use compact pagination inside the dialog to navigate between steps.
Features
Header

Use the header to state what's being asked of the user.

Header actions - optional

Add controls that relate to the dialog itself, placed before the dismiss button. For example, a compact pagination for a multi-page form.

Content

The area for the dialog's primary content.

Footer - optional

An area for actions that commit or cancel the request, such as Submit, Allow, or Skip. Form controls can sit in the content area, but actions that commit or cancel an operation always belong in the footer. If empty, the footer isn't displayed.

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

Component-specific guidelines
Roles and labels

The Dialog component sets its role attribute to `dialog` and uses the header as its accessible name. Don’t add another role or accessible name.

Alternative text

Provide alternative text for the close button using `i18nStrings.dismissAriaLabel`. This string is automatically provided when the application uses `I18nProvider`.

Keyboard interaction

When Dialog opens, focus moves to the first focusable element. If header actions are present, focus moves to the first focusable header action. Otherwise, it moves to the close button.

Focus isn’t trapped, so users can move between Dialog and the surrounding page. Pressing Escape dismisses Dialog. When Dialog closes, focus returns to the previously focused element if it still exists.

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
