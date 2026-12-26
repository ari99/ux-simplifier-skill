# Source

https://cloudscape.design/components/help-panel/?tabId=usage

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
Help panel
Cloudscape Design System
Components
Help panel
Help panel

The panel displays help content that relates to a concept, term, setting, option, or task within the main page content.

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
Published: June 7, 2022
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Set the help panel closed by default, except if a tutorial panel is implemented.
Persist the user preference for panel open or closed when users navigate across pages that have help content.
Always use info links to open the help panel. Follow the guidelines for help system.
The Info link can be used multiple times within a page. The information in the corresponding help panel that opens when interacting with the Info link should match the header or label topic directly next to the Info link.
Don't
Don’t invoke the help panel from a modal.
Don’t use more than one <h2> per panel.
Don't display item-specific meta data, forms, or tools in the help panel.
Don’t use the help panel for providing step-by-step guidance on how to complete a task, instead use the hands-on tutorials instead. Follow the guidelines for onboarding.
Features
Header

The help panel header must match the topic header of the Info link. The header is the only <h2> in the help panel.

Help content area

Supported content types for the main content area include the following: paragraphs, links, heading levels: 3, 4, and 5, unordered and ordered lists, code, preformatted text, description lists, dividers, line breaks, bold text, and italic text. For the full list of accepted HTML elements, see the API documentation.

Links to related external documentation can be embedded in the main content area, as well as placed in the Learn more footer.

Section headers

Use the supported heading sizes starting from H3 to organize content into groups.

Dividers

Use dividers to separate sections that are fundamentally not related to each other. Use dividers sparingly. It’s typical for the divider between the content area and learn more footer to be the only divider in a panel.

Learn more footer

The footer is the last section in the panel that contains a list of additional links to relevant help topics. Typically these links should lead to external documentation.

The header for the Learn more footer should display an external icon at the end.

The Learn more footer should provide 1-3 links to additional relevant or related documentation for users who have more questions or need further explanations of the corresponding help panel topics.

Follow the guidelines for help system.

App layout

Place help panel in the tools region of app layout to get properties such as default panel width and dismiss control functionality.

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

The help panel title should match the header or label of the corresponding page, section, or element directly next to the Info link.

Section headers

Keep section headers clear and concise.

Don’t write long section headers that are overloaded with specific or important information.

Help panel content

Keep the content succinct. Users should be able to quickly scan content without scrolling.

The ideal help panel topic length is 150 words. Minimum words per help panel topic are approximately 40. We recommend no more than about 300 words per help topic.

To keep text concise, rely on page element context as much as possible for the placement of info links and associated help panel content.

Follow UX guidelines and writing guidelines for help panel content in help system.

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
