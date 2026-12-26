# Source

https://atlassian.design/components/modal-dialog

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
Modal dialog
A modal dialog displays content that requires user interaction, in a layer above the page.
Examples
Code
Usage
Changelog
Default

The default form of a modal dialog.

Open modal
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { Fragment, useCallback, useState } from 'react';



import Button from '@atlaskit/button/default/button';

import ModalBody from '@atlaskit/modal-dialog/modal-body';

import Modal from '@atlaskit/modal-dialog/modal-dialog';

import ModalFooter from '@atlaskit/modal-dialog/modal-footer';

import ModalHeader from '@atlaskit/modal-dialog/modal-header';

import ModalTitle from '@atlaskit/modal-dialog/modal-title';

import ModalTransition from '@atlaskit/modal-dialog/modal-transition';

import { Text } from '@atlaskit/primitives/compiled/text';



export default function Example(): React.JSX.Element {

	const [isOpen, setIsOpen] = useState(false);

	const openModal = useCallback(() => setIsOpen(true), []);

	const closeModal = useCallback(() => setIsOpen(false), []);



	return (

		<Fragment>

			<Button aria-haspopup="dialog" appearance="primary" onClick={openModal}>

				Open modal

			</Button>



			<ModalTransition>

				{isOpen && (

					<Modal onClose={closeModal}>

						<ModalHeader hasCloseButton>

							<ModalTitle>Duplicate this page</ModalTitle>

						</ModalHeader>

						<ModalBody>

							Duplicating this page will make it a child page of{' '}

							<Text weight="bold">Search - user exploration</Text>, in the{' '}

							<Text weight="bold">Search & Smarts</Text> space.

						</ModalBody>

						<ModalFooter>

							<Button appearance="subtle" onClick={closeModal}>

								Cancel

							</Button>

							<Button appearance="primary" onClick={closeModal}>

								Duplicate

							</Button>

						</ModalFooter>

					</Modal>

				)}

			</ModalTransition>

		</Fragment>

	);

}
SHOW MORE
Appearance

You can give the modal warning or danger styling to indicate the severity of the action or message. The appearance needs to be set on both the modal title and the primary button.

Warning

Use a warning modal to help inform people of a significant change. If the warning comes before an action, clearly communicate what will happen if they proceed and provide an alternative or opt-out where possible.

Writing guidelines for warning messages

Open modal
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useCallback, useState } from 'react';



import Button from '@atlaskit/button/default/button';

import ModalBody from '@atlaskit/modal-dialog/modal-body';

import Modal from '@atlaskit/modal-dialog/modal-dialog';

import ModalFooter from '@atlaskit/modal-dialog/modal-footer';

import ModalHeader from '@atlaskit/modal-dialog/modal-header';

import ModalTitle from '@atlaskit/modal-dialog/modal-title';

import ModalTransition from '@atlaskit/modal-dialog/modal-transition';



export default function Example(): React.JSX.Element {

	const [isOpen, setIsOpen] = useState(false);

	const openModal = useCallback(() => setIsOpen(true), []);

	const closeModal = useCallback(() => setIsOpen(false), []);



	return (

		<>

			<Button aria-haspopup="dialog" appearance="primary" onClick={openModal}>

				Open modal

			</Button>



			<ModalTransition>

				{isOpen && (

					<Modal onClose={closeModal}>

						<ModalHeader hasCloseButton>

							<ModalTitle appearance="warning">Move your page to the Design team space</ModalTitle>

						</ModalHeader>

						<ModalBody>

							If you move this page to the Design system space, your access permissions will change

							to view only. You'll need to ask the space admin for edit access.

						</ModalBody>

						<ModalFooter>

							<Button appearance="subtle">Cancel</Button>

							<Button appearance="warning" onClick={closeModal}>

								Move page

							</Button>

						</ModalFooter>

					</Modal>

				)}

			</ModalTransition>

		</>

	);

}
SHOW MORE
Danger

Use danger modals to alert people when something potentially destructive or irreversible will happen if they continue. Explain the problem and provide a next step or an alternative.

Open modal
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useCallback, useState } from 'react';



import Button from '@atlaskit/button/default/button';

import ModalBody from '@atlaskit/modal-dialog/modal-body';

import Modal from '@atlaskit/modal-dialog/modal-dialog';

import ModalFooter from '@atlaskit/modal-dialog/modal-footer';

import ModalHeader from '@atlaskit/modal-dialog/modal-header';

import ModalTitle from '@atlaskit/modal-dialog/modal-title';

import ModalTransition from '@atlaskit/modal-dialog/modal-transition';

import { Text } from '@atlaskit/primitives/compiled/text';



