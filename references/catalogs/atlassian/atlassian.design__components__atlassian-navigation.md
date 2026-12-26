# Source

https://atlassian.design/components/atlassian-navigation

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
Atlassian navigation
A horizontal navigation component for Atlassian apps.
Deprecated

This package is deprecated. Use our new navigation system.

Examples
Code
Changelog
Default

A basic Atlassian navigation.

Your work
Work items
Projects
…
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { AtlassianNavigation } from '@atlaskit/atlassian-navigation/atlassian-navigation';

import { PrimaryButton } from '@atlaskit/atlassian-navigation/primary-button';

import { PrimaryDropdownButton } from '@atlaskit/atlassian-navigation/primary-dropdown-button';

import { ProductHome } from '@atlaskit/atlassian-navigation/product-home';

import { AtlassianIcon } from '@atlaskit/logo/atlassian-icon';

import { AtlassianLogo } from '@atlaskit/logo/atlassian/logo';



const AtlassianProductHome = () => <ProductHome icon={AtlassianIcon} logo={AtlassianLogo} />;



const DefaultExample = (): React.JSX.Element => (

	<AtlassianNavigation

		label="site"

		primaryItems={[

			<PrimaryButton key="your-work">Your work</PrimaryButton>,

			<PrimaryDropdownButton key="work-items">Work items</PrimaryDropdownButton>,

			<PrimaryDropdownButton key="projects">Projects</PrimaryDropdownButton>,

			<PrimaryButton key="repositories">Repositories</PrimaryButton>,

		]}

		renderProductHome={AtlassianProductHome}

	/>

);



export default DefaultExample;
SHOW MORE
Primary items
Button

Add top-level navigation items using PrimaryButton.

Explore
Work items
Services
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { AtlassianNavigation } from '@atlaskit/atlassian-navigation/atlassian-navigation';

import { PrimaryButton } from '@atlaskit/atlassian-navigation/primary-button';



const PrimaryButtonExample = (): React.JSX.Element => (

	<AtlassianNavigation

		label="site"

		renderProductHome={() => null}

		primaryItems={[

			<PrimaryButton>Explore</PrimaryButton>,

			<PrimaryButton>Work items</PrimaryButton>,

			<PrimaryButton>Services</PrimaryButton>,

		]}

	/>

);



export default PrimaryButtonExample;
SHOW MORE
Dropdown menu

Add menu items to a primary button using the PrimaryDropdownButton component.

Explore
Work items
Services
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { AtlassianNavigation } from '@atlaskit/atlassian-navigation/atlassian-navigation';

import { PrimaryDropdownButton } from '@atlaskit/atlassian-navigation/primary-dropdown-button';



const PrimaryDropdownExample = (): React.JSX.Element => (

	<AtlassianNavigation

		label="site"

		renderProductHome={() => null}

		primaryItems={[

			<PrimaryDropdownButton>Explore</PrimaryDropdownButton>,

			<PrimaryDropdownButton>Work items</PrimaryDropdownButton>,

			<PrimaryDropdownButton>Services</PrimaryDropdownButton>,

		]}

	/>

);



export default PrimaryDropdownExample;
SHOW MORE
Sections

The navigation bar is divided into two areas (primary and secondary) and several sections.

The primary area shows the app switcher first, followed by the product home logo, dropdown buttons, and the call to action button (Create).
The secondary area — on the opposite side — can contain a search bar, notification button, help button, settings icon, and user profile actions.
App home

The AppHome component displays a visual identity composed of an app logo icon, the name of the app, and additional optional text. The name is hidden when space is restricted.
This component replaces the ProductHome component for all Atlassian apps.

Jira
Hello
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { AppHome } from '@atlaskit/atlassian-navigation';

import { AtlassianNavigation } from '@atlaskit/atlassian-navigation/atlassian-navigation';

import { JiraIcon } from '@atlaskit/logo/jira-icon';



const ExampleHome = () => (

	<AppHome

		href="#"

		siteTitle="Hello"

		icon={JiraIcon}

		name="Jira"

		aria-label="Visit Jira homepage"

	/>

);



const ProductHomeExample = (): React.JSX.Element => (

	<AtlassianNavigation label="site" renderProductHome={ExampleHome} primaryItems={[]} />

);



export default ProductHomeExample;
SHOW MORE
Product home

The ProductHome component is similar to AppHome, but accepts a separate logo and icon, and optional text.
The component swaps from displaying the logo to the icon when space is restricted.

Hello
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { AtlassianNavigation } from '@atlaskit/atlassian-navigation/atlassian-navigation';

import { ProductHome } from '@atlaskit/atlassian-navigation/product-home';

import { AtlassianIcon } from '@atlaskit/logo/atlassian-icon';

import { AtlassianLogo } from '@atlaskit/logo/atlassian/logo';



