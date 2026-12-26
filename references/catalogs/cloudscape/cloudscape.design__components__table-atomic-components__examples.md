# Source

https://cloudscape.design/components/table-atomic-components/examples/?tabId=usage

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
Atomic table examples
Table root
Table head
Table header cell
Table body
Table row
Table body cell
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
Table atomic components
Atomic table examples
Cloudscape Design System
Components
Table atomic components
Atomic table examples
Atomic table examples

Examples of tables composed with the table atomic components.

On this page
Sorting, selection, filtering and pagination
Grid layout playground
Virtualization
About this page
Published: November 12, 2026
Did this page help you?
Your feedback helps us improve our documentation.
Yes
No
Provide additional feedback
Sorting, selection, filtering and pagination

With the table atomic components, you compose sorting, selection, filtering and pagination yourself. This example shows one way to do it, using the collection hooks to manage the items and the atomic components to render the table, including its loading, empty and no-match states.

Preview
Code
Instances (42)
1
2
3
4
5
Name
Instance ID
Type
State
Availability zone
Launch time
web-server-01
i-1a2b3c4d
t3.micro
Running
us-east-1a
2026-01-01
web-server-02
i-1a2b5b3c
c5.xlarge
Pending
us-east-1a
2026-01-12
web-server-03
i-1a2b7a2b
m5.large
Stopped
us-east-1a
2026-01-23
web-server-04
i-1a2b991a
t3.small
Running
us-east-1b
2026-02-03
web-server-05
i-1a2bb809
t3.micro
Pending
us-east-1b
2026-02-14
web-server-06
i-1a2bd6f8
c5.xlarge
Stopped
us-east-1b
2026-02-25
web-server-07
i-1a2bf5e7
m5.large
Running
us-west-2a
2026-03-08
web-server-08
i-1a2c14d6
t3.small
Pending
us-west-2a
2026-03-19
web-server-09
i-1a2c33c5
t3.micro
Stopped
us-west-2a
2026-03-30
web-server-10
i-1a2c52b4
c5.xlarge
Running
eu-west-1c
2026-04-10
Grid layout playground

In grid layout, table root renders the table as a CSS grid, and you set the width of each column up front. A column can have a fixed width, share the remaining space with other columns by weight, or grow up to a maximum width, and flexible columns can also have a minimum width. Use this playground to try each kind of column, and switch the container width to see minimum widths make the table scroll horizontally instead of squeezing its columns.

Preview
Code
Name
Sizing
Flex
Flex weight
Minimum width (px)
Type
Sizing
Flex
Flex weight
Minimum width (px)
Size
Sizing
Fixed
Width (px)
Status
Sizing
Capped
Minimum width (px)
Maximum width (px)
Container width
Full width
480px
columnLayout={{ type: 'grid', columns: [{"size":{"flex":2},"minWidth":160},{"size":{"flex":1},"minWidth":120},{"size":120},{"minWidth":100,"maxWidth":200}] }}
Resources (6)
Name
Type
Size
Status
analytics-pipeline-primary
Stream
12 GB
Active
customer-records
Database
840 GB
Active
image-thumbnails
Bucket
3.1 TB
Archived
nightly-report-job
Function
45 MB
Disabled
session-cache
Cache
6 GB
Active
web-frontend-assets
Bucket
210 GB
Pending deletion
Virtualization

The table atomic components don't virtualize rows themselves, but they expose the properties a virtualization library needs. Table body and table row take a position style for placing rows, and the row count on table root and row index on table row let assistive technologies announce every row, not only the rendered ones. This example connects them to TanStack Virtual to render 10,000 rows in a scroll container with a sticky header. For a table that scrolls with the page, use TanStack's window virtualizer instead.

Preview
Code
Products (10,000)
Name
Category
Price
Stock
Rating
Name
Category
Price
Stock
Rating
Product 00001
Books
$1.00
0
1.0
Product 00002
Electronics
$80.19
37
2.3
Product 00003
Garden
$159.38
74
3.6
Product 00004
Kitchen
$238.57
111
4.9
Product 00005
Toys
$317.76
148
2.1
Product 00006
Books
$396.95
185
3.4
Product 00007
Electronics
$476.14
222
4.7
Product 00008
Garden
$55.33
259
1.9
Product 00009
Kitchen
$134.52
296
3.2
Product 00010
Toys
$213.71
333
4.5
Product 00011
Books
$292.90
370
1.7
Product 00012
Electronics
$372.09
407
3.0
Product 00013
Garden
$451.28
444
4.3
Product 00014
Kitchen
$30.47
481
1.5
Product 00015
Toys
$109.66
518
2.8
Product 00016
Books
$188.85
555
4.1
Product 00017
Electronics
$268.04
592
1.3
Product 00018
Garden
$347.23
629
2.6
Product 00019
Kitchen
$426.42
666
3.9
Product 00020
Toys
$5.61
703
1.1
Product 00021
Books
$84.80
740
2.4
Product 00022
Electronics
$163.99
777
3.7
Product 10000
Toys
$321.81
963
2.7
About
Connect
Privacy 
Site terms 
Cookie preferences
© 2026, Amazon Web Services, Inc. or its affiliates. All rights reserved.
Made with ❤️ at AWS
Displaying instances 1 to 10 of 42
