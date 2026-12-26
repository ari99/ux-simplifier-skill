# Source

https://atlassian.design/components/progress-bar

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
Success progress bar
Transparent progress bar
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
Progress bar
A progress bar communicates the status of a system process.
Examples
Code
Usage
Changelog
Appearance
Default

The default appearance of a progress bar.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import ProgressBar from '@atlaskit/progress-bar/progress-bar';



const ProgressBarDefaultExample = (): React.JSX.Element => {

	return <ProgressBar ariaLabel="Done: 3 of 10 work items" value={0.3} />;

};



export default ProgressBarDefaultExample;
Inverse

Use the inverse appearance on bold backgrounds to maintain suitable contrast.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import ProgressBar from '@atlaskit/progress-bar/progress-bar';



const ProgressBarInverseExample = (): React.JSX.Element => {

	return <ProgressBar appearance="inverse" ariaLabel="Done: 6 of 10 work items" value={0.6} />;

};



export default ProgressBarInverseExample;
Success

The success appearance lets people know that the process is complete.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import ProgressBar from '@atlaskit/progress-bar/progress-bar';



const ProgressBarSuccessExample = (): React.JSX.Element => {

	return <ProgressBar appearance="success" ariaLabel="Done: 10 of 10 work items" value={1} />;

};



export default ProgressBarSuccessExample;
Indeterminate

Indeterminate progress bars display movement along the container until the process is finished. Use this when the percentage amount of the progress bar is unknown.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import ProgressBar from '@atlaskit/progress-bar/progress-bar';



const ProgressBarIndeterminateExample = (): React.JSX.Element => {

	return <ProgressBar ariaLabel="Loading work items" isIndeterminate />;

};



export default ProgressBarIndeterminateExample;
Contents
Appearance
Default
Inverse
Success
Indeterminate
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
