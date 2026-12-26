# Source

https://atlassian.design/components/toggle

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
Toggle
A toggle is used to view or switch between enabled or disabled states.
Examples
Code
Usage
Changelog
Motion in Early Access

Motion has been updated in toggle and is in Early Access. The motion updates are currently behind the feature flag: platform_design_system_toggle_motion.

Size
Default

The default form of a toggle. For pages with lots of toggles, use the default size.

Allow pull requests
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Toggle from '@atlaskit/toggle/toggle';



import { Label } from './label';



export default function Example(): React.JSX.Element {

	return (

		<>

			<Label htmlFor="toggle-default">Allow pull requests</Label>

			<Toggle id="toggle-default" />

		</>

	);

}
SHOW MORE
Large

To call attention to a specific action, use a large toggle.

Allow pull requests
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Toggle from '@atlaskit/toggle/toggle';



import { Label } from './label';



export default function Example(): React.JSX.Element {

	return (

		<>

			<Label htmlFor="toggle-large">Allow pull requests</Label>

			<Toggle id="toggle-large" size="large" />

		</>

	);

}
SHOW MORE
Disabled

When a selection has already been made outside of the current context that negates the need for the toggle, you could use the disabled state.

Allow pull requests
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Toggle from '@atlaskit/toggle/toggle';



import { Label } from './label';



export default function Example(): React.JSX.Element {

	return (

		<>

			<Label htmlFor="toggle-disabled">Allow pull requests</Label>

			<Toggle id="toggle-disabled" isDisabled defaultChecked />

		</>

	);

}
SHOW MORE
Tooltips

To add an extra hint about what will happen when people interact with a toggle, use a tooltip.

Allow pull requests
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useState } from 'react';



import Toggle from '@atlaskit/toggle/toggle';

import Tooltip from '@atlaskit/tooltip/Tooltip';



import { Label } from './label';



export default function Example(): React.JSX.Element {

	const [isAllowed, setIsAllowed] = useState(false);



	return (

		<>

			<Label htmlFor="toggle-tooltip">Allow pull requests</Label>



			<Tooltip content={isAllowed ? 'Disable pull requests' : 'Enable pull requests'}>

				<Toggle id="toggle-tooltip" onChange={() => setIsAllowed((prev) => !prev)} />

			</Tooltip>

		</>

	);

}
SHOW MORE
Checked

Set the initial checked value using defaultChecked (this is optional, by default it will be set as false if not provided). After that point, the checked value is controlled by the component. Provide an onChange handler to be notified of checked value changes.

Allow pull requests
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Toggle from '@atlaskit/toggle/toggle';



import { Label } from './label';



export default function Example(): React.JSX.Element {

	return (

		<>

			<Label htmlFor="toggle-default-checked">Allow pull requests</Label>

			<Toggle id="toggle-default-checked" defaultChecked />

		</>

	);

}
SHOW MORE
Stateless

In a stateless toggle, manage the checked state of the input by providing the isChecked prop. This requires an onChange handler to control the state value that you pass into the isChecked prop.

Allow pull requests
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useState } from 'react';



import Toggle from '@atlaskit/toggle/toggle';



import { Label } from './label';



export default function Example(): React.JSX.Element {

	const [isChecked, setIsChecked] = useState(false);



	return (

		<>

			<Label htmlFor="toggle-controlled">Allow pull requests</Label>



			<Toggle

				id="toggle-controlled"

				onChange={() => setIsChecked((prev) => !prev)}

				isChecked={isChecked}

			/>

		</>

	);

}
SHOW MORE
Loading

To handle async actions where the toggle's state is being fetched or updated asynchronously, you can set the loading state by providing the isLoading prop. This is only available in a stateless toggle.

Allow pull requests
, Loading
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useState } from 'react';



import Toggle from '@atlaskit/toggle/toggle';



import { Label } from './label';



export default function Example(): React.JSX.Element {

	const [isChecked, setIsChecked] = useState(false);



	return (

		<>

			<Label htmlFor="toggle-controlled">Allow pull requests</Label>



			<Toggle

				id="toggle-controlled"

				onChange={() => setIsChecked((prev) => !prev)}

				isChecked={isChecked}

				isLoading={true}

			/>

		</>

	);

}
SHOW MORE
Labeled

It's better to include a visible label with the toggle. When there isn't a visible label that you can pair toggle with, use the label prop to tell people who use assistive technology what the toggle is for.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Toggle from '@atlaskit/toggle/toggle';



export default function Example(): React.JSX.Element {

	return (

		<>

			<Toggle id="toggle-default" label="Allow pull request" />

		</>

	);

}
SHOW MORE
Contents
Size
Default
Large
Disabled
Tooltips
Checked
Stateless
Loading
Labeled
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
