# Source

https://cloudscape.design/components/app-layout-toolbar/?tabId=usage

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
App layout toolbar
Cloudscape Design System
Components
App layout toolbar
App layout toolbar

Provides page structure for productive use cases, which offers collapsible side navigation, tools panel, drawers, and split panel, in the form of a toolbar.

Get design library
Browse code
Preview
API
Testing
Usage
On this section
General guidelines
Features
Writing guidelines
Accessibility guidelines
About this page
Published: March 17, 2025
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Only use one type of app layout in a product.
Use this app layout for productive use cases that require high levels of user interaction and focus. For more help choosing the application layout that best supports your use case, follow the guidelines for layout.
Arrange your content in a coherent hierarchy and follow the grid and column layout rules.
Don't
When you’re adding or removing flashbars, don't actively change the content scrolling position.
Don’t nest app layouts.
Never display an empty toolbar, or one with just side navigation and tools.
Features
Navigation

Use the navigation panel region for the side navigation. The panel can be open, closed, or hidden.

When opened, a user can close the panel with the angle-left icon button in the upper-right corner.

When closed, a user can open the panel with the trigger with menu icon.

The default state (open or closed) depends on the main content type and the initial viewport size.

The side navigation is closed by default on the homepage (for first time users), forms, and wizards.

In all other pages the side navigation is open by default on desktop viewports.

The side navigation is always closed by default for mobile viewports.

Content

The content area is the main content of the page, where users focus their attention the most. For most pages, it has a fixed max-width. For some content-heavy patterns, including full-page table and cards, or unique use-cases such as a canvas layout or a full-page task board, the content area should take up 100% of the available space.

The predefined content types are:

Dashboard - any page using a multi-column dashboard pattern.

Form - any page using a form component, such as single-page create and edit patterns.

Table or Cards - any page using the full-page table or full-page cards pattern.

Wizard - any page using a wizard component or multi-page create pattern.

Default - any page that doesn’t fall into one of the above categories, such as dashboards, resource details, and other custom layouts. These pages are typically constructed using a page header and a content-level grid component that wraps all page elements.

The type of content determines the default state of the navigation panel, as well as max content width for some pages including table, cards, and dashboard.

Notifications

The notifications area is a dedicated section at the top of a page that displays notifications such as flashbars. This area can be sticky or non-sticky. When sticky, all notifications stay at the top of the page, no matter the user's scrolling position.

For mobile viewports, the sticky feature is off.

Follow the guidelines for sticky flashbar.

Use the high-contrast headerVariant to apply a dark visual context to the header. The component displays a dark header background and adjusts the color of elements inside to meet color contrast.

Breadcrumbs

The breadcrumbs area is a dedicated section in the toolbar that displays breadcrumbs. It’s important that this area doesn’t go unused, in order to help promote an efficient use of space.

Tools

Use the tools region to implement the help panel and the tutorial panel. Panels can be open, closed, or hidden. Set the help panel as closed by default, except if a tutorial panel is implemented.

When opened, a user can close the panels with the angle-right icon button in the upper-right corner. The panel can also be closed with the trigger with status-info icon.

When closed, a user can open the panels with the trigger with status-info icon. The help panel can also be opened with an info link in the content area.

Drawers

Use drawers to implement panels for supplementary task completion or feature access. Drawers can be open or closed by default on desktop viewports depending on your use-case. Drawers should be closed on mobile viewports by default. Follow the guidelines for secondary panels.

Each drawer is represented by an icon hosted in the trigger bar on the upper right-hand side of the AppLayout.

When opened, a user can close the drawer with the close button in the upper-right corner, or by clicking on the icon in the trigger bar.

When closed, a user can open each drawer with its corresponding trigger button.

Use the optional trigger badge to indicate a state change on the drawer, such as signifying new messages or updated content. A visual indicator will be displayed on the drawer icon.

When possible, use a commonly-identified icon for custom drawers. For example, a contact icon for chat, or notification icon for notifications. Follow the guidelines for iconography.

Split panel

Use the splitPanel region to implement the split panel on a split view. The split panel can be open, closed, or hidden. Set the split panel as closed by default.
There are two possible positions:

Split panel in side position

Users can close the side panel with the angle-right icon button in the upper-right corner. Additionally, the side panel can also be closed using the trigger with view-vertical icon.

Users can open the side panel with the trigger with view-vertical icon.

Split panel in bottom position

Users can close the bottom panel with the angle-down icon button in the upper-right corner.

Users can open the bottom panel with the angle-up icon button.

The side position requires sufficient horizontal space. When there is not enough space, the panel automatically falls back to the bottom position and the "Side" preference becomes disabled. The preference is restored when space becomes available. On mobile, the position is always bottom.

When users make a selection within the resource collection, make sure the split panel is open. Follow the guidelines for split view.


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

Follow the writing guidelines for side navigation, help panel, split panel and drawer.

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific guidelines
Alternative text

Set the drawer button labels using the ariaLabels property on drawers. Use recognizable names as these are used on the trigger button tooltip text as well as in the overflow dropdown.

Set the side nav and tools button labels using the labels app layout property corresponding to the language context.

Provide alternative text for the help panel icon and info links that trigger the help panel.

For example: Open help

Provide alternative text for the X close icon and external icons according to the alternative text guidelines.

For example: Close help

ARIA live regions

The notifications region does not come with an aria-live region because it might contain flash messages of varying severities. Refer to the alerts and flashbars focus management guidelines for more information on how to announce these updates.

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
