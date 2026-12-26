# Source

https://atlassian.design/components/date-label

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
Date label dropdown trigger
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
Date label
Date label is a non-interactive label that displays a date and optionally, visually communicates its status.
Examples
Code
Usage
Changelog
Appearance

Date labels use three appearances to communicate the status of a date at a glance.

Neutral

Use neutral for standard dates with no urgency. For example, a future date that is well within the deadline.

29 Jul 2026
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import DateLabel from '@atlaskit/date-label/date-label';



export default function DateLabelNeutral(): React.JSX.Element {

	return <DateLabel label="29 Jul 2026" appearance="neutral" dateTime="2026-07-29" />;

}
Warning

Use warning for dates that are approaching and require attention. For example, a due date that is coming up soon.

29 Jul 2026
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import DateLabel from '@atlaskit/date-label/date-label';



export default function DateLabelWarning(): React.JSX.Element {

	return <DateLabel label="29 Jul 2026" dateTime="2026-07-29" appearance="warning" />;

}
Danger

Use danger for dates that are overdue or past the deadline.

29 Jul 2026
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import DateLabel from '@atlaskit/date-label/date-label';



export default function DateLabelDanger(): React.JSX.Element {

	return <DateLabel label="29 Jul 2026" dateTime="2026-07-29" appearance="danger" />;

}
Icon

By default, each appearance shows a contextual icon before the label:

neutral → calendar icon
warning → clock icon
danger → warning icon

Set hasIconBefore={false} to hide the icon.

29 Jul 2026
29 Jul 2026
29 Jul 2026
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import { cssMap, jsx } from '@atlaskit/css';

import DateLabel from '@atlaskit/date-label/date-label';

import { token } from '@atlaskit/tokens';



const styles = cssMap({

	wrapper: {

		display: 'flex',

		gap: token('space.100'),

		flexWrap: 'wrap',

	},

});



export default function DateLabelNoIcon(): React.JSX.Element {

	return (

		<div css={styles.wrapper}>

			<DateLabel

				label="29 Jul 2026"

				dateTime="2026-07-29"

				appearance="neutral"

				hasIconBefore={false}

			/>

			<DateLabel

				label="29 Jul 2026"

				dateTime="2026-07-29"

				appearance="warning"

				hasIconBefore={false}

			/>

			<DateLabel

				label="29 Jul 2026"

				dateTime="2026-07-29"

				appearance="danger"

				hasIconBefore={false}

			/>

		</div>

	);

}
SHOW MORE
Spacious

Use isSpacious for more spacious layouts such as forms or detail views. This increases the height to 32px, uses radius.medium for the border radius, and switches the label to the body font size.

29 Jul 2026
29 Jul 2026
29 Jul 2026
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { cssMap, jsx } from '@atlaskit/css';

import DateLabel from '@atlaskit/date-label/date-label';

import { token } from '@atlaskit/tokens';



const styles = cssMap({

	wrapper: {

		display: 'flex',

		gap: token('space.100'),

		flexWrap: 'wrap',

		alignItems: 'center',

	},

});



export default function DateLabelSpacious(): React.JSX.Element {

	return (

		<div css={styles.wrapper}>

			<DateLabel label="29 Jul 2026" dateTime="2026-07-29" appearance="neutral" isSpacious />

			<DateLabel label="29 Jul 2026" dateTime="2026-07-29" appearance="warning" isSpacious />

			<DateLabel label="29 Jul 2026" dateTime="2026-07-29" appearance="danger" isSpacious />

		</div>

	);

}
SHOW MORE
Max width

When the label text exceeds the maximum width it will be truncated with an ellipsis. The default maximum width is 180px. Use the maxWidth prop to customise this.

Avoid truncation wherever possible by using concise date strings.

29 Jul 2026
A very long date label that will be truncated
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import { cssMap, jsx } from '@atlaskit/css';

import DateLabel from '@atlaskit/date-label/date-label';

import { token } from '@atlaskit/tokens';



const styles = cssMap({

	wrapper: {

		display: 'flex',

		flexDirection: 'column',

		gap: token('space.100'),

	},

});



export default function DateLabelMaxWidth(): React.JSX.Element {

	return (

		<div css={styles.wrapper}>

			<DateLabel label="29 Jul 2026" dateTime="2026-07-29" appearance="neutral" maxWidth={60} />

			<DateLabel

				label="A very long date label that will be truncated"

				dateTime="2026-07-29"

				appearance="warning"

				maxWidth={150}

			/>

		</div>

	);

}
SHOW MORE
Contents
Appearance
Neutral
Warning
Danger
Icon
Spacious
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
