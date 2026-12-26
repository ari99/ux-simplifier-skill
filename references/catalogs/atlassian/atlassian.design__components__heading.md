# Source

https://atlassian.design/components/heading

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
Heading
A heading is a typography component used to display text in different sizes and formats.
Examples
Code
Usage
Migration to size prop
Changelog
Basic

Use a Heading component for all page titles and subheadings to introduce content. Headings are sized to contrast with content, increase visual hierarchy, and help readers easily understand the structure of content.

Heading XXLarge
Heading XLarge
Heading Large
Heading Medium
Heading Small
Heading XSmall
Heading XXSmall
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Heading from '@atlaskit/heading/heading';

import { Stack } from '@atlaskit/primitives/compiled/stack';



export default (): React.JSX.Element => {

	return (

		<Stack testId="headings" space="space.100">

			<Heading size="xxlarge">Heading XXLarge</Heading>

			<Heading size="xlarge">Heading XLarge</Heading>

			<Heading size="large">Heading Large</Heading>

			<Heading size="medium">Heading Medium</Heading>

			<Heading size="small">Heading Small</Heading>

			<Heading size="xsmall">Heading XSmall</Heading>

			<Heading size="xxsmall">Heading XXSmall</Heading>

		</Stack>

	);

};
SHOW MORE
Mapping to HTML heading elements

The size provided automatically maps to specific HTML heading elements. xxlarge and xlarge both render a <h1>, large renders a <h2>, medium renders a <h3>, and so on.

This mapping can be overridden using the as prop, or automatically incremented using the HeadingContextProvider.

Medium heading that will render as a h1
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Heading from '@atlaskit/heading/heading';

import { Stack } from '@atlaskit/primitives/compiled/stack';



export default (): React.JSX.Element => {

	return (

		<Stack testId="headings" space="space.100">

			<Heading size="medium" as="h1">

				Medium heading that will render as a h1

			</Heading>

		</Stack>

	);

};
SHOW MORE
Color

Heading uses the color.text token which automatically switches colors to be legible across both light and dark modes.

Heading will automatically apply the correct inverse color token if placed within a box component with a bold background color.

Heading color is default.
Heading color is automatically inverted.
Heading color is automatically inverted.
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Heading from '@atlaskit/heading/heading';

import { Box } from '@atlaskit/primitives/compiled/box';

import { Stack } from '@atlaskit/primitives/compiled/stack';



export default (): React.JSX.Element => {

	return (

		<Stack space="space.100">

			<Box backgroundColor="elevation.surface" padding="space.200">

				<Heading size="large">Heading color is default.</Heading>

			</Box>

			<Box backgroundColor="color.background.brand.boldest" padding="space.200">

				<Heading size="large">Heading color is automatically inverted.</Heading>

			</Box>

			<Box backgroundColor="color.background.warning.bold" padding="space.200">

				<Heading size="large">Heading color is automatically inverted.</Heading>

			</Box>

		</Stack>

	);

};
SHOW MORE

To invert the heading color manually when not using a box component, use the color prop to apply either color.text.inverse or color.text.warning.inverse depending on the surface. Beyond this, heading color cannot be customised.

Heading color can be manually inverted.
Heading color can be manually inverted.
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import { css, jsx } from '@atlaskit/css';

import Heading from '@atlaskit/heading/heading';

import { Stack } from '@atlaskit/primitives/compiled/stack';

import { token } from '@atlaskit/tokens';



const containerStylesBrandBoldest = css({

	backgroundColor: token('color.background.brand.boldest'),

	paddingBlockEnd: token('space.200'),

	paddingBlockStart: token('space.200'),

	paddingInlineEnd: token('space.200'),

	paddingInlineStart: token('space.200'),

});



const containerStylesWarningBold = css({

	backgroundColor: token('color.background.warning.bold'),

	paddingBlockEnd: token('space.200'),

	paddingBlockStart: token('space.200'),

	paddingInlineEnd: token('space.200'),

	paddingInlineStart: token('space.200'),

});



