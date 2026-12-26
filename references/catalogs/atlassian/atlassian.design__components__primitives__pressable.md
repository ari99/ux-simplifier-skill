# Source

https://atlassian.design/components/primitives/pressable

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
Pressable
A pressable is a primitive for building custom buttons.
Examples
Code
Usage
Changelog
Installation
Package installation information
Install	yarn add @atlaskit/primitives
Source	Bitbucket.org﻿
, (opens new window)
npm	@atlaskit/primitives﻿
, (opens new window)
Bundle	unpkg.com﻿
, (opens new window)

Pressable is a primitive for building custom buttons with Atlassian Design System styling and built-in event tracking. It renders a <button> element. Use pressable when existing buttons can't be customized to fit your needs.

Default

Pressable is unstyled by default, aside from basic focus styles.

Pressable
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useCallback } from 'react';



import { Pressable } from '@atlaskit/primitives/compiled/pressable';



export default function Default(): React.JSX.Element {

	const handleClick = useCallback(() => {

		console.log('Clicked');

	}, []);



	return <Pressable onClick={handleClick}>Pressable</Pressable>;

}
SHOW MORE
Basic styling

Pressable can be styled further using the design system styling API, cssMap.

Make sure styling indicates the interaction state using :hover and :active pseudo-classes.

Pressable does not include button motion by default. For a custom button that cannot use the Button component, add button motion tokens to the background-color transition:

const styles = cssMap({
	root: {
		backgroundColor: token('color.background.neutral'),
		transition: token('motion.button.hovered'),
		'&:hover': {
			backgroundColor: token('color.background.neutral.hovered'),
		},
		'&:active': {
			backgroundColor: token('color.background.neutral.pressed'),
			transition: token('motion.button.pressed'),
		},
	},
});

Use button motion only for Pressable elements that are semantically buttons. Keep Pressable cards, list items, navigation items, links, and form controls motion-neutral or use the motion tokens for their semantic component.

For a custom list item built with Pressable, use list-item motion tokens for the interactive state transitions:

import { cssMap } from '@atlaskit/css';
import { Pressable } from '@atlaskit/primitives/compiled';
import { token } from '@atlaskit/tokens';

const listItemStyles = cssMap({
	root: {
		transition: token('motion.listitem.hovered'),
		'&:hover': {
			transition: token('motion.listitem.hovered'),
		},
		'&:active': {
			transition: token('motion.listitem.pressed'),
		},
		'&[data-selected]': {
			transition: token('motion.listitem.selected'),
		},
		'&[data-selected]:hover': {
			transition: token('motion.listitem.hovered'),
		},
		'&[data-selected]:active': {
			transition: token('motion.listitem.pressed'),
		},
		'&:focus-visible': {
			transition: 'none',
		},
	},
});

export function CustomListItem({ isSelected, children, onClick }) {
	return (
		<Pressable
			xcss={listItemStyles.root}
			data-selected={isSelected ? 'true' : undefined}
			onClick={onClick}
		>
			{children}
		</Pressable>
	);
}
Edit comment
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import { type JSX, useCallback } from 'react';



import { cssMap, jsx } from '@atlaskit/css';

import { Pressable } from '@atlaskit/primitives/compiled/pressable';

import { token } from '@atlaskit/tokens';



const styles = cssMap({

	pressable: {

		color: token('color.text.subtle'),

		fontWeight: token('font.weight.medium'),

		backgroundColor: token('color.background.neutral.subtle'),

		transition: token('motion.button.hovered'),

		paddingBlockStart: token('space.0'),

		paddingInlineEnd: token('space.0'),

		paddingBlockEnd: token('space.0'),

		paddingInlineStart: token('space.0'),



		'&:hover': {

			textDecoration: 'underline',

			backgroundColor: token('color.background.neutral.subtle.hovered'),

		},

		'&:active': {

			color: token('color.link.pressed'),

			backgroundColor: token('color.background.neutral.subtle.pressed'),

			transition: token('motion.button.pressed'),

		},

	},

});



