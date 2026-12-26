# Source

https://atlassian.design/components/inline-edit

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
Inline editable text field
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
Inline edit
An inline edit displays a custom input component that switches between reading and editing on the same page.
Examples
Code
Usage
Upgrade guide
Changelog
Default

Inline edit is a wrapper around a custom input component such as a text field. It starts in a read-only view called readView and people can activate the field to edit it.

To prevent an inconsistent transition between read and edit mode, pass in custom readView and editView as props. Not doing this will result in a buggy user experience where the inline edit views do not align.

You can use various types of input fields such as text area and select. The appearance of the inline edit will vary depending on the input component it is used with.

Text field

If you need a standard editable text field with the views already set up, consider using inline editable textfield.

Team name
Pyxis
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useState } from 'react';



import { cssMap } from '@atlaskit/css';

import InlineEdit from '@atlaskit/inline-edit/inline-edit';

import { Box } from '@atlaskit/primitives/compiled/box';

import Textfield from '@atlaskit/textfield/text-field';

import { token } from '@atlaskit/tokens';



/*

  As inline edit allows for a custom input component, styling of `ReadViewContainer` needs to be shipped with the component.

  This keeps `editView` and `readView` components aligned when switching between the two. In this particular case, these

  styles ensure `readView` is in sync with the TextField.

  */

const readViewContainerStyles = cssMap({

	root: {

		font: token('font.body'),

		paddingBlock: token('space.100'),

		paddingInline: token('space.075'),

		wordBreak: 'break-word',

	},

});



const InlineEditDefaultExample = (): React.JSX.Element => {

	const initialValue = 'Default team name value';

	const [editValue, setEditValue] = useState('Pyxis');



	return (

		<Box paddingInlineStart="space.100" paddingInlineEnd="space.600">

			<InlineEdit

				defaultValue={editValue}

				inputLabel="Team name"

				valueLabel={editValue || initialValue}

				editView={({ errorMessage, ...fieldProps }) => <Textfield {...fieldProps} autoFocus />}

				readView={() => (

					<Box xcss={readViewContainerStyles.root} testId="read-view">

						{editValue || initialValue}

					</Box>

				)}

				onConfirm={(value) => setEditValue(value)}

			/>

		</Box>

	);

};



export default InlineEditDefaultExample;
SHOW MORE
Text area

The text area example uses keepEditViewOpenOnBlur. When set to true, inline edit stays in editing when blurred (when the user clicks or moves away). This is recommended for larger areas of text to help prevent people from accidentally discarding or saving their unfinished work.

Send feedback
Tell us about your experience
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useState } from 'react';



import { cssMap } from '@atlaskit/css';

import InlineEdit from '@atlaskit/inline-edit/inline-edit';

import { Box } from '@atlaskit/primitives/compiled/box';

import TextArea from '@atlaskit/textarea/text-area';

import { token } from '@atlaskit/tokens';



const containerStyles = cssMap({

	root: {

		paddingBlockStart: token('space.100'),

		paddingInlineEnd: token('space.100'),

		paddingBlockEnd: token('space.600'),

		width: '70%',

	},

});



const readViewContainerStyles = cssMap({

	root: {

		font: token('font.body'),

		minHeight: '4em' as any,

		paddingBlockStart: token('space.075'),

		paddingInlineEnd: token('space.075'),

		paddingBlockEnd: token('space.075'),

		paddingInlineStart: token('space.075'),

		wordBreak: 'break-word',

	},

});



const InlineEditCustomTextareaExample = (): React.JSX.Element => {

	const initialValue = 'Tell us about your experience';

	const [editValue, setEditValue] = useState('');

	return (

		<Box xcss={containerStyles.root}>

			<InlineEdit

				defaultValue={editValue}

				inputLabel="Send feedback"

				valueLabel={editValue || initialValue}

				editView={({ errorMessage, ...fieldProps }, ref) => (

					// @ts-ignore - textarea does not pass through ref as a prop

					<TextArea {...fieldProps} ref={ref} />

				)}

				readView={() => <Box xcss={readViewContainerStyles.root}>{editValue || initialValue}</Box>}

				onConfirm={setEditValue}

				keepEditViewOpenOnBlur

				readViewFitContainerWidth

			/>

		</Box>

	);

};



export default InlineEditCustomTextareaExample;
SHOW MORE
Select
Skills required
Select skills
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import { useState } from 'react';



import { cssMap, jsx } from '@atlaskit/css';

