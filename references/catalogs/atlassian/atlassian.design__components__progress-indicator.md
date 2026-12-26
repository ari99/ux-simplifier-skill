# Source

https://atlassian.design/components/progress-indicator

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
Progress indicator
A progress indicator shows the user where they are along the steps of a journey.
Examples
Code
Usage
Changelog
Appearance
Default

Progress indicators in the default color.

Previous
Next
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useState } from 'react';



import Button from '@atlaskit/button/default/button';

import { Inline } from '@atlaskit/primitives/compiled/inline';

import ProgressIndicator from '@atlaskit/progress-indicator/progress-dots';



const DefaultExample = (): React.JSX.Element => {

	const [selectedIndex, setSelectedIndex] = useState(0);

	const [values] = useState(['first', 'second', 'third']);



	const handlePrev = () => {

		setSelectedIndex((prevState) => prevState - 1);

	};



	const handleNext = () => {

		setSelectedIndex((prevState) => prevState + 1);

	};



	return (

		<Inline alignBlock="center" spread="space-between">

			<Button isDisabled={selectedIndex === 0} onClick={handlePrev}>

				Previous

			</Button>

			<ProgressIndicator selectedIndex={selectedIndex} values={values} />

			<Button isDisabled={selectedIndex === values.length - 1} onClick={handleNext}>

				Next

			</Button>

		</Inline>

	);

};



export default DefaultExample;
SHOW MORE
Primary

Progress indicators in the primary color.

Previous
Next
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useState } from 'react';



import Button from '@atlaskit/button/default/button';

import { Inline } from '@atlaskit/primitives/compiled/inline';

import ProgressIndicator from '@atlaskit/progress-indicator/progress-dots';



const PrimaryExample = (): React.JSX.Element => {

	const [selectedIndex, setSelectedIndex] = useState(0);

	const [values] = useState(['first', 'second', 'third']);



	const handlePrev = () => {

		setSelectedIndex((prevState) => prevState - 1);

	};



	const handleNext = () => {

		setSelectedIndex((prevState) => prevState + 1);

	};



	return (

		<Inline alignBlock="center" spread="space-between">

			<Button isDisabled={selectedIndex === 0} onClick={handlePrev}>

				Previous

			</Button>

			<ProgressIndicator appearance="primary" selectedIndex={selectedIndex} values={values} />

			<Button isDisabled={selectedIndex === values.length - 1} onClick={handleNext}>

				Next

			</Button>

		</Inline>

	);

};



export default PrimaryExample;
SHOW MORE
Help

Use the help appearance in benefit modals to indicate help.

Previous
Next
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useState } from 'react';



import Button from '@atlaskit/button/default/button';

import { Inline } from '@atlaskit/primitives/compiled/inline';

import ProgressIndicator from '@atlaskit/progress-indicator/progress-dots';



const HelpExample = (): React.JSX.Element => {

	const [selectedIndex, setSelectedIndex] = useState(0);

	const [values] = useState(['first', 'second', 'third']);



	const handlePrev = () => {

		setSelectedIndex((prevState) => prevState - 1);

	};



	const handleNext = () => {

		setSelectedIndex((prevState) => prevState + 1);

	};



	return (

		<Inline alignBlock="center" spread="space-between">

			<Button isDisabled={selectedIndex === 0} onClick={handlePrev}>

				Previous

			</Button>

			<ProgressIndicator appearance="help" selectedIndex={selectedIndex} values={values} />

			<Button isDisabled={selectedIndex === values.length - 1} onClick={handleNext}>

				Next

			</Button>

		</Inline>

	);

};



export default HelpExample;
SHOW MORE
Inverted

Use an inverted progress indicator when high contrast against a darker background color is needed.

Previous
Next
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useState } from 'react';



import Button from '@atlaskit/button/default/button';

import { cssMap } from '@atlaskit/css';

import { Inline } from '@atlaskit/primitives/compiled/inline';

import ProgressIndicator from '@atlaskit/progress-indicator/progress-dots';

import { token } from '@atlaskit/tokens';



const styles = cssMap({

	container: {

		paddingBlockStart: token('space.200'),

		paddingInlineEnd: token('space.200'),

		paddingBlockEnd: token('space.200'),

		paddingInlineStart: token('space.200'),

		backgroundColor: token('color.background.neutral.bold'),

	},

});



