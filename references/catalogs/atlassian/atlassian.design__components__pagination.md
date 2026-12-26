# Source

https://atlassian.design/components/pagination

Skip to:
Top Bar
Sidebar
Main Content
Design system
News
Search
Theme
Get started
Foundations
Components

Forms and input

Button
Calendar
Checkbox
Comment
Date time picker
Dropdown menu
Dropdown menu
Beta
Focus ring
Caution
Form
Radio
Range
Select
Text area
Text field
Toggle

Images and icons

Avatar
Avatar group
Icon
Image
Object
Logo
Tile

Labels

Badge
Date label
Lozenge
Tag
Tag group

Layout and structure

Page
Caution
Page header
Panel

Loading

Progress bar
Skeleton
Spinner

Messaging

Banner
Empty state
Flag
Inline message
Modal dialog
Spotlight
Section message

Navigation

Breadcrumbs
Link
Menu
Caution
Navigation system
Pagination
Tabs

Overlays and layering

Drawer
Caution
Inline dialog
Caution
Popup
Tooltip

Primitives

Overview
Box
Inline
Stack
Flex
Grid
Bleed
XCSS
Caution
Responsive
Text
MetricText
Pressable
Anchor
Focusable

Status indicators

Progress indicator
Progress tracker

Text and data display

Code
Dynamic table
Heading
Inline edit
Table
Caution
Table tree
Visually hidden

Libraries

CSS
Beta
CSS reset
Design tokens
Entry Points
Beta
Motion
Popper
Portal
Deprecated
Pragmatic drag and drop

Tooling

App provider
Beta
ESLint plugin
Storybook addon
Stylelint plugin
UI Styling Standard

Deprecated

Atlassian navigation
Deprecated
Blanket
Deprecated
Layout grid
Deprecated
Onboarding (spotlight)
Deprecated
Page layout
Deprecated
Side navigation
Deprecated
Rovo UI
Tools
AMP Patterns
Release phases
Contact us
Pagination
Pagination allows you to divide large amounts of content into smaller chunks across multiple pages.
Examples
Code
Usage
Changelog
Default

The default form of pagination.

1
2
3
4
5
Skipped pages from 6 to 9
…
10
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Pagination from '@atlaskit/pagination/pagination';



export default function PaginationDefaultExample(): React.JSX.Element {

	return (

		<Pagination

			nextLabel="Next"

			label="Page"

			pageLabel="Page"

			pages={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]}

			previousLabel="Previous"

		/>

	);

}
SHOW MORE
Truncation

When the number of pages exceeds the maximum display limit, an ellipsis is used to truncate the remaining pages.

When the current page is separated by more than five pages from both the first and last page, we use double truncation.

1
2
3
4
5
Skipped pages from 6 to 9
…
10
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Pagination from '@atlaskit/pagination/pagination';



export default function PaginationTruncationExample(): React.JSX.Element {

	return (

		<Pagination

			nextLabel="Next"

			label="Page"

			pageLabel="Page"

			pages={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]}

			previousLabel="Previous"

		/>

	);

}
SHOW MORE
Default selected index

You can specify index of the page to be selected by default.

1
Skipped pages from 2 to 4
…
5
6
7
Skipped pages from 8 to 9
…
10
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Pagination from '@atlaskit/pagination/pagination';



export default function PaginationDefaultSelectedIndexExample(): React.JSX.Element {

	return (

		<Pagination

			defaultSelectedIndex={5}

			pages={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]}

			nextLabel="Next"

			label="Page"

			pageLabel="Page"

			previousLabel="Previous"

		/>

	);

}
SHOW MORE
Contents
Default
Truncation
Default selected index
Was this page helpful?
Yes
No
We use this feedback to improve our documentation.
Design system
Get started
Foundations
Components
Rovo UI
Tools
Release phases
Contact us
News
Featured
Design blogs
Leadership talks
Team stories
Other libraries
Atlaskit﻿
, (opens new window)
Forge UI Kit﻿
, (opens new window)
Brand kit﻿
, (opens new window)
Careers
Life at Atlassian﻿
, (opens new window)
Design and content roles﻿
, (opens new window)
Developer roles﻿
, (opens new window)
Product roles﻿
, (opens new window)
© 2026 Atlassian
Trademark﻿
, (opens new window)
Privacy﻿
, (opens new window)
License
