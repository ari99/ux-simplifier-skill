# Source

https://atlassian.design/components/side-navigation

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
Side navigation
A highly composable side navigation component that supports nested views.
Deprecated

This package is deprecated. Use our new navigation system.

Examples
Code
Usage
Changelog
Default

This side navigation example shows all of the components and items composed together.

NXTGen Industries
Next-gen service desk
Filters
Queues view
Settings
Your work
Your customers
You're in a next-gen project

Give feedback ∙ Learn more

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import FilterIcon from '@atlaskit/icon/core/filter';

import FolderClosedIcon from '@atlaskit/icon/core/folder-closed';

import GlobeIcon from '@atlaskit/icon/core/globe';

import LightbulbIcon from '@atlaskit/icon/core/lightbulb';

import PagesIcon from '@atlaskit/icon/core/pages';

import PersonIcon from '@atlaskit/icon/core/person';

import SettingsIcon from '@atlaskit/icon/core/settings';

import { ButtonItem } from '@atlaskit/side-navigation/button-item';

import { LinkItem } from '@atlaskit/side-navigation/link-item';

import { NavigationFooter } from '@atlaskit/side-navigation/navigation-footer';

import { NavigationHeader } from '@atlaskit/side-navigation/navigation-header';

import { NestableNavigationContent } from '@atlaskit/side-navigation/nestable-navigation-content';

import { NestingItem } from '@atlaskit/side-navigation/nesting-item';

import { Section } from '@atlaskit/side-navigation/section';

import { SideNavigation } from '@atlaskit/side-navigation/side-navigation';



import AppFrame from '../common/app-frame';

import SampleFooter from '../common/sample-footer';

import SampleHeader from '../common/sample-header';



const BasicExample = (): React.JSX.Element => {

	return (

		<AppFrame shouldHideAppBar>

			<SideNavigation label="project" testId="side-navigation">

				<NavigationHeader>

					<SampleHeader />

				</NavigationHeader>

				<NestableNavigationContent initialStack={[]} testId="nestable-navigation-content">

					<Section isList>

						<NestingItem

							id="filters"

							testId="filter-nesting-item"

							title="Filters"

							iconBefore={<FilterIcon label="" />}

							iconAfter={<LightbulbIcon label="" />}

						>

							<Section>

								<ButtonItem>Search work items</ButtonItem>

							</Section>

							<Section title="Starred" isList>

								<ButtonItem>Everything for me</ButtonItem>

								<ButtonItem>My open work items</ButtonItem>

								<ButtonItem>Reported by me</ButtonItem>

							</Section>

							<Section hasSeparator title="Other" isList>

								<ButtonItem>All work items</ButtonItem>

								<ButtonItem>Open work items</ButtonItem>

								<ButtonItem>Created recently</ButtonItem>

								<ButtonItem>Resolved recently</ButtonItem>

							</Section>

							<Section hasSeparator>

								<ButtonItem>View all filters</ButtonItem>

							</Section>

						</NestingItem>

						<NestingItem

							id="queues"

							isSelected

							title="Queues view"

							iconBefore={<PagesIcon label="" />}

						>

							<Section title="Queues" isList>

								<ButtonItem>Untriaged</ButtonItem>

								<ButtonItem>My feature work</ButtonItem>

								<ButtonItem>My bugfix work</ButtonItem>

								<ButtonItem>Signals</ButtonItem>

								<ButtonItem>Assigned to me</ButtonItem>

							</Section>

							<Section hasSeparator>

								<ButtonItem>New queue</ButtonItem>

							</Section>

						</NestingItem>

						<NestingItem

							id="settings"

							iconBefore={<SettingsIcon label="" />}

							title="Settings"

							testId="settings-nesting-item"

						>

							<Section>

								<NestingItem

									iconBefore={<GlobeIcon label="" />}

									id="language-menu"

									title="Language settings"

								>

									<Section>

										<ButtonItem>Customize</ButtonItem>

										<NestingItem id="german-settings" title="German Settings">

											<Section>

												<ButtonItem>Hallo Welt!</ButtonItem>

											</Section>

										</NestingItem>

										<NestingItem id="english-settings" title="English Settings">

											<Section>

												<ButtonItem>Hello World!</ButtonItem>

											</Section>

										</NestingItem>

									</Section>

								</NestingItem>

							</Section>

						</NestingItem>

						<ButtonItem iconBefore={<FolderClosedIcon label="" />}>Your work</ButtonItem>

						<LinkItem href="/" iconBefore={<PersonIcon label="" />}>

							Your customers

						</LinkItem>

					</Section>

				</NestableNavigationContent>

				<NavigationFooter>

					<SampleFooter />

				</NavigationFooter>

			</SideNavigation>

		</AppFrame>

	);

};



