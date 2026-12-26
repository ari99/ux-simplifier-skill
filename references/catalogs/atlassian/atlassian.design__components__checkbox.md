# Source

https://atlassian.design/components/checkbox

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
Checkbox
A checkbox is an input control that allows a user to select one or more options from a number of choices.
Neutral selected states

When the platform-dst-tokens-finesse feature flag is enabled, this component uses the new neutral treatment for selected states.

Examples
Code
Usage
Changelog
Motion in Early Access

Motion has been updated in Checkbox and is in Early Access. The motion updates are currently behind the feature flag: platform_design_system_selection_radial_fade.

Default

The default checkbox input includes a selected and unselected state.

Default checkbox
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { Checkbox } from '@atlaskit/checkbox/checkbox';

import __noop from '@atlaskit/ds-lib/noop';



const CheckboxDefaultExample = (): React.JSX.Element => {

	return (

		<Checkbox

			value="default checkbox"

			label="Default checkbox"

			onChange={__noop}

			name="checkbox-default"

			testId="cb-default"

		/>

	);

};



export default CheckboxDefaultExample;
SHOW MORE
Controlled

In a controlled checkbox, the checked state is managed by the React component. Set isChecked to select the checkbox and use the onChange handler to change the value.

Controlled checkbox, with props.isChecked: true
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { type ChangeEvent, useCallback, useState } from 'react';



import { Checkbox } from '@atlaskit/checkbox/checkbox';



const CheckboxControlledExample = (): React.JSX.Element => {

	const [isChecked, setIsChecked] = useState(true);

	const [onChangeResult, setOnChangeResult] = useState('true');



	const onChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {

		setIsChecked((current) => !current);

		setOnChangeResult(`${event.target.checked}`);

	}, []);



	return (

		<Checkbox

			isChecked={isChecked}

			onChange={onChange}

			label={`Controlled checkbox, with props.isChecked: ${onChangeResult}`}

			value="Controlled Checkbox"

			name="controlled-checkbox"

		/>

	);

};



export default CheckboxControlledExample;
SHOW MORE
Uncontrolled

In an uncontrolled checkbox, the checked state is managed by the DOM. Use defaultChecked to set the initial selected state.

Uncontrolled checkbox
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { Checkbox } from '@atlaskit/checkbox/checkbox';



const CheckboxUncontrolledExample = (): React.JSX.Element => (

	<Checkbox

		defaultChecked

		label="Uncontrolled checkbox"

		value="Uncontrolled checkbox"

		name="uncontrolled-checkbox"

	/>

);



export default CheckboxUncontrolledExample;
SHOW MORE
Disabled

Use isDisabled to disable a checkbox when another action has to be completed before the checkbox is usable.

Disabled checkbox
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { Checkbox } from '@atlaskit/checkbox/checkbox';



const CheckboxDisabledExample = (): React.JSX.Element => (

	<Checkbox

		isDisabled

		label="Disabled checkbox"

		value="Disabled"

		name="checkbox-disabled"

		testId="cb-disabled"

	/>

);

export default CheckboxDisabledExample;
SHOW MORE
Invalid

Use isInvalid when a user chooses an incorrect value.

By checking this box you agree to the terms and conditions
Submit
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { Fragment } from 'react';



import Button from '@atlaskit/button/default/button';

import { Checkbox } from '@atlaskit/checkbox/checkbox';

import { CheckboxField } from '@atlaskit/form/checkbox-field';

import { ErrorMessage } from '@atlaskit/form/error-message';

import Form from '@atlaskit/form/form';

import { FormFooter } from '@atlaskit/form/form-footer';



interface FormData {

	[key: string]: string;

	'checkbox-invalid': string;

}



const validateOnSubmit = (data: FormData) => {

	let errors;

	errors = requiredValidator(data, 'checkbox-invalid');

	return errors;

};



const requiredValidator = (data: FormData, key: string) => {

	if (!data[key]) {

		return {

			[key]: `Please read and accept the terms and conditions to continue.`,

		};

	}

};



const CheckboxInvalidExample = (): React.JSX.Element => {

	return (

		<Form<FormData>

			onSubmit={(data) => {

				console.log('form data', data);

				return Promise.resolve(validateOnSubmit(data));

			}}

		>

			<CheckboxField name="checkbox-invalid">

				{({ fieldProps, error }) => (

					<Fragment>

						<Checkbox

							{...fieldProps}

							label="By checking this box you agree to the terms and conditions"

							value="By checking this box you agree to the terms and conditions"

							name="checkbox-invalid"

							testId="cb-invalid"

						/>

						{error && <ErrorMessage>{error}</ErrorMessage>}

					</Fragment>

				)}

			</CheckboxField>

			<FormFooter>

				<Button type="submit">Submit</Button>

			</FormFooter>

		</Form>

	);

};



export default CheckboxInvalidExample;
SHOW MORE
Indeterminate

Use isIndeterminate to show partially checked states. The parent checkbox will be indeterminate if some, but not all child sub-options are checked. Note that the parent checkbox does not have its own state, but simply reflects the state of its children.

