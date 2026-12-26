# Source

https://atlassian.design/components/select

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
Async creatable select
Async select
Checkbox select
Country select
Creatable select
Popup select
Radio select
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
Select
Select allows users to make a single selection or multiple selections from a list of options.
Neutral selected states

When the platform-dst-tokens-finesse feature flag is enabled, this component uses the new neutral treatment for selected states.

Motion in Early Access

Motion updates for multi-value Select tags are in Early Access and available behind the platform-dst-motion-uplift-labels feature flag.

Examples
Code
Migration guide
Usage
Testing
Changelog
Motion in Early Access

Motion has been updated in Select and is in Early Access. The motion updates are currently behind the feature flag: platform-dst-motion-uplift-input.

Async select

Select now supports to handle loading data from remote sources by default, please use loadOptions prop that can be given a promise or callback that will eventually resolve to its list of options instead of options.

What city do you live in?
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { Label } from '@atlaskit/form/label/default';

import AsyncSelect from '@atlaskit/select/async-select';

import type { OptionsType } from '@atlaskit/select/types';



import { cities } from '../common/data';



const filterCities = (inputValue: string) =>

	cities.filter((i) => i.label.toLowerCase().includes(inputValue.toLowerCase()));



const promiseOptions = (inputValue: string) =>

	new Promise<OptionsType>((resolve) => {

		setTimeout(() => {

			resolve(filterCities(inputValue));

		}, 1000);

	});



const WithPromises = () => {

	return (

		<>

			<Label htmlFor="async-select-example">What city do you live in?</Label>

			<AsyncSelect

				inputId="async-select-example"

				cacheOptions

				defaultOptions

				loadOptions={promiseOptions}

			/>

		</>

	);

};



export default (): React.JSX.Element => <WithPromises />;
SHOW MORE
Single select

Allows the user to select a single item from a dropdown list of options.

What city do you live in?
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { Label } from '@atlaskit/form/label/default';

import Select from '@atlaskit/select/default';



const SelectSingleExample = (): React.JSX.Element => (

	<>

		<Label htmlFor="single-select-example">What city do you live in?</Label>

		<Select

			inputId="single-select-example"

			testId="react-select"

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

	</>

);



export default SelectSingleExample;
SHOW MORE
Single select clearable

Setting isClearable to true lets users clear their selection using the Backspace or Delete key.

What city do you live in?
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { Label } from '@atlaskit/form/label/default';

import Select from '@atlaskit/select/default';



const SelectSingleClearable = (): React.JSX.Element => (

	<>

		<Label htmlFor="single-select-example-clearable">What city do you live in?</Label>

		<Select

			inputId="single-select-example-clearable"

			testId="react-select"

			isClearable={true}

			clearControlLabel="Clear city"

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

	</>

);



export default SelectSingleClearable;
SHOW MORE
Multi select

Allows the user to select multiple items from a dropdown list of options.

What cities have you lived in?
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { Label } from '@atlaskit/form/label/default';

import Select from '@atlaskit/select/default';



import { cities } from '../common/data';



const SelectMultiExample = (): React.JSX.Element => (

	<>

		<Label htmlFor="multi-select-example">What cities have you lived in?</Label>

		<Select

			inputId="multi-select-example"

			testId="react-select"

			options={cities}

			isMulti

			isSearchable={false}

		/>

	</>

);



export default SelectMultiExample;
SHOW MORE
Grouped options

Related options can be grouped together in both a single and multi select.

What city do you live in?
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { Label } from '@atlaskit/form/label/default';

import Select from '@atlaskit/select/default';



const SelectGroupedOptionsExample = (): React.JSX.Element => (

	<>

		<Label htmlFor="grouped-options-example">What city do you live in?</Label>

		<Select

			inputId="grouped-options-example"

			testId="react-select"

			options={[

				{

					label: 'NSW',

					options: [

						{ label: 'Sydney', value: 's' },

						{ label: 'Newcastle', value: 'n' },

					],

				},

				{

					label: 'QLD',

					options: [

						{ label: 'Brisbane', value: 'b' },



						{ label: 'Gold coast', value: 'g' },

					],

				},

				{

					label: 'Other',

					options: [

						{ label: 'Canberra', value: 'c' },

						{ label: 'Williamsdale', value: 'w' },

						{ label: 'Darwin', value: 'd' },

						{ label: 'Perth', value: 'p' },

					],

				},

			]}

		/>

	</>

);



