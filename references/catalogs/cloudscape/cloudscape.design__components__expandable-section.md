# Source

https://cloudscape.design/components/expandable-section/?tabId=usage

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
Expandable section
Cloudscape Design System
Components
Expandable section
Expandable section

With expandable selection, users can expand or collapse a section.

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
Use expandable sections so that the user can view one or more sections at a time.
Include only secondary content in expandable sections.
Use expandable sections beneath relevant items in the interface to reduce page length. An example is advanced configurations in a form. All adjacent content will be pushed vertically down the page.
Expandable sections are collapse expandable sections by default.
Don't
Don’t hide error messages or critical information under an expandable section.
Don’t nest expandable sections.
Don’t use expandable sections inside tables. Instead use table with expandable rows.
Don’t use more than one action in a default expandable section header. If you need more, use a inline icon button dropdown.
Don't use the header divider when in the stacked expandable section variant.
Features
Variant

Default: can be placed at the page level or inside the container. It also allows for additional optional elements in the header: description and actions.

Footer: intended for containers' footers within forms.

Container: has its own visual container. It's used within the context of other containers, such as resource creation flows. It also allows for additional optional elements in the header: description, counter, info link, select, input and actions.

Stacked: optimized to be displayed adjacent to other stacked components.

Actions - optional

Actions can be featured in the default and container variants.

Default: Use the inline button and inline button dropdown. For example, an action to remove a section.

Container: Follow the guidelines for actions in the header.

Header secondary content - optional

Use this to display content next to the expandable section title. For example, a short description or controls that determine the content of the expandable section.

Header divider - optional

Use it when the header holds controls or complex content and the content area also contains controls, tables or forms, so users need extra separation between the two. For example, several sections displayed together on a page.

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
Alternative text

Don't provide unnecessary alternative text or roles. The caret icon is already part of the component.

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
