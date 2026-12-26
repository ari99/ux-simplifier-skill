# Source

https://atlassian.design/components/tag-group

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
Tag group
A tag group controls the layout and alignment for a collection of tags.
Examples
Code
Usage
Changelog
Default

By default, a tag group lays out a collection of tags from left to right. It handles overflow by wrapping to the next line.

Tags inside of a tag group should be of the same type to provide a consistent user experience.

Tag
Tag
Tag
Tag
Tag link
Tag link
Tag link
Tag link
Rounded tag
Rounded tag
Rounded tag
Rounded tag
Removable tag
Removable tag
Removable tag
Removable tag
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import { css, jsx } from '@compiled/react';



import TagGroup from '@atlaskit/tag-group/tag-group';

import Tag from '@atlaskit/tag/removable-tag';

import { token } from '@atlaskit/tokens';



const layoutStyles = css({

	display: 'flex',

	gap: token('space.300'),

	flexDirection: 'column',

	paddingBlockEnd: token('space.300'),

	paddingBlockStart: token('space.300'),

	paddingInlineEnd: 0,

	paddingInlineStart: 0,

});



const _default: () => JSX.Element = () => (

	<div css={layoutStyles}>

		<TagGroup label="Simple tags">

			<Tag text="Tag" isRemovable={false} />

			<Tag text="Tag" isRemovable={false} />

			<Tag text="Tag" isRemovable={false} />

			<Tag text="Tag" isRemovable={false} />

		</TagGroup>

		<TagGroup label="Link tags">

			<Tag text="Tag link" href="/components/tag-group" isRemovable={false} />

			<Tag text="Tag link" href="/components/tag-group" isRemovable={false} />

			<Tag text="Tag link" href="/components/tag-group" isRemovable={false} />

			<Tag text="Tag link" href="/components/tag-group" isRemovable={false} />

		</TagGroup>

		<TagGroup label="Rounded tags">

			<Tag text="Rounded tag" appearance="rounded" isRemovable={false} />

			<Tag text="Rounded tag" appearance="rounded" isRemovable={false} />

			<Tag text="Rounded tag" appearance="rounded" isRemovable={false} />

			<Tag text="Rounded tag" appearance="rounded" isRemovable={false} />

		</TagGroup>

		<TagGroup label="Removable tags">

			<Tag text="Removable tag" />

			<Tag text="Removable tag" />

			<Tag text="Removable tag" />

			<Tag text="Removable tag" />

		</TagGroup>

	</div>

);

export default _default;
SHOW MORE
Add tags

Add and remove tags to see their enter and exit motion in a tag group.

Add tag
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import { useState } from 'react';



import { css, jsx } from '@compiled/react';



import TagGroup from '@atlaskit/tag-group/tag-group';

import Tag from '@atlaskit/tag/tag-new';

import { token } from '@atlaskit/tokens';



const tagNames = [

	'Design',

	'Engineering',

	'Research',

	'Content',

	'Analytics',

	'A realllllllllllllly long tag name that should be truncated',

	'Marketing',

];



const layoutStyles = css({

	display: 'flex',

	alignItems: 'flex-start',

	gap: token('space.150'),

	flexDirection: 'column',

});

const addButtonStyles = css({

	appearance: 'none',

	backgroundColor: token('color.background.neutral.bold'),

	borderRadius: token('radius.small'),

	borderStyle: 'none',

	color: token('color.text.inverse'),

	cursor: 'pointer',

	font: token('font.body'),

	fontWeight: token('font.weight.semibold'),

	paddingBlock: token('space.100'),

	paddingInline: token('space.150'),

	'&:hover': {

		backgroundColor: token('color.background.neutral.bold.hovered'),

	},

	'&:active': {

		backgroundColor: token('color.background.neutral.bold.pressed'),

	},

	'&:disabled': {

		cursor: 'not-allowed',

	},

});



export default function AddTagsToGroupExample(): JSX.Element {

	const [tags, setTags] = useState<string[]>([]);

	const nextTag = tagNames.find((tag) => !tags.includes(tag));



	return (

		<div css={layoutStyles}>

			<button

				css={addButtonStyles}

				disabled={nextTag === undefined}

				onClick={() => nextTag && setTags((currentTags) => [...currentTags, nextTag])}

				type="button"

			>

				Add tag

			</button>

			<TagGroup label="Project tags">

				{tags.map((tag) => (

					<Tag

						key={tag}

						text={tag}

						removeButtonLabel="Remove"

						onAfterRemoveAction={(removedTag) =>

							setTags((currentTags) => currentTags.filter((item) => item !== removedTag))

						}

					/>

				))}

			</TagGroup>

		</div>

	);

}
SHOW MORE
Alignment

The alignment direction can be set to either the start or end of the tag group container using the alignment prop. This will also impact the direction of the exiting animation when a removable tag is removed.

Start

Set the alignment prop to "start" to align the tags to the start of the tag group container. Tags will animate out to the left when removed.

Bitbucket
Compass
Confluence
Jira
Jira Service Management
Jira Software
Jira Work Management
Opsgenie
Statuspage
Trello
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import TagGroup from '@atlaskit/tag-group/tag-group';

import Tag from '@atlaskit/tag/removable-tag';



export default (): React.JSX.Element => (

	<TagGroup label="Atlassian apps" alignment="start">

		<Tag text="Bitbucket" />

		<Tag text="Compass" />

		<Tag text="Confluence" />

		<Tag text="Jira" />

		<Tag text="Jira Service Management" />

		<Tag text="Jira Software" />

		<Tag text="Jira Work Management" />

		<Tag text="Opsgenie" />

		<Tag text="Statuspage" />

		<Tag text="Trello" />

	</TagGroup>

);
SHOW MORE
End

Set the alignment prop to "end" to align the tags to the end of the group. Tags will animate out to the right when removed.

Bitbucket
Compass
Confluence
Jira
Jira Service Management
Jira Software
Jira Work Management
Opsgenie
Statuspage
Trello
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import TagGroup from '@atlaskit/tag-group/tag-group';

import Tag from '@atlaskit/tag/removable-tag';



export default (): React.JSX.Element => (

	<TagGroup label="Atlassian apps" alignment="end">

		<Tag text="Bitbucket" />

		<Tag text="Compass" />

		<Tag text="Confluence" />

		<Tag text="Jira" />

		<Tag text="Jira Service Management" />

		<Tag text="Jira Software" />

		<Tag text="Jira Work Management" />

		<Tag text="Opsgenie" />

		<Tag text="Statuspage" />

		<Tag text="Trello" />

	</TagGroup>

);
SHOW MORE
Focus

When a tag is removed, focus should go to the next focusable element on the page, which is likely the next tag (sibling).

If the removed tag was the last focusable element, move focus to next focusable element after the trigger. If there are no focusable elements after the trigger, then focus should move to the previous focusable element before the trigger.

If you remove a tag element from the DOM and don't set the focus, it returns to the body element at the top of the page. And for people using assistive technology, this means they'll need to navigate through the entire page to return to where they originally were, which we don’t want.

Contents
Default
Add tags
Alignment
Start
End
Focus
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
