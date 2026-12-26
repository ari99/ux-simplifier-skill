# Source

https://atlassian.design/components/grid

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
Layout grid
A responsive layout grid is a component designed to manage the content of a page.
Deprecated

This package is deprecated.

Use grid primitive.

Examples
Code
Usage
Changelog
Basic

Grids are composed of a container Grid and child GridItems. These two elements work together to form the grid.

sm=6 md=4
sm=6 md=4
sm=12 md=4
sm=12 md=6
sm=12 md=6
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import Grid from '@atlaskit/grid/grid';

import { GridItem } from '@atlaskit/grid/grid-item';



import { SkeletonBox } from './shared/skeleton-box';



export default (): React.JSX.Element => (

	<Grid>

		<GridItem span={{ sm: 6, md: 4 }}>

			<SkeletonBox>sm=6 md=4</SkeletonBox>

		</GridItem>

		<GridItem span={{ sm: 6, md: 4 }}>

			<SkeletonBox>sm=6 md=4</SkeletonBox>

		</GridItem>

		<GridItem span={{ md: 4 }}>

			<SkeletonBox>sm=12 md=4</SkeletonBox>

		</GridItem>

		<GridItem span={{ md: 6 }}>

			<SkeletonBox>sm=12 md=6</SkeletonBox>

		</GridItem>

		<GridItem span={{ md: 6 }}>

			<SkeletonBox>sm=12 md=6</SkeletonBox>

		</GridItem>

	</Grid>

);
SHOW MORE
Grid maxWidth

You can restrict the maxWidth of the Grid to pre-defined sizes. By default, the Grid takes up full space available.

narrow

The Grid's maximum width is 744px. On smaller screens it will take up all available width.

sm=6 md=4
sm=6 md=4
sm=12 md=4
sm=12 md=6
sm=12 md=6
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import Grid from '@atlaskit/grid/grid';

import { GridItem } from '@atlaskit/grid/grid-item';



import { SkeletonBox } from './shared/skeleton-box';



export default (): React.JSX.Element => (

	<Grid maxWidth="narrow">

		<GridItem span={{ sm: 6, md: 4 }}>

			<SkeletonBox>sm=6 md=4</SkeletonBox>

		</GridItem>

		<GridItem span={{ sm: 6, md: 4 }}>

			<SkeletonBox>sm=6 md=4</SkeletonBox>

		</GridItem>

		<GridItem span={{ md: 4 }}>

			<SkeletonBox>sm=12 md=4</SkeletonBox>

		</GridItem>

		<GridItem span={{ md: 6 }}>

			<SkeletonBox>sm=12 md=6</SkeletonBox>

		</GridItem>

		<GridItem span={{ md: 6 }}>

			<SkeletonBox>sm=12 md=6</SkeletonBox>

		</GridItem>

	</Grid>

);
SHOW MORE
wide

The Grid's maximum width is 1128px. On smaller screens it will take up all available width.

sm=6 md=4
sm=6 md=4
sm=12 md=4
sm=12 md=6
sm=12 md=6
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import Grid from '@atlaskit/grid/grid';

import { GridItem } from '@atlaskit/grid/grid-item';



import { SkeletonBox } from './shared/skeleton-box';



export default (): React.JSX.Element => (

	<Grid maxWidth="wide">

		<GridItem span={{ sm: 6, md: 4 }}>

			<SkeletonBox>sm=6 md=4</SkeletonBox>

		</GridItem>

		<GridItem span={{ sm: 6, md: 4 }}>

			<SkeletonBox>sm=6 md=4</SkeletonBox>

		</GridItem>

		<GridItem span={{ md: 4 }}>

			<SkeletonBox>sm=12 md=4</SkeletonBox>

		</GridItem>

		<GridItem span={{ md: 6 }}>

			<SkeletonBox>sm=12 md=6</SkeletonBox>

		</GridItem>

		<GridItem span={{ md: 6 }}>

			<SkeletonBox>sm=12 md=6</SkeletonBox>

		</GridItem>

	</Grid>

);
SHOW MORE
Grid inline padding

By default, the Grid has an inline padding around the outside of the Grid columns. This can be disabled with hasInlinePadding={false}

with padding
without padding
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import Grid from '@atlaskit/grid/grid';

import { GridItem } from '@atlaskit/grid/grid-item';



import { SkeletonBox } from './shared/skeleton-box';