export default function Example(): React.JSX.Element {

	const [isOpen, setIsOpen] = useState(false);

	const openModal = useCallback(() => setIsOpen(true), []);

	const closeModal = useCallback(() => setIsOpen(false), []);



	return (

		<>

			<Button aria-haspopup="dialog" appearance="primary" onClick={openModal}>

				Open modal

			</Button>



			<ModalTransition>

				{isOpen && (

					<Modal onClose={closeModal}>

						<ModalHeader hasCloseButton>

							<ModalTitle appearance="danger">You’re about to delete this page</ModalTitle>

						</ModalHeader>

						<ModalBody>

							<Text as="p">

								Before you delete it permanently, there’s some things you should know:

							</Text>

							<ul>

								<li>4 pages have links to this page that will break</li>

								<li>2 child pages will be left behind in the page tree</li>

							</ul>

						</ModalBody>

						<ModalFooter>

							<Button appearance="subtle">Cancel</Button>

							<Button appearance="danger" onClick={closeModal}>

								Delete

							</Button>

						</ModalFooter>

					</Modal>

				)}

			</ModalTransition>

		</>

	);

}
SHOW MORE
Width

There are multiple ways to specify the width of a modal. We recommend using named size options to specify modal width.

The named size options are small, medium, large, or x-large
If you provide a number instead, the width is set to that number in pixels.
If you provide a string including pixels or a percentage, the width will be directly applied as a style.
small
medium
large
x-large
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useCallback, useState } from 'react';



import ButtonGroup from '@atlaskit/button/button-group';

import Button from '@atlaskit/button/default/button';

import ModalBody from '@atlaskit/modal-dialog/modal-body';

import Modal from '@atlaskit/modal-dialog/modal-dialog';

import ModalFooter from '@atlaskit/modal-dialog/modal-footer';

import ModalHeader from '@atlaskit/modal-dialog/modal-header';

import ModalTitle from '@atlaskit/modal-dialog/modal-title';

import ModalTransition from '@atlaskit/modal-dialog/modal-transition';



export default function Example(): React.JSX.Element {

	const [isOpen, setIsOpen] = useState(false);

	const [width, setWidth] = useState('medium');



	const closeModal = useCallback(() => setIsOpen(false), [setIsOpen]);

	const setWidthAndOpen = useCallback(

		(newWidth: string) => {

			setWidth(newWidth);

			requestAnimationFrame(() => setIsOpen(true));

		},

		[setWidth, setIsOpen],

	);



	return (

		<>

			<ButtonGroup label="Choose modal width">

				<Button

					aria-haspopup="dialog"

					appearance="primary"

					onClick={() => setWidthAndOpen('small')}

				>

					small

				</Button>

				<Button

					aria-haspopup="dialog"

					appearance="primary"

					onClick={() => setWidthAndOpen('medium')}

				>

					medium

				</Button>

				<Button

					aria-haspopup="dialog"

					appearance="primary"

					onClick={() => setWidthAndOpen('large')}

				>

					large

				</Button>

				<Button

					aria-haspopup="dialog"

					appearance="primary"

					onClick={() => setWidthAndOpen('x-large')}

				>

					x-large

				</Button>

			</ButtonGroup>



			<ModalTransition>

				{isOpen && (

					<Modal onClose={closeModal} width={width}>

						<ModalHeader hasCloseButton>

							<ModalTitle>Set up your own projects</ModalTitle>

						</ModalHeader>

						<ModalBody>

							We simplified the way you set up work items, workflows, fields, and screens. Check out

							the new, independent project experience to see it in action.

						</ModalBody>

						<ModalFooter>

							<Button appearance="subtle">Skip</Button>

							<Button appearance="primary" onClick={closeModal}>

								Get started

							</Button>

						</ModalFooter>

					</Modal>

				)}

			</ModalTransition>

		</>

	);

}
SHOW MORE
Full screen

A modal that fills the entire viewport. Always include a modal header with a close button.

The FullScreenModalDialog component supports a subset of modal dialog props.

This variant is built for integrations with third party applications. If you have a different use case, reach out to us in #help-design-system (Atlassians only).

Open Modal
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import { Fragment, useCallback, useState } from 'react';



import Button from '@atlaskit/button/default/button';

import { cssMap, jsx } from '@atlaskit/css';

import { FullScreenModalDialog } from '@atlaskit/modal-dialog/full-screen';

import ModalBody from '@atlaskit/modal-dialog/modal-body';

import ModalHeader from '@atlaskit/modal-dialog/modal-header';

import ModalTitle from '@atlaskit/modal-dialog/modal-title';

import ModalTransition from '@atlaskit/modal-dialog/modal-transition';

import { token } from '@atlaskit/tokens';



const styles = cssMap({

	modalContent: {

		width: '100%',

		height: '100%',

		backgroundColor: token('color.background.accent.magenta.subtlest'),

	},

});



export default function Example(): JSX.Element {

	const [isOpen, setIsOpen] = useState(false);

	const open = useCallback(() => setIsOpen(true), []);

	const close = useCallback(() => setIsOpen(false), []);



	return (

		<Fragment>

			<Button aria-haspopup="dialog" appearance="primary" onClick={open}>

				Open Modal

			</Button>



			<ModalTransition>

				{isOpen && (

					<FullScreenModalDialog onClose={close}>

						<ModalHeader hasCloseButton>

							<ModalTitle>Modal Title</ModalTitle>

						</ModalHeader>

						<ModalBody hasInlinePadding={false}>

							<div css={styles.modalContent} />

						</ModalBody>

					</FullScreenModalDialog>

				)}

			</ModalTransition>

		</Fragment>

	);

}
SHOW MORE
Focus management

