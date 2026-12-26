# Source

https://cloudscape.design/components/autosuggest/?tabId=usage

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
Autosuggest
Cloudscape Design System
Components
Autosuggest
Autosuggest

Autosuggest enables users to choose from a list of suggestions.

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
Use autosuggest if the user can input any value in the field to proceed. If the user must select one option from a list in order to proceed, use select.
Every input field should have a label. Use the form field for labeling your inputs.
Use groups if the suggestions belong to different categories. Also consider using groups if there are more than 16 suggestions.
Follow the guidelines for disabled and read-only states.
Don't
Don't use descriptions if they’re not necessary to the interaction. The extra information the user has to read and understand can sometimes impede decision making.
Don't use inline tokens when every value has to come from the list of suggestions. Use multiselect instead.
Features
Input

A regular text input field in which users can input text in a single-line control. A list of suggestions is displayed when a user types a character or focuses on it when it's empty.

Placeholder

An example input that helps the user understand what should be queried. Placeholder text disappears as soon as the user starts typing, and reappears once the text is cleared. For example: Specify an origin domain name.

Suggestions

A suggestion is composed of a single value or optionally a value, label, label tag, description, icon, tags, and meta filter tags.

When a user enters text in the input field, the component displays a list of suggestions that match the text. Make sure that the value text is self-explanatory.

Suggestions are displayed in the dropdown when the input gets triggered. When text is entered, the component displays a list of suggestions matching the text.

Order the suggestions based on the closest matching query and the relevance regarding your use case. If that's not possible, rely on alphanumeric ordering.

Custom value indicator

A line of text that is visible in the first row within the dropdown above the suggestions and the loading or error indicator. It allows users to use the exact value that they entered. For example: Use [value entered]

Loading suggestions

There are two ways of loading suggestions. You can decide either to have the full list of suggestions available on the client side (static), or to fetch the suggestions asynchronously from the server.

Static suggestions - default

Use this when the full list of suggestions takes only one API call to be fetched.

Asynchronously fetched suggestions

Use this when multiple API calls need to be made to fetch all the suggestions, such as when the list is very long or contains many similar entries.
Suggestions are displayed after the user types or scrolls.

Suggestion metadata - optional

Each suggestion can have additional filterable metadata to help the user's decision making. Only use this metadata if it's comparable across suggestions. For example: storage size, RAM, or cost.

The label tag is displayed on the right side to the label.

Descriptions can add extra information for a user to read and understand. They can also impede decision making if they’re not necessary to the interaction.

Icons are placed on the left side of the suggestion. View available icons in Iconography.

Tags are used to display comparable metadata across suggestions.

Meta filter tags are additional tags displayed only when matching the user's input.

States
Disabled

Use the disabled state when users cannot interact with input and to prevent users from modifying the value.

Read-only

Use the read-only state when the input data is not to be modified by the user but they still need to view it.

Loading

Use the loading state when getting suggestions based on the user's entered query.

When some suggestions are already shown, the loading indicator is displayed at the end of the list.

Empty

Use the empty state when there are no suggestions to display.

Follow the guidelines for empty states.

Error

Use the error state when an error occurred while getting suggestions based on the user's entered query.

When some suggestions are already shown, the error indicator will be displayed below the list.

Provide a Retry link button in the error state as a recovery mechanism.

Finished

The finished state communicates to the user that they have reached the end of the dataset when the list of suggestions is asynchronously fetched from the server.

Tokens

Tokens are displayed when users select a suggestion or enter a custom value.

Token placement

Inline tokens are placed inside the input. The input stays visible so users can keep adding values. Tokens that don't fit on one row collapse into an overflow button. The oldest tokens collapse first, so the most recently added tokens stay visible. Selecting the overflow button shows a menu with the hidden tokens.

Token content
A token is composed of a value and a dismiss button, and optionally an icon.

The value is the text the user selected or entered.

The dismiss button removes the token.

Icons can be displayed on the left side of the value. Use them to help users tell tokens apart. Follow the guidelines for icons.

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

Follow the writing guidelines for placeholder text.

Description

Use parallel form. All descriptions in the list should start with either verbs or nouns, and don’t mix the two.

Keep in mind that text can grow by as much as three times its length when it is translated into other languages.

Custom value indicator

Use the text: Use "[value entered]"

For example: Use "prod"

When using tokens, use: Add "[value entered]

For example: Add "prod"

Loading state

Use the format: Loading [suggestions type]

Be consistent with the noun used for the suggestions type. Use the same as in the control header.

Empty state

Follow the writing guidelines for empty states.

Use the empty state only when your autosuggest provides suggestions and there are none to display. If the

autosuggest doesn't provide suggestions, don't set empty state text.

When the autosuggest adds entered values as tokens, use the format: No [suggestions type]. Enter a [value type] to add it.

For example: No domain names. Enter a domain name to add it.

Use the same noun for the suggestions type as in the loading state and the label.

Don't use No matches.

The empty state only appears when the input is empty, so there's no entered text to match.

Constraint text

Follow the writing guidelines for constraint text

Use constraint text for any rule users need while typing, such as value constraints or a valid format. Placeholder

text disappears when users start typing.

For example: Enter a valid domain name. For example: example.com

Error state

For error message use the format: Error fetching [suggestion type]

Follow the guidelines for validation and alert.

For recovery action use this text: Retry

Follow the writing guidelines for button.

Finished state

When the user reaches the end of filtered results, use the format: End of "[filter text]" results

For example: End of "sg-5" results

When the user reaches the end of all results in a non-filtered list, use this text: End of results

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific guidelines

All controls should have a label for screen readers to read on focus.

Do not initiate any page refreshes when loading suggestions or updating the text input.

If custom icons for options are used, make sure to provide an alternative text for screen readers to read on focus.

For additional accessibility guidelines, follow the select component guidelines.

Tokens

Set i18nStrings.tokenDismissLabel to give each dismiss button a label that names the token.

For example: Remove us-east-1

Set i18nStrings.tokenInsertedAriaLabel so screen readers announce each token that's added.

For example: us-east-1 added

Set i18nStrings.tokenOverflowAriaLabel so the overflow button says what it hides. The function only receives the count, so include the noun yourself.

For example: 3 more regions

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
