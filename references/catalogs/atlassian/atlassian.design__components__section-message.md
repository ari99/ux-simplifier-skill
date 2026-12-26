# Source

https://atlassian.design/components/section-message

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
Section message
A section message is used to alert users to a particular section of the screen.
Examples
Code
Usage
Changelog
Appearance

By default, all section message come with an icon and an area for content. You can optionally add a title and actions.

Information

The information section message is the default appearance used to signify a change in state or important information.

Editing is restricted

You're not allowed to change these restrictions. It's either due to the restrictions on the page, or permission settings for this space.

Request edit access
·
About permissions
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import SectionMessage from '@atlaskit/section-message/message';

import SectionMessageAction from '@atlaskit/section-message/message-action';



export default (): React.JSX.Element => (

	<SectionMessage

		title="Editing is restricted"

		actions={[

			<SectionMessageAction href="#">Request edit access</SectionMessageAction>,

			<SectionMessageAction href="#">About permissions</SectionMessageAction>,

		]}

	>

		<p>

			You're not allowed to change these restrictions. It's either due to the restrictions on the

			page, or permission settings for this space.

		</p>

	</SectionMessage>

);
SHOW MORE
Warning

Use a warning section message to help people:

avoid errors
manage authentication issues
take the actions needed to avoid potentially dangerous actions
feel certain they're making the decision, for example, in confirmation modals

How to write warning messages

Cannot connect to the database

We're unable to save any progress at this time. Please try again later.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import SectionMessage from '@atlaskit/section-message/message';



export default (): React.JSX.Element => (

	<SectionMessage title="Cannot connect to the database" appearance="warning">

		<p>We're unable to save any progress at this time. Please try again later.</p>

	</SectionMessage>

);
Success

Use a success section message to let the user know that an action or event has happened successfully.

The file has been uploaded.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import SectionMessage from '@atlaskit/section-message/message';



export default (): React.JSX.Element => (

	<SectionMessage appearance="success">

		<p>The file has been uploaded.</p>

	</SectionMessage>

);
Error

Use an error section message to let people know when:

something destructive or critical has happened
access has been denied
there are connectivity issues

How to write error messages

This account has been permanently deleted

The user `IanAtlas` no longer has access to Atlassian services.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import SectionMessage from '@atlaskit/section-message/message';



export default (): React.JSX.Element => (

	<SectionMessage title="This account has been permanently deleted" appearance="error">

		<p>The user `IanAtlas` no longer has access to Atlassian services.</p>

	</SectionMessage>

);
Discovery

Use a discovery section message to signify an update to the UI or provide information around new features and onboarding.

Your managed accounts now include Trello access

Some users haven't started using their Atlassian account for Trello. Changes you make to an account are reflected only if the user starts using the account for Trello.

See who's using Trello
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import SectionMessage from '@atlaskit/section-message/message';

import SectionMessageAction from '@atlaskit/section-message/message-action';



export default (): React.JSX.Element => (

	<SectionMessage

		title="Your managed accounts now include Trello access"

		appearance="discovery"

		actions={<SectionMessageAction href="#">See who's using Trello</SectionMessageAction>}

	>

		<p>

			Some users haven't started using their Atlassian account for Trello. Changes you make to an

			account are reflected only if the user starts using the account for Trello.

		</p>

	</SectionMessage>

);
SHOW MORE
Actions

Use the actions prop to let people act on the content in the section message.

The SectionMessageAction component is designed to work with the actions prop. In most cases you should use the section message action, but you can also use any JSX element in the actions array.

An action will render a button if you supply an onClick handler, or a link if you supply an href. You can override the default link component using the linkComponent prop; this works well with router libraries.

Merged pull request

Pull request #10146 merged after a successful build

View commit
·
Dismiss
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import SectionMessage from '@atlaskit/section-message/message';

import SectionMessageAction from '@atlaskit/section-message/message-action';



export default (): React.JSX.Element => (

	<SectionMessage

		title="Merged pull request"

		appearance="success"

		actions={[

			<SectionMessageAction href="#">View commit</SectionMessageAction>,

			<SectionMessageAction onClick={() => {}}>Dismiss</SectionMessageAction>,

		]}

	>

		<p>Pull request #10146 merged after a successful build</p>

	</SectionMessage>

);
SHOW MORE
Dismissible

Use the isDismissible prop to allow users to dismiss the message using a button.

The message will be removed from the page, however it requires additional logic to persist the removal across page loads or remounts which can be implemented using the onDismiss prop.

New

This is a live doc! You can make updates instantly without having to publish.

Dismiss
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import SectionMessage from '@atlaskit/section-message/message';



export default (): React.JSX.Element => (

	<SectionMessage

		title="New"

		appearance="discovery"

		isDismissible

		onDismiss={() => {

			console.log('dismissed');

		}}

	>

		<p>This is a live doc! You can make updates instantly without having to publish.</p>

	</SectionMessage>

);
SHOW MORE
Contents
Appearance
Information
Warning
Success
Error
Discovery
Actions
Dismissible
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
