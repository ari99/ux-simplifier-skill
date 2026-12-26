# Source

https://atlassian.design/components/logo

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
Logo
A logo is a visual representation of a brand or app. It can be a word, an image, or a combination of both.
Examples
Code
Usage
Changelog
Types
Icon

An icon is an image or symbol that represents a brand or app. It generally does not contain the name of the brand or app.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { AtlassianIcon } from '@atlaskit/logo/atlassian-icon';



const Icon = (): React.JSX.Element => {

	return <AtlassianIcon appearance="brand" />;

};



export default Icon;
Lockup

A lockup is the combination of wordmark (the brand or app name) and its icon, generally referred altogether as a logo.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { AtlassianLogo } from '@atlaskit/logo/atlassian/logo';



const LogoBlue = (): React.JSX.Element => {

	return <AtlassianLogo appearance="brand" />;

};



export default LogoBlue;
Appearance

By default, the lockup and icon inherit their colors from the parent element, however, this can lead to incorrect color combinations. Moving forward, all usages of @atlaskit/logo should use the appearance prop to choose between three brand-approved appearances: brand, neutral, and inverse.

Brand

Brand app logos are used in situations that demand a bold brand presence against a neutral background.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { AtlassianLogo } from '@atlaskit/logo/atlassian/logo';



const LogoBlue = (): React.JSX.Element => {

	return <AtlassianLogo appearance="brand" />;

};



export default LogoBlue;
Neutral

Neutral app logos can be used when the hierarchy calls for the logo to recede, but should always be evaluated for adequate contrast.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { AtlassianLogo } from '@atlaskit/logo/atlassian/logo';



const LogoNeutral = (): React.JSX.Element => {

	return <AtlassianLogo appearance="neutral" />;

};



export default LogoNeutral;
Inverse

Inverse app logos should be used to contrast against bold backgrounds.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { AtlassianLogo } from '@atlaskit/logo/atlassian/logo';



const LogoInverse = (): React.JSX.Element => {

	return <AtlassianLogo appearance="inverse" />;

};



export default LogoInverse;
Size
Xxsmall

The xxsmall size (16px) is the smallest available size.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { AtlassianIcon } from '@atlaskit/logo/atlassian-icon';



const LogoXxsmall = (): React.JSX.Element => {

	return <AtlassianIcon size="xxsmall" appearance="brand" />;

};



export default LogoXxsmall;
Xsmall

The xsmall size (20px) can be used in compact UI elements.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { AtlassianIcon } from '@atlaskit/logo/atlassian-icon';



const LogoXsmall = (): React.JSX.Element => {

	return <AtlassianIcon size="xsmall" appearance="brand" />;

};



export default LogoXsmall;
Small

The small size (24px) can be used in areas with minimal space or that contain many logos in close proximity. For example, the icon component, the marketing footer, or the emoji picker.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { AtlassianIcon } from '@atlaskit/logo/atlassian-icon';



const LogoSmall = (): React.JSX.Element => {

	return <AtlassianIcon size="small" appearance="brand" />;

};



export default LogoSmall;
Medium

The medium size (32px) is the default size.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { AtlassianLogo } from '@atlaskit/logo/atlassian/logo';



const LogoMedium = (): React.JSX.Element => {

	return <AtlassianLogo size="medium" appearance="brand" />;

};



export default LogoMedium;
Large

The large size (40px) can be used for prominent placements.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { AtlassianLogo } from '@atlaskit/logo/atlassian/logo';



const LogoLarge = (): React.JSX.Element => {

	return <AtlassianLogo size="large" appearance="brand" />;

};



export default LogoLarge;
Xlarge

The xlarge size (48px) is rarely used. It may be used for a hero piece. For example, Statuspage's login.

Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { AtlassianLogo } from '@atlaskit/logo/atlassian/logo';



const LogoXlarge = (): React.JSX.Element => {

	return <AtlassianLogo size="xlarge" appearance="brand" />;

};



export default LogoXlarge;
Company / Program logos
Atlassian
Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { AtlassianIcon } from '@atlaskit/logo/atlassian-icon';

