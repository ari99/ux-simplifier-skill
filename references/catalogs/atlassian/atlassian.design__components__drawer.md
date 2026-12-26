# Source

https://atlassian.design/components/drawer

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
Drawer
A drawer is a panel that slides in from the left side of the screen.
Caution

We are planning on deprecating Drawer. Please use Modal instead. Drawer should not be used with our new Navigation system

Examples
Code
Usage
Migration guide
Changelog
Default

The default form of a drawer. Use either the label or titleId prop to announce the accessible name of the drawer to users of assistive technology.

Open drawer
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React, { useState } from 'react';



import Button from '@atlaskit/button/default/button';

import { Drawer } from '@atlaskit/drawer/drawer';

import { DrawerCloseButton } from '@atlaskit/drawer/drawer-close-button';

import { DrawerContent } from '@atlaskit/drawer/drawer-content';

import { DrawerSidebar } from '@atlaskit/drawer/drawer-sidebar';



import { Lorem } from '../lorem';



const DrawerDefaultExample = (): React.JSX.Element => {

	const [open, setOpen] = useState<boolean>(false);



	return (

		<>

			<Drawer label="Default drawer" onClose={() => setOpen(false)} isOpen={open}>

				<DrawerSidebar>

					<DrawerCloseButton />

				</DrawerSidebar>

				<DrawerContent>

					<Lorem count={10} />

				</DrawerContent>

			</Drawer>

			<Button appearance="primary" onClick={() => setOpen(true)}>

				Open drawer

			</Button>

		</>

	);

};



export default DrawerDefaultExample;
SHOW MORE
Width

You can set the drawer's width to one of the predefined sizes. Use medium or wide for most applications. Use extended and full with caution, because there isn’t enough visual affordance that this is a drawer and not a new page.

See drawer widths
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useState } from 'react';



import Button from '@atlaskit/button/default/button';

import { Drawer } from '@atlaskit/drawer/drawer';

import { DrawerCloseButton } from '@atlaskit/drawer/drawer-close-button';

import { DrawerContent } from '@atlaskit/drawer/drawer-content';

import { DrawerSidebar } from '@atlaskit/drawer/drawer-sidebar';

import type { DrawerWidth } from '@atlaskit/drawer/types';



const widths: DrawerWidth[] = ['narrow', 'medium', 'wide', 'extended', 'full'];



const DrawerWidths = (): React.JSX.Element => {

	const [open, setOpen] = useState<boolean>(false);

	const [drawerWidth, setDrawerWidth] = useState<DrawerWidth>('wide');



	return (

		<>

			<Drawer

				testId="drawer"

				width={drawerWidth}

				onClose={() => setOpen(false)}

				isOpen={open}

				label={`Drawer ${drawerWidth}`}

			>

				<DrawerSidebar>

					<DrawerCloseButton />

				</DrawerSidebar>

				<DrawerContent>

					{widths.map((width) => (

						<p>

							<Button isSelected={width === drawerWidth} onClick={() => setDrawerWidth(width)}>

								{width.charAt(0).toUpperCase()}

								{width.substring(1).toLowerCase()}

							</Button>

						</p>

					))}

				</DrawerContent>

			</Drawer>

			<Button appearance="primary" onClick={() => setOpen(true)}>

				See drawer widths

			</Button>

		</>

	);

};



export default DrawerWidths;
SHOW MORE
Customization
XCSS

You can customize the DrawerContent and DrawerSidebar components using the xcss prop. This prop allows you to apply a subset of styles that are consistent with the Design System.

Open drawer
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React, { useState } from 'react';



import Button from '@atlaskit/button/default/button';

import { cssMap, jsx } from '@atlaskit/css';

import { Drawer } from '@atlaskit/drawer/drawer';

import { DrawerCloseButton } from '@atlaskit/drawer/drawer-close-button';

import { DrawerContent } from '@atlaskit/drawer/drawer-content';

import { DrawerSidebar } from '@atlaskit/drawer/drawer-sidebar';

import { token } from '@atlaskit/tokens';



import { Lorem } from '../lorem';



const styles = cssMap({

	sidebar: {

		backgroundColor: token('color.background.accent.gray.subtlest'),

	},

	content: {

		marginBlockStart: token('space.0'),

		paddingInlineStart: token('space.300'),

		paddingInlineEnd: token('space.300'),

		paddingBlockStart: token('space.300'),

		paddingBlockEnd: token('space.300'),

	},

});



export default function DrawerExample(): JSX.Element {

	const [isDrawerOpen, setIsDrawerOpen] = useState(false);



	return (

		<React.Fragment>

			<Drawer isOpen={isDrawerOpen} label="Drawer with xcss" onClose={() => setIsDrawerOpen(false)}>

				<DrawerSidebar xcss={styles.sidebar}>

					<DrawerCloseButton />

				</DrawerSidebar>

				<DrawerContent xcss={styles.content}>

					<Lorem count={10} />

				</DrawerContent>

			</Drawer>

			<Button appearance="primary" onClick={() => setIsDrawerOpen(true)}>

				Open drawer

			</Button>

		</React.Fragment>

	);

}
SHOW MORE
Composition