A modal dialog should focus on the first available interactive element when opened. We recommend making this a close button in the header. Add one using the hasCloseButton prop in the ModalHeader component.

If this isn't possible, use the CloseButton component, making sure it’s the first element in the DOM. For an example of this, view custom modal header.

When there isn’t a close button in the header, focus should go to the modal’s title when opened. If a modal doesn’t have a title, the focus should be set on the container (modal window). However, ideally every modal has a header with a title and close button.

Pass the autoFocus prop an element ref to focus on a specific element.

Focus restoration when a trigger is deleted

In situations where the element that triggered the modal is deleted – for example when a modal confirms the deletion of a table row – then focus can’t return to that trigger and must return to a different element.

In these cases, focus should go to the next focusable element on the page.

If you remove an element from the DOM and don't set the focus, it returns to the body element at the top of the page. And for people using assistive technology, this means they'll need to navigate through the entire page to return to where they originally were, which we don’t want.

Open modal
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useCallback, useRef, useState } from 'react';



import Breadcrumbs from '@atlaskit/breadcrumbs/breadcrumbs';

import { BreadcrumbsItem } from '@atlaskit/breadcrumbs/breadcrumbs-item';

import Button from '@atlaskit/button/default/button';

import { cssMap } from '@atlaskit/css';

import Field from '@atlaskit/form/field';

import { CloseButton } from '@atlaskit/modal-dialog/close-button';

import ModalBody from '@atlaskit/modal-dialog/modal-body';

import Modal from '@atlaskit/modal-dialog/modal-dialog';

import ModalFooter from '@atlaskit/modal-dialog/modal-footer';

import ModalHeader from '@atlaskit/modal-dialog/modal-header';

import ModalTitle from '@atlaskit/modal-dialog/modal-title';

import ModalTransition from '@atlaskit/modal-dialog/modal-transition';

import { Flex } from '@atlaskit/primitives/compiled/flex';

import Textfield from '@atlaskit/textfield/text-field';



const styles = cssMap({

	header: {

		flexDirection: 'row-reverse',

		width: '100%',

	},

	headerEnd: {

		flexDirection: 'row-reverse',

	},

});



export default function Example(): React.JSX.Element {

	const [isOpen, setIsOpen] = useState(false);

	const openModal = useCallback(() => setIsOpen(true), []);

	const closeModal = useCallback(() => setIsOpen(false), []);

	const focusRef = useRef<HTMLSpanElement>(null);



	return (

		<>

			<Button aria-haspopup="dialog" appearance="primary" onClick={openModal}>

				Open modal

			</Button>



			<ModalTransition>

				{isOpen && (

					<Modal autoFocus={focusRef} onClose={closeModal}>

						<ModalHeader hasCloseButton={false}>

							<Flex alignItems="center" justifyContent="space-between" xcss={styles.header}>

								<Flex alignItems="center" gap="space.200" xcss={styles.headerEnd}>

									{/* We have the close button first in the DOM and then are

									reversing it using the flex styles to ensure that it is

									focused as the first interactive element in the modal,

									*before* any other relevant content inside the modal. This

									ensures users of assistive technology get all relevant

									content. */}

									<CloseButton onClick={closeModal} />

									<Breadcrumbs>

										<BreadcrumbsItem href="https://atlassian.design/" text="Projects" />

										<BreadcrumbsItem href="https://atlassian.design/" text="Design System Team" />

									</Breadcrumbs>

								</Flex>

								<ModalTitle>

									<span tabIndex={-1} ref={focusRef}>

										Sign up

									</span>

								</ModalTitle>

							</Flex>

						</ModalHeader>

						<ModalBody>

							<Field

								label="Email"

								name="my-email"

								defaultValue=""

								component={({ fieldProps }) => <Textfield autoComplete="off" {...fieldProps} />}

							></Field>

						</ModalBody>

						<ModalFooter>

							<Button appearance="subtle">Account settings</Button>

							<Button appearance="primary" onClick={closeModal}>

								Sign up

							</Button>

						</ModalFooter>

					</Modal>

				)}

			</ModalTransition>

		</>

	);

}
SHOW MORE
Scrolling behavior

While you can set the width of the modal, the content determines the height of the modal. Once it reaches a certain threshold, the body content will scroll while the header and footer remain fixed until the user reaches the bottom of the modal dialog.

You can configure the scroll behavior of modals so that scrolling happens inside the modal body or outside the modal, within the viewport.

In either case, modals prevent the window from being scrolled both natively and programatically. This will prevent browser issues such as scrollIntoView scrolling the window instead of only the closest scroll parent.

Scroll inside body
Scroll inside viewport
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useCallback, useState } from 'react';