const InvertedExample = (): React.JSX.Element => {

	const [selectedIndex, setSelectedIndex] = useState(0);

	const [values] = useState(['first', 'second', 'third']);



	const handlePrev = () => {

		setSelectedIndex((prevState) => prevState - 1);

	};



	const handleNext = () => {

		setSelectedIndex((prevState) => prevState + 1);

	};



	return (

		<Inline alignBlock="center" spread="space-between" xcss={styles.container}>

			<Button isDisabled={selectedIndex === 0} onClick={handlePrev} appearance="primary">

				Previous

			</Button>

			<ProgressIndicator appearance="inverted" selectedIndex={selectedIndex} values={values} />

			<Button

				isDisabled={selectedIndex === values.length - 1}

				onClick={handleNext}

				appearance="primary"

			>

				Next

			</Button>

		</Inline>

	);

};



export default InvertedExample;
SHOW MORE
Size

The size of progress indicators can be medium (default), or large depending on how subtle or prominent the indicator should be.

Medium (default)

Default sized progress indicators.

Previous
Next
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useState } from 'react';



import Button from '@atlaskit/button/default/button';

import { Inline } from '@atlaskit/primitives/compiled/inline';

import ProgressIndicator from '@atlaskit/progress-indicator/progress-dots';



const MediumExample = (): React.JSX.Element => {

	const [selectedIndex, setSelectedIndex] = useState(0);

	const [values] = useState(['first', 'second', 'third']);



	const handlePrev = () => {

		setSelectedIndex((prevState) => prevState - 1);

	};



	const handleNext = () => {

		setSelectedIndex((prevState) => prevState + 1);

	};



	return (

		<Inline alignBlock="center" spread="space-between">

			<Button isDisabled={selectedIndex === 0} onClick={handlePrev}>

				Previous

			</Button>

			<ProgressIndicator selectedIndex={selectedIndex} values={values} />

			<Button isDisabled={selectedIndex === values.length - 1} onClick={handleNext}>

				Next

			</Button>

		</Inline>

	);

};



export default MediumExample;
SHOW MORE
Large

Large sized progress indicators.

Previous
Next
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useState } from 'react';



import Button from '@atlaskit/button/default/button';

import { Inline } from '@atlaskit/primitives/compiled/inline';

import ProgressIndicator from '@atlaskit/progress-indicator/progress-dots';



const LargeExample = (): React.JSX.Element => {

	const [selectedIndex, setSelectedIndex] = useState(0);

	const [values] = useState(['first', 'second', 'third']);



	const handlePrev = () => {

		setSelectedIndex((prevState) => prevState - 1);

	};



	const handleNext = () => {

		setSelectedIndex((prevState) => prevState + 1);

	};



	return (

		<Inline alignBlock="center" spread="space-between">

			<Button isDisabled={selectedIndex === 0} onClick={handlePrev}>

				Previous

			</Button>

			<ProgressIndicator selectedIndex={selectedIndex} values={values} size="large" />

			<Button isDisabled={selectedIndex === values.length - 1} onClick={handleNext}>

				Next

			</Button>

		</Inline>

	);

};



export default LargeExample;
SHOW MORE
Spacing

You can set the spacing to comfortable, cozy, or compact depending on the availability of space on the page.

Comfortable

Progress indicators with the default comfortable spacing.

Previous
Next
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useState } from 'react';



import Button from '@atlaskit/button/default/button';

import { Inline } from '@atlaskit/primitives/compiled/inline';

import ProgressIndicator from '@atlaskit/progress-indicator/progress-dots';



const ComfortableExample = (): React.JSX.Element => {

	const [selectedIndex, setSelectedIndex] = useState(0);

	const [values] = useState(['first', 'second', 'third']);



	const handlePrev = () => {

		setSelectedIndex((prevState) => prevState - 1);

	};



	const handleNext = () => {

		setSelectedIndex((prevState) => prevState + 1);

	};



	return (

		<Inline alignBlock="center" spread="space-between">

			<Button isDisabled={selectedIndex === 0} onClick={handlePrev}>

				Previous

			</Button>

			<ProgressIndicator spacing="comfortable" selectedIndex={selectedIndex} values={values} />

			<Button isDisabled={selectedIndex === values.length - 1} onClick={handleNext}>

				Next

			</Button>

		</Inline>

	);

};



export default ComfortableExample;
SHOW MORE
Cozy

Progress indicators with cozy spacing.

Previous
Next
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useState } from 'react';



import Button from '@atlaskit/button/default/button';

import { Inline } from '@atlaskit/primitives/compiled/inline';

import ProgressIndicator from '@atlaskit/progress-indicator/progress-dots';



const CozyExample = (): React.JSX.Element => {

	const [selectedIndex, setSelectedIndex] = useState(0);

	const [values] = useState(['first', 'second', 'third']);



	const handlePrev = () => {

		setSelectedIndex((prevState) => prevState - 1);

	};



	const handleNext = () => {

		setSelectedIndex((prevState) => prevState + 1);

	};



	return (

		<Inline alignBlock="center" spread="space-between">

			<Button isDisabled={selectedIndex === 0} onClick={handlePrev}>

				Previous

			</Button>

			<ProgressIndicator spacing="cozy" selectedIndex={selectedIndex} values={values} />

			<Button isDisabled={selectedIndex === values.length - 1} onClick={handleNext}>

				Next

			</Button>

		</Inline>

	);

};



