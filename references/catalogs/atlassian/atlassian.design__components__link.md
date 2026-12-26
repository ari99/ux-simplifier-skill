# Source

https://atlassian.design/components/link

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
Link
A link takes people to a new location in the app or another website.
Examples
Usage
Code
Migration guide
Changelog

Link is for use in text. If you need a non-text element to behave like a link, such as a card, use the anchor primitive.

View anchor documentation
Default

The default appearance of a link.

Default link
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Link from '@atlaskit/link/link';



export default function Default(): React.JSX.Element {

	return <Link href="https://www.atlassian.com/software/jira">Default link</Link>;

}
Subtle

Use a subtle link if the default link appearance is too prominent. There is no underline in resting state, but one appears on hover.

Ensure the surrounding context makes it clear that the link is interactive, such as in navigation or breadcrumbs. Avoid using subtle links in body copy because they're hard to distinguish from the surrounding text.

Subtle link
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Link from '@atlaskit/link/link';



export default function Subtle(): React.JSX.Element {

	return (

		<Link href="https://www.atlassian.com/software/confluence" appearance="subtle">

			Subtle link

		</Link>

	);

}
SHOW MORE
Inverse

Use an inverse link when displaying it on a bold background.

Inverse link
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Link from '@atlaskit/link/link';



export default function Inverse(): React.JSX.Element {

	return (

		<Link href="https://www.atlassian.com/software/confluence" appearance="inverse">

			Inverse link

		</Link>

	);

}
SHOW MORE
Visited

Links that have been visited will display in a different color. This is not supported for inverse links due to color contrast limitations.

Default link
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Link from '@atlaskit/link/link';



export default function Visited(): React.JSX.Element {

	return <Link href="/components/link/examples">Default link</Link>;

}
Links that open in a new window or tab

It's important to indicate when links open in new windows or tabs. An icon will display next to the link, as well as visually hidden text "(opens new window)" for screen reader users.

Opening links in a new window can be disorienting for people, so only do it when necessary. For more information see 'G200: Opening new windows and tabs from a link only when necessary'﻿
, (opens new window)
.

Atlassian home﻿
, (opens new window)
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Link from '@atlaskit/link/link';



export default function NewWindow(): React.JSX.Element {

	return (

		<Link href="https://www.atlassian.com" target="_blank">

			Atlassian home

		</Link>

	);

}
SHOW MORE
In body text

Links work in body copy, and will wrap onto new lines if necessary.

When setting up a new project, start by reviewing the project configuration guide. Team members can then invite collaborators and set permissions from the project settings page. For advanced configuration, refer to the Confluence space admin documentation﻿
, (opens new window)
 which opens in a new window.
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Link from '@atlaskit/link/link';

import { Text } from '@atlaskit/primitives/compiled/text';



export default function BodyCopy(): React.JSX.Element {

	return (

		<Text>

			When setting up a new project, start by reviewing the{' '}

			<Link href="/components/link/usage">project configuration guide</Link>. Team members can then{' '}

			<Link href="/components/link/usage">invite collaborators</Link> and set permissions from the

			project settings page. For advanced configuration, refer to the{' '}

			<Link href="/components/link/usage" target="_blank">

				Confluence space admin documentation

			</Link>{' '}

			which opens in a new window.

		</Text>

	);

}
SHOW MORE
Inheriting font styles

Links will inherit font styles of surrounding text.

The link component inherits font styles
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Heading from '@atlaskit/heading/heading';

import Link from '@atlaskit/link/link';



export default function FontStyleInheritance(): React.JSX.Element {

	return (

		<Heading size="xxlarge">

			The <Link href="/components/link/code">link component</Link> inherits font styles

		</Heading>

	);

}
SHOW MORE
HTML attributes

Link passes through all valid HTML attributes to the underlying <a> element.

Loom home﻿
, (opens new window)
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Link from '@atlaskit/link/link';



export default function HtmlAttributes(): React.JSX.Element {

	return (

		<Link href="https://www.loom.com" rel="noopener noreferrer" target="_blank">

			Loom home

		</Link>

	);

}
SHOW MORE
Router links

Link supports automatic configuration of router link components through the AppProvider. Here's an example of the router link configuration for the anchor primitive.

Event tracking

Link has utilities to make tracking events easier. Here's an example of tracking events with the anchor primitive.

Contents
Default
Subtle
Inverse
Visited
Links that open in a new window or tab
In body text
Inheriting font styles
HTML attributes
Router links
Event tracking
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
