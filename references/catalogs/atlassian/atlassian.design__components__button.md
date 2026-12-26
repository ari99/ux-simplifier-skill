# Source

https://atlassian.design/components/button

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
Icon button
Link button
Link icon button
Split button
Filter button
Button group
Button (legacy)
Caution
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
Button
A button triggers an event or action. They let users know what will happen next.
Neutral selected states

When the platform-dst-tokens-finesse feature flag is enabled, this component uses the new neutral treatment for selected states.

Examples
Code
Usage
Changelog
Default

Use default buttons for most actions that aren't the main call to action for a page or area. Default buttons are less prominent than primary buttons.

Default button
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Button from '@atlaskit/button/default/button';



export default function ButtonDefaultExample(): React.JSX.Element {

	return <Button>Default button</Button>;

}
Appearance
Primary

Use a primary button to call attention to a form submission or to highlight the most important call to action on a page. Primary buttons should only appear once per area, but not every screen needs a primary button.

Primary button
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Button from '@atlaskit/button/default/button';



const ButtonPrimaryExample = (): React.JSX.Element => {

	return <Button appearance="primary">Primary button</Button>;

};



export default ButtonPrimaryExample;

The placement of the primary button typically matches the alignment of the button(s) in the layout. Review usage details for alignment examples.

Subtle

Use a subtle button with a primary button for secondary actions.

Subtle buttons are best used in spaces where it's already clear items can be interacted with, like toolbars or groups of buttons next to each other. Avoid using them in other situations, as they aren't as obviously clickable as other button styles.

Subtle button
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Button from '@atlaskit/button/default/button';



const ButtonSubtleExample = (): React.JSX.Element => {

	return <Button appearance="subtle">Subtle button</Button>;

};



export default ButtonSubtleExample;
Warning

Warning buttons confirm actions that may cause a significant change or a loss of data.

Warnings alert people of a problem that might happen if they proceed. These appearances are often used in confirmation modals.

Warning button
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Button from '@atlaskit/button/default/button';



const ButtonWarningExample = (): React.JSX.Element => {

	return <Button appearance="warning">Warning button</Button>;

};



export default ButtonWarningExample;
Danger

A danger button appears as a final confirmation for a destructive and irreversible action, such as deleting.

Danger button
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Button from '@atlaskit/button/default/button';



export default function ButtonDangerExample(): React.JSX.Element {

	return <Button appearance="danger">Danger button</Button>;

}
Discovery

A discovery button can be used as the call to action for new experiences.

Discovery button
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Button from '@atlaskit/button/default/button';



const ButtonDiscoveryExample = (): React.JSX.Element => {

	return <Button appearance="discovery">Discovery button</Button>;

};



export default ButtonDiscoveryExample;
Rovo

Use a Rovo button for primary Rovo or AI actions, such as opening Rovo Chat or starting a Rovo-powered workflow.

Rovo button
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Button from '@atlaskit/button/default/button';



const ButtonRovoExample = (): React.JSX.Element => {

	return <Button appearance="rovo">Rovo button</Button>;

};



export default ButtonRovoExample;
States
Disabled

Set isDisabled to disable a button that shouldn't be actionable. The button will appear faded and won't respond to user interaction.

Disabled buttons can cause accessibility issues (disabled elements are not in the tab order) so wherever possible, avoid using isDisabled. Instead, use validation or other techniques to show users how to proceed.

Disabled button
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Button from '@atlaskit/button/default/button';



export default function ButtonDisabledExample(): React.JSX.Element {

	return (

		<Button appearance="primary" isDisabled>

			Disabled button

		</Button>

	);

}
SHOW MORE
Selected

Set isSelected to indicate the button is selected.

Selected button
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Button from '@atlaskit/button/default/button';



const ButtonSelectedExample = (): React.JSX.Element => {

	return <Button isSelected>Selected button</Button>;

};



export default ButtonSelectedExample;
Loading

When a button is still loading and not actionable, a loading spinner can be displayed in place of the button label. This also disables the button and blocks user interaction.

Enable loading state
Button
, Loading
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useCallback, useState } from 'react';



import Button from '@atlaskit/button/default/button';

import { Inline } from '@atlaskit/primitives/compiled/inline';

import { Stack } from '@atlaskit/primitives/compiled/stack';

import Toggle from '@atlaskit/toggle/toggle';



