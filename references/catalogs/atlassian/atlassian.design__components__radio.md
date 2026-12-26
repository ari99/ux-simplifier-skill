# Source

https://atlassian.design/components/radio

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
Radio group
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
Radio
A radio input allows users to select only one option from a number of choices. Radio is generally displayed in a radio group.
Neutral selected states

When the platform-dst-tokens-finesse feature flag is enabled, this component uses the new neutral treatment for selected states.

Examples
Code
Usage
Upgrade guide
Changelog
Motion in Early Access

Motion has been updated in Radio and is in Early Access. The motion updates are currently behind the feature flag: platform_design_system_selection_radial_fade.

Default

The default way to present a single option from a list.

In most situations where you want to present a list of mutually exclusive options, you will want to use a radio group.

Default radio
Disabled radio
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import noop from '@atlaskit/ds-lib/noop';

import { Box } from '@atlaskit/primitives/compiled/box';

import Radio from '@atlaskit/radio/radio';



export default function RadioDefaultExample(): React.JSX.Element {

	return (

		<Box>

			<Radio

				value="default radio"

				label="Default radio"

				name="radio-default"

				testId="radio-default"

				isChecked={true}

				onChange={noop}

			/>

			<Radio

				value="disabled radio"

				label="Disabled radio"

				name="radio-disabled"

				testId="radio-disabled"

				isChecked={false}

				isDisabled={true}

				onChange={noop}

			/>

		</Box>

	);

}
SHOW MORE
Complex radio usage

There may be some situations where you are unable to directly stack the radio inputs vertically (for example, within a table). In those situations, you can use individual Radio components rather than a RadioGroup.

	Branch	Last commit	Updated

	master	dcc0f15	14 minutes ago

	feature/dark-mode	cbc0fa3	56 minutes ago

	feature/right-to-left	69568ea	16 hours ago

	bug/type-incorrect-for-checked-prop	1159c76	yesterday
currently selected value: 1
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import { type SyntheticEvent, useCallback, useState } from 'react';



import { cssMap, jsx } from '@atlaskit/css';

import { Box } from '@atlaskit/primitives/compiled/box';

import Radio from '@atlaskit/radio/radio';

import { token } from '@atlaskit/tokens';



const styles = cssMap({

	headerCell: {

		width: 0,

	},

	radioCell: {

		width: '24px',

		paddingRight: token('space.0'),

	},

	row: {

		transition: 'background-color 200ms ease-in-out',

	},

	selectedValue: {

		marginBlock: token('space.200'),

		paddingBlockStart: token('space.100'),

		paddingInlineEnd: token('space.100'),

		paddingBlockEnd: token('space.100'),

		paddingInlineStart: token('space.100'),

		borderColor: token('color.border'),

		borderStyle: 'dashed',

		borderWidth: token('border.width'),

		color: token('color.text'),

	},

});



interface RadioOptions {

	id: number;

	value: string;

	name: string;

	description: string;

	commit: string;

	updated: string;

}



const items: Array<RadioOptions> = [

	{

		id: 1,

		value: '1',

		name: 'branch',

		description: 'master',

		commit: 'dcc0f15',

		updated: '14 minutes ago',

	},

	{

		id: 2,

		value: '2',

		name: 'branch',

		description: 'feature/dark-mode',

		commit: 'cbc0fa3',

		updated: '56 minutes ago',

	},

	{

		id: 3,

		value: '3',

		name: 'branch',

		description: 'feature/right-to-left',

		commit: '69568ea',

		updated: '16 hours ago',

	},

	{

		id: 4,

		value: '4',

		name: 'branch',

		description: 'bug/type-incorrect-for-checked-prop',

		commit: '1159c76',

		updated: 'yesterday',

	},

];



