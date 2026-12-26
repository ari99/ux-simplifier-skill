# Source

https://atlassian.design/components/image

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
Image
An image that changes in light or dark themes.
Examples
Code
Usage
Changelog
Appearance
Default

The image component works exactly like a native img element. It recognizes and accepts all img props, including className. Treat className and css as escape hatches only; style the image's container where possible.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { cssMap } from '@atlaskit/css';

import Image from '@atlaskit/image';

import { Inline } from '@atlaskit/primitives/compiled/inline';



import ExampleImage from '../images/Celebration.png';



const styles = cssMap({

	container: {

		height: '100%',

	},

});



const ImageDefaultExample = (): React.JSX.Element => {

	return (

		<Inline alignBlock="center" alignInline="center" xcss={styles.container}>

			<Image src={ExampleImage} alt="Simple example" testId="image" />

		</Inline>

	);

};



export default ImageDefaultExample;
SHOW MORE
Dark mode

Use the image component to provide a dark mode image source with srcDark. When provided, srcDark will automatically display when in dark mode and src in all other cases. If a theme hasn't been explicitly selected in the app, the Image component will check for operating system preferences.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import { jsx } from '@compiled/react';



import { cssMap } from '@atlaskit/css';

import Image from '@atlaskit/image';

import { Inline } from '@atlaskit/primitives/compiled/inline';



import Dark from '../images/SpotDark.png';

import Light from '../images/SpotLight.png';



const styles = cssMap({

	container: {

		height: '100%',

	},

});



const ImageThemedExample = (): JSX.Element => {

	return (

		<Inline alignBlock="center" alignInline="center" xcss={styles.container}>

			<Image src={Light} srcDark={Dark} alt="Theming in action" testId="image" />

		</Inline>

	);

};



export default ImageThemedExample;
SHOW MORE
Contents
Appearance
Default
Dark mode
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
