# Source

https://cloudscape.design/components/chat-bubble/?tabId=usage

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
Chat bubble
Cloudscape Design System
Components
AI components
Chat bubble
Chat bubble

A visual representation of a chat message.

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
Published: October 29, 2024
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Use avatars to provide a visual representation of authors in a conversation. They help to differentiate content in a conversation and in turn enhance readability.
When you need to show inline actions in chat bubbles, use button group.
When building a generative AI chat, follow the guidelines for generative AI chat.
Don't
Don't display inline actions button group in a message when it is loading.
Don't display loading bar in the outgoing messages.
Don't rely on alignment alone to show who wrote a message. Pair it with an avatar, a name, or giving only one author a bubble.
Features
Types
Outgoing message

Chat messages sent by the user.

Incoming message

Chat messages received from others.

Aligment

Alignment sets which side the bubble and its avatar sit on, separately from type. Type sets the color, and alignment sets the position. Follow the guidelines for generative AI chat to choose an alignment for your surface.


Start

Start is the default alignment. The bubble and avatar sit at the inline start.

End

The bubble and avatar sit at the inline end.

Structure
Avatar

Use avatar to show the identity of authors. Follow the guidelines for avatar.

Content

The area for content of a chat message. Common types of content are:

Text: simple messages with plain or formatted text.

Media: image, graphics, embedded or linked videos.

Expandable section: a collapsible section. For example, to display additional options, or sources and citations.

Links: Hyperlinks that direct users to sites or pages.

Other: complex UI elements such as list of items, and code blocks.

Actions - optional

Use button group to display inline actions that a user can perform in a chat bubble.

States
Loading state

Indicate the incoming message is loading.

To show the loading state of incoming response from generative AI:

When generative AI is in processing stage, display a loading avatar with loading text in the chat bubble.

When generative AI response includes other UI elements such as list of items, display a loading avatar and show loading bar with loading text. Follow the guidelines for generative AI loading states.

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

Inline actions

Follow the writing guidelines for button group.

Avatar

Follow the writing guidelines for avatar.

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific guidelines

Provide a unique ariaLabel for each chat bubble to help screen reader users differentiate each of the messages. For example, use a timestamp, Jane Doe at 2:30:25 pm.

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
