# Source

https://cloudscape.design/components/anchor-navigation/?tabId=usage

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
Anchor navigation
Cloudscape Design System
Components
Anchor navigation
Anchor navigation

Allows users to quickly jump to specific page content via predefined anchor links.

Get design library
Browse code
Product details demo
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
Published: September 26, 2023
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Limit nesting to a maximum of three levels. For example, h2, h3, h4.
Ensure the anchor link text corresponds with the heading text that the link directs to. For example, General guidelines is the title of the text of both the anchor link and the content section.
Pair the anchor navigation component with a heading to increase the understandability of the list of links.
Provide the anchor navigation as visible element on the page or provide an access point to it. For example, include it within an expandable section on mobile views.
Don't
Don’t use anchor navigation to represent the information architecture of your application. Use side navigation instead.
Don’t use anchor navigation to represent a list of filters for page content. 
Features
Anchor links

A list of anchor links that represents the page headings (h2, h3, h4). Anchor links enable quick navigation to the corresponding content section. You have full control over the definition of the headings and sub-headings.


You can add a scroll motion to the content area, however be mindful of users with cognitive disabilities and respect their operating system settings.

Active state indicator

A visual indicator that enhances the active state of the selected link.

Content status label - optional

Include New or Updated labels next to the corresponding anchor link to highlight newly created or recently modified content. Define the timeline for the label permanence based on the frequency of releases and updates for your application. Consider 30 days as maximum time to expose the labels.

Additional configurations
Headings

The combination of anchor navigation and heading is intended to look similar on both desktop and mobile devices, for a cohesive user experience across different platforms.

Desktop: You can pair the anchor navigation component with a heading, for example, On this page, to provide context for the list of links that follow.

Mobile: You can include the anchor navigation within an expandable section. Stack it as the first element of the content area, and collapse the expandable section by default.

Motion

You can add a scroll motion to the content area, however be mindful of users with cognitive disabilities and respect their operating system settings.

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
Heading

When pairing the anchor navigation with a heading, use this text: On this page

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific guidelines
Alternative text

Provide a meaningful label for the anchor navigation through the ariaLabelledby property.

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