import InlineEdit from '@atlaskit/inline-edit/inline-edit';

import { Box } from '@atlaskit/primitives/compiled/box';

import Select from '@atlaskit/select/default';

import type { OptionType, ValueType } from '@atlaskit/select/types';

import Group from '@atlaskit/tag-group/tag-group';

import Tag from '@atlaskit/tag/removable-tag';

import { token } from '@atlaskit/tokens';



const containerStyles = cssMap({

	root: {

		paddingBlockStart: token('space.100'),

		paddingInlineEnd: token('space.100'),

		paddingBlockEnd: token('space.600'),

	},

});



const readViewContainerStyles = cssMap({

	root: {

		font: token('font.body'),

		paddingBlock: token('space.100'),

		paddingInline: token('space.075'),

	},

});



const editViewContainerStyles = cssMap({

	root: {

		position: 'relative',

	},

});



const tagGroupContainerStyles = cssMap({

	root: {

		paddingBlockStart: token('space.050'),

		paddingInlineEnd: token('space.050'),

		paddingBlockEnd: token('space.050'),

		paddingInlineStart: token('space.050'),

	},

});

const selectOptions = [

	{ label: 'CSS', value: 'CSS' },

	{ label: 'Design', value: 'Design' },

	{ label: 'HTML', value: 'HTML' },

	{ label: 'Javascript', value: 'Javascript' },

	{ label: 'User experience', value: 'User experience' },

	{ label: 'User research', value: 'User research' },

];



const InlineEditCustomSelectExample: () => JSX.Element = () => {

	const [editValue, setEditValue] = useState<ValueType<OptionType, true>>([]);

	const inlineEditLabel = 'Skills required';

	const selectLabel = 'Select skills';



	const onConfirm = (value: ValueType<OptionType, true>) => {

		if (!value) {

			return;

		}



		setEditValue(value);

	};



	return (

		<Box xcss={containerStyles.root}>

			<InlineEdit<ValueType<OptionType, true>>

				defaultValue={editValue}

				inputLabel={inlineEditLabel}

				valueLabel={editValue.length > 0 ? inlineEditLabel : selectLabel}

				editView={(fieldProps) => (

					<Box xcss={editViewContainerStyles.root}>

						<Select {...fieldProps} options={selectOptions} isMulti autoFocus openMenuOnFocus />

					</Box>

				)}

				readView={() =>

					editValue && editValue.length === 0 ? (

						<Box xcss={readViewContainerStyles.root}>{selectLabel}</Box>

					) : (

						<Box xcss={tagGroupContainerStyles.root}>

							<Group label="Selected skills">

								{editValue &&

									editValue.map((option: OptionType) => (

										<Tag text={option.label} key={option.label} />

									))}

							</Group>

						</Box>

					)

				}

				onConfirm={onConfirm}

			/>

		</Box>

	);

};



export default InlineEditCustomSelectExample;
SHOW MORE
Custom text

When using a text field, the font size can be made larger. You can also change the line height.

Default value
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import { useState } from 'react';



import { css, cssMap, jsx } from '@compiled/react';



import InlineEdit from '@atlaskit/inline-edit/inline-edit';

import { Box } from '@atlaskit/primitives/compiled/box';

import Textfield from '@atlaskit/textfield/text-field';

import { token } from '@atlaskit/tokens';



const readViewContainerStyles = cssMap({

	root: {

		font: token('font.heading.large'),

		paddingBlock: token('space.100'),

		paddingInline: token('space.075'),

		wordBreak: 'break-word',

	},

});



const textFieldStyles = css({

	'& > [data-ds--text-field--input]': {

		font: token('font.heading.large'),

	},

});



const InlineEditExample: () => JSX.Element = () => {

	const initialValue = 'Enter text';

	const [editValue, setEditValue] = useState('Default value');



	return (

		<Box padding="space.100">

			<InlineEdit

				defaultValue={editValue}

				valueLabel={editValue || initialValue}

				editView={({ errorMessage, ...fieldProps }) => (

					<Textfield {...fieldProps} autoFocus css={textFieldStyles} />

				)}

				readView={() => (

					<Box xcss={readViewContainerStyles.root} testId="read-view">

						{editValue || initialValue}

					</Box>

				)}

				onConfirm={(value) => {

					setEditValue(value);

				}}

			/>

		</Box>

	);

};



export default InlineEditExample;
SHOW MORE
No action buttons

