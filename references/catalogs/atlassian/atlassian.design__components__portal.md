# Source

https://atlassian.design/components/portal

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
Portal
A wrapper for rendering components in React portals.
Deprecated

This package is deprecated. The browser top layer renders layered UI above the page without a portal. Use a design system layer component, or top layer.

Examples
Code
Changelog

This package is deprecated. Use a design system layer component, or Popover and Dialog from @atlaskit/top-layer. These render in the browser top layer, so they need no portal.

Open the examples below in Codesandbox for a full-page experience.
Default

The default example of a portal. See React portals documentation﻿
, (opens new window)
 for details.

Portals render parts of a React component tree into a different part of the DOM. This is useful for UI components that need to appear over the top of other components, such as modal dialog, flag and tooltip.

Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Portal from '@atlaskit/portal/portal';



const PortalDefaultExample = (): React.JSX.Element => {

	return (

		<h1>

			<Portal>

				<b>I am a child of the h1 element in the code but in the DOM I am not.</b>

			</Portal>

			Heading text

		</h1>

	);

};



export default PortalDefaultExample;
SHOW MORE
Stacking context

Each portal component creates a new stacking context﻿
, (opens new window)
. Elements rendered with z-indexes inside the portal are scoped to that context.

Copy code
Edit in code sandbox
(opens in a new window)
import { cssMap, jsx } from '@compiled/react';



import Portal from '@atlaskit/portal/portal';

import { Box } from '@atlaskit/primitives/compiled/box';

import { token } from '@atlaskit/tokens';



const styles = cssMap({

	container: {

		marginBlockStart: token('space.1000'),

	},

	figcaption: {

		position: 'absolute',

		backgroundColor: token('color.background.neutral'),

		insetBlockEnd: token('space.0'),

		paddingBlockEnd: token('space.100'),

		paddingBlockStart: token('space.100'),

		paddingInlineEnd: token('space.100'),

		paddingInlineStart: token('space.100'),

	},

	figure: {

		position: 'absolute',

		border: `${token('border.width')} solid ${token('color.blanket')}`,

		filter: 'drop-shadow(-12px 12px 8px)',

	},

	topSquare: {

		width: '372px',

		height: '482px',

		backgroundColor: token('color.background.accent.purple.bolder'),

	},

	bottomSquare: {

		width: '372px',

		height: '492px',

		backgroundColor: token('color.background.accent.blue.subtler'),

	},

	topSquarePosition: {

		insetBlockStart: token('space.0'),

		insetInlineStart: '256px',

	},

	topSquareIndex: {

		zIndex: 1,

	},

	bottomSquareIndex: {

		zIndex: 1000,

	},

});



const PortalStackingContextExample = (): JSX.Element => {

	return (

		<Box xcss={styles.container}>

			<Portal zIndex={100}>

				<figure css={[styles.figure, styles.bottomSquareIndex]}>

					<div css={styles.bottomSquare} />

					<figcaption css={styles.figcaption}>

						I am a bottom square. I appear below because my z-index is lower. My child z-index is

						only relevant in my stacking context.

					</figcaption>

				</figure>

			</Portal>

			<Portal zIndex={200}>

				<figure css={[styles.figure, styles.topSquarePosition, styles.topSquareIndex]}>

					<div css={styles.topSquare} />

					<figcaption css={styles.figcaption}>

						I am a top square. I appear above because my z-index is higher. My sibling's child

						z-index is only relevant in it's parent stacking context.

					</figcaption>

				</figure>

			</Portal>

		</Box>

	);

};



export default PortalStackingContextExample;
SHOW MORE
Portal events

Mount and unmount events fire when portal elements are added or removed. These events contain the type of element and its z-index.

This package exports PORTAL_MOUNT_EVENT and PORTAL_UNMOUNT_EVENT constants, as well as the type of the event itself, PortalEvent. Due to custom events not being supported in IE11, we create a native event and add a detail object manually to the event.

Copy code
Edit in code sandbox
(opens in a new window)
import { useEffect, useState } from 'react';



import { bindAll, type UnbindFn } from 'bind-event-listener';



import Button from '@atlaskit/button/default/button';

import CodeBlock from '@atlaskit/code/code-block';

import { cssMap, jsx } from '@atlaskit/css';

import { PORTAL_MOUNT_EVENT, PORTAL_UNMOUNT_EVENT } from '@atlaskit/portal/constants';

