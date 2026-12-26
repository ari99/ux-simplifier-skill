# Source

https://atlassian.design/components/breadcrumbs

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
Breadcrumbs
Beta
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
Breadcrumbs
Breadcrumbs are a navigation system used to show a user's location in a site or app.
Examples
Code
Usage
Changelog
Default

The default form of breadcrumbs.

Item 1
Item 2
Item 3
Item 4
Item 5
Item 6
Item 7
Item 8
Copy link
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Breadcrumbs from '@atlaskit/breadcrumbs/breadcrumbs';

import { BreadcrumbsCurrentItem } from '@atlaskit/breadcrumbs/breadcrumbs-current-item';

import { BreadcrumbsItem } from '@atlaskit/breadcrumbs/breadcrumbs-item';



const BreadcrumbsDefaultExample = (): React.JSX.Element => {

	return (

		<Breadcrumbs>

			<BreadcrumbsItem href="/item" text="Item 1" />

			<BreadcrumbsItem href="/item" text="Item 2" />

			<BreadcrumbsItem href="/item" text="Item 3" />

			<BreadcrumbsItem href="/item" text="Item 4" />

			<BreadcrumbsItem href="/item" text="Item 5" />

			<BreadcrumbsItem href="/item" text="Item 6" />

			<BreadcrumbsItem href="/item" text="Item 7" />

			<BreadcrumbsCurrentItem href="/item" text="Item 8" />

		</Breadcrumbs>

	);

};



export default BreadcrumbsDefaultExample;
SHOW MORE
Long breadcrumbs

When a breadcrumb contains more than eight items, the breadcrumb auto-collapses and uses ellipses to indicate more information. The first and last items are shown by default. Users expand the breadcrumb by selecting the ellipsis.

Item 1
…
Item 10
Copy link
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Breadcrumbs from '@atlaskit/breadcrumbs/breadcrumbs';

import { BreadcrumbsCurrentItem } from '@atlaskit/breadcrumbs/breadcrumbs-current-item';

import { BreadcrumbsItem } from '@atlaskit/breadcrumbs/breadcrumbs-item';



const BreadcrumbsLongExample = (): React.JSX.Element => {

	return (

		<Breadcrumbs>

			<BreadcrumbsItem href="/item" text="Item 1" />

			<BreadcrumbsItem href="/item" text="Item 2" />

			<BreadcrumbsItem href="/item" text="Item 3" />

			<BreadcrumbsItem href="/item" text="Item 4" />

			<BreadcrumbsItem href="/item" text="Item 5" />

			<BreadcrumbsItem href="/item" text="Item 6" />

			<BreadcrumbsItem href="/item" text="Item 7" />

			<BreadcrumbsItem href="/item" text="Item 8" />

			<BreadcrumbsItem href="/item" text="Item 9" />

			<BreadcrumbsCurrentItem href="/item" text="Item 10" />

		</Breadcrumbs>

	);

};



export default BreadcrumbsLongExample;
SHOW MORE
Max items

You can customise the maximum number of breadcrumbs using the maxItems prop. When there are more than the maximum number of nested links, the breadcrumb auto-collapses with an ellipses in between the items. Select the ellipses to reveal the hidden items.

Item 1
…
Item 6
Copy link
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Breadcrumbs from '@atlaskit/breadcrumbs/breadcrumbs';

import { BreadcrumbsCurrentItem } from '@atlaskit/breadcrumbs/breadcrumbs-current-item';

import { BreadcrumbsItem } from '@atlaskit/breadcrumbs/breadcrumbs-item';



const BreadcrumbsMaxItemsExample = (): React.JSX.Element => {

	return (

		<Breadcrumbs maxItems={3}>

			<BreadcrumbsItem href="/item" text="Item 1" />

			<BreadcrumbsItem href="/item" text="Item 2" />

			<BreadcrumbsItem href="/item" text="Item 3" />

			<BreadcrumbsItem href="/item" text="Item 4" />

			<BreadcrumbsItem href="/item" text="Item 5" />

			<BreadcrumbsCurrentItem href="/item" text="Item 6" />

		</Breadcrumbs>

	);

};



