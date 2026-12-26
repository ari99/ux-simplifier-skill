# Source

https://atlassian.design/components/banner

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
Banner
A banner displays a prominent message at the top of the screen.
Examples
Code
Usage
Changelog
Appearance
Warning

The default form of a banner. Use warning banners when you want the user to take a specific action or to warn them that something is about to go wrong.

Payment details needed. To stay on your current plan, add payment details by June 30, 2020. Add payment details
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Banner from '@atlaskit/banner/banner';

import WarningIcon from '@atlaskit/icon/core/status-warning';

import Link from '@atlaskit/link/link';



const BannerWarningExample = (): React.JSX.Element => {

	return (

		<Banner appearance="warning" icon={<WarningIcon label="Warning" />}>

			Payment details needed. To stay on your current plan, add payment details by June 30, 2020.{' '}

			<Link href="/components/banner/examples">Add payment details</Link>

		</Banner>

	);

};



export default BannerWarningExample;
SHOW MORE
Error

Use error banners to inform users something critical has happened and requires immediate attention.

Bitbucket is experiencing an incident. Check our status page for more details. Status page
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Banner from '@atlaskit/banner/banner';

import ErrorIcon from '@atlaskit/icon/core/status-error';

import Link from '@atlaskit/link/link';



const BannerErrorExample = (): React.JSX.Element => {

	return (

		<Banner appearance="error" icon={<ErrorIcon label="Error" />}>

			Bitbucket is experiencing an incident. Check our status page for more details.{' '}

			<Link href="http://www.bitbucket.com">Status page</Link>

		</Banner>

	);

};



export default BannerErrorExample;
SHOW MORE
Announcement

Announcement banners are used by admins who want to make a general announcement about the app. These banners do not contain an icon.

We’re making changes to our server and Data Center apps, including the end of sale for new server licenses on February 2, 2021 and the end of support for server on February 2, 2024. Upcoming app changes
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Banner from '@atlaskit/banner/banner';

import Link from '@atlaskit/link/link';



const BannerAnnouncementExample = (): React.JSX.Element => {

	return (

		<Banner appearance="announcement">

			We’re making changes to our server and Data Center apps, including the end of sale for new

			server licenses on February 2, 2021 and the end of support for server on February 2, 2024.{' '}

			<Link href="/components/banner/examples">Upcoming app changes</Link>

		</Banner>

	);

};



export default BannerAnnouncementExample;
SHOW MORE
Truncation

Banner width can change based on the size of the browser. Lengthy text will be truncated with an ellipses.

For longer content that wraps, compose your banner with design token primitives instead.

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum lobortis, odio egestas pulvinar sodales, neque justo tempor tellus, eget venenatis arcu ante non purus. Pellentesque tellus eros, rutrum vel enim non, tempor faucibus felis. Nullam pharetra erat sed magna porttitor, eget tincidunt odio finibus
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Banner from '@atlaskit/banner/banner';

import { cssMap } from '@atlaskit/css';

import WarningIcon from '@atlaskit/icon/core/status-warning';

import { Box } from '@atlaskit/primitives/compiled/box';



const containerStyles = cssMap({

	root: {

		maxWidth: '400px',

		margin: 'auto',

	},

});



const message =

	'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum lobortis, odio egestas pulvinar sodales, neque justo tempor tellus, eget venenatis arcu ante non purus. Pellentesque tellus eros, rutrum vel enim non, tempor faucibus felis. Nullam pharetra erat sed magna porttitor, eget tincidunt odio finibus';



const BannerOverflowExample = (): React.JSX.Element => {

	return (

		<Box xcss={containerStyles.root}>

			<Banner icon={<WarningIcon label="Warning" />}>{message}</Banner>

		</Box>

	);

};



export default BannerOverflowExample;
SHOW MORE
Contents
Appearance
Warning
Error
Announcement
Truncation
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