export default function Basic(): JSX.Element {

	const handleClick = useCallback(() => {

		console.log('Clicked');

	}, []);



	return (

		<Pressable onClick={handleClick} xcss={styles.pressable}>

			Edit comment

		</Pressable>

	);

}
SHOW MORE
Advanced styling

Use a combination of cssMap and other primitives for more complex designs.

You're following 5 active projects, here's the breakdown.
2
On track
-1 from last week
1
At risk
+1 from last week
0
Off track
No change
2
No update
+2 from last week
0
Cancelled
No change
1
Completed
+1 from last week
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import type { JSX } from 'react';



import { cssMap, jsx } from '@atlaskit/css';

import { Box } from '@atlaskit/primitives/compiled/box';

import type { TextColor } from '@atlaskit/primitives/compiled/components/types';

import { Flex } from '@atlaskit/primitives/compiled/flex';

import { Grid } from '@atlaskit/primitives/compiled/grid';

import { Pressable } from '@atlaskit/primitives/compiled/pressable';

import { Stack } from '@atlaskit/primitives/compiled/stack';

import { Text } from '@atlaskit/primitives/compiled/text';

import { token } from '@atlaskit/tokens';



const styles = cssMap({

	pressable: {

		paddingBlockStart: token('space.150'),

		paddingInlineEnd: token('space.150'),

		paddingBlockEnd: token('space.150'),

		paddingInlineStart: token('space.150'),

		borderRadius: token('radius.small'),

		borderColor: token('color.border'),

		borderWidth: token('border.width'),

		borderStyle: 'solid',

		color: token('color.text'),

		backgroundColor: token('color.background.neutral.subtle'),



		'&:hover': {

			backgroundColor: token('color.background.neutral.subtle.hovered'),

		},

		'&:active': {

			backgroundColor: token('color.background.neutral.subtle.pressed'),

		},

	},



	value: {

		font: token('font.heading.xlarge'),

	},



	grid: {

		'@media (min-width: 48rem)': {

			gridTemplateColumns: '1fr 1fr',

		},

		'@media (min-width: 64rem)': {

			gridTemplateColumns: '1fr 1fr 1fr',

		},

		gridTemplateColumns: '1fr',

		rowGap: token('space.100'),

		columnGap: token('space.100'),

	},

});



const ProjectStatus = ({

	value,

	title,

	subtitle,

	color,

}: {

	value: number;

	title: string;

	subtitle: string;

	color: TextColor;

}) => {

	return (

		<Pressable xcss={styles.pressable}>

			<Flex as="span" gap="space.150" alignItems="center">

				<Text color={color}>

					<Box as="span" xcss={styles.value}>

						{value}

					</Box>

				</Text>

				<Stack as="span" space="space.0" alignInline="start">

					<Text weight="semibold">{title}</Text>

					<Text size="small" color="color.text.subtlest">

						{subtitle}

					</Text>

				</Stack>

			</Flex>

		</Pressable>

	);

};



export default function Styled(): JSX.Element {

	return (

		<Stack space="space.150">

			<Text weight="bold" size="large">

				You're following 5 active projects, here's the breakdown.

			</Text>

			<Grid xcss={styles.grid}>

				<ProjectStatus

					value={2}

					title="On track"

					subtitle="-1 from last week"

					color="color.text.success"

				/>

				<ProjectStatus

					value={1}

					title="At risk"

					subtitle="+1 from last week"

					color="color.text.warning"

				/>

				<ProjectStatus value={0} title="Off track" subtitle="No change" color="color.text.danger" />

				<ProjectStatus

					value={2}

					title="No update"

					subtitle="+2 from last week"

					color="color.text.discovery"

				/>

				<ProjectStatus value={0} title="Cancelled" subtitle="No change" color="color.text.subtle" />

				<ProjectStatus

					value={1}

					title="Completed"

					subtitle="+1 from last week"

					color="color.text.information"

				/>

			</Grid>

		</Stack>

	);

}
SHOW MORE
Disabled

You can disable pressable buttons with the isDisabled prop. Disabled styles should be applied and defined conditionally using cssMap.