export default BreadcrumbsMaxItemsExample;
SHOW MORE
Expanded overflow

When expanded, breadcrumbs that exceed the page width will overflow to the next line.

Item
…
A sixth item
Copy link
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Breadcrumbs from '@atlaskit/breadcrumbs/breadcrumbs';

import { BreadcrumbsCurrentItem } from '@atlaskit/breadcrumbs/breadcrumbs-current-item';

import { BreadcrumbsItem } from '@atlaskit/breadcrumbs/breadcrumbs-item';



const BreadcrumbsExpandedExample = (): React.JSX.Element => {

	return (

		<div

			style={{

				maxWidth: '500px',

			}}

		>

			<Breadcrumbs maxItems={5}>

				<BreadcrumbsItem href="/item" text="Item" />

				<BreadcrumbsItem href="/item" text="Another item" />

				<BreadcrumbsItem href="/item" text="A third item" />

				<BreadcrumbsItem href="/item" text="A fourth item with a very long name" />

				<BreadcrumbsItem href="/item" text="Item 5" />

				<BreadcrumbsCurrentItem href="/item" text="A sixth item" />

			</Breadcrumbs>

		</div>

	);

};



export default BreadcrumbsExpandedExample;
SHOW MORE
Items before or after collapse

The number of items shown before or after auto-collapse can be customized. This is useful when people need more information on the breadcrumb hierarchy to be aware of their location within the app.

To reduce screen clutter, it's recommended to only display the first and last items when collapsing.

Item 1
Item 2
Item 3
…
Item 9
Item 10
Copy link
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Breadcrumbs from '@atlaskit/breadcrumbs/breadcrumbs';

import { BreadcrumbsCurrentItem } from '@atlaskit/breadcrumbs/breadcrumbs-current-item';

import { BreadcrumbsItem } from '@atlaskit/breadcrumbs/breadcrumbs-item';

import { Box } from '@atlaskit/primitives/compiled/box';



const BreadcrumbsBeforeAfterCollapseExample = (): React.JSX.Element => {

	return (

		<Box>

			<Breadcrumbs itemsBeforeCollapse={3} itemsAfterCollapse={2}>

				<BreadcrumbsItem href="/item" text="Item 1" />

				<BreadcrumbsItem href="/item" text="Item 2" />

				<BreadcrumbsItem href="/item" text="Item 3" />

				<BreadcrumbsItem href="/item" text="Item 4" />

				<BreadcrumbsItem href="/item" text="Item 5" />

				<BreadcrumbsItem href="/item" text="Item 6" />

				<BreadcrumbsItem href="/item" text="Item 7" />

				<BreadcrumbsItem href="/item" text="Item 8" />

				<BreadcrumbsItem href="/item" text="Item 9" />

				<BreadcrumbsCurrentItem href="/item" text="Item 10" />

			</Breadcrumbs>

		</Box>

	);

};



export default BreadcrumbsBeforeAfterCollapseExample;
SHOW MORE
Controlled

Set isExpanded to true to expand the breadcrumbs. Use the onExpand prop to expand the breadcrumbs, when a user interacts with the ellipsis button.

Item 1
…
Item 10
Copy link
Toggle
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useState } from 'react';



import Breadcrumbs from '@atlaskit/breadcrumbs/breadcrumbs';

import { BreadcrumbsCurrentItem } from '@atlaskit/breadcrumbs/breadcrumbs-current-item';

import { BreadcrumbsItem } from '@atlaskit/breadcrumbs/breadcrumbs-item';

import Button from '@atlaskit/button/default/button';

import { Box } from '@atlaskit/primitives/compiled/box';



