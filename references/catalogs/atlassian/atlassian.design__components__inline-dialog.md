# Source

https://atlassian.design/components/inline-dialog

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
Inline dialog
An inline dialog is a pop-up container for small amounts of information. It can also contain controls.
Caution

We are planning on deprecating Inline dialog. We recommend using the Popup component instead.

View Popup documentation
Examples
Code
Usage
Changelog
Default

Inline dialogs are displayed when triggered by a user action, usually by clicking a button.

Click me!

Hello!

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import { Component } from 'react';



import Button from '@atlaskit/button/default/button';

import { cssMap, jsx } from '@atlaskit/css';

import InlineDialog from '@atlaskit/inline-dialog/inline-dialog';

import { Box } from '@atlaskit/primitives/compiled/box';



const styles = cssMap({

	container: {

		minHeight: '120px',

	},

});



interface State {

	dialogOpen: boolean;

}



const content = (

	<Box>

		<p>Hello!</p>

	</Box>

);



export default class InlineDialogDefaultExample extends Component<{}, State> {

	state = {

		dialogOpen: true,

	};



	toggleDialog = (): void => this.setState({ dialogOpen: !this.state.dialogOpen });



	render(): JSX.Element {

		return (

			<Box xcss={styles.container}>

				<InlineDialog

					onClose={() => {

						this.setState({ dialogOpen: false });

					}}

					content={content}

					isOpen={this.state.dialogOpen}

				>

					<Button

						appearance="primary"

						isSelected={this.state.dialogOpen}

						onClick={this.toggleDialog}

					>

						Click me!

					</Button>

				</InlineDialog>

			</Box>

		);

	}

}
SHOW MORE
Positioning

Inline dialogs can appear at the top, bottom, left or right of the trigger with an additional three positions available for each location. The location of the dialog can be placed in context with the content on the page.

Note that auto placements places the inline dialog on the side with the most available space.

Cycle the placement

Current placement: auto-end.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React, { Component } from 'react';



import Button from '@atlaskit/button/default/button';

import { cssMap, jsx } from '@atlaskit/css';

import InlineDialog from '@atlaskit/inline-dialog/inline-dialog';

import { token } from '@atlaskit/tokens';



import { Placements } from '../utils';



const styles = cssMap({

	root: {

		alignItems: 'center',

		justifyContent: 'center',

		display: 'flex',

		flexDirection: 'column',

		height: '100%',

		width: '100%',

	},

	target: {

		marginBlockStart: token('space.1000'),

		marginBlockEnd: token('space.1000'),

	},

});



interface State {

	placementIndex: number;

}



export default class InlineDialogPositioningExample extends Component<{}, State> {

	state = {

		placementIndex: 0,

	};



	cyclePlacement = (): void => {

		const { placementIndex } = this.state;

		if (placementIndex < Placements.length - 1) {

			this.setState({ placementIndex: placementIndex + 1 });

		} else {

			this.setState({ placementIndex: 0 });

		}

	};



	render(): React.JSX.Element {

		return (

			<div css={styles.root}>

				<div css={styles.target}>

					<InlineDialog

						content={

							<div>

								<p>

									Current placement: <strong>{Placements[this.state.placementIndex]}</strong>.

								</p>

							</div>

						}

						isOpen

						placement={Placements[this.state.placementIndex]}

					>

						<Button appearance="primary" onClick={this.cyclePlacement}>

							Cycle the placement

						</Button>

					</InlineDialog>

				</div>

			</div>

		);

	}

}
SHOW MORE
Contents
Default
Positioning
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
