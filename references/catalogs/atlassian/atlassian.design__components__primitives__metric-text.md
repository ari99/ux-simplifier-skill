# Source

https://atlassian.design/components/primitives/metric-text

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
MetricText
MetricText is a token-backed typography component to display metrics.
Examples
Code
Usage
Changelog
Basic

Use a MetricText component to display numerical information. There are three sizes available via the size prop:

'large' for numbers in the middle of large donut charts.
'medium' for numbers in the middle of medium donut charts.
'small' for numbers in the middle of small donut charts and single-value tiles.
Large
$100
costs saved
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import type { JSX } from 'react';



import { cssMap, jsx } from '@compiled/react';



import { MetricText } from '@atlaskit/primitives/compiled/metric-text';

import { Stack } from '@atlaskit/primitives/compiled/stack';

import { Text } from '@atlaskit/primitives/compiled/text';

import { token } from '@atlaskit/tokens';



export default (): JSX.Element => {

	return (

		<Stack space="space.100">

			<div css={styles.innerCircle}>

				<MetricText size="large">$100</MetricText>

				<Text size="small" color="color.text.subtle">

					costs saved

				</Text>

			</div>

		</Stack>

	);

};



const styles = cssMap({

	innerCircle: {

		display: 'flex',

		justifyContent: 'center',

		alignItems: 'center',

		flexDirection: 'column',

		width: '200px',

		height: '200px',

		borderRadius: token('radius.full'),

		backgroundColor: token('elevation.surface'),

		borderInlineStartColor: token('color.border.accent.magenta'),

		borderInlineStartWidth: '32px',

		borderInlineEndColor: token('color.border.accent.lime'),

		borderInlineEndWidth: '32px',

		borderBlockStartColor: token('color.border.accent.orange'),

		borderBlockStartWidth: '32px',

		borderBlockEndColor: token('color.border.accent.teal'),

		borderBlockEndWidth: '32px',

		borderStyle: 'solid',

	},

});
SHOW MORE
Medium
93%
complete
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import type { JSX } from 'react';



import { cssMap, jsx } from '@compiled/react';



import { MetricText } from '@atlaskit/primitives/compiled/metric-text';

import { Stack } from '@atlaskit/primitives/compiled/stack';

import { Text } from '@atlaskit/primitives/compiled/text';

import { token } from '@atlaskit/tokens';



export default (): JSX.Element => {

	return (

		<Stack space="space.100">

			<div css={styles.innerCircle}>

				<MetricText size="medium">93%</MetricText>

				<Text size="small" color="color.text.subtle">

					complete

				</Text>

			</div>

		</Stack>

	);

};



const styles = cssMap({

	innerCircle: {

		display: 'flex',

		justifyContent: 'center',

		alignItems: 'center',

		flexDirection: 'column',

		width: '140px',

		height: '140px',

		borderRadius: token('radius.full'),

		backgroundColor: token('elevation.surface'),

		borderInlineStartColor: token('color.border.accent.orange'),

		borderInlineStartWidth: '16px',

		borderInlineEndColor: token('color.border.accent.teal'),

		borderInlineEndWidth: '16px',

		borderBlockStartColor: token('color.border.accent.magenta'),

		borderBlockStartWidth: '16px',

		borderBlockEndColor: token('color.border.accent.lime'),

		borderBlockEndWidth: '16px',

		borderStyle: 'solid',

	},

});
SHOW MORE
Small
3 in review
3/5 projects in review
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { cssMap } from '@atlaskit/css';

import ChartPieIcon from '@atlaskit/icon/core/chart-pie';

import { Box } from '@atlaskit/primitives/compiled/box';

import { Inline } from '@atlaskit/primitives/compiled/inline';

import { MetricText } from '@atlaskit/primitives/compiled/metric-text';

import { Stack } from '@atlaskit/primitives/compiled/stack';

import { Text } from '@atlaskit/primitives/compiled/text';

import { token } from '@atlaskit/tokens';



const styles = cssMap({

	container: {

		width: '300px',

	},

	statsCard: {

		backgroundColor: token('elevation.surface'),

		borderWidth: token('border.width.selected'),

		borderColor: token('color.border'),

		borderStyle: 'solid',

		paddingBlockStart: token('space.150'),

		paddingInlineEnd: token('space.150'),

		paddingBlockEnd: token('space.150'),

		paddingInlineStart: token('space.150'),

		borderRadius: token('radius.small'),

	},

});



export default (): React.JSX.Element => {

	return (

		<Box xcss={styles.container}>

			<Inline space="space.200" xcss={styles.statsCard} grow="hug" alignBlock="center">

				<ChartPieIcon label="" color={token('color.icon.subtle')} />

				<Stack space="space.025">

					<MetricText size="small">3 in review</MetricText>

					<Text size="small" color="color.text.subtle">

						3/5 projects in review

					</Text>

				</Stack>

			</Inline>

		</Box>

	);

};
SHOW MORE
Alignment

MetricText can be aligned using the align prop.

Text alignment:
Start
Text alignment:
Center
Text alignment:
End
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { MetricText } from '@atlaskit/primitives/compiled/metric-text';

import { Stack } from '@atlaskit/primitives/compiled/stack';

import { Text } from '@atlaskit/primitives/compiled/text';



export default (): React.JSX.Element => {

	return (

		<Stack space="space.100">

			<Stack space="space.0">

				<Text align="start">Text alignment:</Text>

				<MetricText size="small" align="start">

					Start

				</MetricText>

			</Stack>

			<Stack space="space.0">

				<Text align="center">Text alignment:</Text>

				<MetricText size="small" align="center">

					Center

				</MetricText>

			</Stack>

			<Stack space="space.0">

				<Text align="end">Text alignment:</Text>

				<MetricText size="small" align="end">

					End

				</MetricText>

			</Stack>

		</Stack>

	);

};
SHOW MORE
Contents
Basic
Large
Medium
Small
Alignment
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
