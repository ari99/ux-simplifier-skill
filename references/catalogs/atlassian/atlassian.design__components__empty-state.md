# Source

https://atlassian.design/components/empty-state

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
Empty state
An empty state appears when there is no data to display and describes what the user can do next.
Examples
Code
Usage
Changelog
Default

The only required part of an empty state is the header.

You don't have access to this work item
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import EmptyState from '@atlaskit/empty-state/empty-state';



const EmptyStateDefaultExample = (): React.JSX.Element => {

	return <EmptyState header="You don't have access to this work item" />;

};



export default EmptyStateDefaultExample;
Custom heading level

The heading level rendered by default is heading level 4. To make sure that the empty state is accessible, headings must follow a logical order. If the empty state does not follow an h3 or h4 in the reading order, then you will need to modify the heading order to the next logical heading level.

Use the headingLevel prop to set the heading level of the header element.

You don't have access to this work item

Make sure the work item exists in this project. If it does, ask a project admin for permission to see the project's work items.

Request access
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Button from '@atlaskit/button/default/button';

import EmptyState from '@atlaskit/empty-state/empty-state';



import LockClosedImage from '../images/LockClosed.png';



const EmptyStateWithHeadingProps = (): React.JSX.Element => {

	return (

		<EmptyState

			header="You don't have access to this work item"

			description="Make sure the work item exists in this project. If it does, ask a project admin for permission to see the project's work items."

			headingLevel={2}

			primaryAction={<Button appearance="primary">Request access</Button>}

			imageUrl={LockClosedImage}

		/>

	);

};



export default EmptyStateWithHeadingProps;
SHOW MORE
Description

Descriptions should add useful and relevant additional information.

You don't have access to this work item

Make sure the work item exists in this project. If it does, ask a project admin for permission to see the project's work items.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import EmptyState from '@atlaskit/empty-state/empty-state';



const EmptyStateDescriptionExample = (): React.JSX.Element => {

	return (

		<EmptyState

			header="You don't have access to this work item"

			description="Make sure the work item exists in this project. If it does, ask a project admin for permission to see the project's work items."

		/>

	);

};



export default EmptyStateDescriptionExample;
SHOW MORE
Actions
Primary

Use a primary action button to recommend the best next step that people can take.

You don't have access to this work item

Make sure the work item exists in this project. If it does, ask a project admin for permission to see the project's work items.

Request access
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Button from '@atlaskit/button/default/button';

import EmptyState from '@atlaskit/empty-state/empty-state';



const EmptyStatePrimaryActionExample = (): React.JSX.Element => {

	return (

		<EmptyState

			header="You don't have access to this work item"

			description="Make sure the work item exists in this project. If it does, ask a project admin for permission to see the project's work items."

			primaryAction={<Button appearance="primary">Request access</Button>}

		/>

	);

};



export default EmptyStatePrimaryActionExample;
SHOW MORE
Secondary

Use a secondary action button to recommend an alternate step that people could take.

You don't have access to this work item

Make sure the work item exists in this project. If it does, ask a project admin for permission to see the project's work items.

View permissions
Request access
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Button from '@atlaskit/button/default/button';

import EmptyState from '@atlaskit/empty-state/empty-state';



const EmptyStateSecondaryActionExample = (): React.JSX.Element => {

	return (

		<EmptyState

			header="You don't have access to this work item"

			description="Make sure the work item exists in this project. If it does, ask a project admin for permission to see the project's work items."

			primaryAction={<Button appearance="primary">Request access</Button>}

			secondaryAction={<Button>View permissions</Button>}

		/>

	);

};



export default EmptyStateSecondaryActionExample;
SHOW MORE
Tertiary

Use tertiary action buttons to link to external resources or documentation to further explain how to resolve the empty state.

You don't have access to this work item

Make sure the work item exists in this project. If it does, ask a project admin for permission to see the project's work items.

View permissions
Request access
About permissions
, (opens new window)
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Button from '@atlaskit/button/default/button';

import LinkButton from '@atlaskit/button/link';

import EmptyState from '@atlaskit/empty-state/empty-state';



const EmptyStateTertiaryActionExample = (): React.JSX.Element => {

	return (

		<EmptyState

			header="You don't have access to this work item"

			description="Make sure the work item exists in this project. If it does, ask a project admin for permission to see the project's work items."

			primaryAction={<Button appearance="primary">Request access</Button>}

			secondaryAction={<Button>View permissions</Button>}

			tertiaryAction={

				<LinkButton appearance="subtle" href="http://www.atlassian.com" target="_blank">

					About permissions

				</LinkButton>

			}

		/>

	);

};



export default EmptyStateTertiaryActionExample;
SHOW MORE
Loading state

Use the isLoading prop to indicate a loading state. This will show a spinner next to the action buttons when true.

You don't have access to this work item

Make sure the work item exists in this project. If it does, ask a project admin for permission to see the project's work items.

View permissions
Request access
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Button from '@atlaskit/button/default/button';

import EmptyState from '@atlaskit/empty-state/empty-state';



const EmptyStateLoadingExample = (): React.JSX.Element => {

	return (

		<EmptyState

			header="You don't have access to this work item"

			description="Make sure the work item exists in this project. If it does, ask a project admin for permission to see the project's work items."

			primaryAction={<Button appearance="primary">Request access</Button>}

			secondaryAction={<Button>View permissions</Button>}

			isLoading={true}

		/>

	);

};



export default EmptyStateLoadingExample;
SHOW MORE
Illustrations
Image URL

