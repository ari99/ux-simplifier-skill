# Source

https://atlassian.design/components/textfield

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
Text field
A text field is an input that allows a user to write or edit text.
Examples
Code
Usage
Changelog
Motion in Early Access

Motion has been updated in Text Field and is in Early Access. The motion updates are currently behind the feature flag: platform-dst-motion-uplift-input.

Basic

A basic text field. If you use a text field outside of a form component, always use a label and associate the label to the field properly.

Field label
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { Label } from '@atlaskit/form/label/default';

import Textfield from '@atlaskit/textfield/text-field';



export default function TextFieldBasicExample(): React.JSX.Element {

	return (

		<>

			<Label htmlFor="basic-textfield">Field label</Label>

			<Textfield name="basic" id="basic-textfield" />

		</>

	);

}
SHOW MORE
Text field in a form component

You'll often use text fields as a form field, which must include a visible label.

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

import Textfield from '@atlaskit/textfield/text-field';



export default function TextFieldFormExample(): React.JSX.Element {

	return (

		<Form onSubmit={(formState: unknown) => console.log('form submitted', formState)}>

			<Field

				label="Field label"

				name="example-text"

				helperMessage="Help or instruction text goes here"

				component={({ fieldProps }: any) => <Textfield {...fieldProps} />}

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
Native

Validation can display a native error message related to the restrictions of the pattern attribute. Keep this text as short as possible. Use the writing guidelines for more help. For complicated information, provide a link to more information in a new browser tab.

Input must contain less than 20 characters*
Input must be numeric*
Input must be an email*
Password must not be empty*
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

import Textfield from '@atlaskit/textfield/text-field';



export default function TextFieldFormNativeValidationExample(): React.JSX.Element {

	return (

		<Form

			onSubmit={(formData) => console.log('form data', formData)}

			name="native-validation-example"

		>

			<Field

				label="Input must contain less than 20 characters"

				name="command"

				isRequired

				defaultValue=""

				component={({ fieldProps }) => (

					<Textfield {...fieldProps} pattern=".{0,20}" data-testid="nativeFormValidationTest" />

				)}

			/>

			<Field

				label="Input must be numeric"

				name="number"

				isRequired

				defaultValue=""

				component={({ fieldProps }) => (

					<Textfield {...fieldProps} type="number" data-testid="nativeFormValidationTestNumber" />

				)}

			/>

			<Field

				label="Input must be an email"

				name="email"

				isRequired

				defaultValue=""

				component={({ fieldProps }) => (

					<Textfield

						{...fieldProps}

						type="email"

						data-testid="nativeFormValidationTestEmail"

						autoComplete="email"

					/>

				)}

			/>

			<Field

				label="Password must not be empty"

				name="password"

				isRequired

				defaultValue=""

				component={({ fieldProps }) => (

					<Textfield

						{...fieldProps}

						type="password"

						data-testid="nativeFormValidationTestPassword"

					/>

				)}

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
Custom
Validates entering existing role*
Submit
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { Fragment, useState } from 'react';



import Button from '@atlaskit/button/default/button';

import { ErrorMessage } from '@atlaskit/form/error-message';

import Field from '@atlaskit/form/field';

import Form from '@atlaskit/form/form';

import { FormFooter } from '@atlaskit/form/form-footer';

import { MessageWrapper } from '@atlaskit/form/message-wrapper';

import { ValidMessage } from '@atlaskit/form/valid-message';

import Textfield from '@atlaskit/textfield/text-field';



export default function FormValidationExample(): React.JSX.Element {

	const [fieldValue, setFieldValue] = useState<string | undefined>('');

	const [fieldHasError, setFieldHasError] = useState(false);



	function validate(value: string | undefined) {

		setFieldValue(value);

		if (value === 'regular user') {

			setFieldHasError(false);

		} else {

			return 'INCORRECT_PHRASE';

		}

		return undefined;

	}



	const handleSubmit = (formState: { command: string }) => {

		console.log('form state', formState);

	};



	const handleBlurEvent = () => {

		if (fieldValue !== 'regular user') {

			setFieldHasError(true);

		}

	};



	return (

		<Form onSubmit={handleSubmit} name="validation-example">

			<Field

				label="Validates entering existing role"

				isRequired

				name="command"

				validate={validate}

				defaultValue=""

			>

				{({ fieldProps: { onBlur: fieldOnBlur, ...fieldProps }, meta: { valid } }: any) => (

					<Fragment>

						<Textfield

							{...fieldProps}

							testId="formValidationTest"

							onBlur={() => {

								// When defining your own onBlur handler, additionally call onBlur from the fieldProps to propagate internal field state

								handleBlurEvent();

								fieldOnBlur();

							}}

						/>

						<MessageWrapper>

							{valid && <ValidMessage>Your role is valid</ValidMessage>}

							{fieldHasError && (

								<ErrorMessage>Incorrect, try &lsquo;regular user&rsquo;</ErrorMessage>

							)}

						</MessageWrapper>

					</Fragment>

				)}

			</Field>

			<FormFooter>

				<Button type="submit" appearance="primary">

					Submit

				</Button>

			</FormFooter>

		</Form>

	);

}
SHOW MORE
Appearance
Standard

The default text field appearance.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Textfield from '@atlaskit/textfield/text-field';



export default function TextFieldAppearanceStandard(): React.JSX.Element {

	return <Textfield appearance="standard" label="Standard" />;

}
Search

Use type="search" for a search field and give the field an accessible name. Use elemBeforeInput to provide a search icon. Turn on Finesse in Styles to preview the subtler border at rest and on hover.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import { cssMap, jsx } from '@atlaskit/css';

import SearchIcon from '@atlaskit/icon/core/search';

import { Box } from '@atlaskit/primitives/compiled/box';

import Textfield from '@atlaskit/textfield/text-field';

import { token } from '@atlaskit/tokens';



const styles = cssMap({

	icon: {

		paddingInlineStart: token('space.075'),

	},

});



export default function TextFieldSearch(): JSX.Element {

	return (

		<Textfield

			type="search"

			aria-label="Search goals"

			elemBeforeInput={

				<Box xcss={styles.icon}>

					<SearchIcon label="" />

				</Box>

			}

		/>

	);

}
SHOW MORE
Subtle

A text field that's transparent until interaction or error.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Textfield from '@atlaskit/textfield/text-field';



export default function TextFieldAppearanceSubtle(): React.JSX.Element {

	return <Textfield appearance="subtle" label="Subtle" />;

}
Character counter

A character counter field provides real-time feedback about text length as people type, showing how many characters are remaining or have been exceeded.

Use it when there are constraints on text length, such as database limits, technical requirements, or design constraints.

View details and examples of character counters﻿
, (opens new window)
.

Elements before and after input

Text fields can include non-interactive elements before and after the input. This is useful for adding elements like icons into the text field.

Don’t nest interactive elements in the text field, as it will cause accessibility and focus issues.

After input
Before input
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import Avatar from '@atlaskit/avatar/avatar';

import { cssMap, jsx } from '@atlaskit/css';

import Field from '@atlaskit/form/field';

import Form from '@atlaskit/form/form';

import ErrorIcon from '@atlaskit/icon/core/status-error';

import { Box } from '@atlaskit/primitives/compiled/box';

import Textfield from '@atlaskit/textfield/text-field';

import { token } from '@atlaskit/tokens';



const elemStyles = cssMap({

	before: {

		paddingInlineStart: token('space.075'),

	},



	after: {

		paddingInlineEnd: token('space.075'),

	},

});



export default function TextFieldElementsBeforeAndAfterExample(): JSX.Element {

	return (

		<Form

			onSubmit={(formData) => console.log('form data', formData)}

			name="elements-before-and-after-example"

		>

			<Field

				label="After input"

				name="after-input"

				defaultValue=""

				component={({ fieldProps }) => (

					<Textfield

						{...fieldProps}

						elemAfterInput={

							<Box xcss={elemStyles.after}>

								<ErrorIcon label="error" />

							</Box>

						}

					/>

				)}

			/>

			<Field

				label="Before input"

				name="before-input"

				defaultValue=""

				component={({ fieldProps }) => (

					<Textfield

						{...fieldProps}

						elemBeforeInput={

							<Box xcss={elemStyles.before}>

								<Avatar size="small" borderColor="transparent" />

							</Box>

						}

					/>

				)}

			/>

		</Form>

	);

}
SHOW MORE
Customization

Use the data attributes data-ds--text-field--container and data-ds--text-field--input to customize the style of the text field container and input element.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import { css, jsx } from '@compiled/react';



import Textfield from '@atlaskit/textfield/text-field';

import { token } from '@atlaskit/tokens';



const bigFontStyles = css({

	// container style

	paddingBlockEnd: token('space.075'),

	paddingBlockStart: token('space.075'),

	paddingInlineEnd: token('space.075'),

	paddingInlineStart: token('space.075'),

	'& > [data-ds--text-field--input]': {

		// input style

		fontSize: 20,

	},

});



export default function TextFieldCustomizationExample(): JSX.Element {

	return (

		<Textfield

			aria-label="customized text field"

			css={bigFontStyles}

		/>

	);

}
SHOW MORE
Contents
Basic
Text field in a form component
Validation
Native
Custom
Appearance
Standard
Search
Subtle
Character counter
Elements before and after input
Customization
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