const _default: () => JSX.Element = () => {

	return (

		<Stack space="space.100">

			{/* Purposefully not using a Box in order to show manually setting Heading color */}

			<div css={containerStylesBrandBoldest}>

				<Heading size="large" color="color.text.inverse">

					Heading color can be manually inverted.

				</Heading>

			</div>

			<div css={containerStylesWarningBold}>

				<Heading size="large" color="color.text.warning.inverse">

					Heading color can be manually inverted.

				</Heading>

			</div>

		</Stack>

	);

};

export default _default;
SHOW MORE
Arrangement with other text styles

Heading does not apply any vertical margin or spacing. To control space between headings and other content, use a stack component.

Update profile image
Add a profile image to personalize your account and help others recognize you. Would you like to upload a new profile picture now?
Skip for now
Upload
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Button from '@atlaskit/button/default/button';

import { cssMap } from '@atlaskit/css';

import Heading from '@atlaskit/heading/heading';

import { Box } from '@atlaskit/primitives/compiled/box';

import { Inline } from '@atlaskit/primitives/compiled/inline';

import { Stack } from '@atlaskit/primitives/compiled/stack';

import { Text } from '@atlaskit/primitives/compiled/text';

import { token } from '@atlaskit/tokens';



const styles = cssMap({

	card: {

		borderRadius: token('radius.small'),

		boxShadow: token('elevation.shadow.overlay'),

		width: '400px',

	},

});



export default (): React.JSX.Element => {

	return (

		<Box backgroundColor="elevation.surface.overlay" padding="space.300" xcss={styles.card}>

			<Stack space="space.200">

				<Heading size="medium">Update profile image</Heading>

				<Text>

					Add a profile image to personalize your account and help others recognize you. Would you

					like to upload a new profile picture now?

				</Text>

				<Inline space="space.100" alignInline="end">

					<Button appearance="subtle">Skip for now</Button>

					<Button appearance="primary">Upload</Button>

				</Inline>

			</Stack>

		</Box>

	);

};
SHOW MORE
Heading provider

The HeadingContextProvider allows you to configure the default HTML heading level for all headings. By nesting a HeadingContextProvider, you can override the default HTML heading level for a subtree. This is useful when you want to use a different HTML heading level for a section of your page but don't have control over where in the heading hierarchy that section will be placed.

Heading xxlarge as h2
Heading medium as h3

This section's heading is rendered as a h3, despite being medium.

Heading medium as h4

This section's heading is rendered as a h4, despite being medium.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Heading from '@atlaskit/heading/heading';

import HeadingContextProvider from '@atlaskit/heading/heading-context/default';

import { Box } from '@atlaskit/primitives/compiled/box';

import { Stack } from '@atlaskit/primitives/compiled/stack';

import { Text } from '@atlaskit/primitives/compiled/text';



const Section = ({ size, willRenderAs, children }: any) => (

	<HeadingContextProvider>

		<Stack space="space.100">

			<Heading size={size}>

				Heading {size} as {willRenderAs}

			</Heading>

			<Text as="p">

				This section's heading is rendered as a {willRenderAs}, despite being {size}.

			</Text>

			{children}

		</Stack>

	</HeadingContextProvider>

);



export default (): React.JSX.Element => {

	return (

		<HeadingContextProvider value={2}>

			{/* eslint-disable-next-line @atlaskit/ui-styling-standard/enforce-style-prop -- Ignored via go/DSP-18766 */}

			<Box style={{ maxWidth: 850, margin: 'auto' }}>

				<Stack testId="headings" space="space.100">

					<Heading size="xxlarge">Heading xxlarge as h2</Heading>

					<Section size="medium" willRenderAs="h3">

						<Section size="medium" willRenderAs="h4" />

					</Section>

				</Stack>

			</Box>

		</HeadingContextProvider>

	);

};
SHOW MORE
Contents
Basic
Mapping to HTML heading elements
Color
Arrangement with other text styles
Heading provider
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
