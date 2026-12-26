# Source

https://atlassian.design/components/primitives/focusable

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
Focusable
A focus ring clearly indicates which item has keyboard focus.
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
Default

A focus ring indicates the currently focused item. The default focus ring shows a line around the outside of the focused item.

Focusable Card

This is a custom card component that's focusable and clickable.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import type { JSX } from 'react';



import { cssMap, jsx } from '@atlaskit/css';

import { Focusable } from '@atlaskit/primitives/compiled/focusable';

import { token } from '@atlaskit/tokens';



const styles = cssMap({

	container: {

		paddingBlockStart: token('space.100'),

		paddingInlineEnd: token('space.100'),

		paddingBlockEnd: token('space.100'),

		paddingInlineStart: token('space.100'),

	},

	card: {

		paddingBlockStart: token('space.200'),

		paddingInlineEnd: token('space.200'),

		paddingBlockEnd: token('space.200'),

		paddingInlineStart: token('space.200'),

		borderRadius: token('radius.small'),

		backgroundColor: token('elevation.surface'),

		boxShadow: token('elevation.shadow.overlay'),

		cursor: 'pointer',

	},

});



export default (): JSX.Element => {

	return (

		<div css={styles.container}>

			<Focusable

				as="div"

				xcss={styles.card}

				tabIndex={0}

				role="button"

				aria-pressed="false"

				onClick={() => console.log('Card clicked!')}

				onKeyDown={(e: React.KeyboardEvent<HTMLDivElement>) => {

					if (e.key === 'Enter' || e.key === ' ') {

						e.preventDefault();

						console.log('Card clicked!');

					}

				}}

			>

				<h3>Focusable Card</h3>

				<p>This is a custom card component that's focusable and clickable.</p>

			</Focusable>

		</div>

	);

};
SHOW MORE
Inset line

You can toggle the focus ring to show inside the focused item. This is for cases when an inset line is more visible than the default line or to avoid overlapping other UI.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import type { JSX } from 'react';



import { cssMap, jsx } from '@atlaskit/css';

import { Focusable } from '@atlaskit/primitives/compiled/focusable';

import { token } from '@atlaskit/tokens';



const styles = cssMap({

	container: {

		paddingBlockStart: token('space.100'),

		paddingInlineEnd: token('space.100'),

		paddingBlockEnd: token('space.100'),

		paddingInlineStart: token('space.100'),

	},

	textfield: {

		display: 'block',

		paddingBlockStart: token('space.100'),

		paddingInlineEnd: token('space.100'),

		paddingBlockEnd: token('space.100'),

		paddingInlineStart: token('space.100'),

		border: 'none',

		borderRadius: token('radius.small'),

		marginBlock: token('space.150'),

		marginInline: 0,

		cursor: 'pointer',

		borderWidth: token('border.width.selected'),

		borderStyle: 'solid',

		borderColor: token('color.border'),

	},

});



export default (): JSX.Element => {

	return (

		<div css={styles.container}>

			<Focusable

				as="input"

				isInset

				testId="input"

				xcss={styles.textfield}

				placeholder="Native Textfield (Inset)"

			/>

		</div>

	);

};
SHOW MORE
Contents
Installation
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
