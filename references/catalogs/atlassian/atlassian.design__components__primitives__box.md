# Source

https://atlassian.design/components/primitives/box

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
Box
A box is a generic container that provides managed access to design tokens.
Examples
Code
Usage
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

Box is a general-purpose container that allows for controlled use of design tokens. Use the given props to configure display behavior and styling that aligns with the Atlassian Design System. Use cssMap to style primitive components safely with tokens.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import type { JSX } from 'react';



import { cssMap, jsx } from '@atlaskit/css';

import { Box } from '@atlaskit/primitives/compiled/box';

import { token } from '@atlaskit/tokens';



const styles = cssMap({

	box: {

		borderColor: token('color.border.discovery'),

		borderStyle: 'solid',

		borderRadius: token('radius.small'),

		borderWidth: token('border.width'),

	},

});



export default function Example(): JSX.Element {

	return (

		<Box padding="space.400" backgroundColor="color.background.discovery" xcss={styles.box}></Box>

	);

}
SHOW MORE
Padding

Use padding props to access spacing design tokens and control internal layout. The following example demonstrates how each prop works with space tokens.

padding
space.200
Content
paddingInline
space.200
paddingBlock
space.200
Content
paddingInlineStart
space.200
paddingInlineEnd
space.200
paddingBlockStart
space.200
paddingBlockEnd
space.200
Content
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import { type JSX, useState } from 'react';



import { cssMap, jsx } from '@atlaskit/css';

import Heading from '@atlaskit/heading/heading';

import { Box } from '@atlaskit/primitives/compiled/box';

import type { Space } from '@atlaskit/primitives/compiled/components/types';

import { Flex } from '@atlaskit/primitives/compiled/flex';

import { Inline } from '@atlaskit/primitives/compiled/inline';

import { Stack } from '@atlaskit/primitives/compiled/stack';

import Range from '@atlaskit/range/range';

import { token } from '@atlaskit/tokens';



const styles = cssMap({

	box: {

		display: 'block',

		justifyContent: 'start',

		color: token('color.text'),

		borderColor: token('color.border.discovery'),

		borderStyle: 'solid',

		borderRadius: token('radius.small'),

		borderWidth: token('border.width'),

	},

});



const spacingValues: Space[] = [

	'space.0',

	'space.025',

	'space.050',

	'space.075',

	'space.100',

	'space.150',

	'space.200',

	'space.250',

	'space.300',

	'space.400',

	'space.500',

	'space.600',

	'space.800',

	'space.1000',

];