const ExampleHome = () => (

	<ProductHome href="#" siteTitle="Hello" icon={AtlassianIcon} logo={AtlassianLogo} />

);



const ProductHomeExample = (): React.JSX.Element => (

	<AtlassianNavigation label="site" renderProductHome={ExampleHome} primaryItems={[]} />

);



export default ProductHomeExample;
SHOW MORE
Custom product home

Use CustomProductHome to provide a custom logo and icon with URLs. Custom logos have a default max width of 260px, but this can be overridden with the logoMaxWidth prop.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { AtlassianNavigation } from '@atlaskit/atlassian-navigation/atlassian-navigation';

import { CustomProductHome } from '@atlaskit/atlassian-navigation/custom-product-home';



import customIcon from '../shared/assets/atlassian-icon.png';

import customLogo from '../shared/assets/custom-logo-wide.png';



const CustomHome = () => (

	<CustomProductHome

		href="#"

		iconAlt="Atlassian documentation home"

		iconUrl={customIcon}

		logoAlt="Atlassian documentation home"

		logoUrl={customLogo}

		logoMaxWidth={300}

	/>

);



const CustomHomeExample = (): React.JSX.Element => (

	<AtlassianNavigation label="site" renderProductHome={CustomHome} primaryItems={[]} />

);



export default CustomHomeExample;
SHOW MORE
App switcher

To show the app switcher in the Atlassian navigation, use the renderAppSwitcher prop with the AppSwitcher component.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { AppSwitcher } from '@atlaskit/atlassian-navigation/app-switcher';

import { AtlassianNavigation } from '@atlaskit/atlassian-navigation/atlassian-navigation';



const DefaultAppSwitcher = () => <AppSwitcher tooltip="Switch to..." />;



const AppSwitcherExample = (): React.JSX.Element => (

	<AtlassianNavigation

		label="site"

		renderProductHome={() => null}

		renderAppSwitcher={DefaultAppSwitcher}

		primaryItems={[]}

	/>

);



export default AppSwitcherExample;
SHOW MORE
Create

Use the Create component to add a call to action button which is shown after all primary buttons.

Create
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { AtlassianNavigation } from '@atlaskit/atlassian-navigation/atlassian-navigation';

import { Create } from '@atlaskit/atlassian-navigation/create';

import { ProductHome } from '@atlaskit/atlassian-navigation/product-home';

import { JiraIcon } from '@atlaskit/logo/jira-icon';

import { JiraLogoCS as JiraLogo } from '@atlaskit/logo/jira/logo';



const CreateButton = () => (

	<Create

		buttonTooltip="Create a new page"

		iconButtonTooltip="Create a new page"

		text="Create"

		href="#"

	/>

);



const Home = () => <ProductHome icon={JiraIcon} logo={JiraLogo} />;



const CreateButtonExample = (): React.JSX.Element => (

	<AtlassianNavigation

		label="site"

		renderProductHome={Home}

		renderCreate={CreateButton}

		primaryItems={[]}

	/>

);



export default CreateButtonExample;
SHOW MORE
Profile

Use the Profile component to add a profile button which takes an icon/avatar component.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { AtlassianNavigation } from '@atlaskit/atlassian-navigation/atlassian-navigation';

import { Profile } from '@atlaskit/atlassian-navigation/profile';

import Avatar from '@atlaskit/avatar/avatar';



const avatarUrl =

	'data:image/png;base64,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';



const onClick = (...args: any[]) => {

	console.log('profile click', ...args);

};



const DefaultProfile = () => (

	<Profile

		icon={<Avatar size="small" src={avatarUrl} name="Atlassian account: Emil Rottmayer" />}

		onClick={onClick}

		tooltip="Your profile and settings"

	/>

);



const ProfileExample = (): React.JSX.Element => (

	<AtlassianNavigation

		label="site"

		renderProductHome={() => null}

		renderProfile={DefaultProfile}

		primaryItems={[]}

	/>

);



export default ProfileExample;
SHOW MORE
Search

Use the Search component to add a search input field to the navigation.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { useState } from 'react';



import { AtlassianNavigation } from '@atlaskit/atlassian-navigation/atlassian-navigation';

import { Search } from '@atlaskit/atlassian-navigation/search';



const SearchExample = (): React.JSX.Element => {

	const DefaultSearch = () => {

		const [value, setValue] = useState('');

		const onChange = (event: any) => {

			console.log('search clicked with value: ', event.target.value);

			setValue(event.target.value);

		};



		return (

			<Search

				onClick={onChange}

				placeholder="Search..."

				tooltip="Search"

				label="Search"

				value={value}

			/>

		);

	};



	return (

		<AtlassianNavigation

			label="site"

			renderProductHome={() => null}

			renderSearch={DefaultSearch}

			primaryItems={[]}

		/>

	);

};



