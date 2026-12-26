# Source

https://atlassian.design/components/progress-tracker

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
Progress tracker
A progress tracker displays the steps and progress through a journey.
Examples
Code
Usage
Changelog
Default

The default version of a progress tracker that shows all the steps and states in a journey.

Disabled step
Visited step
Current step
Unvisited step 1
Unvisited step 2
Unvisited step 3
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import ProgressTracker from '@atlaskit/progress-tracker/progress-tracker';

import type { Stages } from '@atlaskit/progress-tracker/types';



const items: Stages = [

	{

		id: 'disabled-1',

		label: 'Disabled step',

		percentageComplete: 100,

		status: 'disabled',

		href: '#',

	},

	{

		id: 'visited-1',

		label: 'Visited step',

		percentageComplete: 100,

		status: 'visited',

		href: '#',

	},

	{

		id: 'current-1',

		label: 'Current step',

		percentageComplete: 0,

		status: 'current',

		href: '#',

	},

	{

		id: 'unvisited-1',

		label: 'Unvisited step 1',

		percentageComplete: 0,

		status: 'unvisited',

		href: '#',

	},

	{

		id: 'unvisited-2',

		label: 'Unvisited step 2',

		percentageComplete: 0,

		status: 'unvisited',

		href: '#',

	},

	{

		id: 'unvisited-3',

		label: 'Unvisited step 3',

		percentageComplete: 0,

		status: 'unvisited',

		href: '#',

	},

];



export default (): React.JSX.Element => <ProgressTracker items={items} />;
SHOW MORE
Spacing

The margin spacing in between the steps of a progress tracker.

Comfortable

Progress tracker with comfortable spacing.

Move work items
Select destination
Map statuses
Data classification
Update fields
Confirm changes
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import ProgressTracker from '@atlaskit/progress-tracker/progress-tracker';

import type { Stages } from '@atlaskit/progress-tracker/types';



const items: Stages = [

	{

		id: 'move-work-items',

		label: 'Move work items',

		percentageComplete: 100,

		status: 'disabled',

		href: '#',

	},

	{

		id: 'select-destination',

		label: 'Select destination',

		percentageComplete: 100,

		status: 'visited',

		href: '#',

	},

	{

		id: 'map-statuses',

		label: 'Map statuses',

		percentageComplete: 0,

		status: 'current',

		href: '#',

	},

	{

		id: 'data-classification',

		label: 'Data classification',

		percentageComplete: 0,

		status: 'unvisited',

		href: '#',

	},

	{

		id: 'update-fields',

		label: 'Update fields',

		percentageComplete: 0,

		status: 'unvisited',

		href: '#',

	},

	{

		id: 'confirmation',

		label: 'Confirm changes',

		percentageComplete: 0,

		status: 'unvisited',

		href: '#',

	},

];



export default (): React.JSX.Element => <ProgressTracker items={items} spacing="comfortable" />;
SHOW MORE
Cosy (default)

Progress tracker with default cozy spacing.

Welcome
Create a space
Upload a photo
Your details
Invite users
Confirmation
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import { cssMap, jsx } from '@atlaskit/css';

import { Box } from '@atlaskit/primitives/compiled/box';

import ProgressTracker from '@atlaskit/progress-tracker/progress-tracker';

import type { Stages } from '@atlaskit/progress-tracker/types';



const styles = cssMap({

	container: {

		maxWidth: '400px',

		margin: 'auto',

	},

});



const items: Stages = [

	{

		id: 'welcome',

		label: 'Welcome',

		percentageComplete: 100,

		status: 'disabled',

		href: '#',

	},

	{

		id: 'create-space',

		label: 'Create a space',

		percentageComplete: 100,

		status: 'visited',

		href: '#',

	},

	{

		id: 'upload-photo',

		label: 'Upload a photo',

		percentageComplete: 0,

		status: 'current',

		href: '#',

	},

	{

		id: 'your-details',

		label: 'Your details',

		percentageComplete: 0,

		status: 'unvisited',

		href: '#',

	},

	{

		id: 'invite-users',

		label: 'Invite users',

		percentageComplete: 0,

		status: 'unvisited',

		href: '#',

	},

	{

		id: 'confirmation',

		label: 'Confirmation',

		percentageComplete: 0,

		status: 'unvisited',

		href: '#',

	},

];



const _default: () => JSX.Element = () => (

	<Box xcss={styles.container}>

		<ProgressTracker items={items} spacing="cozy" />

	</Box>

);

export default _default;
SHOW MORE
Compact

Progress tracker with compact spacing.

Welcome
Create account
Your details
Select a plan
Add payment method
Complete purchase
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import { cssMap, jsx } from '@atlaskit/css';

import { Box } from '@atlaskit/primitives/compiled/box';

import ProgressTracker from '@atlaskit/progress-tracker/progress-tracker';

import type { Stages } from '@atlaskit/progress-tracker/types';



const styles = cssMap({

	container: {

		maxWidth: '400px',

		margin: 'auto',

	},

});



const items: Stages = [

	{

		id: 'welcome',

		label: 'Welcome',

		percentageComplete: 100,

		status: 'disabled',

		href: '#',

	},

	{

		id: 'create-account',

		label: 'Create account',

		percentageComplete: 100,

		status: 'visited',

		href: '#',

	},

	{

		id: 'details',

		label: 'Your details',

		percentageComplete: 0,

		status: 'current',

		href: '#',

	},

	{

		id: 'select-plan',

		label: 'Select a plan',

		percentageComplete: 0,

		status: 'unvisited',

		href: '#',

	},

	{

		id: 'payment-methods',

		label: 'Add payment method',

		percentageComplete: 0,

		status: 'unvisited',

		href: '#',

	},

	{

		id: 'confirmation',

		label: 'Complete purchase',

		percentageComplete: 0,

		status: 'unvisited',

		href: '#',

	},

];



const _default: () => JSX.Element = () => (

	<Box xcss={styles.container}>

		<ProgressTracker items={items} spacing="compact" />

	</Box>

);

export default _default;
SHOW MORE
Completed

A progress tracker that shows all steps have been completed.

Get started
Create a team
Invite people
Set permissions
Email settings
Confirm changes
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import ProgressTracker from '@atlaskit/progress-tracker/progress-tracker';

import type { Stages } from '@atlaskit/progress-tracker/types';



const items: Stages = [

	{

		id: 'get-started',

		label: 'Get started',

		percentageComplete: 100,

		status: 'visited',

		href: '#',

	},

	{

		id: 'create-team',

		label: 'Create a team',

		percentageComplete: 100,

		status: 'visited',

		href: '#',

	},

	{

		id: 'invite-people',

		label: 'Invite people',

		percentageComplete: 100,

		status: 'visited',

		href: '#',

	},

	{

		id: 'permissions',

		label: 'Set permissions',

		percentageComplete: 100,

		status: 'visited',

		href: '#',

	},

	{

		id: 'email-settings',

		label: 'Email settings',

		percentageComplete: 100,

		status: 'visited',

		href: '#',

	},

	{

		id: 'confirmation',

		label: 'Confirm changes',

		percentageComplete: 0,

		status: 'current',

		href: '#',

	},

];



export default (): React.JSX.Element => <ProgressTracker items={items} />;
SHOW MORE
Contents
Default
Spacing
Comfortable
Cosy (default)
Compact
Completed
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