Action buttons include a confirm (checkmark) and a cancel (cross) button. These indicate the completion of editing and the cancellation of editing respectively.

Use hideActionButtons to remove the buttons and leave the field by itself. Use this when the action buttons obstruct other contents below. For example, on mobile devices.

If there's no obstruction, keep action buttons for accessibility purposes. The contents in the field are saved when the user navigates away from the element, but this isn't immediately obvious on its' own.

Postcode
94538
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useState } from 'react';



import InlineEditableTextfield from '@atlaskit/inline-edit/inline-editable-textfield';

import { Box } from '@atlaskit/primitives/compiled/box';



const InlineEditNoActionsExample = (): React.JSX.Element => {

	const placeholderLabel = 'Initial postcode value';

	const [editValue, setEditValue] = useState('94538');



	return (

		<Box paddingInline="space.100" paddingBlockStart="space.100" paddingBlockEnd="space.600">

			<InlineEditableTextfield

				testId="editable-text-field"

				defaultValue={editValue}

				inputLabel="Postcode"

				valueLabel={editValue || placeholderLabel}

				onConfirm={(value) => setEditValue(value)}

				placeholder={placeholderLabel}

				hideActionButtons

			/>

		</Box>

	);

};

export default InlineEditNoActionsExample;
SHOW MORE
Start with edit view

Inline edit starts in readView by default. You must click into the field to start editing.

Use startWithEditViewOpen to set it to start in editView instead.

Team name
Pyxis
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useState } from 'react';



import InlineEditableTextfield from '@atlaskit/inline-edit/inline-editable-textfield';

import { Box } from '@atlaskit/primitives/compiled/box';



const InlineEditStartEditExample = (): React.JSX.Element => {

	const placeholderLabel = 'Initial Team name value';

	const [editValue, setEditValue] = useState('Pyxis');



	return (

		<Box paddingInline="space.100" paddingBlockStart="space.100" paddingBlockEnd="space.600">

			<InlineEditableTextfield

				testId="editable-text-field"

				defaultValue={editValue}

				inputLabel="Team name"

				valueLabel={editValue || placeholderLabel}

				onConfirm={(value) => setEditValue(value)}

				placeholder={placeholderLabel}

				startWithEditViewOpen

			/>

		</Box>

	);

};

export default InlineEditStartEditExample;
SHOW MORE
Validation

Validation displays an error message related to the restrictions of the inline edit.

These error and warning messages disappear when the criteria is met.

Try to keep the helper text as short as possible. For complex information, provide a link to more information in a new browser tab (see messaging guidelines for more information).

Clear field
Description
Default description value
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useEffect, useState } from 'react';



import Button from '@atlaskit/button/default/button';

import { cssMap } from '@atlaskit/css';

import ErrorIcon from '@atlaskit/icon/core/status-error';

import InlineDialog from '@atlaskit/inline-dialog/inline-dialog';

import InlineEdit from '@atlaskit/inline-edit/inline-edit';

import { Box } from '@atlaskit/primitives/compiled/box';

import TextField from '@atlaskit/textfield/text-field';

import { token } from '@atlaskit/tokens';



const containerStyles = cssMap({

	root: {

		paddingBlockStart: token('space.100'),

		paddingInlineEnd: token('space.100'),

		paddingBlockEnd: token('space.600'),

		width: '50%',

	},

});



const errorIconContainerStyles = cssMap({

	root: {

		paddingInlineEnd: token('space.075'),

		lineHeight: '100%' as any,

	},

});



const readViewContainerStyles = cssMap({

	root: {

		display: 'flex',

		font: token('font.body'),

		maxWidth: '100%',

		paddingBlock: token('space.100'),

		paddingInline: token('space.075'),

		wordBreak: `break-word`,

	},

});



