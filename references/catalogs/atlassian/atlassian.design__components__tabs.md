# Source

https://atlassian.design/components/tabs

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
Tabs
Tabs are used to organize content by grouping similar information on the same page.
Neutral selected states

When the platform-dst-tokens-finesse feature flag is enabled, this component uses the new neutral treatment for selected states.

Examples
Code
Usage
Changelog
Motion in Early Access

Motion has been updated in Tabs and is in Early Access. The motion updates are currently behind the feature flag: platform-dst-motion-uplift-tab.

Default

The default form of tabs.

Tab 1
Tab 2
Tab 3
This is the content area of the first tab.
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import { type ReactNode } from 'react';



import { css, jsx } from '@compiled/react';



import Tab from '@atlaskit/tabs/tab';

import TabList from '@atlaskit/tabs/tab-list';

import TabPanel from '@atlaskit/tabs/tab-panel';

import Tabs from '@atlaskit/tabs/tabs';

import { token } from '@atlaskit/tokens';



const panelStyles = css({

	display: 'flex',

	alignItems: 'center',

	justifyContent: 'center',

	flexDirection: 'column',

	flexGrow: 1,

	backgroundColor: token('color.background.neutral'),

	borderRadius: token('radius.small'),

	color: token('color.text.subtlest'),

	font: token('font.heading.xxlarge'),

	marginBlockEnd: token('space.100'),

	marginBlockStart: token('space.200'),

	paddingBlockEnd: token('space.400'),

	paddingBlockStart: token('space.400'),

	paddingInlineEnd: token('space.400'),

	paddingInlineStart: token('space.400'),

});



export const Panel: ({

	children,

	testId,

}: {

	children: ReactNode;

	testId?: string;

}) => JSX.Element = ({ children, testId }: { children: ReactNode; testId?: string }) => (

	<div css={panelStyles} data-testid={testId}>

		{children}

	</div>

);



export default function TabsDefaultExample(): JSX.Element {

	return (

		<Tabs onChange={(index) => console.log('Selected Tab', index + 1)} id="default">

			<TabList>

				<Tab>Tab 1</Tab>

				<Tab>Tab 2</Tab>

				<Tab>Tab 3</Tab>

			</TabList>

			<TabPanel>

				<Panel>This is the content area of the first tab.</Panel>

			</TabPanel>

			<TabPanel>

				<Panel>This is the content area of the second tab.</Panel>

			</TabPanel>

			<TabPanel>

				<Panel>This is the content area of the third tab.</Panel>

			</TabPanel>

		</Tabs>

	);

}
SHOW MORE
Controlled

Tabs can be used as a controlled component.

Tab 1
Tab 2
Tab 3
This is the content area of the first tab.
Select the last tab
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import { type ReactNode, useCallback, useState } from 'react';



import { css, jsx } from '@compiled/react';



import Button from '@atlaskit/button/default/button';

import { Box } from '@atlaskit/primitives/compiled/box';

import Tab from '@atlaskit/tabs/tab';

import TabList from '@atlaskit/tabs/tab-list';

import TabPanel from '@atlaskit/tabs/tab-panel';

import Tabs from '@atlaskit/tabs/tabs';

import { type SelectedType } from '@atlaskit/tabs/types';

import { token } from '@atlaskit/tokens';



const panelStyles = css({

	display: 'flex',

	alignItems: 'center',

	justifyContent: 'center',

	flexDirection: 'column',

	flexGrow: 1,

	backgroundColor: token('color.background.neutral'),

	borderRadius: token('radius.small'),

	color: token('color.text.subtlest'),

	font: token('font.heading.xxlarge'),

	marginBlockEnd: token('space.100'),

	marginBlockStart: token('space.200'),

	paddingBlockEnd: token('space.400'),

	paddingBlockStart: token('space.400'),

	paddingInlineEnd: token('space.400'),

	paddingInlineStart: token('space.400'),

});