Disabled buttons can cause accessibility issues (disabled elements are not in the tab order) so wherever possible, avoid using isDisabled. Instead, use validation or other techniques to show users how to proceed.

Disabled
Edit comment
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import { type JSX, useCallback, useState } from 'react';



import { cssMap, cx, jsx } from '@atlaskit/css';

import { Inline } from '@atlaskit/primitives/compiled/inline';

import { Pressable } from '@atlaskit/primitives/compiled/pressable';

import { Stack } from '@atlaskit/primitives/compiled/stack';

import Toggle from '@atlaskit/toggle/toggle';

import { token } from '@atlaskit/tokens';



const styles = cssMap({

	pressable: {

		fontWeight: token('font.weight.medium'),

		backgroundColor: token('color.background.neutral.subtle'),

		paddingBlockStart: token('space.0'),

		paddingInlineEnd: token('space.0'),

		paddingBlockEnd: token('space.0'),

		paddingInlineStart: token('space.0'),

	},



	enabled: {

		color: token('color.text.subtle'),



		'&:hover': {

			textDecoration: 'underline',

			backgroundColor: token('color.background.neutral.subtle.hovered'),

		},

		'&:active': {

			color: token('color.link.pressed'),

			backgroundColor: token('color.background.neutral.subtle.pressed'),

		},

	},



	disabled: {

		color: token('color.text.disabled'),

	},

});



export default function Disabled(): JSX.Element {

	const handleClick = useCallback(() => {

		console.log('Clicked');

	}, []);



	const [isDisabled, setIsDisabled] = useState(true);

	const toggleDisabled = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {

		setIsDisabled(event.currentTarget.checked);

	}, []);

	return (

		<Stack space="space.200" alignInline="start">

			<Inline alignBlock="center" space="space.100">

				<Toggle isChecked={isDisabled} id="is-disabled" onChange={toggleDisabled} />

				<label htmlFor="is-disabled">Disabled</label>

			</Inline>

			<Pressable

				isDisabled={isDisabled}

				onClick={handleClick}

				xcss={cx(styles.pressable, isDisabled ? styles.disabled : styles.enabled)}

			>

				Edit comment

			</Pressable>

		</Stack>

	);

}
SHOW MORE
Buttons without visible labels

For buttons without visible labels such as icon buttons, make an accessible label available using the visually hidden component. This renders hidden text inside the button for assistive technologies, which is preferable to an aria-label attribute because not all screen readers translate these between languages.

Also, consider providing a tooltip to help sighted users understand the button's purpose.

👏 26
Add a Clap reaction
❤️ 4
Add a Heart reaction
👍 17
Add a Thumbs up reaction
Add a reaction
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import type { JSX } from 'react';



import ButtonGroup from '@atlaskit/button/button-group';

import { cssMap, jsx } from '@atlaskit/css';

import EmojiAddIcon from '@atlaskit/icon/core/emoji-add';

import { Pressable } from '@atlaskit/primitives/compiled/pressable';

import { Text } from '@atlaskit/primitives/compiled/text';

import { token } from '@atlaskit/tokens';

import Tooltip from '@atlaskit/tooltip/Tooltip';

import VisuallyHidden from '@atlaskit/visually-hidden/visually-hidden';



import { ReactionsList } from '../../utils/reactions';



const styles = cssMap({

	pressable: {

		backgroundColor: token('color.background.neutral.subtle'),

		borderWidth: token('border.width'),

		borderStyle: 'solid',

		borderColor: token('color.border'),

		borderRadius: token('radius.large'),

		paddingInline: token('space.100'),

		height: '27px',

		display: 'flex',

		alignItems: 'center',



		'&:hover': {

			backgroundColor: token('color.background.neutral.subtle.hovered'),

		},

		'&:active': {

			backgroundColor: token('color.background.neutral.subtle.pressed'),

		},

	},

});



type ReactionButtonProps = {

	emoji?: string;

	name?: string;

	reactions?: number;

};