import { AtlassianLogo } from '@atlaskit/logo/atlassian/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable

		logo={<AtlassianLogo appearance="brand" />}

		icon={<AtlassianIcon appearance="brand" />}

	/>

);
SHOW MORE
Atlassian Access
Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { AtlassianAccessIcon } from '@atlaskit/logo/atlassian-access/icon';

import { AtlassianAccessLogo } from '@atlaskit/logo/atlassian-access/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable

		logo={<AtlassianAccessLogo appearance="brand" />}

		icon={<AtlassianAccessIcon appearance="brand" />}

	/>

);
SHOW MORE
Atlassian Marketplace
Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { AtlassianMarketplaceIcon } from '@atlaskit/logo/atlassian-marketplace/icon';

import { AtlassianMarketplaceLogo } from '@atlaskit/logo/atlassian-marketplace/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable

		logo={<AtlassianMarketplaceLogo appearance="brand" />}

		icon={<AtlassianMarketplaceIcon appearance="brand" />}

	/>

);
SHOW MORE
App (Product) logos
Home
Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { HomeIcon } from '@atlaskit/logo/home/icon';

import { HomeLogoCS as HomeLogo } from '@atlaskit/logo/home/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable logo={<HomeLogo appearance="brand" />} icon={<HomeIcon appearance="brand" />} />

);
SHOW MORE
Hub
Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { HubIcon } from '@atlaskit/logo/hub/icon';

import { HubLogoCS as HubLogo } from '@atlaskit/logo/hub/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable logo={<HubLogo appearance="brand" />} icon={<HubIcon appearance="brand" />} />

);
SHOW MORE
Confluence
Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { ConfluenceIcon } from '@atlaskit/logo/confluence-icon';

import { ConfluenceLogoCS as ConfluenceLogo } from '@atlaskit/logo/confluence/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable

		logo={<ConfluenceLogo appearance="brand" />}

		icon={<ConfluenceIcon appearance="brand" />}

	/>

);
SHOW MORE
Jira
Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { JiraIcon } from '@atlaskit/logo/jira-icon';

import { JiraLogoCS as JiraLogo } from '@atlaskit/logo/jira/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable logo={<JiraLogo appearance="brand" />} icon={<JiraIcon appearance="brand" />} />

);
SHOW MORE
Loom

Loom can be displayed in either blue, or Loom Blurple.

Logo	Icon

	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import { LoomInternalIcon as LoomBlurpleIcon } from '@atlaskit/logo/loom-internal/icon';

import { LoomInternalLogoCS as LoomBlurpleLogo } from '@atlaskit/logo/loom-internal/logo';

import { LoomIcon } from '@atlaskit/logo/loom/icon';

import { LoomLogoCS as LoomLogo } from '@atlaskit/logo/loom/logo';

import { Stack } from '@atlaskit/primitives/compiled/stack';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<Stack space="space.100">

		<LogoTable

			logo={[<LoomLogo appearance="brand" />, <LoomBlurpleLogo appearance="brand" />]}

			icon={[<LoomIcon appearance="brand" />, <LoomBlurpleIcon appearance="brand" />]}

		/>

	</Stack>

);
SHOW MORE
Loom Attribution
Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import { LoomAttributionLogoCS as LoomAttributionLogo } from '@atlaskit/logo/loom-attribution/logo';

import { LoomIcon as LoomAttributionIcon } from '@atlaskit/logo/loom/icon';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable

		logo={<LoomAttributionLogo appearance="brand" />}

		icon={<LoomAttributionIcon appearance="brand" />}

	/>

);
SHOW MORE
Rovo
Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import { RovoIcon } from '@atlaskit/logo/rovo/icon';

import { RovoLogoCS as RovoLogo } from '@atlaskit/logo/rovo/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable logo={<RovoLogo appearance="brand" />} icon={<RovoIcon appearance="brand" />} />

);
SHOW MORE
Align

Align replaces the deprecated Jira Align logo components.

Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import { AlignIcon } from '@atlaskit/logo/align/icon';