import Portal from '@atlaskit/portal/portal';

import type { PortalEvent } from '@atlaskit/portal/types';

import { Box } from '@atlaskit/primitives/compiled/box';

import SectionMessage from '@atlaskit/section-message/message';

import { token } from '@atlaskit/tokens';



const styles = cssMap({

	container: {

		marginBlockEnd: token('space.200'),

		marginBlockStart: token('space.200'),

		marginInlineEnd: token('space.200'),

		marginInlineStart: token('space.200'),

	},

	verticalSpaceContainer: {

		marginBlockEnd: token('space.200'),

	},

	portalContent: {

		marginBlockEnd: token('space.200'),

		marginBlockStart: token('space.0'),

		marginInlineEnd: token('space.200'),

		marginInlineStart: token('space.0'),

	},

	figure: {

		marginBlockEnd: token('space.0'),

		marginBlockStart: token('space.0'),

		marginInlineEnd: token('space.0'),

		marginInlineStart: token('space.0'),

	},

});



const PortalEventExample = (): JSX.Element => {

	const [isMounted, setIsMounted] = useState(false);

	const [customEventData, setCustomEventData] = useState('');



	useEffect(() => {

		const portalEventListener = ((event: PortalEvent) => {

			const { type, detail } = event;



			setCustomEventData(JSON.stringify({ type, detail }));

		}) as EventListener;



		const unbind: UnbindFn = bindAll(window, [

			{

				type: PORTAL_MOUNT_EVENT,

				listener: portalEventListener,

			},

			{

				type: PORTAL_UNMOUNT_EVENT,

				listener: portalEventListener,

			},

		]);



		return unbind;

	}, []);



	return (

		<Box xcss={styles.container}>

			<Box xcss={styles.verticalSpaceContainer}>

				<Button appearance="primary" onClick={() => setIsMounted(!isMounted)}>

					{isMounted ? 'Unmount' : 'Mount'} portal

				</Button>

			</Box>

			<div>

				<figure css={styles.figure}>

					<figcaption>PortalEvent specific data:</figcaption>

					<CodeBlock language="JSON" text={customEventData} />

				</figure>

			</div>

			{isMounted && (

				<Portal>

					<Box xcss={styles.portalContent}>

						<SectionMessage>I am inside portal!</SectionMessage>

					</Box>

				</Portal>

			)}

		</Box>

	);

};



export default PortalEventExample;
SHOW MORE
Example `PortalEvent`:

{
  type: "akPortalMount",
  detail: {
    layer: "modal",
    zIndex: 510,
  }
  ...(native event properties)
}
Complex layering

This example shows off all components that rely on portalling and layering to appear in the expected order.

Copy code
Edit in code sandbox
(opens in a new window)
import { Fragment, type ReactNode, useState } from 'react';



import Button from '@atlaskit/button/default/button';

import { cssMap, jsx } from '@atlaskit/css';

import Flag from '@atlaskit/flag/flag';

import { FlagGroup } from '@atlaskit/flag/flag-group';

import EmojiIcon from '@atlaskit/icon/core/emoji';

import InlineDialog from '@atlaskit/inline-dialog/inline-dialog';

import ModalBody from '@atlaskit/modal-dialog/modal-body';

import ModalDialog from '@atlaskit/modal-dialog/modal-dialog';

import ModalFooter from '@atlaskit/modal-dialog/modal-footer';

import ModalHeader from '@atlaskit/modal-dialog/modal-header';

import ModalTitle from '@atlaskit/modal-dialog/modal-title';

import ModalTransition from '@atlaskit/modal-dialog/modal-transition';

import Spotlight from '@atlaskit/onboarding/spotlight';

import SpotlightManager from '@atlaskit/onboarding/spotlight-manager';

import SpotlightTarget from '@atlaskit/onboarding/spotlight-target';

import SpotlightTransition from '@atlaskit/onboarding/spotlight-transition';

import { token } from '@atlaskit/tokens';

import Tooltip from '@atlaskit/tooltip/Tooltip';



const styles = cssMap({

	tooltipContainer: { backgroundColor: token('color.background.neutral') },

	spotlightContainer: {

		display: 'flex',

		justifyContent: 'space-between',

		paddingBlockEnd: token('space.300'),

		paddingBlockStart: token('space.300'),

		paddingInlineEnd: token('space.300'),

		paddingInlineStart: token('space.300'),

	},

});