const ReactionButton = ({ emoji, name, reactions }: ReactionButtonProps) => {

	return (

		<Tooltip

			content={

				name && reactions ? (

					<p>

						<strong>{name}</strong>

						<ReactionsList reactions={reactions} />

					</p>

				) : (

					'Add a reaction'

				)

			}

		>

			<Pressable xcss={styles.pressable}>

				{emoji ? (

					<Text size="small" color="color.text.subtle">

						{emoji} {reactions}

					</Text>

				) : (

					<EmojiAddIcon color={token('color.icon')} label="" />

				)}

				<VisuallyHidden>Add a {name && `${name} `}reaction</VisuallyHidden>

			</Pressable>

		</Tooltip>

	);

};



export default function IconButtons(): JSX.Element {

	return (

		<ButtonGroup label="Reactions">

			<ReactionButton emoji="👏" name="Clap" reactions={26} />

			<ReactionButton emoji="❤️" name="Heart" reactions={4} />

			<ReactionButton emoji="👍" name="Thumbs up" reactions={17} />

			<ReactionButton />

		</ButtonGroup>

	);

}
SHOW MORE
HTML attributes

Pressable passes all valid HTML attributes to the underlying <button> element. The type attribute defaults to button to prevent unintentionally submitting forms.

Submit form
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { Pressable } from '@atlaskit/primitives/compiled/pressable';



export default function HtmlAttributes(): React.JSX.Element {

	return <Pressable type="submit">Submit form</Pressable>;

}
Event tracking

Pressable has utilities to make tracking events easier. Events won't be captured unless listeners are set up to handle them.

Track events for any analytics provider

Pressable comes with built-in Atlaskit analytics support using the Analytics next package﻿
, (opens new window)
, and fires events for available listeners. Currently this is only available for onClick.

Events always fire on the atlaskit channel. To fire events on other channels as well, use the provided analyticsEvent in onClick. To configure event data, use componentName (defaults to 'Pressable') and use analyticsContext to pass other metadata.

See the event data in the console.

Default
Fires on "my-channel"
Customized event data
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useCallback } from 'react';



import AnalyticsListener from '@atlaskit/analytics-next/AnalyticsListener';

import type UIAnalyticsEvent from '@atlaskit/analytics-next/UIAnalyticsEvent';

import ButtonGroup from '@atlaskit/button/button-group';

import { Pressable } from '@atlaskit/primitives/compiled/pressable';



export default function Analytics(): React.JSX.Element {

	const handleEvent = useCallback((event: UIAnalyticsEvent, channel?: string) => {

		console.log(`Channel: '${channel}'`, event);

	}, []);



	return (

		<AnalyticsListener channel="*" onEvent={handleEvent}>

			<ButtonGroup label="Pressable buttons with analytics">

				<Pressable>Default</Pressable>

				<Pressable

					onClick={(_, analyticsEvent) => {

						analyticsEvent.fire('my-channel');

					}}

				>

					Fires on "my-channel"

				</Pressable>

				<Pressable

					componentName="MyButton"

					analyticsContext={{

						color: 'blue',

						someId: 937458,

					}}

				>

					Customized event data

				</Pressable>

			</ButtonGroup>

		</AnalyticsListener>

	);

}
SHOW MORE
Track events for Atlassian internal services
GASv3 analytics

The Atlassian analytics bridge makes Atlaskit analytics events compatible with GASv3 (Global Analytics Service). This can also inject an actionSubjectId to the event if required.

See the event data in the console.

Fire GASv3 compatible event
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useCallback } from 'react';



import AnalyticsListener from '@atlaskit/analytics-next/AnalyticsListener';

import type UIAnalyticsEvent from '@atlaskit/analytics-next/UIAnalyticsEvent';

import { Pressable } from '@atlaskit/primitives/compiled/pressable';

import { ANALYTICS_BRIDGE_CHANNEL } from '@atlassian/analytics-bridge/constants';

import { extractAWCDataFromEvent } from '@atlassian/analytics-bridge/extract-awc-data-from-event';

import { fireUIAnalytics } from '@atlassian/analytics-bridge/fire-analytics/fire-analytics';