import { AlignLogoCS as AlignLogo } from '@atlaskit/logo/align/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable logo={<AlignLogo appearance="brand" />} icon={<AlignIcon appearance="brand" />} />

);
SHOW MORE
Focus
Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import { FocusIcon } from '@atlaskit/logo/focus/icon';

import { FocusLogoCS as FocusLogo } from '@atlaskit/logo/focus/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable logo={<FocusLogo appearance="brand" />} icon={<FocusIcon appearance="brand" />} />

);
SHOW MORE
Talent
Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import { TalentIcon } from '@atlaskit/logo/talent/icon';

import { TalentLogoCS as TalentLogo } from '@atlaskit/logo/talent/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable logo={<TalentLogo appearance="brand" />} icon={<TalentIcon appearance="brand" />} />

);
SHOW MORE
Jira Product Discovery
Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import { JiraProductDiscoveryIcon } from '@atlaskit/logo/jira-product-discovery/icon';

import { JiraProductDiscoveryLogoCS as JiraProductDiscoveryLogo } from '@atlaskit/logo/jira-product-discovery/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable

		logo={<JiraProductDiscoveryLogo appearance="brand" />}

		icon={<JiraProductDiscoveryIcon appearance="brand" />}

	/>

);
SHOW MORE
Feedback
Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import { FeedbackIcon } from '@atlaskit/logo/feedback/icon';

import { FeedbackLogoCS as FeedbackLogo } from '@atlaskit/logo/feedback/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable

		icon={<FeedbackIcon appearance="brand" />}

		logo={<FeedbackLogo appearance="brand" />}

	/>

);
SHOW MORE
Bitbucket
Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import { BitbucketIcon } from '@atlaskit/logo/bitbucket-icon';

import { BitbucketLogoCS as BitbucketLogo } from '@atlaskit/logo/bitbucket/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable

		logo={<BitbucketLogo appearance="brand" />}

		icon={<BitbucketIcon appearance="brand" />}

	/>

);
SHOW MORE
Compass
Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import { CompassIcon } from '@atlaskit/logo/compass/icon';

import { CompassLogoCS as CompassLogo } from '@atlaskit/logo/compass/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable logo={<CompassLogo appearance="brand" />} icon={<CompassIcon appearance="brand" />} />

);
SHOW MORE
Dx
Icon

Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import { DxIcon } from '@atlaskit/logo/dx/icon';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => <LogoTable icon={<DxIcon appearance="brand" />} />;
Rovo Dev
Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import { RovoDevIcon } from '@atlaskit/logo/rovo-dev/icon';

import { RovoDevLogoCS as RovoDevLogo } from '@atlaskit/logo/rovo-dev/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable logo={<RovoDevLogo appearance="brand" />} icon={<RovoDevIcon appearance="brand" />} />

);
SHOW MORE
Jira Service Management
Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import { JiraServiceManagementIcon } from '@atlaskit/logo/jira-service-management-icon';

import { JiraServiceManagementLogoCS as JiraServiceManagementLogo } from '@atlaskit/logo/jira-service-management/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable

		logo={<JiraServiceManagementLogo appearance="brand" />}

		icon={<JiraServiceManagementIcon appearance="brand" />}

	/>

);
SHOW MORE
Assets
Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import { AssetsIcon } from '@atlaskit/logo/assets/icon';

import { AssetsLogoCS as AssetsLogo } from '@atlaskit/logo/assets/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable logo={<AssetsLogo appearance="brand" />} icon={<AssetsIcon appearance="brand" />} />

);
SHOW MORE
Customer Service Management
Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import { CustomerServiceManagementIcon } from '@atlaskit/logo/customer-service-management/icon';

import { CustomerServiceManagementLogoCS as CustomerServiceManagementLogo } from '@atlaskit/logo/customer-service-management/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable

		logo={<CustomerServiceManagementLogo appearance="brand" />}

		icon={<CustomerServiceManagementIcon appearance="brand" />}

	/>

);
SHOW MORE
Opsgenie
Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import { OpsgenieIcon } from '@atlaskit/logo/opsgenie-icon';

