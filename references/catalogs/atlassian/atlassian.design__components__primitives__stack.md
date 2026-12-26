# Source

https://atlassian.design/components/primitives/stack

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
Stack
A stack manages the vertical layout of direct children using flexbox.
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

Use a stack component to efficiently lay-out a group of elements vertically.

Use the given props to configure display behavior using designs tokens, as shown in the more complex examples below.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { Stack } from '@atlaskit/primitives/compiled/stack';



import ExampleBox from '../shared/example-box';



export default function Example(): React.JSX.Element {

	return (

		<Stack>

			<ExampleBox />

			<ExampleBox />

			<ExampleBox />

		</Stack>

	);

}
SHOW MORE
Space

Control spacing between items with the space prop.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { Inline } from '@atlaskit/primitives/compiled/inline';

import { Stack } from '@atlaskit/primitives/compiled/stack';



import ExampleBox from '../shared/example-box';



export default function Example(): React.JSX.Element {

	return (

		<Inline space="space.500">

			{(['space.100', 'space.200'] as const).map((space) => (

				<Stack key={space} space={space}>

					<ExampleBox />

					<ExampleBox />

					<ExampleBox />

				</Stack>

			))}

		</Inline>

	);

}
SHOW MORE
Reverse content

flex-direction: column-reverse` is a pattern that has accessibility concerns﻿
, (opens new window)
 so stack doesn't support it.

If reversing content is required, we generally recommend to use JavaScript to reverse the JSX content thereby preserving the tabbing order.

In situations where tabbing order changes based on different breakpoints, then we have show and hide components that enable switching between different orderings of content.

For non-tabbable content that needs to be reversed, flex-direction: column-reverse is supported in XCSS. However, please be aware that we may lint against this in the future.

Alignment

Control the alignment of items using the alignBlock and alignInline props which control alignment in the vertical and horizontal axis respectively.

Block alignment
Start alignment
Center alignment
End alignment
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import type { JSX } from 'react';



import { cssMap, jsx } from '@atlaskit/css';

import Heading from '@atlaskit/heading/heading';

import { Box } from '@atlaskit/primitives/compiled/box';

import { Inline } from '@atlaskit/primitives/compiled/inline';

import { Stack } from '@atlaskit/primitives/compiled/stack';



import ExampleBox from '../shared/example-box';



const styles = cssMap({

	container: {

		display: 'flex',

		height: '200px',

	},

});



export default function Example(): JSX.Element {

	return (

		<Box testId="stack-example" padding="space.100">

			<Inline space="space.200" spread="space-between">

				<Stack alignInline="center" space="space.200">

					<Heading size="xsmall">Start alignment</Heading>

					<Box xcss={styles.container}>

						<Stack space="space.050" alignBlock="start">

							<ExampleBox />

							<ExampleBox />

							<ExampleBox />

						</Stack>

					</Box>

				</Stack>

				<Stack alignInline="center">

					<Heading size="xsmall">Center alignment</Heading>

					<Box xcss={styles.container}>

						<Stack space="space.050" alignBlock="center">

							<ExampleBox />

							<ExampleBox />

							<ExampleBox />

						</Stack>

					</Box>

				</Stack>

				<Stack alignInline="center">

					<Heading size="xsmall">End alignment</Heading>

					<Box xcss={styles.container}>

						<Stack space="space.050" alignBlock="end">

							<ExampleBox />

							<ExampleBox />

							<ExampleBox />

						</Stack>

					</Box>

				</Stack>

			</Inline>

		</Box>

	);

}
SHOW MORE
Inline alignment
Change alignment to "center"
Inline alignment
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useCallback, useState } from 'react';



import Button from '@atlaskit/button/default/button';

import Heading from '@atlaskit/heading/heading';

import { Box } from '@atlaskit/primitives/compiled/box';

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

				<Button appearance="primary" onClick={changeAlignment}>

					Change alignment to "{alignmentValues[nextIndex]}"

				</Button>

			</Box>

			<Stack space="space.100">

				<Heading size="xsmall">Inline alignment</Heading>

				<Stack space="space.100" grow="fill" alignInline={alignmentValues[alignmentIndex]}>

					<ExampleBox />

					<ExampleBox />

					<ExampleBox />

				</Stack>

			</Stack>

		</Stack>

	);

}
SHOW MORE
Spread

Use the spread prop to set elements to stay together, spaced at the given value (default behavior) or spread equally in the space available.

Toggle spread
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useCallback, useState } from 'react';



import { Label } from '@atlaskit/form/label/default';

import { Inline } from '@atlaskit/primitives/compiled/inline';

import { Stack } from '@atlaskit/primitives/compiled/stack';

import Toggle from '@atlaskit/toggle/toggle';



import ExampleBox from '../shared/example-box';



export default function Example(): React.JSX.Element {

	const [spread, setSpread] = useState<'space-between' | undefined>(undefined);

	const toggleSpread = useCallback(() => {

		setSpread(spread === 'space-between' ? undefined : 'space-between');

	}, [spread]);



	return (

		<Stack alignInline="start" space="space.500">

			<Inline alignBlock="center">

				<Label htmlFor="stack-toggle-spread">Toggle spread</Label>

				<Toggle id="stack-toggle-spread" onChange={toggleSpread} />

			</Inline>

			<Inline space="space.100" alignBlock="stretch">

				<Stack space="space.1000">

					<ExampleBox />

					<ExampleBox />

					<ExampleBox />

				</Stack>



				<Stack space="space.100" spread={spread}>

					<ExampleBox />

					<ExampleBox />

					<ExampleBox />

				</Stack>

			</Inline>

		</Stack>

	);

}
SHOW MORE
Width control

By default a Stack will have its width influenced by the context where it appears. To control the width use the grow prop with the values:

hug (default) to use space only as required by its children, or
fill to take all space provided by the parent element.
This content is hugged
Available space is filled
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { Inline } from '@atlaskit/primitives/compiled/inline';

import { Stack } from '@atlaskit/primitives/compiled/stack';



import ExampleBox from '../shared/example-box';



export default function Example(): React.JSX.Element {

	return (

		<Inline space="space.200">

			<Stack space="space.100" grow="hug">

				<ExampleBox>This content is hugged</ExampleBox>

			</Stack>

			<Stack space="space.100" grow="fill">

				<ExampleBox>Available space is filled</ExampleBox>

			</Stack>

		</Inline>

	);

}
SHOW MORE
Output element

It's possible to control the rendered HTML element with the as prop.

Stack as 'div'
First child
Second child
Third child
Fourth child
Stack as 'span'
First child
Second child
Third child
Fourth child
Stack as 'ul'
Unordered List Item
Unordered List Item
Unordered List Item
Unordered List Item
Stack as 'ol'
Ordered List Item
Ordered List Item
Ordered List Item
Ordered List Item
Stack as 'dl'
Jira
Flexible project management
Confluence
Knowledge, all in one place
BitBucket
Collaborative code repos
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Heading from '@atlaskit/heading/heading';

import { Box } from '@atlaskit/primitives/compiled/box';

import { Inline } from '@atlaskit/primitives/compiled/inline';

import { Stack } from '@atlaskit/primitives/compiled/stack';



export default function Example(): React.JSX.Element {

	return (

		<Inline spread="space-between">

			<Stack space="space.150">

				<Heading size="small">Stack as 'div'</Heading>

				<Stack space="space.200">

					<Box>First child</Box>

					<Box>Second child</Box>

					<Box>Third child</Box>

					<Box>Fourth child</Box>

				</Stack>

			</Stack>

			<Stack space="space.150">

				<Heading size="small">Stack as 'span'</Heading>

				<Stack as="span" space="space.200">

					<Box>First child</Box>

					<Box>Second child</Box>

					<Box>Third child</Box>

					<Box>Fourth child</Box>

				</Stack>

			</Stack>

			<Box>

				<Heading size="small">Stack as 'ul'</Heading>

				<Stack as="ul" space="space.200">

					<li>Unordered List Item</li>

					<li>Unordered List Item</li>

					<li>Unordered List Item</li>

					<li>Unordered List Item</li>

				</Stack>

			</Box>

			<Box>

				<Heading size="small">Stack as 'ol'</Heading>

				<Stack as="ol" space="space.200">

					<li>Ordered List Item</li>

					<li>Ordered List Item</li>

					<li>Ordered List Item</li>

					<li>Ordered List Item</li>

				</Stack>

			</Box>

			<Box>

				<Heading size="small">Stack as 'dl'</Heading>

				<Stack as="dl" space="space.200">

					<Box as="dt">Jira</Box>

					<Box as="dd">Flexible project management</Box>

					<Box as="dt">Confluence</Box>

					<Box as="dd">Knowledge, all in one place</Box>

					<Box as="dt">BitBucket</Box>

					<Box as="dd">Collaborative code repos</Box>

				</Stack>

			</Box>

		</Inline>

	);

}
SHOW MORE
Practical use case

An example of how a stack component might be used in an app, using Atlassian Design System components.

What we learned reviewing Atlas end to end
Created by Bradley Rogers
•
5 hours ago
•
Atlas
What did we do? As a team, Atlas just completed our first full round of reviewing our end user experience from end to end. We started by identifying 12 top tasks…
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Heading from '@atlaskit/heading/heading';

import ComponentIcon from '@atlaskit/icon/core/component';

import EmojiAddIcon from '@atlaskit/icon/core/emoji-add';

import FeedbackIcon from '@atlaskit/icon/core/feedback';

import Lozenge from '@atlaskit/lozenge/new/lozenge';

import StoryObject from '@atlaskit/object/story';

import { Box } from '@atlaskit/primitives/compiled/box';

import { Inline } from '@atlaskit/primitives/compiled/inline';

import { Stack } from '@atlaskit/primitives/compiled/stack';



export default function Example(): React.JSX.Element {

	return (

		<Box backgroundColor="elevation.surface" padding="space.150">

			<Stack space="space.150">

				<Stack space="space.050">

					<Inline alignBlock="center" space="space.100">

						<StoryObject label="" />

						<Heading size="small">What we learned reviewing Atlas end to end</Heading>

					</Inline>

					<Inline separator="•" space="space.100">

						<Box>Created by Bradley Rogers</Box>

						<Box>5 hours ago</Box>

						<Box>Atlas</Box>

					</Inline>

				</Stack>

				What did we do? As a team, Atlas just completed our first full round of reviewing our end

				user experience from end to end. We started by identifying 12 top tasks…

				<Inline space="space.050">

					<Lozenge>

						<ComponentIcon label="" />

					</Lozenge>

					<Lozenge>

						<FeedbackIcon label="" />

					</Lozenge>

					<Lozenge>

						<EmojiAddIcon label="" />

					</Lozenge>

				</Inline>

			</Stack>

		</Box>

	);

}
SHOW MORE
Contents
Installation
Basic
Space
Reverse content
Alignment
Block alignment
Inline alignment
Spread
Width control
Output element
Practical use case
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
