# Source

https://cloudscape.design/components/error-boundary/?tabId=usage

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
Error boundary
Cloudscape Design System
Components
Error boundary
Error boundary

Rendered around any part of the application to isolate unexpected errors.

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
Published: December 8, 2025 | Last updated: November 26, 2025
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Use error boundaries to handle unexpected JavaScript errors in your application.
Implement a top-level error boundary to catch unhandled errors across your entire application.
Add section-level error boundaries only for custom components or when a different fallback experience is needed, such as replacing the default “Refresh page” action with a context-specific one like “Reload section."
Don't
Avoid wrapping application sections or components with error boundaries unless the fallback message needs to be distinct.
Don't use error boundaries for handling expected errors or asynchronous errors (use try-catch instead).
Features
Fallback structure

The fallback appears when an error is captured and typically shown in an error alert. All parts of the fallback messaging can be customized, allowing for localization or tailored messaging.

By default, it includes three elements:

Header

A short, direct statement of what went wrong. For example: “Unexpected error, content failed to show”.

Description

A concise explanation or suggested next step. For example:“Refresh to try again. We’re tracking the issue”. Along with an optional feedback link.

Action

A single primary button for the most relevant next step. For example:“Refresh page”.

Types
Standalone

When an error occurs within the wrapped content, the entire section will be replaced with the error fallback. This allows you to wrap specific parts of your application with an error boundary, providing granular control over error handling.

Built-in

Certain Cloudscape components like app layout content, container, modal or drawer have built-in error boundaries. these derive their settings from the closest standalone error boundary component up in the component hierarchy. This means that if an error occurs within a Cloudscape component with a built-in error boundary, the fallback message will be shown by the built-in error boundary, instead of propagating higher up in the components tree.

Scope

Error boundaries can apply to different scopes in your application:

Page-level: Handles fatal errors affecting the entire page.

Section-level: Handles errors in a specific part of a page.

For detailed guidance on when to use page vs section boundaries, see error types.


Writing guidelines
Accessibility guidelines
About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