import ButtonGroup from '@atlaskit/button/button-group';

import Button from '@atlaskit/button/default/button';

import Heading from '@atlaskit/heading/heading';

import ModalBody from '@atlaskit/modal-dialog/modal-body';

import Modal from '@atlaskit/modal-dialog/modal-dialog';

import ModalFooter from '@atlaskit/modal-dialog/modal-footer';

import ModalHeader from '@atlaskit/modal-dialog/modal-header';

import ModalTitle from '@atlaskit/modal-dialog/modal-title';

import ModalTransition from '@atlaskit/modal-dialog/modal-transition';

import { Stack } from '@atlaskit/primitives/compiled/stack';

import { Text } from '@atlaskit/primitives/compiled/text';



export default function Example(): React.JSX.Element {

	const [shouldScrollInViewport, setShouldScrollInViewport] = useState(false);

	const [isOpen, setIsOpen] = useState(false);



	const closeModal = useCallback(() => setIsOpen(false), [setIsOpen]);

	const setShouldScrollInViewportAndOpen = useCallback(

		(shouldScrollInViewport: boolean) => {

			setShouldScrollInViewport(shouldScrollInViewport);

			requestAnimationFrame(() => setIsOpen(true));

		},

		[setShouldScrollInViewport],

	);



	return (

		<>

			<ButtonGroup label="Choose scroll option">

				<Button

					aria-haspopup="dialog"

					appearance="primary"

					onClick={() => setShouldScrollInViewportAndOpen(false)}

				>

					Scroll inside body

				</Button>

				<Button aria-haspopup="dialog" onClick={() => setShouldScrollInViewportAndOpen(true)}>

					Scroll inside viewport

				</Button>

			</ButtonGroup>



			<ModalTransition>

				{isOpen && (

					<Modal onClose={closeModal} shouldScrollInViewport={shouldScrollInViewport} height={600}>

						<ModalHeader hasCloseButton>

							<ModalTitle>Our voice and tone</ModalTitle>

						</ModalHeader>

						<ModalBody>

							<Stack space="space.400">

								<Stack>

									<Heading as="h3" size="medium">

										Be bold

									</Heading>

									<Text as="p">

										Motivate teams to do their best work. Offer best practices to get users going in

										the right direction. Be bold and offer just enough help to get the work started,

										and then get out of the way. Give accurate information so users can make

										educated decisions. Know your user's struggles and desired outcomes and give

										just enough information to let them get where they need to go.

									</Text>

								</Stack>



								<Stack>

									<Heading as="h3" size="medium">

										Be optimistic

									</Heading>



									<Text as="p">

										Focusing on the details gives people confidence in our apps. Weave a consistent

										story across our fabric and be diligent about vocabulary across all messaging by

										being brand conscious across apps to create a seamless flow across all the

										things. Let people know that they can jump in and start working expecting to

										find a dependable experience across all the things. Keep teams in the loop about

										what is happening by informing them of relevant features, apps and opportunities

										for success. Be on the journey with them and highlight the key points that will

										help them the most - right now. Be in the moment by focusing attention on the

										important bits first.

									</Text>

								</Stack>



								<Stack>

									<Heading as="h3" size="medium">

										Be practical, with a wink

									</Heading>



									<Text as="p">

										Keep our own story short and give teams just enough to get moving. Get to the

										point and be direct. Be concise - we tell the story of how we can help, but we

										do it directly and with purpose. Be on the lookout for opportunities and be

										quick to offer a helping hand. At the same time realize that nobody likes a nosy

										neighbor. Give the user just enough to know that something awesome is around the

										corner and then get out of the way. Write clear, accurate, and concise text that

										makes interfaces more usable and consistent - and builds trust. We strive to

										write text that is understandable by anyone, anywhere, regardless of their

										culture or language so that everyone feels they are part of the team.

									</Text>

								</Stack>

							</Stack>

						</ModalBody>

						<ModalFooter>

							<Button appearance="primary" onClick={closeModal}>

								Close

							</Button>

						</ModalFooter>

					</Modal>

				)}

			</ModalTransition>

		</>

	);

}
SHOW MORE
Form

These internal components can be wrapped in a form element to support having buttons of type submit in the footer.

Open modal
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useCallback, useState } from 'react';



import Button from '@atlaskit/button/default/button';

import Field from '@atlaskit/form/field';

import Form from '@atlaskit/form/form';

import ModalBody from '@atlaskit/modal-dialog/modal-body';

import Modal from '@atlaskit/modal-dialog/modal-dialog';

import ModalFooter from '@atlaskit/modal-dialog/modal-footer';

import ModalHeader from '@atlaskit/modal-dialog/modal-header';

import ModalTitle from '@atlaskit/modal-dialog/modal-title';

import ModalTransition from '@atlaskit/modal-dialog/modal-transition';

import Textfield from '@atlaskit/textfield/text-field';