All projects
Design System
Jira Software
Confluence
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import { type ChangeEvent, useState } from 'react';



import { Checkbox } from '@atlaskit/checkbox/checkbox';

import { cssMap, jsx } from '@atlaskit/css';

import { Box } from '@atlaskit/primitives/compiled/box';

import { token } from '@atlaskit/tokens';



type Checkboxes = Record<string, boolean>;



const styles = cssMap({

	childCheckboxes: {

		paddingInlineStart: token('space.300'),

	},

});



const parentCheckbox = { id: 'ALL_PROJECTS', label: 'All projects' };



const childrenCheckboxes = [

	{ id: 'DESIGN_SYSTEM', label: 'Design System' },

	{ id: 'JIRA_SOFTWARE', label: 'Jira Software' },

	{ id: 'CONFLUENCE', label: 'Confluence' },

];



const getInitialCheckedItems = (): Checkboxes => {

	const initialChildCheckboxes: Checkboxes = {};

	childrenCheckboxes.forEach((child) => (initialChildCheckboxes[child.id] = false));

	return initialChildCheckboxes;

};



const IndeterminateCheckboxExample = (): JSX.Element => {

	const [childCheckboxes, setChildCheckboxes] = useState(getInitialCheckedItems());



	const getAllChildren = () => Object.keys(childCheckboxes);



	const getCheckedChildrenCount = () => getAllChildren().filter(isChildChecked).length;



	const isParentChecked = () => getCheckedChildrenCount() > 0;

	const isChildChecked = (childCheckboxId: string) => childCheckboxes[childCheckboxId];



	const isIndeterminate = () => {

		const checkedChildrenCount = getCheckedChildrenCount();

		const notAllChildrenAreChecked = checkedChildrenCount < getAllChildren().length;

		const atLeastOneChildIsChecked = checkedChildrenCount > 0;



		return atLeastOneChildIsChecked && notAllChildrenAreChecked;

	};



	const handleParentCheckboxChange = (_event: ChangeEvent<HTMLInputElement>) => {

		const newCheckedState: boolean = !isParentChecked();

		const newChildCheckboxesState: Checkboxes = {};

		getAllChildren().forEach((childCheckboxId) => {

			newChildCheckboxesState[childCheckboxId] = newCheckedState;

		});

		setChildCheckboxes(newChildCheckboxesState);

	};



	const handleChildCheckboxChange = (event: ChangeEvent<HTMLInputElement>) => {

		const { value } = event.target;

		const newCheckboxState = !isChildChecked(value);

		setChildCheckboxes({

			...childCheckboxes,

			[value]: newCheckboxState,

		});

	};



	return (

		<Box>

			<Checkbox

				isChecked={isParentChecked()}

				isIndeterminate={isIndeterminate()}

				onChange={handleParentCheckboxChange}

				label={parentCheckbox.label}

				value={parentCheckbox.id}

				testId="parent"

			/>

			<Box xcss={styles.childCheckboxes}>

				{childrenCheckboxes.map((childCheckbox, i) => (

					<Checkbox

						isChecked={isChildChecked(childCheckbox.id)}

						onChange={handleChildCheckboxChange}

						label={childCheckbox.label}

						value={childCheckbox.id}

						testId={`child-${i + 1}`}

						key={childCheckbox.id}

					/>

				))}

			</Box>

		</Box>

	);

};



export default IndeterminateCheckboxExample;
SHOW MORE
Required

Use isRequired to make the checkbox required and change the label style.

By checking this box you agree to the terms and conditions*
Submit
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { type ChangeEvent, Fragment, useState } from 'react';



import Button from '@atlaskit/button/default/button';

import { Checkbox } from '@atlaskit/checkbox/checkbox';

import { CheckboxField } from '@atlaskit/form/checkbox-field';

import Form from '@atlaskit/form/form';

import { FormFooter } from '@atlaskit/form/form-footer';



const CheckboxRequiredExample = (): React.JSX.Element => {

	const [isChecked, setIsChecked] = useState(false);



	return (

		<Form onSubmit={(formData) => console.log('form data', formData)}>

			<CheckboxField name="checkbox-required" isRequired>

				{({ fieldProps }) => {

					// Define event handler that handles both controlled component state and form state updates

					const handleChange = (event: ChangeEvent<HTMLInputElement>) => {

						// With a controlled component, we need to update the local state

						// to ensure the checkbox is updated in the UI

						setIsChecked((current) => !current);

						// Also update form state for validation and submission

						fieldProps.onChange(event);

					};



					return (

						<Fragment>

							<Checkbox

								{...fieldProps}

								label="By checking this box you agree to the terms and conditions"

								isChecked={isChecked}

								onChange={handleChange}

							/>

						</Fragment>

					);

				}}

			</CheckboxField>

			<FormFooter>

				<Button type="submit">Submit</Button>

			</FormFooter>

		</Form>

	);

};



export default CheckboxRequiredExample;
SHOW MORE
Contents
Default
Controlled
Uncontrolled
Disabled
Invalid
Indeterminate
Required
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