export default (): React.JSX.Element => (

	<>

		<Grid maxWidth="wide" hasInlinePadding={true}>

			<GridItem span={12}>

				<SkeletonBox>with padding</SkeletonBox>

			</GridItem>

		</Grid>

		<Grid maxWidth="wide" hasInlinePadding={false}>

			<GridItem span={12}>

				<SkeletonBox>without padding</SkeletonBox>

			</GridItem>

		</Grid>

	</>

);
SHOW MORE
Item span

Define how many columns an item will span. This is a 1-indexed range 1-12.

By default, span is 12 and will span the entire row.

We enable a shorthand here, using span={6} is the same as span={{ xxs: 6 }}. The shorthand will override the default full-width functionality across all breakpoints.

See usage to understand our how responsive object syntax works.

half-width
full-width
full-width (default)
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import Grid from '@atlaskit/grid/grid';

import { GridItem } from '@atlaskit/grid/grid-item';



import { SkeletonBox } from './shared/skeleton-box';



export default (): React.JSX.Element => (

	<Grid>

		<GridItem span={6}>

			<SkeletonBox>half-width</SkeletonBox>

		</GridItem>



		<GridItem span={{ xxs: 12 }}>

			<SkeletonBox>full-width</SkeletonBox>

		</GridItem>



		<GridItem>

			<SkeletonBox>full-width (default)</SkeletonBox>

		</GridItem>

	</Grid>

);
SHOW MORE
Hide an item entirely

In the case that you do not want a GridItem rendered at all, use span="none" or span={{ xxs: 'none', md: 6 }} (etc).

This is useful because if you wanted to hide the inner contents of the GridItem, the GridItem would still take up the space it's alloted.

toggle visibility to visible
always visible
hidden below md
hidden above lg
always visible
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React, { Fragment, useState } from 'react';



import Grid from '@atlaskit/grid/grid';

import { GridItem } from '@atlaskit/grid/grid-item';



import { SkeletonBox } from './shared/skeleton-box';



export default (): React.JSX.Element => {

	const [visible, setVisible] = useState(false);



	return (

		<Fragment>

			<Grid>

				<GridItem>

					<button type="button" onClick={() => setVisible((v) => !v)}>

						toggle visibility to {visible ? 'hidden' : 'visible'}

					</button>

				</GridItem>



				<GridItem span={6}>

					<SkeletonBox>always visible</SkeletonBox>

				</GridItem>



				<GridItem span={{ xxs: 'none', md: 6 }}>

					<SkeletonBox>hidden below md</SkeletonBox>

				</GridItem>



				<GridItem span={{ xxs: 6, lg: 'none' }}>

					<SkeletonBox>hidden above lg</SkeletonBox>

				</GridItem>



				<GridItem span={visible ? 6 : 'none'}>

					<SkeletonBox>only visible when toggled</SkeletonBox>

				</GridItem>



				<GridItem span={6}>

					<SkeletonBox>always visible</SkeletonBox>

				</GridItem>

			</Grid>

		</Fragment>

	);

};
SHOW MORE
Item start column

Define the column at which your item will start. This is a 1-indexed range 1-12.

By default, start is 'auto' and will fill the next available column in the row, as space is available.

We enable a shorthand here, using start={1} is the same as start={{ xxs: 1 }}. The shorthand will override the default 'auto' functionality across all breakpoints.

See usage to understand our how responsive object syntax works.

centered
centered on desktop
forced right
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import Grid from '@atlaskit/grid/grid';

import { GridItem } from '@atlaskit/grid/grid-item';



import { SkeletonBox } from './shared/skeleton-box';



export default (): React.JSX.Element => (

	<Grid>

		<GridItem span={8} start={3}>

			<SkeletonBox>centered</SkeletonBox>

		</GridItem>



		<GridItem span={8} start={{ lg: 3 }}>

			<SkeletonBox>centered on desktop</SkeletonBox>

		</GridItem>



		<GridItem span={{ xxs: 6 }} start={7}>

			<SkeletonBox>forced right</SkeletonBox>

		</GridItem>

	</Grid>

);
SHOW MORE
Auto positioning

'auto' is the default which will fill the next available column in the row, as space is available.

This may be required though to reset the functionality back to default when using the responsive object syntax due to the cascading nature.

centered xs+
auto md+
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import Grid from '@atlaskit/grid/grid';

import { GridItem } from '@atlaskit/grid/grid-item';



import { SkeletonBox } from './shared/skeleton-box';