export default function Example(): React.JSX.Element {

	const [isOpen, setIsOpen] = useState(false);

	const [name, setName] = useState('');



	const openModal = useCallback(() => setIsOpen(true), []);

	const closeModal = useCallback(() => setIsOpen(false), []);



	const onSubmit = useCallback(

		(data: Record<string, any>) => {

			console.log(data);

			setName(data.name);

		},

		[setName],

	);



	return (

		<>

			<Button aria-haspopup="dialog" appearance="primary" onClick={openModal}>

				Open modal

			</Button>



			<ModalTransition>

				{isOpen && (

					<Modal onClose={closeModal}>

						<Form onSubmit={onSubmit} id="modal-form">

							<ModalHeader hasCloseButton>

								<ModalTitle>Create a user</ModalTitle>

							</ModalHeader>

							<ModalBody>

								<Field

									id="name"

									name="name"

									label="Type your name to continue"

									defaultValue="Ian Atlas"

									helperMessage={name ? `Hello, ${name}` : ''}

									component={({ fieldProps }) => <Textfield {...fieldProps} />}

								/>

							</ModalBody>

							<ModalFooter>

								<Button appearance="subtle" onClick={closeModal}>

									Close

								</Button>

								<Button appearance="primary" type="submit">

									Create

								</Button>

							</ModalFooter>

						</Form>

					</Modal>

				)}

			</ModalTransition>

		</>

	);

}
SHOW MORE
Select

The usage of the select component within the modal dialog requires the menuPosition value set to fixed.

Without this, it will not show up on top of the modal dialog and instead will remain within its boundaries. In some cases, this causes the select to visually seem like it’s not opening at all when being interacted with.

Open Modal

No country has been selected yet.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useCallback, useState } from 'react';



import Button from '@atlaskit/button/default/button';

import Code from '@atlaskit/code/code';

import Field from '@atlaskit/form/field';

import Form from '@atlaskit/form/form';

import ModalBody from '@atlaskit/modal-dialog/modal-body';

import ModalDialog from '@atlaskit/modal-dialog/modal-dialog';

import ModalFooter from '@atlaskit/modal-dialog/modal-footer';

import ModalHeader from '@atlaskit/modal-dialog/modal-header';

import ModalTitle from '@atlaskit/modal-dialog/modal-title';

import ModalTransition from '@atlaskit/modal-dialog/modal-transition';

import { Text } from '@atlaskit/primitives/compiled/text';

import Select from '@atlaskit/select/default';

import type { OptionType as Option, ValueType as Value } from '@atlaskit/select/types';



export default function ModalDialogSelect(): React.JSX.Element {

	const [isOpen, setIsOpen] = useState(false);

	const [country, setCountry] = useState<Option>();



	const openModal = useCallback(() => setIsOpen(true), []);

	const closeModal = useCallback(() => setIsOpen(false), []);



	const onSubmit = useCallback(

		(data: Record<string, any>) => {

			console.log(data);

			setCountry(data.country);

			closeModal();

		},

		[closeModal, setCountry],

	);



	return (

		<>

			<Button

				aria-haspopup="dialog"

				appearance="primary"

				onClick={openModal}

				testId="modal-trigger"

			>

				Open Modal

			</Button>

			<Text as="p">

				{country

					? `The country selected is '${country.label}'.`

					: 'No country has been selected yet.'}

			</Text>



			<ModalTransition>

				{isOpen && (

					<ModalDialog onClose={closeModal} testId="modal">

						<ModalHeader hasCloseButton>

							<ModalTitle>Using select in a modal dialog</ModalTitle>

						</ModalHeader>

						<ModalBody>

							<Text as="p">

								This select should open and be visible on top of the modal dialog. This is because

								of the usage of <Code>menuPosition="fixed"</Code> on <Code>@atlaskit/select</Code>.

							</Text>

							<Form onSubmit={onSubmit} id="modal-form">

								<Field<Value<Option, true>>

									name="country"

									label="Country of residence"

									component={({ fieldProps }) => (

										<Select<Option, true>

											{...fieldProps}

											menuPosition="fixed"

											options={[

												{ label: 'Adelaide', value: 'adelaide' },

												{ label: 'Brisbane', value: 'brisbane' },

												{ label: 'Canberra', value: 'canberra' },

												{ label: 'Darwin', value: 'darwin' },

												{ label: 'Hobart', value: 'hobart' },

												{ label: 'Melbourne', value: 'melbourne' },

												{ label: 'Perth', value: 'perth' },

												{ label: 'Sydney', value: 'sydney' },

											]}

										/>

									)}

								></Field>

							</Form>

						</ModalBody>

						<ModalFooter>

							<Button appearance="subtle" onClick={closeModal}>

								Close

							</Button>

							<Button appearance="primary" type="submit" form="modal-form">

								Submit

							</Button>

						</ModalFooter>

					</ModalDialog>

				)}

			</ModalTransition>

		</>

	);

}
SHOW MORE
Modal header

You can use the modal header with the hasCloseButton prop to add a close button in the header.

Modal titles should be a level h1 heading, as the modal is considered separate to the page it sits above.