export default SelectGroupedOptionsExample;
SHOW MORE
Appearance
Default

The default select appearance.

Favorite fruit
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { Label } from '@atlaskit/form/label/default';

import Select from '@atlaskit/select/default';



export default function SelectAppearanceDefault(): React.JSX.Element {

	return (

		<>

			<Label htmlFor="default-appearance-example">Favorite fruit</Label>

			<Select

				inputId="default-appearance-example"

				appearance="default"

				options={[

					{ label: 'Apple', value: 'a' },

					{ label: 'Banana', value: 'b' },

				]}

			/>

		</>

	);

}
SHOW MORE
Subtle

A select that's transparent until interaction or error.

Favorite fruit
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { Label } from '@atlaskit/form/label/default';

import Select from '@atlaskit/select/default';



export default function SelectAppearanceSubtle(): React.JSX.Element {

	return (

		<>

			<Label htmlFor="subtle-appearance-example">Favorite fruit</Label>

			<Select

				inputId="subtle-appearance-example"

				appearance="subtle"

				options={[

					{ label: 'Apple', value: 'a' },

					{ label: 'Banana', value: 'b' },

				]}

			/>

		</>

	);

}
SHOW MORE
Style customization

The Select component provides flexible styling options to customize its appearance and behavior. With the migration to Compiled CSS, we now offer enhanced styling capabilities through the components API with xcss prop support.

Recommended: Components API with xcss

The preferred method for customizing Select styles is using the components API with the xcss prop. This approach provides type-safe, performant styling with Compiled CSS-in-JS.

What city do you live in?
Styles
Copy code
Edit in code sandbox
(opens in a new window)
// oxlint-disable-next-line no-unused-vars

import { Fragment, type JSX } from 'react';



import { cssMap, cx, jsx } from '@compiled/react';



import { Label } from '@atlaskit/form/label/default';

import { components } from '@atlaskit/react-select/components';

import Select from '@atlaskit/select/default';

import { token } from '@atlaskit/tokens';



import { cities } from '../common/data';



const controlStyles = cssMap({

	root: {

		minHeight: '40px',

	},

	focused: {

		boxShadow: `0 0 0 2px ${token('color.border.focused')}`,

	},

});



const _default: () => JSX.Element = () => (

	<>

		<Label htmlFor="indicators-dropdown">What city do you live in?</Label>

		<Select

			components={{

				Control: (props) => (

					<components.Control

						{...props}

						xcss={cx(controlStyles.root, props.isFocused && controlStyles.focused)}

					/>

				),

			}}

			options={cities}

		/>

	</>

);

export default _default;
SHOW MORE
Legacy: Styles Prop (Limited Support)

The styles prop is still supported for backward compatibility, but has limitations with certain CSS selectors.

What city do you live in?
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { Label } from '@atlaskit/form/label/default';

import Select from '@atlaskit/select/default';

import { token } from '@atlaskit/tokens';



import { cities } from '../common/data';



export default (): React.JSX.Element => (

	<>

		<Label htmlFor="indicators-dropdown">What city do you live in?</Label>

		<Select

			styles={{

				control: (provided, state) => ({

					...provided,

					backgroundColor: token('elevation.surface'),

					borderColor: state.isFocused ? token('color.border.selected') : token('color.border'),

				}),

			}}

			options={cities}

		/>

	</>

);
SHOW MORE
Component customization

The following components are customizable and switchable:

Clear indicator

The indicator is presented to clear the values from a multi-select. The default component is a cross. The indicator will not render when:

isClearable is false, or isMulti is false and isClearable is undefined
the select is disabled
the select has no value
the select is loading

The clear control has been intentionally removed from the tab order. It can confuse people across multiple disability cohorts and be cumbersome for sighted people who use keyboards.

Instead, the clear control is optimized for pointer interactions, like mouse click or tap. And people using a keyboard will use the DELETE key to clear contents and CTRL+A to select all.

What city do you live in?
Hobart
Melbourne
clear all
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import { type CSSProperties, Fragment, type FunctionComponent, type JSX } from 'react';