export const Panel: ({

	children,

	testId,

}: {

	children: ReactNode;

	testId?: string;

}) => JSX.Element = ({ children, testId }: { children: ReactNode; testId?: string }) => (

	<div css={panelStyles} data-testid={testId}>

		{children}

	</div>

);



export default function TabsControlledExample(): JSX.Element {

	const [selected, setSelected] = useState(0);



	const handleUpdate = useCallback((index: SelectedType) => setSelected(index), [setSelected]);



	return (

		<Box>

			<Tabs onChange={handleUpdate} selected={selected} id="controlled">

				<TabList>

					<Tab>Tab 1</Tab>

					<Tab>Tab 2</Tab>

					<Tab>Tab 3</Tab>

				</TabList>

				<TabPanel>

					<Panel>This is the content area of the first tab.</Panel>

				</TabPanel>

				<TabPanel>

					<Panel>This is the content area of the second tab.</Panel>

				</TabPanel>

				<TabPanel>

					<Panel>This is the content area of the third tab.</Panel>

				</TabPanel>

			</Tabs>

			<Button isDisabled={selected === 2} onClick={() => handleUpdate(2)}>

				Select the last tab

			</Button>

		</Box>

	);

}
SHOW MORE
Customizing tab
Wrapping tab

You can wrap a tab in other presentational components. In this example we have added a tooltip to each tab.

Tab 1
Tab 2
Tab 3
This is the content area of the first tab.
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import { type ReactNode } from 'react';



import { css, jsx } from '@compiled/react';



import Tab from '@atlaskit/tabs/tab';

import TabList from '@atlaskit/tabs/tab-list';

import TabPanel from '@atlaskit/tabs/tab-panel';

import Tabs from '@atlaskit/tabs/tabs';

import { token } from '@atlaskit/tokens';

import Tooltip from '@atlaskit/tooltip/Tooltip';



const panelStyles = css({

	display: 'flex',

	alignItems: 'center',

	justifyContent: 'center',

	flexDirection: 'column',

	flexGrow: 1,

	backgroundColor: token('color.background.neutral'),

	borderRadius: token('radius.small'),

	color: token('color.text.subtlest'),

	font: token('font.heading.xxlarge'),

	marginBlockEnd: token('space.100'),

	marginBlockStart: token('space.200'),

	paddingBlockEnd: token('space.400'),

	paddingBlockStart: token('space.400'),

	paddingInlineEnd: token('space.400'),

	paddingInlineStart: token('space.400'),

});



export const Panel: ({ children }: { children: ReactNode }) => JSX.Element = ({

	children,

}: {

	children: ReactNode;

}) => <div css={panelStyles}>{children}</div>;



const TooltipTab = ({ label, tooltip }: { label: string; tooltip: string }) => (

	<Tooltip content={tooltip}>

		<Tab>{label}</Tab>

	</Tooltip>

);



const TabTooltipExample: () => JSX.Element = () => (

	<Tabs id="tooltip-tabs">

		<TabList>

			<TooltipTab label="Tab 1" tooltip="Tooltip for tab 1" />

			<TooltipTab label="Tab 2" tooltip="Tooltip for tab 2" />

			<TooltipTab label="Tab 3" tooltip="Tooltip for tab 3" />

		</TabList>

		<TabPanel>

			<Panel>This is the content area of the first tab.</Panel>

		</TabPanel>

		<TabPanel>

			<Panel>This is the content area of the second tab.</Panel>

		</TabPanel>

		<TabPanel>

			<Panel>This is the content area of the third tab.</Panel>

		</TabPanel>

	</Tabs>

);



export default TabTooltipExample;
SHOW MORE
Custom tab

To customize a tab, call useTab and spread those attributes onto the custom tab.

Tab 1
Tab 2
Tab 3
This is the content area of the first tab.
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import { type ReactNode } from 'react';



import { css } from '@compiled/react';



import { cssMap, jsx } from '@atlaskit/css';

import { Box } from '@atlaskit/primitives/compiled/box';

import TabList from '@atlaskit/tabs/tab-list';

import TabPanel from '@atlaskit/tabs/tab-panel';

import Tabs from '@atlaskit/tabs/tabs';