export default CozyExample;
SHOW MORE
Compact

Progress indicators with compact spacing.

Previous
Next
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useState } from 'react';



import Button from '@atlaskit/button/default/button';

import { Inline } from '@atlaskit/primitives/compiled/inline';

import ProgressIndicator from '@atlaskit/progress-indicator/progress-dots';



const CompactExample = (): React.JSX.Element => {

	const [selectedIndex, setSelectedIndex] = useState(0);

	const [values] = useState(['first', 'second', 'third']);



	const handlePrev = () => {

		setSelectedIndex((prevState) => prevState - 1);

	};



	const handleNext = () => {

		setSelectedIndex((prevState) => prevState + 1);

	};



	return (

		<Inline alignBlock="center" spread="space-between">

			<Button isDisabled={selectedIndex === 0} onClick={handlePrev}>

				Previous

			</Button>

			<ProgressIndicator spacing="compact" selectedIndex={selectedIndex} values={values} />

			<Button isDisabled={selectedIndex === values.length - 1} onClick={handleNext}>

				Next

			</Button>

		</Inline>

	);

};



export default CompactExample;
SHOW MORE
Interaction

If interaction is enabled, people can navigate to the selected step by selecting the corresponding dot indicator. Once the dots are in focus, people can also navigate using the keyboard arrow keys.

Panel 1

Sit nulla est ex deserunt exercitation anim occaecat. Nostrud ullamco deserunt aute id consequat veniam incididunt duis in sint irure nisi. Mollit officia cillum Lorem ullamco minim nostrud elit officia tempor esse quis.

Previous
tab0
tab1
tab2
Next
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { type ReactNode, useState } from 'react';



import Lorem from 'react-lorem-component';



import Button from '@atlaskit/button/default/button';

import { cssMap, cx } from '@atlaskit/css';

import { Box } from '@atlaskit/primitives/compiled/box';

import { Inline } from '@atlaskit/primitives/compiled/inline';

import { Stack } from '@atlaskit/primitives/compiled/stack';

import { Text } from '@atlaskit/primitives/compiled/text';

import ProgressIndicator from '@atlaskit/progress-indicator/progress-dots';



const styles = cssMap({

	displayBlock: { display: 'block' },

	displayNone: { display: 'none' },



	page: {

		maxWidth: '840px',

		marginInline: 'auto',

	},

});



const SpreadInlineLayout = ({ children }: { children: ReactNode }) => {

	return (

		<Inline space="space.100" spread="space-between" alignBlock="center">

			{children}

		</Inline>

	);

};



const Example = (): React.JSX.Element => {

	const [selectedIndex, setSelectedIndex] = useState(0);

	const values = ['first', 'second', 'third'];



	const handlePrev = () => {

		setSelectedIndex((prevState) => prevState - 1);

	};



	const handleNext = () => {

		setSelectedIndex((prevState) => prevState + 1);

	};



	const handleSelect = ({ index: selectedIndex }: { index: number }): void => {

		setSelectedIndex(selectedIndex);

	};



	return (

		<Box xcss={styles.page}>

			<Box paddingBlock="space.400">

				{values.map((v, i) => {

					const selected = i === selectedIndex;

					const panelId = `custom-panel${i}`;



					return (

						<Box

							aria-hidden={!selected}

							aria-labelledby={`tab${i}`}

							key={v}

							id={panelId}

							role="tabpanel"

						>

							<Stack

								space="space.100"

								xcss={cx(styles.displayBlock, !selected && styles.displayNone)}

							>

								<Text as="strong">Panel {i + 1}</Text>

								<Lorem count={1} />

							</Stack>

						</Box>

					);

				})}

			</Box>

			<SpreadInlineLayout>

				<Button isDisabled={selectedIndex === 0} onClick={handlePrev}>

					Previous

				</Button>

				<ProgressIndicator

					onSelect={handleSelect}

					ariaControls="custom-panel"

					selectedIndex={selectedIndex}

					values={values}

				/>

				<Button isDisabled={selectedIndex === values.length - 1} onClick={handleNext}>

					Next

				</Button>

			</SpreadInlineLayout>

		</Box>

	);

};



export default Example;
SHOW MORE
Contents
Appearance
Default
Primary
Help
Inverted
Size
Medium (default)
Large
Spacing
Comfortable
Cozy
Compact
Interaction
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
