# Source

https://cloudscape.design/components/button/?tabId=usage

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
Button
Cloudscape Design System
Components
Button
Button

Allows users to initiate actions in the user interface.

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
Published: May 4, 2020
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Use buttons for actions. Use links when taking the user to a different page.
A button can be primary, secondary, or tertiary, depending on its importance in the hierarchy of decision-making.
Use the attention-grabbing primary button to communicate the most recommended action on the page.
Primary buttons are like The Highlander 
, there can be only one. Use only one primary button per page.
Follow the guidelines for disabled and read-only states.
Don't
Don't hide buttons. Deactivate buttons when an action cannot be taken in a certain context. For example: deactivate a delete button when no item has been selected, because a user must first select which item to delete.
Don't deactivate submit buttons in forms with multiple fields. Instead, use validation. Users choose the Submit button, which invokes validation. When multiple fields are present, it's not always clear to the user what they need to do to activate the button.
Don't use icons for decoration. Only use icons in addition to text when the text for the action is ambiguous or unusual.
Features
Variant

There are six types of buttons:

Primary – The primary button is used to call out the most common action that users will take on the page (only one per page).

For example: Create (for a table), or Submit (for a form)

Normal – Normal buttons are the default button type. You can use normal buttons for most secondary actions on the page.

For example, on an item detail page: Edit or Modify

Link – Link buttons are equivalent to tertiary actions.

For example, in a modal: Cancel

Inline link - Inline link buttons are a link button that is placed in-context to items in table rows. Use this so as not to impact the height of the table row where data density is important.

For example: A download button placed in table cells within the actions column in a table.

Icon – An icon button is an action icon that is displayed as a standalone trigger for an element or action. Icon buttons should be clear enough without text. If you feel like the icon can’t speak for itself, do not use a standalone icon button.

For example: The settings icon used to show preferences on a table.

Inline icon – An inline icon button is an icon button that is placed inline next to text or used when space is limited.

For example: The copy icon used to copy one line of text.

For example: A download icon placed in table cells within the actions column in a table.

Buttons can also be used for actions in a header component.

Icons

While text should be the default label on a button, there are two ways to use icons with buttons:

Icons inside primary, normal, or link button variants

If the text on a button is not clear enough, you can also include an icon in the button to support the concept. When using icons in addition to text, place the icon before the text (except for external icons, which should always appear after the accompanying link or text).

For example: Git actions such as pull-request, merge, or fork could use icons to help users visualize and recognize the terms.

When using icons to describe common actions that are grouped with other elements, such as within a header component or attached to a form field component, place the icon inside a normal button.
For very common actions that are clear to the user, text can be omitted as long as you provide alternative text describing the button's purpose.

For example: refresh on a table.

Icons as standalone actions

Standalone actions, such as table preferences, should use the icon button type. These should only be used for actions that are clear without text; do not add accompanying text.

Full width buttons - optional

A button that takes up the full width of its container that can be used in situations where the container has restricted width (for example, a sign-in form or on small viewports). Full width buttons can be primary, normal, or link buttons.

Disabled reason - optional

You can use a tooltip with disabled primary button, normal button or icon button to explain why the action is unavailable.

States
Disabled

Use the disabled state to prevent the user from initiating an action, as well as when a user still needs to perform an action to activate an item. Include a spinner in the disabled state when an action is being initiated.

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

Use one or two words for the label. Use additional words only when you must add clarity:

An action verb

For example: Start, Continue, Open, Create

An action verb plus a proper noun, including brand names (use proper nouns sparingly and only when they provide additional clarity)

For example: Launch EC2 instance

An action verb plus a feature or item name

For example: Create identity source, Create permission set

When additional clarity is required, be concise. Try to use a section header, page title, or other content to provide context so that the button does not need additional words.

For example: View dashboard if there’s only one dashboard on the page, instead of View Storage Lens dashboard because the page already describes Storage Lens.

Don’t include Yes for buttons that confirm an action.

For example: In a modal that prompts users to confirm a system reboot, use this label: Reboot

Don’t use terminal punctuation (period, exclamation point, question mark, colon) for button labels.

Don’t use articles (a, an, the) in button labels.

For example: Migrate server instead of Migrate a server

Disabled reasons

Follow the guidelines for short in-context disabled reasons.

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific guidelines
Alternative text

Provide alternative text with the ariaLabel property if there is no button text or if you are conveying additional information through means other than text.

The accessible button name should be unique on the page whenever possible, for example a repeated delete button should indicate what it deletes. In cases where this is not possible, be sure that there is an additional mechanism for disambiguation such as a named group.

When using an icon in a button, if the text label of the button describes the icon sufficiently, there is no need to add alternative text to the icon itself.

An external link icons represent the idea of "opens in a new window", that should be applied to the icon as alt text.

A button with a copy icon next to the word Copy would not need the icon to be labeled because it is redundant.

Remember: ariaLabel will override any text inside of the button, including any string passed to iconAlt. Be sure to include information about the icon in your ariaLabel if the icon is providing additional information from the text label.

For an external link button that requires an ariaLabel include opens in a new window text in the ariaLabel prop.

Additional ARIA Properties

If a button controls the expansion and collapse of another element, use the ariaExpanded prop to convey the controlled element's current state.

Keyboard interaction

By default, the tab key focuses the component.

The enter key performs the action.

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
