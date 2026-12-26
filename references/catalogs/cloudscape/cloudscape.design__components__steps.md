# Source

https://cloudscape.design/components/steps/?tabId=usage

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
Steps
Cloudscape Design System
Components
Steps
Steps

Display a list of tasks.

Get design library
Browse code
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
Published: October 2, 2024
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Use this component to show a sequence of tasks or events. For example, during troubleshooting, loading flows or activity timelines.
Use annotation to display timestamps when showing a timeline of events.
When using horizontal steps, switch to the vertical orientation as space becomes constrained.
Use three to seven steps in a sequence. This practice keeps the sequence easy to scan and follow.
Don't
Don’t use this component for navigation between steps. For example, wizard step navigation.
Features
Status

The status of a step conveyed via corresponding status indicator.

Header

A brief summary of the step to provide more context to users. It can be used to display the name of a task being performed, a popover that contains the step details, and a link to a detail page as needed.

Details - optional

A slot to display additional information corresponding to the step. For example, a description or list of sub-tasks being performed, a link to navigate to a detail page, or a button to let users perform an action on that step.

Orientation - optional

The steps can be shown with two different orientations: vertical and horizontal. Vertical is the default orientation.

Annotation - optional

A slot to display supplementary information. It can be used to show contextual metadata alongside each step, for example, a timestamp. In vertical orientation, the annotation appears to the left of the step. In horizontal orientation, it appears above the step.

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
Status indicator

Follow the writing guidelines for status indicator.

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific guidelines
ARIA live regions

Status updates are not automatically announced to assistive technology. For situations where the steps’ status change dynamically, the Steps component should be wrapped with live regions.

For example: <span aria-live="polite"><Steps steps={steps}/></span>

Alternative text

Provide a label for the Steps component using the ariaLabelledBy property.

<p id="stepsLabelId">Cloudformation deployment</p> <Steps ariaLabelledBy={"stepsLabelId"} steps={steps} />

Provide a description for the Steps component using the ariaDescribedby property.

<p id="stepsDescriptionId">Cloudformation deployment will affect the following resources...</p> <Steps ariaDescribedby={"stepsDescriptionId"} steps={steps} />

Provide alternative text for the status icon using the statusIconAriaLabel property.

<Steps steps={[status: "error", header: "Terminated process", statusIconAriaLabel="Error"]}/>

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
