# Source

https://atlassian.design/components/badge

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
Badge
Badge is used to display numeric status data.
Examples
Code
Usage
Changelog
Appearance

Badge supports both the new semantic appearance names and legacy appearance names for backward compatibility. Each example below shows the new semantic appearance prop value (top) alongside the legacy prop value (bottom).

Neutral

Use neutral for general-purpose numeric information that doesn't require semantic meaning. This is the default appearance.

New: appearance="neutral" Legacy: appearance="default" (or omit the prop)

8
appearance="neutral"
8
appearance="default"
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Badge from '@atlaskit/badge/badge';

import { Stack } from '@atlaskit/primitives/compiled/stack';

import { Text } from '@atlaskit/primitives/compiled/text';



const BadgeNewNeutralExample = (): React.JSX.Element => {

	return (

		<Stack space="space.100">

			<Stack space="space.050" alignInline="center">

				<Badge appearance="neutral">{8}</Badge>

				<Text size="small" color="color.text.subtlest">

					appearance="neutral"

				</Text>

			</Stack>

			<Stack space="space.050" alignInline="center">

				<Badge appearance="default">{8}</Badge>

				<Text size="small" color="color.text.subtlest">

					appearance="default"

				</Text>

			</Stack>

		</Stack>

	);

};



export default BadgeNewNeutralExample;
SHOW MORE
Information

Use information to draw attention to new or updated information, or to highlight informative numeric data.

New: appearance="information" Legacy: appearance="primary"

12
appearance="information"
12
appearance="primary"
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Badge from '@atlaskit/badge/badge';

import { Stack } from '@atlaskit/primitives/compiled/stack';

import { Text } from '@atlaskit/primitives/compiled/text';



const BadgeNewInformationExample = (): React.JSX.Element => {

	return (

		<Stack space="space.100">

			<Stack space="space.050" alignInline="center">

				<Badge appearance="information">{12}</Badge>

				<Text size="small" color="color.text.subtlest">

					appearance="information"

				</Text>

			</Stack>

			<Stack space="space.050" alignInline="center">

				<Badge appearance="primary">{12}</Badge>

				<Text size="small" color="color.text.subtlest">

					appearance="primary"

				</Text>

			</Stack>

		</Stack>

	);

};



export default BadgeNewInformationExample;
SHOW MORE
Inverse

Use inverse when high contrast against a darker background color is needed.

New: appearance="inverse" Legacy: appearance="primaryInverted"

12
appearance="inverse"
12
appearance="primaryInverted"
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Badge from '@atlaskit/badge/badge';

import { Box } from '@atlaskit/primitives/compiled/box';

import { Stack } from '@atlaskit/primitives/compiled/stack';

import { Text } from '@atlaskit/primitives/compiled/text';



const BadgeNewInverseExample = (): React.JSX.Element => {

	return (

		<Box backgroundColor="color.background.brand.bold" padding="space.200">

			<Stack space="space.100">

				<Stack space="space.050" alignInline="center">

					<Badge appearance="inverse">{12}</Badge>

					<Text size="small" color="color.text.inverse">

						appearance="inverse"

					</Text>

				</Stack>

				<Stack space="space.050" alignInline="center">

					<Badge appearance="primaryInverted">{12}</Badge>

					<Text size="small" color="color.text.inverse">

						appearance="primaryInverted"

					</Text>

				</Stack>

			</Stack>

		</Box>

	);

};



export default BadgeNewInverseExample;
SHOW MORE
Success

Use success to show positive values or additions. For example, when characters are added to a line of code in Bitbucket, or when displaying growth metrics.

New: appearance="success" Legacy: appearance="added"

+100
appearance="success"
+100
appearance="added"
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Badge from '@atlaskit/badge/badge';

import { Stack } from '@atlaskit/primitives/compiled/stack';

import { Text } from '@atlaskit/primitives/compiled/text';



const BadgeNewSuccessExample = (): React.JSX.Element => {

	return (

		<Stack space="space.100">

			<Stack space="space.050" alignInline="center">

				<Badge appearance="success">+100</Badge>

				<Text size="small" color="color.text.subtlest">

					appearance="success"

				</Text>

			</Stack>

			<Stack space="space.050" alignInline="center">

				<Badge appearance="added">+100</Badge>

				<Text size="small" color="color.text.subtlest">

					appearance="added"

				</Text>

			</Stack>

		</Stack>

	);

};



export default BadgeNewSuccessExample;
SHOW MORE
Danger

Use danger to show negative values, removals, or critical information. For example, when characters are removed from a line of code in Bitbucket, or when displaying critical counts.

New: appearance="danger" Legacy: appearance="removed"

-50
appearance="danger"
-50
appearance="removed"
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Badge from '@atlaskit/badge/badge';

import { Stack } from '@atlaskit/primitives/compiled/stack';