export default function Example(): JSX.Element {

	const [padding, setPadding] = useState(6);

	const [paddingInline, setPaddingInline] = useState(6);

	const [paddingInlineStart, setPaddingInlineStart] = useState(6);

	const [paddingInlineEnd, setPaddingInlineEnd] = useState(6);

	const [paddingBlock, setPaddingBlock] = useState(6);

	const [paddingBlockStart, setPaddingBlockStart] = useState(6);

	const [paddingBlockEnd, setPaddingBlockEnd] = useState(6);



	return (

		<Inline space="space.200">

			<Stack grow="fill">

				<Heading size="medium" id="box-padding">

					padding

				</Heading>

				<Box>{spacingValues[padding]}</Box>

				<Range

					max={spacingValues.length - 1}

					step={1}

					value={padding}

					onChange={(padding) => setPadding(padding)}

					aria-labelledby="box-padding"

				/>



				<Flex>

					<Box

						backgroundColor="color.background.discovery"

						xcss={styles.box}

						padding={spacingValues[padding]}

					>

						Content

					</Box>

				</Flex>

			</Stack>

			<Stack grow="fill">

				<Heading size="medium" id="box-padding-inline">

					paddingInline

				</Heading>

				<Box>{spacingValues[paddingInline]}</Box>

				<Range

					max={spacingValues.length - 1}

					step={1}

					value={paddingInline}

					onChange={(paddingInline) => setPaddingInline(paddingInline)}

					aria-labelledby="box-padding-inline"

				/>



				<Heading size="medium" id="box-padding-block">

					paddingBlock

				</Heading>

				<Box>{spacingValues[paddingBlock]}</Box>

				<Range

					max={spacingValues.length - 1}

					step={1}

					value={paddingBlock}

					onChange={(paddingBlock) => setPaddingBlock(paddingBlock)}

					aria-labelledby="box-padding-block"

				/>



				<Flex>

					<Box

						backgroundColor="color.background.discovery"

						xcss={styles.box}

						paddingInline={spacingValues[paddingInline]}

						paddingBlock={spacingValues[paddingBlock]}

					>

						Content

					</Box>

				</Flex>

			</Stack>

			<Stack grow="fill">

				<Heading size="medium" id="box-padding-inline-start">

					paddingInlineStart

				</Heading>

				<Box>{spacingValues[paddingInlineStart]}</Box>

				<Range

					max={spacingValues.length - 1}

					step={1}

					value={paddingInlineStart}

					onChange={(paddingInlineStart) => setPaddingInlineStart(paddingInlineStart)}

					aria-labelledby="box-padding-inline-start"

				/>



				<Heading size="medium" id="box-padding-inline-end">

					paddingInlineEnd

				</Heading>

				<Box>{spacingValues[paddingInlineEnd]}</Box>

				<Range

					max={spacingValues.length - 1}

					step={1}

					value={paddingInlineEnd}

					onChange={(paddingInlineEnd) => setPaddingInlineEnd(paddingInlineEnd)}

					aria-labelledby="box-padding-inline-end"

				/>



				<Heading size="medium" id="box-padding-block-start">

					paddingBlockStart

				</Heading>

				<Box>{spacingValues[paddingBlockStart]}</Box>

				<Range

					max={spacingValues.length - 1}

					step={1}

					value={paddingBlockStart}

					onChange={(paddingBlockStart) => setPaddingBlockStart(paddingBlockStart)}

					aria-labelledby="box-padding-block-start"

				/>



				<Heading size="medium" id="box-padding-block-end">

					paddingBlockEnd

				</Heading>

				<Box>{spacingValues[paddingBlockEnd]}</Box>

				<Range

					max={spacingValues.length - 1}

					step={1}

					value={paddingBlockEnd}

					onChange={(paddingBlockEnd) => setPaddingBlockEnd(paddingBlockEnd)}

					aria-labelledby="box-padding-block-end"

				/>



				<Flex>

					<Box

						backgroundColor="color.background.discovery"

						xcss={styles.box}

						paddingBlockStart={spacingValues[paddingBlockStart]}

						paddingBlockEnd={spacingValues[paddingBlockEnd]}

						paddingInlineStart={spacingValues[paddingInlineStart]}

						paddingInlineEnd={spacingValues[paddingInlineEnd]}

					>

						Content

					</Box>

				</Flex>

			</Stack>

		</Inline>

	);

}
SHOW MORE

The nomenclature used by these props follows logical properties﻿
, (opens new window)
. This naming is used to support different writing modes﻿
, (opens new window)
 in Atlassian apps.

Background color

Box accepts a wide variety of background colors, referenced as semantic design tokens. For the full list of color tokens, visit the token list.

discovery
Choose a color
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import { type JSX, useState } from 'react';



import { cssMap, cx, jsx } from '@atlaskit/css';

import { DropdownItem } from '@atlaskit/dropdown-menu/dropdown-item';

import { DropdownMenu } from '@atlaskit/dropdown-menu/dropdown-menu';

import { Box } from '@atlaskit/primitives/compiled/box';

import { Inline } from '@atlaskit/primitives/compiled/inline';

import { Stack } from '@atlaskit/primitives/compiled/stack';

import type { BackgroundColor } from '@atlaskit/primitives/compiled/utils/types';

import { token } from '@atlaskit/tokens';