const InlineEditValidationExample = (): React.JSX.Element => {

	const initialValue = 'Initial description value';

	const [editValue, setEditValue] = useState('Default description value');



	let validateValue = '';

	let validateTimeoutId: number | undefined;



	useEffect(() => {

		return () => {

			if (validateTimeoutId) {

				window.clearTimeout(validateTimeoutId);

			}

		};

	});



	const validate = (value: string) => {

		validateValue = value;

		return new Promise<{ value: string; error: string } | undefined>((resolve) => {

			validateTimeoutId = window.setTimeout(() => {

				if (value.length <= 6) {

					resolve({

						value,

						error: 'Enter a description greater than 6 characters',

					});

				}

				resolve(undefined);

			}, 100);

		}).then((validateObject) => {

			if (validateObject && validateObject.value === validateValue) {

				return validateObject.error;

			}

			return undefined;

		});

	};



	const clearInlineEditContent = () => {

		setEditValue('');

	};



	return (

		<Box xcss={containerStyles.root}>

			<Button testId="clear-button" onClick={clearInlineEditContent}>

				Clear field

			</Button>

			<InlineEdit

				defaultValue={editValue}

				inputLabel="Description"

				valueLabel={editValue || initialValue}

				editView={({ errorMessage, ...fieldProps }) => (

					<InlineDialog

						isOpen={fieldProps.isInvalid}

						content={<Box id="error-message">{errorMessage}</Box>}

						placement="right"

					>

						<TextField

							testId="edit-view"

							{...fieldProps}

							elemAfterInput={

								fieldProps.isInvalid && (

									<Box xcss={errorIconContainerStyles.root}>

										<ErrorIcon label="error" color={token('color.icon.danger')} />

									</Box>

								)

							}

							autoFocus

						/>

					</InlineDialog>

				)}

				readView={() => (

					<Box xcss={readViewContainerStyles.root} testId="read-view">

						{editValue}

					</Box>

				)}

				onConfirm={(value) => setEditValue(value)}

				validate={validate}

			/>

		</Box>

	);

};



export default InlineEditValidationExample;
SHOW MORE
Required field

Set isRequired when an inline edit field needs to be filled out to continue.

Description*
Default description value
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useState } from 'react';



import InlineEditableTextfield from '@atlaskit/inline-edit/inline-editable-textfield';

import { Box } from '@atlaskit/primitives/compiled/box';



const InlineEditRequiredFieldExample = (): React.JSX.Element => {

	const placeholderLabel = 'Initial description value';

	const [editValue, setEditValue] = useState('Default description value');



	return (

		<Box paddingInline="space.100" paddingBlockStart="space.100" paddingBlockEnd="space.600">

			<InlineEditableTextfield

				testId="editable-text-field"

				defaultValue={editValue}

				inputLabel="Description"

				valueLabel={editValue || placeholderLabel}

				onConfirm={(value) => setEditValue(value)}

				placeholder={placeholderLabel}

				isRequired

			/>

		</Box>

	);

};

export default InlineEditRequiredFieldExample;
SHOW MORE
Stateless

In a stateless inline edit, you can manage the checked state of the input by using the isEditing prop.

This requires the setEditing handler to control the state value that you pass into the isEditing prop.

Description
Confirm
Cancel
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useState } from 'react';



import { cssMap } from '@atlaskit/css';

import InlineEdit from '@atlaskit/inline-edit/inline-edit';

import { Box } from '@atlaskit/primitives/compiled/box';

import Textfield from '@atlaskit/textfield/text-field';

import { token } from '@atlaskit/tokens';



const containerStyles = cssMap({

	root: {

		paddingBlockStart: token('space.100'),

		paddingInlineEnd: token('space.100'),

		paddingBlockEnd: token('space.600'),

	},

});



const readViewContainerStyles = cssMap({

	root: {

		display: 'flex',

		font: token('font.body'),

		maxWidth: '100%',

		paddingBlock: token('space.100'),

		paddingInline: token('space.075'),

		wordBreak: 'break-word',

	},

});



const InlineEditStatelessExample = (): React.JSX.Element => {

	const initialValue = 'Initial description value';

	const [editValue, setEditValue] = useState('Default description value');

	const [isEditing, setEditing] = useState(true);



	return (

		<Box xcss={containerStyles.root}>

			<InlineEdit

				defaultValue={editValue}

				inputLabel="Description"

				valueLabel={editValue || initialValue}

				isEditing={isEditing}

				editView={({ errorMessage, ...fieldProps }) => <Textfield {...fieldProps} autoFocus />}

				readView={() => (

					<Box xcss={readViewContainerStyles.root} testId="read-view">

						{editValue}

					</Box>

				)}

				onCancel={() => setEditing(false)}

				onConfirm={(value: string) => {

					setEditValue(value);

					setEditing(false);

				}}

				onEdit={() => setEditing(true)}

			/>

		</Box>

	);

};



export default InlineEditStatelessExample;
SHOW MORE
Contents
Default
Text field
Text area
Select
Custom text
No action buttons
Start with edit view
Validation
Required field
Stateless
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