You can compose the DrawerContent, DrawerSidebar, and DrawerCloseButton components together as needed to create a custom drawer. Refer to the composing code guide for more information on effective composition with the Atlassian Design System.

Open drawer
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React, { useState } from 'react';



import Button from '@atlaskit/button/default/button';

import { cssMap, jsx } from '@atlaskit/css';

import { Drawer } from '@atlaskit/drawer/drawer';

import { DrawerCloseButton } from '@atlaskit/drawer/drawer-close-button';

import { DrawerContent } from '@atlaskit/drawer/drawer-content';

import { Stack } from '@atlaskit/primitives/compiled/stack';

import { Text } from '@atlaskit/primitives/compiled/text';

import { token } from '@atlaskit/tokens';



import { Lorem } from '../lorem';



const styles = cssMap({

	buttonLayout: {

		position: 'absolute',

		insetBlockStart: token('space.200'),

		insetInlineStart: token('space.200'),

	},

	content: {

		marginBlockStart: token('space.0'),

		paddingInlineStart: token('space.300'),

		paddingInlineEnd: token('space.300'),

	},

	contentLayout: {

		height: '100%',

		display: 'flex',

		alignItems: 'center',

		textAlign: 'center',

	},

});



export default function DrawerExample(): JSX.Element {

	const [isDrawerOpen, setIsDrawerOpen] = useState(false);



	return (

		<React.Fragment>

			<Drawer

				isOpen={isDrawerOpen}

				label="Drawer with customized composition"

				onClose={() => setIsDrawerOpen(false)}

			>

				<div css={styles.buttonLayout}>

					<DrawerCloseButton />

				</div>

				<DrawerContent xcss={styles.content}>

					<div css={styles.contentLayout}>

						<Stack space="space.200" alignInline="center">

							<Text size="large" weight="bold">

								Centered content

							</Text>

							<Lorem count={1} />

							<Button onClick={() => setIsDrawerOpen(false)}>Close</Button>

						</Stack>

					</div>

				</DrawerContent>

			</Drawer>

			<Button appearance="primary" onClick={() => setIsDrawerOpen(true)}>

				Open drawer

			</Button>

		</React.Fragment>

	);

}
SHOW MORE
Surface detection

The current surface CSS variable is set to the surface color of the drawer. You can use the utility.elevation.surface.current design token to style children with the current surface color.

Open drawer
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import { Fragment, useState } from 'react';



import Button from '@atlaskit/button/default/button';

import { cssMap, jsx } from '@atlaskit/css';

import { Drawer } from '@atlaskit/drawer/drawer';

import { DrawerCloseButton } from '@atlaskit/drawer/drawer-close-button';

import { DrawerContent } from '@atlaskit/drawer/drawer-content';

import { DrawerSidebar } from '@atlaskit/drawer/drawer-sidebar';

import { token } from '@atlaskit/tokens';



import { Lorem } from '../lorem';



const styles = cssMap({

	content: {

		position: 'relative',

		paddingBlockStart: token('space.100'),

		paddingInlineEnd: token('space.100'),

		paddingBlockEnd: token('space.100'),

		paddingInlineStart: token('space.100'),

	},

	header: {

		paddingBlockStart: token('space.100'),

		paddingInlineEnd: token('space.100'),

		paddingBlockEnd: token('space.100'),

		paddingInlineStart: token('space.100'),

		position: 'absolute',

		backgroundColor: token('utility.elevation.surface.current'),

		borderBlockEndColor: token('color.border'),

		borderBlockEndStyle: 'solid',

		borderBlockEndWidth: token('border.width'),

		boxShadow: token('elevation.shadow.overflow'),

		insetBlockStart: token('space.0'),

		insetInlineEnd: token('space.0'),

		insetInlineStart: token('space.0'),

	},

});



const DrawerSurfaceDetectionExample: () => JSX.Element = () => {

	const [open, setOpen] = useState(false);



	return (

		<Fragment>

			<Drawer onClose={() => setOpen(false)} isOpen={open} label="Surface detection">

				<DrawerSidebar>

					<DrawerCloseButton />

				</DrawerSidebar>

				<DrawerContent>

					<div css={styles.content}>

						<div css={styles.header}>

							<h2>Header overlay</h2>

						</div>

						<Lorem count={2} />

					</div>

				</DrawerContent>

			</Drawer>

			<Button appearance="primary" onClick={() => setOpen(true)}>

				Open drawer

			</Button>

		</Fragment>

	);

};



export default DrawerSurfaceDetectionExample;
SHOW MORE
Contents
Default
Width
Customization
XCSS
Composition
Surface detection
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
