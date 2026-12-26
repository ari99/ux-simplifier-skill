# Source

https://cloudscape.design/components/tree-view/?tabId=usage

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
Tree view
Cloudscape Design System
Components
Tree view
Tree view

A hierarchical list of nested items.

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
Published: July 14, 2025
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Use inline icon, link buttons, and inline icon button dropdown to display contextual actions to complement the paddings in a tree item.
Consider using horizontal scrolling for trees with several levels of nested items by specifying a minimum width on the container. This will help users read through the content better compared to extremely wrapped items.
Don't
Avoid having icons in icon slot for select items. Either add icons to all items, or none. This will help with consistency of tree layout.
Avoid using horizontal scrolling in tree view when there are buttons present in the actions slot.
Don’t use a tree view for non-hierarchical display of items, use a list instead.
Don’t use a tree view for a flat list of steps without hierarchical sub-steps, use the steps component instead.
Don’t use a tree view to show or hide information for a standalone item. Use an expandable section instead.
Don’t use a tree view to show tabular information with nesting. Use a table with expandable rows instead.
Features
Tree item

With children
Items in a tree with one or more related child items. This item can be expanded or collapsed to reveal or hide child items.

Without children
Items in a tree without related child items. The item cannot be expanded or collapsed.


Keyboard navigation

This feature is built-in the tree view. It makes all tree view items navigable with the keyboard and ensures the entire tree view has a single tab stop. This allows keyboard users to efficiently navigate past the tree view without needing to tab through every interactive item.

Only use the following interactive elements in tree view items: button, button dropdown, toggle button, link, popover.

Content

The content that identifies a tree item, such as a label, to ensure proper context for users. The content can include text, link, and status indicator. For example, a link to the resource name.

Icon - optional

The leading icon in a tree item. For example, display a folder icon before the name of a folder in a tree item to help users understand the content type.

Secondary content - optional

Additional details about a tree item displayed below the content. For example, description text related to the content in the tree item.

Wrap secondary content with a box and use small font and text-body-secondary color. If there is an icon, ensure the small size is used.

Actions - optional

Actions related to an individual item. Display inline icon or link buttons for individual actions, and inline icon button dropdown for list of related actions. Refer to in-context actions for more guidelines.

Expand toggle icon - optional

Change the icon for expand toggle as per the needs of the use case. By default, caret icon is displayed.

Connector lines - optional

A secondary visual affordance that helps highlight visual hierarchy across related tree items.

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

Provide alternative text for the tree view. Use either ariaLabel or ariaLabelledby to give the tree view a label that matches its visible title, for example from the container header.

Provide unique and meaningful names to actions. For example, repeated inline icon button dropdown may have an aria-label as “Action menu for [name of the item]”.

Define announcementLabel for items that have non-string content.

Follow the accessibility guidelines for icon.

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