export default SearchExample;
SHOW MORE
Settings

Use the Settings component to add a settings button.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { AtlassianNavigation } from '@atlaskit/atlassian-navigation/atlassian-navigation';

import { Settings } from '@atlaskit/atlassian-navigation/settings';



const DefaultSettings = () => <Settings tooltip="Product settings" />;



const SettingsExample = (): React.JSX.Element => (

	<AtlassianNavigation

		label="site"

		renderProductHome={() => null}

		renderSettings={DefaultSettings}

		primaryItems={[]}

	/>

);



export default SettingsExample;
SHOW MORE
Sign in

Use the SignIn component to add a sign in button.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { AtlassianNavigation } from '@atlaskit/atlassian-navigation/atlassian-navigation';

import { SignIn } from '@atlaskit/atlassian-navigation/sign-in';



const DefaultSignIn = () => <SignIn href="#" tooltip="Sign in" />;



const SignInExample = (): React.JSX.Element => (

	<AtlassianNavigation

		label="site"

		renderProductHome={() => null}

		renderSignIn={DefaultSignIn}

		primaryItems={[]}

	/>

);



export default SignInExample;
SHOW MORE
Help

Use the Help component to add a help button.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { AtlassianNavigation } from '@atlaskit/atlassian-navigation/atlassian-navigation';

import { Help } from '@atlaskit/atlassian-navigation/help';



const HelpButtonExample = (): React.JSX.Element => (

	<AtlassianNavigation

		label="site"

		renderProductHome={() => null}

		renderHelp={() => <Help tooltip="Get help" />}

		primaryItems={[]}

	/>

);



export default HelpButtonExample;
SHOW MORE
Notifications

Use the Notifications component to add a notifications button with an indicator.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { AtlassianNavigation } from '@atlaskit/atlassian-navigation/atlassian-navigation';

import { Notifications } from '@atlaskit/atlassian-navigation/notifications';

import { NotificationIndicator } from '@atlaskit/notification-indicator';



const NotificationsBadge = () => (

	<NotificationIndicator

		onCountUpdated={console.log}

		notificationLogProvider={Promise.resolve({}) as any}

	/>

);



const NotificationsExample = (): React.JSX.Element => (

	<AtlassianNavigation

		label="site"

		renderProductHome={() => null}

		renderNotifications={() => <Notifications badge={NotificationsBadge} tooltip="Notifications" />}

		primaryItems={[]}

	/>

);



export default NotificationsExample;
SHOW MORE
Routing

Atlassian navigation buttons extend all props from @atlaskit/button/custom-theme-button.

This includes the component prop, which allows you to pass in a custom element to render, such as the <Link> component from popular routing libraries.

import Link from '@popular/routing-library';
import { PrimaryButton } from '@atlaskit/atlassian-navigation';

// Set a custom component
<PrimaryButton component={Link}>Your Work</PrimaryButton>;
Responsive

If there are too many menu items to display on small viewports the overflowing items should collapse into a dropdown menu.

Explore
…
Create
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { AtlassianNavigation } from '@atlaskit/atlassian-navigation/atlassian-navigation';

import { Create } from '@atlaskit/atlassian-navigation/create';

import { useOverflowStatus } from '@atlaskit/atlassian-navigation/overflow';

import { PrimaryButton } from '@atlaskit/atlassian-navigation/primary-button';

import type { PrimaryButtonProps } from '@atlaskit/atlassian-navigation/primary-button/types';

import { PrimaryDropdownButton } from '@atlaskit/atlassian-navigation/primary-dropdown-button';

import type { PrimaryDropdownButtonProps } from '@atlaskit/atlassian-navigation/primary-dropdown-button/types';

import { cssMap, jsx } from '@atlaskit/css';

import ChevronDownIcon from '@atlaskit/icon/core/chevron-down';

import ButtonItem from '@atlaskit/menu/button-item';

import { Flex } from '@atlaskit/primitives/compiled/flex';

import { token } from '@atlaskit/tokens';



const styles = cssMap({

	root: {

		width: '50%',

		minWidth: '180px',

	},

});



const iconSpacingStyles = cssMap({

	space075: {

		paddingBlock: token('space.075'),

		paddingInline: token('space.075'),

	},

});



const ResponsivePrimaryButton = (props: PrimaryButtonProps) => {

	const overflowStatus = useOverflowStatus();



	return overflowStatus.isVisible ? (

		<PrimaryButton>{props.children}</PrimaryButton>

	) : (

		<ButtonItem>{props.children}</ButtonItem>

	);

};



const ResponsivePrimaryDropdownButton = (props: PrimaryDropdownButtonProps) => {

	const overflowStatus = useOverflowStatus();



	return overflowStatus.isVisible ? (

		<PrimaryDropdownButton>{props.children}</PrimaryDropdownButton>

	) : (

		<ButtonItem

			iconAfter={

				<Flex xcss={iconSpacingStyles.space075}>

					<ChevronDownIcon label="" size="small" />

				</Flex>

			}

		>

			{props.children}

		</ButtonItem>

	);

};