export default function AnalyticsGASv3(): React.JSX.Element {

	const handleEvent = useCallback((event: UIAnalyticsEvent, channel?: string) => {

		console.log(`Channel: '${channel}'`, extractAWCDataFromEvent(event));

	}, []);



	const handleClick = useCallback(

		(_: React.MouseEvent<HTMLButtonElement, MouseEvent>, analyticsEvent: UIAnalyticsEvent) => {

			fireUIAnalytics(analyticsEvent, 'theActionSubjectId');

		},

		[],

	);



	return (

		<AnalyticsListener channel={ANALYTICS_BRIDGE_CHANNEL} onEvent={handleEvent}>

			<Pressable

				onClick={handleClick}

				analyticsContext={{

					attributes: {

						color: 'blue',

						someId: 937458,

					},

				}}

			>

				Fire GASv3 compatible event

			</Pressable>

		</AnalyticsListener>

	);

}
SHOW MORE
React UFO press interactions

By default, pressable fires React UFO (Unified Frontend Observability) press interactions﻿
, (opens new window)
 for available listeners. This helps Atlassian measure performance and reliability. You can provide more detail using the interactionName prop.

Change epic color
Red
Orange
Yellow
Lime
Green
Teal
Blue
Purple
Magenta
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import { type JSX, useState } from 'react';



import { cssMap, cx, jsx } from '@atlaskit/css';

import __noop from '@atlaskit/ds-lib/noop';

import { FlagsProvider } from '@atlaskit/flag/flags-provider';

import { useFlags } from '@atlaskit/flag/use-flags';

import Heading from '@atlaskit/heading/heading';

import CheckMarkIcon from '@atlaskit/icon/core/check-mark';

import InformationIcon from '@atlaskit/icon/core/status-information';

import InteractionContext from '@atlaskit/interaction-context';

import ZoomIn from '@atlaskit/motion/zoom-in';

import { Box } from '@atlaskit/primitives/compiled/box';

import { Flex } from '@atlaskit/primitives/compiled/flex';

import { Inline } from '@atlaskit/primitives/compiled/inline';

import { Pressable } from '@atlaskit/primitives/compiled/pressable';

import { Stack } from '@atlaskit/primitives/compiled/stack';

import { token } from '@atlaskit/tokens';

import Tooltip from '@atlaskit/tooltip/Tooltip';

import VisuallyHidden from '@atlaskit/visually-hidden/visually-hidden';



const iconSpacingStyles = cssMap({

	space050: {

		paddingBlock: token('space.050'),

		paddingInline: token('space.050'),

	},

});



const styles = cssMap({

	base: {

		borderWidth: token('border.width'),

		borderStyle: 'solid',

		borderColor: token('color.border'),

		borderRadius: token('radius.small'),

		height: '44px',

		width: '44px',

		display: 'flex',

		alignItems: 'center',

		justifyContent: 'center',

	},

});



