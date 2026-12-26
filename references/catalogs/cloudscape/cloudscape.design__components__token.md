# Source

https://cloudscape.design/components/token/?tabId=usage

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
Token
Cloudscape Design System
Components
Token
Token

Tokens are a compact representation of an individual item or data point.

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
Published: October 16, 2025
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Use a token for representing an individual item, data point, or variable.
Use icons in token to enhance usability, clarity, and recollection of the items, not for decoration. When using icons, make sure they are distinct from one another.
Keep token labels concise.
Don't
Don’t use a token to indicate severity of another item. Use badge instead.
Don't use tokens as on/off toggles.
Don't make tokens movable or draggable.

Features
Variant

There are two variants of a token:

Normal
A compact visual representation of an individual item or data point, typically used in sets to display selected or filtered content.

Inline
A slimmer token designed to fit smaller amount of content inline or in high density interfaces. An inline token displays a label, and optionally: icons, label tag, and dismiss button.

For example, an inline token as a read-only variable used to highlight the key parameters within a snippet to show users where specific values can be edited.


Label

The area for main token content.

Label tag - optional

Label tag is displayed on next to the label, apart from the remaining information. Use it to display a unique piece of information that should stand out, for quicker recollection and decision making. For example, For file upload, the file size metadata can help to identify the selected files.

Description - optional

An optional explanation of the token's content.

Popover - optional

Use the popover in the label to show more details about the item.

Tags - optional

Use tags to add additional comparable metadata to support the description of the token.

For example: vCPU and RAM for instance types.

Icon - optional

Icons are displayed on the left side of the label. Use Cloudscape icons or custom icons to support distinguishing the items. When using icons, follow the guidelines for icons.

Dismiss button - optional

Users can dismiss individual tokens by selecting the X icon.

Tooltip content - optional

Content to display in the tooltip when variant="inline". The tooltip appears when the token label is truncated due to insufficient space.

Only applies to plain text labels. When the label contains a popover, the tooltip doesn't appear. Use the popover header to show the full label instead.

States
Disabled

Set a token to disabled when it can’t be removed or changed.

Read-only

Set tokens to read-only it can’t be modified by the user but they still need to view it.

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
Label

When using a text string as a label, keep label concise. If additional information is needed, use a description.

Popover trigger

Follow the writing guidelines for the popover trigger. The token label is the trigger text.

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific guidelines

Use tokens as items in list contexts, for example:

<ul><li><Token label="Item 1"/></li></ul>

Use the disabled state only when a token has interactive elements in the label or a dismiss button.

Provide an ARIA label if the provided label or custom content in the token is not plain text.

Provide a dismiss label when a token has a dismiss button.

Provide tooltip content when variant="inline".

The tooltip is available for plain text labels.

Popover

Use the full token label as the popover header when the label of an inline token is a popover trigger. Inline tokens truncate long labels, and a popover label doesn't show tooltip content, so the header is where users see the full label. For example: a token labeled entity.Attributes.AW… opens a popover with the header entity.Attributes.AWS.Resource.ARN

For inline tokens, set triggerType to text-inline and wrapTriggerText to false on the token. See the playground example

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