const OverflowMenuExample = (): React.JSX.Element => {

	return (

		<div css={styles.root}>

			<AtlassianNavigation

				label="site"

				renderProductHome={() => null}

				renderCreate={() => <Create onClick={console.log} text="Create" />}

				primaryItems={[

					<ResponsivePrimaryButton>Explore</ResponsivePrimaryButton>,

					<ResponsivePrimaryButton>Projects</ResponsivePrimaryButton>,

					<ResponsivePrimaryButton>Dashboards</ResponsivePrimaryButton>,

					<ResponsivePrimaryDropdownButton>Favorites</ResponsivePrimaryDropdownButton>,

				]}

			/>

		</div>

	);

};



export default OverflowMenuExample;
SHOW MORE
Loading
Skeleton button

Skeleton buttons are lightweight HTML button elements with CSS used as a representation of their heavier interactive counterparts.

These can be used when parts of the navigation are loaded dynamically. If the full navigation is delayed, use the skeleton loader pattern below instead.

Hello
More
Create
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React, { Fragment } from 'react';



import { AtlassianNavigation } from '@atlaskit/atlassian-navigation/atlassian-navigation';

import { ProductHome } from '@atlaskit/atlassian-navigation/product-home';

import { SkeletonCreateButton } from '@atlaskit/atlassian-navigation/skeleton-create-button';

import { SkeletonHelpButton } from '@atlaskit/atlassian-navigation/skeleton-help-button';

import { SkeletonIconButton } from '@atlaskit/atlassian-navigation/skeleton-icon-button';

import { SkeletonNotificationButton } from '@atlaskit/atlassian-navigation/skeleton-notification-button';

import { SkeletonPrimaryButton } from '@atlaskit/atlassian-navigation/skeleton-primary-button';

import { SkeletonSettingsButton } from '@atlaskit/atlassian-navigation/skeleton-settings-button';

import { SkeletonSwitcherButton } from '@atlaskit/atlassian-navigation/skeleton-switcher-button';

import { JiraIcon } from '@atlaskit/logo/jira-icon';

import { JiraLogoCS as JiraLogo } from '@atlaskit/logo/jira/logo';



import { avatarUrl } from '../shared/profile-popup';



const SkeletonCreate = () => <SkeletonCreateButton text="Create"></SkeletonCreateButton>;

const SkeletonProfileButton = () => (

	<SkeletonIconButton>

		<img src={avatarUrl} alt="Your profile and settings" />

	</SkeletonIconButton>

);

const skeletonPrimaryItems = [

	<SkeletonPrimaryButton>Home</SkeletonPrimaryButton>,

	<SkeletonPrimaryButton isDropdownButton text="Projects" />,

	<SkeletonPrimaryButton isDropdownButton isHighlighted text="Filters &amp; work items" />,

	<SkeletonPrimaryButton isDropdownButton text="Dashboards" />,

	<SkeletonPrimaryButton isDropdownButton text="Apps" testId="apps-skeleton" />,

];



const AtlassianNavigationSkeletonButtons = (): React.JSX.Element => {

	return (

		<Fragment>

			<AtlassianNavigation

				label="site"

				moreLabel="More"

				primaryItems={skeletonPrimaryItems}

				renderAppSwitcher={() => <SkeletonSwitcherButton label="switcher button" />}

				renderCreate={SkeletonCreate}

				renderProductHome={() => <ProductHome icon={JiraIcon} logo={JiraLogo} siteTitle="Hello" />}

				renderProfile={SkeletonProfileButton}

				renderSettings={() => <SkeletonSettingsButton label="settings button" />}

				renderHelp={() => <SkeletonHelpButton label="help button" />}

				renderNotifications={() => <SkeletonNotificationButton label="notifications button" />}

				testId="atlassian-navigation"

			/>

		</Fragment>

	);

};



export default AtlassianNavigationSkeletonButtons;
SHOW MORE
Skeleton loader

Use loading skeletons to reduce the perceived loading time of heavier full-page experiences.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { NavigationSkeleton } from '@atlaskit/atlassian-navigation/skeleton-base';



const InteractiveSkeletonExample = (): React.JSX.Element => {

	return (

		<NavigationSkeleton primaryItemsCount={2} secondaryItemsCount={1} shouldShowSearch={true} />

	);

};



export default InteractiveSkeletonExample;
SHOW MORE
Contents
Default
Primary items
Button
Dropdown menu
Sections
App home
Product home
Custom product home
App switcher
Create
Profile
Search
Settings
Sign in
Help
Notifications
Routing
Responsive
Loading
Skeleton button
Skeleton loader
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
