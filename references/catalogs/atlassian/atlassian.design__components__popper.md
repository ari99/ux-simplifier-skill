# Source

https://atlassian.design/components/popper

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
Popper
A wrapper for React Popper for situations which require a bespoke popup where other ADS components are deemed unsuitable
Examples
Code
Usage
Changelog
Basic positioning
Reference element
This text is a popper placed to the right
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import { css, jsx } from '@compiled/react';



import Button from '@atlaskit/button/default/button';

import { Popper } from '@atlaskit/popper/main';

import { Manager } from '@atlaskit/popper/manager';

import { Reference } from '@atlaskit/popper/reference';

import { token } from '@atlaskit/tokens';



const popupStyles = css({

	maxWidth: '160px',

	backgroundColor: token('elevation.surface.overlay'),

	borderRadius: token('radius.small'),

	boxShadow: token('elevation.shadow.raised'),

	paddingBlockEnd: token('space.100'),

	paddingBlockStart: token('space.100'),

	paddingInlineEnd: token('space.100'),

	paddingInlineStart: token('space.100'),

});



const BasicPositioningExample = (): JSX.Element => (

	<Manager>

		<Reference>

			{({ ref }) => (

				<Button appearance="primary" ref={ref}>

					Reference element

				</Button>

			)}

		</Reference>

		<Popper placement="right">

			{({ ref, style }) => (

				<div ref={ref} style={style} css={popupStyles}>

					This text is a popper placed to the right

				</div>

			)}

		</Popper>

	</Manager>

);



export default BasicPositioningExample;
SHOW MORE
Scroll container

This example uses the isReferenceHidden render prop from the <Popper /> component to conditionally add styles as the reference element enters and leaves the viewport.

Scroll to the middle of this container to see the popper ↘

Sit nulla est ex deserunt exercitation anim occaecat. Nostrud ullamco deserunt aute id consequat veniam incididunt duis in sint irure nisi. Mollit officia cillum Lorem ullamco minim nostrud elit officia tempor esse quis.

Sunt ad dolore quis aute consequat. Magna exercitation reprehenderit magna aute tempor cupidatat consequat elit dolor adipisicing. Mollit dolor eiusmod sunt ex incididunt cillum quis. Velit duis sit officia eiusmod Lorem aliqua enim laboris do dolor eiusmod. Et mollit incididunt nisi consectetur esse laborum eiusmod pariatur proident Lorem eiusmod et. Culpa deserunt nostrud ad veniam.

Est velit labore esse esse cupidatat. Velit id elit consequat minim. Mollit enim excepteur ea laboris adipisicing aliqua proident occaecat do do adipisicing adipisicing ut fugiat. Consequat pariatur ullamco aute sunt esse. Irure excepteur eu non eiusmod. Commodo commodo et ad ipsum elit esse pariatur sit adipisicing sunt excepteur enim.

Incididunt duis commodo mollit esse veniam non exercitation dolore occaecat ea nostrud laboris. Adipisicing occaecat fugiat fugiat irure fugiat in magna non consectetur proident fugiat. Commodo magna et aliqua elit sint cupidatat. Sint aute ullamco enim cillum anim ex. Est eiusmod commodo occaecat consequat laboris est do duis. Enim incididunt non culpa velit quis aute in elit magna ullamco in consequat ex proident.

Dolore incididunt mollit fugiat pariatur cupidatat ipsum laborum cillum. Commodo consequat velit cupidatat duis ex nisi non aliquip ad ea pariatur do culpa. Eiusmod proident adipisicing tempor tempor qui pariatur voluptate dolor do ea commodo. Veniam voluptate cupidatat ex nisi do ullamco in quis elit.

Cillum proident veniam cupidatat pariatur laborum tempor cupidatat anim eiusmod id nostrud pariatur tempor reprehenderit. Do esse ullamco laboris sunt proident est ea exercitation cupidatat. Do Lorem eiusmod aliqua culpa ullamco consectetur veniam voluptate cillum. Dolor consequat cillum tempor laboris mollit laborum reprehenderit reprehenderit veniam aliqua deserunt cupidatat consequat id.