const TooltipButton = ({

	children,

	onClick,

	id,

}: {

	children: ReactNode;

	onClick: () => void;

	id?: string;

}) => (

	<div css={styles.tooltipContainer}>

		<Tooltip content="Click me">

			<Button id={id} onClick={onClick}>

				{children}

			</Button>

		</Tooltip>

	</div>

);



type SpotlightProps = {

	stepOne: ReactNode;

	stepTwo: ReactNode;

	stepThree: ReactNode;

	isOpen: boolean;

	onFinish: () => void;

};



const ThreeStepSpotlight = (props: SpotlightProps) => {

	const [step, setStep] = useState(1);

	const { stepOne, stepTwo, stepThree, isOpen, onFinish } = props;



	const next = () => {

		const nextStep = step + 1;

		if (nextStep > 3) {

			setStep(1);

			onFinish();

		} else {

			setStep(nextStep);

		}

	};



	return (

		<SpotlightManager>

			<div css={styles.spotlightContainer}>

				<SpotlightTarget name="1">{stepOne}</SpotlightTarget>

				<SpotlightTarget name="2">{stepTwo}</SpotlightTarget>

				<SpotlightTarget name="3">{stepThree}</SpotlightTarget>

			</div>

			<SpotlightTransition>

				{isOpen && (

					<Spotlight

						actions={[{ onClick: next, text: step === 3 ? 'Close' : 'Next' }]}

						heading={`Here is step ${step} of 3`}

						key={`${step}`}

						target={`${step}`}

					/>

				)}

			</SpotlightTransition>

		</SpotlightManager>

	);

};



type ModalProps = { onClose: () => void };



const Modal = (props: ModalProps) => {

	const [onboardingOpen, setOnboardingOpen] = useState(false);

	const [inlineOpen, setInlineOpen] = useState(false);

	const [flags, setFlags] = useState<number[]>([]);



	const toggleOnboarding = (onboardingOpen: boolean) => setOnboardingOpen(onboardingOpen);



	const toggleInline = (inlineOpen: boolean) => setInlineOpen(inlineOpen);



	const addFlag = () => setFlags([flags.length, ...flags]);



	const removeFlag = (id: number | string) => setFlags(flags.filter((v) => v !== id));



	const { onClose } = props;



	return (

		<Fragment>

			<ModalDialog onClose={onClose} testId="modal">

				<ModalHeader hasCloseButton>

					<ModalTitle>Modal dialog</ModalTitle>

				</ModalHeader>

				<ModalBody>

					<p>This dialog has three great features:</p>

					<ThreeStepSpotlight

						isOpen={onboardingOpen}

						onFinish={() => toggleOnboarding(false)}

						stepOne={

							<TooltipButton onClick={() => toggleOnboarding(true)} id={'showOnboardingBtn'}>

								Show onboarding

							</TooltipButton>

						}

						stepTwo={

							<InlineDialog content="This button is very nice" isOpen={inlineOpen}>

								<TooltipButton onClick={() => toggleInline(!inlineOpen)}>

									Show an inline dialog

								</TooltipButton>

							</InlineDialog>

						}

						stepThree={

							<TooltipButton onClick={() => addFlag()} id={'showFlagBtn'}>

								Show a flag

							</TooltipButton>

						}

					/>

				</ModalBody>

				<ModalFooter>

					<Button appearance="primary" onClick={onClose}>

						Close

					</Button>

				</ModalFooter>

			</ModalDialog>

			<FlagGroup onDismissed={(id: number | string) => removeFlag(id)}>

				{flags.map((id) => (

					<Flag

						id={id}

						key={`${id}`}

						icon={<EmojiIcon label="Smiley face" />}

						title={`${id + 1}: Whoa a new flag!`}

					/>

				))}

			</FlagGroup>

		</Fragment>

	);

};



const PortalComplexLayeringExample = (): JSX.Element => {

	const [modals, setModals] = useState<number[]>([]);



	return (

		<Fragment>

			<ModalTransition>

				{modals.map((id: number) => (

					<Modal key={id} onClose={() => setModals(modals.filter((i: number) => i !== id))} />

				))}

			</ModalTransition>

			<TooltipButton id={'openDialogBtn'} onClick={() => setModals([1])}>

				Open Dialog

			</TooltipButton>

		</Fragment>

	);

};



export default PortalComplexLayeringExample;
SHOW MORE
Contents
Default
Stacking context
Portal events
Complex layering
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