import { Text } from '@atlaskit/primitives/compiled/text';



const BadgeNewDangerExample = (): React.JSX.Element => {

	return (

		<Stack space="space.100">

			<Stack space="space.050" alignInline="center">

				<Badge appearance="danger">-50</Badge>

				<Text size="small" color="color.text.subtlest">

					appearance="danger"

				</Text>

			</Stack>

			<Stack space="space.050" alignInline="center">

				<Badge appearance="removed">-50</Badge>

				<Text size="small" color="color.text.subtlest">

					appearance="removed"

				</Text>

			</Stack>

		</Stack>

	);

};



export default BadgeNewDangerExample;
SHOW MORE
Warning

Use warning to call attention to information that requires caution or awareness, such as pending actions or items requiring attention.

New: appearance="warning" (no direct legacy equivalent - would render as default with feature flag off)

5
appearance="warning"
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Badge from '@atlaskit/badge/badge';

import { Stack } from '@atlaskit/primitives/compiled/stack';

import { Text } from '@atlaskit/primitives/compiled/text';



const BadgeNewWarningExample = (): React.JSX.Element => {

	return (

		<Stack space="space.050" alignInline="center">

			<Badge appearance="warning">{5}</Badge>

			<Text size="small" color="color.text.subtlest">

				appearance="warning"

			</Text>

		</Stack>

	);

};



export default BadgeNewWarningExample;
SHOW MORE
Discovery

Use discovery to highlight new features, discoveries, or exploratory information.

New: appearance="discovery" (no direct legacy equivalent - would render as default with feature flag off)

3
appearance="discovery"
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Badge from '@atlaskit/badge/badge';

import { Stack } from '@atlaskit/primitives/compiled/stack';

import { Text } from '@atlaskit/primitives/compiled/text';



const BadgeNewDiscoveryExample = (): React.JSX.Element => {

	return (

		<Stack space="space.050" alignInline="center">

			<Badge appearance="discovery">{3}</Badge>

			<Text size="small" color="color.text.subtlest">

				appearance="discovery"

			</Text>

		</Stack>

	);

};



export default BadgeNewDiscoveryExample;
SHOW MORE
Bold appearances

Bold semantic appearances provide higher visual prominence and should be reserved for badges of high importance, such as notification counts. Five bold appearances are available: informationBold, successBold, dangerBold, warningBold, and discoveryBold.

8
informationBold
8
successBold
8
dangerBold
8
warningBold
8
discoveryBold
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Badge from '@atlaskit/badge/badge';

import { Inline } from '@atlaskit/primitives/compiled/inline';

import { Stack } from '@atlaskit/primitives/compiled/stack';

import { Text } from '@atlaskit/primitives/compiled/text';



const BadgeNewBoldExample = (): React.JSX.Element => {

	return (

		<Inline space="space.200" alignBlock="start">

			<Stack space="space.050" alignInline="center">

				<Badge appearance="informationBold">8</Badge>

				<Text size="small" color="color.text.subtlest">

					informationBold

				</Text>

			</Stack>

			<Stack space="space.050" alignInline="center">

				<Badge appearance="successBold">8</Badge>

				<Text size="small" color="color.text.subtlest">

					successBold

				</Text>

			</Stack>

			<Stack space="space.050" alignInline="center">

				<Badge appearance="dangerBold">8</Badge>

				<Text size="small" color="color.text.subtlest">

					dangerBold

				</Text>

			</Stack>

			<Stack space="space.050" alignInline="center">

				<Badge appearance="warningBold">8</Badge>

				<Text size="small" color="color.text.subtlest">

					warningBold

				</Text>

			</Stack>

			<Stack space="space.050" alignInline="center">

				<Badge appearance="discoveryBold">8</Badge>

				<Text size="small" color="color.text.subtlest">

					discoveryBold

				</Text>

			</Stack>

		</Inline>

	);

};



export default BadgeNewBoldExample;
SHOW MORE
Max value
Capped number values

Use the max prop to cap the value of a badge. When the value to display is greater than the max prop, a + will be appended. The default max value is 99.

99+
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Badge from '@atlaskit/badge/badge';



const BadgeNewMaxValueExample = (): React.JSX.Element => {

	return <Badge max={99}>{500}</Badge>;

};



export default BadgeNewMaxValueExample;
Unlimited values

Set the max prop to false to display the value as provided, without a plus symbol (+) appended.

5000
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Badge from '@atlaskit/badge/badge';



const BadgeNewMaxValueDisabledExample = (): React.JSX.Element => {

	return <Badge max={false}>{5000}</Badge>;

};



export default BadgeNewMaxValueDisabledExample;
Contents
Appearance
Neutral
Information
Inverse
Success
Danger
Warning
Discovery
Bold appearances
Max value
Capped number values
Unlimited values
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