Est id tempor excepteur enim labore sint aliquip consequat duis minim tempor proident. Dolor incididunt aliquip minim elit ea. Exercitation non officia eu id.

Ipsum ipsum consequat incididunt do aliquip pariatur nostrud. Qui ut sint culpa labore Lorem. Magna deserunt aliquip aute duis consectetur magna amet anim. Magna fugiat est nostrud veniam. Officia duis ea sunt aliqua.

Ipsum minim officia aute anim minim aute aliquip aute non in non. Ipsum aliquip proident ut dolore eiusmod ad fugiat fugiat ut ex. Ea velit Lorem ut et commodo nulla voluptate veniam ea et aliqua esse id. Pariatur dolor et adipisicing ea mollit. Ipsum non irure proident ipsum dolore aliquip adipisicing laborum irure dolor nostrud occaecat exercitation.

Culpa qui reprehenderit nostrud aliqua reprehenderit et ullamco proident nisi commodo non ut. Ipsum quis irure nisi sint do qui velit nisi. Sunt voluptate eu reprehenderit tempor consequat eiusmod Lorem irure velit duis Lorem laboris ipsum cupidatat. Pariatur excepteur tempor veniam cillum et nulla ipsum veniam ad ipsum ad aute. Est officia duis pariatur ad eiusmod id voluptate.

Reference element

Sit nulla est ex deserunt exercitation anim occaecat. Nostrud ullamco deserunt aute id consequat veniam incididunt duis in sint irure nisi. Mollit officia cillum Lorem ullamco minim nostrud elit officia tempor esse quis.

Sunt ad dolore quis aute consequat. Magna exercitation reprehenderit magna aute tempor cupidatat consequat elit dolor adipisicing. Mollit dolor eiusmod sunt ex incididunt cillum quis. Velit duis sit officia eiusmod Lorem aliqua enim laboris do dolor eiusmod. Et mollit incididunt nisi consectetur esse laborum eiusmod pariatur proident Lorem eiusmod et. Culpa deserunt nostrud ad veniam.

Est velit labore esse esse cupidatat. Velit id elit consequat minim. Mollit enim excepteur ea laboris adipisicing aliqua proident occaecat do do adipisicing adipisicing ut fugiat. Consequat pariatur ullamco aute sunt esse. Irure excepteur eu non eiusmod. Commodo commodo et ad ipsum elit esse pariatur sit adipisicing sunt excepteur enim.

Incididunt duis commodo mollit esse veniam non exercitation dolore occaecat ea nostrud laboris. Adipisicing occaecat fugiat fugiat irure fugiat in magna non consectetur proident fugiat. Commodo magna et aliqua elit sint cupidatat. Sint aute ullamco enim cillum anim ex. Est eiusmod commodo occaecat consequat laboris est do duis. Enim incididunt non culpa velit quis aute in elit magna ullamco in consequat ex proident.

Dolore incididunt mollit fugiat pariatur cupidatat ipsum laborum cillum. Commodo consequat velit cupidatat duis ex nisi non aliquip ad ea pariatur do culpa. Eiusmod proident adipisicing tempor tempor qui pariatur voluptate dolor do ea commodo. Veniam voluptate cupidatat ex nisi do ullamco in quis elit.

Cillum proident veniam cupidatat pariatur laborum tempor cupidatat anim eiusmod id nostrud pariatur tempor reprehenderit. Do esse ullamco laboris sunt proident est ea exercitation cupidatat. Do Lorem eiusmod aliqua culpa ullamco consectetur veniam voluptate cillum. Dolor consequat cillum tempor laboris mollit laborum reprehenderit reprehenderit veniam aliqua deserunt cupidatat consequat id.