export default function RadioInputExample(): JSX.Element {

	const [value, setValue] = useState<string>('1');



	const onChange = useCallback(

		({ currentTarget: { value } }: SyntheticEvent<any>) => {

			setValue(value);

		},

		[setValue],

	);



	return (

		<Box>

			<table>

				<thead>

					<tr>

						<td css={styles.headerCell} />

						<th id="head-description">Branch</th>

						<th id="head-commit">Last commit</th>

						<th id="head-updated">Updated</th>

					</tr>

				</thead>

				<tbody>

					{items.map((item) => (

						<tr

							onClick={() => setValue(item.value)}

							key={`${item.value}${item.name}${item.id}`}

							css={styles.row}

							style={{

								backgroundColor:

									item.value === value ? token('color.background.selected') : 'transparent',

							}}

						>

							<th scope="row" css={styles.radioCell}>

								<Radio

									isChecked={item.value === value}

									onChange={onChange}

									name={item.name}

									value={item.value}

									labelId={`head-description row-${item.id}-description head-commit row-${item.id}-commit head-updated row-${item.id}-updated`}

								/>

							</th>

							<td id={`row-${item.id}-description`}>{item.description}</td>

							<td id={`row-${item.id}-commit`}>{item.commit}</td>

							<td id={`row-${item.id}-updated`}>{item.updated}</td>

						</tr>

					))}

				</tbody>

			</table>

			<Box xcss={styles.selectedValue}>currently selected value: {value}</Box>

		</Box>

	);

}
SHOW MORE
Invalid radio

Use isInvalid for situations where the selected field is invalid or incorrect. Remember to provide useful validation messages to help people understand how to proceed.

Radio group with validation
Valid
Invalid
Submit
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Button from '@atlaskit/button/default/button';

import Field from '@atlaskit/form/field';

import Form from '@atlaskit/form/form';

import { FormFooter } from '@atlaskit/form/form-footer';

import RadioGroup from '@atlaskit/radio/radio-group';

import { type OptionsPropType } from '@atlaskit/radio/types';



interface FormData {

	[key: string]: string;

	'radio-group-invalid': string;

}



const validateOnSubmit = (data: FormData) => {

	let errors;

	errors = requiredValidator(data, 'radio-group-invalid');

	return errors;

};



const requiredValidator = (data: FormData, key: string) => {

	if (data[key] === 'invalid') {

		return {

			[key]: `This field is invalid.`,

		};

	}

};



const options: OptionsPropType = [

	{ name: 'radio-group-invalid', value: 'valid', label: 'Valid' },

	{ name: 'radio-group-invalid', value: 'invalid', label: 'Invalid' },

];



export default function RadioInvalid(): React.JSX.Element {

	return (

		<Form<FormData>

			onSubmit={(data) => {

				console.log('form data', data);

				return Promise.resolve(validateOnSubmit(data));

			}}

		>

			<Field

				label="Radio group with validation"

				name="radio-group-invalid"

				defaultValue="valid"

				component={({ fieldProps }) => <RadioGroup {...fieldProps} options={options} />}

			/>

			<FormFooter>

				<Button type="submit">Submit</Button>

			</FormFooter>

		</Form>

	);

}
SHOW MORE
Required radio

Use isRequired to require users to fill out the input field before submitting the form.

Required radio group*
Red
Blue
Yellow
Green
Submit
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Button from '@atlaskit/button/default/button';

import Field from '@atlaskit/form/field';

import Form from '@atlaskit/form/form';

import { FormFooter } from '@atlaskit/form/form-footer';

import RadioGroup from '@atlaskit/radio/radio-group';

import { type OptionsPropType } from '@atlaskit/radio/types';



const colorItems: OptionsPropType = [

	{ name: 'color', value: 'red', label: 'Red' },

	{ name: 'color', value: 'blue', label: 'Blue' },

	{ name: 'color', value: 'yellow', label: 'Yellow' },

	{ name: 'color', value: 'green', label: 'Green' },

];



export default function RadioRequired(): React.JSX.Element {

	return (

		<Form<FormData> onSubmit={(formData) => console.log('form data', formData)}>

			<Field

				label="Required radio group"

				name="color"

				defaultValue=""

				isRequired

				component={({ fieldProps }) => <RadioGroup {...fieldProps} options={colorItems} />}

			/>

			<FormFooter>

				<Button type="submit">Submit</Button>

			</FormFooter>

		</Form>

	);

}
SHOW MORE
Contents
Default
Complex radio usage
Invalid radio
Required radio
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
