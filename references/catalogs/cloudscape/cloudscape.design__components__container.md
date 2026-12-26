# Source

https://cloudscape.design/components/container/?tabId=usage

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
Container
Cloudscape Design System
Components
Container
Container

With the container, you can present a group of pieces of content, indicating that the items are related. For example, a table is a type of container.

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
Published: June 10, 2020
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Use vertical and horizontal lines to separate pieces of content, if necessary.
Use a container to group similar items or display a list of attributes for a single item.
When a container includes media and text, provide enough space for the text content, to ensure readability. Optimal ratios are 2/3 text and 1/3 media, or half text and half media.
In a collection view where containers are displayed next to each other, use the same height for media.
For optimal display of media elements within narrow containers, position the media at the top. This arrangement allows more room for text content, enhancing readability.
Give each container a header that names its content. Screen reader users move between sections of a page by heading, and a container without a header has no heading.
Use the header divider when the header contains actions or filters and the content below it is dense, such as a table or a form.
Don't
Don't put containers inside containers. If you need to group information inside a container, consider using the header component to create sections within the container, or an embedded item card to display individual entities (such as files or individual resources) within the grouped content.
Don’t use containers simply for page hierarchy or for general page-layout purposes.
Don't use the header divider when the container is in the stacked variant.
Features
Header - optional

Use the header to display the title of the container. Additionally, you can include information and actions that apply to the entire content of the container, such as description, action stripe, counter, or an info link.

The h2 variant of the header component is designed to be used in this component.

Header divider - optional

Use it when the header holds controls or complex content and the content area also contains controls, tables or forms, so users need extra separation between the two. For example, several containers displayed together on a page.

Content

The area for primary container content. Common content types of a container are:

Form fields for creation and edit flows. Use the main content of a container for primary and required fields of a single item's configuration.

Key-value pairs for detail pages. Use the main content area to display key-value pairs that describe a single item's configuration.

Charts for dashboard pages. Use the main content area to display the visualization.

Tables that are displayed with other content, such as key-value pairs and supporting text. Use the embedded variant of the table in this case.

Footer - optional

Use a footer for secondary content. For example, in a creation flow, this area often contains an expandable section with advanced configuration options. Alternatively, the details as a hub pattern uses this area for a View all link that takes the user to a new page with the complete items list.

The footer can also contain elements like button icons (for example, share or download).

Media - optional

Optimized for content-oriented containers. Using the media feature allows displaying integrated images like photos and video thumbnails. You can define different placements and sizes of integrated images:

The dimensions and position of media content, such as images, can be tailored within a container. You can specify the height, width, position (top or side).

By default, an image stretches to fill the full width of the container when positioned at the top, or the full height when positioned on the side. To crop images, you can set a custom value for height or width as needed. However, ensure that essential elements remain visible to users and aren't unintentionally cropped out of the view.

For best results consider using 16:9 and 4:3 formats for large images, and 1:1 format for icons. The image will be cropped if the height/width specified don't match the aspect ratio of the image.

Video thumbnails can be linked to the video player page or trigger a custom action (e.g.: open a modal).

Variant

Default: used in standalone context.

Stacked: optimized to be displayed adjacent to other stacked components, see an example of key-value pairs in a container with a table.

Programmatic focus - optional

You can move focus to a container and scroll it into view, showing a focus ring at its location. Use this to send the user to a specific container, for example from a jump-to-item link, a table of contents entry, or opening a page from a deep link.

Writing guidelines
General writing guidelines

Use sentence case, but continue to capitalize proper nouns and brand names correctly in context.

Use end punctuation, except in headers and buttons. Don’t use exclamation points.

Use present-tense verbs and active voice.

Don't use please, thank you, ellipsis (...), ampersand (&), e.g., i.e., or etc. in writing.

Avoid directional language.

For example: use previous not above, use following not below.

Use device-independent language.

For example: use choose or interact not click.

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component specific guidelines

Provide alternative text that describes the function or purpose of the image. Ideally, the alternative text should provide instructive information that would be missed if a person cannot see the image. If the image is purely decorative, use the respective ARIA presentation role instead.

If the image is accompanied by text in the container that describes it sufficiently, there is no need to add alternative text to the image itself.

When providing alternative text, make sure to follow the alternative text guidelines.

If the image has important visual cues or content that needs to be exposed to the user (such as text) make sure it’s not cropped when the screen size changes.

When focus moves to a container, it is exposed as a labeled group and the focus ring shows at its location, so keyboard and screen reader users can tell where they have been taken. The container’s header provides the label, so always give a focusable container a header. Move focus only in response to a clear, user-initiated action — an unexpected change of focus is disorienting.

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
