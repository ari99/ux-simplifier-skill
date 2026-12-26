# Source

https://atlassian.design/components/inline-message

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
Inline message
An inline message lets users know when important information is available or when an action is required.
Examples
Code
Usage
Changelog
Default

By default, inline messages contain an icon. Adding a title is recommended. You can also include secondaryText depending on the use case.

Title
Secondary text
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import InlineMessage from '@atlaskit/inline-message/inline-message';



const InlineMessageDefaultExample = (): React.JSX.Element => {

	return (

		<InlineMessage title="Title" secondaryText="Secondary text">

			<p>Default type dialog</p>

		</InlineMessage>

	);

};



export default InlineMessageDefaultExample;
SHOW MORE
Title

This is the text to display first. It's bolded for emphasis.

This page may be out of date
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import InlineMessage from '@atlaskit/inline-message/inline-message';



const InlineMessageTitleExample = (): React.JSX.Element => {

	return (

		<InlineMessage title="This page may be out of date">

			<p>This page was last updated 65 days ago. See the version history for more details.</p>

		</InlineMessage>

	);

};



export default InlineMessageTitleExample;
SHOW MORE
Secondary text

Use secondary text if the title alone isn't enough to convey what the inline message is about. It appears after the title.

Software update
You've been upgraded to version 5.2
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import InlineMessage from '@atlaskit/inline-message/inline-message';



const InlineMessageSecondaryTextExample = (): React.JSX.Element => {

	return (

		<InlineMessage title="Software update" secondaryText="You've been upgraded to version 5.2">

			<p>

				We've updated you to the latest version, with added stability and new security features.

			</p>

		</InlineMessage>

	);

};



export default InlineMessageSecondaryTextExample;
SHOW MORE
Placement

By default, the popup opens at the bottom at the beginning of the text. Use placement to open the dialog from a different place in relation to the text.

Title
Secondary text
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import InlineMessage from '@atlaskit/inline-message/inline-message';



const InlineMessagePlacementExample = (): React.JSX.Element => {

	return (

		<InlineMessage placement="right" title="Title" secondaryText="Secondary text">

			<p>Dialog to the right</p>

		</InlineMessage>

	);

};



export default InlineMessagePlacementExample;
SHOW MORE
Appearance
Warning

Warning messages appear before we ask people to take action. This is usually in anticipation of a significant change. Warnings should also be used for authentication issues.

Your bill may increase
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import InlineMessage from '@atlaskit/inline-message/inline-message';



const InlineMessageWarningExample = (): React.JSX.Element => {

	return (

		<InlineMessage appearance="warning" secondaryText="Your bill may increase">

			<p>

				<strong>Adding new users</strong>

			</p>

			<p>

				You are adding 5 new users to your selected app, if they don’t already have access to this

				app your bill may increase.

			</p>

		</InlineMessage>

	);

};



export default InlineMessageWarningExample;
SHOW MORE
Error

Error messages let people know that something has gone wrong after they've tried to do something. You can also use them to advise people of connectivity issues.

Username taken
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import InlineMessage from '@atlaskit/inline-message/inline-message';



const InlineMessageErrorExample = (): React.JSX.Element => {

	return (

		<InlineMessage

			appearance="error"

			iconLabel="Error! This name is already in use. Try another."

			secondaryText="Username taken"

		>

			<p>This name is already in use. Try another.</p>

		</InlineMessage>

	);

};



export default InlineMessageErrorExample;
SHOW MORE
Confirmation

Confirmation messages let people know that they have completed an action.

Files have been added
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import InlineMessage from '@atlaskit/inline-message/inline-message';

import Link from '@atlaskit/link/link';



const InlineMessageConfirmation = (): React.JSX.Element => {

	return (

		<InlineMessage appearance="confirmation" secondaryText="Files have been added">

			<p>You have successfully uploaded 3 files.</p>

			<p>

				<Link href="atlassian.design">View files</Link>

			</p>

		</InlineMessage>

	);

};



export default InlineMessageConfirmation;
SHOW MORE
Info

Info messages give people additional information without requiring an action.

Access your account
Log in to see your information
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import InlineMessage from '@atlaskit/inline-message/inline-message';

import Link from '@atlaskit/link/link';

import { Stack } from '@atlaskit/primitives/compiled/stack';

import { Text } from '@atlaskit/primitives/compiled/text';



const InlineMessageInfoExample = (): React.JSX.Element => {

	return (

		<InlineMessage

			appearance="info"

			title="Access your account"

			secondaryText="Log in to see your information"

		>

			<Stack space="space.100">

				<Text>Editing description require admin permissions.</Text>

				<Text as="span">

					<Link href="http://www.atlassian.com">Learn more about admin permissions</Link>

				</Text>

			</Stack>

		</InlineMessage>

	);

};



export default InlineMessageInfoExample;
SHOW MORE
Connectivity

Connectivity messages let people know that they will need to log in to get more information. Only use this when warning and error are not appropriate.

Access your account
Log in to see your information
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import InlineMessage from '@atlaskit/inline-message/inline-message';

import Link from '@atlaskit/link/link';

import { Text } from '@atlaskit/primitives/compiled/text';



const InlineMessageConnectivityExample = (): React.JSX.Element => {

	return (

		<InlineMessage

			appearance="connectivity"

			iconLabel="Log in to see more information"

			title="Access your account"

			secondaryText="Log in to see your information"

		>

			<Text as="span">

				<Link href="atlassian.design">Log in to access your account information</Link>

			</Text>

		</InlineMessage>

	);

};



export default InlineMessageConnectivityExample;
SHOW MORE
Contents
Default
Title
Secondary text
Placement
Appearance
Warning
Error
Confirmation
Info
Connectivity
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
