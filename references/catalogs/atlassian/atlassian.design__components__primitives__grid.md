# Source

https://atlassian.design/components/primitives/grid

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
Grid
A grid uses the CSS grid API to create consistent layouts.
Examples
Code
Changelog
Installation
Package installation information
Install	yarn add @atlaskit/primitives
Source	Bitbucket.org﻿
, (opens new window)
npm	@atlaskit/primitives﻿
, (opens new window)
Bundle	unpkg.com﻿
, (opens new window)
Basic

The Grid component is designed as a very basic mapping to the CSS Grid API. It can be used as an alternative to Flex, Inline or Stack.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { Grid } from '@atlaskit/primitives/compiled/grid';



import ExampleBox from '../shared/example-box';



export default function Basic(): React.JSX.Element {

	return (

		<Grid gap="space.200" alignItems="center">

			<ExampleBox />

			<ExampleBox />

			<ExampleBox />

		</Grid>

	);

}
SHOW MORE
Gap properties

Gap properties rowGap, columnGap and gap only allow token-backed values. This is to aid ergonomics and keep the whitespace of the grid harmonious with the spacing system.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { cssMap } from '@atlaskit/css';

import { Grid } from '@atlaskit/primitives/compiled/grid';



import ExampleBox from '../shared/example-box';



const gridStyles = cssMap({

	root: {

		gridTemplateColumns: '1fr 1fr',

	},

});



export default function Basic(): React.JSX.Element {

	return (

		<Grid gap="space.200" alignItems="center">

			<Grid testId="grid-basic" gap="space.100" xcss={gridStyles.root}>

				<ExampleBox />

				<ExampleBox />

				<ExampleBox />

				<ExampleBox />

			</Grid>

			<Grid testId="grid-basic" gap="space.200" xcss={gridStyles.root}>

				<ExampleBox />

				<ExampleBox />

				<ExampleBox />

				<ExampleBox />

			</Grid>

			<Grid testId="grid-basic" gap="space.400" xcss={gridStyles.root}>

				<ExampleBox />

				<ExampleBox />

				<ExampleBox />

				<ExampleBox />

			</Grid>

		</Grid>

	);

}
SHOW MORE
Template syntax

Grid-prefixed template properties in CSS do not have this prefix in the component API. For example grid-template-* are instead applied as templateColumns, templateRows and templateArea properties.

Template columns

Template columns enables grid to declare the way columns are applied in the template.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { cssMap } from '@atlaskit/css';

import { Grid } from '@atlaskit/primitives/compiled/grid';



import ExampleBox from '../shared/example-box';



const gridStyles = cssMap({

	root: {

		gridTemplateColumns: '1fr 100px 1fr',

	},

});



export default function Basic(): React.JSX.Element {

	return (

		<Grid testId="grid-basic" rowGap="space.200" columnGap="space.400" xcss={gridStyles.root}>

			<ExampleBox />

			<ExampleBox />

			<ExampleBox />

			<ExampleBox />

			<ExampleBox />

			<ExampleBox />

		</Grid>

	);

}
SHOW MORE
Template rows

Template rows enables grid to declare the way row are applied in the template.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { cssMap } from '@atlaskit/css';

import { Grid } from '@atlaskit/primitives/compiled/grid';



import ExampleBox from '../shared/example-box';



const gridStyles = cssMap({

	root: {

		gridTemplateRows: '3rem 2rem',

	},

});



export default function Basic(): React.JSX.Element {

	return (

		<Grid testId="grid-basic" rowGap="space.200" columnGap="space.400" xcss={gridStyles.root}>

			<ExampleBox />

			<ExampleBox />

		</Grid>

	);

}
SHOW MORE
Template areas

Template areas enables grid to declare the grid areas are applied in the template.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { cssMap } from '@atlaskit/css';

import { Grid } from '@atlaskit/primitives/compiled/grid';



import ExampleBox from '../shared/example-box';



const gridStyles = cssMap({

	root: {

		gridTemplateAreas: `

            "navigation navigation navigation"

            "sidenav content content"

            "footer footer footer"

        `,

	},

	navigation: { gridArea: 'navigation' },

	sidenav: { gridArea: 'sidenav' },

	content: { gridArea: 'content' },

	footer: { gridArea: 'footer' },

});



export default function Basic(): React.JSX.Element {

	return (

		<Grid testId="grid-basic" gap="space.200" xcss={gridStyles.root}>

			<ExampleBox xcss={gridStyles.navigation} />

			<ExampleBox xcss={gridStyles.sidenav} />

			<ExampleBox xcss={gridStyles.content} />

			<ExampleBox xcss={gridStyles.footer} />

		</Grid>

	);

}
SHOW MORE
Autoflow syntax

Grid-prefixed properties in CSS do not have this prefix in the component API. grid-auto-flow is instead applied via autoFlow.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { Grid } from '@atlaskit/primitives/compiled/grid';



import ExampleBox from '../shared/example-box';



export default function Basic(): React.JSX.Element {

	return (

		<Grid autoFlow="column" gap="space.200">

			<ExampleBox />

			<ExampleBox />

			<ExampleBox />

		</Grid>

	);

}
SHOW MORE
Responsive grid

Here, we construct a grid layout that adapts from a single column to a four-column layout depending on the viewport size.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import type { JSX } from 'react';



import { cssMap, jsx } from '@atlaskit/css';

import { Grid } from '@atlaskit/primitives/compiled/grid';



import ExampleBox from '../shared/example-box';



const styles = cssMap({

	responsive: {

		gridTemplateColumns: 'repeat(1, 1fr)',

		'@media (min-width: 30rem)': {

			gridTemplateColumns: 'repeat(2, 1fr)',

		},

		'@media (min-width: 48rem)': {

			gridTemplateColumns: 'repeat(3, 1fr)',

		},

		'@media (min-width: 90rem)': {

			gridTemplateColumns: 'repeat(4, 1fr)',

		},

	},

});



const ResponsiveGrid = (): JSX.Element => {

	return (

		<Grid xcss={styles.responsive} gap="space.200" alignItems="center">

			<ExampleBox />

			<ExampleBox />

			<ExampleBox />

			<ExampleBox />

		</Grid>

	);

};



export default ResponsiveGrid;
SHOW MORE

You may also be looking for:

legacy page grid
Contents
Installation
Basic
Gap properties
Template syntax
Template columns
Template rows
Template areas
Autoflow syntax
Responsive grid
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