const styles = cssMap({

	box: {

		borderStyle: 'solid',

		borderRadius: token('radius.small'),

		borderWidth: token('border.width'),

	},

	neutral: {

		borderColor: token('color.border'),

	},

	warning: {

		borderColor: token('color.border.warning'),

	},

	selected: {

		borderColor: token('color.border.selected'),

	},

	danger: {

		borderColor: token('color.border.danger'),

	},

	success: {

		borderColor: token('color.border.success'),

	},

	discovery: {

		borderColor: token('color.border.discovery'),

	},

	information: {

		borderColor: token('color.border.information'),

	},

});



const colorMap = {

	neutral: {

		background: token('color.background.neutral'),

		border: 'neutral',

	},

	warning: {

		background: token('color.background.warning'),

		border: 'warning',

	},

	selected: {

		background: token('color.background.selected'),

		border: 'selected',

	},

	danger: {

		background: token('color.background.danger'),

		border: 'danger',

	},

	success: {

		background: token('color.background.success'),

		border: 'success',

	},

	discovery: {

		background: token('color.background.discovery'),

		border: 'discovery',

	},

	information: {

		background: token('color.background.information'),

		border: 'information',

	},

};



export default function Example(): JSX.Element {

	const [color, setColor]: [keyof typeof colorMap, Function] = useState('discovery');



	return (

		<Stack space="space.200" alignInline="start">

			<Inline alignBlock="center" space="space.100">

				<Box

					padding="space.400"

					backgroundColor={colorMap[color].background as BackgroundColor}

					xcss={cx(styles.box, styles[color])}

				/>

				{color}

			</Inline>

			<DropdownMenu shouldRenderToParent trigger="Choose a color">

				{Object.keys(colorMap).map((el) => (

					<DropdownItem key={el} isSelected={el === color} onClick={() => setColor(el)}>

						{el}

					</DropdownItem>

				))}

			</DropdownMenu>

		</Stack>

	);

}
SHOW MORE
Styling

Box exposes an xcss prop. This prop accepts cssMap function calls from our CSS-in-JS library @atlaskit/css which contains a subset of permitted styles.

For more information on cssMap, see the dedicated CSS library documentation.

Hover over me
Hover over me
Hover over me
Hover over me
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import type { JSX } from 'react';



import { cssMap, jsx } from '@atlaskit/css';

import { Box } from '@atlaskit/primitives/compiled/box';

import { Stack } from '@atlaskit/primitives/compiled/stack';

import { token } from '@atlaskit/tokens';



const styles = cssMap({

	list: {

		paddingInlineStart: token('space.0'),

	},



	box: {

		color: token('color.text'),

		borderWidth: token('border.width'),

		borderStyle: 'solid',

		borderColor: token('color.border.discovery'),

		paddingBlockStart: token('space.100'),

		paddingInlineEnd: token('space.100'),

		paddingBlockEnd: token('space.100'),

		paddingInlineStart: token('space.100'),

		borderRadius: token('radius.small'),

		transitionDuration: '200ms',

		listStyle: 'none',



		'&::before': {

			content: '"✨"',

			paddingInlineEnd: token('space.050'),

		},



		'&::after': {

			content: '"✨"',

			paddingInlineStart: token('space.050'),

		},



		'&:hover': {

			backgroundColor: token('color.background.discovery.bold.hovered'),

			color: token('color.text.inverse'),

			transform: 'scale(1.02)',

		},

	},

});



export default function Example(): JSX.Element {

	return (

		<Stack as="ul" xcss={styles.list}>

			<Box xcss={styles.box} as="li" backgroundColor="color.background.discovery">

				Hover over me

			</Box>

			<Box xcss={styles.box} as="li">

				Hover over me

			</Box>

			<Box xcss={styles.box} as="li">

				Hover over me

			</Box>

			<Box xcss={styles.box} as="li">

				Hover over me

			</Box>

		</Stack>

	);

}
SHOW MORE
Conditional styles

To achieve conditional styles, we suggest composing conditional styles via the props.xcss API rather than applying conditional behavior to individual props.

Toggle background color:

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import { type JSX, useState } from 'react';