export default BasicExample;
SHOW MORE
Side navigation components
Container

Uses 100% of its parent's height and width, so make sure to place it into an element with explicit values set.

The minimum width of the container is 240px.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { SideNavigation } from '@atlaskit/side-navigation/side-navigation';



import AppFrame from '../common/app-frame';



const ContainerExample = (): React.JSX.Element => {

	return (

		<AppFrame shouldHideAppBar shouldHideBorder>

			<SideNavigation label="project">

				<div />

			</SideNavigation>

		</AppFrame>

	);

};



export default ContainerExample;
SHOW MORE
Header and footer

Use NavigationHeader and NavigationFooter to customise the header and footer.

Concise Systems
Next-gen software
You're in a next gen-project

Give feedback ∙ About this project

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import PremiumIcon from '@atlaskit/icon/core/premium';

import ProjectIcon from '@atlaskit/icon/core/project';

import Link from '@atlaskit/link/link';

import { Footer } from '@atlaskit/side-navigation/footer';

import { Header } from '@atlaskit/side-navigation/header';

import { NavigationContent } from '@atlaskit/side-navigation/navigation-content';

import { NavigationFooter } from '@atlaskit/side-navigation/navigation-footer';

import { NavigationHeader } from '@atlaskit/side-navigation/navigation-header';

import { SideNavigation } from '@atlaskit/side-navigation/side-navigation';



import AppFrame from '../common/app-frame';



const Example = (): React.JSX.Element => {

	return (

		<AppFrame shouldHideAppBar>

			<SideNavigation label="project" testId="side-navigation">

				<NavigationHeader>

					<Header

						component={({ children, ...props }) => (

							<>

								{/* eslint-disable-next-line @atlaskit/design-system/no-html-anchor */}

								<a href="https://atlassian.design/" {...props}>

									{children}

								</a>

							</>

						)}

						iconBefore={<ProjectIcon label="" />}

						description="Next-gen software"

					>

						Concise Systems

					</Header>

				</NavigationHeader>

				<NavigationContent> </NavigationContent>

				<NavigationFooter>

					<Footer

						useDeprecatedApi={false}

						iconBefore={<PremiumIcon label="" />}

						description={

							<div>

								<Link href="https://www.atlassian.design">Give feedback</Link> {' ∙ '}

								<Link href="https://www.atlassian.design">About this project</Link>

							</div>

						}

					>

						You're in a next gen-project

					</Footer>

				</NavigationFooter>

			</SideNavigation>

		</AppFrame>

	);

};



export default Example;
SHOW MORE
Content

This is used as the container for navigation items. For nested views see the nested navigation example.

Design System Project
Tasks
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { ButtonItem } from '@atlaskit/side-navigation/button-item';

import { Header } from '@atlaskit/side-navigation/header';

import { NavigationContent } from '@atlaskit/side-navigation/navigation-content';

import { NavigationHeader } from '@atlaskit/side-navigation/navigation-header';

import { Section } from '@atlaskit/side-navigation/section';

import { SideNavigation } from '@atlaskit/side-navigation/side-navigation';



import AppFrame from '../common/app-frame';



