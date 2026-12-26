# Source

https://cloudscape.design/components/button-dropdown/?tabId=usage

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
Button dropdown
Cloudscape Design System
Components
Button dropdown
Button dropdown

With a button dropdown, you can group a set of actions under one button.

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
Use a button dropdown to present 5-15 contextual actions that users can choose from to initiate one action.
Sort the actions set in a logical and hierarchical order. Start with the most relevant and frequently used actions at the top, and put destructive actions at the bottom.
Since the primary variant points the way forward, use it only to start create flows.
Since the primary variant points the way forward, use it only once on a page, with a maximum of 3 closely related actions.
Use six or fewer actions in expandable child menus to prevent users from being overwhelmed.
If multiple button dropdowns are needed within a page, use the icon dropdown only if the actions are the same in each dropdown. Otherwise, use the normal dropdown variant with an appropriate button label instead.
Items that can be selected should be placed in separate categories from non-selectable items.
Only use items that can be selected for actions that take effect immediately, like turning on bold text styles.
When all actions are disabled due to the same reason, disable the button dropdown and show tooltip at parent level.
Follow the guidelines for disabled and read-only states.
Don't
Don’t use the expandable mode with the primary button variant.
Don’t change the label of selectable items depending on the selected state.
Don't use a button dropdown with filtering as a replacement for select when users are choosing a value rather than initiating an action. Use select for option selection.
Don't enable filtering on a button dropdown with fewer than 7 items.
Features
Variant

There are four types of button dropdowns:

Primary – The primary button dropdown calls out a set of closely related primary actions users can take on a page (only one primary button or button dropdown per page).

Main action – optional: Use the main action property when you need to expose one primary action outside of the dropdown.

Normal – Normal button dropdowns are the default button dropdown type. Use normal button dropdowns for the majority of dropdowns on a page.

Main action – optional: Use the main action property when you need to expose one action outside of the dropdown.

Icon - Icon button dropdowns are an alternative to the normal button dropdown. The intended use case is for instances where the normal variant can’t be used due to content density.

For example: In dense dashboards, where the same actions are repeated across different cards, but the label either won’t fit on the cards or creates too much visual noise when repeated throughout the interface.

Inline icon - An inline icon button dropdown is an icon button that is placed in-context to items. Use this so as not to impact the height of the table row where data density is important.

For example: In cells within the actions column in a table.

Categories

Group sets of related actions into categories.


The category title works as a separator.


Nest categories to only one level, not multiple levels.

Modes

When a button dropdown has nested actions, it functions in one of the two modes:

Flat – In the standard button dropdown, all actions are visible in the main dropdown area.

Expandable – In the expandable button dropdown, all parent actions are visible in the main dropdown area. Child actions are visible in a fly-out menu on large viewports or in an expandable section on smaller viewports.

Item types

Button dropdown items can have two types: action or selectable.

Action - These items initiate an action.

Selectable - These items can be selected or deselected. When selected, they show that the value is turned on, and a check mark is displayed to the left of the label or icon if present.

Disabled reason - optional

You can use a tooltip with button dropdown item, primary button dropdown, normal button dropdown, or icon button dropdown at parent level to explain why it is unavailable.

Item metadata - optional

Each action can have additional metadata to help the user's decision making. Use them scarcely and only if they are comparable across actions. For example: clarifying each action using secondary text, etc.

Label tag is displayed on the right side to the label.

Secondary text can add extra information for a user to read and understand and can impede decision making if they’re not necessary to the interaction.

Icons are displayed on the left side of the label. View available Cloudscape icons in iconography.

Filtering - optional
Filtering

Users can search through the list of actions by typing in a filter input at the top of the dropdown. This is useful when the action set is large and users need to find a specific action quickly. There are two exclusive ways to set up the filtering mechanism. The filtering can either be performed automatically by the component, or manually configured. If you want to activate server-side filtering, you need to manually configure filtering.

Automatic filtering - default

Use automatic filtering when the full list of actions is available on the client and usually takes only one API call to be fetched completely. The component matches the filter text against the label, secondary text, and label tag of each action.

Manual filtering

Use manual filtering when the list of actions is fetched asynchronously as the user types or scrolls, or when you need custom matching rules. The component displays the items you provide without filtering them.

States
Disabled

Use the disabled state to prevent the user from initiating an action, and when a user still needs to perform a selection to activate an action in the item set. Include a spinner in the disabled state when an action is being initiated.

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

Follow the writing guidelines for button.

Button dropdown

For labels of button dropdown, indicate the purpose of the actions set.

For example: Create stream

Category heading

Summarize the content of the category items grouped below the category heading.

Selectable item label

Title the label so that the choice and it's opposite are clear

Example: Show item descriptions

Disabled reasons

Follow the guidelines for short in-context disabled reasons.

Filtering placeholder text

Use the format: Filter actions

For example: Filter instance actions

Don't use the format Choose an action — that implies selection, not search.

No-match message

Follow the guidelines for empty states.

Use one sentence to describe the empty result.

For example: No matching actions.

Loading state

Use the format: Loading [actions type]

For example: Loading instance actions

For an expandable group, name the group: Loading [group name] actions

For example: Loading instance state actions

Follow the guidelines for loading states.

Error state

Error message

Use the format: Error fetching [actions type]

For example: Error fetching instance actions

Follow the guidelines for validation and alerts and error messages.

Recovery action

Use this text: Retry

Follow the writing guidelines for buttons.

Finished state

When the user reaches the end of filtered results, use the format: End of "[filter text]" results

For example: End of "stop" results

When the user reaches the end of all results in a non-filtered list, use this text: End of results

Empty state

Follow the guidelines for empty states.

Use one sentence to describe why there are no actions.

For example: No actions available.

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific guidelines
Alternative text

For the icon and inline icon variants, provide an accessible name for the trigger through ariaLabel.

For example: Instance actions

If you enable filtering, you also need to label the filtering input through filteringAriaLabel.

For example: Filter actions

asyncLoadingProps.errorIconAriaLabel provides the text alternative for the error icon and asyncLoadingProps.recoveryText labels the recovery action. Both are provided by the built-in internationalization; override them only when the default wording does not fit your context.

Loading, error, finished, and empty messages are announced to screen readers through a live region when they appear, including inside an expanded group.

Keyboard interaction

By default, the tab key focuses the trigger, and the enter or space key opens the dropdown.

Use the up and down arrow keys to highlight actions and the enter key to initiate the highlighted action.

In the expandable mode, the right arrow key or the enter key expands a group and, if the group loads asynchronously, starts fetching its actions. The left arrow key collapses it.

While the error message with a recovery action is visible, the tab key moves focus to the recovery action instead of closing the dropdown. Pressing enter on the recovery action retries the request without initiating an action. Focus returns to the trigger, or to the filtering input if filtering is enabled, after the retry.

The escape key closes the dropdown in every state.

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
