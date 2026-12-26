# Source

https://cloudscape.design/components/wizard/?tabId=usage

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
Wizard
Cloudscape Design System
Components
Wizard
Wizard

A multi-page form that guides a user through a complex flow or a series of interrelated tasks. A wizard consists of a navigation pane, header, main content area, and action buttons.

Get design library
Browse code
View in demo
Playground
API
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
Apply the recommended max content area width and default panel states by setting contentType='wizard' in the app layout component.
When used within the app layout, the wizard must be the first component in the content slot.
Trigger a modal upon exiting the wizard if there are unsaved changes in the flow.
Match each navigation step title with the corresponding form header title.
If a step is optional, next to the step number label and form header title, include: - optional
Apply standard form validation; use form field (client-side) or page-level (server-side) validation depending on your use cases.
Display the choices on the review page in the same order they were presented in the previous steps.
Refer to the multipage create pattern for additional design guidance.
Don't
Don't use more than seven steps in a wizard flow.
Avoid having interactions on the review page, such as inline editing or editing modals. Edits should be made in the pages preceding the review page.
Don't use the wizard inside of a content layout component.
Features
Navigation pane

The navigation pane is the numbered list of steps that serve as navigation, as well as an overall outline of the user's progress through a multipage create pattern.


Upon initial load of the wizard, steps must be visited in chronological order to help guide the user through a complex flow or series of interrelated tasks.

Step number label

Small text displayed above the step title in the navigation pane to indicate the number of each step. For optional steps, next to the label, include: - optional

For example:

Step 1

Step 2 - optional

Step title

Action-oriented text, displayed in the navigation pane, which summarizes what the user needs to do in the step. This should always match the form header title.

For example: Select engine type or Configure additional settings

In the navigation, each step title can be in one of the following mutually exclusive states:

Disabled: A disabled step title means the step has not been visited by the user yet. Disabled steps are not interactive nor active. By default, all steps beyond the first step are disabled, and become active and/or interactive as a user progresses through the flow.

Active: The active step is the step that the user is currently on. There can only be one active step at any point in time. An active step title is not disabled nor interactive, it is an indication of where the user is in the overall flow.

Interactive: A step title becomes interactive once it has been visited by the user. Interactive steps are rendered as links, and can be visited in any order.

Form

The form is the page area adjacent to the navigation pane; the content is updated based on the user's active step.

Form header

The area at the top of the form that displays the title of the step. Optionally, the header can also include an optional tag or a page level info link.

Step title: The title of the page that indicates what the user is doing in the current step. It should always match the corresponding step title listed in the navigation pane.

For example: Select engine type

Optional tag: If the step is optional, next to the title, include: - optional

For example: Configure additional settings - optional

Info link: If you are using the help panel, add an info link for page level help content.

Form description - optional

Page-level description text that briefly summarizes the purpose of the step and the main actions that users need to take.

Form content

The main content area of the page where the form containers, form fields, and form controls such as inputs and radio buttons, are displayed.

We recommend you make the last page of the wizard a review page that summarizes the choices made in previous steps. A review page ensures users can review their information and quickly go back to any step for edits. Follow the guidelines for multipage create pattern and see the demo page for examples.

Validation error message (server side) - optional

Text that is rendered inside a page-level alert above the form's action buttons. This should be used for overall form submission errors such as recoverable, server-side validation failures.

Form action buttons

A standard set of actions on each page, displayed below the form content area. These can include any of the following types of buttons:

Cancel

Ensures a user can exit the flow. A user should be able to exit the flow at any time. If a user has unsaved changes in the form and attempts to exit before completing the flow, you must prompt them with a modal asking them to confirm that they want to exit the flow. If there is no user input, you may terminate the wizard without a prompt.

Previous

Ensures the user can move backward and return to the previous step.

Next or Submit

Ensures the user can move forward to the next step or submit the form.

This button can be rendered in a loading state if the page needs time to load, for example if content is being fetched or validated.

Buttons displayed for each step:

First step: Cancel and Next buttons.

Intermediate steps: Cancel, Previous, and Next buttons.

Last step: Cancel, Previous, and Submit buttons.

Optional form action buttons:

There are two optional form action buttons that allow for further customization of the wizard. These buttons are hidden by default.

Skip to step N or Skip to end

Ensures the user can skip past any optional steps to the next required step. If there are no remaining required steps, it skips to the final step (Review and Submit).

The button label is configurable. We recommend using Skip to step N or Skip to end when used for the final step in the wizard.

If possible, group all required steps together at the beginning of the wizard. Then, a Skip to end button can appear on the last required step.

When a user moves to another step using either the navigation panel or the action buttons, validate the relevant data.

Custom Action

Ensures the user can perform additional actions that affect the entire form. If there are multiple actions available, the button should become a single drop-down containing each action.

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
Step number label

Use the format: Step [number]

If a step is optional, next to the label, include: - optional

Example step number labels in a navigation pane:

Step 1

Step 2 - optional

Step 3

For the navigation summary label displayed on narrow viewports, use the format: Step [current step number] of [total step count]

For example: Step 2 of 3

Step title and form header title

Use the same title in both the navigation pane and page header.

Begin the title with an active verb.

For example:

Select engine type

Configure additional settings

Provide contact details

For the review page, use the text: Review and [active verb]

For example: Review and create

Follow the writing guidelines for form.

Form header

If a step is optional, next to the form header, include: - optional

For example: Configure additional settings - optional

Form description

Follow the writing guidelines for form.

Form error message (server-side)

Follow the guidelines for validation.

Form action buttons

For the button that allows the user to exit the form, use this text: Cancel

For the button that allows the user to return to the previous step, use this text: Previous

For the button that allows the user to move to the next step, use this text: Next

For the button that allows the user to submit the form, use the format: [Active verb][resource type]

For example: Create distribution

Follow the writing guidelines for button and form.

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific guidelines
Form guidelines

Follow the accessibility guidelines for forms.

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