import { OpsgenieLogoCS as OpsgenieLogo } from '@atlaskit/logo/opsgenie/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable

		logo={<OpsgenieLogo appearance="brand" />}

		icon={<OpsgenieIcon appearance="brand" />}

	/>

);
SHOW MORE
Statuspage
Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import { StatuspageIcon } from '@atlaskit/logo/statuspage-icon';

import { StatuspageLogoCS as StatuspageLogo } from '@atlaskit/logo/statuspage/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable

		logo={<StatuspageLogo appearance="brand" />}

		icon={<StatuspageIcon appearance="brand" />}

	/>

);
SHOW MORE
Trello
Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import { TrelloIcon } from '@atlaskit/logo/trello-icon';

import { TrelloLogoCS as TrelloLogo } from '@atlaskit/logo/trello/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable logo={<TrelloLogo appearance="brand" />} icon={<TrelloIcon appearance="brand" />} />

);
SHOW MORE
Admin

Admin replaces the deprecated Atlassian Administration and Atlassian Admin logo components.

Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import { AdminIcon } from '@atlaskit/logo/admin/icon';

import { AdminLogoCS as AdminLogo } from '@atlaskit/logo/admin/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable logo={<AdminLogo appearance="brand" />} icon={<AdminIcon appearance="brand" />} />

);
SHOW MORE
Analytics

Analytics replaces the deprecated Atlassian Analytics logo components.

Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import { AnalyticsIcon } from '@atlaskit/logo/analytics/icon';

import { AnalyticsLogoCS as AnalyticsLogo } from '@atlaskit/logo/analytics/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable

		logo={<AnalyticsLogo appearance="brand" />}

		icon={<AnalyticsIcon appearance="brand" />}

	/>

);
SHOW MORE
Insights
Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import { InsightsIcon } from '@atlaskit/logo/insights/icon';

import { InsightsLogo } from '@atlaskit/logo/insights/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable

		logo={<InsightsLogo appearance="brand" />}

		icon={<InsightsIcon appearance="brand" />}

	/>

);
SHOW MORE
Chat
Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import { ChatIcon } from '@atlaskit/logo/chat/icon';

import { ChatLogoCS as ChatLogo } from '@atlaskit/logo/chat/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable logo={<ChatLogo appearance="brand" />} icon={<ChatIcon appearance="brand" />} />

);
SHOW MORE
Goals
Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import { GoalsIcon } from '@atlaskit/logo/goals/icon';

import { GoalsLogoCS as GoalsLogo } from '@atlaskit/logo/goals/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable logo={<GoalsLogo appearance="brand" />} icon={<GoalsIcon appearance="brand" />} />

);
SHOW MORE
Guard
Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import { GuardIcon } from '@atlaskit/logo/guard/icon';

import { GuardLogoCS as GuardLogo } from '@atlaskit/logo/guard/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable logo={<GuardLogo appearance="brand" />} icon={<GuardIcon appearance="brand" />} />

);
SHOW MORE
Projects
Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import { ProjectsIcon } from '@atlaskit/logo/projects/icon';

import { ProjectsLogoCS as ProjectsLogo } from '@atlaskit/logo/projects/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable

		logo={<ProjectsLogo appearance="brand" />}

		icon={<ProjectsIcon appearance="brand" />}

	/>

);
SHOW MORE
Search
Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import { SearchIcon } from '@atlaskit/logo/search/icon';

import { SearchLogoCS as SearchLogo } from '@atlaskit/logo/search/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable logo={<SearchLogo appearance="brand" />} icon={<SearchIcon appearance="brand" />} />

);
SHOW MORE
Studio
Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import { StudioIcon } from '@atlaskit/logo/studio/icon';

import { StudioLogoCS as StudioLogo } from '@atlaskit/logo/studio/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable logo={<StudioLogo appearance="brand" />} icon={<StudioIcon appearance="brand" />} />

);
SHOW MORE
Teams
Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import { TeamsIcon } from '@atlaskit/logo/teams/icon';

import { TeamsLogoCS as TeamsLogo } from '@atlaskit/logo/teams/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable logo={<TeamsLogo appearance="brand" />} icon={<TeamsIcon appearance="brand" />} />

);
SHOW MORE
Jira Data Center
Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import { JiraDataCenterIcon } from '@atlaskit/logo/jira-data-center/icon';