Open modal
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { Fragment, useCallback, useState } from 'react';



import Button from '@atlaskit/button/default/button';

import ModalBody from '@atlaskit/modal-dialog/modal-body';

import Modal from '@atlaskit/modal-dialog/modal-dialog';

import ModalFooter from '@atlaskit/modal-dialog/modal-footer';

import ModalHeader from '@atlaskit/modal-dialog/modal-header';

import ModalTitle from '@atlaskit/modal-dialog/modal-title';

import ModalTransition from '@atlaskit/modal-dialog/modal-transition';

import { Text } from '@atlaskit/primitives/compiled/text';



export default function Example(): React.JSX.Element {

	const [isOpen, setIsOpen] = useState(false);

	const openModal = useCallback(() => setIsOpen(true), []);

	const closeModal = useCallback(() => setIsOpen(false), []);



	return (

		<Fragment>

			<Button aria-haspopup="dialog" appearance="primary" onClick={openModal}>

				Open modal

			</Button>



			<ModalTransition>

				{isOpen && (

					<Modal onClose={closeModal}>

						<ModalHeader hasCloseButton>

							<ModalTitle>Default modal header</ModalTitle>

						</ModalHeader>

						<ModalBody>

							<Text as="p">

								If you wish to customise a modal dialog, it accepts any valid React element as

								children.

							</Text>



							<Text as="p">

								Modal header accepts any valid React element as children, so you can use modal title

								in conjunction with other elements like an exit button in the top right.

							</Text>



							<Text as="p">

								Modal footer accepts any valid React element as children. For example, you can add

								an avatar in the footer. For very custom use cases, you can achieve the same thing

								without modal footer.

							</Text>

						</ModalBody>

						<ModalFooter>

							<Button appearance="subtle">About modals</Button>

							<Button appearance="primary" onClick={closeModal}>

								Close

							</Button>

						</ModalFooter>

					</Modal>

				)}

			</ModalTransition>

		</Fragment>

	);

}
SHOW MORE
Custom modal header

For custom use cases, you can achieve the same type of header as our ModalHeader component by using a custom implementation.

A title is required, however, so use either a titleId if there's a visible title or a label if there isn’t a title.

To make sure the modal is accessible, call useModal and set titleId as the id on the heading.

Open modal
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { Fragment, useCallback, useState } from 'react';



import Button from '@atlaskit/button/default/button';

import { cssMap } from '@atlaskit/css';

import Heading from '@atlaskit/heading/heading';

import { CloseButton } from '@atlaskit/modal-dialog/close-button';

import { useModal } from '@atlaskit/modal-dialog/hooks';

import ModalBody from '@atlaskit/modal-dialog/modal-body';

import Modal from '@atlaskit/modal-dialog/modal-dialog';

import ModalFooter from '@atlaskit/modal-dialog/modal-footer';

import ModalTransition from '@atlaskit/modal-dialog/modal-transition';

import { Box } from '@atlaskit/primitives/compiled/box';

import { Text } from '@atlaskit/primitives/compiled/text';



const styles = cssMap({

	header: {

		display: 'flex',

		alignItems: 'center',

		justifyContent: 'space-between',

		flexDirection: 'row-reverse',

	},

});



const CustomHeader = () => {

	const { onClose, titleId } = useModal();

	return (

		<Box xcss={styles.header} padding="space.300">

			{/* We have the close button first in the DOM and then are reversing it

			using the flex styles to ensure that it is focused as the first

			interactive element in the modal, *before* any other relevant content

			inside the modal. This ensures users of assistive technology get all

			relevant content. */}

			<CloseButton onClick={onClose} />

			<Heading as="h1" size="medium" id={titleId}>

				Custom modal header

			</Heading>

		</Box>

	);

};



export default function Example(): React.JSX.Element {

	const [isOpen, setIsOpen] = useState(false);

	const openModal = useCallback(() => setIsOpen(true), []);

	const closeModal = useCallback(() => setIsOpen(false), []);



	return (

		<Fragment>

			<Button aria-haspopup="dialog" appearance="primary" onClick={openModal}>

				Open modal

			</Button>

			<ModalTransition>

				{isOpen && (

					// This is fixed in the custom header

					<Modal onClose={closeModal}>

						<CustomHeader />

						<ModalBody>

							<Text as="p">

								If you wish to customise a modal dialog, it accepts any valid React element as

								children.

							</Text>



							<Text as="p">

								Modal header accepts any valid React element as children, so you can use modal title

								in conjunction with other elements like an exit button in the top right.

							</Text>



							<Text as="p">

								Modal footer accepts any valid React element as children. For example, you can add

								an avatar in the footer. For very custom use cases, you can achieve the same thing

								without modal footer.

							</Text>

						</ModalBody>

						<ModalFooter>

							<Button appearance="subtle">About modals</Button>

							<Button appearance="primary" onClick={closeModal}>

								Close

							</Button>

						</ModalFooter>

					</Modal>

				)}

			</ModalTransition>

		</Fragment>

	);

}
SHOW MORE
Modal footer

