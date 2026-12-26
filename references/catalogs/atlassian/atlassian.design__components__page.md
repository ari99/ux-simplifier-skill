# Source

https://atlassian.design/components/page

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
Grid
Grid column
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
Page
A page layout organizes sections on a page using a grid and grid columns.
Caution

We are planning on deprecating Page component. We recommend using the Page layout component instead.

View page layout documentation
Examples
Code
Changelog
Basic

Page component wraps an entire app view and helps split the viewport into sections. Page children can be composed out of Grid column components nested inside the Grid.

Main heading

Lorem ipsum dolor sit amet and consectetur adipisicing elit. Blanditiis voluptatum perspiciatis doloribus dignissimos accusamus commodi, nobis ut, error iusto, quas vitae nesciunt consequatur possimus labore! Mollitia est quis minima asperiores.

Sidebar

Lorem ipsum dolor sit amet, consectetur adipisicing elit. Blanditiis voluptatum perspiciatis doloribus dignissimos accusamus commodi, nobis ut, error iusto, quas vitae nesciunt consequatur possimus labore! Mollitia est quis minima asperiores.

Content below which takes up remaining space

Lorem ipsum dolor sit amet, consectetur adipisicing elit. Blanditiis voluptatum perspiciatis doloribus dignissimos accusamus commodi, nobis ut, error iusto, quas vitae nesciunt consequatur possimus labore! Mollitia est quis minima asperiores.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Grid from '@atlaskit/page/grid';

import { GridColumn } from '@atlaskit/page/grid-column';

import Page from '@atlaskit/page/page';



import { Dummy } from '../common/dummy';



const PageBasicExample = (): React.JSX.Element => {

	return (

		<Page>

			<Grid testId="grid">

				<GridColumn medium={8}>

					<Dummy>

						<h1>Main heading</h1>

						<p>

							Lorem ipsum dolor sit amet and consectetur adipisicing elit. Blanditiis voluptatum

							perspiciatis doloribus dignissimos accusamus commodi, nobis ut, error iusto, quas

							vitae nesciunt consequatur possimus labore! Mollitia est quis minima asperiores.

						</p>

					</Dummy>

				</GridColumn>

				<GridColumn medium={4}>

					<Dummy>

						<h2>Sidebar</h2>

						<p>

							Lorem ipsum dolor sit amet, consectetur adipisicing elit. Blanditiis voluptatum

							perspiciatis doloribus dignissimos accusamus commodi, nobis ut, error iusto, quas

							vitae nesciunt consequatur possimus labore! Mollitia est quis minima asperiores.

						</p>

					</Dummy>

				</GridColumn>

				<GridColumn>

					<Dummy>

						<h2>Content below which takes up remaining space</h2>

						<p>

							Lorem ipsum dolor sit amet, consectetur adipisicing elit. Blanditiis voluptatum

							perspiciatis doloribus dignissimos accusamus commodi, nobis ut, error iusto, quas

							vitae nesciunt consequatur possimus labore! Mollitia est quis minima asperiores.

						</p>

					</Dummy>

				</GridColumn>

			</Grid>

		</Page>

	);

};

export default PageBasicExample;
SHOW MORE
Contents
Basic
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
