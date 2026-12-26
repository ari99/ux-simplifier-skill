# Source

https://cloudscape.design/components/support-prompt-group/?tabId=usage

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
Avatar
Chat bubble
Loading bar
Prompt input
Support prompt group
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
AI components
Support prompt group
Cloudscape Design System
Components
AI components
Support prompt group
Support prompt group

Selectable message prompts in generative AI chats that present recommended inputs to the user.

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
Published: January 31, 2025 | Last updated: January 30, 2025
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Use support prompt group in generative AI chat.
Hide previous support prompts once a message is sent in the chat. Once a message is sent, the conversation progresses, and the context changes. As a result, the older support prompts may not be relevant to the user anymore.
Once support prompt text is sent as a message, follow guidelines for generating a response in generative AI loading states.
Indicate editable prompts with an edit icon. For more guidance on affordance, follow guidance in support prompts.
Don't
Don’t display more than five support prompts at a time to avoid cognitive overload.
Don't use support prompt group to show selected items from a list, instead use token group.
Features
Text

There are two possible scenarios for when a user selects a prompt:

When it is not editable, the text is sent immediately as a chat bubble.

When editable, the text fills the prompt input, and is not sent immediately. Use this option when it is likely that users will want to edit the text before sending it.

Alignment

Vertical (default) - By default, support prompts are vertically aligned to allow for easy scanning.

For example, below incoming chat bubbles.

Horizontal - In instances where compact prompts would be beneficial, horizontal alignment can be used instead.

For example, at the beginning of new chats or with short text.

Writing guidelines

Keep labels and descriptions clear and concise.

Use parallel sentence structure.

Use sentence case for all text. Don't use title case.

Use present-tense verbs and active voice wherever possible.

Don't use "please," "thank you," or Latinisms such as "e.g.," "i.e.," or "etc."

Component-specific guidelines

Phrase prompts as either a full question or a request.

For example: “List my S3 buckets” or “What is the difference between S3 and EC2?”

Limit support prompt labels to less than 72 characters.

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific guidelines

Specify an aria label for the group of support prompts.

Provide text for every support prompt in the group to ensure all elements have an accessible name.

Keyboard interaction

Focus moves between the support prompts with left, right, up, and down arrow keys.

Press the enter or space key to select the prompt.

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
