# Source

https://atlassian.design/components/textarea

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
Text area
A text area lets users enter long form text which spans over multiple lines.
Examples
Code
Usage
Changelog
Motion in Early Access

Motion has been updated in Text Area and is in Early Access. The motion updates are currently behind the feature flag: platform-dst-motion-uplift-input.

Default

The default text area.

Share your feedback
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { Label } from '@atlaskit/form/label/default';

import TextArea from '@atlaskit/textarea/text-area';



export default (): React.JSX.Element => (

	<>

		<Label htmlFor="area">Share your feedback</Label>

		<TextArea id="area" resize="auto" maxHeight="20vh" name="area" defaultValue="" />

	</>

);
SHOW MORE
Form

You'll often use text areas as a form field.

Field label
Help or instruction text goes here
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

import TextArea from '@atlaskit/textarea/text-area';



export default function TextAreaFormExample(): React.JSX.Element {

	return (

		<Form onSubmit={(formState: unknown) => console.log('form submitted', formState)}>

			<Field

				label="Field label"

				name="example-text"

				helperMessage="Help or instruction text goes here"

				component={({ fieldProps }: any) => <TextArea {...fieldProps} />}

			/>

			<FormFooter>

				<Button type="submit" appearance="primary">

					Submit

				</Button>

			</FormFooter>

		</Form>

	);

}
SHOW MORE
Validation

This is how the text area will behave within forms.

Validation displays an error message related to the restrictions of the text area.

When a user selects the text area and starts typing or changing content, the focus color will change to blue. When validating text areas in real-time, message icons switch based on the message type. For example, helper text becomes an error message when the input content doesn't meet the criteria. Error and warning messages disappear when the criteria is met.

Keep helper text as short as possible. For complex information, provide a link to more information in a new browser tab. For more help, use the messaging guidelines.

Description*
Your description will be added to the board.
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

import TextArea from '@atlaskit/textarea/text-area';



function validate(value: unknown) {

	if (value !== 'open sesame') {

		return 'This field is required. Try entering text in this field.';

	}

	return undefined;

}



export default function TextAreaFormValidationExample(): React.JSX.Element {

	const handleSubmit = (formState: { command: string }) => {

		console.log('form state', formState);

	};



	return (

		<Form onSubmit={handleSubmit} name="validation-example">

			{' '}

			<Field

				label="Description"

				isRequired

				name="command"

				validate={validate}

				defaultValue=""

				helperMessage="Your description will be added to the board."

				component={({ fieldProps }: any) => <TextArea {...fieldProps} />}

			/>

			<FormFooter>

				<Button type="submit" appearance="primary">

					Submit

				</Button>

			</FormFooter>

		</Form>

	);

}
SHOW MORE
Resize

Use the resize prop to set whether the text area expands when the user enters text that exceeds the size of the text area.

Smart

Use smart for a text area that shows all user input at once. Overflow text wraps onto a new line and expands the text area. This is the default sizing option.

Auto

Use auto for a text area that will resize horizontally and vertically.

Vertical / horizontal resize

Use vertical or horizontal for a text area that will resize either vertically only or horizontally only.

None

Use none for a text area that does not resize and uses a scroll bar if the user enters text that exceeds the size of the text area.

Resize: auto
Resize: vertical
Resize: horizontal
Resize: smart (default)
Resize: none
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import { cssMap, cx, jsx } from '@compiled/react';



import { Label } from '@atlaskit/form/label/default';

import { Box } from '@atlaskit/primitives/compiled/box';

import TextArea from '@atlaskit/textarea/text-area';



const wrapperStyles = cssMap({

	root: {

		maxWidth: '500px',

	},

});



const _default: () => JSX.Element = () => (

	<Box id="resize" xcss={cx(wrapperStyles.root)}>

		<Label htmlFor="resize-auto">Resize: auto</Label>

		<TextArea resize="auto" name="resize-auto" id="resize-auto" testId="autoResizeTextArea" />

		<Label htmlFor="resize-vertical">Resize: vertical</Label>

		<TextArea

			resize="vertical"

			name="resize-vertical"

			id="resize-vertical"

			testId="verticalResizeTextArea"

		/>

		<Label htmlFor="resize-horizontal">Resize: horizontal</Label>

		<TextArea

			resize="horizontal"

			name="resize-horizontal"

			id="resize-horizontal"

			testId="horizontalResizeTextArea"

		/>

		<Label htmlFor="resize-smart">Resize: smart (default)</Label>

		<TextArea name="resize-smart" id="resize-smart" testId="smartResizeTextArea" />

		<Label htmlFor="resize-none">Resize: none</Label>

		<TextArea resize="none" name="resize-none" id="resize-none" testId="noneResizeTextArea" />

	</Box>

);

export default _default;
SHOW MORE
Appearance
Standard

The default text area appearance.

Standard appearance
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { Label } from '@atlaskit/form/label/default';

import TextArea from '@atlaskit/textarea/text-area';



export default function TextAreaAppearanceStandard(): React.JSX.Element {

	return (

		<>

			<Label htmlFor="standard-appearance">Standard appearance</Label>

			<TextArea appearance="standard" id="standard-appearance" name="standard-appearance" />

		</>

	);

}
SHOW MORE
Subtle

A text area that's transparent until interaction or error.

Subtle appearance
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { Label } from '@atlaskit/form/label/default';

import TextArea from '@atlaskit/textarea/text-area';



export default function TextAreaAppearanceSubtle(): React.JSX.Element {

	return (

		<>

			<Label htmlFor="appearance-subtle">Subtle appearance</Label>

			<TextArea appearance="subtle" id="appearance-subtle" name="appearance-subtle" />

		</>

	);

}
SHOW MORE
Character counter

A character counter field provides real-time feedback about text length as people type, showing how many characters are remaining or have been exceeded.

Use it when there are constraints on text length, such as database limits, technical requirements, or design constraints.

View details and examples of character counters﻿
, (opens new window)
.

Contents
Default
Form
Validation
Resize
Smart
Auto
Vertical / horizontal resize
None
Appearance
Standard
Subtle
Character counter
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