The modal footer accepts any valid React element as children. For example, you can add an avatar in the footer.

Open modal
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import { Fragment, useCallback, useState } from 'react';



import Avatar from '@atlaskit/avatar/avatar';

import Button from '@atlaskit/button/default/button';

import { cssMap, jsx } from '@atlaskit/css';

import ModalBody from '@atlaskit/modal-dialog/modal-body';

import Modal from '@atlaskit/modal-dialog/modal-dialog';

import ModalFooter from '@atlaskit/modal-dialog/modal-footer';

import ModalHeader from '@atlaskit/modal-dialog/modal-header';

import ModalTitle from '@atlaskit/modal-dialog/modal-title';

import ModalTransition from '@atlaskit/modal-dialog/modal-transition';

import { Flex } from '@atlaskit/primitives/compiled/flex';

import { Text } from '@atlaskit/primitives/compiled/text';



const styles = cssMap({

	footer: { flex: '1' },

});



export default function Example(): JSX.Element {

	const [isOpen, setIsOpen] = useState(false);



	const openModal = useCallback(() => setIsOpen(true), []);

	const closeModal = useCallback(() => setIsOpen(false), []);



	return (

		<Fragment>

			<Button aria-haspopup="dialog" appearance="primary" onClick={openModal}>

				Open modal

			</Button>



			<ModalTransition>

				{isOpen && (

					<Modal onClose={closeModal}>

						<ModalHeader hasCloseButton>

							<ModalTitle>Default modal footer</ModalTitle>

						</ModalHeader>

						<ModalBody>

							<Text as="p">

								If you wish to customise a modal dialog, it accepts any valid React element as

								children.

							</Text>



							<Text as="p">

								Modal header accepts any valid React element as children, so you can use modal title

								in conjunction with other elements like an exit button in the top right.

							</Text>



							<Text as="p">

								Modal footer accepts any valid React element as children. For example, you can add

								an avatar in the footer. For very custom use cases, you can achieve the same thing

								without modal footer.

							</Text>

						</ModalBody>

						<ModalFooter>

							<Flex xcss={styles.footer} justifyContent="space-between">

								<Flex alignItems="center" gap="space.100">

									<Avatar

										size="small"

										src="https://pbs.twimg.com/profile_images/803832195970433027/aaoG6PJI_400x400.jpg"

									/>

									<Text as="p">Hey there!</Text>

								</Flex>

								<Button appearance="primary" onClick={closeModal}>

									Close

								</Button>

							</Flex>

						</ModalFooter>

					</Modal>

				)}

			</ModalTransition>

		</Fragment>

	);

}
SHOW MORE
Custom modal footer

For custom use cases, you can achieve the same thing without the modal footer.

Open modal
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import { Fragment, useCallback, useState } from 'react';



import { jsx } from '@compiled/react';



import Avatar from '@atlaskit/avatar/avatar';

import Button from '@atlaskit/button/default/button';

import { cssMap } from '@atlaskit/css';

import { useModal } from '@atlaskit/modal-dialog/hooks';

import ModalBody from '@atlaskit/modal-dialog/modal-body';

import Modal from '@atlaskit/modal-dialog/modal-dialog';

import ModalHeader from '@atlaskit/modal-dialog/modal-header';

import ModalTitle from '@atlaskit/modal-dialog/modal-title';

import ModalTransition from '@atlaskit/modal-dialog/modal-transition';

import { Box } from '@atlaskit/primitives/compiled/box';

import { Flex } from '@atlaskit/primitives/compiled/flex';

import { Text } from '@atlaskit/primitives/compiled/text';



const styles = cssMap({

	footer: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' },

});



const CustomFooter = () => {

	const { onClose } = useModal();



	return (

		<Box xcss={styles.footer} padding="space.300">

			<Flex alignItems="center" gap="space.100">

				<Avatar

					size="small"

					src="https://pbs.twimg.com/profile_images/803832195970433027/aaoG6PJI_400x400.jpg"

				/>

				<Text as="p">Hey there!</Text>

			</Flex>

			<Button appearance="primary" onClick={onClose}>

				Close

			</Button>

		</Box>

	);

};



export default function Example(): JSX.Element {

	const [isOpen, setIsOpen] = useState(false);

	const openModal = useCallback(() => setIsOpen(true), []);

	const closeModal = useCallback(() => setIsOpen(false), []);



	return (

		<Fragment>

			<Button aria-haspopup="dialog" appearance="primary" onClick={openModal}>

				Open modal

			</Button>



			<ModalTransition>

				{isOpen && (

					<Modal onClose={closeModal}>

						<ModalHeader hasCloseButton>

							<ModalTitle>Custom modal footer</ModalTitle>

						</ModalHeader>

						<ModalBody>

							<Text as="p">

								If you wish to customise a modal dialog, it accepts any valid React element as

								children.

							</Text>



							<Text as="p">

								Modal header accepts any valid React element as children, so you can use modal title

								in conjunction with other elements like an exit button in the top right.

							</Text>



							<Text as="p">

								Modal footer accepts any valid React element as children. For example, you can add

								an avatar in the footer. For very custom use cases, you can achieve the same thing

								without modal footer.

							</Text>

						</ModalBody>

						<CustomFooter />

					</Modal>

				)}

			</ModalTransition>

		</Fragment>

	);

}
SHOW MORE
Surface detection

