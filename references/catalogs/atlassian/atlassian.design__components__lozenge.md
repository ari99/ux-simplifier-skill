# Source

https://atlassian.design/components/lozenge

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
Lozenge dropdown trigger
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
Lozenge
A lozenge is a prominent, compact label used to communicate a meaningful attribute that affects how people understand, prioritize or act on an object.
Examples
Code
Usage
Changelog
Appearance
Semantic colors

Lozenges use semantic colors to indicate meanings that people can learn and recognize across apps.

Neutral

Use neutral lozenges for general status without specific semantic meaning. For example: "default", "standard", "inactive", or "draft".

Draft
Inactive
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Lozenge from '@atlaskit/lozenge/new/lozenge';

import { Inline } from '@atlaskit/primitives/compiled/inline';



export default (): React.JSX.Element => (

	<Inline space="space.100">

		<Lozenge appearance="neutral">Draft</Lozenge>

		<Lozenge appearance="neutral">Inactive</Lozenge>

	</Inline>

);
SHOW MORE
Success

Use success lozenges to represent a constructive or positive status. For example: "available", "completed", "approved", "resolved", or "added".

Completed
On track
Approved
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Lozenge from '@atlaskit/lozenge/new/lozenge';

import { Inline } from '@atlaskit/primitives/compiled/inline';



export default (): React.JSX.Element => (

	<Inline space="space.100">

		<Lozenge appearance="success">Completed</Lozenge>

		<Lozenge appearance="success">On track</Lozenge>

		<Lozenge appearance="success">Approved</Lozenge>

	</Inline>

);
SHOW MORE
Warning

Use warning lozenges to represent a cautionary status that requires attention. For example: "pending", "needs review", "at risk", or "approaching deadline".

At risk
Needs review
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Lozenge from '@atlaskit/lozenge/new/lozenge';

import { Inline } from '@atlaskit/primitives/compiled/inline';



export default (): React.JSX.Element => (

	<Inline space="space.100">

		<Lozenge appearance="warning">At risk</Lozenge>

		<Lozenge appearance="warning">Needs review</Lozenge>

	</Inline>

);
SHOW MORE
Danger

Use danger lozenges to represent a critical or problematic status. For example: "error", "declined", "failed", "blocked", or "urgent".

Blocked
Failed
Overdue
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Lozenge from '@atlaskit/lozenge/new/lozenge';

import { Inline } from '@atlaskit/primitives/compiled/inline';



export default (): React.JSX.Element => (

	<Inline space="space.100">

		<Lozenge appearance="danger">Blocked</Lozenge>

		<Lozenge appearance="danger">Failed</Lozenge>

		<Lozenge appearance="danger">Overdue</Lozenge>

	</Inline>

);
SHOW MORE
Information

Use information lozenges to represent informational or in-progress status. For example: "in progress", "modified", "reviewing", or "open".

In progress
Modified
Reviewing
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Lozenge from '@atlaskit/lozenge/new/lozenge';

import { Inline } from '@atlaskit/primitives/compiled/inline';



export default (): React.JSX.Element => (

	<Inline space="space.100">

		<Lozenge appearance="information">In progress</Lozenge>

		<Lozenge appearance="information">Modified</Lozenge>

		<Lozenge appearance="information">Reviewing</Lozenge>

	</Inline>

);
SHOW MORE
Discovery

Use discovery lozenges to represent new features, updates, or promotional labels. For example: "new", "beta", "premium", or "preview".

New
Beta
Premium
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Lozenge from '@atlaskit/lozenge/new/lozenge';

import { Inline } from '@atlaskit/primitives/compiled/inline';



export default (): React.JSX.Element => (

	<Inline space="space.100">

		<Lozenge appearance="discovery">New</Lozenge>

		<Lozenge appearance="discovery">Beta</Lozenge>

		<Lozenge appearance="discovery">Premium</Lozenge>

	</Inline>

);
SHOW MORE
Accent colors

In addition to semantic colors, lozenges support accent colors. In most cases, accent colors are used for user-generated content, where customers can choose a color and the text label.

