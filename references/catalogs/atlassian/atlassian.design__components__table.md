# Source

https://atlassian.design/components/table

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
Table
A table is used to display data.
Caution

This package was an experiment, and is currently deprioritized. It is not recommended for use in production, and we are not providing support for it at this time. Consider using @atlaskit/dynamic-table instead.

Examples
Code
Changelog
Basic

A table is composed of simple composable elements. In its base form these UI elements are purely presentational.

Name	Party	Year
George Washington	None, Federalist	1789-1797
John Adams	Federalist	1797-1801
Thomas Jefferson	Democratic-Republican	1801-1809
James Madison	Democratic-Republican	1809-1817
James Monroe	Democratic-Republican	1817-1825
John Quincy Adams	Democratic-Republican	1825-1829
Andrew Jackson	Democrat	1829-1837
Martin van Buren	Democrat	1837-1841
William H. Harrison	Whig	1841
John Tyler	Whig	1841-1845
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { TBody } from '@atlaskit/table/body';

import { HeadCell } from '@atlaskit/table/head-cell';

import { Row } from '@atlaskit/table/row';

import Table from '@atlaskit/table/table';

import { Cell } from '@atlaskit/table/td';

import { THead } from '@atlaskit/table/thead';



import { presidents } from './content/presidents';



/**

 * Primary UI component for user interaction

 */

const CompositionExample = (): React.JSX.Element => {

	return (

		<Table>

			<THead>

				<HeadCell>Name</HeadCell>

				<HeadCell>Party</HeadCell>

				<HeadCell>Year</HeadCell>

			</THead>

			<TBody>

				{presidents.map((row) => (

					<Row key={row.id}>

						<Cell>{row.name}</Cell>

						<Cell>{row.party}</Cell>

						<Cell>{row.term}</Cell>

					</Row>

				))}

			</TBody>

		</Table>

	);

};



export default CompositionExample;
SHOW MORE
Basic data table

A data table is used to display dynamic data.

Select all rows
	
Name
	
Party
	Year

Select row 1
	George Washington	None, Federalist	1789-1797

Select row 2
	John Adams	Federalist	1797-1801

Select row 3
	Thomas Jefferson	Democratic-Republican	1801-1809

Select row 4
	James Madison	Democratic-Republican	1809-1817

Select row 5
	James Monroe	Democratic-Republican	1817-1825

Select row 6
	John Quincy Adams	Democratic-Republican	1825-1829

Select row 7
	Andrew Jackson	Democrat	1829-1837

Select row 8
	Martin van Buren	Democrat	1837-1841

Select row 9
	William H. Harrison	Whig	1841

Select row 10
	John Tyler	Whig	1841-1845
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { Fragment } from 'react';



import Button from '@atlaskit/button/default/button';

import { TBody } from '@atlaskit/table/body';

import { HeadCell } from '@atlaskit/table/head-cell';

import { Row } from '@atlaskit/table/row';

import { SortableColumn } from '@atlaskit/table/sortable-column';

import Table from '@atlaskit/table/table';

import { Cell } from '@atlaskit/table/td';

import { THead } from '@atlaskit/table/thead';



import { presidents } from './content/presidents';



/**

 * Example use case of the full 'data table'.

 *

 * Features:

 *

 * 1. Sorting

 * 2. Type data

 * 3. Selection / Multi-selection

 */

export default function Basic(): React.JSX.Element {

	return (

		<Table isSelectable testId="table">

			<THead

				actions={() => (

					<Fragment>

						<Button>Edit</Button>

						<Button>Delete</Button>

					</Fragment>

				)}

			>

				<SortableColumn name="name">Name</SortableColumn>

				<SortableColumn name="party">Party</SortableColumn>

				<HeadCell>Year</HeadCell>

			</THead>

			<TBody rows={presidents}>

				{(row) => (

					<Row key={row.id} {...row}>

						<Cell>{row.name}</Cell>

						<Cell>{row.party}</Cell>

						<Cell>{row.term}</Cell>

					</Row>

				)}

			</TBody>

		</Table>

	);

}
SHOW MORE
Expandable

