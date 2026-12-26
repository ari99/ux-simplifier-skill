# Source

https://atlassian.design/components/avatar-group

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
Avatar group
An avatar group displays a number of avatars grouped together in a stack or grid.
Neutral selected states

When the platform-dst-tokens-finesse feature flag is enabled, this component uses the new neutral treatment for selected states.

Examples
Code
Usage
Changelog
Appearance

You can display a group of avatars in a stack or a grid.

Stack

Stacked avatar groups can contain up to five avatars, and should only be used with small or medium sized avatars.

+16
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import AvatarGroup from '@atlaskit/avatar-group/avatar-group';



import { appearances } from '../../examples-util/appearances';

import { RANDOM_USERS } from '../../examples-util/random-users';



const data = RANDOM_USERS.map((d, i) => ({

	key: d.email,

	name: d.name,

	href: '#',

	appearance: appearances[i % appearances.length],

}));



const AvatarGroupStackExample = (): React.JSX.Element => (

	<AvatarGroup appearance="stack" data={data} />

);



export default AvatarGroupStackExample;
SHOW MORE
Grid

Avatar groups displayed in a grid can contain up to 11 avatars spread across its rows.

+10
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import AvatarGroup from '@atlaskit/avatar-group/avatar-group';

import { cssMap } from '@atlaskit/css';

import { Box } from '@atlaskit/primitives/compiled/box';



import { appearances } from '../../examples-util/appearances';

import { RANDOM_USERS } from '../../examples-util/random-users';



const styles = cssMap({

	container: { maxWidth: '200px' },

});



const data = RANDOM_USERS.map((d, i) => ({

	key: d.email,

	name: d.name,

	href: '#',

	appearance: appearances[i % appearances.length],

}));



const AvatarGroupGridExample = (): React.JSX.Element => (

	<Box xcss={styles.container}>

		<AvatarGroup appearance="grid" data={data} />

	</Box>

);



export default AvatarGroupGridExample;
SHOW MORE
Max count

Use the maxCount prop to customize the maximum number of avatars allowed in the list.

+7
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import AvatarGroup from '@atlaskit/avatar-group/avatar-group';

import { cssMap } from '@atlaskit/css';

import { Box } from '@atlaskit/primitives/compiled/box';



import { appearances } from '../../examples-util/appearances';

import { RANDOM_USERS } from '../../examples-util/random-users';



const styles = cssMap({

	container: { maxWidth: '200px' },

});



const data = RANDOM_USERS.map((d, i) => ({

	key: d.email,

	name: d.name,

	href: '#',

	appearance: appearances[i % appearances.length],

}));



const AvatarGroupMaxCountExample = (): React.JSX.Element => (

	<Box xcss={styles.container}>

		<AvatarGroup appearance="grid" maxCount={14} data={data} />

	</Box>

);



export default AvatarGroupMaxCountExample;
SHOW MORE
Border color

The color of the border around the avatar. Any color that the CSS border-color property accepts can be used.

+16
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import AvatarGroup from '@atlaskit/avatar-group/avatar-group';



import { appearances } from '../../examples-util/appearances';

import { RANDOM_USERS } from '../../examples-util/random-users';



const data = RANDOM_USERS.map((d, i) => ({

	key: d.email,

	name: d.name,

	href: '#',

	appearance: appearances[i % appearances.length],

}));



const AvatarGroupBorderColorExample = (): React.JSX.Element => (

	<AvatarGroup data={data} borderColor="#FF6347" />

);



export default AvatarGroupBorderColorExample;
SHOW MORE
Overrides

Custom components can be passed in via the overrides prop.

For example, you can add extra behavior into the overflow menu using the overrides prop. Select the example overflow avatar and you'll see a load more button powered by our custom AvatarGroupItem.

+4
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React, { Fragment, useEffect, useRef, useState } from 'react';



import AvatarGroup from '@atlaskit/avatar-group/avatar-group';

import Button from '@atlaskit/button/default/button';

import { cssMap } from '@atlaskit/css';

import { Box } from '@atlaskit/primitives/compiled/box';

import { token } from '@atlaskit/tokens';



import { appearances } from '../../examples-util/appearances';

import { RANDOM_USERS } from '../../examples-util/random-users';



const styles = cssMap({

	container: {

		marginBlockStart: token('space.100'),

		marginInlineEnd: token('space.100'),

		marginBlockEnd: token('space.100'),

		marginInlineStart: token('space.100'),

		textAlign: 'center',

	},

});



const INITIAL_NUMBER_VISIBLE_AVATARS = 8;



const AvatarGroupOverridesExample = (): React.JSX.Element => {

	const lastAvatarItemRef = useRef<HTMLElement>(null);

	const [range, setRange] = useState(INITIAL_NUMBER_VISIBLE_AVATARS);

	const data = RANDOM_USERS.slice(0, range).map((d, i) => ({

		key: d.email,

		name: d.name,

		href: '#',

		appearance: appearances[i % appearances.length],

	}));



	useEffect(() => {

		lastAvatarItemRef.current?.focus();

	}, [range]);



	return (

		<AvatarGroup

			testId="overrides"

			appearance="stack"

			data={data}

			size="large"

			overrides={{

				AvatarGroupItem: {

					render: (Component, props, index) =>

						index === data.length - 1 ? (

							<Fragment key={`${index}-overridden`}>

								<Component {...props} key={index} ref={lastAvatarItemRef} />

								<Box xcss={styles.container} testId="load-more-actions">

									<Button

										testId="load-more"

										isDisabled={range >= RANDOM_USERS.length}

										onClick={() => {

											setRange(range + 1);

										}}

									>

										Load more users

									</Button>

								</Box>

							</Fragment>

						) : (

							<Component {...props} key={index} />

						),

				},

			}}

		/>

	);

};



export default AvatarGroupOverridesExample;
SHOW MORE
Size

Avatars are available in multiple sizes. See avatar for information on which size to use when. Note the xsmall size is not available for AvatarGroup due to its size being too small to render certain elements in an accessible manner.

+4
+4
+4
+4
+4
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import AvatarGroup from '@atlaskit/avatar-group/avatar-group';

import { Stack } from '@atlaskit/primitives/compiled/stack';



import { appearances } from '../../examples-util/appearances';

import { RANDOM_USERS } from '../../examples-util/random-users';



const data = RANDOM_USERS.slice(0, 8).map((d, i) => ({

	key: d.email,

	name: d.name,

	href: '#',

	appearance: appearances[i % appearances.length],

}));



const AvatarGroupSizeExample = (): React.JSX.Element => (

	<Stack space="space.100">

		<AvatarGroup data={data} size="small" />

		<AvatarGroup data={data} size="medium" />

		<AvatarGroup data={data} size="large" />

		<AvatarGroup data={data} size="xlarge" />

		<AvatarGroup data={data} size="xxlarge" />

	</Stack>

);



export default AvatarGroupSizeExample;
SHOW MORE
Contents
Appearance
Stack
Grid
Max count
Border color
Overrides
Size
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
