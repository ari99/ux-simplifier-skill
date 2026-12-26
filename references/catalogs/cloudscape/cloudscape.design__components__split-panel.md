# Source

https://cloudscape.design/components/split-panel/?tabId=usage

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
Split panel
Cloudscape Design System
Components
Split panel
Split panel

A collapsible panel that provides access to secondary information or controls. It is the primary component to implement split view, a pattern to display item collection with contextual item details.

Get design library
Browse code
View in demo
Preview
API
Testing
Usage
On this section
General guidelines
Features
Writing guidelines
Accessibility guidelines
About this page
Published: May 28, 2021
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Implement both positions when using the component.
Allow users to change the default position to better fit their needs. 
Refer to the split view pattern for additional design guidance on the application of split panel.
Hide the split panel on close when an additional trigger is not necessary, and the panel is opened from an on-page action. Common use cases for this are:
Adding or editing an element on the page, such as a widget or resource
Displaying supplemental content or details
Content similar to a modal, where keeping the context of the main page is important
Don't
Don’t use the split panel for help content. Use the help panel instead. 
Don't use the split panel to replace the details page.
Features

The split panel component and guidelines have two main use cases: to provide or compare contextual item details in the split view, or to show supplementary information or feature access. In the case where the split panel hides on close, the split panel acts similarly to a modal, but it keeps the main page in view instead of overlaying it. Common use cases here are adding or editing an element on the page, viewing details, or other supplementary content where it is useful to have the main page context.

Types of panel

There are two types of split panels: comparison and discrete.

Comparison: Includes a global trigger as well as an icon button in the panel header to expand and collapse the panel. It supports panel preferences, allowing users to control its placement (bottom or side). Use this for viewing and comparing items in a table or card view.

Discrete: Triggered only by interactions within the page and always positioned on the side without panel preferences. Use this for actions like adding widgets in a configurable dashboard or opening a sub-creation panel within a single-page create.

Header
Title

The title of the comparison split panel should show the ID of the selected item in case of single selection, or the number of selected items in case of multi-selection. For example: 2 instances selected.

The title of the discrete split panel should indicate the action that the split panel is used for. For example, within a configurable dashboard, a possible title could be Add widget.

Close button

Users can click the close or collapse button to close the split panel.

Split panel preferences (optional)

In a comparison split panel, the split panel preferences allow users to choose the default position of the split panel: bottom or side. When users choose the gear icon button, a modal appears where users can select the preference.

Don’t provide split panel preferences when using the discrete split panel.

Description (optional)

The description gives the user additional information about the underlying content and any actions that may be possible to perform on it. Ensure that links in the description use the primary link variant.

Follow UX guidelines and writing guidelines for description content in help system.

Actions (optional)

Add actions as a button or a button dropdown if users can perform actions on the underlying content. Feature one key action in the header and then place additional actions in the icon button dropdown.

Info (optional)

The area to render an info link . Use an info link to display help panel content.

For more information about using the help panel, follow the guidelines for help system.

Custom title content (optional)

Custom content can be displayed before or instead of the title, inside the same heading tag. For example, an icon or a badge.

Content area

Displays the content of the split panel. For example, details about a selected item. For more content examples and guidelines, see split view pattern.


Position

The split panel has two positions: bottom and side. The two positions address different user needs and have a different visual treatment:

Bottom position - The split panel overlays the content below it.

Side position - The split panel behaves similarly to the help panel, shifting the page content as it expands. This maintains consistency with how other side panels are used in the system, and ensures that right-aligned action buttons in containers aren't covered by the panel.

Choose the default position that best accommodates the main page content and the content within the panel. For more guidance about which position to set as default on a split view, see split view pattern.

Resizing

With the resize handle, users can adjust the size of the split panel. The component sets the maximum and minimum size when resizing the panel and remembers the adjusted size when users close and reopen the panel.

App layout toolbar

Place the split panel in the splitPanel region of app layout toolbar.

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
Split panel title

When no selection is made in the item collection, use the format: 0 [item type] selected

For example: 0 instances selected.

Use the ID of the selected item for panel title when users make a selection.

When users select more than one item, use the format: [number] [item type] selected

For example: 2 instances selected.

Empty state text

Use the empty state text when no selection is made in the item collection on the split view.

When users can only select one item from the item collection, use the format: Select a [item type] to see its details

When users can select multiple items, use the format: Select a [item type] to see its details. Then describe what will show when multiple items are selected.

For example: Select an instance to see its details. Select multiple instances to compare.

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific guidelines
Alternative text

Provide alternative text for the expand button of the split panel.

For example: Open resource details.

Provide alternative text for the X close icon of the split panel.

For example: Close resource details.

ARIA label

Provide an ARIA label if the provided title or custom content in the heading tag is not appropriate label for the panel.

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