Red
Orange
Yellow
Lime
Green
Teal
Blue
Purple
Magenta
Gray
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Lozenge from '@atlaskit/lozenge/new/lozenge';

import { Inline } from '@atlaskit/primitives/compiled/inline';



export default (): React.JSX.Element => (

	<Inline space="space.100">

		<Lozenge appearance="accent-red">Red</Lozenge>

		<Lozenge appearance="accent-orange">Orange</Lozenge>

		<Lozenge appearance="accent-yellow">Yellow</Lozenge>

		<Lozenge appearance="accent-lime">Lime</Lozenge>

		<Lozenge appearance="accent-green">Green</Lozenge>

		<Lozenge appearance="accent-teal">Teal</Lozenge>

		<Lozenge appearance="accent-blue">Blue</Lozenge>

		<Lozenge appearance="accent-purple">Purple</Lozenge>

		<Lozenge appearance="accent-magenta">Magenta</Lozenge>

		<Lozenge appearance="accent-gray">Gray</Lozenge>

	</Inline>

);
SHOW MORE
With icon

Lozenges can include an icon before the text to provide additional visual context. Use the iconBefore prop with an icon component.

With icon
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import ImageIcon from '@atlaskit/icon/core/image';

import Lozenge from '@atlaskit/lozenge/new/lozenge';



export default (): React.JSX.Element => (

	<Lozenge appearance="success" iconBefore={ImageIcon}>

		With icon

	</Lozenge>

);
SHOW MORE
Trailing metric

Use trailingMetric to display a numeric metric as a badge inside the lozenge.

Completed
0.8

Off track
0.3

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import ArrowDownRightIcon from '@atlaskit/icon/core/arrow-down-right';

import Lozenge from '@atlaskit/lozenge/new/lozenge';

import { Stack } from '@atlaskit/primitives/compiled/stack';



export default (): React.JSX.Element => (

	<Stack space="space.100">

		<p>

			<Lozenge appearance="success" trailingMetric="0.8">

				Completed

			</Lozenge>

		</p>

		<p>

			<Lozenge

				appearance="danger"

				spacing="spacious"

				trailingMetric="0.3"

				iconBefore={ArrowDownRightIcon}

			>

				Off track

			</Lozenge>

		</p>

	</Stack>

);
SHOW MORE
Spacing

Use spacing="spacious" to increase padding and lozenge height (32px).

Default

Spacious

Spacious with icon

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import ImageIcon from '@atlaskit/icon/core/image';

import Lozenge from '@atlaskit/lozenge/new/lozenge';

import { Stack } from '@atlaskit/primitives/compiled/stack';



export default (): React.JSX.Element => (

	<Stack>

		<p>

			<Lozenge appearance="information">Default</Lozenge>

		</p>

		<p>

			<Lozenge appearance="information" spacing="spacious">

				Spacious

			</Lozenge>

		</p>

		<p>

			<Lozenge appearance="information" spacing="spacious" iconBefore={ImageIcon}>

				Spacious with icon

			</Lozenge>

		</p>

	</Stack>

);
SHOW MORE
Max width

When the text in the lozenge exceeds the maximum width, it will be truncated with an ellipsis. By default, the maximum width of a lozenge is 200px. You can use the maxWidth prop to customize the width of the lozenge.

Avoid truncation wherever possible by using shorter text in lozenges. The truncated text is not focusable or accessible.

default max width with long text which truncates

custom max width with long text which truncates

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Lozenge from '@atlaskit/lozenge/new/lozenge';

import { Stack } from '@atlaskit/primitives/compiled/stack';



export default (): React.JSX.Element => (

	<Stack>

		<p>

			<Lozenge appearance="success">default max width with long text which truncates</Lozenge>

		</p>

		<p>

			<Lozenge appearance="success" maxWidth={100}>

				custom max width with long text which truncates

			</Lozenge>

		</p>

	</Stack>

);
SHOW MORE
Contents
Appearance
Semantic colors
Accent colors
With icon
Trailing metric
Spacing
Max width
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
