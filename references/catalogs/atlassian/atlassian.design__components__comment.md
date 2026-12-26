# Source

https://atlassian.design/components/comment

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
Comment
A comment displays discussions and user feedback.
Examples
Code
Usage
Changelog
Default

The simplest form of a comment contains an avatar and text.

Scott Farquhar
Jul 3, 2020
Edited

I'm super proud that 69% of our almost 5,000 Atlassian employees donated their time for volunteering in the last year. Thanks team!

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Avatar from '@atlaskit/avatar/avatar';

import { CommentAuthor } from '@atlaskit/comment/author';

import Comment from '@atlaskit/comment/comment';

import { CommentEdited } from '@atlaskit/comment/edited';

import { CommentTime } from '@atlaskit/comment/time';



import sampleAvatar from '../images/avatar_400x400.jpg';



const CommentDefaultExample = (): React.JSX.Element => {

	return (

		<Comment

			avatar={<Avatar name="Scott Farquhar" src={sampleAvatar} />}

			author={<CommentAuthor>Scott Farquhar</CommentAuthor>}

			edited={<CommentEdited>Edited</CommentEdited>}

			time={<CommentTime>Jul 3, 2020</CommentTime>}

			content={

				<p>

					I'm super proud that 69% of our almost 5,000 Atlassian employees donated their time for

					volunteering in the last year. Thanks team!

				</p>

			}

		/>

	);

};



export default CommentDefaultExample;
SHOW MORE
Full

Many features are available to customize the display of the comment. The package exports a wrapper component, as well as smaller components which can be passed through to display a richer comment.

Scott Farquhar
author
Mar 14, 2024
Edited
Restricted to Admins Only

During COVID we took a big bet on remote work. It made sense, as we already had employees in 10+ countries. Today, the majority of hires live over 2hrs from an office and these amazing, talented people couldn't work for us otherwise. Proud to be recognized as a great place to work.

Reply
·
Edit
·
Like
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Avatar from '@atlaskit/avatar/avatar';

import { CommentAction } from '@atlaskit/comment/action-item';

import { CommentAuthor } from '@atlaskit/comment/author';

import Comment from '@atlaskit/comment/comment';

import { CommentEdited } from '@atlaskit/comment/edited';

import { CommentTime } from '@atlaskit/comment/time';



import sampleAvatar from '../images/avatar_400x400.jpg';



const CommentFullExample = (): React.JSX.Element => {

	return (

		<Comment

			avatar={<Avatar name="Scott Farquhar" src={sampleAvatar} />}

			author={<CommentAuthor>Scott Farquhar</CommentAuthor>}

			type="author"

			edited={<CommentEdited>Edited</CommentEdited>}

			restrictedTo="Restricted to Admins Only"

			time={<CommentTime>Mar 14, 2024</CommentTime>}

			content={

				<p>

					During COVID we took a big bet on remote work. It made sense, as we already had employees

					in 10+ countries. Today, the majority of hires live over 2hrs from an office and these

					amazing, talented people couldn't work for us otherwise. Proud to be recognized as a great

					place to work.

				</p>

			}

			actions={[

				<CommentAction>Reply</CommentAction>,

				<CommentAction>Edit</CommentAction>,

				<CommentAction>Like</CommentAction>,

			]}

		/>

	);

};



export default CommentFullExample;
SHOW MORE
Nested

Comments can be nested inside of each other by passing comments as children.

Scott Farquhar
author
Jun 3, 2022

Hard to believe it’s been 20 years since we started Atlassian, but we’re just getting started!

Reply
·
Edit
·
Like
John Smith
Jun 3, 2022

Congratulations!

Reply
·
Like
Sabina Vu
Jun 4, 2022

I wonder what Atlassian will be like 20 years from now?

Reply
·
Like
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Avatar from '@atlaskit/avatar/avatar';

import { CommentAction } from '@atlaskit/comment/action-item';

import { CommentAuthor } from '@atlaskit/comment/author';

import Comment from '@atlaskit/comment/comment';

import { CommentTime } from '@atlaskit/comment/time';



import sampleAvatar from '../images/avatar_400x400.jpg';



