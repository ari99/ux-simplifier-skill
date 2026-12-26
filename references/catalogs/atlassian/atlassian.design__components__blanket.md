# Source

https://atlassian.design/components/blanket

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
Blanket
A blanket covers the underlying UI for a layered component, such as a modal dialog or a tooltip.
Deprecated

This package is deprecated. Blanket is not in the browser top layer, so tooltips, popups, flags and dialogs show above it. Use @atlaskit/modal-dialog, @atlaskit/drawer or @atlaskit/popup.

Examples
Code
Usage
Changelog
Default

A blanket overlays the rest of the page with a transparent grey when used with a modal or popup.

An onBlanketClicked prop is provided to catch clicks elsewhere on the page other than the modal or popup. Blanket doesn't have its' own show/hide functionality, it should be controlled with its' parent element.

Show blanket
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import { useCallback, useState } from 'react';



import Blanket from '@atlaskit/blanket/blanket';

import Button from '@atlaskit/button/default/button';

import { jsx } from '@atlaskit/css';

import { Box } from '@atlaskit/primitives/compiled/box';



const BlanketBasicExample = (): JSX.Element => {

	const [isBlanketVisible, setIsBlanketVisible] = useState(false);

	const [shouldAllowClickThrough, setShouldAllowClickThrough] = useState(true);



	const showBlanketClick = useCallback(() => {

		setIsBlanketVisible(true);

		setShouldAllowClickThrough(false);

	}, []);



	const onBlanketClicked = useCallback(() => {

		setIsBlanketVisible(false);

		setShouldAllowClickThrough(true);

	}, []);



	return (

		<Box>

			<Button appearance="default" onClick={showBlanketClick} testId="show-button">

				Show blanket

			</Button>

			<Blanket

				onBlanketClicked={onBlanketClicked}

				isTinted={isBlanketVisible}

				shouldAllowClickThrough={shouldAllowClickThrough}

				testId="basic-blanket"

			/>

		</Box>

	);

};



export default BlanketBasicExample;
SHOW MORE
Clickthrough

If you enable the shouldAllowClickThrough prop, onBlanketClicked doesn't get called and the elements underneath the blanket can be interacted with directly.

Show blanket
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useCallback, useState } from 'react';



import Blanket from '@atlaskit/blanket/blanket';

import Button from '@atlaskit/button/default/button';

import { Box } from '@atlaskit/primitives/compiled/box';



const BlanketClickthroughExample = (): React.JSX.Element => {

	const [isBlanketVisible, setIsBlanketVisible] = useState(false);

	const showBlanketClick = useCallback(() => {

		setIsBlanketVisible((isBlanketVisible) => !isBlanketVisible);

	}, [setIsBlanketVisible]);

	return (

		<Box>

			<Button appearance="default" onClick={showBlanketClick}>

				{!isBlanketVisible ? 'Show blanket' : 'Hide blanket'}

			</Button>



			<Blanket isTinted={isBlanketVisible} shouldAllowClickThrough />

		</Box>

	);

};



export default BlanketClickthroughExample;
SHOW MORE
Children

A blanket with children will exclude the children from being tinted by the blanket.

Open this example in CodeSandbox﻿
, (opens new window)
 for a full-page experience.

Copy code
Edit in code sandbox
(opens in a new window)
import { useCallback, useState } from 'react';



import Blanket from '@atlaskit/blanket/blanket';

import Button from '@atlaskit/button/default/button';

import { cssMap, jsx } from '@atlaskit/css';

import { Box } from '@atlaskit/primitives/compiled/box';

import { token } from '@atlaskit/tokens';



const blanketChildStyles = cssMap({

	root: {

		width: '50%',

		marginBlockStart: token('space.600'),

		marginInlineEnd: token('space.600'),

		marginBlockEnd: token('space.600'),

		marginInlineStart: token('space.600'),

		paddingBlock: token('space.300'),

		backgroundColor: token('elevation.surface'),

	},

});



const BlanketWithChildrenExample = (): JSX.Element => {

	const [isBlanketVisible, setIsBlanketVisible] = useState(false);

	const [shouldAllowClickThrough, setShouldAllowClickThrough] = useState(true);



	const showBlanketClick = useCallback(() => {

		setIsBlanketVisible(true);

		setShouldAllowClickThrough(false);

	}, []);



	const onBlanketClicked = useCallback(() => {

		setIsBlanketVisible(false);

		setShouldAllowClickThrough(true);

	}, []);



	return (

		<Box>

			<Button appearance="default" onClick={showBlanketClick} testId="show-button">

				Show blanket

			</Button>



			<Blanket

				onBlanketClicked={onBlanketClicked}

				isTinted={isBlanketVisible}

				shouldAllowClickThrough={shouldAllowClickThrough}

				testId="blanket-with-children"

			>

				<Box xcss={blanketChildStyles.root}>

					Click "Show blanket" button to open the blanket & click the blanket to dismiss it.

				</Box>

			</Blanket>

		</Box>

	);

};



export default BlanketWithChildrenExample;
SHOW MORE
Contents
Default
Clickthrough
Children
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