You can display an image by supplying the imageUrl prop. This url will be passed directly into the src attribute of an img component.

You don't have access to this work item

Make sure the work item exists in this project. If it does, ask a project admin for permission to see the project's work items.

Request access
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Button from '@atlaskit/button/default/button';

import EmptyState from '@atlaskit/empty-state/empty-state';



import LockClosedImage from '../images/LockClosed.png';



const EmptyStateImageUrlExample = (): React.JSX.Element => {

	return (

		<EmptyState

			header="You don't have access to this work item"

			description="Make sure the work item exists in this project. If it does, ask a project admin for permission to see the project's work items."

			primaryAction={<Button appearance="primary">Request access</Button>}

			imageUrl={LockClosedImage}

		/>

	);

};



export default EmptyStateImageUrlExample;
SHOW MORE
Render image

An alternate approach to displaying an image is to use the renderImage prop. This render prop approach will only be used if there is no imageUrl prop supplied.

You don't have access to this work item

Make sure the work item exists in this project. If it does, ask a project admin for permission to see the project's work items.

Request access
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Button from '@atlaskit/button/default/button';

import EmptyState from '@atlaskit/empty-state/empty-state';



import ExampleImageComponent from './example-image-component';



const EmptyStateRenderImageExample = (): React.JSX.Element => {

	return (

		<EmptyState

			header="You don't have access to this work item"

			description="Make sure the work item exists in this project. If it does, ask a project admin for permission to see the project's work items."

			primaryAction={<Button appearance="primary">Request access</Button>}

			renderImage={() => <ExampleImageComponent />}

		/>

	);

};



export default EmptyStateRenderImageExample;
SHOW MORE
Image dimensions

Setting the imageWidth and imageHeight props can be useful to prevent your layout from reflowing when images load in.

If you have used the imageUrl approach, the imageWidth and imageHeight props set the width and height attributes on the underlying img element. If you have used the renderImage prop, they will be passed in as props to the render function.

If you are resizing a spot illustration to try and squeeze it into a layout, it's a good time to ask whether you should include the image at all.

You don't have access to this work item

Make sure the work item exists in this project. If it does, ask a project admin for permission to see the project's work items.

Request access
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Button from '@atlaskit/button/default/button';

import EmptyState from '@atlaskit/empty-state/empty-state';



import LockClosedImage from '../images/LockClosed.png';



const EmptyStateImageDimensionsExample = (): React.JSX.Element => {

	return (

		<EmptyState

			header="You don't have access to this work item"

			description="Make sure the work item exists in this project. If it does, ask a project admin for permission to see the project's work items."

			primaryAction={<Button appearance="primary">Request access</Button>}

			imageUrl={LockClosedImage}

			imageWidth={100}

		/>

	);

};



export default EmptyStateImageDimensionsExample;
SHOW MORE
Maximum image dimensions

Applying maxImageHeight and maxImageWidth works in the same way.

You don't have access to this work item

Make sure the work item exists in this project. If it does, ask a project admin for permission to see the project's work items.

Request access
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Button from '@atlaskit/button/default/button';

import EmptyState from '@atlaskit/empty-state/empty-state';



import LockClosedImage from '../images/LockClosed.png';



const EmptyStateImageMaxDimensionsExample = (): React.JSX.Element => {

	return (

		<EmptyState

			header="You don't have access to this work item"

			description="Make sure the work item exists in this project. If it does, ask a project admin for permission to see the project's work items."

			primaryAction={<Button appearance="primary">Request access</Button>}

			imageUrl={LockClosedImage}

			maxImageHeight={160}

			maxImageWidth={160}

		/>

	);

};



export default EmptyStateImageMaxDimensionsExample;
SHOW MORE
Width

The horizontal space that an empty state takes up can be controlled with the width prop. It can be set to either narrow or wide.

Narrow
You don't have access to this work item

Make sure the work item exists in this project. If it does, ask a project admin for permission to see the project's work items.

Request access
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Button from '@atlaskit/button/default/button';

import EmptyState from '@atlaskit/empty-state/empty-state';



import LockClosedImage from '../images/LockClosed.png';



const EmptyStateNarrow = (): React.JSX.Element => {

	return (

		<EmptyState

			header="You don't have access to this work item"

			description="Make sure the work item exists in this project. If it does, ask a project admin for permission to see the project's work items."

			primaryAction={<Button appearance="primary">Request access</Button>}

			imageUrl={LockClosedImage}

			width="narrow"

		/>

	);

};



export default EmptyStateNarrow;
SHOW MORE
Wide
You don't have access to this work item

Make sure the work item exists in this project. If it does, ask a project admin for permission to see the project's work items.

Request access
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Button from '@atlaskit/button/default/button';

import EmptyState from '@atlaskit/empty-state/empty-state';



import LockClosedImage from '../images/LockClosed.png';



const EmptyStateWide = (): React.JSX.Element => {

	return (

		<EmptyState

			header="You don't have access to this work item"

			description="Make sure the work item exists in this project. If it does, ask a project admin for permission to see the project's work items."

			primaryAction={<Button appearance="primary">Request access</Button>}

			imageUrl={LockClosedImage}

			width="wide"

		/>

	);

};



export default EmptyStateWide;
SHOW MORE
Contents
Default
Custom heading level
Description
Actions
Primary
Secondary
Tertiary
Loading state
Illustrations
Image URL
Render image
Image dimensions
Maximum image dimensions
Width
Narrow
Wide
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
