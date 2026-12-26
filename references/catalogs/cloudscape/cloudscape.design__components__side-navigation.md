# Source

https://cloudscape.design/components/side-navigation/?tabId=usage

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
Side navigation
Cloudscape Design System
Components
Side navigation
Side navigation

A list of navigational links that point to the pages within an application.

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
Published: May 4, 2020
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Avoid linking outside of your application from the side navigation. If you need to do that, add the flag external to navigation links.
Sparingly use dividers to separate sets of links that are fundamentally not related to each other.
Follow the guidelines for service navigation on how to structure your navigation information architecture and map it to breadcrumbs.
Use New labels in the side navigation to mark new pages. Keep labels for 30 days after launch. See the guidance for announcing new features.
If needing to place both a badge, such as a notifications badge, and a New label next to the same navigational link, place the New label to the right of the badge.
Use SVG format for logos.
When using the collapsible nav pattern, give each item a distinct, meaningful icon that can be used as an identifier in the collapsed state. Items without icons will not be shown in the collapsed rail.
In a collapsible navigation, apply icons consistently at one level of the navigation: give every sibling in that level an icon. For example, all parent pages, or all children of a section.
Don't
Avoid sections with only two links.
Avoid using sections and expandable link groups together in the same menu.
Don’t use badges with section headers or for labeling links with static messages. For example: Preview, New, or Beta.
Don't add icons purely for decoration. When using the collapsible side navigation pattern, use icons that are easily recognizable and universally accepted, or conduct usability testing to validate icon meanings.
Don't reuse the same icon for multiple links.
Features
Header

The application name is displayed at the top of the navigation panel, so the user can see which application they’re using.

Items control - optional

The side navigation provides an area below the header and above the items, where a custom item control can be added.
For example, adding a select or segmented control to let users toggle the content of the side navigation.

Link structure

The first link listed in the side navigation, below the header, should correspond with the default landing page for a returning user of the application. Often, this may be a dashboard or an item list. This differs with the landing page for either a first-time user or when items don’t exist within the application. In such cases, the landing page should be the application homepage.

Sections

Sets of links can be grouped together under a single header. The header itself is not a link to a page but provides the ability to expand and collapse the section.

Section groups

Set of items that are conceptually related to each other, and can be displayed under a single heading to provide further organization. You can nest sections, links, link groups and expandable link groups within a section group depending on your information architecture needs.

Expandable link groups

Link groups support nested page information architectures. Set the group of child links as hidden by default until either a user has navigated to a page within the link group, including the parent, or has explicitly expanded the group into view.

Link groups

Only to be used when the information for an existing item must be split between multiple detail pages. This link grouping should only appear after an existing item is selected by the user.

Dividers

Dividers provides the ability to organize the side panel by separating major sets of links that are fundamentally not related to each other.

Badges

Use badges in the navigation to flag actionable areas. For example, you can use them for notifications.

Labels

Add a label next to items to mark a feature as new, beta, or restricted. Follow the guidelines for announcing new features, announcing beta and preview features, and restricted feature messaging.

App layout

Place the side navigation in the navigation region of app layout.

Icons & collapsible nav - optional

Icons are intended to be used in collapsible navigations. When collapsed, the side navigation renders as a navigation rail, or a narrow column of icons. Each visible item's text label appears as a tooltip on hover and keyboard focus. When icons are used, the visual style of the items adapt automatically to better suit the layout.

Consider a collapsible navigation when:

Your service is used frequently and repeatedly, where users move between areas, compare sections, and build routines. It's not ideal for products that are single-task oriented.

Your destinations can be represented by clear, distinct icons that are easily recognizable.

Most pages in your product are full-width content that would suffer from a always expanded nav, such as such as dashboards, canvases, or wide tables.

Your IA has fewer than 10 primary destinations that would collapse to icons.

Text labels reduce ambiguity and increase the target size of each item. Treat the navigation rail as a space-saving option for expert, repeat users, not the default for every service.

When applying icons, follow these guidelines:

Add icons to the children of sections or section groups. Section headers are hidden when collapsed, so only icon-bearing children appear in the collapsed state.

Place icons on the parent expandable link groups and link groups rather than their children. Link group children are hidden in the collapsed state.

Apply icons consistently to all elements in a group.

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

Use sentence case (not title case).

Use nouns representing objects or features, don't use verbs.

Keep link names and section headers as short as possible while maintaining clarity, and avoid jargon or abbreviations the user may not know.

Avoid articles (a, an, the) in headings to keep content short and actionable.

Keep labels short and unambiguous so they work both inline and as help text in the collapsed state.

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific guidelines
Roles and landmarks

Side navigation does not come with its own navigation role, because this is already provided by an enclosing app layout component.

If you wish to use side navigation outside of app layout, make sure that you wrap it inside a properly labelled <nav> block.

Collapsible nav (navigation rail)

Active state: The expanded navigation bolds the active item; because icons can't be bold, the active navigation rail icon uses a high-contrast background highlight to differentiate it from the rest.

Focus management: When the navigation collapses, focus must not be lost. If the focused item stays visible, focus stays; if it becomes hidden (an item without an icon, or a section header), focus moves to the toggle.

Toggle button: The toggle needs an accessible label and aria-expanded reflecting the collapsed state; if separate open and close controls are used, only the persistent one carries aria-expanded. For an in-container toggle that both expands and collapses, keep it rendered in both the expanded and collapsed states and retain focus on it across the toggle so focus is never lost.


About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
