# Source

https://cloudscape.design/components/form/?tabId=usage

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
Form
Cloudscape Design System
Components
Form
Form

A section of a page that has interactive controls with which a user can submit information to a web server.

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
Apply the recommended max content area width and default panel states by setting contentType='form' in the app layout component.
When used within the app layout, full-page forms must be the first component in the content slot.
If there are unsaved changes invoke a modal when exiting the form.
Apply standard form validation. Use form field (client-side) and/or page level (server-side) validation depending on your use cases.
Refer to the single page create flow for additional design guidance on the pattern.
Don't
Don't use the "full-page" variant inside of a content layout component.
Features
Form header

Use the h1 variant of the header component in this area. The form header can include:

A title that clearly and concisely describes the purpose of the form.

An info link for page level help content (optional).

A description detailing the the form’s purpose (optional).

Form content

Form content is organized into sections using containers. Each container has a header with a title and an optional description. Info links may also be included and appended to the container header.

Form actions

Use the primary button for the main action to submit the form. Buttons should be right aligned.

Use link styling for the action of exiting the form, typically Cancel.

In case of secondary submit actions, use secondary button styling, and include it in between the primary and exit actions.

Do not deactivate the buttons. All form actions should be active by default.

Form error text

Use a validation error message for server-side failures.

Variant

There are two types of forms:

Full page (default)

This variant occupies the full page and applies the high contrast header and content overlap automatically.

Use this variant if you are following the single-page create or edit patterns.

Embedded

This variant does not contain a high contrast header.

Use this variant if the form is used in another context other than a create or edit page, one that doesn’t occupy the full page.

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

Keep the content simple. Be concise and focus on the information required for users to complete a step. Dense textual instructions defeat the purpose of the flow.

Refer to different mechanisms, such as help panel triggers and description text, to provide any additional information, per section, or per field.

Use sentence case for all text, including button labels. (Capitalize only the first word in a sentence or phrase as well as any proper nouns, such as service names.)

Form title

Use sentence case (not title case).

The heading should indicate the main purpose of the form or current step in a wizard.

Avoid articles (for example: a, an, the) to keep content short and actionable.

Include an Info link as needed.

Don’t use ampersands.

Form description

Descriptions should have end punctuation, with the only exception being if a description ends with an external link icon, which should not have a period after it.

Briefly summarize the purpose of the page and the main actions that users need to take on the page.

Use active voice and present tense.

The suggested length is about two lines.

For example: Find and register an available domain, or transfer your existing domains to Route 53.

Form actions

Use action verbs that reflect the goal of the form.

Follow the guidelines for button.

Form container header

Use sentence case (not title case).

The heading should indicate the contents of the section form.

Begin section headings with a noun.

Avoid articles (for example: a, an, the).

Form container descriptions

Briefly summarize the purpose of the section and the main action that users need to take. Use active voice and present tense.

For example: Provide the code for your function. Use the editor if your code doesn’t require custom libraries. If you need custom libraries, you can upload your code and libraries as a .ZIP file.

Validation form error

Follow the guidelines for error messages.


Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific guidelines
Forms

Ensure the forms are keyboard accessible.

Auto focus the first field by default. This allows users to tab through elements in the form in a logical way.

Focus the first field with an error message if the validation has failed. See make errors discoverable in the validation pattern for more details.

Allow resubmission and revalidation of the form information.

The form doesn’t ship with the tag or role form, so make sure you set it.

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