const CommentNestedExample = (): React.JSX.Element => {

	return (

		<Comment

			avatar={<Avatar name="Scott Farquhar" src={sampleAvatar} />}

			author={<CommentAuthor>Scott Farquhar</CommentAuthor>}

			type="author"

			time={<CommentTime>Jun 3, 2022</CommentTime>}

			content={

				<p>

					Hard to believe it’s been 20 years since we started Atlassian, but we’re just getting

					started!

				</p>

			}

			actions={[

				<CommentAction>Reply</CommentAction>,

				<CommentAction>Edit</CommentAction>,

				<CommentAction>Like</CommentAction>,

			]}

		>

			<Comment

				avatar={<Avatar name="John Smith" />}

				author={<CommentAuthor>John Smith</CommentAuthor>}

				time={<CommentTime>Jun 3, 2022</CommentTime>}

				content={<p>Congratulations!</p>}

				actions={[<CommentAction>Reply</CommentAction>, <CommentAction>Like</CommentAction>]}

			>

				<Comment

					avatar={<Avatar name="Sabina Vu" />}

					author={<CommentAuthor>Sabina Vu</CommentAuthor>}

					time={<CommentTime>Jun 4, 2022</CommentTime>}

					content={<p>I wonder what Atlassian will be like 20 years from now?</p>}

					actions={[<CommentAction>Reply</CommentAction>, <CommentAction>Like</CommentAction>]}

				/>

			</Comment>

		</Comment>

	);

};



export default CommentNestedExample;
SHOW MORE
Saving

An "optimistic saving" mode can be enabled using isSaving, which hides actions and lets people know the comment is saving, by showing text from the savingText prop.

Using the optimistic UI technique means that people receive a fast, responsive experience even on limited connections.

Enable saving mode
Scott Farquhar
Saving...

Building “soft skills,” like effective communication and collaboration, are vital to a team’s success.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useState } from 'react';



import Avatar from '@atlaskit/avatar/avatar';

import { Checkbox } from '@atlaskit/checkbox/checkbox';

import { CommentAction } from '@atlaskit/comment/action-item';

import { CommentAuthor } from '@atlaskit/comment/author';

import Comment from '@atlaskit/comment/comment';

import { CommentTime } from '@atlaskit/comment/time';

import { Box } from '@atlaskit/primitives/compiled/box';



import sampleAvatar from '../images/avatar_400x400.jpg';



const CommentDefaultExample = (): React.JSX.Element => {

	const [saving, setSaving] = useState(true);



	return (

		<>

			<Box>

				<Checkbox

					label="Enable saving mode"

					isChecked={saving}

					onChange={(e) => setSaving(e.currentTarget.checked)}

				/>

			</Box>

			<Comment

				isSaving={saving}

				savingText="Saving..."

				avatar={<Avatar name="Scott Farquhar" src={sampleAvatar} />}

				author={<CommentAuthor>Scott Farquhar</CommentAuthor>}

				time={<CommentTime>Mar 14, 2024</CommentTime>}

				content={

					<p>

						Building “soft skills,” like effective communication and collaboration, are vital to a

						team’s success.

					</p>

				}

				actions={[

					<CommentAction>Reply</CommentAction>,

					<CommentAction>Edit</CommentAction>,

					<CommentAction>Like</CommentAction>,

				]}

			/>

		</>

	);

};



export default CommentDefaultExample;
SHOW MORE
Edited

Mark a comment as edited by passing a CommentEdited component to the the edited prop.

Scott Farquhar
Jul 3, 2020
Edited

I'm super proud that 69% of our almost 5,000 Atlassian employees donated their time for volunteering in the last year. Thanks team!

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Avatar from '@atlaskit/avatar/avatar';

import { CommentAuthor } from '@atlaskit/comment/author';

import Comment from '@atlaskit/comment/comment';

import { CommentEdited } from '@atlaskit/comment/edited';

import { CommentTime } from '@atlaskit/comment/time';



import sampleAvatar from '../images/avatar_400x400.jpg';



