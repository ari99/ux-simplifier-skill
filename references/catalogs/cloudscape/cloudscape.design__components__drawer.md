# Source

https://cloudscape.design/components/drawer/?tabId=usage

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
Drawer
Cloudscape Design System
Components
Drawer
Drawer

A panel that displays supplementary content on a page, which supports task completion or feature access.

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
Published: November 3, 2023 | Last updated: May 21, 2026
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Persist the user preference for drawer open or closed when users navigate across pages.
For drawers that are opened from an on-page action and need an empty state as a default state, display an empty state in the drawer. Follow the guidelines for empty states.
For more information on the use of drawer, help panel, and split panel, see secondary panels.
Use the footer to host persistent actions or contextual information that must remain accessible while users scroll through the panel’s content.
Use backdrop for drawers with absolute or fixed position that overlay and partially obscure page content.
Don't
Don’t put critical content in a drawer. Content in a drawer should be supplemental and not required for a user to complete their task.
Don’t trigger a drawer from a modal.
Don’t use a drawer for item selection, instead use a split panel.
Don't overwhelm users with information. Be selective on the content of the drawer and keep it concise to minimize cognitive load.
Don't overload the footer with too much content. Keep it focused on the most important content related to the drawer.
Features
Content features
Header

The header area should contain a title that explains the content of the drawer in a concise manner. This should be the only <h2> in the drawer.

Content

Drawer content is a space for supplementary features or assistance in task completion. Unlike the help panel content, drawer content can be interactive and may include inputs, expandable sections, and other dynamic components. Common content types in a drawer are:

Inputs and text areas for feedback or queries

Key-value pairs for summaries

Links and buttons for sharing content

Expandable sections for progressive disclosure or simplifying the interface

Footer - optional

An area at the bottom of the panel to display content, for example text or prompt input in a chat experience. Footer is sticky by default and remains visible when users scroll.

App layout integration

Place a drawer in the drawers region of app layout to get properties such as default drawer width and dismiss control functionality.

Layout features
Position - optional

Determines how the drawer is rendered and positioned on the page. The four supported positions are:

static - The drawer follows the normal page flow. It appears inline with surrounding content and scrolls with the page. This is the default behaviour and is best suited for drawers embedded within a custom layout. This is the only supported position when using drawers in combination with app layout.

sticky - The drawer remains visible within its scrollable area, staying anchored to the top or bottom edge as the user scrolls. This position is only supported by top and bottom placements.

absolute - The drawer is positioned relative to its nearest positioned parent container. Use this when you need the drawer to overlay content within a specific section of the page.

fixed - The drawer is positioned relative to the browser viewport and remains in place regardless of scrolling. Use this for drawers that should always be visible on screen, such as global panels or overlays.

Placement

Drawers using all positions except static must specify placement to determine the edge the drawer is anchored to. The four supported placements are:

start - Anchored to the inline-start edge (left in left-to-right languages, right in right-to-left languages).

end - Anchored to the inline-end edge (right in left-to-right languages, left in right-to-left languages).

top - Anchored to the top edge.

bottom - Anchored to the bottom edge.

Offsets - optional

Use offsets to add spacing between the drawer and the edges of its container, preventing overlaps with other drawers, sticky headers, or fixed elements on the page. Not supported for static drawers.

Backdrop - optional

Displays a semi-transparent overlay behind the drawer, dimming the rest of the page to draw focus to the drawer content. When a backdrop is active, clicking outside the drawer or pressing Escape will close it. Available with absolute and fixed positions. Not supported for drawers used in combination with app layout.

Close action - optional

Renders a close button in the drawer header, giving users a clear way to dismiss the drawer. When clicked, it triggers the close event alongside any backdrop-based dismissal methods. Not supported for drawers used in combination with app layout - use app layout drawers visibility controls instead.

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

Keep the content succinct. Users should be able to quickly scan content without scrolling. Content that's in a drawer should never include critical information.

To keep content concise, rely on page element context as much as possible.

Follow the writing guidelines for any child component in the content area.

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and ARIA regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

More accessibility guidelines

Component-specific guidelines
Semantic role and labelling

When using drawers with a semantic role (role="region", the default for positions sticky, absolute, and fixed), the drawer container is automatically labelled with its header contents. Set an explicit ariaLabel or ariaLabelledby when a header is not provided or when the header text alone does not sufficiently describe the drawer's purpose.

When using role="presentation", the drawer does not expose any landmark semantics. In this case, place the drawer inside a custom semantic container (such as <nav> or <aside>) to ensure assistive technologies can identify the region appropriately.

Focus management

By default, the drawer automatically moves focus into its container when it opens and returns focus to the previously focused element when it closes. This built-in behaviour requires the drawer to use a semantic role, and the trigger element to be available in the DOM when the drawer closes. When these conditions are not met, you must implement a custom focus management solution (e.g. using ref.focus() on open and focusBehavior.returnFocus on close).

Close action

The close action button requires a distinct ariaLabel (e.g. "Close panel" or "Close filter drawer") to clearly communicate its purpose to screen reader users. Avoid generic labels like "Close" when multiple drawers or dismissible panels are present on the same page, as users need to distinguish which element will be dismissed.

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
