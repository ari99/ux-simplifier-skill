# Source

https://cloudscape.design/components/dropdown/?tabId=usage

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
Dropdown
Cloudscape Design System
Components
Dropdown
Dropdown

Provides an overlay for displaying contextual content relative to a trigger element.

Get design library
Browse code
Playground
API
Style
Testing
Usage
On this section
General guidelines
Features
Accessibility guidelines
About this page
Published: March 28, 2026 | Last updated: March 27, 2026
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Use dropdown only when no higher-level component covers your case. For example, prefer button dropdown for action menus, select or multiselect for option selection, and date picker or date ranger picker for date selection. These components handle ARIA attributes, keyboard navigation, and focus management automatically.
Features
Trigger

Interactive element that determines how the dropdown content is positioned relative to it.

Content

Content that is displayed when the dropdown is open.

Header - optional

Content that is displayed at the top of the dropdown. Remains visible when the dropdown content is scrolled.

Footer - optional

Content that is displayed at the bottom of the dropdown. Remains visible when the dropdown content is scrolled.

Sizing - optional

The dropdown width can be set to a fixed value or constrained using minimum and maximum limits.

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific guidelines
Trigger

The trigger element must be focusable and operable with both keyboard and pointer. It should expose the correct ARIA state and relationship to the dropdown.

Example:

<Button
  onClick={() => setIsOpen(!isOpen)}
  ariaExpanded={isOpen}
  ariaHaspopup="menu"
>
  Actions
</Button>

Dropdown content requirements

The dropdown content must have an accessible name and the correct semantic role. The most common roles are menu for a list of actions, listbox for a set of selectable options, and dialog for complex content that requires user interaction.

Required props:

ariaRole: defines the type of popup (menu, listbox, or dialog).

ariaLabelledby or ariaLabelledby: provides the accessible name of the dropdown.

References

For detailed interaction and accessibility patterns, see the WAI‑ARIA Authoring Practices:

https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/ 

https://www.w3.org/WAI/ARIA/apg/patterns/listbox/ 

https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/ 

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
