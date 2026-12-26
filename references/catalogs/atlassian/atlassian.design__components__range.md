# Source

https://atlassian.design/components/range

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
Range
A range lets users choose an approximate value on a slider.
Examples
Code
Usage
Changelog
Default

The default form of a range.

Adjust volume
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { Label } from '@atlaskit/form/label/default';

import Range from '@atlaskit/range/range';



const RangeDefaultExample = (): React.JSX.Element => (

	<>

		<Label htmlFor="range-input">Adjust volume</Label>

		<Range id="range-input" step={1} min={1} max={100} />

	</>

);



export default RangeDefaultExample;
SHOW MORE
Form

Range used with the form component.

Adjust brightness
Move the slider to set your preferred brightness level, then press submit.
Submit
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Button from '@atlaskit/button/default/button';

import Form from '@atlaskit/form/form';

import { FormFooter } from '@atlaskit/form/form-footer';

import { HelperMessage } from '@atlaskit/form/helper-message';

import { RangeField } from '@atlaskit/form/range-field';

import Range from '@atlaskit/range/range';



export default function TextFieldFormExample(): React.JSX.Element {

	return (

		<Form onSubmit={(formState: unknown) => console.log('form submitted', formState)}>

			<RangeField label="Adjust brightness" name="example-text" defaultValue={50}>

				{({ fieldProps }) => (

					<>

						<Range {...fieldProps} />

						<HelperMessage>

							Move the slider to set your preferred brightness level, then press submit.

						</HelperMessage>

					</>

				)}

			</RangeField>

			<FormFooter>

				<Button type="submit" appearance="primary">

					Submit

				</Button>

			</FormFooter>

		</Form>

	);

}
SHOW MORE
Controlled

In a controlled range, the state is managed by the React component. Use the onChange handler to set the value.

The current value is: 50

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useState } from 'react';



import Range from '@atlaskit/range/range';



const RangeControlledExample = (): React.JSX.Element => {

	const [value, setValue] = useState(50);



	return (

		<>

			<Range

				aria-label="controlled range"

				step={1}

				value={value}

				onChange={(value) => setValue(value)}

			/>

			<p>The current value is: {value}</p>

		</>

	);

};



export default RangeControlledExample;
SHOW MORE
Uncontrolled

In an uncontrolled range, the state is managed by the DOM.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Range from '@atlaskit/range/range';



const RangeUncontrolledExample = (): React.JSX.Element => {

	return (

		<Range

			aria-label="uncontrolled range"

			step={1}

			onChange={(value) => console.log('new value', value)}

		/>

	);

};



export default RangeUncontrolledExample;
SHOW MORE
Disabled

Set isDisabled to disable a range when another action has to be completed before the range is usable.

Avoid using disabled UI where possible. This can cause accessibility problems, because disabled UI does not give enough information about what went wrong and how to proceed.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Range from '@atlaskit/range/range';



const RangeDisabledExample = (): React.JSX.Element => {

	return <Range aria-label="disabled range" isDisabled step={1} min={1} max={100} />;

};



export default RangeDisabledExample;
Contents
Default
Form
Controlled
Uncontrolled
Disabled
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