const ContentExample = (): React.JSX.Element => {

	return (

		<AppFrame shouldHideAppBar>

			<SideNavigation label="project">

				<NavigationHeader>

					<Header>Design System Project</Header>

				</NavigationHeader>

				<NavigationContent showTopScrollIndicator>

					<Section>

						<ButtonItem>Tasks</ButtonItem>

					</Section>

				</NavigationContent>

			</SideNavigation>

		</AppFrame>

	);

};



export default ContentExample;
SHOW MORE
Section

This is used to separate items into sections. Using the title prop makes a section implicitly group the items for assistive technology such as screen readers with no extra work required.

Planning
Kanban board
Actions
Create work item
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { ButtonItem } from '@atlaskit/side-navigation/button-item';

import { HeadingItem } from '@atlaskit/side-navigation/heading-item';

import { Section } from '@atlaskit/side-navigation/section';



const SectionExample = (): React.JSX.Element => {

	return (

		<div>

			<Section title="Planning">

				<ButtonItem>Kanban board</ButtonItem>

			</Section>

			<Section aria-labelledby="actions" hasSeparator>

				<HeadingItem id="actions">Actions</HeadingItem>

				<ButtonItem>Create work item</ButtonItem>

			</Section>

		</div>

	);

};



export default SectionExample;
SHOW MORE
Nested navigation

Use NestableNavigationContent if you need a container for navigation items with nested views.

Designing web navigation
Navigation components
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import { ButtonItem } from '@atlaskit/side-navigation/button-item';

import { Header } from '@atlaskit/side-navigation/header';

import { NavigationHeader } from '@atlaskit/side-navigation/navigation-header';

import { NestableNavigationContent } from '@atlaskit/side-navigation/nestable-navigation-content';

import { NestingItem } from '@atlaskit/side-navigation/nesting-item';

import { Section } from '@atlaskit/side-navigation/section';

import { SideNavigation } from '@atlaskit/side-navigation/side-navigation';



import AppFrame from '../common/app-frame';



const NestedExample = (): React.JSX.Element => {

	return (

		<AppFrame shouldHideAppBar>

			<SideNavigation label="project">

				<NavigationHeader>

					<Header>Designing web navigation</Header>

				</NavigationHeader>

				<NestableNavigationContent>

					<Section>

						<NestingItem id="component-menu" title="Navigation components">

							<Section>

								<ButtonItem>Side navigation</ButtonItem>

							</Section>

						</NestingItem>

					</Section>

				</NestableNavigationContent>

			</SideNavigation>

		</AppFrame>

	);

};



export default NestedExample;
SHOW MORE
Side navigation items

Granular items that can be rendered as part of the navigation experience.

You must use the Section component to ensure consistent spacing around blocks of items.

Go back item

Use the go back item to provide a customized "go back" button in nested navigations.

Back to project
My project name
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { GoBackItem } from '@atlaskit/side-navigation/go-back-item';

import { Section } from '@atlaskit/side-navigation/section';



const ButtonItemExample = (): React.JSX.Element => {

	return (

		<div>

			<Section>

				<GoBackItem description="My project name">Back to project</GoBackItem>

			</Section>

		</div>

	);

};



export default ButtonItemExample;
SHOW MORE
Link item

This renders an item wrapped in an anchor tag, useful when you have an item that should navigate to another page using native browser navigation.

For custom SPA transitions use a custom item with the respective router logic, following the custom item example.

My articles
My articles
All published articles
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import BookWithBookmarkIcon from '@atlaskit/icon/core/book-with-bookmark';

import { LinkItem } from '@atlaskit/side-navigation/link-item';

import { Section } from '@atlaskit/side-navigation/section';



const ButtonItemExample = (): React.JSX.Element => {

	return (

		<div>

			<Section>

				<LinkItem href="/">My articles</LinkItem>

			</Section>

			<Section>

				<LinkItem

					href="/"

					description="All published articles"

					iconBefore={<BookWithBookmarkIcon label="" />}

				>

					My articles

				</LinkItem>

			</Section>

		</div>

	);

};



export default ButtonItemExample;
SHOW MORE
Custom item

This handles use cases where a custom router link component is needed.

