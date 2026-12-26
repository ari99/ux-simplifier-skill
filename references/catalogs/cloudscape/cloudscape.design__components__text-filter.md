# Source

https://cloudscape.design/components/text-filter/?tabId=usage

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
Text filter
Cloudscape Design System
Components
Text filter
Text filter

With a text filter, users can enter text that’s used to match specific items in a collection.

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
Published: November 5, 2020
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Use the text filter to provide basic filtering in a collection. The most common use cases are table and card collections.
Always use the filter functionality on the full collection of items, not just on visible or loaded items.
After a user completes a filter action, display the number of results next to the filter input.
Don't
Don't use a filter if most of your users have a small collection of items (fewer than five items).
Don't use a text filter for collections that have a large set of values; use the property filter instead.
Don't use a text filter in combination with the property filter pattern. Use only the property filter.
Features
Clear filter

Removes the filter that is applied to a collection of items by removing typed characters or by clearing the field. This action sets the collection view back to the default.

Results counter

The results counter displays the number of items that match the specified filter values.

For example: 28 matches

The results count number will only show when text has been added to the input.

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

Don’t use terminal punctuation.

Results counter

Don’t use terminal punctuation.

If there are no matches, use this text: 0 matches

If there are matches, use the format: [number of results] matches

For example: 28 matches

If the total number of results is unknown, include an indication that there may be more results than the number listed.

For example: 25+ matches

Loading state

Follow the writing guidelines for loading state.

No match state

Follow the guidelines for empty states.

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific guidelines
Alternative text

Provide alternative text for the filtering input through the filteringAriaLabel property according to the alternative text guidelines. The label should be a combination of a verb that describes filtering in the user's locale and the name of the item type exactly as displayed in the header of the table or cards collection.

Make sure that you use the same labeling convention throughout your application to promote discoverability.

For example: Find resources


About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
