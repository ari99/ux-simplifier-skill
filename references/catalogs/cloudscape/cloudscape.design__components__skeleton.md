# Source

https://cloudscape.design/components/skeleton/?tabId=usage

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
Skeleton
Cloudscape Design System
Components
Skeleton
Skeleton

A placeholder element giving the user feedback that content is loading.

Get design library
Browse code
Playground
API
Testing
Usage
On this section
General guidelines
Features
Accessibility guidelines
About this page
Published: May 20, 2026
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Use the skeleton component to indicate that content or data is loading and will appear shortly.
Use skeletons as a visual hint of the upcoming content. They should reflect the intended structure of the page, such as tables, lists, or text blocks, so users can anticipate what will be rendered. Skeletons don't need to match the final layout exactly, just convey the shape and intent of the content.
Use multiple skeletons to represent complex content, such as cards or paragraphs of text.
Replace skeletons with real content as soon as it becomes available. Transition individual elements independently when data arrives at different times (progressive loading).
Match the skeleton's height to the expected content size as closely as possible. By default, the skeleton component will match the text size and line height of its parent. Alternatively, use a predefined variant or set a custom height.
Set the skeleton width to the expected width of the content being loaded. Vary widths across multiple skeletons to create a more natural appearance.
Combine skeletons with the live region component to announce loading state changes to assistive technology users.
Don't
Don't use skeletons when the page structure is unknown. If the layout depends on the data being loaded, use a full-page loading state instead.
Don't animate or change skeleton dimensions while loading. The placeholder should remain stable until replaced by content.
Don't use a skeleton to replace the text content of a header. Screen readers rely on visible heading text for page navigation. Instead, render the skeleton with the matching heading variant styling, and replace it with a real header element once the text loads.
Features
Variant

Determines the default size of the skeleton loader. The default dynamic variant automatically adjusts to surrounding context by matching its height to the text height. Other variants (text-body-*, text-heading-*) can be used to make the skeleton match a specific text size from the design system.

Height

If none of the predefined variants are suitable, a skeleton can optionally be given a custom height.

Width

Determines the width of the skeleton. Use this to adjust the skeleton appearance to approximate the expected content length. For example, use smaller widths for headers or values that are likely to be short, and the default full width for full lines of text.

Composite skeletons

Multiple skeletons can be combined to represent complex content.

Preview
Code
Demo: skeleton loading text content
Show skeleton

Preview
Code
Demo: skeleton loading item card
Show skeleton

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific accessibility guidelines

The skeleton component renders with aria-hidden="true", which means it is invisible to assistive technology. This is intentional: the skeleton itself is a visual-only placeholder and conveys no meaningful content. This means that you must make the loading state available to assistive technologies in other ways, such as using a live region.


About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