import { JiraDataCenterLogoCS as JiraDataCenterLogo } from '@atlaskit/logo/jira-data-center/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable

		logo={<JiraDataCenterLogo appearance="brand" />}

		icon={<JiraDataCenterIcon appearance="brand" />}

	/>

);
SHOW MORE
Jira Service Management Data Center
Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import { JiraServiceManagementDataCenterIcon } from '@atlaskit/logo/jira-service-management-data-center/icon';

import { JiraServiceManagementDataCenterLogoCS as JiraServiceManagementDataCenterLogo } from '@atlaskit/logo/jira-service-management-data-center/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable

		logo={<JiraServiceManagementDataCenterLogo appearance="brand" />}

		icon={<JiraServiceManagementDataCenterIcon appearance="brand" />}

	/>

);
SHOW MORE
Confluence Data Center
Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import { ConfluenceDataCenterIcon } from '@atlaskit/logo/confluence-data-center/icon';

import { ConfluenceDataCenterLogoCS as ConfluenceDataCenterLogo } from '@atlaskit/logo/confluence-data-center/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable

		logo={<ConfluenceDataCenterLogo appearance="brand" />}

		icon={<ConfluenceDataCenterIcon appearance="brand" />}

	/>

);
SHOW MORE
Bitbucket Data Center
Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import { BitbucketDataCenterIcon } from '@atlaskit/logo/bitbucket-data-center/icon';

import { BitbucketDataCenterLogoCS as BitbucketDataCenterLogo } from '@atlaskit/logo/bitbucket-data-center/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable

		logo={<BitbucketDataCenterLogo appearance="brand" />}

		icon={<BitbucketDataCenterIcon appearance="brand" />}

	/>

);
SHOW MORE
Bamboo
Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import { BambooIcon } from '@atlaskit/logo/bamboo/icon';

import { BambooLogoCS as BambooLogo } from '@atlaskit/logo/bamboo/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable logo={<BambooLogo appearance="brand" />} icon={<BambooIcon appearance="brand" />} />

);
SHOW MORE
Crowd
Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import { CrowdIcon } from '@atlaskit/logo/crowd/icon';

import { CrowdLogoCS as CrowdLogo } from '@atlaskit/logo/crowd/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable logo={<CrowdLogo appearance="brand" />} icon={<CrowdIcon appearance="brand" />} />

);
SHOW MORE
Agent logos
Rovo Dev Agent
Logo	Icon
	
Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import { RovoDevAgentIcon } from '@atlaskit/logo/rovo-dev-agent/icon';

import { RovoDevAgentLogoCS as RovoDevAgentLogo } from '@atlaskit/logo/rovo-dev-agent/logo';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable

		logo={<RovoDevAgentLogo appearance="brand" />}

		icon={<RovoDevAgentIcon appearance="brand" />}

	/>

);
SHOW MORE
Jira Coding Agent
Icon

Styles
Copy code
Edit in code sandbox
(opens in a new window)
, Loading
import React from 'react';



import { JiraCodingAgentIcon } from '@atlaskit/logo/jira-coding-agent/icon';



import LogoTable from '../utils/logo-table';



export default (): React.JSX.Element => (

	<LogoTable icon={<JiraCodingAgentIcon appearance="brand" />} />

);
Contents
Types
Icon
Lockup
Appearance
Brand
Neutral
Inverse
Size
Xxsmall
Xsmall
Small
Medium
Large
Xlarge
Company / Program logos
Atlassian
Atlassian Access
Atlassian Marketplace
App (Product) logos
Home
Hub
Confluence
Jira
Loom
Loom Attribution
Rovo
Align
Focus
Talent
Jira Product Discovery
Feedback
Bitbucket
Compass
Dx
Rovo Dev
Jira Service Management
Assets
Customer Service Management
Opsgenie
Statuspage
Trello
Admin
Analytics
Insights
Chat
Goals
Guard
Projects
Search
Studio
Teams
Jira Data Center
Jira Service Management Data Center
Confluence Data Center
Bitbucket Data Center
Bamboo
Crowd
Agent logos
Rovo Dev Agent
Jira Coding Agent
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
