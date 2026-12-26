# Source

https://cloudscape.design/components/prompt-input/?tabId=usage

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
Prompt input
Cloudscape Design System
Components
AI components
Prompt input
Prompt input

Enables users to provide a prompt or command.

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
Published: July 18, 2024
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Use prompt input component in the generative AI chat.
To display information regarding character count in the prompt input, use constraint text in the form field component.
Every prompt input without an action button should have a visible label. Use the form field for labelling your prompt inputs. Prompt inputs with action buttons don’t require labels. The action button serves as the label.
When the prompt input is in a disabled or read-only state, all content inside secondaryActions and secondaryContent should also be in that state.
Use constraint text below the prompt input to increase visibility of available shortcut menus and their functionality. For example, Use / to set a mode and quick actions, @ to add context.
When shortcut menus are available, provide a help action to communicate to users which shortcuts and actions are available.
Separate logical options across different shortcut menus. For example, / for modes, @ for resources and # for topics.
Don't
Don’t use prompt input with an action button as a replacement for input or text area in a form. This helps users avoid confusion regarding what is being submitted.
Use lengthy labels in menu options, this affects the length of inserted references which should remain concise.
Features
Input area

An input area that enables users to enter text. For example, type in a text prompt in a generative AI chat.

Multiple lines - optional

You can set a minimum and maximum number of rows for the input. By default, it displays one row as the minimum and three rows as the maximum. However, choose the minimum number of rows displayed based on the length of prompts entered in majority of use cases in your product. For example, if users typically enter longer prompts, display two rows by default.

Placeholder - optional

A hint or suggested action that helps users enter a prompt. For example: Ask a question

Action button - optional

An action button that allows users to execute the prompt in the input area. For example, a send icon button to let users send their text prompts as described in generative AI chat.

Keyboard navigation

Standard behaviour

Users can press the Enter key to trigger the action.

Users can press the Shift + Enter keys to move to a new line.

Shortcuts behaviour

Users can type trigger characters to show relevant menus.

Users can use up/down arrow keys to navigate through options in the menus.

Secondary actions - optional

Additional actions that are related to the prompt input. For example, uploading files, switching response contexts, or conversation settings. Recommended components for this slot are the button group or icon button.

Secondary content - optional

Secondary content related to the prompt. For example, file attachments or images.

Shortcut menus

Interactive menus that help users modify behavior, add context, and execute quick actions within the prompt input. Users can invoke shortcut menus by typing special characters such as / or @ in the input area or by selecting icon buttons in the secondary actions slot. For example, typing @ opens a menu to insert file references, or typing / opens a menu to set modes or execute quick actions. See the shortcut menus pattern for implementation details.

Triggers

These can be any keyboard character such as / or @. Placing a trigger in the prompt input results in the corresponding menu being displayed. Adding text to the trigger results in options within the menu being filtered.

Menu buttons - optional

Secondary action icon buttons to enable adding a trigger symbol in the input.

Menus

A set of options for a given shortcut trigger symbol. Multiple menus can be configured with unique trigger symbols and options for each. Trigger symbols are not limited any particular character. For example, # or $ and any other symbol are valid.

References

The visual representation of a selected option from the matching menu. Option data will be used for reference details, label will be the visually displayed text of the reference and value will be the data the reference represents. For example, use references for files, people or resources.

Pinned references

These are pinned at the start of the input and typically persist after submitting the input. For example, use pinned references for modes or system prompts.

States
Disabled

Use the disabled state when users cannot interact with input and to prevent users from modifying the value.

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
Placeholder

Follow the writing guidelines for placeholder text on generative AI chat pattern.

Constraint text

Follow the writing guidelines for constraint text.

Inline token

Keep reference labels concise.

Button

Follow writing guidelines for button.

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific guidelines

Set the actionButtonAriaLabel dependent on the icon type.

All controls should have a label for screen readers to read on focus.

The placeholder disappears when the user has typed in the input area. For important information that you want to persist on the page, use constraint text instead.

When adding dismissable content to the secondaryContent slot, such as attachments, focus should return to the input if all elements are dismissed. Do this by calling the focus() function once all elements are dismissed. Similarly, if an attachment is added, focus should move to the dismiss button of that attachment.

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