import useTab from '@atlaskit/tabs/use-tab';

import { token } from '@atlaskit/tokens';



const styles = cssMap({

	customTab: {

		font: token('font.body.small'),

	},

});



const panelStyles = css({

	display: 'flex',

	alignItems: 'center',

	justifyContent: 'center',

	flexDirection: 'column',

	flexGrow: 1,

	backgroundColor: token('color.background.neutral'),

	borderRadius: token('radius.small'),

	color: token('color.text.subtlest'),

	font: token('font.heading.xxlarge'),

	marginBlockEnd: token('space.100'),

	marginBlockStart: token('space.200'),

	paddingBlockEnd: token('space.400'),

	paddingBlockStart: token('space.400'),

	paddingInlineEnd: token('space.400'),

	paddingInlineStart: token('space.400'),

});



export const Panel: ({ children }: { children: ReactNode }) => JSX.Element = ({

	children,

}: {

	children: ReactNode;

}) => <div css={panelStyles}>{children}</div>;



const CustomTab = ({ label }: { label: string }) => {

	const tabAttributes = useTab();



	return (

		<Box xcss={styles.customTab} {...tabAttributes}>

			{label}

		</Box>

	);

};



const TabCustomExample: () => JSX.Element = () => (

	<Tabs id="custom-tabs">

		<TabList>

			<CustomTab label="Tab 1" />

			<CustomTab label="Tab 2" />

			<CustomTab label="Tab 3" />

		</TabList>

		<TabPanel>

			<Panel>This is the content area of the first tab.</Panel>

		</TabPanel>

		<TabPanel>

			<Panel>This is the content area of the second tab.</Panel>

		</TabPanel>

		<TabPanel>

			<Panel>This is the content area of the third tab.</Panel>

		</TabPanel>

	</Tabs>

);



export default TabCustomExample;
SHOW MORE
Customizing tab panel

To customize a tab panel, call useTabPanel and spread those attributes onto the custom tab panel.

Tab 1
Tab 2
Tab 3
One

Body of tab one

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import { css, jsx } from '@compiled/react';



import { Box } from '@atlaskit/primitives/compiled/box';

import Tab from '@atlaskit/tabs/tab';

import TabList from '@atlaskit/tabs/tab-list';

import Tabs from '@atlaskit/tabs/tabs';

import useTabPanel from '@atlaskit/tabs/use-tab-panel';

import { token } from '@atlaskit/tokens';



const customPanelStyles = css({

	display: 'flex',

	alignItems: 'center',

	justifyContent: 'center',

	flexDirection: 'column',

	flexGrow: 1,

	backgroundColor: token('color.background.neutral'),

	borderRadius: token('radius.small'),

	color: token('color.text.subtlest'),

	font: token('font.heading.xxlarge'),

	marginBlockEnd: token('space.100'),

	marginBlockStart: token('space.200'),

	paddingBlockEnd: token('space.400'),

	paddingBlockStart: token('space.400'),

	paddingInlineEnd: token('space.400'),

	paddingInlineStart: token('space.400'),

});



const CustomTabPanel = ({ heading, body }: { heading: string; body: string }) => {

	const tabPanelAttributes = useTabPanel();



	return (

		<div css={customPanelStyles} {...tabPanelAttributes}>

			<Box as="span">{heading}</Box>

			<p>{body}</p>

		</div>

	);

};



const TabPanelCustomExample: () => JSX.Element = () => (

	<Tabs id="custom-panel">

		<TabList>

			<Tab>Tab 1</Tab>

			<Tab>Tab 2</Tab>

			<Tab>Tab 3</Tab>

		</TabList>

		<CustomTabPanel heading="One" body="Body of tab one" />

		<CustomTabPanel heading="Two" body="Body of tab two" />

		<CustomTabPanel heading="Three" body="Body of tab three" />

	</Tabs>

);



export default TabPanelCustomExample;
SHOW MORE
Contents
Default
Controlled
Customizing tab
Wrapping tab
Custom tab
Customizing tab panel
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
