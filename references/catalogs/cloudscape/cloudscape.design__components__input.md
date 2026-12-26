# Source

https://cloudscape.design/components/input/?tabId=usage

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
Input
Cloudscape Design System
Components
Input
Input

With the input control, users can input a single line of text.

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
Every input field should have a label. Use the form field component for labeling your inputs.
In general, the length of an input field should accommodate 1-40 characters. You can shorten the length of a specific field if users typically will use fewer characters than 40.
If users will need to copy and paste long text strings, your input field doesn't need to accommodate the entire string; instead, show only enough to allow users to determine whether what they've entered is correct.
Remember to provide space for extra characters when localized into other languages.
When there is a character amount constraint, use constraint text in the form field component to provide this information to the user. 
Follow the guidelines for disabled and read-only states.
Features
Type

The type of control. The default type is text. Inputs with the number type use the native element behavior, which might vary slightly across browsers.

Placeholder - optional

A hint or an example that helps users make a decision. For example, johndoe@business.com as an example for an email input.

Autocomplete

Specifies whether browsers should turn on autocomplete for this input. In some cases, it might be appropriate to turn off autocomplete, such as for security-sensitive fields.

Prefix and Suffix - optional

A text, symbol or icon displayed before (prefix) or after (suffix) a field value to communicate the expected format or unit. For example, a prefix of 'ID:' to indicate the value represents an identifier, or a suffix of 'kg' to indicate weight.

States
Disabled

Use the disabled state when users cannot interact with input and to prevent users from modifying the value.

Read-only

Use the read-only state when the input data is not to be modified by the user but they still need to view it.

Invalid

Shows that there is an error with an input that the user entered into the input field.

Warning

Indicates a condition regarding user-input in the field, which doesn't generate an error, but requires user attention.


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
Placeholder text

You can include brief hint (placeholder) text inside an input field to indicate what the user should type into the field (that is, an example of the expected value of the input field such as example.com for a Domain name field or YYYY/MM/DD for a date field).

Leave the field blank if the label is self-explanatory. Not every field requires a hint.

For example, users don’t need a hint for a field that is labeled First name.

Keep the placeholder brief, and avoid truncation (all of the text should be immediately visible in the field).

Use lowercase, sentence case, or title case, depending on the placeholder.

For example:

example.com

Default-Environment-1

My S3 path

Don’t use terminal punctuation.

Prefix and Suffix text

Use a symbol or short code (1–6 characters) that mirrors how the unit appears in natural written language.

Follow the natural capitalization of the unit or symbol. Don't capitalize for emphasis. For example: 'ms' not MS.

Move longer strings to the form field label or description. If the text doesn't fit in 1–6 characters (for example, "requests per second"), it belongs in the label, not the prefix or suffix.

Use a single icon when one widely recognized symbol communicates the field's purpose faster than words, such as location.

Don't use an icon that implies an action, such as send, refresh, or delete. Prefixes and suffixes are display-only, so an action icon leads users to click something that does nothing. For example, for a search field, use the input with search component instead of a search icon as the prefix.

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific guidelines
Input

Labels should always be visible. Don’t use placeholders instead of labels, because
clicking in the field makes the placeholder disappear.

When showing or hiding a password, manipulate it with its own control (checkbox). Each control field should serve only one purpose.

When using search input, provide alternative text with the ariaLabel or ariaLabelledby properties to indicate it is a search field.

Prefix and Suffix

The prefix and suffix are hidden from assistive technologies (aria-hidden="true"). The form field label is the only way screen reader users receive the context that sighted users see in the prefix or suffix.

Always express the unit or context in the form field label. If the suffix is "TB/mo", the label should read "Storage limit (TB/mo)."

Use form field description (helper text) when the prefix or suffix implies a format or constraint not obvious from the label alone.

There is no standard accessibility solution for prefix or suffix text that will be included in the submitted value. Screen readers cannot reliably announce special characters like hyphens, slashes, or dots within decorative text. If your use case requires the prefix or suffix to be part of the submitted form, consider these alternatives:

Prefill the string directly in the input value. The full value is read by assistive technologies as a single string.

If prefilling isn't possible and you use a fixed prefix, document it in both the form field label and helper text so the expected format is clear regardless of how the prefix is rendered.

Use fixed prefix or suffix with caution. The accessibility risk increases with longer strings or strings containing special characters.

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