Est id tempor excepteur enim labore sint aliquip consequat duis minim tempor proident. Dolor incididunt aliquip minim elit ea. Exercitation non officia eu id.

Ipsum ipsum consequat incididunt do aliquip pariatur nostrud. Qui ut sint culpa labore Lorem. Magna deserunt aliquip aute duis consectetur magna amet anim. Magna fugiat est nostrud veniam. Officia duis ea sunt aliqua.

Ipsum minim officia aute anim minim aute aliquip aute non in non. Ipsum aliquip proident ut dolore eiusmod ad fugiat fugiat ut ex. Ea velit Lorem ut et commodo nulla voluptate veniam ea et aliqua esse id. Pariatur dolor et adipisicing ea mollit. Ipsum non irure proident ipsum dolore aliquip adipisicing laborum irure dolor nostrud occaecat exercitation.

Culpa qui reprehenderit nostrud aliqua reprehenderit et ullamco proident nisi commodo non ut. Ipsum quis irure nisi sint do qui velit nisi. Sunt voluptate eu reprehenderit tempor consequat eiusmod Lorem irure velit duis Lorem laboris ipsum cupidatat. Pariatur excepteur tempor veniam cillum et nulla ipsum veniam ad ipsum ad aute. Est officia duis pariatur ad eiusmod id voluptate.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import { css, jsx } from '@compiled/react';

import Lorem from 'react-lorem-component';



import Button from '@atlaskit/button/default/button';

import { Popper } from '@atlaskit/popper/main';

import { Manager } from '@atlaskit/popper/manager';

import { Reference } from '@atlaskit/popper/reference';

import { token } from '@atlaskit/tokens';



const popupStyles = css({

	maxWidth: '160px',

	backgroundColor: token('elevation.surface.overlay'),

	borderRadius: token('radius.small'),

	boxShadow: token('elevation.shadow.raised'),

	paddingBlockEnd: token('space.100'),

	paddingBlockStart: token('space.100'),

	paddingInlineEnd: token('space.100'),

	paddingInlineStart: token('space.100'),

});



const popupHiddenStyles = css({

	pointerEvents: 'none',

	visibility: 'hidden',

});



const BasicPopper = () => (

	<Manager>

		<Reference>

			{({ ref }) => (

				<Button appearance="primary" ref={ref}>

					Reference element

				</Button>

			)}

		</Reference>

		<Popper>

			{({ ref, isReferenceHidden, style }) => (

				<div ref={ref} style={style} css={[popupStyles, isReferenceHidden && popupHiddenStyles]}>

					<h3>New Popper</h3>

					<Lorem count={1} />

				</div>

			)}

		</Popper>

	</Manager>

);



const containerStyles = css({

	maxWidth: '800px',

	maxHeight: '400px',

	borderColor: 'black',

	borderStyle: 'solid',

	borderWidth: token('border.width'),

	marginBlockStart: token('space.250'),

	overflow: 'auto',

});



const innerStyles = css({

	boxSizing: 'border-box',

	width: '300%',

	height: '250%',

	backgroundColor: token('elevation.surface'),

	paddingBlockEnd: token('space.200'),

	paddingBlockStart: token('space.200'),

	paddingInlineEnd: token('space.200'),

	paddingInlineStart: token('space.200'),

});



const popperWrapperStyles = css({

	display: 'flex',

	justifyContent: 'center',

});



const instructionStyles = css({

	display: 'block',

	marginBlockEnd: token('space.400'),

});



const ScrollContainerExample = (): JSX.Element => (

	<div css={containerStyles}>

		<div css={innerStyles}>

			<b css={instructionStyles}>

				Scroll to the middle of this container to see the popper <span>↘</span>

			</b>

			<Lorem count={10} />

			<div css={popperWrapperStyles}>

				<BasicPopper />

			</div>

			<Lorem count={10} />

		</div>

	</div>

);



export default ScrollContainerExample;
SHOW MORE
Contents
Basic positioning
Scroll container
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