The custom component receives all overflow props passed to the custom item component. When using TypeScript this will add the custom component props to the root component props type for type safety.

Create external work item
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React, { forwardRef } from 'react';



import ArrowUpRightIcon from '@atlaskit/icon/core/arrow-up-right';

import type { CustomItemComponentProps } from '@atlaskit/menu/types';

import { CustomItem } from '@atlaskit/side-navigation/custom-item';

import { Section } from '@atlaskit/side-navigation/section';



type CustomProps = CustomItemComponentProps & { href: string };



const CustomLink: React.ForwardRefExoticComponent<

	React.PropsWithoutRef<CustomProps> & React.RefAttributes<HTMLAnchorElement>

> = forwardRef<HTMLAnchorElement, CustomProps>((props: CustomProps, ref) => {

	const { children, ...rest } = props;

	return (

		<>

			{/* eslint-disable-next-line @atlassian/a11y/click-events-have-key-events, @atlaskit/design-system/no-html-anchor, @atlassian/a11y/no-static-element-interactions */}

			<a ref={ref} {...rest} onClick={(e) => e.preventDefault()}>

				{children}

			</a>

		</>

	);

});



const ButtonItemExample = (): React.JSX.Element => {

	return (

		<div>

			<Section>

				<CustomItem

					href="/create-work-item"

					component={CustomLink}

					iconAfter={<ArrowUpRightIcon label="" />}

				>

					Create external work item

				</CustomItem>

			</Section>

		</div>

	);

};



export default ButtonItemExample;
SHOW MORE
Button item

This renders an item wrapped in a button tag. Use this when an action does something other than navigating to another page.

Create page
Selected page
Create article
Opens in a new window
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import LinkExternalIcon from '@atlaskit/icon/core/link-external';

import { ButtonItem } from '@atlaskit/side-navigation/button-item';

import { Section } from '@atlaskit/side-navigation/section';



const ButtonItemExample = (): React.JSX.Element => {

	return (

		<div>

			<Section>

				<ButtonItem>Create page</ButtonItem>

			</Section>

			<Section>

				<ButtonItem isSelected>Selected page</ButtonItem>

			</Section>

			<Section>

				<ButtonItem description="Opens in a new window" iconAfter={<LinkExternalIcon label="" />}>

					Create article

				</ButtonItem>

			</Section>

		</div>

	);

};



export default ButtonItemExample;
SHOW MORE
Loading

Use loading skeletons to reduce the perceived loading time.

Concise Systems
Next-gen software
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import { ButtonItem } from '@atlaskit/side-navigation/button-item';

import { Header } from '@atlaskit/side-navigation/header';

import { LoadingItems } from '@atlaskit/side-navigation/loading-items';

import { NavigationContent } from '@atlaskit/side-navigation/navigation-content';

import { NavigationHeader } from '@atlaskit/side-navigation/navigation-header';

import { Section } from '@atlaskit/side-navigation/section';

import { SideNavigation } from '@atlaskit/side-navigation/side-navigation';

import { SkeletonItem } from '@atlaskit/side-navigation/skeleton-item';



import AppFrame from '../common/app-frame';



const LoadingExample = (): React.JSX.Element => {

	return (

		<AppFrame shouldHideAppBar>

			<SideNavigation label="settings">

				<NavigationContent>

					<LoadingItems

						isLoading

						fallback={

							<>

								<NavigationHeader>

									<Header description="Next-gen software">Concise Systems</Header>

								</NavigationHeader>

								<SkeletonItem />

								<SkeletonItem hasAvatar />

								<SkeletonItem hasIcon isShimmering />

								<SkeletonItem isShimmering />

							</>

						}

					>

						<Section title="Project settings">

							<ButtonItem>Details</ButtonItem>

						</Section>

					</LoadingItems>

				</NavigationContent>

			</SideNavigation>

		</AppFrame>

	);

};



export default LoadingExample;
SHOW MORE
Contents
Default
Side navigation components
Container
Header and footer
Content
Section
Nested navigation
Side navigation items
Go back item
Link item
Custom item
Button item
Loading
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