const colorStyles = cssMap({

	Red: {

		backgroundColor: token('color.background.accent.red.subtle'),

		'&:hover': {

			backgroundColor: token('color.background.accent.red.subtle.hovered'),

		},

		'&:active': {

			backgroundColor: token('color.background.accent.red.subtle.pressed'),

		},

	},

	Orange: {

		backgroundColor: token('color.background.accent.orange.subtle'),

		'&:hover': {

			backgroundColor: token('color.background.accent.orange.subtle.hovered'),

		},

		'&:active': {

			backgroundColor: token('color.background.accent.orange.subtle.pressed'),

		},

	},

	Yellow: {

		backgroundColor: token('color.background.accent.yellow.subtle'),

		'&:hover': {

			backgroundColor: token('color.background.accent.yellow.subtle.hovered'),

		},

		'&:active': {

			backgroundColor: token('color.background.accent.yellow.subtle.pressed'),

		},

	},

	Lime: {

		backgroundColor: token('color.background.accent.lime.subtle'),

		'&:hover': {

			backgroundColor: token('color.background.accent.lime.subtle.hovered'),

		},

		'&:active': {

			backgroundColor: token('color.background.accent.lime.subtle.pressed'),

		},

	},

	Green: {

		backgroundColor: token('color.background.accent.green.subtle'),

		'&:hover': {

			backgroundColor: token('color.background.accent.green.subtle.hovered'),

		},

		'&:active': {

			backgroundColor: token('color.background.accent.green.subtle.pressed'),

		},

	},

	Teal: {

		backgroundColor: token('color.background.accent.teal.subtle'),

		'&:hover': {

			backgroundColor: token('color.background.accent.teal.subtle.hovered'),

		},

		'&:active': {

			backgroundColor: token('color.background.accent.teal.subtle.pressed'),

		},

	},

	Blue: {

		backgroundColor: token('color.background.accent.blue.subtle'),

		'&:hover': {

			backgroundColor: token('color.background.accent.blue.subtle.hovered'),

		},

		'&:active': {

			backgroundColor: token('color.background.accent.blue.subtle.pressed'),

		},

	},

	Purple: {

		backgroundColor: token('color.background.accent.purple.subtle'),

		'&:hover': {

			backgroundColor: token('color.background.accent.purple.subtle.hovered'),

		},

		'&:active': {

			backgroundColor: token('color.background.accent.purple.subtle.pressed'),

		},

	},

	Magenta: {

		backgroundColor: token('color.background.accent.magenta.subtle'),

		'&:hover': {

			backgroundColor: token('color.background.accent.magenta.subtle.hovered'),

		},

		'&:active': {

			backgroundColor: token('color.background.accent.magenta.subtle.pressed'),

		},

	},

});



type ColorButtonProps = {

	color: keyof typeof colorStyles;

	isSelected?: boolean;

	onClick?(): void;

};



const ColorButton = ({ color, isSelected, onClick }: ColorButtonProps) => {

	return (

		<Tooltip content={color}>

			<Pressable

				interactionName={`color-${color.toLowerCase()}`}

				xcss={cx(styles.base, colorStyles[color])}

				aria-pressed={isSelected}

				onClick={onClick}

			>

				{isSelected && (

					<ZoomIn>

						{(props) => (

							<div {...props}>

								<CheckMarkIcon label="" color={token('color.icon.inverse')} />

							</div>

						)}

					</ZoomIn>

				)}

				<VisuallyHidden>{color}</VisuallyHidden>

			</Pressable>

		</Tooltip>

	);

};



const ColorPaletteButtons = () => {

	const [selectedColor, setSelectedColor] = useState<keyof typeof colorStyles | null>('Red');



	const { showFlag } = useFlags();



	return (

		<InteractionContext.Provider

			value={{

				hold: __noop,

				tracePress: (name, _event, options) => {

					if (options?.pending) {

						return;

					}

					showFlag({

						title: `Traced a press!`,

						description: name,

						icon: (

							<Flex xcss={iconSpacingStyles.space050}>

								<InformationIcon label="Info" color={token('color.icon.information')} />

							</Flex>

						),

						isAutoDismiss: true,

					});

				},

			}}

		>

			<Stack space="space.150" alignInline="start">

				<Heading size="small" id="epic-heading">

					Change epic color

				</Heading>

				<Box role="group" aria-labelledby="epic-heading">

					<Inline space="space.100">

						{Object.keys(colorStyles).map((color) => {

							const keyColor = color as keyof typeof colorStyles;

							return (

								<ColorButton

									key={keyColor}

									color={keyColor}

									isSelected={selectedColor === keyColor}

									onClick={() => setSelectedColor(keyColor)}

								/>

							);

						})}

					</Inline>

				</Box>

			</Stack>

		</InteractionContext.Provider>

	);

};



export default function PressTracing(): JSX.Element {

	return (

		<FlagsProvider>

			<ColorPaletteButtons />

		</FlagsProvider>

	);

}
SHOW MORE
Contents
Installation
Default
Basic styling
Advanced styling
Disabled
Buttons without visible labels
HTML attributes
Event tracking
Track events for any analytics provider
Track events for Atlassian internal services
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
