# Source

https://atlassian.design/components/visually-hidden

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
Visually hidden
A utility that hides content from the screen while retaining readability by screen readers for accessibility.
Examples
Code
Usage
Changelog
Default

The content will be hidden from the screen.

Show hidden content
There is text hidden between these brackets: [
Can't see me!
]
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { Fragment } from 'react';



import VisuallyHidden from '@atlaskit/visually-hidden/visually-hidden';



import ToggleVisuallyHidden from './utils/toggle-visually-hidden';



const VisuallyHiddenDefaultExample = (): React.JSX.Element => {

	const hiddenContent = "Can't see me!";



	return (

		<ToggleVisuallyHidden id="default-example">

			{(isVisible) => (

				<Fragment>

					There is text hidden between these brackets: [

					{isVisible ? hiddenContent : <VisuallyHidden>{hiddenContent}</VisuallyHidden>}]

				</Fragment>

			)}

		</ToggleVisuallyHidden>

	);

};



export default VisuallyHiddenDefaultExample;
SHOW MORE
Similiar controls

Multiple controls with the same label such as "Read more" make it difficult for a screen reader to differentiate them. Using Visually Hidden, more descriptive labels can be added without interfering with the design for screen users.

Show hidden content
Read more
about horses
Read more
about dogs
Read more
about cats
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import ButtonGroup from '@atlaskit/button/button-group';

import Button from '@atlaskit/button/default/button';

import VisuallyHidden from '@atlaskit/visually-hidden/visually-hidden';



import ToggleVisuallyHidden from './utils/toggle-visually-hidden';



const VisuallyHiddenButtonsExample = (): React.JSX.Element => {

	return (

		<ToggleVisuallyHidden id="buttons-example">

			{(isVisible) => (

				<ButtonGroup label="Buttons with hidden content">

					<Button>

						Read more

						{isVisible ? ' about horses' : <VisuallyHidden> about horses</VisuallyHidden>}

					</Button>

					<Button>

						Read more

						{isVisible ? ' about dogs' : <VisuallyHidden> about dogs</VisuallyHidden>}

					</Button>

					<Button>

						Read more

						{isVisible ? ' about cats' : <VisuallyHidden> about cats</VisuallyHidden>}

					</Button>

				</ButtonGroup>

			)}

		</ToggleVisuallyHidden>

	);

};



export default VisuallyHiddenButtonsExample;
SHOW MORE
Contents
Default
Similiar controls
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
