# Source

https://atlassian.design/components/tag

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
Avatar tag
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
Tag
A tag is a subtle, compact label used to categorize and organize content.
Examples
Code
Usage
Changelog
Default

The default form of a tag, where text is required. Tags with static text can be used as a flag or as a reference to an object or attribute. By default, tags are removable.

Design
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Tag from '@atlaskit/tag/removable-tag';



export default (): React.JSX.Element => <Tag text="Design" />;
Add a tag

Add and remove a tag to see its enter and exit motion.

Add tag
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useState } from 'react';



import Button from '@atlaskit/button/default/button';

import ExitingPersistence from '@atlaskit/motion/exiting-persistence';

import { Stack } from '@atlaskit/primitives/compiled/stack';

import Tag from '@atlaskit/tag/tag-new';



const tagNames = [

	'Design',

	'Engineering',

	'Research',

	'A realllllllllllllllllyyyyyyyyyyyyyyyy long tag name that should be truncated',

];



export default function AddTagExample(): React.JSX.Element {

	const [tag, setTag] = useState<string>();

	const [nextTagIndex, setNextTagIndex] = useState(0);



	const addTag = () => {

		setTag(tagNames[nextTagIndex % tagNames.length]);

		setNextTagIndex((index) => index + 1);

	};



	return (

		<Stack space="space.150" alignInline="start">

			<Button isDisabled={tag !== undefined} onClick={addTag}>

				Add tag

			</Button>

			<ExitingPersistence>

				{tag && (

					<Tag

						key={tag}

						text={tag}

						removeButtonLabel="Remove"

						onAfterRemoveAction={() => setTag(undefined)}

					/>

				)}

			</ExitingPersistence>

		</Stack>

	);

}
SHOW MORE
Colors

Tags are available in a range of colors to help you organize and categorize information.

Gray
Blue
Red
Yellow
Green
Teal
Purple
Lime
Orange
Magenta
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { Stack } from '@atlaskit/primitives/compiled/stack';

import Tag from '@atlaskit/tag/removable-tag';



export default (): React.JSX.Element => (

	<Stack space="space.100" alignInline="start">

		<Tag text="Gray" color="gray" />

		<Tag text="Blue" color="blue" />

		<Tag text="Red" color="red" />

		<Tag text="Yellow" color="yellow" />

		<Tag text="Green" color="green" />

		<Tag text="Teal" color="teal" />

		<Tag text="Purple" color="purple" />

		<Tag text="Lime" color="lime" />

		<Tag text="Orange" color="orange" />

		<Tag text="Magenta" color="magenta" />

	</Stack>

);
SHOW MORE
Link

A tag with an href can link to more information on the tagged item.

Design
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Tag from '@atlaskit/tag/removable-tag';



export default (): React.JSX.Element => <Tag text="Design" href="https://atlassian.design" />;
Non-removable

Set isRemovable to false to prevent users from removing the tag. Tags are removable by default.

Design
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Tag from '@atlaskit/tag/removable-tag';



export default (): React.JSX.Element => <Tag text="Design" isRemovable={false} />;
With icon

Use elemBefore to add an icon or other element before the tag text.

Featured
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import StarUnstarredIcon from '@atlaskit/icon/core/star-unstarred';

import Tag from '@atlaskit/tag/removable-tag';



export default (): React.JSX.Element => (

	<Tag text="Featured" elemBefore={<StarUnstarredIcon label="" size="small" />} />

);
Link with icon

Tags can combine both a link and an icon element.

Featured
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import StarUnstarredIcon from '@atlaskit/icon/core/star-unstarred';

import Tag from '@atlaskit/tag/removable-tag';



export default (): React.JSX.Element => (

	<Tag

		text="Featured"

		href="https://atlassian.design"

		elemBefore={<StarUnstarredIcon label="" size="small" />}

	/>

);
SHOW MORE
Max width

Use maxWidth to control the maximum width of the tag. When the tag exceeds this width, it will be truncated with an ellipsis.

This is a tag with a very long text that will be truncated
This is a tag with a very long text that will be truncated
This is a tag with a very long text that will be truncated
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { Stack } from '@atlaskit/primitives/compiled/stack';

import Tag from '@atlaskit/tag/removable-tag';



export default (): React.JSX.Element => (

	<Stack space="space.100">

		<Tag text="This is a tag with a very long text that will be truncated" />

		<Tag text="This is a tag with a very long text that will be truncated" maxWidth="300px" />

		<Tag text="This is a tag with a very long text that will be truncated" maxWidth="100px" />

	</Stack>

);
SHOW MORE
Trailing metric

Use trailingMetric to render a trailing metric after the tag text for compact counts or short supplementary values. The trailing metric uses background subtler accent tokens.

Comments
24
Updates
99+
Issues
7
Sprints
2
Members
12
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { Inline } from '@atlaskit/primitives/compiled/inline';

import { Stack } from '@atlaskit/primitives/compiled/stack';

import Tag from '@atlaskit/tag/tag-new';



export default (): React.JSX.Element => (

	<Stack space="space.100">

		<Inline space="space.100" alignBlock="center">

			<Tag text="Comments" trailingMetric={24} isRemovable={false} />

			<Tag text="Updates" color="blue" trailingMetric="99+" isRemovable={false} />

			<Tag text="Issues" color="red" trailingMetric={7} isRemovable={false} />

			<Tag text="Sprints" color="green" trailingMetric={2} isRemovable={false} />

			<Tag text="Members" color="purple" trailingMetric={12} isRemovable={false} />

		</Inline>

	</Stack>

);
SHOW MORE
Swatch before

Tags that use color as a wayfinding method (such as Jira epic or parent labels) can leverage the swatchBefore property to increase prominence of that color. Pass true to use the tag's own color, or pass a background design token to use a custom color.

Project A
Project B
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { Inline } from '@atlaskit/primitives/compiled/inline';

import { Stack } from '@atlaskit/primitives/compiled/stack';

import Tag from '@atlaskit/tag/removable-tag';

import { token } from '@atlaskit/tokens';



export default (): React.JSX.Element => (

	<Stack space="space.100">

		<Inline>

			<Tag text="Project A" color="blue" swatchBefore isRemovable={false} />

		</Inline>

		<Inline>

			<Tag

				text="Project B"

				color="blue"

				swatchBefore={token('color.background.accent.blue.subtler')}

				isRemovable={false}

			/>

		</Inline>

	</Stack>

);
SHOW MORE
Contents
Default
Add a tag
Colors
Link
Non-removable
With icon
Link with icon
Max width
Trailing metric
Swatch before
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
