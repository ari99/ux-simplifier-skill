# Source

https://cloudscape.design/components/action-card/?tabId=usage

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
Action card
Cloudscape Design System
Components
Action card
Action card

With the action card, you can display a single piece of actionable content in a structured, visual format.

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
Writing guidelines
Accessibility guidelines
About this page
Published: July 1, 2026
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Use action card when you have structured content that needs to be fully selectable as an action.
Use icons to reinforce the type of action the card triggers. For example, an arrow-right or angle-right icon to indicate the action card that moves a user forward.
Use default variant for actionable items that appear directly on the background of the main application.
Use the embedded variant for items such as selectable artifact previews that are nested inside other components.
Don't
Don't place interactive elements inside of the action card.
Don’t use action card for selections, use an item card instead.
Don’t use an action card for submitting content in a form. Use a button instead.
Don’t use action card when the content does not initiate an action.
Features
Variant

Default: Used at the top level of a page or layout to represent discrete objects or entities that users interact with as individual items.

Embedded: Used when nested inside other components like containers to display individual items.

Header - optional

Use the header to display the title of the action card.

Description - optional

Can be used to display secondary content that applies to the entire content of the action card such as a description or metadata.

Icon - optional

Action cards can include an icon to reinforce the card's interactivity and expected behavior. The icon serves as a visual cue that helps users understand what action will occur when they select the card and has two available positions:

Top: Use top icon placement when your action card includes full-width media or when you need consistent icon positioning across cards with varying content lengths. The icon anchors to the top of the card and remains fixed in that position regardless of how much content the card contains. This creates predictable visual alignment when displaying multiple cards with different amounts of text.

Center: Use center icon placement for text-focused action cards without media. The icon vertically aligns with the card's content, expanding and contracting with the content height. This creates visual balance for cards with similar content structures.

Content - optional

The area for primary action card content.

States
Disabled

Use the disabled state to prevent the user from initiating an action, as well as when a user still needs to perform an action to activate an item.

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

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
