# Source

https://atlassian.design/components/primitives/bleed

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
Bleed
A bleed controls negative whitespace in layouts.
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
Using Bleed

Bleed is a component that allows its children to break the boundaries of its container. This is useful for content that wants to negate the padding or whitespace applied by its parent in a controlled manner. For example in the below grid layout, the middle item bleeds across the inline and block axes to overlap the gap set by the grid.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { cssMap } from '@atlaskit/css';

import { Bleed } from '@atlaskit/primitives/compiled/bleed';

import { Box } from '@atlaskit/primitives/compiled/box';

import { Grid } from '@atlaskit/primitives/compiled/grid';



import ExampleBox from '../shared/example-box';



const gridStyles = cssMap({

	root: {

		gridTemplateColumns: '1fr 1fr 1fr',

	},

	bleedItem: {

		height: '100%',

		position: 'relative',

	},

});



export default function Basic(): React.JSX.Element {

	return (

		<Box padding="space.200" backgroundColor="color.background.neutral">

			<Grid gap="space.100" xcss={gridStyles.root}>

				<ExampleBox />

				<ExampleBox />

				<ExampleBox />

				<ExampleBox />

				<Bleed all="space.150">

					<ExampleBox

						xcss={gridStyles.bleedItem}

						backgroundColor="color.background.discovery.pressed"

					/>

				</Bleed>

				<ExampleBox />

				<ExampleBox />

				<ExampleBox />

				<ExampleBox />

			</Grid>

		</Box>

	);

}
SHOW MORE
Bleed and no bleed

Bleed might be utilised to create a stacking effect with a group of avatars. Here each avatar is laid out with the Inline parent container. Without a bleed, each avatar would sit directly adjacent to its sibling. With Bleed we can negate the whitespace and force each avatar to overlap its direct sibling and create our desired stack.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import type { JSX } from 'react';



import { cssMap, jsx } from '@atlaskit/css';

import PersonIcon from '@atlaskit/icon/core/person';

import { Bleed } from '@atlaskit/primitives/compiled/bleed';

import { Flex } from '@atlaskit/primitives/compiled/flex';

import { Inline } from '@atlaskit/primitives/compiled/inline';

import { Pressable } from '@atlaskit/primitives/compiled/pressable';

import { Stack } from '@atlaskit/primitives/compiled/stack';

import { token } from '@atlaskit/tokens';



const iconSpacingStyles = cssMap({

	space050: {

		paddingBlock: token('space.050'),

		paddingInline: token('space.050'),

	},

});



const styles = cssMap({

	button: {

		paddingBlockStart: token('space.0'),

		paddingInlineEnd: token('space.0'),

		paddingBlockEnd: token('space.0'),

		paddingInlineStart: token('space.0'),

		color: token('color.text.inverse'),

		borderRadius: token('radius.full'),

		borderWidth: token('border.width.selected'),

		borderColor: token('color.border.bold'),

		borderStyle: 'solid',

		backgroundColor: token('color.background.neutral.bold'),

		'&:hover': {

			position: 'relative',

			backgroundColor: token('color.background.neutral.bold.hovered'),

		},

	},



	nudge: {

		paddingInlineStart: token('space.050'),

	},

});



export default function Basic(): JSX.Element {

	return (

		<Stack space="space.100">

			<Inline>

				{['first', 'second', 'third', 'fourth'].map((key) => (

					<Pressable key={key} xcss={styles.button}>

						<Flex xcss={iconSpacingStyles.space050}>

							<PersonIcon label="An avatar" />

						</Flex>

					</Pressable>

				))}

			</Inline>

			<Inline xcss={styles.nudge}>

				{['first', 'second', 'third', 'fourth'].map((key) => (

					<Bleed inline="space.050" key={key}>

						<Pressable xcss={styles.button}>

							<Flex xcss={iconSpacingStyles.space050}>

								<PersonIcon label="An avatar" />

							</Flex>

						</Pressable>

					</Bleed>

				))}

			</Inline>

		</Stack>

	);

}
SHOW MORE
Block whitespace

Bleed can be controlled on the block axis (vertical) with the block property. The values of this property are tied to our spacing scale. Note, in the context of a flex container bleed will collapse the whitespace around its child element.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { cssMap } from '@atlaskit/css';

import { Bleed } from '@atlaskit/primitives/compiled/bleed';

import { Box } from '@atlaskit/primitives/compiled/box';

import { Stack } from '@atlaskit/primitives/compiled/stack';



import ExampleBox from '../shared/example-box';



const styles = cssMap({

	bleedItem: { position: 'relative' },

});



export default function Basic(): React.JSX.Element {

	return (

		<Box padding="space.200" backgroundColor="color.background.neutral">

			<Stack space="space.100">

				<ExampleBox />

				<ExampleBox />

				<Bleed block="space.150">

					<ExampleBox

						xcss={styles.bleedItem}

						backgroundColor="color.background.discovery.pressed"

					/>

				</Bleed>

				<ExampleBox />

				<ExampleBox />

			</Stack>

		</Box>

	);

}
SHOW MORE
Inline whitespace

Bleed can also be controlled on the inline axis (horizontal) with the inline property. The values of this property are tied to our spacing scale. Note, in the context of a flex container bleed will collapse the whitespace around its child element.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { cssMap } from '@atlaskit/css';

import { Bleed } from '@atlaskit/primitives/compiled/bleed';

import { Box } from '@atlaskit/primitives/compiled/box';

import { Inline } from '@atlaskit/primitives/compiled/inline';



import ExampleBox from '../shared/example-box';



const styles = cssMap({

	bleedItem: { position: 'relative' },

});



export default function Basic(): React.JSX.Element {

	return (

		<Box padding="space.200" backgroundColor="color.background.neutral">

			<Inline space="space.100">

				<ExampleBox />

				<ExampleBox />

				<Bleed inline="space.150">

					<ExampleBox

						xcss={styles.bleedItem}

						backgroundColor="color.background.discovery.pressed"

					/>

				</Bleed>

				<ExampleBox />

				<ExampleBox />

			</Inline>

		</Box>

	);

}
SHOW MORE
Contents
Installation
Using Bleed
Bleed and no bleed
Block whitespace
Inline whitespace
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
