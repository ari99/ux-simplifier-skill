# Source

https://atlassian.design/components/calendar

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
Calendar
An interactive calendar for date selection experiences.
Neutral selected states

When the platform-dst-tokens-finesse feature flag is enabled, this component uses the new neutral treatment for selected states.

Examples
Code
Usage
Changelog
Default

The calendar component provides a way to render dates for selection or presentation purposes.

Previous year, December 2019
Previous month, November 2020
December 2020
Next month, January 2021
Next year, December 2021
Sun
Mon
Tue
Wed
Thu
Fri
Sat
29
30
1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
16
17
18
19
20
21
22
23
24
25
26
27
28
29
30
31
1
2
3
4
5
6
7
8
9
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Calendar from '@atlaskit/calendar/calendar';



const defaultPreviouslySelected = ['2020-12-06'];

const defaultSelected = ['2020-12-08'];



export default (): React.JSX.Element => (

	<Calendar

		maxDate={'2020-12-25'}

		defaultPreviouslySelected={defaultPreviouslySelected}

		defaultSelected={defaultSelected}

		defaultMonth={12}

		defaultYear={2020}

		testId={'calendar'}

	/>

);
SHOW MORE
Disabled

Calendar provides a disabled prop that accepts an array of arbitrary dates to disable. Only disable dates where the reason for disabling dates is clear. For example, a calendar selection for booking appointments, where only the days that have available options are enabled.

Previous year, December 2019
Previous month, November 2020
December 2020
Next month, January 2021
Next year, December 2021
Sun
Mon
Tue
Wed
Thu
Fri
Sat
29
30
1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
16
17
18
19
20
21
22
23
24
25
26
27
28
29
30
31
1
2
3
4
5
6
7
8
9
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Calendar from '@atlaskit/calendar/calendar';



// Make sure your filter callback has a stable reference to avoid necessary re-renders,

// either by defining it outside of the render function's scope or using useState

const disabledDates = [

	'2020-12-07',

	'2020-12-08',

	'2020-12-09',

	'2020-12-16',

	'2020-12-17',

	'2020-12-18',

];



export default (): React.JSX.Element => (

	<Calendar defaultMonth={12} defaultYear={2020} defaultDay={15} disabled={disabledDates} />

);
SHOW MORE
Disabled ranges

To disable all dates before or after a certain date, use minDate or maxDate. These props disable all dates before or after a specific day respectively. Use a minDate and a maxDate together to create a range of days to choose from. The minimum and maximum dates are non inclusive, only the previous and next dates outside of these values will be disabled.

Previous year, December 2019
Previous month, November 2020
December 2020
Next month, January 2021
Next year, December 2021
Sun
Mon
Tue
Wed
Thu
Fri
Sat
29
30
1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
16
17
18
19
20
21
22
23
24
25
26
27
28
29
30
31
1
2
3
4
5
6
7
8
9
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import Calendar from '@atlaskit/calendar/calendar';



export default (): React.JSX.Element => (

	<Calendar

		defaultMonth={12}

		defaultYear={2020}

		defaultDay={15}

		minDate={'2020-12-10'}

		maxDate={'2020-12-20'}

	/>

);
SHOW MORE
Disabled filters

For even more control, use the disabledDateFilter prop, which accepts a callback that can be configured to return whether a given date is disabled or not.

Previous year, December 2019
Previous month, November 2020
December 2020
Next month, January 2021
Next year, December 2021
Sun
Mon
Tue
Wed
Thu
Fri
Sat
29
30
1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
16
17
18
19
20
21
22
23
24
25
26
27
28
29
30
31
1
2
3
4
5
6
7
8
9
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import React from 'react';



import { parseISO } from 'date-fns';



import Calendar from '@atlaskit/calendar/calendar';



// Make sure your filter callback has a stable reference to avoid necessary re-renders,

// either by defining it outside of the render function's scope or using useCallback

const weekendFilter = (date: string) => {

	const dayOfWeek = parseISO(date).getDay();

	return dayOfWeek === 0 || dayOfWeek === 6;

};



export default (): React.JSX.Element => (

	<Calendar

		defaultMonth={12}

		defaultYear={2020}

		defaultDay={15}

		disabledDateFilter={weekendFilter}

	/>

);
SHOW MORE
Localization

Use the locale prop to update the calendar language, formatting, and default first day of the week. Pair locale with the weekStartDay prop to override which day of the week the calendar starts with.

Previous year, December 2019
Previous month, November 2020
December 2020
Next month, January 2021
Next year, December 2021
Sun
Mon
Tue
Wed
Thu
Fri
Sat
29
30
1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
16
17
18
19
20
21
22
23
24
25
26
27
28
29
30
31
1
2
3
4
5
6
7
8
9
Locale
English (Australia)
Start of the week
Styles
Copy code
Edit in code sandbox
(opens in a new window)
import { useCallback, useState } from 'react';



import { css } from '@compiled/react';



import Calendar from '@atlaskit/calendar/calendar';

import type { WeekDay } from '@atlaskit/calendar/types';

import { cssMap, jsx } from '@atlaskit/css';

import { Label } from '@atlaskit/form/label/default';

import LocaleSelect, { type Locale } from '@atlaskit/locale/LocaleSelect';

import { Box } from '@atlaskit/primitives/compiled/box';

import Select from '@atlaskit/select/default';

import type { ValueType } from '@atlaskit/select/types';



const styles = cssMap({

	localeContainer: { maxWidth: '300px' },

});



const localeInputStyles = css({ marginBlockStart: '-0.5em' });



type WeekStartDayOption = {

	value: WeekDay;

	label: string;

};



const _default: () => JSX.Element = () => {

	const [locale, setLocale] = useState('en-AU');

	const [weekStartDay, setWeekStartDay] = useState<WeekDay>(0);



	const handleLocaleChange = useCallback((locale: Locale) => setLocale(locale.value), []);



	const handleWeekStartDayChange = useCallback(

		(weekStartDayValue: ValueType<WeekStartDayOption>) =>

			setWeekStartDay((weekStartDayValue as WeekStartDayOption).value),

		[],

	);



	return (

		<Box>

			<Calendar

				disabled={['2020-12-04']}

				defaultPreviouslySelected={['2020-12-06']}

				defaultSelected={['2020-12-08']}

				defaultMonth={12}

				defaultYear={2020}

				locale={locale}

				weekStartDay={weekStartDay}

				testId="test"

			/>

			<Box xcss={styles.localeContainer}>

				<Label htmlFor="locale-input">Locale</Label>

				<div css={localeInputStyles}>

					<LocaleSelect id="locale-input" onLocaleChange={handleLocaleChange} />

				</div>

				<Label htmlFor="week-start-day">Start of the week</Label>

				<Select<WeekStartDayOption>

					inputId="week-start-day"

					options={[

						{ label: 'Sunday', value: 0 },

						{ label: 'Monday', value: 1 },

						{ label: 'Tuesday', value: 2 },

						{ label: 'Wednesday', value: 3 },

						{ label: 'Thursday', value: 4 },

						{ label: 'Friday', value: 5 },

						{ label: 'Saturday', value: 6 },

					]}

					onChange={handleWeekStartDayChange}

				/>

			</Box>

		</Box>

	);

};

export default _default;
SHOW MORE
Contents
Default
Disabled
Disabled ranges
Disabled filters
Localization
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