export default (): React.JSX.Element => (

	<Grid>

		<GridItem span={4} start={{ xxs: 5, md: 'auto' }}>

			<SkeletonBox>

				centered xs+

				<br />

				auto md+

			</SkeletonBox>

		</GridItem>

	</Grid>

);
SHOW MORE
Position with an offset

If there's room to fill a column, using start will stay on the same row, where possible.

(left)
(right)
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import Grid from '@atlaskit/grid/grid';

import { GridItem } from '@atlaskit/grid/grid-item';



import { SkeletonBox } from './shared/skeleton-box';



export default (): React.JSX.Element => (

	<Grid>

		<GridItem span={4}>

			<SkeletonBox>(left)</SkeletonBox>

		</GridItem>



		<GridItem span={4} start={9}>

			<SkeletonBox>(right)</SkeletonBox>

		</GridItem>

	</Grid>

);
SHOW MORE
Forced to a new row

With start, you can force a GridItem to a new row by setting start={1}.

This is because whenever a column is unavailable on the same row subsequently from the previous item, it will always start on the next row at that column instead.

Line 1
Forced to Line 2
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import Grid from '@atlaskit/grid/grid';

import { GridItem } from '@atlaskit/grid/grid-item';



import { SkeletonBox } from './shared/skeleton-box';



export default (): React.JSX.Element => (

	<Grid>

		<GridItem span={4}>

			<SkeletonBox>Line 1</SkeletonBox>

		</GridItem>



		<GridItem span={4} start={1}>

			<SkeletonBox>Forced to Line 2</SkeletonBox>

		</GridItem>

	</Grid>

);
SHOW MORE
Nested grids

We do not support nested Grids at this stage; doing so will throw an error. Further guidance may be provided in the future.

Grid container

GridContainer allows the stacking of independent grids on top of each other.

Functionaly, it is a grid that has a single fluid column with the same responsive gutter as Grid. This allows the stacking of multiple independent grids whilst keeping the vertical rhythm enforced by Grid's responsive gap values.

When within GridContainer all Grid instances are configured to fill their GridContainer's width, whilst also disabling inline padding.

In that case, the hasInlinePadding and maxWidth props should be set in the GridContainer instead, ignoring them in Grid.

md=6
md=6
md=6
md=6
md=4
md=8
md=4
md=8
md=4
md=8
md=4
md=8
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import Grid from '@atlaskit/grid/grid';

import { GridContainer } from '@atlaskit/grid/grid-container';

import { GridItem } from '@atlaskit/grid/grid-item';



import { SkeletonBox } from './shared/skeleton-box';



export default (): React.JSX.Element => {

	return (

		<GridContainer hasInlinePadding={true}>

			<Grid>

				<GridItem span={{ md: 6 }}>

					<SkeletonBox>md=6</SkeletonBox>

				</GridItem>

				<GridItem span={{ md: 6 }}>

					<SkeletonBox>md=6</SkeletonBox>

				</GridItem>

				<GridItem span={{ md: 6 }}>

					<SkeletonBox>md=6</SkeletonBox>

				</GridItem>

				<GridItem span={{ md: 6 }}>

					<SkeletonBox>md=6</SkeletonBox>

				</GridItem>

			</Grid>

			<Grid>

				<GridItem span={{ md: 4 }}>

					<SkeletonBox>md=4</SkeletonBox>

				</GridItem>

				<GridItem span={{ md: 8 }}>

					<SkeletonBox>md=8</SkeletonBox>

				</GridItem>

				<GridItem span={{ md: 4 }}>

					<SkeletonBox>md=4</SkeletonBox>

				</GridItem>

				<GridItem span={{ md: 8 }}>

					<SkeletonBox>md=8</SkeletonBox>

				</GridItem>

			</Grid>

			<Grid>

				<GridItem span={{ md: 4 }}>

					<SkeletonBox>md=4</SkeletonBox>

				</GridItem>

				<GridItem span={{ md: 8 }}>

					<SkeletonBox>md=8</SkeletonBox>

				</GridItem>

				<GridItem span={{ md: 4 }}>

					<SkeletonBox>md=4</SkeletonBox>

				</GridItem>

				<GridItem span={{ md: 8 }}>

					<SkeletonBox>md=8</SkeletonBox>

				</GridItem>

			</Grid>

		</GridContainer>

	);

};
SHOW MORE
Contents
Basic
Grid maxWidth
narrow
wide
Grid inline padding
Item span
Hide an item entirely
Item start column
Auto positioning
Position with an offset
Forced to a new row
Nested grids
Grid container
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