The current surface CSS variable is set to the surface color of the modal. You can use the utility.elevation.surface.current design token to style children with the current surface color.

Open modal
A surface aware box. The background color depends on the surface it's placed on.
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { Fragment, useCallback, useState } from 'react';



import Button from '@atlaskit/button/default/button';

import { cssMap } from '@atlaskit/css';

import Heading from '@atlaskit/heading/heading';

import ModalBody from '@atlaskit/modal-dialog/modal-body';

import Modal from '@atlaskit/modal-dialog/modal-dialog';

import ModalFooter from '@atlaskit/modal-dialog/modal-footer';

import ModalHeader from '@atlaskit/modal-dialog/modal-header';

import ModalTitle from '@atlaskit/modal-dialog/modal-title';

import ModalTransition from '@atlaskit/modal-dialog/modal-transition';

import { Box } from '@atlaskit/primitives/compiled/box';

import { Stack } from '@atlaskit/primitives/compiled/stack';

import { Text } from '@atlaskit/primitives/compiled/text';



const styles = cssMap({

	container: {

		position: 'relative',

	},

	sticky: {

		position: 'sticky',

	},

});



function SurfaceAwareBox() {

	return (

		<Box padding="space.250" backgroundColor="utility.elevation.surface.current">

			A surface aware box. The background color depends on the surface it's placed on.

		</Box>

	);

}



export default function Example(): React.JSX.Element {

	const [isOpen, setIsOpen] = useState(false);

	const closeModal = useCallback(() => setIsOpen(false), [setIsOpen]);



	return (

		<Fragment>

			<Button aria-haspopup="dialog" appearance="primary" onClick={() => setIsOpen(true)}>

				Open modal

			</Button>

			<SurfaceAwareBox />

			<ModalTransition>

				{isOpen && (

					<Modal onClose={closeModal} height={600}>

						<ModalHeader hasCloseButton>

							<ModalTitle>Our voice and tone</ModalTitle>

						</ModalHeader>

						<ModalBody>

							<Box xcss={styles.container}>

								<Box xcss={styles.sticky} paddingBlockStart="space.0" paddingBlockEnd="space.0">

									<SurfaceAwareBox />

								</Box>

								<Stack space="space.400">

									<Stack>

										<Heading as="h3" size="medium">

											Be bold

										</Heading>

										<Text as="p">

											Motivate teams to do their best work. Offer best practices to get users going

											in the right direction. Be bold and offer just enough help to get the work

											started, and then get out of the way. Give accurate information so users can

											make educated decisions. Know your user's struggles and desired outcomes and

											give just enough information to let them get where they need to go.

										</Text>

									</Stack>



									<Stack>

										<Heading as="h3" size="medium">

											Be optimistic

										</Heading>



										<Text as="p">

											Focusing on the details gives people confidence in our apps. Weave a

											consistent story across our fabric and be diligent about vocabulary across all

											messaging by being brand conscious across apps to create a seamless flow

											across all the things. Let people know that they can jump in and start working

											expecting to find a dependable experience across all the things. Keep teams in

											the loop about what is happening by informing them of relevant features, apps

											and opportunities for success. Be on the journey with them and highlight the

											key points that will help them the most - right now. Be in the moment by

											focusing attention on the important bits first.

										</Text>

									</Stack>



									<Stack>

										<Heading as="h3" size="medium">

											Be practical, with a wink

										</Heading>



										<Text as="p">

											Keep our own story short and give teams just enough to get moving. Get to the

											point and be direct. Be concise - we tell the story of how we can help, but we

											do it directly and with purpose. Be on the lookout for opportunities and be

											quick to offer a helping hand. At the same time realize that nobody likes a

											nosy neighbor. Give the user just enough to know that something awesome is

											around the corner and then get out of the way. Write clear, accurate, and

											concise text that makes interfaces more usable and consistent - and builds

											trust. We strive to write text that is understandable by anyone, anywhere,

											regardless of their culture or language so that everyone feels they are part

											of the team.

										</Text>

									</Stack>

								</Stack>

							</Box>

						</ModalBody>

						<ModalFooter>

							<Button appearance="primary" onClick={closeModal}>

								Close

							</Button>

						</ModalFooter>

					</Modal>

				)}

			</ModalTransition>

		</Fragment>

	);

}
SHOW MORE
Contents
Default
Appearance
Warning
Danger
Width
Full screen
Focus management
Focus restoration when a trigger is deleted
Scrolling behavior
Form
Select
Modal header
Custom modal header
Modal footer
Custom modal footer
Surface detection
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