const ButtonLoadingExample = (): React.JSX.Element => {

	const [isLoading, setIsLoading] = useState(true);



	const toggleLoading = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {

		setIsLoading(event.currentTarget.checked);

	}, []);



	return (

		<Stack space="space.200" alignInline="start">

			<Inline alignBlock="center">

				<Toggle isChecked={isLoading} id="enable-loading" onChange={toggleLoading} />

				<label htmlFor="show-overlay">Enable loading state</label>

			</Inline>

			<Button isLoading={isLoading}>Button</Button>

		</Stack>

	);

};



export default ButtonLoadingExample;
SHOW MORE
Spacing

Button spacing depends on the surrounding UI. Default spacing is used for most use cases, compact for tables.

Default
Compact
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import ButtonGroup from '@atlaskit/button/button-group';

import Button from '@atlaskit/button/default/button';



const ButtonSpacingExample = (): React.JSX.Element => {

	return (

		<ButtonGroup>

			<Button appearance="primary">Default</Button>

			<Button appearance="primary" spacing="compact">

				Compact

			</Button>

		</ButtonGroup>

	);

};



export default ButtonSpacingExample;
SHOW MORE
Full width

Buttons can expand to full width to fill the parent container. This is sometimes done in login forms. Follow the alignment guidance for more options.

Full width button
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Button from '@atlaskit/button/default/button';



const ButtonFullWidthExample = (): React.JSX.Element => {

	return (

		<Button shouldFitContainer appearance="primary">

			Full width button

		</Button>

	);

};



export default ButtonFullWidthExample;
SHOW MORE
Button with icon

Buttons may include an icon before or after the text label. For an icon-only button, see icon button.

Icon before

Display an icon before the text.

Icon before
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Button from '@atlaskit/button/default/button';

import StarStarredIcon from '@atlaskit/icon/core/star-starred';



const ButtonIconBeforeExample = (): React.JSX.Element => {

	return (

		<Button iconBefore={StarStarredIcon} appearance="primary">

			Icon before

		</Button>

	);

};



export default ButtonIconBeforeExample;
SHOW MORE
Icon after

Display an icon after the text.

Icon after
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Button from '@atlaskit/button/default/button';

import StarIcon from '@atlaskit/icon/core/star-starred';



export default function ButtonIconAfterExample(): React.JSX.Element {

	return (

		<Button iconAfter={StarIcon} appearance="primary">

			Icon after

		</Button>

	);

}
SHOW MORE
Overriding icon props

Use the iconBefore or iconAfter render prop to override the default icon props.

Icon with overrides
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Button from '@atlaskit/button/default/button';

import WarningIcon from '@atlaskit/icon/core/status-warning';

import { token } from '@atlaskit/tokens';



const ButtonIconOverrideExample = (): React.JSX.Element => {

	return (

		<Button

			iconBefore={(iconProps) => (

				<WarningIcon {...iconProps} size="small" color={token('color.icon.warning')} />

			)}

			appearance="warning"

		>

			Icon with overrides

		</Button>

	);

};



export default ButtonIconOverrideExample;
SHOW MORE
Truncation

Avoid truncation whenever possible. Make sure there's always a way to access the full content for all users.

Text will truncate when buttons are in a narrow container to prevent wrapping onto a new line and breaking layouts. An ellipsis will be added to the end to indicate that the text has been truncated.

The truncation is implemented with styles, so screen readers will still read the full text.

For more information see truncation.

This text is truncated to fit within the container
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Button from '@atlaskit/button/default/button';

import { Box } from '@atlaskit/primitives/box';

import { xcss } from '@atlaskit/primitives/xcss/xcss';



const containerStyles = xcss({

	maxWidth: 'size.1000',

});



const ButtonTruncationExample = (): React.JSX.Element => {

	return (

		<Box xcss={containerStyles}>

			<Button>This text is truncated to fit within the container</Button>

		</Box>

	);

};



export default ButtonTruncationExample;
SHOW MORE
Custom buttons
CustomThemeButton is deprecated

The CustomThemeButton is deprecated. Use Pressable if you require a custom button to have an easier time with accessibility and consistency.

Contents
Default
Appearance
Primary
Subtle
Warning
Danger
Discovery
Rovo
States
Disabled
Selected
Loading
Spacing
Full width
Button with icon
Icon before
Icon after
Overriding icon props
Truncation
Custom buttons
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