const CommentEditedExample = (): React.JSX.Element => {

	return (

		<Comment

			edited={<CommentEdited>Edited</CommentEdited>}

			avatar={<Avatar name="Scott Farquhar" src={sampleAvatar} />}

			author={<CommentAuthor>Scott Farquhar</CommentAuthor>}

			time={<CommentTime>Jul 3, 2020</CommentTime>}

			content={

				<p>

					I'm super proud that 69% of our almost 5,000 Atlassian employees donated their time for

					volunteering in the last year. Thanks team!

				</p>

			}

		/>

	);

};



export default CommentEditedExample;
SHOW MORE
Restricted

Display a message in the comment header by using the restrictedTo prop.

Scott Farquhar
Restricted to Admins

I’ve seen first-hand how making it easy for employees to volunteer builds a stronger culture. It’s a great way to invest in your company and your community at the same time.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Avatar from '@atlaskit/avatar/avatar';

import { CommentAuthor } from '@atlaskit/comment/author';

import Comment from '@atlaskit/comment/comment';



import sampleAvatar from '../images/avatar_400x400.jpg';



const CommentDefaultExample = (): React.JSX.Element => {

	return (

		<Comment

			restrictedTo="Restricted to Admins"

			avatar={<Avatar name="Scott Farquhar" src={sampleAvatar} />}

			author={<CommentAuthor>Scott Farquhar</CommentAuthor>}

			content={

				<p>

					I’ve seen first-hand how making it easy for employees to volunteer builds a stronger

					culture. It’s a great way to invest in your company and your community at the same time.

				</p>

			}

		/>

	);

};



export default CommentDefaultExample;
SHOW MORE
Highlighted

Highlight a comment using the highlighted prop.

Scott Farquhar
Mar 14, 2024

Atlassian employees choose everyday where and how they want to work - we call it Team Anywhere. This has been key for our continued growth.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Avatar from '@atlaskit/avatar/avatar';

import { CommentAuthor } from '@atlaskit/comment/author';

import Comment from '@atlaskit/comment/comment';

import { CommentTime } from '@atlaskit/comment/time';



import sampleAvatar from '../images/avatar_400x400.jpg';



const CommentHighlightedExample = (): React.JSX.Element => {

	return (

		<Comment

			highlighted

			avatar={<Avatar name="Scott Farquhar" src={sampleAvatar} />}

			author={<CommentAuthor>Scott Farquhar</CommentAuthor>}

			time={<CommentTime>Mar 14, 2024</CommentTime>}

			content={

				<p>

					Atlassian employees choose everyday where and how they want to work - we call it Team

					Anywhere. This has been key for our continued growth.

				</p>

			}

		/>

	);

};



export default CommentHighlightedExample;
SHOW MORE
Custom heading level

Change the heading level using the headingLevel prop. The default heading has an h3 tag. Make sure that headings are in the correct order and don’t skip levels. For example, an h3 should follow an h2 or lower, never an h1.

Scott Farquhar
Mar 14, 2024

I’m passionate about our mission to unleash the potential of every team. Teams are so much more productive than a single person. If we can increase team bandwidth we can truly improve the world.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Avatar from '@atlaskit/avatar/avatar';

import { CommentAuthor } from '@atlaskit/comment/author';

import Comment from '@atlaskit/comment/comment';

import { CommentTime } from '@atlaskit/comment/time';



import sampleAvatar from '../images/avatar_400x400.jpg';



const CommentCustomHeadingLevelExample = (): React.JSX.Element => {

	return (

		<Comment

			headingLevel="5"

			avatar={<Avatar name="Scott Farquhar" src={sampleAvatar} />}

			author={<CommentAuthor>Scott Farquhar</CommentAuthor>}

			time={<CommentTime>Mar 14, 2024</CommentTime>}

			content={

				<p>

					I’m passionate about our mission to unleash the potential of every team. Teams are so much

					more productive than a single person. If we can increase team bandwidth we can truly

					improve the world.

				</p>

			}

		/>

	);

};



export default CommentCustomHeadingLevelExample;
SHOW MORE
Contents
Default
Full
Nested
Saving
Edited
Restricted
Highlighted
Custom heading level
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
