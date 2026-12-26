# Source

https://atlassian.design/components/page-header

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
Page header
A page header defines the top of a page. It contains a title and can be optionally combined with breadcrumbs buttons, search, and filters.
Examples
Code
Usage
Changelog
Default

Use a default page header for a title underneath breadcrumbs.

The header automatically wraps if the text is too long.

Projects
Design System
How to use the page header component
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Breadcrumbs from '@atlaskit/breadcrumbs/breadcrumbs';

import { BreadcrumbsItem } from '@atlaskit/breadcrumbs/breadcrumbs-item';

import __noop from '@atlaskit/ds-lib/noop';

import PageHeader from '@atlaskit/page-header/page-header';



const breadcrumbs = (

	<Breadcrumbs onExpand={__noop}>

		<BreadcrumbsItem text="Projects" key="Projects" />

		<BreadcrumbsItem text="Design System" key="Design System" />

	</Breadcrumbs>

);



const PageHeaderDefaultExample = (): React.JSX.Element => {

	return <PageHeader breadcrumbs={breadcrumbs}>How to use the page header component</PageHeader>;

};



export default PageHeaderDefaultExample;
SHOW MORE
Complex

Page headers can include breadcrumbs, which appear above the header. You can also pass buttons into actions. The action buttons appear at the end of the header.

To help people refine the page content on a more granular level, a filter bar and search dropdown component can be added to the bottomBar below the header title.

Teams
Design System Team
Introducing the Design System Team
Edit page
Share
...
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import Breadcrumbs from '@atlaskit/breadcrumbs/breadcrumbs';

import { BreadcrumbsItem } from '@atlaskit/breadcrumbs/breadcrumbs-item';

import ButtonGroup from '@atlaskit/button/button-group';

import Button from '@atlaskit/button/default/button';

import { cssMap, jsx } from '@atlaskit/css';

import __noop from '@atlaskit/ds-lib/noop';

import PageHeader from '@atlaskit/page-header/page-header';

import { Box } from '@atlaskit/primitives/compiled/box';

import { Inline } from '@atlaskit/primitives/compiled/inline';

import Select from '@atlaskit/select/default';

import TextField from '@atlaskit/textfield/text-field';

import { token } from '@atlaskit/tokens';



const styles = cssMap({

	selectContainer: {

		flex: '0 0 200px',

		marginInlineStart: token('space.100'),

	},



	flexBox: {

		flex: '0 0 200px',

	},

});



const breadcrumbs = (

	<Breadcrumbs onExpand={__noop}>

		<BreadcrumbsItem text="Teams" key="Teams" />

		<BreadcrumbsItem text="Design System Team" key="Design System Team" />

	</Breadcrumbs>

);

const actionsContent = (

	<ButtonGroup label="Content actions">

		<Button appearance="primary">Edit page</Button>

		<Button>Share</Button>

		<Button>...</Button>

	</ButtonGroup>

);

const barContent = (

	<Inline>

		<Box xcss={styles.flexBox}>

			<TextField isCompact aria-label="Filter" />

		</Box>

		<Box xcss={styles.selectContainer}>

			<Select spacing="compact" label="Choose an option" />

		</Box>

	</Inline>

);



const PageHeaderComplexExample: () => JSX.Element = () => {

	return (

		<PageHeader breadcrumbs={breadcrumbs} actions={actionsContent} bottomBar={barContent}>

			Introducing the Design System Team

		</PageHeader>

	);

};



export default PageHeaderComplexExample;
SHOW MORE
Custom title component

Use custom components for titles where necessary. For example, an inline edit lets people edit the title on the page.

Editable title
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import { css, jsx } from '@atlaskit/css';

import __noop from '@atlaskit/ds-lib/noop';

import InlineEdit from '@atlaskit/inline-edit/inline-edit';

import PageHeader from '@atlaskit/page-header/page-header';

import { token } from '@atlaskit/tokens';



const readViewStyles = css({

	display: 'flex',

	maxWidth: '100%',

	font: token('font.heading.large'),

	overflow: 'hidden',

	paddingBlockEnd: token('space.100'),

	paddingBlockStart: token('space.100'),

	paddingInlineEnd: token('space.075'),

	paddingInlineStart: token('space.075'),

});



const editViewStyles = css({

	boxSizing: 'border-box',

	width: '100%',

	border: `${token('border.width.selected')} solid ${token('color.border')}`,

	borderRadius: token('radius.small'),

	cursor: 'inherit',

	font: token('font.heading.large'),

	outline: 'none',

	paddingBlockEnd: token('space.075'),

	paddingBlockStart: token('space.075'),

	paddingInlineEnd: token('space.075'),

	paddingInlineStart: token('space.075'),

	'&:focus': {

		border: `${token('border.width.focused')} solid ${token('color.border.focused')}`,

	},

});



const CustomTitleComponent = () => {

	return (

		<InlineEdit

			readView={() => <div css={readViewStyles}>Editable title</div>}

			editView={(props, ref) => <input css={editViewStyles} {...props} ref={ref} />}

			defaultValue="Editable title"

			onConfirm={__noop}

		/>

	);

};



const PageHeaderCustomTitleExample: () => JSX.Element = () => {

	return (

		<PageHeader disableTitleStyles>

			<CustomTitleComponent />

		</PageHeader>

	);

};



export default PageHeaderCustomTitleExample;
SHOW MORE
Focus heading

You can set the focus back to the title for accessibility purposes.

Focus on the heading
Project
Design System
Task: Improve accessibility for the page header
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useState } from 'react';



import Breadcrumbs from '@atlaskit/breadcrumbs/breadcrumbs';

import { BreadcrumbsItem } from '@atlaskit/breadcrumbs/breadcrumbs-item';

import Button from '@atlaskit/button/default/button';

import __noop from '@atlaskit/ds-lib/noop';

import PageHeader from '@atlaskit/page-header/page-header';

import { Box } from '@atlaskit/primitives/compiled/box';



const breadcrumbs = (

	<Breadcrumbs onExpand={__noop}>

		<BreadcrumbsItem text="Project" key="Project" />

		<BreadcrumbsItem text="Design System" key="Design System" />

	</Breadcrumbs>

);



const PageHeaderFocusHeadingExample = (): React.JSX.Element => {

	const [ref, setRef] = useState<HTMLElement>();



	const onClick = () => {

		if (ref) {

			ref.focus();

		}

	};



	const innerRef = (element: HTMLElement) => {

		setRef(element);

	};



	return (

		<Box>

			<Button onClick={onClick}>Focus on the heading</Button>

			<PageHeader breadcrumbs={breadcrumbs} innerRef={innerRef}>

				Task: Improve accessibility for the page header

			</PageHeader>

		</Box>

	);

};



export default PageHeaderFocusHeadingExample;
SHOW MORE
Contents
Default
Complex
Custom title component
Focus heading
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
