# Source

https://atlassian.design/components/primitives/flex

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
Flex
A flex implements the CSS flexbox API.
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

The Flex component is a basic mapping to the CSS Flexbox API. It can be used as a less richly-configured Inline or Stack. Like Stack and Inline, Flex exclusively supports token-backed gap properties to ensure layouts using Flex match the Atlassian Design System spacing scale.

Change alignment to "center"
Justify content start
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useCallback, useState } from 'react';



import Button from '@atlaskit/button/default/button';

import Code from '@atlaskit/code/code';

import Heading from '@atlaskit/heading/heading';

import { Box } from '@atlaskit/primitives/compiled/box';

import { Flex } from '@atlaskit/primitives/compiled/flex';

import { Stack } from '@atlaskit/primitives/compiled/stack';



import ExampleBox from '../shared/example-box';



const alignmentValues = ['start', 'center', 'end'] as const;



export default function Example(): React.JSX.Element {

	const [alignmentIndex, setAlignmentIndex] = useState<0 | 1 | 2>(0);

	const nextIndex = ((alignmentIndex + 1) % alignmentValues.length) as 0 | 1 | 2;

	const changeAlignment = useCallback(() => {

		setAlignmentIndex(nextIndex);

	}, [nextIndex]);

	return (

		<Stack space="space.500">

			<Box>

				<Button onClick={changeAlignment}>

					Change alignment to "{alignmentValues[nextIndex]}"

				</Button>

			</Box>

			<Stack space="space.100">

				<Heading size="xsmall">

					Justify content <Code>{alignmentValues[alignmentIndex]}</Code>

				</Heading>

				<Flex gap="space.100" justifyContent={alignmentValues[alignmentIndex]}>

					<ExampleBox />

					<ExampleBox />

					<ExampleBox />

				</Flex>

			</Stack>

		</Stack>

	);

}
SHOW MORE
Align items and justify content

Flex applies the alignItems and justifyContent properties to align content along its cross and main axes respectively.

"start" (default)
"center"
"end"
"baseline"
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import { type JSX, type ReactNode } from 'react';



import { cssMap, jsx } from '@atlaskit/css';

import { Box } from '@atlaskit/primitives/compiled/box';

import { Flex } from '@atlaskit/primitives/compiled/flex';

import { Stack } from '@atlaskit/primitives/compiled/stack';

import { token } from '@atlaskit/tokens';



import ExampleBox from '../shared/example-box';



const styles = cssMap({

	flexContainer: {

		display: 'flex',

		borderRadius: token('radius.small'),

		height: '6rem',

	},

});



export default function Example(): JSX.Element {

	return (

		<Flex justifyContent="space-between" wrap="wrap">

			<Stack alignInline="center">

				"start" (default)

				<VisualContainer>

					<Flex gap="space.050" alignItems="start">

						<ExampleBox />

						<ExampleBox />

						<ExampleBox padding="space.300" />

					</Flex>

				</VisualContainer>

			</Stack>

			<Stack alignInline="center">

				"center"

				<VisualContainer>

					<Flex gap="space.050" alignItems="center">

						<ExampleBox />

						<ExampleBox />

						<ExampleBox padding="space.300" />

					</Flex>

				</VisualContainer>

			</Stack>

			<Stack alignInline="center">

				"end"

				<VisualContainer>

					<Flex gap="space.050" alignItems="end">

						<ExampleBox />

						<ExampleBox />

						<ExampleBox padding="space.300" />

					</Flex>

				</VisualContainer>

			</Stack>

			<Stack alignInline="center">

				"baseline"

				<VisualContainer>

					<Flex gap="space.050" alignItems="baseline">

						<ExampleBox />

						<ExampleBox />

						<ExampleBox padding="space.300" />

					</Flex>

				</VisualContainer>

			</Stack>

		</Flex>

	);

}



const VisualContainer = ({ children }: { children: ReactNode }) => (

	<Box backgroundColor="color.background.neutral" padding="space.050" xcss={styles.flexContainer}>

		{children}

	</Box>

);
SHOW MORE
Wrap

Flex-prefixed properties in CSS do not have this prefix in the component API. For example, flex-wrap is instead applied as the wrap property.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { Flex } from '@atlaskit/primitives/compiled/flex';



import ExampleBox from '../shared/example-box';



export default function Example(): React.JSX.Element {

	return (

		<Flex gap="space.100" wrap="wrap">

			{[...Array(20).keys()].map((i) => (

				<ExampleBox key={i} />

			))}

		</Flex>

	);

}
SHOW MORE
Direction

Flex direction is applied via the direction property.

Change direction to "column"
Flex direction row
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useState } from 'react';



import Button from '@atlaskit/button/default/button';

import Code from '@atlaskit/code/code';

import Heading from '@atlaskit/heading/heading';

import { Box } from '@atlaskit/primitives/compiled/box';

import { Flex } from '@atlaskit/primitives/compiled/flex';

import { Stack } from '@atlaskit/primitives/compiled/stack';



import ExampleBox from '../shared/example-box';



export default function Example(): React.JSX.Element {

	const [direction, setDirection] = useState<'row' | 'column'>('row');



	return (

		<Stack space="space.500">

			<Box>

				<Button

					onClick={() =>

						setDirection((oldDirection) => (oldDirection === 'row' ? 'column' : 'row'))

					}

				>

					Change direction to "{direction === 'row' ? 'column' : 'row'}"

				</Button>

			</Box>

			<Stack space="space.100">

				<Heading size="xsmall">

					Flex direction <Code>{direction}</Code>

				</Heading>

				<Flex gap="space.100" direction={direction}>

					<ExampleBox />

					<ExampleBox />

					<ExampleBox />

				</Flex>

			</Stack>

		</Stack>

	);

}
SHOW MORE
Contents
Installation
Basic
Align items and justify content
Wrap
Direction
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
