# Source

https://atlassian.design/components/dynamic-table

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
Dynamic table
A dynamic table displays rows of data with built-in pagination, sorting, and re-ordering functionality.
Neutral selected states

When the platform-dst-tokens-finesse feature flag is enabled, this component uses the new neutral treatment for selected states.

Examples
Code
Usage
Changelog

All examples use the following data model in their tables for easier readability.

  interface President {
    id: number;
    name: string;
    party: string;
    term: string;
  }

  // applied as rows in the form
  const rows = presidents.map((president: President, index: number) => ({
    key: `row-${index}-${president.name}`,
    cells: [
      {
        key: createKey(president.name),
        content: (
          <NameWrapper>
            <AvatarWrapper>
              <Avatar name={president.name} size="medium" />
            </AvatarWrapper>
            <Link href="https://atlassian.design">{president.name}</Link>
          </NameWrapper>
        ),
      },
      {
        key: createKey(president.party),
        content: president.party,
      },
      {
        key: president.id,
        content: president.term,
      },
    ]
  })
Uncontrolled

Dynamic table manages sorting, pagination, loading, and drag and drop state management by default. If this functionality isn't needed, use the native HTML table element.

Name
	
Party
	
Term
	Comment	Actions

George Washington
	None, Federalist	1789-1797	0	
More


John Adams
	Federalist	1797-1801	1	
More


Thomas Jefferson
	Democratic-Republican	1801-1809	2	
More


James Madison
	Democratic-Republican	1809-1817	3	
More


James Monroe
	Democratic-Republican	1817-1825	4	
More
1
2
3
4
5
Skipped pages from 6 to 8
…
9
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import DynamicTable from '@atlaskit/dynamic-table/stateful';



import { head, rows } from './content/sample-data';



export default function TableUncontrolled(): React.JSX.Element {

	return (

		<DynamicTable

			head={head}

			rows={rows}

			rowsPerPage={5}

			defaultPage={1}

			loadingSpinnerSize="large"

			isRankable

			testId="table"

		/>

	);

}
SHOW MORE
Controlled

In a controlled dynamic table, you need to manage sorting, drag and drop, and pagination on your own. If you require this functionality, use the stateless dynamic table component.

This is a stateless table example, which doesn't have pagination support. To navigate pages, use the "Previous page" and "Next page" buttons.
Previous Page
Next Page
Name
	
Party
	
Term
	Comment	Actions

Dwight David Eisenhower
	Republican	1953-1961	23	
More


Harry S Truman
	Democrat	1945-1953	22	
More


Franklin Delano Roosevelt
	Democrat	1933-1945	21	
More


Herbert C. Hoover
	Republican	1929-1933	20	
More


Calvin Coolidge
	Republican	1923-1929	19	
More
1
2
3
4
5
Skipped pages from 6 to 8
…
9
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React, { useState } from 'react';



import Banner from '@atlaskit/banner/banner';

import ButtonGroup from '@atlaskit/button/button-group';

import Button from '@atlaskit/button/default/button';

import { cssMap } from '@atlaskit/css';

import DynamicTableStateless from '@atlaskit/dynamic-table/stateless';

import WarningIcon from '@atlaskit/icon/core/status-warning';

import { Flex } from '@atlaskit/primitives/compiled/flex';

import { token } from '@atlaskit/tokens';



import { head, rows } from './content/sample-data';



const iconSpacingStyles = cssMap({

	space050: {

		paddingBlock: token('space.050'),

		paddingInline: token('space.050'),

	},

});



export default function TableControlled(): React.JSX.Element {

	const [pageNumber, setPageNumber] = useState(3);

	const navigateTo = (pageNumber: number) => {

		setPageNumber(pageNumber);

	};



	return (

		<>

			<Banner

				appearance="warning"

				icon={

					<Flex xcss={iconSpacingStyles.space050}>

						<WarningIcon label="" />

					</Flex>

				}

			>

				This is a stateless table example, which doesn't have pagination support. To navigate pages,

				use the "Previous page" and "Next page" buttons.

			</Banner>

			<ButtonGroup label="Paging navigation">

				<Button isDisabled={pageNumber === 1} onClick={() => navigateTo(pageNumber - 1)}>

					Previous Page

				</Button>

				<Button isDisabled={pageNumber === 5} onClick={() => navigateTo(pageNumber + 1)}>

					Next Page

				</Button>

			</ButtonGroup>

			<DynamicTableStateless

				head={head}

				rows={rows}

				rowsPerPage={5}

				page={pageNumber}

				loadingSpinnerSize="large"

				isLoading={false}

				isFixedSize

				sortKey="term"

				sortOrder="DESC"

				onSort={() => console.log('onSort')}

				onSetPage={() => console.log('onSetPage')}

			/>

		</>

	);

}
SHOW MORE
Sorting

Sorting a dynamic table takes place using the key set on each cell. Note that the type of key will affect the sorted result. For example, numeric and string keys will result in different orderings. Avoid using objects or React nodes as keys.

Example sorting with DynamicTable
Number
	
String

1	d
2	c
3	a
4	b
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import type { FC } from 'react';



import { cssMap, jsx } from '@atlaskit/css';

import DynamicTable from '@atlaskit/dynamic-table/stateful';



const styles = cssMap({

	root: {

		maxWidth: '800px',

	},

});



const caption = 'Example sorting with DynamicTable';



const head = {

	cells: [

		{

			key: 'number',

			content: 'Number',

			isSortable: true,

		},

		{

			key: 'string',

			content: 'String',

			isSortable: true,

		},

	],

};



const rows = [

	[1, 'd'],

	[2, 'c'],

	[3, 'a'],

	[4, 'b'],

].map(([number, letter]) => ({

	// @ts-expect-error - FUN-1770 TS18048: noUncheckedIndexedAccess diagnostics at this line

	key: number.toString(),

	cells: [

		{

			key: number,

			content: number,

		},

		{

			key: letter,

			content: letter,

		},

	],

}));



const SortingExample: FC = () => (

	<div css={styles.root}>

		<DynamicTable

			caption={caption}

			head={head}

			rows={rows}

			isFixedSize

			defaultSortKey="number"

			defaultSortOrder="ASC"

		/>

	</div>

);



export default SortingExample;
SHOW MORE
Loading states

Dynamic table uses a spinner to denote loading state. This is toggled by the isLoading prop.

Table content is set to 20% opacity in this loading state, using the opacity.loading token.

Toggle loading
Name
	
Party
	
Term
	Comment	Actions

George Washington
	None, Federalist	1789-1797	0	
More


John Adams
	Federalist	1797-1801	1	
More


Thomas Jefferson
	Democratic-Republican	1801-1809	2	
More


James Madison
	Democratic-Republican	1809-1817	3	
More


James Monroe
	Democratic-Republican	1817-1825	4	
More
1
2
3
4
5
Skipped pages from 6 to 8
…
9
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React, { useState } from 'react';



import Button from '@atlaskit/button/default/button';

import DynamicTableStateless from '@atlaskit/dynamic-table/stateless';



import { head, rows } from './content/sample-data';



const LoadingPartialPageExample = (): React.JSX.Element => {

	const [isLoading, setIsLoading] = useState(false);

	return (

		<div>

			<Button onClick={() => setIsLoading((loading) => !loading)}>Toggle loading</Button>

			<DynamicTableStateless

				head={head}

				rows={rows}

				rowsPerPage={5}

				page={1}

				isLoading={isLoading}

			/>

		</div>

	);

};



export default LoadingPartialPageExample;
SHOW MORE
Empty state

Use the emptyView prop to show an empty state in the dynamic table. Empty states communicate that the table has no content to show. If there's an action that people must take to create or show table content, add this to the empty state so they know how to proceed. See empty state guidelines for more guidance.

Name
	
Party
	
Term
	Comment	Actions
The table is empty and this is the empty view
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import DynamicTableStateless from '@atlaskit/dynamic-table/stateless';



import { head } from './content/sample-data';



const EmptyViewExample = (): React.JSX.Element => (

	<DynamicTableStateless

		head={head}

		emptyView={<h2>The table is empty and this is the empty view</h2>}

	/>

);



export default EmptyViewExample;
SHOW MORE
Pagination

You can enable or disable pagination with the rowsPerPage prop. If the rowsPerPage prop is set and the number of rows exceed one page, the pagination component will show below the table.

List of US Presidents
Name
	
Party
	
Term
	Comment	Actions

George Washington
	None, Federalist	1789-1797	0	
More


John Adams
	Federalist	1797-1801	1	
More


Thomas Jefferson
	Democratic-Republican	1801-1809	2	
More


James Madison
	Democratic-Republican	1809-1817	3	
More


James Monroe
	Democratic-Republican	1817-1825	4	
More
1
2
3
4
5
Skipped pages from 6 to 8
…
9
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import DynamicTable from '@atlaskit/dynamic-table/stateful';



import { head, rows } from './content/sample-data';



export default (): React.JSX.Element => {

	return (

		<DynamicTable

			caption="List of US Presidents"

			head={head}

			rows={rows}

			rowsPerPage={5}

			defaultPage={1}

			isFixedSize

			defaultSortKey="term"

			defaultSortOrder="ASC"

			onSort={() => console.log('onSort')}

			onSetPage={() => console.log('onSetPage')}

		/>

	);

};
SHOW MORE
Drag and drop

Drag and drop functionality is built into the dynamic table. You can enable it using the isRankable prop. This lets people drag rows and rank them in different orders.

Fixed size
Loading
List of US Presidents
Name
	
Party
	
Term
	Comment	Actions

George Washington
	None, Federalist	1789-1797	0	
More


John Adams
	Federalist	1797-1801	1	
More


Thomas Jefferson
	Democratic-Republican	1801-1809	2	
More


James Madison
	Democratic-Republican	1809-1817	3	
More


James Monroe
	Democratic-Republican	1817-1825	4	
More
1
2
3
4
5
Skipped pages from 6 to 8
…
9
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React, { useCallback, useState } from 'react';



import DynamicTable from '@atlaskit/dynamic-table/stateful';

import Toggle from '@atlaskit/toggle/toggle';



import { createHead, rows } from './content/sample-data';



export default function DynamicTableRankableExample(): React.JSX.Element {

	const [isFixedSize, setIsFixedSize] = useState(false);

	const [isLoading, setIsLoading] = useState(false);



	const onToggleFixedChange = useCallback(() => {

		setIsFixedSize((isFixedSize) => !isFixedSize);

	}, [setIsFixedSize]);



	const onLoadingChange = useCallback(() => {

		setIsLoading((isLoading) => !isLoading);

	}, [setIsLoading]);



	return (

		<div>

			<div>

				<Toggle label="Fixed size" onChange={onToggleFixedChange} isChecked={isFixedSize} />

				Fixed size

			</div>

			<div>

				<Toggle label="Loading" onChange={onLoadingChange} isChecked={isLoading} />

				Loading

			</div>

			<DynamicTable

				caption="List of US Presidents"

				head={createHead(isFixedSize)}

				rows={rows}

				rowsPerPage={5}

				defaultPage={1}

				isRankable

				isLoading={isLoading}

				onRankStart={(params) => console.log('onRankStart', params)}

				onRankEnd={(params) => console.log('onRankEnd', params)}

				onSort={() => console.log('onSort')}

				onSetPage={() => console.log('onSetPage')}

				testId="my-table"

			/>

		</div>

	);

}
SHOW MORE
Overflow

Larger tables or tables that cannot be constrained easily can use horizontal scroll. This isn't supported directly by dynamic table, but the component can be easily extended to support this.

Be mindful that horizontally scrolling tables can cause accessibility issues if there isn't enough visual affordance to indicate that the table has a scroll. For this reason, we recommend finding ways to simplify the table before opting for a horizontal scroll solution.

Name
	
Party
	
Term
	Comment	Actions

George Washington
	None, Federalist	1789-1797	0	
More


John Adams
	Federalist	1797-1801	1	
More


Thomas Jefferson
	Democratic-Republican	1801-1809	2	
More


James Madison
	Democratic-Republican	1809-1817	3	
More


James Monroe
	Democratic-Republican	1817-1825	4	
More


John Quincy Adams
	Democratic-Republican	1825-1829	5	
More


Andrew Jackson
	Democrat	1829-1837	6	
More


Martin van Buren
	Democrat	1837-1841	7	
More


William H. Harrison
	Whig	1841	8	
More


John Tyler
	Whig	1841-1845	9	
More
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import { css, jsx } from '@compiled/react';



import DynamicTable from '@atlaskit/dynamic-table/stateful';



import { head, rows } from './content/sample-data';



const wrapperStyles = css({

	overflowX: 'auto',

});



const overflowStyles = css({

	width: 1000,

});



const HeadlessExample: () => JSX.Element = () => (

	<div css={wrapperStyles}>

		<div css={overflowStyles}>

			<DynamicTable head={head} rows={rows.slice(0, 10)} />

		</div>

	</div>

);



export default HeadlessExample;
SHOW MORE
Custom column span

Individual cells can use colSpan to make cells span across more than one column.

Class timetable
Time	Monday	Tuesday	Wednesday	Thursday	Friday
9:00	Math	History	Science	Computing	Math
12:00	LUNCH
13:00	Science	History	Psychology	Computing	Business
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import DynamicTable from '@atlaskit/dynamic-table/stateful';



const days = ['Time', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];



const head = {

	cells: days.map((day) => ({

		key: day,

		content: day,

	})),

};



const rows = [

	{

		key: `morning-row`,

		cells: ['9:00', 'Math', 'History', 'Science', 'Computing', 'Math'].map((content, index) => ({

			key: index,

			content,

		})),

	},

	{

		key: 'midday-row',

		cells: [

			{

				key: 0,

				content: '12:00',

			},

			{

				key: 1,

				content: 'LUNCH',

				colSpan: 5,

			},

		],

	},

	{

		key: 'afternoon-row',

		cells: ['13:00', 'Science', 'History', 'Psychology', 'Computing', 'Business'].map(

			(content, index) => ({

				key: index,

				content,

			}),

		),

	},

];



const CustomColSpanExample = (): React.JSX.Element => (

	<DynamicTable

		caption="Class timetable"

		head={head}

		rows={rows}

		loadingSpinnerSize="large"

		isLoading={false}

		isFixedSize

	/>

);



export default CustomColSpanExample;
SHOW MORE
Highlighted row

You can highlight rows with highlightedRowIndex. Highlights provide additional visual prominence to a row. For example, you could use highlighted rows to show new rows that are added to a table.

Keep in mind that people with visual disabilities may not notice when rows are highlighted, so don’t rely on highlights alone to convey information. Never use highlighted rows to indicate that a person has selected or focused on the row.

Name
	
Party
	
Term
	Comment	Actions

George Washington
	None, Federalist	1789-1797	0	
More


John Adams
	Federalist	1797-1801	1	
More


Thomas Jefferson
	Democratic-Republican	1801-1809	2	
More


James Madison
	Democratic-Republican	1809-1817	3	
More


James Monroe
	Democratic-Republican	1817-1825	4	
More


John Quincy Adams
	Democratic-Republican	1825-1829	5	
More


Andrew Jackson
	Democrat	1829-1837	6	
More


Martin van Buren
	Democrat	1837-1841	7	
More


William H. Harrison
	Whig	1841	8	
More


John Tyler
	Whig	1841-1845	9	
More
1
2
3
4
5
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import DynamicTable from '@atlaskit/dynamic-table/stateful';



import { head, rows } from './content/sample-data';



const rowsWithHighlightedRow = [...rows];

// @ts-expect-error - FUN-1770 TS2532: noUncheckedIndexedAccess diagnostics at this line

rowsWithHighlightedRow[6].isHighlighted = true;



export default (): React.JSX.Element => (

	<DynamicTable

		head={head}

		rows={rowsWithHighlightedRow}

		rowsPerPage={10}

		page={1}

		testId="the-table"

	/>

);
SHOW MORE
Interactive row

Rows can be interactive if you provide an onClick or onKeydown handler to the row.

Click in a row to highlight it
Name
	
Party
	
Term
	Comment	Actions

George Washington
	None, Federalist	1789-1797	0	
More


John Adams
	Federalist	1797-1801	1	
More


Thomas Jefferson
	Democratic-Republican	1801-1809	2	
More


James Madison
	Democratic-Republican	1809-1817	3	
More


James Monroe
	Democratic-Republican	1817-1825	4	
More


John Quincy Adams
	Democratic-Republican	1825-1829	5	
More


Andrew Jackson
	Democrat	1829-1837	6	
More


Martin van Buren
	Democrat	1837-1841	7	
More


William H. Harrison
	Whig	1841	8	
More


John Tyler
	Whig	1841-1845	9	
More
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React, { useState } from 'react';



import DynamicTableStateless from '@atlaskit/dynamic-table/stateless';

import type { RowType } from '@atlaskit/dynamic-table/types';



import { rows as allRows, head } from './content/sample-data';



const rows = allRows.slice(0, 10);



const extendRows = (

	rows: Array<RowType>,

	onClick: (e: React.MouseEvent, rowIndex: number) => void,

) => {

	return rows.map((row, index) => ({

		...row,

		onClick: (e: React.MouseEvent) => onClick(e, index),

	}));

};



function RegularStatelessExample() {

	const [highlightedRowIndex, setHighlightedRowIndex] = useState<number[]>([]);



	const onRowClick = (_e: React.MouseEvent, rowIndex: number) => {

		setHighlightedRowIndex((prevHighlightedRowIndex) => {

			const newHighlightedRowIndex = [...(prevHighlightedRowIndex || [])];

			const existingIndex = newHighlightedRowIndex.indexOf(rowIndex);

			if (existingIndex > -1) {

				newHighlightedRowIndex.splice(existingIndex, 1);

			} else {

				newHighlightedRowIndex.push(rowIndex);

			}

			return newHighlightedRowIndex;

		});

	};



	return (

		<DynamicTableStateless

			head={head}

			highlightedRowIndex={highlightedRowIndex}

			rows={extendRows(rows, onRowClick)}

		/>

	);

}



export default (): React.JSX.Element => {

	return (

		<>

			{/* eslint-disable-next-line @atlaskit/design-system/no-html-heading */}

			<h4>Click in a row to highlight it</h4>

			<RegularStatelessExample />

		</>

	);

};
SHOW MORE
Focus after row deletion

When a table row is deleted, focus should move to the next focusable item in the table.

If the deletion of the row is confirmed from a modal, focus should move from the modal to the next focusable item after the original trigger.

If you remove an element from the DOM and don't set the focus, it returns to the body element at the top of the page. And for people using assistive technology, this means they'll need to navigate through the entire page to return to where they originally were, which we don’t want.

Contents
Uncontrolled
Controlled
Sorting
Loading states
Empty state
Pagination
Drag and drop
Overflow
Custom column span
Highlighted row
Interactive row
Focus after row deletion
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