Expanding row functionality can be added using composable elements.

Expand row
	Item	Category	Quantity	Cost	Date

Expand row
	Banana	Groceries	5	$5.62	11/01/2023
			2	$2.03	21/01/2023
			3	$3.59	29/01/2023

Expand row
	Chair	Homeware	1	$74.87	03/02/2023
	Shirt	Clothing	2	$89.62	19/02/2023
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { Date as AKDate } from '@atlaskit/date/date';

import SectionMessage from '@atlaskit/section-message/message';

import { TBody } from '@atlaskit/table/body';

import { ExpandableCell } from '@atlaskit/table/expandable-cell';

import { ExpandableRow } from '@atlaskit/table/expandable-row';

import { ExpandableRowContent } from '@atlaskit/table/expandable-row-content';

import { HeadCell } from '@atlaskit/table/head-cell';

import { Row } from '@atlaskit/table/row';

import Table from '@atlaskit/table/table';

import { Cell } from '@atlaskit/table/td';

import { THead } from '@atlaskit/table/thead';

import VisuallyHidden from '@atlaskit/visually-hidden/visually-hidden';



export default function Expandable(): React.JSX.Element {

	return (

		<Table testId="expandable-table">

			<THead>

				<HeadCell>

					{/* A hidden label can be used to title the column for accessibility */}

					<VisuallyHidden>Expand row</VisuallyHidden>

				</HeadCell>

				<HeadCell>Item</HeadCell>

				<HeadCell>Category</HeadCell>

				<HeadCell align="number">Quantity</HeadCell>

				<HeadCell align="number">Cost</HeadCell>

				<HeadCell>Date</HeadCell>

			</THead>

			<TBody>

				<ExpandableRow isDefaultExpanded>

					<Row>

						<ExpandableCell />

						<Cell>Banana</Cell>

						<Cell>Groceries</Cell>

						<Cell align="number">5</Cell>

						<Cell align="number">$5.62</Cell>

						<Cell>

							<AKDate value={Number(new Date('01/11/2023'))} />

						</Cell>

					</Row>

					<ExpandableRowContent>

						<Row>

							<Cell />

							<Cell />

							<Cell />

							<Cell align="number">2</Cell>

							<Cell align="number">$2.03</Cell>

							<Cell>

								<AKDate value={Number(new Date('01/21/2023'))} />

							</Cell>

						</Row>

						<Row>

							<Cell />

							<Cell />

							<Cell />

							<Cell align="number">3</Cell>

							<Cell align="number">$3.59</Cell>

							<Cell>

								<AKDate value={Number(new Date('01/29/2023'))} />

							</Cell>

						</Row>

					</ExpandableRowContent>

				</ExpandableRow>

				<ExpandableRow>

					<Row>

						<ExpandableCell />

						<Cell>Chair</Cell>

						<Cell>Homeware</Cell>

						<Cell align="number">1</Cell>

						<Cell align="number">$74.87</Cell>

						<Cell>

							<AKDate value={Number(new Date('02/03/2023'))} />

						</Cell>

					</Row>

					<ExpandableRowContent>

						<Row>

							<Cell />

							<Cell colSpan={5}>

								<SectionMessage appearance="discovery">

									<p>This is a full-width expanded row.</p>

								</SectionMessage>

							</Cell>

						</Row>

					</ExpandableRowContent>

				</ExpandableRow>

				{/* Non-expanding row */}

				<Row>

					<Cell />

					<Cell>Shirt</Cell>

					<Cell>Clothing</Cell>

					<Cell align="number">2</Cell>

					<Cell align="number">$89.62</Cell>

					<Cell>

						<AKDate value={Number(new Date('02/19/2023'))} />

					</Cell>

				</Row>

			</TBody>

		</Table>

	);

}
SHOW MORE
Contents
Basic
Basic data table
Expandable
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
