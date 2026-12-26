# Source

https://cloudscape.design/components/pagination/?tabId=usage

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
Pagination
Cloudscape Design System
Components
Pagination
Pagination

Provides horizontal navigation between pages of a collection.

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
Published: November 5, 2020
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
General guidelines
Do
Use pagination to provide horizontal navigation between pages of a collection. Most common use-cases include different types of collection views: tables, cards, lists.
Use the default pagination when you need a simple pagination pattern for a collection that will not change size.
Consider using the jump to page feature when pagination becomes truncated, typically when datasets exceed 9 pages. This allows users to quickly navigate to a specific page without relying on multiple sequential clicks.
Use the compact pages variant in space-constrained layouts where a full row of numbered page buttons does not fit.
Don't
Don't use pagination if the majority of your users operate on really small collection (less than five elements).
Don’t use open end pagination if you can determine the full size of the collection.
Features
Basic controls

Pagination includes several mechanisms to move between pages:

Left arrow

Navigates backward one page.

Inactive when the first page is selected.

Numbers

Redirect directly to a certain collection page.

The number of pages changes based on the filter results.

Right arrow

Navigates forward one page.

Inactive when the last page is selected.

Ellipsis

Ellipsis is included at the end of the pagination element when the total amount of items is unknown (see Open end pagination).

Open end pagination

Open end pagination is a pagination variant for cases when it’s impossible to determine the full size of the data set. This can happen when, for example, the API does not return the total number of items, or it’s not paginated. The open end variant always displays ellipsis before the next page icon. The next button is always active so that users can load the next page of items.

Jump to page - optional

This allows users to directly navigate to a specific page by entering a page number. This feature is particularly useful for large data sets where navigating through multiple pages can be time-consuming. The jump to page feature should be put in "loading" state when the requested page is being loaded (server-side pagination).

Compact - optional

This displays the current page and total number of pages as a single counter instead of a row of numbered page buttons. This is useful for space-constrained layouts where a full row of page buttons does not fit. For example, 1 of 3. When openEnd is true, a plus sign after the page count indicates that more pages are available.

Accessibility guidelines
General accessibility guidelines

Follow the guidelines on alternative text and Accessible Rich Internet Applications (ARIA) regions for each component.

Make sure to define ARIA labels aligned with the language context of your application.

Don't add unnecessary markup for roles and landmarks. Follow the guidelines for each component.

Provide keyboard functionality to all available content in a logical and predictable order. The flow of information should make sense.

Component-specific guidelines
Alternative text

Define labels for the pagination buttons through the labels property according to the alternative text guidelines.

When using multiple Pagination on a page, define paginationLabel to help users with context setting.

State where the icon takes the user to.

For example: Previous page or even page numbers (such as Page 6) rather than left or right.

About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
