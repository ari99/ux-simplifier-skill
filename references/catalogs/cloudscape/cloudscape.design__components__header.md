# Source

https://cloudscape.design/components/header/?tabId=usage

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
Header
Cloudscape Design System
Components
Header
Header

Summarizes the content that's displayed under it and provides a space for optional action buttons.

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
Published: June 10, 2020
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Use h1 for page headers, h2 for container headers, and h3 for other sections or subsections.
Use header variants according to their importance and information hierarchy.
Include action stripes if users can perform actions on the content below, such as tables, card views, detail pages, and containers.
Features
Variant

The header component is available in three sizes: h1 (page level), h2 (container level), and h3 (section level).

Title

A title is a piece of text that summarizes the content below.

Description - optional

Since descriptions in the UI directly impact content density, only share information necessary for the user to inform their action in the corresponding section or element. Ensure that links in the description use the primary link variant.

Follow UX guidelines and writing guidelines for description content in help system.

Buttons - optional

Add actions as buttons or button dropdowns if users can perform actions on the underlying content. For multiple button elements, use the space between component to properly space the buttons from one another.

Order of actions

The order of buttons is important when action is required on a data set. It follows the order of major actions that can be performed on items.

Place buttons in this order: View details, Edit, Delete, Create [resourcename].

Add other action buttons between the Edit and Delete buttons.

Add other Create buttons between the primary Create button and the Delete button.

Place status actions at the far left in the action stripe.

For example: Deactivate, Activate, Status 3, View details, Edit, Delete, Create [resourcename], and so on.

Number of actions

For less than five actions, use individual buttons.

For example: Delete

For five or more actions, use a button dropdown to collapse non-primary actions.

On mobile viewports with more than one non-primary action, consider moving these actions into a button dropdown to conserve space. For more information on responsive behavior, see responsive design.

Pagination and preferences

When a table does not have filtering or header actions, place pagination and collection preferences components in the actions slot, instead of the corresponding slots on the table. If using both, use a space between component to properly space them.

This will ensure that there is no unused space in the table header.

Counter - optional

The counter is a number next to the title that shows the total number of items in a collection. If a selection is active, such as in a table or cards, the counter should also show the total number of items selected.

The number of selected items are listed before the number of total items, using a forward slash (/) to separate the two values. Use the format: ([number of selected items]/[number of total items])

For example: (1/150)

For item counters in tables, follow the guidelines.

Info - optional

The area to render an info link. Use an info link on h1 headers to display default page-level help panel content.

For more information about using the help panel, follow the guidelines for help system.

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
Title

Keep headings short. Aim for a maximum of three words.

Don’t use terminal punctuation.

Use action words and present-tense verbs.

For example:

Get started

Create resource

Description

Descriptions should have end punctuation, with the only exception being if a description ends with an external link icon, which should not have a period after it.

Follow UX guidelines and writing guidelines for description content in help system.

Actions

Use the generic titles for the Read, Update, and Delete actions:

View details

Edit

Delete

For most create actions, use the format: Create [resourcename]. You can use a different verb where appropriate.

For example:

Create bucket

Activate zone awareness

Launch instance

Don’t include articles (a, an, or the) in button labels.

Follow the writing guidelines for button.

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific guidelines
Info links

Info links (that is, <Link variant="info">) within a header component automatically have the header title appended to their accessible name. If this doesn't sufficiently describe the purpose of the link, provide additional context via an `ariaLabel`.

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