const BreadcrumbsControlledExample = (): React.JSX.Element => {

	const [isExpanded, setExpanse] = useState(false);

	return (

		<Box>

			<Breadcrumbs isExpanded={isExpanded} onExpand={() => setExpanse(!isExpanded)}>

				<BreadcrumbsItem href="/item" text="Item 1" />

				<BreadcrumbsItem href="/item" text="Item 2" />

				<BreadcrumbsItem href="/item" text="Item 3" />

				<BreadcrumbsItem href="/item" text="Item 4" />

				<BreadcrumbsItem href="/item" text="Item 5" />

				<BreadcrumbsItem href="/item" text="Item 6" />

				<BreadcrumbsItem href="/item" text="Item 7" />

				<BreadcrumbsItem href="/item" text="Item 8" />

				<BreadcrumbsItem href="/item" text="Item 9" />

				<BreadcrumbsCurrentItem href="/item" text="Item 10" />

			</Breadcrumbs>

			<Button appearance="primary" onClick={() => setExpanse(!isExpanded)}>

				Toggle

			</Button>

		</Box>

	);

};



export default BreadcrumbsControlledExample;
SHOW MORE
Breadcrumbs with icon
Icon before

Use iconBefore to display an icon before the breadcrumb.

Icon before
Current page
Copy link
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Breadcrumbs from '@atlaskit/breadcrumbs/breadcrumbs';

import { BreadcrumbsCurrentItem } from '@atlaskit/breadcrumbs/breadcrumbs-current-item';

import { BreadcrumbsItem } from '@atlaskit/breadcrumbs/breadcrumbs-item';

import ImageIcon from '@atlaskit/icon/core/image';



const BreadcrumbsItemIconBeforeExample = (): React.JSX.Element => {

	return (

		<Breadcrumbs>

			<BreadcrumbsItem elemBefore={<ImageIcon label="" />} text="Icon before" />

			<BreadcrumbsCurrentItem href="/current-page" text="Current page" />

		</Breadcrumbs>

	);

};



export default BreadcrumbsItemIconBeforeExample;
SHOW MORE
Icon after

Use iconAfter to display an icon after the breadcrumb.

Icon after
Current page
Copy link
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Breadcrumbs from '@atlaskit/breadcrumbs/breadcrumbs';

import { BreadcrumbsCurrentItem } from '@atlaskit/breadcrumbs/breadcrumbs-current-item';

import { BreadcrumbsItem } from '@atlaskit/breadcrumbs/breadcrumbs-item';

import ImageIcon from '@atlaskit/icon/core/image';



const BreadcrumbsItemIconAfterExample = (): React.JSX.Element => {

	return (

		<Breadcrumbs>

			<BreadcrumbsItem iconAfter={<ImageIcon label="" />} text="Icon after" />

			<BreadcrumbsCurrentItem href="/current-page" text="Current page" />

		</Breadcrumbs>

	);

};



export default BreadcrumbsItemIconAfterExample;
SHOW MORE
Truncation width

When a truncationWidth is specified, long item names will truncate and a tooltip containing the full item name will appear on hover. If unspecified, truncation only happens when an item cannot fit alone on a line.

Confluence
The new Confluence experience will soon be on for everyone
Current page
Copy link
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Breadcrumbs from '@atlaskit/breadcrumbs/breadcrumbs';

import { BreadcrumbsCurrentItem } from '@atlaskit/breadcrumbs/breadcrumbs-current-item';

import { BreadcrumbsItem } from '@atlaskit/breadcrumbs/breadcrumbs-item';



const BreadcrumbsItemTruncationExample = (): React.JSX.Element => {

	return (

		<Breadcrumbs>

			<BreadcrumbsItem text="Confluence" />

			<BreadcrumbsItem

				truncationWidth={100}

				text="The new Confluence experience will soon be on for everyone"

			/>

			<BreadcrumbsCurrentItem href="/current-page" text="Current page" />

		</Breadcrumbs>

	);

};



export default BreadcrumbsItemTruncationExample;
SHOW MORE
Contents
Default
Long breadcrumbs
Max items
Expanded overflow
Items before or after collapse
Controlled
Breadcrumbs with icon
Icon before
Icon after
Truncation width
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
