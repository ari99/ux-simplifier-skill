# Source

https://atlassian.design/components/focus-ring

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
Focus ring
Deprecated. Use Focusable from @atlaskit/primitives/compiled/focusable instead.
Deprecated

Focus ring is deprecated. Use Focusable from Primitives instead.

View Focusable primitive documentation
Examples
Code
Usage
Changelog
Deprecated

Focus ring is deprecated. Use Focusable from @atlaskit/primitives/compiled/focusable instead.

Default

A focus ring indicates the currently focused item. The default focus ring shows a line around the outside of the focused item.

Keyboard focus to show ring
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useEffect, useRef } from 'react';



import { css, jsx } from '@emotion/react';



import FocusRing from '@atlaskit/focus-ring/focus-ring';

import { Box } from '@atlaskit/primitives/box';

import { xcss } from '@atlaskit/primitives/xcss/xcss';

import { token } from '@atlaskit/tokens';



const buttonStyles = css({

	display: 'block',

	margin: `${token('space.150')} 0`,

	padding: token('space.100'),

	border: 'none',

	borderRadius: token('radius.small', '3px'),

});



const spacerStyles = xcss({

	padding: 'space.100',

});



export default (): React.JSX.Element => {

	const buttonRef = useRef<HTMLButtonElement | null>(null);

	useEffect(() => {

		if (buttonRef.current) {

			buttonRef.current.focus();

		}

	}, []);



	return (

		<Box xcss={spacerStyles}>

			<FocusRing>

				<button type="button" ref={buttonRef} css={buttonStyles}>

					Keyboard focus to show ring

				</button>

			</FocusRing>

		</Box>

	);

};
SHOW MORE
Inset line

You can toggle the focus ring to show inside the focused item. This is for cases when an inset line is more visible than the default line or to avoid overlapping other UI.

Keyboard focus to show ring
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useEffect, useRef } from 'react';



import { css, jsx } from '@emotion/react';



import FocusRing from '@atlaskit/focus-ring/focus-ring';

import { Box } from '@atlaskit/primitives/box';

import { xcss } from '@atlaskit/primitives/xcss/xcss';

import { token } from '@atlaskit/tokens';



const buttonStyles = css({

	display: 'block',

	margin: `${token('space.150')} 0`,

	padding: token('space.100'),

	border: 'none',

	borderRadius: token('radius.small', '3px'),

});



const spacerStyles = xcss({

	padding: 'space.100',

});



export default (): React.JSX.Element => {

	const buttonRef = useRef<HTMLButtonElement | null>(null);

	useEffect(() => {

		if (buttonRef.current) {

			buttonRef.current.focus();

		}

	}, []);



	return (

		<Box xcss={spacerStyles}>

			<FocusRing isInset>

				<button type="button" ref={buttonRef} css={buttonStyles}>

					Keyboard focus to show ring

				</button>

			</FocusRing>

		</Box>

	);

};
SHOW MORE
Contents
Default
Inset line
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