import { cssMap, cx, jsx } from '@compiled/react';



import { Label } from '@atlaskit/form/label/default';

import { Box } from '@atlaskit/primitives/compiled/box';

import Select from '@atlaskit/select/default';

import type { ClearIndicatorProps, OptionType } from '@atlaskit/select/types';

import { token } from '@atlaskit/tokens';



import { cities } from '../common/data';



const clearIndicatorStyles = cssMap({

	default: {

		paddingInline: token('space.050'),

		color: token('color.text'),

	},

	focus: {

		color: token('color.text.brand'),

	},

});



const CustomClearText: FunctionComponent = () => <Fragment>clear all</Fragment>;



const ClearIndicator = (props: ClearIndicatorProps<OptionType, true>) => {

	const {

		children = <CustomClearText />,

		getStyles,

		innerProps: { ref, ...restInnerProps },

		isFocused,

	} = props;



	return (

		<div

			{...restInnerProps}

			ref={ref}

			style={getStyles('clearIndicator', props) as CSSProperties}

		>

			<Box xcss={cx(clearIndicatorStyles.default, isFocused && clearIndicatorStyles.focus)}>

				{children}

			</Box>

		</div>

	);

};



const _default: () => JSX.Element = () => (

	<Fragment>

		<Label htmlFor="indicators-clear">What city do you live in?</Label>

		<Select

			inputId="indicators-clear"

			closeMenuOnSelect={false}

			components={{ ClearIndicator }}

			// @ts-expect-error - FUN-1770 TS2322: noUncheckedIndexedAccess diagnostics at this line

			defaultValue={[cities[4], cities[5]]}

			isMulti

			options={cities}

		/>

	</Fragment>

);

export default _default;
SHOW MORE
Dropdown indicator

The indicator for opening the Select is designed to indicate to users that this is a Select component. By default, it is a chevron pointed down, but in this example we have replaced it with an emoji.

What city do you live in?
Hobart
Melbourne
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { Label } from '@atlaskit/form/label/default';

import EmojiIcon from '@atlaskit/icon/core/emoji';

import { components } from '@atlaskit/react-select/components';

import Select from '@atlaskit/select/default';

import type { DropdownIndicatorProps, OptionType } from '@atlaskit/select/types';



import { cities } from '../common/data';



const DropdownIndicator = (props: DropdownIndicatorProps<OptionType, true>) => {

	return (

		<components.DropdownIndicator {...props}>

			<EmojiIcon label="Emoji" />

		</components.DropdownIndicator>

	);

};



export default (): React.JSX.Element => (

	<>

		<Label htmlFor="indicators-dropdown">What city do you live in?</Label>

		<Select

			inputId="indicators-dropdown"

			closeMenuOnSelect={false}

			components={{ DropdownIndicator }}

			// @ts-expect-error - FUN-1770 TS2322: noUncheckedIndexedAccess diagnostics at this line

			defaultValue={[cities[4], cities[5]]}

			isMulti

			options={cities}

		/>

	</>

);
SHOW MORE
Loading indicator

Loading indicator to be displayed in the Indicators Container when isLoading is true.

What city do you live in?
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { Label } from '@atlaskit/form/label/default';

import Select from '@atlaskit/select/default';

import type { OptionType } from '@atlaskit/select/types';



import { cities } from '../common/data';



const filterCities = (inputValue: string) =>

	cities.filter((i) => i.label.toLowerCase().includes(inputValue.toLowerCase()));



const promiseOptions = (inputValue: string) =>

	new Promise<OptionType[]>((resolve) => {

		setTimeout(() => {

			resolve(filterCities(inputValue));

		}, 1000);

	});



export default (): React.JSX.Element => {

	return (

		<>

			<Label htmlFor="indicators-loading">What city do you live in?</Label>

			<Select

				inputId="indicators-loading"

				cacheOptions

				defaultOptions

				loadOptions={promiseOptions}

			/>

		</>

	);

};
SHOW MORE
Contents
Async select
Single select
Single select clearable
Multi select
Grouped options
Appearance
Default
Subtle
Style customization
Recommended: Components API with xcss
Legacy: Styles Prop (Limited Support)
Component customization
Clear indicator
Dropdown indicator
Loading indicator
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