import { cssMap, cx, jsx } from '@atlaskit/css';

import { Box } from '@atlaskit/primitives/compiled/box';

import { Inline } from '@atlaskit/primitives/compiled/inline';

import Toggle from '@atlaskit/toggle/toggle';

import { token } from '@atlaskit/tokens';



const styles = cssMap({

	base: {

		paddingBlock: token('space.500'),

		width: '100%',

		borderRadius: token('radius.small'),

	},



	enabled: {

		backgroundColor: token('color.background.accent.green.bolder'),

	},



	disabled: {

		backgroundColor: token('color.background.accent.gray.bolder'),

	},

});



export default function ConditionalStyles(): JSX.Element {

	const [isEnabled, setEnabled] = useState(false);



	return (

		<Box testId="example" padding="space.200">

			<Inline alignBlock="center">

				<p>Toggle background color:</p>

				<Toggle onChange={() => setEnabled((current) => !current)} />

			</Inline>

			<Box xcss={cx(styles.base, isEnabled ? styles.enabled : styles.disabled)} />

		</Box>

	);

}
SHOW MORE
Practical card example

Box is designed to be composed with inline, stack, and other components to create layouts.

Atlassian uses dozens of distinct card-like components across apps. Therefore, rather than providing a strict component, the Atlassian Design System empowers and supports you to build your own card components in ways that are consistent and will scale over time.

Dropdown menu items in Modal are not accessible to keyboard/screen readers in Safari
Accelerate Cloud Accessibility
DSP-9786
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import type { JSX } from 'react';



import Avatar from '@atlaskit/avatar/avatar';

import { cssMap, jsx } from '@atlaskit/css';

import Heading from '@atlaskit/heading/heading';

import PullRequestIcon from '@atlaskit/icon/core/pull-request';

import ShowMoreHorizontalIcon from '@atlaskit/icon/core/show-more-horizontal';

import { AtlassianIcon } from '@atlaskit/logo/atlassian-icon';

import Lozenge from '@atlaskit/lozenge/new/lozenge';

import { Box } from '@atlaskit/primitives/compiled/box';

import { Inline } from '@atlaskit/primitives/compiled/inline';

import { Stack } from '@atlaskit/primitives/compiled/stack';

import { Text } from '@atlaskit/primitives/compiled/text';

import { token } from '@atlaskit/tokens';



const styles = cssMap({

	container: {

		display: 'flex',

		flexDirection: 'column',

		backgroundColor: token('elevation.surface.raised'),

		paddingBlockStart: token('space.150'),

		paddingInlineEnd: token('space.150'),

		paddingBlockEnd: token('space.150'),

		paddingInlineStart: token('space.150'),

		transition: '200ms',

		borderRadius: token('radius.small'),

		boxShadow: token('elevation.shadow.raised'),

		'&:hover': {

			backgroundColor: token('elevation.surface.hovered'),

		},

	},



	inline: {

		display: 'flex',

		alignItems: 'center',

	},



	extraInfo: {

		display: 'flex',

		justifyContent: 'space-between',

		paddingBlock: token('space.050'),

	},

});



export default function Example(): JSX.Element {

	return (

		<Stack xcss={styles.container} space="space.100">

			<Text as="span">

				Dropdown menu items in Modal are not accessible to keyboard/screen readers in Safari

			</Text>

			<Box as="span">

				<Lozenge appearance="discovery">Accelerate Cloud Accessibility</Lozenge>

			</Box>

			<Box xcss={styles.extraInfo}>

				<Box xcss={styles.inline}>

					<AtlassianIcon appearance="brand" size="small" label="" />

					<Heading size="xxsmall">DSP-9786</Heading>

				</Box>

				<Inline space="space.100" alignBlock="center">

					<PullRequestIcon label="" />

					<ShowMoreHorizontalIcon label="" />

					<Avatar size="small" />

				</Inline>

			</Box>

		</Stack>

	);

}
SHOW MORE
Contents
Installation
Basic
Padding
Background color
Styling
Conditional styles
Practical card example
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
